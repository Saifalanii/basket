"""The ice of the Frozen Penguin: a block that breaks into its own pieces, the floe it stands on, and how ice looks. x right, y back, z up. python tools/icecube.py"""
import bpy,bmesh,os,math,numpy as np
from mathutils import Vector,noise as mn
from PIL import Image
from scipy.ndimage import gaussian_filter
S=os.path.dirname(os.path.abspath(__file__))+'/';W,D,H=.60,.46,.80;MANY=44;r=np.random.default_rng(21)
bpy.ops.wm.read_factory_settings(use_empty=True)
n3=lambda p,k,o=0:mn.noise(Vector((p[0]*k+o,p[1]*k-o,p[2]*k+2*o)))
out=[]   # name, pivot, corners, faces
def give(name,bm,pivot,flat=lambda f:True,tint=lambda p,f:(0,0),crease=.55):
    "corners that share a face side share a direction"
    bm.normal_update();bmesh.ops.triangulate(bm,faces=bm.faces[:]);bm.normal_update();V=[];I=[];seen={}
    for f in bm.faces:
        fl=flat(f)
        for l in f.loops:
            v=l.vert;n=f.normal
            if not fl:
                n=Vector()
                for g in v.link_faces:
                    if not flat(g) and g.normal.dot(f.normal)>crease:n+=g.normal*g.calc_area()
                n=n.normalized() if n.length>1e-9 else f.normal
            p=v.co-Vector(pivot);u=tint(v.co,f);k=(v.index,round(n.x,2),round(n.y,2),round(n.z,2),round(u[0],2),round(u[1],2))
            if k not in seen:seen[k]=len(V);V.append((p.x,p.z,-p.y,n.x,n.z,-n.y,*u))
            I.append(seen[k])
    assert len(V)<65536;out.append((name,pivot,V,I))
# the block: round at its edges, its sides wavy where it has melted
bm=bmesh.new();bmesh.ops.create_cube(bm,size=2);bmesh.ops.subdivide_edges(bm,edges=bm.edges[:],cuts=15,use_grid_fill=True)
for v in bm.verts:
    p=v.co.copy();q=Vector((p.x*W,p.y*D,p.z*H));R=.105*(1+.5*n3(q,2.2,3));c=Vector([max(-a+R,min(a-R,x)) for x,a in zip(q,(W,D,H))]);d=q-c
    if d.length>1e-6:q=c+d.normalized()*R
    k=1-.045*(q.z/H)+.060*n3(q,1.9,7)+.022*n3(q,5.2,11);q=Vector((q.x*k,q.y*k,q.z*(1+.018*n3(q,2.6,5)) if q.z>-H*.9 else q.z));v.co=q
bm.normal_update();give('block',bm,(0,0,0),flat=lambda f:False,crease=-1)
base=bm
# where it will break: more, smaller pieces near the front, none with its middle in the bird
seeds=[]
while len(seeds)<MANY:
    p=Vector((r.uniform(-W,W),r.uniform(-D,D),r.uniform(-H,H)))
    if (p.x/.36)**2+(p.y/.30)**2<1 and p.z<.56:continue
    if all((p-q).length>.185 for q in seeds):seeds.append(p)
cracks=bmesh.new();pieces=[]
def cut(b,at,way):
    bmesh.ops.bisect_plane(b,geom=b.verts[:]+b.edges[:]+b.faces[:],plane_co=at,plane_no=way,clear_outer=True,dist=1e-5)
    e=[x for x in b.edges if x.is_boundary]
    if e:bmesh.ops.edgeloop_fill(b,edges=e);return True
for i,p in enumerate(seeds):
    b=base.copy();near=sorted((q for q in range(MANY) if q!=i),key=lambda q:(seeds[q]-p).length);walls=[]
    for q in near:
        mid=(p+seeds[q])/2;way=(seeds[q]-p).normalized()
        if max((v.co-mid).dot(way) for v in b.verts)>1e-4:cut(b,mid,way);walls.append((q,mid,way))
    for q,mid,way in walls:      # its broken sides, each of them once
        if q<i:continue
        for f in b.faces:
            if abs(f.normal.dot(way))>.999 and all(abs((v.co-mid).dot(way))<2e-4 for v in f.verts):cracks.faces.new([cracks.verts.new(v.co) for v in f.verts])
    flatpl=[(m,w) for _,m,w in walls]
    if p.z<.50:                  # hollow where the bird stood
        a=Vector((p.x/.36,p.y/.30,0));k=a.length;a=Vector((p.x/k,p.y/k,0))*.92;w=-Vector((p.x/.36**2,p.y/.30**2,0)).normalized();cut(b,a,w);flatpl.append((a,w))
    if len(b.verts)<4:continue
    c=sum((v.co for v in b.verts),Vector())/len(b.verts);b.normal_update();b.verts.index_update()
    give('piece',b,c,flat=lambda f:any(abs(f.normal.dot(w))>.999 and abs((f.calc_center_median()-m).dot(w))<3e-4 for m,w in flatpl));pieces.append(c);b.free()
cracks.verts.index_update();bmesh.ops.triangulate(cracks,faces=cracks.faces[:]);bmesh.ops.subdivide_edges(cracks,edges=[e for e in cracks.edges if e.calc_length()>.09],cuts=2,use_grid_fill=False)
for v in cracks.verts:          # broken ice is shell-shaped, not flat
    v.co+=Vector((n3(v.co,5,1),n3(v.co,5,2),n3(v.co,5,3)))*.022
give('cracks',cracks,(0,0,0),flat=lambda f:False)
# bubbles, in strings on their way up, and a cloud of them low in the middle
bb=bmesh.new()
def bubble(p,k,long=1.3):
    o=len(bb.verts);bmesh.ops.create_icosphere(bb,subdivisions=1,radius=k);bb.verts.ensure_lookup_table()
    for v in bb.verts[o:]:v.co=Vector((v.co.x,v.co.y,v.co.z*long))+p
for _ in range(20):
    x,y=r.uniform(-.52,.52),r.uniform(-.40,.40)
    if (x/.42)**2+(y/.36)**2<1:continue
    z=r.uniform(-.75,.1)
    for k in range(r.integers(3,9)):bubble(Vector((x+r.normal()*.012,y+r.normal()*.012,z)),.0035+.008*r.random()**2,1.2+r.random());z+=.03+.10*r.random()
bb.verts.index_update();give('bubbles',bb,(0,0,0),flat=lambda f:False)
# the floe: a broken sheet of old ice, with snow on top
FL=-.86;corners=[];k=19
for i in range(k):a=(i+.55*(r.random()-.5))/k*2*math.pi;q=.965*(1+.085*(r.random()*2-1));corners.append((math.cos(a)*q,math.sin(a)*q*.90))
def rim(t):           # round the broken edge
    i=int(t)%k;f=t-int(t);a,b=corners[i],corners[(i+1)%k];return Vector((a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,0))
b=bmesh.new();rows=[];m=k*5
for z,sh,jag in((-1.18,.70,0),(-1.165,.80,.02),(-1.12,.86,.05),(-1.07,.905,.06),(-1.02,.93,.06),(-.97,.965,.05),(-.925,.985,.03),(-.895,.98,.01),(-.885,.95,0)):
    row=[]
    for j in range(m):
        p=rim(j/5)*sh;p*=1+jag*1.6*n3((p.x,p.y,z*1.4),3.4,5)+jag*.9*n3((p.x,p.y,z),9,9);row.append(b.verts.new((p.x,p.y,z+.018*n3((p.x,p.y,z),4,3)*(jag>0))))
    rows.append(row)
for a,c in zip(rows,rows[1:]):
    for j in range(m):b.faces.new((a[j],a[(j+1)%m],c[(j+1)%m],c[j]))
b.faces.new(rows[0][::-1]);b.verts.index_update();give('slab',b,(0,0,0),flat=lambda f:True,tint=lambda p,f:(min(1,max(0,(p.z+1.18)/.30)),.5+.5*n3(f.calc_center_median(),7,2)))
def lie(x,y):
    q=math.hypot(x/1,y/.9);h=FL-.004+.012*n3((x,y,0),3,1)+.006*n3((x,y,0),9,2)+.0025*n3((x,y,0),30,2)
    e=max(abs(x)/.62,abs(y)/.48);h+=.030*math.exp(-((e-1.06)/.10)**2)*(.6+.8*n3((x,y,0),3.5,8))
    return h if e>.9 else min(h,FL+.006)
b=bmesh.new();rows=[];m=k*7;R=26
for i in range(R+1):
    t=i/R;row=[]
    for j in range(m):
        p=rim(j/7)*1.0;q=min(1,t*1.0);over=1+.018*n3((p.x,p.y,0),5,4);x,y=p.x*q*over,p.y*q*over;z=lie(x,y)
        edge=max(0,(t-.86)/.14);z-=.055*(1-math.sqrt(max(0,1-edge**2)));row.append(b.verts.new((x,y,z)) if i or j==0 else row[0])
    rows.append(row)
for a,c in zip(rows,rows[1:]):
    for j in range(m):
        q=[a[j],c[j],c[(j+1)%m],a[(j+1)%m]];q=list(dict.fromkeys(q));b.faces.new(q)
low=[b.verts.new((v.co.x*.955,v.co.y*.955,v.co.z-.030)) for v in rows[-1]]
for j in range(m):b.faces.new((rows[-1][j],low[j],low[(j+1)%m],rows[-1][(j+1)%m]))
bmesh.ops.recalc_face_normals(b,faces=b.faces[:]);b.verts.index_update();up=sum(f.normal.z for f in b.faces)
if up<0:bmesh.ops.reverse_faces(b,faces=b.faces[:])
give('snow',b,(0,0,0),flat=lambda f:False,crease=-1)
# lumps of ice broken off, half sunk in the snow
def shard(p,k,rot,tall=1):
    b=bmesh.new();q=r.normal(size=(15,3));q/=np.linalg.norm(q,axis=1)[:,None];q*=(.80+.30*r.random((15,1)))*k*np.array([1,.72,tall])
    for v in q:b.verts.new(v)
    h=bmesh.ops.convex_hull(b,input=b.verts[:]);bmesh.ops.delete(b,geom=[v for v in b.verts if not v.link_faces],context='VERTS');e=[x for x in b.edges];bmesh.ops.bevel(b,geom=e,offset=k*.07,segments=2,affect='EDGES',clamp_overlap=True)
    from mathutils import Euler
    M=Euler(rot).to_matrix()
    for v in b.verts:v.co=M@v.co+Vector(p)
    return b
L=bmesh.new()
for x,y,k,t in((-.78,-.16,.105,1.25),(-.70,-.33,.060,.9),(-.86,-.02,.05,.8),(-.60,-.47,.032,.8),(.79,-.10,.085,1.0),(.73,-.28,.048,.9),(.62,-.52,.026,.8),(.78,.24,.14,1.35),(.66,.44,.07,1),(-.74,.24,.125,1.2),(-.60,.50,.075,.9),(.10,-.72,.022,.8),(-.28,-.66,.030,.8)):
    b=shard((x,y,lie(x,y)+k*.30*t),k,(r.normal()*.25,r.normal()*.25,r.random()*6),t);me=bpy.data.meshes.new('x');b.to_mesh(me);L.from_mesh(me);b.free()
L.verts.index_update();give('lumps',L,(0,0,0),flat=lambda f:False,crease=.93)
c=shard((0,0,0),1,(0,0,0),.7);c.verts.index_update();give('chip',c,(0,0,0),flat=lambda f:True)
# a little silver fish
b=bmesh.new();rows=[];F0=Vector((.50,-.60,0));A=.42;n=14
prof=[(0,.004,.004),(.05,.020,.012),(.14,.034,.019),(.30,.044,.024),(.48,.040,.021),(.66,.026,.014),(.80,.013,.007),(.87,.013,.004),(.93,.026,.003),(1,.042,.002)]
for t,h,w in prof:
    row=[]
    for j in range(n):
        a=j/n*2*math.pi;x=(.5-t)*.25-(.022 if t==1 and abs(math.sin(a))<.5 else 0);y=math.sin(a)*h+.018*math.sin(t*2.6);z=math.cos(a)*w+.020;p=Vector((x*math.cos(A)-y*math.sin(A),x*math.sin(A)+y*math.cos(A),z))+F0;p.z+=lie(p.x,p.y)-.004;row.append(b.verts.new(p))
    rows.append(row)
for a,c in zip(rows,rows[1:]):
    for j in range(n):b.faces.new((a[j],a[(j+1)%n],c[(j+1)%n],c[j]))
b.faces.new(rows[0]);b.faces.new(rows[-1][::-1]);bmesh.ops.recalc_face_normals(b,faces=b.faces[:]);b.verts.index_update()
def fish(p,f):
    q=p-F0;x=q.x*math.cos(A)+q.y*math.sin(A);y=-q.x*math.sin(A)+q.y*math.cos(A);return ((y/.045+1)/2,x*2)
give('fish',b,(0,0,0),flat=lambda f:False,tint=fish)
order=['block','cracks','bubbles','slab','snow','lumps','chip','fish'];first=[next(o for o in out if o[0]==n) for n in order];rest=[o for o in out if o[0]=='piece'];all_=first+rest
with open(S+'icecube.bin','wb') as f:
    f.write(np.array([x for o in all_ for x in (len(o[2]),len(o[3]),o[1][0],o[1][2],-o[1][1])],'<f4').tobytes())
    for o in all_:v=np.array(o[2],float);f.write((np.concatenate([v[:,:3]/1.5,v[:,3:]],1).clip(-1,1)*32767).round().astype('<i2').tobytes())
    for o in all_:f.write(np.array(o[3],'<u2').tobytes())
print('pieces',len(rest),'|',*(f'{o[0]} {len(o[2])}/{len(o[3])//3}' for o in first),'| of pieces',sum(len(o[3])//3 for o in rest))
# how ice looks: R and G lean the surface, B is where it is white
N=512
def soft(size,seed,stretch=(1,1)):
    q=np.random.default_rng(seed).normal(size=(N,N));q=gaussian_filter(q,(size*stretch[0],size*stretch[1]),mode='wrap');return (q-q.mean())/q.std()
h=soft(46,1)*9+soft(18,2)*1.7+soft(6,3)*.16;gx=(np.roll(h,-1,1)-np.roll(h,1,1))/2;gy=(np.roll(h,-1,0)-np.roll(h,1,0))/2
# frost: clouds, with a grain in them
grain=np.clip(.5+.5*soft(2.2,11,(2.6,1))*.6+.35*soft(5,12),0,1);cloud=np.clip(.46+.30*soft(40,20)+.16*soft(15,21)+.07*soft(6,23),0,1);white=np.clip(cloud*(.80+.20*grain)+.03*soft(1.3,22)*cloud,0,1)
im=np.stack([.5+gx*.9,.5+gy*.9,white],-1);Image.fromarray((im.clip(0,1)*255).round().astype('u1')).save(S+'ice.jpg',quality=92);print('lean',np.abs(gx*.9).max(),'white',np.percentile(white,[5,50,95]))
