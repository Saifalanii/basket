"""The ball and chain: python chain.py. One link is drawn as often as it is needed."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from maker import *
sc=new();iron=kind('iron','#3b3d42',.46,.92,1,.55);dark=kind('dark','#26272b',.55,.85,1,.6);bar=kind('bar','#4b5058',.42,.9,.8,.5)
def stadium(long,wide,r,m,n=18,seg=12):
    R=wide/2-r;L=(long-wide)/2;pts=[(R*math.cos(math.pi*i/n),0,L+R*math.sin(math.pi*i/n)) for i in range(n+1)]+[(R*math.cos(math.pi+math.pi*i/n),0,-L+R*math.sin(math.pi+math.pi*i/n)) for i in range(n+1)]
    c=bpy.data.curves.new('l','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=seg//2-1;p=c.splines.new('POLY');p.points.add(len(pts)-1)
    for w,v in zip(p.points,pts):w.co=(*v,1)
    p.use_cyclic_u=True;o=bpy.data.objects.new('l',c);sc.collection.objects.link(o);o=mesh(o);o.data.shade_smooth();o.data.materials.append(m);return o
# the ball, its middle at the origin: cast in two halves, with a seam, a plug and an eye to hang by
Rb=.40;b=ball(0,0,0,Rb,iron,n=72);t=bpy.data.textures.new('t','CLOUDS');t.noise_scale=.16;active(b);d=b.modifiers.new('d','DISPLACE');d.texture=t;d.strength=.012;b=mesh(b);b.data.shade_smooth()
seam=ring(0,0,0,Rb+.000,.010,iron);collar=rod((0,Rb-.03,0),(0,Rb+.035,0),.085,dark,40,.012);eye=stadium(.17,.15,.027,dark);eye.location=P(0,Rb+.075,0);active(eye);bpy.ops.object.transform_apply(location=True)
B=part([b,seam,collar,eye],'ball')
# its weight, cast into it
F=bpy.data.fonts.load(S+'font.ttf');c=bpy.data.curves.new('t','FONT');c.body='15 KG';c.font=F;c.size=.17;c.align_x='CENTER';c.align_y='CENTER';c.extrude=.03;c.bevel_depth=.004;tx=bpy.data.objects.new('t',c);sc.collection.objects.link(tx);tx=mesh(tx);tx.data.materials.append(iron)
for v in tx.data.vertices:
    x,y,h=v.co;a,e=x/Rb,y/Rb+.34;k=Rb+(.011 if h>0 else -.03)-max(0,h-.03)*0;v.co=P(k*math.cos(e)*math.sin(a),k*math.sin(e),k*math.cos(e)*math.cos(a))
B=part([B,tx],'ball')
K=stadium(.225,.150,.0235,iron)
# the cuff: two half bands on a hinge, closed round the bar, with its lock below. The bar's middle is its origin.
def band(r0,r1,w,a0,a1,m,n=40):
    V=[];F_=[]
    for i in range(n+1):
        a=a0+(a1-a0)*i/n
        for(r,z)in((r0,-w),(r1,-w),(r1,w),(r0,w)):V.append(P(r*math.cos(a),r*math.sin(a),z))
    for i in range(n):
        for j in range(4):F_.append((i*4+j,i*4+(j+1)%4,(i+1)*4+(j+1)%4,(i+1)*4+j))
    F_+=[(0,1,2,3),tuple(n*4+j for j in(3,2,1,0))];me=bpy.data.meshes.new('b');me.from_pydata(V,[],F_);o=bpy.data.objects.new('b',me);sc.collection.objects.link(o);active(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT');d=o.modifiers.new('b','BEVEL');d.width=.009;d.segments=3;d.limit_method='ANGLE';o=mesh(o);active(o);bpy.ops.object.shade_auto_smooth(angle=.6);o=mesh(o);o.data.materials.append(m);return o
H=math.pi/2;O=[band(.125,.160,.062,H+.06,3*H-.1,iron),band(.125,.160,.062,-H+.1,H-.06,iron)]
O+=[rod((0,.160,z0),(0,.160,z1),.030,dark,28,.006) for z0,z1 in((-.070,-.026),(-.022,.022),(.026,.070))]
for o in O:active(o);o.rotation_euler=(0,0,math.pi/2);bpy.ops.object.transform_apply(rotation=True) # round the bar, not flat against it
O+=[box(-.060,.060,-.245,-.138,.055,-.055,dark,.014),rod((0,-.172,.055),(0,-.172,.066),.020,bar,24,.004),box(-.005,.005,-.215,-.180,.060,.02,kind('hole','#08080a',.9),.001)]
e=stadium(.15,.13,.0235,dark);e.rotation_euler=(0,0,math.pi/2);e.location=P(0,-.278,0);active(e);bpy.ops.object.transform_apply(location=True,rotation=True);O.append(e);C=part(O,'cuff')
active(C);C.location=P(0,-.030,0);bpy.ops.object.transform_apply(location=True) # it hangs on the bar
Q=rod((-1.49,0,0),(1.49,0,0),.088,bar,40)
bake('chain',{'ball':B,'link':K,'cuff':C,'bar':Q},{},1024,.20,('#9a9ea6',.012),spread={'link':(1.2,0,1),'cuff':(-1.2,0,1),'bar':(0,0,2)})
