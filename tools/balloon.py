"""A rubber balloon, blown up and tied, for the toy and for the ones to pop in Power Play. Radius 1, z up, tied 1.31 below its middle.
python balloon.py look <sky> <out> <scale> <samples>, or python balloon.py bake <out.bin>"""
import bpy,sys,math,numpy as np,time
from scipy.interpolate import CubicSpline
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;col=s.collection;tau=2*math.pi;LOOK=sys.argv[1]=='look';rng=np.random.default_rng(4)
def rubber(c):
    m=bpy.data.materials.new('r');m.use_nodes=True;n=m.node_tree;b=n.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=.10;b.inputs['IOR'].default_value=1.52
    t=n.nodes.new('ShaderNodeBsdfTranslucent');t.inputs[0].default_value=(*[x**.6 for x in c],1);x=n.nodes.new('ShaderNodeMixShader');x.inputs[0].default_value=.42;o=n.nodes['Material Output'];n.links.new(b.outputs[0],x.inputs[1]);n.links.new(t.outputs[0],x.inputs[2]);n.links.new(x.outputs[0],o.inputs[0]);return m
def obj(V,F,m,name='m'):
    me=bpy.data.meshes.new(name);me.from_pydata([tuple(map(float,v)) for v in V],[],F);o=bpy.data.objects.new(name,me);col.objects.link(o);me.materials.append(m);me.shade_smooth();return o
def turned(rows,n,cap=True):
    "rows of (function of the angle -> x,y,z)";V=[];F=[]
    for k,f in enumerate(rows):
        for j in range(n):V.append(f(j/n*tau))
    for k in range(len(rows)-1):
        for j in range(n):a,b=k*n+j,k*n+(j+1)%n;F.append((a,a+n,b+n,b))
    if cap:V.append(np.mean(V[:n],0));t=len(V)-1;F+=[(t,j,(j+1)%n) for j in range(n)]
    return V,F
def tube(P,R,n=14):
    P=np.array(P,'d');T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];V=[];F=[];up=np.array([0,0,1.])
    for k,(p,t) in enumerate(zip(P,T)):
        a=np.cross(t,up);a/=np.linalg.norm(a)+1e-9;b=np.cross(a,t);r=R(k/(len(P)-1)) if callable(R) else R
        for j in range(n):V.append(p+r*(a*math.cos(j/n*tau)+b*math.sin(j/n*tau)))
    for k in range(len(P)-1):
        for j in range(n):a,b=k*n+j,k*n+(j+1)%n;F.append((a,b,b+n,a+n))
    F.append(tuple(range(n))[::-1]);F.append(tuple((len(P)-1)*n+j for j in range(n)));return V,F
def done(o,*mods):
    for kind,kw in mods:
        m=o.modifiers.new(kind,kind)
        for k,v in kw.items():setattr(m,k,v)
    me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));old=o.data;o.modifiers.clear();o.data=me;me.shade_smooth();return o
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(min(1,max(0,(x-a)/(b-a))))
red=rubber((.78,.012,.03));cream=bpy.data.materials.new('c');cream.use_nodes=True;cream.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.9,.84,.72,1)
# the body: a drop, widest a little above its middle, drawn in towards its neck
K=np.array([(0,1.0),(.37,.935),(.70,.715),(.925,.39),(1.0,.02),(.945,-.36),(.785,-.70),(.555,-.965),(.325,-1.135),(.165,-1.225),(.085,-1.275),(.062,-1.31)])
d=np.r_[0,np.cumsum(np.hypot(*np.diff(K,axis=0).T))];c=CubicSpline(d,K,bc_type=((1,(1,0)),(2,(0,0))))
u=np.linspace(0,1,64 if LOOK else 44)[1:]**.96*d[-1];fold=[(7,.5,rng.random()*6),(11,.8,rng.random()*6),(16,.45,rng.random()*6)]
def ring(t):
    r,z=c(t)
    def f(a):
        k=sm(-.98,-1.25,-(-z)) if 0 else sm(.98,1.24,-z);q=r*(1+k*.10*sum(w*math.sin(n*a+p) for n,w,p in fold));return(q*math.cos(a),q*math.sin(a),z)
    return f
V,F=turned([ring(t) for t in u],96 if LOOK else 56);body=obj(V,F,red,'body')
# the knot: the neck goes round itself and is pulled tight, and what is left of it hangs out below as a lip with a rolled edge
def loop(k):
    a=-.9+k*tau*1.28;r=.066+.016*math.sin(a*1.0+.6);return(r*math.cos(a),r*.92*math.sin(a),-1.335+.030*math.sin(a+.5)-.030*(k-.5))
V,F=tube([loop(k) for k in np.linspace(0,1,40)],lambda k:.040*(.72+.28*math.sin(math.pi*min(1,max(0,k))))+.006*math.sin(k*9));knot=obj(V,F,red,'knot')
V,F=tube([(0,0,-1.27),(.004,0,-1.31),(0,.004,-1.37),(0,0,-1.41)],.056);core=obj(V,F,red,'core')
lip=[(5,.10,1.1),(3,.13,.3),(8,.05,2.)]
def skirt(z,r,w):
    return lambda a:(lambda q:(q*math.cos(a)+.10*(-1.36-z),q*.86*math.sin(a),z+.022*w*math.sin(2*a+.7)+.012*w*math.sin(5*a)))(r*(1+w*sum(h*math.sin(n*a+p) for n,h,p in lip)))
V,F=turned([skirt(z,r,w) for z,r,w in((-1.365,.050,0),(-1.385,.052,.2),(-1.41,.064,.5),(-1.435,.088,.8),(-1.458,.118,1),(-1.472,.142,1.1))],64,False);hem=done(obj(V,F,red,'hem'),('SOLIDIFY',dict(thickness=.012)))
e=[skirt(-1.472,.144,1.1)(a) for a in np.linspace(0,tau,65)];V,F=tube(e,.0125,10);bead=obj(V,F,red,'bead')
bpy.ops.object.select_all(action='DESELECT')
for o in(knot,core,hem,bead):o.select_set(True)
bpy.context.view_layer.objects.active=knot;bpy.ops.object.join();tail=done(knot,('REMESH',dict(mode='VOXEL',voxel_size=.0052 if LOOK else .0062)),('SMOOTH',dict(factor=.5,iterations=5)),*([] if LOOK else [('DECIMATE',dict(ratio=.13))]))
# the thread that it is tied to goes round its neck twice
w=[((.083+.004*math.sin(a*3))*math.cos(a),(.081)*math.sin(a),-1.292-.0115*a/tau+.004*math.sin(a)) for a in np.linspace(0,tau*2.4,58)]
V,F=tube(w,.0078,8 if LOOK else 6);thread=obj(V,F,cream,'thread')
print('tris',[len(o.data.polygons) for o in(body,tail,thread)])
s.render.engine='CYCLES';s.cycles.device='CPU'
W=bpy.data.worlds.new('w');s.world=W;W.use_nodes=True;n=W.node_tree;bg=n.nodes['Background']
def lamp(x,y,z,p,size,e,c=(1,1,1)):
    l=bpy.data.lights.new('l','AREA');l.shape='RECTANGLE';l.size,l.size_y=size;l.energy=e;l.color=c;o=bpy.data.objects.new('l',l);col.objects.link(o);o.location=(x,y,z);o.rotation_euler=(Vector(p)-Vector((x,y,z))).to_track_quat('-Z','Y').to_euler()
lamp(-3.0,-2.6,3.0,(0,0,0),(1.5,2.2),330);lamp(3.4,1.2,.2,(0,0,-.2),(.6,3),150,(1,.93,.85));lamp(.6,3.2,1.5,(0,0,0),(3,2),160)
if LOOK:
    im=n.nodes.new('ShaderNodeTexEnvironment');im.image=bpy.data.images.load(sys.argv[2]);mp=n.nodes.new('ShaderNodeMapping');mp.inputs['Rotation'].default_value=(0,0,2.2);tc=n.nodes.new('ShaderNodeTexCoord');n.links.new(tc.outputs['Generated'],mp.inputs[0]);n.links.new(mp.outputs[0],im.inputs[0]);n.links.new(im.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=.55
    V,F=[(-9,4,-9),(9,4,-9),(9,4,9),(-9,4,9)],[(0,1,2,3)];wall=bpy.data.materials.new('w');wall.use_nodes=True;wall.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.10,.03,.42,1);obj(V,F,wall)
    cam=bpy.data.cameras.new('c');cam.lens=70;o=bpy.data.objects.new('c',cam);col.objects.link(o);near=len(sys.argv)>6;o.location=(.5,-2.2,-1.25) if near else (0,-8.2,-.25);o.rotation_euler=(Vector((0,0,-1.32) if near else (0,0,-.25))-o.location).to_track_quat('-Z','Y').to_euler();s.camera=o;cam.lens=95 if near else 70
    s.render.resolution_x,s.render.resolution_y=int(900*float(sys.argv[4])),int(1060*float(sys.argv[4]));s.cycles.samples=int(sys.argv[5]);s.cycles.use_denoising=True;s.render.threads_mode='FIXED';s.render.threads=2
    s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.render.filepath=sys.argv[3];t=time.time();bpy.ops.render.render(write_still=True);print('SEC',round(time.time()-t))
else:
    # how much light gets to every point, from in front and through the rubber: a plain white one, without its shine
    bg.inputs[0].default_value=(1,1,1,1);bg.inputs[1].default_value=.45;m=bpy.data.materials.new('p');m.use_nodes=True;n=m.node_tree;a=n.nodes.new('ShaderNodeBsdfDiffuse');a.inputs[0].default_value=(.7,.7,.7,1);b=n.nodes.new('ShaderNodeBsdfTranslucent');b.inputs[0].default_value=(.75,.75,.75,1);x=n.nodes.new('ShaderNodeMixShader');x.inputs[0].default_value=.45;n.links.new(a.outputs[0],x.inputs[1]);n.links.new(b.outputs[0],x.inputs[2]);n.links.new(x.outputs[0],n.nodes['Material Output'].inputs[0])
    s.cycles.samples=256;s.render.bake.target='VERTEX_COLORS';G=[]
    for o in(body,tail,thread):
        me=o.data;me.materials.clear();me.materials.append(m)
    for o in(body,tail,thread):
        me=o.data;bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
        while me.color_attributes:me.color_attributes.remove(me.color_attributes[0])
        k=me.color_attributes.new('l','FLOAT_COLOR','POINT');me.color_attributes.active_color=k;bpy.ops.object.bake(type='COMBINED')
        l=np.array([v.color[0] for v in me.color_attributes['l'].data]);E=np.array([e.vertices[:] for e in me.edges])
        for _ in range(4):
            a=l.copy();c=np.ones(len(l));np.add.at(a,E[:,0],l[E[:,1]]);np.add.at(a,E[:,1],l[E[:,0]]);np.add.at(c,E[:,0],1);np.add.at(c,E[:,1],1);l=a/c
        me.calc_loop_triangles();p=np.array([v.co[:] for v in me.vertices]);q=np.array([v.normal[:] for v in me.vertices]);I=np.array([t.vertices[:] for t in me.loop_triangles]);
        thin=np.array([1-sm(1.02,1.27,-z) for z in p[:,2]]) if o is body else np.zeros(len(p));G.append((p,q,l,thin,I));print(o.name,len(p),len(I),np.percentile(l,[2,25,50,75,98]).round(2))
    top=1.5*np.percentile(G[0][2],50);a,b,c=G;both=tuple(np.concatenate([a[k],b[k]]) for k in range(4))+(np.concatenate([a[4],b[4]+len(a[0])]),)
    head=[];blob=[]
    for p,q,l,t,I in(both,c):
        v=np.c_[p[:,[0,2,1]]*[1,1,-1]/1.5,q[:,[0,2,1]]*[1,1,-1],(l/top).clip(0,1),t];head+=[len(p),I.size,0,0,0];blob.append(((v.clip(-1,1)*32767).round().astype('<i2'),I.ravel().astype('<u2')))
    with open(sys.argv[2],'wb') as f:
        f.write(np.array(head,'<f4').tobytes())
        for v,i in blob:f.write(v.tobytes())
        for v,i in blob:f.write(i.tobytes())
