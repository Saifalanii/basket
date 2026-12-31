"""The magic lamp. x right (spout), y back, z up. First tools/lamp-cut.py, then: python tools/lamp.py bake"""
import bpy,os,sys,math,numpy as np
from mathutils import Vector
S=os.path.dirname(os.path.abspath(__file__))+'/';MODE=sys.argv[1]
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;col=s.collection
def cr(pts,n):   # a smooth line through points
    p=np.array(pts,float);d=np.r_[0,np.cumsum(np.sqrt(np.linalg.norm(np.diff(p,axis=0),axis=1)))];k=[]
    P=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]);T=np.r_[d[0]-(d[1]-d[0]),d,d[-1]+(d[-1]-d[-2])]
    for t in np.linspace(0,d[-1],n+1):
        i=min(len(p)-2,max(0,np.searchsorted(d,t,'right')-1))+1;a,b,c,e=P[i-1:i+3];ta,tb,tc,te=T[i-1:i+3]
        A1=(tb-t)/(tb-ta)*a+(t-ta)/(tb-ta)*b;A2=(tc-t)/(tc-tb)*b+(t-tb)/(tc-tb)*c;A3=(te-t)/(te-tc)*c+(t-tc)/(te-tc)*e;B1=(tc-t)/(tc-ta)*A1+(t-ta)/(tc-ta)*A2;B2=(te-t)/(te-tb)*A2+(t-tb)/(te-tb)*A3;k.append((tc-t)/(tc-tb)*B1+(t-tb)/(tc-tb)*B2)
    return np.array(k)
V=[];F=[];UV=[];CUT=[];KIND=[];at=0
BANDS={'belly':(.005,.405),'foot':(.412,.560),'lid':(.567,.700),'spout':(.707,.835),'handle':(.842,.915),'curl':(.922,.950),'ring':(.957,.995)}
def grid(P,band,kind,swap=False,wrap=True):
    "P[row][col] points; a strip of the paint of its own"
    global at
    R,C=P.shape[:2];lo,hi=BANDS[band];base=at;V.extend(P.reshape(-1,3).tolist());at+=R*C
    for i in range(R-1):
        for j in range(C-1):
            F.append((base+i*C+j,base+i*C+j+1,base+(i+1)*C+j+1,base+(i+1)*C+j));KIND.append(kind)
            for a,b in((i,j),(i,j+1),(i+1,j+1),(i+1,j)):
                u,v=((a/(R-1)),(b/(C-1))) if swap else ((b/(C-1)),(a/(R-1)));UV.append((.002+.996*u,lo+(hi-lo)*v));CUT.append((b/(C-1),a/(R-1)))
def lathe(line,seg,sx=1,sz=1,flute=None,y0=0):
    a=np.linspace(0,2*math.pi,seg+1);P=np.zeros((len(line),seg+1,3))
    for i,(r,y) in enumerate(line):
        k=np.ones(seg+1) if flute is None else 1+flute(i/(len(line)-1))*(np.abs(np.sin(a*12))-.6)
        P[i,:,0]=max(r,0)*k*np.cos(a)*sx;P[i,:,1]=max(r,0)*k*np.sin(a)*sz;P[i,:,2]=y+y0
    return P
bump=lambda t,a,b,h:h*max(0,math.sin(math.pi*min(1,max(0,(t-a)/(b-a)))))**.6
belly=cr([[.13,-.42],[.36,-.36],[.56,-.20],[.60,-.04],[.50,.11],[.32,.20],[.255,.235]],34);grid(lathe(belly,112,1.12,.92),'belly',0)
foot=cr([[0.001,-.70],[.40,-.70],[.42,-.675],[.37,-.64],[.20,-.58],[.115,-.50],[.14,-.43],[.2,-.40]],30);grid(lathe(foot,144,flute=lambda t:bump(t,.40,.80,.055)),'foot',1)
lid=cr([[.27,.225],[.285,.245],[.25,.275],[.20,.36],[.10,.43],[.045,.46],[.03,.48],[.062,.515],[.066,.55],[.035,.59],[.022,.62],[.001,.70]],44);grid(lathe(lid,144,flute=lambda t:bump(t,.16,.50,.06)),'lid',1)
def pipe(pts,thick,n,seg,band,flat=1,up=0):
    L=cr(pts,n);P=np.zeros((n+1,seg+1,3));a=np.linspace(0,2*math.pi,seg+1)
    for i,p in enumerate(L):
        w=L[min(n,i+1)]-L[max(0,i-1)];w/=np.linalg.norm(w);k=thick(i/n);P[i,:,0]=p[0]-w[1]*np.cos(a)*k;P[i,:,2]=p[1]+w[0]*np.cos(a)*k;P[i,:,1]=np.sin(a)*k*flat
    grid(P[:,::-1],band,2 if band=='spout' else 3,swap=True)
sp=lambda t:.19-.215*t+.095*t*t+.030*max(0,(t-.86)/.14)**2+sum(.013*math.exp(-((t-c)/.012)**2) for c in(.30,.345,.80))
pipe([[.42,-.16],[.68,-.13],[.86,.01],[.95,.19],[1.09,.29]],sp,64,28,'spout',.9)
pipe([[-.50,.06],[-.72,.27],[-.98,.25],[-1.07,.02],[-.93,-.19],[-.70,-.24],[-.52,-.17]],lambda t:.034+.022*math.sin(t*math.pi)+.012*math.exp(-((t-.5)/.02)**2)+.010*math.exp(-((t-.44)/.014)**2)+.010*math.exp(-((t-.56)/.014)**2),56,16,'handle')
pipe([[-.86,.30],[-.98,.40],[-1.10,.38],[-1.10,.29],[-1.03,.29]],lambda t:.034-.018*t,24,12,'curl')
def torus(c,ax,R,r,n=48,m=10,squash=(1,1)):
    ax=Vector(ax).normalized();q=ax.to_track_quat('Z','Y');P=np.zeros((n+1,m+1,3))
    for i in range(n+1):
        a=i/n*2*math.pi
        for j in range(m+1):
            b=j/m*2*math.pi;p=q@Vector(((R+r*math.cos(b))*math.cos(a)*squash[0],(R+r*math.cos(b))*math.sin(a)*squash[1],r*math.sin(b)));P[i,j]=Vector(c)+p
    grid(P[::-1],'ring',3,swap=True)
torus((0,0,.235),(0,0,1),.286,.017,96);torus((0,0,-.40),(0,0,1),.17,.02,64)
d=Vector((.80,0,.60));torus((1.09,0,.29),d,.086,.018,40)
for i in range(12):
    a=i/12*2*math.pi+.13
    if abs(math.cos(a))<.93:
        n=Vector((math.cos(a)/1.12,math.sin(a)/.92,.02));torus((.664*math.cos(a),.546*math.sin(a),.018),n,.035,.0095,20,6)
me=bpy.data.meshes.new('lamp');me.from_pydata(V,[],F);me.shade_smooth();o=bpy.data.objects.new('lamp',me);col.objects.link(o)
u=me.uv_layers.new(name='paint');u.data.foreach_set('uv',np.array(UV,'f').ravel());c2=me.uv_layers.new(name='cut');c2.data.foreach_set('uv',np.array(CUT,'f').ravel());k=me.attributes.new('kind','INT','FACE');k.data.foreach_set('value',KIND);me.uv_layers.active=u
bpy.context.view_layer.objects.active=o;o.select_set(True)
print('faces',len(F)*2)
m=bpy.data.materials.new('gold');m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;N.clear();me.materials.append(m)
out=N.new('ShaderNodeOutputMaterial');B=N.new('ShaderNodeBsdfPrincipled');L.new(B.outputs[0],out.inputs[0])
def M(op,a,b=None,c=None):
    n=N.new('ShaderNodeMath');n.operation=op
    for i,v in enumerate((a,b,c)):
        if v is None:continue
        if isinstance(v,(int,float)):n.inputs[i].default_value=v
        else:L.new(v,n.inputs[i])
    return n.outputs[0]
def step(v,a,b):
    n=N.new('ShaderNodeMapRange');n.interpolation_type='SMOOTHSTEP';lo,hi,t0,t1=(a,b,0,1) if a<b else(b,a,1,0);n.inputs['From Min'].default_value=lo;n.inputs['From Max'].default_value=hi;n.inputs['To Min'].default_value=t0;n.inputs['To Max'].default_value=t1;L.new(v,n.inputs['Value']);return n.outputs[0]
rgb=lambda h:tuple((lambda c:c/12.92 if c<.04045 else((c+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in(1,3,5))+(1,)
def mix(a,b,f):
    n=N.new('ShaderNodeMix');n.data_type='RGBA'
    for i,v in((6,a),(7,b)):
        if isinstance(v,str):n.inputs[i].default_value=rgb(v)
        else:L.new(v,n.inputs[i])
    L.new(f,n.inputs[0]);return n.outputs[2]
tc=N.new('ShaderNodeTexCoord')
def noise(sc,det=4,ro=.6):
    n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=sc;n.inputs['Detail'].default_value=det;n.inputs['Roughness'].default_value=ro;L.new(tc.outputs['Object'],n.inputs['Vector']);return n.outputs[0]
kd=N.new('ShaderNodeAttribute');kd.attribute_name='kind';isb=M('LESS_THAN',kd.outputs['Fac'],.5)
uvn=N.new('ShaderNodeUVMap');uvn.uv_map='cut';t=N.new('ShaderNodeTexImage');t.image=bpy.data.images.load(S+'cut.png');t.image.colorspace_settings.name='Non-Color';L.new(uvn.outputs[0],t.inputs[0])
cut=mix('#969696',t.outputs['Color'],isb);cs=N.new('ShaderNodeSeparateColor');L.new(cut,cs.inputs[0]);raw=N.new('ShaderNodeMix');raw.data_type='FLOAT';L.new(isb,raw.inputs[0]);raw.inputs[2].default_value=.59;L.new(t.outputs['Color'],raw.inputs[3]);h=raw.outputs[0]
# hammered by hand, and knocked about
v=N.new('ShaderNodeTexVoronoi');v.inputs['Scale'].default_value=16;v.feature='SMOOTH_F1';L.new(tc.outputs['Object'],v.inputs['Vector']);ham=v.outputs['Distance']
b1=N.new('ShaderNodeBump');b1.inputs['Strength'].default_value=.10;b1.inputs['Distance'].default_value=.03;L.new(ham,b1.inputs['Height'])
b2=N.new('ShaderNodeBump');b2.inputs['Strength'].default_value=.85;b2.inputs['Distance'].default_value=.016;L.new(h,b2.inputs['Height']);L.new(b1.outputs[0],b2.inputs['Normal'])
b3=N.new('ShaderNodeBump');b3.inputs['Strength'].default_value=.12;b3.inputs['Distance'].default_value=.004;L.new(noise(60,3),b3.inputs['Height']);L.new(b2.outputs[0],b3.inputs['Normal']);L.new(b3.outputs[0],B.inputs['Normal'])
ao=N.new('ShaderNodeAmbientOcclusion');ao.samples=24;ao.inputs['Distance'].default_value=.22;A=ao.outputs['AO']
low=step(h,.46,.20);age=M('MULTIPLY',step(noise(3.2,6,.65),.42,.66),.55)
dark=M('MAXIMUM',M('MULTIPLY',low,.85),M('MULTIPLY',step(A,.70,.30),.8))
c=mix('#f0b44a','#c5852c',age);c=mix(c,'#ffd98a',M('MULTIPLY',step(h,.72,.86),.55));c=mix(c,'#3a2410',dark);c=mix(c,'#3f5a3c',M('MULTIPLY',M('MULTIPLY',dark,step(noise(7),.52,.66)),.45))
rough=M('ADD',M('ADD',.17,M('MULTIPLY',noise(9,5),.14)),M('ADD',M('MULTIPLY',dark,.40),M('MULTIPLY',age,.12)))
L.new(c,B.inputs['Base Color']);L.new(rough,B.inputs['Roughness']);B.inputs['Metallic'].default_value=1
s.render.engine='CYCLES'
if MODE=='look':
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;W=w.node_tree;e=W.nodes.new('ShaderNodeTexEnvironment');e.image=bpy.data.images.load(S+'room.png');W.links.new(e.outputs[0],W.nodes['Background'].inputs[0]);W.nodes['Background'].inputs[1].default_value=1.3
    l=bpy.data.lights.new('a','AREA');l.size=1.2;l.energy=120;a=bpy.data.objects.new('a',l);a.location=(-2.4,-3.4,3.6);col.objects.link(a);a.rotation_euler=(-a.location).to_track_quat('-Z','Y').to_euler()
    cam=bpy.data.cameras.new('c');cam.lens=62;co=bpy.data.objects.new('c',cam);col.objects.link(co);s.camera=co;co.location=(.3,-4.6,.8);co.rotation_euler=(Vector((0,0,-.03))-co.location).to_track_quat('-Z','Y').to_euler();s.cycles.samples=48;s.cycles.use_denoising=True;s.view_settings.view_transform='Standard';s.render.resolution_x=900;s.render.resolution_y=620;s.render.filepath=S+'lamp.png';bpy.ops.render.render(write_still=True)
else:
    s.cycles.samples=10
    def bake(name,sock,color,W=2048,H=1024,kind='EMIT'):
        im=bpy.data.images.new(name,W,H);im.colorspace_settings.name='sRGB' if color else 'Non-Color';t=N.new('ShaderNodeTexImage');t.image=im
        for n in N:n.select=False
        t.select=True;N.active=t
        if kind=='EMIT':E=N.new('ShaderNodeEmission');L.new(sock,E.inputs[0]);L.new(E.outputs[0],out.inputs[0])
        else:L.new(B.outputs[0],out.inputs[0])
        bpy.ops.object.bake(type=kind,margin=5);im.filepath_raw=S+name+'.png';im.file_format='PNG';im.save()
    dk=N.new('ShaderNodeMix');dk.data_type='RGBA';dk.blend_type='MULTIPLY';dk.inputs[0].default_value=.7;L.new(c,dk.inputs[6]);cc=N.new('ShaderNodeCombineColor');[L.new(A,cc.inputs[i]) for i in range(3)];L.new(cc.outputs[0],dk.inputs[7])
    bake('lamp-c',dk.outputs[2],True);bake('lamp-r',rough,False,1024,512);bake('lamp-n',None,False,kind='NORMAL')
    me.calc_loop_triangles();uv=me.uv_layers['paint'].data;cn=me.corner_normals;seen={};O=[];I=[]
    for t in me.loop_triangles:
        for l,vi in zip(t.loops,t.vertices):
            p=me.vertices[vi].co;q=cn[l].vector;w=uv[l].uv;k=(vi,round(w.x,4),round(w.y,4))
            if k not in seen:seen[k]=len(O);O.append((p.x/1.5,p.z/1.5,-p.y/1.5,q.x,q.z,-q.y,w.x,w.y))
            I.append(seen[k])
    print('verts',len(O),'tris',len(I)//3);assert len(O)<65536
    with open(S+'lamp.bin','wb') as f:f.write(np.array([len(O),len(I),0,0,0],'<f4').tobytes());f.write((np.array(O).clip(-1,1)*32767).round().astype('<i2').tobytes());f.write(np.array(I,'<u2').tobytes())
