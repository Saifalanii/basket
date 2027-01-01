"""The folded wafer for the game: how deep in the shade every point lies, and what baking does to it.
python cookie.py <fold.npz> <out folder>, after tools/cookie-fold.py"""
import sys,struct,bpy,numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
d=np.load(sys.argv[1]);X,U,T,out=d['X'].astype(float),d['U'],d['T'],sys.argv[2];rng=np.random.default_rng(5)
X=np.stack([-X[:,0],X[:,2],X[:,1]],1);X-=(X.min(0)+X.max(0))/2;X*=1.24   # the tips down, the open rim to the front
E=np.unique(np.sort(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1),axis=0);N=len(X);C=np.bincount(E.ravel(),minlength=N)[:,None]
def even(a):
    s=np.zeros_like(a)
    for k in range(a.shape[1]):s[:,k]=np.bincount(E[:,0],a[E[:,1],k],N)+np.bincount(E[:,1],a[E[:,0],k],N)
    return s/C
edge=np.hypot(*U.T)>.985
for _ in range(3):
    for w in(.5,-.52):Y=X+w*(even(X)-X);X=np.where(edge[:,None],X,Y)
def normals(P):
    t=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]);n=np.stack([np.bincount(T.ravel(),np.repeat(t[:,k],3),N) for k in range(3)],1);return n/np.linalg.norm(n,axis=1)[:,None]
n=normals(X)
if (n*(X-np.array([0,.0,0]))).sum()<0:T=T[:,[0,2,1]];n=-n
n=even(even(n));n/=np.linalg.norm(n,axis=1)[:,None]
tree=BVHTree.FromPolygons([tuple(p) for p in X],[tuple(t) for t in T]);q=rng.normal(size=(72,3));q/=np.linalg.norm(q,axis=1)[:,None]
def sky(P,M):
    a=np.zeros(N)
    for i in range(N):
        c=q@M[i];o=Vector(P[i]+M[i]*.012);w=0
        for k in np.where(c>.05)[0]:w+=c[k];a[i]+=c[k]*(tree.ray_cast(o,Vector(q[k]),2.2)[0] is None)
        a[i]/=w
    return even(even(a[:,None]))[:,0]
out_,in_=sky(X,n),sky(X,-n);ridge=((X-even(even(X)))*n).sum(1);ridge=even(even(ridge[:,None]))[:,0];ridge=np.clip(ridge/np.percentile(np.abs(ridge),96),-1,1)
print('sky',out_.min(),out_.mean(),in_.mean(),'size',X.min(0),X.max(0))
uv=U*.49+.5;b=struct.pack('<II',N,T.size)+np.round(X*16000).astype('<i2').tobytes()+np.round(uv*65535).astype('<u2').tobytes()
b+=np.stack([*(n*127).T,ridge*127],1).round().astype('i1').tobytes()+np.round(np.stack([out_,in_],1).clip(0,1)*255).astype('u1').tobytes()+T.astype('<u2').tobytes()
open(out+'/cookie.bin','wb').write(b);print('BYTES',len(b),N,len(T))
