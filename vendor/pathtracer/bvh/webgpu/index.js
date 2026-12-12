import{C as Bt,D as ut,E as Ct,d as Q,e as at,h as ct,j as Et,k as V,n as Pt,o as Lt,r as C,t as Dt,y as Vt}from"../chunk-THRMBGHS.js";import{Matrix4 as Te,Mesh as ve,Group as qe}from"three";import{StorageBufferAttribute as Ht,StructTypeNode as Ye}from"three/webgpu";import{storage as jt}from"three/tsl";import{Node as He,TSL as zt}from"three/webgpu";var lt=class extends He{static get type(){return"ProxyCallNode"}constructor(t,e){super(),this.proxyNode=t,this.params=e}setup(){return this.proxyNode.proxyNode.call(...this.params)}},Z=class{get isNode(){return!0}get proxyNode(){let{proxyObject:t,proxyProperty:e}=this,r=e.split("."),n=t;for(let s=0,i=r.length;s<i;s++)n=n?.[r[s]];return n&&"functionNode"in n?n.functionNode:n??null}constructor(t,e=null){return this.proxyObject=e,this.proxyProperty=t,new Proxy(this,{get(r,n){if(n in r)return Reflect.get(r,n);{let s=r.proxyNode;if(!s)return;let i=Reflect.get(s,n);return typeof i=="function"?i.bind(s):i}},set(r,n,s){if(n in r)return Reflect.set(r,n,s);throw new Error("NodeProxy: Cannot set members of proxied nodes.")}})}},kt=(...o)=>new Z(...o),Wt=(...o)=>{let t=new Z(...o),e=(...r)=>new lt(t,r);return zt.nodeProxyConstructor(e,t)},ft=class extends Z{get proxyNode(){return super.proxyNode||this.fallbackNode}constructor(t,e){super(t,null),Object.defineProperty(this,"fallbackNode",{value:e})}setup(t){return this.proxyObject=t.getContext(),this.proxyNode.setup(t)}},Ze=(...o)=>new ft(...o),Je=(...o)=>{let t=new ft(...o),e=(...r)=>new lt(t,r);return zt.nodeProxyConstructor(e,t)};import{StructTypeNode as z}from"three/webgpu";var R=new z({min:"array<f32, 3>",max:"array<f32, 3>"},"BVHBoundingBox");R.getLength=()=>6;var P=new z({leftBounds:"BVHBoundingBox",rightBounds:"BVHBoundingBox",rightChildOrTriangleOffset:"uint",splitAxisOrTriangleCount:"uint",_alignment0:"uint",_alignment1:"uint"},"BVHNode");P.getLength=()=>2*R.getLength()+4;var Ut=new z({matrixWorld:"mat4x4f",inverseMatrixWorld:"mat4x4f",visible:"uint",indexOffset:"uint",attributesOffset:"uint",_alignment0:"uint"},"ObjectRecord"),v=new z({origin:"vec3f",direction:"vec3f",maxDist:"float"},"Ray"),F=new z({indices:"vec4u",normal:"vec3f",didHit:"bool",barycoord:"vec3f",objectIndex:"uint",side:"float",dist:"float"},"IntersectionResult"),J=new z({faceIndices:"vec4u",closestPoint:"vec3f",found:"bool",barycoord:"vec3f",objectIndex:"uint",faceNormal:"vec3f",side:"float",distanceSq:"float"},"PointQueryResult");import{DataUtils as Fe,Vector4 as qt}from"three";var dt=64,Yt=dt/4,M=new qt,w=new qt,Gt=[0,0,0,0];function Xt(o,t,e,r){let n=t*8;for(let s=0;s<3;s++){let i=o[n+s],a=o[n+s+3];i>a?(e[r+s]=1,e[r+s+3]=-1):(e[r+s]=i,e[r+s+3]=a)}}function Kt(o,t,e,r,n){let s=e*8;Xt(o,e+1,r,n),Xt(o,e+t[s+6],r,n+6)}function Ne(o,t){let e=o?o.array:null,r=new Uint32Array(t.length*3);for(let n=0,s=t.length;n<s;n++){let i=3*n,a=3*t[n];for(let c=0;c<3;c++)r[i+c]=e?e[a+c]:a+c}return r}function $t(o,t,e,r){let n=new Uint32Array(r),s=new Float32Array(r);o._roots.forEach(i=>{let a=new Uint16Array(i),c=new Uint32Array(i),u=new Float32Array(i);for(let l=0,d=i.byteLength/32;l<d;l++){let h=l*8,x=h*2,m=e*Yt,g=V(x,a);if(g||Kt(u,c,l,s,m),t===null){e++;continue}if(g){let y=c[h+6],B=a[x+14],{objectIndex:b,nodeOffset:N}=B===0?{objectIndex:0,nodeOffset:0}:t[y];if(b>16777215)throw new Error(`packBVHBufferUtils: object index ${b} exceeds the 24-bit TLAS leaf limit.`);n[m+12]=N,n[m+13]=4278190080|b&16777215}else n[m+12]=c[h+6],n[m+13]=c[h+7];e++}})}function Qt(o,t){return Jt(new Uint16Array(o),new Uint32Array(o),t)}function Zt(o){let t=new Uint16Array(o),e=new Uint32Array(o),r=1/0,n=0;for(let s=0,i=e.length;s<i;s+=8)V(s*2,t)&&(r=Math.min(r,e[s+6]),n+=t[s*2+14]);return{offset:n===0?0:r,count:n}}function Jt(o,t,e){if(V(e*8*2,o))return 1;let n=t[e*8+6];return n+Jt(o,t,e+n)}function It(o,t=0){let e=new Uint16Array(o),r=new Uint32Array(o),n=0;return s(t*8,1),n;function s(i,a){let c=i,u=i*2;if(V(u,e))n=Math.max(a,n);else{let d=Lt(c,r),h=Pt(c);s(h,a+1),s(d,a+1)}}}function te(o,t,e,r,n,s){let i=new Uint16Array(s),a=new Uint32Array(s),c=new Float32Array(s),u=new Uint16Array(o),l=new Uint32Array(o),d=new Float32Array(o);for(let h=0;h<e;h++){let x=t+h,m=x*8,g=m*2,y=n*Yt,B=y*2;V(g,u)?(a[y+12]=l[m+6]+r,i[B+26]=u[g+14],i[B+27]=65535):(Kt(d,l,x,c,y),a[y+12]=l[m+6],a[y+13]=l[m+7]),n++}}function ee(o,t,e,r,n){let{geometry:s}=o,{start:i,count:a,vertexStart:c}=t;if(o.indirect){let u=Ne(s.index,o._indirectBuffer);for(let l=0;l<u.length;l++)n[l+r]=u[l]-c+e}else if(s.index)for(let u=0;u<a;u++)n[u+r]=s.index.getX(u+i)-c+e;else for(let u=0;u<a;u++)n[u+r]=u+i+e}var Ee={f32:{size:1,structType:"f32"},vec2f:{size:2,structType:"vec2f"},vec3f:{size:3,structType:"vec3f"},vec4f:{size:4,structType:"vec4f"},oct16:{size:1,structType:"vec4f"},"2x16float":{size:1,structType:"vec2f"},"4x16float":{size:2,structType:"vec4f"}};function re(o){let t=[],e=0;for(let r in o){let n=o[r],s=Ee[n];if(!s)throw new Error(`BVHComputeData: Unsupported attribute type "${n}" for "${r}".`);let{size:i,structType:a}=s;t.push({name:r,type:n,structType:a,offset:e,size:i}),e+=i}return{members:t,stride:e}}function ne(o,t,e,r,n,s){let{geometry:i,mesh:a=null}=o,{vertexStart:c,vertexCount:u}=t,{members:l,stride:d}=n,h=new Uint32Array(r.buffer,r.byteOffset,r.length);l.forEach(({name:x,type:m,structType:g,offset:y,size:B})=>{let b=i.attributes[x];s.getDefaultAttributeValue(x,M);let N=a&&(x==="position"||x==="normal"||x==="tangent");if(b&&!N&&!(g!==m)&&!b.normalized&&!b.isFloat16BufferAttribute){let{itemSize:$}=b,S=b.isInterleavedBufferAttribute?b.data.array:b.array,H=b.isInterleavedBufferAttribute?b.data.stride:$,yt=b.isInterleavedBufferAttribute?b.offset:0,U=Math.min($,B);M.toArray(Gt);for(let j=0;j<u;j++){let G=(j+c)*H+yt,X=(e+j)*d+y;for(let _=0;_<B;_++)r[X+_]=_<U?S[G+_]:Gt[_]}return}for(let $=0;$<u;$++){if(b){switch(w.fromBufferAttribute(b,$+c),b.itemSize){case 1:w.y=M.y,w.z=M.z,w.w=M.w;break;case 2:w.z=M.z,w.w=M.w;break;case 3:w.w=M.w;break}N&&a.applyBoneTransform($+c,w)}else w.copy(M);let S=(e+$)*d+y;if(m==="oct16")h[S]=Pe(w);else if(m==="2x16float")h[S]=k(w.x)|k(w.y)<<16;else if(m==="4x16float")h[S]=k(w.x)|k(w.y)<<16,h[S+1]=k(w.z)|k(w.w)<<16;else for(let H=0;H<B;H++)r[S+H]=w.getComponent(H)}})}function k(o){return Fe.toHalfFloat(Math.max(-65504,Math.min(65504,o)))}function Pe(o){let{x:t,y:e,z:r,w:n}=o,s=Math.abs(t)+Math.abs(e)+Math.abs(r),i=s===0?0:t/s,a=s===0?0:e/s;if(r<0){let l=i;i=(1-Math.abs(a))*(l>=0?1:-1),a=(1-Math.abs(l))*(a>=0?1:-1)}let c=Math.round(Math.max(-1,Math.min(1,i))*32767),u=Math.round(Math.max(-1,Math.min(1,a))*16383);return(c&65535|(u&32767)<<16|(n<0?2147483648:0))>>>0}import{CodeNode as Le,FunctionNode as De,Node as oe,TSL as Ve}from"three/webgpu";var Tt=class extends oe{constructor(t){super(),this.literal=t}build(){return this.literal}},tt=class extends oe{constructor(t,e="property"){super(),this.node=t,this.output=e}build(t){return this.node.build(t,this.output)}};function Ce(o){return o.isNode?new tt(o):null}function se(o){let t=[];for(let e of o)if(Array.isArray(e))for(let r of e){let n=Ce(r);n&&t.push(n)}return t}function ie(o,t){return o.map(e=>(e&&!e.isNode&&e instanceof Function&&(e=e(t)),e&&e.isNode?(e.setup(t),e.isWGSLTagCodeNode?new tt(e,"inline"):new tt(e)):e))}function At(o,t,e){let r="";for(let n=0,s=o.length;n<s;n++)if(r+=o[n],n<t.length){let i=t[n];Array.isArray(i)||(typeof i=="string"||typeof i=="number"?r+=String(i):r+=i.build(e))}return r}var ht=class extends De{static get type(){return"WGSLTagFnNode"}constructor(t,e,r="wgsl"){super("",se(e),r),this.isWGSLTagFnNode=!0,this.tokens=t,this.args=e}setup(t){super.setup(t),this._normalizedArgs=ie(this.args,t)}getNodeFunction(t){let{tokens:e,_normalizedArgs:r}=this,n=t.getDataFromNode(this),s=n.nodeFunction;if(s===void 0){let i="";for(let a=0,c=e.length;a<c;a++)if(i+=e[a],a<r.length){let u=r[a];Array.isArray(u)||(typeof u=="string"||typeof u=="number"?i+=String(u):u.isStructLayoutNode?i+=u.getNodeType(t):u.isStruct?i+=u.layout.getNodeType(t):i+="_arg"+a)}i=i.replace(/\/\/.*[\n\r]/g,""),s=t.parser.parseFunction(i),n.nodeFunction=s}return s}generate(t,e){let r=super.generate(t,e),{_normalizedArgs:n}=this,s=At(this.tokens,n,t),{type:i}=this.getNodeFunction(t),a=t.getCodeFromNode(this,i);return a.code=s.replace(/\/\/.+[\n\r]/g,"").replace(/->\s*void/,"").trim(),r}},pt=class extends Le{static get type(){return"WGSLTagCodeNode"}constructor(t,e,r="wgsl"){super("",se(e),r),this.isWGSLTagCodeNode=!0,this.tokens=t,this.args=e}setup(t){super.setup(t),this._normalizedArgs=ie(this.args,t)}build(t,e){return e==="inline"?At(this.tokens,this._normalizedArgs,t):super.build(t,e)}generate(t){super.generate(t);let e=t.getCodeFromNode(this,this.getNodeType(t));return e.code=At(this.tokens,this._normalizedArgs,t),e.code}},ae=o=>{let t=(...e)=>{if(e.length===1&&e[0]&&typeof e[0]=="object"&&!e[0].isNode){let r=e[0];for(let n in r)typeof r[n]=="string"&&(r[n]=new Tt(r[n]))}return o.call(...e)};return Ve.nodeProxyConstructor(t,o)},p=(o,...t)=>ae(new ht(o,t)),L=(o,...t)=>new pt(o,t),cr=(o,...t)=>ae(new ht(o,t,"glsl")),ur=(o,...t)=>new pt(o,t,"glsl");import{ConstNode as ze}from"three/webgpu";var et=new ze(60,"uint");function ce(o,t){let{name:e=`bvh_shapecast_fn_${Math.random().toString(36).substring(2,7)}`,shapeStruct:r,resultStruct:n=null,prefixFn:s=null,boundsOrderFn:i=null,intersectsBoundsFn:a,intersectRangeFn:c,transformShapeFn:u=null,transformResultFn:l=null,resetShapeFn:d=null}=t,{nodes:h,objects:x}=o.storage,m="";s&&(m=L`${s}();`);let g="";l&&(g=L`${l}( result, objectIndex );`);let y="";u&&(y=L`enterObject = ${u}( &localShape, objectIndex );`);let B="";d&&(B=L`${d}( objectIndex );`);let b="";i&&(b=L`
			let leftToRight = ${i}( localShape, splitAxis, node );
			c1 = select( rightIndex, leftIndex, leftToRight );
			c2 = select( leftIndex, rightIndex, leftToRight );
			hit1 = select( hitRight, hitLeft, leftToRight );
			hit2 = select( hitLeft, hitRight, leftToRight );
		`);let N=n?L`result: ptr<function, ${n}>`:"",W=n?"result":"",$=p`
		// fn
		fn ${e}( shape: ${r}, ${N} ) -> bool {

			${m}

			var didHit = false;

			var isTLAS = true;
			var pointer: i32 = 0;
			var stack: array<u32, ${et}>;
			stack[ 0 ] = 0u;

			var blasDidHit: bool = false;
			var objectIndex: u32 = 0;
			var indexOffset: u32 = 0;
			var attributesOffset: u32 = 0;
			var localShape: ${r} = shape;

			// the stack depth the current cluster's BLAS drains back down to once it is complete
			var tlasReset: i32 = 0;

			loop {

				// The cluster's BLAS has drained back to its TLAS leaf. Finalize the cluster that
				// was just traversed and resume the TLAS.
				if ( ! isTLAS && tlasReset == pointer ) {

					if ( blasDidHit ) {

						blasDidHit = false;
						didHit = true;
						${g}

					}

					${B}

					objectIndex = 0;
					isTLAS = true;
					localShape = shape;

				}

				// check if we've finished all nodes on the stack (or overrun the stack)
				if ( pointer < 0 || pointer >= i32( ${et} ) ) {

					break;

				}

				// a node's bounds were tested by its parent, so the popped node is always entered
				let nodeIndex = stack[ pointer ];
				let node = ${h}[ nodeIndex ];
				pointer = pointer - 1;

				let infoX = node.splitAxisOrTriangleCount;
				let infoY = node.rightChildOrTriangleOffset;
				let isLeaf = ( infoX & 0xffff0000u ) != 0u;

				if ( isLeaf ) {

					if ( isTLAS ) {

						// the leaf encodes the object index in the low 24 bits of infoX
						// and the cluster subtree's absolute node offset in infoY, which is pushed
						// directly as the BLAS entry node. Each TLAS leaf references one cluster.
						objectIndex = infoX & 0x00ffffffu;

						let objectRecord = ${x}[ objectIndex ];
						if ( objectRecord.visible != 0u ) {

							// Transform shape into object local space. A hook that returns false leaves
							// the shape and any per-object state untouched so the TLAS walk continues as is.
							var enterObject = true;
							localShape = shape;
							${y}

							if ( enterObject ) {

								tlasReset = pointer;
								isTLAS = false;
								blasDidHit = false;

								// where the object's geometry starts, passed to the range function
								indexOffset = objectRecord.indexOffset;
								attributesOffset = objectRecord.attributesOffset;

								pointer = pointer + 1;
								stack[ pointer ] = infoY;

							}

						}

					} else {

						let count = infoX & 0x0000ffffu;
						let offset = infoY;
						// Cast bool callbacks to u32 to preserve their existing hit / miss behavior.
						let rangeResult = u32( ${c}( localShape, offset, count, indexOffset, attributesOffset, ${W} ) );
						blasDidHit = rangeResult != ${0}u || blasDidHit;
						if ( rangeResult == ${3}u ) {

							${g}
							${B}
							return true;

						}

					}

				} else {

					// test both children here, pushing the farther one first so the nearer is popped next
					let leftIndex = nodeIndex + 1u;
					let splitAxis = infoX & 0x0000ffffu;
					let rightIndex = nodeIndex + infoY;
					let hitLeft = ${a}( localShape, node.leftBounds, ${W} ) != 0u;
					let hitRight = ${a}( localShape, node.rightBounds, ${W} ) != 0u;

					var c1 = rightIndex;
					var c2 = leftIndex;
					var hit1 = hitRight;
					var hit2 = hitLeft;
					${b}

					if ( hit2 ) {

						pointer = pointer + 1;
						stack[ pointer ] = c2;

					}

					if ( hit1 ) {

						pointer = pointer + 1;
						stack[ pointer ] = c1;

					}

				}

			}

			return didHit;

		}
	`;return $.outputType=n,$.functionName=e,$}import{float as ke}from"three/tsl";var ue=p`
	// fn
	fn closestPointToTriangle(
		p: vec3f,
		v0: vec3f,
		v1: vec3f,
		v2: vec3f
	) -> vec3f {

		let v10 = v1 - v0;
		let v21 = v2 - v1;
		let v02 = v0 - v2;
		let p0 = p - v0;
		let p1 = p - v1;
		let p2 = p - v2;

		let nor = cross( v10, v02 );
		let q = cross( nor, p0 );
		let d = 1.0 / dot( nor, nor );
		var u = d * dot( q, v02 );
		var v = d * dot( q, v10 );
		var w = 1.0 - u - v;

		if ( u < 0.0 ) {

			w = clamp( dot( p2, v02 ) / dot( v02, v02 ), 0.0, 1.0 );
			u = 0.0;
			v = 1.0 - w;

		} else if ( v < 0.0 ) {

			u = clamp( dot( p0, v10 ) / dot( v10, v10 ), 0.0, 1.0 );
			v = 0.0;
			w = 1.0 - u;

		} else if ( w < 0.0 ) {

			v = clamp( dot( p1, v21 ) / dot( v21, v21 ), 0.0, 1.0 );
			w = 0.0;
			u = 1.0 - v;

		}

		return vec3f( w, u, v );

	}
`,mt=p`
	// fn
	fn intersectRayTriangle( ray: ${v}, a: vec3f, b: vec3f, c: vec3f, threshold: f32 ) -> ${F} {

		const DET_EPSILON = 1e-15;

		var result: ${F};
		result.didHit = false;

		let edge1 = b - a;
		let edge2 = c - a;
		let n = cross( edge1, edge2 );

		let det = - dot( ray.direction, n );
		if ( abs( det ) < DET_EPSILON ) {

			return result;

		}

		let invdet = 1.0 / det;

		let AO = ray.origin - a;
		let DAO = cross( AO, ray.direction );

		let u = dot( edge2, DAO ) * invdet;
		if ( u < 0.0 || u > 1.0 ) {

			return result;

		}

		let v = - dot( edge1, DAO ) * invdet;
		if ( v < 0.0 || u + v > 1.0 ) {

			return result;

		}

		let t = dot( AO, n ) * invdet;
		let w = 1.0 - u - v;
		if ( t < threshold ) {

			return result;

		}

		result.didHit = true;
		result.barycoord = vec3f( w, u, v );
		result.dist = t;
		result.side = sign( det );
		result.normal = result.side * normalize( n );

		return result;

	}
`,yr=p`
	// fn
	fn ndcToCameraRay( ndc: vec2f, cameraToWorld: mat4x4f, inverseProjection: mat4x4f ) -> ${v} {

		var homogeneous = vec4f();
		var ray: ${v};

		// unproject in camera space: folding the camera translation into the inverse projection
		// loses the direction to float precision once the camera is far from the world origin
		homogeneous = inverseProjection * vec4f( ndc, 0.0, 1.0 );
		let nearPoint = homogeneous.xyz / homogeneous.w;

		// take the direction from the z = 0.5 point rather than the far plane, whose w loses
		// precision for large far / near ratios
		homogeneous = inverseProjection * vec4f( ndc, 0.5, 1.0 );
		let toMidPoint = ( cameraToWorld * vec4f( ( homogeneous.xyz / homogeneous.w ) - nearPoint, 0.0 ) ).xyz;

		homogeneous = inverseProjection * vec4f( ndc, 1.0, 1.0 );
		let toFarPlane = ( cameraToWorld * vec4f( ( homogeneous.xyz / homogeneous.w ) - nearPoint, 0.0 ) ).xyz;

		ray.origin = ( cameraToWorld * vec4f( nearPoint, 1.0 ) ).xyz;
		ray.direction = normalize( toMidPoint );
		ray.maxDist = length( toFarPlane );

		return ray;

	}
`;var bt=p`
	fn bvh_rayBoundsDistance( ray: ${v}, bounds: ${R} ) -> f32 {

		let boundsMin = vec3( bounds.min[0], bounds.min[1], bounds.min[2] );
		let boundsMax = vec3( bounds.max[0], bounds.max[1], bounds.max[2] );

		// Avoid 0 * infinity for rays parallel to a slab and on its boundary.
		let parallel = ray.direction == vec3f( 0.0 );
		if ( any( parallel & ( ( ray.origin < boundsMin ) | ( ray.origin > boundsMax ) ) ) ) {

			return - 1.0;

		}

		let invDir = 1.0 / select( ray.direction, vec3f( 1.0 ), parallel );
		let tMinPlane = ( boundsMin - ray.origin ) * invDir;
		let tMaxPlane = ( boundsMax - ray.origin ) * invDir;

		// parallel axes never limit the slab interval
		const FLT_MAX = 3.402823e38;
		let tMinHit = select( min( tMinPlane, tMaxPlane ), vec3f( - FLT_MAX ), parallel );
		let tMaxHit = select( max( tMinPlane, tMaxPlane ), vec3f( FLT_MAX ), parallel );

		let t0 = max( max( tMinHit.x, tMinHit.y ), tMinHit.z );
		let t1 = min( min( tMaxHit.x, tMaxHit.y ), tMaxHit.z );

		let dist = max( t0, 0.0 );
		return select( dist, - 1.0, t1 < dist );

	}
`;function le(o){let{objects:t}=o.storage,{getTriangleIndices:e,getVertexPosition:r}=o.fns,n=ke(1).toVar("bvh_rayScalarAnyHit");return o.getShapecastFn({name:"bvh_RaycastAnyHit",shapeStruct:v,intersectsBoundsFn:p`
			fn rayIntersectsBoundsAnyHit( ray: ${v}, bounds: ${R} ) -> u32 {

				let dist = ${bt}( ray, bounds ) * ${n};
				return u32( dist >= 0.0 && ( ray.maxDist <= 0.0 || dist < ray.maxDist ) );

			}
		`,intersectRangeFn:p`
			fn intersectRangeAnyHit( ray: ${v}, offset: u32, count: u32, indexOffset: u32, attributesOffset: u32 ) -> u32 {

				for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

					let indices = ${e}( ti, indexOffset );
					let a = ${r}( indices.x, attributesOffset );
					let b = ${r}( indices.y, attributesOffset );
					let c = ${r}( indices.z, attributesOffset );

					let triResult = ${mt}( ray, a, b, c, 0.0 );
					if ( triResult.didHit && ( ray.maxDist <= 0.0 || triResult.dist * ${n} < ray.maxDist ) ) {

						return ${3}u;

					}

				}

				return ${0}u;

			}
		`,transformShapeFn:p`
			fn transformRayAnyHit( ray: ptr<function, ${v}>, objectIndex: u32 ) -> bool {

				let toLocal = ${t}[ objectIndex ].inverseMatrixWorld;
				ray.origin = ( toLocal * vec4f( ray.origin, 1.0 ) ).xyz;
				ray.direction = ( toLocal * vec4f( ray.direction, 0.0 ) ).xyz;

				let len = length( ray.direction );
				ray.direction /= len;
				${n} = 1.0 / len;
				return true;

			}
		`,resetShapeFn:p`
			fn resetRayScalarAnyHit( objectIndex: u32 ) -> void {

				${n} = 1.0;

			}
		`})}import{float as We}from"three/tsl";function fe(o){let{objects:t}=o.storage,{getTriangleIndices:e,getVertexPosition:r}=o.fns,n=We(1).toVar("bvh_rayScalar");return o.getShapecastFn({name:"bvh_RaycastFirstHit",shapeStruct:v,resultStruct:F,boundsOrderFn:p`
			fn getBoundsOrder( ray: ${v}, splitAxis: u32, node: ${P} ) -> bool {

				return ray.direction[ splitAxis ] >= 0.0;

			}
		`,intersectsBoundsFn:p`
			fn rayIntersectsBounds( ray: ${v}, bounds: ${R}, result: ptr<function, ${F}> ) -> u32 {

				let dist = ${bt}( ray, bounds ) * ${n};
				if ( dist < 0.0 ) {

					return 0u;

				} else if ( ray.maxDist > 0.0 && dist >= ray.maxDist ) {

					return 0u;

				} else if ( result.didHit && dist >= result.dist ) {

					return 0u;

				} else {

					return 1u;

				}

			}

		`,intersectRangeFn:p`
			fn intersectRange( ray: ${v}, offset: u32, count: u32, indexOffset: u32, attributesOffset: u32, result: ptr<function, ${F}> ) -> bool {

				var didHit = false;
				for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

					let indices = ${e}( ti, indexOffset );
					let a = ${r}( indices.x, attributesOffset );
					let b = ${r}( indices.y, attributesOffset );
					let c = ${r}( indices.z, attributesOffset );

					var triResult = ${mt}( ray, a, b, c, 0.0 );
					triResult.dist *= ${n};
					if ( triResult.didHit && ( ray.maxDist <= 0.0 || triResult.dist < ray.maxDist ) && ( ! result.didHit || triResult.dist < result.dist ) ) {

						result.didHit = true;
						result.dist = triResult.dist;
						result.normal = triResult.normal;
						result.side = triResult.side;
						result.barycoord = triResult.barycoord;
						result.indices = vec4u( indices, ti );

						didHit = true;

					}

				}

				return didHit;

			}
		`,transformShapeFn:p`
			fn transformRay( ray: ptr<function, ${v}>, objectIndex: u32 ) -> bool {

				let toLocal = ${t}[ objectIndex ].inverseMatrixWorld;
				ray.origin = ( toLocal * vec4f( ray.origin, 1.0 ) ).xyz;
				ray.direction = ( toLocal * vec4f( ray.direction, 0.0 ) ).xyz;

				let len = length( ray.direction );
				ray.direction /= len;
				${n} = 1.0 / len;
				return true;

			}
		`,transformResultFn:p`
			fn transformResult( hit: ptr<function, ${F}>, objectIndex: u32 ) -> void {

				let toLocal = ${t}[ objectIndex ].inverseMatrixWorld;
				hit.normal = normalize( ( transpose( toLocal ) * vec4f( hit.normal, 0.0 ) ).xyz );
				hit.objectIndex = objectIndex;

			}
		`,resetShapeFn:p`
			fn resetRayScalar( objectIndex: u32 ) -> void {

				${n} = 1.0;

			}
		`})}function de(o){let{fns:t,structs:e}=o,r=e.attributes.membersLayout.map(({name:n})=>`result.${n} = a0.${n} * barycoord.x + a1.${n} * barycoord.y + a2.${n} * barycoord.z;`).join(`
`);return p`
		// fn
		fn bvh_sampleTrianglePoint( barycoord: vec3f, indices: vec3u, attributesOffset: u32 ) -> ${e.attributes} {

			var result: ${e.attributes};
			var a0 = ${t.getVertex}( indices.x, attributesOffset );
			var a1 = ${t.getVertex}( indices.y, attributesOffset );
			var a2 = ${t.getVertex}( indices.z, attributesOffset );
			${r}
			return result;

		}
	`}function he(o){let{storage:t}=o;return p`
		// fn
		fn bvh_getTriangleIndices( triIndex: u32, indexOffset: u32 ) -> vec3u {

			let base = indexOffset + triIndex * 3u;
			return vec3u(
				${t.geometry}[ base ],
				${t.geometry}[ base + 1u ],
				${t.geometry}[ base + 2u ],
			);

		}
	`}function pe(o,t){let{storage:e,structs:r}=o,n=t.members.map(({name:s,type:i,offset:a,size:c})=>{let u=a,l=a+1,d=a+2,h=a+3;return i==="oct16"?`
					{
						let word = ( *attributes )[ base + ${u}u ];
						let u = unpack2x16snorm( word ).x;
						let v = max( f32( bitcast<i32>( word << 1u ) >> 17u ) / 16383.0, - 1.0 );
						var n = vec3f( u, v, 1.0 - abs( u ) - abs( v ) );
						let t = max( - n.z, 0.0 );
						n.x += select( t, - t, n.x >= 0.0 );
						n.y += select( t, - t, n.y >= 0.0 );
						result.${s} = vec4f( normalize( n ), select( 1.0, - 1.0, ( word & 0x80000000u ) != 0u ) );
					}
				`:i==="2x16float"?`
					result.${s} = unpack2x16float( ( *attributes )[ base + ${u}u ] );
				`:i==="4x16float"?`
					result.${s} = vec4f(
						unpack2x16float( ( *attributes )[ base + ${u}u ] ),
						unpack2x16float( ( *attributes )[ base + ${l}u ] ),
					);
				`:c===1?`
					result.${s} = bitcast<f32>( ( *attributes )[ base + ${u}u ] );
				`:c===2?`
					result.${s} = bitcast<vec2f>( vec2u(
						( *attributes )[ base + ${u}u ],
						( *attributes )[ base + ${l}u ],
					) );
				`:c===3?`
					result.${s} = bitcast<vec3f>( vec3u(
						( *attributes )[ base + ${u}u ],
						( *attributes )[ base + ${l}u ],
						( *attributes )[ base + ${d}u ],
					) );
				`:`
					result.${s} = bitcast<vec4f>( vec4u(
						( *attributes )[ base + ${u}u ],
						( *attributes )[ base + ${l}u ],
						( *attributes )[ base + ${d}u ],
						( *attributes )[ base + ${h}u ],
					) );
				`}).join(`
`);return p`
		// fn
		fn bvh_getVertex( index: u32, attributesOffset: u32 ) -> ${r.attributes} {

			let attributes = &${e.geometry};
			let base = attributesOffset + index * ${t.stride}u;

			var result: ${r.attributes};
			${n}
			return result;

		}
	`}function me(o,t){let{storage:e}=o,{offset:r}=t.members.find(n=>n.name==="position");return p`
		// fn
		fn bvh_getVertexPosition( index: u32, attributesOffset: u32 ) -> vec3f {

			let base = attributesOffset + index * ${t.stride}u;
			return bitcast<vec3f>( vec3u(
				${e.geometry}[ base + ${r}u ],
				${e.geometry}[ base + ${r+1}u ],
				${e.geometry}[ base + ${r+2}u ],
			) );

		}
	`}import{mat4 as Ue}from"three/tsl";function be(o){let{objects:t}=o.storage,{getTriangleIndices:e,getVertexPosition:r}=o.fns,n=Ue().toVar("bvh_toWorldMat");return o.getShapecastFn({name:"bvh_ClosestPointToPoint",shapeStruct:"vec3f",resultStruct:J,boundsOrderFn:p`
			fn cppBoundsOrder( shape: vec3f, splitAxis: u32, node: ${P} ) -> bool {

				let toWorld = ${n};
				let absX = abs( toWorld[ 0 ].xyz );
				let absY = abs( toWorld[ 1 ].xyz );
				let absZ = abs( toWorld[ 2 ].xyz );

				// squared distance from the point to each child's bounds in world space
				let lMin = vec3f( node.leftBounds.min[ 0 ], node.leftBounds.min[ 1 ], node.leftBounds.min[ 2 ] );
				let lMax = vec3f( node.leftBounds.max[ 0 ], node.leftBounds.max[ 1 ], node.leftBounds.max[ 2 ] );
				let lHalf = ( lMax - lMin ) * 0.5;
				let lCenter = ( toWorld * vec4f( ( lMin + lMax ) * 0.5, 1.0 ) ).xyz;
				let lExtent = absX * lHalf.x + absY * lHalf.y + absZ * lHalf.z;
				let lDelta = shape - clamp( shape, lCenter - lExtent, lCenter + lExtent );

				let rMin = vec3f( node.rightBounds.min[ 0 ], node.rightBounds.min[ 1 ], node.rightBounds.min[ 2 ] );
				let rMax = vec3f( node.rightBounds.max[ 0 ], node.rightBounds.max[ 1 ], node.rightBounds.max[ 2 ] );
				let rHalf = ( rMax - rMin ) * 0.5;
				let rCenter = ( toWorld * vec4f( ( rMin + rMax ) * 0.5, 1.0 ) ).xyz;
				let rExtent = absX * rHalf.x + absY * rHalf.y + absZ * rHalf.z;
				let rDelta = shape - clamp( shape, rCenter - rExtent, rCenter + rExtent );

				// the nearer child is traversed first
				return dot( lDelta, lDelta ) <= dot( rDelta, rDelta );

			}
		`,intersectsBoundsFn:p`
			fn cppIntersectsBounds( shape: vec3f, bounds: ${R}, result: ptr<function, ${J}> ) -> u32 {

				// return 1u;
				// we need to check this no matter what if the result has not been found yet
				if ( ! result.found ) {

					return 1u;

				}

				let toWorld = ${n};

				// transform to world space
				let bMin = vec3f( bounds.min[ 0 ], bounds.min[ 1 ], bounds.min[ 2 ] );
				let bMax = vec3f( bounds.max[ 0 ], bounds.max[ 1 ], bounds.max[ 2 ] );
				let center = ( bMin + bMax ) * 0.5;
				let halfExtent = ( bMax - bMin ) * 0.5;
				let worldCenter = ( toWorld * vec4f( center, 1.0 ) ).xyz;
				let worldHalfExtent =
					abs( toWorld[ 0 ].xyz ) * halfExtent.x +
				    abs( toWorld[ 1 ].xyz ) * halfExtent.y +
				    abs( toWorld[ 2 ].xyz ) * halfExtent.z;
				let worldMin = worldCenter - worldHalfExtent;
				let worldMax = worldCenter + worldHalfExtent;

				// intersect if the distance to the bounds is not bigger than the already found
				let d = shape - clamp( shape, worldMin, worldMax );
				return select( 0u, 1u, dot( d, d ) < result.distanceSq );

			}
		`,intersectRangeFn:p`
			fn cppIntersectsRange( shape: vec3f, offset: u32, count: u32, indexOffset: u32, attributesOffset: u32, result: ptr<function, ${J}> ) -> bool {

				var didHit = false;
				let toWorld = ${n};

				for ( var i = offset; i < offset + count; i ++ ) {

					// transform the triangle to world space
					let indices = ${e}( i, indexOffset );
					let a = ( toWorld * vec4f( ${r}( indices.x, attributesOffset ), 1.0 ) ).xyz;
					let b = ( toWorld * vec4f( ${r}( indices.y, attributesOffset ), 1.0 ) ).xyz;
					let c = ( toWorld * vec4f( ${r}( indices.z, attributesOffset ), 1.0 ) ).xyz;

					let barycoord = ${ue}( shape, a, b, c );
					let closestPoint = barycoord.x * a + barycoord.y * b + barycoord.z * c;
					let delta = shape - closestPoint;
					let distSq = dot( delta, delta );

					// copy the content over
					if ( ! result.found || distSq < result.distanceSq ) {

						let normal = normalize( cross( a - b, b - c ) );

						result.closestPoint = closestPoint;
						result.barycoord = barycoord;
						result.distanceSq = distSq;
						result.faceNormal = normal;
						result.side = sign( dot( normal, delta ) );
						result.faceIndices = vec4u( indices, i );
						result.found = true;
						didHit = true;

					}

				}

				return didHit;

			}
		`,resetShapeFn:p`
				fn cppResetShape( objectIndex: u32 ) -> void {

					// node bounds are transformed by "toWorld" during the bounds tests. Only the
					// object-local BLAS bounds need the object's world matrix - the top-level bounds
					// are already in world space - so restore identity before top-level traversal resumes.
					${n} = mat4x4f(
						1.0, 0.0, 0.0, 0.0,
						0.0, 1.0, 0.0, 0.0,
						0.0, 0.0, 1.0, 0.0,
						0.0, 0.0, 0.0, 1.0
					);

				}
			`,transformShapeFn:p`
			fn cppTransformShape( shape: ptr<function, vec3f>, objectIndex: u32 ) -> bool {

				${n} = ${t}[ objectIndex ].matrixWorld;
				return true;

			}
		`,transformResultFn:p`
			fn cppTransformResult( result: ptr<function, ${J}>, objectIndex: u32 ) -> void {

				result.objectIndex = objectIndex;

			}
		`})}import{Matrix4 as Mt,Box3 as Ge}from"three";var nt=24,Rt=(1<<nt)-1,ge=31-nt,Xe=(1<<ge)-1,_t=new Mt,Ot=new Ge,rt=new Mt,xt=class extends Dt{constructor(t,e){super(),e={getBVH:(i,a)=>{throw new Error("ClusteredBVH: getBVH callback must be provided ")},shouldCluster:i=>i.isSkinnedMesh||i.isInstancedMesh||i.isBatchedMesh,primitiveLimit:64,matrixWorld:Array.isArray(t)?new Mt:t.matrixWorld,includeInstances:!0,_strictLeafSize:1,...e};let r=Array.from(ye(t)),n=Math.ceil(Math.log2(r.length)),s=(1<<n)-1;this.objects=r,this.getBVH=e.getBVH,this.shouldCluster=e.shouldCluster,this.includeInstances=e.includeInstances,this.primitiveLimit=e.primitiveLimit,this.matrixWorld=e.matrixWorld,this.bvhMap=new WeakMap,this.idBits=n,this.idMask=s,this.primitiveBufferStride=2,this.init(e)}init(t){let e=0,{objects:r,bvhMap:n,matrixWorld:s,includeInstances:i}=this;_t.copy(s).invert(),r.forEach(a=>{let c=[],u=l=>{let d=this.getBVH(a,l);c[l]=d,d&&(e+=this.shouldCluster(a)?d._roots.length:this._countRelevantLeafNodes(d))};i?ut(a,u):u(0),n.set(a,c)}),this.primitiveBuffer=new Uint32Array(e*2),this._fillPrimitiveBuffer(this.primitiveBuffer),super.init(t)}getRootRanges(){return[{offset:0,count:this.primitiveBuffer.length/this.primitiveBufferStride}]}refit(...t){_t.copy(this.matrixWorld).invert(),super.refit(...t)}writePrimitiveBounds(t,e,r){let{primitiveBuffer:n,bvhMap:s,objects:i}=this,a=n[2*t+0],c=n[2*t+1],u=i[this.getObjectId(a)],l=this.getInstanceId(a),d=s.get(u)[l],h=this.getBVHRootIndex(c),x=this.getBVHNodeIndex(c);u.isInstancedMesh||u.isBatchedMesh?(u.getMatrixAt(l,rt),rt.premultiply(u.matrixWorld)):rt.copy(u.matrixWorld),rt.premultiply(_t),Et(x,new Float32Array(d._roots[h]),Ot),Ot.applyMatrix4(rt);let{min:m,max:g}=Ot;e[r+0]=m.x,e[r+1]=m.y,e[r+2]=m.z,e[r+3]=g.x,e[r+4]=g.y,e[r+5]=g.z}getInstanceId(t){let{idMask:e,idBits:r}=this;return(t&~e)>>>r}getObjectId(t){let{idMask:e}=this;return t&e}getBVHRootIndex(t){return t>>>nt}getBVHNodeIndex(t){return(t&Rt)*8}_fillPrimitiveBuffer(t){let{objects:e,bvhMap:r,idBits:n,primitiveLimit:s}=this,i=0,a=(c,u,l,d)=>{if(d>Rt)throw new Error(`ClusteredBVH: cluster node index ${d} exceeds the ${nt}-bit packing limit and cannot be represented.`);if(l>Xe)throw new Error(`ClusteredBVH: bvh root index ${l} exceeds the ${ge}-bit packing limit and cannot be represented.`);t[2*i+0]=c<<n|u,t[2*i+1]=l<<nt|d&Rt,i++};e.forEach((c,u)=>{r.get(c).forEach((l,d)=>{if(l)if(this.shouldCluster(c))for(let h=0,x=l._roots.length;h<x;h++)a(d,u,h,0);else xe(l,s,(h,x)=>{a(d,u,h,x/8)})})})}_countRelevantLeafNodes(t){let{primitiveLimit:e}=this,r=0;return xe(t,e,(n,s,i,a)=>{r++,a&&i>=e&&console.warn(`ClusteredBVH: a leaf node with ${i} primitives exceeds the cluster primitive limit of ${e} and cannot be subdivided further.`)}),r}};function xe(o,t,e){let r=o._roots.length;for(let n=0;n<r;n++)C.setBVH(o,n),C.traverseBuffer((s,i,a)=>{let c=C.getRangeStart(a),l=C.getRangeEnd(a)-c;return l<t||i?(e(n,a,l,i),!0):!1});C.reset()}function ye(o,t=new Set){return Array.isArray(o)?o.forEach(e=>ye(e,t)):o.traverse(e=>{e.isMesh&&t.add(e)}),t}var D=new Te,gt=new Te,we={start:0,count:0,vertexStart:0,vertexCount:0};function Ke(o){let t=o;for(;t;){if(t.visible===!1)return!1;t=t.parent}return!0}function Be(o){return o._roots.reduce((t,e)=>t+e.byteLength/32,0)}function Se(o,t){return`${o}_${t}`}function $e(o){if(o.isObject3D)return o;if(o.isBufferGeometry)return new ve(o);if(o instanceof Vt){let t=new ve(o.geometry);return t.boundsTree=o,t}else throw new Error("BVHComputeData: Objects must be Object3D, BufferGeometry, or GeometryBVH instances.")}var Ie=class{constructor(t,e={}){let{attributes:r={position:"vec4f"},autogenerateBvh:n=!0}=e;Array.isArray(t)||(t=[t]),t=t.map($e),this._bvhCache=new Map,this.autogenerateBvh=n,this.attributes=r,this.objects=t,this.bvh=null,this.attributeLayout=null,this.storage=new ot,this.structs=new ot({objectRecord:Ut}),this.fns=new ot({sampleTrianglePoint:null,getTriangleIndices:null,getVertex:null,getVertexPosition:null},Wt),this._packedObjects=[],this._updateId=0,this.fns.getTriangleIndices=he(this),this.fns.raycastFirstHit=fe(this),this.fns.raycastAnyHit=le(this),this.fns.closestPointToPoint=be(this)}getRootObject(){let{objects:t}=this;if(t.isObject3D)return t;Array.isArray(t)||(t=[t]),t=t.map($e);let e=new qe;return e.children=t,e}getShapecastFn(t){return ce(this,t)}async update(){let t=++this._updateId,e=[];if(this.getRootObject().traverse(f=>{f.isMesh&&ut(f,I=>{e.push(this.getBVH(f,I,we))})}),await Promise.all(e),t!==this._updateId)return;let r=this.getRootObject(),n=0;r.traverse(f=>{f.isMesh&&n++}),this.bvh=new xt(r,{strategy:2,getBVH:(f,I)=>this._getBVHSync(f,I,we),primitiveLimit:n<3?1/0:64}),this.dispose();let{attributes:s,structs:i,bvh:a}=this,c=[],u=[],l=new Map,d=Be(a)*dt,h=0,x=0,m=[],g=0,y=this._getTransformMap(a),{primitiveBuffer:B,primitiveBufferStride:b}=a;for(let f=0,I=B.length;f<I;f+=b){let T=B[f],O=B[f+1],wt=a.objects[a.getObjectId(T)],Me=a.getInstanceId(T),Ft={start:0,count:0,vertexStart:0,vertexCount:0},q=this._getBVHSync(wt,Me,Ft);if(!q)throw new Error("BVHComputeData: BVH not found.");let E=c.find(it=>it.bvh===q);E||(E={index:c.length,bvh:q,range:Ft,indexOffset:0,attributesOffset:0},h+=E.range.count,x+=E.range.vertexCount,c.push(E));let Y=a.getBVHRootIndex(O),st=a.getBVHNodeIndex(O)/8,Nt=`${E.index}_${Y}_${st}`,K=l.get(Nt);if(K===void 0){let it=Qt(q._roots[Y],st);K={data:E,root:Y,node:st,size:it,base:0},l.set(Nt,K),u.push(K),d+=it*dt,g=Math.max(g,It(q._roots[Y],st))}m.push({objectIndex:y.get(Se(T,Y)).objectIndex,subtree:K})}if(It(a._roots[0])+g-1>et.value)throw new Error("BVHComputeData: BVH depth overruns the compute stack depth.");let $=Math.max(y.size,2),S=re(s);this.attributeLayout=S;let H=new Ye(Object.fromEntries(S.members.map(f=>[f.name,f.structType])),"bvh_GeometryStruct"),yt=x*S.stride,U=new Uint32Array(Math.max(h+yt,2)),j=new ArrayBuffer(d),G=0;c.forEach(f=>{let{bvh:I,range:T}=f,O=T.vertexCount*S.stride;f.indexOffset=G,f.attributesOffset=G+T.count;let wt=new Float32Array(U.buffer,f.attributesOffset*4,O);ee(I,T,0,f.indexOffset,U),ne(I,T,0,wt,S,this),G+=T.count+O});let X=Be(a);u.forEach(f=>{let{bvh:I,range:T}=f.data,O=I.indirect?0:-T.start/3;f.base=X,te(I._roots[f.root],f.node,f.size,O,X,j),X+=f.size}),m.forEach(f=>f.nodeOffset=f.subtree.base),$t(a,m,0,j);let _=new ArrayBuffer(i.objectRecord.getLength()*$*4),Ae=jt(new Ht(new Uint32Array(j),1),P).toReadOnly().setName("bvh_nodes"),Re=new Ht(new Uint32Array(_),1),_e=jt(Re,i.objectRecord).toReadOnly().setName("bvh_objects"),Oe=jt(new Ht(U,1),"uint").toReadOnly().setName("bvh_geometry");this.storage.objects=_e,this.storage.nodes=Ae,this.storage.geometry=Oe,this.structs.attributes=H;let vt=[];y.forEach(({object:f,instanceId:I,group:T,objectIndex:O})=>{vt[O]={object:f,instanceId:I,group:T,data:null,primitiveRange:null}}),m.forEach(f=>{vt[f.objectIndex].data=f.subtree.data}),this._packedObjects=vt,gt.copy(a.matrixWorld).invert(),y.forEach(f=>{this.writeObjectRecord(f,gt,f.objectIndex,_)}),this.fns.getVertex=pe(this,S),this.fns.getVertexPosition=me(this,S),this.fns.sampleTrianglePoint=de(this),this._bvhCache.clear()}updateTransforms(){let{bvh:t,storage:e}=this;t.refit();let r=e.nodes.proxyNode.value;$t(t,null,0,r.array.buffer),r.needsUpdate=!0;let n=e.objects.proxyNode.value,s=n.array.buffer;gt.copy(t.matrixWorld).invert(),this._getTransformMap(t).forEach(i=>{this.writeObjectRecord(i,gt,i.objectIndex,s)}),n.needsUpdate=!0}writeObjectRecord(t,e,r,n){let{structs:s}=this,i=new Float32Array(n),a=new Uint32Array(n),{object:c,instanceId:u}=t;c.isInstancedMesh||c.isBatchedMesh?(c.getMatrixAt(u,D),D.premultiply(c.matrixWorld)):D.copy(c.matrixWorld),D.premultiply(e),D.toArray(i,r*s.objectRecord.getLength()),D.invert(),D.toArray(i,r*s.objectRecord.getLength()+16);let l=Ke(c);c.isBatchedMesh&&(l=l&&c.getVisibleAt(u)),a[r*s.objectRecord.getLength()+32]=l?1:0;let{indexOffset:d,attributesOffset:h}=this._packedObjects[r].data;a[r*s.objectRecord.getLength()+33]=d,a[r*s.objectRecord.getLength()+34]=h}getBVH(t,e,r){let{autogenerateBvh:n,_bvhCache:s}=this,i=null;if(t.boundsTree||t.isSkinnedMesh){let a=t.geometry;if(r.start=0,r.count=a.index?a.index.count:a.attributes.position.count,r.vertexStart=0,r.vertexCount=a.attributes.position.count,i=t.boundsTree||null,i===null&&n){let c=t.uuid;i=s.get(c)||new Ct(t,{strategy:2}),s.set(c,i)}}else if(t.isBatchedMesh){let a=t.getGeometryIdAt(e),c=t.getGeometryRangeAt(a);if(Object.assign(r,c),i=t.boundsTrees?.[a]||null,i===null&&n){let u=`batched_${t.geometry.uuid}_${c.start}_${c.count}`;i=s.get(u)||new Bt(t.geometry,{strategy:2,range:{...r}}),s.set(u,i)}}else{let a=t.geometry;if(r.start=0,r.count=a.index?a.index.count:a.attributes.position.count,r.vertexStart=0,r.vertexCount=a.attributes.position.count,i=t.geometry.boundsTree||null,i===null&&n){let c=a.uuid;i=s.get(c)||new Bt(a,{strategy:2}),s.set(c,i)}}return i}getObjectInfo(t,e=0,r=0){let n=this._packedObjects.findIndex(s=>s.object===t&&s.instanceId===e&&s.group===r);return n===-1?null:this._getObjectInfoAt(n)}getAllObjectInfo(){return this._packedObjects.map((t,e)=>this._getObjectInfoAt(e))}_getObjectInfoAt(t){let e=this._packedObjects[t],{object:r,instanceId:n,group:s}=e,{bvh:i,range:a,indexOffset:c,attributesOffset:u}=e.data;e.primitiveRange===null&&(e.primitiveRange=Zt(i._roots[s]));let l=i.indirect?0:-a.start/3;return{object:r,instanceId:n,group:s,objectIndex:t,indexOffset:c,attributesOffset:u,primitiveOffset:e.primitiveRange.offset+l,primitiveCount:e.primitiveRange.count}}getDefaultAttributeValue(t,e){switch(t){case"position":case"color":e.set(1,1,1,1);break;default:e.set(0,0,0,0)}return e}dispose(){this._updateId++;let{storage:t}=this;for(let e in t)t[e].value?.dispose()}_getBVHSync(t,e,r){let n=this.getBVH(t,e,r);if(n instanceof Promise)throw new Error('BVHComputeData: "getBVH" returned a promise after it was awaited.');return n}_getTransformMap(t){let{primitiveBuffer:e,primitiveBufferStride:r}=t,n=new Map;for(let s=0,i=e.length;s<i;s+=r){let a=e[s],c=t.getBVHRootIndex(e[s+1]),u=Se(a,c);if(n.has(u))continue;let l=n.size,d=t.objects[t.getObjectId(a)],h=t.getInstanceId(a);n.set(u,{object:d,instanceId:h,compositeId:a,group:c,objectIndex:l})}return n}},ot=class{constructor(t={},e=kt){let r={};return new Proxy({...t},{get(n,s){return r[s]||(r[s]=e(s,n)),r[s]},set(n,s,i){return n[s]=i,!0}})}};export{Ie as BVHComputeData,et as BVH_STACK_DEPTH,ft as ContextNodeProxy,Z as NodeProxy,pt as WGSLTagCodeNode,ht as WGSLTagFnNode,R as bvhNodeBoundsStruct,P as bvhNodeStruct,ue as closestPointToTriangle,Ze as contextProxy,Je as contextProxyFn,ur as glslTagCode,cr as glslTagFn,mt as intersectRayTriangle,yr as ndcToCameraRay,Ut as objectRecordStruct,J as pointQueryResultStruct,kt as proxy,Wt as proxyFn,F as rayIntersectionResultStruct,v as rayStruct,L as wgslTagCode,p as wgslTagFn};
