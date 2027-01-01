"""The roundabout and its car: python drift.py [look]. Everything stands on y = 0, the top of the road."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from maker import *
import bmesh
sc=new();rng=np.random.default_rng(3);pi=math.pi
K=kind;road=K('road','#3d4048',.82);white=K('white','#f4f1e8',.5);grass=K('grass','#58b043',.85);grass2=K('grass2','#3f9638',.9);curb=K('curb','#e9e4d8',.6);redc=K('redc','#e23b32',.5)
beech=K('beech','#dcae74',.5);trunk=K('trunk','#9a6a3c',.6);leaf=K('leaf','#3fa24a',.6);leaf2=K('leaf2','#7cc142',.6);leaf3=K('leaf3','#2b8a5a',.6)
RI,RO,RB=.44,.99,1.24   # inner and outer edge of the road, and of the board
def lathe(pr,m,n=128):
    me=bpy.data.meshes.new('l');V=[(r*math.cos(2*pi*j/n),r*math.sin(2*pi*j/n),h) for r,h in pr for j in range(n)];me.from_pydata(V,[],[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(pr)-1) for j in range(n)]);o=bpy.data.objects.new('l',me);sc.collection.objects.link(o)
    active(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT');me.shade_smooth();bpy.ops.object.shade_auto_smooth(angle=.6);o=mesh(o);o.data.materials.append(m);return o
def up(o):
    "a lathe may come out inside out: the top has to look up"
    me=o.data;s=sum(p.normal.z*p.area for p in me.polygons)
    if s<0:me.flip_normals()
    return o
B=[]
# the board: turned beech with a round edge
B+=[lathe([(0,-.16),(RB-.05,-.16),(RB-.015,-.15),(RB,-.125),(RB,-.035),(RB-.012,-.008),(RB-.04,.004),(RB-.055,-.004),(RB-.06,-.03)],beech)]
B+=[up(lathe([(RO+.02,.030),(RB-.055,.030)],grass)),up(lathe([(RI-.03,-.002),(RO+.03,-.002)],road))]
def curbs(r0,r1,h,n):
    "stones of a curb, red and white in turn"
    for i in range(n):
        a0,a1=2*pi*i/n+.006,2*pi*(i+1)/n-.006;P_=[];k=4
        for t in range(k+1):
            a=a0+(a1-a0)*t/k;P_+=[(r*math.cos(a),r*math.sin(a),z) for r,z in((r0,-.01),(r0,h),(r1,h),(r1,-.01))]
        F_=[(t*4+j,t*4+j+1,t*4+j+5,t*4+j+4) for t in range(k) for j in range(3)]+[(0,3,2,1),(k*4,k*4+1,k*4+2,k*4+3)];me=bpy.data.meshes.new('c');me.from_pydata(P_,[],F_);o=bpy.data.objects.new('c',me);sc.collection.objects.link(o);active(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT');d=o.modifiers.new('b','BEVEL');d.width=.007;d.segments=2;d.limit_method='ANGLE';o=mesh(o);o.data.materials.append(redc if i%2 else curb);B.append(o)
curbs(RI-.045,RI,.032,24);curbs(RO,RO+.045,.036,48)
# the line in the middle of the road
for i in range(18):
    a0=2*pi*i/18;a1=a0+.20;me=bpy.data.meshes.new('d');q=[]
    for t in range(5):a=a0+(a1-a0)*t/4;q+=[(.708*math.cos(a),.708*math.sin(a),0),(.726*math.cos(a),.726*math.sin(a),0)]
    me.from_pydata(q,[],[(2*t,2*t+1,2*t+3,2*t+2) for t in range(4)]);o=bpy.data.objects.new('d',me);sc.collection.objects.link(o);me.materials.append(white);B.append(up(o))
# the island: a mound with a little fountain of stone... and trees round it
mound=up(lathe([(0,.12),(.12,.118),(.24,.10),(.34,.066),(RI-.045,.026)],grass));B.append(mound)
def on(x,z):
    r=math.hypot(x,z);return float(np.interp(r,[0,.12,.24,.34,RI-.045,RO+.02,RB],[.12,.118,.10,.066,.026,.03,.03])) if r<RI or r>RO else 0
def G(f):
    "builds round the origin on y = 0, for a place"
    return f
def shift(objs,x,y,z,k=1,turn=0):
    from mathutils import Matrix
    for o in objs:o.data.transform(Matrix.Translation(P(x,y,z))@Matrix.Rotation(turn,4,'Z')@Matrix.Scale(k,4))
    return objs
def tree(x,z,k=1,m=None,cone=False):
    m=m or leaf;O=[rod((0,-.02,0),(0,.13,0),.020,trunk,16)]
    if cone:
        for i,(r,y) in enumerate(((.105,.10),(.085,.18),(.062,.26))):
            bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r*.28,depth=.115,vertices=32,location=(0,0,y+.055));o=bpy.context.object;bpy.ops.object.transform_apply(location=True);d=o.modifiers.new('b','BEVEL');d.width=.016;d.segments=4;d.limit_method='ANGLE';o=mesh(o);o.data.shade_smooth();o.data.materials.append(m);O.append(o)
    else:
        O+=[ball(0,.20,0,.095,m,1,.95,1,28),ball(.055,.165,.03,.062,m,n=24),ball(-.05,.175,-.03,.066,m,n=24)]
    B.extend(shift(O,x,on(x,z),z,k,rng.uniform(0,6)))
for(x,z,k,m,c)in((-.17,-.13,1.25,leaf3,1),(.02,-.24,1.05,leaf,0),(.20,-.08,1.15,leaf3,1),(-.24,.07,.85,leaf2,0),(.13,.17,.80,leaf,0)):tree(x,z,k,m,c)
for a in range(0,360,20):
    if a in(20,100,180,260,340):continue
    r=RO+.125+rng.uniform(-.015,.015);t=math.radians(a+rng.uniform(-5,5));tree(r*math.cos(t),r*math.sin(t),rng.uniform(.62,.86),[leaf,leaf2,leaf3][a//20%3],a%60==0)
# a wooden sign with an arrow that goes round, a house and lamps
blue=K('blue','#1f6fd6',.35);O=[rod((0,0,0),(0,.20,0),.010,trunk,12),rod((0,.245,-.008),(0,.245,.010),.066,white,40,.004),rod((0,.245,.006),(0,.245,.014),.058,blue,40,.003)]
for k in range(3):
    a=k*2*pi/3+.5;O+=[]
    for t in range(7):
        b=a+t*.20
        if t<6:O.append(rod((.034*math.cos(b),.245+.034*math.sin(b),.016),(.034*math.cos(b+.2),.245+.034*math.sin(b+.2),.016),.0055,white,8))
    b=a+1.25;bpy.ops.mesh.primitive_cone_add(radius1=.015,radius2=0,depth=.026,vertices=3);c=bpy.context.object;w=Vector((-math.sin(b),0,math.cos(b)));c.rotation_euler=w.to_track_quat('Z','Y').to_euler();c.location=(.034*math.cos(b),-.016,.245+.034*math.sin(b));bpy.ops.object.transform_apply(location=True,rotation=True);c.data.materials.append(white);O.append(c)
B.extend(shift(O,.0,.11,.05,1.15))
for a,w,r in((20,'#fff0d0','#e2543a'),(100,'#dff0ff','#2f7fc8'),(180,'#ffe1e6','#8a4ec0'),(260,'#fff6d8','#e88a24'),(340,'#e9ffe4','#2f9a6a')):
    t=math.radians(a);wall,roof=K('w'+str(a),w,.55),K('r'+str(a),r,.45);glass=K('g','#3a5a78',.2)
    O=[box(-.075,.075,0,.10,-.05,.05,wall,.006,2)];me=bpy.data.meshes.new('r');me.from_pydata([P(*p) for p in((-.09,.095,-.065),(.09,.095,-.065),(.09,.095,.065),(-.09,.095,.065),(-.075,.172,0),(.075,.172,0))],[],[(0,1,5,4),(2,3,4,5),(1,2,5),(3,0,4),(3,2,1,0)]);o=bpy.data.objects.new('r',me);sc.collection.objects.link(o);active(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT');d=o.modifiers.new('b','BEVEL');d.width=.007;d.segments=2;o=mesh(o);o.data.materials.append(roof);O.append(o)
    for s in(-1,1):O+=[box(-.016,.016,0,.055,s*.054,s*.048,roof,.002,1)]+[box(q-.014,q+.014,.045,.078,s*.053,s*.048,glass,.002,1) for q in(-.048,.048)]
    O.append(box(.035,.055,.13,.19,-.03,-.01,roof,.003,1));r_=RO+.135;B.extend(shift(O,r_*math.cos(t),.03,r_*math.sin(t),.92,-t+pi/2+pi*0))
board=part(B,'board')
from rallycar import rally
body,wheel,WX,WY,WZ=rally()
k=.25
for o in(body,wheel):o.data.transform(__import__('mathutils').Matrix.Scale(k,4))
print('wheels at',[round(x*k,4) for x in WX],round(.21*k,4),round(.40*k,4),'r',WY*k)
if len(sys.argv)>1:
    for x in WX:
        for s in(-1,1):
            o=bpy.data.objects.new('w',wheel.data);sc.collection.objects.link(o);o.location=P(x*k,.21*k,.715+s*.365*k);o.rotation_euler=(0,0,0 if s>0 else pi)
    body.location=P(0,0,.715);wheel.hide_render=True
    area((-2,4,3),(0,0,0),2,2,160,'#fff4e0');world('#8f7bff',.5)
    c=bpy.data.cameras.new('c');c.lens=62;o=bpy.data.objects.new('c',c);sc.collection.objects.link(o);sc.camera=o;sc.render.engine='CYCLES';sc.cycles.samples=32;sc.cycles.use_denoising=True;sc.view_settings.view_transform='Standard';sc.render.resolution_x=sc.render.resolution_y=620
    for i,(l,t) in enumerate((((0,3.6,4.4),(0,-.05,0)),((.75,.55,1.75),(0,.08,.66)))):o.location=P(*l);o.rotation_euler=(Vector(P(*l))-Vector(P(*t))).to_track_quat('Z','Y').to_euler();sc.render.filepath=S+f'drift{i}.png';bpy.ops.render.render(write_still=True)
else:bake('drift',{'board':board,'car':body,'wheel':wheel},{},2048,.16,('#d8d4c8',.004),spread={'car':(0,0,3),'wheel':(1,0,3)})
