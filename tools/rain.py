"""Raindrops on glass: python rain.py <folder>. Water that has melted together, in Blender, photographed from straight in front:
drops.png holds which way its surface faces (red, green) and how thick it is (blue), and repeats on all sides; when.png a number of its own for every drop;
runs.png six drops that run down, side by side."""
import bpy,sys,os,math,random,time,numpy as np
from scipy import ndimage as nd
from PIL import Image
OUT=sys.argv[1]+'/';random.seed(11);R=random.random;T0=time.time()
def new():
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=9;s.cycles.device='CPU';s.cycles.max_bounces=0;s.cycles.use_denoising=False
    s.view_settings.view_transform='Raw';s.render.film_transparent=True;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.image_settings.color_depth='16'
    m=bpy.data.materials.new('w');m.use_nodes=True;n=m.node_tree;n.nodes.clear();N=n.nodes.new;g=N('ShaderNodeNewGeometry');a=N('ShaderNodeSeparateXYZ');b=N('ShaderNodeSeparateXYZ');c=N('ShaderNodeCombineXYZ');e=N('ShaderNodeEmission');o=N('ShaderNodeOutputMaterial')
    n.links.new(g.outputs['Normal'],a.inputs[0]);n.links.new(g.outputs['Position'],b.inputs[0])
    for i in(0,1):
        q=N('ShaderNodeMath');q.operation='MULTIPLY_ADD';q.inputs[1].default_value=.5;q.inputs[2].default_value=.5;n.links.new(a.outputs[i],q.inputs[0]);n.links.new(q.outputs[0],c.inputs[i])
    q=N('ShaderNodeMath');q.operation='MULTIPLY';q.inputs[1].default_value=HIGH;n.links.new(b.outputs[2],q.inputs[0]);n.links.new(q.outputs[0],c.inputs[2]);n.links.new(c.outputs[0],e.inputs[0]);n.links.new(e.outputs[0],o.inputs[0]);return s,m
def melt(balls,name):
    "Water drops that touch become one. balls: x, y, radius; the biggest about 1."
    d=bpy.data.metaballs.new(name);d.resolution=.075;d.render_resolution=.075;d.threshold=.28;o=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(o)
    for x,y,r in balls:e=d.elements.new();e.co=(x,y,0);e.radius=r*1.62;e.stiffness=1.6
    bpy.context.view_layer.update();g=bpy.context.evaluated_depsgraph_get();m=bpy.data.meshes.new_from_object(o.evaluated_get(g));bpy.data.objects.remove(o)
    k=bpy.data.objects.new(name+'m',m);bpy.context.collection.objects.link(k);f=k.modifiers.new('s','SMOOTH');f.factor=.5;f.iterations=5
    bpy.context.view_layer.update();m=bpy.data.meshes.new_from_object(k.evaluated_get(bpy.context.evaluated_depsgraph_get()));bpy.data.objects.remove(k);m.shade_smooth();return m
def put(m,mat,x,y,s,turn=0,flat=.5):
    o=bpy.data.objects.new('d',m);bpy.context.collection.objects.link(o)
    if not m.materials:m.materials.append(mat)
    o.location=(x,y,0);o.scale=(s,s,s*flat);o.rotation_euler=(0,0,turn)
def shoot(s,w,h,cx,cy,wide,file):
    c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=wide;o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);o.location=(cx,cy,5);s.camera=o;s.render.resolution_x,s.render.resolution_y=w,h;s.render.filepath=file;bpy.ops.render.render(write_still=True)
    im=bpy.data.images.load(file);im.colorspace_settings.name='Non-Color';a=np.array(im.pixels[:],'f4').reshape(h,w,4)[::-1];k=a[...,3:];a=np.where(k>1e-3,a[...,:3]/np.maximum(k,1e-3),[.5,.5,0]);a[...,2]*=k[...,0];return a,k[...,0]
# --- what lies still
HIGH=14;s,mat=new()
def shape(n):
    "one drop, a little uneven, or several run into one"
    b=[(0,0,1)]
    for _ in range(n):
        x,y,r=random.choice(b);a=R()*6.28;q=.45+.45*R();b.append((x+math.cos(a)*(r*.62+q*.5),y+math.sin(a)*(r*.62+q*.5)*1.15,q))
    b+=[(x+(R()-.5)*r*.9,y+(R()-.5)*r*.9-.12*r,r*(.5+.3*R())) for x,y,r in list(b) for _ in range(2)]
    X=[v[0] for v in b];Y=[v[1] for v in b];cx,cy=(min(X)+max(X))/2,(min(Y)+max(Y))/2;return [(x-cx,y-cy,r) for x,y,r in b]
def reach(b):return max(math.hypot(x,y)+r*.95 for x,y,r in b)
lone=[shape(0) for _ in range(14)];some=[shape(1+i%2) for i in range(12)];many=[shape(3+i%4) for i in range(9)]
bank=[[(melt(b,f'{k}{i}'),reach(b)) for i,b in enumerate(g)] for k,g in(('a',lone),('b',some),('c',many))]
print('shapes',round(time.time()-T0))
done=[]
def scatter(n,lo,hi,kind,gap):
    for _ in range(n):
        for _ in range(60):
            x,y,r=R(),R(),lo+(hi-lo)*R()**2
            if all(math.hypot((x-a+.5)%1-.5,(y-b+.5)%1-.5)>(r+q)*gap for a,b,q in done):break
        else:continue
        done.append((x,y,r));m,far=random.choice(bank[kind]);t=(R()-.5)*(.9 if kind else 6.28)
        for i in(-1,0,1):
            for j in(-1,0,1):
                if -r<x+i<1+r and -r<y+j<1+r:put(m,mat,x+i,y+j,r/far,t,.46+.12*R() if 0 else .5)
scatter(9,.040,.062,2,1.05);scatter(20,.022,.036,1,1.05);scatter(60,.011,.021,0,1.04);scatter(190,.005,.010,0,1.03);scatter(900,.0022,.0045,0,1.02)
print('drops',len(done));a,k=shoot(s,1024,1024,.5,.5,1,OUT+'raw.png')
def save(a,f):Image.fromarray((a.clip(0,1)*255).round().astype('u1')).save(f,optimize=True)
# a number for every drop, that goes on around it and over the edge
big=np.tile(k>.02,(3,3));lab,n=nd.label(big);mid=nd.distance_transform_edt(lab==0,return_indices=True)[1];lab=lab[mid[0],mid[1]];val=np.zeros(n+1)
def even(a,lab,n):
    top=nd.maximum(a[...,2],lab,range(n+1));a[...,2]=(a[...,2]/np.maximum(np.asarray(top)[lab],1e-4)).clip(0,1)**.5;inside=a[...,2]>.16;i=nd.distance_transform_edt(~inside,return_distances=False,return_indices=True);a[...,:2]=a[i[0],i[1]][...,:2] # the way it faces goes on past its edge, or the edge frays
    a[...,2]=nd.gaussian_filter(a[...,2],.75);return a # how thick, of its own thickest
com=nd.center_of_mass(big,lab,range(1,n+1))
for i,(y,x) in enumerate(com):val[i+1]=(math.sin(round(x%1024)*12.9898+round(y%1024)*78.233)*43758.5453)%1
save(val[lab][1024:2048,1024:2048],OUT+'when.png');save(even(np.tile(a,(3,3,1)),lab,n)[1024:2048,1024:2048],OUT+'drops.png')
# --- what runs
HIGH=.55;s,mat=new()
for i in range(6):
    b=[(0,0,1),(.12*(R()-.5),.45,.92)];x,y,r=0,.8,.8
    for _ in range(4+i%3):y+=r*(.50+.16*R());x+=(R()-.5)*.34;r*=.74+.12*R();b.append((x,y,r))
    b+=[((R()-.5)*.5,-.05+(R()-.5)*.3,.72)]
    put(melt(b,f'r{i}'),mat,i*3.0,0,1,0,.55)
a,k=shoot(s,1152,512,7.5,2.0*.8,18,OUT+'raw2.png');lab,n=nd.label(k>.02);save(even(a,lab,n),OUT+'runs.png')
print('SEC',round(time.time()-T0))
