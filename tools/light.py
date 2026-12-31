"""How light gets about in the case: for the wall, the floor and the board, how much of the open room each spot sees, and how much it sees of the others.
No colours in it: the game puts in those of the player. pip install bpy, then: python tools/light.py"""
import bpy,os,math,numpy as np
from mathutils import Vector
S=os.path.dirname(os.path.abspath(__file__))+'/';N=256
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;col=s.collection
# the game's x, y up, z towards you -> x, -z, y
P=lambda x,y,z:(x,-z,y)
LOW,TOP,D=-2.178,2.17,2.12;far=1+.04*D-.02
def mesh(name,v,f):
    me=bpy.data.meshes.new(name);me.from_pydata([P(*q) for q in v],[],f);o=bpy.data.objects.new(name,me);col.objects.link(o);return o
wall=mesh('wall',[(-far,LOW,-D),(far,LOW,-D),(far,TOP,-D),(-far,TOP,-D)],[(0,1,2,3)])
floor=mesh('floor',[(-.985,LOW,0),(.985,LOW,0),(far,LOW,-D),(-far,LOW,-D)],[(0,1,2,3)])
out=[(-.24,-.15),(.24,-.15),(.68,.03),(.72,.1)]+[(.72*math.cos(i/24*math.pi),.5+.55*math.sin(i/24*math.pi)) for i in range(25)]+[(-.72,.1),(-.68,.03)]
def slab(name,pts,z0,z1):
    n=len(pts);return mesh(name,[(x,y,z1) for x,y in pts]+[(x,y,z0) for x,y in pts],[tuple(range(n)),tuple(reversed(range(n,2*n)))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)])
board=slab('board',out,-2.005,-1.915)
b=slab('neck',[(-.09,.08),(.09,.08),(.09,.16),(-.09,.16)],-1.915,-1.82);bk=slab('block',[(-.15,.3),(.15,.3),(.15,.6),(-.15,.6)],-2.12,-2.005)
bpy.ops.mesh.primitive_torus_add(major_radius=.35,minor_radius=.045,major_segments=64,minor_segments=16,location=P(0,.12,-1.48));ring=bpy.context.object
def mat(n,glow):
    m=bpy.data.materials.new(n);m.use_nodes=True;T=m.node_tree;T.nodes.clear();o=T.nodes.new('ShaderNodeOutputMaterial');d=T.nodes.new('ShaderNodeBsdfDiffuse');d.inputs[0].default_value=(1,1,1,1)
    e=T.nodes.new('ShaderNodeEmission');e.inputs[1].default_value=1;g=T.nodes.new('ShaderNodeNewGeometry');sp=T.nodes.new('ShaderNodeSeparateXYZ');T.links.new(g.outputs['Normal'],sp.inputs[0])
    # only a side that light falls on gives any: not the back of the board
    k=T.nodes.new('ShaderNodeMath');k.operation='SUBTRACT';k.inputs[0].default_value=1;T.links.new(g.outputs['Backfacing'],k.inputs[1]);w=T.nodes.new('ShaderNodeMath');w.operation='GREATER_THAN';w.inputs[1].default_value=.5
    a=T.nodes.new('ShaderNodeMath');a.operation='SUBTRACT';T.links.new(sp.outputs[2],a.inputs[0]);T.links.new(sp.outputs[1],a.inputs[1]);T.links.new(a.outputs[0],w.inputs[0]);q=T.nodes.new('ShaderNodeMath');q.operation='MULTIPLY';T.links.new(k.outputs[0],q.inputs[0]);T.links.new(w.outputs[0],q.inputs[1]);T.links.new(q.outputs[0],e.inputs[1])
    T.links.new((e if glow else d).outputs[0],o.inputs[0]);i=T.nodes.new('ShaderNodeTexImage');T.nodes.active=i;return m,i
D_,img=mat('dull',False);G_,_=mat('glow',True)
solid=[wall,floor,board,b,bk,ring]
# what each picture covers, in the game's measures: across, and up (or back)
SPAN={'wall':((-1.2,1.2),(-2.4,2.2)),'floor':((-1.35,1.35),(0,-2.12)),'board':((-.8,.8),(-.2,1.1))}
for o in(wall,floor,board):
    (x0,x1),(y0,y1)=SPAN[o.name];uv=o.data.uv_layers.new(name='uv')
    for p in o.data.polygons:
        for l in p.loop_indices:
            v=o.data.vertices[o.data.loops[l].vertex_index].co;a=-v.y if o is floor else v.z;ok=o is not board or p.index==0
            uv.data[l].uv=((v.x-x0)/(x1-x0),(a-y0)/(y1-y0)) if ok else(2,2)
s.render.engine='CYCLES';s.cycles.samples=384;s.cycles.use_denoising=False;s.cycles.max_bounces=0;w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=(1,1,1,1)
bk_=s.render.bake;bk_.use_pass_direct=True;bk_.use_pass_indirect=False;bk_.use_pass_color=False;bk_.margin=24;bk_.margin_type='EXTEND'
from scipy.ndimage import gaussian_filter
def bake(o,src):
    for q in solid:q.data.materials.clear();q.data.materials.append(G_ if q is src else D_)
    bg.inputs[1].default_value=0 if src else 1
    im=bpy.data.images.new('b',N,N,float_buffer=True);im.colorspace_settings.name='Non-Color';img.image=im
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT'})
    a=np.array(im.pixels[:],dtype='f').reshape(N,N,4)[...,0];return gaussian_filter(a,1.1,mode='nearest')
for o,src in((wall,(floor,None)),(floor,(wall,board)),(board,(floor,None))):
    ch=[bake(o,None)]+[bake(o,q) if q else np.zeros((N,N)) for q in src];a=np.stack(ch,-1)
    from scipy.ndimage import distance_transform_edt,binary_erosion
    (x0,x1),(y0,y1)=SPAN[o.name];X,Y=np.meshgrid(x0+(np.arange(N)+.5)/N*(x1-x0),y0+(np.arange(N)+.5)/N*(y1-y0))
    if o is wall:ok=(abs(X)<far)&(Y>LOW)&(Y<TOP)
    elif o is floor:ok=abs(X)<.985-(far-.985)*Y/D
    else:
        ok=np.ones_like(X,bool);n=len(out)
        for i in range(n):(p,q),(u,v)=out[i],out[(i+1)%n];ok&=(u-p)*(Y-q)-(v-q)*(X-p)>0
    # what lies outside takes after the nearest spot inside
    j=distance_transform_edt(~binary_erosion(ok,iterations=4,border_value=1),return_distances=False,return_indices=True);a=a[tuple(j)];ch=[a[...,i] for i in range(3)];print(o.name,[(round(float(c.min()),3),round(float(c.max()),3),round(float(c.mean()),3)) for c in ch])
    r=np.sqrt(a.clip(0,1))*255+np.random.default_rng(3).uniform(-.5,.5,(N,N,1));from PIL import Image
    Image.fromarray(r.round().clip(0,255).astype('uint8')[::-1]).save(S+f'light-{o.name}.png',optimize=True)
