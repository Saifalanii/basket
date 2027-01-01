"""Helpers for the streets of Paris, London and Tokyo. One metre is SC units; the case is as tall as a door."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from indoors import *
import random
A=os.environ.get('HAVEN','../ph/a/');SK=os.environ.get('SKIES','../ph/sk/')
def raw(V,F,m=None,smooth=False,name='raw'):
    "points in the game's axes"
    me=bpy.data.meshes.new(name);me.from_pydata([P(*v) for v in V],[],F);o=bpy.data.objects.new(name,me);bpy.context.scene.collection.objects.link(o)
    if smooth:me.shade_smooth()
    if m:me.materials.append(m)
    return o
def quad(a,b,c,d,m,uv=None):
    o=raw([a,b,c,d],[(0,1,2,3)],m);l=o.data.uv_layers.new();[setattr(l.data[i],'uv',q) for i,q in enumerate(uv or((0,0),(1,0),(1,1),(0,1)))];return o
def glow(name,c,power):
    m=bpy.data.materials.new(name);m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;N.clear();O=N.new('ShaderNodeOutputMaterial');e=N.new('ShaderNodeEmission');e.inputs[0].default_value=lin(c);e.inputs[1].default_value=power;L.new(e.outputs[0],O.inputs[0]);return m
def pane(name='pane',tint='#cfe0dc',rough=.02):
    "window glass: mirrors, and lets the light through"
    m=bpy.data.materials.new(name);m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;N.clear();O=N.new('ShaderNodeOutputMaterial');g=N.new('ShaderNodeBsdfGlossy');g.inputs['Roughness'].default_value=rough;t=N.new('ShaderNodeBsdfTransparent');t.inputs[0].default_value=lin(tint);f=N.new('ShaderNodeFresnel');f.inputs[0].default_value=1.6;x=N.new('ShaderNodeMixShader');L.new(f.outputs[0],x.inputs[0]);L.new(t.outputs[0],x.inputs[1]);L.new(g.outputs[0],x.inputs[2]);L.new(x.outputs[0],O.inputs[0]);return m
def warm(name,power,k):
    "the glass of a lamp that is on: it glows, more so low down and in the middle, and lets the sky through"
    m=bpy.data.materials.new(name);m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;N.clear();O=N.new('ShaderNodeOutputMaterial');e=N.new('ShaderNodeEmission');e.inputs[0].default_value=lin('#ff9a35');e.inputs[1].default_value=power;t=N.new('ShaderNodeBsdfTransparent');x=N.new('ShaderNodeMixShader');x.inputs[0].default_value=k;L.new(t.outputs[0],x.inputs[1]);L.new(e.outputs[0],x.inputs[2]);L.new(x.outputs[0],O.inputs[0]);return m
def cloth(name,c,sheen=.4,through=.35):
    m=paint(name,c,.85);b=m.node_tree.nodes['Principled BSDF'];N,L=m.node_tree.nodes,m.node_tree.links;t=N.new('ShaderNodeBsdfTranslucent');t.inputs[0].default_value=lin(c);x=N.new('ShaderNodeMixShader');x.inputs[0].default_value=through;O=N['Material Output'];L.new(b.outputs[0],x.inputs[1]);L.new(t.outputs[0],x.inputs[2]);L.new(x.outputs[0],O.inputs[0]);return m
def sky(file,turn,power,seen=1,gamma=1,tint=(1,1,1),tip=0):
    "the sky lights everything; turn in degrees"
    w=bpy.data.worlds.new('w');bpy.context.scene.world=w;w.use_nodes=True;N,L=w.node_tree.nodes,w.node_tree.links;e=N.new('ShaderNodeTexEnvironment');e.image=bpy.data.images.load(SK+file);c=N.new('ShaderNodeTexCoord');m=N.new('ShaderNodeMapping');m.inputs['Rotation'].default_value=(math.radians(tip),0,math.radians(turn));L.new(c.outputs['Generated'],m.inputs[0]);L.new(m.outputs[0],e.inputs[0])
    b=N['Background'];b.inputs[1].default_value=power;L.new(e.outputs[0],b.inputs[0]);q=N.new('ShaderNodeBackground');q.inputs[1].default_value=power*seen;g=N.new('ShaderNodeGamma');g.inputs[1].default_value=gamma;h=N.new('ShaderNodeMix');h.data_type='RGBA';h.blend_type='MULTIPLY';h.inputs[0].default_value=1;h.inputs[7].default_value=(*tint,1);L.new(e.outputs[0],g.inputs[0]);L.new(g.outputs[0],h.inputs[6]);L.new(h.outputs[2],q.inputs[0])
    p=N.new('ShaderNodeLightPath');x=N.new('ShaderNodeMixShader');L.new(p.outputs['Is Camera Ray'],x.inputs[0]);L.new(b.outputs[0],x.inputs[1]);L.new(q.outputs[0],x.inputs[2]);L.new(x.outputs[0],N['World Output'].inputs[0])
def lathe(pr,m,x=0,y=0,z=0,n=32,sq=1):
    V=[];F=[];k=len(pr)
    for j in range(n):
        a=2*math.pi*j/n;V+=[(x+r*math.cos(a),y+h,z+r*math.sin(a)*sq) for r,h in pr]
    for j in range(n):
        for i in range(k-1):F.append((j*k+i,j*k+i+1,((j+1)%n)*k+i+1,((j+1)%n)*k+i))
    o=raw(V,F,m,True);active(o);bpy.ops.object.shade_auto_smooth(angle=.7);return mesh(o)
def letters(s,font,size,at,turn,m,depth=.02,align='CENTER'):
    "raised letters that stand upright at a place; turn 0 faces the viewer, 90 degrees faces to the right"
    c=bpy.data.curves.new('t','FONT');c.body=s;c.font=bpy.data.fonts.load(font,check_existing=True);c.size=size;c.extrude=depth;c.bevel_depth=depth*.3;c.align_x=align;c.align_y='CENTER'
    o=bpy.data.objects.new('t',c);bpy.context.scene.collection.objects.link(o);o.location=P(*at);o.rotation_euler=(math.pi/2,0,turn);c.materials.append(m);return o
def lamp(at,power,colour,r=.1):
    l=bpy.data.lights.new('p','POINT');l.energy=power;l.color=lin(colour)[:3];l.shadow_soft_size=r;o=bpy.data.objects.new('p',l);bpy.context.scene.collection.objects.link(o);o.location=P(*at);return o
def copies(src,at,turn=0,size=1):
    "another one of a scan that is there already, without its weight"
    e=group([],at,turn,size)
    for o in src.children_recursive:
        if o.type!='MESH':continue
        q=bpy.data.objects.new(o.name,o.data);bpy.context.scene.collection.objects.link(q);q.parent=e;q.matrix_parent_inverse.identity();bpy.context.view_layer.update();q.matrix_local=src.matrix_world.inverted()@o.matrix_world
    return e
def tint(e,f):
    "changes the materials of a scan: f(material, principled)"
    for m in {s.material for o in e.children_recursive if o.type=='MESH' for s in o.material_slots if s.material}:f(m,next((n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None))
def recolour(m,b,c,keep=.0,gain=1.0):
    "the pattern of a photograph in another colour"
    N,L=m.node_tree.nodes,m.node_tree.links;s=b.inputs['Base Color'];
    if not s.is_linked:s.default_value=lin(c);return
    f=s.links[0].from_socket;g=N.new('ShaderNodeRGBToBW');L.new(f,g.inputs[0]);r=N.new('ShaderNodeMath');r.operation='MULTIPLY';r.inputs[1].default_value=gain;L.new(g.outputs[0],r.inputs[0]);x=N.new('ShaderNodeMix');x.data_type='RGBA';x.blend_type='MULTIPLY';x.inputs[0].default_value=1;x.inputs[6].default_value=lin(c);L.new(r.outputs[0],x.inputs[7]);y=N.new('ShaderNodeMix');y.data_type='RGBA';y.inputs[0].default_value=keep;L.new(x.outputs[2],y.inputs[6]);L.new(f,y.inputs[7]);L.new(y.outputs[2],s)

# Hundreds of small things are gathered by material and become one mesh each, in flush(): that takes a second, not minutes.
PILE={}
def heap(V,F,m,smooth=False):
    p=PILE.setdefault((m.name,smooth),[m,[],[],0]);V=np.asarray(V,'d').reshape(-1,3);p[1].append(V);p[2]+=[tuple(i+p[3] for i in f) for f in F];p[3]+=len(V)
def flush():
    for (n,s),(m,V,F,_) in PILE.items():
        V=np.concatenate(V);me=bpy.data.meshes.new(n);me.from_pydata(np.c_[V[:,0],-V[:,2],V[:,1]].tolist(),[],F)
        if s:me.shade_smooth()
        o=bpy.data.objects.new(n,me);bpy.context.scene.collection.objects.link(o);me.materials.append(m)
        if s:active(o);bpy.ops.object.shade_auto_smooth(angle=.7)
    PILE.clear()
_C=[(a,b,c) for a in(-1,1) for b in(-1,1) for c in(-1,1)]
def _cham():
    V=[];F=[];at={}
    for c in _C:
        for k in range(3):at[c,k]=len(V);V.append((c,k))
    f=lambda *q:tuple(at[x] for x in q)
    for k in range(3):
        i,j=[q for q in range(3) if q!=k]
        for s in(-1,1):
            def c(a,b):v=[0,0,0];v[k]=s;v[i]=a;v[j]=b;return tuple(v),k
            F.append(f(c(-1,-1),c(1,-1),c(1,1),c(-1,1)))
        for a in(-1,1):
            for b in(-1,1):
                def e(t):v=[0,0,0];v[k]=t;v[i]=a;v[j]=b;return tuple(v)
                F.append(f((e(-1),i),(e(1),i),(e(1),j),(e(-1),j)))
    for c in _C:F.append(f((c,0),(c,1),(c,2)))
    return V,F
_BV,_BF=_cham();_S=np.array([c for c,_ in _BV],'d');_K=np.array([[0 if q==k else 1 for q in range(3)] for _,k in _BV],'d')
_ctr=lambda f:np.mean([_S[i]*(1-.1*_K[i]) for i in f],0)
_BF=[f if np.dot(np.cross(*(lambda P:(P[1]-P[0],P[2]-P[0]))([_S[i]*(1-.1*_K[i]) for i in f])),_ctr(f))>0 else f[::-1] for f in _BF]
def box(x0,x1,y0,y1,z0,z1,m=None,bev=.02,seg=1,name=''):
    a=np.array([(x0+x1)/2,(y0+y1)/2,(z0+z1)/2]);h=np.abs(np.array([x1-x0,y1-y0,z1-z0]))/2;b=min(max(bev,1e-4),h.min()*.9);heap(a+_S*(h-b*_K),_BF,m)
def _frame(w):
    w=w/np.linalg.norm(w);r=np.array([.13,.2,.97]) if abs(w[2])<.9 else np.array([1,.1,0]);u=np.cross(w,r);u/=np.linalg.norm(u);return u,np.cross(w,u)
def rod(a,b,r,m=None,n=12,bev=0,r2=None):
    a,b=np.array(a,'d'),np.array(b,'d');u,v=_frame(b-a);t=np.linspace(0,2*math.pi,n,endpoint=False);c=np.cos(t)[:,None]*u+np.sin(t)[:,None]*v;r2=r if r2 is None else r2
    heap(np.r_[a+c*r,b+c*r2],[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]+[tuple(range(n))[::-1],tuple(range(n,2*n))],m,True)
def tube(P0,r,m,n=10):
    P0=[np.array(p,'d') for p in P0]
    for a,b in zip(P0,P0[1:]):rod(a,b,r,m,n)
    for p in P0[1:-1]:ball(*p,r,m,n=n)
def ball(x,y,z,r,m=None,sx=1,sy=1,sz=1,n=24):
    k=max(4,n//2);V=[(x+r*sx*math.sin(math.pi*i/k)*math.cos(2*math.pi*j/n),y+r*sy*math.cos(math.pi*i/k),z+r*sz*math.sin(math.pi*i/k)*math.sin(2*math.pi*j/n)) for i in range(k+1) for j in range(n)]
    heap(V,[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(k) for j in range(n)],m,True)
def ring(x,y,z,R,r,m=None,axis='z',n=20,k=6):
    V=[]
    for i in range(n):
        a=2*math.pi*i/n
        for j in range(k):b=2*math.pi*j/k;q=R+r*math.cos(b);p=(q*math.cos(a),q*math.sin(a),r*math.sin(b));V.append((x+p[0],y+p[1],z+p[2]) if axis=='z' else (x+p[2],y+p[1],z+p[0]) if axis=='x' else (x+p[0],y+p[2],z+p[1]))
    heap(V,[(i*k+j,((i+1)%n)*k+j,((i+1)%n)*k+(j+1)%k,i*k+(j+1)%k) for i in range(n) for j in range(k)],m,True)
def leaves(pts,size,m,seed,up=.4):
    r=np.random.default_rng(seed);V=[];F=[]
    for p in pts:
        a,b=r.uniform(0,6.28),r.uniform(-.5,1);d=np.array([math.cos(a),up*b+.2,math.sin(a)]);s=np.cross(d,[.2,1,.1]);s/=np.linalg.norm(s);q=size*r.uniform(.6,1.2);i=len(V);V+=[p,p+d*q*.5+s*q*.32,p+d*q,p+d*q*.5-s*q*.32];F.append((i,i+1,i+2,i+3))
    heap(V,F,m)
_shoot=shoot
def shoot(*a,**k):flush();_shoot(*a,**k)
def card(file,z,x0,x1,y0,y1,power):
    "a picture far away, that shines by itself"
    m=bpy.data.materials.new('card');m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;N.clear();O=N.new('ShaderNodeOutputMaterial');e=N.new('ShaderNodeEmission');e.inputs[1].default_value=power;i=N.new('ShaderNodeTexImage');i.image=bpy.data.images.load(file);i.extension='EXTEND';L.new(i.outputs[0],e.inputs[0]);L.new(e.outputs[0],O.inputs[0])
    o=quad((x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z),m);o.visible_diffuse=o.visible_shadow=False;return o
def wet(m,dark=.55,lo=.38,hi=.60,scale=.55):
    "puddles: smooth and dark where the noise is low"
    N,L=m.node_tree.nodes,m.node_tree.links;b=N['Principled BSDF'];t=N.new('ShaderNodeNewGeometry');n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=4;L.new(t.outputs['Position'],n.inputs['Vector'])
    r=N.new('ShaderNodeMapRange');r.inputs[1].default_value=lo;r.inputs[2].default_value=hi;r.interpolation_type='SMOOTHSTEP';L.new(n.outputs[0],r.inputs[0])
    c=b.inputs['Base Color'];f=c.links[0].from_socket;x=N.new('ShaderNodeMix');x.data_type='RGBA';x.blend_type='MULTIPLY';x.inputs[0].default_value=1;L.new(f,x.inputs[6]);q=N.new('ShaderNodeMapRange');q.inputs[3].default_value=dark;L.new(r.outputs[0],q.inputs[0]);L.new(q.outputs[0],x.inputs[7]);L.new(x.outputs[2],c)
    ro=b.inputs['Roughness'];f=ro.links[0].from_socket if ro.is_linked else None;y=N.new('ShaderNodeMix');y.inputs[2].default_value=.04;L.new(r.outputs[0],y.inputs[0]);y.inputs[3].default_value=.5
    if f:L.new(f,y.inputs[3])
    L.new(y.outputs[0],ro);no=b.inputs['Normal'];B=no.links[0].from_node;st=B.inputs['Strength'];k=N.new('ShaderNodeMapRange');k.inputs[3].default_value=st.default_value*.07;k.inputs[4].default_value=st.default_value;L.new(r.outputs[0],k.inputs[0]);L.new(k.outputs[0],st)
def mist(z,k,c,power,y0=-11.4,y1=10,top=0):
    "a veil between things far away, thicker below"
    m=bpy.data.materials.new('mist');m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;N.clear();O=N.new('ShaderNodeOutputMaterial');e=N.new('ShaderNodeEmission');e.inputs[0].default_value=lin(c);e.inputs[1].default_value=power;t=N.new('ShaderNodeBsdfTransparent');q=N.new('ShaderNodeMixShader');L.new(t.outputs[0],q.inputs[1]);L.new(e.outputs[0],q.inputs[2]);u=N.new('ShaderNodeTexCoord');y=N.new('ShaderNodeSeparateXYZ');L.new(u.outputs['Generated'],y.inputs[0]);r=N.new('ShaderNodeMapRange');r.inputs[3].default_value=k;r.inputs[4].default_value=top;r.interpolation_type='SMOOTHSTEP';L.new(y.outputs['Z'],r.inputs[0]);L.new(r.outputs[0],q.inputs[0]);L.new(q.outputs[0],O.inputs[0])
    o=quad((-150,y0,z),(150,y0,z),(150,y1,z),(-150,y1,z),m);o.visible_diffuse=o.visible_shadow=o.visible_glossy=False
_area=area
def area(*q,**k):
    a=_area(*q,**k);a.visible_glossy=False;return a
def shrink(s,zp,f=lambda o:True):
    "everything there is so far becomes smaller, seen from a point on the floor: the case is as high as a house door then"
    from mathutils import Matrix
    flush();bpy.context.view_layer.update();p=Vector(P(0,FL,zp));M=Matrix.Translation(p)@Matrix.Scale(s,4)@Matrix.Translation(-p)
    for o in [o for o in bpy.context.scene.collection.all_objects if not o.parent and f(o)]:
        o.matrix_world=M@o.matrix_world
        if o.type=='LIGHT':
            o.data.energy*=s*s
            if o.data.type=='POINT':o.data.shadow_soft_size*=s
def sink(a,b,c,e=0,start=0):
    "the heap so far is far away: a flatter, b narrower, c lower for each step further away (and e to the side), so that it is seen above the ground at hand"
    for p in PILE.values():
        V=np.concatenate(p[1]);D=6.785-V[:,2];V[:,1]=1.8+(V[:,1]-1.8)*a-c*np.maximum(0,D-start);V[:,0]=V[:,0]*b+e*D;p[1]=[V]
    flush()
