"""The fluid solver in the bpy module does not know which of its classes come from which: tell it."""
import ctypes,bpy,manta
def child(name,*up):
    t=getattr(manta,name,None);L=[getattr(manta,u) for u in up if hasattr(manta,u)]
    if t is None or not L or t.__base__ is not object:return
    mro=(t,*L,object);bases=(L[0],);p=ctypes.cast(id(t),ctypes.POINTER(ctypes.c_void_p))
    for o in(L[0],mro,bases):ctypes.pythonapi.Py_IncRef(ctypes.py_object(o))
    p[32],p[42],p[43]=id(L[0]),id(bases),id(mro);ctypes.pythonapi.PyType_Modified(ctypes.py_object(t))
R='PbClass'
for a,b in(('Real','Real'),('Vec3','Vec3'),('int','int')):
    for n in(f'Grid_{a}',f'Grid<{a}>'):child(n,'GridBase',R)
    for n in(f'ParticleDataImpl_{a}',f'ParticleDataImpl<{a}>'):child(n,'ParticleDataBase',R)
    for n in(f'MeshDataImpl_{a}',f'MeshDataImpl<{a}>'):child(n,'MeshDataBase',R)
    for n in(f'Grid4d_{a}',f'Grid4d<{a}>'):child(n,'Grid4dBase',R)
for n,u in dict(LevelsetGrid='Grid_Real',MACGrid='Grid_Vec3',FlagGrid='Grid_int').items():child(n,u,'GridBase',R)
child('BasicParticleSystem','ParticleSystem_BasicParticleData','ParticleBase',R)
for n in('ParticleSystem_BasicParticleData','ParticleSystem<BasicParticleData>','ParticleSystem_TurbulenceParticleData'):child(n,'ParticleBase',R)
for n in('ParticleIndexSystem',):child(n,'ParticleSystem_ParticleIndexData','ParticleBase',R)
for n in('Box','Sphere','Cylinder','Slope','NullShape'):child(n,'Shape',R)
for n in('GridBase','Grid4dBase','ParticleBase','ParticleDataBase','MeshDataBase','Mesh','Shape','FluidSolver','WaveletNoiseField'):child(n,R)
