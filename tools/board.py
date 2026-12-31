"""The backboard, modelled in Blender: its face, the raised border, the plate that carries the rim and its four bolts, with the shade each spot lies in.
pip install bpy shapely, then: python tools/board.py -> public/hoop/board.bin"""
import bpy,os,math,struct,numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.geometry import delaunay_2d_cdt
from shapely.geometry import Polygon,Point
S=os.path.dirname(os.path.abspath(__file__))+'/'
OUT=os.environ.get('OUT',S+'../public/hoop/board.bin')
FACE,BACK=-1.915,-2.005 # x across, y up, z towards you, as in the game
line=Polygon([(-.24,-.15),(.24,-.15),(.68,.03),(.72,.1)]+[(.72*math.cos(i/48*math.pi),.5+.55*math.sin(i/48*math.pi)) for i in range(49)]+[(-.72,.1),(-.68,.03)])
R=.075;outline=line.buffer(-R,quad_segs=24).buffer(R,quad_segs=24) # its corners rounded
def loop(inset,n=200):
    p=outline.buffer(-inset,quad_segs=24).exterior;p=p if p.is_ccw else p.reverse();a=p.project(Point(0,-1));return[tuple(p.interpolate((a+i/n*p.length)%p.length).coords[0]) for i in range(n)]
def made(name,v,f,smooth=40):
    me=bpy.data.meshes.new(name);me.from_pydata(v,[],f);me.validate();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));o=bpy.data.objects.new(name,me);bpy.context.scene.collection.objects.link(o);me.set_sharp_from_angle(angle=math.radians(smooth));return o
def band(rows,closed=True):
    """Loops joined one to the next: each is (inset, z)."""
    n=200;v=[(x,y,z) for d,z in rows for x,y in loop(d)];f=[]
    for r in range(len(rows)-1):
        for i in range(n):a,b=r*n+i,r*n+(i+1)%n;f.append((a,b,b+n,a+n))
    return v,f
def sheet(inset,holes=()):
    """A flat face, with more points where shade falls."""
    pts,edges=[],[]
    o=outline.buffer(-inset);l=loop(inset);pts+=l;edges+=[(i,(i+1)%len(l)) for i in range(len(l))]
    for d in(.008,.018,.034,.06,.1):pts+=loop(inset+d,120)
    for r in np.arange(0,.13,.018):
        q=Polygon([(-.105,-.06),(.105,-.06),(.105,.235),(-.105,.235)]).buffer(.018+r).exterior;k=int(q.length/.022);pts+=[p for p in(tuple(q.interpolate(i/k*q.length).coords[0]) for i in range(k)) if o.buffer(-.012).contains(Point(p))]
    pts+=[(x,y) for x in np.arange(-.7,.71,.05) for y in np.arange(-.12,1.05,.05) if o.buffer(-.11).contains(Point(x,y)) and not(abs(x)<.25 and y<.38)]
    v,_,f,*_=delaunay_2d_cdt([Vector(p) for p in pts],edges,[],1,1e-5);return[(p.x,p.y) for p in v],[tuple(t) for t in f]
bpy.ops.wm.read_factory_settings(use_empty=True);P={}
W=.05;H=.021
v,f=sheet(W-.004);P['face']=made('face',[(x,y,FACE) for x,y in v],f)
# a folded lip: up from the back, over in a round, and down to the face
rows=[(0,BACK),(0,FACE-.004)]+[(.014-.014*math.cos(a),FACE-.004+(H+.004)*math.sin(a)) for a in np.linspace(.25,math.pi/2,7)]+[(W-.016,FACE+H)]+[(W-.016+.016*math.sin(a),FACE-.002+(H+.002)*math.cos(a)) for a in np.linspace(.3,math.pi/2,6)]
P['lip']=made('lip',*band(rows),smooth=70)
# plywood has none: its edge is cut at a slant and sanded, and shows the layers
v,f=sheet(.039);P['flat']=made('flat',[(x,y,FACE) for x,y in v],f)
P['cut']=made('cut',*band([(0,BACK),(0,FACE-.066),(.003,FACE-.060),(.036,FACE-.004),(.040,FACE)]),smooth=30)
def solid(name,shape,z,h,bev,seg=4):
    bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;bpy.data.objects.remove(o)
    n=len(shape);o=made(name,[(x,y,z) for x,y in shape]+[(x,y,z+h) for x,y in shape],[tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],smooth=35)
    m=o.modifiers.new('b','BEVEL');m.width=bev;m.segments=seg;m.limit_method='ANGLE';m.angle_limit=math.radians(40);d=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(d));o.modifiers.clear();o.data=me;me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));me.set_sharp_from_angle(angle=math.radians(50));return o
box=lambda x0,y0,x1,y1,r:[tuple(p) for p in Polygon([(x0,y0),(x1,y0),(x1,y1),(x0,y1)]).buffer(-r).buffer(r,quad_segs=6).exterior.coords[:-1]][::-1]
def ccw(p):return p if Polygon(p).exterior.is_ccw else p[::-1]
T=.016;P['plate']=solid('plate',ccw(box(-.125,-.075,.125,.25,.03)),FACE,T,.006)
def join(name,os_):
    bpy.ops.object.select_all(action='DESELECT');[o.select_set(True) for o in os_];bpy.context.view_layer.objects.active=os_[0];bpy.ops.object.join();os_[0].name=name;return os_[0]
bolts=[]
for i,(x,y) in enumerate([(-.09,.216),(.09,.216),(-.09,-.04),(.09,-.04)]):
    c=lambda r,n,t=0:[(x+r*math.cos(t+k/n*2*math.pi),y+r*math.sin(t+k/n*2*math.pi)) for k in range(n)]
    bolts+=[solid('w',c(.0255,28),FACE+T-.001,.005,.0015,2),solid('h',c(.0185,6,.3+i*1.1),FACE+T+.003,.013,.003,3)]
P['bolts']=join('bolts',bolts)
# what is in the way of light, besides
bpy.ops.mesh.primitive_torus_add(major_radius=.35,minor_radius=.045,major_segments=48,minor_segments=10);ring=bpy.context.object;ring.rotation_euler[0]=math.pi/2;ring.location=(0,.12,-1.48);bpy.context.view_layer.update()
neck=solid('neck',ccw(box(-.08,.09,.08,.15,.02)),FACE,.11,.005)
def tree(os_):
    v,f=[],[]
    for o in os_:
        n=len(v);v+=[o.matrix_world@q.co for q in o.data.vertices];f+=[tuple(n+i for i in p.vertices) for p in o.data.polygons]
    return BVHTree.FromPolygons(v,f)
extra=[P['plate'],P['bolts'],ring,neck];lipped=tree([P['face'],P['lip']]+extra);plain=tree([P['flat'],P['cut']]+extra)
g=np.random.default_rng(5);K=160;u=(np.arange(K)+.5)/K;t=np.arange(K)*2.399963;rays=np.stack([np.sqrt(u)*np.cos(t),np.sqrt(u)*np.sin(t),np.sqrt(1-u)],1)
def shade(p,n,bvh):
    n=Vector(n).normalized();a=n.orthogonal().normalized();b=n.cross(a);p=Vector(p)+n*.0012;s=0
    for r in rays:
        d=a*r[0]+b*r[1]+n*r[2];hit=bvh.ray_cast(p,d,.7)[3]
        s+=1 if hit is None else min(1,hit/.7)**.5
    return s/K
head,body=[],[]
for name in('face','lip','flat','cut','plate','bolts'):
    me=P[name].data;me.calc_loop_triangles();cn=me.corner_normals;seen,V,I={},[],[];bvh=plain if name in('flat','cut') else lipped
    for t in me.loop_triangles:
        for l,vi in zip(t.loops,t.vertices):
            q=cn[l].vector;k=(vi,round(q.x,1),round(q.y,1),round(q.z,1))
            if k not in seen:p=me.vertices[vi].co;seen[k]=len(V);V.append((p.x,p.y,p.z-FACE,shade(p,q,bvh),q.x,q.y,q.z,0))
            I.append(seen[k])
    V=np.array(V)
    if name=='face': # the border's own shade, soft and even all the way round
        rim=outline.buffer(-W);d=np.array([rim.exterior.distance(Point(x,y))*(1 if rim.contains(Point(x,y)) else 0) for x,y in V[:,:2]]);near=d<.03;clear=np.where(near&(np.hypot(V[:,0]/.2,(V[:,1]-.1)/.3)>1),1,V[:,3]);V[:,3]=clear*(1-.5*np.exp(-d/.017))
    print(name,len(V),len(I)//3,'normals z',round(V[:,6].mean(),2),'shade',V[:,3].min().round(2),V[:,3].max().round(2));V[:,:3]/=1.5
    head+=[len(V),len(I)];body+=[(V.clip(-1,1)*32767).round().astype('<i2').tobytes(),np.array(I,'<u2').tobytes()]
os.makedirs(os.path.dirname(OUT),exist_ok=True)
with open(OUT,'wb') as f:
    f.write(np.array(head,'<u4').tobytes())
    for b in body:f.write(b+b'\0'*(-len(b)%4))
print(os.path.getsize(OUT))
