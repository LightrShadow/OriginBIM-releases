const s=e=>[e[0],-e[2],e[1]];function l(e){return[e[0],e[2].map(a=>-a),e[1]]}const t=e=>Number.isFinite(e)?Number(e.toFixed(6)).toString():"0",r=e=>"("+e.map(t).join(", ")+(e.length===1?",":"")+")",i=e=>JSON.stringify(e);function h(e){const a=s(e.camera.position),o=l(e.camera.rotation),d=`Matrix((${r([...o[0],a[0]])}, ${r([...o[1],a[1]])}, ${r([...o[2],a[2]])}, (0, 0, 0, 1)))`,p=e.lights.map(n=>{const c=s([n.x,n.y,n.z]);return r([...c,n.width,n.depth,n.intensity*Math.PI*n.width*n.depth])});return`# A render scene from OriginRender, for Blender's Cycles renderer (Blender 3.6 or newer).
# Keep the three files together: this script, ${e.base}.glb and ${e.sky.file}.
# Open Blender, choose Scripting, open this file and press Run Script, or run:
#   blender --python "${e.base}.py"
# Nothing here changes your Blender settings: it starts a new, empty scene.
import bpy, math, os
from mathutils import Matrix, Vector

GLB = ${i(e.base+".glb")}
SKY = ${i(e.sky.file)}


def folder():
    try:
        here = os.path.dirname(os.path.abspath(__file__))
        if os.path.exists(os.path.join(here, GLB)):
            return here
    except NameError:
        pass
    for text in bpy.data.texts:
        if text.filepath:
            here = os.path.dirname(bpy.path.abspath(text.filepath))
            if os.path.exists(os.path.join(here, GLB)):
                return here
    raise SystemExit("Put " + GLB + " in the same folder as this script.")


DIR = folder()
bpy.ops.wm.read_homefile(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.join(DIR, GLB))
scene = bpy.context.scene

# Picture
scene.render.engine = 'CYCLES'
scene.cycles.samples = ${Math.round(e.samples)}
scene.cycles.use_denoising = True
try:
    scene.cycles.device = 'GPU'
except Exception:
    pass
scene.render.resolution_x = ${Math.round(e.width)}
scene.render.resolution_y = ${Math.round(e.height)}
scene.render.resolution_percentage = 100
scene.render.film_transparent = ${e.transparent?"True":"False"}
for transform in ('AgX', 'Filmic'):
    try:
        scene.view_settings.view_transform = transform
        break
    except TypeError:
        pass
scene.view_settings.exposure = ${t(e.exposure)}

# Camera
data = bpy.data.cameras.new("Camera")
data.sensor_fit = 'VERTICAL'
data.sensor_height = 24
data.lens = ${t(e.camera.lens)}
data.shift_y = ${t(e.camera.shift)}
data.clip_start = 0.05
data.clip_end = 20000
${e.camera.fNumber>0?`data.dof.use_dof = True
data.dof.focus_distance = ${t(e.camera.focus)}
data.dof.aperture_fstop = ${t(e.camera.fNumber)}`:"data.dof.use_dof = False"}
camera = bpy.data.objects.new("Camera", data)
scene.collection.objects.link(camera)
camera.matrix_world = ${d}
scene.camera = camera

# Sun
${e.sun?`sun = bpy.data.lights.new("Sun", 'SUN')
sun.energy = ${t(e.sun.strength)}
sun.color = ${r(e.sun.color)}
sun.angle = math.radians(0.53)
sun_object = bpy.data.objects.new("Sun", sun)
scene.collection.objects.link(sun_object)
sun_object.rotation_euler = (-Vector(${r(s(e.sun.direction))})).to_track_quat('-Z', 'Y').to_euler()`:"# No sun in this scene."}

# Sky: the panorama the render used, turned to match (Blender's panoramas face the other way).
world = bpy.data.worlds.new("Sky")
scene.world = world
world.use_nodes = True
nodes = world.node_tree.nodes
links = world.node_tree.links
sky = nodes.new('ShaderNodeTexEnvironment')
sky.image = bpy.data.images.load(os.path.join(DIR, SKY))
coords = nodes.new('ShaderNodeTexCoord')
mapping = nodes.new('ShaderNodeMapping')
mapping.inputs['Rotation'].default_value = (0, 0, math.pi - ${t(e.sky.turn)})
links.new(coords.outputs['Generated'], mapping.inputs['Vector'])
links.new(mapping.outputs['Vector'], sky.inputs['Vector'])
background = nodes.get('Background') or nodes.new('ShaderNodeBackground')
links.new(sky.outputs['Color'], background.inputs['Color'])
background.inputs['Strength'].default_value = ${t(e.sky.strength)}

# Ceiling lights: x, y, z, width, depth, power (W)
LIGHTS = [${p.join(", ")}]
for x, y, z, width, depth, power in LIGHTS:
    light = bpy.data.lights.new("Ceiling light", 'AREA')
    light.shape = 'RECTANGLE'
    light.size = width
    light.size_y = depth
    light.energy = power
    light.color = ${r(e.lightColor)}
    panel = bpy.data.objects.new("Ceiling light", light)
    panel.location = (x, y, z)
    scene.collection.objects.link(panel)

print("OriginRender scene ready: press F12 to render.")
`}export{h as blenderScript,l as rotationToBlender,s as toBlender};
