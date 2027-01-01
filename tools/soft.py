"""Lays a fresh piece of floor (made with FLOOR="1600 2300", so without the case) into the picture of a place, and a soft shadow where the case stands. python soft.py <picture> <floor.png> <out.jpg>"""
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
a=Image.open(sys.argv[1]).convert('RGB').resize((1040,2460),3);b=Image.open(sys.argv[2]).convert('RGB');W,H=a.size;FL=-2.178
def at(x,z):t=12.785/(6.785-z);return (x*t+2.6)*200,(4.8-(1.8+(FL-1.8)*t))*200
def cast(grow,soft):
    m=Image.new('L',(W,H));ImageDraw.Draw(m).polygon([at(-1.03-grow,-2.15-grow),at(1.03+grow,-2.15-grow),at(1.03+grow,.02+grow),at(-1.03-grow,.02+grow)],fill=255);return np.asarray(m.filter(ImageFilter.GaussianBlur(soft)),'f4')[...,None]/255
y=np.arange(H,dtype='f4');k=np.clip(np.minimum((y-1612)/40,(2288-y)/40),0,1)[:,None,None]
lin=lambda i:(np.asarray(i,'f4')/255)**2.2
A,B=lin(a),lin(b);g=[np.median(A[r]/np.maximum(B[r],1e-3),(0,1)).clip(.7,1.4) for r in(slice(1602,1640),slice(2262,2298))]   # the old picture may have been graded: the same at both seams
t=np.clip((y-1620)/660,0,1)[:,None,None];B=B*(g[0]*(1-t)+g[1]*t);print(sys.argv[3].split('/')[-1],g);o=A*(1-k)+B*k;o*=1-.34*cast(-.10,58)
Image.fromarray((o.clip(0,1)**(1/2.2)*255).round().astype('u1')).save(sys.argv[3],quality=88,optimize=True,progressive=True)
