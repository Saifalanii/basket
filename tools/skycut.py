"""Cuts a piece out of a sky for the back of a scene: python skycut.py <sky.hdr> <out.png> <u0> <u1> <lowest> <highest degree> <exposure> <saturation> <colours from the horizon up, #rrggbb ...>"""
import bpy,sys,numpy as np
from PIL import Image,ImageFilter
f,out,u0,u1,e0,e1,ex,sat=sys.argv[1:9];u0,u1,e0,e1,ex,sat=map(float,(u0,u1,e0,e1,ex,sat));cs=[np.array([int(c[i:i+2],16)/255 for i in(1,3,5)])**2.2 for c in sys.argv[9:]]
im=bpy.data.images.load(f);w,h=im.size;a=np.empty(w*h*4,'f');im.pixels.foreach_get(a);a=a.reshape(h,w,4)[::-1,:,:3]
y0,y1=int((90-e1)/180*h),int((90-e0)/180*h);b=a[y0:y1,[int(x)%w for x in range(int(u0*w),int(u1*w))]]
med=np.median(b.mean(2));b=b/med*ex;l=b.mean(2,keepdims=True);b=np.maximum(0,l+(b-l)*sat)
if cs:
    t=np.linspace(1,0,len(b))*(len(cs)-1);i=np.minimum(t.astype(int),len(cs)-2);k=(t-i)[:,None];g=np.array(cs)[i]*(1-k)+np.array(cs)[i+1]*k;b=b*(g/g.mean(1,keepdims=True)*(g.mean(1,keepdims=True)*2.2))[:,None]
l=b.max(2,keepdims=True);b=b*(1-np.exp(-l*1.3))/np.maximum(l,1e-5);b=b+(l>1.5)*0
Image.fromarray((np.clip(b,0,1)**(1/2.2)*255).astype('u1')).resize((1600,int(1600*len(b)/b.shape[1])),3).save(out)
