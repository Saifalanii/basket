"""The penguin for the toy of Antarctica. x right, y back, z up, standing on 0. python tools/penguin.py look|bake"""
import bpy,os,sys,math,numpy as np
from mathutils import Vector,Matrix,noise
S=os.path.dirname(os.path.abspath(__file__))+'/';MODE=sys.argv[1]
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;col=s.collection
def active(*o):
    bpy.ops.object.select_all(action='DESELECT');[x.select_set(True) for x in o];bpy.context.view_layer.objects.active=o[0]
def mesh(V,F,name):
    me=bpy.data.meshes.new(name);me.from_pydata([tuple(v) for v in V],[],F);o=bpy.data.objects.new(name,me);col.objects.link(o);return o
def egg(at,r,rot=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40,ring_count=24,location=at,rotation=rot);o=bpy.context.object;o.scale=r;return o
def melt(eggs,name,voxel,soft,faces):
    "several round shapes run into one"
    active(*eggs);bpy.ops.object.transform_apply(location=True);bpy.ops.object.join();o=bpy.context.object;o.name=name
    m=o.modifiers.new('r','REMESH');m.mode='VOXEL';m.voxel_size=voxel;m=o.modifiers.new('s','SMOOTH');m.factor=.5;m.iterations=soft
    for m in list(o.modifiers):bpy.ops.object.modifier_apply(modifier=m.name)
    m=o.modifiers.new('d','DECIMATE');m.ratio=min(1,faces/(len(o.data.polygons)*2));bpy.ops.object.modifier_apply(modifier='d');bpy.ops.object.shade_smooth();return o
def loft(rows,name,close=True):
    V=[];F=[];n=len(rows[0])
    for r in rows:V+=r
    for i in range(len(rows)-1):
        for j in range(n):F.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    if close:F+=[tuple(range(n))[::-1],tuple(range((len(rows)-1)*n,len(rows)*n))]
    o=mesh(V,F,name);active(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT');bpy.ops.object.shade_smooth();return o
NECK=Vector((0,.01,.98));SH=.255;SZ=.80;FOOT=Vector((.145,-.10,0));JAW=Vector((0,-.165,1.065))
parts={}
body=melt([egg((0,-.02,.40),(.375,.335,.385)),egg((0,-.055,.60),(.325,.300,.32)),egg((0,-.02,.78),(.255,.235,.24)),egg((0,.005,.95),(.172,.170,.17)),egg((0,.13,.21),(.22,.17,.16),(-.5,0,0)),egg((.13,-.05,.125),(.135,.16,.115)),egg((-.13,-.05,.125),(.135,.16,.115)),egg((0,-.01,.27),(.33,.30,.24)),egg((0,-.03,.69),(.290,.265,.28)),egg((0,-.005,.87),(.205,.195,.2))],'body',.016,120,9000)
# a stiff little fan of tail feathers
tail=[]
for i in range(-3,4):
    a=i*.17;L=.27-.022*abs(i);rows=[]
    for t in np.linspace(0,1,9):
        w=.030*(1-.75*t**2.2);h=.010*(1-.8*t);c=Vector((math.sin(a)*(.02+L*t)*1.1,.24+math.cos(a)*L*t*.86,.135-.105*t-.006*abs(i)+.02*t*t))
        rows.append([c+Vector((math.cos(a)*math.cos(q)*w,-math.sin(a)*math.cos(q)*w,math.sin(q)*h)) for q in np.linspace(0,2*math.pi,9)[:-1]])
    tail.append(loft(rows,'t'))
active(body,*tail);bpy.ops.object.join();parts['body']=(body,Vector((0,0,0)))
head=melt([egg((0,-.02,1.115),(.178,.195,.165)),egg((0,-.085,1.085),(.125,.135,.115)),egg((0,.035,1.06),(.160,.160,.150)),egg((0,.01,.965),(.160,.158,.13))],'head',.012,16,5200)
def bill(pts,name):
    "rows of (y, z of the middle, half width, up, down)"
    rows=[]
    for y,z,w,u,d in pts:rows.append([Vector((math.copysign(abs(math.cos(a))**.85,math.cos(a))*w,y,z+(u if math.sin(a)>0 else d)*abs(math.sin(a))**.9*math.copysign(1,math.sin(a)))) for a in np.linspace(0,2*math.pi,21)[:-1]])
    return loft(rows,name)
def soft(k,n=14):
    k=np.array(k,float);t=np.arange(len(k));T=np.linspace(0,len(k)-1,n);P=np.vstack([2*k[0]-k[1],k,2*k[-1]-k[-2]]);o=[]
    for q in T:
        i=min(int(q),len(k)-2);f=q-i;a,b,c,d=P[i:i+4];o.append(.5*((2*b)+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f**3))
    return o
top=bill(soft([(-.150,1.083,.044,.044,.020),(-.215,1.085,.039,.036,.014),(-.270,1.080,.031,.028,.012),(-.315,1.070,.024,.021,.012),(-.342,1.056,.011,.012,.014),(-.350,1.046,.003,.003,.005)]),'top')
active(head,top);bpy.ops.object.join()
jaw=bill(soft([(-.150,1.052,.037,.016,.028),(-.215,1.056,.032,.012,.022),(-.270,1.056,.028,.009,.017),(-.310,1.052,.015,.006,.010),(-.328,1.050,.003,.002,.003)]),'jaw')
# the eyes: where the head is, looking ahead and to the side
dg=bpy.context.evaluated_depsgraph_get();eyes=[];EYE=[]
for sx in(1,-1):
    way=Vector((sx*.58,-.78,.20)).normalized();c=Vector((0,-.03,1.115));hit,p,n,i=head.ray_cast(c+way*.6,-way);EYE.append((p.copy(),way));
    e=egg((0,0,0),(.0405,.0405,.022));e.matrix_world=Matrix.Translation(p-way*.002)@way.to_track_quat('Z','Y').to_matrix().to_4x4()@Matrix.Diagonal((.0405,.0405,.022,1));eyes.append(e)
active(*eyes);bpy.ops.object.transform_apply(location=True);bpy.ops.object.join();bpy.ops.object.shade_smooth();eye=bpy.context.object
parts['head']=(head,NECK);parts['eyes']=(eye,NECK);parts['jaw']=(jaw,JAW)
for sx,n in((-1,'armL'),(1,'armR')):   # a flipper is a blade: round in front, thin behind, bent a little back
    rows=[]
    for t,w,b,th in soft([(-.02,.010,.0,.006),(.01,.046,.0,.026),(.10,.072,-.004,.034),(.28,.090,-.010,.027),(.50,.088,-.006,.021),(.72,.070,.010,.016),(.88,.048,.030,.012),(.97,.026,.045,.008),(1,.006,.050,.003)],26):
        z=.045-t*.585;rows.append([Vector((math.sin(a)*th*(1 if math.cos(a)<.2 else .8)+sx*(.012*math.sin(t*3.1)),math.cos(a)*w*(1.0 if math.cos(a)<0 else 1.12)+b,z)) for a in np.linspace(0,2*math.pi,21)[:-1]])
    o=loft(rows,n);o.location=(sx*SH,.0,SZ);active(o);bpy.ops.object.transform_apply(location=True);parts[n]=(o,Vector((sx*SH,0,SZ)))
for sx,n in((-1,'footL'),(1,'footR')):
    e=[egg((0,.02,.030),(.058,.070,.032)),egg((0,-.055,.020),(.070,.075,.014))]
    for k in(-1,0,1):
        a=k*.42
        for t in(.35,.6,.85,1.05):e.append(egg((math.sin(a)*.17*t,-.02-math.cos(a)*.165*t,.024-.004*t),(.024-.004*t,.032,.020-.003*t)))
    f=melt(e,'foot',.0075,7,1300);cl=[]
    for k in(-1,0,1):
        a=k*.42;rows=[]
        for t in np.linspace(0,1,6):
            c=Vector((math.sin(a)*(.175+.042*t),-.02-math.cos(a)*(.172+.042*t),.020+.010*math.sin(t*2.6)-.016*t));r=.0095*(1-t)+.001;rows.append([c+Vector((math.cos(q)*r,0,math.sin(q)*r)) for q in np.linspace(0,2*math.pi,9)[:-1]])
        cl.append(loft(rows,'claw'))
    active(f,*cl);bpy.ops.object.join();f.rotation_euler=(0,0,sx*.22);f.location=(sx*FOOT.x,FOOT.y,0);active(f);bpy.ops.object.transform_apply(location=True,rotation=True);parts[n]=(f,Vector((sx*FOOT.x,FOOT.y,0)))
if MODE=='look':
    for sx,n in((-1,'armL'),(1,'armR')):
        o,p=parts[n];o.data.transform(Matrix.Translation(p)@Matrix.Rotation(-sx*.42,4,'Y')@Matrix.Translation(-p))
names=['body','head','eyes','jaw','armL','armR','footL','footR']
for i,n in enumerate(names):
    o=parts[n][0];o.data.attributes.new('part','INT','FACE').data.foreach_set('value',[i]*len(o.data.polygons))
# every part casts its shade on the others while it is painted: one thing, one sheet of paint
active(*[parts[n][0] for n in names]);bpy.ops.object.join();whole=bpy.context.object;me=whole.data
active(whole);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=math.radians(64),island_margin=.006,area_weight=.2);bpy.ops.uv.pack_islands(margin=.005,rotate=True);bpy.ops.object.mode_set(mode='OBJECT')
me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
m=bpy.data.materials.new('p');m.use_nodes=True;me.materials.clear();me.materials.append(m);N=m.node_tree.nodes;L=m.node_tree.links;N.clear();out=N.new('ShaderNodeOutputMaterial');B=N.new('ShaderNodeBsdfPrincipled');L.new(B.outputs[0],out.inputs[0])
geo=N.new('ShaderNodeNewGeometry');sep=N.new('ShaderNodeSeparateXYZ');L.new(geo.outputs['Position'],sep.inputs[0]);X,Y,Z=sep.outputs
def M(op,a,b=0,c=None,clamp=False):
    n=N.new('ShaderNodeMath');n.operation=op;n.use_clamp=clamp
    for i,v in enumerate((a,b) if c is None else (a,b,c)):
        if isinstance(v,(int,float)):n.inputs[i].default_value=v
        else:L.new(v,n.inputs[i])
    return n.outputs[0]
def step(v,a,b,lo=0,hi=1):
    n=N.new('ShaderNodeMapRange');n.interpolation_type='SMOOTHSTEP'
    if a>b:a,b,lo,hi=b,a,hi,lo
    L.new(v,n.inputs['Value']);n.inputs['From Min'].default_value=a;n.inputs['From Max'].default_value=b;n.inputs['To Min'].default_value=lo;n.inputs['To Max'].default_value=hi;return n.outputs[0]
def rgb(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return tuple(x/12.92 if x<.04045 else((x+.055)/1.055)**2.4 for x in c)+(1,)
def mix(a,b,f):
    n=N.new('ShaderNodeMix');n.data_type='RGBA'
    for i,v in((6,a),(7,b)):
        if isinstance(v,str):n.inputs[i].default_value=rgb(v)
        else:L.new(v,n.inputs[i])
    if isinstance(f,(int,float)):n.inputs[0].default_value=f
    else:L.new(f,n.inputs[0])
    return n.outputs[2]
def noi(scale,stretch=(1,1,1),detail=3,kind='ShaderNodeTexNoise'):
    mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=stretch;L.new(geo.outputs['Position'],mp.inputs[0]);n=N.new(kind);n.inputs['Scale'].default_value=scale
    if kind=='ShaderNodeTexNoise':n.inputs['Detail'].default_value=detail
    L.new(mp.outputs[0],n.inputs['Vector']);return n.outputs[0]
def near(p,a,b):
    n=N.new('ShaderNodeVectorMath');n.operation='DISTANCE';L.new(geo.outputs['Position'],n.inputs[0]);n.inputs[1].default_value=p;return step(n.outputs['Value'],a,b)
at=N.new('ShaderNodeAttribute');at.attribute_name='part';which=at.outputs['Fac']
def is_(*k):
    r=None
    for i in k:
        q=M('COMPARE',which,i,.4);r=q if r is None else M('MAXIMUM',r,q)
    return r
# feathers: short strokes that run down the bird, and the tips of every row
stroke=noi(38,(1,1,.16),4);fine=noi(120,(1,1,.14),2);scale=noi(58,(1,1,.62),0,'ShaderNodeTexVoronoi')
ragged=M('ADD',M('MULTIPLY',M('SUBTRACT',stroke,.5),.34),M('MULTIPLY',M('SUBTRACT',fine,.5),.30))
ang=M('ABSOLUTE',M('ARCTAN2',X,M('MULTIPLY',Y,-1)))
black=mix('#0c0f17','#222b3e',M('MULTIPLY',step(scale,.05,.62),step(stroke,.35,.70)));black=mix(black,'#39486a',M('MULTIPLY',step(fine,.56,.74),.35))
white=mix('#ffffff','#e3e7ee',M('MULTIPLY',step(stroke,.46,.72),.8));white=mix(white,'#d2d8e4',M('MULTIPLY',step(scale,.45,.75),.35))
# the white front: wide at the belly, narrow at the throat, where it ends in a round bib
edge=M('SUBTRACT',M('ADD',step(Z,.50,.86,1.20,.62),step(Z,.16,.02,0,-.25)),M('MULTIPLY',ragged,.34))
front=M('MULTIPLY',step(M('SUBTRACT',edge,ang),-.02,.045),step(M('SUBTRACT',M('ADD',Z,M('MULTIPLY',M('MULTIPLY',ang,ang),.085)),M('MULTIPLY',ragged,.060)),.895,.880))
trousers=M('MULTIPLY',step(Z,.13,.06),step(Y,.10,.02))
c=mix(black,white,M('MAXIMUM',front,trousers))
# the head is black, with the white ring and a warm bill with a dark tip
h=black
for p,w in EYE:h=mix(h,'#fffdf8',near(p-w*.004,.0600,.0565))
billy=M('MULTIPLY',step(M('ADD',Y,M('MULTIPLY',ragged,.030)),-.200,-.212),step(M('ABSOLUTE',X),.062,.054));bc=mix('#f0702c','#c8431a',step(Y,-.24,-.32));bc=mix(bc,'#3a1a14',step(M('ADD',Y,M('MULTIPLY',ragged,.02)),-.318,-.345))
h=mix(h,bc,billy);c=mix(c,h,is_(1,3))
# flippers: black outside, white inside and along the back edge
side=M('SIGN',X);nx=N.new('ShaderNodeSeparateXYZ');L.new(geo.outputs['True Normal'],nx.inputs[0]);inn=step(M('MULTIPLY',nx.outputs[0],side),.15,-.15)
rim=step(M('ADD',Y,M('MULTIPLY',ragged,.02)),.070,.078);arm=mix(black,mix(white,'#c9d0dd',.3),M('MAXIMUM',inn,M('MULTIPLY',rim,step(Z,.30,.40))));arm=mix(arm,'#10131c',M('MULTIPLY',inn,step(Z,.31,.27)));c=mix(c,arm,is_(4,5))
skin=mix('#f08a5a','#d9602f',noi(26,(1,1,1),4));skin=mix(skin,'#ffb791',M('MULTIPLY',step(noi(70,(1,1,1),0,'ShaderNodeTexVoronoi'),.35,.12),.35));skin=mix(skin,'#1c1a1e',step(M('ADD',Y,M('MULTIPLY',M('ABSOLUTE',X),0)),-.283,-.292));c=mix(c,skin,is_(6,7))
c=mix(c,'#050609',is_(2))
ao=N.new('ShaderNodeAmbientOcclusion');ao.samples=24;ao.inputs['Distance'].default_value=.30;aof=M('POWER',ao.outputs['AO'],.8)
L.new(c,B.inputs['Base Color']);B.inputs['Roughness'].default_value=.55
s.render.engine='CYCLES'
if MODE=='look':
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.55,.60,.85,1);w.node_tree.nodes['Background'].inputs[1].default_value=.7
    def area(loc,sz,e,cc):
        l=bpy.data.lights.new('a','AREA');l.size=sz;l.energy=e;l.color=cc;a=bpy.data.objects.new('a',l);a.location=loc;col.objects.link(a);a.rotation_euler=(Vector((0,0,.6))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    area((-2.4,-3.2,3.6),1.6,130,(1,.96,.9));area((2.5,2,2.5),1.5,90,(.7,.78,1))
    bpy.ops.mesh.primitive_plane_add(size=30);g=bpy.context.object;gm=bpy.data.materials.new('g');gm.use_nodes=True;gm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.75,.8,.9,1);g.data.materials.append(gm)
    cam=bpy.data.cameras.new('c');cam.lens=70;co=bpy.data.objects.new('c',cam);col.objects.link(co);s.camera=co;s.cycles.samples=20;s.cycles.use_denoising=True;s.view_settings.view_transform='Standard';s.render.resolution_x=440;s.render.resolution_y=560
    for i,l in enumerate([(1.1,-4.1,1.2),(4.1,-.9,1.1),(-1.9,3.8,1.3)]):
        co.location=l;co.rotation_euler=(Vector((0,0,.62))-co.location).to_track_quat('-Z','Y').to_euler();s.render.filepath=S+f'pen{i}.png';bpy.ops.render.render(write_still=True)
else:
    R=1024;s.cycles.samples=10;im=bpy.data.images.new('penguin',R,R);t=N.new('ShaderNodeTexImage');t.image=im;N.active=t;t.select=True;E=N.new('ShaderNodeEmission')
    dark=N.new('ShaderNodeMix');dark.data_type='RGBA';dark.blend_type='MULTIPLY';dark.inputs[0].default_value=.5;L.new(c,dark.inputs[6]);cc=N.new('ShaderNodeCombineColor');[L.new(aof,cc.inputs[i]) for i in range(3)];L.new(cc.outputs[0],dark.inputs[7]);L.new(dark.outputs[2],E.inputs[0]);L.new(E.outputs[0],out.inputs[0]);active(whole);bpy.ops.object.bake(type='EMIT',margin=6);im.filepath_raw=S+'penguin.png';im.file_format='PNG';im.save()
    me.calc_loop_triangles();uv=me.uv_layers.active.data;pa=me.attributes['part'].data;cn=me.corner_normals;blob=[];head_=[]
    piv={n:parts[n][1] for n in names}
    for i,n in enumerate(names):
        pv=piv[n];seen={};V=[];I=[]
        for tr in me.loop_triangles:
            if pa[tr.polygon_index].value!=i:continue
            for l,vi in zip(tr.loops,tr.vertices):
                p=me.vertices[vi].co-pv;q=cn[l].vector;u=uv[l].uv;k=(vi,round(q.x,1),round(q.y,1),round(u.x,4),round(u.y,4))
                if k not in seen:seen[k]=len(V);V.append((p.x,p.z,-p.y,q.x,q.z,-q.y,u.x,u.y))
                I.append(seen[k])
        assert len(V)<65536;head_+=[len(V),len(I),pv.x,pv.z,-pv.y];blob.append((np.array(V,'<f4'),np.array(I,'<u2')));print('part',n,len(V),len(I)//3)
    with open(S+'penguin.bin','wb') as f:
        f.write(np.array(head_,'<f4').tobytes())
        for v,i in blob:f.write((np.concatenate([v[:,:3]/1.5,v[:,3:]],1).clip(-1,1)*32767).round().astype('<i2').tobytes())
        for v,i in blob:f.write(i.tobytes())
    print('eyes at',[tuple(round(x,4) for x in (p.x-NECK.x,p.z-NECK.z,-(p.y-NECK.y))) for p,w in EYE])
