"""What gold mirrors: a dark studio with tall lamps to the left and right of the eye, drawn here. Eight times darker than it is, so that the lamps fit in. python tools/studio.py <out.jpg>"""
import sys,numpy as np
from PIL import Image
W,H=512,256;u,v=np.meshgrid((np.arange(W)+.5)/W,(np.arange(H)+.5)/H);up=90-180*v
edge=lambda x,w,s:1/(1+np.exp((abs(x)-w)/s))
def lamp(at,wide,lo,hi,power,colour,soft=.004):
    d=(u-at+.5)%1-.5;return (edge(d,wide,soft)*edge(up-(lo+hi)/2,(hi-lo)/2,2.0)*power)[...,None]*np.array(colour)
# The eye is at .75.
a=np.array([.022,.014,.022])*(1+.9*np.clip(up/90,0,1))[...,None]                                     # a dark room
a=a+(np.clip(-up-12,0,78)/78)[...,None]**.8*np.array([.13,.07,.13])                                    # the purple floor
a+=lamp(.635,.030,-32,62,7.5,(1,.97,.90))+lamp(.588,.006,-30,60,3.5,(1,.95,.88))                       # a tall window on the left
a+=lamp(.870,.014,-28,55,5.5,(1,.95,.86))+lamp(.935,.036,-20,45,1.5,(1,.90,.78),.010)                  # a narrow one on the right
a+=lamp(.30,.030,-35,60,4.5,(1,.96,.92))+lamp(.12,.020,-35,60,4.0,(.94,.90,1))+lamp(.45,.012,-20,50,3,(1,.94,.85)) # behind it, for its edges
a+=lamp(.75,.17,66,84,5,(1,.97,.92),.02)+lamp(.72,.05,14,22,.7,(1,.95,.9),.01)                          # above
k=np.clip(a/8,0,1);s=np.where(k<.0031,12.92*k,1.055*k**(1/2.4)-.055);Image.fromarray((s*255).round().astype('u1')).save(sys.argv[1],quality=94,subsampling=0)
