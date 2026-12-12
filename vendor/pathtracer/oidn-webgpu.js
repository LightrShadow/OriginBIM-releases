var cu=Object.defineProperty,du=(o,e,t)=>e in o?cu(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t,y=(o,e,t)=>du(o,typeof e!="symbol"?e+"":e,t);class hu{constructor(){y(this,"dims",[]),y(this,"paddedDims",[]),y(this,"layout","x"),y(this,"dataType","Float32")}getByteSize(){let e=1;for(const t of this.paddedDims)e*=t;return this.dataType==="Float32"?e*=4:this.dataType==="Float16"&&(e*=2),e}}class fu{constructor(e,t){this.desc=e,this.data=t}}class gu{constructor(e){y(this,"offset",0),this._view=e}read(e){const t=this._view,i=this.offset;switch(this.offset+=e,e){case 1:return t.getUint8(i);case 2:return t.getUint16(i,!0);case 4:return t.getUint32(i,!0);case 8:return Number(t.getBigUint64(i,!0));default:throw new Error("unsupported read size")}}}function Ti(o){const e=new Uint8Array(o),t=new gu(new DataView(o));if(t.read(2)!==16855)throw new Error("invalid or corrupted weights blob");const i=t.read(1);if(t.read(1),i!==2)throw new Error("unsupported weights blob version");const u=t.read(8);t.offset=u;const r=t.read(4),n=new Map;for(let s=0;s<r;++s){const a=new hu,p=t.read(2),d=new TextDecoder().decode(e.subarray(t.offset,t.offset+p));t.offset+=p;const l=t.read(1);for(let f=0;f<l;++f)a.dims.push(t.read(4));a.paddedDims=[...a.dims],new TextDecoder().decode(e.subarray(t.offset,t.offset+l))==="oihw"&&(a.layout="oihw"),t.offset+=l;const c=String.fromCharCode(t.read(1));if(c==="f")a.dataType="Float32";else if(c==="h")a.dataType="Float16";else throw new Error("invalid tensor data type");const h=t.read(8),g=e.slice(h,h+a.getByteSize());n.set(d,new fu(a,g))}return n}function mu(o,e){return o.channels===e.channels}const Te=8;class xt{constructor(e,t,i){y(this,"autoUpdateOutputBuffer",!0),y(this,"_label"),y(this,"_device"),y(this,"_outputBuffers",{}),y(this,"_pipeline"),y(this,"_bindGroups",[]),y(this,"_needsUpdatePipeline",!0),y(this,"_needsResizeBuffer",!0),y(this,"_inputs",[]),y(this,"_outputs",[]),y(this,"_uniforms",[]),y(this,"_uniformBuffers",{}),y(this,"_width",10),y(this,"_height",10),y(this,"_execWidth"),y(this,"_execHeight"),y(this,"_csCode",""),y(this,"_csMain"),y(this,"_csDefine"),y(this,"_groupOffsets",{inputs:0,uniforms:1,outputs:2}),this._label=e,this._device=t,this._csMain=i.csMain,this._csDefine=i.csDefine,this._inputs=i.inputs,this._outputs=i.outputs,this._uniforms=i.uniforms,this.autoUpdateOutputBuffer=i.autoUpdateOutputBuffer??!0,i.uniforms.forEach(u=>{this._uniformBuffers[u.label]=t.createBuffer({label:this._label,size:u.data.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this._device.queue.writeBuffer(this._uniformBuffers[u.label],0,u.data)})}setCSCode({csDefine:e,csMain:t}){this._csDefine=e,this._csMain=t,this._needsUpdatePipeline=!0}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t);const i=e!==this._width||t!==this._height;this._width=e,this._height=t,i&&(this._needsResizeBuffer=!0,this._needsUpdatePipeline=!0)}setExecuteSize(e,t){e=Math.ceil(e),t=Math.ceil(t),this._execWidth=e,this._execHeight=t}setOutputParams(e){this.autoUpdateOutputBuffer&&this._updateOutputBuffers(e),this._needsUpdatePipeline=!0}setOutputBuffers(e){this._outputBuffers=Object.keys(e).reduce((t,i)=>(t[i]={buffer:e[i],params:{channels:4}},t),{})}setUniform(e,t){const i=this._uniformBuffers[e];this._device.queue.writeBuffer(i,0,t)}getOutput(e){return this._needsResizeBuffer&&this.autoUpdateOutputBuffer&&(this._resizeOutputBuffers(),this._needsResizeBuffer=!1),this._outputBuffers[e].buffer}dispose(e=!0){Object.keys(this._uniformBuffers).forEach(t=>{this._uniformBuffers[t].destroy()}),e&&Object.keys(this._outputBuffers).forEach(t=>{this._outputBuffers[t].buffer.destroy()})}_createBuffer(e){const t=this._width*this._height*4*4;return this._device.createBuffer({label:this._label,size:Math.max(t,80),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC})}_resizeOutputBuffers(){const e=this._outputBuffers;for(const t in e){const{buffer:i,params:u}=e[t];i.destroy(),e[t].buffer=this._createBuffer(u)}}_updateOutputBuffers(e){var t,i;const u=this._outputBuffers;for(const r in e){const n=e[r];if(!mu(n,((t=u[r])==null?void 0:t.params)||{})){(i=u[r])==null||i.buffer.destroy();const s=this._createBuffer(n);u[r]={buffer:s,params:n}}}}_updatePipeline(e,t){if(!this._needsUpdatePipeline)return;this._needsUpdatePipeline=!1;const i=this._device,u=this._getFullCs(e,t);u!==this._csCode&&(this._csCode=u,this._pipeline=i.createComputePipeline({label:this._label,layout:"auto",compute:{module:i.createShaderModule({label:this._label,code:u}),entryPoint:"main"}}),this._updateBindGroups())}_getFullCs(e,t){const i=this._inputs,u=this._uniforms;let r=0;const n=this._groupOffsets={inputs:0,uniforms:0,outputs:0};return i.length>0&&r++,u.length>0&&(n.uniforms=r,r++),n.outputs=r,`
${i.sort().map((s,a)=>{const p=`@group(${n.inputs}) @binding(${a}) `,d=`in_${s}`;return t[s]==="texture"?`${p} var ${d}: texture_2d<f32>;`:`${p} var<storage, read> ${d}: array<vec${e[s].channels}f>;`}).join(`
`)}
${this._uniforms.map((s,a)=>`@group(${n.uniforms}) @binding(${a}) var<uniform> ${s.label}: ${s.type};`).join(`
`)}

${this._outputs.map((s,a)=>`@group(${n.outputs}) @binding(${a}) var<storage, read_write> out_${s}: array<vec${this._outputBuffers[s].params.channels}f>;`).join(`
`)}
${this._csDefine??""}
@compute @workgroup_size(${Te}, ${Te}, 1)
fn main(@builtin(global_invocation_id) globalId: vec3u) {
${this._csMain}
}
`}_updateBindGroups(){const e=[],t=this._device,i=this._groupOffsets;this._uniforms.length>0&&(e[i.uniforms]=t.createBindGroup({label:this._label,layout:this._pipeline.getBindGroupLayout(i.uniforms),entries:this._uniforms.map((u,r)=>({binding:r,resource:{buffer:this._uniformBuffers[u.label]}}))})),this._bindGroups=e}createPass(e,t){this._needsResizeBuffer&&this.autoUpdateOutputBuffer&&(this._resizeOutputBuffers(),this._needsResizeBuffer=!1);const i=this._inputs.reduce((n,s)=>(n[s]=t[s].buffer?"buffer":"texture",n),{});this._updatePipeline(t,i);const u=this._groupOffsets;this._inputs.length>0&&(this._bindGroups[u.inputs]=this._device.createBindGroup({label:this._label,layout:this._pipeline.getBindGroupLayout(u.inputs),entries:this._inputs.map((n,s)=>({binding:s,resource:t[n].buffer?{buffer:t[n].buffer}:t[n].texture.createView()}))})),this._bindGroups[u.outputs]=this._device.createBindGroup({label:this._label,layout:this._pipeline.getBindGroupLayout(u.outputs),entries:this._outputs.map((n,s)=>({binding:s,resource:{buffer:this._outputBuffers[n].buffer}}))});const r=e.beginComputePass();r.setPipeline(this._pipeline),this._bindGroups.forEach((n,s)=>{r.setBindGroup(s,n)}),r.dispatchWorkgroups(Math.ceil((this._execWidth??this._width)/Te),Math.ceil((this._execHeight??this._height)/Te),1),r.end()}}const nt=34028234663852886e22;function at(o,e,t){return Number.isNaN(o)?0:Math.min(Math.max(o,e),t)}const Gt=`
const FLT_MAX = 3.4028234663852886e38;
fn sanitize(v: vec3f, lo: f32, hi: f32) -> vec3f {
  let bits = bitcast<vec3u>(v);
  let magnitude = bits & vec3u(0x7fffffffu);
  let negative = (bits & vec3u(0x80000000u)) != vec3u(0u);
  let infinite = select(vec3f(hi), vec3f(lo), negative);
  let clamped = select(clamp(v, vec3f(lo), vec3f(hi)), infinite, magnitude == vec3u(0x7f800000u));
  return select(clamped, vec3f(0.0), magnitude > vec3u(0x7f800000u));
}
`,Rt=1412.83765,qt=1.64593172,Kt=.431384981,Vt=-.00294139609,Qt=.192653254,Zt=.00626026094,Jt=.998620152,Ei=15794576e-13,zi=.0322087631,Wi=.00223151711,Oi=.370974749,Di=65504,Ai=Ni(Di),Ui=1/Ai,Xi=Ai,_t=Math.log(Di+1),Li=1/_t;function Ni(o){return o<=Ei?Rt*o:o<=zi?qt*Math.pow(o,Kt)+Vt:Qt*Math.log(o+Zt)+Jt}function $u(o){return o<=Wi?o/Rt:o<=Oi?Math.pow((o-Vt)/qt,1/Kt):Math.exp((o-Jt)/Qt)-Zt}function vu(o,e){return e==="log"?Math.log(o+1)*Li:Ni(o)*Ui}function wu(o,e){return e==="log"?Math.exp(o*_t)-1:$u(o*Xi)}function xu({data:o,channels:e,inputScale:t,transfer:i="pu"}){const u=new Float32Array(o);for(let r=0;r<u.length;r+=e)for(let n=0;n<3;n++)u[r+n]=vu(at(u[r+n]*t,0,nt),i);return u}function _u({data:o,channels:e,inputScale:t,transfer:i="pu"}){const u=new Float32Array(o),r=1/t;for(let n=0;n<u.length;n+=e)for(let s=0;s<3;s++)u[n+s]=wu(at(u[n+s],0,nt),i)*r;return u}function bu({data:o,channels:e}){let t=0;for(let r=0;r<o.length;r+=e){const n=at(o[r],0,nt),s=at(o[r+1],0,nt),a=at(o[r+2],0,nt),p=.212671*n+.71516*s+.072169*a;t+=Math.log2(p+1e-4)}const i=o.length/e,u=t/i;return .18/Math.pow(2,u)}const Yi=`
const a = ${Rt};
const b = ${qt};
const c = ${Kt};
const d = ${Vt};
const e = ${Qt};
const f = ${Zt};
const g = ${Jt};
const y0 =${Ei};
const y1 =${zi};
const x0 =${Wi};
const x1 =${Oi};

const normScale = ${Ui};
const rcpNormScale = ${Xi};
`;function Fi(o){return`
${Yi}
const logXMax = ${_t};
const logNormScale = ${Li};
${o==="log"?"fn HDRForward(y: f32) -> f32 { return log(y + 1.0) * logNormScale; }":`fn HDRForward(y: f32) -> f32 {
  if (y <= y0) { return a * y * normScale; }
  else if (y <= y1) { return (b * pow(y, c) + d) * normScale; }
  else { return (e * log(y + f) + g) * normScale; }
}`}`}function yu(o){return`
${Yi}
const logXMax = ${_t};
${o==="log"?"fn HDRInverse(x: f32) -> f32 { return exp(x * logXMax) - 1.0; }":`fn HDRInverse(x: f32) -> f32 {
  let y = x * rcpNormScale;
  if (y <= x0) { return y / a; }
  else if (y <= x1) { return pow((y - d) / b, 1 / c); }
  else { return exp((y - g) / e) - f; }
}`}
`}class ei{constructor(e,t,i,u){this.x=e,this.y=t,this.width=i,this.height=u}}function Hi(o,e,t){return e?"let color = sanitize(vec3f(1.0 - col.a), 0.0, 1.0);":o?`let scaled = sanitize(col.rgb * ${t}, 0.0, FLT_MAX);
let color = vec3f(HDRForward(scaled.r), HDRForward(scaled.g), HDRForward(scaled.b));`:"let color = sanitize(col.rgb, 0.0, 1.0);"}class ku{constructor(e,t,i="pu"){y(this,"_inputPassAux"),y(this,"_inputPassColor"),y(this,"_outputPass"),y(this,"_copyPass"),y(this,"_packedInputPipelines",new Map),y(this,"_packedInputUniform"),y(this,"_isInputTexture"),y(this,"_denoiseAlpha"),this._device=e,this._isHDR=t,this._hdrTransfer=i;const u=[{label:"inputScale",type:"f32",data:new Float32Array([1])},{label:"inputSize",type:"vec2i",data:new Int32Array(2)},{label:"outputSize",type:"vec2i",data:new Int32Array(2)},{label:"inputOffset",type:"vec2i",data:new Int32Array(2)}];this._inputPassAux=new xt("inputPassAux",this._device,{inputs:["color","albedo","normal"],outputs:["color","albedo","normal"],uniforms:u,csDefine:"",csMain:""}),this._inputPassColor=new xt("inputPassColor",this._device,{inputs:["color"],outputs:["color"],uniforms:u,csDefine:"",csMain:""}),this._outputPass=new xt("outputPass",this._device,{inputs:["color","raw"],outputs:["color"],uniforms:[{label:"inputScale",type:"f32",data:new Float32Array([1])},{label:"inputSize",type:"vec2i",data:new Int32Array(2)},{label:"outputSize",type:"vec2i",data:new Int32Array(2)},{label:"imageSize",type:"vec2i",data:new Int32Array(2)},{label:"inputOffset",type:"vec2i",data:new Int32Array(2)},{label:"outputOffset",type:"vec2i",data:new Int32Array(2)}],csDefine:"",csMain:""}),this._copyPass=new xt("copyPass",this._device,{inputs:["color"],outputs:["color"],autoUpdateOutputBuffer:!1,uniforms:[{label:"size",type:"vec2i",data:new Int32Array(2)}],csMain:`
if (any(globalId.xy >= vec2u(size))) {
  return;
}
let outIdx = i32(globalId.x + globalId.y * u32(size.x));
out_color[outIdx] = textureLoad(in_color, globalId.xy, 0);
`}),this._inputPassAux.setOutputParams({color:{channels:3},albedo:{channels:3},normal:{channels:3}}),this._inputPassColor.setOutputParams({color:{channels:3}}),this._outputPass.setOutputParams({color:{channels:4}})}_updatePasses(e,t=!1){if(this._isInputTexture===e&&this._denoiseAlpha===t)return;this._isInputTexture=e,this._denoiseAlpha=t;const i=this._isHDR,u=Fi(this._hdrTransfer)+Gt;function r(a){return e?`textureLoad(in_${a}, vec2u(inputPosition), 0)`:`in_${a}[inIdx]`}function n(a){return`
let x = i32(globalId.x);
let y = i32(globalId.y);
if (x >= outputSize.x || y >= outputSize.y) {
  return;
}
let outIdx = y * outputSize.x + x;
let inputPosition = vec2i(x, y) + inputOffset;
// Padding is zero in network space, including when denoising inverted alpha.
if (any(inputPosition < vec2i(0)) || any(inputPosition >= inputSize)) {
  ${a.map(p=>`out_${p}[outIdx] = vec3f(0.0);`).join(`
  `)}
  return;
}
`}const s=`
let inIdx = inputPosition.y * inputSize.x + inputPosition.x;
let col = ${r("color")};

${Hi(i,t,"inputScale")}
out_color[outIdx] = color;
`;this._inputPassAux.setCSCode({csDefine:u,csMain:`
${n(["color","albedo","normal"])}
${s}
let alb = ${r("albedo")};
let nor = ${r("normal")};
// Normals arrive [0, 1]-encoded, so OIDN's [-1, 1] clamp becomes [0, 1].
out_normal[outIdx] = sanitize(nor.rgb, 0.0, 1.0);
out_albedo[outIdx] = sanitize(alb.rgb, 0.0, 1.0);
  `}),this._inputPassColor.setCSCode({csDefine:u,csMain:`
${n(["color"])}
${s}
`}),this._outputPass.setCSCode({csDefine:yu(this._hdrTransfer)+Gt,csMain:`
let x = i32(globalId.x);
let y = i32(globalId.y);
if (x >= outputSize.x || y >= outputSize.y) {
  return;
}
let inIdx = (y + inputOffset.y) * inputSize.x + x + inputOffset.x;
let outIdx = (y + outputOffset.y) * imageSize.x + x + outputOffset.x;
let col = in_color[inIdx];
let raw = ${e?"textureLoad(in_raw, globalId.xy + vec2u(outputOffset), 0)":"in_raw[outIdx]"};

// The network output may contain negative values or NaNs.
let denoised = sanitize(col.rgb, 0.0, ${i&&!t?"FLT_MAX":"1.0"});
if (${t}) {
  out_color[outIdx] = vec4f(raw.rgb, 1.0 - denoised.r);
}
else if (${i}) {
  out_color[outIdx] = vec4f(
    vec3f(HDRInverse(denoised.r), HDRInverse(denoised.g), HDRInverse(denoised.b)) / inputScale,
    // Pick the alpha
    raw.a
  );
}
else {
  out_color[outIdx] = vec4f(denoised, raw.a);
}
`})}setImageSize(e,t){this._outputPass.setUniform("imageSize",new Int32Array([e,t])),this._outputPass.setSize(e,t),this._copyPass.setSize(e,t),this._copyPass.setUniform("size",new Int32Array([e,t]))}setInputTile(e){const t=new Int32Array([e.width,e.height]);this._outputPass.setUniform("inputSize",t)}setOutputTile(e,t){const i=this._outputPass,u=new Int32Array([e.width,e.height]),r=e.x-t.x,n=e.y-t.y;i.setUniform("outputSize",u),i.setUniform("inputOffset",new Int32Array([r,n])),i.setUniform("outputOffset",new Int32Array([e.x,e.y])),i.setExecuteSize(u[0],u[1])}forward(e,t,i,u,r,n,s,a){const p=u instanceof GPUTexture;this._updatePasses(p,s);const d=r&&n?this._inputPassAux:this._inputPassColor;d.setUniform("inputSize",new Int32Array([e,t])),d.setUniform("inputOffset",new Int32Array([i.x,i.y])),d.setUniform("outputSize",new Int32Array([i.width,i.height])),d.setSize(i.width,i.height);const l=a??this._device.createCommandEncoder();function c(h){return h instanceof GPUTexture?{texture:h,channels:4}:{buffer:h,channels:4}}return r&&n?this._inputPassAux.createPass(l,{color:c(u),albedo:c(r),normal:c(n)}):this._inputPassColor.createPass(l,{color:c(u)}),a||this._device.queue.submit([l.finish()]),r&&n?{color:this._inputPassAux.getOutput("color"),albedo:this._inputPassAux.getOutput("albedo"),normal:this._inputPassAux.getOutput("normal")}:{color:this._inputPassColor.getOutput("color")}}forwardPacked(e,t,i,u,r,n,s,a=!1){const p=this._device;this._updatePasses(!1,a);const d=`${u}/${t.length}/${a}`;let l=this._packedInputPipelines.get(d);if(!l){const f=["color","albedo","normal"].slice(0,t.length),$=f.flatMap(k=>["r","g","b"].map(b=>`${k}.${b}`)),x=Math.ceil($.length/4),w=u==="fp16"?"vec4<f16>":"vec4f",m=`
${u==="fp16"?"enable f16;":""}
${Fi(this._hdrTransfer)}
${Gt}
struct Params {
  imageSize: vec2i,
  tileSize: vec2i,
  tileOffset: vec2i,
}
${f.map((k,b)=>`@group(0) @binding(${b}) var<storage, read> in_${k}: array<vec4f>;`).join(`
`)}
@group(0) @binding(${f.length}) var<storage, read_write> outData: array<${w}>;
@group(0) @binding(${f.length+1}) var<uniform> params: Params;

@compute @workgroup_size(${Te}, ${Te})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let xy = vec2i(gid.xy);
  if (any(xy >= params.tileSize)) { return; }
  let outIdx = (xy.y * params.tileSize.x + xy.x) * ${x};
  let position = xy + params.tileOffset;
  if (any(position < vec2i(0)) || any(position >= params.imageSize)) {
    ${Array.from({length:x},(k,b)=>`outData[outIdx + ${b}] = ${w}(0.0);`).join(`
    `)}
    return;
  }
  let inIdx = position.y * params.imageSize.x + position.x;
  let col = in_color[inIdx];
  ${Hi(this._isHDR,a,"1.0")}
  ${f.slice(1).map(k=>`let ${k} = sanitize(in_${k}[inIdx].rgb, 0.0, 1.0);`).join(`
  `)}
  ${Array.from({length:x},(k,b)=>{const _=[0,1,2,3].map(v=>$[b*4+v]??"0.0");return`outData[outIdx + ${b}] = ${w}(vec4f(${_.join(", ")}));`}).join(`
  `)}
}`;l=p.createComputePipeline({label:"oidn/forward-packed",layout:"auto",compute:{module:p.createShaderModule({code:m}),entryPoint:"main"}}),this._packedInputPipelines.set(d,l)}const c=this._packedInputUniform??(this._packedInputUniform=p.createBuffer({label:"oidn/forward-packed/params",size:24,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}));p.queue.writeBuffer(c,0,new Int32Array([r,n,s.width,s.height,s.x,s.y]));const h=p.createBindGroup({layout:l.getBindGroupLayout(0),entries:[...t,i,c].map((f,$)=>({binding:$,resource:{buffer:f}}))}),g=e.beginComputePass({label:"oidn/forward-packed"});g.setPipeline(l),g.setBindGroup(0,h),g.dispatchWorkgroups(Math.ceil(s.width/Te),Math.ceil(s.height/Te)),g.end()}inverse(e,t,i){const u=this._device,r=i??u.createCommandEncoder(),n=this._outputPass;return n.createPass(r,{color:{buffer:e,channels:4},raw:t instanceof GPUBuffer?{buffer:t,channels:4}:{texture:t,channels:4}}),i||this._device.queue.submit([r.finish()]),n.getOutput("color")}copyInputDataToOutput(e,t){const i=t??this._device.createCommandEncoder(),u=this._outputPass.getOutput("color"),r=this._copyPass;e instanceof GPUTexture?(r.setOutputBuffers({color:u}),r.createPass(i,{color:{texture:e,channels:4}})):i.copyBufferToBuffer(e,0,u,0,u.size),t||this._device.queue.submit([i.finish()])}dispose(){var e;(e=this._packedInputUniform)==null||e.destroy(),this._packedInputPipelines.clear(),this._outputPass.dispose(),this._inputPassAux.dispose(),this._inputPassColor.dispose(),this._copyPass.dispose(!1)}}const Bu=256,Iu=432,Cu=16,Pu=16,Z=16;function Ge(o,e){return Math.ceil(o/e)*e}function ji(o,e){return Math.floor(o/e)*e}function Gi(o,e,t){const i=Math.round(t*o/e),u=Math.round((t+1)*o/e);return{start:i,end:u}}function bt(o,e,t,i=0){const u=e-o,r=Math.max(i,Ge(u,Z));let n=o-Math.floor((r-u)/2);return n=yt(n,0,Math.max(0,t-r)),{start:n,end:n+r}}function ti(o,e,t,i){if(!Number.isInteger(o)||o<=0||!Number.isInteger(e)||e<=0)throw new Error("Tile grid dimensions must be positive integers");if(!Number.isFinite(t)||t<=0)throw new Error("Maximum tile size must be positive");if(!Number.isFinite(i)||i<0)throw new Error("Tile overlap must be non-negative");const u=Math.max(Z,ji(t,Z)),r=Ge(i,Z),n=Math.max(1,Math.ceil(o/u)),s=Math.max(1,Math.ceil(e/u)),a=[];let p=0,d=0;for(let g=0;g<s;g++){const f=Gi(e,s,g);for(let $=0;$<n;$++){const x=Gi(o,n,$),w={start:$===0?x.start:Math.max(0,x.start-r),end:$===n-1?x.end:Math.min(o,x.end+r)},m={start:g===0?f.start:Math.max(0,f.start-r),end:g===s-1?f.end:Math.min(e,f.end+r)},k=bt(w.start,w.end,o),b=bt(m.start,m.end,e),_={x:x.start,y:f.start,width:x.end-x.start,height:f.end-f.start},v={x:k.start,y:b.start,width:k.end-k.start,height:b.end-b.start};p=Math.max(p,_.width),d=Math.max(d,_.height),a.push({column:$,row:g,input:v,output:_})}}const l=()=>new Set(a.map(({input:g})=>`${g.width}x${g.height}`));if(l().size>2){const g=Math.max(...a.map(({input:w})=>w.width)),f=Math.max(...a.map(({input:w})=>w.height)),$=a.reduce((w,{input:m})=>w+g*m.height,0),x=a.reduce((w,{input:m})=>w+m.width*f,0);if($<=x)for(const w of a){const m=bt(w.input.x,w.input.x+w.input.width,o,g);w.input.x=m.start,w.input.width=m.end-m.start}else for(const w of a){const m=bt(w.input.y,w.input.y+w.input.height,e,f);w.input.y=m.start,w.input.height=m.end-m.start}}const c=l(),h=a.reduce((g,{input:f})=>g+f.width*f.height,0);return{columns:n,rows:s,overlap:r,maxOutputWidth:p,maxOutputHeight:d,inputPixelCount:h,inputShapeCount:c.size,tiles:a}}function yt(o,e,t){return Math.min(Math.max(o,e),t)}function Mu(o,e){const t=[...o].sort((i,u)=>i-u);return t[Math.ceil(t.length*e)-1]}class Su{constructor(e,t=!0){y(this,"enabled"),y(this,"maxTileSize"),y(this,"minTileSize"),y(this,"targetTileTimeMs"),y(this,"_tileSize"),y(this,"_adjustmentStep"),y(this,"_smoothedTileTimeMs"),y(this,"_completeExecutionsSinceChange",0);const i=typeof t=="object"?t:{};this.enabled=t!==!1,this.maxTileSize=Math.max(Z,ji(e,Z)),this.minTileSize=yt(Ge(i.minTileSize??Bu,Z),Z,this.maxTileSize),this.targetTileTimeMs=Math.max(1,i.targetTileTimeMs??Cu),this._adjustmentStep=Math.max(Z,Ge(i.adjustmentStep??Pu,Z)),this._tileSize=this.enabled?yt(Ge(i.initialTileSize??Iu,Z),this.minTileSize,this.maxTileSize):this.maxTileSize}get tileSize(){return this._tileSize}observe(e){if(!this.enabled||e.length===0)return!1;const t=e.filter(n=>Number.isFinite(n)&&n>=0);if(t.length===0)return!1;const i=t.length>=3?t.slice(1):t,u=Mu(i,.75);if(this._smoothedTileTimeMs=this._smoothedTileTimeMs===void 0?u:this._smoothedTileTimeMs*.65+u*.35,this._completeExecutionsSinceChange++,this._completeExecutionsSinceChange<2)return!1;let r=this._tileSize;return this._smoothedTileTimeMs>this.targetTileTimeMs*1.25?r-=this._adjustmentStep:this._smoothedTileTimeMs<this.targetTileTimeMs*.65&&(r+=this._adjustmentStep),r=yt(Ge(r,Z),this.minTileSize,this.maxTileSize),r===this._tileSize?!1:(this._tileSize=r,this._smoothedTileTimeMs=void 0,this._completeExecutionsSinceChange=0,!0)}}function E(o,e){return{op:"conv2d",id:o,input:e,weight:`${o}.weight`,bias:`${o}.bias`,activation:"relu",padding:"same"}}function Ee(o,e){return{op:"maxPool2d",id:o,input:e,size:2,stride:2,padding:"same"}}function ze(o,e){return{op:"upsample2d",id:o,input:e,scale:2,mode:"nearest"}}function We(o,e,t){return{op:"concat",id:o,inputs:[e,t],axis:"channels"}}const Ri={schemaVersion:1,id:"oidn-unet-small-v1",family:"oidn-unet-small",input:"input",output:"dec_conv0",receptiveField:174,nodes:[E("enc_conv0","input"),E("enc_conv1","enc_conv0"),Ee("pool1","enc_conv1"),E("enc_conv2","pool1"),Ee("pool2","enc_conv2"),E("enc_conv3","pool2"),Ee("pool3","enc_conv3"),E("enc_conv4","pool3"),Ee("pool4","enc_conv4"),E("enc_conv5a","pool4"),E("enc_conv5b","enc_conv5a"),ze("up4","enc_conv5b"),We("concat4","up4","pool3"),E("dec_conv4a","concat4"),E("dec_conv4b","dec_conv4a"),ze("up3","dec_conv4b"),We("concat3","up3","pool2"),E("dec_conv3a","concat3"),E("dec_conv3b","dec_conv3a"),ze("up2","dec_conv3b"),We("concat2","up2","pool1"),E("dec_conv2a","concat2"),E("dec_conv2b","dec_conv2a"),ze("up1","dec_conv2b"),We("concat1","up1","input"),E("dec_conv1a","concat1"),E("dec_conv1b","dec_conv1a"),E("dec_conv0","dec_conv1b")]},qi={schemaVersion:1,id:"oidn-unet-large-v1",family:"oidn-unet-large",input:"input",output:"dec_conv1c",receptiveField:202,nodes:[E("enc_conv1a","input"),E("enc_conv1b","enc_conv1a"),Ee("pool1","enc_conv1b"),E("enc_conv2a","pool1"),E("enc_conv2b","enc_conv2a"),Ee("pool2","enc_conv2b"),E("enc_conv3a","pool2"),E("enc_conv3b","enc_conv3a"),Ee("pool3","enc_conv3b"),E("enc_conv4a","pool3"),E("enc_conv4b","enc_conv4a"),Ee("pool4","enc_conv4b"),E("enc_conv5a","pool4"),E("enc_conv5b","enc_conv5a"),ze("up4","enc_conv5b"),We("concat4","up4","pool3"),E("dec_conv4a","concat4"),E("dec_conv4b","dec_conv4a"),ze("up3","dec_conv4b"),We("concat3","up3","pool2"),E("dec_conv3a","concat3"),E("dec_conv3b","dec_conv3a"),ze("up2","dec_conv3b"),We("concat2","up2","pool1"),E("dec_conv2a","concat2"),E("dec_conv2b","dec_conv2a"),ze("up1","dec_conv2b"),We("concat1","up1","input"),E("dec_conv1a","concat1"),E("dec_conv1b","dec_conv1a"),E("dec_conv1c","dec_conv1b")]},Tu=[Ri,qi];function Ki(o){const e=new Set;for(const t of o.nodes)t.op==="conv2d"&&(e.add(t.weight),e.add(t.bias));return e}function Vi(o){return o.desc.getByteSize()}function Qi(o){return[...o].sort().join(", ")}function ii(o,e=Tu){const t=e.filter(i=>{const u=Ki(i);return[...u].some(r=>!o.has(r))?!1:i.allowAdditionalTensors===!0||[...o.keys()].every(r=>u.has(r))});if(t.length===1)return t[0];throw t.length>1?new Error(`Ambiguous OIDN model topology: ${t.map(i=>i.id).join(", ")}`):new Error(`Unsupported OIDN model topology. TZA tensors: ${Qi([...o.keys()])}`)}function Zi(o,e,t){const i=o.get(e);if(!i)throw new Error(`Model ${t} is missing tensor ${e}`);if(i.data.byteLength!==Vi(i))throw new Error(`Tensor ${e} has ${i.data.byteLength} bytes, expected ${Vi(i)}`);return i}function Ji(o,e=ii(o)){if(e.schemaVersion!==1)throw new Error(`Unsupported model descriptor schema ${e.schemaVersion}`);const t=Ki(e);if(!e.allowAdditionalTensors){const l=[...o.keys()].filter(c=>!t.has(c));if(l.length>0)throw new Error(`Model ${e.id} has unexpected tensors: ${Qi(l)}`)}const i=new Map,u=new Map,r=new Map,n=new Set([e.input]);let s,a;const p=(l,c)=>{const h=i.get(l);if(h===void 0)throw new Error(`Model ${e.id} node ${c} reads unknown or forward value ${l}`);return h};for(const l of e.nodes){if(n.has(l.id))throw new Error(`Model ${e.id} produces duplicate value ${l.id}`);if(l.op==="conv2d"){const c=Zi(o,l.weight,e.id),h=Zi(o,l.bias,e.id),g=c.desc.dims;if(c.desc.layout!=="oihw"||g.length!==4)throw new Error(`Tensor ${l.weight} must use OIHW layout`);if(g[2]!==3||g[3]!==3)throw new Error(`Tensor ${l.weight} must use a 3x3 kernel`);if(h.desc.layout!=="x"||h.desc.dims.length!==1)throw new Error(`Tensor ${l.bias} must be a one-dimensional bias`);if(h.desc.dims[0]!==g[0])throw new Error(`Tensor ${l.bias} has ${h.desc.dims[0]} channels, expected ${g[0]}`);if(c.desc.dataType!==h.desc.dataType)throw new Error(`Weight and bias dtype differ for ${l.id}`);if(a&&a!==c.desc.dataType)throw new Error(`Mixed tensor dtypes are not supported by model ${e.id}`);a=c.desc.dataType,l.input===e.input&&s===void 0&&(s=g[1],i.set(e.input,s));const f=p(l.input,l.id);if(f!==g[1])throw new Error(`Tensor ${l.weight} expects ${g[1]} input channels, but ${l.input} provides ${f}`);i.set(l.id,g[0]),u.set(l.id,{weight:c,bias:h,inputChannels:g[1],outputChannels:g[0],kernelHeight:g[2],kernelWidth:g[3]}),r.set(l.id,{inputChannels:g[1],outputChannels:g[0]})}else if(l.op==="concat"){if(l.inputs.length<2)throw new Error(`Concat ${l.id} requires at least two inputs`);const c=l.inputs.reduce((h,g)=>h+p(g,l.id),0);i.set(l.id,c)}else i.set(l.id,p(l.input,l.id));n.add(l.id)}if(s===void 0||a===void 0)throw new Error(`Model ${e.id} has no convolution reading its input`);const d=i.get(e.output);if(d===void 0)throw new Error(`Model ${e.id} output ${e.output} is not produced`);if(d!==3)throw new Error(`Model ${e.id} must produce 3 channels, got ${d}`);return{spec:e,inputChannels:s,outputChannels:d,tensorDataType:a,channelsByValue:i,convChannels:r,convTensors:u}}function Eu(o){return o.op==="concat"?o.inputs:[o.input]}function zu(o){const e=new Map;for(const t of o.nodes)for(const i of Eu(t)){const u=e.get(i)??[];u.push(t),e.set(i,u)}return e}function oi(o,e,t){const i=o.get(e);if(!(i===void 0||i.length!==1||i[0].op!==t))return i[0]}function kt(o,e={}){var t;const i=o.spec,u=zu(i),r=new Map(i.nodes.map(l=>[l.id,l])),n=new Set,s=new Map;let a=0,p=0;if(e.fuseConvPool!==!1)for(const l of i.nodes){if(l.op!=="conv2d"||l.activation!=="relu")continue;const c=oi(u,l.id,"maxPool2d");!c||c.op!=="maxPool2d"||c.size!==2||c.stride!==2||e.fuseConvPoolLayers&&!e.fuseConvPoolLayers.has(l.id)||(n.add(l.id),s.set(c.id,{op:"fusedConvReluMaxPool2d",id:c.id,input:l.input,conv:l,pool:c}),a++)}if(e.fuseUpsampleConcatConv!==!1)for(const l of i.nodes){if(l.op!=="conv2d")continue;const c=r.get(l.input);if(c?.op!=="concat"||c.inputs.length!==2||((t=oi(u,c.id,"conv2d"))==null?void 0:t.id)!==l.id)continue;const h=o.channelsByValue.get(c.inputs[0]);if(h===void 0||h%4!==0)continue;const g=c.inputs.map(f=>{var $;const x=r.get(f);return x?.op==="upsample2d"&&x.scale===2&&x.mode==="nearest"&&(($=oi(u,x.id,"concat"))==null?void 0:$.id)===c.id?{value:x.input,upsample:x}:{value:f}});if(g.filter(f=>f.upsample).length===1){n.add(c.id);for(const f of c.inputs){const $=r.get(f);$?.op==="upsample2d"&&n.add($.id)}s.set(l.id,{op:"fusedUpsampleConcatConv2d",id:l.id,inputs:g,conv:l}),p++}}const d=[];for(const l of i.nodes){const c=s.get(l.id);c?d.push(c):n.has(l.id)||d.push(l)}return{spec:i,nodes:d,fusions:{convPool:a,upsampleConcatConv:p}}}function Wu(o){return o.op==="concat"?o.inputs:o.op==="fusedUpsampleConcatConv2d"?o.inputs.map(e=>e.value):[o.input]}function eo(o,e){return o.width===e.width&&o.height===e.height}function to(o,e,t,i){if(!Number.isInteger(e)||e<=0||!Number.isInteger(t)||t<=0)throw new Error(`Invalid model input size ${e}x${t}`);const u=kt(o,i),r={width:e,height:t,channels:o.inputChannels},n=new Map([[o.spec.input,r]]),s=[],a=(l,c)=>{const h=n.get(l);if(!h)throw new Error(`Planned node ${c} reads missing value ${l}`);return h};for(const l of u.nodes){let c;if(l.op==="conv2d"){const h=a(l.input,l.id);c={width:h.width,height:h.height,channels:o.convChannels.get(l.id).outputChannels}}else if(l.op==="maxPool2d"){const h=a(l.input,l.id);c={width:Math.ceil(h.width/2),height:Math.ceil(h.height/2),channels:h.channels}}else if(l.op==="upsample2d"){const h=a(l.input,l.id);c={width:h.width*2,height:h.height*2,channels:h.channels}}else if(l.op==="concat"){const h=l.inputs.map(g=>a(g,l.id));if(h.some(g=>!eo(g,h[0])))throw new Error(`Concat ${l.id} has mismatched spatial shapes`);c={width:h[0].width,height:h[0].height,channels:h.reduce((g,f)=>g+f.channels,0)}}else if(l.op==="fusedConvReluMaxPool2d"){const h=a(l.input,l.id);c={width:Math.ceil(h.width/2),height:Math.ceil(h.height/2),channels:o.convChannels.get(l.conv.id).outputChannels}}else{const h=l.inputs.map(g=>{const f=a(g.value,l.id);return g.upsample?{...f,width:f.width*2,height:f.height*2}:f});if(h.some(g=>!eo(g,h[0])))throw new Error(`Fused decoder ${l.id} has mismatched spatial shapes`);c={width:h[0].width,height:h[0].height,channels:o.convChannels.get(l.conv.id).outputChannels}}n.set(l.id,c),s.push(c)}const p=new Map;u.nodes.forEach((l,c)=>{for(const h of Wu(l))p.set(h,c)}),p.set(o.spec.output,u.nodes.length);const d=u.nodes.map((l,c)=>({node:l,outputShape:s[c],lastUse:p.get(l.id)??c}));return{...u,inputShape:r,valueShapes:n,plannedNodes:d}}const ne={MAP_READ:1,MAP_WRITE:2,COPY_SRC:4,COPY_DST:8,INDEX:16,VERTEX:32,UNIFORM:64,STORAGE:128,INDIRECT:256,QUERY_RESOLVE:512},io={READ:1,WRITE:2},be=8,Ae=be+2,oo=9;function uo(o,e,t=!1){const i=o==="fp16"?2:4,u=Ae*Ae*e,r=t?oo*e*4:0;return(u+r)*4*i}function Ou(o){return o==="fp16"?"vec4<f16>":"vec4<f32>"}function Du(o){return o==="fp16"?`enable f16;
`:""}function Au(o,e,t){const i=u=>`${t}[weightBase + ${u}u]`;return o==="fp16"?`
        let inputValue = vec4<f16>(${e});
        var partial = vec4<f16>(0.0h);
        partial = fma(${i(0)}, vec4<f16>(inputValue.x), partial);
        partial = fma(${i(1)}, vec4<f16>(inputValue.y), partial);
        partial = fma(${i(2)}, vec4<f16>(inputValue.z), partial);
        partial = fma(${i(3)}, vec4<f16>(inputValue.w), partial);
        acc += vec4<f32>(partial);
`:`
        let inputValue = vec4<f32>(${e});
        acc = fma(vec4<f32>(${i(0)}), vec4<f32>(inputValue.x), acc);
        acc = fma(vec4<f32>(${i(1)}), vec4<f32>(inputValue.y), acc);
        acc = fma(vec4<f32>(${i(2)}), vec4<f32>(inputValue.z), acc);
        acc = fma(vec4<f32>(${i(3)}), vec4<f32>(inputValue.w), acc);
`}function Uu(o,e,t,i=!1){if(!Number.isInteger(t)||t<1)throw new Error(`Final RGB shader requires positive input blocks, got ${t}`);const u=Ou(o),r="vec4<f32>",n=Ae*Ae*t,s=oo*t*4,a=e==="relu"?"max(acc, vec4<f32>(0.0))":"acc",p=Au(o,"inputTile[patchBase + inputBlock]",i?"weightTile":"weights");return`${Du(o)}
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}

@group(0) @binding(0) var<storage, read> inputData: array<${u}>;
@group(0) @binding(1) var<storage, read> weights: array<${u}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${r}>;
@group(0) @binding(4) var<uniform> params: Params;

var<workgroup> inputTile: array<${u}, ${n}>;
${i?`var<workgroup> weightTile: array<${u}, ${s}>;`:""}

@compute @workgroup_size(${be}, ${be}, 1)
fn main(
  @builtin(local_invocation_id) localId: vec3<u32>,
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(workgroup_id) workgroupId: vec3<u32>
) {
  let localLinear = localId.y * ${be}u + localId.x;
  for (
    var loadIndex = localLinear;
    loadIndex < ${n}u;
    loadIndex += ${be*be}u
  ) {
    let tilePixel = loadIndex / ${t}u;
    let inputBlock = loadIndex % ${t}u;
    let tileX = tilePixel % ${Ae}u;
    let tileY = tilePixel / ${Ae}u;
    let inputX = i32(workgroupId.x * ${be}u + tileX) - 1;
    let inputY = i32(workgroupId.y * ${be}u + tileY) - 1;
    var value = ${u}(0.0);
    if (
      inputX >= 0 && inputX < i32(params.inputWidth) &&
      inputY >= 0 && inputY < i32(params.inputHeight)
    ) {
      let inputIndex =
        (u32(inputY) * params.inputWidth + u32(inputX)) *
        ${t}u + inputBlock;
      value = inputData[inputIndex];
    }
    inputTile[loadIndex] = value;
  }

${i?`  for (
    var loadIndex = localLinear;
    loadIndex < ${s}u;
    loadIndex += ${be*be}u
  ) {
    weightTile[loadIndex] = weights[loadIndex];
  }

`:""}  // Out-of-range invocations must reach this barrier before returning.
  workgroupBarrier();

  let outputInBounds =
    gid.x < params.outputWidth &&
    gid.y < params.outputHeight &&
    gid.z < params.outputBlocks;
  if (!outputInBounds) {
    return;
  }

  var acc = bias[gid.z];
  for (var ky = 0u; ky < 3u; ky++) {
    let inputY = i32(gid.y) + i32(ky) - 1;
    if (inputY < 0 || inputY >= i32(params.inputHeight)) {
      continue;
    }
    for (var kx = 0u; kx < 3u; kx++) {
      let inputX = i32(gid.x) + i32(kx) - 1;
      if (inputX < 0 || inputX >= i32(params.inputWidth)) {
        continue;
      }
      let patchBase =
        ((localId.y + ky) * ${Ae}u + localId.x + kx) *
        ${t}u;
      for (var inputBlock = 0u; inputBlock < ${t}u; inputBlock++) {
        let weightBase =
          ((ky * 3u + kx) * ${t}u + inputBlock) * 4u;
        ${p}
      }
    }
  }

  let outputIndex =
    (gid.y * params.outputWidth + gid.x) * 1u + gid.z;
  outputData[outputIndex] = ${a};
}
`}class ro{constructor(){y(this,"_stats",new Map)}track(e,t){let i=this._stats.get(e);return i||(i={created:0,destroyed:0,live:0,peakLive:0,resources:new Set},this._stats.set(e,i)),i.resources.has(t)||(i.resources.add(t),i.created++,i.live++,i.peakLive=Math.max(i.peakLive,i.live)),t}release(e,t,i){if(!t)return!1;const u=this._stats.get(e);if(!(u!=null&&u.resources.delete(t)))return!1;try{i()}finally{u.destroyed++,u.live--}return!0}snapshot(e=0){let t=0,i=0,u=0,r=0;const n={};for(const[s,a]of this._stats){const p={created:a.created,destroyed:a.destroyed,live:a.live,peakLive:a.peakLive};n[s]=p,t+=p.live,i+=p.created,u+=p.destroyed,r+=p.peakLive}return{live:t,created:i,destroyed:u,peakLive:r,pending:e,byKind:n}}}const no=new WeakMap;function Xu(o){let e=no.get(o);return e||(e=new Map,no.set(o,e)),e}const J=8,st=8,R=8,he=R+2,me=16,ce=8,Ue=me+2,lt=st,pt=8,ui=pt/2;function ri(o,e){return Ue*(e+2)*(o+1)*8}function fe(o){const[e,t]=o.workgroupSize;return{workgroupX:e,workgroupY:t,rowsPerThread:o.rowsPerThread,tileM:t*o.rowsPerThread,tileNBlocks:e,tileKBlocks:st}}function Pe(o){const e=fe(o),t=o.sharedLayout==="padded"||o.sharedLayout==="padded-input",i=o.sharedLayout==="padded"||o.sharedLayout==="padded-weights";return{input:e.tileM*e.tileKBlocks+(t?e.workgroupY:0),weights:e.tileKBlocks*e.tileNBlocks*(i?5:4)}}function Re(o,e){return e.sharedLayout==="padded"||e.sharedLayout==="padded-input"?`(${o}) + (${o}) / ${e.rowsPerThread*st}u`:o}function ni(o,e){return e.sharedLayout==="padded"||e.sharedLayout==="padded-weights"?`(${o}) + (${o}) / 4u`:o}function ai(o,e){return Math.ceil(o/e)*e}function z(o){return Math.ceil(o/4)}function Lu(o,e){return o.width*o.height*z(o.channels)*4*e}let ct;function ao(o){const e=o&32768?-1:1,t=o>>>10&31,i=o&1023;return t===0?e*i*2**-24:t===31?i===0?e*(1/0):NaN:e*(1+i/1024)*2**(t-15)}const so=new DataView(new ArrayBuffer(4));function lo(o){so.setFloat32(0,o);const e=so.getUint32(0),t=e>>>16&32768,i=e>>>23&255,u=e&8388607;if(i===255)return t|31744|(u?512:0);const r=i-127+15;if(r>=31)return t|31744;if(r<=0){if(r<-10)return t;const a=u|8388608,p=14-r,d=a>>>p,l=a&(1<<p)-1,c=1<<p-1,h=l>c||l===c&&d&1?d+1:d;return t|h}const n=r<<10|u>>>13,s=u&8191;return t|(s>4096||s===4096&&n&1?n+1:n)}function Nu(){if(!ct){ct=new Float32Array(65536);for(let o=0;o<ct.length;o++)ct[o]=ao(o)}return ct}function Bt(o){if(o.desc.dataType==="Float32")return new Float32Array(o.data.buffer,o.data.byteOffset,o.data.byteLength/4);const e=new Uint16Array(o.data.buffer,o.data.byteOffset,o.data.byteLength/2),t=new Float32Array(e.length);if(e.length<4096)for(let i=0;i<e.length;i++)t[i]=ao(e[i]);else{const i=Nu();for(let u=0;u<e.length;u++)t[u]=i[e[u]]}return t}function dt(o,e,t,i){const u=ai(t.byteLength,4),r=o.createBuffer({label:e,size:u,usage:i,mappedAtCreation:!0});return new Uint8Array(r.getMappedRange()).set(t),r.unmap(),r}function po(o,e,t){const i=new Uint32Array(ai(t.length,4));return i.set(t),dt(o,e,new Uint8Array(i.buffer,i.byteOffset,i.byteLength),ne.UNIFORM)}function Yu(o,e,t,i,u){const r=z(t.inputChannels),n=z(t.outputChannels),s=n*t.kernelHeight*t.kernelWidth*r*4*4,a=i==="fp16"&&t.weight.desc.dataType==="Float16",p=i==="fp16"?new Uint16Array(s):void 0,d=p?void 0:new Float32Array(s),l=a?new Uint16Array(t.weight.data.buffer,t.weight.data.byteOffset,t.weight.data.byteLength/2):void 0,c=l?void 0:Bt(t.weight);for(let f=0;f<n;f++)for(let $=0;$<t.kernelHeight;$++)for(let x=0;x<t.kernelWidth;x++)for(let w=0;w<r;w++)for(let m=0;m<4;m++){const k=f*4+m;for(let b=0;b<4;b++){const _=w*4+b,v=(u==="k-major"?((($*t.kernelWidth+x)*r+w)*n+f)*16:(((f*t.kernelHeight+$)*t.kernelWidth+x)*r+w)*16)+b*4+m;if(k<t.outputChannels&&_<t.inputChannels){const B=((k*t.inputChannels+_)*t.kernelHeight+$)*t.kernelWidth+x;p?p[v]=l?l[B]:lo(c[B]):d[v]=c[B]}}}const h=new Float32Array(n*4);h.set(Bt(t.bias));const g=dt(o,`oidn/${e}/weights/${i}/${u}`,p?new Uint8Array(p.buffer):new Uint8Array(d.buffer),ne.STORAGE);try{return{weights:g,weightLayout:u,bias:dt(o,`oidn/${e}/bias`,new Uint8Array(h.buffer),ne.STORAGE)}}catch(f){throw g.destroy(),f}}function L(o){return o==="fp16"?"vec4<f16>":"vec4<f32>"}function $e(o){return o==="fp16"?`enable f16;
`:""}function se(o,e){return e==="fp16"?`vec4<f16>(${o})`:o}function ge(o,e){return e==="relu"?`max(${o}, vec4<f32>(0.0))`:o}function ht(o,e,t){return t==="fp32"?`
let inputValue = vec4<f32>(${o});
let weightBase = ${e};
acc = fma(vec4<f32>(weights[weightBase]), vec4<f32>(inputValue.x), acc);
acc = fma(vec4<f32>(weights[weightBase + 1u]), vec4<f32>(inputValue.y), acc);
acc = fma(vec4<f32>(weights[weightBase + 2u]), vec4<f32>(inputValue.z), acc);
acc = fma(vec4<f32>(weights[weightBase + 3u]), vec4<f32>(inputValue.w), acc);
`:`
let inputValue = vec4<f16>(${o});
let weightBase = ${e};
var partial = vec4<f16>(0.0h);
partial = fma(weights[weightBase], vec4<f16>(inputValue.x), partial);
partial = fma(weights[weightBase + 1u], vec4<f16>(inputValue.y), partial);
partial = fma(weights[weightBase + 2u], vec4<f16>(inputValue.z), partial);
partial = fma(weights[weightBase + 3u], vec4<f16>(inputValue.w), partial);
acc += vec4<f32>(partial);
`}function Fu(o,e,t){const i=t==="fp16"?"vec4<f16>":"vec4<f32>",u=t==="fp16"?`var partial = vec4<f16>(0.0h);
partial = fma(subgroupBroadcast(weights[weightBase], 0u), ${i}(inputValue.x), partial);
partial = fma(subgroupBroadcast(weights[weightBase + 1u], 0u), ${i}(inputValue.y), partial);
partial = fma(subgroupBroadcast(weights[weightBase + 2u], 0u), ${i}(inputValue.z), partial);
partial = fma(subgroupBroadcast(weights[weightBase + 3u], 0u), ${i}(inputValue.w), partial);
acc += vec4<f32>(partial);`:`acc = fma(subgroupBroadcast(weights[weightBase], 0u), vec4<f32>(inputValue.x), acc);
acc = fma(subgroupBroadcast(weights[weightBase + 1u], 0u), vec4<f32>(inputValue.y), acc);
acc = fma(subgroupBroadcast(weights[weightBase + 2u], 0u), vec4<f32>(inputValue.z), acc);
acc = fma(subgroupBroadcast(weights[weightBase + 3u], 0u), vec4<f32>(inputValue.w), acc);`;return`
let inputValue = ${i}(${o});
let weightBase = ${e};
${u}
`}function qe(o,e,t){return o==="fp16"&&(e.loadMode==="packed-all"||t&&e.loadMode==="packed-weights")}function Xe(o,e){return e?`bitcast<vec4<f16>>(${o})`:o}function si(o,e){const{rowsPerThread:t,tileNBlocks:i,tileKBlocks:u}=fe(e);if(!e.unrollRows||e.accumulationOrder==="row-major")return Hu(o,e);const r=`(tileK * ${i}u + localId.x) * ${e.sharedLayout==="padded"||e.sharedLayout==="padded-weights"?5:4}u`,n=Array.from({length:t},(a,p)=>p),s=L(o);return`
    ${o==="fp16"?n.map(a=>`var partial${a} = vec4<f16>(0.0h);`).join(`
    `):""}
    for (var tileK = 0u; tileK < ${u}u; tileK++) {
      let weightBase = ${r};
      let w0 = weightTile[weightBase];
      let w1 = weightTile[weightBase + 1u];
      let w2 = weightTile[weightBase + 2u];
      let w3 = weightTile[weightBase + 3u];
      ${n.map(a=>{const p=Re(`(localId.y * ${t}u + ${a}u) * ${u}u + tileK`,e),d=o==="fp16"?`partial${a}`:`acc[${a}]`;return`let v${a} = inputTile[${p}];
      `+["x","y","z","w"].map((l,c)=>`${d} = fma(w${c}, ${s}(v${a}.${l}), ${d});`).join(`
      `)}).join(`
      `)}
    }
    ${o==="fp16"?n.map(a=>`acc[${a}] += vec4<f32>(partial${a});`).join(`
    `):""}
`}function Hu(o,e){const{rowsPerThread:t,tileNBlocks:i,tileKBlocks:u}=fe(e),r=Re(`tileSpatial * ${u}u + tileK`,e),n=`(tileK * ${i}u + localId.x) * ${e.sharedLayout==="padded"||e.sharedLayout==="padded-weights"?5:4}u`;if(e.accumulationOrder==="row-major"){const s=L(o),a=o==="fp16"?"partial":"acc[row]";return`
    for (var row = 0u; row < ${t}u; row++) {
      ${o==="fp16"?"var partial = vec4<f16>(0.0h);":""}
      let tileSpatial = localId.y * ${t}u + row;
      for (var tileK = 0u; tileK < ${u}u; tileK++) {
        let weightBase = ${n};
        let inputValue = inputTile[${r}];
        ${a} = fma(weightTile[weightBase], ${s}(inputValue.x), ${a});
        ${a} = fma(weightTile[weightBase + 1u], ${s}(inputValue.y), ${a});
        ${a} = fma(weightTile[weightBase + 2u], ${s}(inputValue.z), ${a});
        ${a} = fma(weightTile[weightBase + 3u], ${s}(inputValue.w), ${a});
      }
      ${o==="fp16"?"acc[row] += vec4<f32>(partial);":""}
    }
`}return o==="fp16"?`
    var partial: array<vec4<f16>, ${t}>;
    for (var row = 0u; row < ${t}u; row++) {
      partial[row] = vec4<f16>(0.0h);
    }
    for (var tileK = 0u; tileK < ${u}u; tileK++) {
      let weightBase =
        ${n};
      for (var row = 0u; row < ${t}u; row++) {
        let tileSpatial =
          localId.y * ${t}u + row;
        let inputValue =
          inputTile[${r}];
        partial[row] = fma(
          weightTile[weightBase],
          vec4<f16>(inputValue.x),
          partial[row]
        );
        partial[row] = fma(
          weightTile[weightBase + 1u],
          vec4<f16>(inputValue.y),
          partial[row]
        );
        partial[row] = fma(
          weightTile[weightBase + 2u],
          vec4<f16>(inputValue.z),
          partial[row]
        );
        partial[row] = fma(
          weightTile[weightBase + 3u],
          vec4<f16>(inputValue.w),
          partial[row]
        );
      }
    }
    for (var row = 0u; row < ${t}u; row++) {
      acc[row] += vec4<f32>(partial[row]);
    }
`:`
    for (var tileK = 0u; tileK < ${u}u; tileK++) {
      let weightBase =
        ${n};
      for (var row = 0u; row < ${t}u; row++) {
        let tileSpatial =
          localId.y * ${t}u + row;
        let inputValue =
          inputTile[${r}];
        acc[row] = fma(
          weightTile[weightBase],
          vec4<f32>(inputValue.x),
          acc[row]
        );
        acc[row] = fma(
          weightTile[weightBase + 1u],
          vec4<f32>(inputValue.y),
          acc[row]
        );
        acc[row] = fma(
          weightTile[weightBase + 2u],
          vec4<f32>(inputValue.z),
          acc[row]
        );
        acc[row] = fma(
          weightTile[weightBase + 3u],
          vec4<f32>(inputValue.w),
          acc[row]
        );
      }
    }
`}function ju(o,e,t,i,u){const r=L(o),n=L(o),s=L(e),a=se(ge("acc",t),e);return`${$e(o)}
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}

@group(0) @binding(0) var<storage, read> inputData: array<${r}>;
@group(0) @binding(1) var<storage, read> weights: array<${n}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${s}>;
@group(0) @binding(4) var<uniform> params: Params;

@compute @workgroup_size(${J}, ${J}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.outputWidth || gid.y >= params.outputHeight || gid.z >= ${u}u) {
    return;
  }
  var acc = bias[gid.z];
  for (var ky = 0u; ky < 3u; ky++) {
    let inputY = i32(gid.y) + i32(ky) - 1;
    if (inputY < 0 || inputY >= i32(params.inputHeight)) { continue; }
    for (var kx = 0u; kx < 3u; kx++) {
      let inputX = i32(gid.x) + i32(kx) - 1;
      if (inputX < 0 || inputX >= i32(params.inputWidth)) { continue; }
      let pixelBase = (u32(inputY) * params.inputWidth + u32(inputX)) * ${i}u;
      for (var inputBlock = 0u; inputBlock < ${i}u; inputBlock++) {
        ${ht("inputData[pixelBase + inputBlock]",`((((gid.z * 3u + ky) * 3u + kx) * ${i}u + inputBlock) * 4u)`,o)}
      }
    }
  }
  let outputIndex = (gid.y * params.outputWidth + gid.x) * ${u}u + gid.z;
  outputData[outputIndex] = ${a};
}
`}function Gu(o,e,t,i,u){const r=L(o),n=L(o),s=L(e),a=se(ge("acc",t),e);return`${$e(o)}
enable subgroups;
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, read> inputData: array<${r}>;
@group(0) @binding(1) var<storage, read> weights: array<${n}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${s}>;
@group(0) @binding(4) var<uniform> params: Params;

@compute @workgroup_size(${J}, ${J}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let outputInBounds =
    gid.x < params.outputWidth && gid.y < params.outputHeight;
  var acc = bias[gid.z];
  for (var ky = 0u; ky < 3u; ky++) {
    let inputY = i32(gid.y) + i32(ky) - 1;
    let clampedY = u32(clamp(inputY, 0, i32(params.inputHeight) - 1));
    for (var kx = 0u; kx < 3u; kx++) {
      let inputX = i32(gid.x) + i32(kx) - 1;
      let clampedX = u32(clamp(inputX, 0, i32(params.inputWidth) - 1));
      let inputInBounds =
        outputInBounds && inputX >= 0 && inputY >= 0 &&
        inputX < i32(params.inputWidth) && inputY < i32(params.inputHeight);
      let pixelBase =
        (clampedY * params.inputWidth + clampedX) * ${i}u;
      for (var inputBlock = 0u; inputBlock < ${i}u; inputBlock++) {
        ${Fu(`select(${r}(0.0), inputData[pixelBase + inputBlock], inputInBounds)`,`((((gid.z * 3u + ky) * 3u + kx) * ${i}u + inputBlock) * 4u)`,o)}
      }
    }
  }
  if (outputInBounds) {
    let outputIndex =
      (gid.y * params.outputWidth + gid.x) * ${u}u + gid.z;
    outputData[outputIndex] = ${a};
  }
}
`}function Ru(o,e,t,i,u){const r=L(o),n=L(e),s=se(ge("acc",t),e),a=he*he*i,p=R*R;return`${$e(o)}
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, read> inputData: array<${r}>;
@group(0) @binding(1) var<storage, read> weights: array<${r}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${n}>;
@group(0) @binding(4) var<uniform> params: Params;

var<workgroup> inputPatch: array<${r}, ${a}>;

@compute @workgroup_size(${R}, ${R}, 1)
fn main(
  @builtin(local_invocation_id) localId: vec3<u32>,
  @builtin(workgroup_id) workgroupId: vec3<u32>
) {
  let localLinear =
    localId.y * ${R}u + localId.x;
  for (
    var loadIndex = localLinear;
    loadIndex < ${a}u;
    loadIndex += ${p}u
  ) {
    let patchPixel = loadIndex / ${i}u;
    let inputBlock = loadIndex % ${i}u;
    let patchX = patchPixel % ${he}u;
    let patchY = patchPixel / ${he}u;
    let inputX =
      i32(workgroupId.x * ${R}u + patchX) - 1;
    let inputY =
      i32(workgroupId.y * ${R}u + patchY) - 1;
    var value = ${r}(0.0);
    if (
      inputX >= 0 && inputX < i32(params.inputWidth) &&
      inputY >= 0 && inputY < i32(params.inputHeight)
    ) {
      let inputIndex =
        (u32(inputY) * params.inputWidth + u32(inputX)) *
        ${i}u + inputBlock;
      value = inputData[inputIndex];
    }
    inputPatch[loadIndex] = value;
  }
  workgroupBarrier();

  let outputX =
    workgroupId.x * ${R}u + localId.x;
  let outputY =
    workgroupId.y * ${R}u + localId.y;
  let outputBlock = workgroupId.z;
  if (
    outputX >= params.outputWidth || outputY >= params.outputHeight ||
    outputBlock >= ${u}u
  ) {
    return;
  }

  var acc = bias[outputBlock];
  for (var ky = 0u; ky < 3u; ky++) {
    for (var kx = 0u; kx < 3u; kx++) {
      let patchBase =
        ((localId.y + ky) * ${he}u + localId.x + kx) *
        ${i}u;
      for (var inputBlock = 0u; inputBlock < ${i}u; inputBlock++) {
        ${ht("inputPatch[patchBase + inputBlock]",`((((outputBlock * 3u + ky) * 3u + kx) * ${i}u + inputBlock) * 4u)`,o)}
      }
    }
  }
  let outputIndex =
    (outputY * params.outputWidth + outputX) * ${u}u + outputBlock;
  outputData[outputIndex] = ${s};
}
`}function qu(o,e,t){const i=pt,u=ui,r=me*t/4*u,n=Ue*(t+2),s=o+1,a=o/lt,p=[0,1,2,3],d=[0,1],l=["x","y","z","w"],c=d.flatMap(w=>p.map(m=>`var acc${w}${m} = bias[outputBlock + ${w}u];`)).join(`
  `),h=d.flatMap(w=>p.map(m=>`var partial${w}${m} = vec4<f16>(0.0h);`)).join(`
      `),g=p.map(w=>`let v${w} = halo[patchBase + ${(w%2+Math.floor(w/2)*Ue)*s}u];`).join(`
        `),f=d.map(w=>`let weightBase${w} = ((outputBlock + ${w}u) * ${9*o}u + tap * ${o}u + chunk * ${lt}u + b) * 4u;
        `+l.map((m,k)=>`let w${w}${k} = weights[weightBase${w} + ${k}u];
        `+p.map(b=>`partial${w}${b} = fma(w${w}${k}, vec4<f16>(v${b}.${m}), partial${w}${b});`).join(`
        `)).join(`
        `)).join(`
        `),$=d.flatMap(w=>p.map(m=>`acc${w}${m} += vec4f(partial${w}${m});`)).join(`
      `),x=e?`
  let position = origin / 2u;
  if (position.x < params.outputWidth && position.y < params.outputHeight) {
    let index = (position.y * params.outputWidth + position.x) * ${i}u + outputBlock;
    let right = origin.x + 1u < params.inputWidth;
    let bottom = origin.y + 1u < params.inputHeight;
    ${d.map(w=>`outputData[index + ${w}u] = vec4<f16>(max(max(max(acc${w}0, vec4f(0.0)),
      select(vec4f(0.0), acc${w}1, right)), max(select(vec4f(0.0), acc${w}2, bottom),
      select(vec4f(0.0), acc${w}3, right && bottom))));`).join(`
    `)}
  }`:p.map(w=>`
  let position${w} = origin + vec2u(${w%2}u, ${Math.floor(w/2)}u);
  if (position${w}.x < params.outputWidth && position${w}.y < params.outputHeight) {
    let index = (position${w}.y * params.outputWidth + position${w}.x) * ${i}u + outputBlock;
    ${d.map(m=>`outputData[index + ${m}u] = vec4<f16>(max(acc${m}${w}, vec4f(0.0)));`).join(`
    `)}
  }`).join("");return`enable f16;
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
}
@group(0) @binding(0) var<storage, read> inputData: array<vec4<f16>>;
@group(0) @binding(1) var<storage, read> weights: array<vec4<f16>>;
@group(0) @binding(2) var<storage, read> bias: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> outputData: array<vec4<f16>>;
@group(0) @binding(4) var<uniform> params: Params;

var<workgroup> halo: array<vec4<f16>, ${n*s}>;

@compute @workgroup_size(${me/2}, ${t/2}, ${u})
fn main(
  @builtin(local_invocation_id) localId: vec3u,
  @builtin(local_invocation_index) localIndex: u32,
  @builtin(workgroup_id) groupId: vec3u,
) {
  let tile = groupId.xy * vec2u(${me}u, ${t}u);
  let localOrigin = localId.xy * 2u;
  let origin = tile + localOrigin;
  let outputBlock = localId.z * 2u;
  ${c}
  for (var i = localIndex; i < ${n*o}u; i += ${r}u) {
    let pixel = i / ${o}u;
    let channel = i % ${o}u;
    let xy = vec2i(tile + vec2u(pixel % ${Ue}u, pixel / ${Ue}u)) - vec2i(1);
    var value = vec4<f16>(0.0h);
    if (all(xy >= vec2i(0)) && xy.x < i32(params.inputWidth) && xy.y < i32(params.inputHeight)) {
      let offset = (u32(xy.y) * params.inputWidth + u32(xy.x)) * ${o}u;
      value = inputData[offset + channel];
    }
    halo[pixel * ${s}u + channel] = value;
  }
  workgroupBarrier();
  for (var tap = 0u; tap < 9u; tap++) {
    let tapPosition = localOrigin + vec2u(tap % 3u, tap / 3u);
    let patchStart = (tapPosition.y * ${Ue}u + tapPosition.x) * ${s}u;
    for (var chunk = 0u; chunk < ${a}u; chunk++) {
      ${h}
      for (var b = 0u; b < ${lt}u; b++) {
        let patchBase = patchStart + chunk * ${lt}u + b;
        ${g}
        ${f}
      }
      ${$}
    }
  }
  ${x}
}
`}function Ku(o,e){const t=pt,i=me/2+2,u=ce/2+2,r=Ue,n=ce+2,s=me*ce/4*ui,a=[0,1,2,3],p=[0,1],d=["x","y","z","w"],l=o+1,c=e+1,h=$=>{const x=$?i:r,w=$?u:n,m=$?e:o,k=$?c:l,b=$?"up":"skip",_=$?"upHalo":"skipHalo";return`
      for (var i = localIndex; i < ${x*w*m}u; i += ${s}u) {
        let pixel = i / ${m}u;
        let block = i % ${m}u;
        let xy = vec2i(tile${$?" / 2u":""} + vec2u(pixel % ${x}u, pixel / ${x}u)) - vec2i(1);
        var v = vec4<f16>(0.0h);
        if (all(xy >= vec2i(0)) && xy.x < i32(params.${b}Width) && xy.y < i32(params.${b}Height)) {
          v = ${b}Input[(u32(xy.y) * params.${b}Width + u32(xy.x)) * ${m}u + block];
        }
        ${_}[pixel * ${k}u + block] = v;
      }`},g=$=>{const x=$?e:o,w=($?4:9)*x,m=4*e*t*4,k=$?0:Qe*e*t*4,b=a.map(v=>{const B=v%2,C=Math.floor(v/2);return $?`let v${v} = upHalo[((localId.y + tap / 2u + ${C}u) * ${i}u + localId.x + tap % 2u + ${B}u) * ${c}u + channel];`:`let v${v} = skipHalo[((localId.y * 2u + tap / 3u + ${C}u) * ${r}u + localId.x * 2u + tap % 3u + ${B}u) * ${l}u + channel];`}).join(`
        `),_=p.map(v=>d.map((B,C)=>{const M=`weightBase${v}`,P=a.map(I=>{const S=$?`weights[${M} + ${C+I*m}u]`:`w${v}${C}`;return`partial${v}${I} = fma(${S}, vec4<f16>(v${I}.${B}), partial${v}${I});`}).join(`
        `);return $?P:`let w${v}${C} = weights[${M} + ${C}u];
        ${P}`}).join(`
        `)).join(`
        `);return`
      for (var kBase = 0u; kBase < ${w}u; kBase += ${st}u) {
        ${p.flatMap(v=>a.map(B=>`var partial${v}${B} = vec4<f16>(0.0h);`)).join(`
        `)}
        for (var k = kBase; k < min(kBase + ${st}u, ${w}u); k++) {
          let tap = k / ${x}u;
          let channel = k % ${x}u;
          ${b}
          let weightBase0 = (k * ${t}u + outputBlock) * 4u + ${k}u;
          let weightBase1 = weightBase0 + 4u;
          ${_}
        }
        ${p.flatMap(v=>a.map(B=>`acc${v}${B} += vec4f(partial${v}${B});`)).join(`
        `)}
      }`},f=a.map($=>`
    let p${$} = xy + vec2u(${$%2}u, ${Math.floor($/2)}u);
    if (p${$}.x < params.outputWidth && p${$}.y < params.outputHeight) {
      let dst = (p${$}.y * params.outputWidth + p${$}.x) * ${t}u + outputBlock;
      ${p.map(x=>`outData[dst + ${x}u] = vec4<f16>(max(acc${x}${$}, vec4f(0.0)));`).join(`
      `)}
    }`).join("");return`enable f16;
struct Params {
  outputWidth: u32, outputHeight: u32, outputBlocks: u32, inputBlocks: u32,
  upWidth: u32, upHeight: u32, skipWidth: u32, skipHeight: u32,
}
@group(0) @binding(0) var<storage, read> upInput: array<vec4<f16>>;
@group(0) @binding(1) var<storage, read> skipInput: array<vec4<f16>>;
@group(0) @binding(2) var<storage, read> weights: array<vec4<f16>>;
@group(0) @binding(3) var<storage, read> bias: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> outData: array<vec4<f16>>;
@group(0) @binding(5) var<uniform> params: Params;
var<workgroup> upHalo: array<vec4<f16>, ${i*u*c}>;
var<workgroup> skipHalo: array<vec4<f16>, ${r*n*l}>;
@compute @workgroup_size(${me/2}, ${ce/2}, ${t/2})
fn main(@builtin(local_invocation_id) localId: vec3u, @builtin(local_invocation_index) localIndex: u32,
        @builtin(workgroup_id) groupId: vec3u) {
  let tile = groupId.xy * vec2u(${me}u, ${ce}u);
  let xy = tile + localId.xy * 2u;
  let outputBlock = 2u * localId.z;
  ${h(!0)}
  ${h(!1)}
  workgroupBarrier();
  ${p.flatMap($=>a.map(x=>`var acc${$}${x} = bias[outputBlock + ${$}u];`)).join(`
  `)}
  ${g(!0)}
  ${g(!1)}
  ${f}
}`}function co(o,e,t,i){const{workgroupX:u,workgroupY:r,tileM:n,tileKBlocks:s}=fe(t),a=e?"params.outputWidth":"params.inputWidth",p=e?"params.outputHeight":"params.inputHeight",d=t.addressMode==="base-offset",l=i?i.blocks.map((h,g)=>`cachedBase${g}[load] = (${g===i.upsampled?"y / 2u":"y"} * params.source${g}Width + ${g===i.upsampled?"x / 2u":"x"}) * ${h}u;`).join(`
    `):`cachedBase0[load] = (y * params.inputWidth + x) * ${o}u;`,c=n*s/(u*r);return`
  ${d?`var cachedBase0: array<u32, ${c}>;
  ${i?`var cachedBase1: array<u32, ${c}>;`:""}`:`var cachedX: array<u32, ${c}>;
  var cachedY: array<u32, ${c}>;`}
  var cachedMask: array<u32, ${c}>;
  for (var load = 0u; load < ${c}u; load++) {
    let loadIndex = localLinear + load * ${u*r}u;
    let spatial = workgroupId.x * ${n}u + loadIndex / ${s}u;
    let x = spatial % params.outputWidth;
    let y = spatial / params.outputWidth;
    ${d?l:`cachedX[load] = x;
    cachedY[load] = y;`}
    let columns =
      select(0u, 0x049u, x > 0u && x - 1u < ${a}) |
      select(0u, 0x092u, x < ${a}) |
      select(0u, 0x124u, x + 1u < ${a});
    let rows =
      select(0u, 0x007u, y > 0u && y - 1u < ${p}) |
      select(0u, 0x038u, y < ${p}) |
      select(0u, 0x1c0u, y + 1u < ${p});
    cachedMask[load] = select(0u, columns & rows, spatial < spatialCount)${d&&i?" | ((x & 1u) << 9u) | ((y & 1u) << 10u)":""};
  }
  var channelBlock = (localLinear % ${s}u) % ${o}u;
  var filterPosition = (localLinear % ${s}u) / ${o}u;
`}function ho(o,e){const{tileKBlocks:t}=fe(e);return`
    channelBlock += ${t%o}u;
    let carry = channelBlock >= ${o}u;
    channelBlock -= select(0u, ${o}u, carry);
    filterPosition += ${Math.floor(t/o)}u + select(0u, 1u, carry);
`}function It(o,e,t){const{workgroupX:i,workgroupY:u,tileM:r,tileKBlocks:n}=fe(t);return`
    let inputBlock = channelBlock;
    let kernelY = filterPosition / 3u;
    let kernelX = filterPosition % 3u;
    for (var load = 0u; load < ${r*n/(i*u)}u; load++) {
      let loadIndex = localLinear + load * ${i*u}u;
      var value = ${o}(0.0);
      if (filterPosition < 9u && (cachedMask[load] & (1u << filterPosition)) != 0u) {
        ${t.addressMode==="base-offset"?"":`let inputX = i32(cachedX[load]) + i32(kernelX) - 1;
        let inputY = i32(cachedY[load]) + i32(kernelY) - 1;`}
        ${e}
      }
      inputTile[${Re("loadIndex",t)}] = value;
    }
`}function Vu(o,e,t,i,u,r){const{workgroupX:n,workgroupY:s,rowsPerThread:a,tileM:p,tileNBlocks:d,tileKBlocks:l}=fe(r),{addressMode:c,weightLayout:h}=r,g=L(o),f=L(e),$=qe(o,r,!1),x=qe(o,r,!0),w=$?"vec2<u32>":g,m=x?"vec2<u32>":g,k=se(ge("acc",t),e),b=n*s,_=p*l,v=l*d*4;return`${$e(o)}
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, read> inputData: array<${w}>;
@group(0) @binding(1) var<storage, read> weights: array<${m}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${f}>;
@group(0) @binding(4) var<uniform> params: Params;

var<workgroup> inputTile: array<${g}, ${Pe(r).input}>;
var<workgroup> weightTile: array<${g}, ${Pe(r).weights}>;

@compute @workgroup_size(${n}, ${s}, 1)
fn main(
  @builtin(local_invocation_id) localId: vec3<u32>,
  @builtin(workgroup_id) workgroupId: vec3<u32>
) {
  let spatialBase =
    workgroupId.x * ${p}u +
    localId.y * ${a}u;
  let outputBlock =
    workgroupId.y * ${d}u + localId.x;
  let spatialCount = params.outputWidth * params.outputHeight;
  var acc: array<vec4<f32>, ${a}>;
  if (outputBlock < ${u}u) {
    for (var row = 0u; row < ${a}u; row++) {
      acc[row] = bias[outputBlock];
    }
  }

  let localLinear =
    localId.y * ${n}u + localId.x;
  ${c!=="analytic"?co(i,!1,r):""}
  let totalK = ${i*9}u;
  for (var kBase = 0u; kBase < totalK; kBase += ${l}u) {
    ${c!=="analytic"?It(g,`
        ${c==="base-offset"?`let offset = (i32(kernelY) - 1) * i32(params.inputWidth) + i32(kernelX) - 1;
        let inputIndex = cachedBase0[load] + u32(offset * ${i}) + inputBlock;`:`let inputIndex = (u32(inputY) * params.inputWidth + u32(inputX)) *
          ${i}u + inputBlock;`}
        value = ${Xe("inputData[inputIndex]",$)};
    `,r):`
    for (
      var loadIndex = localLinear;
      loadIndex < ${_}u;
      loadIndex += ${b}u
    ) {
      let tileSpatial = loadIndex / ${l}u;
      let tileK = loadIndex % ${l}u;
      let inputSpatialIndex =
        workgroupId.x * ${p}u + tileSpatial;
      let kIndex = kBase + tileK;
      var value = ${g}(0.0);
      if (inputSpatialIndex < spatialCount && kIndex < totalK) {
        let outputY = inputSpatialIndex / params.outputWidth;
        let outputX = inputSpatialIndex % params.outputWidth;
        let inputBlock = kIndex % ${i}u;
        let kernelIndex = kIndex / ${i}u;
        let kernelY = kernelIndex / 3u;
        let kernelX = kernelIndex % 3u;
        let inputY = i32(outputY) + i32(kernelY) - 1;
        let inputX = i32(outputX) + i32(kernelX) - 1;
        if (
          inputY >= 0 && inputY < i32(params.inputHeight) &&
          inputX >= 0 && inputX < i32(params.inputWidth)
        ) {
          let inputIndex =
            (u32(inputY) * params.inputWidth + u32(inputX)) *
            ${i}u + inputBlock;
          value = ${Xe("inputData[inputIndex]",$)};
        }
      }
      inputTile[${Re("loadIndex",r)}] = value;
    }
    `}

    for (
      var loadIndex = localLinear;
      loadIndex < ${v}u;
      loadIndex += ${b}u
    ) {
      let tileK = loadIndex / ${d*4}u;
      let outputRemainder = loadIndex % ${d*4}u;
      let tileOutputBlock = outputRemainder / 4u;
      let outputLane = outputRemainder % 4u;
      let loadedOutputBlock =
        workgroupId.y * ${d}u + tileOutputBlock;
      let kIndex = kBase + tileK;
      var value = ${g}(0.0);
      if (loadedOutputBlock < ${u}u && kIndex < totalK) {
        ${h==="k-major"?`
        let weightIndex = (kIndex * ${u}u + loadedOutputBlock) * 4u + outputLane;
        `:c!=="analytic"?`
        let weightIndex = (loadedOutputBlock * ${i*9}u + kIndex) * 4u + outputLane;
        `:`
        let inputBlock = kIndex % ${i}u;
        let kernelIndex = kIndex / ${i}u;
        let kernelY = kernelIndex / 3u;
        let kernelX = kernelIndex % 3u;
        let weightIndex =
          ((((loadedOutputBlock * 3u + kernelY) * 3u + kernelX) *
            ${i}u + inputBlock) * 4u + outputLane);
        `}
        value = ${Xe("weights[weightIndex]",x)};
      }
      weightTile[${ni("loadIndex",r)}] = value;
    }

    workgroupBarrier();
    ${si(o,r)}
    workgroupBarrier();
    ${c!=="analytic"?ho(i,r):""}
  }

  if (outputBlock < ${u}u) {
    for (var row = 0u; row < ${a}u; row++) {
      let spatialIndex = spatialBase + row;
      if (spatialIndex < spatialCount) {
        let outputIndex = spatialIndex * ${u}u + outputBlock;
        outputData[outputIndex] = ${k.replaceAll("acc","acc[row]")};
      }
    }
  }
}
`}function Qu(o,e,t,i){const u=L(o),r=ge("acc",e);return`${$e(o)}
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, read> inputData: array<${u}>;
@group(0) @binding(1) var<storage, read> weights: array<${u}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${u}>;
@group(0) @binding(4) var<uniform> params: Params;

@compute @workgroup_size(${J}, ${J}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.outputWidth || gid.y >= params.outputHeight || gid.z >= ${i}u) {
    return;
  }
  var pooled = vec4<f32>(-3.402823466e+38);
  for (var py = 0u; py < 2u; py++) {
    let centerY = gid.y * 2u + py;
    if (centerY >= params.inputHeight) { continue; }
    for (var px = 0u; px < 2u; px++) {
      let centerX = gid.x * 2u + px;
      if (centerX >= params.inputWidth) { continue; }
      var acc = bias[gid.z];
      for (var ky = 0u; ky < 3u; ky++) {
        let inputY = i32(centerY) + i32(ky) - 1;
        if (inputY < 0 || inputY >= i32(params.inputHeight)) { continue; }
        for (var kx = 0u; kx < 3u; kx++) {
          let inputX = i32(centerX) + i32(kx) - 1;
          if (inputX < 0 || inputX >= i32(params.inputWidth)) { continue; }
          let pixelBase = (u32(inputY) * params.inputWidth + u32(inputX)) * ${t}u;
          for (var inputBlock = 0u; inputBlock < ${t}u; inputBlock++) {
            ${ht("inputData[pixelBase + inputBlock]",`((((gid.z * 3u + ky) * 3u + kx) * ${t}u + inputBlock) * 4u)`,o)}
          }
        }
      }
      pooled = max(pooled, ${r});
    }
  }
  let outputIndex = (gid.y * params.outputWidth + gid.x) * ${i}u + gid.z;
  outputData[outputIndex] = ${se("pooled",o)};
}
`}function Zu(o,e,t){const i=L(o);return`${$e(o)}
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, read> inputData: array<${i}>;
@group(0) @binding(1) var<storage, read_write> outputData: array<${i}>;
@group(0) @binding(2) var<uniform> params: Params;

@compute @workgroup_size(${J}, ${J}, 1)
fn main(
  @builtin(global_invocation_id) gid: vec3<u32>${t?`,
  @builtin(num_workgroups) groupCount: vec3<u32>`:""}
) {
  ${t?`let linearX = gid.x + gid.z * groupCount.x * ${J}u;
  let outputBlock = linearX % ${e}u;
  let outputX = linearX / ${e}u;`:`let outputBlock = gid.z;
  let outputX = gid.x;`}
  if (
    outputX >= params.outputWidth ||
    gid.y >= params.outputHeight ||
    outputBlock >= ${e}u
  ) {
    return;
  }
  var pooled = vec4<f32>(-3.402823466e+38);
  for (var py = 0u; py < 2u; py++) {
    let inputY = gid.y * 2u + py;
    if (inputY >= params.inputHeight) { continue; }
    for (var px = 0u; px < 2u; px++) {
      let inputX = outputX * 2u + px;
      if (inputX >= params.inputWidth) { continue; }
      let inputIndex =
        (inputY * params.inputWidth + inputX) * ${e}u + outputBlock;
      pooled = max(pooled, vec4<f32>(inputData[inputIndex]));
    }
  }
  let outputIndex =
    (gid.y * params.outputWidth + outputX) * ${e}u + outputBlock;
  outputData[outputIndex] = ${se("pooled",o)};
}
`}function Ju(o,e,t,i,u,r,n){const{workgroupX:s,workgroupY:a,rowsPerThread:p,tileM:d,tileNBlocks:l,tileKBlocks:c}=fe(n),{addressMode:h,weightLayout:g}=n,f=L(o),$=L(e),x=qe(o,n,!1),w=qe(o,n,!0),m=x?"vec2<u32>":f,k=w?"vec2<u32>":f,b=i[0]+i[1],_=se(ge("acc[row]",t),e),v=s*a,B=d*c,C=c*l*4,M=(P,I)=>`
          {
            let sourceBlock = ${I};
            ${h==="base-offset"?`let dx = ${P===u?"(i32((cachedMask[load] >> 9u) & 1u) + i32(kernelX) - 1) >> 1u":"i32(kernelX) - 1"};
            let dy = ${P===u?"(i32((cachedMask[load] >> 10u) & 1u) + i32(kernelY) - 1) >> 1u":"i32(kernelY) - 1"};
            let offset = (dy * i32(params.source${P}Width) + dx) * ${i[P]};
            let sourceIndex = cachedBase${P}[load] + u32(offset) + sourceBlock;`:`let sourceX = ${P===u?"u32(inputX) / 2u":"u32(inputX)"};
            let sourceY = ${P===u?"u32(inputY) / 2u":"u32(inputY)"};
            let sourceIndex =
              (sourceY * params.source${P}Width + sourceX) *
              ${i[P]}u + sourceBlock;`}
            value = ${Xe(`input${P}[sourceIndex]`,x)};
          }`;return`${$e(o)}
struct Params {
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
  inputBlocks: u32,
  source0Width: u32,
  source0Height: u32,
  source1Width: u32,
  source1Height: u32,
}
@group(0) @binding(0) var<storage, read> input0: array<${m}>;
@group(0) @binding(1) var<storage, read> input1: array<${m}>;
@group(0) @binding(2) var<storage, read> weights: array<${k}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${$}>;
@group(0) @binding(5) var<uniform> params: Params;

var<workgroup> inputTile: array<${f}, ${Pe(n).input}>;
var<workgroup> weightTile: array<${f}, ${Pe(n).weights}>;

@compute @workgroup_size(${s}, ${a}, 1)
fn main(
  @builtin(local_invocation_id) localId: vec3<u32>,
  @builtin(workgroup_id) workgroupId: vec3<u32>
) {
  let spatialBase =
    workgroupId.x * ${d}u +
    localId.y * ${p}u;
  let outputBlock =
    workgroupId.y * ${l}u + localId.x;
  let spatialCount = params.outputWidth * params.outputHeight;
  var acc: array<vec4<f32>, ${p}>;
  if (outputBlock < ${r}u) {
    for (var row = 0u; row < ${p}u; row++) {
      acc[row] = bias[outputBlock];
    }
  }

  let localLinear =
    localId.y * ${s}u + localId.x;
  ${h!=="analytic"?co(b,!0,n,{blocks:i,upsampled:u}):""}
  let totalK = ${b*9}u;
  for (var kBase = 0u; kBase < totalK; kBase += ${c}u) {
    ${h!=="analytic"?n.decoderLoad==="source-first"?`
    if (channelBlock < ${i[0]}u) {
      ${It(f,M(0,"inputBlock"),n)}
    } else {
      ${It(f,M(1,`inputBlock - ${i[0]}u`),n)}
    }
    `:It(f,`
        if (inputBlock < ${i[0]}u) {
          ${M(0,"inputBlock")}
        } else {
          ${M(1,`inputBlock - ${i[0]}u`)}
        }
    `,n):`
    for (
      var loadIndex = localLinear;
      loadIndex < ${B}u;
      loadIndex += ${v}u
    ) {
      let tileSpatial = loadIndex / ${c}u;
      let tileK = loadIndex % ${c}u;
      let outputSpatialIndex =
        workgroupId.x * ${d}u + tileSpatial;
      let kIndex = kBase + tileK;
      var value = ${f}(0.0);
      if (outputSpatialIndex < spatialCount && kIndex < totalK) {
        let outputY = outputSpatialIndex / params.outputWidth;
        let outputX = outputSpatialIndex % params.outputWidth;
        let inputBlock = kIndex % ${b}u;
        let kernelIndex = kIndex / ${b}u;
        let kernelY = kernelIndex / 3u;
        let kernelX = kernelIndex % 3u;
        let inputY = i32(outputY) + i32(kernelY) - 1;
        let inputX = i32(outputX) + i32(kernelX) - 1;
        if (
          inputY >= 0 && inputY < i32(params.outputHeight) &&
          inputX >= 0 && inputX < i32(params.outputWidth)
        ) {
          if (inputBlock < ${i[0]}u) {
            ${M(0,"inputBlock")}
          } else {
            ${M(1,`inputBlock - ${i[0]}u`)}
          }
        }
      }
      inputTile[${Re("loadIndex",n)}] = value;
    }
    `}

    for (
      var loadIndex = localLinear;
      loadIndex < ${C}u;
      loadIndex += ${v}u
    ) {
      let tileK = loadIndex / ${l*4}u;
      let outputRemainder = loadIndex % ${l*4}u;
      let tileOutputBlock = outputRemainder / 4u;
      let outputLane = outputRemainder % 4u;
      let loadedOutputBlock =
        workgroupId.y * ${l}u + tileOutputBlock;
      let kIndex = kBase + tileK;
      var value = ${f}(0.0);
      if (loadedOutputBlock < ${r}u && kIndex < totalK) {
        ${g==="k-major"?`
        let weightIndex = (kIndex * ${r}u + loadedOutputBlock) * 4u + outputLane;
        `:h!=="analytic"?`
        let weightIndex = (loadedOutputBlock * ${b*9}u + kIndex) * 4u + outputLane;
        `:`
        let inputBlock = kIndex % ${b}u;
        let kernelIndex = kIndex / ${b}u;
        let kernelY = kernelIndex / 3u;
        let kernelX = kernelIndex % 3u;
        let weightIndex =
          ((((loadedOutputBlock * 3u + kernelY) * 3u + kernelX) *
            ${b}u + inputBlock) * 4u + outputLane);
        `}
        value = ${Xe("weights[weightIndex]",w)};
      }
      weightTile[${ni("loadIndex",n)}] = value;
    }

    workgroupBarrier();
    ${si(o,n)}
    workgroupBarrier();
    ${h!=="analytic"?ho(b,n):""}
  }

  if (outputBlock < ${r}u) {
    for (var row = 0u; row < ${p}u; row++) {
      let spatialIndex = spatialBase + row;
      if (spatialIndex < spatialCount) {
        let outputIndex = spatialIndex * ${r}u + outputBlock;
        outputData[outputIndex] = ${_};
      }
    }
  }
}
`}function er(o,e,t,i,u,r,n){const s=fe(n),{workgroupX:a,workgroupY:p,rowsPerThread:d,tileM:l,tileNBlocks:c,tileKBlocks:h}=s,g=a*p,f=l*h/g,$=L(o),x=qe(o,n,!1),w=qe(o,n,!0),m=i[u],k=1-u;i[k];const b=(v,B)=>{const C=i[v],M=B?4:9,P=B?`phase * ${4*m*r*4}u`:`${Qe*m*r*4}u`,I=B?`(i32(tap / 2u) + i32(phaseY) - 1) * i32(params.source${v}Width) + i32(tap % 2u) + i32(phaseX) - 1`:`(i32(tap / 3u) - 1) * i32(params.source${v}Width) + i32(tap % 3u) - 1`;return`
  for (var kBase = 0u; kBase < ${M*C}u; kBase += ${h}u) {
    let inputK = kBase + localLinear % ${h}u;
    let tap = inputK / ${C}u;
    let channel = inputK % ${C}u;
    for (var load = 0u; load < ${f}u; load++) {
      let i = localLinear + load * ${g}u;
      var value = ${$}(0.0);
      if (tap < ${M}u && (mask${v}[load] & (1u << tap)) != 0u) {
        let offset = ${I};
        let index = u32(base${v}[load] + offset) * ${C}u + channel;
        value = ${Xe(`input${v}[index]`,x)};
      }
      inputTile[${Re("i",n)}] = value;
    }
    for (var i = localLinear; i < ${h*c*4}u; i += ${g}u) {
      let k = kBase + i / ${c*4}u;
      let outputBlock = workgroupId.y * ${c}u + (i % ${c*4}u) / 4u;
      var value = ${$}(0.0);
      if (k < ${M*C}u && outputBlock < ${r}u) {
        let index = ${P} + (k * ${r}u + outputBlock) * 4u + i % 4u;
        value = ${Xe("weights[index]",w)};
      }
      weightTile[${ni("i",n)}] = value;
    }
    workgroupBarrier();
    ${si(o,n)}
    workgroupBarrier();
  }`},_=(v,B)=>{const C=B?4:9,M=B?2:3;return`
    let x${v} = i32(${B?"x":"x * 2u + phaseX"});
    let y${v} = i32(${B?"y":"y * 2u + phaseY"});
    base${v}[load] = y${v} * i32(params.source${v}Width) + x${v};
    var bits${v} = 0u;
    for (var tap = 0u; tap < ${C}u; tap++) {
      let sx = x${v} + i32(tap % ${M}u) ${B?"+ i32(phaseX)":""} - 1;
      let sy = y${v} + i32(tap / ${M}u) ${B?"+ i32(phaseY)":""} - 1;
      if (valid && sx >= 0 && sy >= 0 && sx < i32(params.source${v}Width) && sy < i32(params.source${v}Height)) {
        bits${v} |= 1u << tap;
      }
    }
    mask${v}[load] = bits${v};`};return`${$e(o)}
struct Params {
  outputWidth: u32, outputHeight: u32, outputBlocks: u32, inputBlocks: u32,
  source0Width: u32, source0Height: u32, source1Width: u32, source1Height: u32,
}
@group(0) @binding(0) var<storage, read> input0: array<${x?"vec2<u32>":$}>;
@group(0) @binding(1) var<storage, read> input1: array<${x?"vec2<u32>":$}>;
@group(0) @binding(2) var<storage, read> weights: array<${w?"vec2<u32>":$}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${L(e)}>;
@group(0) @binding(5) var<uniform> params: Params;
var<workgroup> inputTile: array<${$}, ${Pe(n).input}>;
var<workgroup> weightTile: array<${$}, ${Pe(n).weights}>;

@compute @workgroup_size(${a}, ${p}, 1)
fn main(@builtin(local_invocation_id) localId: vec3<u32>, @builtin(workgroup_id) workgroupId: vec3<u32>) {
  let phase = workgroupId.z;
  let phaseX = phase & 1u;
  let phaseY = phase >> 1u;
  let phaseWidth = (params.outputWidth + 1u) / 2u;
  let localLinear = localId.y * ${a}u + localId.x;
  let outputBlock = workgroupId.y * ${c}u + localId.x;
  var acc: array<vec4<f32>, ${d}>;
  if (outputBlock < ${r}u) {
    for (var row = 0u; row < ${d}u; row++) { acc[row] = bias[outputBlock]; }
  }
  var base0: array<i32, ${f}>;
  var base1: array<i32, ${f}>;
  var mask0: array<u32, ${f}>;
  var mask1: array<u32, ${f}>;
  for (var load = 0u; load < ${f}u; load++) {
    let spatial = workgroupId.x * ${l}u + (localLinear + load * ${g}u) / ${h}u;
    let x = spatial % phaseWidth;
    let y = spatial / phaseWidth;
    let valid = x * 2u + phaseX < params.outputWidth && y * 2u + phaseY < params.outputHeight;
    ${_(u,!0)}
    ${_(k,!1)}
  }
  ${b(u,!0)}
  ${b(k,!1)}
  if (outputBlock < ${r}u) {
    for (var row = 0u; row < ${d}u; row++) {
      let spatial = workgroupId.x * ${l}u + localId.y * ${d}u + row;
      let x = (spatial % phaseWidth) * 2u + phaseX;
      let y = (spatial / phaseWidth) * 2u + phaseY;
      if (x < params.outputWidth && y < params.outputHeight) {
        outputData[(y * params.outputWidth + x) * ${r}u + outputBlock] = ${se(ge("acc[row]",t),e)};
      }
    }
  }
}
`}function tr(o,e,t,i,u,r){const n=L(o),s=L(e),a=i[0]+i[1],p=(l,c)=>{const h=l===u;return`
      {
        let sourceX = ${h?"u32(inputX) / 2u":"u32(inputX)"};
        let sourceY = ${h?"u32(inputY) / 2u":"u32(inputY)"};
        let sourcePixelBase = (sourceY * params.source${l}Width + sourceX) * ${i[l]}u;
        for (var sourceBlock = 0u; sourceBlock < ${i[l]}u; sourceBlock++) {
          let inputBlock = ${c}u + sourceBlock;
          ${ht(`input${l}[sourcePixelBase + sourceBlock]`,`((((gid.z * 3u + ky) * 3u + kx) * ${a}u + inputBlock) * 4u)`,o)}
        }
      }
`},d=se(ge("acc",t),e);return`${$e(o)}
struct Params {
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
  inputBlocks: u32,
  source0Width: u32,
  source0Height: u32,
  source1Width: u32,
  source1Height: u32,
}
@group(0) @binding(0) var<storage, read> input0: array<${n}>;
@group(0) @binding(1) var<storage, read> input1: array<${n}>;
@group(0) @binding(2) var<storage, read> weights: array<${n}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${s}>;
@group(0) @binding(5) var<uniform> params: Params;

@compute @workgroup_size(${J}, ${J}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.outputWidth || gid.y >= params.outputHeight || gid.z >= ${r}u) {
    return;
  }
  var acc = bias[gid.z];
  for (var ky = 0u; ky < 3u; ky++) {
    let inputY = i32(gid.y) + i32(ky) - 1;
    if (inputY < 0 || inputY >= i32(params.outputHeight)) { continue; }
    for (var kx = 0u; kx < 3u; kx++) {
      let inputX = i32(gid.x) + i32(kx) - 1;
      if (inputX < 0 || inputX >= i32(params.outputWidth)) { continue; }
      ${p(0,0)}
      ${p(1,i[0])}
    }
  }
  let outputIndex = (gid.y * params.outputWidth + gid.x) * ${r}u + gid.z;
  outputData[outputIndex] = ${d};
}
`}function ir(o,e,t,i,u,r){const n=L(o),s=L(e),a=i[0]+i[1],p=he*he*a,d=R*R,l=se(ge("acc",t),e),c=(h,g)=>`
      let sourceBlock = ${g};
      let sourceIndex =
        (${h===u?"u32(inputY) / 2u":"u32(inputY)"} * params.source${h}Width + ${h===u?"u32(inputX) / 2u":"u32(inputX)"}) *
        ${i[h]}u + sourceBlock;
      value = input${h}[sourceIndex];`;return`${$e(o)}
struct Params {
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
  inputBlocks: u32,
  source0Width: u32,
  source0Height: u32,
  source1Width: u32,
  source1Height: u32,
}
@group(0) @binding(0) var<storage, read> input0: array<${n}>;
@group(0) @binding(1) var<storage, read> input1: array<${n}>;
@group(0) @binding(2) var<storage, read> weights: array<${n}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${s}>;
@group(0) @binding(5) var<uniform> params: Params;

var<workgroup> inputPatch: array<${n}, ${p}>;

@compute @workgroup_size(${R}, ${R}, 1)
fn main(
  @builtin(local_invocation_id) localId: vec3<u32>,
  @builtin(workgroup_id) workgroupId: vec3<u32>
) {
  let localLinear =
    localId.y * ${R}u + localId.x;
  for (
    var loadIndex = localLinear;
    loadIndex < ${p}u;
    loadIndex += ${d}u
  ) {
    let patchPixel = loadIndex / ${a}u;
    let inputBlock = loadIndex % ${a}u;
    let patchX = patchPixel % ${he}u;
    let patchY = patchPixel / ${he}u;
    let inputX =
      i32(workgroupId.x * ${R}u + patchX) - 1;
    let inputY =
      i32(workgroupId.y * ${R}u + patchY) - 1;
    var value = ${n}(0.0);
    if (
      inputX >= 0 && inputX < i32(params.outputWidth) &&
      inputY >= 0 && inputY < i32(params.outputHeight)
    ) {
      if (inputBlock < ${i[0]}u) {
        ${c(0,"inputBlock")}
      } else {
        ${c(1,`inputBlock - ${i[0]}u`)}
      }
    }
    inputPatch[loadIndex] = value;
  }
  workgroupBarrier();

  let outputX =
    workgroupId.x * ${R}u + localId.x;
  let outputY =
    workgroupId.y * ${R}u + localId.y;
  let outputBlock = workgroupId.z;
  if (
    outputX >= params.outputWidth || outputY >= params.outputHeight ||
    outputBlock >= ${r}u
  ) {
    return;
  }

  var acc = bias[outputBlock];
  for (var ky = 0u; ky < 3u; ky++) {
    for (var kx = 0u; kx < 3u; kx++) {
      let patchBase =
        ((localId.y + ky) * ${he}u + localId.x + kx) *
        ${a}u;
      for (var inputBlock = 0u; inputBlock < ${a}u; inputBlock++) {
        ${ht("inputPatch[patchBase + inputBlock]",`((((outputBlock * 3u + ky) * 3u + kx) * ${a}u + inputBlock) * 4u)`,o)}
      }
    }
  }
  let outputIndex =
    (outputY * params.outputWidth + outputX) * ${r}u + outputBlock;
  outputData[outputIndex] = ${l};
}
`}function fo(o,e){const t=L(o),i=Array.from({length:e},(s,a)=>`@group(0) @binding(${a}) var<storage, read> input${a}: array<vec4<f32>>;`).join(`
`),u=Array.from({length:e},(s,a)=>{const p=a*3;return`if (channel < ${p+3}u) { return input${a}[pixel][channel - ${p}u]; }`}).join(`
  `),r=e,n=e+1;return`${$e(o)}
struct Params {
  width: u32,
  height: u32,
  outputBlocks: u32,
  inputChannels: u32,
}
${i}
@group(0) @binding(${r}) var<storage, read_write> outputData: array<${t}>;
@group(0) @binding(${n}) var<uniform> params: Params;

fn readChannel(pixel: u32, channel: u32) -> f32 {
  ${u}
  return 0.0;
}

@compute @workgroup_size(${J}, ${J}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.width || gid.y >= params.height || gid.z >= params.outputBlocks) {
    return;
  }
  let pixel = gid.y * params.width + gid.x;
  let firstChannel = gid.z * 4u;
  let value = vec4<f32>(
    readChannel(pixel, firstChannel),
    readChannel(pixel, firstChannel + 1u),
    readChannel(pixel, firstChannel + 2u),
    readChannel(pixel, firstChannel + 3u)
  );
  outputData[pixel * params.outputBlocks + gid.z] = ${se("value",o)};
}
`}const or="chromium-experimental-subgroup-matrix",ur="wgpu-cooperative-matrix",Ke=32,Ve=8,Le=4,rr=1024;function go(o,e="f32"){var t;const i=o.features.has(or)?"tint":o.features.has(ur)?"naga":void 0;if(!i||!o.features.has("subgroups"))return;const u=o.adapterInfo,r=u?.subgroupMaxSize??0;if(!u||!r||u.subgroupMinSize!==r)return;const n=e==="f16"?[["f16","f16"],["f16","f32"],["f32","f32"]]:[["f16","f32"],["f32","f32"],["f16","f16"]],s=o.features.has("shader-f16");for(const[a,p]of n)if(!(!s&&(a==="f16"||p==="f16"))){for(const d of[8,16])if((t=u.subgroupMatrixConfigs)!=null&&t.find(l=>l.componentType===a&&l.resultComponentType===p&&l.M===d&&l.N===d&&l.K===d))return{componentType:a,resultType:p,size:d,subgroupSize:r,dialect:i}}}function nr(o,e){return e.outputFragments??2}function ar(o,e,t,i){const u=o.componentType==="f16"?2:4,r=o.resultType==="f16"?2:4,n=o.size,s=(Ve+2)*(Ke+2)*n,a=t?16:9;return u*(i?2:1)*(s+a*n*n*e)+r*Le*Ke*n}function mo(o){const e=o.size,t=o.dialect==="naga",i=(r,n,s)=>t?`coop_mat${e}x${e}<${r}, ${s}>`:`subgroup_matrix_${n}<${r}, ${e}, ${e}>`,u=i(o.resultType,"result","C");return{left:i(o.componentType,"left","A"),right:i(o.componentType,"right","B"),result:u,load:(r,n,s,a)=>t?`coopLoadT<${r}>(&${n}[${s}], ${a})`:`subgroupMatrixLoad<${r}, row_major>(&${n}, ${s}, ${a})`,store:(r,n,s,a)=>t?`coopStoreT(${s}, &${r}[${n}], ${a});`:`subgroupMatrixStore<row_major>(&${r}, ${n}, ${s}, ${a});`,multiplyAdd:t?"coopMultiplyAdd":"subgroupMatrixMultiplyAccumulate",declare:r=>t?`var ${r}: ${u};`:`var ${r} = ${u}();`,extensions:t?"enable wgpu_cooperative_matrix;":`enable subgroups;
enable chromium_experimental_subgroup_matrix;
diagnostic(off, chromium_experimental.subgroup_matrix_uniformity);`}}function li(o,e,t,i,u,r,n){const s=(g,f,$)=>`{
        let staged = vec4<${r}>(${f});
        let base = ${$} + i * 4u;
        ${g.array}[base] = staged.x;
        ${g.array}[base + 1u] = staged.y;
        ${g.array}[base + 2u] = staged.z;
        ${g.array}[base + 3u] = staged.w;
      }`,a=g=>e.map(f=>`
    for (var batch = 0u; batch < ${Math.ceil(f.vectors/i)}u; batch++) {
      let i = localIndex + batch * ${i}u;
      if (i < ${f.vectors}u) {
        var value = ${u}(0.0);
        ${f.read}
        ${s(f,"value",g(f))}
      }
    }`).join(""),p=g=>e.map(f=>`let ${f.array}Base = ${g} * ${(f.stride??f.vectors)*4}u;`).join(`
    `);if(!n||o<2)return`
  for (var chunk = 0u; chunk < ${o}u; chunk++) {
    let stageChunk = chunk;
    ${p("0u")}
    ${a(g=>`${g.array}Base`)}
    workgroupBarrier();
    ${t}
    workgroupBarrier();
  }`;const d=e.map(g=>Math.ceil(g.vectors/i)),l=e.map((g,f)=>Array.from({length:d[f]},($,x)=>`
      {
        let i = localIndex + ${x*i}u;
        var value = ${u}(0.0);
        if (i < ${g.vectors}u) {
          ${g.read}
        }
        prefetch${f}_${x} = value;
      }`).join("")).join(""),c=e.map((g,f)=>Array.from({length:d[f]},($,x)=>`var prefetch${f}_${x} = ${u}(0.0);`).join(`
    `)).join(`
    `),h=e.map((g,f)=>Array.from({length:d[f]},($,x)=>`
      {
        let i = localIndex + ${x*i}u;
        if (i < ${g.vectors}u) ${s(g,`prefetch${f}_${x}`,`next * ${(g.stride??g.vectors)*4}u`)}
      }`).join("")).join("");return`
  {
    let stageChunk = 0u;
    ${a(()=>"0u")}
  }
  workgroupBarrier();
  for (var chunk = 0u; chunk < ${o}u; chunk++) {
    let buffer = chunk & 1u;
    let next = 1u - buffer;
    ${p("buffer")}
    ${c}
    if (chunk + 1u < ${o}u) {
      let stageChunk = chunk + 1u;
      ${l}
    }
    ${t}
    if (chunk + 1u < ${o}u) {
      ${h}
    }
    workgroupBarrier();
  }`}function $o(o,e){return o.dialect==="naga"?Array.from({length:9},(t,i)=>`{ let tap = ${i}u; ${e} }`).join(`
`):`for (var tap = 0u; tap < 9u; tap++) { ${e} }`}function sr(o,e,t,i,u,r,n,s,a,p=!1){const d=r.size,l=r.componentType,c=r.resultType,h=Ke,g=h+2,f=Ve+2,$=s?2:1,x=d/4,w=Math.ceil(i/x),m=n*d,k=h/d,b=Le*r.subgroupSize,_=L(o),v=L(e),{left:B,right:C,load:M,store:P,multiplyAdd:I,declare:S,extensions:j}=mo(r),ue=[];for(let W=0;W<2;W++)for(let F=0;F<k;F++)for(let re=0;re<n;re++)ue.push(`acc${W}_${F}_${re}`);const V=ue.map(S).join(`
  `),pe=Array.from({length:n},(W,F)=>`let b${F} = ${M(C,"weightTile",`weightTileBase + tap * ${d*m}u + ${F*d}u`,`${m}u`)};`).join(`
      `),q=[];for(let W=0;W<2;W++)for(let F=0;F<k;F++)q.push(`{
        let a = ${M(B,"inputTile",`inputTileBase + ((rowBase + ${W}u + ky) * ${g}u + ${F*d}u + kx) * ${d}u`,`${d}u`)};
        ${Array.from({length:n},(re,ee)=>`acc${W}_${F}_${ee} = ${I}(a, b${ee}, acc${W}_${F}_${ee});`).join(`
        `)}
      }`);const ae=`let ky = tap / 3u;
      let kx = tap % 3u;
      ${pe}
      ${q.join(`
      `)}`,Be=$o(r,ae),Y=[];if(p)for(let W=0;W<n;W++)Y.push(`{
    var pooled = vec4<f32>(-3.402823e38);
    let pixel = lane / ${x}u;
    let outputBlock = blockBase + ${W*x}u + lane % ${x}u;
    ${Array.from({length:2},(F,re)=>`
    ${Array.from({length:k},(ee,te)=>P("resultTile",`resultBase + ${te*d*d}u`,`acc${re}_${te}_${W}`,`${d}u`)).join(`
    `)}
    workgroupBarrier();
    {
      let base = resultBase + pixel * ${d*2}u + (lane % ${x}u) * 4u;
      let first = vec4<f32>(resultTile[base], resultTile[base + 1u], resultTile[base + 2u], resultTile[base + 3u]);
      let second = vec4<f32>(resultTile[base + ${d}u], resultTile[base + ${d+1}u], resultTile[base + ${d+2}u], resultTile[base + ${d+3}u]);
      if (tileY + rowBase + ${re}u < params.inputHeight) {
        pooled = max(pooled, first);
        if (tileX + pixel * 2u + 1u < params.inputWidth) { pooled = max(pooled, second); }
      }
    }
    workgroupBarrier();`).join(`
    `)}
    let outputX = tileX / 2u + pixel;
    let outputY = (tileY + rowBase) / 2u;
    if (outputX < params.outputWidth && outputY < params.outputHeight && outputBlock < ${u}u) {
      let acc = pooled + bias[outputBlock];
      outputData[(outputY * params.outputWidth + outputX) * ${u}u + outputBlock] = ${se(ge("acc",t),e)};
    }
  }`);else for(let W=0;W<2;W++)for(let F=0;F<n;F++)Y.push(`{
    ${Array.from({length:k},(re,ee)=>P("resultTile",`resultBase + ${ee*d*d}u`,`acc${W}_${ee}_${F}`,`${d}u`)).join(`
    `)}
    workgroupBarrier();
    let outputY = tileY + rowBase + ${W}u;
    for (var e = lane; e < ${h*x}u; e += ${r.subgroupSize}u) {
      let pixel = e / ${x}u;
      let outputX = tileX + pixel;
      let outputBlock = blockBase + ${F*x}u + e % ${x}u;
      if (outputX < params.outputWidth && outputY < params.outputHeight && outputBlock < ${u}u) {
        let base = resultBase + pixel * ${d}u + (e % ${x}u) * 4u;
        let acc = vec4<f32>(f32(resultTile[base]), f32(resultTile[base + 1u]),
          f32(resultTile[base + 2u]), f32(resultTile[base + 3u])) + bias[outputBlock];
        outputData[(outputY * params.outputWidth + outputX) * ${u}u + outputBlock] = ${se(ge("acc",t),e)};
      }
    }
    workgroupBarrier();
  }`);const K=a?(()=>{const[W,F]=a.sourceBlocks,re=ee=>ee===a.upsampledSource?`min(u32(inputY) / 2u, params.source${ee}Height - 1u) * params.source${ee}Width + min(u32(inputX) / 2u, params.source${ee}Width - 1u)`:`u32(inputY) * params.source${ee}Width + u32(inputX)`;return`if (block < ${W}u) {
          value = input0[(${re(0)}) * ${W}u + block];
        } else {
          value = input1[(${re(1)}) * ${F}u + block - ${W}u];
        }`})():`value = inputData[(u32(inputY) * params.inputWidth + u32(inputX)) * ${i}u + block];`,De=a?`struct Params {
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
  inputBlocks: u32,
  source0Width: u32,
  source0Height: u32,
  source1Width: u32,
  source1Height: u32,
}
@group(0) @binding(0) var<storage, read> input0: array<${_}>;
@group(0) @binding(1) var<storage, read> input1: array<${_}>;
@group(0) @binding(2) var<storage, read> weights: array<${_}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${v}>;
@group(0) @binding(5) var<uniform> params: Params;`:`struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, read> inputData: array<${_}>;
@group(0) @binding(1) var<storage, read> weights: array<${_}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${v}>;
@group(0) @binding(4) var<uniform> params: Params;`,He=a?"params.outputWidth":"params.inputWidth",je=a?"params.outputHeight":"params.inputHeight";return`${o==="fp16"||e==="fp16"||l==="f16"||c==="f16"?`enable f16;
`:""}${j}
${De}

var<workgroup> inputTile: array<${l}, ${$*f*g*d}>;
var<workgroup> weightTile: array<${l}, ${$*9*d*m}>;
var<workgroup> resultTile: array<${c}, ${Le*h*d}>;

@compute @workgroup_size(${b})
fn main(
  @builtin(local_invocation_index) localIndex: u32,
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(subgroup_id) subgroup: u32,
  @builtin(subgroup_invocation_id) lane: u32
) {
  let tileX = workgroupId.x * ${h}u;
  let tileY = workgroupId.y * ${Ve}u;
  let blockBase = workgroupId.z * ${m/4}u;
  let rowBase = subgroup * 2u;
  let resultBase = subgroup * ${h*d}u;
  ${V}

  ${li(w,[{array:"inputTile",vectors:f*g*x,read:`let pixel = i / ${x}u;
      let block = stageChunk * ${x}u + i % ${x}u;
      let inputX = i32(tileX + pixel % ${g}u) - 1;
      let inputY = i32(tileY + pixel / ${g}u) - 1;
      if (block < ${i}u && inputX >= 0 && inputY >= 0 &&
          inputX < i32(${He}) && inputY < i32(${je})) {
        ${K}
      }`},{array:"weightTile",vectors:9*d*m/4,read:`let quad = i % ${m/4}u;
      let row = i / ${m/4}u;
      let tap = row / ${d}u;
      let inputChannel = stageChunk * ${d}u + row % ${d}u;
      let outputBlock = blockBase + quad;
      if (inputChannel < ${i*4}u && outputBlock < ${u}u) {
        value = weights[((tap * ${i}u + inputChannel / 4u) * ${u}u + outputBlock) * 4u + inputChannel % 4u];
      }`}],Be,b,_,l,s)}

  ${Y.join(`
  `)}
}
`}const Ct=[[-1,0],[0,1]],vo=[[[0],[1,2]],[[0,1],[2]]],Qe=16;function lr(o,e,t,i,u,r){const n=z(t.outputChannels),s=u[r],a=u[1-r],p=r===0?0:u[0]*4,d=r===0?u[0]*4:0,l=Qe*s*n*16,c=new Float32Array(l+9*a*n*16),h=Bt(t.weight),g=(w,m,k,b)=>w<t.outputChannels&&m<t.inputChannels?h[((w*t.inputChannels+m)*3+k)*3+b]:0;for(let w=0;w<n*4;w++){const m=w>>2,k=w&3;for(let b=0;b<s*4;b++)for(let _=0;_<4;_++)for(let v=0;v<4;v++){let B=0;for(const M of vo[_>>1][v>>1])for(const P of vo[_&1][v&1])B+=g(w,p+b,M,P);const C=((_*4+v)*s+(b>>2))*n+m;c[C*16+(b&3)*4+k]=B}for(let b=0;b<a*4;b++)for(let _=0;_<9;_++){const v=(_*a+(b>>2))*n+m;c[l+v*16+(b&3)*4+k]=g(w,d+b,_/3|0,_%3)}}let f;if(i==="fp16"){const w=new Uint16Array(c.length);for(let m=0;m<c.length;m++)w[m]=lo(c[m]);f=new Uint8Array(w.buffer)}else f=new Uint8Array(c.buffer);const $=new Float32Array(n*4);$.set(Bt(t.bias));const x=dt(o,`oidn/${e}/weights/${i}/subpixel`,f,ne.STORAGE);try{return{weights:x,weightLayout:"k-major",bias:dt(o,`oidn/${e}/bias`,new Uint8Array($.buffer),ne.STORAGE)}}catch(w){throw x.destroy(),w}}function pr(o,e,t,i,u,r,n,s,a){const p=u.size,d=a?2:1,l=u.componentType,c=u.resultType,h=Ke,g=Ve,f=h+2,$=g+2,x=h/2+2,w=g/2+2,m=p/4,k=n[s],b=n[1-s],_=Math.ceil(k/m),v=Math.ceil(b/m),B=r*p,C=g/2,M=h/2/p,P=Le*u.subgroupSize,I=L(o),S=L(e),{left:j,right:ue,load:V,store:pe,multiplyAdd:q,declare:ae,extensions:Be}=mo(u),Y=(A,U,Q)=>`acc${A}_${U}_${Q}`,K=[];for(let A=0;A<C;A++)for(let U=0;U<M;U++)for(let Q=0;Q<r;Q++)K.push(ae(Y(A,U,Q)));const De=(A,U)=>{const Q=[];for(let _e=0;_e<C;_e++)for(let rt=0;rt<M;rt++)Q.push(`{
        let a = ${V(j,"inputTile",`inputTileBase + ${A(_e,rt)}`,U)};
        ${Array.from({length:r},(wn,jt)=>`${Y(_e,rt,jt)} = ${q}(a, b${jt}, ${Y(_e,rt,jt)});`).join(`
        `)}
      }`);return Q.join(`
      `)},He=A=>Array.from({length:r},(U,Q)=>`let b${Q} = ${V(ue,"weightTile",`weightTileBase + ${A} * ${p*B}u + ${Q*p}u`,`${B}u`)};`).join(`
      `),je=(A,U,Q)=>`(${Q} * params.source${A}Width + ${U}) * ${n[A]}u`,W=Math.max($*f,w*x)*m,F=Qe*p*B/4,re=(A,U,Q)=>({array:"weightTile",vectors:A*p*B/4,stride:F,read:`let quad = i % ${B/4}u;
      let row = i / ${B/4}u;
      let matrix = row / ${p}u;
      let inputChannel = stageChunk * ${p}u + row % ${p}u;
      let outputBlock = blockBase + quad;
      if (inputChannel < ${U*4}u && outputBlock < ${i}u) {
        value = weights[${Q}u + ((matrix * ${U}u + inputChannel / 4u) * ${i}u + outputBlock) * 4u + inputChannel % 4u];
      }`}),ee=(A,U,Q)=>({array:"inputTile",vectors:A*U*m,stride:W,read:`let pixel = i / ${m}u;
      let block = stageChunk * ${m}u + i % ${m}u;
      ${Q}`}),te=`let inputX = i32(tileX / 2u + pixel % ${x}u) - 1;
      let inputY = i32(tileY / 2u + pixel / ${x}u) - 1;
      if (block < ${k}u && inputX >= 0 && inputY >= 0 &&
          inputX < i32(params.source${s}Width) && inputY < i32(params.source${s}Height)) {
        value = input${s}[${je(s,"u32(inputX)","u32(inputY)")} + block];
      }`,xe=1-s,Ht=`let inputX = i32(tileX + pixel % ${f}u) - 1;
      let inputY = i32(tileY + pixel / ${f}u) - 1;
      if (block < ${b}u && inputX >= 0 && inputY >= 0 &&
          inputX < i32(params.outputWidth) && inputY < i32(params.outputHeight)) {
        value = input${xe}[${je(xe,"u32(inputX)","u32(inputY)")} + block];
      }`,Ie=[];for(let A=0;A<2;A++)for(let U=0;U<2;U++)Ie.push(`{
      let matrix = phase * 4u + ${A*2+U}u;
      let offsetY = select(${Ct[0][A]+1}u, ${Ct[1][A]+1}u, phaseY == 1u);
      let offsetX = select(${Ct[0][U]+1}u, ${Ct[1][U]+1}u, phaseX == 1u);
      ${He("matrix")}
      ${De((Q,_e)=>`((${Q}u + offsetY) * ${x}u + ${_e*p}u + offsetX) * ${p}u`,`${p}u`)}
    }`);const Ce=`let ky = tap / 3u;
      let kx = tap % 3u;
      ${He("tap")}
      ${De((A,U)=>`((phaseY + ${A*2}u + ky) * ${f}u + phaseX + kx + ${U*p*2}u) * ${p}u`,`${p*2}u`)}`,ut=$o(u,Ce),Si=[];for(let A=0;A<C;A++)for(let U=0;U<r;U++)Si.push(`{
    ${Array.from({length:M},(Q,_e)=>pe("resultTile",`resultBase + ${_e*p*p}u`,Y(A,_e,U),`${p}u`)).join(`
    `)}
    workgroupBarrier();
    let outputY = tileY + phaseY + ${A*2}u;
    for (var e = lane; e < ${h/2*m}u; e += ${u.subgroupSize}u) {
      let pixel = e / ${m}u;
      let outputX = tileX + phaseX + pixel * 2u;
      let outputBlock = blockBase + ${U*m}u + e % ${m}u;
      if (outputX < params.outputWidth && outputY < params.outputHeight && outputBlock < ${i}u) {
        let base = resultBase + pixel * ${p}u + (e % ${m}u) * 4u;
        let acc = vec4<f32>(f32(resultTile[base]), f32(resultTile[base + 1u]),
          f32(resultTile[base + 2u]), f32(resultTile[base + 3u])) + bias[outputBlock];
        outputData[(outputY * params.outputWidth + outputX) * ${i}u + outputBlock] = ${se(ge("acc",t),e)};
      }
    }
    workgroupBarrier();
  }`);return`${o==="fp16"||e==="fp16"||l==="f16"||c==="f16"?`enable f16;
`:""}${Be}
struct Params {
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
  inputBlocks: u32,
  source0Width: u32,
  source0Height: u32,
  source1Width: u32,
  source1Height: u32,
}
@group(0) @binding(0) var<storage, read> input0: array<${I}>;
@group(0) @binding(1) var<storage, read> input1: array<${I}>;
@group(0) @binding(2) var<storage, read> weights: array<${I}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${S}>;
@group(0) @binding(5) var<uniform> params: Params;

var<workgroup> inputTile: array<${l}, ${d*W*4}>;
var<workgroup> weightTile: array<${l}, ${d*F*4}>;
var<workgroup> resultTile: array<${c}, ${Le*(h/2)*p}>;

@compute @workgroup_size(${P})
fn main(
  @builtin(local_invocation_index) localIndex: u32,
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(subgroup_id) subgroup: u32,
  @builtin(subgroup_invocation_id) lane: u32
) {
  let tileX = workgroupId.x * ${h}u;
  let tileY = workgroupId.y * ${g}u;
  let blockBase = workgroupId.z * ${B/4}u;
  let phase = subgroup;
  let phaseY = subgroup >> 1u;
  let phaseX = subgroup & 1u;
  let resultBase = subgroup * ${h/2*p}u;
  ${K.join(`
  `)}

  ${li(_,[ee(w,x,te),re(Qe,k,0)],Ie.join(`
    `),P,I,l,a)}

  ${li(v,[ee($,f,Ht),re(9,b,Qe*k*i*4)],ut,P,I,l,a)}

  ${Si.join(`
  `)}
}
`}function cr(o){return o.op==="concat"?o.inputs:o.op==="fusedUpsampleConcatConv2d"?o.inputs.map(e=>e.value):[o.input]}function wo(o,e="auto"){const t=o.features.has("shader-f16");if(e==="fp16"&&!t)throw new Error("OIDN FP16 was requested but the OIDNGPUDevice does not have shader-f16 enabled");return e==="auto"?t?"fp16":"fp32":e}class dr{constructor(e,t,i={},u=!1){y(this,"usedKernels",new Set),y(this,"precision"),y(this,"kernelSetting"),y(this,"gemm"),y(this,"maxSpatialInputBlocks"),y(this,"subgroupsAvailable"),y(this,"subgroupMatrix"),y(this,"subgroupMatrixOutputFragments"),y(this,"subgroupMatrixSubPixel"),y(this,"subgroupMatrixDoubleBuffer"),y(this,"_subgroupMatrixFixedFragments"),y(this,"_quadConvEnabled"),y(this,"_quadConvLayers",new Set),y(this,"_model"),y(this,"_gemmByOutputBlocks",new Map),y(this,"_packedConvs",new Map),y(this,"_pipelineCache"),y(this,"_executionCache",new Map),y(this,"_retiredExecutions",new Set),y(this,"_clock",0),y(this,"_shapeCacheSize"),y(this,"_profileNextExecution",!1),y(this,"_profileOperations",0),y(this,"_resources",new ro),y(this,"_disposed",!1);var r,n,s,a,p,d,l,c,h,g,f,$,x,w;this._device=e,this._pipelineCache=Xu(e),this.precision=wo(e,i.precision??"auto"),this.kernelSetting=i.kernel??"auto";const m=((r=i.gemm)==null?void 0:r.workgroupSize)??[8,8];if(this.gemm=Object.freeze({tilePolicy:((n=i.gemm)==null?void 0:n.tilePolicy)??((s=i.gemm)!=null&&s.workgroupSize?"fixed":"output-aligned"),decoderLoad:((a=i.gemm)==null?void 0:a.decoderLoad)??"per-load",decoderSubPixel:((p=i.gemm)==null?void 0:p.decoderSubPixel)??this.precision==="fp16",unrollRows:((d=i.gemm)==null?void 0:d.unrollRows)??!1,poolLayout:((l=i.gemm)==null?void 0:l.poolLayout)??"channels",sharedLayout:((c=i.gemm)==null?void 0:c.sharedLayout)??(this.precision==="fp16"?"padded-input":"padded"),accumulationOrder:((h=i.gemm)==null?void 0:h.accumulationOrder)??"k-major",finalLayer:((g=i.gemm)==null?void 0:g.finalLayer)??"shared-auto",loadMode:((f=i.gemm)==null?void 0:f.loadMode)??"native",addressMode:(($=i.gemm)==null?void 0:$.addressMode)??"incremental",weightLayout:((x=i.gemm)==null?void 0:x.weightLayout)??"k-major",rowsPerThread:((w=i.gemm)==null?void 0:w.rowsPerThread)??8,workgroupSize:Object.freeze([m[0],m[1]])}),!["fixed","output-aligned"].includes(this.gemm.tilePolicy))throw new Error(`Unsupported GEMM tile policy: ${this.gemm.tilePolicy}`);if(!["per-load","source-first"].includes(this.gemm.decoderLoad))throw new Error(`Unsupported GEMM decoder load: ${this.gemm.decoderLoad}`);if(!["spatial","channels"].includes(this.gemm.poolLayout))throw new Error(`Unsupported GEMM pool layout: ${this.gemm.poolLayout}`);if(!["linear","padded","padded-input","padded-weights"].includes(this.gemm.sharedLayout))throw new Error(`Unsupported GEMM shared layout: ${this.gemm.sharedLayout}`);if(!["k-major","row-major"].includes(this.gemm.accumulationOrder))throw new Error(`Unsupported GEMM accumulation order: ${this.gemm.accumulationOrder}`);if(!["direct","shared-input","shared-input-weights","shared-auto"].includes(this.gemm.finalLayer))throw new Error(`Unsupported GEMM final layer: ${this.gemm.finalLayer}`);if(!["native","packed-weights","packed-all"].includes(this.gemm.loadMode))throw new Error(`Unsupported GEMM load mode: ${this.gemm.loadMode}`);if(!["analytic","incremental","base-offset"].includes(this.gemm.addressMode))throw new Error(`Unsupported GEMM address mode: ${this.gemm.addressMode}`);if(!["output-major","k-major"].includes(this.gemm.weightLayout))throw new Error(`Unsupported GEMM weight layout: ${this.gemm.weightLayout}`);const k=fe(this.gemm),b=(Pe(this.gemm).input+Pe(this.gemm).weights)*4*(this.precision==="fp16"?2:4);if(![2,4,8].includes(k.rowsPerThread)||![4,8,16].includes(k.workgroupX)||![4,8].includes(k.workgroupY)||m.length!==2||k.workgroupX>e.limits.maxComputeWorkgroupSizeX||k.workgroupY>e.limits.maxComputeWorkgroupSizeY||k.workgroupX*k.workgroupY>e.limits.maxComputeInvocationsPerWorkgroup||b>e.limits.maxComputeWorkgroupStorageSize)throw new Error("Unsupported GEMM tile configuration for this OIDNGPUDevice");this.subgroupsAvailable=e.features.has("subgroups");const _=e.limits;this._quadConvEnabled=u&&this.kernelSetting==="auto"&&!i.gemm&&this.precision==="fp16"&&this.subgroupsAvailable&&t.spec.family==="oidn-unet-small"&&_.maxComputeWorkgroupSizeX>=me/2&&_.maxComputeWorkgroupSizeY>=ce/2&&_.maxComputeInvocationsPerWorkgroup>=me*ce/4*ui&&_.maxComputeWorkgroupStorageSize>=ri(lt,ce);const v=i.subgroupMatrix??{},B=this.kernelSetting==="subgroup-matrix"?go(e,v.accumulation):void 0;this.subgroupMatrixOutputFragments=B?nr(B,v):0,this.subgroupMatrixSubPixel=v.subPixel??!0,this._subgroupMatrixFixedFragments=v.outputFragments!==void 0;const C=I=>B!==void 0&&ar(B,this.subgroupMatrixOutputFragments,this.subgroupMatrixSubPixel,I)<=e.limits.maxComputeWorkgroupStorageSize;if(B&&v.outputFragments===void 0&&!C(!1)&&(this.subgroupMatrixOutputFragments=1),this.subgroupMatrixDoubleBuffer=(v.doubleBuffer??!1)&&C(!0),B&&Le*B.subgroupSize<=e.limits.maxComputeInvocationsPerWorkgroup&&Le*B.subgroupSize<=e.limits.maxComputeWorkgroupSizeX&&C(this.subgroupMatrixDoubleBuffer)&&(this.subgroupMatrix=B),this.maxSpatialInputBlocks=this.precision==="fp16"&&e.limits.maxComputeInvocationsPerWorkgroup>=R*R&&e.limits.maxComputeWorkgroupSizeX>=R&&e.limits.maxComputeWorkgroupSizeY>=R?Math.floor(e.limits.maxComputeWorkgroupStorageSize/(he*he*4*2)):0,this._shapeCacheSize=Math.max(1,i.shapeCacheSize??2),t.inputChannels%3!==0||t.inputChannels<3||t.inputChannels>9)throw new Error(`Native OIDN expects 3, 6, or 9 input channels, got ${t.inputChannels}`);this._model={spec:t.spec,inputChannels:t.inputChannels,outputChannels:t.outputChannels,channelsByValue:new Map(t.channelsByValue),convChannels:new Map(t.convChannels)};const M=kt(this._model,{fuseConvPool:!1});if(this._quadConvEnabled)for(const I of M.nodes){if(I.op!=="conv2d"||I.activation!=="relu"||I.id===this._model.spec.output)continue;const{inputChannels:S,outputChannels:j}=this._model.convChannels.get(I.id);j!==pt*4||_.maxComputeWorkgroupStorageSize<ri(z(S),ce/2)||((I.id==="enc_conv1"||I.id==="enc_conv2"||I.id==="enc_conv3"||I.id==="enc_conv4")&&S===32||I.id==="dec_conv1b"&&(S===32||S===64)||I.id==="dec_conv2b"&&S===64)&&this._quadConvLayers.add(I.id)}const P=new Map;for(const I of M.nodes){if(I.op==="fusedUpsampleConcatConv2d"){const S=this._subPixelDecoder(I);S&&P.set(I.conv.id,S)}if(I.op!=="conv2d"&&I.op!=="maxPool2d"&&I.op!=="fusedUpsampleConcatConv2d")throw new Error(`Native OIDN descriptor ${t.spec.id} leaves unsupported ${I.op} node ${I.id} after graph optimization`)}try{for(const[I,S]of t.convTensors){const j=this._selectConvKernel(z(S.inputChannels),I===t.spec.output,I),ue=j==="implicit-gemm"?this.gemm.weightLayout:j==="subgroup-matrix"?"k-major":"output-major",V=P.get(I),pe=V?lr(e,I,S,this.precision,V.sourceBlocks,V.upsampledSource):Yu(e,I,S,this.precision,ue);this._resources.track("gpu-buffer",pe.weights),this._resources.track("gpu-buffer",pe.bias),this._packedConvs.set(I,pe)}}catch(I){for(const S of this._packedConvs.values())this._releaseBuffer(S.weights),this._releaseBuffer(S.bias);throw this._packedConvs.clear(),I}}get weightBuffers(){return[...this._packedConvs.values()].flatMap(e=>[e.weights,e.bias])}_pipeline(e,t){let i=this._pipelineCache.get(e);return i||(i=this._device.createComputePipeline({label:`oidn/${e}`,layout:"auto",compute:{module:this._device.createShaderModule({label:`oidn/${e}`,code:t}),entryPoint:"main"}}),this._pipelineCache.set(e,i)),i}_nodePipelineSpec(e,t,i=this.subgroupMatrixOutputFragments){if(e.op==="conv2d"){const u=t?"fp32":this.precision,r=z(this._model.convChannels.get(e.id).inputChannels),n=z(this._model.convChannels.get(e.id).outputChannels),s=this._gemmForOutput(n),a=this._selectConvKernel(r,t,e.id),p=s.finalLayer==="shared-input-weights"||s.finalLayer==="shared-auto"&&uo(this.precision,r,!0)<=this._device.limits.maxComputeWorkgroupStorageSize;return a!=="subgroup-matrix"&&t&&this._model.convChannels.get(e.id).outputChannels===3&&(this.kernelSetting==="auto"||this.kernelSetting==="implicit-gemm"||this.kernelSetting==="subgroup-matrix")&&s.finalLayer!=="direct"&&this._device.limits.maxComputeWorkgroupSizeX>=8&&this._device.limits.maxComputeWorkgroupSizeY>=8&&this._device.limits.maxComputeInvocationsPerWorkgroup>=64&&uo(this.precision,r,p)<=this._device.limits.maxComputeWorkgroupStorageSize?{key:`conv-final-rgb/${this.precision}/${e.activation}/in${r}/weights-${p?"shared":"storage"}`,kernel:"direct",code:Uu(this.precision,e.activation,r,p)}:this._quadConvLayers.has(e.id)?this._quadPipelineSpec(r,!1):a==="subgroup-matrix"?this._subgroupMatrixSpec(`conv/${e.activation}/in${r}/out${n}`,u,e.activation,r,n,i):{key:`conv-${a}/${this.precision}/${u}/${e.activation}/in${r}/out${n}`+(a==="implicit-gemm"?`/address-${s.addressMode}/weights-${s.weightLayout}-v1/tile-${s.workgroupSize.join("x")}-r${s.rowsPerThread}/loads-${s.loadMode}/shared-${s.sharedLayout}/acc-${s.accumulationOrder}/unroll-${Number(s.unrollRows)}`:""),kernel:a,code:a==="implicit-gemm"?Vu(this.precision,u,e.activation,r,n,s):a==="spatial"?Ru(this.precision,u,e.activation,r,n):a==="subgroup"?Gu(this.precision,u,e.activation,r,n):ju(this.precision,u,e.activation,r,n)}}if(e.op==="maxPool2d"){const u=z(this._model.channelsByValue.get(e.id)),r=this._coalescedPool();return{key:`max-pool/${this.precision}/out${u}/${r?"channels":"spatial"}`,kernel:"direct",code:Zu(this.precision,u,r)}}if(e.op==="fusedConvReluMaxPool2d"){const u=z(this._model.convChannels.get(e.conv.id).inputChannels),r=z(this._model.convChannels.get(e.conv.id).outputChannels);return this._quadConvLayers.has(e.conv.id)?this._quadPipelineSpec(u,!0):this._matrixPool()?this._subgroupMatrixSpec(`conv-pool/${e.conv.activation}/in${u}/out${r}`,this.precision,e.conv.activation,u,r,i,void 0,!0):{key:`conv-pool/${this.precision}/${e.conv.activation}/in${u}/out${r}`,kernel:"direct",code:Qu(this.precision,e.conv.activation,u,r)}}if(e.op==="fusedUpsampleConcatConv2d"){if(e.inputs.length!==2)throw new Error(`Native fused decoder ${e.id} requires two inputs`);const u=e.inputs.map(c=>z(this._model.channelsByValue.get(c.value))),r=e.inputs.findIndex(c=>c.upsample);if(r!==0&&r!==1)throw new Error(`Native fused decoder ${e.id} has no upsample input`);const n=u[0]+u[1],s=t?"fp32":this.precision,a=this._selectConvKernel(n,t),p=a==="subgroup"?"direct":a,d=z(this._model.convChannels.get(e.conv.id).outputChannels);if(this._quadConvEnabled&&e.id==="dec_conv1a"&&e.conv.activation==="relu"&&r===0&&u[0]===8&&u[1]<=3&&d===pt&&this._subPixelDecoder(e))return{key:`decoder-spatial-quad/in${u.join("+")}`,kernel:"spatial",quad:!0,code:Ku(u[1],u[0])};if(p==="subgroup-matrix"&&this._subPixelDecoder(e)){const c=this.subgroupMatrix;return{key:`subgroup-matrix-subpixel/${this.precision}/${s}/${c.dialect}/${c.componentType}-${c.resultType}-${c.size}-sg${c.subgroupSize}/n${i}${this.subgroupMatrixDoubleBuffer?"-db":""}/${e.conv.activation}/${u.join("+")}/out${d}/up${r}`,kernel:"subgroup-matrix",code:pr(this.precision,s,e.conv.activation,d,c,i,u,r,this.subgroupMatrixDoubleBuffer)}}if(p==="subgroup-matrix")return this._subgroupMatrixSpec(`decoder/${e.conv.activation}/${u.join("+")}/out${d}/up${r}`,s,e.conv.activation,n,d,i,{sourceBlocks:u,upsampledSource:r});const l=this._gemmForOutput(d);return{key:`decoder-${p}${p==="implicit-gemm"&&this._subPixelDecoder(e)?"-subpixel":""}/${this.precision}/${s}/${e.conv.activation}/${u.join("+")}/out${d}/up${r}`+(p==="implicit-gemm"?`/address-${l.addressMode}/weights-${l.weightLayout}-v1/tile-${l.workgroupSize.join("x")}-r${l.rowsPerThread}/loads-${l.loadMode}/shared-${l.sharedLayout}/acc-${l.accumulationOrder}/unroll-${Number(l.unrollRows)}/decoder-${l.decoderLoad}`:""),kernel:p,code:p==="implicit-gemm"?(this._subPixelDecoder(e)?er:Ju)(this.precision,s,e.conv.activation,u,r,d,l):p==="spatial"?ir(this.precision,s,e.conv.activation,u,r,d):tr(this.precision,s,e.conv.activation,u,r,d)}}throw new Error(`Native OIDN does not implement unfused ${e.op} node ${e.id}`)}_subPixelDecoder(e){if(e.id===this._model.spec.output||e.inputs.length!==2)return;const t=this._selectConvKernel(z(this._model.convChannels.get(e.conv.id).inputChannels),!1);if(!(t==="subgroup-matrix"&&this.subgroupMatrixSubPixel)&&!(t==="implicit-gemm"&&this.gemm.decoderSubPixel&&this.gemm.weightLayout==="k-major"))return;const i=e.inputs[0].upsample?0:e.inputs[1].upsample?1:-1;if(i!==-1)return{sourceBlocks:e.inputs.map(u=>z(this._model.channelsByValue.get(u.value))),upsampledSource:i}}_subgroupMatrixSpec(e,t,i,u,r,n,s,a=!1){const p=this.subgroupMatrix;return{key:`subgroup-matrix/${this.precision}/${t}/${p.dialect}/${p.componentType}-${p.resultType}-${p.size}-sg${p.subgroupSize}/n${n}${this.subgroupMatrixDoubleBuffer?"-db":""}/${e}`,kernel:"subgroup-matrix",code:sr(this.precision,t,i,u,r,p,n,this.subgroupMatrixDoubleBuffer,s,a)}}_subgroupMatrixFragmentsFor(e){const t=Math.min(this.subgroupMatrixOutputFragments,Math.ceil(z(e.channels)*4/this.subgroupMatrix.size));return this._subgroupMatrixFixedFragments||t===1?t:Math.ceil(e.width/Ke)*Math.ceil(e.height/Ve)*Math.ceil(z(e.channels)*4/(t*this.subgroupMatrix.size))<rr?1:t}_gemmForOutput(e){if(this.gemm.tilePolicy!=="output-aligned"||this.gemm.workgroupSize[0]!==8||e<=0||e%16!==0)return this.gemm;const t=this._gemmByOutputBlocks.get(e);if(t)return t;const i=Object.freeze({...this.gemm,workgroupSize:Object.freeze([16,this.gemm.workgroupSize[1]])}),u=fe(i),r=Pe(i),n=this._device.limits,s=u.workgroupX<=n.maxComputeWorkgroupSizeX&&u.workgroupY<=n.maxComputeWorkgroupSizeY&&u.workgroupX*u.workgroupY<=n.maxComputeInvocationsPerWorkgroup&&(r.input+r.weights)*4*(this.precision==="fp16"?2:4)<=n.maxComputeWorkgroupStorageSize?i:this.gemm;return this._gemmByOutputBlocks.set(e,s),s}_matrixPool(){const e=this.subgroupMatrix;return this._model.spec.family==="oidn-unet-large"&&this.precision==="fp16"&&e?.dialect==="naga"&&e.size===8&&e.subgroupSize===32&&e.componentType==="f16"&&e.resultType==="f32"}_convPoolOptions(){return this._matrixPool()?{fuseConvPool:!0}:{fuseConvPool:this._quadConvLayers.size>0,fuseConvPoolLayers:this._quadConvLayers}}_quadTileHeight(e){return this._device.limits.maxComputeWorkgroupStorageSize>=ri(e,ce)?ce:ce/2}_quadPipelineSpec(e,t){const i=this._quadTileHeight(e);return{key:`conv-spatial-quad/in${e}/${t?"pool":"relu"}/h${i}`,kernel:"spatial",quad:!0,code:qu(e,t,i)}}_coalescedPool(){return this.gemm.poolLayout==="channels"&&(this.kernelSetting==="auto"||this.kernelSetting==="implicit-gemm"||this.kernelSetting==="subgroup-matrix")}_selectConvKernel(e,t,i){var u;const r=this.precision==="fp16"&&e<=this.maxSpatialInputBlocks;return this.kernelSetting==="direct"?"direct":this.kernelSetting==="spatial"?r?"spatial":"direct":this.kernelSetting==="implicit-gemm"?t?"direct":"implicit-gemm":this.kernelSetting==="subgroup"?this.subgroupsAvailable?"subgroup":"direct":this.kernelSetting==="subgroup-matrix"?t?((u=this.subgroupMatrix)==null?void 0:u.dialect)==="naga"?"subgroup-matrix":"direct":this.subgroupMatrix?"subgroup-matrix":"implicit-gemm":t?"direct":i&&this._quadConvLayers.has(i)?"spatial":"implicit-gemm"}_nodePipeline(e,t){const{key:i,code:u}=this._nodePipelineSpec(e,t);return this._pipeline(i,u)}_createExecution(e,t){const i=to(this._model,e,t,this._convPoolOptions()),u=i.nodes.some(l=>l.op==="fusedConvReluMaxPool2d"),r=new Map,n=[],s=[],a=new Map;i.nodes.forEach((l,c)=>{for(const h of cr(l))a.set(h,c)}),a.set(i.spec.output,i.nodes.length);const p=[],d=l=>(p.push(l),this._resources.track("gpu-buffer",l));try{const l=(_,v,B,C)=>{const M=Lu(v,B),P=s.filter(S=>S.lastUse<C);let I=P.filter(S=>S.capacity>=M).sort((S,j)=>S.capacity-j.capacity)[0];!I&&u&&(I=P.sort((S,j)=>j.capacity-S.capacity)[0]),I||(I={capacity:0,lastUse:-2,values:[]},s.push(I)),I.capacity=Math.max(I.capacity,M),I.lastUse=a.get(_)??-1,I.values.push(_)};l(i.spec.input,i.inputShape,this.precision==="fp16"?2:4,-1),i.plannedNodes.forEach(({node:_,outputShape:v},B)=>{const C=_.id===i.spec.output;l(_.id,v,C||this.precision==="fp32"?4:2,B)}),s.forEach((_,v)=>{const B=d(this._device.createBuffer({label:`oidn/activation/${e}x${t}/${v}`,size:ai(_.capacity,4),usage:ne.STORAGE|ne.COPY_SRC|ne.COPY_DST}));n.push({buffer:B,capacity:_.capacity});for(const C of _.values)r.set(C,B)});const c=this._model.inputChannels/3,h=`pack/${this.precision}/${c}`,g=this._pipeline(h,fo(this.precision,c)),f=[],$=[],x=[],w=[],m=[],k=[];i.plannedNodes.forEach(({node:_,outputShape:v},B)=>{const C=_.id===i.spec.output,M=this.subgroupMatrix?this._subgroupMatrixFragmentsFor(v):0,P=this._nodePipelineSpec(_,C,M);P.kernel&&this.usedKernels.add(P.kernel);const I=this._pipeline(P.key,P.code);f.push(I),$.push(P.kernel??"direct"),x.push(P.quad??!1),w.push(P.kernel==="subgroup-matrix"?M:0);const S=r.get(_.id);let j,ue,V;if(_.op==="conv2d"){const q=i.valueShapes.get(_.input);V=_.id,ue=[q.width,q.height,v.width,v.height,z(q.channels),z(v.channels)];const ae=this._packedConvs.get(V);j=[{binding:0,resource:{buffer:r.get(_.input)}},{binding:1,resource:{buffer:ae.weights}},{binding:2,resource:{buffer:ae.bias}},{binding:3,resource:{buffer:S}}]}else if(_.op==="maxPool2d"){const q=i.valueShapes.get(_.input);ue=[q.width,q.height,v.width,v.height,z(v.channels)],j=[{binding:0,resource:{buffer:r.get(_.input)}},{binding:1,resource:{buffer:S}}]}else if(_.op==="fusedConvReluMaxPool2d"){const q=i.valueShapes.get(_.input);V=_.conv.id,ue=[q.width,q.height,v.width,v.height,z(q.channels),z(v.channels)];const ae=this._packedConvs.get(V);j=[{binding:0,resource:{buffer:r.get(_.input)}},{binding:1,resource:{buffer:ae.weights}},{binding:2,resource:{buffer:ae.bias}},{binding:3,resource:{buffer:S}}]}else if(_.op==="fusedUpsampleConcatConv2d"){V=_.conv.id;const q=i.valueShapes.get(_.inputs[0].value),ae=i.valueShapes.get(_.inputs[1].value);ue=[v.width,v.height,z(v.channels),z(this._model.convChannels.get(V).inputChannels),q.width,q.height,ae.width,ae.height];const Be=this._packedConvs.get(V);j=[{binding:0,resource:{buffer:r.get(_.inputs[0].value)}},{binding:1,resource:{buffer:r.get(_.inputs[1].value)}},{binding:2,resource:{buffer:Be.weights}},{binding:3,resource:{buffer:Be.bias}},{binding:4,resource:{buffer:S}}]}else throw new Error(`Unexpected native node ${_.op}`);const pe=d(po(this._device,`oidn/${_.id}/params/${e}x${t}`,ue));k.push(pe),j.push({binding:j.length,resource:{buffer:pe}}),m.push(this._device.createBindGroup({label:`oidn/${_.id}/bindings`,layout:I.getBindGroupLayout(0),entries:j}))});const b=d(po(this._device,`oidn/input/params/${e}x${t}`,[e,t,z(this._model.inputChannels),this._model.inputChannels]));return k.push(b),{plan:i,valueBuffers:r,slots:n,nodeBindings:m,nodePipelines:f,nodeKernels:$,nodeQuads:x,nodeFragments:w,inputPipeline:g,inputUniform:b,ownedBuffers:k,lastUsed:++this._clock}}catch(l){for(const c of p)this._releaseBuffer(c);throw l}}_execution(e,t){if(this._disposed)throw new Error("Native OIDN executor is disposed");const i=`${e}x${t}`;let u=this._executionCache.get(i);if(!u&&(u=this._createExecution(e,t),this._executionCache.set(i,u),this._executionCache.size>this._shapeCacheSize)){const r=[...this._executionCache.entries()].filter(([n])=>n!==i).sort((n,s)=>n[1].lastUsed-s[1].lastUsed)[0];r&&(this._executionCache.delete(r[0]),this._retireExecution(r[1]))}return u.lastUsed=++this._clock,u}_retireExecution(e){this._destroyExecution(e)}prewarm(e){for(const t of e)this._execution(t.width,t.height)}profileNextExecution(){return this._device.features.has("timestamp-query")?(this._profileNextExecution=!0,!0):!1}packedInputBuffer(e,t){const i=this._execution(e,t);return i.valueBuffers.get(i.plan.spec.input)}executePacked(e,t){return this._execute([],e,t,!0)}execute(e,t,i){return this._execute(e,t,i,!1)}_execute(e,t,i,u,r,n){const s=this._model.inputChannels/3;if(!u&&e.length!==s)throw new Error(`Native OIDN expected ${s} input buffers, got ${e.length}`);const a=this._execution(t,i),p=a.valueBuffers.get(a.plan.spec.output),d=[...u?[]:["input-pack"],...a.plan.nodes.map(m=>m.op==="fusedConvReluMaxPool2d"&&this._quadConvLayers.has(m.conv.id)?`${m.conv.id}+${m.id}`:m.id)],l=this._profileNextExecution&&this._device.features.has("timestamp-query");this._profileNextExecution=!1;const c=d.length*2,h=l?this._resources.track("gpu-query-set",this._device.createQuerySet({type:"timestamp",count:c})):void 0,g=c*8;let f,$;try{f=l?this._resources.track("gpu-buffer",this._device.createBuffer({label:`oidn/profile/resolve/${t}x${i}`,size:g,usage:ne.QUERY_RESOLVE|ne.COPY_SRC})):void 0,$=l?this._resources.track("gpu-buffer",this._device.createBuffer({label:`oidn/profile/readback/${t}x${i}`,size:g,usage:ne.COPY_DST|ne.MAP_READ})):void 0}catch(m){throw this._releaseBuffer($),this._releaseBuffer(f),this._releaseQuerySet(h),m}const x=(m,k)=>({label:m,...h?{timestampWrites:{querySet:h,beginningOfPassWriteIndex:k*2,endOfPassWriteIndex:k*2+1}}:{}});let w=p;try{const m=r??this._device.createCommandEncoder({label:`oidn/native/${t}x${i}`});if(!u){const k=e.map((v,B)=>({binding:B,resource:{buffer:v}}));k.push({binding:s,resource:{buffer:a.valueBuffers.get(a.plan.spec.input)}}),k.push({binding:s+1,resource:{buffer:a.inputUniform}});const b=this._device.createBindGroup({label:"oidn/input/bindings",layout:a.inputPipeline.getBindGroupLayout(0),entries:k}),_=m.beginComputePass(x("oidn/input-pack",0));_.setPipeline(a.inputPipeline),_.setBindGroup(0,b),_.dispatchWorkgroups(Math.ceil(t/J),Math.ceil(i/J),z(this._model.inputChannels)),_.end()}a.plan.plannedNodes.forEach(({node:k,outputShape:b},_)=>{var v;const B=m.beginComputePass(x(`oidn/${a.plan.nodes[_].id}`,_+(u?0:1)));if(B.setPipeline(a.nodePipelines[_]),B.setBindGroup(0,a.nodeBindings[_]),k.op==="maxPool2d"&&this._coalescedPool()){const C=Math.ceil(b.width*z(b.channels)/J),M=this._device.limits.maxComputeWorkgroupsPerDimension;B.dispatchWorkgroups(Math.min(C,M),Math.ceil(b.height/J),Math.ceil(C/M))}else if(a.nodeKernels[_]==="subgroup-matrix")B.dispatchWorkgroups(Math.ceil(b.width*(k.op==="fusedConvReluMaxPool2d"?2:1)/Ke),Math.ceil(b.height*(k.op==="fusedConvReluMaxPool2d"?2:1)/Ve),Math.ceil(z(b.channels)/(a.nodeFragments[_]*this.subgroupMatrix.size/4)));else if((v=a.nodeQuads)!=null&&v[_]){const C=k.op==="fusedConvReluMaxPool2d",M=C?k.conv.id:k.id,P=z(this._model.convChannels.get(M).inputChannels),I=C?2:1,S=k.op==="fusedUpsampleConcatConv2d"?ce:this._quadTileHeight(P);B.dispatchWorkgroups(Math.ceil(b.width*I/me),Math.ceil(b.height*I/S))}else if(a.nodeKernels[_]==="implicit-gemm"){const C=fe(this._gemmForOutput(z(b.channels))),M=k.op==="fusedUpsampleConcatConv2d"&&this._subPixelDecoder(k)!==void 0;B.dispatchWorkgroups(Math.ceil((M?Math.ceil(b.width/2)*Math.ceil(b.height/2):b.width*b.height)/C.tileM),Math.ceil(z(b.channels)/C.tileNBlocks),M?4:1)}else B.dispatchWorkgroups(Math.ceil(b.width/J),Math.ceil(b.height/J),z(b.channels));B.end()}),h&&(m.resolveQuerySet(h,0,c,f,0),m.copyBufferToBuffer(f,0,$,0,g)),n&&(w=n(p)),this._device.queue.submit([m.finish()])}catch(m){throw this._releaseBuffer($),this._releaseBuffer(f),this._releaseQuerySet(h),m}return h&&(this._profileOperations++,this._readProfile(h,f,$,d)),w}_readProfile(e,t,i,u){this._releaseQuerySet(e),this._releaseBuffer(t),this._releaseBuffer(i),this._profileOperations--}_releaseBuffer(e){this._resources.release("gpu-buffer",e,()=>e.destroy())}_releaseQuerySet(e){this._resources.release("gpu-query-set",e,()=>e.destroy())}_destroyExecution(e){e.slots.forEach(t=>this._releaseBuffer(t.buffer)),e.ownedBuffers.forEach(t=>this._releaseBuffer(t))}getResourceInfo(){return this._resources.snapshot(this._retiredExecutions.size+this._profileOperations)}dispose(){if(!this._disposed){this._disposed=!0;for(const e of this._packedConvs.values())this._releaseBuffer(e.weights),this._releaseBuffer(e.bias);this._packedConvs.clear();for(const e of this._executionCache.values())this._destroyExecution(e);this._executionCache.clear();for(const e of this._retiredExecutions)this._destroyExecution(e);this._retiredExecutions.clear()}}}function hr(o,e){return wo(o,e)}function fr(o,e){return go(o,e)}const xo=new WeakMap;class _o extends dr{constructor(e,t,i){super(e,t,i,!0),y(this,"_lastExecutionProfile")}execute(e,t,i){return super.execute(e,t,i)}executeTile(e,t,i,u,r){return this._execute(t??[],i,u,t===void 0,e,n=>r(n))}get _asyncDevice(){return this._device}get _pipelinePromises(){let e=xo.get(this._device);return e||(e=new Map,xo.set(this._device,e)),e}getLastExecutionProfile(){return this._lastExecutionProfile}_pipelineAsync(e,t){const i=this._pipelineCache.get(e);if(i)return Promise.resolve(i);const u=this._pipelinePromises.get(e);if(u)return u;const r=this._asyncDevice.createComputePipelineAsync({label:`oidn/${e}`,layout:"auto",compute:{module:this._device.createShaderModule({label:`oidn/${e}`,code:t}),entryPoint:"main"}}).then(n=>(this._pipelineCache.set(e,n),this._pipelinePromises.delete(e),n),n=>{throw this._pipelinePromises.delete(e),n});return this._pipelinePromises.set(e,r),r}_retireExecution(e){this._retiredExecutions.add(e),this._asyncDevice.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>{this._retiredExecutions.delete(e),this._destroyExecution(e)})}async prepare(){if(this._disposed)throw new Error("Native OIDN executor is disposed");const e=kt(this._model,this.subgroupMatrix?{fuseConvPool:!1}:this._convPoolOptions()),t=this._model.inputChannels/3,i=[{key:`pack/${this.precision}/${t}`,code:fo(this.precision,t)},...e.nodes.map(u=>this._nodePipelineSpec(u,u.id===e.spec.output))];await Promise.all(i.map(({key:u,code:r})=>this._pipelineAsync(u,r)))}_readProfile(e,t,i,u){this._lastExecutionProfile=(async()=>{try{await i.mapAsync(io.READ);const r=new Uint32Array(i.getMappedRange()),n=a=>r[a*2+1]*4294967296+r[a*2],s=u.map((a,p)=>({id:a,durationMs:(n(p*2+1)-n(p*2))/1e6}));return{totalMs:s.reduce((a,p)=>a+p.durationMs,0),layers:s}}finally{i.mapState==="mapped"&&i.unmap(),this._releaseQuerySet(e),this._releaseBuffer(t),this._releaseBuffer(i),this._profileOperations--}})()}async executeCPU(e,t,i){const u=t*i*this._model.inputChannels;if(e.length!==u)throw new Error(`Native OIDN CPU input has ${e.length} values, expected ${u}`);const r=this._execution(t,i),n=this._model.inputChannels/3,s=t*i;r.cpuInputBuffers||(r.cpuInputBuffers=Array.from({length:n},(c,h)=>{const g=this._device.createBuffer({label:`oidn/cpu-input/${t}x${i}/${h}`,size:s*16,usage:ne.STORAGE|ne.COPY_DST});return this._resources.track("gpu-buffer",g),r.ownedBuffers.push(g),g}),r.cpuReadbackBuffer=this._device.createBuffer({label:`oidn/cpu-readback/${t}x${i}`,size:s*16,usage:ne.COPY_DST|ne.MAP_READ}),this._resources.track("gpu-buffer",r.cpuReadbackBuffer),r.ownedBuffers.push(r.cpuReadbackBuffer));for(let c=0;c<n;c++){const h=new Float32Array(s*4);for(let g=0;g<s;g++){const f=g*this._model.inputChannels+c*3,$=g*4;h[$]=e[f],h[$+1]=e[f+1],h[$+2]=e[f+2]}this._device.queue.writeBuffer(r.cpuInputBuffers[c],0,new Uint8Array(h.buffer,h.byteOffset,h.byteLength))}const a=super.execute(r.cpuInputBuffers,t,i),p=this._device.createCommandEncoder({label:`oidn/cpu-readback/${t}x${i}`});p.copyBufferToBuffer(a,0,r.cpuReadbackBuffer,0,s*16),this._device.queue.submit([p.finish()]),await r.cpuReadbackBuffer.mapAsync(io.READ);const d=new Float32Array(r.cpuReadbackBuffer.getMappedRange()),l=new Float32Array(s*3);for(let c=0;c<s;c++)l[c*3]=d[c*4],l[c*3+1]=d[c*4+1],l[c*3+2]=d[c*4+2];return r.cpuReadbackBuffer.unmap(),l}}const gr="This is not an object",mr="This is not a Float16Array object",bo="This constructor is not a subclass of Float16Array",yo="The constructor property value is not an object",$r="Species constructor didn't return TypedArray object",vr="Derived constructor created TypedArray object which was too small length",ft="Attempting to access detached ArrayBuffer",pi="Cannot convert undefined or null to object",ci="Cannot mix BigInt and other types, use explicit conversions",ko="@@iterator property is not callable",Bo="Reduce of empty array with no initial value",wr="The comparison function must be either a function or undefined",di="Offset is out of bounds";function H(o){return(e,...t)=>le(o,e,t)}function Ze(o,e){return H(Je(o,e).get)}const{apply:le,construct:gt,defineProperty:xr,get:hi,getOwnPropertyDescriptor:Je,getPrototypeOf:mt,has:fi,ownKeys:Io,set:Co,setPrototypeOf:Po}=Reflect,_r=Proxy,{EPSILON:br,MAX_SAFE_INTEGER:Mo,isFinite:So,isNaN:et}=Number,{iterator:ye,species:yr,toStringTag:gi,for:kr}=Symbol,tt=Object,{create:Pt,defineProperty:$t,freeze:Br,is:To}=tt,mi=tt.prototype,Ir=mi.__lookupGetter__?H(mi.__lookupGetter__):(o,e)=>{if(o==null)throw G(pi);let t=tt(o);do{const i=Je(t,e);if(i!==void 0)return Me(i,"get")?i.get:void 0}while((t=mt(t))!==null)},Me=tt.hasOwn||H(mi.hasOwnProperty),Eo=Array,zo=Eo.isArray,Mt=Eo.prototype,Cr=H(Mt.join),Pr=H(Mt.push),Mr=H(Mt.toLocaleString),$i=Mt[ye],Sr=H($i),{abs:Tr,trunc:Wo}=Math,St=ArrayBuffer,Er=St.isView,Oo=St.prototype,zr=H(Oo.slice),Wr=Ze(Oo,"byteLength"),vi=typeof SharedArrayBuffer<"u"?SharedArrayBuffer:null,Or=vi&&Ze(vi.prototype,"byteLength"),wi=mt(Uint8Array),Dr=wi.from,ie=wi.prototype,Ar=ie[ye],Ur=H(ie.keys),Xr=H(ie.values),Lr=H(ie.entries),Nr=H(ie.set),Do=H(ie.reverse),Yr=H(ie.fill),Fr=H(ie.copyWithin),Ao=H(ie.sort),vt=H(ie.slice),Hr=H(ie.subarray),oe=Ze(ie,"buffer"),Ne=Ze(ie,"byteOffset"),O=Ze(ie,"length"),Uo=Ze(ie,gi),jr=Uint8Array,de=Uint16Array,Xo=(...o)=>le(Dr,de,o),xi=Uint32Array,Gr=Float32Array,Ye=mt([][ye]()),Tt=H(Ye.next),Rr=H((function*(){})().next),qr=mt(Ye),G=TypeError,_i=RangeError,Lo=WeakSet,No=Lo.prototype,Kr=H(No.add),Vr=H(No.has),Et=WeakMap,bi=Et.prototype,zt=H(bi.get),Qr=H(bi.has),yi=H(bi.set),Yo=new Et,Zr=Pt(null,{next:{value:function(){const o=zt(Yo,this);return Tt(o)}},[ye]:{value:function(){return this}}});function Wt(o){if(o[ye]===$i&&Ye.next===Tt)return o;const e=Pt(Zr);return yi(Yo,e,Sr(o)),e}const Fo=new Et,Ho=Pt(qr,{next:{value:function(){const o=zt(Fo,this);return Rr(o)},writable:!0,configurable:!0}});for(const o of Io(Ye))o!=="next"&&$t(Ho,o,Je(Ye,o));function jo(o){const e=Pt(Ho);return yi(Fo,e,o),e}function Ot(o){return o!==null&&typeof o=="object"||typeof o=="function"}function Go(o){return o!==null&&typeof o=="object"}function Dt(o){return Uo(o)!==void 0}function ki(o){const e=Uo(o);return e==="BigInt64Array"||e==="BigUint64Array"}function Jr(o){try{return zo(o)?!1:(Wr(o),!0)}catch{return!1}}function Ro(o){if(vi===null)return!1;try{return Or(o),!0}catch{return!1}}function en(o){return Jr(o)||Ro(o)}function qo(o){return zo(o)?o[ye]===$i&&Ye.next===Tt:!1}function tn(o){return Dt(o)?o[ye]===Ar&&Ye.next===Tt:!1}function At(o){if(typeof o!="string")return!1;const e=+o;return o!==e+""||!So(e)?!1:e===Wo(e)}const Ut=kr("__Float16Array__");function on(o){if(!Go(o))return!1;const e=mt(o);if(!Go(e))return!1;const t=e.constructor;if(t===void 0)return!1;if(!Ot(t))throw G(yo);return fi(t,Ut)}const Bi=1/br;function un(o){return o+Bi-Bi}const Ko=6103515625e-14,rn=65504,Vo=.0009765625,Qo=Vo*Ko,nn=Vo*Bi;function an(o){const e=+o;if(!So(e)||e===0)return e;const t=e>0?1:-1,i=Tr(e);if(i<Ko)return t*un(i/Qo)*Qo;const u=(1+nn)*i,r=u-(u-i);return r>rn||et(r)?t*(1/0):t*r}const Zo=new St(4),Jo=new Gr(Zo),eu=new xi(Zo),ve=new de(512),we=new jr(512);for(let o=0;o<256;++o){const e=o-127;e<-24?(ve[o]=0,ve[o|256]=32768,we[o]=24,we[o|256]=24):e<-14?(ve[o]=1024>>-e-14,ve[o|256]=1024>>-e-14|32768,we[o]=-e-1,we[o|256]=-e-1):e<=15?(ve[o]=e+15<<10,ve[o|256]=e+15<<10|32768,we[o]=13,we[o|256]=13):e<128?(ve[o]=31744,ve[o|256]=64512,we[o]=24,we[o|256]=24):(ve[o]=31744,ve[o|256]=64512,we[o]=13,we[o|256]=13)}function ke(o){Jo[0]=an(o);const e=eu[0],t=e>>23&511;return ve[t]+((e&8388607)>>we[t])}const Ii=new xi(2048);for(let o=1;o<1024;++o){let e=o<<13,t=0;for(;!(e&8388608);)e<<=1,t-=8388608;e&=-8388609,t+=947912704,Ii[o]=e|t}for(let o=1024;o<2048;++o)Ii[o]=939524096+(o-1024<<13);const it=new xi(64);for(let o=1;o<31;++o)it[o]=o<<23;it[31]=1199570944,it[32]=2147483648;for(let o=33;o<63;++o)it[o]=2147483648+(o-32<<23);it[63]=3347054592;const tu=new de(64);for(let o=1;o<64;++o)o!==32&&(tu[o]=1024);function X(o){const e=o>>10;return eu[0]=Ii[tu[e]+(o&1023)]+it[e],Jo[0]}function Se(o){const e=+o;return et(e)||e===0?0:Wo(e)}function Ci(o){const e=Se(o);return e<0?0:e<Mo?e:Mo}function Xt(o,e){if(!Ot(o))throw G(gr);const t=o.constructor;if(t===void 0)return e;if(!Ot(t))throw G(yo);return t[yr]??e}function wt(o){if(Ro(o))return!1;try{return zr(o,0,0),!1}catch{}return!0}function iu(o,e){const t=et(o),i=et(e);if(t&&i)return 0;if(t)return 1;if(i||o<e)return-1;if(o>e)return 1;if(o===0&&e===0){const u=To(o,0),r=To(e,0);if(!u&&r)return-1;if(u&&!r)return 1}return 0}const Pi=2,Lt=new Et;function ot(o){return Qr(Lt,o)||!Er(o)&&on(o)}function D(o){if(!ot(o))throw G(mr)}function Nt(o,e){const t=ot(o),i=Dt(o);if(!t&&!i)throw G($r);if(typeof e=="number"){let u;if(t){const r=T(o);u=O(r)}else u=O(o);if(u<e)throw G(vr)}if(ki(o))throw G(ci)}function T(o){const e=zt(Lt,o);if(e!==void 0){const u=oe(e);if(wt(u))throw G(ft);return e}const t=o.buffer;if(wt(t))throw G(ft);const i=gt(N,[t,o.byteOffset,o.length],o.constructor);return zt(Lt,i)}function ou(o){const e=O(o),t=[];for(let i=0;i<e;++i)t[i]=X(o[i]);return t}const uu=new Lo;for(const o of Io(ie)){if(o===gi)continue;const e=Je(ie,o);Me(e,"get")&&typeof e.get=="function"&&Kr(uu,e.get)}const sn=Br({get(o,e,t){return At(e)&&Me(o,e)?X(hi(o,e)):Vr(uu,Ir(o,e))?hi(o,e):hi(o,e,t)},set(o,e,t,i){return At(e)&&Me(o,e)?Co(o,e,ke(t)):Co(o,e,t,i)},getOwnPropertyDescriptor(o,e){if(At(e)&&Me(o,e)){const t=Je(o,e);return t.value=X(t.value),t}return Je(o,e)},defineProperty(o,e,t){return At(e)&&Me(o,e)&&Me(t,"value")&&(t.value=ke(t.value)),xr(o,e,t)}});class N{constructor(e,t,i){let u;if(ot(e))u=gt(de,[T(e)],new.target);else if(Ot(e)&&!en(e)){let n,s;if(Dt(e)){n=e,s=O(e);const a=oe(e);if(wt(a))throw G(ft);if(ki(e))throw G(ci);const p=new St(s*Pi);u=gt(de,[p],new.target)}else{const a=e[ye];if(a!=null&&typeof a!="function")throw G(ko);a!=null?qo(e)?(n=e,s=e.length):(n=[...e],s=n.length):(n=e,s=Ci(n.length)),u=gt(de,[s],new.target)}for(let a=0;a<s;++a)u[a]=ke(n[a])}else u=gt(de,arguments,new.target);const r=new _r(u,sn);return yi(Lt,r,u),r}static from(e,...t){const i=this;if(!fi(i,Ut))throw G(bo);if(i===N){if(ot(e)&&t.length===0){const d=T(e),l=new de(oe(d),Ne(d),O(d));return new N(oe(vt(l)))}if(t.length===0)return new N(oe(Xo(e,ke)));const a=t[0],p=t[1];return new N(oe(Xo(e,function(d,...l){return ke(le(a,this,[d,...Wt(l)]))},p)))}let u,r;const n=e[ye];if(n!=null&&typeof n!="function")throw G(ko);if(n!=null)qo(e)?(u=e,r=e.length):tn(e)?(u=e,r=O(e)):(u=[...e],r=u.length);else{if(e==null)throw G(pi);u=tt(e),r=Ci(u.length)}const s=new i(r);if(t.length===0)for(let a=0;a<r;++a)s[a]=u[a];else{const a=t[0],p=t[1];for(let d=0;d<r;++d)s[d]=le(a,p,[u[d],d])}return s}static of(...e){const t=this;if(!fi(t,Ut))throw G(bo);const i=e.length;if(t===N){const r=new N(i),n=T(r);for(let s=0;s<i;++s)n[s]=ke(e[s]);return r}const u=new t(i);for(let r=0;r<i;++r)u[r]=e[r];return u}keys(){D(this);const e=T(this);return Ur(e)}values(){D(this);const e=T(this);return jo((function*(){for(const t of Xr(e))yield X(t)})())}entries(){D(this);const e=T(this);return jo((function*(){for(const[t,i]of Lr(e))yield[t,X(i)]})())}at(e){D(this);const t=T(this),i=O(t),u=Se(e),r=u>=0?u:i+u;if(!(r<0||r>=i))return X(t[r])}with(e,t){D(this);const i=T(this),u=O(i),r=Se(e),n=r>=0?r:u+r,s=+t;if(n<0||n>=u)throw _i(di);const a=new de(oe(i),Ne(i),O(i)),p=new N(oe(vt(a))),d=T(p);return d[n]=ke(s),p}map(e,...t){D(this);const i=T(this),u=O(i),r=t[0],n=Xt(i,N);if(n===N){const a=new N(u),p=T(a);for(let d=0;d<u;++d){const l=X(i[d]);p[d]=ke(le(e,r,[l,d,this]))}return a}const s=new n(u);Nt(s,u);for(let a=0;a<u;++a){const p=X(i[a]);s[a]=le(e,r,[p,a,this])}return s}filter(e,...t){D(this);const i=T(this),u=O(i),r=t[0],n=[];for(let p=0;p<u;++p){const d=X(i[p]);le(e,r,[d,p,this])&&Pr(n,d)}const s=Xt(i,N),a=new s(n);return Nt(a),a}reduce(e,...t){D(this);const i=T(this),u=O(i);if(u===0&&t.length===0)throw G(Bo);let r,n;t.length===0?(r=X(i[0]),n=1):(r=t[0],n=0);for(let s=n;s<u;++s)r=e(r,X(i[s]),s,this);return r}reduceRight(e,...t){D(this);const i=T(this),u=O(i);if(u===0&&t.length===0)throw G(Bo);let r,n;t.length===0?(r=X(i[u-1]),n=u-2):(r=t[0],n=u-1);for(let s=n;s>=0;--s)r=e(r,X(i[s]),s,this);return r}forEach(e,...t){D(this);const i=T(this),u=O(i),r=t[0];for(let n=0;n<u;++n)le(e,r,[X(i[n]),n,this])}find(e,...t){D(this);const i=T(this),u=O(i),r=t[0];for(let n=0;n<u;++n){const s=X(i[n]);if(le(e,r,[s,n,this]))return s}}findIndex(e,...t){D(this);const i=T(this),u=O(i),r=t[0];for(let n=0;n<u;++n){const s=X(i[n]);if(le(e,r,[s,n,this]))return n}return-1}findLast(e,...t){D(this);const i=T(this),u=O(i),r=t[0];for(let n=u-1;n>=0;--n){const s=X(i[n]);if(le(e,r,[s,n,this]))return s}}findLastIndex(e,...t){D(this);const i=T(this),u=O(i),r=t[0];for(let n=u-1;n>=0;--n){const s=X(i[n]);if(le(e,r,[s,n,this]))return n}return-1}every(e,...t){D(this);const i=T(this),u=O(i),r=t[0];for(let n=0;n<u;++n)if(!le(e,r,[X(i[n]),n,this]))return!1;return!0}some(e,...t){D(this);const i=T(this),u=O(i),r=t[0];for(let n=0;n<u;++n)if(le(e,r,[X(i[n]),n,this]))return!0;return!1}set(e,...t){D(this);const i=T(this),u=Se(t[0]);if(u<0)throw _i(di);if(e==null)throw G(pi);if(ki(e))throw G(ci);if(ot(e))return Nr(T(this),T(e),u);if(Dt(e)){const a=oe(e);if(wt(a))throw G(ft)}const r=O(i),n=tt(e),s=Ci(n.length);if(u===1/0||s+u>r)throw _i(di);for(let a=0;a<s;++a)i[a+u]=ke(n[a])}reverse(){D(this);const e=T(this);return Do(e),this}toReversed(){D(this);const e=T(this),t=new de(oe(e),Ne(e),O(e)),i=new N(oe(vt(t))),u=T(i);return Do(u),i}fill(e,...t){D(this);const i=T(this);return Yr(i,ke(e),...Wt(t)),this}copyWithin(e,t,...i){D(this);const u=T(this);return Fr(u,e,t,...Wt(i)),this}sort(e){D(this);const t=T(this),i=e!==void 0?e:iu;return Ao(t,(u,r)=>i(X(u),X(r))),this}toSorted(e){D(this);const t=T(this);if(e!==void 0&&typeof e!="function")throw new G(wr);const i=e!==void 0?e:iu,u=new de(oe(t),Ne(t),O(t)),r=new N(oe(vt(u))),n=T(r);return Ao(n,(s,a)=>i(X(s),X(a))),r}slice(e,t){D(this);const i=T(this),u=Xt(i,N);if(u===N){const g=new de(oe(i),Ne(i),O(i));return new N(oe(vt(g,e,t)))}const r=O(i),n=Se(e),s=t===void 0?r:Se(t);let a;n===-1/0?a=0:n<0?a=r+n>0?r+n:0:a=r<n?r:n;let p;s===-1/0?p=0:s<0?p=r+s>0?r+s:0:p=r<s?r:s;const d=p-a>0?p-a:0,l=new u(d);if(Nt(l,d),d===0)return l;const c=oe(i);if(wt(c))throw G(ft);let h=0;for(;a<p;)l[h]=X(i[a]),++a,++h;return l}subarray(e,t){D(this);const i=T(this),u=Xt(i,N),r=new de(oe(i),Ne(i),O(i)),n=Hr(r,e,t),s=new u(oe(n),Ne(n),O(n));return Nt(s),s}indexOf(e,...t){D(this);const i=T(this),u=O(i);let r=Se(t[0]);if(r===1/0)return-1;r<0&&(r+=u,r<0&&(r=0));for(let n=r;n<u;++n)if(Me(i,n)&&X(i[n])===e)return n;return-1}lastIndexOf(e,...t){D(this);const i=T(this),u=O(i);let r=t.length>=1?Se(t[0]):u-1;if(r===-1/0)return-1;r>=0?r=r<u-1?r:u-1:r+=u;for(let n=r;n>=0;--n)if(Me(i,n)&&X(i[n])===e)return n;return-1}includes(e,...t){D(this);const i=T(this),u=O(i);let r=Se(t[0]);if(r===1/0)return!1;r<0&&(r+=u,r<0&&(r=0));const n=et(e);for(let s=r;s<u;++s){const a=X(i[s]);if(n&&et(a)||a===e)return!0}return!1}join(e){D(this);const t=T(this),i=ou(t);return Cr(i,e)}toLocaleString(...e){D(this);const t=T(this),i=ou(t);return Mr(i,...Wt(e))}get[gi](){if(ot(this))return"Float16Array"}}$t(N,"BYTES_PER_ELEMENT",{value:Pi}),$t(N,Ut,{}),Po(N,wi);const Yt=N.prototype;$t(Yt,"BYTES_PER_ELEMENT",{value:Pi}),$t(Yt,ye,{value:Yt.values,writable:!0,configurable:!0}),Po(Yt,ie);const ru=new WeakMap;function ln(o,e){let t=ru.get(o);t||(t=new Map,ru.set(o,t));let i=t.get(e);if(!i){const u=o.createShaderModule({label:`oidn/webnn/input-pack/${e}`,code:dn(e)}),r=o.createShaderModule({label:"oidn/webnn/output-unpack",code:hn()});i={input:o.createComputePipeline({label:`oidn/webnn/input-pack/${e}`,layout:"auto",compute:{module:u,entryPoint:"main"}}),output:o.createComputePipeline({label:"oidn/webnn/output-unpack",layout:"auto",compute:{module:r,entryPoint:"main"}})},t.set(e,i)}return i}const Oe=8;function nu(o,e){return Math.ceil(o/e)*e}function pn(o,e,t,i){const u=o.createBuffer({label:e,size:nu(t.byteLength,4),usage:i,mappedAtCreation:!0});return new Uint8Array(u.getMappedRange()).set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),u.unmap(),u}function au(o,e,t){const i=new Uint32Array(nu(t.length,4));return i.set(t),pn(o,e,i,GPUBufferUsage.UNIFORM)}function Mi(o,e,t,i){var u,r,n,s;return!!((s=(n=(r=(u=o?.[e])==null?void 0:u[t])==null?void 0:r.dataTypes)==null?void 0:n.includes)!=null&&s.call(n,i))}function cn(o,e){if(e==="fp16"&&o.desc.dataType==="Float16")return new Uint8Array(o.data.buffer,o.data.byteOffset,o.data.byteLength);if(e==="fp32"&&o.desc.dataType==="Float32")return new Uint8Array(o.data.buffer,o.data.byteOffset,o.data.byteLength);const t=o.desc.dataType==="Float32"?new Float32Array(o.data.buffer,o.data.byteOffset,o.data.byteLength/4):new N(o.data.buffer,o.data.byteOffset,o.data.byteLength/2),i=e==="fp16"?new N(t):new Float32Array(t);return new Uint8Array(i.buffer,i.byteOffset,i.byteLength)}function dn(o){const e=Array.from({length:o},(i,u)=>`@group(0) @binding(${u}) var<storage, read> input${u}: array<vec4<f32>>;`).join(`
`),t=Array.from({length:o},(i,u)=>{const r=u*3;return`if (channel < ${r+3}u) {
      return input${u}[pixel][channel - ${r}u];
    }`}).join(`
  `);return`enable f16;
struct Params { width: u32, height: u32, channels: u32, padding: u32 }
${e}
@group(0) @binding(${o}) var<storage, read_write> outputData: array<f16>;
@group(0) @binding(${o+1}) var<uniform> params: Params;

fn readChannel(pixel: u32, channel: u32) -> f32 {
  ${t}
  return 0.0;
}

@compute @workgroup_size(${Oe}, ${Oe}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.width || gid.y >= params.height || gid.z >= params.channels) {
    return;
  }
  let pixel = gid.y * params.width + gid.x;
  let outputIndex = (gid.z * params.height + gid.y) * params.width + gid.x;
  outputData[outputIndex] = f16(readChannel(pixel, gid.z));
}
`}function hn(){return`enable f16;
struct Params { width: u32, height: u32, padding0: u32, padding1: u32 }
@group(0) @binding(0) var<storage, read> inputData: array<f16>;
@group(0) @binding(1) var<storage, read_write> outputData: array<vec4<f32>>;
@group(0) @binding(2) var<uniform> params: Params;

@compute @workgroup_size(${Oe}, ${Oe}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.width || gid.y >= params.height) { return; }
  let pixel = gid.y * params.width + gid.x;
  let plane = params.width * params.height;
  outputData[pixel] = vec4<f32>(
    f32(inputData[pixel]),
    f32(inputData[plane + pixel]),
    f32(inputData[plane * 2u + pixel]),
    0.0
  );
}
`}function fn(o,e){if(e==="fp32")throw new Error("OIDN WebNN GPU interop currently requires FP16 exportable tensors");if(!o.features.has("shader-f16"))throw new Error("OIDN WebNN requires shader-f16 on the shared GPUDevice");return"fp16"}function gn(o,e,t){return t==="relu"?o.relu(e):e}class su{constructor(e,t,i={}){y(this,"precision"),y(this,"support"),y(this,"_context"),y(this,"_builderConstructor"),y(this,"_shapeCache",new Map),y(this,"_shapePromises",new Map),y(this,"_retiredExecutions",new Set),y(this,"_pendingCreationCount",0),y(this,"_shapeCacheSize"),y(this,"_clock",0),y(this,"_inputPipeline"),y(this,"_outputPipeline"),y(this,"_resources",new ro),y(this,"_disposed",!1),this._device=e,this._model=t,this.precision=fn(e,i.precision??"auto"),this._shapeCacheSize=Math.max(1,i.shapeCacheSize??2),this.support={available:!1,fp16Conv:!1,gpuInterop:!1};const u=ln(e,t.inputChannels/3);this._inputPipeline=u.input,this._outputPipeline=u.output}async prepare(){var e,t,i;if(this._disposed)throw new Error("OIDN WebNN executor is disposed");const u=(e=globalThis.navigator)==null?void 0:e.ml,r=globalThis.MLGraphBuilder;if(!(u!=null&&u.createContext)||typeof r!="function")throw this.support.reason="WebNN is not exposed by this browser",new Error(this.support.reason);this._builderConstructor=r;try{try{this._context=await u.createContext({deviceType:"gpu",powerPreference:"high-performance"})}catch{this._context=await u.createContext({deviceType:"gpu"})}if(this._resources.track("ml-context",this._context),this._disposed)throw new Error("OIDN WebNN executor is disposed");if(typeof this._context.createExportableTensor!="function"||typeof this._context.exportToGPU!="function")throw this.support.reason="WebNN WebGPU tensor interop is unavailable",new Error(this.support.reason);const n=((i=(t=this._context).opSupportLimits)==null?void 0:i.call(t))??{};if(this.support.fp16Conv=Mi(n,"conv2d","input","float16")&&Mi(n,"conv2d","filter","float16")&&Mi(n,"conv2d","output","float16"),!this.support.fp16Conv)throw this.support.reason="WebNN does not support FP16 conv2d",new Error(this.support.reason);let s,a;try{s=this._resources.track("ml-tensor",await this._context.createExportableTensor({dataType:"float16",shape:[4]},this._device)),a=this._resources.track("gpu-buffer",await this._context.exportToGPU(s)),this.support.gpuInterop=!0}catch(p){throw this.support.reason=`WebNN FP16 WebGPU interop failed: ${String(p)}`,new Error(this.support.reason)}finally{this._releaseBuffer(a),this._releaseTensor(s)}this.support.available=!0}catch(n){throw this._releaseContext(),n}}_constant(e,t){return e.constant({dataType:"float16",shape:[...t.desc.dims]},cn(t,this.precision))}async _createExecution(e,t){if(this._disposed)throw new Error("OIDN WebNN executor is disposed");const i=new this._builderConstructor(this._context),u=new Map,r=new Map;u.set(this._model.spec.input,i.input("input",{dataType:"float16",shape:[1,this._model.inputChannels,t,e]})),r.set(this._model.spec.input,[this._model.inputChannels,t,e]);for(const c of this._model.spec.nodes){let h,g;if(c.op==="conv2d"){const f=r.get(c.input),$=this._model.convTensors.get(c.id),x=i.conv2d(u.get(c.input),this._constant(i,$.weight),{bias:this._constant(i,$.bias),padding:[1,1,1,1],inputLayout:"nchw",filterLayout:"oihw"});h=gn(i,x,c.activation),g=[$.outputChannels,f[1],f[2]]}else if(c.op==="maxPool2d"){const f=r.get(c.input);h=i.maxPool2d(u.get(c.input),{windowDimensions:[2,2],strides:[2,2],padding:[0,f[1]%2,0,f[2]%2],layout:"nchw"}),g=[f[0],Math.ceil(f[1]/2),Math.ceil(f[2]/2)]}else if(c.op==="upsample2d"){const f=r.get(c.input);h=i.resample2d(u.get(c.input),{mode:"nearest-neighbor",axes:[2,3],scales:[2,2]}),g=[f[0],f[1]*2,f[2]*2]}else{const f=c.inputs.map($=>r.get($));if(f.some($=>$[1]!==f[0][1]||$[2]!==f[0][2]))throw new Error(`WebNN concat ${c.id} has mismatched spatial shapes`);h=i.concat(c.inputs.map($=>u.get($)),1),g=[f.reduce(($,x)=>$+x[0],0),f[0][1],f[0][2]]}u.set(c.id,h),r.set(c.id,g)}let n,s,a,p,d,l;try{return n=this._resources.track("ml-graph",await i.build({output:u.get(this._model.spec.output)})),s=this._resources.track("ml-tensor",await this._context.createExportableTensor({dataType:"float16",shape:[1,this._model.inputChannels,t,e],writable:!0},this._device)),a=this._resources.track("ml-tensor",await this._context.createExportableTensor({dataType:"float16",shape:[1,this._model.outputChannels,t,e],readable:!0},this._device)),p=this._resources.track("gpu-buffer",this._device.createBuffer({label:`oidn/webnn/output/${e}x${t}`,size:e*t*4*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST})),d=this._resources.track("gpu-buffer",au(this._device,`oidn/webnn/input/${e}x${t}`,[e,t,this._model.inputChannels])),l=this._resources.track("gpu-buffer",au(this._device,`oidn/webnn/output/${e}x${t}`,[e,t])),{graph:n,inputTensor:s,outputTensor:a,outputBuffer:p,inputUniform:d,outputUniform:l,width:e,height:t,lastUsed:++this._clock}}catch(c){throw this._releaseBuffer(l),this._releaseBuffer(d),this._releaseBuffer(p),this._releaseTensor(a),this._releaseTensor(s),this._releaseGraph(n),c}}async _execution(e,t){const i=`${e}x${t}`;let u=this._shapeCache.get(i);if(!u){let r=this._shapePromises.get(i);r||(r=(async()=>{this._pendingCreationCount++;try{return await this._createExecution(e,t)}finally{this._pendingCreationCount--}})(),this._shapePromises.set(i,r));try{if(u=await r,this._disposed)throw this._destroyExecution(u),new Error("OIDN WebNN executor is disposed");this._shapeCache.set(i,u)}finally{this._shapePromises.get(i)===r&&this._shapePromises.delete(i)}if(this._shapeCache.size>this._shapeCacheSize){const n=[...this._shapeCache.entries()].filter(([s])=>s!==i).sort((s,a)=>s[1].lastUsed-a[1].lastUsed)[0];n&&(this._shapeCache.delete(n[0]),this._retireExecution(n[1]))}}return u.lastUsed=++this._clock,u}async prewarm(e){for(const t of e)await this._execution(t.width,t.height)}async execute(e,t,i){const u=this._model.inputChannels/3;if(e.length!==u)throw new Error(`OIDN WebNN expected ${u} input buffers, got ${e.length}`);const r=await this._execution(t,i),n=this._resources.track("gpu-buffer",await this._context.exportToGPU(r.inputTensor));try{const a=e.map((c,h)=>({binding:h,resource:{buffer:c}}));a.push({binding:u,resource:{buffer:n}}),a.push({binding:u+1,resource:{buffer:r.inputUniform}});const p=this._device.createBindGroup({label:"oidn/webnn/input-bindings",layout:this._inputPipeline.getBindGroupLayout(0),entries:a}),d=this._device.createCommandEncoder({label:"oidn/webnn/input-pack"}),l=d.beginComputePass();l.setPipeline(this._inputPipeline),l.setBindGroup(0,p),l.dispatchWorkgroups(Math.ceil(t/Oe),Math.ceil(i/Oe),this._model.inputChannels),l.end(),this._device.queue.submit([d.finish()])}finally{this._releaseBuffer(n)}this._context.dispatch(r.graph,{input:r.inputTensor},{output:r.outputTensor});const s=this._resources.track("gpu-buffer",await this._context.exportToGPU(r.outputTensor));try{const a=this._device.createBindGroup({label:"oidn/webnn/output-bindings",layout:this._outputPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:s}},{binding:1,resource:{buffer:r.outputBuffer}},{binding:2,resource:{buffer:r.outputUniform}}]}),p=this._device.createCommandEncoder({label:"oidn/webnn/output-unpack"}),d=p.beginComputePass();d.setPipeline(this._outputPipeline),d.setBindGroup(0,a),d.dispatchWorkgroups(Math.ceil(t/Oe),Math.ceil(i/Oe)),d.end(),this._device.queue.submit([p.finish()])}finally{this._releaseBuffer(s)}return r.outputBuffer}async executeCPU(e,t,i){const u=await this._execution(t,i),r=t*i,n=new N(r*this._model.inputChannels);for(let p=0;p<r;p++)for(let d=0;d<this._model.inputChannels;d++)n[d*r+p]=e[p*this._model.inputChannels+d];this._context.writeTensor(u.inputTensor,n),this._context.dispatch(u.graph,{input:u.inputTensor},{output:u.outputTensor});const s=new N(await this._context.readTensor(u.outputTensor)),a=new Float32Array(r*this._model.outputChannels);for(let p=0;p<r;p++)for(let d=0;d<this._model.outputChannels;d++)a[p*this._model.outputChannels+d]=s[d*r+p];return a}_destroyExecution(e){this._releaseGraph(e.graph),this._releaseTensor(e.inputTensor),this._releaseTensor(e.outputTensor),this._releaseBuffer(e.outputBuffer),this._releaseBuffer(e.inputUniform),this._releaseBuffer(e.outputUniform)}_retireExecution(e){this._retiredExecutions.add(e),this._device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>{this._retiredExecutions.delete(e),this._destroyExecution(e)})}_releaseBuffer(e){this._resources.release("gpu-buffer",e,()=>e.destroy())}_releaseTensor(e){this._resources.release("ml-tensor",e,()=>e.destroy())}_releaseGraph(e){this._resources.release("ml-graph",e,()=>{var t;return(t=e.destroy)==null?void 0:t.call(e)})}_releaseContext(){this._resources.release("ml-context",this._context,()=>{var e,t;return(t=(e=this._context).destroy)==null?void 0:t.call(e)})}getResourceInfo(){return this._resources.snapshot(this._pendingCreationCount+this._retiredExecutions.size)}dispose(){if(!this._disposed){this._disposed=!0;for(const e of this._shapeCache.values())this._destroyExecution(e);this._shapeCache.clear();for(const e of this._retiredExecutions)this._destroyExecution(e);this._retiredExecutions.clear(),this._shapePromises.clear(),this._releaseContext()}}}const mn=100;function Fe(o,e){return Math.ceil(o/e)*e}function Ft(o){return o.data instanceof GPUBuffer||o.data instanceof GPUTexture}class lu{constructor(e,t,i={}){y(this,"_device"),y(this,"_aux"),y(this,"_hdr"),y(this,"_hdrTransfer"),y(this,"_dataProcessGPU"),y(this,"_nativeExecutor"),y(this,"_webNNExecutor"),y(this,"_modelSpec"),y(this,"_inputChannels"),y(this,"_engine"),y(this,"_dynamicTileController"),y(this,"_lastExecution"),y(this,"_profileNextImage",!1),y(this,"_lastImageProfile"),y(this,"_activeExecutionFailures",new Set),y(this,"_deviceLostObserved",!1),y(this,"_deviceLostSettled",!1),y(this,"_deviceLostReason"),this._aux=i.aux||!1,this._hdr=i.hdr||!1,this._hdrTransfer=i.hdrTransfer??"pu",this._engine=i.engine??"auto";const u=i.modelSpec??ii(e),r=Ji(e,u);this._modelSpec=r.spec,this._inputChannels=r.inputChannels;const n=this._aux?9:3;if(r.inputChannels!==n)throw new Error(`OIDN model expects ${r.inputChannels} input channels, but aux=${this._aux} provides ${n}`);this._dynamicTileController=new Su(i.maxTileSize??512,i.dynamicTile),this._device=t,this._observeDeviceLoss(),this._engine==="webnn"?this._webNNExecutor=new su(this._device,r,{precision:i.precision}):this._nativeExecutor=new _o(this._device,r,{precision:i.precision,kernel:i.kernel,gemm:i.gemm,subgroupMatrix:i.subgroupMatrix})}getDevice(){return this._device}async prepare(){if(this._webNNExecutor){await this._webNNExecutor.prepare();const e=Fe(this._modelSpec.receptiveField/2,Z),t=[this._dynamicTileController.tileSize,this._dynamicTileController.minTileSize];await this._webNNExecutor.prewarm([...new Set(t)].map(i=>({width:i+2*e,height:i+2*e})));return}await this._nativeExecutor.prepare()}async prepareForImage(e,t,i={}){var u,r;const n=Fe(this._modelSpec.receptiveField/2,Z),s=i.tileOverlap===void 0?n:Fe(Math.max(0,i.tileOverlap),Z),a=ti(e,t,i.wholeImage?Fe(Math.max(e,t),Z):this._dynamicTileController.tileSize,s),p=[...new Map(a.tiles.map(({input:d})=>[`${d.width}x${d.height}`,{width:d.width,height:d.height}])).values()];await((u=this._webNNExecutor)==null?void 0:u.prewarm(p)),(r=this._nativeExecutor)==null||r.prewarm(p)}getRuntimeInfo(){var e;return{configuredEngine:this._engine,gpuEngine:this._webNNExecutor?"webnn":"wgsl",precision:(this._webNNExecutor??this._nativeExecutor).precision,kernel:this._nativeExecutor?{configured:this._nativeExecutor.kernelSetting,gemm:this._nativeExecutor.gemm,maxSpatialInputBlocks:this._nativeExecutor.maxSpatialInputBlocks,subgroupsAvailable:this._nativeExecutor.subgroupsAvailable,subgroupMatrix:this._nativeExecutor.subgroupMatrix}:void 0,webnn:(e=this._webNNExecutor)==null?void 0:e.support,resources:(this._webNNExecutor??this._nativeExecutor).getResourceInfo(),model:this._modelSpec.id,modelFamily:this._modelSpec.family,inputChannels:this._inputChannels,hdrTransfer:this._hdrTransfer,dynamicTile:{enabled:this._dynamicTileController.enabled,currentTileSize:this._dynamicTileController.tileSize,minTileSize:this._dynamicTileController.minTileSize,maxTileSize:this._dynamicTileController.maxTileSize,targetTileTimeMs:this._dynamicTileController.targetTileTimeMs},lastExecution:this._lastExecution,activeExecutionCount:this._activeExecutionFailures.size}}_observeDeviceLoss(){if(this._activeExecutionFailures??(this._activeExecutionFailures=new Set),this._deviceLostObserved)return;this._deviceLostObserved=!0;const e=this._device.lost;if(!e)return;const t=i=>{if(this._deviceLostSettled)return;this._deviceLostSettled=!0,this._deviceLostReason=i;const u=[...this._activeExecutionFailures];this._activeExecutionFailures.clear();for(const r of u)r(i)};e.then(i=>t(new Error(`WebGPU device lost: ${i.message}`)),t)}_registerExecutionFailure(e){return this._observeDeviceLoss(),this._activeExecutionFailures.add(e),this._deviceLostSettled&&(this._activeExecutionFailures.delete(e),queueMicrotask(()=>e(this._deviceLostReason))),()=>this._activeExecutionFailures.delete(e)}profileNextExecution(){return!this._nativeExecutor||!this._device.features.has("timestamp-query")?!1:(this._profileNextImage=!0,!0)}getLastExecutionProfile(){return this._lastImageProfile?Promise.resolve(this._lastImageProfile):void 0}_processImageData(e,t,i,u){const r=e.data,n=r.length/4,s=this._aux?9:3,a=new Float32Array(n*s);if(t&&!i||i&&!t)throw new Error("Normal map and albedo map are both required");if(t&&i&&(t.width!==i.width||t.height!==i.height||e.width!==t.width||e.height!==t.height))throw new Error("Image size mismatch");const p=t?.data,d=i?.data,l=p instanceof Float32Array?1:255,c=d instanceof Float32Array?1:255;for(let h=0;h<r.length;h+=4){const g=h/4*s;for(let f=0;f<3;f++)u?a[g+f]=r[h+f]:a[g+f]=r[h+f]/255,p&&(a[g+f+3]=p[h+f]/l),d&&(a[g+f+6]=d[h+f]/c)}return a}_processCPUTile(e,t,i,u,r,n){const s=Math.min(i.width,u-i.x),a=Math.min(i.height,r-i.y),p=s*t;let d=new Float32Array(p*a);for(let c=0;c<a;c++){const h=((c+i.y)*u+i.x)*t;d.set(e.subarray(h,h+p),c*p)}let l=1;if(n&&(l=bu({data:d,channels:t}),d=xu({data:d,channels:t,inputScale:l,transfer:this._hdrTransfer})),s!==i.width||a!==i.height){const c=i.width*t,h=new Float32Array(c*i.height);for(let g=0;g<a;g++){const f=g*p;h.set(d.subarray(f,f+p),g*c)}d=h}return{tileData:d,inputScale:l}}_writeTile(e,t,i,u,r,n){const{data:s,width:a}=e,p=i.x-t.x,d=i.y-t.y;for(let l=0;l<i.height;l++)for(let c=0;c<i.width;c++){const h=((l+d)*r+c+p)*3,g=((l+i.y)*a+(c+i.x))*4;for(let f=0;f<3;f++)n?s[g+f]=u[h+f]:s[g+f]=Math.min(Math.max(u[h+f]*255,0),255);e.data[g+3]=n?1:255}}async _executeTile(e,t,i,u,r,n,s,a,p){const d=this._aux?9:3,l=new ei(u.input.x,u.input.y,u.input.width,u.input.height),c=new ei(u.output.x,u.output.y,u.output.width,u.output.height),h=l.width,g=l.height,f=this._device;if(!(e instanceof Float32Array)){const m=this._dataProcessGPU??(this._dataProcessGPU=new ku(f,a,this._hdrTransfer)),k=this._nativeExecutor,b=k?f.createCommandEncoder({label:"oidn/tile"}):void 0,{color:_,albedo:v,normal:B}=e;m.setImageSize(n,s),m.setInputTile(l),r&&m.copyInputDataToOutput(_,b);let C;if(k&&b&&_ instanceof GPUBuffer&&(!this._aux||v instanceof GPUBuffer&&B instanceof GPUBuffer))m.forwardPacked(b,this._aux?[_,v,B]:[_],k.packedInputBuffer(h,g),k.precision,n,s,l,p);else{const P=m.forward(n,s,l,_,this._aux?v:void 0,this._aux?B:void 0,p,b);C=this._aux?[P.color,P.albedo,P.normal]:[P.color]}if(k&&b)return m.setOutputTile(c,l),k.executeTile(b,C,h,g,P=>m.inverse(P,_,b));const M=await this._webNNExecutor.execute(C,h,g);return m.setOutputTile(c,l),m.inverse(M,_)}const{tileData:$,inputScale:x}=this._processCPUTile(e,d,l,n,s,a);let w=await(this._webNNExecutor??this._nativeExecutor).executeCPU($,h,g);a&&(w=_u({data:w,channels:3,inputScale:x,transfer:this._hdrTransfer})),this._writeTile(i,l,c,w,l.width,a);for(let m=0;m<c.height;m++)for(let k=0;k<c.width;k++){const b=(m*c.width+k)*4,_=((m+c.y)*n+(k+c.x))*4;for(let v=0;v<4;v++)t.data[b+v]=i.data[_+v]}}tileExecute({color:e,albedo:t,normal:i,done:u,progress:r,denoiseAlpha:n,tileOverlap:s,wholeImage:a,scheduling:p="event-loop",error:d}){if(this._aux&&(!t||!i))throw new Error("Normal map and albedo map are both required");if(!this._aux&&(t||i))throw new Error("Normal map and albedo map are not required");const l=e.width,c=e.height,h=this._dynamicTileController.tileSize,g=a?Fe(Math.max(l,c),Z):h,f=Fe(this._modelSpec.receptiveField/2,Z),$=s===void 0?f:Fe(Math.max(0,s),Z),x=ti(l,c,g,$),w=x.tiles.length>1&&this._dynamicTileController.enabled,m=this._hdr||!1;let k;Ft(e)||(k=this._processImageData(e,t,i,m));function b(Y,K){return m?{data:new Float32Array(Y*K*4),width:Y,height:K}:new ImageData(Y,K)}const _=Ft(e)?void 0:b(l,c);let v="active",B,C,M=()=>!1;const P=()=>typeof performance>"u"?Date.now():performance.now(),I=P(),S=[],j=this._profileNextImage===!0;this._profileNextImage=!1;const ue=new Map,V=()=>{B!==void 0&&(clearTimeout(B),B=void 0),C!==void 0&&typeof cancelAnimationFrame<"u"&&(cancelAnimationFrame(C),C=void 0)},pe=Y=>{console.error("OIDN error callback failed",Y)},q=Y=>{if(v==="active")if(v="settled",V(),M(),d)try{Promise.resolve(d(Y)).catch(pe)}catch(K){pe(K)}else console.error("OIDN execution failed",Y)},ae=Y=>{if(p==="event-loop"||typeof requestAnimationFrame>"u")B=setTimeout(()=>{B=void 0,Y()},0);else{const K=()=>{V(),Y()};C=requestAnimationFrame(K),B=setTimeout(K,mn)}},Be=async Y=>{if(v!=="active")return;const K=x.tiles[Y],De=Ft(e)?void 0:b(K.output.width,K.output.height),He=P();j&&this._nativeExecutor.profileNextExecution();const je=await this._executeTile(Ft(e)?{color:e.data,albedo:t?.data,normal:i?.data}:k,De,_,K,Y===0&&x.tiles.length>1,l,c,m,n);if(v!=="active")return;const W=this._device.queue.onSubmittedWorkDone().then(P);if(W.catch(()=>{}),j){const te=await this._nativeExecutor.getLastExecutionProfile();for(const xe of te?.layers??[])ue.set(xe.id,(ue.get(xe.id)??0)+xe.durationMs)}if(v!=="active")return;const F=_||{data:je,width:l,height:c};if(r&&await r(F,De,new ei(K.output.x,K.output.y,K.output.width,K.output.height),Y,x.tiles.length),v!=="active")return;const re=Y+1<x.tiles.length,ee=await W;if(S.push(ee-He),v==="active")if(re)ae(()=>{v==="active"&&Be(Y+1).catch(q)});else{const te=[...S].sort((Ie,Ce)=>Ie-Ce),xe=Math.floor(te.length/2),Ht=te.length%2?te[xe]:(te[xe-1]+te[xe])/2;if(this._lastExecution={width:l,height:c,tileCount:x.tiles.length,tileColumns:x.columns,tileRows:x.rows,tileOverlap:x.overlap,inputPixelCount:x.inputPixelCount,inputShapeCount:x.inputShapeCount,durationMs:P()-I,tileTimeMs:{min:te[0],median:Ht,mean:te.reduce((Ie,Ce)=>Ie+Ce,0)/te.length,max:te[te.length-1]}},w&&this._dynamicTileController.observe(S),M(),j){const Ie=[...ue].map(([Ce,ut])=>({id:Ce,durationMs:ut}));this._lastImageProfile={totalMs:Ie.reduce((Ce,ut)=>Ce+ut.durationMs,0),layers:Ie}}await u(F),v==="active"&&(v="settled")}};return M=this._registerExecutionFailure(q),Be(0).catch(q),()=>{v==="active"&&(v="aborted",V(),M())}}dispose(){var e,t,i;(e=this._dataProcessGPU)==null||e.dispose(),(t=this._nativeExecutor)==null||t.dispose(),(i=this._webNNExecutor)==null||i.dispose()}}async function $n(){if(!navigator.gpu)throw new Error("WebGPU is not available");const o={powerPreference:"high-performance"},e=await navigator.gpu.requestAdapter(o);if(!e)throw new Error("No WebGPU adapter is available");const t={},i=[];e.features.has("timestamp-query")&&i.push("timestamp-query"),e.features.has("bgra8unorm-storage")&&i.push("bgra8unorm-storage"),e.features.has("shader-f16")&&i.push("shader-f16");for(const r of["subgroups","chromium-experimental-subgroup-matrix"])e.features.has(r)&&i.push(r);t.requiredFeatures=i;const u=e.limits;return t.requiredLimits={maxComputeWorkgroupStorageSize:u.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:u.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:u.maxStorageBufferBindingSize,maxBufferSize:u.maxBufferSize,maxComputeWorkgroupSizeX:u.maxComputeWorkgroupSizeX,maxComputeInvocationsPerWorkgroup:u.maxComputeInvocationsPerWorkgroup},e.requestDevice(t)}async function pu(o,e,t){const i=e?.device??await $n(),u=Ti(o),r=new lu(u,i,t);return await r.prepare(),r}async function vn(o,e,t){return fetch(o).then(i=>i.arrayBuffer()).then(i=>pu(i,e,t))}export{_o as NativeUNetExecutor,qi as OIDN_UNET_LARGE_SPEC,Ri as OIDN_UNET_SMALL_SPEC,lu as UNet,su as WebNNUNetExecutor,ii as detectUNetModelSpec,pu as initUNetFromBuffer,vn as initUNetFromURL,kt as optimizeModelGraph,Ti as parseTZA,to as planModelExecution,ti as planTileGrid,hr as resolveNativeUNetPrecision,fr as selectSubgroupMatrixConfig,Ji as validateUNetModel};
