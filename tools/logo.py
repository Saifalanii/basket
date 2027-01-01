"""The name of the game as a sign: thick letters, a ball and a hoop for the two O's. Needs the game's own font as font.ttf (weight 900) next to it. Kept in layers, so that the ball can drop through the hoop: the letters, the ball as it turns, and the hoop behind and in front of it. python tools/logo.py"""
import bpy,math,os,sys,numpy as np
from mathutils import Vector
from PIL import Image,ImageFilter
S=os.path.dirname(os.path.abspath(__file__))+'/';W,H=1900,554
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=int(sys.argv[1]) if len(sys.argv)>1 else 96;sc.cycles.use_denoising=False
sc.render.film_transparent=True;sc.render.resolution_x,sc.render.resolution_y=W,H;sc.view_settings.view_transform='Standard'
def mat(name,c,rough=.45,metal=0,glow=0):
    m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];c=[((x/255+.055)/1.055)**2.4 if x>10 else x/255/12.92 for x in bytes.fromhex(c[1:])];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    if glow:b.inputs['Emission Color'].default_value=(*c,1);b.inputs['Emission Strength'].default_value=glow
    return m
face,side=mat('face','#ffffff',.5,0,.28),mat('side','#ff2f92',.5,0,.30);gold=mat('gold','#ffcf2e',.45,0,.30);goldside=mat('goldside','#e8740c',.5,0,.25);ball=mat('ball','#ff7a1c',.55,0,.12);seam=mat('seam','#2a1140',.6);rim=mat('rim','#ff4a12',.35,0,.2);cord=mat('cord','#ffffff',.7,0,.35)
GROUP={'letters':[],'ball':[],'back':[],'front':[]}
font=bpy.data.fonts.load(S+'font.ttf');SIZE=1;DEEP=.13;TALL=1.22
def word(text,x,y,f,s,size=SIZE,turn=0):
    c=bpy.data.curves.new(text,'FONT');c.body=text;c.font=font;c.size=size;c.extrude=DEEP;c.bevel_depth=.016;c.bevel_resolution=3;c.resolution_u=10;o=bpy.data.objects.new(text,c);sc.collection.objects.link(o)
    bpy.context.view_layer.update();me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));bpy.data.objects.remove(o);o=bpy.data.objects.new(text,me);sc.collection.objects.link(o);me.materials.clear();me.materials.append(f);me.materials.append(s)
    for p in me.polygons:p.material_index=0 if p.normal.z>.5 else 1
    a=np.array([v.co[:] for v in me.vertices]);lo,hi=a.min(0),a.max(0)
    for v in me.vertices:v.co.x-=lo[0];v.co.y*=TALL
    GROUP['letters'].append(o);o.location=(x,y,0);o.rotation_euler.z=turn;return hi[0]-lo[0],lo[1]*TALL,hi[1]*TALL
GAP=.035;x=0;tall=.70
for ch in 'POCKET':
    w,lo,hi=word(ch,x,0,face,side);x+=w+GAP
    if ch=='P':tall=hi
x+=.17;w,*_=word('H',x,0,gold,goldside);x+=w+GAP+.01
# the ball
R=tall*.46;cx,cy=x+R,tall*.5;bpy.ops.mesh.primitive_uv_sphere_add(segments=96,ring_count=64,radius=R,location=(cx,cy,DEEP*.4));o=bpy.context.object;GROUP['ball'].append(o);o.data.materials.append(ball);bpy.ops.object.shade_smooth()
from mathutils import Euler
M=Euler((math.radians(20),math.radians(-16),math.radians(24))).to_matrix()
def tube(pts,r,m,closed=True,to='ball'):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=4;s=c.splines.new('POLY');s.points.add(len(pts)-1);s.use_cyclic_u=closed
    for q,p in zip(s.points,pts):q.co=(*p,1)
    o=bpy.data.objects.new('t',c);sc.collection.objects.link(o);c.materials.append(m);GROUP[to].append(o)
C=Vector((cx,cy,DEEP*.4));n=160
def on(f):return [C+M@Vector(f(i/n*2*math.pi)).normalized()*R*.996 for i in range(n)]
tube(on(lambda a:(0,math.cos(a),math.sin(a))),.017,seam);tube(on(lambda a:(math.cos(a),0,math.sin(a))),.017,seam)
for k in(1,-1):
    def oval(a,k=k):
        y,z=math.cos(a)*.80,math.sin(a);l=math.hypot(y,z);y/=l;z/=l;t=math.sqrt(.27)
        for _ in range(30):   # x*x = .27+.62*y*y on the ball
            q=math.sqrt(max(0,1-t*t));t=math.sqrt(.27+.62*(y*q)**2)
        return (k*t,y*math.sqrt(1-t*t),z*math.sqrt(1-t*t))
    tube(on(oval),.017,seam)
x=cx+R+GAP+.005
# the hoop: a ring seen from a little below its front edge, and its net down to the line
RR=tall*.40;cx,cy=x+RR+.03,tall*.80;tilt=math.radians(24);n=96
def ring(r,h,a):   # the ring lies, and leans towards the reader
    px,py,pz=r*math.cos(a),h,r*math.sin(a);return Vector((cx+px,cy+py*math.cos(tilt)-pz*math.sin(tilt),DEEP*.4+pz*math.cos(tilt)*.55+py*math.sin(tilt)))
for to,lo in(('front',0),('back',n//2)):tube([ring(RR,0,(lo+i)/n*2*math.pi) for i in range(n//2+1)],.052,rim,False,to)
SMALL=.70;N=12          # the ball is this much smaller when it is at the hoop, and the net is drawn at so many moments
rows=[(.97,-.02),(.90,-.17),(.78,-.32),(.68,-.46),(.62,-.60)];K=12;FINE=5
def net(k):
    "the net while the ball falls through it, and as it swings out"
    for g in('back','front'):
        for o in GROUP[g][1:]:bpy.data.objects.remove(o)
        del GROUP[g][1:]
    b=R*SMALL/RR;at=.35-1.65*k/6.5;late=max(0,(k-5)/(N-5));kick=math.sin(late*math.pi*2.2)*(1-late)**1.3 if k>5 else 0
    for i in range(K):
        for d in(1,-1):
            pts=[]
            for j in range((len(rows)-1)*FINE+1):
                t=j/FINE;q=min(int(t),len(rows)-2);f=t-q;r=rows[q][0]*(1-f)+rows[q+1][0]*f;h=rows[q][1]*(1-f)+rows[q+1][1]*f;down=t/(len(rows)-1)
                if 0<k<9:
                    off=(h/.70*tall/RR-at)
                    if abs(off)<b+.12:r=max(r,min(.97,math.sqrt(max(0,(b+.10)**2-off**2))))
                r*=1+.10*kick*down;h*=1-.17*kick*down-(.06*math.sin(k/6*math.pi) if k<6 else 0)*-down
                pts.append((ring(RR*r,h*tall/.70,(i+d*t*.5)/K*2*math.pi),math.sin((i+d*t*.5)/K*2*math.pi)>=0))
            run=[pts[0]]
            for p in pts[1:]:
                run.append(p)
                if p[1]!=run[0][1]:
                    if len(run)>1:tube([v for v,_ in run],.0125,cord,False,'front' if run[0][1] else 'back')
                    run=[p]
            if len(run)>1:tube([v for v,_ in run],.0125,cord,False,'front' if run[0][1] else 'back')
x=cx+RR+.03+GAP+.02
for ch in 'PS':w,*_=word(ch,x,0,gold,goldside);x+=w+GAP
wide=x-GAP
# light from above on the left; seen from a little below, so that the thickness shows underneath
def lamp(at,power,size):
    l=bpy.data.lights.new('l','AREA');l.energy=power;l.size=size;o=bpy.data.objects.new('l',l);sc.collection.objects.link(o);o.location=at;o.rotation_euler=(Vector((wide/2,.35,0))-Vector(at)).to_track_quat('-Z','Y').to_euler()
lamp((wide*.1,4,5),330,2.5);lamp((wide*.9,-1,6),110,4)
sc.world=bpy.data.worlds.new('w');sc.world.use_nodes=True;sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.75,.7,1,1);sc.world.node_tree.nodes['Background'].inputs[1].default_value=.35
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co;cam.lens=85;mid=Vector((wide/2,tall*.47,0));co.location=mid+Vector((0,-2.6,1)).normalized()*0+Vector((0,-3.2,9.2));co.rotation_euler=(mid-co.location).to_track_quat('-Z','Y').to_euler()
far=(co.location-mid).length;cam.angle=2*math.atan(wide*1.075/2/far)
from scipy.ndimage import distance_transform_edt as edt
def shot(*groups,box=None):
    "only these are seen; the others still throw their light and shade"
    for g in GROUP:
        for o in GROUP[g]:o.visible_camera=g in groups
    sc.render.use_border=sc.render.use_crop_to_border=box is not None
    if box:sc.render.border_min_x,sc.render.border_max_x,sc.render.border_min_y,sc.render.border_max_y=box[0]/W,box[2]/W,1-box[3]/H,1-box[1]/H
    sc.render.filepath=S+'logo_raw.png';sc.render.image_settings.color_mode='RGBA';bpy.ops.render.render(write_still=True);return Image.open(S+'logo_raw.png').convert('RGBA').copy()
def ink(a):       # a dark edge all round, a little thicker below, so that it can be read on any wall
    e=np.clip(17.8-edt(a<.5),0,1);low=np.zeros_like(e);low[12:]=e[:-12];return np.maximum(a,np.maximum(e,low))
def alpha(i):return np.array(i.getchannel('A'),float)/255
def bounds(a,m):y,x=np.where(a>.02);return [int(x.min())-m,int(y.min())-m,int(x.max())+1+m,int(y.max())+1+m]
net(0);letters=shot('letters');la=alpha(letters)
hoop=[];
for k in range(N):net(k);hoop.append([shot('back'),shot('front')])
ha=np.max([np.maximum(alpha(a),alpha(b)) for a,b in hoop],0);HB=bounds(ha,2)
rest=np.maximum(alpha(hoop[0][0]),alpha(hoop[0][1]))
net(0);B0=bounds(alpha(shot('ball')),3);cxp,cyp=(B0[0]+B0[2])/2,(B0[1]+B0[3])/2;q=math.ceil(max(B0[2]-B0[0],B0[3]-B0[1])/2);BB=[round(cxp-q),round(cyp-q),round(cxp-q)+2*q,round(cyp-q)+2*q]
piv=bpy.data.objects.new('p',None);sc.collection.objects.link(piv);piv.location=C
for o in GROUP['ball']:o.parent=piv;o.matrix_parent_inverse=piv.matrix_world.inverted() if 0 else __import__('mathutils').Matrix.Translation(-C)
TURNS=16;balls=[]
for k in range(TURNS):piv.rotation_euler.x=-k/TURNS*2*math.pi;balls.append(shot('ball',box=BB))
A=ink(np.maximum(la,rest));INK=np.array([0x2a,0x0c,0x5c],float);col=np.array(letters.convert('RGB'),float)*la[...,None]+INK*(1-la[...,None]);full=bounds(np.maximum(A,0),1)
sign=Image.fromarray(np.dstack([col,A*255]).round().astype('u1')).crop(full);k=1800/sign.width;P=S+'logo/';os.makedirs(P,exist_ok=True)
fit=lambda i:i.resize((max(1,round(i.width*k)),max(1,round(i.height*k))),Image.LANCZOS)
fit(sign).save(P+'letters.webp',quality=88,method=6)
def strip(name,all_,quality,solid=80):
    all_=[fit(i) for i in all_];o=Image.new('RGBA',(sum(i.width for i in all_),all_[0].height))
    for j,i in enumerate(all_):o.paste(i,(j*i.width,0))
    o.save(P+name+'.webp',quality=quality,alpha_quality=solid,method=6);print(name,o.size,os.path.getsize(P+name+'.webp'))
strip('back',[a.crop(HB) for a,_ in hoop],62,50);strip('front',[b.crop(HB) for _,b in hoop],62,50);strip('ball',balls,76,60)
fw,fh=sign.size;pc=lambda b:[round(100*v,3) for v in((b[0]-full[0])/fw,(b[1]-full[1])/fh,(b[2]-b[0])/fw,(b[3]-b[1])/fh)]
print('size',fit(sign).size,os.path.getsize(P+'letters.webp'),'hoop % left top wide high',pc(HB),'ball',pc(BB))
o=sign.copy()
for i,b in((hoop[0][0].crop(HB),HB),(balls[0],BB),(hoop[0][1].crop(HB),HB)):o.alpha_composite(i,(b[0]-full[0],b[1]-full[1]))
o.save(S+'logo.png')
