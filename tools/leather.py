"""The wall behind the game's name while it loads: the leather of a basketball, seen from so near that it fills the screen.
Made in grey, near white, so that the page can colour it like any theme. python tools/leather.py"""
import bpy,sys,os,math,numpy as np
from scipy.spatial import cKDTree
from PIL import Image
S=os.path.dirname(os.path.abspath(__file__))+'/';N=int(sys.argv[1]) if len(sys.argv)>1 else 48
W,H=720,1560                                       # a little taller than any phone
rng=np.random.default_rng(7)
y,x=np.mgrid[0:H,0:W].astype(float);u=(x-W/2)/H;v=(H/2-y)/H
R=.92;z=np.sqrt(np.maximum(R*R-u*u-v*v,.02));P=np.stack([u,v,z],-1)/R      # where on the ball each point lies
def rot(a,ax):
    c,s=math.cos(a),math.sin(a);return np.array({'x':[[1,0,0],[0,c,-s],[0,s,c]],'y':[[c,0,s],[0,1,0],[-s,0,c]],'z':[[c,-s,0],[s,c,0],[0,0,1]]}[ax])
Q=P@(rot(math.radians(-24),'z')@rot(math.radians(33),'y')@rot(math.radians(12),'x'))
# the seams: two great circles and two ovals, as the distance to the nearest
def far(f):
    gy,gx=np.gradient(f);return np.abs(f)/np.maximum(np.hypot(gx,gy),1e-9)
d=np.minimum.reduce([far(Q[...,0]),far(Q[...,1]),far(Q[...,0]**2-.27*(1-0*Q[...,1])-.62*Q[...,1]**2*1)])
# the pebbles lie on the ball, so they draw together towards its edge
n=27000;k=np.arange(n)+.5;ph=np.arccos(1-2*k/n);th=math.pi*(1+5**.5)*k
pts=np.stack([np.cos(th)*np.sin(ph),np.sin(th)*np.sin(ph),np.cos(ph)],-1)+rng.normal(0,.0016,(n,3));pts/=np.linalg.norm(pts,axis=1,keepdims=True)
dist,_=cKDTree(pts).query(P.reshape(-1,3),k=2);a,b=dist[:,0].reshape(H,W),dist[:,1].reshape(H,W)
r=np.minimum(.0098,(a+b)*.5*.96);peb=np.sqrt(np.clip(1-(a/r)**2,0,1))*.0046
wide=15;t=np.clip(d/wide,0,1);groove=1-(1-t*t*(3-2*t))
peb*=np.clip((d-wide*.75)/9,0,1)
h=z+peb-(1-groove)*.016+np.exp(-((d-wide*1.25)/7)**2)*.0022
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=N;sc.cycles.use_denoising=False
me=bpy.data.meshes.new('m');co=np.stack([u,v,h],-1).reshape(-1,3);i=np.arange(W*H).reshape(H,W)
f=np.stack([i[1:,:-1],i[1:,1:],i[:-1,1:],i[:-1,:-1]],-1).reshape(-1,4)
me.vertices.add(len(co));me.vertices.foreach_set('co',co.astype('f4').ravel());me.loops.add(f.size);me.loops.foreach_set('vertex_index',f.ravel().astype('i4'));me.polygons.add(len(f));me.polygons.foreach_set('loop_start',np.arange(0,f.size,4,dtype='i4'));me.update(calc_edges=True);me.polygons.foreach_set('use_smooth',np.ones(len(f),bool))
c=me.color_attributes.new('c','FLOAT_COLOR','POINT');g=np.where(d<wide*.8,.13,.62)*np.ones_like(d);s_=np.clip((d-wide*.62)/5,0,1);g=.12*(1-s_)+.62*s_;c.data.foreach_set('color',np.stack([g,g,g,np.ones_like(g)],-1).astype('f4').ravel())
o=bpy.data.objects.new('o',me);sc.collection.objects.link(o);m=bpy.data.materials.new('m');m.use_nodes=True;nt=m.node_tree;bs=nt.nodes['Principled BSDF'];at=nt.nodes.new('ShaderNodeVertexColor');at.layer_name='c';nt.links.new(at.outputs[0],bs.inputs['Base Color']);bs.inputs['Roughness'].default_value=.62;bs.inputs['Specular IOR Level'].default_value=.3;me.materials.append(m)
def lamp(p,e,size):
    l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=size;q=bpy.data.objects.new('l',l);sc.collection.objects.link(q);q.location=p
    from mathutils import Vector
    q.rotation_euler=(Vector((0,0,.85))-Vector(p)).to_track_quat('-Z','Y').to_euler()
lamp((-.75,1.05,1.75),20,.35);lamp((1.1,-.6,1.9),4,.9)
sc.world=bpy.data.worlds.new('w');sc.world.use_nodes=True;sc.world.node_tree.nodes['Background'].inputs[1].default_value=.35;sc.world.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1)
cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=.995;q=bpy.data.objects.new('c',cam);sc.collection.objects.link(q);q.location=(0,0,4);sc.camera=q
sc.render.resolution_x,sc.render.resolution_y=W,H;sc.view_settings.view_transform='Standard';sc.render.filepath=S+'leather_raw.png';bpy.ops.render.render(write_still=True)
a=np.array(Image.open(S+'leather_raw.png').convert('L'),float)/255;hi=np.percentile(a,99.3);a=np.clip(a/hi,0,1)**.8
Image.fromarray((a*255).round().astype('u1')).save(S+'leather.png');Image.fromarray((a*255).round().astype('u1')).convert('RGB').save(S+'leather.webp',quality=58,method=6);print(os.path.getsize(S+'leather.webp'))
