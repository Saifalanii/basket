"""Puts the summit in front of its sky, and gives both the colours of a clear morning: python summit_join.py <near> <far> <out.jpg>"""
import sys,numpy as np
from PIL import Image
a=Image.open(sys.argv[1]).convert('RGBA').resize((1040,2460),Image.LANCZOS);b=Image.open(sys.argv[2]).convert('RGB').resize((1040,2460),Image.BICUBIC)
def grade(x,sat,warm,cool):
    l=(x@np.array([.3,.59,.11],'f'))[...,None];x=l+(x-l)*sat;k=np.clip((l-.35)/.5,0,1)          # light is golden, shade is blue
    return np.clip(x*(k*np.array(warm,'f')+(1-k)*np.array(cool,'f')),0,1)
f=np.asarray(b,'f')/255;n=np.asarray(a,'f')/255;y=np.linspace(0,1,2460,dtype='f')[:,None,None]
f=grade(f,1.75,(1.05,1.0,.95),(.90,1.0,1.16));high=np.clip((.36-y)/.16,0,1);f=f*(1-.55*high)+.55*high*f*np.array([.62,.90,1.30],'f')
c=grade(n[...,:3],1.22,(1.045,1.0,.945),(.88,.97,1.16));o=c*n[...,3:]+f*(1-n[...,3:])
Image.fromarray((np.clip(o,0,1)*255).astype('u1')).save(sys.argv[3],quality=87)
