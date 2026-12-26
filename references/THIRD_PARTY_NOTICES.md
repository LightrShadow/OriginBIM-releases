# Third-party notices

OriginBIM is proprietary software. It bundles the open-source components below, each under its own
licence. Every licence here allows commercial use in closed-source software, on condition that the
copyright notice and licence text ship with the app. The full licence texts are in `vendor/` and are
copied into every build, web and desktop. No GPL, AGPL or share-alike (CC-BY-SA) code is bundled.
DATA_PROVENANCE.md says where the app's data comes from.

| Component | Used for | Licence | Copyright | Licence text |
|---|---|---|---|---|
| three.js (r187), incl. OrbitControls, GLTFExporter and the WebGPU renderer | 3D view in every app | MIT | three.js authors | vendor/three/LICENSE |
| Leaflet 1.9.4 | Site map | BSD-2-Clause | Volodymyr Agafonkin | vendor/LEAFLET-LICENSE.txt |
| PDF.js | Reading PDF plans | Apache-2.0 | Mozilla Foundation and contributors | vendor/PDFJS-LICENSE.txt |
| jsPDF | PDF export | MIT | James Hall and contributors | (in vendor/jspdf.umd.min.js header) |
| svg2pdf.js | PDF export | MIT | yWorks GmbH | vendor/SVG2PDF-LICENSE.txt |
| polygon-clipping | Wall and slab outlines | MIT | Mike Fogel | vendor/POLYGON-CLIPPING-LICENSE.txt |
| Tabler Icons | Interface icons | MIT | Paweł Kuna | vendor/TABLER-LICENSE.txt |
| IBM Plex Sans, IBM Plex Sans Devanagari, IBM Plex Mono | Interface and command-line fonts | SIL Open Font License 1.1 | IBM Corp. | vendor/PLEX-LICENSE.txt |
| Jost | Display font | SIL Open Font License 1.1 | The Jost Project Authors | vendor/JOST-LICENSE.txt |
| Lapin (gesture handling, adapted) | 3D pointer gestures | MIT | Ciuntuc BIM Studio S.R.L. | vendor/LAPIN-LICENSE.txt |
| OpenCalque (data, adapted) | Drafting symbols | MIT | OpenCalque contributors | vendor/OPENCALQUE-LICENSE.txt |
| acad-ts | DWG reading | MIT | Jochen Kühner | vendor/acad-ts/LICENSE.txt |
| OpenSKP 1.8.0 (bundled) | SketchUp file export and reading | MIT | Ahsan Mehmood | vendor/openskp/OPENSKP-LICENSE.txt, OPENSKP-PROVENANCE.md |
| earcut (inside OpenSKP) | Triangulating faces | ISC | Mapbox | vendor/openskp/EARCUT-LICENSE.txt |
| fflate (inside OpenSKP) | Compression | MIT | Arjun Barrett | vendor/openskp/FFLATE-LICENSE.txt |
| flatbuffers (inside OpenSKP) | Binary data | Apache-2.0 | Google | vendor/openskp/FLATBUFFERS-LICENSE.txt |
| ConstructCraft Components (data, converted) | Building components | CC-BY-4.0 (attribution required) | Francis Rebouças | section below |
| Poly Haven models (converted) | Some furniture meshes | CC0-1.0 (no conditions) | Poly Haven | FURNITURE_SOURCES.md |
| Poly Haven texture scans (reworked) | Ground and stone maps (vendor/materials/ls-*) | CC0-1.0 (no conditions) | Poly Haven | vendor/materials/README.md |

When a component is added, add a row here and its licence text to `vendor/` in the same change.
Studied but NOT bundled, because their licences are copyleft: IngeTrazo, skpwright/Hew (GPL);
Open Frame Studio (AGPL/CC-BY-SA). Their behaviour may be studied, their code must not be copied.

---

# ConstructCraft Components attribution

Original component definitions: **ConstructCraft Components contributors**.

Source: https://github.com/francisreboucas/constructcraft-components

Pinned revision: `0cd86f89eaa9d31e8b5a02f5690081e3902d973e`.

License: **Creative Commons Attribution 4.0 International**, https://creativecommons.org/licenses/by/4.0/ . Full upstream licence text: https://github.com/francisreboucas/constructcraft-components/blob/0cd86f89eaa9d31e8b5a02f5690081e3902d973e/LICENSE .

The source component JSON is retained in `constructcraft-data.mts`. Changes made for OriginBIM: evaluate arithmetic parameters with a restricted parser; convert supported boxes, cylinders and planar profiles into normalized editable members; subtract supported voids; convert Y to plan-down coordinates; retain per-item materials, type parameters, opening metadata, MEP values and connectors. Unsupported primitive/type combinations are excluded with explicit reasons rather than replaced by bounding proxies.

The geometry is the upstream library's simplified parametric design. Neither importing it nor placing it in IFC certifies manufacturer dimensions, fabrication details or engineering compliance. MEP fixture/device values retain their source Brazilian-standard context and are not applied as universal local sizing requirements.

Attribution can be shown in About / Third-party notices and distributed source documentation; it does not need to occupy the main modelling Properties panel. Preserve this notice and source/change metadata with redistributed derived component data.


# OpenCalque

Parts of the drawing workspace follow OpenCalque (https://github.com/laurent512/opencalque): the light and dark canvas colours and the way the dark canvas turns the drawing's lightness over, the grid steps and their translucent lines, the origin axes, the magenta snap signs with their names (such as "Lined up"), the length and angle tags shown while drawing, and typing a length while a wall is drawn. They were rewritten for OriginBIM's own editor.

MIT License

Copyright (c) 2026 OpenCalque contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


# PDF.js

PDF plans are read for tracing with PDF.js 4.10.38 by Mozilla (https://github.com/mozilla/pdf.js), unmodified, in vendor/pdf.min.mjs and vendor/pdf.worker.min.mjs. Licensed under the Apache License 2.0 (vendor/PDFJS-LICENSE.txt).

# People

The walking, standing and sitting people in vendor/people are made from the Microsoft Rocketbox avatar library, converted and retouched. Its licence:

MIT License

Copyright (c) 2020 Microsoft

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
