"""The ice round of Power Play: what freezes on the hoop, how it breaks, and the snow on the board. x right, y back, z up, from the middle of the ring. python tools/iceround.py"""
import bpy,bmesh,os,math,numpy as np
from mathutils import Vector,noise as mn
S=os.path.dirname(os.path.abspath(__file__))+'/';R,T,LID=.35,.045,.085;MANY=17;r=np.random.default_rng(8)
bpy.ops.wm.read_factory_settings(use_empty=True)
n3=lambda p,k,o=0:mn.noise(Vector((p[0]*k+o,p[1]*k-o,p[2]*k+2*o)))
out=[]
def give(name,bm,pivot=(0,0,0),flat=lambda f:False,crease=-1,tint=lambda p:(0,0)):
    bm.verts.index_update();bmesh.ops.triangulate(bm,faces=bm.faces[:]);bm.normal_update();V=[];I=[];seen={}
    for f in bm.faces:
        fl=flat(f)
        for l in f.loops:
            v=l.vert;n=f.normal
            if not fl:
                n=Vector()
                for g in v.link_faces:
                    if not flat(g) and g.normal.dot(f.normal)>crease:n+=g.normal*g.calc_area()
                n=n.normalized() if n.length>1e-12 else f.normal
            p=v.co-Vector(pivot);u=tint(v.co);k=(v.index,round(n.x,2),round(n.y,2),round(n.z,2))
            if k not in seen:seen[k]=len(V);V.append((p.x,p.z,-p.y,n.x,n.z,-n.y,*u))
            I.append(seen[k])
    assert len(V)<65536;out.append((name,pivot,V,I))
# the lid: the cap of a large ball, as the physics have it, a hand thick and a little wavy
C=(R*R+LID*LID)/(2*LID)
def top(x,y):return math.sqrt(max(0,C*C-x*x-y*y))-C+LID
b=bmesh.new();n=56;rings=14;rows=[]
def row(f):rows.append([b.verts.new(f(j/n*2*math.pi)) for j in range(n)])
E=R*.995
for i in range(rings,0,-1):
    q=E*i/rings;row(lambda a:(q*math.cos(a),q*math.sin(a),top(q,0)+.007*n3((q*math.cos(a),q*math.sin(a),0),9,3)*(i<rings)))
peak=b.verts.new((0,0,LID))
for a,c in zip(rows,rows[1:]):
    for j in range(n):b.faces.new((a[j],a[(j+1)%n],c[(j+1)%n],c[j]))
for j in range(n):b.faces.new((rows[-1][j],rows[-1][(j+1)%n],peak))
up=rows[0];rows=[up]
for q,z in((.96,-.035),(.85,-.040),(.6,-.022),(.3,-.004)):row(lambda a:(E*q*math.cos(a),E*q*math.sin(a),z+.008*n3((q*math.cos(a),q*math.sin(a),4),4,1)))
deep=b.verts.new((0,0,.002))
for a,c in zip(rows,rows[1:]):
    for j in range(n):b.faces.new((a[j],c[j],c[(j+1)%n],a[(j+1)%n]))
for j in range(n):b.faces.new((rows[-1][(j+1)%n],rows[-1][j],deep))
bmesh.ops.recalc_face_normals(b,faces=b.faces[:]);base=b.copy();give('lid',b,crease=.3)
# its pieces
seeds=[]
while len(seeds)<MANY:
    a,q=r.random()*2*math.pi,math.sqrt(r.random())*R*.97;p=Vector((q*math.cos(a),q*math.sin(a),0))
    if all((p-s).length>.105 for s in seeds):seeds.append(p)
pieces=[]
for i,p in enumerate(seeds):
    b=base.copy();pl=[]
    for q in sorted((q for q in range(MANY) if q!=i),key=lambda q:(seeds[q]-p).length):
        k=min(i,q)*31+max(i,q);w=(seeds[q]-p).normalized();lean=.22*math.sin(k*7.7)*(1 if q>i else -1);w=(w+Vector((0,0,lean))).normalized();m=(p+seeds[q])/2+Vector((0,0,.03))-w*.0012
        if max((v.co-m).dot(w) for v in b.verts)>1e-5:
            bmesh.ops.bisect_plane(b,geom=b.verts[:]+b.edges[:]+b.faces[:],plane_co=m,plane_no=w,clear_outer=True,dist=1e-5);e=[x for x in b.edges if x.is_boundary]
            if e:bmesh.ops.edgeloop_fill(b,edges=e)
            pl.append((m,w))
    if len(b.verts)<4:continue
    c=sum((v.co for v in b.verts),Vector())/len(b.verts);b.normal_update();pieces.append(('piece',b,c,lambda f,pl=pl:any(abs(f.normal.dot(w))>.999 and abs((f.calc_center_median()-m).dot(w))<3e-4 for m,w in pl)))
# ice all round the ring, thick where it ran together, with icicles that hang from it
b=bmesh.new();N=150;M=14;grid=[]
spots=[]
while len(spots)<30:
    a=r.random()*2*math.pi
    if all(abs((a-s[0]+math.pi)%(2*math.pi)-math.pi)>.09 for s in spots):spots.append((a,(.035+.19*r.random()**2.0)*(1 if math.sin(a)<.45 else .6),.010+.008*r.random()))
def thick(a,t):   # how far out the ice stands there; the ring itself is T
    x,y=math.cos(a),math.sin(a);base=.006+.014*n3((x,y,0),3.3,2)+.010*n3((x*1.0,y,math.sin(t)*.3+math.cos(t)*.2),8,5)
    under=max(0,-math.sin(t));above=max(0,math.sin(t));near=max([0]+[math.exp(-((a-s[0]+math.pi)%(2*math.pi)-math.pi)**2/.0025)*(s[1]/.2) for s in spots])
    return base+.010*under+.018*near*under+.010*above-.006
for i in range(N):
    a=i/N*2*math.pi;ro=[]
    for j in range(M):
        t=j/M*2*math.pi;q=T+thick(a,t);ro.append(b.verts.new(((R+q*math.cos(t))*math.cos(a),(R+q*math.cos(t))*math.sin(a),q*math.sin(t))))
    grid.append(ro)
for i in range(N):
    for j in range(M):b.faces.new((grid[i][j],grid[(i+1)%N][j],grid[(i+1)%N][(j+1)%M],grid[i][(j+1)%M]))
for a,long,w in spots:
    k=8;x,y=(R+.008)*math.cos(a),(R+.008)*math.sin(a);old=None;m=9
    for i in range(m+1):
        t=i/m;q=w*(1.5*(1-t)**3+(1-t)**.75*.85)*(1+.22*math.sin(t*19+a*9)*(1-t))+.0008;z=-T+.012-long*t;sx,sy=.010*n3((a*9,t*2,0),1,1)*t,.010*n3((a*9,t*2,5),1,1)*t
        ro=[b.verts.new((x+sx+q*math.cos(j/k*2*math.pi),y+sy+q*math.sin(j/k*2*math.pi),z)) for j in range(k)]
        if old:
            for j in range(k):b.faces.new((old[j],old[(j+1)%k],ro[(j+1)%k],ro[j]))
        old=ro
    b.faces.new(old)
bmesh.ops.recalc_face_normals(b,faces=b.faces[:]);give('crust',b)
# snow along the top of the board
RY,RZ=.12,-1.48;side=[]   # BOARD_OUTLINE in src/physics/dimensions.ts: a dome of .72 by .55 from a height of .5
for a in np.linspace(0,math.pi,400):w=np.array([math.cos(a)/.72,math.sin(a)/.55]);w/=np.linalg.norm(w);side.append((.72*math.cos(a),.5+.55*math.sin(a),*w))
top_=[s for s in side if s[3]>.42]
top_.sort(key=lambda s:s[0]);Q=np.array(top_);l=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(Q[:,:2],axis=0).T))]);m=110;t=np.linspace(0,l[-1],m);Q=np.stack([np.interp(t,l,Q[:,k]) for k in range(4)],1)
b=bmesh.new();old=None;K=12;BZ=-1.96;half=.045
for i,(x,y,wx,wy) in enumerate(Q):
    e=min(i,m-1-i)/(m-1)*2;e=min(1,e*5)**.5;h_=(.022+.050*max(0,wy)**3*(.75+.7*n3((x,0,0),2.6,4))+.012*n3((x,0,3),9,4))*e+.001;ro=[]
    for j in range(K+1):
        a=math.pi*j/K;d=half*1.22+.010*n3((x,a,1),6,2);yy=max(0,math.sin(a))**.62*h_;over=.016+.022*max(0,n3((x,a,0),5,8)+.25)*(1 if j in(0,K) else 0)
        if j in(0,K):yy=-over*e
        z=BZ+math.cos(a)*d;ro.append(b.verts.new((x,-(z-RZ),y+wy*yy-RY)))
        ro[-1].co.x+=wx*yy*.6
    if old:
        for j in range(K):b.faces.new((old[j],ro[j],ro[j+1],old[j+1]))
    else:b.faces.new(ro)
    old=ro
b.faces.new(old[::-1]);bmesh.ops.recalc_face_normals(b,faces=b.faces[:])
if sum(f.normal.z*f.calc_area() for f in b.faces if f.calc_center_median().z>0)<0:bmesh.ops.reverse_faces(b,faces=b.faces[:])
give('snow',b)
# crumbs
b=bmesh.new();q=r.normal(size=(12,3));q/=np.linalg.norm(q,axis=1)[:,None]
for v in q*np.array([1,.8,.6]):b.verts.new(v)
bmesh.ops.convex_hull(b,input=b.verts[:]);bmesh.ops.delete(b,geom=[v for v in b.verts if not v.link_faces],context='VERTS');give('crumb',b,flat=lambda f:True)
for p in pieces:give(p[0],p[1],p[2],p[3],.3)
with open(S+'iceround.bin','wb') as f:
    f.write(np.array([x for o in out for x in (len(o[2]),len(o[3]),o[1][0],o[1][2],-o[1][1])],'<f4').tobytes())
    for o in out:v=np.array(o[2],float);f.write((np.concatenate([v[:,:3]/1.5,v[:,3:]],1).clip(-1,1)*32767).round().astype('<i2').tobytes())
    for o in out:f.write(np.array(o[3],'<u2').tobytes())
print('pieces',len(pieces),*(f'{o[0]} {len(o[2])}/{len(o[3])//3}' for o in out[:4]),'pieces',sum(len(o[3])//3 for o in out[4:]))
