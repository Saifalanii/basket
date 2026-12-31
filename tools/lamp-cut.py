# what the engraver cut: white stands out, black is cut in. One turn round the belly by its height.
from PIL import Image,ImageDraw,ImageFilter
import math,os
K=2;W,H=4096*K//2,1536*K//2
im=Image.new('L',(W,H),150);d=ImageDraw.Draw(im);s=W/4096
def ln(p,w,c=40):d.line([(x*s,y*s) for x,y in p],fill=c,width=max(1,int(w*s)),joint='curve')
def arc(cx,cy,r,a0,a1,w,c=40,n=40):ln([(cx+r*math.cos(a0+(a1-a0)*i/n),cy+r*math.sin(a0+(a1-a0)*i/n)) for i in range(n+1)],w,c)
def dot(x,y,r,c):d.ellipse([(x-r)*s,(y-r)*s,(x+r)*s,(y+r)*s],fill=c)
def leaf(x,y,a,l,w,fill=205):
    p=[]
    for i in range(21):
        t=i/20;p.append((t*l,w*math.sin(math.pi*t**.8)))
    p+=[(q,-r) for q,r in reversed(p)];P=[((x+q*math.cos(a)-r*math.sin(a))*s,(y+q*math.sin(a)+r*math.cos(a))*s) for q,r in p];d.polygon(P,fill=fill);d.line(P+[P[0]],fill=35,width=max(1,int(5*s)));ln([(x+math.cos(a)*l*.1,y+math.sin(a)*l*.1),(x+math.cos(a)*l*.85,y+math.sin(a)*l*.85)],4,60)
def scroll(x,y,r,sg,turns=1.6,a0=0):
    p=[]
    for i in range(70):
        t=i/69;a=a0+sg*t*turns*2*math.pi;q=r*(1-t)**.8+4;p.append((x+q*math.cos(a),y+q*math.sin(a)))
    ln(p,13,225);ln([(q[0]+7,q[1]+7) for q in p],4,40);dot(x,y,9,230)
# middle band: palmettes between scrolls on a stippled ground
import random;random.seed(4)
y0,y1=560,1010
d.rectangle([0,y0*s,W,y1*s],fill=112)
for _ in range(26000):
    x,y=random.random()*4096,random.uniform(y0+6,y1-6);dot(x,y,4.2,70)
N=12
for i in range(N):
    c=(i+.5)*4096/N;w=4096/N
    for k in range(-3,4):leaf(c,955,-math.pi/2+k*.36,(330 if k==0 else 300-34*abs(k)),30-3*abs(k),200)
    dot(c,955,34,220);arc(c,955,34,0,6.3,6,40);dot(c,955,13,70)
    for sg in(-1,1):
        scroll(c+sg*w*.30,690,62,sg,1.7,math.pi/2);scroll(c+sg*w*.33,890,44,-sg,1.5,-math.pi/2);leaf(c+sg*w*.17,960,-math.pi/2+sg*1.15,120,20,195)
    e=c+w/2;dot(e%4096,785,30,225);[dot((e+58*math.cos(q*math.pi/4))%4096,785+58*math.sin(q*math.pi/4),12,215) for q in range(8)]
for y in(y0-14,y1+14):ln([(0,y),(4096,y)],20,225);ln([(0,y-14),(4096,y-14)],6,30);ln([(0,y+14),(4096,y+14)],6,30)
for y in(y0-62,y1+62):
    for i in range(96):dot((i+.5)*4096/96,y,16,225);arc((i+.5)*4096/96,y,17,0,6.3,4,50)
for y in(y0-104,y1+104):ln([(0,y),(4096,y)],7,35)
# petals above and below
for i in range(24):
    c=(i+.5)*4096/24
    leaf(c,y0-112,-math.pi/2,290,62,170);leaf(c,y1+112,math.pi/2,330,66,170)
    leaf(c+85,y0-112,-math.pi/2,150,22,205);leaf(c+85,y1+112,math.pi/2,170,24,205)
im.filter(ImageFilter.GaussianBlur(1.6*K/2*1.2)).save(os.path.dirname(os.path.abspath(__file__))+'/cut.png')
