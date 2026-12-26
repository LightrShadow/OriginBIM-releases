# OpenSKP: provenance

Upstream: https://github.com/iamahsanmehmood/openskp, npm package `openskp@1.8.0`.
Licence: MIT, copyright (c) 2024–2026 Ahsan Mehmood (OPENSKP-LICENSE.txt).

`openskp.mjs` is the unmodified npm build of `openskp@1.8.0` and its three dependencies, bundled
into one browser module with `esbuild@0.24.0`:

```
echo "export {create, parseSkp, buildScene, buildInstancedScene, isDrawableEdge, checkIntegrity} from 'openskp';" > entry.mjs
npx esbuild entry.mjs --bundle --format=esm --platform=browser --minify --legal-comments=inline --outfile=openskp.mjs
```

Bundled dependencies and their licences:
- `earcut@3.2.4`: ISC (EARCUT-LICENSE.txt)
- `fflate@0.8.4`: MIT (FFLATE-LICENSE.txt)
- `flatbuffers@25.9.23`: Apache-2.0 (FLATBUFFERS-LICENSE.txt)

Why 1.8.0: from this version the writer builds the empty SketchUp 2017 document field by field in
code. No template file, byte blob or file written by the SketchUp SDK is read or embedded, and no
proprietary library is called. Earlier versions (1.5, which OriginBIM used before) started every
file from a small blank document originally made with the SketchUp SDK.

Used by `native-skp.mts` (export) and `skp-import.mts` (import). Coordinates are in inches.
