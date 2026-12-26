import{A as ji,B as Oe,C as R,D as Ut,E as Ki,a as Se,b as De,c as Ee,d as Pe,e as w,f as _,g as Ne,h as Re,i as Fe,j as S,k as zt,l as kt,m as Ht,p as Vt,q as X,s as Ce,t as Wt,u as Lt,v as qt,w as Gt,x as Xi,y as Y,z as Yi}from"./chunk-THRMBGHS.js";import{Matrix4 as ze,Line3 as ke,Vector3 as ft,Ray as He,Box3 as Ve,REVISION as We}from"three";var Le=parseInt(We)>=188,Xt=new ze,F=new He,Yt=new X(()=>new ke),ct=new ft,jt=new ft,j=new Ve,lt=new ft,Kt=["getX","getY","getZ"],dt=class extends Y{get primitiveStride(){return 2}writePrimitiveBounds(t,e,i){let n=this._indirectBuffer,{geometry:r,primitiveStride:c}=this,d=r.attributes.position,a=r.index,l=a?a.count:d.count,o=(n?n[t]:t)*c,h=(o+1)%l;a&&(o=a.getX(o),h=a.getX(h));for(let f=0;f<3;f++){let p=d[Kt[f]](o),m=d[Kt[f]](h),x=p<m?p:m,y=p>m?p:m;e[i+f]=x,e[i+f+3]=y}return e}shapecast(t){let e=Yt.getPrimitive(),i=super.shapecast({...t,intersectsPrimitive:t.intersectsLine,scratchPrimitive:e,iterate:qe});return Yt.releasePrimitive(e),i}raycastObject3D(t,e,i=[]){let{matrixWorld:n}=t,{firstHitOnly:r}=e;Xt.copy(n).invert(),F.copy(e.ray).applyMatrix4(Xt);let c=e.params.Line.threshold,d=Le?n.getMaxScaleOnAxis():(t.scale.x+t.scale.y+t.scale.z)/3,a=c/d,l=a*a,u=null,o=1/0;return this.shapecast({boundsTraverseOrder:h=>h.distanceToPoint(F.origin),intersectsBounds:h=>{if(j.copy(h).expandByScalar(a),r){if(!F.intersectBox(j,lt))return 0;let f;return j.containsPoint(F.origin)?f=0:(lt.applyMatrix4(n),f=e.ray.origin.distanceTo(lt)),f<o?1:0}else return F.intersectsBox(j)?1:0},intersectsLine:(h,f)=>{if(F.distanceSqToSegment(h.start,h.end,ct,jt)>l)return;ct.applyMatrix4(t.matrixWorld);let m=e.ray.origin.distanceTo(ct);m<e.near||m>e.far||r&&m>=o||(o=m,f=this.resolvePrimitiveIndex(f),u={distance:m,point:jt.clone().applyMatrix4(n),index:f*this.primitiveStride,face:null,faceIndex:null,barycoord:null,object:t},r||i.push(u))}}),r&&u&&i.push(u),i}},ut=class extends dt{get primitiveStride(){return 1}constructor(t,e={}){e={...e,indirect:!0},super(t,e)}},Zt=class extends ut{getRootRanges(...t){let e=super.getRootRanges(...t);return e.forEach(i=>i.count--),e}};function qe(s,t,e,i,n,r,c){let{geometry:d,primitiveStride:a}=e,{index:l}=d,u=d.attributes.position,o=l?l.count:u.count;for(let h=s,f=t+s;h<f;h++){let m=e.resolvePrimitiveIndex(h)*a,x=(m+1)%o;if(l&&(m=l.getX(m),x=l.getX(x)),c.start.fromBufferAttribute(u,m),c.end.fromBufferAttribute(u,x),i(c,h,n,r))return!0}return!1}import{Vector3 as pt,Matrix4 as Ge,Ray as Ue,Box3 as Xe,REVISION as Ye}from"three";var je=parseInt(Ye)>=188,Jt=new Ge,D=new Ue,$t=new X(()=>new pt),K=new Xe,ht=new pt,Qt=class extends Y{get primitiveStride(){return 1}writePrimitiveBounds(t,e,i){let n=this._indirectBuffer,{geometry:r}=this,c=r.attributes.position,d=r.index,a=n?n[t]:t;d&&(a=d.getX(a));let l=c.getX(a),u=c.getY(a),o=c.getZ(a);return e[i+0]=l,e[i+1]=u,e[i+2]=o,e[i+3]=l,e[i+4]=u,e[i+5]=o,e}shapecast(t){let e=$t.getPrimitive(),i=super.shapecast({...t,intersectsPrimitive:t.intersectsPoint,scratchPrimitive:e,iterate:Ke});return $t.releasePrimitive(e),i}raycastObject3D(t,e,i=[]){let{geometry:n}=this,{matrixWorld:r}=t,{firstHitOnly:c}=e;Jt.copy(r).invert(),D.copy(e.ray).applyMatrix4(Jt);let d=e.params.Points.threshold,a=je?r.getMaxScaleOnAxis():(t.scale.x+t.scale.y+t.scale.z)/3,l=d/a,u=l*l,o=null,h=1/0;return this.shapecast({boundsTraverseOrder:f=>f.distanceToPoint(D.origin),intersectsBounds:f=>{if(K.copy(f).expandByScalar(l),c){if(!D.intersectBox(K,ht))return 0;let p;return K.containsPoint(D.origin)?p=0:(ht.applyMatrix4(r),p=e.ray.origin.distanceTo(ht)),p<h?1:0}else return D.intersectsBox(K)?1:0},intersectsPoint:(f,p)=>{let m=D.distanceSqToPoint(f);if(m<u){let x=new pt;D.closestPointToPoint(f,x),x.applyMatrix4(r);let y=e.ray.origin.distanceTo(x);if(y<e.near||y>e.far||c&&y>=h)return;h=y,p=this.resolvePrimitiveIndex(p),o={distance:y,distanceToRay:Math.sqrt(m),point:x,index:n.index?n.index.getX(p):p,face:null,faceIndex:null,barycoord:null,object:t},c||i.push(o)}}}),c&&o&&i.push(o),i}};function Ke(s,t,e,i,n,r,c){let{geometry:d}=e,{index:a}=d,l=d.attributes.position;for(let u=s,o=t+s;u<o;u++){let h=e.resolvePrimitiveIndex(u),f=a?a.array[h]:h;if(c.fromBufferAttribute(l,f),i(c,u,n,r))return!0}return!1}import{Box3 as Ze,BufferGeometry as Je,Matrix4 as gt,Mesh as $e,Vector3 as Qe,Ray as ti,Sphere as ei}from"three";var B=new Je,b=new gt,k=new gt,te=new Ze,C=new ei,T=new Qe,H=new ti,A=new $e,ee={},Z=class extends Wt{constructor(t,e={}){e={precise:!1,includeInstances:!0,matrixWorld:Array.isArray(t)?new gt:t.matrixWorld,targetLeafSize:1,...e},super();let i=new Set;ne(t,i);let n=Array.from(i),r=Math.ceil(Math.log2(n.length)),c=(1<<r)-1;this.objects=n,this.idBits=r,this.idMask=c,this.primitiveBuffer=null,this.primitiveBufferStride=1,this.precise=e.precise,this.includeInstances=e.includeInstances,this.matrixWorld=e.matrixWorld,this.init(e)}getObjectFromId(t){let{idMask:e,objects:i}=this,n=yt(t,e);return i[n]}getInstanceFromId(t){let{idMask:e,idBits:i}=this;return xt(t,i,e)}init(t){let{objects:e,idBits:i,matrixWorld:n}=this;k.copy(n).invert(),this.primitiveBuffer=new Uint32Array(this._countPrimitives(e)),this._fillPrimitiveBuffer(e,i,this.primitiveBuffer),super.init(t)}refit(...t){k.copy(this.matrixWorld).invert(),super.refit(...t)}writePrimitiveBounds(t,e,i){let{primitiveBuffer:n}=this;this._getPrimitiveBoundingBox(n[t],k,te);let{min:r,max:c}=te;e[i+0]=r.x,e[i+1]=r.y,e[i+2]=r.z,e[i+3]=c.x,e[i+4]=c.y,e[i+5]=c.z}getRootRanges(){return[{offset:0,count:this.primitiveBuffer.length}]}shapecast(t){return super.shapecast({...t,intersectsPrimitive:t.intersectsObject,scratchPrimitive:null,iterate:ii})}raycast(t,e=[]){let{matrixWorld:i,includeInstances:n}=this,{firstHitOnly:r}=t,c=[];k.copy(i).invert(),H.copy(t.ray).applyMatrix4(k);let d=1/0,a=null;return this.shapecast({boundsTraverseOrder:l=>l.distanceToPoint(H.origin),intersectsBounds:l=>{if(r){if(!H.intersectBox(l,T))return 0;let u;return l.containsPoint(H.origin)?u=0:(T.applyMatrix4(i),u=t.ray.origin.distanceTo(T)),u<d?1:0}else return H.intersectsBox(l)?1:0},intersectsObject(l,u){if(l.visible){if(c.length=0,l.isInstancedMesh&&n)A.geometry=l.geometry,A.material=l.material,l.getMatrixAt(u,A.matrixWorld),A.matrixWorld.premultiply(l.matrixWorld),A.raycast(t,c),c.forEach(o=>{o.object=l,o.instanceId=u}),A.material=null;else if(l.isBatchedMesh&&n){if(!l.getVisibleAt(u))return;let o=l.getGeometryIdAt(u),h=l.getGeometryRangeAt(o,ee);B.index=l.geometry.index,B.attributes=l.geometry.attributes,B.setDrawRange(h.start,h.count),A.geometry=B,A.material=l.material,l.getMatrixAt(u,A.matrixWorld),A.matrixWorld.premultiply(l.matrixWorld),A.raycast(t,c),c.forEach(f=>{f.object=l,f.batchId=u}),A.material=null,B.index=null,B.attributes=null,B.setDrawRange(0,1/0)}else l.raycast(t,c);r?c.forEach(o=>{o.distance<d&&(d=o.distance,a=o)}):e.push(...c)}}}),r&&a&&e.push(a),e}_getPrimitiveBoundingBox(t,e,i){let{objects:n,idMask:r,idBits:c,precise:d,includeInstances:a}=this,l=yt(t,r),u=xt(t,c,r),o=n[l];if(!a&&(o.isInstancedMesh||o.isBatchedMesh))o.boundingBox||o.computeBoundingBox(),o.boundingSphere||o.computeBoundingSphere(),b.copy(o.matrixWorld).premultiply(e),C.copy(o.boundingSphere).applyMatrix4(b),i.copy(o.boundingBox).applyMatrix4(b),mt(i,C);else if(d)if(o.isInstancedMesh)o.getMatrixAt(u,b),b.premultiply(o.matrixWorld).premultiply(e),ie(o.geometry,b,i);else if(o.isBatchedMesh){let h=o.getGeometryIdAt(u),f=o.getGeometryRangeAt(h,ee);B.index=o.geometry.index,B.attributes=o.geometry.attributes,B.setDrawRange(f.start,f.count),o.getMatrixAt(u,b),b.premultiply(o.matrixWorld).premultiply(e),ie(B,b,i),B.attributes=null}else b.copy(o.matrixWorld).premultiply(e),i.setFromObject(o,!0).applyMatrix4(e);else if(o.isInstancedMesh)o.geometry.boundingBox||o.geometry.computeBoundingBox(),o.geometry.boundingSphere||o.geometry.computeBoundingSphere(),o.getMatrixAt(u,b),b.premultiply(o.matrixWorld).premultiply(e),C.copy(o.geometry.boundingSphere).applyMatrix4(b),i.copy(o.geometry.boundingBox).applyMatrix4(b),mt(i,C);else if(o.isBatchedMesh){let h=o.getGeometryIdAt(u);o.getMatrixAt(u,b),b.premultiply(o.matrixWorld).premultiply(e),o.getBoundingSphereAt(h,C).applyMatrix4(b),o.getBoundingBoxAt(h,i).applyMatrix4(b),mt(i,C)}else i.setFromObject(o,!1).applyMatrix4(e)}_countPrimitives(t){let{includeInstances:e}=this,i=0;return t.forEach(n=>{if(n.isInstancedMesh&&e)i+=n.count;else if(n.isBatchedMesh&&e){if(!("instanceCount"in n))throw new Error("ObjectBVH: Three.js revision >= r169 is required to use BatchedMesh.");i+=n.instanceCount}else i++}),i}_fillPrimitiveBuffer(t,e,i){let{includeInstances:n}=this,r=0;t.forEach((c,d)=>{n?Ut(c,a=>{i[r]=a<<e|d,r++}):(i[r]=d,r++)})}};function yt(s,t){return s&t}function xt(s,t,e){return(s&~e)>>>t}function ne(s,t=new Set){Array.isArray(s)?s.forEach(e=>ne(e,t)):s.traverse(e=>{(e.isMesh||e.isLine||e.isPoints)&&t.add(e)})}function ie(s,t,e){e.makeEmpty();let i=s.drawRange,n=s.index,r=s.attributes.position,c=i.start,d=n?n.count:r.count,a=Math.min(d-c,i.count);for(let l=c,u=c+a;l<u;l++){let o=l;n&&(o=n.getX(o)),T.fromBufferAttribute(r,o).applyMatrix4(t),e.expandByPoint(T)}return e}function ii(s,t,e,i,n,r){let{primitiveBuffer:c,objects:d,idMask:a,idBits:l}=e;for(let u=s,o=t+s;u<o;u++){let h=c[u],f=yt(h,a),p=xt(h,l,a),m=d[f];if(i(m,p,n,r))return!0}return!1}function mt(s,t){T.copy(t.center).addScalar(-t.radius),s.min.max(T),T.copy(t.center).addScalar(t.radius),s.max.min(T)}import{LineBasicMaterial as ni,BufferAttribute as oe,Box3 as oi,Group as ri,MeshBasicMaterial as si,Object3D as ai,BufferGeometry as re,Mesh as ci,Matrix4 as li,Vector3 as di}from"three";var V=new oi,se=new li,vt=new di,bt=class extends ai{get isMesh(){return!this.displayEdges}get isLineSegments(){return this.displayEdges}get isLine(){return this.displayEdges}getVertexPosition(...t){return ci.prototype.getVertexPosition.call(this,...t)}constructor(t,e,i=10,n=0){super(),this.material=e,this.geometry=new re,this.name="BVHRootHelper",this.depth=i,this.displayParents=!1,this.bvh=t,this.displayEdges=!0,this._group=n}raycast(){}intersectsFrustum(t){return t.intersectsObject(this)}update(){let t=this.bvh;this.geometry.dispose(),this.visible=!1,t&&(this.geometry=this.getGeometry(t),this.visible=!0)}getGeometry(t){let e=this._group,i=null;if(e!==-1)i=this.getBVHBoundPositions(t,e);else{let c=t._roots.map((l,u)=>this.getBVHBoundPositions(t,u)),d=c.reduce((l,u)=>l+u.length,0);i=new Float32Array(d);let a=0;c.forEach(l=>{i.set(l,a),a+=l.length})}let n=this.getBVHBoundIndices(i),r=new re;return r.setIndex(new oe(n,1,!1)),r.setAttribute("position",new oe(i,3,!1)),r}getBVHBoundIndices(t){let e=t.length/24,i,n;this.displayEdges?n=new Uint8Array([0,4,1,5,2,6,3,7,0,2,1,3,4,6,5,7,0,1,2,3,4,5,6,7]):n=new Uint8Array([0,1,2,2,1,3,4,6,5,6,7,5,1,4,5,0,4,1,2,3,6,3,7,6,0,2,4,2,6,4,1,5,3,3,5,7]),t.length>65535?i=new Uint32Array(n.length*e):i=new Uint16Array(n.length*e);let r=n.length;for(let c=0;c<e;c++){let d=c*8,a=c*r;for(let l=0;l<r;l++)i[a+l]=d+n[l]}return i}getBVHBoundPositions(t,e=0,i=null){let n=this.depth-1,r=this.displayParents,c=0;t.traverse((l,u,o)=>{if(S(0,o,V),V.isEmpty())return!0;if(l>=n||u)return c++,!0;r&&c++},e);let d=0,a=new Float32Array(24*c);return t.traverse((l,u,o)=>{if(S(0,o,V),V.isEmpty())return!0;let h=l>=n||u;if(h||r){let{min:f,max:p}=V;for(let m=-1;m<=1;m+=2){let x=m<0?f.x:p.x;for(let y=-1;y<=1;y+=2){let v=y<0?f.y:p.y;for(let g=-1;g<=1;g+=2){let at=g<0?f.z:p.z;vt.set(x,v,at),i&&vt.applyMatrix4(i),vt.toArray(a,d),d+=3}}}return h}},e),a}},ae=class s extends ri{get color(){return this.edgeMaterial.color}get opacity(){return this.edgeMaterial.opacity}set opacity(t){this.edgeMaterial.opacity=t,this.meshMaterial.opacity=t}get objectIndex(){return console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId}set objectIndex(t){console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId=t}constructor(t=null,e=null,i=10){t instanceof R&&(i=e||10,e=t,t=null),typeof e=="number"&&(i=e,e=null),super(),this.name="BVHHelper",this.depth=i,this.mesh=t,this.bvh=e,this.displayParents=!1,this.displayEdges=!0,this.instanceId=0,this.displayChildBVHs=!1,this._roots=[],this._childHelpers=[];let n=new ni({color:65416,transparent:!0,opacity:.3,depthWrite:!1}),r=new si({color:65416,transparent:!0,opacity:.3,depthWrite:!1});r.color=n.color,this.edgeMaterial=n,this.meshMaterial=r,this.update()}update(){let t=this.mesh,e=this.instanceId,i=this.bvh||t.boundsTree||t.geometry&&t.geometry.boundsTree||null;if(t&&t.isBatchedMesh&&t.boundsTrees&&!i&&e>=0){let a=(t._drawInfo||t._instanceInfo)[e];a&&(i=t.boundsTrees[a.geometryIndex]||i)}let n=i?i._roots.length:0;for(;this._roots.length>n;){let a=this._roots.pop();a.geometry.dispose(),this.remove(a)}for(let a=0;a<n;a++){let{depth:l,edgeMaterial:u,meshMaterial:o,displayParents:h,displayEdges:f}=this;if(a>=this._roots.length){let m=new bt(i,u,l,a);this.add(m),this._roots.push(m)}let p=this._roots[a];p.bvh=i,p.depth=l,p.displayParents=h,p.displayEdges=f,p.material=f?u:o,p.update()}let r=this._childHelpers,c=this.displayChildBVHs&&i instanceof Z?i.primitiveBuffer:[],d=c.length;for(;r.length>d;){let a=r.pop();a._disposeGeometry(),this.remove(a)}for(let a=0;a<d;a++){let l=i.getObjectFromId(c[a]);if(a>=r.length){let o=new s(l,this.depth);o.edgeMaterial.dispose(),o.meshMaterial.dispose(),o.edgeMaterial=this.edgeMaterial,o.meshMaterial=this.meshMaterial,this.add(o),r.push(o)}let u=r[a];u.mesh=l,u.instanceId=i.getInstanceFromId(c[a]),u.depth=this.depth,u.displayParents=this.displayParents,u.displayEdges=this.displayEdges,u.update()}}updateMatrixWorld(...t){let e=this.mesh,i=this.parent,n=this.instanceId;e!==null&&(e.updateWorldMatrix(!0,!1),i?this.matrix.copy(i.matrixWorld).invert().multiply(e.matrixWorld):this.matrix.copy(e.matrixWorld),(e.isInstancedMesh||e.isBatchedMesh)&&n>=0&&(e.getMatrixAt(n,se),this.matrix.multiply(se)),this.matrix.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(...t)}copy(t){this.depth=t.depth,this.mesh=t.mesh,this.bvh=t.bvh,this.opacity=t.opacity,this.color.copy(t.color)}clone(){return new s().copy(this)}dispose(){this.edgeMaterial.dispose(),this.meshMaterial.dispose(),this._disposeGeometry()}_disposeGeometry(){this._roots.forEach(t=>t.geometry.dispose()),this._childHelpers.forEach(t=>t._disposeGeometry())}};import{Box3 as wt}from"three";var It=new wt,W=new wt;function ce(s){switch(typeof s){case"number":return 8;case"string":return s.length*2;case"boolean":return 4;default:return 0}}function hi(s){return/(Uint|Int|Float)(8|16|32)Array/.test(s.constructor.name)}function pi(s,t){let e={nodeCount:0,leafNodeCount:0,depth:{min:1/0,max:-1/0},primitives:{min:1/0,max:-1/0},splits:[0,0,0],surfaceAreaScore:0};return s.traverse((i,n,r,c,d)=>{let a=r[3]-r[0],l=r[4]-r[1],u=r[5]-r[2],o=2*(a*l+l*u+u*a);e.nodeCount++,n?(e.leafNodeCount++,e.depth.min=Math.min(i,e.depth.min),e.depth.max=Math.max(i,e.depth.max),e.primitives.min=Math.min(d,e.primitives.min),e.primitives.max=Math.max(d,e.primitives.max),e.surfaceAreaScore+=o*1.25*d):(e.splits[c]++,e.surfaceAreaScore+=o*1)},t),e.primitives.min===1/0&&(e.primitives.min=0,e.primitives.max=0),e.depth.min===1/0&&(e.depth.min=0,e.depth.max=0),e}function mi(s){return s._roots.map((t,e)=>pi(s,e))}function yi(s){let t=new Set,e=[s],i=0;for(;e.length;){let n=e.pop();if(!t.has(n)){t.add(n);for(let r in n){if(!Object.hasOwn(n,r))continue;i+=ce(r);let c=n[r];c&&(typeof c=="object"||typeof c=="function")?hi(c)||Lt()&&c instanceof SharedArrayBuffer||c instanceof ArrayBuffer?i+=c.byteLength:e.push(c):i+=ce(c)}}}return i}function xi(s){let t=[],e=new Float32Array(6),i=!0;return s.traverse((n,r,c,d,a)=>{let l={depth:n,isLeaf:r,boundingData:c,offset:d,count:a};t[n]=l,S(0,c,It);let u=t[n-1];if(r){s.writePrimitiveRangeBounds(d,a,e,0),W.min.set(e[0],e[1],e[2]),W.max.set(e[3],e[4],e[5]);let o=It.containsBox(W);console.assert(o,"Leaf bounds does not fully contain primitives."),i=i&&o}if(u){S(0,u.boundingData,W);let o=W.containsBox(It);console.assert(o,"Parent bounds does not fully contain child."),i=i&&o}}),i}function gi(s){let t=[];return s.traverse((e,i,n,r,c)=>{let d={bounds:S(0,n,new wt)};i?(d.count=c,d.offset=r):(d.left=null,d.right=null),t[e]=d;let a=t[e-1];a&&(a.left===null?a.left=d:a.right=d)}),t[0]}import{Mesh as Bt,Points as le,Line as de,LineLoop as ue,LineSegments as fe,Sphere as vi,BatchedMesh as bi,REVISION as Ii}from"three";var wi=parseInt(Ii)>=166,O={Mesh:Bt.prototype.raycast,Line:de.prototype.raycast,LineSegments:fe.prototype.raycast,LineLoop:ue.prototype.raycast,Points:le.prototype.raycast,BatchedMesh:bi.prototype.raycast},I=new Bt,J=[];function An(s,t){if(this.isBatchedMesh)Bi.call(this,s,t);else{let{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,s,t);else{let i;if(this instanceof Bt)i=O.Mesh;else if(this instanceof fe)i=O.LineSegments;else if(this instanceof ue)i=O.LineLoop;else if(this instanceof de)i=O.Line;else if(this instanceof le)i=O.Points;else throw new Error("BVH: Fallback raycast function not found.");i.call(this,s,t)}}}function Bi(s,t){if(this.boundsTrees){let e=this.boundsTrees,i=this._drawInfo||this._instanceInfo,n=this._drawRanges||this._geometryInfo,r=this.matrixWorld;I.material=this.material,I.geometry=this.geometry;let c=I.geometry.boundsTree,d=I.geometry.drawRange;I.geometry.boundingSphere===null&&(I.geometry.boundingSphere=new vi);for(let a=0,l=i.length;a<l;a++){if(!this.getVisibleAt(a))continue;let u=i[a].geometryIndex;if(I.geometry.boundsTree=e[u],this.getMatrixAt(a,I.matrixWorld).premultiply(r),!I.geometry.boundsTree){this.getBoundingBoxAt(u,I.geometry.boundingBox),this.getBoundingSphereAt(u,I.geometry.boundingSphere);let o=n[u];I.geometry.setDrawRange(o.start,o.count)}I.raycast(s,J);for(let o=0,h=J.length;o<h;o++){let f=J[o];f.object=this,f.batchId=a,t.push(f)}J.length=0}I.geometry.boundsTree=c,I.geometry.drawRange=d,I.material=null,I.geometry=null}else O.BatchedMesh.call(this,s,t)}function _n(s={}){let{type:t=R}=s;return this.boundsTree=new t(this,s),this.boundsTree}function Tn(){this.boundsTree=null}function Mn(s=-1,t={}){if(!wi)throw new Error("BatchedMesh: Three r166+ is required to compute bounds trees.");t={...t,range:null};let e=this._drawRanges||this._geometryInfo,i=this._geometryCount;this.boundsTrees||(this.boundsTrees=new Array(i).fill(null));let n=this.boundsTrees;for(;n.length<i;)n.push(null);if(s<0){for(let r=0;r<i;r++)t.range=e[r],n[r]=new R(this.geometry,t);return n}else return s<e.length&&(t.range=e[s],n[s]=new R(this.geometry,t)),n[s]||null}function Sn(s=-1){s<0?this.boundsTrees.fill(null):s<this.boundsTrees.length&&(this.boundsTrees[s]=null)}import{DataTexture as ve,FloatType as Fi,UnsignedIntType as Ci,RGBAFormat as Oi,RGIntegerFormat as zi,NearestFilter as nt,BufferAttribute as ki}from"three";import{DataTexture as Ai,FloatType as $,IntType as Q,UnsignedIntType as tt,ByteType as he,UnsignedByteType as pe,ShortType as _i,UnsignedShortType as Ti,RedFormat as Mi,RGFormat as Si,RGBAFormat as At,RedIntegerFormat as Di,RGIntegerFormat as Ei,RGBAIntegerFormat as _t,NearestFilter as me}from"three";function Pi(s){switch(s){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function Ni(s){switch(s){case 1:return Mi;case 2:return Si;case 3:return At;case 4:return At}}function ye(s){switch(s){case 1:return Di;case 2:return Ei;case 3:return _t;case 4:return _t}}var L=class extends Ai{constructor(){super(),this.minFilter=me,this.magFilter=me,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(t){let e=this.overrideItemSize,i=t.itemSize,n=t.count;if(e!==null){if(i*n%e!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");t.itemSize=e,t.count=n*i/e}let r=t.itemSize,c=t.count,d=t.normalized,a=t.array.constructor,l=a.BYTES_PER_ELEMENT,u=this._forcedType,o=r;if(u===null)switch(a){case Float32Array:u=$;break;case Uint8Array:case Uint16Array:case Uint32Array:u=tt;break;case Int8Array:case Int16Array:case Int32Array:u=Q;break}let h,f,p,m,x=Pi(r);switch(u){case $:p=1,f=Ni(r),d&&l===1?(m=a,x+="8",a===Uint8Array?h=pe:(h=he,x+="_SNORM")):(m=Float32Array,x+="32F",h=$);break;case Q:x+=l*8+"I",p=d?Math.pow(2,a.BYTES_PER_ELEMENT*8-1):1,f=ye(r),l===1?(m=Int8Array,h=he):l===2?(m=Int16Array,h=_i):(m=Int32Array,h=Q);break;case tt:x+=l*8+"UI",p=d?Math.pow(2,a.BYTES_PER_ELEMENT*8-1):1,f=ye(r),l===1?(m=Uint8Array,h=pe):l===2?(m=Uint16Array,h=Ti):(m=Uint32Array,h=tt);break}o===3&&(f===At||f===_t)&&(o=4);let y=Math.ceil(Math.sqrt(c))||1,v=o*y*y,g=new m(v),at=t.normalized;t.normalized=!1;for(let M=0;M<c;M++){let z=o*M;g[z]=t.getX(M)/p,r>=2&&(g[z+1]=t.getY(M)/p),r>=3&&(g[z+2]=t.getZ(M)/p,o===4&&(g[z+3]=1)),r>=4&&(g[z+3]=t.getW(M)/p)}t.normalized=at,this.internalFormat=x,this.format=f,this.type=h,this.image.width=y,this.image.height=y,this.image.data=g,this.needsUpdate=!0,this.dispose(),t.itemSize=i,t.count=n}},et=class extends L{constructor(){super(),this._forcedType=tt}},xe=class extends L{constructor(){super(),this._forcedType=Q}},it=class extends L{constructor(){super(),this._forcedType=$}};var be=class{constructor(){this.index=new et,this.position=new it,this.bvhBounds=new ve,this.bvhContents=new ve,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(t){let{geometry:e}=t;if(Vi(t,this.bvhBounds,this.bvhContents),this.position.updateFrom(e.attributes.position),t.indirect){let i=t._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==i.length)if(e.index)this._cachedIndexAttr=e.index.clone();else{let n=Gt(qt(e));this._cachedIndexAttr=new ki(n,1,!1)}Hi(e,i,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(e.index)}dispose(){let{index:t,position:e,bvhBounds:i,bvhContents:n}=this;t&&t.dispose(),e&&e.dispose(),i&&i.dispose(),n&&n.dispose()}};function Hi(s,t,e){let i=e.array,n=s.index?s.index.array:null;for(let r=0,c=t.length;r<c;r++){let d=3*r,a=3*t[r];for(let l=0;l<3;l++)i[d+l]=n?n[a+l]:a+l}}function Vi(s,t,e){let i=s._roots;if(i.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let n=i[0],r=new Uint16Array(n),c=new Uint32Array(n),d=new Float32Array(n),a=n.byteLength/32,l=2*Math.ceil(Math.sqrt(a/2)),u=new Float32Array(4*l*l),o=Math.ceil(Math.sqrt(a)),h=new Uint32Array(2*o*o);for(let f=0;f<a;f++){let p=f*32/4,m=p*2,x=p;for(let y=0;y<3;y++)u[8*f+0+y]=d[x+0+y],u[8*f+4+y]=d[x+3+y];if(zt(m,r)){let y=Ht(m,r),v=kt(p,c),g=-65536|y;h[f*2+0]=g,h[f*2+1]=v}else{let y=c[p+6],v=Vt(p,c);h[f*2+0]=v,h[f*2+1]=y}}t.image.data=u,t.image.width=l,t.image.height=l,t.format=Oi,t.type=Fi,t.internalFormat="RGBA32F",t.minFilter=nt,t.magFilter=nt,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),e.image.data=h,e.image.width=o,e.image.height=o,e.format=zi,e.type=Ci,e.internalFormat="RG32UI",e.minFilter=nt,e.magFilter=nt,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose()}import{BufferAttribute as Dt,BufferGeometry as st,Vector3 as U,Vector4 as Et,Matrix4 as Pt,Matrix3 as Wi}from"three";var E=new U,P=new U,N=new U,Ie=new Et,ot=new U,Tt=new U,we=new Et,Be=new Et,rt=new Pt,Ae=new Pt;function q(s,t){if(!s&&!t)return;let e=s.count===t.count,i=s.normalized===t.normalized,n=s.array.constructor===t.array.constructor,r=s.itemSize===t.itemSize;if(!e||!i||!n||!r)throw new Error}function G(s,t=null){let e=s.array.constructor,i=s.normalized,n=s.itemSize,r=t===null?s.count:t;return new Dt(new e(n*r),n,i)}function Me(s,t,e=0){if(s.isInterleavedBufferAttribute){let i=s.itemSize;for(let n=0,r=s.count;n<r;n++){let c=n+e;t.setX(c,s.getX(n)),i>=2&&t.setY(c,s.getY(n)),i>=3&&t.setZ(c,s.getZ(n)),i>=4&&t.setW(c,s.getW(n))}}else{let i=t.array,n=i.constructor,r=i.BYTES_PER_ELEMENT*s.itemSize*e;new n(i.buffer,r,s.array.length).set(s.array)}}function Li(s,t,e){let i=s.elements,n=t.elements;for(let r=0,c=n.length;r<c;r++)i[r]+=n[r]*e}function _e(s,t,e){let i=s.skeleton,n=s.geometry,r=i.bones,c=i.boneInverses;we.fromBufferAttribute(n.attributes.skinIndex,t),Be.fromBufferAttribute(n.attributes.skinWeight,t),rt.elements.fill(0);for(let d=0;d<4;d++){let a=Be.getComponent(d);if(a!==0){let l=we.getComponent(d);Ae.multiplyMatrices(r[l].matrixWorld,c[l]),Li(rt,Ae,a)}}return rt.multiply(s.bindMatrix).premultiply(s.bindMatrixInverse),e.transformDirection(rt),e}function Mt(s,t,e,i,n){ot.set(0,0,0);for(let r=0,c=s.length;r<c;r++){let d=t[r],a=s[r];d!==0&&(Tt.fromBufferAttribute(a,i),e?ot.addScaledVector(Tt,d):ot.addScaledVector(Tt.sub(n),d))}n.add(ot)}function qi(s,t={useGroups:!1,updateIndex:!1,skipAttributes:[]},e=new st){let i=s[0].index!==null,{useGroups:n=!1,updateIndex:r=!1,skipAttributes:c=[]}=t,d=new Set(Object.keys(s[0].attributes)),a={},l=0;e.clearGroups();for(let u=0;u<s.length;++u){let o=s[u],h=0;if(i!==(o.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let f in o.attributes){if(!d.has(f))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.');a[f]===void 0&&(a[f]=[]),a[f].push(o.attributes[f]),h++}if(h!==d.size)throw new Error("StaticGeometryGenerator: Make sure all geometries have the same number of attributes.");if(n){let f;if(i)f=o.index.count;else if(o.attributes.position!==void 0)f=o.attributes.position.count;else throw new Error("StaticGeometryGenerator: The geometry must have either an index or a position attribute");e.addGroup(l,f,u),l+=f}}if(i){let u=!1;if(!e.index){let o=0;for(let h=0;h<s.length;++h)o+=s[h].index.count;e.setIndex(new Dt(new Uint32Array(o),1,!1)),u=!0}if(r||u){let o=e.index,h=0,f=0;for(let p=0;p<s.length;++p){let m=s[p],x=m.index;if(c[p]!==!0)for(let y=0;y<x.count;++y)o.setX(h,x.getX(y)+f),h++;f+=m.attributes.position.count}}}for(let u in a){let o=a[u];if(!(u in e.attributes)){let p=0;for(let m in o)p+=o[m].count;e.setAttribute(u,G(a[u][0],p))}let h=e.attributes[u],f=0;for(let p=0,m=o.length;p<m;p++){let x=o[p];c[p]!==!0&&Me(x,h,f),f+=x.count}}return e}function Gi(s,t){if(s===null||t===null)return s===t;if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ui(s){let{index:t,attributes:e}=s;if(t)for(let i=0,n=t.count;i<n;i+=3){let r=t.getX(i),c=t.getX(i+2);t.setX(i,c),t.setX(i+2,r)}else for(let i in e){let n=e[i],r=n.itemSize;for(let c=0,d=n.count;c<d;c+=3)for(let a=0;a<r;a++){let l=n.getComponent(c,a),u=n.getComponent(c+2,a);n.setComponent(c,a,u),n.setComponent(c+2,a,l)}}return s}var St=class{constructor(t){this.matrixWorld=new Pt,this.geometryHash=null,this.boneMatrices=null,this.primitiveCount=-1,this.mesh=t,this.update()}update(){let t=this.mesh,e=t.geometry,i=t.skeleton,n=(e.index?e.index.count:e.attributes.position.count)/3;if(this.matrixWorld.copy(t.matrixWorld),this.geometryHash=e.attributes.position.version,this.primitiveCount=n,i){i.boneTexture||i.computeBoneTexture(),i.update();let r=i.boneMatrices;!this.boneMatrices||this.boneMatrices.length!==r.length?this.boneMatrices=r.slice():this.boneMatrices.set(r)}else this.boneMatrices=null}didChange(){let t=this.mesh,e=t.geometry,i=(e.index?e.index.count:e.attributes.position.count)/3;return!(this.matrixWorld.equals(t.matrixWorld)&&this.geometryHash===e.attributes.position.version&&Gi(t.skeleton&&t.skeleton.boneMatrices||null,this.boneMatrices)&&this.primitiveCount===i)}},Te=class{constructor(t){Array.isArray(t)||(t=[t]);let e=[];t.forEach(i=>{i.traverseVisible(n=>{n.isMesh&&e.push(n)})}),this.meshes=e,this.useGroups=!0,this.applyWorldTransforms=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Array(e.length).fill().map(()=>new st),this._diffMap=new WeakMap}getMaterials(){let t=[];return this.meshes.forEach(e=>{Array.isArray(e.material)?t.push(...e.material):t.push(e.material)}),t}generate(t=new st){let e=[],{meshes:i,useGroups:n,_intermediateGeometry:r,_diffMap:c}=this;for(let d=0,a=i.length;d<a;d++){let l=i[d],u=r[d],o=c.get(l);!o||o.didChange(l)?(this._convertToStaticGeometry(l,u),e.push(!1),o?o.update():c.set(l,new St(l))):e.push(!0)}if(r.length===0){t.setIndex(null);let d=t.attributes;for(let a in d)t.deleteAttribute(a);for(let a in this.attributes)t.setAttribute(this.attributes[a],new Dt(new Float32Array(0),4,!1))}else qi(r,{useGroups:n,skipAttributes:e},t);for(let d in t.attributes)t.attributes[d].needsUpdate=!0;return t}_convertToStaticGeometry(t,e=new st){let i=t.geometry,n=this.applyWorldTransforms,r=this.attributes.includes("normal"),c=this.attributes.includes("tangent"),d=i.attributes,a=e.attributes;!e.index&&i.index&&(e.index=i.index.clone()),a.position||e.setAttribute("position",G(d.position)),r&&!a.normal&&d.normal&&e.setAttribute("normal",G(d.normal)),c&&!a.tangent&&d.tangent&&e.setAttribute("tangent",G(d.tangent)),q(i.index,e.index),q(d.position,a.position),r&&q(d.normal,a.normal),c&&q(d.tangent,a.tangent);let l=d.position,u=r?d.normal:null,o=c?d.tangent:null,h=i.morphAttributes.position,f=i.morphAttributes.normal,p=i.morphAttributes.tangent,m=i.morphTargetsRelative,x=t.morphTargetInfluences,y=new Wi;y.getNormalMatrix(t.matrixWorld),i.index&&e.index.array.set(i.index.array);for(let v=0,g=d.position.count;v<g;v++)E.fromBufferAttribute(l,v),u&&P.fromBufferAttribute(u,v),o&&(Ie.fromBufferAttribute(o,v),N.fromBufferAttribute(o,v)),x&&(h&&Mt(h,x,m,v,E),f&&Mt(f,x,m,v,P),p&&Mt(p,x,m,v,N)),t.isSkinnedMesh&&(t.applyBoneTransform(v,E),u&&_e(t,v,P),o&&_e(t,v,N)),n&&E.applyMatrix4(t.matrixWorld),a.position.setXYZ(v,E.x,E.y,E.z),u&&(n&&P.applyNormalMatrix(y),a.normal.setXYZ(v,P.x,P.y,P.z)),o&&(n&&N.transformDirection(t.matrixWorld),a.tangent.setXYZW(v,N.x,N.y,N.z,Ie.w));for(let v in this.attributes){let g=this.attributes[v];g==="position"||g==="tangent"||g==="normal"||!(g in d)||(a[g]||e.setAttribute(g,G(d[g])),q(d[g],a[g]),Me(d[g],a[g]))}return t.matrixWorld.determinant()<0&&Ui(e),e}};var Ot={};Se(Ot,{bvh_distance_functions:()=>Rt,bvh_ray_functions:()=>Ft,bvh_struct_definitions:()=>Ct,common_functions:()=>Nt});var Nt=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var Rt=`

float dot2( vec3 v ) {

	return dot( v, v );

}

// implementation from https://www.shadertoy.com/view/ttfGWl, though method 2 has been removed
// and is now available at this fork: https://www.shadertoy.com/view/WlB3zW
vec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {

    vec3 v10 = v1 - v0;
    vec3 v21 = v2 - v1;
    vec3 v02 = v0 - v2;

	vec3 p0 = p - v0;
	vec3 p1 = p - v1;
	vec3 p2 = p - v2;

    vec3 nor = cross( v10, v02 );

    // method 2, in barycentric space
    vec3  q = cross( nor, p0 );
    float d = 1.0 / dot2( nor );
    float u = d * dot( q, v02 );
    float v = d * dot( q, v10 );
    float w = 1.0 - u - v;

	if( u < 0.0 ) {

		w = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );
		u = 0.0;
		v = 1.0 - w;

	} else if( v < 0.0 ) {

		u = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );
		v = 0.0;
		w = 1.0 - u;

	} else if( w < 0.0 ) {

		v = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );
		w = 0.0;
		u = 1.0 - v;

	}

	// output the barycoord in v0, v1, v2 weight order
	barycoord = vec3( w, u, v );
    return u * v1 + v * v2 + w * v0;

}

float distanceToTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// point and cut off range
	vec3 point, float closestDistanceSquared,

	// outputs
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint
) {

	bool found = false;
	vec3 localBarycoord;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		// get the closest point and barycoord
		vec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );
		vec3 delta = point - closestPoint;
		float sqDist = dot2( delta );
		if ( sqDist < closestDistanceSquared ) {

			// set the output results
			closestDistanceSquared = sqDist;
			faceIndices = uvec4( indices.xyz, i );
			faceNormal = normalize( cross( a - b, b - c ) );
			barycoord = localBarycoord;
			outPoint = closestPoint;
			side = sign( dot( faceNormal, delta ) );

		}

	}

	return closestDistanceSquared;

}

float distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {

	vec3 clampedPoint = clamp( point, boundsMin, boundsMax );
	vec3 delta = point - clampedPoint;
	return dot( delta, delta );

}

float distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return distanceSqToBounds( point, boundsMin, boundsMax );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhClosestPointToPoint(		bvh,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)	_bvhClosestPointToPoint(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)

float _bvhClosestPointToPoint(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// point to check
	vec3 point, float maxDistance,

	// output variables
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout vec3 outPoint
 ) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float closestDistanceSquared = maxDistance * maxDistance;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );
		if ( boundsHitDistance > closestDistanceSquared ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );
		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;
			closestDistanceSquared = distanceToTriangles(
				bvh_position, bvh_index, offset, count, point, closestDistanceSquared,

				// outputs
				faceIndices, faceNormal, barycoord, side, outPoint
			);

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;
			bool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;
			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return sqrt( closestDistanceSquared );

}
`;var Ft=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`;var Ct=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var Kn=Ct,Zn=Rt,Jn=`
	${Nt}
	${Ft}
`;export{Ee as AVERAGE,Wt as BVH,ae as BVHHelper,Ot as BVHShaderGLSL,De as CENTER,Ne as CONTAINED,Yi as ExtendedTriangle,it as FloatVertexAttributeTexture,Y as GeometryBVH,_ as INTERSECTED,xe as IntVertexAttributeTexture,Zt as LineBVH,ut as LineLoopBVH,dt as LineSegmentsBVH,R as MeshBVH,be as MeshBVHUniformStruct,w as NOT_INTERSECTED,Z as ObjectBVH,ji as OrientedBox,Qt as PointsBVH,Ce as REVISION,Pe as SAH,Fe as SKIP_GENERATION,Re as STOP_TRAVERSAL,Ki as SkinnedMeshBVH,Te as StaticGeometryGenerator,et as UIntVertexAttributeTexture,L as VertexAttributeTexture,An as acceleratedRaycast,Mn as computeBatchedBoundsTree,_n as computeBoundsTree,Sn as disposeBatchedBoundsTree,Tn as disposeBoundsTree,yi as estimateMemoryInBytes,Xi as generateIndirectBuffer,mi as getBVHExtremes,gi as getJSONStructure,Oe as getTriangleHitPointInfo,Zn as shaderDistanceFunction,Jn as shaderIntersectFunction,Kn as shaderStructs,xi as validateBounds};
