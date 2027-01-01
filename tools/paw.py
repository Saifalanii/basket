"""A cartoon cat's front paw, modelled in Blender: four round toes, a palm, a leg that gets thicker, and soft pads.
It points along +x, its toes lie side by side along y, and the pads look to -z. Writes the skin, the pads, and how much
open sky each spot sees.   pip install bpy, then: python tools/paw.py <folder>"""
import bpy,sys,math,numpy as np
from mathutils import Vector
OUT=sys.argv[1]
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;col=s.collection
def ball(p,r,turn=0,tip=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40,ring_count=24,location=p,rotation=(0,tip,turn));o=bpy.context.object;o.scale=r;return o
def cone(x0,r0,x1,r1,flat=1):
    bpy.ops.mesh.primitive_cone_add(vertices=48,radius1=r0,radius2=r1,depth=abs(x1-x0),location=((x0+x1)/2,0,0),rotation=(0,math.pi/2,0));o=bpy.context.object;o.scale=(flat,1,1);return o
def fuse(parts,name,cell,soft,faces):
    for o in bpy.context.selected_objects:o.select_set(False)
    for o in parts:o.select_set(True)
    bpy.context.view_layer.objects.active=parts[0];bpy.ops.object.join();o=bpy.context.object;o.name=name;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    m=o.modifiers.new('r','REMESH');m.mode='VOXEL';m.voxel_size=cell;m=o.modifiers.new('s','SMOOTH');m.factor=.5;m.iterations=soft
    m=o.modifiers.new('d','DECIMATE');bpy.context.view_layer.update();n=len(o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data.polygons);m.ratio=min(1,faces/(2*n))
    bpy.ops.object.convert(target='MESH');bpy.ops.object.shade_smooth();return o
# where each toe is, how big, and which way it points
TOES=[(.25,-.222,.128,-.42),(.345,-.08,.14,-.12),(.345,.08,.14,.12),(.25,.222,.128,.42)]
R=lambda x,y,z,a,f,o=0:(x+math.cos(a)*f-math.sin(a)*o,y+math.sin(a)*f+math.cos(a)*o,z)
parts=[ball((.07,0,.0),(.29,.295,.2)),cone(-.15,.19,-1.72,.215),ball((-.12,0,0),(.2,.195,.185)),ball((-1.72,0,0),(.05,.205,.205))]
for x,y,r,a in TOES:parts+=[ball((x,y,-.012),(r*1.1,r*1.0,r*1.08),a,.16),ball(R(x,y,.03,a,-.13),(r*1.25,r*.86,r*.95),a,.1)]
skin=fuse(parts,'skin',.011,9,9000)
# one puffy pad with three soft lobes, and a round bean under each toe
pads=[ball((.115,0,-.168),(.1,.115,.062)),ball((.06,0,-.168),(.085,.125,.062)),ball((.04,-.1,-.156),(.078,.076,.06)),ball((.04,.1,-.156),(.078,.076,.06))]
palm=fuse(pads,'palm',.008,16,2200)
beans=[fuse([ball(R(x,y,-.012-r*.93,a,.045),(.068,.06,.045),a,.3)],'bean',.0065,4,620)for x,y,r,a in TOES]
# how much sky it sees, worked out by light itself
w=bpy.data.worlds.new('w');s.world=w;s.render.engine='CYCLES';s.cycles.samples=128;w.light_settings.distance=.34
m=bpy.data.materials.new('m')
objs=[skin,palm]+beans
for o in objs:
    o.data.materials.append(m);a=o.data.color_attributes.new('sky','FLOAT_COLOR','POINT');o.data.color_attributes.active_color=a
s.render.bake.target='VERTEX_COLORS'
for o in objs:
    for q in bpy.context.selected_objects:q.select_set(False)
    o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.bake(type='AO')
def out(os):
    v,n,c,f=[],[],[],[]
    for o in os:
        me=o.data;me.calc_loop_triangles();k=len(v)
        for i,q in enumerate(me.vertices):v.append(q.co[:]);n.append(q.normal[:]);c.append(me.color_attributes['sky'].data[i].color[0])
        for t in me.loop_triangles:f.append([k+j for j in t.vertices])
    return np.array(v),np.array(n),np.array(c),np.array(f)
data=b'';
for os in([skin],[palm]+beans):
    v,n,c,f=out(os);print('PART',len(v),len(f),v.min(0).round(3),v.max(0).round(3),c.min(),c.max())
    # places in 1/16000, ways and sky in bytes
    data+=np.array([len(v),len(f)*3],'<u4').tobytes()+(v*16000).round().astype('<i2').tobytes()
    q=np.zeros((len(v),4),'i1');q[:,:3]=(n*127).round();q[:,3]=(c.clip(0,1)*127).round();data+=q.tobytes();i=f.astype('<u2').tobytes();data+=i
    data+=b'\0'*(-len(data)%4)
open(OUT+'/paw.bin','wb').write(data);print('BYTES',len(data))
