# three.js r187

From the `three` npm package 0.187.0 (MIT, LICENSE beside this file), minified with esbuild 0.28.2
keeping the file names and licence comments:

- three.core.js, three.module.js (WebGL renderer), three.webgpu.js (WebGPU renderer), three.tsl.js
- Pass.js (examples/jsm/postprocessing), GLTFExporter.js (examples/jsm/exporters),
  OrbitControls.js (examples/jsm/controls)

Every page of the suite runs on this release (Design, Tour, OriginClimate, OriginAssets, OriginProjects
and OriginRender): their import maps point "three" at `three.module.js`. three.module.js and
three.webgpu.js share three.core.js, so the WebGL and WebGPU renderers use the same classes.
r187 dropped PCFSoftShadowMap; the suite uses PCFShadowMap.
