"""Makes the pictures from tools/reef.py and tools/ice.py ready for the game: python3 develop.py <in.png> <out.webp> <width> colour=.. haze=.. water=#.. blur=.. light=.."""
import sys,numpy as np
from PIL import Image,ImageFilter
f,out,wide=sys.argv[1],sys.argv[2],int(sys.argv[3]);k=dict(colour=1,haze=0,water='#000000',blur=0,light=1,gamma=1,fade=0);k.update({a:(b if a=='water' else float(b)) for a,b in(q.split('=') for q in sys.argv[4:])})
a=np.asarray(Image.open(f).convert('RGBA')).astype(float)/255;c,m=a[...,:3],a[...,3:]
dark=np.clip(1-c.max(2,keepdims=True)*25,0,1);m=m*(1-dark)+np.clip((m-.09)/.91,0,1)*dark     # bare ground takes no shade
water=np.array([int(k['water'][i:i+2],16)/255 for i in(1,3,5)])
grey=c@[.30,.59,.11];c=grey[...,None]+(c-grey[...,None])*k['colour'];c=np.clip(c*k['light'],0,1)**k['gamma']
c=c*(1-k['haze'])+water*k['haze']
if k['fade']:  # nothing ends in a hard line at the sides
    n=a.shape[1];x=np.minimum(np.arange(n),n-1-np.arange(n))/n;m=m*np.clip(x/k['fade'],0,1)[None,:,None]
p=np.concatenate([c*m,m],2);h=round(wide*a.shape[0]/a.shape[1])
L=[Image.fromarray((p[...,i]*65535).astype('u2').astype('f'),'F').resize((wide,h),Image.LANCZOS).filter(ImageFilter.GaussianBlur(0)) for i in range(4)]
p=np.stack([np.asarray(q)/65535 for q in L],2)
if k['blur']:
    from scipy.ndimage import gaussian_filter as g;p=np.stack([g(p[...,i],k['blur']) for i in range(4)],2)
m=p[...,3:].clip(0,1);c=np.where(m>.004,p[...,:3]/np.maximum(m,.004),water)
Image.fromarray((np.concatenate([c,m],2).clip(0,1)*255).round().astype('u1'),'RGBA').save(out,quality=84,alpha_quality=88,method=6);print(out,(wide,h))
