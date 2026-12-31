"""Sparks that run once round the rim, in the form that tools/bolt.py reads. Its two ends meet.
python tools/bolt-ring.py <folder> <seed> ..."""
import sys,json,numpy as np
LONG,HIGH=2.6,.4
for q in map(int,sys.argv[2:]):
    r=np.random.default_rng(q);n=130;x=np.linspace(-LONG/2,LONG/2,n+1);y=np.zeros(n+1)
    for k in(2,3,5,8,13,21,34):y+=r.normal()*.055/k**.55*np.sin(2*np.pi*(k*x/LONG+r.random()))
    j=r.normal(size=n+1)*.0075;j[-1]=j[0];y+=j;y=HIGH/2+y*min(1,.12/abs(y).max());seg=[]
    for i in range(n):seg.append([x[i],y[i],x[i+1],y[i+1],400.,1,float(i)])
    for _ in range(26):# little ones that leap off it
        i=int(r.integers(4,n-4));a=np.array([x[i],y[i]]);way=(1 if r.random()<.65 else -1)*np.pi/2+r.normal()*.6;m=int(r.integers(3,9))
        for t in range(m):
            way+=r.normal()*.5;b=a+.02*np.array([np.cos(way),np.sin(way)])
            if not .015<b[1]<HIGH-.015:break
            seg.append([*a,*b,float(26*(m-t)/m),0,float(i)]);a=b
    # main channel is read from its end back to its start
    json.dump(dict(seed=q,seg=seg,long=float(n),size=(LONG,HIGH)),open(f'{sys.argv[1]}/{q}.json','w'))
