import numpy as np
from PIL import Image,ImageFilter
import os
S=os.path.dirname(os.path.abspath(__file__))+'/'
a=np.asarray(Image.open(S+'ruins.png').convert('RGB')).astype(float)/255;d=np.asarray(Image.open(S+'ruins-d.png').convert('RGB').convert('L')).astype(float)/255*250
H,W=d.shape;y,x=np.mgrid[0:H,0:W];a=a**2.2
sx,sy=.665*W,.535*H;gl=np.exp(-np.hypot(x-sx,(y-sy)*1.15)/(.15*W));up=np.clip((sy-y)/(.5*H),0,1)[...,None]
far=np.clip((d-190)/60,0,1);far=far*far*(3-2*far);sky=(far*(y<.60*H))[...,None]
haze=np.array([1.0,.40,.13])*(.30+1.15*gl[...,None])*(1-up*.75)+np.array([.30,.12,.17])*up*.6
from scipy.ndimage import minimum_filter as mf,gaussian_filter as gf
near=gf(mf(d,int(W*.016)),W*.004);near=np.where(near>200,200,near);k=1-np.exp(-np.clip(near-10,0,None)/105);k=k[...,None]*(1-.45*up);k=k*(1-sky)+.22*sky;fire=a*np.array([1.05,.60,.50])*(1-.42*up);a=a*(1-sky)+fire*sky
b=a*np.array([1.30,.92,.80])*(1-k)+haze*k+np.array([1,.52,.18])*gl[...,None]**2.2*.55
b=np.clip(b,0,None);b=b/(1+.18*b);v=1-.28*np.clip((np.abs(x/W-.5)*2-.5),0,1)[...,None];b=np.clip(b*v*1.12,0,1)**(1/2.2)
b+=np.random.default_rng(1).normal(0,.006,(H,W,1));Image.fromarray((np.clip(b,0,1)*255).astype('uint8')).resize((1080,1680),Image.LANCZOS).save(S+'ruins-f.png')
