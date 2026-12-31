"""What is left of a street, far behind the case: python tools/ruins.py 1.0 64. Needs fire.png beside it (the_sky_is_on_fire, Poly Haven)."""
import bpy,sys,os,math,random
from mathutils import Vector,Euler,noise
S=os.path.dirname(os.path.abspath(__file__))+'/';K=float(sys.argv[1]);N_=int(sys.argv[2]);random.seed(12);r=random.random;u=random.uniform
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;col=sc.collection
def mat(name,a,b,rough=.9,scale=1.5,metal=0,streak=0):
    m=bpy.data.materials.new(name);m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;P=N['Principled BSDF'];P.inputs['Roughness'].default_value=rough;P.inputs['Metallic'].default_value=metal
    g=N.new('ShaderNodeNewGeometry');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1,1,.18 if streak else 1);L.new(g.outputs['Position'],mp.inputs[0])
    n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=9;n.inputs['Roughness'].default_value=.68;L.new(mp.outputs[0],n.inputs['Vector'])
    c=N.new('ShaderNodeValToRGB');c.color_ramp.elements[0].position=.36;c.color_ramp.elements[1].position=.66;c.color_ramp.elements[0].color=(*a,1);c.color_ramp.elements[1].color=(*b,1);L.new(n.outputs[0],c.inputs[0]);L.new(c.outputs[0],P.inputs['Base Color'])
    bu=N.new('ShaderNodeBump');bu.inputs['Strength'].default_value=.5;bu.inputs['Distance'].default_value=.06;L.new(n.outputs[0],bu.inputs['Height']);L.new(bu.outputs[0],P.inputs['Normal']);return m
CON=mat('concrete',(.10,.085,.08),(.42,.36,.32),streak=1);BRK=mat('brick',(.12,.045,.03),(.40,.17,.10),scale=2.2);DRK=mat('inside',(.015,.013,.014),(.05,.04,.04));RUST=mat('rust',(.10,.035,.015),(.46,.17,.06),.75,5);PAINT=mat('paint',(.20,.07,.03),(.10,.17,.18),.6,3.2);TAR=mat('road',(.035,.032,.034),(.15,.13,.12),.8,.9);DUST=mat('dust',(.16,.11,.08),(.38,.28,.20),1,.6)
class B:    # many boxes in one mesh
    def __init__(s,m):s.v=[];s.f=[];s.m=m
    def box(s,c,d,rot=None,taper=1):
        n=len(s.v);R=Euler(rot).to_matrix() if rot else None
        for z in(-.5,.5):
            for x,y in((-.5,-.5),(.5,-.5),(.5,.5),(-.5,.5)):
                k=taper if z>0 else 1;p=Vector((x*d[0]*k,y*d[1]*k,z*d[2]));p=R@p if R else p;s.v.append(p+Vector(c))
        s.f+=[tuple(n+i for i in q) for q in((3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7))]
    def rod(s,a,b,w):
        a,b=Vector(a),Vector(b);d=b-a;q=d.to_track_quat('Z','Y').to_euler();s.box((a+b)/2,(w,w,d.length),q)
    def done(s):
        if s.v:me=bpy.data.meshes.new('b');me.from_pydata(s.v,[],s.f);me.materials.append(s.m);o=bpy.data.objects.new('b',me);col.objects.link(o)
con,brk,drk,rust,paint=[B(m) for m in(CON,BRK,DRK,RUST,PAINT)]
def tower(x0,x1,y0,y1,floors,wall,seed,bite,h=3.3,bay=3.0):
    """Floors on columns, with walls that have window holes. `bite(x,y,z)` over 0: gone there."""
    nx=max(1,round((x1-x0)/bay));ny=max(1,round((y1-y0)/bay));dx,dy=(x1-x0)/nx,(y1-y0)/ny;gone=lambda x,y,z:bite((x-x0)/(x1-x0),(y-y0)/(y1-y0),z/(floors*h))+.55*noise.noise(Vector((x*.16+seed,y*.16,z*.17)))>0
    for f in range(floors+1):
        z=f*h
        for i in range(nx):
            for j in range(ny):
                x,y=x0+dx*(i+.5),y0+dy*(j+.5)
                if gone(x,y,z):
                    if f and not gone(x,y,z-h) and r()<.45:con.box((x,y,z-h*.35),(dx*.9,dy*.8,.22),(u(-.7,.7),u(-.7,.7),0))
                    continue
                con.box((x,y,z),(dx*1.01,dy*1.01,.28))
                if i in(0,nx-1) or j in(0,ny-1):
                    if gone(x,y,z+h):
                        for _ in range(3):rust.rod((x+u(-1,1),y+u(-1,1),z),(x+u(-1.6,1.6),y+u(-1,1),z+u(.6,2.4)),.05)
                        continue
                    if f==floors:continue
                    for s,on in((-1,i==0),(1,i==nx-1)):
                        if on:
                            X=x+s*dx/2;W=wall
                            for q in(-1,1):W.box((X,y+q*dy*.40,z+h/2),(.32,dy*.22,h))
                            W.box((X,y,z+.45),(.30,dy*.62,.9));W.box((X,y,z+h-.28),(.30,dy*.62,.56))
                            if r()<.3:con.box((X,y+u(-.6,.6),z+1.7),(.06,.07,1.5))
                    if j==0:
                        Y=y-dy/2;W=wall
                        for q in(-1,1):W.box((x+q*dx*.40,Y,z+h/2),(dx*.22,.32,h))
                        W.box((x,Y,z+.45),(dx*.62,.30,.9));W.box((x,Y,z+h-.28),(dx*.62,.30,.56))
                        if r()<.35:con.box((x+u(-.6,.6),Y,z+1.7),(.07,.06,1.5))
                elif r()<.7 and not gone(x,y,z+h):drk.box((x,y,z+h/2),(.3,dy*.9,h))
# left: one with its corner torn off, right: a brick one; more behind, and a tower that leans
tower(-17,-6.6,17,32,7,con,1,lambda x,y,z:(x*.9+z*1.25-1.32)*1.2)
tower(6.9,18,20,36,6,brk,5,lambda x,y,z:((1-x)*.9+z*1.3-1.42)*1.2)
tower(-19,-8.2,37,54,12,brk,9,lambda x,y,z:(z*1.5+x*.6-1.5)*1.1)
tower(8.4,20,42,60,14,con,14,lambda x,y,z:(z*1.4+(1-x)*.5-1.45)*1.1)
tower(-17,-6.5,64,80,17,con,21,lambda x,y,z:(z*1.5-1.12+.4*x))
tower(9,22,72,90,19,con,28,lambda x,y,z:(z*1.4-1.1+.3*(1-x)))
for i in range(16):
    x=u(-46,50);y=u(120,190)
    if -9<x<12:continue
    tower(x,x+u(10,18),y,y+12,int(u(10,30)),con,i*3.1,lambda x,y,z,q=u(.8,1.3):z*1.6-q,3.3,4.2)
# heaps of what fell
def heap(x,y,R,n,m=None):
    for _ in range(n):
        a,d=r()*6.283,R*r()**.7;k=u(.12,.75)*(1.25-d/R);b=m or random.choice((con,con,brk));b.box((x+d*math.cos(a),y+d*math.sin(a)*1.4,max(0,(R-d)*.42*u(.5,1.05))),(k*u(.6,1.9),k*u(.6,1.5),k*u(.25,.8)),(u(-.8,.8),u(-.8,.8),r()*6))
    for _ in range(n//14):rust.rod((x+u(-R,R)*.6,y+u(-R,R)*.6,.2),(x+u(-R,R)*.8,y+u(-R,R)*.8,u(.8,2.6)),.05)
heap(-6.2,19,3.8,420);heap(6.9,23,3.6,380);heap(-7,40,4.6,300);heap(8,46,4.6,300);heap(-3.6,30,2.0,140);heap(4.4,36,2,120);heap(0,70,9,500);heap(3.9,14.5,1.2,90);heap(-4.4,12.5,1.3,90)
# burnt-out cars
def car(x,y,rz,van=False,tilt=0,m=None):
    b=B(m or RUST);d=B(DRK);w=B(DRK);H=.62
    b.box((0,0,.62),(1.78,4.3,.52));b.box((0,-1.55,.90),(1.66,1.15,.10),(.07,0,0));b.box((0,1.75,.92),(1.66,.8,.10));b.box((0,.25,1.45 if not van else 1.75),(1.42,1.75,.09),taper=.92);d.box((0,.2,1.14 if not van else 1.3),(1.42,2.1,.50 if not van else .9),taper=.80)
    for sx in(-1,1):
        for ya,yb in((-1.0,-.55),(.32,.28),(1.55,1.10)):b.rod((sx*.80,ya,.86),(sx*.67,yb,1.45 if not van else 1.75),.085)
        for yy in(-1.35,1.38):
            o=len(w.v);w.box((sx*.80,yy,.31),(.24,.62,.62));w.box((sx*.80,yy,.31),(.24,.62,.62),(math.pi/4,0,0));b.box((sx*.93,yy,.31),(.03,.3,.3),(.5,0,0))
        d.box((sx*.55,-2.16,.68),(.42,.05,.20))
    b.box((0,-2.17,.42),(1.7,.1,.16));d.box((0,-2.155,.64),(.6,.04,.16))
    M=Euler((0,tilt,rz)).to_matrix()
    for q in(b,d,w):q.v=[M@p+Vector((x,y,0)) for p in q.v];q.done()
car(-2.7,13.2,.45,m=PAINT);car(3.0,19.5,2.75);car(-1.4,27,-.9,True);car(2.6,33,.3,m=PAINT);car(-3.2,44,.1);car(1.2,50,1.2,True)
# poles, with what is left of their wires
tops=[]
for x,y,l in((4.9,12,.10),(4.8,26,-.16),(5.0,42,.06),(5.1,60,-.1),(-5.0,21,.20),(-5.0,47,-.08)):
    t=Vector((x+math.sin(l)*8.4,y,math.cos(l)*8.4));rust.rod((x,y,0),t,.20);a=t-Vector((math.sin(l),0,math.cos(l)))*.7;rust.rod(a+Vector((-1.2,0,-.05)),a+Vector((1.2,0,.12)),.13);tops.append(a)
def wire(a,b,sag):
    p=[a.lerp(b,i/14)-Vector((0,0,sag*4*(i/14)*(1-i/14))) for i in range(15)]
    for q,w in zip(p,p[1:]):rust.rod(q,w,.035)
for a,b in((0,1),(1,2),(2,3),(4,5)):
    for q in(-1,0,1):
        if (a,q)!=(1,0):wire(tops[a]+Vector((q,0,.1)),tops[b]+Vector((q,0,.1)),u(.7,1.8))
for q in(-1,1):e=tops[0]+Vector((q,0,.1));wire(e,Vector((e.x+q*.4,e.y-.8,.6)),.2)
rust.rod((-5.2,33,0),(-5.2,33,6.6),.18);rust.rod((-5.2,33,6.6),(-3.6,33,6.9),.12)
for b in(con,brk,drk,rust,paint):b.done()
# the road, broken and blown over with dust
import numpy as np
n=140;V=[];F=[];
for j in range(n+1):
    y=.3+(j/n)**2.2*240
    for i in range(61):x=(i/60*2-1)*(6+y*.62);d=max(0,abs(x)-4.6);V.append((x,y,.05*noise.noise(Vector((x*.5,y*.5,0)))+.12*min(1,d)+.25*noise.noise(Vector((x*.2,y*.2,4)))*min(1,d)))
for j in range(n):
    for i in range(60):q=j*61+i;F.append((q,q+1,q+62,q+61))
me=bpy.data.meshes.new('g');me.from_pydata(V,[],F);me.materials.append(TAR);me.materials.append(DUST);me.shade_smooth()

N=TAR.node_tree.nodes;L=TAR.node_tree.links;g=N.new('ShaderNodeNewGeometry');x=N.new('ShaderNodeSeparateXYZ');L.new(g.outputs['Position'],x.inputs[0]);old=N['Principled BSDF'].inputs['Base Color'].links[0].from_socket
def mth(op,a,b):
    n=N.new('ShaderNodeMath');n.operation=op;n.use_clamp=op=='MULTIPLY'
    for i,v in enumerate((a,b)):
        if isinstance(v,(int,float)):n.inputs[i].default_value=v
        else:L.new(v,n.inputs[i])
    return n.outputs[0]
q=N.new('ShaderNodeTexNoise');q.inputs['Scale'].default_value=.35;q.inputs['Detail'].default_value=8;L.new(g.outputs['Position'],q.inputs['Vector'])
edge=mth('SUBTRACT',mth('ABSOLUTE',x.outputs[0],0),3.2);t=mth('MULTIPLY',mth('ADD',mth('MULTIPLY',mth('SUBTRACT',q.outputs[0],.47),4.5),mth('MULTIPLY',edge,.45)),1.0)
mx=N.new('ShaderNodeMix');mx.data_type='RGBA';L.new(t,mx.inputs[0]);L.new(old,mx.inputs[6]);mx.inputs[7].default_value=(.27,.19,.13,1);L.new(mx.outputs[2],N['Principled BSDF'].inputs['Base Color'])
col.objects.link(bpy.data.objects.new('g',me))
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;N=w.node_tree.nodes;L=w.node_tree.links;e=N.new('ShaderNodeTexEnvironment');e.image=bpy.data.images.load(S+'fire.png');mp=N.new('ShaderNodeMapping');mp.inputs['Rotation'].default_value=(-.0,0,-2.45);tc=N.new('ShaderNodeTexCoord');L.new(tc.outputs['Generated'],mp.inputs[0]);L.new(mp.outputs[0],e.inputs[0]);L.new(e.outputs[0],N['Background'].inputs[0]);N['Background'].inputs[1].default_value=1.15
l=bpy.data.lights.new('s','SUN');l.energy=5.5;l.angle=.03;l.color=(1,.46,.16);o=bpy.data.objects.new('s',l);col.objects.link(o);o.rotation_euler=Vector((-.16,-1,-.20)).to_track_quat('-Z','Y').to_euler()
cam=bpy.data.cameras.new('c');cam.sensor_fit='HORIZONTAL';cam.sensor_width=36;cam.lens=18/.92;cam.shift_x=-.085;cam.shift_y=.08*1680/1080;cam.clip_end=600;c=bpy.data.objects.new('c',cam);col.objects.link(c);c.location=(0,0,1.75);c.rotation_euler=(math.pi/2,0,0);sc.camera=c
cam.dof.use_dof=True;cam.dof.focus_distance=2.2;cam.dof.aperture_fstop=.42
sc.render.engine='CYCLES';sc.cycles.samples=N_;sc.cycles.use_denoising=True;sc.view_settings.view_transform='Standard';sc.render.resolution_x=int(1080*K);sc.render.resolution_y=int(1680*K);sc.cycles.max_bounces=4
sc.render.filepath=S+'ruins.png';bpy.ops.render.render(write_still=True)
# how far away everything is, for the haze
m=bpy.data.materials.new('d');m.use_nodes=True;N=m.node_tree.nodes;N.clear();E=N.new('ShaderNodeEmission');O=N.new('ShaderNodeOutputMaterial');Q=N.new('ShaderNodeCameraData');D=N.new('ShaderNodeMath');D.operation='DIVIDE';D.inputs[1].default_value=250;m.node_tree.links.new(Q.outputs['View Distance'],D.inputs[0]);m.node_tree.links.new(D.outputs[0],E.inputs[0]);m.node_tree.links.new(E.outputs[0],O.inputs[0])
sc.view_layers[0].material_override=m;N=w.node_tree;N.nodes['Background'].inputs[1].default_value=1
for q in list(N.nodes['Background'].inputs[0].links):N.links.remove(q)
N.nodes['Background'].inputs[0].default_value=(1,1,1,1);sc.cycles.samples=24;sc.cycles.use_denoising=True;sc.view_settings.view_transform='Raw';sc.render.image_settings.color_depth='16';sc.render.filepath=S+'ruins-d.png';bpy.ops.render.render(write_still=True)
