import*as t from"three";import{FullScreenQuad as m}from"three/examples/jsm/postprocessing/Pass.js";import{DenoiseMaterial as w}from"./vendor/pathtracer/three-gpu-pathtracer-webgl.js";const y=.6,v={uniforms:{map:{value:null},exposure:{value:1},balance:{value:new t.Vector3(1,1,1)},opaque:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
    uniform sampler2D map;
    uniform float exposure;
    uniform vec3 balance;
    uniform float opaque;
    varying vec2 vUv;
    // ACES filmic (the RRT and ODT fit by Stephen Hill), as three.js's ACESFilmicToneMapping.
    vec3 rrtOdt(vec3 v) {
      vec3 a = v * (v + 0.0245786) - 0.000090537;
      vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
      return a / b;
    }
    vec3 aces(vec3 color) {
      const mat3 inM = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
      const mat3 outM = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
      color *= 1.0 / 0.6;
      color = outM * rrtOdt(inM * color);
      return clamp(color, 0.0, 1.0);
    }
    vec3 srgb(vec3 c) {
      return mix(c * 12.92, pow(c, vec3(1.0 / 2.4)) * 1.055 - 0.055, step(0.0031308, c));
    }
    void main() {
      vec4 c = texture2D(map, vUv);
      // A transparent background: colour is kept where something was hit, coverage in alpha.
      float a = mix(clamp(c.a, 0.0, 1.0), 1.0, opaque);
      vec3 rgb = max(c.rgb, 0.0) * exposure * balance;
      if (opaque < 0.5 && a > 0.0) rgb /= max(a, 1e-4);
      gl_FragColor = vec4(srgb(aces(rgb)), a);
    }`};function q(e){const a=new t.ShaderMaterial({...v,uniforms:t.UniformsUtils.clone(v.uniforms)});a.depthTest=a.depthWrite=!1,a.blending=t.NoBlending;const l=new m(a),n=new w({map:null,blending:t.NoBlending,premultipliedAlpha:!1}),c=new m(n);n.toneMapped=!1;let r=null;const p=(o,i)=>((!r||r.width!==o||r.height!==i)&&(r?.dispose(),r=new t.WebGLRenderTarget(o,i,{type:t.UnsignedByteType,format:t.RGBAFormat,depthBuffer:!1})),r);function f(o){a.uniforms.exposure.value=o.exposure,a.uniforms.balance.value.set(...o.balance),a.uniforms.opaque.value=o.opaque?1:0}function d(o,i,s,g,h,b){f(s),a.uniforms.map.value=o;const x=e.getRenderTarget(),M=e.autoClear;if(e.autoClear=!1,s.denoise>0){const u=p(h,b);e.setRenderTarget(u),l.render(e);const T=Math.max(1.2,Math.min(5,5*s.denoise/Math.sqrt(Math.max(1,g)/12)));n.uniforms.sigma.value=T,n.uniforms.kSigma.value=1,n.uniforms.threshold.value=.06*s.denoise,n.uniforms.map.value=u.texture,e.setRenderTarget(i),c.render(e)}else e.setRenderTarget(i),l.render(e);e.setRenderTarget(x),e.autoClear=M}return{render:d,dispose(){r?.dispose(),a.dispose(),n.dispose(),l.dispose(),c.dispose()}}}export{y as baseExposure,q as createPost};
