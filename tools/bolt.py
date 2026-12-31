"""Renders grown bolts (tools/bolt-grow.py) in Blender: the hot channel, its light in misty air, and how far along the bolt each spot is.
python tools/bolt.py <folder> <seed> <core|air|way>   pip install bpy"""
import bpy,sys,json,math
D,seed,kind=sys.argv[1:4];g=json.load(open(f'{D}/{seed}.json'))
wide,high=g.get('size',(2.4,2.6))
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;col=s.collection
w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1)
def glow(v):
    m=bpy.data.materials.new('m');m.use_nodes=True;T=m.node_tree;T.nodes.clear();o=T.nodes.new('ShaderNodeOutputMaterial');e=T.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(1,1,1,1);e.inputs[1].default_value=v;T.links.new(e.outputs[0],o.inputs[0]);return m
def tube(pts,r,m,ends=None):
    c=bpy.data.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=1;c.bevel_resolution=2;c.use_fill_caps=True;p=c.splines.new('POLY');p.points.add(len(pts)-1)
    for i,(x,y)in enumerate(pts):p.points[i].co=(x,.05*math.sin(x*7+y*9),y,1);p.points[i].radius=r[i]
    o=bpy.data.objects.new('c',c);col.objects.link(o);c.materials.append(m)
from collections import defaultdict
if kind=='way':
    n=48;mats=[glow((i+1)/n)for i in range(n)]
    for a,b,c,d,size,main,far in g['seg']:tube([(a,b),(c,d)],[.03,.03],mats[min(n-1,int(far/g['long']*n))])
else:
    hot,warm,cool=glow(1 if kind=='core' else 42),glow(.8 if kind=='core' else 17),glow(.45 if kind=='core' else 6)
    main=[q for q in g['seg']if q[5]];main.sort(key=lambda q:-q[6]);pts=[(main[0][2],main[0][3])]+[(q[0],q[1])for q in main]
    # a little thicker higher up, and uneven
    tube(pts,[.0075+.0035*i/len(pts)+.0012*math.sin(i*.9)for i in range(len(pts))],hot)
    for a,b,c,d,size,m,far in g['seg']:
        if m:continue
        r=min(.0058,.0014+.00042*size**.62);tube([(a,b),(c,d)],[r,r],warm if size>14 else cool)
if kind=='air':
    for o in col.objects:o.visible_camera=False # only its light
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,.3,high/2));o=bpy.context.object;o.scale=(wide+1,1.6,high+1)
    m=bpy.data.materials.new('v');m.use_nodes=True;T=m.node_tree;T.nodes.clear();out=T.nodes.new('ShaderNodeOutputMaterial');v=T.nodes.new('ShaderNodeVolumeScatter');v.inputs['Anisotropy'].default_value=.55
    n=T.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=3.2;n.inputs['Detail'].default_value=4;r=T.nodes.new('ShaderNodeMapRange');r.inputs[1].default_value=.32;r.inputs[2].default_value=.72;r.inputs[3].default_value=.12;r.inputs[4].default_value=.75
    t=T.nodes.new('ShaderNodeNewGeometry');T.links.new(t.outputs['Position'],n.inputs['Vector']);T.links.new(n.outputs[0],r.inputs[0]);T.links.new(r.outputs[0],v.inputs['Density']);T.links.new(v.outputs[0],out.inputs['Volume']);o.data.materials.append(m)
cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=max(wide,high);co=bpy.data.objects.new('c',cam);col.objects.link(co);co.location=(0,-6,high/2);co.rotation_euler=(math.pi/2,0,0);s.camera=co
s.render.engine='CYCLES';s.cycles.samples=dict(core=48,air=110,way=1)[kind];s.cycles.use_denoising=kind=='air';s.cycles.volume_bounces=0;s.cycles.max_bounces=2;s.cycles.volume_step_rate=2
s.render.resolution_x,s.render.resolution_y=(int(wide*400),int(high*400))if kind!='air' else(int(wide*200),int(high*200));s.render.film_transparent=False
s.view_settings.view_transform='Raw';s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='BW';s.render.image_settings.color_depth='16';s.render.filepath=f'{D}/{seed}-{kind}.png';bpy.ops.render.render(write_still=True)
