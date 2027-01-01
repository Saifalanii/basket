"""A prison cell at night: python cell.py <folder of Poly Haven files> <scale> <samples> <out>"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from indoors import *
from mathutils import Matrix
A=sys.argv[1]+'/';sc=new();rng=np.random.default_rng(6);BARS=-5.0
floor=photo('floor',A+'concrete_floor_02/',3.4,'xy',(.66,.66,.70),(.18,.75),.7)
wall=photo('wall',A+'concrete_wall_008/',3.2,'xz',(.80,.83,.92),(.55,.95),1);side=photo('side',A+'concrete_wall_008/',3.2,'yz',(.80,.83,.92),(.55,.95),1)
hall=photo('hall',A+'concrete_wall_004/',3.0,'xz',(1.05,.96,.80),(.4,.9),1)
steel=paint('steel','#4a4e55',.42,.85,wear=.45,grain=.25);dark=paint('dark','#2a2c31',.5,.8,wear=.4,grain=.3)
box(-9,9,FL-.3,FL,9,-12,floor,0)
# our side: a pillar on the right, the wall on the left where the bunk hangs
box(1.10,6,FL,9,BARS+.18,BARS-.3,wall,.03);box(-6,-1.98,FL,9,6,-12,side,.03)
# the corridor beyond the bars
box(-9,9,FL,9,-8.2,-8.6,hall,0);box(-9,9,FL,FL+.24,-8.14,-8.2,dark,.02)
box(-9,9,5.6,6,6,-12,wall,0)
# bars, two flat rails, and the door with its lock
xs=[-1.86+.335*i for i in range(11)];xs=[x for x in xs if x<1.07]
for x in xs:rod((x,FL,BARS),(x,6,BARS),.047,steel,28)
for y in(FL+.16,-.55,1.95,4.2):box(-1.98,1.10,y-.065,y+.065,BARS+.030,BARS-.030,steel,.012)
for x in(-.02,):
    pass
box(.36,.86,-.92,-.18,BARS+.085,BARS-.085,steel,.022)
ring(.61,-.44,BARS+.095,.060,.018,dark,(math.pi/2,0,0));box(.592,.628,-.66,-.44,BARS+.100,BARS+.02,paint('hole','#050506',.9),.008)
for(x,y)in((.42,-.24),(.80,-.24),(.42,-.86),(.80,-.86)):ball(x,y,BARS+.085,.026,dark,1,1,.6)
# --- chains: real links, each turned a quarter against the last
def link(a,b,m,long=.15,wide=.085,r=.016):
    a,b=Vector(P(*a)),Vector(P(*b));n=max(1,round((b-a).length/(long-2*r)));up=(b-a).normalized();q=up.to_track_quat('Z','Y')
    R=(wide-2*r)/2+r*0;L=(long-wide)/2;pts=[];k=14
    for i in range(k+1):t=math.pi*i/k;pts.append((R*math.cos(t),0,L+R*math.sin(t)))
    for i in range(k+1):t=math.pi+math.pi*i/k;pts.append((R*math.cos(t),0,-L+R*math.sin(t)))
    c=bpy.data.curves.new('l','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=5;p=c.splines.new('POLY');p.points.add(len(pts)-1)
    for w,v in zip(p.points,pts):w.co=(*v,1)
    p.use_cyclic_u=True;o=bpy.data.objects.new('l',c);sc.collection.objects.link(o);o=mesh(o);o.data.shade_smooth();o.data.materials.append(m);me=o.data;bpy.data.objects.remove(o)
    for i in range(n):
        o=bpy.data.objects.new('l',me);sc.collection.objects.link(o);o.location=a+(b-a)*((i+.5)/n);o.rotation_mode='QUATERNION';from mathutils import Quaternion as Qn;o.rotation_quaternion=q@Qn((0,0,1),(i%2)*math.pi/2+rng.normal(0,.12))
# the bunk: a steel frame on chains, a striped mattress and a grey blanket
BY=-1.10;X0,X1,Z0,Z1=-1.98,-1.10,-4.75,-2.4
for z in(Z0,Z1):box(X0,X1,BY-.07,BY,z+.04,z-.04,steel,.012)
box(X1-.05,X1,BY-.09,BY,Z1+.04,Z0-.04,steel,.012)
def soft(x0,x1,y0,y1,z0,z1,m,puff,seed,wr=.02):
    o=box(x0,x1,y0,y1,z0,z1,None,0);active(o);d=o.modifiers.new('s','SUBSURF');d.subdivision_type='SIMPLE';d.levels=d.render_levels=5;o=mesh(o);d=o.modifiers.new('b','BEVEL');d.width=puff;d.segments=5;d.limit_method='ANGLE';o=mesh(o);t=bpy.data.textures.new('t','CLOUDS');t.noise_scale=.32;d=o.modifiers.new('d','DISPLACE');d.texture=t;d.strength=wr*2;d.mid_level=.5;d=o.modifiers.new('m','SMOOTH');d.iterations=3;o=mesh(o);o.data.shade_smooth();o.data.materials.append(m);return o
tick=paint('tick','#d8d3c4',.95,grain=.2);N,L=tick.node_tree.nodes,tick.node_tree.links
w=N.new('ShaderNodeTexWave');w.bands_direction='X';w.inputs['Scale'].default_value=1.6;w.inputs['Distortion'].default_value=.15;t=N.new('ShaderNodeTexCoord');L.new(t.outputs['Object'],w.inputs['Vector']);r=N.new('ShaderNodeValToRGB');r.color_ramp.interpolation='CONSTANT';r.color_ramp.elements[0].color=lin('#d8d3c4');r.color_ramp.elements[1].color=lin('#5b6f8f');r.color_ramp.elements[1].position=.78;L.new(w.outputs[0],r.inputs[0]);L.new(r.outputs[0],N['Principled BSDF'].inputs['Base Color'])
soft(X0+.02,X1+.02,BY,BY+.20,Z1,Z0,tick,.06,1)
wool=paint('wool','#6f7480',1,grain=.5);soft(X0+.04,X1+.07,BY+.185,BY+.27,Z1+.03,Z0+1.25,wool,.045,2,.03)
pil=paint('pil','#c9c6bd',1,grain=.3);soft(X0+.10,X1-.06,BY+.19,BY+.40,Z0+.98,Z0+.30,pil,.10,5,.05)
for z in(Z0,Z1):link((X1-.02,BY,z),(X0+.04,BY+1.35,z),steel)
# on the floor: a wooden stool with a tin mug, and a bucket
scan(A,'wooden_stool_02',(.70,0,-4.0),.25,3.4)
tin=paint('tin','#b9bec6',.28,.95,wear=.25,grain=.1)
def mug(x,y,z):
    c=bpy.data.curves.new('m','CURVE');O=[]
    pr=[(0,.006),(.115,.006),(.125,.02),(.125,.25),(.132,.262),(.137,.255),(.133,.245),(.117,.24),(.115,.03),(0,.022)];me=bpy.data.meshes.new('mug');n=48;v=[(r*math.cos(2*math.pi*j/n),r*math.sin(2*math.pi*j/n),h) for r,h in pr for j in range(n)];me.from_pydata(v,[],[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(pr)-1) for j in range(n)]);o=bpy.data.objects.new('mug',me);sc.collection.objects.link(o);me.materials.append(tin);me.shade_smooth();O.append(o)
    h=ring(.145,.135,0,.075,.014,tin,(math.pi/2,0,0));O.append(h);return group(O,(x,y-FL,z),-.5,1)
mug(.74,FL+.60,-3.98)
# marks scratched in the pillar: days, by fives
ch=paint('chalk','#d9dbe0',1)
def tally(x,y,z,h=.17):
    for i in range(4):q=rng.normal(0,.008,2);rod((x+i*.05+q[0],y,z),(x+i*.05+q[1],y+h+rng.normal(0,.01),z),.0055,ch,8)
    rod((x-.045,y+.03,z+.003),(x+.20,y+h-.02,z+.003),.0055,ch,8)
for r in range(3):
    for c in range(3 if r<2 else 1):tally(1.20+c*.27,-.05-r*.27,BARS+.184)
# lights: a caged lamp in the corridor, and the moon through a barred window behind the viewer
l=bpy.data.lights.new('b','POINT');l.energy=230;l.color=lin('#ffb25c')[:3];l.shadow_soft_size=.10;o=bpy.data.objects.new('b',l);sc.collection.objects.link(o);o.location=P(-.55,1.75,-7.35)
e=scan(A,'industrial_caged_sconce',(-.55,0,0),0,2.6)
for o in list(bpy.data.objects):
    if o.name.startswith('industrial_caged_sconce_') and not o.name.startswith('industrial_caged_sconce_c'):bpy.data.objects.remove(o)
e.location=P(-.55,1.5,-8.18)
g=bpy.data.materials.new('glow');g.use_nodes=True;g.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=lin('#ffcf85');g.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=9;[ball(-.55+s*.42,1.86,-7.72,.11,g,1,1.4,1) for s in(-1,1)]
def panes(x0,x1,z0,z1,way,n):
    "moonlight on the floor, x0..x1 by z0..z1, with the shadows of n bars"
    m=paint('k','#ffffff');t=16;f=lambda x,z:P(x+way[0]/way[1]*t,FL+t,z+way[2]/way[1]*t)
    def q(a,b,c,d):
        me=bpy.data.meshes.new('p');me.from_pydata([f(a,c),f(b,c),f(b,d),f(a,d)],[],[(0,1,2,3)]);o=bpy.data.objects.new('p',me);sc.collection.objects.link(o);o.visible_camera=o.visible_diffuse=o.visible_glossy=False;me.materials.append(m)
    q(-40,x0,-40,40);q(x1,40,-40,40);q(x0,x1,-40,z0);q(x0,x1,z1,40)
    for i in range(1,n+1):c=x0+(x1-x0)*i/(n+1);q(c-.045,c+.045,z0,z1)
W=(.34,.72,.60);sun(W,1.5,'#9dbcff',.02);panes(-.95,1.25,-4.9,1.2,W,4)
# the lamp of the corridor falls through the bars, over the floor of the cell
L0=P(-.25,2.9,-7.9);l=bpy.data.lights.new('k','SPOT');l.energy=5200;l.color=lin('#ffa94e')[:3];l.shadow_soft_size=.045;l.spot_size=1.9;l.spot_blend=.5;o=bpy.data.objects.new('k',l);sc.collection.objects.link(o);o.location=L0;o.rotation_euler=(Vector(L0)-Vector(P(.1,FL,-3.3))).to_track_quat('Z','Y').to_euler()
area((1.5,3.5,2),(.6,-1.0,-5),2.5,2.5,95,'#86aaff');area((1.6,1.2,-1.6),(.7,-1.8,-4.2),.8,.8,20,'#ffd9b0');area((-.2,1.5,-1.5),(-1.5,-1.0,-3.8),.8,.8,20,'#ffd9a8');world('#5f7fd6',.20);EXP=.75
ghost(.12);shoot(sys.argv[4],float(sys.argv[2]),int(sys.argv[3]),focus=4.4,stop=1.6,exposure=EXP)
