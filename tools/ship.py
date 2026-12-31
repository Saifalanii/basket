"""The ship in the bottle. Its hull, masts and ropes are https://polyhaven.com/a/dutch_ship_medium (CC0, the gltf at 1k), made
lighter for a phone; its sails and pennants are new. Run with Blender's python: ship.py <folder of the gltf> <out folder>, and
then once more with `paint` as a third word, with a python that has Pillow, for the pictures."""
import sys, numpy as np
SRC,OUT=sys.argv[1].rstrip('/')+'/',sys.argv[2].rstrip('/')+'/'
if 'paint' in sys.argv[3:]:
    from PIL import Image,ImageDraw,ImageFilter
    Image.open(OUT+'ship.png').convert('RGB').save(OUT+'ship.jpg',quality=86)
    # Two cloths side by side: the one with the ball, and a plain one.
    N=512;r=np.random.default_rng(4)
    def soft(w,h,s):
        n=Image.fromarray((r.random((h,w))*255).astype('u1')).filter(ImageFilter.GaussianBlur(s));n=np.asarray(n,float);return (n-n.mean())/n.std()
    def cloth(ball):
        y,x=np.mgrid[0:N,0:N]/N
        c=np.ones((N,N,3))*np.array([.985,.945,.85])
        if ball:
            S=4;m=Image.new('L',(N*S,N*S),0);d=ImageDraw.Draw(m);k=Image.new('L',(N*S,N*S),0);e=ImageDraw.Draw(k);cx,cy,R=N*S/2,N*S*.50,N*S*.27
            Y=R*.80;d.ellipse((cx-R,cy-Y,cx+R,cy+Y),fill=255);w=int(R*.075)
            e.ellipse((cx-R,cy-Y,cx+R,cy+Y),outline=255,width=w);e.line((cx,cy-Y,cx,cy+Y),fill=255,width=w);e.line((cx-R,cy,cx+R,cy),fill=255,width=w)
            for s in(-1,1):e.ellipse((cx+s*R*1.42-R,cy-Y,cx+s*R*1.42+R,cy+Y),outline=255,width=w)
            m,k=[np.asarray(i.resize((N,N),Image.LANCZOS),float)[...,None]/255 for i in(m,k)];k=k*m
            c=c*(1-m)+m*np.array([.98,.42,.08]);c=c*(1-k)+k*np.array([.24,.08,.16])
        shade=1+soft(N,N,1.0)*.018+soft(N,N,26)*.022
        shade*=1-.05*np.clip(np.asarray(Image.fromarray(((soft(N,24,1.2)*40+128).clip(0,255)).astype('u1')).resize((N,N),Image.BICUBIC).rotate(0),float)/128-1,-1,1)
        folds=np.asarray(Image.fromarray(((soft(48,6,1.1)*50+128).clip(0,255)).astype('u1')).resize((N,N),Image.BICUBIC),float)/128-1
        shade*=1+.055*folds
        for i in range(1,8):  # the seams between the strips
            d=np.abs(x-i/8)*N;shade*=1-.26*np.exp(-(d/1.3)**2);shade*=1+.05*np.exp(-((x-i/8)*N-4)**2/9)
        for at in(.2,.33):  # reef bands with their ties
            d=np.abs(y-at)*N;shade*=1-.10*(d<7)-.14*np.exp(-((d-7)/1.2)**2)
            tie=(np.abs((x*16)%1-.5)<.055)&(y>at)&(y<at+.05);shade*=1-.33*tie
        edge=np.minimum.reduce([x,1-x,y,1-y])*N;shade*=1-.22*np.exp(-((edge-9)/1.5)**2);shade*=np.where(edge<3.5,.62,1)
        stain=np.clip(soft(N,N,40)*.5+(y-.55)*1.6,0,1)[...,None]*.10
        return np.clip((c*(1-stain)+stain*np.array([.72,.52,.30]))*shade[...,None],0,1)
    Image.fromarray((np.concatenate([cloth(True),cloth(False)],1)*255).astype('u1')).save(OUT+'ship-sails.jpg',quality=86)
    sys.exit()
import bpy,scipy.sparse as sp,scipy.sparse.csgraph as g
from mathutils import Vector
K,MID=.0415,1.2                                    # toy units in a metre, and the middle of the ship
bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=SRC+'dutch_ship_medium.gltf')
s=bpy.context.scene;col=s.collection
obs={o.data.materials[0].name.split('_')[-1]:o for o in bpy.data.objects if o.type=='MESH'}
def active(o):
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
for o in obs.values():
    active(o);o.data.transform(o.matrix_world);o.parent=None;o.matrix_world.identity()
bpy.data.objects.remove(obs.pop('sails'))
hull,rig=obs['hull'],obs['rigging']
def pieces(me):
    co=np.array([v.co for v in me.vertices]);k=np.unique(co.round(4),axis=0,return_inverse=True)[1].ravel();e=np.array([d.vertices[:] for d in me.edges]);n=k.max()+1
    c,lab=g.connected_components(sp.coo_matrix((np.ones(len(e)),(k[e[:,0]],k[e[:,1]])),(n,n)));lab=lab[k];f=np.zeros(c,int)
    for p in me.polygons:f[lab[p.vertices[0]]]+=len(p.vertices)-2
    lo=np.array([co[lab==i].min(0) for i in range(c)]);hi=np.array([co[lab==i].max(0) for i in range(c)]);return co,lab,f,lo,hi
import bmesh
# the masts lose their thinnest top, the ropes get thicker, the crumbs go
co,lab,f,lo,hi=pieces(rig.data);big=np.linalg.norm(hi-lo,axis=1)
rope=(big>1.2)&(f<=60)
mast=[i for i in range(len(big)) if f[i] in(60,) and (hi-lo)[i,2]>3 and np.all(np.sort((hi-lo)[i])[:2]<1.3)]
furled=[i for i in range(len(big)) if f[i]==320 and big[i]>9]           # the rolled-up sail on the slanted yard
lad=[i for i in range(len(big)) if f[i] in(840,608,352,152,256)]
for v in rig.data.vertices:
    i=lab[v.index]
    if i in lad:v.co+=v.normal*.016
    elif rope[i] and i not in mast:v.co+=v.normal*.034
# ropes that would end in the air: above the shorter masts, and at the yard whose sail is new
loose=lambda i:rope[i] and i not in mast and (hi[i,2]>18.4 or (lo[i,0]<-7 and lo[i,2]>12) or (lo[i,2]>5.5 and hi[i,2]<14 and big[i]<5.2))
b=bmesh.new();b.from_mesh(rig.data);b.verts.ensure_lookup_table()
bmesh.ops.delete(b,geom=[v for v in b.verts if big[lab[v.index]]<.34 or lab[v.index] in furled or loose(lab[v.index]) or (rope[lab[v.index]] and lab[v.index] not in mast and big[lab[v.index]]<4)],context='VERTS');b.to_mesh(rig.data);b.free()
# what is not a rope is made simpler
co,lab,f,lo,hi=pieces(rig.data);big=np.linalg.norm(hi-lo,axis=1);keep=(f<=60)
def split(o,mask):
    q=o.copy();q.data=o.data.copy();col.objects.link(q)
    for ob,m in((o,mask),(q,~mask)):
        b=bmesh.new();b.from_mesh(ob.data);b.verts.ensure_lookup_table();bmesh.ops.delete(b,geom=[v for v in b.verts if not m[v.index]],context='VERTS');b.to_mesh(ob.data);b.free()
    return q
bits=split(rig,keep[lab])
def simpler(o,r):
    active(o);m=o.modifiers.new('w','WELD');m.merge_threshold=.0005;bpy.ops.object.modifier_apply(modifier='w');m=o.modifiers.new('d','DECIMATE');m.ratio=r;m.use_collapse_triangulate=True;bpy.ops.object.modifier_apply(modifier='d')
simpler(bits,.36);simpler(hull,.62)
for o in(hull,rig,bits):
    active(o);bpy.ops.object.shade_smooth_by_angle(angle=.7)
# --- the sails
def grid(name,at,U=20,V=16,uv=(0,.5)):
    P=[];T=[];F=[]
    for j in range(V+1):
        for i in range(U+1):P.append(at(i/U,j/V));T.append((uv[0]+(uv[1]-uv[0])*i/U,1-j/V))
    for j in range(V):
        for i in range(U):a=j*(U+1)+i;F.append((a,a+U+1,a+U+2,a+1))
    me=bpy.data.meshes.new(name);me.from_pydata([tuple(p) for p in P],[],F);o=bpy.data.objects.new(name,me);col.objects.link(o);l=me.uv_layers.new()
    for q in me.loops:l.data[q.index].uv=T[q.vertex_index]
    for p in me.polygons:p.use_smooth=True
    return o
import math
def square(name,c,top,foot,w0,w1,belly,turn,uv,lift=.5,out=.35):
    """Hangs from a yard at c (x,y) and height `top`, down to `foot`; w0 and w1 are its half widths there."""
    f,l=Vector((math.cos(turn),math.sin(turn),0)),Vector((-math.sin(turn),math.cos(turn),0))
    def at(u,v):
        a=2*u-1;w=w0+(w1-w0)*v;full=math.sin(math.pi*min(1,.06+v*.86))**.8*(1-abs(a)**2.6*.82)
        z=top+(foot-top)*v+lift*(1-a*a)*v**3
        return Vector((c[0],c[1],z))+l*(a*w*(1-.05*math.sin(math.pi*v)))+f*(out+belly*full)
    return grid(name,at,uv=uv)
B=(.002,.498);PL=(.502,.998)
T=math.atan2(1.9,6.8)
sails=[square('main',(-.05,.1),8.62,4.35,3.05,3.15,1.35,T,PL),square('maintop',(-.9,0),16.65,9.1,2.05,3.0,1.75,T,B,.9,.45),
       square('fore',(6.55,0),7.75,4.75,2.7,2.7,1.05,T,PL,.6),square('foretop',(6.6,0),15.6,8.15,1.95,2.6,1.35,T,PL,.8,.45)]
a,b_,c=Vector((-9.25,-.12,11.75)),Vector((-3.3,-.12,3.95)),Vector((-8.75,-.12,5.0))
def lateen(u,v):
    p=a.lerp(b_,v);q=a.lerp(c,v);r=p.lerp(q,u);r.y-=1.15*math.sin(math.pi*u**.85)*math.sin(math.pi*min(1,v*.95))*.8+.05;return r
sails.append(grid('mizzen',lateen,uv=PL))
tk,hd,cl=Vector((12.7,0,5.9)),Vector((7.0,-.05,16.3)),Vector((8.2,-1.9,6.0))
def jib(u,v):
    p=hd.lerp(tk,v);q=hd.lerp(cl,v);r=p.lerp(q,u);r.y-=1.0*math.sin(math.pi*u**.8)*math.sin(math.pi*min(1,v*.93));r.z+=.5*math.sin(math.pi*u)*v**4;return r
sails.append(grid('jib',jib,uv=PL))
bpy.ops.mesh.primitive_cylinder_add(vertices=5,radius=.045,depth=(tk-hd).length*1.06,location=(tk+hd)/2);stay=bpy.context.object;stay.rotation_euler=(hd-tk).to_track_quat('Z','Y').to_euler();active(stay);bpy.ops.object.transform_apply()
for l in stay.data.uv_layers[0].data:l.uv=(.03,.5)
def pennant(name,x,z,long,h,ph):
    def at(u,v):return Vector((x+long*u,.28*math.sin(u*7+ph)*u**.7,z+(.5-v)*h*(1-.82*u)-.25*u*u))
    return grid(name,at,16,3)
flags=[pennant('p1',-1.0,18.7,3.2,1.25,0),pennant('p2',6.35,17.6,2.7,1.1,1.4),pennant('p3',-9.95,9.1,-2.3,1.15,2.2)]
def join(L):
    active(L[0]);[o.select_set(True) for o in L];bpy.ops.object.join();return L[0]
sails=join(sails);flags=join(flags);rig=join([rig,bits,stay])
for o in(hull,rig,sails,flags):
    b=bmesh.new();b.from_mesh(o.data)
    if o is not sails and o is not flags:
        bmesh.ops.bisect_plane(b,geom=b.verts[:]+b.edges[:]+b.faces[:],plane_co=(0,0,19.2),plane_no=(0,0,1),clear_outer=True)
    bmesh.ops.triangulate(b,faces=b.faces[:]);b.to_mesh(o.data);b.free()
# the masts are lower than they were, or it would be a small ship in a bottle this wide
for o in(hull,rig,sails,flags):
    for v in o.data.vertices:
        if v.co.z>4:v.co.z=4+(v.co.z-4)*.78
# --- the shade under and between things, in the corners
s.render.engine='CYCLES';s.cycles.samples=48
w=bpy.data.worlds.new('w');s.world=w;w.light_settings.distance=3.2
for o in(hull,rig,sails):
    me=o.data;at=me.color_attributes.new('ao','FLOAT_COLOR','CORNER');me.color_attributes.active_color=at;active(o);bpy.ops.object.bake(type='AO',target='VERTEX_COLORS')
# --- the hull's planks, brighter, and painted: a pale stripe between gold lines, and red below the water
im=[i for i in bpy.data.images if 'hull_diff' in i.name][0];W,H=im.size;a=np.array(im.pixels[:]).reshape(H,W,4);c=a[...,:3];l=c.mean(2,keepdims=True)
a[...,:3]=((l+(c-l)*1.7).clip(0,1)**.70*np.array([1.36,1.10,.84])).clip(0,1);new=bpy.data.images.new('bright',W,H);new.pixels=a.ravel().tolist()
active(hull);old=hull.data.uv_layers[0].name;at=hull.data.uv_layers.new(name='flat');hull.data.uv_layers.active=at;bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=1.1,island_margin=.0015);bpy.ops.object.mode_set(mode='OBJECT')
m=bpy.data.materials.new('paint');m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;hull.data.materials.clear();hull.data.materials.append(m)
for p in hull.data.polygons:p.material_index=0
uv=N.new('ShaderNodeUVMap');uv.uv_map=old;t=N.new('ShaderNodeTexImage');t.image=new;L.new(uv.outputs[0],t.inputs[0]);geo=N.new('ShaderNodeNewGeometry');sx=N.new('ShaderNodeSeparateXYZ');L.new(geo.outputs['Position'],sx.inputs[0]);sn=N.new('ShaderNodeSeparateXYZ');L.new(geo.outputs['Normal'],sn.inputs[0])
def M(op,x,y=0):
    n=N.new('ShaderNodeMath');n.operation=op
    for i,v in enumerate((x,y)):
        if isinstance(v,(int,float)):n.inputs[i].default_value=v
        else:L.new(v,n.inputs[i])
    return n.outputs[0]
def between(v,lo,hi):return M('MULTIPLY',M('GREATER_THAN',v,lo),M('LESS_THAN',v,hi))
sheer=M('SUBTRACT',sx.outputs[2],M('MULTIPLY',M('MULTIPLY',sx.outputs[0],sx.outputs[0]),.0125))
out=M('MULTIPLY',M('GREATER_THAN',M('MULTIPLY',sn.outputs[1],sx.outputs[1]),.25),M('LESS_THAN',M('ABSOLUTE',sx.outputs[0]),10.4));last=t.outputs[0]
def paint(where,colour,much):
    global last
    mx=N.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MIX';L.new(M('MULTIPLY',M('MULTIPLY',where,out),much),mx.inputs[0]);L.new(last,mx.inputs[6])
    h=N.new('ShaderNodeMix');h.data_type='RGBA';h.blend_type='MULTIPLY';h.inputs[0].default_value=.8;h.inputs[6].default_value=(*colour,1);g_=N.new('ShaderNodeRGBToBW');L.new(t.outputs[0],g_.inputs[0]);b_=N.new('ShaderNodeCombineColor');k=M('MINIMUM',M('ADD',M('MULTIPLY',g_.outputs[0],2.6),.35),1.0);[L.new(k,b_.inputs[i]) for i in range(3)];L.new(b_.outputs[0],h.inputs[7]);L.new(h.outputs[2],mx.inputs[7]);last=mx.outputs[2]
paint(between(sheer,1.62,2.30),(.88,.74,.48),.92);paint(between(sheer,1.46,1.62),(.95,.50,.03),1.);paint(between(sheer,2.30,2.46),(.95,.50,.03),1.);paint(M('LESS_THAN',sheer,.45),(.42,.045,.02),.85)
ports=M('MULTIPLY',between(sheer,1.76,2.16),between(M('PINGPONG',M('ADD',sx.outputs[0],.2),.85),.0,.24));ports=M('MULTIPLY',ports,between(sx.outputs[0],-7.6,5.6));paint(ports,(.03,.012,.006),1.)
im=bpy.data.images.new('ship',1024,1024);tx=N.new('ShaderNodeTexImage');tx.image=im;N.active=tx;E=N.new('ShaderNodeEmission');L.new(last,E.inputs[0]);L.new(E.outputs[0],N['Material Output'].inputs[0]);s.cycles.samples=8;bpy.ops.object.bake(type='EMIT',margin=4);im.filepath_raw=OUT+'ship.png';im.file_format='PNG';im.save()
hull.data.uv_layers.remove(hull.data.uv_layers[old])
img=bpy.data.images[[i.name for i in bpy.data.images if 'rigging_diff' in i.name][0]];px=np.array(img.pixels[:]).reshape(img.size[1],img.size[0],4)[...,:3]
def corners(o,ao=True):
    me=o.data;me.calc_loop_triangles();n=len(me.loops);vi=np.empty(n,int);me.loops.foreach_get('vertex_index',vi);p=np.array([v.co for v in me.vertices])[vi]
    q=np.array([c.vector for c in me.corner_normals]);u=np.array([l.uv[:] for l in me.uv_layers[0].data]);sh=np.ones(n)
    if ao:
        x=np.empty(n*4,'f4');me.color_attributes['ao'].data.foreach_get('color',x);x=x.reshape(-1,4)[:,0];su=np.bincount(vi,x);sh=(su/np.maximum(1,np.bincount(vi)))[vi]
    I=np.array([t.loops[:] for t in me.loop_triangles]).ravel();return p,q,u,sh.clip(0,1),I
def pack(p,q,extra,I):
    p=(p-np.array([MID,0,0]))*K;p=np.stack([p[:,0],p[:,2],-p[:,1]],1);q=np.stack([q[:,0],q[:,2],-q[:,1]],1)
    row=np.concatenate([p*20000,q*40,extra*2000],1).round().astype(int);_,first,inv=np.unique(row,axis=0,return_index=True,return_inverse=True);inv=inv.ravel()
    I=inv[I].reshape(-1,3);I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])].ravel();assert len(first)<65536;return p[first],q[first],extra[first],I
head=[];V=[];X=[]
for n,o in(('hull',hull),('sails',sails)):
    p,q,u,sh,I=corners(o);p,q,e,I=pack(p,q,np.concatenate([u,sh[:,None]],1),I)
    q=q/np.linalg.norm(q,axis=1,keepdims=True)*(.35+.65*e[:,2:])          # the shade is kept in how long a normal is
    head+=[len(p),len(I),0,0,0];V.append((np.concatenate([p/1.5,q,e[:,:2]],1).clip(-1,1)*32767).round().astype('<i2'));X.append(I.astype('<u2'));print(n,len(p),len(I)//3,p.min(0).round(3),p.max(0).round(3))
with open(OUT+'ship.bin','wb') as f:f.write(np.array(head,'<f4').tobytes());[f.write(v.tobytes()) for v in V];[f.write(i.tobytes()) for i in X]
# ropes, masts and pennants: one colour to a corner
A=[]
for o in(rig,flags):
    p,q,u,sh,I=corners(o,o is rig)
    if o is rig:
        t=(u%1*np.array([px.shape[1]-1,px.shape[0]-1])).astype(int);c=px[t[:,1],t[:,0]];l=c.mean(1,keepdims=True);c=((l+(c-l)*1.5).clip(0,1)**.75*np.array([1.30,1.08,.86])).clip(0,1)*(.4+.6*sh[:,None])
    else:c=np.ones_like(p)*np.array([1.0,.16,.50])
    A.append(pack(p,q,c,I))
n0=len(A[0][0]);P,Q,C=[np.concatenate([a[i] for a in A]) for i in range(3)];I=np.concatenate([A[0][3],A[1][3]+n0]);print('rig',len(P),len(I)//3,P.min(0).round(3),P.max(0).round(3));assert len(P)<65536
lin=np.where(C<=.04045,C/12.92,((C+.055)/1.055)**2.4)
with open(OUT+'ship-rig.bin','wb') as f:f.write(np.array([len(P),len(I)],'<f4').tobytes()+(P/1.5*32767).round().astype('<i2').tobytes()+(Q*127).round().clip(-127,127).astype('i1').tobytes()+(np.sqrt(lin)*255).round().astype('u1').tobytes()+I.astype('<u2').tobytes())
