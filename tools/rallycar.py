"""The red rally car: on the roundabout (drift.py) and on the floor of the playroom (playroom.py). 2 long, its nose along x, standing on y = 0."""
from maker import *
from mathutils import Matrix
K=kind;pi=math.pi
def rally():
    sc=bpy.context.scene
    # --- the car. Its length runs along x, the nose to the right; 1 long here, and made small at the end
    RED,STR,black,rim,glass,chrome,lamp,tail,under=K('red','#e8261c',.28),K('str','#fbf8ef',.3),K('black','#17171b',.75),K('rim','#e4e6ea',.25,.9),K('glass','#141c26',.06),K('chrome','#d9dde2',.18,1),K('lamp','#fff9e2',.1),K('tail','#ff2a1a',.15),K('under','#22232a',.6)
    def slab(pts,half,bev,m,narrow=None):
        q=[v[:2] for v in pts]
        if len(pts[0])<3:
            for _ in range(3):q=[((1-t)*q[i][0]+t*q[(i+1)%len(q)][0],(1-t)*q[i][1]+t*q[(i+1)%len(q)][1]) for i in range(len(q)) for t in(.2,.8)]
        pts=[(*v,1) for v in q]
        c=bpy.data.curves.new('s','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=half-bev;c.bevel_depth=bev;c.offset=-bev;c.bevel_resolution=3;p=c.splines.new('BEZIER');p.bezier_points.add(len(pts)-1)
        for q,v in zip(p.bezier_points,pts):q.co=(*v[:2],0);q.handle_left_type=q.handle_right_type='AUTO' if len(v)<3 else 'VECTOR'
        p.use_cyclic_u=True;c.resolution_u=6;o=bpy.data.objects.new('s',c);sc.collection.objects.link(o);o.rotation_euler=(pi/2,0,0);o=mesh(o);bpy.ops.object.transform_apply(rotation=True)
        if narrow:
            for v in o.data.vertices:v.co.y*=1-narrow*max(0,min(1,(v.co.z-.60)/.34))
        o.data.shade_smooth();active(o);bpy.ops.object.shade_auto_smooth(angle=.7);o=mesh(o);o.data.materials.append(m);return o
    O=[slab([(-1.03,.17),(-1.07,.48),(-1.03,.66),(-.60,.665),(.45,.645),(.85,.585),(1.06,.52),(1.08,.34),(1.05,.17)],.43,.045,RED)]
    O+=[slab([(-.86,.58),(-.56,.95),(-.28,.985),(.12,.965),(.24,.91),(.56,.60),(0,.56)],.385,.03,RED,.26)]
    O+=[slab([(-.64,.68,1),(-.49,.885,1),(-.42,.915,1),(-.18,.925,1),(-.18,.68,1)],.392,.012,glass,.27),slab([(-.13,.68,1),(-.13,.925,1),(.07,.915,1),(.15,.885,1),(.36,.68,1)],.392,.012,glass,.27)]
    def pane(x0,y0,x1,y1,h0,h1,m):
        "a slanting window across the car"
        me=bpy.data.meshes.new('p');n=Vector((y1-y0,0,-(x1-x0))).normalized()*(.012 if x1<x0 else -.012);n=Vector((abs(n.x)*(1 if x0>0 else -1),0,abs(n.z)));V=[Vector(P(x0,y0,-h0)),Vector(P(x0,y0,h0)),Vector(P(x1,y1,h1)),Vector(P(x1,y1,-h1))];me.from_pydata([v+n for v in V],[],[(0,1,2,3)]);o=bpy.data.objects.new('p',me);sc.collection.objects.link(o)
        if (me.polygons[0].normal@n)<0:me.flip_normals()
        d=o.modifiers.new('s','SOLIDIFY');d.thickness=.02;d.offset=-1;o=mesh(o);o.data.materials.append(m);return o
    O+=[pane(.475,.685,.255,.895,.325,.265,glass),pane(-.745,.72,-.60,.900,.315,.265,glass)]
    import mathutils.bvhtree
    H_=[bpy.data.objects.new('h',o.data.copy()) for o in O[:2]];[sc.collection.objects.link(o) for o in H_];HULL=part(H_,'hull');HULL.hide_render=True
    # two white stripes over bonnet, roof and boot
    for s in(-1,1):
        O+=[box(.50,.98,.0,.01,s*.07+.042,s*.07-.042,STR,0)]
        o=O.pop();bpy.data.objects.remove(o)
        surf=mathutils.bvhtree.BVHTree.FromObject(HULL,bpy.context.evaluated_depsgraph_get());down=lambda x:surf.ray_cast(Vector((x,-s*.085,3)),Vector((0,0,-1)))[0].z;path=[(x,down(x)) for x in np.linspace(1.03,.56,14)];path2=[(x,down(x)) for x in np.linspace(.20,-.52,16)];path3=[(x,down(x)) for x in np.linspace(-.82,-1.02,8)]
        for q in(path,path2,path3):
            V=[];[V.extend([P(x,y+.004,s*.085-.045),P(x,y+.004,s*.085+.045)]) for x,y in q];me=bpy.data.meshes.new('t');me.from_pydata(V,[],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(q)-1)]);o=bpy.data.objects.new('t',me);sc.collection.objects.link(o);me.materials.append(STR);active(o);d=o.modifiers.new('s','SOLIDIFY');d.thickness=.012;d.offset=0;d=o.modifiers.new('u','SUBSURF');d.levels=0;O.append(mesh(o))
    def half(o):
        "only what is above the axle"
        import bmesh;b=bmesh.new();b.from_mesh(o.data);bmesh.ops.bisect_plane(b,geom=b.verts[:]+b.edges[:]+b.faces[:],plane_co=(0,0,.17),plane_no=(0,0,1),clear_inner=True);b.to_mesh(o.data);b.free();return o
    WX,WR=(-.62,.64),.205
    for x in WX:
        for s in(-1,1):O+=[rod((x,.21,s*.40),(x,.21,s*.434),.245,black,40,.004)]+[half(ring(x,.21,s*.415,.25,.030,RED,(pi/2,0,0)))]
    for s in(-1,1):O+=[rod((1.0,.435,s*.295),(1.088,.435,s*.295),.088,chrome,32,.010),ball(1.083,.435,s*.295,.074,lamp,.4,n=24),box(-1.082,-1.02,.46,.55,s*.37,s*.17,tail,.008,2),rod((-1.09,.20,s*.24),(-.9,.20,s*.24),.035,chrome,16,.004),box(.17,.24,.70,.77,s*.48,s*.37,RED,.015,2)]
    O+=[box(1.0,1.125,.19,.285,.40,-.40,under,.02,3),box(-1.12,-1.0,.20,.30,.40,-.40,under,.02,3),box(1.035,1.088,.385,.475,.18,-.18,under,.008,2),box(-.40,.42,.15,.22,.455,-.455,under,.012,2)]
    O+=[box(-1.10,-.90,.84,.868,.43,-.43,RED,.012,3)]+[box(-1.03,-.95,.62,.85,s*.30+.015,s*.30-.015,under,.006,2) for s in(-1,1)]
    body=part(O,'car')
    W=[rod((0,0,-.085),(0,0,.085),WR,black,48,.028),rod((0,0,.06),(0,0,.092),.132,rim,40,.006),rod((0,0,.084),(0,0,.100),.032,under,20,.004)]
    for k in range(5):
        a=2*pi*k/5;o=box(.035,.105,-.016,.016,.097,.090,under,.002,1);from mathutils import Matrix;o.data.transform(Matrix.Rotation(a+.3,4,'Y'));W.append(o)
    wheel=part(W,'wheel')
    bpy.data.objects.remove(HULL);return body,wheel,WX,.21,.365
