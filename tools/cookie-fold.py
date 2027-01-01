"""Folds a round wafer into a fortune cookie, as a baker does: in two, and then over the edge of a cup. python3 cookie-fold.py out.npz"""
import sys,numpy as np
from scipy.spatial import Delaunay
rng=np.random.default_rng(3);R=46
P=[(0,0)]
for i in range(1,R+1):
    n=6*i;a=np.arange(n)/n*2*np.pi;r=i/R;P+=list(zip(r*np.cos(a),r*np.sin(a)))
U=np.array(P);T=Delaunay(U).simplices
E=np.unique(np.sort(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1),axis=0)
side={};B=[]
for t in T:
    for k in range(3):
        a,b,c=t[k],t[(k+1)%3],t[(k+2)%3];q=(min(a,b),max(a,b))
        if q in side:B.append((side[q],c))
        else:side[q]=c
B=np.array(B);L=np.linalg.norm(U[E[:,0]]-U[E[:,1]],axis=1);LB=np.linalg.norm(U[B[:,0]]-U[B[:,1]],axis=1)
far=[]                                     # further apart: what keeps the wafer from creasing finely
t=__import__('scipy.spatial',fromlist=['cKDTree']).cKDTree(U);rest=[]
for d in(.09,.17):
    q=t.query_pairs(d*1.06,output_type='ndarray');l=np.linalg.norm(U[q[:,0]]-U[q[:,1]],axis=1);q=q[(l>d*.94)];q=q[rng.permutation(len(q))[:26000]];far.append(q)
F=np.concatenate(far);LF=np.linalg.norm(U[F[:,0]]-U[F[:,1]],axis=1)
N=len(U);x0,y0=U.T;TILT=1.42;y0=y0-.022-.03*x0   # never folded quite in the middle
# folded in two already: the fold runs along x at the bottom, the two halves stand up, a little open
bend=.10;s=np.abs(y0);ang=np.minimum(s/bend,TILT);X=np.stack([x0,np.where(s<bend*TILT,bend*(1-np.cos(ang)),bend*(1-np.cos(TILT))+(s-bend*TILT)*np.sin(TILT)),np.sign(y0)*np.where(s<bend*TILT,bend*np.sin(ang),bend*np.sin(TILT)+(s-bend*TILT)*np.cos(TILT))],1)
V=np.zeros_like(X);ends=[int(np.argmin((x0-k)**2+y0**2)) for k in(-1,1)];grip=[np.where((x0-k)**2+y0**2<.10**2)[0] for k in(-1,1)]
M_=np.stack([x0,y0],1);far_,near_=t.query(np.stack([x0,-y0+.022+.03*x0],1));PAIR=[(i,near_[i]) for i in range(N) if y0[i]>.05 and far_[i]<.03]
PAIR=np.array(PAIR);rim=float(sys.argv[6]) if len(sys.argv)>6 else .13;SHUT=rim+2*np.clip(.97-np.hypot(*U[PAIR[:,0]].T),0,1)**.6;print('pairs',len(PAIR))
def pull(pairs,rest,stiff,least=0):
    "moves both ends of every pair halfway to where they should be"
    d=X[pairs[:,1]]-X[pairs[:,0]];l=np.linalg.norm(d,axis=1)+1e-9;c=(l-rest)/l
    if least:c=np.where(l<rest*least,(l-rest*least)/l,0)
    m=d*(.5*c*stiff)[:,None];D=np.zeros_like(X)
    for k in range(3):D[:,k]=np.bincount(pairs[:,0],m[:,k],N)-np.bincount(pairs[:,1],m[:,k],N)
    return D,np.bincount(pairs.ravel(),minlength=N)
STEPS=int(sys.argv[2]) if len(sys.argv)>2 else 240;gap=float(sys.argv[3]) if len(sys.argv)>3 else .5
for step in range(STEPS):
    k=min(1,step/(STEPS*.7));k=k*k*(3-2*k);old=X.copy();V*=.90
    n=np.zeros_like(X);t=np.cross(X[T[:,1]]-X[T[:,0]],X[T[:,2]]-X[T[:,0]])
    for c in range(3):n[:,c]=np.bincount(T.ravel(),np.repeat(t[:,c],3),N)
    n/=np.linalg.norm(n,axis=1)[:,None]+1e-9
    if step==0:flip=np.sign((n[:,2]*np.sign(y0)).sum())
    X=X+V+flip*n*float(sys.argv[5] if len(sys.argv)>5 else .002)                     # air between the two halves
    a=k*np.pi/2*float(sys.argv[4] if len(sys.argv)>4 else .86)     # the two ends are drawn back and together
    cup=-.34+.30*min(1,k*2.2)               # and the edge of the cup holds the middle
    for it in range(24):
        for pairs,rest,st,least in((E,L,1,0),(B,LB,.55,0),(F,LF,.9,.93)):
            D,c=pull(pairs,rest,st,least);X+=D/np.maximum(c,1)[:,None]*1.7
        for g,sg,e in zip(grip,(-1,1),ends):
            want=np.array([sg*(np.cos(a)*(1-gap/2)+gap/2)*.97,.02,-np.sin(a)*.93]);X[g]+=(want-X[e])*.5
        # the edge of the cup, a round bar that runs along the crease
        q=X[:,[0,2]]-np.array([0,cup-.07]);l=np.linalg.norm(q,axis=1);hit=l<.07;X[np.ix_(hit,[0,2])]+=(q/(l[:,None]+1e-9)*(.07-l)[:,None])[hit]
        # the two halves keep off each other, and so do the two legs
        D,c=pull(PAIR,np.full(len(PAIR),.035),.8,1);X+=D
        # the open rim is held nearly shut, so that there is air inside
        d=X[PAIR[:,1]]-X[PAIR[:,0]];l=np.linalg.norm(d,axis=1)+1e-9;m=d*(.5*np.where(l>SHUT,(l-SHUT)/l,0))[:,None];X[PAIR[:,0]]+=m;X[PAIR[:,1]]-=m
        X[:,0]=np.where(x0>.12,np.maximum(X[:,0],.05),np.where(x0<-.12,np.minimum(X[:,0],-.05),X[:,0]))
    V=(X-old).clip(-.03,.03)
    if step%60==0:print(step,round(float(np.abs(np.linalg.norm(X[E[:,0]]-X[E[:,1]],axis=1)/L-1).mean()),4),X.min(0).round(2),X.max(0).round(2),flush=True)
np.savez(sys.argv[1],X=X,U=U,T=T)
