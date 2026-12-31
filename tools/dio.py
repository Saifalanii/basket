"""Small things for a toy's foot: every corner has its colour, and the shade of what is around it."""
import bpy,math,numpy as np,os
from mathutils import Vector,Matrix,noise as mn
S=os.path.dirname(os.path.abspath(__file__))+'/'
lin=lambda h:np.array([(lambda c:c/12.92 if c<.04045 else((c+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in(1,3,5)])
class Dio:
    """x right, y up, z to the viewer, as in the game."""
    def __init__(s,seed=1):s.V=[];s.C=[];s.F=[];s.n=0;s.r=np.random.default_rng(seed);s.M=[np.eye(4)]
    def at(s,x=0,y=0,z=0,ry=0,k=1,rx=0,rz=0):
        c=lambda a:(math.cos(a),math.sin(a));T=np.eye(4)
        cy,sy=c(ry);cx,sx=c(rx);cz,sz=c(rz)
        R=np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])@np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])@np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])
        T[:3,:3]=R*k;T[:3,3]=(x,y,z);s.M.append(s.M[-1]@T);return s
    def __enter__(s):return s
    def __exit__(s,*a):s.M.pop()
    def add(s,P,F,c,vary=0):
        P=np.asarray(P,float).reshape(-1,3);M=s.M[-1];P=P@M[:3,:3].T+M[:3,3]
        c=lin(c) if isinstance(c,str) else np.asarray(c,float);C=np.broadcast_to(c,P.shape).copy()
        if vary:C*=1+vary*(s.r.random()*2-1)
        s.V.append(P);s.C.append(C);s.F+=[tuple(i+s.n for i in f) for f in F];s.n+=len(P)
    def grid(s,P,c,vary=0):
        P=np.asarray(P,float);R,Q=P.shape[:2];s.add(P,[(i*Q+j,i*Q+j+1,(i+1)*Q+j+1,(i+1)*Q+j) for i in range(R-1) for j in range(Q-1)],c if isinstance(c,str) else np.asarray(c).reshape(-1,3) if np.ndim(c)>1 else c,vary)
    def lathe(s,line,c,n=16,sx=1,sz=1,wob=0):
        a=np.linspace(0,2*math.pi,n+1);w=1+wob*np.sin(a*3+s.r.random()*6)
        s.grid([[(r*math.cos(t)*sx*q,y,-r*math.sin(t)*sz*q) for t,q in zip(a,w)] for r,y in line],c)
    def tube(s,pts,k,c,n=8):
        P=[np.array(p,float) for p in pts];out=[];ref=np.array([.13,.2,.97])
        for i,p in enumerate(P):
            w=P[min(i+1,len(P)-1)]-P[max(i-1,0)];w/=np.linalg.norm(w);u=np.cross(w,ref);u/=np.linalg.norm(u);v=np.cross(w,u);q=k(i/(len(P)-1)) if callable(k) else k
            out.append([p+q*(math.cos(t)*u+math.sin(t)*v) for t in np.linspace(0,2*math.pi,n+1)])
        s.grid(np.array(out)[:,::-1],c)
    def box(s,w,h,d,c,x=0,y=0,z=0,b=None,top=1):
        b=min(w,h,d)*.12 if b is None else b;P=[];F=[]
        X=[(-1,-1),(1,-1),(1,1),(-1,1)]
        rings=[(-h/2,b),(-h/2+b,0),(h/2-b,0),(h/2,b)]
        def loop(y0,i,t):
            hw,hd=w/2*t,d/2*t;return [(x+sx*(hw-(b if e else 0))*1 if False else x+px,y+y0,z+pz) for px,pz in ((-hw+b,-hd+i),(hw-b,-hd+i),(hw-i,-hd+b),(hw-i,hd-b),(hw-b,hd-i),(-hw+b,hd-i),(-hw+i,hd-b),(-hw+i,-hd+b)) for sx,e in ((1,0),)]
        for q,(yy,i) in enumerate(rings):P+=loop(yy,i,1 if q<2 else top)
        for q in range(3):F+=[(q*8+j,(q+1)*8+j,(q+1)*8+(j+1)%8,q*8+(j+1)%8) for j in range(8)]
        F+=[tuple(range(8)),tuple(reversed(range(24,32)))];s.add(P,F,c)
    def blob(s,x,y,z,rad,c,n=1,rough=.25,flat=1,vary=.12):
        import bmesh;b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=n,radius=1);o=s.r.random(3)*50
        P=[];
        for v in b.verts:
            q=v.co;k=rad*(1+rough*mn.noise(Vector((q.x*1.7+o[0],q.y*1.7+o[1],q.z*1.7+o[2]))));P.append((x+q.x*k,y+q.z*k*flat,z-q.y*k))
        F=[tuple(v.index for v in f.verts) for f in b.faces];b.free();s.add(P,F,c,vary)
    def leaf(s,p,way,up,l,w,c,bend=.2,vary=.15):
        "one leaf or petal, two triangles across a fold"
        p,way,up=(np.array(q,float) for q in(p,way,up));way/=np.linalg.norm(way);a=np.cross(way,up);a/=max(1e-6,np.linalg.norm(a));up=np.cross(a,way)
        P=[p,p+way*l*.5+a*w/2+up*bend*l*.5,p+way*l,p+way*l*.5-a*w/2+up*bend*l*.5];s.add(P,[(0,1,2),(0,2,3)],c,vary)
    def write(s,name,ground=None,reach=.18,flat=(),scale=1.5,dark=.12,samples=32,crease=38):
        """ground: more to cast shade, that is not written. AO goes into the colours."""
        bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
        V=np.vstack(s.V);C=np.vstack(s.C);me=bpy.data.meshes.new(name);me.from_pydata([(p[0],-p[2],p[1]) for p in V],[],s.F);me.shade_smooth();me.set_sharp_from_angle(angle=math.radians(crease))
        o=bpy.data.objects.new(name,me);sc.collection.objects.link(o)
        if ground is not None:
            P,F=ground;g=bpy.data.meshes.new('g');g.from_pydata([(p[0],-p[2],p[1]) for p in P],[],F);sc.collection.objects.link(bpy.data.objects.new('g',g))
        a=me.color_attributes.new('ao','FLOAT_COLOR','CORNER');me.color_attributes.active_color=a
        m=bpy.data.materials.new('m');m.use_nodes=True;N=m.node_tree.nodes;N.clear();E=N.new('ShaderNodeEmission');A=N.new('ShaderNodeAmbientOcclusion');A.samples=samples;A.inputs['Distance'].default_value=reach;O=N.new('ShaderNodeOutputMaterial');m.node_tree.links.new(A.outputs['AO'],E.inputs[0]);m.node_tree.links.new(E.outputs[0],O.inputs[0]);me.materials.append(m)
        sc.render.engine='CYCLES';sc.cycles.samples=2;bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.bake(type='EMIT',target='VERTEX_COLORS')
        n=len(me.loops);q=np.zeros(n*4,'f');a.data.foreach_get('color',q);q=q.reshape(-1,4)[:,0]
        me.calc_loop_triangles();cn=np.zeros(n*3,'f');me.corner_normals.foreach_get('vector',cn);cn=cn.reshape(-1,3);vi=np.zeros(n,'i');me.loops.foreach_get('vertex_index',vi)
        # one shade for each corner that is smooth across its faces
        key={};O2=[];cnt=[];ids=np.zeros(n,int)
        for l in range(n):
            k=(int(vi[l]),*np.round(cn[l],2).tolist())
            if k not in key:key[k]=len(O2);O2.append([l,0.]);cnt.append(0)
            i=key[k];ids[l]=i;O2[i][1]+=q[l];cnt[i]+=1
        L=np.array([e[0] for e in O2]);ao=np.array([e[1] for e in O2])/np.array(cnt);P=V[vi[L]]/scale;nn=cn[L];nn=np.stack([nn[:,0],nn[:,2],-nn[:,1]],1)
        col=C[vi[L]]*(dark+(1-dark)*ao[:,None]**1.1);I=np.array([[ids[l] for l in t.loops] for t in me.loop_triangles]).ravel()
        assert len(L)<65536,len(L);print(name,'verts',len(L),'tris',len(I)//3)
        with open(S+name+'.bin','wb') as f:
            f.write(np.array([len(L),len(I)],'<f4').tobytes());f.write((P.clip(-1,1)*32767).round().astype('<i2').tobytes());f.write((nn.clip(-1,1)*127).round().astype('i1').tobytes());f.write((np.sqrt(col.clip(0,1))*255).round().astype('u1').tobytes());f.write(I.astype('<u2').tobytes())
class Round(Dio):
    "the same, but what is closed all round always faces outwards, whichever way it was laid"
    def grid(s,P,c,vary=0):
        P=np.asarray(P,float);many=not isinstance(c,str) and np.ndim(c)>1;c=np.asarray(c).reshape(P.shape) if many else c
        if np.allclose(P[:,0],P[:,-1],atol=1e-6):
            mid=P[:,:-1].mean(1);a=P[1:,:-1]-P[:-1,:-1];b=P[:-1,1:]-P[:-1,:-1];out=P[:-1,:-1]-mid[:-1,None]
            if (np.cross(b,a)*out).sum()<0:P=P[:,::-1];c=c[:,::-1] if many else c
        Dio.grid(s,P,c.reshape(-1,3) if many else c,vary)
    def inside(s,ground,most=.95,lift=.003,start=0):
        "what grows too far bends along the glass, and lies on the ground"
        for P in s.V[start:]:
            for p in P:
                if math.hypot(p[0],p[2])<.86:p[1]=max(p[1],ground(p[0],p[2])+lift if p[1]>-.6 else p[1])
                l=np.linalg.norm(p)
                if l>most:p*=(most+(l-most)*.02)/l
def field(n,f0,seed,oct=5,gain=.5):
    "smooth noise on an n by n picture, that does not repeat, 0 to 1"
    from scipy.ndimage import zoom
    r=np.random.default_rng(seed);o=np.zeros((n,n));w=1;t=0
    for k in range(oct):
        m=int(f0*2**k)+3
        if m>n:break
        z=zoom(r.random((m+3,m+3)),n/(m)+.0,order=3)[:n,:n];o+=w*z;t+=w;w*=gain
    return o/t
def shade(H,size,N=24,reach=.25):
    "how open the sky is over a field of heights: H by pixels, size = width in the world"
    n=len(H);px=size/n;out=np.zeros_like(H)
    for k in range(N):
        a=2*math.pi*(k+.5)/N;m=np.zeros_like(H)
        for d in(1,2,4,7,12,20,32,50):
            if d*px>reach*2:break
            sx,sy=int(round(d*math.cos(a))),int(round(d*math.sin(a)))
            if sx==0 and sy==0:continue
            q=np.pad(H,64,'edge')[64+sy:64+sy+n,64+sx:64+sx+n];m=np.maximum(m,(q-H)/(math.hypot(sx,sy)*px))
        out+=1-m/np.sqrt(1+m*m)
    return out/N
def normal(H,size):
    gz,gx=np.gradient(H,size/len(H));n=np.stack([-gx,np.ones_like(H),-gz],-1);return n/np.linalg.norm(n,axis=-1,keepdims=True)
def save(a,name,srgb=True,q=86):
    from PIL import Image
    a=np.clip(a,0,1);a=np.where(a<.0031308,a*12.92,1.055*a**(1/2.4)-.055) if srgb else a;Image.fromarray((a*255).round().astype('uint8')).save(S+name+'.jpg',quality=q,optimize=True)
