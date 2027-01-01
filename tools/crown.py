"""The crown on its cushion, for the toy of the Palace. x right, y back, z up. python tools/crown.py look|bake"""
import bpy,os,sys,math,numpy as np
from mathutils import Vector,Matrix,noise
S=os.path.dirname(os.path.abspath(__file__))+'/';MODE=sys.argv[1]
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;col=s.collection
R=.50;Z0=-.545;BAND=.20            # the circlet: how wide, where it starts, how high
PARTS=['gold','velvet','gems','pearls','base'];made={p:[] for p in PARTS}
def keep(o,p,tag=0):o['tag']=tag;made[p].append(o);return o
def mesh(V,F,name='m'):
    me=bpy.data.meshes.new(name);me.from_pydata([tuple(v) for v in V],[],F);o=bpy.data.objects.new(name,me);col.objects.link(o);return o
def lathe(line,seg,smooth=True):
    V=[];F=[];n=len(line)
    for i in range(seg):
        a=i/seg*2*math.pi;V+=[(r*math.cos(a),r*math.sin(a),z) for r,z in line]
    for i in range(seg):
        for j in range(n-1):F.append((i*n+j,((i+1)%seg)*n+j,((i+1)%seg)*n+j+1,i*n+j+1))
    return mesh(V,F)
def ball(r,at,p,tag=0,seg=12,rings=8,squash=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=seg,ring_count=rings,location=at);o=bpy.context.object
    if squash:o.scale=squash
    return keep(o,p,tag)
def shape(loops,depth,bevel):
    "a flat shape, rounded at its edges, upright in the plane x z, its face to -y"
    c=bpy.data.curves.new('c','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=depth;c.bevel_depth=bevel;c.bevel_resolution=1
    for pts in loops:
        sp=c.splines.new('POLY');sp.points.add(len(pts)-1);sp.use_cyclic_u=True
        for q,(x,y) in zip(sp.points,pts):q.co=(x,y,0,1)
    o=bpy.data.objects.new('c',c);col.objects.link(o);me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));bpy.data.objects.remove(o)
    me.transform(Matrix.Rotation(math.pi/2,4,'X'));o=bpy.data.objects.new('s',me);col.objects.link(o);return o
def smooth(pts,n=10):
    "a closed smooth line; a point with a third number is a corner"
    out=[];m=len(pts)
    for i in range(m):
        a,b,c,d=[pts[(i+k)%m] for k in(-1,0,1,2)]
        t1=(0,0) if len(b)>2 else ((c[0]-a[0])/2,(c[1]-a[1])/2);t2=(0,0) if len(c)>2 else ((d[0]-b[0])/2,(d[1]-b[1])/2)
        for k in range(n):
            t=k/n;h=(2*t**3-3*t*t+1,t**3-2*t*t+t,-2*t**3+3*t*t,t**3-t*t);out.append(tuple(h[0]*b[j]+h[1]*t1[j]+h[2]*c[j]+h[3]*t2[j] for j in(0,1)))
    return out
LEAN=math.radians(9)
def onring(o,a,z):
    "bends a flat piece round the circlet, at the angle a, its foot at z; it leans out a little"
    for v in o.data.vertices:
        x,y,h=v.co;r=R+.012-y+h*math.sin(LEAN)*1.0;b=a+x/R;v.co=(r*math.cos(b),r*math.sin(b),z+h*math.cos(LEAN))
    return o
def spot(a,z,out=0):
    h=max(0,z-(Z0+BAND));r=R+.012+h*math.tan(LEAN)+out;return Vector((r*math.cos(a),r*math.sin(a),z))
def gem(at,n,up,w,h,colour,sides=8,setting=True):
    "a cut stone with its face to n"
    n=Vector(n).normalized();up=(Vector(up)-n*Vector(up).dot(n)).normalized();x=up.cross(n)
    def P(u,v,d):return Vector(at)+x*u*w+up*v*h+n*d
    k=min(w,h);off=math.pi/sides;V=[];F=[]
    for rr,d,tw in((1,0,0),(.84,.30*k,1),(.56,.50*k,0)):
        for i in range(sides):
            a=off+(i+tw*.5)/sides*2*math.pi;V.append(P(rr*math.cos(a),rr*math.sin(a),d))
    m=sides
    for i in range(m):
        j=(i+1)%m;F+=[(i,j,m+i),(j,m+j,m+i),(m+i,m+j,2*m+j),(m+i,2*m+j,2*m+i)]
    F.append(tuple(range(2*m,3*m)))
    V+=[P(math.cos(off+i/m*2*math.pi),math.sin(off+i/m*2*math.pi),-.35*k) for i in range(m)];F+=[(3*m+i,3*m+(i+1)%m,(i+1)%m,i) for i in range(m)]
    o=mesh(V,F,'gem');o['flat']=1;keep(o,'gems',colour)
    if setting:
        bpy.ops.mesh.primitive_torus_add(major_radius=1,minor_radius=.13,major_segments=20,minor_segments=6);t=bpy.context.object
        M=Matrix((x*w*1.04,up*h*1.04,n*k*1.0)).transposed().to_4x4();M.translation=Vector(at)+n*.02*k;t.data.transform(M);keep(t,'gold')
RUBY,SAPPHIRE,EMERALD,DIAMOND=0,1,2,3
# the circlet
line=[(R-.018,Z0),(R+.010,Z0),(R+.020,Z0+.008),(R+.020,Z0+.026),(R+.010,Z0+.034),(R+.006,Z0+.040),(R+.006,Z0+BAND-.040),(R+.010,Z0+BAND-.034),(R+.020,Z0+BAND-.026),(R+.020,Z0+BAND-.008),(R+.010,Z0+BAND),(R-.018,Z0+BAND),(R-.022,Z0+BAND/2),(R-.018,Z0)]
keep(lathe(line,128),'gold')
for z in(Z0+.017,Z0+BAND-.017):
    for i in range(72):a=i/72*2*math.pi;ball(.0145,(math.cos(a)*(R+.022),math.sin(a)*(R+.022),z),'gold',seg=8,rings=5)
for i in range(16):
    a=i/16*2*math.pi+math.pi/2;n=(math.cos(a),math.sin(a),0);at=Vector(n)*(R+.014);at.z=Z0+BAND/2
    if i%2==0:gem(at,n,(0,0,1),.064 if i%4 else .058,.044 if i%4 else .058,(RUBY,SAPPHIRE,EMERALD,SAPPHIRE)[i//2%4],8 if i%4 else 8)
    else:
        gem(at,n,(0,0,1),.026,.026,DIAMOND,8)
        for z in(-.043,.043):ball(.0155,(at.x,at.y,at.z+z),'pearls')
# four crosses and four lilies
def cross(k):
    arm=[(.030,.030,1),(.046,.072),(.088,.118,1),(0,.126),(-.088,.118,1),(-.046,.072)]
    pts=[]
    for q in range(4):
        c,d=math.cos(-q*math.pi/2),math.sin(-q*math.pi/2)
        for x,y,*e in reversed(arm):pts.append((k*(c*x-d*y),k*(d*x+c*y),*e))
    return smooth(pts,4)
T=Z0+BAND
for i in range(4):
    a=i*math.pi/2+math.pi/2;o=shape([[(x,y+.150) for x,y in cross(1.16)]],.012,.010);keep(onring(o,a,T-.005),'gold')
    n=Vector((math.cos(a),math.sin(a),-math.sin(LEAN)));gem(spot(a,T+.143,.020),n,(0,0,1),.040,.040,(DIAMOND,RUBY,DIAMOND,RUBY)[i])
    for dx,dz in((0,.088),(.088,0),(-.088,0)):
        b=a+dx/R;ball(.0165,spot(b,T+.145+dz,.020),'pearls')
    a+=math.pi/4
    mid=smooth([(0,.262,1),(.034,.190),(.050,.140),(.026,.085),(.020,.052,1),(-.020,.052,1),(-.026,.085),(-.050,.140),(-.034,.190)],5)
    def side(q):return smooth([(q*x,y,*e) for x,y,*e in([(.022,.060,1),(.034,.105),(.066,.168),(.110,.172),(.128,.130),(.110,.100),(.094,.116),(.100,.134),(.082,.138),(.066,.100),(.050,.058,1)][::q])],4)
    bar=[(x,z) for x,z in smooth([(.072,.038),(.080,.052),(.072,.066),(-.072,.066),(-.080,.052),(-.072,.038)],3)];foot=smooth([(.020,.045,1),(.030,.018),(.060,-.004,1),(-.060,-.004,1),(-.030,.018),(-.020,.045,1)],3)
    for L,d in((mid,.014),(side(1),.008),(side(-1),.008),(bar,.018),(foot,.010)):keep(onring(shape([L],d,.009),a,T-.003),'gold')
    gem(spot(a,T+.140,.022),(math.cos(a),math.sin(a),-math.sin(LEAN)),(0,0,1),.026,.040,(SAPPHIRE,EMERALD)[i%2]);ball(.018,spot(a,T+.270,.006),'pearls')
# the two arches, with pearls
def line_at(pts,n):
    p=np.array(pts,float);P=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]);out=[]
    for t in np.linspace(0,len(p)-1,n+1):
        i=min(int(t),len(p)-2);f=t-i;a,b,c,d=P[i:i+4];out.append(.5*((2*b)+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f**3))
    return np.array(out)
TOP=.335;way=line_at([(R+.024,T+.235),(R+.050,T+.36),(R+.010,T+.52),(R-.13,T+.635),(R-.29,T+.650),(.075,T+.600),(0.0,T+.590)],44)
for i in range(4):
    a=i*math.pi/2+math.pi/2;c,d=math.cos(a),math.sin(a);V=[];F=[];n=12
    for k,(r,z) in enumerate(way):
        q=way[min(44,k+1)]-way[max(0,k-1)];q/=np.linalg.norm(q);out=(q[1],-q[0]);w=.043-.014*k/44
        for j in range(n):
            b=j/n*2*math.pi;u=math.copysign(abs(math.cos(b))**.5,math.cos(b))*w;h=math.copysign(abs(math.sin(b))**.8,math.sin(b))*.013
            rr=r+out[0]*h;V.append((c*rr-d*u,d*rr+c*u,z+out[1]*h))
    for k in range(44):
        for j in range(n):F.append((k*n+j,k*n+(j+1)%n,(k+1)*n+(j+1)%n,(k+1)*n+j))
    o=mesh(V,F);o.data.flip_normals();keep(o,'gold')
    far=np.r_[0,np.cumsum(np.linalg.norm(np.diff(way,axis=0),axis=1))];m=15
    for k in range(m):
        t=.03+(far[-1]-.14)*k/(m-1);r=np.interp(t,far,way[:,0]);z=np.interp(t,far,way[:,1]);e=.01;q=np.array((np.interp(t+e,far,way[:,0])-np.interp(t-e,far,way[:,0]),np.interp(t+e,far,way[:,1])-np.interp(t-e,far,way[:,1])));q/=np.linalg.norm(q);o_=(q[1],-q[0])
        rr=r+o_[0]*.016;zz=z+o_[1]*.016
        if k%3==1:gem((c*rr,d*rr,zz),(c*o_[0],d*o_[0],o_[1]),(c*q[0],d*q[0],q[1]),.020,.024,DIAMOND,8)
        else:ball(.0185,(c*rr,d*rr,zz),'pearls')
# the foot of the golden basketball on top, which the game adds
keep(lathe([(.001,T+.560),(.075,T+.575),(.085,T+.592),(.060,T+.606),(.045,T+.618),(.060,T+.640),(.001,T+.640)],48),'gold')
# the red cap inside
cap=line_at([(R-.025,T-.03),(R-.02,T+.10),(R-.035,T+.27),(R-.10,T+.42),(R-.24,T+.535),(.10,T+.560),(.001,T+.560)],24);V=[];F=[];n=128
for k,(r,z) in enumerate(cap):
    for i in range(n):
        a=i/n*2*math.pi;puff=abs(math.sin(2*a))**.6*.030*math.sin(math.pi*min(1,k/20))-.012;V.append(((r+puff)*math.cos(a),(r+puff)*math.sin(a),z+.01*noise.noise((math.cos(a)*3,math.sin(a)*3,z*6))))
for k in range(24):
    for i in range(n):F.append((k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i))
keep(mesh(V,F),'velvet',1)
# the cushion: full in the middle, pulled out at its corners, pressed down by the crown
H=.60;ZC=-.685;N=64;V=[];F=[]
def pillow(u,v,up):
    pull=1+.06*(u*u*v*v)-.055*(1-abs(v)**2)*abs(u)**3;pul2=1+.06*(u*u*v*v)-.055*(1-abs(u)**2)*abs(v)**3
    x,y=H*u*pull,H*v*pul2;t=max(0,(1-abs(u)**3.2)*(1-abs(v)**3.2))**.46;z=.165*t
    c=abs(u*v)**2;g=math.atan2(y,x);z*=1+c*.45*noise.noise((math.cos(g)*9*1,math.sin(g)*9,0 if up else 4))+.05*noise.noise((x*3.5,y*3.5,2 if up else 8))
    if up:
        r=math.hypot(x,y);z-=.030*math.exp(-((r-R)/.055)**2)+.012*max(0,1-(r/R)**4)
    return (x,y,ZC+(z if up else -z))
for up in(1,0):
    b=len(V)
    for i in range(N+1):
        for j in range(N+1):
            f=lambda t:math.sin((2*t/N-1)*math.pi/2);V.append(pillow(f(i),f(j),up))
    for i in range(N):
        for j in range(N):q=(b+i*(N+1)+j,b+(i+1)*(N+1)+j,b+(i+1)*(N+1)+j+1,b+i*(N+1)+j+1);F.append(q if up else q[::-1])
keep(mesh(V,F),'velvet',0)
edge=[pillow(math.sin(t),-1,1) for t in np.linspace(-math.pi/2,math.pi/2,40)];edge=[(x,y,ZC) for x,y,z in edge];cord=[]
for q in range(4):c,d=math.cos(q*math.pi/2),math.sin(q*math.pi/2);cord+=[(c*x-d*y,d*x+c*y,z) for x,y,z in edge[:-1]]
# a twisted gold cord round it
V=[];F=[];M=len(cord);far=0;rows=[]
fine=[]
for i in range(M):
    for k in range(3):fine.append(Vector(cord[i]).lerp(Vector(cord[(i+1)%M]),k/3))
M=len(fine);tot=sum((fine[(i+1)%M]-fine[i]).length for i in range(M));turns=round(tot/.085);n=10
for i in range(M):
    w=(fine[(i+1)%M]-fine[i-1]).normalized();x=Vector((w.y,-w.x,0)).normalized();y=x.cross(w);ph=far/tot*turns*2*math.pi;far+=(fine[(i+1)%M]-fine[i]).length
    for j in range(n):a=j/n*2*math.pi;r=.0215*(.72+.34*abs(math.cos(1.5*(a+ph/1.5*1.0))));V.append(fine[i]+(x*math.cos(a)+y*math.sin(a))*r)
for i in range(M):
    for j in range(n):F.append((i*n+j,i*n+(j+1)%n,((i+1)%M)*n+(j+1)%n,((i+1)%M)*n+j))
o=mesh(V,F);keep(o,'gold',2)
for q in range(4):   # a tassel at every corner
    a=q*math.pi/2+math.pi/4;r=H*1.06*math.sqrt(2)+.005;x,y=r*math.cos(a),r*math.sin(a)
    o=lathe([(.001,.03),(.018,.028),(.026,.012),(.020,-.004),(.026,-.012),(.031,-.028),(.024,-.040)],28);o.location=(x,y,ZC);keep(o,'gold',2)
    V=[];F=[];n=72
    for k,(rr,z) in enumerate([(.022,-.038),(.030,-.060),(.034,-.100),(.039,-.140),(.041,-.158),(.001,-.150)]):
        for i in range(n):b=i/n*2*math.pi;g=1 if i%2 else .84;V.append((x+rr*g*math.cos(b),y+rr*g*math.sin(b),ZC+z))
    for k in range(5):
        for i in range(n):F.append(((k+1)*n+i,(k+1)*n+(i+1)%n,k*n+(i+1)%n,k*n+i))
    keep(mesh(V,F),'gold',2)
# the black foot, with a thin gold line
fl=-.862;foot=[(0.001,-1.14),(1.10,-1.14),(1.125,-1.125),(1.13,-1.105),(1.13,-1.045),(1.12,-1.022),(1.095,-1.005),(1.07,-.985),(1.058,-.955),(1.058,-.905),(1.05,-.88),(1.03,-.866),(1.0,fl),(0.001,fl)]
keep(lathe(foot,128),'base');keep(lathe([(1.118,-1.026),(1.128,-1.016),(1.122,-1.002),(1.108,-.998),(1.095,-1.002),(1.095,-1.03),(1.118,-1.026)],128),'gold');keep(lathe([(1.0,fl-.004),(1.006,fl+.012),(.998,fl+.022),(.965,fl+.022),(.958,fl+.012),(.96,fl-.004)],128),'gold')
# join each part
bpy.context.view_layer.update();whole=[]
for p in PARTS:
    V=[];F=[];tags=[];flat=[]
    for o in made[p]:
        b=len(V);V+=[o.matrix_world@v.co for v in o.data.vertices]
        for f in o.data.polygons:F.append([b+i for i in f.vertices]);tags.append(o['tag']);flat.append(o.get('flat',0))
    me=bpy.data.meshes.new(p);me.from_pydata(V,[],F);me.attributes.new('tag','INT','FACE').data.foreach_set('value',tags);o=bpy.data.objects.new(p,me);col.objects.link(o)
    me.polygons.foreach_set('use_smooth',[not f for f in flat]);whole.append(o)
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
    if p!='gems':bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.remove_doubles(threshold=1e-5);bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT');bpy.ops.object.shade_smooth_by_angle(angle=math.radians(55))
for l in made.values():
    for o in l:bpy.data.objects.remove(o)
s.render.engine='CYCLES'
def material(o,c,metal,rough,sheen=0):
    m=bpy.data.materials.new(o.name);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Metallic'].default_value=metal;b.inputs['Roughness'].default_value=rough;b.inputs['Sheen Weight'].default_value=sheen;o.data.materials.append(m);return m
for o,a in zip(whole,(((.95,.62,.16),1,.2),((.02,.018,.022),0,.9,.6),((.6,.02,.05),0,.05),((.9,.86,.8),0,.2),((.01,.01,.012),0,.15))):material(o,*a)
if MODE=='look':
    m=material(whole[1],(.35,.01,.03),0,.9,.6)
    for f,t in zip(whole[1].data.polygons,whole[1].data.attributes['tag'].data):f.material_index=t.value
    for i,c in enumerate(((.01,.05,.7),(.0,.35,.08),(.8,.85,.95))):material(whole[2],c,0,.05)
    for f,t in zip(whole[2].data.polygons,whole[2].data.attributes['tag'].data):f.material_index=t.value
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;t=w.node_tree;e=t.nodes.new('ShaderNodeTexEnvironment');e.image=bpy.data.images.load('/home/user/basket/public/toys/room.jpg');t.links.new(e.outputs[0],t.nodes['Background'].inputs[0]);t.nodes['Background'].inputs[1].default_value=1.2
    l=bpy.data.lights.new('a','AREA');l.size=1;l.energy=160;a=bpy.data.objects.new('a',l);a.location=(-2.4,-3.6,4.2);col.objects.link(a);a.rotation_euler=(-Vector(a.location)).to_track_quat('-Z','Y').to_euler()
    cam=bpy.data.cameras.new('c');cam.lens=62;co=bpy.data.objects.new('c',cam);col.objects.link(co);s.camera=co;s.cycles.samples=24;s.cycles.use_denoising=True;s.view_settings.view_transform='Standard';s.render.resolution_x=640;s.render.resolution_y=640
    for i,(l,f,c) in enumerate((((0,-5,.9),62,-.15),((3.2,-3,2.4),110,0))):
        co.location=l;cam.lens=f;co.rotation_euler=(Vector((0,0,c))-co.location).to_track_quat('-Z','Y').to_euler();s.render.filepath=S+f'crown{i}.png';bpy.ops.render.render(write_still=True)
else:
    s.cycles.samples=48;w=bpy.data.worlds.new('w');s.world=w;w.light_settings.distance=.5;head=[];blob=[]
    for o in whole:
        me=o.data;bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
        c=me.color_attributes.new('ao','FLOAT_COLOR','POINT');me.color_attributes.active_color=c;bpy.ops.object.bake(type='AO',target='VERTEX_COLORS')
        ao=[v.color[0] for v in me.color_attributes['ao'].data];me.calc_loop_triangles();tg=me.attributes['tag'].data;cn=me.corner_normals;seen={};V=[];I=[]
        for t in me.loop_triangles:
            k0=tg[t.polygon_index].value
            for l,vi in zip(t.loops,t.vertices):
                p=me.vertices[vi].co;q=cn[l].vector;k=(vi,round(q.x,1),round(q.y,1),round(q.z,1),k0)
                if k not in seen:seen[k]=len(V);V.append((p.x,p.z,-p.y,q.x,q.z,-q.y,min(1,max(.2,ao[vi]))**.6,k0/8))
                I.append(seen[k])
        assert len(V)<65536,(o.name,len(V));head+=[len(V),len(I),0,0,0];blob.append((np.array(V,'<f4'),np.array(I,'<u2')));print(o.name,len(V),len(I)//3,'ao',np.percentile(ao,[2,25,75]))
    with open(S+'crown.bin','wb') as f:
        f.write(np.array(head,'<f4').tobytes())
        for v,i in blob:f.write((np.concatenate([v[:,:3]/1.5,v[:,3:]],1).clip(-1,1)*32767).round().astype('<i2').tobytes())
        for v,i in blob:f.write(i.tobytes())
