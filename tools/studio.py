"""What gold mirrors: a photograph of a studio, turned the way the cup stands in Blender, with the lamp of that picture. Sixteen times darker than it is, so that the lamps fit in. python tools/studio.py <studio_small_09.hdr> <out.jpg>"""
import sys,cv2,numpy as np
a=cv2.imread(sys.argv[1],-1)[...,::-1].astype('f4');H0,W0=a.shape[:2];W,H=1024,512
u,v=np.meshgrid((np.arange(W*2)+.5)/W/2,(np.arange(H*2)+.5)/H/2);el=(.5-v)*np.pi;az=(u-.5)*2*np.pi
x,y,z=np.cos(el)*np.cos(az),np.sin(el),np.cos(el)*np.sin(az)                                     # the game: y up, z to the viewer
L=.28;y,z=y*np.cos(L)+z*np.sin(L),z*np.cos(L)-y*np.sin(L)                                       # in the game the cup leans towards the eye, in Blender the eye looks down on it
X,Y,Z=x,-z,y;T=1.2;P,Q=X*np.cos(T)-Y*np.sin(T),X*np.sin(T)+Y*np.cos(T)                              # Blender, and how the photograph was turned there
U=(.5-np.arctan2(Q,P)/2/np.pi)%1;V=.5-np.arctan2(Z,np.hypot(P,Q))/np.pi
o=cv2.remap(a,(U*W0-.5).astype('f4'),(V*H0-.5).astype('f4'),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
n=np.array([-1.6,-1.8,2.0]);f=np.linalg.norm(n);n/=f;s=np.cross([0,0,1],n);s/=np.linalg.norm(s);t=np.cross(n,s);d=np.stack([X,Y,Z],-1);k=d@n;on=(k>0)&(abs(d@s)*f<.6*k)&(abs(d@t)*f<.6*k)
o[on]+=38/np.pi/1.44*np.array([1,.93,.82]);o=cv2.resize(np.minimum(o,40),(W,H),interpolation=cv2.INTER_AREA)
k=np.clip(o/16,0,1);s=np.where(k<.0031,12.92*k,1.055*k**(1/2.4)-.055);cv2.imwrite(sys.argv[2],(s*255).round().astype('u1')[...,::-1],[cv2.IMWRITE_JPEG_QUALITY,93,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444])
