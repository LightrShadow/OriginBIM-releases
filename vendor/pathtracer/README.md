# Path tracing libraries (Render)

All under permissive licences (files beside this one). Render (render.html) loads them through its
import map; the WebGPU engine is render-engine-gpu.mts, the WebGL fallback render-engine.mts.

| File | Package and version | Licence |
|---|---|---|
| three-gpu-pathtracer-webgpu.js | three-gpu-pathtracer 0.0.30, `src/webgpu` with its PhysicalCamera and EquirectCamera | MIT, THREE-GPU-PATHTRACER-LICENSE.txt |
| three-gpu-pathtracer-webgl.js | three-gpu-pathtracer 0.0.28, `build/index.module.js` (the last release with WebGLPathTracer) | MIT, same licence |
| bvh/index.js, bvh/webgpu/index.js, bvh/chunk-*.js | three-mesh-bvh 0.10.0, `src` (main and `webgpu` entries) | MIT, THREE-MESH-BVH-LICENSE.txt |
| oidn-webgpu.js | oidn-webgpu 0.6.2, `dist/oidn.js` (Open Image Denoise on WebGPU) | MIT, OIDN-WEBGPU-LICENSE.txt |
| weights/rt_hdr_alb_nrm_small.tza | Open Image Denoise weights (HDR, albedo and normal guides, small model), from the oidn-weights repository; SHA-256 starts 980ea307e7825cae | Apache 2.0, weights/LICENSE.txt |

three.js r187 itself is in ../three (see its README).

How the files were made (esbuild 0.28.2, run through npx; the packages unchanged otherwise):

```
# three-mesh-bvh: both entries, sharing one chunk so there is one copy of each class
esbuild src/index.js src/webgpu/index.js --bundle --splitting --format=esm --minify \
  --legal-comments=inline --outdir=bvh --entry-names=[dir]/[name] --chunk-names=chunk-[hash] \
  --external:three --external:three/webgpu --external:three/tsl
# three-gpu-pathtracer 0.0.30: one entry exporting src/webgpu/index.js plus PhysicalCamera and
# EquirectCamera, so the cameras are the classes the tracer's shims extend
esbuild render-entry.js --bundle --format=esm --minify --legal-comments=inline \
  --outfile=three-gpu-pathtracer-webgpu.js --external:three --external:three/webgpu --external:three/tsl \
  --external:three-mesh-bvh --external:three-mesh-bvh/webgpu --external:oidn-webgpu \
  --external:@pmndrs/upscaler --external:three/examples/jsm/postprocessing/Pass.js
# three-gpu-pathtracer 0.0.28 and oidn-webgpu 0.6.2: their builds, minified
esbuild index.module.js --minify --legal-comments=inline --format=esm --outfile=three-gpu-pathtracer-webgl.js
esbuild oidn.js --minify --legal-comments=inline --format=esm --outfile=oidn-webgpu.js
```

The WebGL build's denoiser (DenoiseMaterial) contains the "glslSmartDeNoise" shader, released by its
author under the BSD 2-Clause licence; the notice is kept in the file. Not shipped: the libraries'
React components, the FSR upscaler and the BVH worker scripts.
