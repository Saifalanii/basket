"""The view from the summit: a sea of cloud with mountains in it, at sunrise. python summit_far.py <folder of skies> <scale> <samples> <out>"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from indoors import *
H=sys.argv[1]+'/';sc=new();TOP=-34.
def sky(f,turn,power):
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;N,L=w.node_tree.nodes,w.node_tree.links;e=N.new('ShaderNodeTexEnvironment');e.image=bpy.data.images.load(H+f);m=N.new('ShaderNodeMapping');m.inputs['Rotation'].default_value=(0,0,turn);t=N.new('ShaderNodeTexCoord');L.new(t.outputs['Generated'],m.inputs[0]);L.new(m.outputs[0],e.inputs[0]);L.new(e.outputs[0],N['Background'].inputs[0]);N['Background'].inputs[1].default_value=power
sky('kloppenheim_06_puresky.hdr',-2.37,.62)
# --- the mountains: ridges worn by ice, with snow where it can lie
r=np.random.default_rng(8);n=620;X0,X1,Z0,Z1=-190,190,-420,-120
def noise(u,v,seed):
    g=np.random.default_rng(seed).uniform(-1,1,(64,64));a=np.floor(u).astype(int);b=np.floor(v).astype(int);f=u-a;h=v-b;f=f*f*(3-2*f);h=h*h*(3-2*h);q=lambda i,j:g[i%64,j%64];return (q(a,b)*(1-f)+q(a+1,b)*f)*(1-h)+(q(a,b+1)*(1-f)+q(a+1,b+1)*f)*h
x,z=np.meshgrid(np.linspace(X0,X1,n),np.linspace(Z0,Z1,n));wx=x+9*noise(x/40,z/40,1)+3*noise(x/13,z/13,2);wz=z+9*noise(x/40,z/40,3)+3*noise(x/13,z/13,4);rg=sum(a*(1-2*np.abs(noise(wx/s,wz/s,10+i))) for i,(s,a) in enumerate(((46,1),(22,.55),(11,.3),(5,.16),(2.4,.08),(1.2,.04))))
y=np.full_like(x,-80.)
for(px,pz,h,w)in((-27,-215,32,30),(35,-250,39,34),(-70,-300,36,36),(84,-330,44,38),(-112,-330,40,40)):y=np.maximum(y,TOP-6+h*1.15*np.exp(-(np.hypot(np.hypot(x-px,z-pz),9)-9)/w*1.1)+rg*(9+5*np.exp(-np.hypot(x-px,z-pz)/14))*np.exp(-np.hypot(x-px,z-pz)/w*.7)-8)
me=bpy.data.meshes.new('m');V=np.stack([x,-z,y],-1).reshape(-1,3);i=np.arange(n*n).reshape(n,n);F=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4);me.from_pydata(V.tolist(),[],F.tolist());o=bpy.data.objects.new('m',me);sc.collection.objects.link(o);me.shade_smooth()
m=bpy.data.materials.new('peak');m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;b=N['Principled BSDF'];b.inputs['Roughness'].default_value=.9;g=N.new('ShaderNodeNewGeometry');s=N.new('ShaderNodeSeparateXYZ');L.new(g.outputs['Normal'],s.inputs[0]);t=N.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=.35;t.inputs['Detail'].default_value=12;L.new(g.outputs['Position'],t.inputs['Vector']);a=N.new('ShaderNodeMath');a.operation='MULTIPLY_ADD';a.inputs[1].default_value=.5;L.new(t.outputs[0],a.inputs[0]);L.new(s.outputs[2],a.inputs[2]);k=N.new('ShaderNodeValToRGB');k.color_ramp.elements[0].position=.78;k.color_ramp.elements[0].color=lin('#4a4e5c');k.color_ramp.elements[1].position=.90;k.color_ramp.elements[1].color=lin('#f4f6fb');L.new(a.outputs[0],k.inputs[0]);L.new(k.outputs[0],b.inputs['Base Color']);me.materials.append(m)
# --- the cloud: heaps of fine drops that the sun shines through
bpy.ops.mesh.primitive_cube_add(size=1,location=(0,260,TOP-4));c=bpy.context.object;c.scale=(620,560,26);bpy.ops.object.transform_apply(location=True,scale=True)
v=bpy.data.materials.new('cloud');v.use_nodes=True;N,L=v.node_tree.nodes,v.node_tree.links;N.clear();O=N.new('ShaderNodeOutputMaterial');p=N.new('ShaderNodeVolumePrincipled');p.inputs['Color'].default_value=(.985,.985,.99,1);p.inputs['Anisotropy'].default_value=.45;L.new(p.outputs[0],O.inputs['Volume'])
g=N.new('ShaderNodeNewGeometry');s=N.new('ShaderNodeSeparateXYZ');L.new(g.outputs['Position'],s.inputs[0])
def M(op,*a):
    k=N.new('ShaderNodeMath');k.operation=op
    for i,q in enumerate(a):
        if hasattr(q,'links'):L.new(q,k.inputs[i])
        else:k.inputs[i].default_value=q
    return k.outputs[0]
def nz(scale,detail,kind='FBM'):
    k=N.new('ShaderNodeTexNoise');k.inputs['Scale'].default_value=scale;k.inputs['Detail'].default_value=detail;k.inputs['Roughness'].default_value=.55;mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1,1,1.3);L.new(g.outputs['Position'],mp.inputs[0]);L.new(mp.outputs[0],k.inputs['Vector']);return k.outputs[0]
big,mid=nz(.016,2),nz(.055,7)
top=M('ADD',M('MULTIPLY',M('SUBTRACT',big,.5),34),M('MULTIPLY',M('SUBTRACT',mid,.5),22)) # how high it heaps up here
d=M('SUBTRACT',M('ADD',top,TOP-3),s.outputs[2]);L.new(M('MULTIPLY',M('MINIMUM',M('MAXIMUM',M('MULTIPLY',d,.5),0),1),.55),p.inputs['Density']);c.data.materials.append(v)
sun((-.50,.20,-.80),9,'#ffab62',.02)
sc.cycles.volume_bounces=12;sc.cycles.volume_step_rate=3;sc.cycles.volume_max_steps=128
import indoors
def go():
    shoot(sys.argv[4],float(sys.argv[2]),int(sys.argv[3]),focus=200,stop=64,bounces=16,exposure=float(os.environ.get('EX','0')),lift=1.0)
_c=bpy.data.cameras.new
go()
