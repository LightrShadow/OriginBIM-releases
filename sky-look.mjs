const l=e=>[1,3,5].map(o=>parseInt(e.slice(o,o+2),16)/255),c=(e,o,a,r,f,n,i,s,u)=>[e,{top:l(o),horizon:l(a),glow:l(r),sun:l(f),strength:n,sky:i,tint:l(s),cloud:l(u)}],t=[c(-14,"#0a1128","#1f2a49","#28304f","#ff9a5a",0,.13,"#94a9dc","#161d36"),c(-7,"#16295c","#5a6b9c","#93788a","#ff9a5a",0,.32,"#98a8dc","#36436f"),c(-2,"#2a4d90","#d3a898","#ffae7a","#ff9a5a",0,.5,"#aebbe4","#b295a0"),c(1,"#3c64aa","#efc09c","#ffbb74","#ff9c5c",.42,.58,"#c4c6e2","#f0bfa2"),c(6,"#4a7cbc","#f1d3b0","#ffd9a0","#ffbf85",.78,.68,"#dbd6e6","#ffe3c8"),c(16,"#3b78bf","#e3e6e6","#fff0d2","#ffe2bf",.94,.88,"#eaf0fa","#fff8ee"),c(32,"#2f6fbd","#dfe9f1","#ffffff","#fff6e8",1,1,"#f4f8ff","#ffffff")],d=(e,o,a)=>Array.isArray(e)?e.map((r,f)=>r+(o[f]-r)*a):e+(o-e)*a;function h(e){const o=t.length-1;if(e<=t[0][0])return t[0][1];if(e>=t[o][0])return t[o][1];const a=t.findIndex(u=>u[0]>e),[r,f]=t[a-1],[n,i]=t[a],s=(e-r)/(n-r);return Object.fromEntries(Object.keys(f).map(u=>[u,d(f[u],i[u],s)]))}const p=e=>e.horizon.map((o,a)=>o+(e.top[a]*.62+o*.24-o)*.36);function m(e){const o={uTop:{value:new e.Color},uHorizon:{value:new e.Color},uGlow:{value:new e.Color},uHaze:{value:new e.Color},uCloud:{value:new e.Color},uSun:{value:new e.Vector3(0,1,0)},uShade:{value:1},uDisc:{value:0}},a=new e.Mesh(new e.SphereGeometry(1,48,32),new e.ShaderMaterial({uniforms:o,side:e.BackSide,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:`varying vec3 vWay;
void main() { vWay = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uTop, uHorizon, uGlow, uHaze, uCloud, uSun; uniform float uShade, uDisc; varying vec3 vWay;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float cloudy(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(17.0, 9.0); a *= 0.5; } return v; }
void main() {
  vec3 d = normalize(vWay);
  float up = max(d.y, 0.0), near = max(dot(d, normalize(uSun)), 0.0);
  vec3 c = mix(uHorizon, uTop, pow(clamp(up * 1.35, 0.0, 1.0), 0.6));
  // Light gathers low in the sky on the sun's side.
  c = mix(c, uGlow, clamp(pow(near, 5.0) * 0.6 * (1.0 - up) + pow(near, 60.0) * 0.45, 0.0, 1.0));
  if (d.y > 0.015) {
    vec2 p = d.xz / (d.y + 0.12);
    float v = cloudy(vec2(p.x * 0.55, p.y * 1.1) + 3.0);
    float cover = smoothstep(0.5, 0.82, v) * smoothstep(0.015, 0.16, d.y) * 0.62;
    c = mix(c, mix(uCloud, uGlow, 0.5 * pow(near, 3.0)), cover);
  }
  c = mix(c, uHaze, smoothstep(0.002, -0.004, d.y));
  // Hills far off, pale with haze: the land ends somewhere, not in a ruled line.
  float round = atan(d.z, d.x);
  vec2 way = vec2(cos(round), sin(round));
  for (int k = 0; k < 2; k++) {
    float n = float(k), rough = 5.0 + n * 9.0;
    float hill = (0.05 - n * 0.026) * (0.25 + noise(way * rough * 0.4 + 7.0 + n * 31.0) * 0.8 + noise(way * rough * 2.0 + n * 13.0) * 0.22 + noise(way * rough * 9.0) * 0.05);
    float on = smoothstep(0.0012, -0.0012, d.y - hill) * smoothstep(-0.012, 0.004, d.y);
    vec3 land = mix(uHorizon, uTop * 0.55 + uHorizon * vec3(0.10, 0.13, 0.09), 0.24 + 0.2 * n);
    c = mix(c, mix(uHaze, land, smoothstep(-0.004, 0.02, d.y)), on);
  }
  c += uGlow * uDisc * smoothstep(0.99985, 0.99997, near) * 3.0;
  gl_FragColor = vec4(min(c * uShade, vec3(1.0)), 1.0);
  #include <colorspace_fragment>
}`}));a.renderOrder=-10,a.frustumCulled=!1,a.userData.pickOnly=!0,a.onBeforeRender=(f,n,i)=>{a.position.copy(i.position),a.scale.setScalar(i.far*.9),a.updateMatrixWorld(),a.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,a.matrixWorld)};const r=(f,n)=>f.value.setRGB(n[0],n[1],n[2],e.SRGBColorSpace);return{mesh:a,shade:o.uShade,set(f,n){r(o.uTop,f.top),r(o.uHorizon,f.horizon),r(o.uGlow,f.glow),r(o.uHaze,p(f)),r(o.uCloud,f.cloud),o.uSun.value.copy(n),o.uDisc.value=f.strength>0?1:0}}}export{p as landHaze,m as skyDome,h as skyLook};
