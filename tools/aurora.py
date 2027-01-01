"""The night sky over Antarctica: real stars (Poly Haven, rogland_clear_night) and curtains of light. python aurora.py <stars.hdr> <out.png>"""
import bpy,sys,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter,gaussian_filter1d
W,H=1600,980;im=bpy.data.images.load(sys.argv[1]);w,h=im.size;a=np.empty(w*h*4,'f');im.pixels.foreach_get(a);a=a.reshape(h,w,4)[::-1,:,:3]
s=a[int(h*.08):int(h*.08)+560,int(w*.30):int(w*.30)+914];s=np.asarray(Image.fromarray((np.clip(s/np.percentile(s,99.9),0,1)*255).astype('u1')).resize((W,H),3)).astype('f')/255;s=np.maximum(0,s-np.median(s)*1.25)*1.6
r=np.random.default_rng(5);y,x=np.mgrid[0:H,0:W];u=x/W;v=1-y/H
def line(n,seed,smooth):g=np.random.default_rng(seed).normal(size=n+800);g=gaussian_filter1d(g,smooth);g=g[400:400+n];return (g-g.min())/(g.max()-g.min())
o=np.zeros((H,W,3),'f')
for k,(foot,amp,tall,pw,seed) in enumerate(((.30,.34,.46,1.25,3),(.52,.30,.40,.6,23))):
    edge=foot+amp*line(W,seed,95)+.018*line(W,seed+1,12);ray=.35+.65*line(W,seed+2,9.0)*(.4+.6*line(W,seed+3,34));p=.15+.85*line(W,seed+4,120)**1.3
    up=(v-edge[None])/(tall*(.55+.45*ray)[None]);g=np.clip((up+.03)/.05,0,1)*np.exp(-np.maximum(0,up)*3.0)*(up<1.6);g=g*ray*p*pw
    c0,c1,c2=np.array([.10,1,.42]),np.array([.05,.62,.75]),np.array([.62,.16,.85]);t=np.clip(up*1.15,0,1)[...,None];c=np.where(t<.4,c0+(c1-c0)*t/.4,c1+(c2-c1)*(t-.4)/.6);o+=c*g[...,None]
o=gaussian_filter(o,(6,1.1,0))+.35*gaussian_filter(o,(40,40,0));b=np.array([.012,.035,.10])*(1-v[...,None])*1.0+np.array([.010,.055,.085])*np.clip(1-v*1.6,0,1)[...,None]+np.array([.006,.014,.05])
o=b+1.15*o+s*np.clip(1-o.max(2,keepdims=True)*1.3,0,1)*np.clip(v*3-.2,0,1)[...,None];o=1-np.exp(-o*1.25)
Image.fromarray((np.clip(o,0,1)**(1/2.2)*255).astype('u1')).save(sys.argv[2])
