"""A terrace in Paris in the last sun: a cafe, a lamp post, a balustrade, and the tower behind the trees. python paris.py <scale> <samples> <out>"""
from street import *
sc=new();R=random.Random(4);SUN=(.50,.31,-.81)
stone=photo('stone',A+'sandstone_brick_wall_01/',3.4,'yz',(1.25,1.18,1.05),(.6,.95),1.0,gamma=.75)
setts=photo('setts',A+'cobblestone_floor_08/',2.7,'xy',(1.12,1.03,.95),(.18,.75),1.6,gamma=.95)
quad((-14,FL,8),(14,FL,8),(14,FL,-12.2),(-14,FL,-12.2),setts)
green=paint('green','#0f3d33',.32,0,.5,.12);gold=paint('gold','#ffb64a',.25,1);dark=paint('dark','#17191c',.4,.4);cream=paint('cream','#f3e6cf',.6,0,0,.08,.06);lime=paint('lime','#e9dcc3',.75,0,0,.14,.10)
# --- the cafe on the left: a front of green wood, glass and gold letters
X=-2.35;HC=4.75;gl=pane();Z1,Z0=-15.2,-2.6;bay=2.1;y0=FL
box(X-6,X-.02,y0,y0+.16,Z0,Z1,stone,.02)
n=int((Z0-Z1)/bay)
for i in range(n+1):
    z=Z0-i*bay;box(X-.10,X+.10,y0,y0+HC,z+.15,z-.15,green,.03);box(X+.07,X+.125,y0+.5,y0+HC-.9,z+.08,z-.08,green,.02);box(X-.12,X+.15,y0,y0+.34,z+.19,z-.19,green,.03)
for i in range(n):
    a,b=Z0-i*bay-.15,Z0-(i+1)*bay+.15;box(X-.06,X+.05,y0,y0+1.15,a,b,green,.02);box(X+.03,X+.085,y0+.22,y0+.98,a-.16,b+.16,green,.025);box(X-.08,X+.11,y0+1.12,y0+1.24,a,b,green,.03)
    quad((X-.01,y0+1.2,a),(X-.01,y0+1.2,b),(X-.01,y0+HC-.75,b),(X-.01,y0+HC-.75,a),gl);box(X-.04,X+.03,y0+HC-1.75,y0+HC-1.68,a,b,green,.01)
box(X-.10,X+.14,y0+HC-.80,y0+HC,Z0+.15,Z1,green,.03);box(X-.05,X+.28,y0+HC,y0+HC+.16,Z0+.2,Z1,cream,.05)
bulb=glow('bulb','#ffc46b',14)
# inside: warm wood, shelves with bottles, lamps
wood=paint('wood','#8a4f24',.45,0,.2,.25);box(X-4.2,X-4.0,y0,y0+HC,Z0,Z1,wood,0);box(X-4.2,X,y0+HC-.05,y0+HC,Z0,Z1,cream,0)
for z in np.arange(Z0-1,Z1,-2.1):
    ball(X-1.0,y0+3.55,z,.17,bulb);rod((X-1.0,y0+3.7,z),(X-1.0,y0+HC,z),.012,dark,8);lamp((X-1.0,y0+3.2,z),70,'#ffb45c',.17)
bot=[paint('b%d'%i,c,.1,0,1) for i,c in enumerate(('#2f6b36','#8c2a1c','#d99a2b','#e9dfc8','#22406b'))]
for y in(1.3,2.1,2.9):
    box(X-4.0,X-3.7,y0+y-.05,y0+y,Z0,Z1,wood,0)
    for z in np.arange(Z0-.3,Z1,-.17):
        if R.random()<.8:rod((X-3.85,y0+y,z),(X-3.85,y0+y+.36+R.random()*.12,z),.055,R.choice(bot),10)
# the wall above it, with tall windows and balconies
box(X-.6,X,y0+HC+.1,y0+16,Z0+.15,Z1,stone,.02);box(X-7,X,y0+HC+.1,y0+16,Z1,Z1-.2,stone,.02);box(X-7,X,y0,y0+HC+.1,Z1,Z1-.2,stone,.02)
lit=glow('room','#ffb869',1.3);drk=paint('pan','#26343f',.08,0,1);shut=paint('shut','#7d97a8',.55,0,0,.15)
for i in range(n//1):
    z=Z0-bay*(i+.5);b=y0+HC+.55;box(X-.12,X+.02,b,b+4,z+.45,z-.45,lit if i%3==1 else drk,0)
    for q in(-.45,0,.45):box(X,X+.06,b,b+4,z+q+.03,z+q-.03,cream,.008)
    for h in(1.3,2.6):box(X,X+.05,b+h,b+h+.05,z+.45,z-.45,cream,.008)
    for s in(-1,1):
        box(X,X+.055,b,b+4,z+s*.52,z+s*.95,shut,.015)
        for h in np.arange(.15,3.9,.13):box(X+.05,X+.075,b+h,b+h+.06,z+s*.56,z+s*.91,shut,.008,2)
    box(X,X+.10,b-.14,b-.02,z+1.02,z-1.02,cream,.02)
    # a balcony of iron, with geraniums
    f=X+.42;box(X,f+.05,b-.26,b-.14,z+.98,z-.98,cream,.03)
    for h in(-.02,.78):rod((f,b+h,z+.95),(f,b+h,z-.95),.022,dark,10)
    for q in np.arange(-.92,.93,.115):
        rod((f,b-.1,z+q),(f,b+.78,z+q),.011,dark,6)
    for q in np.arange(-.86,.9,.23):ring(f,b+.36,z+q,.085,.010,dark,'x')
# --- its awning: red and cream stripes, with a scalloped edge that the sun shines through
rc=[cloth('red','#d3202c'),cloth('white','#fff3dc')];ya,yb=y0+HC-.25,y0+HC-1.02;xa,xb=X+.12,X+1.42;w=.30;k=0;z=Z0-.5
while z-w>Z1+.6:
    V=[];m=rc[k%2]
    for j in range(7):
        t=j/6;V+=[(xa+(xb-xa)*t,ya+(yb-ya)*t-.07*math.sin(math.pi*t),z),(xa+(xb-xa)*t,ya+(yb-ya)*t-.07*math.sin(math.pi*t),z-w)]
    raw(V,[(2*j,2*j+1,2*j+3,2*j+2) for j in range(6)],m,True)
    V=[(xb,yb,z-w*t) for t in np.linspace(0,1,9)]+[(xb+.012,yb-.24-.09*math.sin(math.pi*t),z-w*t) for t in np.linspace(0,1,9)];raw(V,[(j,j+1,j+10,j+9) for j in range(8)],m,True);z-=w;k+=1
rod((xb,yb,Z0-.5),(xb,yb,z),.03,cream,12)
for q in(Z0-.9,(Z0+z)/2,z+.4):rod((X+.1,y0+HC-1.55,q),(xb-.05,yb,q),.018,dark,8)
letters('CAFÉ DE PARIS','/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf',.42,(X+.16,y0+HC-.42,-5),math.pi/2,gold)
# --- tables and chairs in front
t0=scan(A,'outdoor_table_chair_set_01',(-1.72,0,-4.9),.35,1.95);
copies(t0,(-1.45,0,-8.2),-.3,1.95);copies(t0,(-1.2,0,-11.0),.6,1.95)
def red(m,b):
    if b:b.inputs['Roughness'].default_value=.45
# --- pots and boxes with flowers
leafy=scan(A,'potted_plant_01',(-1.92,0,-3.55),1,1.35);copies(leafy,(2.1,0,-6.9),2,1.5);copies(leafy,(3.0,0,-10.9),.4,1.7)
pet=[cloth('p%d'%i,c,0,.3) for i,c in enumerate(('#e81f3c','#ff4f7e','#ff8fb0','#d4145a'))];grn=[cloth('g%d'%i,c,0,.35) for i,c in enumerate(('#3f7d2c','#5c9a36','#2f6426'))]
def flowers(x0,x1,y,z0,z1,seed,n=1500):
    "a box full of geraniums"
    r=np.random.default_rng(seed);x0,x1=sorted((x0,x1));z0,z1=sorted((z0,z1))
    for i,g in enumerate(grn):leaves(np.c_[r.uniform(x0,x1,n//3),y+.30*r.beta(2,2,n//3),r.uniform(z0,z1,n//3)],.12,g,seed+i)
    for i in range(int((x1-x0+.25)*(z1-z0+.25)*75)):
        c=np.array([r.uniform(x0,x1),y+r.uniform(.24,.42),r.uniform(z0,z1)]);q=r.normal(size=(46,3));q/=np.linalg.norm(q,axis=1)[:,None];leaves(c+q*r.uniform(.05,.085)*[1,.75,1],.055,pet[i%4],seed+50+i,.8)
for i in range(1,n):
    z=Z0-bay*(i+.5);flowers(X+.14,X+.55,y0+HC+.52,z+.85,z-.85,i*100,n=900)
for x,z,t in((1.95,-4.9,0),(2.25,-8.6,0)):
    box(x-.55,x+.55,FL,FL+.62,z+.26,z-.26,green,.04);box(x-.58,x+.58,FL+.58,FL+.68,z+.29,z-.29,green,.03);[box(x+s*.36-.14,x+s*.36+.14,FL+.14,FL+.48,z+.25,z+.285,green,.02) for s in(-1,0,1)];flowers(x-.5,x+.5,FL+.66,z+.2,z-.2,int(900+x*100),n=1500)
# --- the lamp post on the right, lit
iron=scan(A,'street_lamp_01',(-.24,0,-11.2),0,1.42)
g=warm('glassy',1.5,.42)
for o in iron.children_recursive:
    for q in o.material_slots if o.type=='MESH' else ():
        if q.material.name.endswith(('_bulb','_glass')):q.material=g
ball(-.24,FL+4.66,-11.2,.055,glow('flame','#ffc26a',40),sy=1.7,n=16);lamp((-.24,FL+4.3,-10.85),38,'#ffae55',.12)
# --- the balustrade at the edge of the terrace
ZB=-11.9;box(-3,14,FL,FL+.22,ZB+.25,ZB-.25,lime,.03);box(-3,14,FL+1.42,FL+1.62,ZB+.27,ZB-.27,lime,.05)
pr=[(.10,.22),(.13,.24),(.13,.30),(.07,.34),(.085,.42),(.145,.60),(.14,.70),(.07,.95),(.055,1.10),(.085,1.20),(.06,1.24),(.13,1.30),(.13,1.44)];bl=lathe(pr,lime,0,FL,0,20)
for i,x in enumerate(np.arange(-2.8,8,.36)):
    if i%9==8:box(x-.26,x+.26,FL,FL+1.72,ZB+.30,ZB-.30,lime,.04);continue
    q=bpy.data.objects.new('b',bl.data);sc.collection.objects.link(q);q.location=P(x,0,ZB)
bpy.data.objects.remove(bl)
shrink(.80,-3.2)
# --- below it the park: crowns of trees, and the tower
tree=scan(A,'jacaranda_tree',(5.4,-12.6,-46),0,.42)
def leafgreen(m,b):
    if b and b.inputs['Base Color'].is_linked:
        N,L=m.node_tree.nodes,m.node_tree.links;h=N.new('ShaderNodeHueSaturation');h.inputs['Hue'].default_value=.52;h.inputs['Saturation'].default_value=1.35;h.inputs['Value'].default_value=2.2;s=b.inputs['Base Color'];L.new(s.links[0].from_socket,h.inputs['Color']);L.new(h.outputs[0],s)
tint(tree,leafgreen)
for i,(x,z,h,k) in enumerate([(1.2,-30,-7.6,.36),(7.4,-27,-7.2,.34),(-3.4,-33,-7.9,.40),(13,-40,-10.6,.44),(-8,-44,-11.4,.46),(2.0,-52,-13.6,.46),(10.6,-60,-15.6,.5),(18,-62,-15.6,.5),(-5,-60,-15.4,.5)]):copies(tree,(x,h,z),i*1.9,k)
src=open(S+'tower.py').read();src=src[:src.index("d.write('tower'")];g={'__file__':S+'tower.py'};exec(src,g);d=g['d'];V=np.concatenate(d.V);TX,TZ,TK=8.0,-72,7.0;TY=5.15-1.2*TK
me=bpy.data.meshes.new('tower');me.from_pydata([P(x*TK+TX,y*TK+TY,z*TK+TZ) for x,y,z in V],[],d.F);o=bpy.data.objects.new('tower',me);sc.collection.objects.link(o);me.materials.append(paint('tower','#8a6242',.6,.2))
# --- light
card(S+'sc-paris.png',-195,-48,48,-38,54,float(os.environ.get('CARD','1.5')));sun(SUN,8.5,'#ff9a48',.012);sky('evening_road_01_puresky.hdr',float(os.environ.get('TURN','0')),float(os.environ.get('SKY','.55')),1.0)
mist(-38,.10,'#ffbf95',.9,-14,0);mist(-56,.22,'#ffbf95',.9,-16,2);mist(-68,.25,'#ffb890',.9,-18,3);mist(-90,.5,'#ffc49c',.9,-24,-2)
ghost(.10);shoot(sys.argv[3],float(sys.argv[1]),int(sys.argv[2]),focus=9.5,stop=float(os.environ.get('STOP','3')),exposure=float(os.environ.get('EXP','0')))
