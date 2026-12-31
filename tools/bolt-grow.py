"""Grows bolts of lightning the way they grow in nature: through an electric field, most likely to where it is strongest
(the dielectric breakdown model, after T. Kim and M. Lin, "Physically Based Animation and Rendering of Lightning").
python tools/bolt-grow.py <folder> <seed> ...  writes one bolt per seed. pip install numpy scipy"""
import sys,json,numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import spsolve
W,H,CELL=96,104,.025   # 2.4 wide and 2.6 high in the game's measures; it strikes the middle of the bottom
def grow(seed,eta=1.72):
    r=np.random.default_rng(seed);sx=W//2+int(r.integers(-20,21));parent={(sx,0):None};order=[(sx,0)];hit=None
    fixed=np.full((H,W),np.nan);fixed[0,sx]=0;fixed[H-1,:]=.86;fixed[H-1,W//2-9:W//2+10]=1
    idx=np.arange(W*H).reshape(H,W)
    # air is not the same everywhere, and that is what bends a bolt
    from scipy.ndimage import gaussian_filter
    air=np.exp(1.1*gaussian_filter(r.normal(size=(H,W)),1.3)*2.2)
    while hit is None:
        rows,cols,val,b=[],[],[],np.zeros(W*H);f=~np.isnan(fixed);b[f.ravel()]=fixed[f];free=~f
        rows.append(idx[f]);cols.append(idx[f]);val.append(np.ones(f.sum()));n=np.zeros((H,W))
        for dy,dx in((0,1),(0,-1),(1,0),(-1,0)):
            y,x=np.nonzero(free);yy,xx=y+dy,x+dx;ok=(yy>=0)&(yy<H)&(xx>=0)&(xx<W);n[y[ok],x[ok]]+=1
            rows.append(idx[y[ok],x[ok]]);cols.append(idx[yy[ok],xx[ok]]);val.append(-np.ones(ok.sum()))
        rows.append(idx[free]);cols.append(idx[free]);val.append(n[free])
        phi=spsolve(coo_matrix((np.concatenate(val),(np.concatenate(rows),np.concatenate(cols))),shape=(W*H,W*H)).tocsc(),b).reshape(H,W)
        for _ in range(3): # a few steps for each time the field is worked out
            c={}
            for(x,y)in order:
                for dx in(-1,0,1):
                    for dy in(-1,0,1):
                        q=(x+dx,y+dy)
                        if q in parent or not(0<=q[0]<W and 0<=q[1]<H):continue
                        d=(dx*dx+dy*dy)**.5
                        if d and dy>=0:c.setdefault(q,[]).append(((x,y),d))
            keys=list(c);p=np.array([max(phi[k[1],k[0]],0)*air[k[1],k[0]]/min(d for _,d in c[k])for k in keys])**eta
            k=keys[r.choice(len(keys),p=p/p.sum())];parent[k]=c[k][r.integers(len(c[k]))][0];order.append(k);fixed[k[1],k[0]]=0;phi[k[1],k[0]]=0
            if k[1]>=H-2:hit=k;break
    main=set();k=hit
    while k:main.add(k);k=parent[k]
    kids={}
    for k,p in parent.items():kids.setdefault(p,[]).append(k)
    size={}
    for k in reversed(order):size[k]=1+sum(size[c]for c in kids.get(k,[]))
    jit={k:r.uniform(-.42,.42,2)for k in order};jit[hit]=np.zeros(2);far={}
    P=lambda k:((k[0]+jit[k][0]-(W-1)/2)*CELL,(H-1-k[1]+jit[k][1]*.7)*CELL)
    seg=[]
    for k in order:
        p=parent[k];far[k]=0 if p is None else far[p]+np.hypot(k[0]-p[0],k[1]-p[1])
        if p is not None:seg.append([*P(p),*P(k),float(size[k]),int(k in main),float(far[k])])
    # slide it so that it strikes the middle
    dx=P(hit)[0];span=max(abs(s[2]-dx)for s in seg)
    seg=[[a-dx*(1-b/2.6),b,c-dx*(1-d/2.6),d,*z]for a,b,c,d,*z in seg]
    return dict(seed=seed,seg=seg,main=len(main),n=len(seg),long=far[hit],span=span)
if __name__=='__main__':
    for s in sys.argv[2:]:
        g=grow(int(s));json.dump(g,open(f'{sys.argv[1]}/{s}.json','w'));print(s,g['n'],g['main'],round(g['span'],2),flush=True)
