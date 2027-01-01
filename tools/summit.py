"""The summit: a terrace of one block of marble on top of a mountain, and steps in the rock that lead to a cup. Without what lies behind (summit_far.py).
python summit.py <folder of Poly Haven files> <folder of skies> <scale> <samples> <out>"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from indoors import *
from mathutils import noise as mn
A=sys.argv[1]+'/';H=sys.argv[2]+'/';sc=new();rng=np.random.default_rng(3)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;N,L=w.node_tree.nodes,w.node_tree.links;e=N.new('ShaderNodeTexEnvironment');e.image=bpy.data.images.load(H+'kloppenheim_06_puresky.hdr');m=N.new('ShaderNodeMapping');m.inputs['Rotation'].default_value=(0,0,-2.37);t=N.new('ShaderNodeTexCoord');L.new(t.outputs['Generated'],m.inputs[0]);L.new(m.outputs[0],e.inputs[0]);L.new(e.outputs[0],N['Background'].inputs[0]);N['Background'].inputs[1].default_value=.62
def boxed(name,folder,size,tint=(1,1,1),rough=.6,bump=.5,gamma=1,coat=0):
    "a photographed stone, laid on from all six sides"
    m=bpy.data.materials.new(name);m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;b=N['Principled BSDF'];t=N.new('ShaderNodeTexCoord');p=N.new('ShaderNodeMapping');p.inputs['Scale'].default_value=(1/size,)*3;L.new(t.outputs['Object'],p.inputs[0])
    i=N.new('ShaderNodeTexImage');i.image=bpy.data.images.load(folder+'d.jpg');i.projection='BOX';i.projection_blend=.25;L.new(p.outputs[0],i.inputs[0]);g=N.new('ShaderNodeGamma');g.inputs[1].default_value=gamma;h=N.new('ShaderNodeMix');h.data_type='RGBA';h.blend_type='MULTIPLY';h.inputs[0].default_value=1;h.inputs[7].default_value=(*tint,1);L.new(i.outputs[0],g.inputs[0]);L.new(g.outputs[0],h.inputs[6]);L.new(h.outputs[2],b.inputs['Base Color']);b.inputs['Roughness'].default_value=rough;b.inputs['Coat Weight'].default_value=coat
    if bump:q=N.new('ShaderNodeBump');q.inputs['Strength'].default_value=bump;q.inputs['Distance'].default_value=.04;L.new(i.outputs[0],q.inputs['Height']);L.new(q.outputs[0],b.inputs['Normal'])
    return m
def marble(name,scale,rough,coat=0,bump=0):
    "white marble, with veins of grey and a little gold that run on through the whole block"
    m=bpy.data.materials.new(name);m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;b=N['Principled BSDF'];t=N.new('ShaderNodeNewGeometry')
    def nz(sc,det,dist,src=None):k=N.new('ShaderNodeTexNoise');k.inputs['Scale'].default_value=sc*scale;k.inputs['Detail'].default_value=det;k.inputs['Distortion'].default_value=dist;L.new(src or t.outputs['Position'],k.inputs['Vector']);return k.outputs[0]
    def vein(src,w,lo):
        q=N.new('ShaderNodeMath');q.operation='SUBTRACT';q.inputs[1].default_value=.5;L.new(src,q.inputs[0]);a=N.new('ShaderNodeMath');a.operation='ABSOLUTE';L.new(q.outputs[0],a.inputs[0]);r=N.new('ShaderNodeMapRange');r.interpolation_type='SMOOTHERSTEP';r.inputs[1].default_value=0;r.inputs[2].default_value=w;r.inputs[3].default_value=lo;r.inputs[4].default_value=0;L.new(a.outputs[0],r.inputs[0]);return r.outputs[0]
    col=None
    def lay(under,mask,c):
        h=N.new('ShaderNodeMix');h.data_type='RGBA';L.new(mask,h.inputs[0]);h.inputs[7].default_value=lin(c)
        if under is None:h.inputs[6].default_value=lin('#f1efec')
        else:L.new(under,h.inputs[6])
        return h.outputs[2]
    cl=nz(.34,5,.6);r=N.new('ShaderNodeMapRange');r.inputs[1].default_value=.42;r.inputs[2].default_value=.72;r.inputs[4].default_value=.55;L.new(cl,r.inputs[0])
    col=lay(None,r.outputs[0],'#d3d3d8');col=lay(col,vein(nz(.17,8,1.1),.030,.42),'#8b8d98');col=lay(col,vein(nz(.30,9,1.6),.012,.40),'#a08a68');L.new(col,b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=rough;b.inputs['Coat Weight'].default_value=coat;b.inputs['Subsurface Weight'].default_value=.12;b.inputs['Subsurface Radius'].default_value=(.05,.04,.03)
    if bump:q=N.new('ShaderNodeBump');q.inputs['Strength'].default_value=bump;q.inputs['Distance'].default_value=.01;L.new(nz(14,6,0),q.inputs['Height']);L.new(q.outputs[0],b.inputs['Normal'])
    return m
slab=marble('slab',1,.26);cut=marble('cut',1.6,.5,0,.35);rock=boxed('rock',A+'marble_cliff_04/',2.6,(.80,.86,.98),.85,.8,.9)
def worn(o,amount,scale,seed,cuts=0):
    if cuts:active(o);d=o.modifiers.new('s','SUBSURF');d.subdivision_type='SIMPLE';d.levels=cuts;o=mesh(o)
    me=o.data;s=Vector((seed*7.1,seed*3.3,seed));me.calc_normals_split() if hasattr(me,'calc_normals_split') else None;nn=[v.normal.copy() for v in me.vertices]
    for v,q in zip(me.vertices,nn):v.co+=q*(mn.fractal(v.co*scale+s,1,2,5)*amount)
    return o
def crag(x,y,z,sx,sy,sz,seed,turn=0):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=6,radius=1);o=bpy.context.object;me=o.data;s=Vector((seed*5.3,seed*2.7,seed*9.1));c=math.cos(turn);n=math.sin(turn)
    for v in me.vertices:
        p=v.co.copy();q=Vector((p.x*sx,p.y*sz,p.z*sy));d=mn.voronoi(q*.9+s)[0];k=1+.34*(d[1]-d[0])+.16*mn.fractal(q*1.6+s,1,2,6)+.05*mn.hetero_terrain(q*4+s,1,2,4,.6);r=q*k;r.z+=.06*math.sin(r.z*9+mn.noise(r)*3);v.co=(r.x*c-r.y*n,r.x*n+r.y*c,r.z)
    o.location=P(x,y,z);bpy.ops.object.transform_apply(location=True);o.data.shade_flat() if 0 else o.data.shade_smooth();bpy.ops.object.shade_auto_smooth(angle=.6);o=mesh(o);o.data.materials.append(rock);return o
# --- the terrace: a round floor, one block, with a step round its edge
ZC,RT=-1.9,4.25
bpy.ops.mesh.primitive_cylinder_add(radius=RT,depth=.34,vertices=256,location=P(0,FL-.17,ZC));o=bpy.context.object;d=o.modifiers.new('b','BEVEL');d.width=.05;d.segments=5;d.limit_method='ANGLE';o.data.shade_smooth();o=mesh(o);active(o);bpy.ops.object.shade_auto_smooth(angle=.8);o=mesh(o);o.data.materials.append(slab)
for i in range(13):
    a=math.pi*(.02+i/12*.96)
    if abs(math.cos(a))>.5:crag((RT-.1)*math.cos(a)*1.0,FL-1.42+rng.uniform(-.1,.2),ZC-(RT-.15)*math.sin(a),1.0+rng.uniform(0,.3),1.2,.9,i+1,rng.uniform(0,3))
# --- the steps, hewn out of the rock
NS,RISE,DEEP=10,.185,.30;Z0=ZC-RT+.32;y=FL
for i in range(NS):
    wide=1.06-.022*i;z=Z0-i*DEEP;o=box(-wide,wide,y-.6,y+RISE,z,z-DEEP-.10,cut,.022,3,'step');worn(o,.010,3,i+3);y+=RISE
ZT=Z0-NS*DEEP;box(-1.0,1.0,y-.8,y,ZT+.02,ZT-1.7,cut,.03)
for s in(-1,1):
    # the mountain leans against the steps, and falls away from them in ledges
    for i in range(7):
        k=i/6;z=Z0-.25-k*NS*DEEP;h=FL+k*NS*RISE;f=.25+.75*k
        crag(s*(1.60+rng.uniform(-.06,.06)),h-1.02+rng.uniform(-.10,.10),z,.58,.66,.55,20+i+(s>0)*10,rng.uniform(0,3))
        crag(s*(2.25+rng.uniform(-.1,.2)),h-2.05-.75*f+rng.uniform(-.2,.2),z-.2,.85,.85,.8,40+i+(s>0)*10,rng.uniform(0,3))
        crag(s*(3.2+rng.uniform(-.2,.3)),h-3.9-1.0*f+rng.uniform(-.3,.3),z-.5,1.25,1.2,1.1,60+i+(s>0)*10,rng.uniform(0,3))
crag(0,y-1.5,ZT-1.9,1.9,1.35,1.0,50)
# --- where stone lions would sit: basketballs of marble
def carved(x,y,z,r,turn):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=384,ring_count=192);o=bpy.context.object;n=np.empty(len(o.data.vertices)*3);o.data.vertices.foreach_get('co',n);V=n.reshape(-1,3);V/=np.linalg.norm(V,axis=1)[:,None];X,Y,Z=V.T
    d=np.minimum(np.minimum(np.abs(X),np.abs(Z)),np.abs(np.abs(X)-(.50+.30*Z*Z)));k=1-.05*np.clip(1-(d/.040)**2,0,1)**.5;V*=k[:,None]*r;o.data.vertices.foreach_set('co',V.ravel());o.rotation_euler=(.25,.12,turn);o.location=P(x,y,z);bpy.ops.object.transform_apply(location=True,rotation=True);o.data.shade_smooth();o.data.materials.append(cut);ball(x,y,z,r*.972,inlay);return o
inlay=paint('inlay','#e8a93a',.3,1)
for s in(-1,1):
    x,z=s*1.28,Z0+.28;worn(box(x-.34,x+.34,FL,FL+.10,z+.34,z-.34,cut,.02),.004,4,7);box(x-.27,x+.27,FL+.10,FL+.56,z+.27,z-.27,cut,.015);box(x-.32,x+.32,FL+.56,FL+.64,z+.32,z-.32,cut,.02);carved(x,FL+.64+.315,z,.33,s*.5)
# --- the cup
def lathe(pr,m,n=128):
    me=bpy.data.meshes.new('l');v=[(r*math.cos(2*math.pi*j/n),r*math.sin(2*math.pi*j/n),h) for r,h in pr for j in range(n)];me.from_pydata(v,[],[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(pr)-1) for j in range(n)]);o=bpy.data.objects.new('l',me);sc.collection.objects.link(o);me.shade_smooth();me.materials.append(m);return o
gold=paint('gold','#ffa726',.18,1)
def smooth(P0,k=10):
    "a soft line through these points"
    o=[];Q=[P0[0]]+list(P0)+[P0[-1]]
    for i in range(1,len(Q)-2):
        a,b,c,d=map(np.array,Q[i-1:i+3])
        for t in np.linspace(0,1,k,endpoint=False):o.append(tuple(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
    return o+[P0[-1]]
def trophy(x,y,z,s):
    O=[lathe([(0,0)]+smooth([(.27,0),(.28,.03),(.25,.075),(.13,.11),(.065,.17),(.05,.24),(.085,.285),(.05,.325),(.07,.37),(.17,.42),(.265,.52),(.315,.68),(.335,.88),(.352,.99)])+smooth([(.352,.99),(.342,1.005),(.326,.985),(.30,.75),(.235,.54),(.10,.455),(.002,.45)]),gold)]
    for q in(-1,1):
        c=bpy.data.curves.new('h','CURVE');c.dimensions='3D';c.bevel_depth=.026;c.bevel_resolution=8;p=smooth([(.325,.90),(.43,.955),(.545,.90),(.56,.76),(.47,.62),(.345,.545),(.25,.515)],8);k=c.splines.new('POLY');k.points.add(len(p)-1)
        for a,(u,v) in zip(k.points,p):a.co=(q*u,0,v,1)
        h=bpy.data.objects.new('h',c);sc.collection.objects.link(h);h=mesh(h);h.data.shade_smooth();h.data.materials.append(gold);O.append(h)
    g=group(O,(x,y-FL,z),.12,s);return g
ZP=ZT-.75;box(-.42,.42,y,y+.09,ZP+.42,ZP-.42,cut,.015);box(-.34,.34,y+.09,y+.98,ZP+.34,ZP-.34,cut,.015);box(-.40,.40,y+.98,y+1.06,ZP+.40,ZP-.40,cut,.015);trophy(0,y+1.06,ZP,.95)
print('cup from',round(y+.3,2),'z',ZP)
sun((-.50,.34,-.62),6.5,'#ffb36c',.015);area((-3,4,4),(0,-1,-5),5,4,70,'#ffe2c4');area((3.5,3.5,1),(0,-1.2,-6),3,3,40,'#bcd0ff')
sc.render.film_transparent=True;ghost(.13);sc.render.image_settings.color_mode='RGBA'
shoot(sys.argv[5],float(sys.argv[3]),int(sys.argv[4]),focus=6,stop=2.2,exposure=-.12)
