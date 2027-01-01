"""The cup of the champion, for the toy of the Summit. x right, y back, z up. python cup.py look <sky> <out> <scale> <samples>, or python cup.py bake <out.bin>"""
import bpy,sys,math,numpy as np
from mathutils import Vector,Matrix
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;col=s.collection
tau=2*math.pi;LOOK=sys.argv[1]=='look'
fine=lambda a,b:a if LOOK else b                   # for the picture, and for the game
def mat(n,c,rough,metal=0,coat=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.05;return m
gold=mat('gold',(1.0,.60,.16),.13,1);satin=mat('satin',(1.0,.56,.15),.36,1);leather=mat('leather',(1.0,.40,.07),.34,1);black=mat('black',(.006,.006,.008),.10,0,1);groove=mat('groove',(.10,.035,.006),.5,1)
def facing(V,F,out):
    "turns the faces the right way round: 'axis', away from the middle of the cup, or 'self', out of the thing itself"
    if not out:return F
    P=np.array([tuple(v) for v in V],'d');t=0
    for f in F:
        a,b,c=P[f[0]],P[f[1]],P[f[2]];n=np.cross(b-a,c-a)
        if out=='axis':t+=n@(np.array([a[0],a[1],0]))
        else:t+=sum(P[f[0]]@np.cross(P[f[k]],P[f[k+1]]) for k in range(1,len(f)-1))
    return F if t>0 else [tuple(f)[::-1] for f in F]
def obj(V,F,m,smooth=True,out=None):
    F=facing(V,F,out);me=bpy.data.meshes.new('m');me.from_pydata([tuple(v) for v in V],[],F);o=bpy.data.objects.new('m',me);col.objects.link(o);me.materials.append(m)
    if smooth:me.shade_smooth()
    return o
def soft(P,k=12):
    k=fine(k,max(3,round(k*.42)))
    P=[np.array(p,'d') for p in P];Q=[P[0]]+P+[P[-1]];o=[]
    for i in range(1,len(Q)-2):
        a,b,c,d=Q[i-1:i+3]
        for t in np.linspace(0,1,k,endpoint=False):o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return o+[P[-1]]
def turned(line,m,seg=288,shape=None,smooth=True):
    seg=fine(seg,{384:224,576:216,288:112,192:112}[seg])
    V=[];n=len(line)
    for i in range(seg):
        a=i/seg*tau
        for r,z in line:
            k=shape(a,r,z) if shape else 0;V.append(((r+k)*math.sin(a),-(r+k)*math.cos(a),z))
    F=[(i*n+j,((i+1)%seg)*n+j,((i+1)%seg)*n+j+1,i*n+j+1) for i in range(seg) for j in range(n-1)];return obj(V,F,m,smooth)
step=lambda x,a,b:(lambda t:t*t*(3-2*t))(min(1,max(0,(x-a)/(b-a))))
# --- the base: polished black stone in two steps, with a plate
def block(r,z0,z1,b=.014):
    L=[(0.0001,z0),(r-b,z0)]+[(r-b+b*math.sin(t),z0+b-b*math.cos(t)) for t in np.linspace(0,math.pi/2,8)]+[(r-b+b*math.cos(t),z1-b+b*math.sin(t)) for t in np.linspace(0,math.pi/2,8)]+[(0.0001,z1)]
    o=turned(L,black,192);o.data.shade_auto_smooth(angle=.7) if hasattr(o.data,'shade_auto_smooth') else None;return o
block(.43,0,.055);block(.375,.055,.27)
for r,z,t in((.381,.072,.011),(.381,.253,.008)):turned([(r+t*math.cos(a),z+t*math.sin(a)) for a in np.linspace(0,tau,fine(17,8))],gold)
A=.50;n=40;V=[];F=[]
for z in(.105,.225):
    for i in range(n+1):a=-A+2*A*i/n;V.append((.381*math.sin(a),-.381*math.cos(a),z))
o=obj(V,[(i,i+1,n+2+i,n+1+i) for i in range(n)],satin);o.modifiers.new('s','SOLIDIFY').thickness=-.005;b=o.modifiers.new('b','BEVEL');b.width=.0018;b.segments=2;b.limit_method='ANGLE'
def word(t,size,z,r,m,d=.0025):
    c=bpy.data.curves.new('t','FONT');c.body=t;c.size=size;c.align_x='CENTER';c.align_y='CENTER';c.extrude=d;c.font=bpy.data.fonts.load('/tmp/claude-0/s/212192104062/scratchpad/bl/font.ttf');c.space_character=1.12
    o=bpy.data.objects.new('t',c);col.objects.link(o);me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));bpy.data.objects.remove(o)
    for v in me.vertices:a=v.co.x/r;R=r+v.co.z;v.co=(R*math.sin(a),-R*math.cos(a),z+v.co.y)
    me.materials.clear();me.materials.append(m);q=bpy.data.objects.new('t',me);col.objects.link(q)
word('CHAMPION',.082,.166,.3865,groove)
# --- the foot: a ribbed dome that draws up to a neck
def ribs(many,lo,hi,deep):
    return lambda a,r,z:-deep*step(z,lo,lo+.018)*(1-step(z,hi-.03,hi))*abs(math.sin(a*many/2))**-0 *(1-abs(math.cos(a*many/2))**.6) if lo<z<hi else 0
turned([(0.0001,.27)]+soft([(.262,.27),(.272,.279),(.262,.290),(.244,.294),(.240,.302),(.212,.327),(.150,.350),(.092,.372),(.066,.398),(.060,.412)]),gold,384,ribs(28,.298,.378,.012))
turned(soft([(.056,.408),(.082,.414),(.088,.424),(.080,.434),(.055,.438)],6),gold)
# --- the cup stands on a basketball
R=.172;ZB=.588;U,W=fine((640,320),(64,40));V=[];F=[];M=[]
rot=np.array((Matrix.Rotation(.42,3,'X')@Matrix.Rotation(.35,3,'Y')@Matrix.Rotation(.62,3,'Z')))
t=np.linspace(0,math.pi,W+1);a=np.linspace(0,tau,U,endpoint=False);T,AA=np.meshgrid(t,a,indexing='ij');N=np.stack([np.sin(T)*np.cos(AA),np.sin(T)*np.sin(AA),np.cos(T)],-1).reshape(-1,3);Q=N@rot
d=np.minimum(np.minimum(abs(Q[:,0]),abs(Q[:,1])),abs(abs(Q[:,0])-np.sqrt(.30+.22*Q[:,1]**2+0*Q[:,2])));seam=np.clip(1-(d/.046)**2,0,1)**.5*fine(1,0)
gr=np.random.default_rng(1);idx=np.arange(6500)+.5;ph=np.arccos(1-2*idx/6500);th=math.pi*(1+5**.5)*idx;P=np.stack([np.cos(th)*np.sin(ph),np.sin(th)*np.sin(ph),np.cos(ph)],-1)
from mathutils.kdtree import KDTree
k=KDTree(len(P));[k.insert(p,i) for i,p in enumerate(P)];k.balance();near=np.array([k.find(q)[2] for q in Q]);pebble=fine(1,0)*np.exp(-(near/.0125)**2)*(1-np.clip(1.6-(d/.05),0,1))
V=(N*(R*(1-.075*seam+.0075*pebble))[:,None]+[0,0,ZB]);F=[(i*U+j,(i+1)*U+j,(i+1)*U+(j+1)%U,i*U+(j+1)%U) for i in range(W) for j in range(U)];o=obj(V,F,leather);o.data.materials.append(groove)
deep=seam>.35;o.data.polygons.foreach_set('material_index',[1 if sum(deep[list(f)])>=3 else 0 for f in F])
# --- leaves hold the ball from above and from below
def leaf(a0,prof,width,m=gold,curl=.0):
    n,w=36,fine(14,8);L=soft(prof,max(2,36//(len(prof)-1)));n=len(L);V=[]
    for i,(r,z) in enumerate(L):
        t=i/(n-1);h=width*(math.sin(math.pi*min(1,.16+.84*t)))**.62*(1-.10*abs(math.sin(t*math.pi*4.5)))
        for j in range(w+1):
            u=j/w*2-1;rr=r+.010*(1-abs(u)**1.4)*(1-t*.5)+.006*math.exp(-(u/.13)**2)*(1-t);a=a0+h*u/max(r,.05);V.append((rr*math.sin(a),-rr*math.cos(a),z))
    o=obj(V,[(i*(w+1)+j,i*(w+1)+j+1,(i+1)*(w+1)+j+1,(i+1)*(w+1)+j) for i in range(n-1) for j in range(w)],m);q=o.modifiers.new('s','SOLIDIFY');q.thickness=.006;q.offset=-1;return o
for i in range(8):
    a=i/8*tau+tau/16
    leaf(a,[(.060,.432),(.100,.438),(.134,.458),(.160,.490),(.180,.512),(.200,.514)],.047)
# --- the bowl
BZ=.742
bowl=[(.060,BZ),(.110,BZ+.006),(.190,BZ+.040),(.250,BZ+.098),(.272,BZ+.160),(.277,BZ+.20),(.284,BZ+.30),(.300,BZ+.42),(.324,BZ+.500),(.356,BZ+.548)]
def gad(a,r,z):
    x=z-BZ;k=step(x,.004,.03)*(1-step(x,.150+.0,.172));return .017*k*(abs(math.sin(a*12))**.75-.45)
turned(soft(bowl,26),gold,576,gad)
turned(soft([(.356,BZ+.548),(.365,BZ+.556),(.363,BZ+.566),(.352,BZ+.567),(.342,BZ+.556),(.312,BZ+.51),(.288,BZ+.42),(.275,BZ+.28),(.24,BZ+.12),(.12,BZ+.05),(.0001,BZ+.045)],12),satin)
turned(soft([(.070,BZ-.016),(.102,BZ-.012),(.110,BZ-.002),(.100,BZ+.009),(.065,BZ+.012)],6),gold)
for z,r,t in((BZ+.186,.277,.0075),(BZ+.445,.3055,.006),(BZ+.492,.3205,.006)):turned([(r+t*math.cos(a),z+t*math.sin(a)) for a in np.linspace(0,tau,fine(13,7))],gold)
# beads between the two upper rings
bpy.ops.mesh.primitive_uv_sphere_add(segments=fine(14,7),ring_count=fine(8,5),radius=.0125);bd=bpy.context.object;bd.data.shade_smooth();bd.data.materials.append(gold)
for i in range(72):q=bpy.data.objects.new('b',bd.data);q.location=((.3135)*math.sin(i/72*tau),-(.3135)*math.cos(i/72*tau),BZ+.4685);col.objects.link(q)
bpy.data.objects.remove(bd)
# --- a laurel wreath on the front and on the back, round a star
ra=lambda z:float(np.interp(z,*(lambda L:([q[1] for q in L],[q[0] for q in L]))(soft(bowl,26))))
def onto(x,z,h,back):
    x*=K;z=WZ+(z-WZ)*K*.92;r=ra(z)+h;a=x/.29+(math.pi if back else 0);return (r*math.sin(a),-r*math.cos(a),z)
WZ=BZ+.316;K=1.24
def patch(G,back,m=gold):
    "a grid of (x,z,height) laid on the bowl"
    n,w=len(G),len(G[0]);obj([onto(*p,back) for g in G for p in g],[(i*w+j,i*w+j+1,(i+1)*w+j+1,(i+1)*w+j) for i in range(n-1) for j in range(w-1)],m,True,'axis')
for back in(0,1):
    for side in(-1,1):
        stem=[(side*.098*math.sin(t),WZ-.098*math.cos(t)*1.0) for t in np.linspace(.12,2.62,40)]
        G=[]
        for i,(x,z) in enumerate(stem):
            x2,z2=stem[min(39,i+1)];x1,z1=stem[max(0,i-1)];dx,dz=x2-x1,z2-z1;l=math.hypot(dx,dz);nx,nz=-dz/l,dx/l;G.append([(x+nx*.0042*u,z+nz*.0042*u,-.002+.0085*math.sqrt(max(0,1-u*u))) for u in np.linspace(-1,1,9)])
        patch(G,back)
        for i in range(3,39,4):
            x,z=stem[i];x2,z2=stem[i+1];an=math.atan2(z2-z,x2-x)
            for e in(-1,1):
                b=an+e*.62;L=.050-.014*i/39;G=[]
                for t in np.linspace(0,1,16):
                    w=.0125*math.sin(math.pi*t**.8)**.9+1e-4;bb=b-e*.35*t;cx=x+L*t*math.cos(bb);cz=z+L*t*math.sin(bb)
                    G.append([(cx-math.sin(bb)*w*u,cz+math.cos(bb)*w*u,-.002+(.0125*(1-u*u)**.6-.004*math.exp(-(u/.14)**2))*math.sin(math.pi*min(1,t*1.0+.05))**.5*(1)+.003*t) for u in np.linspace(-1,1,11)])
                patch(G,back)
    V=[onto(0,WZ+.0,.020,back)]
    for i in range(10):r=.056 if i%2==0 else .0235;V.append(onto(r*math.sin(i/10*tau),WZ+r*math.cos(i/10*tau),.0005,back))
    obj(V,[(0,1+(i+1)%10,1+i) for i in range(10)],gold,False,'axis')
# --- the handles: they spring from under the lip, swing out and curl up below
def rope(P,rad,m=gold,seg=20):
    seg=fine(seg,11)
    C=[np.array(p) for p in soft(P,16)];n=len(C);V=[]
    for i,c in enumerate(C):
        tn=C[min(n-1,i+1)]-C[max(0,i-1)];tn/=np.linalg.norm(tn);sd=np.array([0,1.,0]);up=np.cross(tn,sd);r=rad(i/(n-1))
        for j in range(seg):a=j/seg*tau;V.append(c+(sd*math.cos(a)*1.12+up*math.sin(a))*r)
    o=obj(V,[(i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j) for i in range(n-1) for j in range(seg)]+[tuple(range(seg))[::-1],tuple((n-1)*seg+j for j in range(seg))],m,True,'self');return o
def spiral(cx,cz,r0,r1,a0,a1,n):return [(cx+(r0+(r1-r0)*t)*math.cos(a0+(a1-a0)*t),0,cz+(r0+(r1-r0)*t)*math.sin(a0+(a1-a0)*t)) for t in np.linspace(0,1,n)]
for e in(-1,1):
    f=lambda L:[(e*x,y,z) for x,y,z in L]
    top=spiral(.385,BZ+.440,.014,.046,-1.2,-1.2+math.pi*1.95,9)        # the upper curl
    main=[(.470,0,BZ+.505),(.530,0,BZ+.462),(.552,0,BZ+.385),(.535,0,BZ+.295),(.480,0,BZ+.215),(.405,0,BZ+.160),(.335,0,BZ+.130)]
    low=spiral(.318,BZ+.088,.040,.012,1.15,1.15+math.pi*1.7,8)
    rope(f([(.300,0,BZ+.455),(.345,0,BZ+.492),(.405,0,BZ+.515)]+main+low[1:]),lambda t:.0175+.0075*math.sin(math.pi*min(1,t*1.15))**1.0-.011*step(t,.80,1))
    rope(f([(.452,0,BZ+.512),(.420,0,BZ+.478),(.405,0,BZ+.440),(.425,0,BZ+.412),(.452,0,BZ+.425),(.447,0,BZ+.447)]),lambda t:.014-.006*t)
    rope(f([(.522,0,BZ+.275),(.478,0,BZ+.268),(.452,0,BZ+.298),(.468,0,BZ+.330),(.494,0,BZ+.320),(.486,0,BZ+.302)]),lambda t:.0135-.006*t)
    for p,r in(((.447,0,BZ+.440),.0165),((.484,0,BZ+.308),.0160),((.322,0,BZ+.088),.0175)):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=24,ring_count=14,location=(e*p[0],0,p[2]));o=bpy.context.object;o.data.shade_smooth();o.data.materials.append(gold)
    for p in((.300,0,BZ+.455),):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.028,segments=24,ring_count=14,location=(e*p[0],0,p[2]));o=bpy.context.object;o.scale=(.6,1.1,1);o.data.shade_smooth();o.data.materials.append(gold)
# ---
if sys.argv[1]=='look':
    HDR,OUT,SC,N=sys.argv[2],sys.argv[3],float(sys.argv[4]),int(sys.argv[5])
    g=np.random.default_rng(4);C=[mat('p%d'%i,c,.35) for i,c in enumerate(((1,.54,.02),(.95,.03,.22),(.95,.9,.8),(.01,.55,.47),(.22,.06,.9)))]
    for i in range(520):
        r=.285*math.sqrt(g.uniform());a=g.uniform(0,tau);w,h=((.012,.045),(.016,.028),(.02,.02))[i%3];z=BZ+.452+.075*(1-(r/.29)**2)+g.uniform(0,.02)
        M=Matrix.Translation((r*math.cos(a),r*math.sin(a),z))@Matrix.Rotation(g.uniform(0,6),4,'Z')@Matrix.Rotation(g.uniform(-.7,.7),4,'X')@Matrix.Rotation(g.uniform(-.7,.7),4,'Y');q=[];b=g.uniform(.3,1.2)
        for y in np.linspace(-1,1,6):
            for x in(-1,1):q.append(M@Vector((x*w,y*h,b*h*y*y)))
        obj(q,[(k*2,k*2+1,k*2+3,k*2+2) for k in range(5)],C[i%5],False)
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;X,L=w.node_tree.nodes,w.node_tree.links;e=X.new('ShaderNodeTexEnvironment');e.image=bpy.data.images.load(HDR);mp=X.new('ShaderNodeMapping');mp.inputs['Rotation'].default_value=(0,0,1.2);tc=X.new('ShaderNodeTexCoord');L.new(tc.outputs['Generated'],mp.inputs[0]);L.new(mp.outputs[0],e.inputs[0]);L.new(e.outputs[0],X['Background'].inputs[0]);X['Background'].inputs[1].default_value=1
    fl=obj([(-9,-9,0),(9,-9,0),(9,1.7,0),(-9,1.7,0),(9,1.7,9),(-9,1.7,9)],[(0,1,2,3),(3,2,4,5)],mat('wall',(.13,.022,.62),.55),False);fl.visible_glossy=False
    c=bpy.data.cameras.new('c');c.lens=float(sys.argv[6]) if len(sys.argv)>6 else 66;k=bpy.data.objects.new('c',c);col.objects.link(k);k.location=(0,-4.1,1.72);k.rotation_euler=(Vector((0,0,.66))-k.location).to_track_quat('-Z','Y').to_euler();s.camera=k
    l=bpy.data.lights.new('k','AREA');l.energy=38;l.size=1.2;l.color=(1,.93,.82);q=bpy.data.objects.new('k',l);col.objects.link(q);q.location=(-1.6,-1.8,2.6);q.rotation_euler=(Vector((0,0,.6))-q.location).to_track_quat('-Z','Y').to_euler()
    s.render.engine='CYCLES';s.cycles.samples=N;s.cycles.use_denoising=True;s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.render.resolution_x=int(1000*SC);s.render.resolution_y=int(1250*SC);s.render.filepath=OUT;bpy.ops.render.render(write_still=True)
else:
    # all that is made of one thing together; how much light gets into the corners goes along
    D=bpy.context.evaluated_depsgraph_get();got={m.name:[] for m in(gold,satin,leather,black,groove)};BIG=1.10;DOWN=-.845
    for o in [o for o in col.objects if o.type=='MESH']:
        me=bpy.data.meshes.new_from_object(o.evaluated_get(D));me.transform(o.matrix_world);got[me.materials[0].name].append(me)
    whole=[]
    for n,l in got.items():
        O=[bpy.data.objects.new(n,m) for m in l];[col.objects.link(o) for o in O]
        if len(O)>1:
            bpy.ops.object.select_all(action='DESELECT')
            for o in O:o.select_set(True)
            bpy.context.view_layer.objects.active=O[0];bpy.ops.object.join()
        whole.append(O[0])
    for o in [o for o in col.objects if o not in whole]:bpy.data.objects.remove(o)
    s.render.engine='CYCLES';s.cycles.samples=32;w=bpy.data.worlds.new('w');s.world=w;w.light_settings.distance=.22;head=[];blob=[]
    for o in whole:
        me=o.data;bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
        while me.color_attributes:me.color_attributes.remove(me.color_attributes[0])
        c=me.color_attributes.new('ao','FLOAT_COLOR','POINT');me.color_attributes.active_color=c;bpy.ops.object.bake(type='AO',target='VERTEX_COLORS')
        ao=[v.color[0] for v in me.color_attributes['ao'].data];me.calc_loop_triangles();cn=me.corner_normals;seen={};V=[];I=[]
        for t in me.loop_triangles:
            for l,vi in zip(t.loops,t.vertices):
                p=me.vertices[vi].co;q=cn[l].vector;k=(vi,round(q.x,1),round(q.y,1),round(q.z,1))
                if k not in seen:seen[k]=len(V);V.append((p.x*BIG,p.z*BIG+DOWN,-p.y*BIG,q.x,q.z,-q.y,min(1,max(.12,ao[vi])),0))
                I.append(seen[k])
        assert len(V)<65536,(o.name,len(V));head+=[len(V),len(I),0,0,0];blob.append((np.array(V,'<f4'),np.array(I,'<u2')));print('PART',o.name,len(V),len(I)//3,'ao',np.percentile(ao,[2,25,75]))
    with open(sys.argv[2],'wb') as f:
        f.write(np.array(head,'<f4').tobytes())
        for v,i in blob:f.write((np.concatenate([v[:,:3]/1.5,v[:,3:]],1).clip(-1,1)*32767).round().astype('<i2').tobytes())
        for v,i in blob:f.write(i.tobytes())
