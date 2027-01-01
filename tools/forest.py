"""What grows behind the case in the forest: python forest.py <folder of models> <back|front|fern> <samples> [width]
`front` is the fallen trunk with moss, toadstools and leaves, `fern` the two ferns beside it (they sway by themselves), `back` what is further off."""
import sys,os,math,bpy,bmesh,numpy as np;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from vista import *
FROM,ROW,N=sys.argv[1],sys.argv[2],int(sys.argv[3]);WIDE=int(sys.argv[4]) if len(sys.argv)>4 else 1500
sc=new();ground=Ground('forest.json');q=np.random.default_rng({'front':4,'fern':8,'back':12}[ROW]);link=sc.collection.objects.link
def nodes(n):m=bpy.data.materials.new(n);m.use_nodes=True;return m,m.node_tree.nodes,m.node_tree.links,m.node_tree.nodes['Principled BSDF']
def plain(n,c,rough=.6,sub=0):m,T,L,P=nodes(n);P.inputs['Base Color'].default_value=lin(c);P.inputs['Roughness'].default_value=rough;P.inputs['Subsurface Weight'].default_value=sub;P.inputs['Subsurface Radius'].default_value=(.03,.012,.008);return m
def add(me,mat,at=(0,0,0),size=1,turn=(0,0,0)):
    o=bpy.data.objects.new(me.name,me)
    if mat:me.materials.clear();me.materials.append(mat)
    link(o);o.location=at;o.scale=(size,)*3 if np.isscalar(size) else size;o.rotation_euler=turn;return o
got={}
def leafy(name,bright,sat,hue,through):
    "leaves cut out of their picture, that let the light through"
    m,T,L,P=nodes(name);T.remove(P);D=f'{FROM}/{name}';I=T.new('ShaderNodeTexImage');I.image=bpy.data.images.load(next(f'{D}/textures/{f}' for f in os.listdir(D+'/textures') if '_diff' in f));A=T.new('ShaderNodeTexImage');A.image=bpy.data.images.load(D+'/alpha.png');A.image.colorspace_settings.name='Non-Color'
    J=T.new('ShaderNodeObjectInfo');V_=T.new('ShaderNodeMapRange');V_.inputs[3].default_value=bright*.75;V_.inputs[4].default_value=bright*1.3;L.new(J.outputs['Random'],V_.inputs[0]);H=T.new('ShaderNodeHueSaturation');H.inputs['Hue'].default_value=hue;H.inputs['Saturation'].default_value=sat;L.new(V_.outputs[0],H.inputs['Value']);L.new(I.outputs[0],H.inputs['Color'])
    d=T.new('ShaderNodeBsdfDiffuse');t=T.new('ShaderNodeBsdfTranslucent');c=T.new('ShaderNodeBsdfTransparent');a,b=T.new('ShaderNodeMixShader'),T.new('ShaderNodeMixShader');a.inputs[0].default_value=through
    for x in(d,t):L.new(H.outputs[0],x.inputs['Color'])
    L.new(d.outputs[0],a.inputs[1]);L.new(t.outputs[0],a.inputs[2]);L.new(A.outputs[0],b.inputs[0]);L.new(c.outputs[0],b.inputs[1]);L.new(a.outputs[0],b.inputs[2]);L.new(b.outputs[0],T['Material Output'].inputs[0]);return m
LEAFY={'fern_02':(2.3,1.12,.475,.5),'moss_01':(2.5,1.0,.495,.4),'shrub_sorrel_01':(1.3,1,.49,.4)}
def parts(name):
    if name not in got:
        was=set(sc.objects);bpy.ops.import_scene.gltf(filepath=f'{FROM}/{name}/{name}.gltf');L=[];mat=leafy(name,*LEAFY[name]) if name in LEAFY else None
        for o in sorted((o for o in sc.objects if o not in was),key=lambda o:o.name):
            if o.type=='MESH':
                me=o.data.copy();me.transform(o.matrix_world);P=co(me);lo,hi=P.min(0),P.max(0);P-=(lo+hi)/2*[1,1,0]+lo*[0,0,1];P/=(hi-lo).max();me.vertices.foreach_set('co',P.ravel());L.append(me)
                if mat:me.materials.clear();me.materials.append(mat)
            bpy.data.objects.remove(o)
        got[name]=L
    return got[name]
def co(me):P=np.empty(len(me.vertices)*3,'f');me.vertices.foreach_get('co',P);return P.reshape(-1,3)
def model(name,part,x,z,size,turn=0,sink=0,tip=0,up=0):
    L=parts(name);return add(L[part%len(L)],None,V(x,ground(x,z)-sink*size+up,z),size,(tip,0,turn))
def tufts(P,M,size,lean=.5):
    "sprigs of moss on the points P, that stand off the way M"
    L=parts('moss_01')
    for p,m in zip(P,M):
        d=(Vector(m)*(1-lean)+Vector((0,0,lean))+Vector(q.normal(size=3)*.28)).normalized();o=add(L[q.integers(len(L))],None,Vector(p)-d*.006,size*(.7+.7*q.random()));o.rotation_euler=(d.to_track_quat('Z','Y')@Matrix.Rotation(q.random()*6.28,3,'Z').to_quaternion()).to_euler()
def spread(o,n,keep):
    "n points spread evenly over a thing, where `keep` of the place and the way it faces wants them"
    me=o.data;me.calc_loop_triangles();W=np.array(o.matrix_world);P=co(me)@W[:3,:3].T+W[:3,3];T=np.array([t.vertices for t in me.loop_triangles]);a,b,c=P[T[:,0]],P[T[:,1]],P[T[:,2]];X=np.cross(b-a,c-a);A=np.linalg.norm(X,axis=1);X/=A[:,None]+1e-12
    i=q.choice(len(T),n,p=A/A.sum());u,v=q.random((2,n,1));f=u+v>1;u,v=np.where(f,1-u,u),np.where(f,1-v,v);p=a[i]+u*(b-a)[i]+v*(c-a)[i];w=np.array([keep(*s) for s in zip(p,X[i])])>q.random(n);return p[w],X[i][w]
GREEN=plain('under','#4f6318',.95)
def mossy(m,least,most):
    "green on top of a scanned thing, where the moss grows"
    T,L=m.node_tree.nodes,m.node_tree.links;P=T['Principled BSDF'];old=P.inputs['Base Color'].links[0].from_socket;G=T.new('ShaderNodeNewGeometry');X=T.new('ShaderNodeSeparateXYZ');L.new(G.outputs['Normal'],X.inputs[0]);n=T.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=9;n.inputs['Detail'].default_value=6;L.new(G.outputs['Position'],n.inputs['Vector']);a=T.new('ShaderNodeMath');a.operation='MULTIPLY_ADD';a.inputs[1].default_value=.9;L.new(n.outputs[0],a.inputs[0]);L.new(X.outputs[2],a.inputs[2]);r=T.new('ShaderNodeMapRange');r.inputs[1].default_value=least;r.inputs[2].default_value=most;L.new(a.outputs[0],r.inputs[0])
    K=T.new('ShaderNodeMix');K.data_type='RGBA';L.new(r.outputs[0],K.inputs[0]);L.new(old,K.inputs[6]);K.inputs[7].default_value=lin('#5a701c');L.new(K.outputs[2],P.inputs['Base Color'])
def cushion(x,z,r,h,n):
    "a soft pillow of moss"
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=5,radius=1);me=bpy.data.meshes.new('pillow');bm.to_mesh(me);bm.free();P=co(me);w=q.random(3)*30
    for i,p in enumerate(P):k=1+.28*mn.noise(Vector(p*1.7+w))+.10*mn.noise(Vector(p*5+w));a,b=x+p[0]*r*k,z-p[1]*r*.72*k;P[i]=(a,-b,ground(a,b)-.012+h*p[2]*k)
    me.vertices.foreach_set('co',P.ravel());me.shade_smooth();o=add(me,GREEN);bpy.context.view_layer.update();p,m=spread(o,n,lambda s,t:float(t[2]>-.1));tufts(p,m,.04)
def cap(R,H,lip,curl,col,mat_under,at,turn,stem,stalk,warts=0):
    "a toadstool: its cap, the gills below, the stem with a ring"
    n,k=72,26;prof=[(R*math.sin(t),H*(math.cos(t))**.9 if t<1.5707 else 0) for t in np.linspace(0,math.pi/2,k)]+[(R*.985,-lip),(R*.95,-lip*1.1)];P=[];F=[]
    for r,h in prof:
        for j in range(n):a=6.2832*j/n;e=1+curl*.05*math.sin(3*a+1)+curl*.03*math.sin(7*a);P.append((r*e*math.cos(a),r*e*math.sin(a),h-curl*.10*R*(r/R)**3*(.5+.5*math.sin(2*a+.7))))
    for i in range(len(prof)-1):
        for j in range(n):F.append((i*n+j,(i+1)*n+j,(i+1)*n+(j+1)%n,i*n+(j+1)%n))
    me=bpy.data.meshes.new('cap');me.from_pydata(P,[],F);me.shade_smooth();root=bpy.data.objects.new('root',None);link(root);root.location=at;root.rotation_euler=turn
    T=[];top=Vector((0,0,stem))
    def child(o):o.parent=root;return o
    c=child(add(me,col,top))
    g=bpy.data.meshes.new('gills');m=180;G=[];E=[]
    for j in range(m):a=6.2832*j/m;d=.0 if j%2 else lip*.9;G+=[(R*.16*math.cos(a),R*.16*math.sin(a),H*.12-d*.3),(R*.60*math.cos(a),R*.60*math.sin(a),-lip*.25-d),(R*.955*math.cos(a),R*.955*math.sin(a),-lip*1.05)]
    for j in range(m):
        for i in(0,1):E.append((j*3+i,j*3+i+1,(j+1)%m*3+i+1,(j+1)%m*3+i))
    g.from_pydata(G,[],E);child(add(g,mat_under,top))
    b=bpy.data.curves.new('stem','CURVE');b.dimensions='3D';b.bevel_depth=1;b.bevel_resolution=8;s=b.splines.new('BEZIER');s.bezier_points.add(2);s.resolution_u=16;w=R*.16*stalk
    for p,c_,r in zip(s.bezier_points,((-.0,0,-.03),(R*.07,0,stem*.5),(0,0,stem+H*.25)),(w*1.7,w*1.05,w*.9)):p.co=c_;p.radius=r;p.handle_left_type=p.handle_right_type='AUTO'
    o=bpy.data.objects.new('stem',b);b.materials.append(mat_under);link(o);child(o)
    if warts:
        A,f=[],[]
        for j in range(8):   # a skirt round the stem
            pass
        sk=bpy.data.meshes.new('ring')
        for i,(r,h) in enumerate(((w*1.0,0),(w*1.9,-w*.5),(w*2.25,-w*1.5))):
            for j in range(48):a=6.2832*j/48;A.append((r*(1+.09*i*math.sin(a*6)+.05*i*math.sin(a*11))*math.cos(a),r*(1+.09*i*math.sin(a*6))*math.sin(a),h+w*.18*i*math.sin(a*5)))
        for i in(0,1):
            for j in range(48):f.append((i*48+j,(i+1)*48+j,(i+1)*48+(j+1)%48,i*48+(j+1)%48))
        sk.from_pydata(A,[],f);sk.shade_smooth();child(add(sk,mat_under,(R*.03,0,stem*.80)))
        done=[]
        while len(done)<warts:
            t=math.acos(1-q.random()*.93);a=q.random()*6.2832;d=np.array((math.sin(t)*math.cos(a),math.sin(t)*math.sin(a),math.cos(t)));r=R*(.035+.06*q.random())*(1.1-.35*t/1.57)
            if any(np.linalg.norm(d-e)*R<(r+s)*1.15 for e,s in done):continue
            done.append((d,r));bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=3,radius=r);w_=Vector(q.random(3)*20)
            for v in bm.verts:v.co*=1+.45*mn.noise(v.co/r*1.4+w_)
            x=bpy.data.meshes.new('wart');bm.to_mesh(x);bm.free();x.shade_smooth();z=H*max(0,math.cos(t))**.9;nrm=Vector((d[0]/R,d[1]/R,d[2]/H)).normalized();y=child(add(x,WHITE,top+Vector((R*d[0],R*d[1],z-curlz(curl,R,t,a))),(1,1,.34)));y.rotation_euler=nrm.to_track_quat('Z','Y').to_euler()
    return root
curlz=lambda curl,R,t,a:curl*.10*R*math.sin(t)**3*(.5+.5*math.sin(2*a+.7))
WHITE=plain('white','#efe6d2',.75,.15)
def red():
    m,T,L,P=nodes('red');C=T.new('ShaderNodeTexCoord');X=T.new('ShaderNodeSeparateXYZ');L.new(C.outputs['Generated'],X.inputs[0]);R=T.new('ShaderNodeValToRGB');e=R.color_ramp.elements;e[0].color=lin('#cf5a22');e[0].position=.05;e[1].color=lin('#a81c10');e[1].position=.55;L.new(X.outputs[2],R.inputs[0]);L.new(R.outputs[0],P.inputs['Base Color']);P.inputs['Roughness'].default_value=.33;P.inputs['Subsurface Weight'].default_value=.15;P.inputs['Subsurface Radius'].default_value=(.04,.008,.004);return m
def tan():
    m,T,L,P=nodes('tan');C=T.new('ShaderNodeTexCoord');X=T.new('ShaderNodeSeparateXYZ');L.new(C.outputs['Generated'],X.inputs[0]);R=T.new('ShaderNodeValToRGB');e=R.color_ramp.elements;e[0].color=lin('#e8c58a');e[1].color=lin('#a85f22');L.new(X.outputs[2],R.inputs[0]);L.new(R.outputs[0],P.inputs['Base Color']);P.inputs['Roughness'].default_value=.45;P.inputs['Subsurface Weight'].default_value=.2;P.inputs['Subsurface Radius'].default_value=(.03,.015,.006);return m
def leaves(n,where):
    "fallen leaves. `where` gives a place, and how high they may lie there"
    O=[(0,-.58),(.10,-.34),(.30,-.30),(.22,-.10),(.38,.08),(.22,.16),(.24,.36),(0,.62),(-.24,.36),(-.22,.16),(-.38,.08),(-.22,-.10),(-.30,-.30),(-.10,-.34)];P,F,K=[],[],[];C=[lin(c) for c in('#9a5a1c','#b0702a','#7a4312','#bd8c3c','#a5601c','#86602a','#ad5214')]
    for i in range(n):
        x,z,pile=where();s=.048+.036*q.random();c=(q.random()-.3)*1.6;k=len(P);R=(Matrix.Rotation(q.random()*6.28,3,'Z')@Matrix.Rotation((q.random()-.5)*(1.5 if pile>.01 else .6),3,'X')@Matrix.Rotation((q.random()-.5)*(1.3 if pile>.01 else .6),3,'Y'));y=ground(x,z)+pile*q.random()+.006
        for u,v in[(0,0)]+O:P.append(V(x,y,z)+R@Vector((u*s,v*s,c*s*(u*u+v*v*.6))))
        F+=[(k,k+1+j,k+1+(j+1)%14) for j in range(14)];w=C[q.integers(7)];g=.45+.6*q.random();K+=[(w[0]*g,w[1]*g,w[2]*g,1)]*15
    me=bpy.data.meshes.new('leaves');me.from_pydata(P,[],F);a=me.color_attributes.new('c','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.array(K,'f').ravel());m,T,L,B=nodes('leaf');A=T.new('ShaderNodeAttribute');A.attribute_name='c';L.new(A.outputs[0],B.inputs['Base Color']);B.inputs['Roughness'].default_value=.55;add(me,m)
FERNS=0
def fern(x,z,size,many=3):
    global FERNS;FERNS+=1
    for i in range(many):a=q.random()*6.28;model('fern_02',[1,2,1,3,2][(i+FERNS)%5],x+.12*size*math.cos(a)*(i>0),z+.09*size*math.sin(a)*(i>0),size*(1-.13*i)*(.9+.2*q.random()),6.28*q.random(),.06,.12*(q.random()-.5),.04*i*size)
def trunk(x,z,size,turn,sink,moss,side=0):
    "it is rolled over until it lies down, and then tipped along its length until both ends do"
    me=parts('dead_tree_trunk_02')[0];P=co(me);P-=P.mean(0);me.vertices.foreach_set('co',P.ravel());best=None
    for a in np.linspace(0,6.283,49)[:-1]:
        h=P[:,1]*math.sin(a)+P[:,2]*math.cos(a);e=np.digitize(P[:,0],np.linspace(-.44,.46,15));low=np.array([np.percentile(h[e==i],3) for i in range(1,15)]);X=np.linspace(-.41,.43,14);k=np.polyfit(X,low,1);off=np.std(low-np.polyval(k,X))+.0*abs(k[0])
        if best is None or off<best[0]:best=(off,a,k)
    off,a,k=best;print('TRUNK',off,a,k);a+=side
    o=add(me,None,V(x,0,z));o.scale=(size,)*3;o.rotation_euler=(Matrix.Rotation(turn,3,'Z')@Matrix.Rotation(math.atan(k[0]),3,'Y')@Matrix.Rotation(a,3,'X')).to_euler();o.location=V(x,ground(x,z)-(k[1]+sink)*size,z);bpy.context.view_layer.update();mossy(o.data.materials[0],.95,1.2)
    f=lambda s,t:max(0,min(1,(t[2]+.9*(.5+.9*mn.noise(Vector(s)*4.5))-.78)*2.6));p,n=spread(o,moss,f);tufts(p,n,.034,.3);return o
if ROW=='front':
    Z=-2.36;box=(-1.9,1.9,-.06,.92)
    t=trunk(-.62,-2.90,1.95,.07,-.01,19000)
    for x,z,r,h,n in((-.98,-2.63,.17,.055,1900),(-.45,-2.62,.12,.04,1200),(.47,-2.80,.20,.07,2300),(1.05,-2.72,.16,.05,1700),(1.48,-2.85,.22,.08,2200),(-1.55,-2.7,.2,.06,900)):cushion(x,z,r,h,n)
    RED,TAN,CREAM=red(),tan(),plain('cream','#e9d9b4',.7,.2);at=lambda x,z,up=0:V(x,ground(x,z)+up,z)
    cap(.100,.050,.008,.9,RED,WHITE,at(.47,-2.80,.045),(.10,.08,.3),.165,1.05,34);cap(.066,.045,.007,.6,RED,WHITE,at(.63,-2.73,.03),(.06,.20,1.9),.10,1.2,24);cap(.040,.040,.006,.1,RED,WHITE,at(.36,-2.70,.03),(.05,-.2,3.1),.055,1.5,15)
    bpy.context.view_layer.update()
    # little ones on the trunk, close together
    for i in range(11):
        x=-.40+.26*q.random();W=t.matrix_world;top=[]
        for z in np.linspace(-3.1,-2.6,40):
            hit,p,n,_=t.ray_cast(W.inverted()@V(x,2,z),(W.inverted().to_3x3()@Vector((0,0,-1))).normalized())
            if hit:top.append(W@p)
        hit=bool(top);g=max(top,key=lambda p:p.z+.9*-p.y*q.random()*.3) if hit else None
        if hit:r=.018+.020*q.random();cap(r,r*.55,r*.12,.5,TAN,CREAM,g+Vector((0,-.015,-.004)),(.30+.4*(q.random()-.5),.7*(q.random()-.5),0),.030+.035*q.random(),1.0)
    for i in range(34):x=q.choice([-1.35,-.2,.25,.9,1.3,1.6])+.22*q.normal();z=-2.72-.25*q.random();model('grass_medium_02',q.integers(3,9),x,z,.07+.08*q.random(),q.random()*6,.03)
    for i in range(14):model('shrub_sorrel_01',q.integers(1,7),q.choice([-.75,.25,.88,1.25])+.10*q.normal(),-2.60-.12*q.random(),.07+.04*q.random(),q.random()*6,.02)
    def where():
        k=q.random()
        if k<.72:return -1.6+1.75*q.random(),-2.63-.07*abs(q.normal())+.02*q.normal(),.05
        return .48+.20*q.normal(),-2.70+.07*q.normal(),.03
    leaves(620,where)
elif ROW=='fern':
    Z=-2.36;box=(-1.9,1.9,-.06,.92)
    fern(-1.10,-3.16,1.30,5);fern(1.13,-3.12,1.35,5);fern(1.70,-2.80,.9,3);fern(-1.80,-2.85,.9,3);fern(.52,-3.26,.62,2)
else:
    Z=-3.20;box=(-2.1,2.1,-.06,1.05)
    for x,z,s in((-1.85,-3.6,1.1),(-1.05,-3.9,1.15),(-.30,-3.75,.62),(.35,-4.0,.75),(1.0,-3.8,1.15),(1.8,-3.6,1.15)):fern(x,z,s,3)
    for i,(x,z,s) in enumerate(((-.62,-3.6,.34),(.62,-3.62,.30),(.05,-3.5,.2))):o=model('rock_moss_set_02',i+1,x,z,s,i*2,.18);i or mossy(o.data.materials[0],.7,.95)
    for x,z,r,h,n in((-.5,-3.45,.24,.07,1000),(.35,-3.5,.28,.08,1100),(1.3,-3.45,.24,.06,900),(-1.4,-3.45,.24,.06,900)):cushion(x,z,r,h,n)
    leaves(420,lambda:(-2.1+4.2*q.random(),-3.62+.10*q.normal(),.02))
ground.mesh();sun(sc,(-.42,.80,-.38),4.2,'#fff0c4',.12);sun(sc,(.3,.8,.7),1.3,'#eaf3c8',1.4);sky(sc,'#4d5a24','#e6f0c0',.95)
sc.cycles.transparent_max_bounces=24
shoot(sc,S+f'forest-{ROW}.png',*box,Z,WIDE,N)
