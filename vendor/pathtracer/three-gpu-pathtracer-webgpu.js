var Fu=Object.defineProperty;var Hi=(l,e)=>{for(var t in e)Fu(l,t,{get:e[t],enumerable:!0})};import{Box3 as xo,DataTexture as ru,RGBAFormat as Ax,EventDispatcher as Px,LinearFilter as Bt,RepeatWrapping as Ex,ClampToEdgeWrapping as Lx,MathUtils as kx,Vector2 as vo,Vector3 as Bx,Scene as Ox,PerspectiveCamera as zx,Color as Hx,NoToneMapping as mo,HalfFloatType as go,Timer as Ux,MeshBasicNodeMaterial as Vx,Matrix3 as Wx,Matrix4 as Be,WebGPUCoordinateSystem as Gx,RenderTarget as qx,NormalBlending as jx,NoBlending as Kx}from"three/webgpu";import{uv as Qx,uniform as ve,varying as Xx}from"three/tsl";import{SkinnedMeshBVH as Yx,MeshBVH as Zx,SAH as uu}from"three-mesh-bvh";import{ndcToCameraRay as Jx,rayStruct as e0,wgslTagFn as t0}from"three-mesh-bvh/webgpu";import{FullScreenQuad as Fr}from"three/examples/jsm/postprocessing/Pass.js";import{MeshBasicNodeMaterial as Bu,NoToneMapping as Ou}from"three/webgpu";import{uv as zu,varying as Hu,texture as Uu,storageTexture as Eo,vec4 as Lo,toneMapping as Vu,uniform as Vt,wgslFn as Bo,Fn as Wu,materialOpacity as Gu}from"three/tsl";import{wgslTagFn as Oo}from"three-mesh-bvh/webgpu";import{ColorManagement as Au,FloatType as Pu,HalfFloatType as Eu,RGBAFormat as Lu}from"three";import{RedFormat as ku,RedIntegerFormat as Co,StorageArrayTexture as Mo,StorageTexture as No,UnsignedIntType as Ao}from"three/webgpu";import{wgslTagFn as Lr}from"three-mesh-bvh/webgpu";import{wgsl as Cu}from"three/tsl";import{StructTypeNode as G}from"three/webgpu";var b=Cu(`

	const PI: f32 = 3.141592653589793;
	const EPSILON: f32 = 1e-5;
	const ONE_MINUS_EPSILON: f32 = 0.99999994; // the largest f32 below 1
	const MIN_ROUGHNESS: f32 = 1e-3;
	const MIN_INCIDENT_COS: f32 = 1e-3;

`),R=new G({color:"vec3f",isTransmissive:"bool",direction:"vec3f",pdf:"float"},"ScatterRecord"),rt=new G({extinction:"vec3f",fogVolume:"bool",multiscatterColor:"vec3f",scatterStrength:"float",scatterAnisotropy:"float",volume:"bool"},"MaterialMedium"),Ui=new G({reflectance:"vec3f",transmittance:"vec3f",reflectProbability:"float"},"TransmissionFresnel"),Do=new G({color:"vec3",map:"int",metalness:"float",metalnessMap:"int",roughness:"float",roughnessMap:"int",ior:"float",transmission:"float",transmissionMap:"int",emissiveIntensity:"float",emissive:"vec3",emissiveMap:"int",normalMap:"int",normalScale:"vec2",clearcoat:"float",clearcoatMap:"int",clearcoatNormalMap:"int",clearcoatNormalScale:"vec2",clearcoatRoughness:"float",clearcoatRoughnessMap:"int",iridescenceMap:"int",iridescenceThicknessMap:"int",iridescence:"float",iridescenceIor:"float",iridescenceThicknessMinimum:"float",iridescenceThicknessMaximum:"float",diffuseRoughness:"float",dispersion:"float",specularColor:"vec3",specularColorMap:"int",specularIntensity:"float",specularIntensityMap:"int",thinWall:"int",attenuationColor:"vec3",attenuationDistance:"float",alphaMap:"int",opacity:"float",alphaTest:"float",side:"float",matte:"int",sheen:"float",sheenColor:"vec3",sheenColorMap:"int",sheenRoughness:"float",sheenRoughnessMap:"int",vertexColors:"int",flatShading:"int",transparent:"int",fogVolume:"int",anisotropy:"float",anisotropyRotation:"float",anisotropyMap:"int",bumpMap:"int",bumpScale:"float",mapTransform:"mat3",metalnessMapTransform:"mat3",roughnessMapTransform:"mat3",transmissionMapTransform:"mat3",emissiveMapTransform:"mat3",normalMapTransform:"mat3",clearcoatMapTransform:"mat3",clearcoatNormalMapTransform:"mat3",clearcoatRoughnessMapTransform:"mat3",sheenColorMapTransform:"mat3",sheenRoughnessMapTransform:"mat3",iridescenceMapTransform:"mat3",iridescenceThicknessMapTransform:"mat3",specularColorMapTransform:"mat3",specularIntensityMapTransform:"mat3",alphaMapTransform:"mat3",anisotropyMapTransform:"mat3",bumpMapTransform:"mat3",multiscatterColor:"vec3",scatterStrength:"float",scatterAnisotropy:"float",graphIndex:"int"},"Material"),D=new G({barycoord:"vec3f",objectIndex:"int",normal:"vec3f",side:"float",indices:"vec3u",dist:"float",bounce:"uint"},"HitRecord"),Q=new G({volumeParticle:"bool",faceNormal:"vec3f",frontFace:"bool",normal:"vec3f",normalBasis:"mat3x3f",normalInvBasis:"mat3x3f",eta:"f32",f0:"f32",roughness:"f32",diffuseRoughness:"f32",metalness:"f32",anisotropy:"f32",anisotropyVector:"vec2f",color:"vec3f",emission:"vec3f",opacity:"f32",matte:"bool",ior:"f32",transmission:"f32",thinWall:"bool",dispersion:"f32",clearcoatNormal:"vec3f",clearcoatBasis:"mat3x3f",clearcoatInvBasis:"mat3x3f",clearcoat:"f32",clearcoatRoughness:"f32",sheen:"f32",sheenColor:"vec3f",sheenRoughness:"f32",iridescence:"f32",iridescenceIor:"f32",iridescenceThickness:"f32",specularColor:"vec3f",specularIntensity:"f32"},"SurfaceRecord"),Vi=new G({color:"vec3f",direction:"vec3f",pdf:"float"},"EnvironmentSample"),be=new G({position:"vec3f",lightType:"int",color:"vec3f",intensity:"float",u:"vec3f",visibleToCameraRays:"int",v:"vec3f",area:"float",radius:"float",decay:"float",distance:"float",coneCos:"float",penumbraCos:"float",iesProfile:"int"},"Light"),N=new G({dist:"float",direction:"vec3f",pdf:"float",emission:"vec3f",lightType:"int"},"LightRecord"),at=new G({boundsMin:"vec3f",power:"float",boundsMax:"vec3f",isLeaf:"bool",firstChildIndex:"uint",secondChildIndex:"uint",emissiveTriangleIndex:"uint"},"LightTreeNode"),Wi=new G({objectIndex:"uint",triangleIndex:"uint",leafNodeIndex:"uint",area:"float"},"EmissiveTriangle"),Gi=new G({diffuse:"float",specular:"float",transmission:"float",clearcoat:"float"},"LobeWeights"),qi=new G({V:"vec3f",L:"vec3f",H:"vec3f",VdotH:"float"},"BxDFContext");var L=3,Mu=.02,Nu=.98,Fo=Lr`

	fn isAuxSurface( surface: SurfaceRecord, scatterRec: ${R} ) -> bool {

		let isMirror = surface.roughness <= ${Mu} && surface.metalness >= ${Nu};
		return ! scatterRec.isTransmissive && ! isMirror;

	}

`,zt=Lr`

	fn unpackAuxAlbedo( packed: vec3u ) -> vec3f {

		return vec3f( unpack2x16float( packed.x ), unpack2x16float( packed.y ).x );

	}

`,Ht=Lr`

	fn unpackAuxNormal( packed: vec3u ) -> vec3f {

		return vec3f( unpack2x16float( packed.z ), unpack2x16float( packed.y ).y );

	}

`,kr=Lr`

	fn blendAux( packed: vec3u, albedo: vec3f, normal: vec3f, weight: f32 ) -> vec3u {

		let meanAlbedo = mix( ${zt}( packed ), albedo, weight );
		let meanNormal = mix( ${Ht}( packed ), normal * 0.5 + 0.5, weight );
		return vec3u(
			pack2x16float( meanAlbedo.rg ),
			pack2x16float( vec2f( meanAlbedo.b, meanNormal.z ) ),
			pack2x16float( meanNormal.xy ),
		);

	}

`;function ee(l=""){let e=new Mo(1,1,4);return e.format=ku,e.type=Pu,e.colorSpace=Au.workingColorSpace,e.name=l,e.generateMipmaps=!1,e}function X(l=""){let e=new No(1,1);return e.format=Co,e.type=Ao,e.name=l,e.generateMipmaps=!1,e}function te(l=""){let e=new Mo(1,1,L);return e.format=Co,e.type=Ao,e.name=l,e.generateMipmaps=!1,e}function it(l=""){let e=new No(1,1);return e.format=Lu,e.type=Eu,e.name=l,e.generateMipmaps=!1,e}import{wgslFn as Po}from"three/tsl";var st=Po(`
	fn loadOutput( outputTarget: texture_storage_2d_array<r32float, read_write>, pixel: vec2u ) -> vec4f {

		return vec4f(
			textureLoad( outputTarget, pixel, 0 ).r,
			textureLoad( outputTarget, pixel, 1 ).r,
			textureLoad( outputTarget, pixel, 2 ).r,
			textureLoad( outputTarget, pixel, 3 ).r,
		);

	}
`),Ut=Po(`
	fn storeOutput( outputTarget: texture_storage_2d_array<r32float, read_write>, pixel: vec2u, color: vec4f ) -> void {

		textureStore( outputTarget, pixel, 0, vec4f( color.r ) );
		textureStore( outputTarget, pixel, 1, vec4f( color.g ) );
		textureStore( outputTarget, pixel, 2, vec4f( color.b ) );
		textureStore( outputTarget, pixel, 3, vec4f( color.a ) );

	}
`);var qu=Bo(`
	fn loadTexel( tex: texture_2d<f32>, pixel: vec2u ) -> vec4f {

		return textureLoad( tex, pixel, 0 );

	}
`);function zo(l,e,t){return Oo`
		fn ${l}( tex: ${e}, coord: vec2f, nearest: u32 ) -> vec4f {

			// Manual bilinear filtering using textureLoad to support filterable float32 textures
			// on all devices
			let size = vec2f( textureDimensions( tex ) );

			// the path tracer stores its color rows top down
			let texelCoord = vec2f( coord.x, 1.0 - coord.y ) * size;
			if ( nearest != 0u ) {

				return ${t}( tex, vec2u( clamp( vec2i( floor( texelCoord ) ), vec2i( 0 ), vec2i( size ) - 1 ) ) );

			}

			let pxCoord = texelCoord - 0.5;
			let px = vec2i( floor( pxCoord ) );
			let fr = fract( pxCoord );

			// get the four sibling samples
			let s00 = ${t}( tex, vec2u( clamp( px,                 vec2i( 0 ), vec2i( size ) - 1 ) ) );
			let s10 = ${t}( tex, vec2u( clamp( px + vec2i( 1, 0 ), vec2i( 0 ), vec2i( size ) - 1 ) ) );
			let s01 = ${t}( tex, vec2u( clamp( px + vec2i( 0, 1 ), vec2i( 0 ), vec2i( size ) - 1 ) ) );
			let s11 = ${t}( tex, vec2u( clamp( px + vec2i( 1, 1 ), vec2i( 0 ), vec2i( size ) - 1 ) ) );

			// interpolate on the x axis
			let y0 = mix( s00, s10, fr.x );
			let y1 = mix( s01, s11, fr.x );

			// then y
			return mix( y0, y1, fr.y );

		}
	`}var ko=zo("sampleArrayTexel","texture_storage_2d_array<r32float, read_write>",st),ju=zo("sampleTexel","texture_2d<f32>",qu),Ku=Bo(`
	fn clampColor( color: vec4f, maxValue: f32, clampNegative: u32 ) -> vec4f {

		var result = color;
		if ( maxValue > 0.0 ) {

			result = min( result, vec4f( maxValue ) );

		}

		if ( clampNegative != 0u ) {

			result = max( result, vec4f( 0.0 ) );

		}

		return result;

	}
`),Br=class extends Bu{get texture(){return this._texNode.value}set texture(e){!!e.isArrayTexture!=!!this.texture.isArrayTexture&&(this.needsUpdate=!0),this._texNode.value=e,this._outputTexNode.value=e}get fromTexture(){return this._fromTexNode.value}set fromTexture(e){this._fromTexNode.value=e}get toneMapping(){return this._toneMapping.toneMapping}set toneMapping(e){this._toneMapping.setToneMapping(e)}get transition(){return this._transitionUniform.value}set transition(e){this._transitionUniform.value=e}get nearest(){return this._nearestUniform.value===1}set nearest(e){this._nearestUniform.value=e?1:0}get showPreview(){return this._showPreviewUniform.value===1}set showPreview(e){this._showPreviewUniform.value=e?1:0}get blending(){return this._blending}set blending(e){this._blending!==e&&(this._blending=e,this.needsUpdate=!0)}get maxValue(){return this._maxValueUniform.value}set maxValue(e){this._maxValueUniform.value=e}get clampNegative(){return this._clampNegativeUniform.value===1}set clampNegative(e){this._clampNegativeUniform.value=e?1:0}get exposure(){return this._toneMapping.exposureNode.value}set exposure(e){this._toneMapping.exposureNode.value=e}customProgramCacheKey(){return super.customProgramCacheKey()+(this.texture.isArrayTexture?"-output":"-rgba")}constructor(e){super();let t=ee(),r=Uu(t);this._texNode=r;let a=Eo(t).toReadWrite();this._outputTexNode=a;let i=Eo(ee()).toReadWrite();this._fromTexNode=i;let s=Hu(zu()),n=Vt(1);this._transitionUniform=n;let o=Vt(0,"uint");this._nearestUniform=o;let u=Vt(0,"uint");this._showPreviewUniform=u;let c=Vt(0);this._maxValueUniform=c;let d=Vt(0,"uint");this._clampNegativeUniform=d;let h=Wu(()=>this.texture.isArrayTexture?ko(a,s,o):ju(r,s,o)),m=Oo`
			fn fade( color: vec4f, uv: vec2f ) -> vec4f {

				if ( ${u} == 0u ) {

					return color;

				}

				let preview = ${ko}( ${i}, uv, ${o} );
				let colorAlpha = color.a * ${n};
				return vec4f( mix( preview.rgb, color.rgb, colorAlpha ), mix( preview.a, 1.0, colorAlpha ) );

			}
		`,f=Vu(Ou,1,m(h(),s));this._toneMapping=f,this.transparent=!0,this.colorNode=Ku(Lo(f.rgb,f.a),c,d),this.outputNode=Lo(this.colorNode.rgb,this.colorNode.a.mul(Gu)),this.setValues(e)}};import{Matrix4 as Ho,StructTypeNode as Qu}from"three/webgpu";import{uniform as ot,uint as Xu,float as Uo}from"three/tsl";import{wgslTagFn as Ve,ndcToCameraRay as Yu,rayStruct as Wt,bvhNodeBoundsStruct as Zu,bvhNodeStruct as Ju,intersectRayTriangle as ed}from"three-mesh-bvh/webgpu";var ji=Ve`
	fn debugHeatColor( t: f32 ) -> vec3f {

		let r = clamp( 1.5 - abs( 4.0 * t - 3.0 ), 0.0, 1.0 );
		let g = clamp( 1.5 - abs( 4.0 * t - 2.0 ), 0.0, 1.0 );
		let b = clamp( 1.5 - abs( 4.0 * t - 1.0 ), 0.0, 1.0 );
		return vec3f( r, g, b );

	}
`,Or=new Qu({tlasCount:"uint",blasCount:"uint",didHit:"bool",dist:"float"},"DebugBoundsResult");function Vo(l,e){let{objects:t}=l.storage,{getTriangleIndices:r,getVertexPosition:a}=l.fns,{materials:i}=e.storage,s=ot(new Ho),n=ot(new Ho),o=ot(1),u=ot(1),c=ot(0),d=ot(64),h=Xu(0).toVar("bvh_debugBoundsLevel"),m=Uo(1).toVar("bvh_debugRayScalar"),f=Uo(0).toVar("bvh_debugMaterialSide"),p=Ve`
		fn debugGetBoundsOrder( ray: ${Wt}, splitAxis: u32, node: ${Ju} ) -> bool {

			return ray.direction[ splitAxis ] >= 0.0;

		}
	`,g=Ve`
		fn debugIntersectsBounds( ray: ${Wt}, bounds: ${Zu}, result: ptr<function, ${Or}> ) -> u32 {

			let boundsMin = vec3( bounds.min[ 0 ], bounds.min[ 1 ], bounds.min[ 2 ] );
			let boundsMax = vec3( bounds.max[ 0 ], bounds.max[ 1 ], bounds.max[ 2 ] );

			let invDir = 1.0 / ray.direction;
			let tMinPlane = ( boundsMin - ray.origin ) * invDir;
			let tMaxPlane = ( boundsMax - ray.origin ) * invDir;

			let tMinHit = min( tMinPlane, tMaxPlane );
			let tMaxHit = max( tMinPlane, tMaxPlane );

			let t0 = max( max( tMinHit.x, tMinHit.y ), tMinHit.z );
			let t1 = min( min( tMaxHit.x, tMaxHit.y ), tMaxHit.z );

			let dist = max( t0, 0.0 );
			if ( t1 < dist ) {

				return 0u;

			} else if ( result.didHit && dist * ${m} >= result.dist ) {

				return 0u;

			}

			if ( ${h} == 1u ) {

				result.blasCount = result.blasCount + 1u;

			} else {

				result.tlasCount = result.tlasCount + 1u;

			}

			return 1u;

		}
	`,y=Ve`
		fn debugIntersectRange( ray: ${Wt}, offset: u32, count: u32, indexOffset: u32, attributesOffset: u32, result: ptr<function, ${Or}> ) -> bool {

			var didHit = false;
			if ( ${c} > 0.5 ) {

				for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

					let indices = ${r}( ti, indexOffset );
					let a = ${a}( indices.x, attributesOffset );
					let b = ${a}( indices.y, attributesOffset );
					let c = ${a}( indices.z, attributesOffset );

					var triResult = ${ed}( ray, a, b, c, 0.0 );
					triResult.dist *= ${m};
					if ( triResult.didHit && ( ! result.didHit || triResult.dist < result.dist ) ) {

						// cull faces that don't match the material side
						if ( ${f} != 0.0 && triResult.side != ${f} ) {

							continue;

						}

						result.didHit = true;
						result.dist = triResult.dist;
						didHit = true;

					}

				}

			}

			return didHit;

		}
	`,S=Ve`
		fn debugTransformRay( ray: ptr<function, ${Wt}>, objectIndex: u32 ) -> bool {

			let objectInfo = ${t}[ objectIndex ];
			let toLocal = objectInfo.inverseMatrixWorld;
			ray.origin = ( toLocal * vec4f( ray.origin, 1.0 ) ).xyz;
			ray.direction = ( toLocal * vec4f( ray.direction, 0.0 ) ).xyz;

			let len = length( ray.direction );
			ray.direction = ray.direction / len;
			${m} = 1.0 / len;

			${f} = ${i}[ objectInfo.materialIndex ].side;
			${h} = 1u;
			return true;

		}
	`,I=Ve`
		fn debugResetLevel( objectIndex: u32 ) -> void {

			${m} = 1.0;
			${h} = 0u;

		}
	`,T=l.getShapecastFn({name:"debugBoundsCount",shapeStruct:Wt,resultStruct:Or,boundsOrderFn:p,intersectsBoundsFn:g,intersectRangeFn:y,transformShapeFn:S,resetShapeFn:I}),_=Ve`
		fn debugBounds( vUv: vec2f ) -> vec4f {

			let ndc = vUv * 2.0 - vec2f( 1.0 );
			var ray = ${Yu}( ndc, ${s}, ${n} );

			// count the boxes the ray crosses, pruning those behind the nearest hit surface
			var result: ${Or};
			${T}( ray, &result );

			let tlas = select( 0u, result.tlasCount, ${o} > 0.5 );
			let blas = select( 0u, result.blasCount, ${u} > 0.5 );
			let count = tlas + blas;

			let t = clamp( f32( count ) / max( ${d}, 1.0 ), 0.0, 1.0 );

			return vec4f( ${ji}( t ), 1.0 );

		}
	`;return _.uniforms={cameraToModelMatrix:s,inverseProjectionMatrix:n,displayTLAS:o,displayBLAS:u,stopAtSurface:c,saturationCount:d},_}import{Vector2 as hl}from"three/webgpu";import{DataTexture as Qn,Vector2 as Xn}from"three/webgpu";var v=class{get computeNode(){return this.kernel.computeNode}get workgroupSize(){return this.kernel.workgroupSize}set needsUpdate(e){this.setWorkgroupSize(...this.workgroupSize)}constructor(e,t={}){let{workgroupSize:r=[64],context:a={}}=t;this._fn=e,this.kernel=null,this.context=a,this.setWorkgroupSize(...r)}defineUniformAccessors(e){for(let t in e){if(t in this)throw new Error(`ComputeNode: Uniform name ${t} is already defined.`);let r=e[t];r.isStorageBufferNode&&!r.name&&r.setName(`kernel_${t}`),"value"in r&&Object.defineProperty(this,t,{get(){return e[t].value},set(a){e[t].value=a}})}}setWorkgroupSize(e=64,t=1,r=1){let a=this._fn.context(this.context);return a.parameters=this._fn.parameters,this.kernel?.dispose(),this.kernel=a.computeKernel([e,t,r]),this}dispose(){this.kernel?.dispose(),this.kernel=null}getDispatchSize(e=1,t=1,r=1,a=[]){let[i,s,n]=this.workgroupSize;return a.length=3,a[0]=Math.ceil(e/i),a[1]=Math.ceil(t/s),a[2]=Math.ceil(r/n),a}};import{texture as uh,sampler as dh,uniform as K,globalId as hh,textureStore as gs}from"three/tsl";import{contextProxyFn as ct}from"three-mesh-bvh/webgpu";var Vr={};Hi(Vr,{rand1:()=>Qi,rand2:()=>Xi,rand3:()=>Yi,rand4:()=>qt,rngInit:()=>jt,rngNextBounce:()=>Kt});import{uint as Hr,float as td,wgsl as rd,wgslFn as Gt}from"three/tsl";import{wgslTagFn as nt,wgslTagCode as zr}from"three-mesh-bvh/webgpu";var Go=td(1/16777216),ad=rd(`

	const SOBOL_DIRECTIONS_1 = array<u32, 32>(
		0x80000000u, 0xc0000000u, 0xa0000000u, 0xf0000000u,
		0x88000000u, 0xcc000000u, 0xaa000000u, 0xff000000u,
		0x80800000u, 0xc0c00000u, 0xa0a00000u, 0xf0f00000u,
		0x88880000u, 0xcccc0000u, 0xaaaa0000u, 0xffff0000u,
		0x80008000u, 0xc000c000u, 0xa000a000u, 0xf000f000u,
		0x88008800u, 0xcc00cc00u, 0xaa00aa00u, 0xff00ff00u,
		0x80808080u, 0xc0c0c0c0u, 0xa0a0a0a0u, 0xf0f0f0f0u,
		0x88888888u, 0xccccccccu, 0xaaaaaaaau, 0xffffffffu
	);

	const SOBOL_DIRECTIONS_2 = array<u32, 32>(
		0x80000000u, 0xc0000000u, 0x60000000u, 0x90000000u,
		0xe8000000u, 0x5c000000u, 0x8e000000u, 0xc5000000u,
		0x68800000u, 0x9cc00000u, 0xee600000u, 0x55900000u,
		0x80680000u, 0xc09c0000u, 0x60ee0000u, 0x90550000u,
		0xe8808000u, 0x5cc0c000u, 0x8e606000u, 0xc5909000u,
		0x6868e800u, 0x9c9c5c00u, 0xeeee8e00u, 0x5555c500u,
		0x8000e880u, 0xc0005cc0u, 0x60008e60u, 0x9000c590u,
		0xe8006868u, 0x5c009c9cu, 0x8e00eeeeu, 0xc5005555u
	);

	const SOBOL_DIRECTIONS_3 = array<u32, 32>(
		0x80000000u, 0xc0000000u, 0x20000000u, 0x50000000u,
		0xf8000000u, 0x74000000u, 0xa2000000u, 0x93000000u,
		0xd8800000u, 0x25400000u, 0x59e00000u, 0xe6d00000u,
		0x78080000u, 0xb40c0000u, 0x82020000u, 0xc3050000u,
		0x208f8000u, 0x51474000u, 0xfbea2000u, 0x75d93000u,
		0xa0858800u, 0x914e5400u, 0xdbe79e00u, 0x25db6d00u,
		0x58800080u, 0xe54000c0u, 0x79e00020u, 0xb6d00050u,
		0x800800f8u, 0xc00c0074u, 0x200200a2u, 0x50050093u
	);

	const SOBOL_DIRECTIONS_4 = array<u32, 32>(
		0x80000000u, 0x40000000u, 0x20000000u, 0xb0000000u,
		0xf8000000u, 0xdc000000u, 0x7a000000u, 0x9d000000u,
		0x5a800000u, 0x2fc00000u, 0xa1600000u, 0xf0b00000u,
		0xda880000u, 0x6fc40000u, 0x81620000u, 0x40bb0000u,
		0x22878000u, 0xb3c9c000u, 0xfb65a000u, 0xddb2d000u,
		0x78022800u, 0x9c0b3c00u, 0x5a0fb600u, 0x2d0ddb00u,
		0xa2878080u, 0xf3c9c040u, 0xdb65a020u, 0x6db2d0b0u,
		0x800228f8u, 0x400b3cdcu, 0x200fb67au, 0xb00ddb9du
	);

`),qo=Hr(0).toVar("sobolPixelIndex"),jo=Hr(0).toVar("sobolPathIndex"),Ki=Hr(0).toVar("sobolBounceIndex"),Ko=Hr(0).toVar("sobolGlobalSeed"),id=Gt(`
	fn getMaskedSobol( index: u32, directions: array<u32, 32> ) -> u32 {

		var X = 0u;
		for ( var bit = 0u; bit < 32u; bit ++ ) {

			let mask = ( index >> bit ) & 1u;
			X ^= mask * directions[ bit ];

		}
		return X;

	}
`),sd=(l=1)=>{if(l<=0)return;let e=l>1?`vec${l}u`:"u32",t=Gt(`
		fn sobolReverseBits_${e}( in: ${e} ) -> ${e} {

			var x = in;
			x = ( ( ( x & ${e}( 0xaaaaaaaau ) ) >> ${e}( 1 ) ) | ( ( x & ${e}( 0x55555555u ) ) << ${e}( 1 ) ) );
			x = ( ( ( x & ${e}( 0xccccccccu ) ) >> ${e}( 2 ) ) | ( ( x & ${e}( 0x33333333u ) ) << ${e}( 2 ) ) );
			x = ( ( ( x & ${e}( 0xf0f0f0f0u ) ) >> ${e}( 4 ) ) | ( ( x & ${e}( 0x0f0f0f0fu ) ) << ${e}( 4 ) ) );
			x = ( ( ( x & ${e}( 0xff00ff00u ) ) >> ${e}( 8 ) ) | ( ( x & ${e}( 0x00ff00ffu ) ) << ${e}( 8 ) ) );
			return ( ( x >> ${e}( 16 ) ) | ( x << ${e}( 16 ) ) );

		}
	`),r=Gt(`
		fn sobolHashCombine_${e}( seed: u32, v: ${e} ) -> ${e} {

			return ${e}( seed ) ^ ( v + ${e}( ( seed << 6 ) + ( seed >> 2 ) ) );

		}
	`),a=Gt(`
		fn sobolLaineKarrasPermutation_${e}( in: ${e}, seed: ${e} ) -> ${e} {

			var x = in;
			x += seed;
			x ^= x * 0x6c50b47cu;
			x ^= x * 0xb82f1e52u;
			x ^= x * 0xc7afe638u;
			x ^= x * 0x8d22f6e6u;
			return x;

		}
	`),i=nt`
		fn nestedUniformScrambleBase2_${e}( x: ${e}, seed: ${e} ) -> ${e} {

			var res = ${a}( x, seed );
			res = ${t}( res );
			return res;

		}
	`;return{reverseBits:t,hashCombine:r,lkPermutation:a,scramble:i}},Se=Array.from({length:5},(l,e)=>sd(e)),od=l=>{let e=l>1?`vec${l}f`:"f32",t=a=>zr`f32( ${Se[1].reverseBits}( ${id}( index, ${a} ) ) & 0x00ffffffu )`,r;return l===1?r=t("SOBOL_DIRECTIONS_1"):l===2?r=zr`vec2f(
			${t("SOBOL_DIRECTIONS_1")},
			${t("SOBOL_DIRECTIONS_2")},
		)`:l===3?r=zr`vec3f(
			${t("SOBOL_DIRECTIONS_1")},
			${t("SOBOL_DIRECTIONS_2")},
			${t("SOBOL_DIRECTIONS_3")},
		)`:r=zr`vec4f(
			${t("SOBOL_DIRECTIONS_1")},
			${t("SOBOL_DIRECTIONS_2")},
			${t("SOBOL_DIRECTIONS_3")},
			${t("SOBOL_DIRECTIONS_4")},
		)`,nt`
		${[ad]}
		fn generateSobolPoint${l}( index: u32 ) -> ${e} {

			return ${r} * ${Go};

		}
	`},nd=Array.from({length:5},(l,e)=>e>0?od(e):null),Wo=Gt(`
	fn sobolHash( in: u32 ) -> u32 {

		var x = in;
		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}
`),ld=nt`
	fn sobolGetSeed( effect: u32 ) -> u32 {

		return ${Wo}(
			${Se[1].hashCombine}(
				${Se[1].hashCombine}(
					${Se[1].hashCombine}(
						${Wo}( ${Ki} ),
						${qo}
					),
					${Ko}
				),
				effect
			)
		);

	}
`,Ur=(l=1)=>{if(l<=0)return;let e=l>1?`vec${l}u`:"u32",t=l>1?`vec${l}f`:"f32",r="1u";return l===2?r="vec2( 1u, 2u )":l===3?r="vec3( 1u, 2u, 3u )":l===4&&(r="vec4( 1u, 2u, 3u, 4u )"),nt`
		fn sobol${l}( effect: u32 ) -> ${t} {

			let seed = ${ld}( effect );
			let index = ${jo};

			let shuffle_seed = ${Se[1].hashCombine}( seed, 0u );
			let shuffled_index = ${Se[1].scramble}( ${Se[1].reverseBits}( index ), shuffle_seed );
			let sobol_pt = ${nd[l]}( shuffled_index );
			var result = ${e}( sobol_pt * 16777216.0 );

			let seed2 = ${Se[l].hashCombine}( seed, ${r} );
			result = ${Se[l].scramble}( result, seed2 );

			return ${Go} * ${t}( result >> ${e}( 8 ) );

		}
	`},Qi=Ur(1),Xi=Ur(2),Yi=Ur(3),qt=Ur(4),jt=nt`
	fn sobolInit( globalSeed: u32, pixel: vec2u, pathIndex: u32, bounceIndex: u32 ) -> void {

		${qo} = ( pixel.x << 16 ) | pixel.y;
		${jo} = pathIndex;
		${Ki} = bounceIndex;
		${Ko} = globalSeed;

	}
`,Kt=nt`
	fn sobolNextBounce() -> void {

		${Ki}++;

	}
`;var Wr=0,Gr=1,Qo=2,qr=3,Xo=4,jr=5,Kr=6,Qr=7,Ce=8,lt=9,Xr=50,A=ct("random.rngInit",jt),ut=ct("random.rngNextBounce",Kt),re=ct("random.rand1",Qi),F=ct("random.rand2",Xi),Yo=ct("random.rand3",Yi),Yr=ct("random.rand4",qt);import{wgslFn as ae}from"three/tsl";import{wgslTagFn as ud}from"three-mesh-bvh/webgpu";import{wgslFn as P,sRGBTransferEOTF as Qt,expression as Xt}from"three/tsl";import{wgslTagFn as Yt,contextProxy as Zo}from"three-mesh-bvh/webgpu";var Zi=P(`

	fn inverse(m: mat3x3f) -> mat3x3f {
		var adj: mat3x3f;
		adj[0][0] =   (m[1][1] * m[2][2] - m[2][1] * m[1][2]);
		adj[1][0] = - (m[1][0] * m[2][2] - m[2][0] * m[1][2]);
		adj[2][0] =   (m[1][0] * m[2][1] - m[2][0] * m[1][1]);
		adj[0][1] = - (m[0][1] * m[2][2] - m[2][1] * m[0][2]);
		adj[1][1] =   (m[0][0] * m[2][2] - m[2][0] * m[0][2]);
		adj[2][1] = - (m[0][0] * m[2][1] - m[2][0] * m[0][1]);
		adj[0][2] =   (m[0][1] * m[1][2] - m[1][1] * m[0][2]);
		adj[1][2] = - (m[0][0] * m[1][2] - m[1][0] * m[0][2]);
		adj[2][2] =   (m[0][0] * m[1][1] - m[1][0] * m[0][1]);

		let det = ( m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
			- m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
			+ m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]));

		return adj * ( 1.0 / det );
	}

`),We=P(`

	fn getBasisFromNormal( normal: vec3f ) -> mat3x3f {

		var other: vec3f;
		if ( abs( normal.x ) > 0.5 ) {

			other = vec3f( 0.0, 1.0, 0.0 );

		} else {

			other = vec3f( 1.0, 0.0, 0.0 );

		}

		let ortho = normalize( cross( normal, other ) );
		let ortho2 = normalize( cross( normal, ortho ) );
		return mat3x3f( ortho2, ortho, normal );

	}

`),q=P(`

	fn iorToF0( ior: f32 ) -> f32 {
		return pow( ( 1 - ior ) / ( 1 + ior ), 2 );
	}

`),en=P(`

	fn iorToF0General( transmittedIor: f32, incidentIor: f32 ) -> f32 {

		return pow( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ), 2 );

	}

`),tn=P(`

	fn iorToF0GeneralVec( transmittedIor: vec3f, incidentIor: vec3f ) -> vec3f {

		let v = ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor );
		return v * v;

	}

`),rn=P(`

	fn fresnel0ToIor( f0: vec3f ) -> vec3f {

		let sqrtF0 = sqrt( f0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

`),de=P(`

	fn schlickFresnel( cosine: f32, f0: f32 ) -> f32 {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

`),dt=P(`

	fn schlickFresnelVec( cosine: f32, f0: vec3f, f90: vec3f ) -> vec3f {

		return f0 + ( f90 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

`),Jr=P(`

	fn totalInternalReflection( cosTheta: f32, eta: f32 ) -> bool {

		let sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		return eta * sinTheta > 1.0;

	}

`),an=P(`

	fn totalInternalReflectionVec( cosTheta: f32, eta: vec3f ) -> vec3<bool> {

		let sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		return eta * sinTheta > vec3f( 1.0 );

	}

`),yv=P(`

	fn evaluateFresnel( cosine: f32, eta: f32, f0: vec3f, f90: vec3f ) -> vec3f {

		if ( totalInternalReflection( cosine, eta ) ) {

			return f90;

		}

		return f0 + ( f90 - f0 ) * pow( 1.0 - cosine, 5.0 );
	}

`,[Jr]),Ge=P(`

	fn dielectricFresnel( cosThetaI: f32, eta: f32 ) -> f32 {

		// https://schuttejoe.github.io/post/disneybsdf/
		let ni = eta;
		let nt = 1.0;

		// Check for total internal reflection
		let sinThetaISq = 1.0 - cosThetaI * cosThetaI;
		let sinThetaTSq = eta * eta * sinThetaISq;
		if ( sinThetaTSq >= 1.0 ) {

			return 1.0;

		}

		let sinThetaT = sqrt( sinThetaTSq );
		let cosThetaT = sqrt( max( 0.0, 1.0 - sinThetaT * sinThetaT ) );
		let rParallel = ( ( nt * cosThetaI ) - ( ni * cosThetaT ) ) / ( ( nt * cosThetaI ) + ( ni * cosThetaT ) );
		let rPerpendicular = ( ( ni * cosThetaI ) - ( nt * cosThetaT ) ) / ( ( ni * cosThetaI ) + ( nt * cosThetaT ) );
		return ( rParallel * rParallel + rPerpendicular * rPerpendicular ) / 2.0;

	}

`),sn=P(`

	fn disneyFresnel( wo: vec3f, wi: vec3f, wh: vec3f, f0: f32, eta: f32, metalness: f32 ) -> f32 {

		let dotHV = dot( wo, wh );
		if ( totalInternalReflection( dotHV, eta ) ) {

			return 1.0;

		}

		let dotHL = dot( wi, wh );
		let dielectricF = dielectricFresnel( abs( dotHV ), eta );
		let metallicF = schlickFresnel( dotHL, f0 );

		return mix( dielectricF, metallicF, metalness );

	}

`,[Jr,Ge,de]),ht=P(`

	fn isTerminatingScatter( scatterRec: ScatterRecord ) -> bool {

		return scatterRec.pdf <= 0;

	}

`,[R]),E=Yt`

	fn clampPathContribution( contribution: vec3f, pathDepth: u32 ) -> vec3f {

		let limit = select( ${Zo("clampIndirect")}, ${Zo("clampDirect")}, pathDepth <= 1u ) * 3.0;
		if ( limit <= 0.0 ) {

			return contribution;

		}

		let strength = dot( abs( contribution ), vec3f( 1.0 ) );
		if ( strength > limit ) {

			return contribution * ( limit / strength );

		}

		return contribution;

	}

`,Jo=P(`

	fn applyWrap( v: f32, wrapMode: i32 ) -> f32 {

		var res = v;
		if ( wrapMode == 1 ) {

			// ClampToEdge
			res = clamp( res, 0.0, 1.0 );

		} else if ( wrapMode == 2 ) {

			// MirroredRepeat
			res = 1.0 - abs( 2.0 * fract( res * 0.5 ) - 1.0 );

		} else {

			// Repeat
			res = fract( res );

		}

		return res;

	}

`),Te=P(`

	fn offsetRayOrigin( point: vec3f, direction: vec3f, geometricNormal: vec3f ) -> vec3f {

		let normal = normalize( select( -geometricNormal, geometricNormal, dot( direction, geometricNormal ) >= 0.0 ) );
		let intScale = 256.0;
		let integerOffset = vec3i( intScale * normal );
		let pointBits = bitcast<vec3i>( point );
		let signedOffset = select( integerOffset, -integerOffset, point < vec3f( 0.0 ) );
		let offsetPoint = bitcast<vec3f>( pointBits + signedOffset );
		let origin = 1.0 / 32.0;
		let floatScale = 1.0 / 65536.0;
		return select( offsetPoint, point + floatScale * normal, abs( point ) < vec3f( origin ) );

	}

`),Ji=Yt`
	fn linearTextureLoad( tex: texture_2d<f32>, index: u32 ) -> vec4f {

		let width = textureDimensions( tex ).x;
		return textureLoad( tex, vec2u( index % width, index / width ), 0 );

	}
`,es=Yt`
	fn linearTextureLoadUint( tex: texture_2d<u32>, index: u32 ) -> vec4u {

		let width = textureDimensions( tex ).x;
		return textureLoad( tex, vec2u( index % width, index / width ), 0 );

	}
`,Zr=P(`

	fn wrapTexelIndex( i: i32, size: i32, wrapMode: i32 ) -> i32 {

		if ( wrapMode == 0 ) {

			// Repeat wraps to the opposite edge
			return ( ( i % size ) + size ) % size;

		}

		// ClampToEdge and MirroredRepeat both fold back onto the edge texel
		return clamp( i, 0, size - 1 );

	}

`),on=(l,e="getTextureSize")=>Yt`

	fn ${e}( packed: i32 ) -> vec2f {

		let info = textureLoad( ${l}, vec2i( packed & 0x3FFFFF, 0 ), 0 );
		return vec2f( vec2u( info.y & 0xFFFFu, info.y >> 16u ) );

	}
`,nn=(l,e,t="sampleTexel")=>Yt`

	fn ${t}( uv: vec2f, packed: i32, lod: f32 ) -> vec4f {

		let texIndex = packed & 0x3FFFFF;
		let wrapS    = ( packed >> 25 ) & 0x3;
		let wrapT    = ( packed >> 27 ) & 0x3;
		let nearest  = ( packed >> 29 ) & 0x1;
		let srgb     = ( packed >> 30 ) & 0x1;

		// look up the texture's rect and page within the atlas
		let info   = textureLoad( ${l}, vec2i( texIndex, 0 ), 0 );
		let offset = vec2f( vec2u( info.x & 0xFFFFu, info.x >> 16u ) );
		let size   = vec2f( vec2u( info.y & 0xFFFFu, info.y >> 16u ) );
		let page   = i32( info.z & 0xFFFFu );

		// wrap is applied on the logical uv first, then remapped into the tile
		let wrappedUv = vec2f(
			${Jo}( uv.x, wrapS ),
			${Jo}( uv.y, wrapT ),
		);

		if ( nearest == 1 ) {

			let tileTexel = clamp( vec2i( wrappedUv * size ), vec2i( 0 ), vec2i( size ) - vec2i( 1 ) );
			var texel = textureLoad( ${e}, vec2i( offset ) + tileTexel, page, 0 );
			if ( srgb == 1 ) {

				texel = vec4f( ${Qt(Xt("texel.rgb","vec3"))}, texel.a );

			}

			return texel;

		} else {

			// The tile's neighbors in the atlas are unrelated textures, so hardware
			// filtering cannot supply the taps that fall outside it. Filter here instead
			// and resolve each tap through the wrap mode.
			let texelPos = wrappedUv * size - vec2f( 0.5 );
			let basePos = floor( texelPos );
			let base = vec2i( basePos );
			let f = texelPos - basePos;

			let intSize = vec2i( size );
			let x0 = ${Zr}( base.x,     intSize.x, wrapS );
			let x1 = ${Zr}( base.x + 1, intSize.x, wrapS );
			let y0 = ${Zr}( base.y,     intSize.y, wrapT );
			let y1 = ${Zr}( base.y + 1, intSize.y, wrapT );

			let tile = vec2i( offset );
			var c00 = textureLoad( ${e}, tile + vec2i( x0, y0 ), page, 0 );
			var c10 = textureLoad( ${e}, tile + vec2i( x1, y0 ), page, 0 );
			var c01 = textureLoad( ${e}, tile + vec2i( x0, y1 ), page, 0 );
			var c11 = textureLoad( ${e}, tile + vec2i( x1, y1 ), page, 0 );
			if ( srgb == 1 ) {

				c00 = vec4f( ${Qt(Xt("c00.rgb","vec3"))}, c00.a );
				c10 = vec4f( ${Qt(Xt("c10.rgb","vec3"))}, c10.a );
				c01 = vec4f( ${Qt(Xt("c01.rgb","vec3"))}, c01.a );
				c11 = vec4f( ${Qt(Xt("c11.rgb","vec3"))}, c11.a );

			}

			return mix(
				mix( c00, c10, f.x ),
				mix( c01, c11, f.x ),
				f.y,
			);

		}

	}
`;import{wgslTagCode as cd}from"three-mesh-bvh/webgpu";var x=l=>(e,...t)=>{let r=cd(e,...t);return a=>a.getContext().shadingModel.features.isUsed(l)?r:""};var dd=ae(`

	fn sampleSphere( uv: vec2f ) -> vec3f {

		let u = ( uv.x - 0.5 ) * 2.0;
		let t = uv.y * PI * 2.0;
		let f = sqrt( 1.0 - u * u );

		return vec3f( f * cos( t ), f * sin( t ), u );

	}

`,[b]),ln=ae(`

	fn diffuseDirection( wo: vec3f, uv: vec2f ) -> vec3f {

		var lightDirection = sampleSphere( uv );
		lightDirection.z += 1.0;
		lightDirection = normalize( lightDirection );

		return lightDirection;

	}

`,[dd]),ts=ud`

	// TODO: replace the fixed clearcoat weight and "woClearcoat" with generic layers, each taking its share of the weight
	// in turn from an array of layers
	fn getLobeWeights( wo: vec3f, wi: vec3f, woClearcoat: vec3f, wh: vec3f, clearcoatIor: f32, surf: SurfaceRecord ) -> ${Gi} {

		var weights: ${Gi};
		var remaining = 1.0;

		// without clearcoat the weight keeps its zero initial value, so the lobe is never selected
		${x("CLEARCOAT")`
			let clearcoatF0 = ${q}( clearcoatIor );
			let clearcoatFresnel = ${de}( saturate( woClearcoat.z ), clearcoatF0 );
			weights.clearcoat = surf.clearcoat * clearcoatFresnel;
			remaining -= weights.clearcoat;
		`}

		// this specular lobe only handles the opaque portion of the specular
		let fEstimate = ${sn}( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		weights.specular = remaining * ( surf.metalness + ( 1.0 - surf.metalness ) * ( 1.0 - surf.transmission ) * fEstimate );
		remaining -= weights.specular;

		// the transmission lobe covers both the reflected and refracted halves of the transmissive portion
		weights.transmission = remaining * surf.transmission;
		remaining -= weights.transmission;

		weights.diffuse = remaining;

		return weights;

	}

`,ft=ae(`

	fn equirectDirectionToUv(direction: vec3f) -> vec2f {

		// from Spherical.setFromCartesianCoords
		var uv = vec2f( atan2( direction.z, direction.x ), acos( direction.y ) );
		uv /= vec2f( 2.0 * PI, PI );

		// apply adjustments to get values in range [0, 1] and y right side up
		uv.x += 0.5;
		uv.y = 1.0 - uv.y;
		return uv;

	}

`),cn=ae(`

	fn sampleHemisphere( n: vec3f, uv: vec2f ) -> vec3f {

		// https://www.rorydriscoll.com/2009/01/07/better-sampling/
		// https://graphics.pixar.com/library/OrthonormalB/paper.pdf
		let sign = select( sign( n.z ), 1.0, n.z == 0.0 );
		let a = - 1.0 / ( sign + n.z );
		let b = n.x * n.y * a;
		let b1 = vec3( 1.0 + sign * n.x * n.x * a, sign * b, - sign * n.x );
		let b2 = vec3( b, sign + n.y * n.y * a, - n.y );

		let r = sqrt( uv.x );
		let theta = 2.0 * PI * uv.y;
		let x = r * cos( theta );
		let y = r * sin( theta );
		return x * b1 + y * b2 + sqrt( 1.0 - uv.x ) * n;

	}

`,[b]),un=.001,mt=ae(`

	fn sampleHenyeyGreenstein( d: vec3f, g: f32, uv: vec2f ) -> vec3f {

		var cosTheta = 1.0 - 2.0 * uv.x;
		if ( abs( g ) > ${un} ) {

			let sqrTerm = ( 1.0 - g * g ) / ( 1.0 - g + 2.0 * g * uv.x );
			cosTheta = clamp( ( 1.0 + g * g - sqrTerm * sqrTerm ) / ( 2.0 * g ), - 1.0, 1.0 );

		}

		// orthonormal basis around "d", from https://graphics.pixar.com/library/OrthonormalB/paper.pdf
		let sign = select( sign( d.z ), 1.0, d.z == 0.0 );
		let a = - 1.0 / ( sign + d.z );
		let b = d.x * d.y * a;
		let b1 = vec3( 1.0 + sign * d.x * d.x * a, sign * b, - sign * d.x );
		let b2 = vec3( b, sign + d.y * d.y * a, - d.y );

		let sinTheta = sqrt( max( 0.0, 1.0 - cosTheta * cosTheta ) );
		let phi = 2.0 * PI * uv.y;
		return normalize( sinTheta * cos( phi ) * b1 + sinTheta * sin( phi ) * b2 + cosTheta * d );

	}

`,[b]),pt=ae(`

	fn henyeyGreensteinPdf( cosTheta: f32, g: f32 ) -> f32 {

		if ( abs( g ) <= ${un} ) {

			return 1.0 / ( 4.0 * PI );

		}

		let denom = 1.0 + g * g - 2.0 * g * cosTheta;
		return ( 1.0 - g * g ) / ( 4.0 * PI * denom * sqrt( denom ) );

	}

`,[b]),he=ae(`

	fn misHeuristic( a: f32, b: f32 ) -> f32 {

		// computed as a ratio so squaring large pdfs can't overflow to Inf / Inf
		if ( a >= b ) {

			let r = b / a;
			return 1.0 / ( 1.0 + r * r );

		}

		let r = a / b;
		return r * r / ( 1.0 + r * r );

	}

`),dn=ae(`

	fn luminance( color: vec3f ) -> f32 {

		return dot( color, vec3f( 0.2126, 0.7152, 0.0722 ) );

	}

`),hn=ae(`

	fn equirectUvToDirection( uvIn: vec2f ) -> vec3f {

		// undo the adjustments applied in equirectDirectionToUv
		var uv = uvIn;
		uv.x -= 0.5;
		uv.y = 1.0 - uv.y;

		let theta = uv.x * 2.0 * PI;
		let phi = uv.y * PI;
		let sinPhi = sin( phi );

		return vec3f( sinPhi * cos( theta ), cos( phi ), sinPhi * sin( theta ) );

	}

`,[b]),Dv=ae(`

	fn equirectDirectionPdf( direction: vec3f ) -> f32 {

		let uv = equirectDirectionToUv( direction );
		let theta = uv.y * PI;
		let sinTheta = sin( theta );
		if ( sinTheta == 0.0 ) {

			return 0.0;

		}

		return 1.0 / ( 2.0 * PI * PI * sinTheta );

	}

`,[b,ft]),ea=ae(`

	fn weightedAlphaBlend( prevColor: vec4f, newColor: vec4f, weight: f32 ) -> vec4f {

		let invWeight = 1.0 - weight;
		let totalAlpha = prevColor.a * invWeight + newColor.a * weight;
		var blendedColor = vec4f( 0 );
		if ( totalAlpha != 0.0 ) {

			let prevContrib = prevColor.rgb * invWeight * prevColor.a / totalAlpha;
			let resContrib = newColor.rgb * weight * newColor.a / totalAlpha;
			blendedColor = vec4f( prevContrib + resContrib, totalAlpha );

		}

		return blendedColor;

	}

`);import{StructTypeNode as yn}from"three/webgpu";import{wgslTagFn as C,rayStruct as bn,contextProxy as sa,contextProxyFn as xd}from"three-mesh-bvh/webgpu";import{wgslFn as we}from"three/tsl";import{rayStruct as hd,wgslTagFn as fd}from"three-mesh-bvh/webgpu";var ta=0,ra=1,rs=2,as=3,is=4,ss=5,os=6,Y=1e30,md=1/65536,pd=1e-5,gt=fd`
	fn writeLightPoint( lightRec: ptr<function, ${N}>, rayOrigin: vec3f, lightPoint: vec3f, lightNormal: vec3f ) -> void {

		let toLight = ${Te}( lightPoint, rayOrigin - lightPoint, lightNormal ) - rayOrigin;
		lightRec.dist = length( toLight );
		lightRec.direction = toLight / max( lightRec.dist, ${pd} );

	}
`,aa=we(`

	fn getShadowRay( hitPoint: vec3f, hitNormal: vec3f, lightDirection: vec3f, lightDist: f32, outRay: ptr<function, Ray> ) -> void {

		var rayStart = hitPoint;
		if ( any( hitNormal != vec3f( 0.0 ) ) ) {

			rayStart = offsetRayOrigin( hitPoint, lightDirection, hitNormal );

		}

		outRay.origin = rayStart;
		outRay.direction = lightDirection;
		outRay.maxDist = lightDist;

		// lights at infinity have no point to end at
		if ( lightDist < ${Y} ) {

			let toLight = hitPoint + lightDirection * lightDist - rayStart;
			let dist = length( toLight );
			outRay.maxDist = dist * ( 1.0 - ${md} );
			outRay.direction = toLight / dist;

		}

	}

`,[hd,Te]),fn=we(`

	fn isMISWeightLight( lightType: i32 ) -> bool {

		return lightType == ${ss} ||
			lightType == ${ra} ||
			lightType == ${ta} ||
			lightType == ${os};

	}

`),ns=we(`

	fn getSpotAttenuation( coneCosine: f32, penumbraCosine: f32, angleCosine: f32 ) -> f32 {

		return smoothstep( coneCosine, penumbraCosine, angleCosine );

	}

`),ia=we(`

	fn getDistanceAttenuation( lightDistance: f32, cutoffDistance: f32, decayExponent: f32 ) -> f32 {

		// based upon Frostbite 3 Moving to Physically-based Rendering
		// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
		var distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), EPSILON );
		if ( cutoffDistance > 0.0 ) {

			let window = clamp( 1.0 - pow( lightDistance / cutoffDistance, 4.0 ), 0.0, 1.0 );
			distanceFalloff *= window * window;

		}

		return distanceFalloff;

	}

`,[b]),mn=we(`

	fn intersectsRectangle( center: vec3f, normal: vec3f, u: vec3f, v: vec3f, rayOrigin: vec3f, rayDirection: vec3f ) -> f32 {

		let t = dot( center - rayOrigin, normal ) / dot( rayDirection, normal );
		if ( t > EPSILON ) {

			let p = rayOrigin + rayDirection * t;
			let vi = p - center;

			let a1 = dot( u, vi );
			if ( abs( a1 ) <= 0.5 ) {

				let a2 = dot( v, vi );
				if ( abs( a2 ) <= 0.5 ) {

					return t;

				}

			}

		}

		return - 1.0;

	}

`,[b]),pn=we(`

	fn intersectsCircle( position: vec3f, normal: vec3f, u: vec3f, v: vec3f, rayOrigin: vec3f, rayDirection: vec3f ) -> f32 {

		let t = dot( position - rayOrigin, normal ) / dot( rayDirection, normal );
		if ( t > EPSILON ) {

			let hit = rayOrigin + rayDirection * t;
			let vi = hit - position;

			let a1 = dot( u, vi );
			let a2 = dot( v, vi );
			if ( length( vec2f( a1, a2 ) ) <= 0.5 ) {

				return t;

			}

		}

		return - 1.0;

	}

`,[b]),gn=we(`

	fn randomAreaLightSample( light: Light, rayOrigin: vec3f, ruv: vec2f ) -> LightRecord {

		var randomPos = vec3f( 0.0 );
		if ( light.lightType == ${ta} ) {

			randomPos = light.position + light.u * ( ruv.x - 0.5 ) + light.v * ( ruv.y - 0.5 );

		} else if ( light.lightType == ${ra} ) {

			let r = 0.5 * sqrt( ruv.x );
			let theta = ruv.y * 2.0 * PI;
			randomPos = light.position + light.u * ( r * cos( theta ) ) + light.v * ( r * sin( theta ) );

		}

		let toLight = randomPos - rayOrigin;
		let lightDistSq = dot( toLight, toLight );
		let dist = sqrt( lightDistSq );
		let direction = toLight / dist;
		let lightNormal = normalize( cross( light.u, light.v ) );

		var lightRec: LightRecord;
		lightRec.lightType = light.lightType;
		lightRec.emission = light.color * light.intensity;
		writeLightPoint( &lightRec, rayOrigin, randomPos, lightNormal );

		// points behind or edge-on to the light receive no contribution
		let cosTheta = dot( direction, lightNormal );
		if ( cosTheta <= 0.0 ) {

			lightRec.pdf = 0.0;

		} else {

			lightRec.pdf = lightDistSq / ( light.area * cosTheta );

		}

		return lightRec;

	}

`,[be,N,b,gt]),xn=we(`

	fn randomSpotLightSample( light: Light, rayOrigin: vec3f, ruv: vec2f ) -> LightRecord {

		let radius = light.radius * sqrt( ruv.x );
		let theta = ruv.y * 2.0 * PI;
		let x = radius * cos( theta );
		let y = radius * sin( theta );

		let u = light.u;
		let v = light.v;
		let normal = normalize( cross( u, v ) );

		let angle = acos( light.coneCos );
		let angleTan = tan( angle );
		let startDistance = light.radius / max( angleTan, EPSILON );

		let randomPos = light.position - normal * startDistance + u * x + v * y;
		let dist = length( randomPos - rayOrigin );
		let distanceAttenuation = getDistanceAttenuation( dist, light.distance, light.decay );

		var lightRec: LightRecord;
		lightRec.lightType = light.lightType;
		writeLightPoint( &lightRec, rayOrigin, randomPos, normal );
		lightRec.emission = light.color * light.intensity * distanceAttenuation;
		lightRec.pdf = 1.0;

		return lightRec;

	}

`,[be,N,b,ia,gt]),vn=we(`

	fn getSpotLightNearest( light: Light, position: vec3f ) -> vec2f {

		let normal = normalize( cross( light.u, light.v ) );
		let startDistance = light.radius / max( tan( acos( light.coneCos ) ), EPSILON );
		let discCenter = light.position - normal * startDistance;

		let toPosition = position - discCenter;
		let along = dot( toPosition, - normal );
		let across = max( length( toPosition + normal * along ) - light.radius, 0.0 );
		let dist = length( vec2f( along, across ) );
		return vec2f( along / max( dist, EPSILON ), dist );

	}

`,[be,b]);import{StructTypeNode as gd}from"three/webgpu";var xt=class extends gd{constructor(e,t,r=[]){super(e,t),this.dependencies=r}setup(e){for(let t of this.dependencies)t.build(e);super.setup(e)}};var vd=1e-6,yd=1e-6,oa=.999,Ie=4,na=4294967295,k=new yn({ids:`array<u32, ${Ie}>`},"MediumStack"),bd=2*Ie,Sd=.5*Y,Sn={extinction:"vec3f",scatters:"uint",albedo:"vec3f",anisotropy:"float",subsurface:"uint"},B=new xt({stack:k.name,...Sn},"Medium",[k]),Tn={};for(let l=0;l<Ie;l++)Tn[`stack${l}`]="uint";B.getLength=()=>new yn({...Tn,...Sn}).getLength();var Td=C`

	fn getSingleScatterAlbedo( multiscatterAlbedo: vec3f, anisotropy: f32 ) -> vec3f {

		let a = multiscatterAlbedo;
		let s = clamp( 4.09712 + 4.20863 * a - sqrt( 9.59217 + 41.6808 * a + 17.7126 * a * a ), vec3f( 0.0 ), vec3f( 1.0 ) );
		let s2 = select( s * s, vec3f( 1.0 ), a <= vec3f( 0.0 ) );
		return ( 1.0 - s2 ) / ( 1.0 - anisotropy * s2 );

	}

`,la=xd("shadingModel.fns.getMaterialMedium"),wd=sa("bvhData.fns.raycastFirstHit.outputType"),Id=sa("bvhData.fns.raycastFirstHit"),_d=0,Zt=1,vt=2,wn=C`

	fn getMaterialExtinction( attenuationColor: vec3f, attenuationDistance: f32 ) -> vec3f {

		return - log( max( attenuationColor, vec3f( ${vd} ) ) ) / attenuationDistance;

	}

`,Jt=C`

	fn isSubsurfaceMaterial( materialIndex: u32 ) -> bool {

		let material = ${la}( materialIndex );
		return material.scatterStrength > 0.0 && any( material.multiscatterColor > vec3f( 0.0 ) ) && any( material.extinction > vec3f( 0.0 ) );

	}

`,ca=C`

	fn getSubsurfaceMedium( materialIndex: u32 ) -> ${B} {

		let material = ${la}( materialIndex );
		let anisotropy = clamp( material.scatterAnisotropy, - ${oa}, ${oa} );

		var medium: ${B};
		medium.extinction = material.extinction;
		medium.albedo = ${Td}( material.multiscatterColor * material.scatterStrength, anisotropy );
		medium.anisotropy = anisotropy;
		medium.scatters = 1u;
		medium.subsurface = 1u;
		return medium;

	}

`,Me=C`

	fn addToMediumStack( stack: ptr<function, ${k}>, materialIndex: u32 ) -> void {

		if ( all( ${la}( materialIndex ).extinction <= vec3f( 0.0 ) ) || ${Jt}( materialIndex ) ) {

			return;

		}

		for ( var i = 0u; i < ${Ie}u; i ++ ) {

			if ( stack.ids[ i ] == materialIndex ) {

				return;

			}

		}

		for ( var i = 0u; i < ${Ie}u; i ++ ) {

			if ( stack.ids[ i ] == ${na}u ) {

				stack.ids[ i ] = materialIndex;
				return;

			}

		}

	}

`,qe=C`

	fn removeFromMediumStack( stack: ptr<function, ${k}>, materialIndex: u32 ) -> void {

		for ( var i = 0u; i < ${Ie}u; i ++ ) {

			if ( stack.ids[ i ] == materialIndex ) {

				stack.ids[ i ] = ${na}u;

			}

		}

	}

`,er=C`

	fn getEmptyMediumStack() -> ${k} {

		var stack: ${k};
		for ( var i = 0u; i < ${Ie}u; i ++ ) {

			stack.ids[ i ] = ${na}u;

		}

		return stack;

	}

`,ua=C`

	fn getMediumStackAtPoint( point: vec3f ) -> ${k} {

		var ray: ${bn};
		ray.origin = point;
		ray.direction = vec3f( 0.0, 0.0, 1.0 );
		ray.maxDist = 0.0;

		var stack = ${er}();

		// the volumes entered along the ray
		var enclosed: ${k};
		var enclosedCount = 0u;

		// negative so a hit at the point itself counts
		var minDist = - 1.0;
		for ( var step = 0u; step < ${bd}u && enclosedCount < ${Ie}u; step ++ ) {

			var hit: ${sa("bvhData.fns.raycastVolumeHit.outputType")};
			hit.didHit = false;
			hit.minDist = minDist;
			${sa("bvhData.fns.raycastVolumeHit")}( ray, &hit );
			if ( ! hit.didHit ) {

				break;

			}

			if ( hit.side < 0.0 ) {

				// exiting a volume that wasn't entered: the point is inside it
				var wasEntered = false;
				for ( var i = 0u; i < enclosedCount; i ++ ) {

					wasEntered = wasEntered || enclosed.ids[ i ] == hit.materialIndex;

				}

				if ( ! wasEntered ) {

					${Me}( &stack, hit.materialIndex );

				}

			} else {

				enclosed.ids[ enclosedCount ] = hit.materialIndex;
				enclosedCount ++;

			}

			minDist = hit.dist;

		}

		return stack;

	}

`,fe=C`

	fn getCombinedMedium( stack: ${k} ) -> ${B} {

		var extinction = vec3f( 0.0 );
		var scattering = vec3f( 0.0 );
		var maxAlbedo = vec3f( 0.0 );
		var anisotropy = 0.0;
		var anisotropyWeight = 0.0;
		var ids = stack.ids;
		for ( var i = 0u; i < ${Ie}u; i ++ ) {

			if ( ids[ i ] == ${na}u ) {

				continue;

			}

			let material = ${la}( ids[ i ] );
			let entryAnisotropy = clamp( material.scatterAnisotropy, - ${oa}, ${oa} );
			let entryExtinction = material.extinction;

			// a fog volume's color is its single scatter albedo already
			let entryAlbedo = select( vec3f( 0.0 ), material.multiscatterColor, material.fogVolume );
			let entryScattering = entryAlbedo * entryExtinction;
			let weight = dot( entryScattering, vec3f( 1.0 / 3.0 ) );
			extinction += entryExtinction;
			scattering += entryScattering;
			maxAlbedo = max( maxAlbedo, entryAlbedo );
			anisotropy += entryAnisotropy * weight;
			anisotropyWeight += weight;

		}

		// channels without extinction keep the largest albedo for the channel choice
		var medium: ${B};
		medium.stack = stack;
		medium.subsurface = 0u;
		medium.extinction = extinction;
		medium.albedo = select( maxAlbedo, scattering / extinction, extinction > vec3f( 0.0 ) );
		medium.anisotropy = select( 0.0, anisotropy / anisotropyWeight, anisotropyWeight > 0.0 );
		medium.scatters = select( 0u, 1u, any( medium.albedo > vec3f( 0.0 ) ) && any( extinction > vec3f( 0.0 ) ) );
		return medium;

	}

`,da=C`

	fn getShadowMediumStack(
		stack: ${k}, materialIndex: u32, side: f32, thinWall: bool,
		direction: vec3f, lightDirection: vec3f, normal: vec3f,
	) -> ${k} {

		var result = stack;
		let crossesSurface = dot( direction, normal ) * dot( lightDirection, normal ) > 0.0;
		if ( crossesSurface && ! thinWall ) {

			if ( side > 0.0 ) {

				${Me}( &result, materialIndex );

			} else {

				${qe}( &result, materialIndex );

			}

		}

		return result;

	}

`,ls=C`

	fn getFogShadowDistance( maxDist: f32 ) -> f32 {

		return select( maxDist, 0.0, maxDist >= ${Sd} );

	}

`,ha=C`

	fn getShadowMediumDepth( stack: ${k}, maxDist: f32 ) -> vec3f {

		return ${fe}( stack ).extinction * ${ls}( maxDist );

	}

`,fa=C`

	fn getShadowTransmittance( depth: vec3f, occlusion: f32 ) -> vec3f {

		return ( 1.0 - occlusion ) * exp( - max( depth, vec3f( 0.0 ) ) );

	}

`,cs=C`

	fn getMediumChannelPdf( throughput: vec3f, albedo: vec3f ) -> vec3f {

		let weights = abs( throughput * albedo );
		let weightSum = weights.r + weights.g + weights.b;
		if ( weightSum > 0.0 ) {

			return weights / weightSum;

		}

		return vec3f( 1.0 / 3.0 );

	}

`,In=C`

	fn sampleMediumDistance( medium: ${B}, channelPdf: vec3f, u: vec2f ) -> f32 {

		var channel = 2u;
		if ( u.x < channelPdf.r ) {

			channel = 0u;

		} else if ( u.x < channelPdf.r + channelPdf.g ) {

			channel = 1u;

		}

		// a channel with no extinction never scatters, and WGSL doesn't guarantee an infinite quotient
		let extinction = medium.extinction[ channel ];
		if ( extinction <= 0.0 ) {

			return ${Y};

		}

		return - log( 1.0 - u.y ) / extinction;

	}

`,_n=C`

	fn getMediumDistancePdf( medium: ${B}, dist: f32, scattered: bool ) -> vec3f {

		let transmittance = exp( - medium.extinction * dist );
		return select( transmittance, medium.extinction * transmittance, scattered );

	}

`,yt=C`

	fn sampleFogDistance( medium: ${B}, throughput: vec3f, u: vec2f ) -> f32 {

		if ( medium.scatters == 0u || medium.subsurface != 0u ) {

			return 0.0;

		}

		return ${In}( medium, ${cs}( throughput, medium.albedo ), u );

	}

`,ma=C`

	fn getMediumSegmentWeight( medium: ${B}, throughput: vec3f, scatterDist: f32, surfaceDist: f32 ) -> vec3f {

		if ( medium.scatters == 0u ) {

			return exp( - medium.extinction * surfaceDist );

		}

		if ( scatterDist <= 0.0 ) {

			return vec3f( 1.0 );

		}

		let scattered = scatterDist < surfaceDist;
		let segmentDist = select( surfaceDist, scatterDist, scattered );
		let transmittance = exp( - medium.extinction * segmentDist );
		let distancePdf = dot( ${cs}( throughput, medium.albedo ), ${_n}( medium, segmentDist, scattered ) );
		if ( distancePdf <= 0.0 ) {

			return vec3f( 0.0 );

		}

		return select( transmittance, medium.albedo * medium.extinction * transmittance, scattered ) / distancePdf;

	}

`,pa=C`

	fn walkMediumStep(
		medium: ${B}, throughput: vec3f, maxSubsurfaceBounces: u32,
		ray: ptr<function, ${bn}>, hitResult: ptr<function, ${wd}>,
		weight: ptr<function, vec3f>, subsurfaceBounces: ptr<function, u32>,
	) -> u32 {

		// only trace up to the sampled scatter event
		let channelPdf = ${cs}( throughput, medium.albedo );
		let scatterDist = ${In}( medium, channelPdf, ${F}( ${Ce} ) );
		ray.maxDist = scatterDist;

		let didHit = ${Id}( *ray, hitResult );
		let surfaceDist = select( ${Y}, hitResult.dist, didHit );

		let scattered = scatterDist < surfaceDist;
		let segmentDist = select( surfaceDist, scatterDist, scattered );
		let transmittance = exp( - medium.extinction * segmentDist );
		let distancePdf = dot( channelPdf, ${_n}( medium, segmentDist, scattered ) );
		if ( distancePdf <= 0.0 ) {

			return ${vt}u;

		}

		if ( ! scattered ) {

			// reaching the surface, weighted by the chance of not scattering before it
			*weight = transmittance / distancePdf;
			return ${Zt}u;

		}

		*weight = medium.albedo * medium.extinction * transmittance / distancePdf;
		ray.origin += ray.direction * scatterDist;
		ray.direction = ${mt}( ray.direction, medium.anisotropy, ${F}( ${lt} ) );

		// capped separately from bounces, and ends once the throughput is negligible
		*subsurfaceBounces += 1u;
		let walkThroughput = throughput * ( *weight );
		if ( *subsurfaceBounces >= maxSubsurfaceBounces || max( max( walkThroughput.r, walkThroughput.g ), walkThroughput.b ) < ${yd} ) {

			return ${vt}u;

		}

		return ${_d}u;

	}

`;import{proxy as nr,proxyFn as lr,contextProxy as xs,contextProxyFn as se,wgslTagFn as Yn,rayStruct as Zn}from"three-mesh-bvh/webgpu";import{ColorManagement as Rd,LinearSRGBColorSpace as Dd}from"three/webgpu";import{wgslFn as z,mat3 as Fd}from"three/tsl";import{wgslFn as je}from"three/tsl";var Ke=je(`

	fn ggxDirection( incidentDir: vec3f, alpha: vec2f, uv: vec2f ) -> vec3f {

		// Implementation from reference [1]
		// stretch view
		let V = normalize( vec3f( alpha * incidentDir.xy, incidentDir.z ) );

		// orthonormal basis
		var T1: vec3f;
		if ( V.z < 0.9999 ) {

			T1 = normalize( cross( V, vec3( 0.0, 0.0, 1.0 ) ) );

		} else {

			T1 = vec3( 1.0, 0.0, 0.0 );

		}

		let T2 = cross( T1, V );

		// sample point with polar coordinates (r, phi)
		let a = 1.0 / ( 1.0 + V.z );
		let r = sqrt( uv.x );
		var phi: f32;
		if ( uv.y < a ) {

			phi = uv.y / a * PI;

		} else {

			phi = PI + ( uv.y - a ) / ( 1.0 - a ) * PI;

		}

		let P1 = r * cos( phi );
		var P2 = r * sin( phi );
		if ( uv.y >= a ) {

			P2 *= V.z;

		}

		// compute normal
		var N = P1 * T1 + P2 * T2 + V * sqrt( max( 0.0, 1.0 - P1 * P1 - P2 * P2 ) );

		// unstretch
		N = normalize( vec3( alpha * N.xy, max( 0.0, N.z ) ) );

		return N;

	}

`,[b]),$d=je(`

	fn ggxLambda( V: vec3f, alpha: vec2f ) -> f32 {

		let alphaT = alpha.x;
		let alphaB = alpha.y;

		// abs v.z to support transmitted rays
		let NdotV = max( abs( V.z ), MIN_INCIDENT_COS );
		let cos2 = NdotV * NdotV;
		let t = ( alphaT * alphaT * V.x * V.x + alphaB * alphaB * V.y * V.y ) / cos2;
		let numerator = - 1.0 + sqrt( 1.0 + t );
		return numerator / 2.0;

	}

`,[b]),ga=je(`

	fn ggxShadowMaskG1( V: vec3f, alpha: vec2f ) -> f32 {

		// TODO: this could be collapsed to a simpler form as an optimization
		return 1.0 / ( 1.0 + ggxLambda( V, alpha ) );

	}

`,[$d]),$n=je(`

	fn ggxSmithVisibility( V: vec3f, L: vec3f, alpha: vec2f ) -> f32 {

		let alphaT = alpha.x;
		let alphaB = alpha.y;

		let NdotV = max( V.z, MIN_INCIDENT_COS );
		let NdotL = max( L.z, MIN_INCIDENT_COS );

		let TdotV = V.x;
		let TdotL = L.x;

		let BdotV = V.y;
		let BdotL = L.y;

		let GGXV = NdotL * length( vec3f( alphaT * TdotV, alphaB * BdotV, NdotV ) );
		let GGXL = NdotV * length( vec3f( alphaT * TdotL, alphaB * BdotL, NdotL ) );

		return 0.5 / ( GGXV + GGXL );

	}

`,[b]),tr=je(`

	fn ggxDistribution( H: vec3f, alpha: vec2f ) -> f32 {

		let alphaT = alpha.x;
		let alphaB = alpha.y;

		let NdotH = H.z;
		let TdotH = H.x;
		let BdotH = H.y;

		let a2 = alphaT * alphaB;
		let v = vec3f( alphaB * TdotH, alphaT * BdotH, a2 * NdotH );
		let v2 = dot( v, v );
		let w2 = a2 / v2;

		return a2 * w2 * w2 / PI;

	}

`,[b]),Qe=je(`

	fn ggxReflectionAdjustedPDF( V: vec3f, H: vec3f, alpha: vec2f ) -> f32 {

		let NdotV = max( V.z, MIN_INCIDENT_COS );
		let D = ggxDistribution( H, alpha );
		let G1 = ggxShadowMaskG1( V, alpha );

		return D * G1 / ( 4 * NdotV );

	}
`,[tr,ga]),xa=je(`

	fn ggxRefractionAdjustedPDF( V: vec3f, L: vec3f, H: vec3f, alpha: vec2f, eta: f32 ) -> f32 {

		let NdotV = max( V.z, MIN_INCIDENT_COS );
		let HdotV = dot( V, H );
		let HdotL = dot( L, H );
		let D = ggxDistribution( H, alpha );
		let G1 = ggxShadowMaskG1( V, alpha );

		let denom = eta * HdotV + HdotL;
		return D * G1 * abs( HdotV ) * abs( HdotL ) / ( NdotV * denom * denom );

	}
`,[tr,ga]);import{wgslTagFn as ie,contextProxy as Fn,contextProxyFn as Xe}from"three-mesh-bvh/webgpu";var Cd=Xe("shadingModel.materialGraphs.evaluateFn"),Rn=ie`

	fn ensureValidReflectionNormal( n: vec3f, ng: vec3f, i: vec3f ) -> vec3f {

		// reflected ray
		let R = 2.0 * dot( n, i ) * n - i;

		let Iz = dot( i, ng );

		// reflection rays may always be at least as shallow as the incoming ray
		let threshold = min( 0.9 * Iz, 0.01 );
		if ( dot( ng, R ) >= threshold ) {

			return n;

		}

		// Form coordinate system with Ng as the Z axis and N inside the X-Z-plane.
   		// The X axis is found by normalizing the component of N that's orthogonal to Ng.
   		// The Y axis isn't actually needed.
		let orthoN = n - dot( n, ng ) * ng;
		let orthoLen = length( orthoN );
		let X = select( n, orthoN / orthoLen, orthoLen != 0.0 );

		// Calculate N.z and N.x in the local coordinate system.
		//
		// The goal of this computation is to find a N' that is rotated towards Ng just enough
   		// to lift R' above the threshold (here called t), therefore dot(R', Ng) = t.
		//
		// See the Blender implementation for a full description of the solution.
		let Ix = dot( i, X );

		let a = Ix * Ix + Iz * Iz;
		let b = 2.0 * ( a + Iz * threshold );
		let c = ( threshold + Iz ) * ( threshold + Iz );

		// only one root is valid; the sign of Ix selects it
		var Nz2: f32;
		if ( Ix < 0.0 ) {

			Nz2 = 0.25 * ( b + sqrt( max( b * b - 4.0 * a * c, 0.0 ) ) ) / a;

		} else {

			Nz2 = 0.25 * ( b - sqrt( max( b * b - 4.0 * a * c, 0.0 ) ) ) / a;

		}

		let Nx = sqrt( max( 1.0 - Nz2, 0.0 ) );
		let Nz = sqrt( max( Nz2, 0.0 ) );

		return Nx * X + Nz * ng;

	}

`,Dn=ie`

	fn ensureValidViewNormal( n: vec3f, ng: vec3f, view: vec3f ) -> vec3f {

		// ensure the view is at least slightly above the surface normal hemisphere
		const MIN_VIEW_COS = 1e-6;

		// if we're positive already then early out
		let c = dot( n, view );
		if ( c > MIN_VIEW_COS ) {

			return n;

		}

		// perpendicular vector to normal and view
		var perp = n - c * view;
		let perpLen = length( perp );

		// if we reach here that means that he view is nearly the opposite direction and
		// we can't derive plan to rotate on towards the view, so just use the geometry
		// normal. This could likely only really happen with a severe normal map application.
		if ( perpLen <= 1e-6 ) {

			return ng;

		}

		perp = perp / perpLen;

		// rotate the normal to be at larger than the above threshold - pythagorean
		// theorem for generating normal with threshold*view component
		return MIN_VIEW_COS * view + sqrt( 1.0 - MIN_VIEW_COS * MIN_VIEW_COS ) * perp;

	}

`,ya=3402823466e29,Cn=({materialStruct:l,surfaceRecordStruct:e,attributesStruct:t,getVertex:r,objectsStorage:a,sampleTexel:i,getTextureSize:s,getUvFromChannel:n,getColor:o})=>ie`
	${[b]}
	fn getSurfaceRecord(
		material: ${l},
		objectColor: vec4f,
		vertexData: ${t},
		hit: ${D},
		view: vec3f,
		blurRoughness: f32,
	) -> ${e} {

		let side = hit.side;
		let faceNormal = hit.normal;

		var surf: ${e};

		// "faceNormal" is provided on the hit side so flip it back to the geometric side
		var normal = faceNormal * side;
		if ( material.flatShading == 0 ) {

			normal = normalize( vertexData.normal.xyz );

		}

		var baseNormal = normal;
		if ( material.normalMap != -1 ) {

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( vertexData.tangent.xyz ) > 0.0 && vertexData.tangent.w != 0.0 ) {

				// TODO: consider re-orthonormalizing against the normal here since attribute
				// interpolation could result in drift.
				let tangent = normalize( vertexData.tangent.xyz );
				let bitangent = normalize( cross( baseNormal, tangent ) * vertexData.tangent.w );
				let vTBN = mat3x3f( tangent, bitangent, baseNormal );

				let uvPrime = material.normalMapTransform * vec3( ${n}( vertexData,material.normalMap ), 1.0 );
				var texNormal = ${i}( uvPrime.xy,material.normalMap, 0 ).xyz;
				texNormal = texNormal * 2.0 - 1.0;
				texNormal = texNormal * vec3f( material.normalScale, 1.0 );
				normal = normalize( vTBN * texNormal );

			}

		} else if ( material.bumpMap != -1 ) {

			// "Bump Mapping Unparametrized Surfaces on the GPU" by Morten S. Mikkelsen, as in three.js, with the
			// triangle's edges in place of the screen-space derivatives
			// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf
			let objectInfo = ${a}[ hit.objectIndex ];
			let a0 = ${r}( hit.indices.x, objectInfo.attributesOffset );
			let a1 = ${r}( hit.indices.y, objectInfo.attributesOffset );
			let a2 = ${r}( hit.indices.z, objectInfo.attributesOffset );

			// the triangle's edges in world space, and in the bump map's uv space
			let sigmaX = ( objectInfo.matrixWorld * vec4f( a1.position.xyz - a0.position.xyz, 0.0 ) ).xyz;
			let sigmaY = ( objectInfo.matrixWorld * vec4f( a2.position.xyz - a0.position.xyz, 0.0 ) ).xyz;
			let uv0 = ( material.bumpMapTransform * vec3f( ${n}( a0, material.bumpMap ), 1.0 ) ).xy;
			let uv1 = ( material.bumpMapTransform * vec3f( ${n}( a1, material.bumpMap ), 1.0 ) ).xy;
			let uv2 = ( material.bumpMapTransform * vec3f( ${n}( a2, material.bumpMap ), 1.0 ) ).xy;

			// the height gradient in uv space, with central differences one texel apart
			let uv = ( material.bumpMapTransform * vec3f( ${n}( vertexData, material.bumpMap ), 1.0 ) ).xy;
			let texelSize = 1.0 / ${s}( material.bumpMap );
			let dx = vec2f( texelSize.x, 0.0 );
			let dy = vec2f( 0.0, texelSize.y );
			let gradU = ( ${i}( uv + dx, material.bumpMap, 0 ).x - ${i}( uv - dx, material.bumpMap, 0 ).x ) / ( 2.0 * texelSize.x );
			let gradV = ( ${i}( uv + dy, material.bumpMap, 0 ).x - ${i}( uv - dy, material.bumpMap, 0 ).x ) / ( 2.0 * texelSize.y );

			// bumpScale is a height in local units, so it follows the object's scale along the normal
			let scale = material.bumpScale * length( ( transpose( objectInfo.matrixWorld ) * vec4f( baseNormal, 0.0 ) ).xyz );
			let dBx = scale * dot( vec2f( gradU, gradV ), uv1 - uv0 );
			let dBy = scale * dot( vec2f( gradU, gradV ), uv2 - uv0 );

			let R1 = cross( sigmaY, baseNormal );
			let R2 = cross( baseNormal, sigmaX );
			let det = dot( sigmaX, R1 );
			let grad = sign( det ) * ( dBx * R1 + dBy * R2 );
			normal = normalize( abs( det ) * baseNormal - grad );

		}

		normal *= side;

		// the object and vertex colors tint the material's color, applied after the material graphs
		var albedo = vec4( material.color, material.opacity );
		var tint = objectColor;
		if ( material.vertexColors == 1 ) {

			tint *= ${o}( vertexData );

		}

		if ( material.map != -1 ) {

			let uvPrime = material.mapTransform * vec3f( ${n}( vertexData,material.map ), 1 );
			albedo *= ${i}( uvPrime.xy,material.map, 0 );

		}

		if ( material.alphaMap != -1 ) {

			let uvPrime = material.alphaMapTransform * vec3f( ${n}( vertexData,material.alphaMap ), 1 );
			albedo.a *= ${i}( uvPrime.xy,material.alphaMap, 0 ).g;

		}

		var roughness = material.roughness;
		if ( material.roughnessMap != -1 ) {

			let uvPrime = material.roughnessMapTransform * vec3f( ${n}( vertexData,material.roughnessMap ), 1 );
			let texColor = ${i}( uvPrime.xy,material.roughnessMap, 0 );
			roughness *= texColor.g;

		}

		var metalness = material.metalness;
		if ( material.metalnessMap != -1 ) {

			let uvPrime = material.metalnessMapTransform * vec3f( ${n}( vertexData,material.metalnessMap ), 1 );
			let texColor = ${i}( uvPrime.xy,material.metalnessMap, 0 );
			metalness *= texColor.b;

		}

		var emission = material.emissiveIntensity * material.emissive;
		if ( material.emissiveMap != -1 ) {

			let uvPrime = material.emissiveMapTransform * vec3f( ${n}( vertexData,material.emissiveMap ), 1 );
			let texColor = ${i}( uvPrime.xy,material.emissiveMap, 0 );
			emission *= texColor.rgb;

		}

		${x("TRANSMISSION")`
			surf.transmission = material.transmission;
			if ( material.transmissionMap != -1 ) {

				let uvPrime = material.transmissionMapTransform * vec3f( ${n}( vertexData,material.transmissionMap ), 1 );
				let texColor = ${i}( uvPrime.xy,material.transmissionMap, 0 );
				surf.transmission *= texColor.r;

			}

			surf.thinWall = material.thinWall == 1;
			surf.dispersion = material.dispersion;
		`}

		${x("CLEARCOAT")`
			surf.clearcoat = material.clearcoat;
			if ( material.clearcoatMap != -1 ) {

				let uvPrime = material.clearcoatMapTransform * vec3f( ${n}( vertexData,material.clearcoatMap ), 1 );
				let texColor = ${i}( uvPrime.xy,material.clearcoatMap, 0 );
				surf.clearcoat *= texColor.r;

			}

			surf.clearcoatRoughness = material.clearcoatRoughness;
			if ( material.clearcoatRoughnessMap != -1 ) {

				let uvPrime = material.clearcoatRoughnessMapTransform * vec3f( ${n}( vertexData,material.clearcoatRoughnessMap ), 1 );
				let texColor = ${i}( uvPrime.xy,material.clearcoatRoughnessMap, 0 );
				surf.clearcoatRoughness *= texColor.g;

			}

			var clearcoatNormal = baseNormal;
			if ( material.clearcoatNormalMap != -1 ) {

				// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
				// resulting in NaNs and slow path tracing.
				if ( length( vertexData.tangent.xyz ) > 0.0 && vertexData.tangent.w != 0.0 ) {

					// TODO: consider re-orthonormalizing against the normal here since attribute
					// interpolation could result in drift.
					let tangent = normalize( vertexData.tangent.xyz );
					let bitangent = normalize( cross( baseNormal, tangent ) * vertexData.tangent.w );
					let vTBN = mat3x3f( tangent, bitangent, baseNormal );

					let uvPrime = material.clearcoatNormalMapTransform * vec3( ${n}( vertexData,material.clearcoatNormalMap ), 1.0 );
					var texNormal = ${i}( uvPrime.xy,material.clearcoatNormalMap, 0 ).xyz;
					texNormal = texNormal * 2.0 - 1.0;
					texNormal = texNormal * vec3f( material.clearcoatNormalScale, 1.0 );
					clearcoatNormal = normalize( vTBN * texNormal );

				}

			}

			surf.clearcoatNormal = clearcoatNormal * side;
		`}

		${x("SHEEN")`
			surf.sheen = material.sheen;
			surf.sheenColor = material.sheenColor;
			if ( material.sheenColorMap != -1 ) {

				let uvPrime = material.sheenColorMapTransform * vec3f( ${n}( vertexData,material.sheenColorMap ), 1 );
				let texColor = ${i}( uvPrime.xy,material.sheenColorMap, 0 );
				surf.sheenColor *= texColor.rgb;

			}

			surf.sheenRoughness = material.sheenRoughness;
			if ( material.sheenRoughnessMap != -1 ) {

				let uvPrime = material.sheenRoughnessMapTransform * vec3f( ${n}( vertexData,material.sheenRoughnessMap ), 1 );
				let texColor = ${i}( uvPrime.xy,material.sheenRoughnessMap, 0 );
				surf.sheenRoughness *= texColor.a;

			}
		`}

		// without iridescence these stay zero, so the film mix in the specular lobe drops out
		${x("IRIDESCENCE")`
			surf.iridescence = material.iridescence;
			if ( material.iridescenceMap != -1 ) {

				let uvPrime = material.iridescenceMapTransform * vec3f( ${n}( vertexData,material.iridescenceMap ), 1 );
				let texColor = ${i}( uvPrime.xy,material.iridescenceMap, 0 );
				surf.iridescence *= texColor.r;

			}

			surf.iridescenceIor = material.iridescenceIor;
			surf.iridescenceThickness = material.iridescenceThicknessMaximum;
			if ( material.iridescenceThicknessMap != -1 ) {

				let uvPrime = material.iridescenceThicknessMapTransform * vec3f( ${n}( vertexData,material.iridescenceThicknessMap ), 1 );
				let texColor = ${i}( uvPrime.xy,material.iridescenceThicknessMap, 0 );

				surf.iridescenceThickness = mix(
					material.iridescenceThicknessMinimum,
					material.iridescenceThicknessMaximum,
					texColor.g,
				);

			}
		`}

		var specularColor = material.specularColor;
		if ( material.specularColorMap != -1 ) {

			let uvPrime = material.specularColorMapTransform * vec3f( ${n}( vertexData,material.specularColorMap ), 1 );
			let texColor = ${i}( uvPrime.xy,material.specularColorMap, 0 );
			specularColor *= texColor.rgb;

		}

		var specularIntensity = material.specularIntensity;
		if ( material.specularIntensityMap != -1 ) {

			let uvPrime = material.specularIntensityMapTransform * vec3f( ${n}( vertexData,material.specularIntensityMap ), 1 );
			let texColor = ${i}( uvPrime.xy,material.specularIntensityMap, 0 );
			specularIntensity *= texColor.a;

		}

		// without anisotropy the strength stays zero and the frame follows the normal
		${x("ANISOTROPY")`
			// extract the anisotropy magnitude vector in tangent space
			surf.anisotropyVector = material.anisotropy * vec2f( cos( material.anisotropyRotation ), sin( material.anisotropyRotation ) );
			if ( material.anisotropyMap != -1 ) {

				let uvPrime = material.anisotropyMapTransform * vec3f( ${n}( vertexData,material.anisotropyMap ), 1.0 );
				let aniTex = ${i}( uvPrime.xy,material.anisotropyMap, 0 );

				// map rg encode the direction ([-1,1]), b the strength; rotate + scale by the material anisotropy.
				let mapDir = aniTex.rg * 2.0 - vec2f( 1.0 );
				let mapStr = aniTex.b;
				let mapLen = length( mapDir );
				if ( mapLen > EPSILON ) {

					surf.anisotropyVector = mat2x2f(
						surf.anisotropyVector.x, surf.anisotropyVector.y,
						- surf.anisotropyVector.y, surf.anisotropyVector.x
					) * mapStr * mapDir / mapLen;

				}

			}
		`}

		surf.volumeParticle = false;
		surf.faceNormal = faceNormal;
		surf.normal = normal;

		surf.metalness = metalness;
		surf.diffuseRoughness = material.diffuseRoughness;
		surf.color = albedo.rgb;
		surf.emission = emission;
		surf.opacity = albedo.a;
		surf.roughness = roughness;

		surf.ior = material.ior;

		surf.specularColor = specularColor;
		surf.specularIntensity = specularIntensity;

		// node material graphs replace the surface values. A point a graph discards passes through
		// TODO: build three.js' "setupDiffuseColor" in the graphs now that they can discard, so its color cascade applies
		var discarded = false;
		${x("MATERIAL_GRAPHS")`
			${Cd}( hit, vertexData, view, &surf, &discarded );
		`}

		surf.normal = ${Dn}( surf.normal, faceNormal, view );
		surf.normal = ${Rn}( surf.normal, faceNormal, view );

		var surfaceBasis = ${We}( surf.normal );
		${x("ANISOTROPY")`
			// adjust the surface basis to be oriented along the anisotropic vector, after the graphs that may replace it.
			// The strength is saturated as in three.js
			let anisotropyLength = length( surf.anisotropyVector );
			surf.anisotropy = saturate( anisotropyLength );
			if ( anisotropyLength > 0.0 && length( vertexData.tangent.xyz ) > 0.0 && vertexData.tangent.w != 0.0 ) {

				let anisotropyDir = surf.anisotropyVector / anisotropyLength;

				// re-orthonormalize the tangent against the shading normal so the frame stays orthonormal -
				// normal map adjustments will cause the normal and tangent to become non-orthonormal.
				let tangent = normalize( vertexData.tangent.xyz - surf.normal * dot( surf.normal, vertexData.tangent.xyz ) );
				let bitangent = cross( surf.normal, tangent ) * vertexData.tangent.w;

				surfaceBasis = mat3x3f(
					tangent * anisotropyDir.x + bitangent * anisotropyDir.y,
					bitangent * anisotropyDir.x - tangent * anisotropyDir.y,
					surf.normal
				);

			}
		`}

		// discarded and alpha tested surfaces below the cutoff are passed, like in "getHitOpacity"
		surf.color *= tint.rgb;
		let opacity = surf.opacity * tint.a;
		let alphaTested = discarded || opacity < material.alphaTest || opacity <= 0.0;
		surf.opacity = select( select( 1.0, opacity, material.transparent != 0 ), 0.0, alphaTested );
		surf.matte = material.matte != 0;

		let minRoughness = max( MIN_ROUGHNESS, blurRoughness );
		surf.roughness = clamp( surf.roughness, minRoughness, 1.0 );
		${x("SHEEN")`
			surf.sheenRoughness = clamp( surf.sheenRoughness, minRoughness, 1.0 );
		`}

		// frontFace is used to determine transmissive properties and PDF. If no transmission is used
		// then we can just always assume this is a front face.
		surf.frontFace = side == 1.0 || surf.transmission == 0.0;
		if ( surf.thinWall || surf.frontFace ) {

			surf.eta = 1.0 / surf.ior;

		} else {

			surf.eta = surf.ior;

		}
		surf.f0 = ${q}( surf.eta );

		// get the normal frames
		surf.normalBasis = surfaceBasis;
		surf.normalInvBasis = ${Zi}( surf.normalBasis );

		// the clearcoat's normal checks, roughness clamp and frame, after the graphs as for the base surface
		${x("CLEARCOAT")`
			surf.clearcoatNormal = ${Dn}( surf.clearcoatNormal, faceNormal, view );
			surf.clearcoatNormal = ${Rn}( surf.clearcoatNormal, faceNormal, view );
			surf.clearcoatRoughness = clamp( surf.clearcoatRoughness, minRoughness, 1.0 );
			surf.clearcoatBasis = ${We}( surf.clearcoatNormal );
			surf.clearcoatInvBasis = ${Zi}( surf.clearcoatBasis );
		`}

		return surf;
	}

`,ey=z(`

	fn diffuseBrdf( NdotV: f32, NdotL: f32, VdotH: f32, surf: SurfaceRecord ) -> vec3f {

		// https://blog.selfshadow.com/publications/s2015-shading-course/burley/s2015_pbs_disney_bsdf_notes.pdf
		// See equation (4)

		let fl = schlickFresnel( NdotL, 0.0 );
		let fv = schlickFresnel( NdotV, 0.0 );

		let alpha = surf.roughness * surf.roughness;
		let bias = mix( 0.0, 0.5, alpha ) - 1;
		let energyFactor = mix( 1.0, 1.0 / 1.51, alpha );

		let rr = 2.0 * alpha * VdotH * VdotH;
		let retro = rr * ( fl + fv + fl * fv * ( rr + 2.0 * bias ) );
		let fresnel = ( 1.0 + bias * fl ) * ( 1.0f + bias * fv );

		// TODO: subsurface approx?

		return energyFactor * ( surf.color / PI ) * ( retro + fresnel );

	}

`,[b,de,Q]),ty=z(`

	fn lambertBrdf( NdotV: f32, NdotL: f32, VdotH: f32, surf: SurfaceRecord ) -> vec3f {

		return surf.color / PI;

	}

`,[b,Q]),ds=z(`

	fn specularBrdf( V: vec3f, L: vec3f, H: vec3f, alpha: vec2f ) -> vec3f {

		let alphaT = alpha.x;
		let alphaB = alpha.y;

		let Vis = ggxSmithVisibility( V, L, alpha );
		let D = ggxDistribution( H, alpha );

		return vec3f( D * Vis );

	}

`,[$n,tr]),bt=z(`

	fn isMatchedIor( eta: f32 ) -> bool {

		return abs( eta - 1.0 ) < EPSILON;

	}

`,[b]),hs=z(`

	fn specularBtdf( V: vec3f, L: vec3f, H: vec3f, alpha: vec2f, eta: f32 ) -> vec3f {

		let NdotV = V.z;
		let NdotL = L.z;
		let HdotV = dot( V, H );
		let HdotL = dot( L, H );

		// Heaviside function for G term
		if ( NdotV * HdotV < 0.0 || NdotL * HdotL < 0.0 || HdotV * HdotL > 0.0 ) {

			return vec3f( 0.0 );

		}

		let G1_i = ggxShadowMaskG1( V, alpha );
		let G1_o = ggxShadowMaskG1( L, alpha );

		// separable G2 product, no height correlation
		let denom = eta * HdotV + HdotL;
		let Vis = G1_i * G1_o * abs( HdotV ) * abs( HdotL ) /
			( abs( NdotV ) * abs( NdotL ) * denom * denom );

		let F = dielectricFresnel( abs( HdotV ), eta );

		let D = ggxDistribution( H, alpha );

		return vec3f( ( 1 - F ) * D * Vis );

	}

`,[ga,tr,Ge]),ba=z(`

	fn thinWallTransmissionRoughness( alpha: f32, eta: f32 ) -> f32 {

		let t = 3.4 * ( eta - 1.0 ) * ( eta - 0.5 ) * ( eta - 0.5 ) / ( eta * eta * eta );
		return saturate( alpha * sqrt( max( t, 0.0 ) ) );

	}

`),Sa=380,Ta=780,Mn=`
	const WAVELENGTH_FIT_A = 21.71348444564851;
	const WAVELENGTH_FIT_X0 = 0.5554867905834258;
	const WAVELENGTH_FIT_Y0 = 0.021659159132699574;
	const WAVELENGTH_FIT_N = 0.9707633294863183;
`,wa=z(`

	fn sampleDispersionWavelength( rand: f32 ) -> f32 {

		${Mn}
		let r = WAVELENGTH_FIT_N * rand + WAVELENGTH_FIT_Y0;
		let micrometers = - log( 1.0 / r - 1.0 ) / WAVELENGTH_FIT_A + WAVELENGTH_FIT_X0;
		return clamp( 1000.0 * micrometers, ${Sa}.0, ${Ta}.0 );

	}

`),Md=z(`

	fn dispersionWavelengthPdf( wavelength: f32 ) -> f32 {

		${Mn}
		let cdf = 1.0 / ( 1.0 + exp( - WAVELENGTH_FIT_A * ( wavelength / 1000.0 - WAVELENGTH_FIT_X0 ) ) );
		let range = ( ${Ta}.0 - ${Sa}.0 ) / 1000.0;
		return WAVELENGTH_FIT_A * cdf * ( 1.0 - cdf ) * range / WAVELENGTH_FIT_N;

	}

`),Nd=z(`

	fn dispersionIor( ior: f32, dispersion: f32, wavelength: f32 ) -> f32 {

		let nd = max( ior, 1.0 );
		let scale = ( nd - 1.0 ) * max( dispersion, 0.0 ) / 20.0;
		let lambda = clamp( wavelength, ${Sa}.0, ${Ta}.0 );
		return max( nd + scale * ( 523655.0 / ( lambda * lambda ) - 1.5168 ), 1.0 );

	}

`),_e=Fn("shadingModel.storage.materials"),va=Xe("bvhData.fns.sampleTrianglePoint"),ar=Xe("shadingModel.fns.sampleTexel"),ir=Xe("bvhData.fns.getUvFromChannel"),Ad=Xe("bvhData.fns.getColor"),Nn=ie`

	fn getHitOpacity( materialIndex: u32, objectAlpha: f32, indices: vec3u, attributesOffset: u32, barycoord: vec3f, side: f32 ) -> f32 {

		let material = &${_e}[ materialIndex ];
		if ( side != 0.0 && material.side != 0.0 && side != material.side ) {

			return 0.0;

		}

		if ( material.transparent == 0 && material.alphaTest <= 0.0 ) {

			return 1.0;

		}

		let vertex = ${va}( barycoord, indices, attributesOffset );
		var opacity = material.opacity * objectAlpha;
		if ( material.vertexColors == 1 ) {

			opacity *= ${Ad}( vertex ).a;

		}

		if ( material.map != - 1 ) {

			let uv = ${ir}( vertex, material.map );
			// TODO: the transform is read by index to work around a WebKit bug, which fails to compile a
			// matrix read through a storage pointer times a vector. Use "material" once it's fixed.
			let uvPrime = ${_e}[ materialIndex ].mapTransform * vec3f( uv, 1 );
			opacity *= ${ar}( uvPrime.xy, material.map, 0 ).a;

		}

		if ( material.alphaMap != - 1 ) {

			let uv = ${ir}( vertex, material.alphaMap );
			let uvPrime = ${_e}[ materialIndex ].alphaMapTransform * vec3f( uv, 1 );
			opacity *= ${ar}( uvPrime.xy, material.alphaMap, 0 ).g;

		}

		// alpha tested surfaces below the cutoff and fully transparent ones are passed, and opaque alpha tested
		// surfaces are fully opaque
		if ( opacity < material.alphaTest || opacity <= 0.0 ) {

			return 0.0;

		}

		return select( 1.0, opacity, material.transparent != 0 );

	}

`,An=ie`

	fn getHitTransmission( materialIndex: u32, indices: vec3u, attributesOffset: u32, barycoord: vec3f ) -> f32 {

		let material = &${_e}[ materialIndex ];
		if ( material.transmission == 0.0 ) {

			return 0.0;

		}

		let vertex = ${va}( barycoord, indices, attributesOffset );
		var transmission = material.transmission;
		if ( material.transmissionMap != - 1 ) {

			// the transform is read by index, as in "getHitOpacity"
			let uv = ${ir}( vertex, material.transmissionMap );
			let uvPrime = ${_e}[ materialIndex ].transmissionMapTransform * vec3f( uv, 1 );
			transmission *= ${ar}( uvPrime.xy, material.transmissionMap, 0 ).r;

		}

		var metalness = material.metalness;
		if ( material.metalnessMap != - 1 ) {

			let uv = ${ir}( vertex, material.metalnessMap );
			let uvPrime = ${_e}[ materialIndex ].metalnessMapTransform * vec3f( uv, 1 );
			metalness *= ${ar}( uvPrime.xy, material.metalnessMap, 0 ).b;

		}

		return transmission * ( 1.0 - metalness );

	}

`,rr=Fn("bvhData.storage.objects"),Pd=Xe("shadingModel.fns.getSurfaceRecord"),Ed=Xe("shadingModel.materialGraphs.hasEmissionFn"),Pn=ie`

	fn getHitEmission( objectIndex: u32, indices: vec3u, barycoord: vec3f, side: f32, faceNormal: vec3f, view: vec3f ) -> vec3f {

		let materialIndex = ${rr}[ objectIndex ].materialIndex;
		let attributesOffset = ${rr}[ objectIndex ].attributesOffset;
		let material = &${_e}[ materialIndex ];
		if ( material.side != 0.0 && side != material.side ) {

			return vec3f( 0.0 );

		}

		// an emission graph runs with the rest of the material, at the point as a hit
		// TODO: only evaluate the graph fields the emission uses rather than the full surface record
		${x("MATERIAL_GRAPHS")`
			if ( ${Ed}( material.graphIndex ) ) {

				var hit: ${D};
				hit.barycoord = barycoord;
				hit.objectIndex = i32( objectIndex );
				hit.normal = faceNormal;
				hit.side = side;
				hit.indices = indices;

				var vertexData = ${va}( barycoord, indices, attributesOffset );
				let matrixWorld = ${rr}[ objectIndex ].matrixWorld;
				vertexData.normal = normalize( transpose( ${rr}[ objectIndex ].inverseMatrixWorld ) * vec4f( vertexData.normal.xyz, 0.0 ) );
				vertexData.tangent = vec4f( ( matrixWorld * vec4f( vertexData.tangent.xyz, 0.0 ) ).xyz, vertexData.tangent.w );
				vertexData.position = ( matrixWorld * vec4f( vertexData.position, 1.0 ) ).xyz;

				let objectColor = ${rr}[ objectIndex ].color;
				return ${Pd}( ${_e}[ materialIndex ], objectColor, vertexData, hit, view, 0.0 ).emission;

			}
		`}

		var emission = material.emissiveIntensity * material.emissive;
		if ( material.emissiveMap != - 1 ) {

			let vertex = ${va}( barycoord, indices, attributesOffset );
			let uv = ${ir}( vertex, material.emissiveMap );
			let uvPrime = ${_e}[ materialIndex ].emissiveMapTransform * vec3f( uv, 1.0 );
			emission *= ${ar}( uvPrime.xy, material.emissiveMap, 0.0 ).rgb;

		}

		return emission;

	}

`,En=ie`

	fn applyDispersion( surf: ptr<function, SurfaceRecord>, wavelength: f32 ) -> bool {

		if ( surf.dispersion <= 0.0 || surf.ior <= 1.0 || surf.transmission <= 0.0 || surf.thinWall ) {

			return false;

		}

		surf.ior = ${Nd}( surf.ior, surf.dispersion, wavelength );
		surf.eta = select( surf.ior, 1.0 / surf.ior, surf.thinWall || surf.frontFace );
		surf.f0 = ${q}( surf.eta );
		return true;

	}

`,Ld=[[.362,442,.0624,.0374],[1.056,599.8,.0264,.0323],[-.065,501.1,.049,.0382]],kd=[[.821,568.8,.0213,.0247],[.286,530.9,.0613,.0322]],Bd=[[1.217,437,.0845,.0278],[.681,459,.0385,.0725]],Ln=Fd(Rd.spaces[Dd].fromXYZ),Od=[2.2719377,3.4647771,3.6605261],zd=z(`

	fn cieLobe( lambda: f32, center: f32, widthBelow: f32, widthAbove: f32 ) -> f32 {

		let t = ( lambda - center ) * select( widthAbove, widthBelow, lambda < center );
		return exp( - 0.5 * t * t );

	}

`),us=l=>l.map(([e,t,r,a])=>`${e} * cieLobe( lambda, ${t}, ${r}, ${a} )`).join(" + "),Ia=ie`

	${[zd]}
	fn dispersionColorWeight( wavelength: f32 ) -> vec3f {

		let lambda = clamp( wavelength, ${Sa}.0, ${Ta}.0 );
		let xyz = vec3f(
			${us(Ld)},
			${us(kd)},
			${us(Bd)},
		);

		let linearRgb = max( ${Ln} * xyz, vec3f( 0.0 ) );
		return linearRgb * vec3f( ${Od.join(", ")} ) / ${Md}( lambda );

	}

`,kn=z(`

	fn fresnelMix( VdotH: f32, f0Color: vec3f, ior: f32, eta: f32, weight: f32, base: vec3f, layer: vec3f ) -> vec3f {

		var f0 = iorToF0( ior ) * f0Color;
		f0 = min( f0, vec3f( 1.0 ) );

		// reflect all light on total internal reflection, matching the WebGL evaluateFresnel function
		var fr = vec3f( 1.0 );
		if ( ! totalInternalReflection( abs( VdotH ), eta ) ) {

			fr = schlickFresnelVec( abs( VdotH ), f0, vec3f( 1.0 ) );

		}

		let maxFr = max( max( fr.r, fr.g ), fr.b );

		return ( 1.0 - weight * maxFr ) * base + weight * fr * layer;

	}

`,[dt,q,Jr]),Hd=ie`

	fn evalSensitivity( OPD: f32, shift: vec3f ) -> vec3f {

		let phase = 2.0 * ${Math.PI} * OPD * 1.0e-9;
		const val = vec3(5.4856e-13, 4.4201e-13, 5.2481e-13);
		const pos = vec3(1.6810e+06, 1.7953e+06, 2.2084e+06);
		const _var = vec3(4.3278e+09, 9.3046e+09, 6.6121e+09);

		var xyz = val * sqrt(2.0 * ${Math.PI} * _var) * cos(pos * phase + shift) * exp(-phase * phase * _var);
		xyz.x += 9.7470e-14 * sqrt(2.0 * ${Math.PI} * 4.5282e+09) * cos(2.2399e+06 * phase + shift.x) * exp(-4.5282e+09 * phase * phase);
		xyz /= 1.0685e-7;

		let rgb = ${Ln} * xyz;
		return rgb;

	}

`,fs=z(`

	fn iridescentFresnel(
		cosTheta1: f32, baseF0: vec3f, iridescenceIor: f32,
		outsideIor: f32, iridescenceThickness: f32,
	) -> vec3f {

		let sinTheta2Sq = pow( outsideIor / iridescenceIor, 2.0 ) * ( 1.0 - pow( cosTheta1, 2.0 ) );
		let cosTheta2Sq = 1.0 - sinTheta2Sq;

		// Handle total internal reflection
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		let cosTheta2 = sqrt( cosTheta2Sq );

		// First interface: air -> iridescent thin film
		let R0 = iorToF0General( iridescenceIor, outsideIor );
		let R12 = schlickFresnel( cosTheta1, R0 );
		let R21 = R12;
		let T121 = 1.0 - R12;
		let phi12 = select( 0.0, PI, iridescenceIor < outsideIor );
		let phi21 = PI - phi12;

		// Second interface: iridescent thin film -> base material
		let baseIor = fresnel0ToIor( clamp( baseF0, vec3( 0.0 ), vec3( 0.9999 ) ) ); // guard against 1.0
		let R1 = iorToF0GeneralVec( baseIor, vec3( iridescenceIor ) );
		var R23 = schlickFresnelVec( cosTheta2, R1, vec3( 1.0 ) );

		// Handle total internal reflection at the film -> base interface
		// NOTE: Added separately from the original implementation. Is this correct?
		R23 = select( R23, vec3( 1.0 ), totalInternalReflectionVec( cosTheta2, vec3( iridescenceIor ) / baseIor ) );
		let phi23 = select( vec3( 0.0 ), vec3( PI ), baseIor < vec3( iridescenceIor ) );

		// Phase shift
		let OPD = 2.0 * iridescenceIor * iridescenceThickness * cosTheta2;
		let phi = vec3( phi21 ) + phi23;

		// Analytical integration
		// Compound terms
		let R123 = clamp( R12 * R23, vec3( 1e-5 ), vec3( 0.9999 ) );
		let r123 = sqrt( R123 );
		let Rs = T121 * T121 * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		let C0 = R12 + Rs;
		var I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		var Cm = Rs - T121;
		for (var m = 1; m <= 2; m += 1) {

			Cm *= r123;
			let Sm = 2.0 * evalSensitivity( f32( m ) * OPD, f32( m ) * phi );
			I += Cm * Sm;

		}

		return max( I, vec3(0.0) );

	}

`,[en,tn,de,rn,Hd,an]),Bn=(l=fs)=>ie`

	fn transmissionFresnel( cosTheta: f32, surf: ${Q} ) -> ${Ui} {

		var result: ${Ui};
		let cosine = saturate( abs( cosTheta ) );
		let matchedIor = ${bt}( surf.eta );
		let airIncident = surf.thinWall || surf.frontFace;
		let dielectricFresnel = ${Ge}( cosine, surf.eta );

		// Keep matched media transparent unless a real thin-film layer is present. This avoids
		// introducing the non-physical Schlick F90 reflection produced by KHR_materials_specular
		// when the substrate itself has no IOR boundary.
		var reflectance = vec3f( 0.0 );
		if ( ! matchedIor ) {

			let specularF0 = min( surf.f0 * surf.specularColor, vec3f( 1.0 ) );
			let dielectricReflectance = select(
				vec3f( dielectricFresnel ),
				${dt}( cosine, specularF0, vec3f( 1.0 ) ),
				airIncident,
			);
			reflectance = surf.specularIntensity * dielectricReflectance;

		}

		reflectance = clamp( reflectance, vec3f( 0.0 ), vec3f( 1.0 ) );
		var transmittance = vec3f( 1.0 ) - reflectance;

		${x("IRIDESCENCE")`
			if ( surf.iridescence > 0.0 ) {

				// The media on either side of the film are air outside and the volume interior as
				// the base. Swap them on interior hits so film-interface TIR remains possible.
				let outsideIor = select( surf.ior, 1.0, airIncident );
				let filmBaseIor = select( 1.0, surf.ior, airIncident );
				let filmReflectance = clamp( ${l}(
					cosine,
					vec3f( ${q}( filmBaseIor ) ),
					surf.iridescenceIor,
					outsideIor,
					surf.iridescenceThickness,
				), vec3f( 0.0 ), vec3f( 1.0 ) );

				reflectance = mix( reflectance, filmReflectance, surf.iridescence );
				transmittance = mix( transmittance, vec3f( 1.0 ) - filmReflectance, surf.iridescence );

			}
		`}

		result.reflectance = reflectance;
		result.transmittance = transmittance;

		// Include the base-color tint in the transmission energy, as Cycles does when it
		// computes the glass reflection probability from its two tinted coefficients.
		let reflectEnergy = dot( reflectance, vec3f( 1.0 / 3.0 ) );
		let transmissionTint = select( sqrt( surf.color ), surf.color, surf.thinWall );
		let transmitEnergy = dot( transmittance * transmissionTint, vec3f( 1.0 / 3.0 ) );
		let totalEnergy = reflectEnergy + transmitEnergy;
		result.reflectProbability = select( 0.0, reflectEnergy / max( totalEnergy, EPSILON ), totalEnergy > EPSILON );

		return result;

	}

`,On=z(`

	fn conductorFresnel( VdotH: f32, f0: vec3f, specular: vec3f ) -> vec3f {

		return specular * schlickFresnelVec( abs( VdotH ), f0, vec3f( 1 ) );

	}

`,[dt]),zn=z(`

	fn fresnelCoat( VdotNc: f32, ior: f32, base: vec3f, layer: vec3f, weight: f32 ) -> vec3f {

		let f0 = iorToF0( ior );
		let F = schlickFresnel( abs( VdotNc ), f0 );

		return mix( base, layer, weight * F );

	}

`,[q,de]),Hn=l=>ie`

	fn albedo(
		eta: f32,
		includeFresnel: bool,
		includeRefraction: bool,
		globalId: vec3u,
		layer: u32,
	) -> void {

		// The matched-IOR limit is a unit-energy delta transmission event, so it cannot
		// be integrated with the rough BTDF below.
		if ( includeRefraction && ${bt}( eta ) ) {

			textureStore( ${l}, vec3( globalId.xy, layer ), vec4( 1.0 ) );
			return;

		}

		// sample the brdf directions in a grid pattern
		const GRID_SIZE = 64u;

		// TODO: this sampling means that energy at 0.0 & 1.0 roughness (and 0 and 90deg cos) are never
		// written to the texture due to the half texel inset, resulting in small, though possibly noticeable,
		// error in common cases.
		let dimensions = textureDimensions( ${l} ).xy;
		let uv = ( vec2f( globalId.xy ) + vec2f( 0.5 ) ) / vec2f( dimensions );

		let cosThetaO = uv.x;
		let roughness = uv.y;
		let alpha = roughness * roughness;

		let wo = vec3( sqrt( 1 - cosThetaO * cosThetaO ), 0 , cosThetaO );

		let f0 = ${q}( eta );

		var result = 0.0;
		for ( var x = 0u; x < GRID_SIZE; x++ ) {

			for ( var y = 0u; y < GRID_SIZE; y++ ) {

				// calculate the half vector to sample
				let gridPoint = vec2f( vec2u( x, y ) ) + vec2f( 0.5 );
				let sampleUv = gridPoint / f32( GRID_SIZE );
				let wh = ${Ke}( wo, vec2( alpha ), sampleUv );

				var f = 1.0;
				if ( includeFresnel ) {

					// use the exact dielectric fresnel so the table agrees with the fresnel used
					// for lobe sampling
					f = ${Ge}( dot( wo, wh ), eta );

				}

				// air-incident reflection is evaluated with schlick in bsdfEval - only the
				// volume-incident ( TIR ) glass reflection uses the exact fresnel
				var reflectionF = f;
				if ( eta < 1.0 ) {

					reflectionF = ${de}( dot( wo, wh ), f0 );

				}

				// reflection lobe - samples landing below the surface are lost
				let wi = - reflect( wo, wh );
				let reflectionPdf = ${Qe}( wo, wh, vec2f( alpha ) );
				if ( wi.z > 0.0 && reflectionPdf != 0.0 ) {

					let specular = ${ds}( wo, wi, wh, vec2f( alpha ) );
					result += reflectionF * specular.x * wi.z / reflectionPdf;

				}

				// refraction lobe - the btdf carries its own ( 1 - F ) fresnel weight, and
				// samples landing back above the surface are lost
				if ( includeRefraction ) {

					let wiRefract = refract( - wo, wh, eta );
					if ( wiRefract.z < 0.0 ) {

						let transmission = ${hs}( wo, wiRefract, wh, vec2f( alpha ), eta );
						let pdf = ${xa}( wo, wiRefract, wh, vec2f( alpha ), eta );
						if ( pdf != 0.0 ) {

							result += transmission.x * abs( wiRefract.z ) / pdf;

						}

					}

				}

			}

		}

		result /= f32( GRID_SIZE * GRID_SIZE );

		textureStore( ${l}, vec3( globalId.xy, layer ), vec4( result ) );

	}

`;var ms={};Hi(ms,{rand1:()=>Wd,rand2:()=>Gd,rand3:()=>qd,rand4:()=>jd,rngInit:()=>Vd,rngNextBounce:()=>Kd});import{wgsl as Ud,wgslFn as Ye}from"three/tsl";var sr=Ud(`

	struct PcgState {
		s0: vec4u,
		s1: vec4u,
	};

	var<private> g_state: PcgState;
`),Vd=Ye(`
	fn pcgInitialize( globalSeed: u32, pixel: vec2u, pathIndex: u32, bounceIndex: u32 ) -> void {

		// white noise seed
		g_state.s0 = vec4u( pixel | vec2( bounceIndex << 16 ), pathIndex, ( pixel.x + pixel.y ) ^ globalSeed );

		// blue noise seed
		g_state.s1 = vec4u( pathIndex, pathIndex * 15843, pathIndex * 31 + 4566, pathIndex * 2345 + 58585 ) ^ vec4u( globalSeed );

	}
`,[sr]),_a=Ye(`
	fn pcg4d( v: ptr<private, vec4u> ) -> void {

		*v = *v * 1664525u + 1013904223u;
		*v = *v + v.yzxy * v.wxyz;
		*v = *v ^ ( *v >> vec4u( 16u ) );
		*v = *v + v.yzxy * v.wxyz;
	}
`),Wd=Ye(`
	fn pcgRand( _id: u32 ) -> f32 {

		pcg4d( &g_state.s0 );
		return abs( f32( g_state.s0.x ) / f32( 0xffffffffu ) );

	}
`,[_a,sr]),Gd=Ye(`
	fn pcgRand2( _id: u32 ) -> vec2f {

		pcg4d( &g_state.s0 );
		return abs( vec2f( g_state.s0.xy ) / f32( 0xffffffffu ) );

	}
`,[_a,sr]),qd=Ye(`
	fn pcgRand3( _id: u32 ) -> vec3f {

		pcg4d( &g_state.s0 );
		return abs( vec3f( g_state.s0.xyz ) / f32( 0xffffffffu ) );

	}
`,[_a,sr]),jd=Ye(`
	fn pcgRand4( _id: u32 ) -> vec4f {

		pcg4d( &g_state.s0 );
		return abs( vec4f( g_state.s0 ) / f32( 0xffffffffu ) );

	}
`,[_a,sr]),Kd=Ye("fn noop() -> void {}");var ps={};Hi(ps,{rand1:()=>ch,rand2:()=>lh,rand3:()=>nh,rand4:()=>Da,rngInit:()=>sh,rngNextBounce:()=>oh});import{texture as th,vec4 as rh}from"three/tsl";import{wgslTagFn as St}from"three-mesh-bvh/webgpu";import{DataTexture as Qd,FloatType as Xd,NearestFilter as Wn,RGBAFormat as Gn,RGFormat as Yd,RedFormat as Zd}from"three";function Un(l,e=Math.random){for(let t=l.length-1;t>0;t--){let r=~~((e()-1e-6)*t),a=l[t];l[t]=l[r],l[r]=a}}function Vn(l,e){l.fill(0);for(let t=0;t<e;t++)l[t]=1}var or=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,r=1/0,a=-1;for(let i=0,s=t.length;i<s;i++){if(t[i]!==0)continue;let n=e[i];n<r&&(r=n,a=i)}return a}findCluster(){let{score:e,binaryPattern:t}=this,r=-1/0,a=-1;for(let i=0,s=t.length;i<s;i++){if(t[i]!==1)continue;let n=e[i];n>r&&(r=n,a=i)}return a}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),r=2*t+1,a=new Float32Array(r*r),i=e*e;for(let s=-t;s<=t;s++)for(let n=-t;n<=t;n++){let o=(t+n)*r+s+t,u=s*s+n*n;a[o]=Math.E**(-u/(2*i))}this.lookupTable=a,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:r}=this;t.fill(0);for(let a=0,i=e.length;a<i;a++)if(e[a]===0){let s=~~(a/r),n=a-s*r;this.updateScore(n,s,1),e[a]=1}else e[a]=0}updateScore(e,t,r){let{size:a,score:i,lookupTable:s}=this,n=this.radius,o=2*n+1;for(let u=-n;u<=n;u++)for(let c=-n;c<=n;c++){let d=(n+c)*o+u+n,h=s[d],m=e+u;m=m<0?a+m:m%a;let f=t+c;f=f<0?a+f:f%a;let p=f*a+m;i[p]+=r*h}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,r=~~(e/t),a=e-r*t;this.updateScore(a,r,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,r=~~(e/t),a=e-r*t;this.updateScore(a,r,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}};var $a=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new or(1),this.savedSamples=new or(1)}generate(){let{samples:e,savedSamples:t,sigma:r,majorityPointsRatio:a,size:i}=this;e.resize(i),e.setSigma(r);let s=Math.floor(i*i*a),n=e.binaryPattern;Vn(n,s),Un(n,this.random);for(let d=0,h=n.length;d<h;d++)n[d]===1&&e.addPointIndex(d);for(;;){let d=e.findCluster();e.removePointIndex(d);let h=e.findVoid();if(d===h){e.addPointIndex(d);break}e.addPointIndex(h)}let o=new Uint32Array(i*i);t.copy(e);let u;for(u=e.count-1;u>=0;){let d=e.findCluster();e.removePointIndex(d),o[d]=u,u--}let c=i*i;for(u=t.count;u<c/2;){let d=t.findVoid();t.addPointIndex(d),o[d]=u,u++}for(t.invert();u<c;){let d=t.findCluster();t.removePointIndex(d),o[d]=u,u++}return{data:o,maxValue:c}}};function Jd(l){return l>=3?4:l}function eh(l){switch(l){case 1:return Zd;case 2:return Yd;default:return Gn}}var Ra=class extends Qd{constructor(e=64,t=1){super(new Float32Array(4),1,1,Gn,Xd),this.minFilter=Wn,this.magFilter=Wn,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,r=new $a;r.channels=e,r.size=t;let a=Jd(e),i=eh(a);(this.image.width!==t||i!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*a),this.format=i,this.dispose());let s=this.image.data;for(let n=0,o=e;n<o;n++){let u=r.generate(),c=u.data,d=u.maxValue;for(let h=0,m=c.length;h<m;h++){let f=c[h]/d;s[h*a+n]=f}}this.needsUpdate=!0}};var qn=64,ah=new Ra(qn,1),ih=th(ah),jn=rh(0).toVar("blueDitherSeed"),sh=St`
	fn blueDitherInitialize( globalSeed: u32, pixel: vec2u, pathIndex: u32, bounceIndex: u32 ) -> void {

		let coord = vec2i( pixel % vec2u( ${qn}u ) );
		${jn} = textureLoad( ${ih}, coord, 0 );
		${jt}( globalSeed, vec2u( 0 ), pathIndex, bounceIndex );

	}
`,oh=St`
	fn blueDitherNextBounce() -> void {

		${Kt}();

	}
`,Da=St`
	fn blueDitherRand4( effect: u32 ) -> vec4f {

		// Get the scrambled sobol stratified sample
		let stratifiedSample = ${qt}( effect );

		// offset it by the blue noise seed and dimension rotation
		return fract( stratifiedSample + ${jn}.r );

	}
`,nh=St`
	fn blueDitherRand3( effect: u32 ) -> vec3f {

		return ${Da}( effect ).xyz;

	}
`,lh=St`
	fn blueDitherRand2( effect: u32 ) -> vec2f {

		return ${Da}( effect ).xy;

	}
`,ch=St`
	fn blueDitherRand1( effect: u32 ) -> f32 {

		return ${Da}( effect ).x;

	}
`;var gy=ms,Kn=Vr,xy=ps,Fa=0,Tt=1,Ca=2,wt=2147483648,Ne=1073741824,j=1073741823;var Ma=class extends v{constructor(){let e={envInfo:{value:null},lightsInfo:{value:null},outputTarget:gs(ee()).toReadWrite(),sampleCountTarget:gs(X()).toReadWrite(),offset:K(new Xn),tileSize:K(new Xn),globalSeed:K(0,"uint"),maxBounces:K(5,"uint"),maxTransparentBounces:K(5,"uint"),maxSubsurfaceBounces:K(256,"uint"),maxFogBounces:K(0,"uint"),cameraInVolume:K(1,"uint"),misEnabled:K(1,"uint"),maxSamples:K(0,"uint"),filterGlossy:K(1),backgroundInfo:{value:null},transmissiveBackground:K(Tt),accumulateAux:K(0,"uint"),auxTarget:gs(te()).toReadWrite(),textures:uh(new Qn),textureSampler:dh(new Qn),globalId:hh},t=xs("bvhData.fns.raycastFirstHit.outputType"),r=se("bvhData.fns.raycastFirstHit"),a=se("bvhData.fns.raycastShadow"),i=se("bvhData.fns.sampleTrianglePoint"),s=se("shadingModel.fns.getSurfaceRecord"),n=se("bvhData.fns.getCameraRay"),o=se("shadingModel.fns.bsdfSample"),u=se("shadingModel.fns.bsdfEvalPdf"),c=se("shadingModel.fns.getMaterialMedium"),d=se("shadingModel.fns.applyDispersion"),h=se("shadingModel.fns.isAuxSurface"),m=se("shadingModel.fns.isMatte"),f=xs("shadingModel.storage.materials"),p=xs("bvhData.storage.objects"),g=nr("envInfo.value.getTotalSum",e),y=nr("envInfo.value.intensityNode",e),S=nr("envInfo.value.sampleColor",e),I=nr("envInfo.value.getDirPdf",e),T=nr("backgroundInfo.value.sampleColor",e),_=lr("lightsInfo.value.getDirectLight",e),$=lr("lightsInfo.value.getLightHits",e),M=lr("lightsInfo.value.getEnvironmentPdf",e),Oe=lr("lightsInfo.value.getEmissiveHitWeight",e),O=lr("lightsInfo.value.sampleLight",e),ze=Yn`
			fn getLightContribution(
				lightRec: ${N}, evalColor: vec3f, evalPdf: f32, hitPoint: vec3f, hitNormal: vec3f, stack: ${k},
				throughput: vec3f, bounce: u32, maxBounces: u32,
			) -> vec3f {

				if ( evalPdf <= 0.0 ) {

					return vec3f( 0.0 );

				}

				// the shadow ray toward the light
				var shadowRay: ${Zn};
				${aa}( hitPoint, hitNormal, lightRec.direction, lightRec.dist, &shadowRay );
				let mediumDepth = ${ha}( stack, shadowRay.maxDist );

				// opaque occlusion, and the light let through by the partially transparent surfaces and the volumes passed
				var shadowHit: ${t};
				let occluded = ${a}( shadowRay, &shadowHit );
				let transmittance = ${fa}( mediumDepth + shadowHit.fogDepth, shadowHit.occlusion );
				if ( occluded ) {

					return vec3f( 0.0 );

				}

				return ${_}(
					lightRec.pdf, lightRec.emission, lightRec.lightType, evalColor, evalPdf,
					transmittance, shadowHit.skippedOcclusion, throughput, bounce + 1u, maxBounces,
				);

			}
		`,Nr=Yn`

			fn compute(

				// indices and target
				globalId: vec3u,

				// tiles
				offset: vec2u,
				tileSize: vec2u,

				// settings
				globalSeed: u32,
				maxBounces: u32,
				maxTransparentBounces: u32,
				maxSubsurfaceBounces: u32,
				maxFogBounces: u32,
				cameraInVolume: u32,
				misEnabled: u32,
				maxSamples: u32,
				filterGlossy: f32,

				transmissiveBackground: u32,
				accumulateAux: u32,

			) -> void {

				// make sure we don't bleed over the edge of our tile
				if ( globalId.x >= tileSize.x || globalId.y >= tileSize.y ) {

					return;

				}

				// to screen coordinates
				let indexUV = offset + globalId.xy;
				let targetDimensions = textureDimensions( ${e.outputTarget} );
				if ( indexUV.x >= targetDimensions.x || indexUV.y >= targetDimensions.y ) {

					return;

				}

				// skip the pixel once it has hit the sample limit
				let sampleCount = textureLoad( ${e.sampleCountTarget}, indexUV ).r & ${j}u;
				if ( maxSamples != 0u && sampleCount >= maxSamples ) {

					return;

				}

				// the sample count indexes the pixel's sequence, as in the wavefront, and the global seed gives each render its own
				${A}( globalSeed, indexUV.xy, sampleCount, 0 );

				// scene ray
				var ray: ${Zn};
				if ( ! ${n}( indexUV, ${F}( ${Wr} ), vec2f( targetDimensions ), &ray ) ) {

					// a declined pixel never takes a sample, so with a cap it counts as finished
					if ( maxSamples != 0u ) {

						textureStore( ${e.sampleCountTarget}, indexUV, vec4( maxSamples ) );

					}

					return;

				}

				ray.direction = normalize( ray.direction );

				// CameraRayKernel
				// path state
				var resultColor = vec4f( 0, 0, 0, 1 );
				var throughputColor = vec3f( 1.0 );
				var scatterPdf = 1.0;
				var minPdf = 1.0;
				var isFullyTransmissive = true;

				// alpha pass throughs move the traversal start, "rayStart" along the ray, and keep the origin for MIS
				var alphaDepth = 0u;
				var rayStart = 0.0;
				var maxDist = ray.maxDist;
				var traceOrigin = ray.origin;

				// negative until the first dispersive hit applies its weight
				${x("TRANSMISSION")`
					var dispersionWavelength = - ${wa}( ${re}( ${Qr} ) );
				`}

				// scatter events in subsurface walks and fog, counted apart from bounces
				var subsurfaceBounces = 0u;
				var fogBounces = 0u;

				// set after a subsurface scatter, where no light is sampled
				var mediumScattered = false;

				// CameraMediumKernel
				// the medium the camera ray starts in
				var cameraStack = ${er}();
				if ( cameraInVolume != 0u ) {

					cameraStack = ${ua}( ray.origin );

				}

				var medium = ${fe}( cameraStack );

				// added last, a camera miss overwrites the pixel with the background
				var lightHitColor = vec3f( 0.0 );
				var cameraHitLight = false;

				// the denoiser's albedo and normal, from the first scatter, or the last mirror or transmission hit
				var auxFound = false;
				var auxAlbedo = vec3f( 0.0 );
				var auxNormal = vec3f( 0.0 );

				for ( var bounce = 0u; bounce < maxBounces; bounce ++ ) {

					// TraceRayKernel
					// trace the queued segment, in fog up to a sampled scatter distance as "queueRay" does
					var traceRay = Ray( traceOrigin, ray.direction, 0.0 );
					// the records declared in this loop are initialized explicitly: Chrome on Linux keeps a struct's values from the
					// previous iteration instead of zeroing it, and a stale hit would cull every surface farther than it
					var hitResult = ${t}();
					var didHitSurface = false;
					var scatterDist = 0.0;
					if ( medium.subsurface == 0u ) {

						${x("FOG")`
							scatterDist = ${yt}( medium, throughputColor, ${F}( ${Ce} ) );
						`}
						traceRay.maxDist = select( maxDist, select( scatterDist, min( maxDist, scatterDist ), maxDist > 0.0 ), scatterDist > 0.0 );
						didHitSurface = ${r}( traceRay, &hitResult );

					}

					// SubsurfaceKernel
					// walk a path inside a subsurface medium, scatter by scatter, until it reaches a surface or ends
					if ( medium.subsurface != 0u ) {

						var isWalkTerminated = false;
						loop {

							var stepWeight = vec3f( 0.0 );
							let walkStep = ${pa}(
								medium, throughputColor, maxSubsurfaceBounces,
								&traceRay, &hitResult, &stepWeight, &subsurfaceBounces,
							);
							throughputColor *= stepWeight;

							if ( walkStep == ${Zt}u ) {

								didHitSurface = hitResult.didHit;
								break;

							} else if ( walkStep == ${vt}u ) {

								isWalkTerminated = true;
								break;

							}

							mediumScattered = true;
							isFullyTransmissive = false;
							${ut}();

						}

						if ( isWalkTerminated ) {

							break;

						}

						// the walk ends with a segment from its last scatter
						ray.origin = traceRay.origin;
						ray.direction = traceRay.direction;
						rayStart = 0.0;
						traceOrigin = ray.origin;

					}

					// LogicKernel
					let surfaceDist = select( ${Y}, hitResult.dist, didHitSurface );

					// the segment's medium weight. In fog it scatters at its sampled distance unless a surface is nearer
					throughputColor *= ${ma}( medium, throughputColor, scatterDist, surfaceDist );
					var segmentDist = surfaceDist;
					var didHit = didHitSurface;
					${x("FOG")`
						let isFogScatter = scatterDist > 0.0 && scatterDist < surfaceDist;
						segmentDist = select( surfaceDist, scatterDist, isFogScatter );
						didHit = didHitSurface || isFogScatter;
					`}

					// MIS against the light sampling at the previous vertex. None for camera segments or subsurface scatters
					let isMISWeighted = misEnabled != 0u && bounce > 0u && ! mediumScattered;

					// area lights crossed along the segment
					let segmentLightHits = ${$}( ray.origin, ray.direction, rayStart, rayStart + segmentDist, throughputColor, scatterPdf, isMISWeighted, bounce );
					lightHitColor += segmentLightHits.rgb;
					cameraHitLight = cameraHitLight || ( bounce == 0u && segmentLightHits.a > 0.0 );

					// next event estimation. The vertex below evaluates the bsdf or phase function toward the light. A fog
					// scatter has no surface, its position is measured along the ray from the origin
					var position = traceOrigin + ray.direction * segmentDist;
					${x("FOG")`
						if ( isFogScatter ) {

							position = ray.origin + ray.direction * ( rayStart + scatterDist );

						}
					`}

					// the MIS weight of the hit's emission against sampling it as a light from the previous vertex
					var emissionWeight = 1.0;
					if ( isMISWeighted && didHitSurface ) {

						emissionWeight = ${Oe}( ray.origin, position, hitResult.normal, hitResult.objectIndex, hitResult.indices.w, scatterPdf );

					}

					var lightRec = ${N}();
					if ( didHit ) {

						if ( misEnabled != 0u ) {

							lightRec = ${O}( position, ${Yr}( ${jr} ) );

						}

					} else {

						// escaped: the environment, or the background for camera segments and fully transmissive paths
						if ( bounce > 0u && ! isFullyTransmissive ) {

							var misWeight = 1.0;
							if ( isMISWeighted ) {

								// weighted against the light sampling choosing the environment
								let envPdf = ${M}( ray.origin, ray.direction );
								misWeight = select( 1.0, ${he}( scatterPdf, envPdf ), envPdf > 0.0 );

							}

							let environment = ${S}( ray.direction ).rgb * throughputColor * misWeight;
							let environmentLight = ${E}( environment, bounce );
							resultColor += vec4f( environmentLight, 0.0 );

						} else {

							// the background, blended by the transmissive background mode
							let rng = ${F}( ${Gr} );
							let bg = ${T}( ray.direction, rng );
							if ( bounce == 0u ) {

								// camera ray
								let background = ${E}( bg.a * bg.rgb, bounce );
								resultColor = vec4f( background, bg.a );

							} else {

								// seen through transmissive surfaces
								let env = ${S}( ray.direction );
								let avg = saturate( dot( throughputColor, vec3f( 1.0 / 3.0 ) ) );
								let transparency = ( 1.0 - bg.a ) * avg;

								var misWeight = 1.0;
								if ( misEnabled != 0u && ${g}() > 0.0 && ${y} > 0.0 ) {

									let envPdf = ${I}( ray.direction );
									misWeight = ${he}( scatterPdf, envPdf );

								}

								if ( transmissiveBackground == ${Fa}u ) {

									// display the env map through transmissive surfaces
									let background = ${E}( env.rgb * throughputColor * misWeight, bounce );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0,
									);

								} else if ( transmissiveBackground == ${Ca}u ) {

									// fade the background by the throughput color average
									let background = ${E}( bg.a * bg.rgb * throughputColor * misWeight, bounce );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0 - transparency,
									);

								} else {

									// fade the background by the throughput color average, mixing in env lighting
									var light = mix( env.rgb, bg.rgb, bg.a ) * misWeight;
									let background = ${E}( light * throughputColor, bounce );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0 - transparency,
									);

								}

							}

						}

						break;

					}

					// MaterialKernel
					// the vertex: its light evaluation, next direction, and where the bounce and shadow rays start. The shadow
					// ray leaves the hit point, offset off the surface along its normal, which stays zero in fog
					var scatterRec = ${R}();
					var lightEvalColor = vec3f( 0.0 );
					var lightEvalPdf = 0.0;
					var bounceOrigin = position;
					var shadowHitPoint = position;
					var shadowHitNormal = vec3f( 0.0 );
					var shadowStack = medium.stack;
					var keepsScatterPdf = false;
					var emission = vec3f( 0.0 );
					var isTerminated = false;

					// the hit as staged by the wavefront. A fog scatter has no surface
					var hit = ${D}();
					hit.bounce = bounce;

					// without fog the surface branch below is a plain block
					${x("FOG")`
						if ( isFogScatter ) {

							// a fog scatter. The phase function is its own pdf. Out of fog bounces the path ends here
							lightEvalPdf = ${pt}( dot( ray.direction, lightRec.direction ), medium.anisotropy );
							lightEvalColor = vec3f( lightEvalPdf );
							scatterRec.direction = ${mt}( ray.direction, medium.anisotropy, ${F}( ${lt} ) );
							scatterRec.pdf = ${pt}( dot( ray.direction, scatterRec.direction ), medium.anisotropy );
							scatterRec.color = vec3f( scatterRec.pdf );
							isTerminated = fogBounces >= maxFogBounces;
							isFullyTransmissive = false;
							fogBounces ++;

						} else
					`} {

						hit.barycoord = hitResult.barycoord;
						hit.objectIndex = i32( hitResult.objectIndex );
						hit.normal = hitResult.normal;
						hit.side = hitResult.side;
						hit.indices = hitResult.indices.xyz;
						hit.dist = hitResult.dist;

						// whole structs, not pointer aliases, which Safari fails to compile
						let objectInfo = ${p}[ hit.objectIndex ];
						let materialInfo = ${f}[ objectInfo.materialIndex ];

						var vertexData = ${i}( hit.barycoord, hit.indices, objectInfo.attributesOffset );
						vertexData.normal = normalize( transpose( objectInfo.inverseMatrixWorld ) * vec4f( vertexData.normal.xyz, 0.0 ) );
						vertexData.tangent = vec4f( ( objectInfo.matrixWorld * vec4f( vertexData.tangent.xyz, 0.0 ) ).xyz, vertexData.tangent.w );
						vertexData.position = ( objectInfo.matrixWorld * vec4f( vertexData.position, 1.0 ) ).xyz;

						let view = - ray.direction;

						// blur glossy surfaces after low pdf bounces, Cycles' filter glossy
						let blurRoughness = sqrt( clamp( 1.0 - filterGlossy * minPdf, 0.0, 1.0 ) ) * 0.5;

						var surface = ${s}( materialInfo, objectInfo.color, vertexData, hit, view, blurRoughness );
						let materialMedium = ${c}( objectInfo.materialIndex );

						// a matte surface hit by the camera renders transparent. Lights passed stay, added after the loop
						let isMatte = ${m}( surface ) && hit.bounce == 0u;
						if ( isMatte ) {

							resultColor = vec4f( 0.0 );
							break;

						}

						// pass through partially transparent surfaces by chance, and fog boundaries always, advancing the
						// alpha depth but not the bounce
						let passesThrough = ${x("FOG")`materialMedium.fogVolume ||`} ${re}( ${Xr} ) > surface.opacity;
						if ( passesThrough ) {

							// out of transparent bounces
							if ( alphaDepth >= maxTransparentBounces ) {

								break;

							}

							${x("FOG")`
								if ( materialMedium.fogVolume ) {

									var stack = medium.stack;
									if ( hit.side > 0.0 ) {

										${Me}( &stack, objectInfo.materialIndex );

									} else {

										${qe}( &stack, objectInfo.materialIndex );

									}

									medium = ${fe}( stack );

								}
							`}

							// restart the traversal past the surface. The ray keeps its origin
							traceOrigin = ${Te}( vertexData.position.xyz, ray.direction, hit.normal );
							maxDist = max( maxDist - hit.dist, 0.0 );
							rayStart += hit.dist;
							alphaDepth ++;
							${ut}();
							bounce --;
							continue;

						}

						// dispersion, with the hero wavelength's weight applied at the first dispersive hit
						${x("TRANSMISSION")`
							let wavelength = abs( dispersionWavelength );
							if ( ${d}( &surface, wavelength ) && dispersionWavelength < 0.0 ) {

								dispersionWavelength = wavelength;
								throughputColor *= ${Ia}( wavelength );

							}
						`}

						// emission, gathered below
						emission = surface.emission * emissionWeight;

						// the previous vertex's light sample already passed a surface hidden from shadow rays, so this one
						// skips lights behind it. Camera rays have no previous light sample
						let isShadowHidden = isMISWeighted && objectInfo.visibleToShadowRays == 0u;
						if ( isShadowHidden && dot( lightRec.direction, hit.normal ) < 0.0 ) {

							lightRec.pdf = 0.0;

						}

						// evaluate the bsdf toward the light. The pdf is 0 without NEE
						if ( lightRec.pdf > 0.0 ) {

							let evalRec = ${u}( hit, surface, view, lightRec.direction );
							lightEvalColor = evalRec.color;
							lightEvalPdf = evalRec.pdf;
							shadowHitPoint = vertexData.position.xyz;
							shadowHitNormal = hit.normal;
							shadowStack = ${da}(
								medium.stack, objectInfo.materialIndex, hit.side, ! materialMedium.volume,
								ray.direction, lightRec.direction, hit.normal,
							);

						}

						// sample the next bounce direction
						scatterRec = ${o}( hit, surface, view );

						// the denoiser's albedo and normal, from the first scatter
						if ( ! auxFound ) {

							auxFound = ${h}( surface, scatterRec );
							auxAlbedo = saturate( throughputColor * surface.color );
							auxNormal = surface.normal;

						}

						isTerminated = all( scatterRec.color == vec3f( 0.0 ) ) || ${ht}( scatterRec );
						isFullyTransmissive = isFullyTransmissive && scatterRec.isTransmissive;

						// transmitting through a surface hidden from shadow rays keeps the previous vertex's pdf for MIS, like
						// an alpha pass through
						keepsScatterPdf = isShadowHidden && scatterRec.isTransmissive;

						// track the smallest pdf seen along the path for the glossy filter
						minPdf = min( minPdf, scatterRec.pdf );

						// refracting through a volume's surface enters or exits it
						if ( scatterRec.isTransmissive && materialMedium.volume ) {

							var stack = medium.stack;
							if ( hit.side > 0.0 ) {

								${Me}( &stack, objectInfo.materialIndex );

							} else {

								${qe}( &stack, objectInfo.materialIndex );

							}

							// a subsurface volume isn't on the stack, refracting into one starts a walk through it
							medium = ${fe}( stack );
							if ( hit.side > 0.0 && ${Jt}( objectInfo.materialIndex ) ) {

								medium = ${ca}( objectInfo.materialIndex );
								medium.stack = stack;

							}

						}

						bounceOrigin = ${Te}( vertexData.position.xyz, scatterRec.direction, hit.normal );

					}

					// finished paths skip the bounce but still gather the vertex's light below
					let newBounce = hit.bounce + 1u;
					isTerminated = isTerminated || newBounce >= maxBounces;

					// Russian roulette from the second vertex on, as in Cycles' path_state_continuation_probability
					if ( ! isTerminated && hit.bounce >= 1u ) {

						let rrThroughput = throughputColor * scatterRec.color / scatterRec.pdf;
						let rrProb = saturate( sqrt( max( max( rrThroughput.r, rrThroughput.g ), rrThroughput.b ) ) );
						isTerminated = rrProb <= 0.0 || ${re}( ${Kr} ) > rrProb;
						if ( ! isTerminated ) {

							// fold the survival boost into the scatter color
							scatterRec.color /= rrProb;

						}

					}

					// LogicKernel, resolving the vertex on its next pass
					// the vertex's light sample and emission, with the pre-scatter throughput, clamped at the segment's depth
					if ( lightRec.pdf > 0.0 ) {

						let directLight = ${ze}( lightRec, lightEvalColor, lightEvalPdf, shadowHitPoint, shadowHitNormal, shadowStack, throughputColor, bounce, maxBounces );
						resultColor += vec4f( directLight, 0.0 );

					}

					resultColor += vec4f( ${E}( throughputColor * emission, bounce ), 0.0 );

					if ( isTerminated ) {

						break;

					}

					// apply the scatter across the next segment
					throughputColor *= scatterRec.color / scatterRec.pdf;
					scatterPdf = select( scatterRec.pdf, scatterPdf, keepsScatterPdf );
					mediumScattered = false;
					if ( all( throughputColor == vec3f( 0.0 ) ) ) {

						break;

					}

					// MaterialKernel
					// the next segment starts at the bounce origin
					ray.origin = bounceOrigin;
					ray.direction = scatterRec.direction;
					rayStart = 0.0;
					maxDist = 0.0;
					traceOrigin = ray.origin;

					${ut}();

				}

				// visible lights are opaque against a transparent background
				resultColor += vec4f( lightHitColor, 0.0 );
				if ( cameraHitLight ) {

					resultColor.a = 1.0;

				}

				let nextSampleCount = sampleCount + 1;
				// store the color rows top down to match a rasterized render target
				let colorIndex = vec2u( indexUV.x, targetDimensions.y - 1u - indexUV.y );

				// the color is updated in place
				let prevColor = ${st}( ${e.outputTarget}, colorIndex );
				let blendedColor = ${ea}( prevColor, resultColor, 1.0 / f32( nextSampleCount ) );
				textureStore( ${e.sampleCountTarget}, indexUV, vec4( ${Ne}u | nextSampleCount ) );
				${Ut}( ${e.outputTarget}, colorIndex, blendedColor );

				// the auxiliary images are blended the same way, in the same row order
				if ( accumulateAux != 0u ) {

					var auxPacked: vec3u;
					for ( var layer = 0u; layer < ${L}u; layer ++ ) {

						auxPacked[ layer ] = textureLoad( ${e.auxTarget}, colorIndex, layer ).r;

					}

					auxPacked = ${kr}( auxPacked, auxAlbedo, auxNormal, 1.0 / f32( nextSampleCount ) );
					for ( var layer = 0u; layer < ${L}u; layer ++ ) {

						textureStore( ${e.auxTarget}, colorIndex, layer, vec4u( auxPacked[ layer ] ) );

					}

				}

			}`;super(Nr(e)),this.defineUniformAccessors(e)}};import*as ys from"three/webgpu";import{StorageBufferAttribute as Th,TimestampQuery as wh}from"three/webgpu";import{uniform as ul}from"three/tsl";import{StorageTexture as fh}from"three/webgpu";import{textureStore as mh,globalId as ph}from"three/tsl";import{wgslTagFn as gh}from"three-mesh-bvh/webgpu";var It=class extends v{constructor(){let e={globalId:ph,outputTarget:mh(new fh(1,1)).toWriteOnly()},t=()=>e.outputTarget.value.isArrayTexture?"globalId.xy, globalId.z":"globalId.xy",r=gh`
			fn compute( globalId: vec3u ) -> void {

				textureStore( ${e.outputTarget}, ${t}, vec4( 0, 0, 0, 0 ) );

			}
		`;super(r(e)),this.defineUniformAccessors({target:e.outputTarget})}};import{StorageBufferAttribute as Jn,StorageTexture as xh,StructTypeNode as vh}from"three/webgpu";import{storage as el,textureStore as yh,globalId as bh,uniform as Sh}from"three/tsl";import{wgslTagFn as tl}from"three-mesh-bvh/webgpu";var rl=0,al=1,il=2,sl=3,ol=4,nl=5,vs=6,ll=4294967296,cl=new vh({minSamples:{type:"uint",atomic:!0},maxSamples:{type:"uint",atomic:!0},totalLo:{type:"uint",atomic:!0},totalHi:{type:"uint",atomic:!0},pixelCount:{type:"uint",atomic:!0},finishedCount:{type:"uint",atomic:!0}},"SampleCounters"),Na=class extends v{constructor(){let e={counters:el(new Jn(1,1),cl)},t=tl`
			fn compute() -> void {

				atomicStore( &${e.counters}[ 0 ].minSamples, 0xFFFFFFFFu );
				atomicStore( &${e.counters}[ 0 ].maxSamples, 0u );
				atomicStore( &${e.counters}[ 0 ].totalLo, 0u );
				atomicStore( &${e.counters}[ 0 ].totalHi, 0u );
				atomicStore( &${e.counters}[ 0 ].pixelCount, 0u );
				atomicStore( &${e.counters}[ 0 ].finishedCount, 0u );

			}
		`;super(t(e)),this.defineUniformAccessors(e)}},Aa=class extends v{constructor(){let e={globalId:bh,maxSamples:Sh(0,"uint"),counters:el(new Jn(1,1),cl),sampleCountTarget:yh(new xh(1,1)).toReadOnly()},t=tl`
			fn compute( globalId: vec3u, maxSamples: u32 ) -> void {

				let targetDimensions = textureDimensions( ${e.sampleCountTarget} );
				if ( globalId.x >= targetDimensions.x || globalId.y >= targetDimensions.y ) {

					return;

				}

				// pixels without a camera ray aren't part of the image, so skip rather than count zero
				let combinedField = textureLoad( ${e.sampleCountTarget}, globalId.xy ).r;
				if ( ( combinedField & ${Ne}u ) == 0u ) {

					return;

				}

				let samples = combinedField & ${j}u;

				atomicMin( &${e.counters}[ 0 ].minSamples, samples );
				atomicMax( &${e.counters}[ 0 ].maxSamples, samples );
				atomicAdd( &${e.counters}[ 0 ].pixelCount, 1u );

				if ( maxSamples != 0u && samples >= maxSamples ) {

					atomicAdd( &${e.counters}[ 0 ].finishedCount, 1u );

				}

				// the sum overflowed if it came out smaller than the value already there, so carry
				// the wrap into "totalHi"
				let previousTotal = atomicAdd( &${e.counters}[ 0 ].totalLo, samples );
				if ( previousTotal + samples < previousTotal ) {

					atomicAdd( &${e.counters}[ 0 ].totalHi, 1u );

				}

			}
		`;super(t(e)),this.defineUniformAccessors(e)}};var Ih=0,dl=1,_t=class{constructor(e){this.renderer=e,this.maxBounces=15,this.frameBudget=25e4,this.maxTransparentBounces=15,this.maxSubsurfaceBounces=256,this.maxFogBounces=0,this.lowResMode=!1,this.stableNoise=!0,this.cameraInVolume=!0,this.clampDirect=ul(0),this.clampIndirect=ul(10),this.maxSamples=0,this.compiling=!1,this.timing={count:0,frameTime:0,frameBudget:0,frameWork:0},this._renderTask=null,this._compileState=new WeakMap,this._timestampUIDs=null,this._timingFrame=!1,this.gpuTimer=ys.GPUTimer?new ys.GPUTimer(e):null,this.outputTarget=ee("Output"),this.sampleCountTarget=X("Sample Count"),this.sampleCountClearKernel=new It().setWorkgroupSize(8,8,1),this.outputTargetClearKernel=new It().setWorkgroupSize(8,8,1),this.auxTargetClearKernel=new It().setWorkgroupSize(8,8,1),this.auxTarget=null,this._auxPlaceholder=te(),this.sampleCountersStorage=new Th(new Uint32Array(vs),vs),this.sampleCountersStorage.name="Sample Counters",this.primeSampleCountersKernel=new Na().setWorkgroupSize(1,1,1),this.tallySampleCountsKernel=new Aa().setWorkgroupSize(8,8,1),this._samplesPromise=null}setAccumulateAux(e){if(!!this.auxTarget!==e){if(this.auxTarget?.dispose(),this.auxTarget=null,e){let{width:t,height:r}=this.outputTarget;this.auxTarget=te("Auxiliary Images"),this.auxTarget.setSize(t,r,L)}this.reset()}}setRandom(e){}setBVHData(e){}setTextures(e){}setShadingModel(e){}setCameraUniforms(e){}setFilterGlossy(e){}setClamping(e,t){this.clampDirect.value=e,this.clampIndirect.value=t,this.reset()}setLightsInfo(e){}setBackgroundInfo(e){}compileKernels(e){let{renderer:t,_compileState:r}=this;if(!t.compileComputeAsync||this._renderTask)return;let a=e.map(s=>s.kernel),i=a.filter(s=>!r.has(s));this.compiling&&i.length>0&&(i.forEach(s=>r.set(s,Ih)),t.compileComputeAsync(i).catch(()=>{}).finally(()=>{i.forEach(s=>r.set(s,dl))})),this.compiling=a.some(s=>r.get(s)!==dl)}rebuild(){this._renderTask=null}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t);let{width:r,height:a}=this.outputTarget;return r===e&&a===t?!1:(this.outputTarget.dispose(),this.sampleCountTarget.dispose(),this.outputTarget=this.outputTarget.clone(),this.sampleCountTarget=this.sampleCountTarget.clone(),this.outputTarget.setSize(e,t,this.outputTarget.depth),this.sampleCountTarget.setSize(e,t),this.auxTarget?.setSize(e,t,L),this.reset(),!0)}getSize(e){let{width:t,height:r}=this.outputTarget;return e.x=t,e.y=r,e}getPreviewPixelBudget(){return this.frameBudget}update(){let{renderer:e}=this;if(!e.initialized)return;this._renderTask||(this._renderTask=this.createRenderTask());let{gpuTimer:t}=this,r=this.canMeasureFrameTime()&&!this._timingFrame;this._timestampUIDs=r?[]:null,r&&t&&t.begin();let a=this._renderTask.next().value,i=r&&t?t.end():null;if(r&&this._timestampUIDs.length>0){let s=t?i.then(n=>n?n.delta:null):this._readTimestamps(this._timestampUIDs);this._measureFrameTime(s,a)}this._timestampUIDs=null}canMeasureFrameTime(){let{renderer:e}=this;return this.gpuTimer?e.hasFeature("timestamp-query"):e.backend.trackTimestamp}dispatch(e,t){let{renderer:r}=this;r.compute(e.kernel,t),this._timestampUIDs?.push(r.backend.getTimestampUID(e.kernel))}async _measureFrameTime(e,t){let{timing:r,frameBudget:a}=this;this._timingFrame=!0;let i=await e;this._timingFrame=!1,i!==null&&(r.frameTime=i,r.frameBudget=a,r.frameWork=t,r.count++)}async _readTimestamps(e){let{renderer:t}=this,{backend:r}=t;return await t.resolveTimestampsAsync(wh.COMPUTE),e.every(a=>r.hasTimestampQuery(a))?e.reduce((a,i)=>a+r.getTimestamp(i),0):null}*createRenderTask(){}getSampleCountsAsync(){if(this._samplesPromise===null){let e=this._measureSampleCounts().finally(()=>{this._samplesPromise===e&&(this._samplesPromise=null)});this._samplesPromise=e}return this._samplesPromise}async _measureSampleCounts(){let{renderer:e,sampleCountTarget:t,sampleCountersStorage:r,primeSampleCountersKernel:a,tallySampleCountsKernel:i}=this;if(!e.initialized||this.lowResMode)return{min:0,max:0,avg:0,finished:0,unfinishedPixels:1/0};a.counters=r,e.compute(a.kernel,[1,1,1]),i.counters=r,i.sampleCountTarget=t,i.maxSamples=this.maxSamples,e.compute(i.kernel,i.getDispatchSize(t.width,t.height));let s=await e.getArrayBufferAsync(r),n=new Uint32Array(s),o=n[ol];if(o===0)return{min:0,max:0,avg:0,finished:0,unfinishedPixels:1/0};let u=n[sl]*ll+n[il],c=n[nl];return{min:n[rl],max:n[al],avg:u/o,finished:c/o,unfinishedPixels:o-c}}reset(){let{renderer:e,outputTargetClearKernel:t,sampleCountClearKernel:r,outputTarget:a,sampleCountTarget:i}=this;if(!e.initialized)return;let{width:s,height:n,depth:o}=a,u=t.getDispatchSize(s,n);if(t.target=a,e.compute(t.kernel,t.getDispatchSize(s,n,o)),r.target=i,e.compute(r.kernel,u),this.auxTarget){let{auxTargetClearKernel:c}=this;c.target=this.auxTarget,e.compute(c.kernel,c.getDispatchSize(s,n,L))}this._renderTask=null,this._samplesPromise=null}dispose(){this.outputTarget.dispose(),this.sampleCountTarget.dispose(),this.sampleCountClearKernel.dispose(),this.outputTargetClearKernel.dispose(),this.auxTargetClearKernel.dispose(),this.auxTarget?.dispose(),this._auxPlaceholder.dispose(),this.sampleCountersStorage.dispose(),this.primeSampleCountersKernel.dispose(),this.tallySampleCountsKernel.dispose(),this._renderTask=null}};var oe=new hl,Pa=class extends _t{constructor(e){super(e),this.kernel=new Ma().setWorkgroupSize(8,8,1),this.kernel.context.clampDirect=this.clampDirect,this.kernel.context.clampIndirect=this.clampIndirect}setBVHData(e){this.kernel.context.bvhData=e,this.rebuild()}rebuild(){super.rebuild(),this.kernel.needsUpdate=!0,this.reset()}setRandom(e){this.kernel.context.random=e,this.rebuild()}setShadingModel(e){this.kernel.context.shadingModel=e,this.rebuild()}setCameraUniforms(e){this.kernel.context.camera=e,this.rebuild()}setFilterGlossy(e){this.kernel.filterGlossy=e===0?ya:1/e,this.reset()}setLightsInfo(e){this.kernel.lightsInfo=e,this.kernel.envInfo=e.envInfo,this.rebuild()}setMultipleImportanceSampling(e){this.kernel.misEnabled=e?1:0,this.reset()}setBackgroundInfo(e){this.kernel.backgroundInfo=e,this.rebuild()}setTransmissiveBackground(e){this.kernel.transmissiveBackground=e,this.reset()}compileKernels(){super.compileKernels([this.kernel])}*createRenderTask(){let{kernel:e,maxBounces:t,maxTransparentBounces:r,maxSubsurfaceBounces:a,maxFogBounces:i,cameraInVolume:s,outputTarget:n,sampleCountTarget:o,lowResMode:u}=this,c=new hl;e.outputTarget=n,e.sampleCountTarget=o,e.maxBounces=t,e.maxTransparentBounces=r,e.maxSubsurfaceBounces=a,e.maxFogBounces=i,e.cameraInVolume=Number(s),e.globalSeed=this.stableNoise?0:e.globalSeed+1;let d=0,h=0,m=0;for(;;){if(e.maxSamples=this.maxSamples,e.auxTarget=this.auxTarget??this._auxPlaceholder,e.accumulateAux=this.auxTarget?1:0,this.maxSamples!==0&&d>=this.maxSamples){yield m,h=0,m=0;continue}this.getSize(oe);let f=Math.sqrt(this.frameBudget),p=u||oe.x*oe.y<=this.frameBudget;c.x=p?1:Math.ceil(oe.x/f),c.y=p?1:Math.ceil(oe.y/f);let g=e.tileSize;this.getSize(g).divide(c).ceil(),c.x=Math.ceil(oe.x/g.x),c.y=Math.ceil(oe.y/g.y);let y=c.x*c.y,S=e.getDispatchSize(g.x,g.y),I=1;y===1&&!u&&(I=Math.max(1,Math.floor(this.frameBudget/(oe.x*oe.y))));for(let T=0;T<c.x;T++)for(let _=0;_<c.y;_++){e.offset.set(T,_).multiply(g),this.dispatch(e,S);let $=Math.min(g.x,oe.x-e.offset.x),M=Math.min(g.y,oe.y-e.offset.y);m+=$*M,h++,h>=I&&(yield m,h=0,m=0)}d++}}dispose(){super.dispose(),this.kernel.dispose()}};import{StorageBufferAttribute as ne,Vector2 as Rf}from"three/webgpu";import{Vector2 as $h}from"three";import{StorageBufferAttribute as bs}from"three/webgpu";import{uniform as ml,storage as Ss,globalId as Rh}from"three/tsl";import{wgslTagFn as Dh}from"three-mesh-bvh/webgpu";import{StructTypeNode as cr}from"three/webgpu";var fl={throughputColor:"vec3f",sampleIndex:"uint",resultColor:"vec4f",emission:"vec3f",scatterPdf:"float",scatterColor:"vec3f",minPdf:"float",origin:"vec3f",isFullyTransmissive:"uint",direction:"vec3f",pixelIndex:"uint",lightDirection:"vec3f",lightPdf:"float",lightEmission:"vec3f",lightDist:"float",lightEvalColor:"vec3f",lightEvalPdf:"float",rayIntersectionIndex:"int",shadowRayIntersectionIndex:"int",lightType:"int",misPdf:"float",alphaDepth:"uint",rayStart:"float",maxDist:"float",dispersionWavelength:"float",auxAlbedo:"uint",auxNormal:"uint",subsurfaceBounces:"uint",fogBounces:"uint",walkPending:"uint",mediumScattered:"uint",fogScatter:"uint",cameraHitLight:"uint",scatterDist:"float",emissionWeight:"float"},w=new xt({hit:D.name,...fl,medium:B.name},"RayData",[D,B]),_h=new cr(fl).getLength();w.getLength=()=>D.getLength()+_h+B.getLength();var H=new cr({origin:"vec3f",pixelIndex:"uint",direction:"vec3f",rngIndex:"uint",sampleIndex:"uint",maxDist:"float",_alignment0:"uint",_alignment1:"uint",mediumDepth:"vec3f"},"TraceQueuedRay"),Ae=new cr({barycoord:"vec3f",objectIndex:"int",position:"vec3f",dist:"float",normal:"vec3f",side:"float",indices:"vec4u"},"TraceResult"),$t=new cr({transmittance:"vec3f",objectIndex:"int",skippedOcclusion:"float"},"ShadowTraceResult"),me=0,Rt=1,Ea=2,Dt=0,Ze=1,Z=new cr({frontCount:{type:"uint",atomic:!0},backCount:{type:"uint",atomic:!0},frontCursor:{type:"uint",atomic:!0},backCursor:{type:"uint",atomic:!0},minSamples:{type:"uint",atomic:!0},maxSamples:{type:"uint",atomic:!0},sampleCountMidpoint:{type:"uint",atomic:!0}},"PixelQueueInfo"),$e=4294967295;var La=class extends v{constructor(){let e={rayDataStorage:Ss(new bs(1,1),w),pixelQueue:Ss(new bs(1,1),"uint"),pixelQueueInfo:Ss(new bs(1,1),Z),targetDimensions:ml(new $h),frameBudget:ml(0,"uint"),globalId:Rh},t=Dh`
			fn compute( targetDimensions: vec2u, frameBudget: u32, globalId: vec3u ) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let pixelQueue = &${e.pixelQueue};

				if ( globalId.x >= targetDimensions.x || globalId.y >= targetDimensions.y ) {

					return;

				}

				let rayCount = min( frameBudget, arrayLength( rayDataStorage ) );
				let pixelIndex = globalId.x + globalId.y * targetDimensions.x;
				if ( pixelIndex < rayCount ) {

					rayDataStorage[ pixelIndex ].pixelIndex = ${$e}u;
					rayDataStorage[ pixelIndex ].resultColor = vec4f( 0.0 );
					rayDataStorage[ pixelIndex ].throughputColor = vec3f( 0.0 );
					rayDataStorage[ pixelIndex ].hit.objectIndex = - 1;
					rayDataStorage[ pixelIndex ].alphaDepth = 0u;
					rayDataStorage[ pixelIndex ].rayIntersectionIndex = - 1;
					rayDataStorage[ pixelIndex ].shadowRayIntersectionIndex = - 1;

				}

				let queueIndex = atomicAdd( &${e.pixelQueueInfo}[ 0 ].frontCount, 1u );
				pixelQueue[ queueIndex ] = ( globalId.x << 16 ) | globalId.y;

			}
		`;super(t(e)),this.defineUniformAccessors(e)}};import{StorageBufferAttribute as Ts}from"three/webgpu";import{uniform as Je,storage as ws,textureStore as Is,globalId as Fh}from"three/tsl";import{proxy as ur,proxyFn as dr,wgslTagFn as Ch}from"three-mesh-bvh/webgpu";var ka=class extends v{constructor(){let e={envInfo:{value:null},backgroundInfo:{value:null},lightsInfo:{value:null},outputTarget:Is(ee()).toReadWrite(),sampleCountTarget:Is(X()).toReadWrite(),auxTarget:Is(te()).toReadWrite(),globalSeed:Je(0,"uint"),misEnabled:Je(1,"uint"),rayCount:Je(0,"uint"),maxBounces:Je(5,"uint"),transmissiveBackground:Je(Tt),accumulateAux:Je(0,"uint"),lowResMode:Je(0,"uint"),rayDataStorage:ws(new Ts(1,1),w),rayIntersectionsStorage:ws(new Ts(1,1),Ae),shadowRayIntersectionsStorage:ws(new Ts(1,1),$t),globalId:Fh},t=ur("envInfo.value.getTotalSum",e),r=ur("envInfo.value.intensityNode",e),a=ur("envInfo.value.sampleColor",e),i=ur("envInfo.value.getDirPdf",e),s=ur("backgroundInfo.value.sampleColor",e),n=dr("lightsInfo.value.getDirectLight",e),o=dr("lightsInfo.value.getLightHits",e),u=dr("lightsInfo.value.getEnvironmentPdf",e),c=dr("lightsInfo.value.getEmissiveHitWeight",e),d=dr("lightsInfo.value.sampleLight",e),h=Ch`

			fn compute(
				// settings
				globalSeed: u32,
				misEnabled: u32,
				rayCount: u32,
				maxBounces: u32,
				transmissiveBackground: u32,
				accumulateAux: u32,
				lowResMode: u32,

				globalId: vec3u
			) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let rayIntersectionsStorage = &${e.rayIntersectionsStorage};
				let shadowRayIntersectionsStorage = &${e.shadowRayIntersectionsStorage};

				// bound by "rayCount" rather than the pool length. See MaterialKernel
				let index = globalId.x;
				if ( index >= rayCount ) {

					return;

				}

				// skip slots that have never spawned a ray
				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let input = ${e.rayDataStorage}[ index ];
				if ( input.rayIntersectionIndex < 0 ) {

					return;

				}

				let indexUV = vec2u( input.pixelIndex >> 16, input.pixelIndex & 0xFFFF );
				${A}( globalSeed, indexUV, input.sampleIndex, input.hit.bounce + input.alphaDepth + input.subsurfaceBounces );

				var resultColor = input.resultColor;
				var throughputColor = input.throughputColor;

				// added last, since a camera ray miss overwrites the pixel with the background
				var lightHitColor = vec3f( 0.0 );
				var cameraHitLight = input.cameraHitLight != 0u;

				// resolve the previous surface's NEE shadow ray (pre-scatter throughput). The index
				// is negative when no shadow ray was enqueued last frame
				if ( input.shadowRayIntersectionIndex >= 0 && input.lightPdf > 0.0 ) {

					let shadowHit = ${e.shadowRayIntersectionsStorage}[ u32( input.shadowRayIntersectionIndex ) ];
					let occluded = shadowHit.objectIndex >= 0;
					if ( ! occluded ) {

						let directLight = ${n}(
							input.lightPdf, input.lightEmission, input.lightType, input.lightEvalColor, input.lightEvalPdf,
							shadowHit.transmittance, shadowHit.skippedOcclusion, throughputColor, input.hit.bounce, maxBounces,
						);
						resultColor += vec4f( directLight, 0.0 );

					}

				}

				// emission gathered at the previous surface (pre-scatter throughput). Found light clamps
				// at the depth of the segment that found it, as in Cycles, so one less than the current
				let emission = ${E}( throughputColor * input.emission, max( input.hit.bounce, 1u ) - 1u );
				resultColor += vec4f( emission, 0.0 );

				// reconstruct the scatter record staged by MaterialKernel
				var scatterRec: ${R};
				scatterRec.color = input.scatterColor;
				scatterRec.pdf = input.scatterPdf;

				// the bounce limit, russian roulette, and terminating scatter checks all ran in
				// MaterialKernel, which stages a zeroed pdf and skips the bounce trace when they fire
				var isTerminated = all( throughputColor == vec3f( 0.0 ) ) || input.hit.bounce >= maxBounces || ${ht}( scatterRec );

				// apply the scatter across the traced segment, including the weight of a medium walk
				if ( ! isTerminated ) {

					throughputColor *= scatterRec.color / scatterRec.pdf;

				}

				let isWalking = ! isTerminated && input.walkPending != 0u;
				if ( isWalking ) {

					// the walk hasn't reached a surface yet, so there's no hit to stage. Clear what was
					// resolved and let SubsurfaceKernel accumulate the walk's weight
					rayDataStorage[ index ].emission = vec3f( 0.0 );
					rayDataStorage[ index ].lightPdf = 0.0;
					rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
					rayDataStorage[ index ].scatterColor = vec3f( 1.0 );
					rayDataStorage[ index ].scatterPdf = 1.0;

				} else if ( ! isTerminated ) {

					let hitResult = ${e.rayIntersectionsStorage}[ u32( input.rayIntersectionIndex ) ];
					let didHitSurface = hitResult.objectIndex >= 0;
					let surfaceDist = select( ${Y}, hitResult.dist, didHitSurface );

					// the segment's medium weight. In fog it scatters at its sampled distance unless a surface is nearer, a
					// vertex staged like a surface hit
					throughputColor *= ${ma}( input.medium, throughputColor, input.scatterDist, surfaceDist );
					var segmentDist = surfaceDist;
					var didHit = didHitSurface;
					${x("FOG")`
						let isFogScatter = input.scatterDist > 0.0 && input.scatterDist < surfaceDist;
						segmentDist = select( surfaceDist, input.scatterDist, isFogScatter );
						didHit = didHitSurface || isFogScatter;
					`}

					// MIS weights against the light sampling at the vertex this segment left. Camera segments have none,
					// and neither do scatter events in a subsurface walk
					let isMISWeighted = misEnabled != 0u && input.hit.bounce > 0u && input.mediumScattered == 0u;

					// forward hits on area lights along the traced segment, which starts "rayStart" along the ray
					let segmentLightHits = ${o}( input.origin, input.direction, input.rayStart, input.rayStart + segmentDist, throughputColor, input.misPdf, isMISWeighted, input.hit.bounce );
					lightHitColor += segmentLightHits.rgb;
					cameraHitLight = cameraHitLight || ( input.hit.bounce == 0u && segmentLightHits.a > 0.0 );

					if ( didHit ) {

						// stage the hit for MaterialKernel
						rayDataStorage[ index ].hit.barycoord = hitResult.barycoord;
						rayDataStorage[ index ].hit.normal = hitResult.normal;
						rayDataStorage[ index ].hit.side = hitResult.side;
						rayDataStorage[ index ].hit.indices = hitResult.indices.xyz;
						rayDataStorage[ index ].hit.dist = hitResult.dist;
						${x("FOG")`
							rayDataStorage[ index ].fogScatter = select( 0u, 1u, isFogScatter );
						`}

						// a fog scatter has no object, and is staged at "origin". Any non-negative index keeps the slot from
						// being respawned, and MaterialKernel handles the scatter before reading the object
						var position = hitResult.position;
						rayDataStorage[ index ].hit.objectIndex = max( hitResult.objectIndex, 0 );
						${x("FOG")`
							if ( isFogScatter ) {

								position = input.origin + input.direction * ( input.rayStart + input.scatterDist );
								rayDataStorage[ index ].origin = position;

							}
						`}

						// the MIS weight of the hit's emission against sampling it as a light from the previous vertex
						var emissionWeight = 1.0;
						if ( isMISWeighted && didHitSurface ) {

							emissionWeight = ${c}( input.origin, position, hitResult.normal, u32( hitResult.objectIndex ), hitResult.indices.w, input.misPdf );

						}

						rayDataStorage[ index ].emissionWeight = emissionWeight;

						// next event estimation: choose one light or the environment by its estimated
						// contribution. MaterialKernel evaluates the bsdf, or the phase function at a scatter
						// event in fog, and enqueues the shadow ray
						var lightPdf = 0.0;
						if ( misEnabled != 0u ) {

							let lightRec = ${d}( position, ${Yr}( ${jr} ) );
							if ( lightRec.pdf > 0.0 ) {

								lightPdf = lightRec.pdf;
								rayDataStorage[ index ].lightDirection = lightRec.direction;
								rayDataStorage[ index ].lightEmission = lightRec.emission;
								rayDataStorage[ index ].lightDist = lightRec.dist;
								rayDataStorage[ index ].lightType = lightRec.lightType;

							}

						}

						rayDataStorage[ index ].lightPdf = lightPdf;

					} else {

						// the segment escaped the scene: gather the environment for opaque paths, or
						// the background for camera segments and fully transmissive paths
						if ( input.hit.bounce > 0u && input.isFullyTransmissive == 0u ) {

							var misWeight = 1.0;
							if ( isMISWeighted ) {

								// weighted against the light sampling choosing the environment
								let envPdf = ${u}( input.origin, input.direction );
								misWeight = select( 1.0, ${he}( input.misPdf, envPdf ), envPdf > 0.0 );

							}

							let environment = ${a}( input.direction ).rgb * throughputColor * misWeight;
							let environmentLight = ${E}( environment, input.hit.bounce );
							resultColor += vec4f( environmentLight, 0.0 );

						} else {

							// hit the background
							// support multiple transparent background blending techniques
							let rng = ${F}( ${Gr} );
							let bg = ${s}( input.direction, rng );
							if ( input.hit.bounce == 0u ) {

								// sample the background directly if this is the primary ray
								let background = ${E}( bg.a * bg.rgb, input.hit.bounce );
								resultColor = vec4f( background, bg.a );

							} else {

								// transmissive ray handling
								let env = ${a}( input.direction );
								let avg = saturate( dot( throughputColor, vec3f( 1.0 / 3.0 ) ) );
								let transparency = ( 1.0 - bg.a ) * avg;

								var misWeight = 1.0;
								if ( misEnabled != 0u && ${t}() > 0.0 && ${r} > 0.0 ) {

									let envPdf = ${i}( input.direction );
									misWeight = ${he}( input.misPdf, envPdf );

								}

								if ( transmissiveBackground == ${Fa}u ) {

									// display the env map through transmissive surfaces
									let background = ${E}( env.rgb * throughputColor * misWeight, input.hit.bounce );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0,
									);

								} else if ( transmissiveBackground == ${Ca}u ) {

									// fade the background by the throughput color average
									let background = ${E}( bg.a * bg.rgb * throughputColor * misWeight, input.hit.bounce );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0 - transparency,
									);

								} else {

									// fade the background by the throughput color average, mixing in env lighting
									var light = mix( env.rgb, bg.rgb, bg.a ) * misWeight;
									let background = ${E}( light * throughputColor, input.hit.bounce );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0 - transparency,
									);

								}

							}

						}

						isTerminated = true;

					}

				}

				// visible lights are opaque against a transparent background
				resultColor += vec4f( lightHitColor, 0.0 );
				if ( cameraHitLight ) {

					resultColor.a = 1.0;

				}

				// the color rows are stored top down to match a rasterized render target
				let colorIndex = vec2u( indexUV.x, textureDimensions( ${e.outputTarget} ).y - 1u - indexUV.y );
				let storedSamples = textureLoad( ${e.sampleCountTarget}, indexUV ).r & ${j}u;

				if ( isTerminated ) {

					// blend the finished sample into the output and free the slot for a new camera ray
					// the color is updated in place
					let sampleCount = storedSamples + 1;
					let prevColor = ${st}( ${e.outputTarget}, colorIndex );
					let blendedColor = ${ea}( prevColor, resultColor, 1.0 / f32( sampleCount ) );
					textureStore( ${e.sampleCountTarget}, indexUV, vec4( ${Ne}u | sampleCount ) );
					${Ut}( ${e.outputTarget}, colorIndex, blendedColor );

					// the auxiliary images are blended the same way, in the same row order
					if ( accumulateAux != 0u ) {

						var auxPacked: vec3u;
						for ( var layer = 0u; layer < ${L}u; layer ++ ) {

							auxPacked[ layer ] = textureLoad( ${e.auxTarget}, colorIndex, layer ).r;

						}

						let albedo = unpack4x8unorm( input.auxAlbedo ).rgb;
						let normal = unpack4x8snorm( input.auxNormal ).xyz;
						auxPacked = ${kr}( auxPacked, albedo, normal, 1.0 / f32( sampleCount ) );
						for ( var layer = 0u; layer < ${L}u; layer ++ ) {

							textureStore( ${e.auxTarget}, colorIndex, layer, vec4u( auxPacked[ layer ] ) );

						}

					}

					rayDataStorage[ index ].hit.objectIndex = - 1;
					rayDataStorage[ index ].pixelIndex = ${$e}u;

				} else {

					// the low res preview shows the path so far, which the first sample overwrites
					if ( lowResMode != 0u && storedSamples == 0u ) {

						${Ut}( ${e.outputTarget}, colorIndex, resultColor );

					}

					rayDataStorage[ index ].resultColor = resultColor;
					rayDataStorage[ index ].throughputColor = throughputColor;
					rayDataStorage[ index ].cameraHitLight = select( 0u, 1u, cameraHitLight );

				}

			}
		`;super(h(e)),this.defineUniformAccessors(e)}};import{StorageBufferAttribute as hr}from"three/webgpu";import{uniform as Ft,storage as fr,globalId as Mh}from"three/tsl";import{contextProxy as pl,contextProxyFn as Pe,wgslTagFn as _s,rayStruct as Nh}from"three-mesh-bvh/webgpu";var Ba=class extends v{constructor(){let e={globalSeed:Ft(0,"uint"),rayCount:Ft(0,"uint"),filterGlossy:Ft(1),maxTransparentBounces:Ft(5,"uint"),maxBounces:Ft(5,"uint"),maxFogBounces:Ft(0,"uint"),rayDataStorage:fr(new hr(1,1),w),rayQueue:fr(new hr(1,1),H),shadowRayQueue:fr(new hr(1,1),H),queueCounters:fr(new hr(1,1),"uint").toAtomic(),materialSortIndices:fr(new hr(1,1),"uint").toReadOnly(),globalId:Mh},t=Pe("bvhData.fns.sampleTrianglePoint"),r=Pe("shadingModel.fns.getSurfaceRecord"),a=Pe("shadingModel.fns.bsdfSample"),i=Pe("shadingModel.fns.bsdfEvalPdf"),s=Pe("shadingModel.fns.getMaterialMedium"),n=Pe("shadingModel.fns.applyDispersion"),o=Pe("shadingModel.fns.isAuxSurface"),u=Pe("shadingModel.fns.isMatte"),c=pl("shadingModel.storage.materials"),d=pl("bvhData.storage.objects"),h=_s`
			fn queueShadowRay( input: ${w}, hitPoint: vec3f, hitNormal: vec3f, stack: ${k} ) -> i32 {

				var shadowRay: ${Nh};
				${aa}( hitPoint, hitNormal, input.lightDirection, input.lightDist, &shadowRay );

				var queuedRay: ${H};
				queuedRay.origin = shadowRay.origin;
				queuedRay.direction = shadowRay.direction;
				queuedRay.maxDist = shadowRay.maxDist;
				queuedRay.pixelIndex = input.pixelIndex;
				queuedRay.rngIndex = input.hit.bounce + input.alphaDepth + input.subsurfaceBounces;
				queuedRay.sampleIndex = input.sampleIndex;
				queuedRay.mediumDepth = ${ha}( stack, queuedRay.maxDist );

				let shadowIndex = atomicAdd( &${e.queueCounters}[ ${Rt}u ], 1u );
				${e.shadowRayQueue}[ shadowIndex ] = queuedRay;
				return i32( shadowIndex );

			}
		`,m=_s`
			fn queueRay(
				index: u32, input: ${w}, origin: vec3f, direction: vec3f, rngIndex: u32, maxDist: f32,
				medium: ${B}, throughput: vec3f,
			) -> void {

				let indexUV = vec2u( input.pixelIndex >> 16, input.pixelIndex & 0xFFFF );
				${A}( ${e.globalSeed}, indexUV, input.sampleIndex, rngIndex );
				var scatterDist = 0.0;
				${x("FOG")`
					scatterDist = ${yt}( medium, throughput, ${F}( ${Ce} ) );
				`}

				var queuedRay: ${H};
				queuedRay.origin = origin;
				queuedRay.direction = direction;
				queuedRay.pixelIndex = input.pixelIndex;
				queuedRay.rngIndex = rngIndex;
				queuedRay.sampleIndex = input.sampleIndex;
				queuedRay.maxDist = select( maxDist, select( scatterDist, min( maxDist, scatterDist ), maxDist > 0.0 ), scatterDist > 0.0 );

				let rayIndex = atomicAdd( &${e.queueCounters}[ ${me}u ], 1u );
				${e.rayQueue}[ rayIndex ] = queuedRay;
				${e.rayDataStorage}[ index ].rayIntersectionIndex = i32( rayIndex );
				${e.rayDataStorage}[ index ].scatterDist = scatterDist;

			}
		`,f=_s`

			fn compute(
				globalSeed: u32,
				rayCount: u32,
				filterGlossy: f32,
				maxTransparentBounces: u32,
				maxBounces: u32,
				maxFogBounces: u32,

				globalId: vec3u
			) -> void {

				let rayDataStorage = &${e.rayDataStorage};

				// bound by "rayCount" rather than the pool length. The dispatch rounds up to the
				// workgroup size and those extra slots hold a zeroed pixel index
				var index = globalId.x;
				if ( index >= rayCount ) {

					return;

				}

				${x("MATERIAL_GRAPHS")`
					// read the slots in their sorted order
					index = ${e.materialSortIndices}[ index ];
				`}

				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let input = ${e.rayDataStorage}[ index ];
				if ( input.hit.objectIndex >= 0 && input.walkPending == 0u ) {

					// evaluate the vertex staged by LogicKernel. Paths still walking a medium have none, and
					// CameraRayKernel starts new paths in the free slots
					let indexUV = vec2u( input.pixelIndex >> 16, input.pixelIndex & 0xFFFF );
					${A}( globalSeed, indexUV, input.sampleIndex, input.hit.bounce + input.alphaDepth + input.subsurfaceBounces );

					// the medium the path is in, which the bsdf sample may enter or exit
					var medium = input.medium;
					var throughputColor = input.throughputColor;

					// The vertex's next direction, its evaluation toward the light LogicKernel selected, and where the
					// bounce and shadow rays start. The shadow ray leaves the hit point, offset off the surface along its
					// normal, which stays zero in fog
					var scatterRec: ${R};
					var lightEvalColor = vec3f( 0.0 );
					var lightEvalPdf = 0.0;
					var bounceOrigin = input.origin;
					var shadowHitPoint = input.origin;
					var shadowHitNormal = vec3f( 0.0 );
					var shadowStack = medium.stack;
					var emission = vec3f( 0.0 );
					var minPdf = input.minPdf;
					var isFullyTransmissive = 0u;
					var keepsScatterPdf = false;
					var fogBounces = input.fogBounces;
					var isTerminated = false;

					// without fog the surface branch below is a plain block
					${x("FOG")`
						if ( input.fogScatter != 0u ) {

							// A scatter event in fog, staged at "origin" by LogicKernel. The phase function is its own pdf, so a
							// sample's weight is one. Out of fog bounces the path ends here, keeping the light sampled at it
							lightEvalPdf = ${pt}( dot( input.direction, input.lightDirection ), medium.anisotropy );
							lightEvalColor = vec3f( lightEvalPdf );
							scatterRec.direction = ${mt}( input.direction, medium.anisotropy, ${F}( ${lt} ) );
							scatterRec.pdf = ${pt}( dot( input.direction, scatterRec.direction ), medium.anisotropy );
							scatterRec.color = vec3f( scatterRec.pdf );
							isTerminated = fogBounces >= maxFogBounces;
							fogBounces ++;

						} else
					`} {

						let objectInfo = ${d}[ u32( input.hit.objectIndex ) ];
						let materialInfo = ${c}[ objectInfo.materialIndex ];

						var vertexData = ${t}( input.hit.barycoord, input.hit.indices, objectInfo.attributesOffset );
						vertexData.normal = normalize( transpose( objectInfo.inverseMatrixWorld ) * vec4f( vertexData.normal.xyz, 0.0 ) );
						vertexData.tangent = vec4f( ( objectInfo.matrixWorld * vec4f( vertexData.tangent.xyz, 0.0 ) ).xyz, vertexData.tangent.w );
						vertexData.position = ( objectInfo.matrixWorld * vec4f( vertexData.position, 1.0 ) ).xyz;

						let view = - input.direction;

						// blur glossy surfaces after low-probability bounces to suppress fireflies,
						// from the Cycles "filter glossy" approach in integrator/surface_shader.h
						let blurRoughness = sqrt( clamp( 1.0 - filterGlossy * input.minPdf, 0.0, 1.0 ) ) * 0.5;

						var surface = ${r}( materialInfo, objectInfo.color, vertexData, input.hit, view, blurRoughness );
						let materialMedium = ${s}( objectInfo.materialIndex );

						// a matte surface hit by the camera ray renders as a fully transparent, behind the lights its
						// segment passed, which stay opaque: at this point the result holds only those light hits
						let isMatte = ${u}( surface ) && input.hit.bounce == 0u;
						if ( isMatte ) {

							rayDataStorage[ index ].resultColor = vec4f( input.resultColor.rgb, select( 0.0, 1.0, input.cameraHitLight != 0u ) );
							rayDataStorage[ index ].throughputColor = vec3f( 0.0 );
							rayDataStorage[ index ].emission = vec3f( 0.0 );
							rayDataStorage[ index ].lightPdf = 0.0;
							rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
							return;

						}

						// Stochastically pass through partially transparent surfaces by re-enqueueing
						// the ray at the hit point, advancing the alpha depth but not the bounce count. A
						// fog volume's boundary is always passed, entering or leaving its volume
						let passesThrough = ${x("FOG")`materialMedium.fogVolume ||`} ${re}( ${Xr} ) > surface.opacity;
						if ( passesThrough ) {

							// out of transparent bounces, so stop rather than shading a surface that
							// should be invisible. A zeroed throughput terminates in LogicKernel.
							if ( input.alphaDepth >= maxTransparentBounces ) {

								rayDataStorage[ index ].throughputColor = vec3f( 0.0 );
								rayDataStorage[ index ].emission = vec3f( 0.0 );
								rayDataStorage[ index ].lightPdf = 0.0;
								rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
								return;

							}

							${x("FOG")`
								if ( materialMedium.fogVolume ) {

									var stack = medium.stack;
									if ( input.hit.side > 0.0 ) {

										${Me}( &stack, objectInfo.materialIndex );

									} else {

										${qe}( &stack, objectInfo.materialIndex );

									}

									// a whole struct is written to the buffer, not through the pointer alias, which Safari fails to compile
									medium = ${fe}( stack );
									${e.rayDataStorage}[ index ].medium = medium;

								}
							`}

							let alphaOrigin = ${Te}( vertexData.position.xyz, input.direction, input.hit.normal );
							if ( medium.subsurface != 0u ) {

								// inside a medium, SubsurfaceKernel walks on past the surface, from the surface. No fog
								// distance is sampled for a walked segment
								rayDataStorage[ index ].walkPending = 1u;
								rayDataStorage[ index ].origin = alphaOrigin;
								rayDataStorage[ index ].rayStart = 0.0;
								rayDataStorage[ index ].scatterDist = 0.0;

							} else {

								// the origin advanced to the hit point, so the remaining budget shrinks by the distance already
								// traced. The ray keeps its origin, and only the queued traversal starts past the surface
								let maxDist = max( input.maxDist - input.hit.dist, 0.0 );
								${m}(
									index, input, alphaOrigin, input.direction, input.hit.bounce + input.alphaDepth + 1u + input.subsurfaceBounces,
									maxDist, medium, throughputColor,
								);
								rayDataStorage[ index ].rayStart = input.rayStart + input.hit.dist;
								rayDataStorage[ index ].maxDist = maxDist;

							}

							// the surface is skipped, so no scatter or emission is staged for LogicKernel.
							// "pdf" is left alone so the previous scatter still weights the forward MIS,
							// and "bsdf" matches it so applying the scatter leaves the throughput as is.
							rayDataStorage[ index ].alphaDepth = input.alphaDepth + 1u;
							rayDataStorage[ index ].emission = vec3f( 0.0 );
							rayDataStorage[ index ].scatterColor = vec3f( input.scatterPdf );
							rayDataStorage[ index ].lightPdf = 0.0;
							rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
							return;

						}

						// apply the hero wavelength to dispersive surfaces, folding the spectral weight
						// into the throughput at the path's first dispersive interaction
						${x("TRANSMISSION")`
							let wavelength = abs( input.dispersionWavelength );
							if ( ${n}( &surface, wavelength ) && input.dispersionWavelength < 0.0 ) {

								rayDataStorage[ index ].dispersionWavelength = wavelength;
								throughputColor *= ${Ia}( wavelength );
								rayDataStorage[ index ].throughputColor = throughputColor;

							}
						`}

						// emission, resolved by LogicKernel
						emission = surface.emission * input.emissionWeight;

						// the previous vertex's light sample already passed a surface hidden from shadow rays, so this one
						// skips lights behind it. Camera rays have no previous light sample
						let isMISWeighted = input.hit.bounce > 0u && input.mediumScattered == 0u;
						let isShadowHidden = isMISWeighted && objectInfo.visibleToShadowRays == 0u;
						let skipsLight = isShadowHidden && dot( input.lightDirection, input.hit.normal ) < 0.0;

						// evaluate the bsdf toward the light LogicKernel selected. The light pdf is 0 if NEE is disabled
						if ( input.lightPdf > 0.0 && ! skipsLight ) {

							let evalRec = ${i}( input.hit, surface, view, input.lightDirection );
							lightEvalColor = evalRec.color;
							lightEvalPdf = evalRec.pdf;
							shadowHitPoint = vertexData.position.xyz;
							shadowHitNormal = input.hit.normal;
							shadowStack = ${da}(
								medium.stack, objectInfo.materialIndex, input.hit.side, ! materialMedium.volume,
								input.direction, input.lightDirection, input.hit.normal,
							);

						}

						// sample the next bounce direction
						scatterRec = ${a}( input.hit, surface, view );

						// The first surface the path scatters off fills the denoiser's auxiliary images. Until one is
						// found the last mirror or transmission hit stands in, for paths that reach the environment.
						// The albedo is tinted by the throughput of the surfaces looked past to reach it. The packed
						// albedo's alpha marks the surface found
						let auxFound = unpack4x8unorm( input.auxAlbedo ).a != 0.0;
						if ( ! auxFound ) {

							let isAuxSurface = ${o}( surface, scatterRec );
							let auxAlbedo = saturate( throughputColor * surface.color );
							rayDataStorage[ index ].auxAlbedo = pack4x8unorm( vec4f( auxAlbedo, select( 0.0, 1.0, isAuxSurface ) ) );
							rayDataStorage[ index ].auxNormal = pack4x8snorm( vec4f( surface.normal, 0.0 ) );

						}

						isTerminated = all( scatterRec.color == vec3f( 0.0 ) ) || ${ht}( scatterRec );
						isFullyTransmissive = input.isFullyTransmissive & select( 0u, 1u, scatterRec.isTransmissive );

						// transmitting through a surface hidden from shadow rays keeps the previous vertex's pdf for MIS, like
						// an alpha pass through
						keepsScatterPdf = isShadowHidden && scatterRec.isTransmissive;

						// track the smallest pdf seen along the path for the glossy filter
						minPdf = min( input.minPdf, scatterRec.pdf );

						// refracting through a volume's surface enters or exits it
						if ( scatterRec.isTransmissive && materialMedium.volume ) {

							var stack = medium.stack;
							if ( input.hit.side > 0.0 ) {

								${Me}( &stack, objectInfo.materialIndex );

							} else {

								${qe}( &stack, objectInfo.materialIndex );

							}

							// a subsurface volume isn't on the stack, refracting into one starts a walk through it
							medium = ${fe}( stack );
							if ( input.hit.side > 0.0 && ${Jt}( objectInfo.materialIndex ) ) {

								medium = ${ca}( objectInfo.materialIndex );
								medium.stack = stack;

							}

							// a whole struct is written to the buffer, not through the pointer alias, which Safari fails to compile
							${e.rayDataStorage}[ index ].medium = medium;

						}

						bounceOrigin = ${Te}( vertexData.position.xyz, scatterRec.direction, input.hit.normal );

					}

					// decide termination now so finished paths skip the bounce trace entirely - a
					// zeroed pdf reads as a terminating scatter in LogicKernel, which still resolves
					// the vertex's emission and NEE before freeing the slot
					let newBounce = input.hit.bounce + 1u;
					isTerminated = isTerminated || newBounce >= maxBounces;

					// Russian roulette from the second vertex on, as in Cycles' path_state_continuation_probability
					if ( ! isTerminated && input.hit.bounce >= 1u ) {

						let rrThroughput = throughputColor * scatterRec.color / scatterRec.pdf;
						let rrProb = saturate( sqrt( max( max( rrThroughput.r, rrThroughput.g ), rrThroughput.b ) ) );
						isTerminated = rrProb <= 0.0 || ${re}( ${Kr} ) > rrProb;
						if ( ! isTerminated ) {

							// fold the survival boost into the scatter color so LogicKernel's
							// throughput update applies it without a separate division
							scatterRec.color /= rrProb;

						}

					}

					// Write the ray storage content here since things like the emissive value is read
					// in the logic kernel on the subsequent frame.
					rayDataStorage[ index ].scatterColor = scatterRec.color;
					rayDataStorage[ index ].scatterPdf = select( scatterRec.pdf, 0.0, isTerminated );
					rayDataStorage[ index ].misPdf = select( scatterRec.pdf, input.misPdf, keepsScatterPdf );
					rayDataStorage[ index ].minPdf = minPdf;
					rayDataStorage[ index ].isFullyTransmissive = isFullyTransmissive;
					rayDataStorage[ index ].emission = emission;
					rayDataStorage[ index ].hit.bounce = newBounce;
					rayDataStorage[ index ].fogBounces = fogBounces;
					rayDataStorage[ index ].mediumScattered = 0u;
					rayDataStorage[ index ].fogScatter = 0u;

					// the NEE shadow ray below still resolves the vertex's direct light, so only
					// the bounce segment is skipped for finished paths. Inside a medium, SubsurfaceKernel walks it
					if ( ! isTerminated ) {

						rayDataStorage[ index ].origin = bounceOrigin;
						rayDataStorage[ index ].direction = scatterRec.direction;
						rayDataStorage[ index ].rayStart = 0.0;
						rayDataStorage[ index ].maxDist = 0.0;
						if ( medium.subsurface != 0u ) {

							// no fog distance is sampled for a walked segment
							rayDataStorage[ index ].walkPending = 1u;
							rayDataStorage[ index ].scatterDist = 0.0;

						} else {

							${m}(
								index, input, bounceOrigin, scatterRec.direction, newBounce + input.alphaDepth + input.subsurfaceBounces,
								0.0, medium, throughputColor * scatterRec.color / scatterRec.pdf,
							);

						}

					}

					// enqueue the shadow ray toward the light LogicKernel selected
					if ( input.lightPdf > 0.0 && lightEvalPdf > 0.0 ) {

						rayDataStorage[ index ].lightEvalColor = lightEvalColor;
						rayDataStorage[ index ].lightEvalPdf = lightEvalPdf;
						rayDataStorage[ index ].shadowRayIntersectionIndex = ${h}( input, shadowHitPoint, shadowHitNormal, shadowStack );

					} else {

						rayDataStorage[ index ].lightPdf = 0.0;
						rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;

					}

				}

			}
		`;super(f(e)),this.defineUniformAccessors(e)}};import{StorageBufferAttribute as $s}from"three/webgpu";import{uniform as gl,storage as Rs,globalId as Ah}from"three/tsl";import{contextProxy as xl,wgslTagFn as Ph,wgslTagCode as Oa}from"three-mesh-bvh/webgpu";var Ct=class extends v{constructor(e={}){let{pass:t="count"}=e,r={rayCount:gl(0,"uint"),keyCount:gl(1,"uint"),rayDataStorage:Rs(new $s(1,1),w).toReadOnly(),materialSortOffsets:Rs(new $s(1,1),"uint").toAtomic(),materialSortIndices:Rs(new $s(1,1),"uint"),globalId:Ah},a=xl("bvhData.storage.objects"),i=xl("shadingModel.storage.materials"),s=Oa`

			var position = 0u;
			for ( var key = 0u; key < keyCount; key ++ ) {

				let count = atomicLoad( &${r.materialSortOffsets}[ key ] );
				atomicStore( &${r.materialSortOffsets}[ key ], position );
				position += count;

			}

		`,n=Oa`

			let rayDataStorage = &${r.rayDataStorage};
			let index = globalId.x;
			if ( index >= rayCount ) {

				return;

			}

			var key = 0u;
			let objectIndex = rayDataStorage[ index ].hit.objectIndex;
			if ( objectIndex >= 0 && rayDataStorage[ index ].walkPending == 0u && rayDataStorage[ index ].fogScatter == 0u ) {

				let materialIndex = ${a}[ u32( objectIndex ) ].materialIndex;
				key = u32( ${i}[ materialIndex ].graphIndex + 1 );

			}

			${t==="write"?Oa`

				let position = atomicAdd( &${r.materialSortOffsets}[ key ], 1u );
				${r.materialSortIndices}[ position ] = index;

			`:Oa`

				atomicAdd( &${r.materialSortOffsets}[ key ], 1u );

			`}

		`,o=Ph`

			fn compute( rayCount: u32, keyCount: u32, globalId: vec3u ) -> void {

				${t==="offsets"?s:n}

			}
		`;super(o(r)),this.defineUniformAccessors(r)}};import{StorageBufferAttribute as Ds}from"three/webgpu";import{storage as Fs,uniform as Eh,globalId as Lh}from"three/tsl";import{contextProxy as vl,wgslTagFn as kh}from"three-mesh-bvh/webgpu";var za=class extends v{constructor(){let e={globalSeed:Eh(0,"uint"),rayQueue:Fs(new Ds(1,1),H),queueCounters:Fs(new Ds(1,1),"uint"),rayIntersectionsStorage:Fs(new Ds(1,1),Ae),globalId:Lh},t=vl("bvhData.fns.raycastFirstHit.outputType"),r=vl("bvhData.fns.raycastFirstHit"),a=kh`

			fn compute( globalSeed: u32, globalId: vec3u ) -> void {

				let rayQueue = &${e.rayQueue};
				let queueCounters = &${e.queueCounters};
				let rayIntersectionsStorage = &${e.rayIntersectionsStorage};

				let index = globalId.x;
				if ( index >= queueCounters[ ${me}u ] ) {

					return;

				}

				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let queuedRay = ${e.rayQueue}[ index ];
				let indexUV = vec2u( queuedRay.pixelIndex >> 16, queuedRay.pixelIndex & 0xFFFF );
				${A}( globalSeed, indexUV, queuedRay.sampleIndex, queuedRay.rngIndex );

				let ray = Ray( queuedRay.origin, queuedRay.direction, queuedRay.maxDist );
				var hitResult: ${t};
				if ( ${r}( ray, &hitResult ) ) {

					rayIntersectionsStorage[ index ].barycoord = hitResult.barycoord;
					rayIntersectionsStorage[ index ].objectIndex = i32( hitResult.objectIndex );
					rayIntersectionsStorage[ index ].position = ray.origin + ray.direction * hitResult.dist;
					rayIntersectionsStorage[ index ].dist = hitResult.dist;
					rayIntersectionsStorage[ index ].normal = hitResult.normal.xyz;
					rayIntersectionsStorage[ index ].side = hitResult.side;
					rayIntersectionsStorage[ index ].indices = hitResult.indices;

				} else {

					rayIntersectionsStorage[ index ].objectIndex = - 1;

				}

			}
		`;super(a(e)),this.defineUniformAccessors(e)}};import{StorageBufferAttribute as Cs}from"three/webgpu";import{storage as Ms,uniform as Bh,globalId as Oh}from"three/tsl";import{contextProxy as yl,wgslTagFn as zh}from"three-mesh-bvh/webgpu";var Ha=class extends v{constructor(){let e={globalSeed:Bh(0,"uint"),shadowRayQueue:Ms(new Cs(1,1),H),queueCounters:Ms(new Cs(1,1),"uint"),shadowRayIntersectionsStorage:Ms(new Cs(1,1),$t),globalId:Oh},t=yl("bvhData.fns.raycastFirstHit.outputType"),r=yl("bvhData.fns.raycastShadow"),a=zh`

			fn compute( globalSeed: u32, globalId: vec3u ) -> void {

				let shadowRayQueue = &${e.shadowRayQueue};
				let queueCounters = &${e.queueCounters};
				let shadowRayIntersectionsStorage = &${e.shadowRayIntersectionsStorage};

				let index = globalId.x;
				if ( index >= queueCounters[ ${Rt}u ] ) {

					return;

				}

				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let queuedRay = ${e.shadowRayQueue}[ index ];
				let indexUV = vec2u( queuedRay.pixelIndex >> 16, queuedRay.pixelIndex & 0xFFFF );
				${A}( globalSeed, indexUV, queuedRay.sampleIndex, queuedRay.rngIndex );

				let ray = Ray( queuedRay.origin, queuedRay.direction, queuedRay.maxDist );
				var hitResult: ${t};
				let occluded = ${r}( ray, &hitResult );
				shadowRayIntersectionsStorage[ index ].objectIndex = select( - 1, i32( hitResult.objectIndex ), occluded );
				shadowRayIntersectionsStorage[ index ].skippedOcclusion = hitResult.skippedOcclusion;
				shadowRayIntersectionsStorage[ index ].transmittance = ${fa}( queuedRay.mediumDepth + hitResult.fogDepth, hitResult.occlusion );

			}
		`;super(a(e)),this.defineUniformAccessors(e)}};import{StorageBufferAttribute as Ns}from"three/webgpu";import{storage as As,uniform as Ua,globalId as Hh}from"three/tsl";import{contextProxy as Uh,wgslTagFn as Vh}from"three-mesh-bvh/webgpu";var Va=class extends v{constructor(){let e={globalSeed:Ua(0,"uint"),maxSubsurfaceBounces:Ua(256,"uint"),stepsPerPass:Ua(16,"uint"),rayCount:Ua(0,"uint"),rayDataStorage:As(new Ns(1,1),w),mediumQueue:As(new Ns(1,1),"uint"),rayIntersectionsStorage:As(new Ns(1,1),Ae),globalId:Hh},t=Uh("bvhData.fns.raycastFirstHit.outputType"),r=Vh`

			fn compute( globalSeed: u32, maxSubsurfaceBounces: u32, stepsPerPass: u32, rayCount: u32, globalId: vec3u ) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let mediumQueue = &${e.mediumQueue};
				let rayIntersectionsStorage = &${e.rayIntersectionsStorage};

				if ( globalId.x >= mediumQueue[ ${Dt}u ] ) {

					return;

				}

				let index = mediumQueue[ ${Ze}u + globalId.x ];
				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let input = ${e.rayDataStorage}[ index ];
				let medium = input.medium;

				let indexUV = vec2u( input.pixelIndex >> 16, input.pixelIndex & 0xFFFF );
				${A}( globalSeed, indexUV, input.sampleIndex, input.hit.bounce + input.alphaDepth + input.subsurfaceBounces );

				var ray = Ray( input.origin, input.direction, 0.0 );
				var hitResult: ${t};
				var weight = input.scatterColor;
				var subsurfaceBounces = input.subsurfaceBounces;
				var hasScattered = false;
				var isFinished = false;
				var isTerminated = false;

				for ( var i = 0u; i < stepsPerPass; i ++ ) {

					var stepWeight = vec3f( 0.0 );
					let walkStep = ${pa}(
						medium, input.throughputColor * weight / input.scatterPdf, maxSubsurfaceBounces,
						&ray, &hitResult, &stepWeight, &subsurfaceBounces,
					);
					weight *= stepWeight;

					if ( walkStep == ${Zt}u ) {

						// The hit fills the ray results from the back, by the walk's medium queue position, while the
						// traced rays fill them from the front. A path slot walking a medium queued no ray this round,
						// so the two ranges never exceed the slot count or overlap
						let resultIndex = rayCount - 1u - globalId.x;
						rayIntersectionsStorage[ resultIndex ].barycoord = hitResult.barycoord;
						// a walk that leaves without hitting anything is a miss, as in the trace kernel
						rayIntersectionsStorage[ resultIndex ].objectIndex = select( - 1, i32( hitResult.objectIndex ), hitResult.didHit );
						rayIntersectionsStorage[ resultIndex ].position = ray.origin + ray.direction * hitResult.dist;
						rayIntersectionsStorage[ resultIndex ].dist = hitResult.dist;
						rayIntersectionsStorage[ resultIndex ].normal = hitResult.normal.xyz;
						rayIntersectionsStorage[ resultIndex ].side = hitResult.side;
						rayIntersectionsStorage[ resultIndex ].indices = hitResult.indices;
						rayDataStorage[ index ].rayIntersectionIndex = i32( resultIndex );

						isFinished = true;
						break;

					} else if ( walkStep == ${vt}u ) {

						isTerminated = true;
						break;

					}

					hasScattered = true;
					${ut}();

				}

				// a zeroed pdf terminates the path in LogicKernel
				rayDataStorage[ index ].scatterColor = weight;
				rayDataStorage[ index ].scatterPdf = select( input.scatterPdf, 0.0, isTerminated );
				rayDataStorage[ index ].origin = ray.origin;
				rayDataStorage[ index ].direction = ray.direction;
				rayDataStorage[ index ].subsurfaceBounces = subsurfaceBounces;
				rayDataStorage[ index ].walkPending = select( 1u, 0u, isFinished || isTerminated );
				if ( hasScattered ) {

					rayDataStorage[ index ].mediumScattered = 1u;
					rayDataStorage[ index ].isFullyTransmissive = 0u;

				}

			}
		`;super(r(e)),this.defineUniformAccessors(e)}};import{StorageBufferAttribute as bl}from"three/webgpu";import{uniform as Wh,storage as Sl,globalId as Gh}from"three/tsl";import{wgslTagFn as qh}from"three-mesh-bvh/webgpu";var Wa=class extends v{constructor(){let e={rayCount:Wh(0,"uint"),rayDataStorage:Sl(new bl(1,1),w).toReadOnly(),mediumQueue:Sl(new bl(1,1),"uint").toAtomic(),globalId:Gh},t=qh`

			fn compute( rayCount: u32, globalId: vec3u ) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let mediumQueue = &${e.mediumQueue};

				let index = globalId.x;
				if ( index >= rayCount ) {

					return;

				}

				if ( rayDataStorage[ index ].walkPending != 0u && rayDataStorage[ index ].hit.objectIndex >= 0 ) {

					let queueIndex = atomicAdd( &mediumQueue[ ${Dt}u ], 1u );
					atomicStore( &mediumQueue[ ${Ze}u + queueIndex ], index );

				}

			}
		`;super(t(e)),this.defineUniformAccessors(e)}};import{Vector2 as jh}from"three";import{StorageBufferAttribute as Ps}from"three/webgpu";import{uniform as Ga,storage as Es,textureStore as Kh,globalId as Qh}from"three/tsl";import{contextProxyFn as Xh,rayStruct as Yh,wgslTagFn as Zh}from"three-mesh-bvh/webgpu";var Jh=4,qa=class extends v{constructor(){let e={globalSeed:Ga(0,"uint"),targetDimensions:Ga(new jh),maxSamples:Ga(0,"uint"),rayCount:Ga(0,"uint"),sampleCountTarget:Kh(X()).toReadWrite(),rayDataStorage:Es(new Ps(1,1),w),pixelQueue:Es(new Ps(1,1),"uint"),pixelQueueInfo:Es(new Ps(1,1),Z),globalId:Qh},t=Xh("bvhData.fns.getCameraRay"),r=Zh`

			fn compute(
				globalSeed: u32,
				targetDimensions: vec2u,
				maxSamples: u32,
				rayCount: u32,

				globalId: vec3u
			) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let pixelQueue = &${e.pixelQueue};

				// bound by "rayCount" rather than the pool length. The dispatch rounds up to the
				// workgroup size and those extra slots hold a zeroed pixel index
				let index = globalId.x;
				if ( index >= rayCount ) {

					return;

				}

				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let input = ${e.rayDataStorage}[ index ];
				if ( input.hit.objectIndex >= 0 ) {

					return;

				}

				// pop from the front of the queue, then the back, until a pixel takes a sample
				let frontCount = atomicLoad( &${e.pixelQueueInfo}[ 0 ].frontCount );
				let backCount = atomicLoad( &${e.pixelQueueInfo}[ 0 ].backCount );

				var pixelIndex = 0u;
				var indexUV = vec2u( 0u );
				var samples = 0u;
				var ray: ${Yh};
				var hasPixel = false;
				for ( var attempt = 0u; attempt < ${Jh}u; attempt ++ ) {

					var queueIndex = atomicAdd( &${e.pixelQueueInfo}[ 0 ].frontCursor, 1u );
					if ( queueIndex >= frontCount ) {

						let backIndex = atomicAdd( &${e.pixelQueueInfo}[ 0 ].backCursor, 1u );
						if ( backIndex >= backCount ) {

							break;

						}

						queueIndex = arrayLength( pixelQueue ) - 1u - backIndex;

					}

					pixelIndex = pixelQueue[ queueIndex ];
					indexUV = vec2u( pixelIndex >> 16, pixelIndex & 0xFFFF );

					// skip the pixel if it has hit the sample limit
					let combinedField = textureLoad( ${e.sampleCountTarget}, indexUV ).r;
					samples = ( ${j}u & combinedField );
					if ( maxSamples != 0u && samples >= maxSamples ) {

						continue;

					}

					${A}( globalSeed, indexUV, samples, 0 );

					if ( ${t}( indexUV, ${F}( ${Wr} ), vec2f( targetDimensions ), &ray ) ) {

						hasPixel = true;
						break;

					}

					// the camera declined the pixel. With a sample cap the pixel counts as finished, since it
					// will never take a sample
					// TODO: mark declined pixels with their own flag rather than a fake sample count, and let the
					// camera say whether a pixel is declined for good or only for this sample
					if ( maxSamples != 0u ) {

						textureStore( ${e.sampleCountTarget}, indexUV, vec4( ( combinedField & ~${j}u ) | maxSamples ) );

					}

				}

				// nothing to sample this round, so the slot stays idle
				if ( ! hasPixel ) {

					rayDataStorage[ index ].pixelIndex = ${$e}u;
					rayDataStorage[ index ].rayIntersectionIndex = - 1;
					rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
					return;

				}

				ray.direction = normalize( ray.direction );

				rayDataStorage[ index ].origin = ray.origin;
				rayDataStorage[ index ].direction = ray.direction;
				rayDataStorage[ index ].pixelIndex = pixelIndex;
				rayDataStorage[ index ].sampleIndex = samples;
				rayDataStorage[ index ].hit.bounce = 0u;
				rayDataStorage[ index ].throughputColor = vec3f( 1.0 );
				rayDataStorage[ index ].resultColor = vec4f( 0.0, 0.0, 0.0, 1.0 );
				rayDataStorage[ index ].scatterColor = vec3f( 1.0 );
				rayDataStorage[ index ].scatterPdf = 1.0;
				rayDataStorage[ index ].minPdf = 1.0;
				rayDataStorage[ index ].isFullyTransmissive = 1u;
				rayDataStorage[ index ].emission = vec3f( 0.0 );
				rayDataStorage[ index ].lightPdf = 0.0;
				rayDataStorage[ index ].alphaDepth = 0u;
				rayDataStorage[ index ].rayStart = 0.0;
				rayDataStorage[ index ].maxDist = ray.maxDist;
				rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
				rayDataStorage[ index ].dispersionWavelength = - ${wa}( ${re}( ${Qr} ) );
				rayDataStorage[ index ].auxAlbedo = 0u;
				rayDataStorage[ index ].auxNormal = 0u;
				rayDataStorage[ index ].subsurfaceBounces = 0u;
				rayDataStorage[ index ].fogBounces = 0u;
				rayDataStorage[ index ].walkPending = 0u;
				rayDataStorage[ index ].mediumScattered = 0u;
				rayDataStorage[ index ].fogScatter = 0u;
				rayDataStorage[ index ].cameraHitLight = 0u;

				// marks the slot as spawned this round. CameraMediumKernel replaces it with the ray's queue index
				rayDataStorage[ index ].rayIntersectionIndex = 0;

				// write the active params & dispatched flag
				textureStore( ${e.sampleCountTarget}, indexUV, vec4( ${wt}u | ${Ne}u | samples ) );

			}
		`;super(r(e)),this.defineUniformAccessors(e)}};import{StorageBufferAttribute as Ls}from"three/webgpu";import{uniform as ks,storage as Bs,globalId as ef}from"three/tsl";import{wgslTagFn as tf}from"three-mesh-bvh/webgpu";var ja=class extends v{constructor(){let e={globalSeed:ks(0,"uint"),rayCount:ks(0,"uint"),cameraInVolume:ks(1,"uint"),rayDataStorage:Bs(new Ls(1,1),w),rayQueue:Bs(new Ls(1,1),H),queueCounters:Bs(new Ls(1,1),"uint").toAtomic(),globalId:ef},t=tf`

			fn compute( globalSeed: u32, rayCount: u32, cameraInVolume: u32, globalId: vec3u ) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let rayQueue = &${e.rayQueue};
				let queueCounters = &${e.queueCounters};

				let index = globalId.x;
				if ( index >= rayCount ) {

					return;

				}

				// only camera rays spawned this round. Whole structs are read from the buffer, not the pointer alias,
				// which Safari fails to compile
				let input = ${e.rayDataStorage}[ index ];
				if ( input.hit.objectIndex >= 0 || input.rayIntersectionIndex < 0 ) {

					return;

				}

				// the medium the camera ray starts in
				var cameraStack = ${er}();
				if ( cameraInVolume != 0u ) {

					cameraStack = ${ua}( input.origin );

				}

				// a whole struct is written to the buffer, not through the pointer alias, which Safari fails to compile
				let medium = ${fe}( cameraStack );
				${e.rayDataStorage}[ index ].medium = medium;

				let indexUV = vec2u( input.pixelIndex >> 16, input.pixelIndex & 0xFFFF );
				${A}( globalSeed, indexUV, input.sampleIndex, 0u );
				var scatterDist = 0.0;
				${x("FOG")`
					scatterDist = ${yt}( medium, input.throughputColor, ${F}( ${Ce} ) );
				`}
				rayDataStorage[ index ].scatterDist = scatterDist;

				let rayIndex = atomicAdd( &queueCounters[ ${me}u ], 1u );
				rayQueue[ rayIndex ].origin = input.origin;
				rayQueue[ rayIndex ].direction = input.direction;
				rayQueue[ rayIndex ].pixelIndex = input.pixelIndex;
				rayQueue[ rayIndex ].rngIndex = 0u;
				rayQueue[ rayIndex ].sampleIndex = input.sampleIndex;
				rayQueue[ rayIndex ].maxDist = select( input.maxDist, select( scatterDist, min( input.maxDist, scatterDist ), input.maxDist > 0.0 ), scatterDist > 0.0 );
				rayDataStorage[ index ].rayIntersectionIndex = i32( rayIndex );

			}
		`;super(t(e)),this.defineUniformAccessors(e)}};import{IndirectStorageBufferAttribute as rf,StorageBufferAttribute as af}from"three/webgpu";import{storage as Tl}from"three/tsl";import{wgslTagFn as sf}from"three-mesh-bvh/webgpu";var Mt=class extends v{constructor(e=me,t=64){let r={queueCounters:Tl(new af(1,1),"uint").toAtomic(),outputDispatch:Tl(new rf(3,1),"u32").setName("outputDispatch")},a=sf`
			fn compute() -> void {

				let queueCounters = &${r.queueCounters};
				let outputDispatch = &${r.outputDispatch};

				let queueLength = atomicLoad( &queueCounters[ ${e}u ] );
				outputDispatch[ 0 ] = ( queueLength + ${t-1}u ) / ${t}u;
				outputDispatch[ 1 ] = 1u;
				outputDispatch[ 2 ] = 1u;

			}
		`;super(a(r)),this.defineUniformAccessors(r)}};import{StorageBufferAttribute as of}from"three/webgpu";import{uniform as Os,storage as nf,textureStore as lf,globalId as cf}from"three/tsl";import{wgslTagFn as uf}from"three-mesh-bvh/webgpu";var Ka=class extends v{constructor(){let e={rayDataStorage:nf(new of(1,1),w),sampleCountTarget:lf(X()).toReadWrite(),start:Os(0,"uint"),end:Os(0,"uint"),addingSlots:Os(0,"uint"),globalId:cf},t=uf`
			fn compute( start: u32, end: u32, addingSlots: u32, globalId: vec3u ) -> void {

				let rayDataStorage = &${e.rayDataStorage};

				let index = start + globalId.x;
				if ( index >= end ) {

					return;

				}

				if ( addingSlots == 0u ) {

					// the path is discarded, so the pixel is no longer active
					let pixelIndex = rayDataStorage[ index ].pixelIndex;
					if ( pixelIndex != ${$e}u ) {

						let indexUV = vec2u( pixelIndex >> 16, pixelIndex & 0xFFFF );
						let combinedField = textureLoad( ${e.sampleCountTarget}, indexUV ).r;
						textureStore( ${e.sampleCountTarget}, indexUV, vec4( combinedField & ~${wt}u ) );

					}

				} else {

					rayDataStorage[ index ].pixelIndex = ${$e}u;
					rayDataStorage[ index ].resultColor = vec4f( 0.0 );
					rayDataStorage[ index ].throughputColor = vec3f( 0.0 );
					rayDataStorage[ index ].hit.objectIndex = - 1;
					rayDataStorage[ index ].alphaDepth = 0u;
					rayDataStorage[ index ].rayIntersectionIndex = - 1;
					rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;

				}

			}
		`;super(t(e)),this.defineUniformAccessors(e)}};import{Vector2 as df}from"three";import{IndirectStorageBufferAttribute as hf,StorageBufferAttribute as ff}from"three/webgpu";import{uniform as mf,storage as wl}from"three/tsl";import{wgslTagFn as pf}from"three-mesh-bvh/webgpu";var Qa=class extends v{constructor(e=8){let t={targetDimensions:mf(new df),pixelQueueInfo:wl(new ff(1,1),Z),outputDispatch:wl(new hf(3,1),"u32").setName("outputDispatch")},r=pf`
			fn compute( targetDimensions: vec2u ) -> void {

				let outputDispatch = &${t.outputDispatch};

				let frontCount = atomicLoad( &${t.pixelQueueInfo}[ 0 ].frontCount );
				let backCount = atomicLoad( &${t.pixelQueueInfo}[ 0 ].backCount );
				let frontCursor = atomicLoad( &${t.pixelQueueInfo}[ 0 ].frontCursor );
				let backCursor = atomicLoad( &${t.pixelQueueInfo}[ 0 ].backCursor );
				let isPassComplete = frontCursor >= frontCount && backCursor >= backCount;

				let groups = ( targetDimensions + vec2u( ${e-1}u ) ) / ${e}u;
				outputDispatch[ 0 ] = select( 0u, groups.x, isPassComplete );
				outputDispatch[ 1 ] = select( 0u, groups.y, isPassComplete );
				outputDispatch[ 2 ] = 1u;

				if ( isPassComplete ) {

					// split at the middle of the sample range the last rebuild recorded, if any
					let minSamples = atomicLoad( &${t.pixelQueueInfo}[ 0 ].minSamples );
					let maxSamples = atomicLoad( &${t.pixelQueueInfo}[ 0 ].maxSamples );
					atomicStore( &${t.pixelQueueInfo}[ 0 ].sampleCountMidpoint, select( ( minSamples + maxSamples ) / 2u, 0u, minSamples > maxSamples ) );

					atomicStore( &${t.pixelQueueInfo}[ 0 ].frontCount, 0u );
					atomicStore( &${t.pixelQueueInfo}[ 0 ].backCount, 0u );
					atomicStore( &${t.pixelQueueInfo}[ 0 ].frontCursor, 0u );
					atomicStore( &${t.pixelQueueInfo}[ 0 ].backCursor, 0u );
					atomicStore( &${t.pixelQueueInfo}[ 0 ].minSamples, 0xFFFFFFFFu );
					atomicStore( &${t.pixelQueueInfo}[ 0 ].maxSamples, 0u );

				}

			}
		`;super(r(t)),this.defineUniformAccessors(t)}};import{Vector2 as gf}from"three";import{StorageBufferAttribute as Il}from"three/webgpu";import{uniform as _l,storage as $l,textureStore as xf,globalId as vf}from"three/tsl";import{wgslTagFn as yf}from"three-mesh-bvh/webgpu";var Xa=class extends v{constructor(){let e={maxSamples:_l(0,"uint"),targetDimensions:_l(new gf),sampleCountTarget:xf(X()).toReadOnly(),pixelQueue:$l(new Il(1,1),"uint"),pixelQueueInfo:$l(new Il(1,1),Z),globalId:vf},t=yf`
			fn compute( maxSamples: u32, targetDimensions: vec2u, globalId: vec3u ) -> void {

				let uv = globalId.xy;
				if ( uv.x >= targetDimensions.x || uv.y >= targetDimensions.y ) {

					return;

				}

				let combinedField = textureLoad( ${e.sampleCountTarget}, uv ).r;
				let samples = combinedField & ${j}u;
				let isActive = ( combinedField & ${wt}u ) != 0u;
				let isFinished = maxSamples != 0u && samples >= maxSamples;
				if ( isActive || isFinished ) {

					return;

				}

				// TODO: the midpoint comes from the previous rebuild's sample range, a pass late. Measuring the range
				// before the rebuild needs another full resolution pass
				var queueIndex: u32;
				if ( samples <= atomicLoad( &${e.pixelQueueInfo}[ 0 ].sampleCountMidpoint ) ) {

					queueIndex = atomicAdd( &${e.pixelQueueInfo}[ 0 ].frontCount, 1u );

				} else {

					queueIndex = arrayLength( &${e.pixelQueue} ) - 1u - atomicAdd( &${e.pixelQueueInfo}[ 0 ].backCount, 1u );

				}

				${e.pixelQueue}[ queueIndex ] = ( uv.x << 16 ) | uv.y;

				// checked first so most threads skip the atomics
				if ( samples < atomicLoad( &${e.pixelQueueInfo}[ 0 ].minSamples ) ) {

					atomicMin( &${e.pixelQueueInfo}[ 0 ].minSamples, samples );

				}

				if ( samples > atomicLoad( &${e.pixelQueueInfo}[ 0 ].maxSamples ) ) {

					atomicMax( &${e.pixelQueueInfo}[ 0 ].maxSamples, samples );

				}

			}
		`;super(t(e)),this.defineUniformAccessors(e)}};import{IndirectStorageBufferAttribute as bf}from"three/webgpu";import{storage as Sf,globalId as Tf}from"three/tsl";import{wgslTagFn as wf}from"three-mesh-bvh/webgpu";var Ya=class extends v{constructor(e={}){let{type:t="u32"}=e,r={globalId:Tf,outputTarget:Sf(new bf(1,1),t)},a=wf`
			fn compute( globalId: vec3u ) -> void {

				${r.outputTarget}[ globalId.x ] = 0;

			}
		`;super(a(r)),this.defineUniformAccessors({target:r.outputTarget})}};import{StorageBufferAttribute as Rl}from"three/webgpu";import{uniform as If,storage as Dl,globalId as _f}from"three/tsl";import{wgslTagFn as $f}from"three-mesh-bvh/webgpu";var Za=class extends v{constructor(e){let t={source:Dl(new Rl(1,1),e).toReadOnly(),target:Dl(new Rl(1,1),e),count:If(0,"uint"),globalId:_f},r=$f`
			fn compute( count: u32, globalId: vec3u ) -> void {

				let index = globalId.x;
				if ( index >= count ) {

					return;

				}

				${t.target}[ index ] = ${t.source}[ index ];

			}
		`;super(r(t)),this.defineUniformAccessors(t)}};var Df=134217728,Fl=Math.floor(Df/(w.getLength()*4)),Ff=5,Cf=32,Mf=250,mr=class extends _t{constructor(e){super(e),this.globalSeed=0,this.mediumStepsPerPass=16,this.rayCount=0,this.rayDataStorage=null,this.rayQueue=null,this.shadowRayQueue=null,this.queueCounters=new ne(new Uint32Array(Ea),1),this.queueCounters.name="Queue Counters",this.materialSortIndices=null,this.materialSortOffsets=null,this.rayIntersectionsStorage=null,this.shadowRayIntersectionsStorage=null,this.mediumQueue=null,this.pixelQueue=null,this.pixelQueueInfo=new ne(new Uint32Array(Z.getLength()),Z.getLength()),this.pixelQueueInfo.name="Pixel Queue Info",this.populatePixelIndicesKernel=new La().setWorkgroupSize(8,8,1),this.logicKernel=new ka().setWorkgroupSize(64,1,1),this.materialKernel=new Ba().setWorkgroupSize(64,1,1),this.countSortKeysKernel=new Ct({pass:"count"}).setWorkgroupSize(64,1,1),this.sortKeyOffsetsKernel=new Ct({pass:"offsets"}).setWorkgroupSize(1,1,1),this.writeSortedIndicesKernel=new Ct({pass:"write"}).setWorkgroupSize(64,1,1),this.traceRayKernel=new za().setWorkgroupSize(64,1,1),this.traceShadowRayKernel=new Ha().setWorkgroupSize(64,1,1),this.subsurfaceKernel=new Va().setWorkgroupSize(64,1,1),this.queueMediumWalksKernel=new Wa().setWorkgroupSize(64,1,1),this.cameraRayKernel=new qa().setWorkgroupSize(64,1,1),this.cameraMediumKernel=new ja().setWorkgroupSize(64,1,1),this.rayDispatchConverter=new Mt(me).setWorkgroupSize(1,1,1),this.shadowDispatchConverter=new Mt(Rt).setWorkgroupSize(1,1,1),this.mediumDispatchConverter=new Mt(Dt).setWorkgroupSize(1,1,1),this.resetSlotsKernel=new Ka().setWorkgroupSize(64,1,1),this.copyRayDataKernel=new Za(w).setWorkgroupSize(64,1,1),this.pixelQueueRebuildDispatchKernel=new Qa(8).setWorkgroupSize(1,1,1),this.rebuildPixelQueueKernel=new Xa().setWorkgroupSize(8,8,1),this.cameraRayKernel.pixelQueueInfo=this.pixelQueueInfo,this.populatePixelIndicesKernel.pixelQueueInfo=this.pixelQueueInfo,this.pixelQueueRebuildDispatchKernel.pixelQueueInfo=this.pixelQueueInfo,this.rebuildPixelQueueKernel.pixelQueueInfo=this.pixelQueueInfo,this.logicKernel.context.clampDirect=this.clampDirect,this.logicKernel.context.clampIndirect=this.clampIndirect,this.zeroDispatchKernel=new Ya().setWorkgroupSize(1,1,1)}setBVHData(e){this.materialKernel.context.bvhData=e,this.countSortKeysKernel.context.bvhData=e,this.writeSortedIndicesKernel.context.bvhData=e,this.traceRayKernel.context.bvhData=e,this.traceShadowRayKernel.context.bvhData=e,this.subsurfaceKernel.context.bvhData=e,this.cameraRayKernel.context.bvhData=e,this.cameraMediumKernel.context.bvhData=e,this.logicKernel.context.bvhData=e,this.rebuild()}rebuild(){super.rebuild(),this.logicKernel.needsUpdate=!0,this.materialKernel.needsUpdate=!0,this.countSortKeysKernel.needsUpdate=!0,this.writeSortedIndicesKernel.needsUpdate=!0,this.traceRayKernel.needsUpdate=!0,this.traceShadowRayKernel.needsUpdate=!0,this.subsurfaceKernel.needsUpdate=!0,this.cameraRayKernel.needsUpdate=!0,this.cameraMediumKernel.needsUpdate=!0,this.reset()}setRandom(e){this.logicKernel.context.random=e,this.materialKernel.context.random=e,this.cameraRayKernel.context.random=e,this.traceRayKernel.context.random=e,this.traceShadowRayKernel.context.random=e,this.subsurfaceKernel.context.random=e,this.cameraMediumKernel.context.random=e,this.rebuild()}setShadingModel(e){this.logicKernel.context.shadingModel=e,this.materialKernel.context.shadingModel=e,this.countSortKeysKernel.context.shadingModel=e,this.writeSortedIndicesKernel.context.shadingModel=e,this.traceRayKernel.context.shadingModel=e,this.traceShadowRayKernel.context.shadingModel=e,this.subsurfaceKernel.context.shadingModel=e,this.cameraMediumKernel.context.shadingModel=e,this.logicKernel.context.shadingModel=e,this.rebuild()}setCameraUniforms(e){this.logicKernel.context.camera=e,this.materialKernel.context.camera=e,this.traceRayKernel.context.camera=e,this.traceShadowRayKernel.context.camera=e,this.subsurfaceKernel.context.camera=e,this.cameraMediumKernel.context.camera=e,this.rebuild()}setFilterGlossy(e){this.materialKernel.filterGlossy=e===0?ya:1/e,this.reset()}setTransmissiveBackground(e){this.logicKernel.transmissiveBackground=e,this.reset()}setLightsInfo(e){this.logicKernel.lightsInfo=e,this.logicKernel.envInfo=e.envInfo,this.rebuild()}setMultipleImportanceSampling(e){this.logicKernel.misEnabled=e?1:0,this.reset()}setBackgroundInfo(e){this.logicKernel.backgroundInfo=e,this.rebuild()}dispose(){super.dispose(),this.rayDataStorage?.dispose(),this.rayQueue?.dispose(),this.shadowRayQueue?.dispose(),this.queueCounters.dispose(),this.materialSortIndices?.dispose(),this.materialSortOffsets?.dispose(),this.rayIntersectionsStorage?.dispose(),this.shadowRayIntersectionsStorage?.dispose(),this.mediumQueue?.dispose(),this.pixelQueue?.dispose(),this.pixelQueueInfo.dispose(),this.rayDispatchConverter.outputDispatch.dispose(),this.shadowDispatchConverter.outputDispatch.dispose(),this.mediumDispatchConverter.outputDispatch.dispose(),this.pixelQueueRebuildDispatchKernel.outputDispatch.dispose(),this.populatePixelIndicesKernel.dispose(),this.logicKernel.dispose(),this.materialKernel.dispose(),this.countSortKeysKernel.dispose(),this.sortKeyOffsetsKernel.dispose(),this.writeSortedIndicesKernel.dispose(),this.traceRayKernel.dispose(),this.traceShadowRayKernel.dispose(),this.subsurfaceKernel.dispose(),this.queueMediumWalksKernel.dispose(),this.cameraRayKernel.dispose(),this.cameraMediumKernel.dispose(),this.rayDispatchConverter.dispose(),this.shadowDispatchConverter.dispose(),this.mediumDispatchConverter.dispose(),this.resetSlotsKernel.dispose(),this.copyRayDataKernel.dispose(),this.zeroDispatchKernel.dispose(),this.pixelQueueRebuildDispatchKernel.dispose(),this.rebuildPixelQueueKernel.dispose()}_updatePixelQueue(e,t){let r=Math.max(e*t,1),a=this.pixelQueue?this.pixelQueue.array.length:0;(a<r||a!==r&&!this.lowResMode)&&(this.pixelQueue?.dispose(),this.pixelQueue=new ne(new Float32Array(r),r),this.pixelQueue.name="Pixel Queue",this.cameraRayKernel.pixelQueue=this.pixelQueue,this.populatePixelIndicesKernel.pixelQueue=this.pixelQueue,this.rebuildPixelQueueKernel.pixelQueue=this.pixelQueue)}_resizePool(e,t){let{resetSlotsKernel:r,copyRayDataKernel:a}=this,i=this.rayCount,s=Math.min(i,t),n=Math.min(e,t);r.sampleCountTarget=this.sampleCountTarget,n<s&&(r.rayDataStorage=this.rayDataStorage,r.start=n,r.end=s,r.addingSlots=!1,this.dispatch(r,r.getDispatchSize(s-n,1,1)));let o=new ne(e,w.getLength());o.name="Ray Data";let u=new ne(e,H.getLength());u.name="Ray Queue";let c=new ne(e,H.getLength());c.name="Shadow Ray Queue";let d=new ne(e,Ae.getLength());d.name="Ray Intersections";let h=new ne(e,$t.getLength());h.name="Shadow Ray Intersections";let m=new ne(new Uint32Array(e),e);m.name="Material Sort Indices";let f=Ze+e,p=new ne(new Uint32Array(f),f);p.name="Medium Queue";let g=Math.min(e,i);g>0&&(a.source=this.rayDataStorage,a.target=o,a.count=g,this.dispatch(a,a.getDispatchSize(g,1,1))),this.rayDataStorage?.dispose(),this.rayQueue?.dispose(),this.shadowRayQueue?.dispose(),this.materialSortIndices?.dispose(),this.rayIntersectionsStorage?.dispose(),this.shadowRayIntersectionsStorage?.dispose(),this.mediumQueue?.dispose(),this.rayDataStorage=o,this.rayQueue=u,this.shadowRayQueue=c,this.materialSortIndices=m,this.rayIntersectionsStorage=d,this.shadowRayIntersectionsStorage=h,this.mediumQueue=p,this.rayCount=e,n>s&&(r.rayDataStorage=o,r.start=s,r.end=n,r.addingSlots=!0,this.dispatch(r,r.getDispatchSize(n-s,1,1)))}_getRequestedSlotCount(e){let t=Math.max(1,Math.floor(this.frameBudget)),r=2**Math.ceil(Math.log2(Math.max(e,1)));return Math.min(Fl,t,r)}_getPreviewIterations(){return Math.max(1,Math.min(this.maxBounces,Ff))}getPreviewPixelBudget(){return Math.min(this.frameBudget/this._getPreviewIterations(),Fl)}_applyBudget(e,t){let r=this._getRequestedSlotCount(t);r!==this.rayCount&&this._resizePool(r,e)}compileKernels(){super.compileKernels([this.logicKernel,this.materialKernel,this.countSortKeysKernel,this.sortKeyOffsetsKernel,this.writeSortedIndicesKernel,this.traceRayKernel,this.traceShadowRayKernel,this.subsurfaceKernel,this.queueMediumWalksKernel,this.cameraRayKernel,this.cameraMediumKernel,this.rayDispatchConverter,this.shadowDispatchConverter,this.mediumDispatchConverter,this.zeroDispatchKernel,this.populatePixelIndicesKernel,this.resetSlotsKernel,this.copyRayDataKernel,this.pixelQueueRebuildDispatchKernel,this.rebuildPixelQueueKernel])}*createRenderTask(){let{maxTransparentBounces:e,logicKernel:t,materialKernel:r,countSortKeysKernel:a,sortKeyOffsetsKernel:i,writeSortedIndicesKernel:s,traceRayKernel:n,traceShadowRayKernel:o,subsurfaceKernel:u,queueMediumWalksKernel:c,cameraRayKernel:d,cameraMediumKernel:h,rayDispatchConverter:m,shadowDispatchConverter:f,mediumDispatchConverter:p,zeroDispatchKernel:g,populatePixelIndicesKernel:y,pixelQueueRebuildDispatchKernel:S,rebuildPixelQueueKernel:I}=this,T=new Rf;this.getSize(T),this._updatePixelQueue(T.x,T.y);let _=T.x*T.y;this._applyBudget(_,1/0),g.target=this.queueCounters,this.dispatch(g,[Ea]),g.target=this.pixelQueueInfo,this.dispatch(g,[Z.getLength()]),y.rayDataStorage=this.rayDataStorage,y.pixelQueue=this.pixelQueue,y.frameBudget=Math.min(this.rayCount,_),y.targetDimensions.copy(T),this.dispatch(y,y.getDispatchSize(T.x,T.y,1)),this.globalSeed=this.stableNoise?0:this.globalSeed+1,t.globalSeed=this.globalSeed,r.globalSeed=this.globalSeed,d.globalSeed=this.globalSeed,n.globalSeed=this.globalSeed,o.globalSeed=this.globalSeed,u.globalSeed=this.globalSeed,h.globalSeed=this.globalSeed;let{shadingModel:$}=r.context,M=$.features.isUsed("MATERIAL_GRAPHS"),Oe=$.features.isUsed("SUBSURFACE"),O=M?$.materialGraphs.graphs.length+1:0;M&&(!this.materialSortOffsets||this.materialSortOffsets.count!==O)&&(this.materialSortOffsets?.dispose(),this.materialSortOffsets=new ne(new Uint32Array(O),1),this.materialSortOffsets.name="Material Sort Offsets");let ze=1/0,Nr=-1/0;for(;;){let To=Math.max(1,Math.min(this.rayCount,_,ze)),_u=this.lowResMode?this._getPreviewIterations():1,$u=Math.round(this.frameBudget/To),Ru=Math.min(Cf,Math.max(_u,$u)),wo=0;for(let Ar=0;Ar<Ru;Ar++){wo+=To,t.outputTarget=this.outputTarget,t.sampleCountTarget=this.sampleCountTarget,t.auxTarget=this.auxTarget??this._auxPlaceholder,t.accumulateAux=this.auxTarget?1:0,t.lowResMode=this.lowResMode?1:0,t.rayDataStorage=this.rayDataStorage,t.rayIntersectionsStorage=this.rayIntersectionsStorage,t.shadowRayIntersectionsStorage=this.shadowRayIntersectionsStorage,t.maxBounces=this.maxBounces,t.rayCount=Math.min(this.rayCount,_),this.dispatch(t,t.getDispatchSize(t.rayCount,1,1)),this._applyBudget(_,ze);let{rayDataStorage:He,rayQueue:zi,shadowRayQueue:_o,queueCounters:Ue,materialSortIndices:$o,materialSortOffsets:Pr,rayIntersectionsStorage:Ro,shadowRayIntersectionsStorage:Du,mediumQueue:Er}=this,W=Math.min(this.rayCount,_);g.target=Ue,this.dispatch(g,[Ea]),Oe&&(g.target=Er,this.dispatch(g,[Ze])),M&&(g.target=Pr,this.dispatch(g,[O]),a.rayDataStorage=He,a.materialSortOffsets=Pr,a.rayCount=W,this.dispatch(a,a.getDispatchSize(W,1,1)),i.materialSortOffsets=Pr,i.keyCount=O,this.dispatch(i,[1,1,1]),s.rayDataStorage=He,s.materialSortOffsets=Pr,s.materialSortIndices=$o,s.rayCount=W,this.dispatch(s,s.getDispatchSize(W,1,1))),r.rayDataStorage=He,r.rayQueue=zi,r.shadowRayQueue=_o,r.queueCounters=Ue,r.materialSortIndices=$o,r.rayCount=W,r.maxTransparentBounces=e,r.maxBounces=this.maxBounces,r.maxFogBounces=this.maxFogBounces,this.dispatch(r,r.getDispatchSize(W,1,1)),S.targetDimensions.copy(T),this.dispatch(S,[1,1,1]),I.pixelQueue=this.pixelQueue,I.sampleCountTarget=this.sampleCountTarget,I.maxSamples=this.maxSamples,I.targetDimensions.copy(T),this.dispatch(I,S.outputDispatch),d.rayDataStorage=He,d.pixelQueue=this.pixelQueue,d.sampleCountTarget=this.sampleCountTarget,d.maxSamples=this.maxSamples,d.rayCount=W,d.targetDimensions.copy(T),this.dispatch(d,d.getDispatchSize(W,1,1)),h.rayDataStorage=He,h.rayQueue=zi,h.queueCounters=Ue,h.rayCount=W,h.cameraInVolume=Number(this.cameraInVolume),this.dispatch(h,h.getDispatchSize(W,1,1)),m.queueCounters=Ue,this.dispatch(m,[1,1,1]),n.rayQueue=zi,n.queueCounters=Ue,n.rayIntersectionsStorage=Ro,this.dispatch(n,m.outputDispatch),f.queueCounters=Ue,this.dispatch(f,[1,1,1]),o.shadowRayQueue=_o,o.queueCounters=Ue,o.shadowRayIntersectionsStorage=Du,this.dispatch(o,f.outputDispatch),Oe&&(c.rayDataStorage=He,c.mediumQueue=Er,c.rayCount=W,this.dispatch(c,c.getDispatchSize(W,1,1)),p.queueCounters=Er,this.dispatch(p,[1,1,1]),u.rayDataStorage=He,u.mediumQueue=Er,u.rayIntersectionsStorage=Ro,u.rayCount=W,u.maxSubsurfaceBounces=this.maxSubsurfaceBounces,u.stepsPerPass=this.mediumStepsPerPass,this.dispatch(u,p.outputDispatch))}let Io=performance.now();Io-Nr>=Mf&&(Nr=Io,this.getSampleCountsAsync().then(Ar=>{ze=Ar.unfinishedPixels})),yield wo}}};import{storage as wm,uniform as Im}from"three/tsl";import{StorageBufferAttribute as sc,HalfFloatType as _m}from"three/webgpu";import{wgslTagFn as ce}from"three-mesh-bvh/webgpu";import{MeshBasicMaterial as Af,MeshBasicNodeMaterial as Pf,RenderTarget as Ef,NoToneMapping as Lf,QuadMesh as Ml,NoBlending as Nl,Color as kf,Matrix3 as Bf,DataTexture as Al,Texture as Of,RGBAIntegerFormat as Pl,UnsignedIntType as El,SRGBColorSpace as Ll,NoColorSpace as zf}from"three/webgpu";import{texture as zs,vec4 as Hf,sRGBTransferOETF as Uf}from"three/tsl";function Nf(l,e){return l.uuid<e.uuid?1:l.uuid>e.uuid?-1:0}function Nt(l){return`${l.source.uuid}:${l.source.version}:${l.colorSpace}`}function Cl(l){let e=[];return l.traverseVisible(t=>{(t.isRectAreaLight||t.isSpotLight||t.isPointLight||t.isDirectionalLight||t.isSunLight)&&e.push(t)}),e.sort(Nf)}var kl=new kf,Bl=new Bf;function Vf(l,e,t,r){if(l[e].x+t>r)return-1;let i=t,s=0,n=e;for(;i>0;){if(n>=l.length)return-1;s=Math.max(s,l[n].y),i-=l[n].width,n++}return s}function Wf(l,e,t,r){let a=e+r,i=[],s=!1;for(let n=0;n<l.length;n++){let o=l[n],u=o.x+o.width;u<=e?i.push(o):o.x>=a?(s||(i.push({x:e,y:t,width:r}),s=!0),i.push(o)):(s||(i.push({x:e,y:t,width:r}),s=!0),u>a&&i.push({x:a,y:o.y,width:u-a}))}s||i.push({x:e,y:t,width:r}),l.length=0;for(let n=0;n<i.length;n++){let o=i[n],u=l[l.length-1];u&&u.y===o.y&&u.x+u.width===o.x?u.width+=o.width:l.push(o)}}function Ol(l,e,t,r,a){let i=1/0,s=0,n=-1;for(let o=0;o<l.length;o++){let u=Vf(l,o,e,r);u>=0&&u+t<=a&&u<i&&(i=u,s=l[o].x,n=o)}return n===-1?null:(Wf(l,s,i+t,e),{x:s,y:i})}var At=class{get width(){return this.renderTarget.width}get height(){return this.renderTarget.height}get pageCount(){return this.renderTarget.depth}get texture(){return this.renderTarget.texture}constructor(e={},t=""){this.renderTarget=new Ef(1,1,{depthBuffer:!1,depth:1,...e}),this.texture.isArrayTexture=!0,this.textureInfo=new Al(new Uint32Array(4),1,1,Pl,El),this.textureInfoNode=zs(this.textureInfo),this.sampleTexel=nn(this.textureInfoNode,zs(this.texture),`sample${t}Texel`),this.getTextureSize=on(this.textureInfoNode,`get${t}TextureSize`),this.hashes=[],this.placements=[],this.quadMesh=new Ml(new Af),this.quadMesh.material.blending=Nl,this.srgbMap=zs(new Of),this.srgbQuadMesh=new Ml(new Pf),this.srgbQuadMesh.material.blending=Nl,this.srgbQuadMesh.material.colorNode=Hf(Uf(this.srgbMap.rgb),this.srgbMap.a)}setTextures(e,t){let r=t.map((d,h)=>h);if(r.sort((d,h)=>t[d].source.uuid<t[h].source.uuid?-1:1),t=r.map(d=>t[d]),this._hashesMatch(t)){this._buildCallerTextureInfo(r);return}let a=t.reduce((d,h)=>Math.max(d,h.width,h.height),1);a=Math.min(e.backend.device.limits.maxTextureDimension2D,a);let i=a,s=a,{renderTarget:n}=this,{placements:o,pageCount:u}=this._packTextures(t,i,s);n.setSize(i,s,u),this.texture.isArrayTexture=!0,this._renderTextures(e,t,o),this.placements=o;let c=new Array(t.length);for(let d=0,h=t.length;d<h;d++){let m=Nt(t[d]);c[d]=m}this.hashes=c,this._buildCallerTextureInfo(r)}_buildCallerTextureInfo(e){let t=new Array(e.length);for(let r=0,a=e.length;r<a;r++)t[e[r]]=this.placements[r];this._buildTextureInfo(t)}dispose(){this.renderTarget.dispose(),this.textureInfo.dispose(),this.quadMesh.material.dispose(),this.srgbQuadMesh.material.dispose()}_hashesMatch(e){let t=this.hashes;if(t.length!==e.length)return!1;for(let r=0,a=e.length;r<a;r++)if(t[r]!==Nt(e[r]))return!1;return!0}_packTextures(e,t,r){let a=[];for(let o=0,u=e.length;o<u;o++){let c=e[o];a.push({index:o,w:Math.min(c.width,t),h:Math.min(c.height,r)})}let i=a.sort((o,u)=>u.h-o.h),s=new Array(e.length),n=[];for(let o=0,u=i.length;o<u;o++){let c=i[o],d=null,h=-1;for(let m=0;m<n.length;m++)if(d=Ol(n[m],c.w,c.h,t,r),d){h=m;break}if(!d){let m=[{x:0,y:0,width:t}];d=Ol(m,c.w,c.h,t,r),n.push(m),h=n.length-1}s[c.index]={x:d.x,y:d.y,w:c.w,h:c.h,page:h}}return{placements:s,pageCount:Math.max(n.length,1)}}_buildTextureInfo(e){let t=Math.max(e.length,1);this.textureInfo.image.width!==t&&(this.textureInfo.dispose(),this.textureInfo=new Al(new Uint32Array(t*4),t,1,Pl,El),this.textureInfoNode.value=this.textureInfo);let r=this.textureInfo,{data:a}=r.image;for(let i=0,s=e.length;i<s;i++){let{x:n,y:o,w:u,h:c,page:d}=e[i];a[i*4+0]=n&65535|(o&65535)<<16,a[i*4+1]=u&65535|(c&65535)<<16,a[i*4+2]=d&65535}r.needsUpdate=!0}_renderTextures(e,t,r){let{quadMesh:a,srgbQuadMesh:i,srgbMap:s,renderTarget:n,width:o,height:u}=this,c=e.getRenderTarget(),d=e.toneMapping,h=e.autoClear,m=e.getScissorTest(),f=e.getClearAlpha();e.getClearColor(kl),e.toneMapping=Lf,e.autoClear=!1,e.setScissorTest(!0),e.setClearColor(0,0);for(let p=0,g=n.depth;p<g;p++)n.viewport.set(0,0,o,u),n.scissor.set(0,0,o,u),e.setRenderTarget(n,p),e.clear();for(let p=0,g=t.length;p<g;p++){let{x:y,y:S,w:I,h:T,page:_}=r[p],$=t[p];if(n.viewport.set(y,S,I,T),n.scissor.set(y,S,I,T),e.setRenderTarget(n,_),$.isRenderTargetTexture){let M=$.matrixAutoUpdate;Bl.copy($.matrix),$.matrix.identity(),$.matrixAutoUpdate=!1,$.colorSpace===Ll?(s.value=$,i.render(e)):(a.material.map=$,a.render(e)),$.matrixAutoUpdate=M,$.matrix.copy(Bl)}else{let M=$.clone();M.matrixAutoUpdate=!1,M.matrix.identity(),M.colorSpace===Ll&&(M.colorSpace=zf),a.material.map=M,a.render(e),M.dispose()}}n.viewport.set(0,0,o,u),n.scissor.set(0,0,o,u),a.material.map=null,s.value=null,e.setClearColor(kl,f),e.setScissorTest(m),e.autoClear=h,e.setRenderTarget(c),e.toneMapping=d}};import{Matrix3 as Yf,DataTexture as Zf,LinearFilter as Vl}from"three/webgpu";import{texture as Wl,sampler as Jf,uniform as Gl,PI as yr}from"three/tsl";import{wgslTagFn as et}from"three-mesh-bvh/webgpu";import{StorageTexture as qf,RedFormat as jf,FloatType as Kf,NearestFilter as zl}from"three/webgpu";import{texture as Qf,storageTexture as Xf,globalId as Hl}from"three/tsl";import{wgslTagFn as vr}from"three-mesh-bvh/webgpu";import{PI as Gf}from"three/tsl";import{wgslTagFn as gr}from"three-mesh-bvh/webgpu";var pr=gr`
	fn readCdf( cdf: texture_2d<f32>, i: u32 ) -> f32 {

		let width = textureDimensions( cdf ).x;
		return textureLoad( cdf, vec2u( i % width, i / width ), 0 ).r;

	}
`,Hs=gr`
	fn searchCdf( cdf: texture_2d<f32>, r: f32, offset: u32, count: u32, fraction: ptr<function, f32> ) -> u32 {

		var lower = 0u;
		var upper = count - 1u;
		while ( lower < upper ) {

			let mid = ( lower + upper ) >> 1u;
			if ( ${pr}( cdf, offset + mid + 1u ) <= r ) {

				lower = mid + 1u;

			} else {

				upper = mid;

			}

		}

		let start = ${pr}( cdf, offset + lower );
		let end = ${pr}( cdf, offset + lower + 1u );
		*fraction = select( 0.5, saturate( ( r - start ) / ( end - start ) ), end > start );
		return lower;

	}
`,Re=gr`
	fn getEnvPatchRowStart( map: texture_2d<f32>, row: u32 ) -> f32 {

		let height = f32( textureDimensions( map ).y );
		return clamp( f32( row ) - 0.5, 0.0, height );

	}
`,Ja=gr`
	fn getEnvCornerWeight( map: texture_2d<f32>, x: u32, row: u32 ) -> f32 {

		let size = textureDimensions( map );
		let texel = vec2u( x % size.x, u32( clamp( i32( row ) - 1, 0, i32( size.y ) - 1 ) ) );
		let luminance = dot( textureLoad( map, texel, 0 ).rgb, vec3f( 0.2126, 0.7152, 0.0722 ) );
		return luminance * sin( ${Gf} * ${Re}( map, row ) / f32( size.y ) );

	}
`,xr=gr`
	fn getEnvPatchCorners( map: texture_2d<f32>, cell: vec2u ) -> vec4f {

		return vec4f(
			${Ja}( map, cell.x, cell.y ),
			${Ja}( map, cell.x + 1u, cell.y ),
			${Ja}( map, cell.x, cell.y + 1u ),
			${Ja}( map, cell.x + 1u, cell.y + 1u ),
		);

	}
`;var Ul=8192,ei=class extends qf{constructor(){super(8,1),this.format=jf,this.type=Kf,this.minFilter=zl,this.magFilter=zl,this.generateMipmaps=!1,this._mapNode=null,this._rowKernel=null,this._marginalKernel=null}generate(e,t){let{width:r,height:a}=t.image,i=a+2+(a+1)*(r+1)+1;this.setSize(Math.min(i,Ul),Math.ceil(i/Ul)),this._rowKernel===null&&this._initKernels(t),this._mapNode.value=t;let{_rowKernel:s,_marginalKernel:n}=this;e.compute(s.kernel,s.getDispatchSize(a+1)),e.compute(n.kernel,[1,1,1])}dispose(){super.dispose(),this._rowKernel?.dispose(),this._marginalKernel?.dispose(),this._rowKernel=null,this._marginalKernel=null}_initKernels(e){let t=Qf(e),r=Xf(this).toReadWrite(),a=vr`
			fn readCdfEntry( i: u32 ) -> f32 {

				let width = textureDimensions( ${r} ).x;
				return textureLoad( ${r}, vec2u( i % width, i / width ) ).r;

			}
		`,i=vr`
			fn writeCdfEntry( i: u32, value: f32 ) -> void {

				let width = textureDimensions( ${r} ).x;
				textureStore( ${r}, vec2u( i % width, i / width ), vec4f( value ) );

			}
		`,s=vr`
			fn getPatchWeight( cell: vec2u ) -> f32 {

				let height = ${Re}( ${t}, cell.y + 1u ) - ${Re}( ${t}, cell.y );
				return height * dot( ${xr}( ${t}, cell ), vec4f( 0.25 ) );

			}
		`,n=vr`
			fn compute( globalId: vec3u ) -> void {

				let size = textureDimensions( ${t} );
				let row = globalId.x;
				if ( row > size.y ) {

					return;

				}

				var total = 0.0;
				for ( var x = 0u; x < size.x; x ++ ) {

					total += ${s}( vec2u( x, row ) );

				}

				// an all black row is never picked, so its CDF is left at zero
				let rowStart = size.y + 2u + row * ( size.x + 1u );
				var sum = 0.0;
				${i}( rowStart, 0.0 );
				for ( var x = 0u; x < size.x; x ++ ) {

					sum += ${s}( vec2u( x, row ) );
					${i}( rowStart + x + 1u, select( 0.0, sum / total, total > 0.0 ) );

				}

				${i}( row + 1u, total );

			}
		`,o=vr`
			fn compute( globalId: vec3u ) -> void {

				if ( globalId.x != 0u ) {

					return;

				}

				let size = textureDimensions( ${t} );
				var total = 0.0;
				for ( var y = 0u; y <= size.y; y ++ ) {

					total += ${a}( y + 1u );

				}

				var sum = 0.0;
				${i}( 0u, 0.0 );
				for ( var y = 0u; y <= size.y; y ++ ) {

					sum += ${a}( y + 1u );
					${i}( y + 1u, select( 0.0, sum / total, total > 0.0 ) );

				}

				${i}( size.y + 2u + ( size.y + 1u ) * ( size.x + 1u ), total );

			}
		`;this._mapNode=t,this._rowKernel=new v(n({globalId:Hl}),{workgroupSize:[64]}),this._marginalKernel=new v(o({globalId:Hl}),{workgroupSize:[1]})}};var ti=class{constructor(){let e=new Zf(new Uint8Array(4),1,1);e.minFilter=Vl,e.magFilter=Vl,e.needsUpdate=!0,this.defaultMap=e,this.cdfTexture=new ei,this.mapNode=Wl(e),this.mapSampler=Jf(this.mapNode),this.cdfTextureNode=Wl(this.cdfTexture).setName("envCdf"),this.rotationNode=Gl(new Yf),this.intensityNode=Gl(1),this._initFns()}updateFrom(e,t){this.mapNode.value=t,this.cdfTexture.generate(e,t)}dispose(){this.defaultMap.dispose(),this.cdfTexture.dispose()}_initFns(){let{mapNode:e,mapSampler:t,cdfTextureNode:r,rotationNode:a,intensityNode:i}=this;this.getTotalSum=et`
			fn getEnvTotalSum() -> f32 {

				let resolution = textureDimensions( ${e} );
				return ${pr}( ${r}, resolution.y + 2u + ( resolution.y + 1u ) * ( resolution.x + 1u ) );

			}
		`;let s=et`
			${[b]}
			fn sampleEnvLinear( u: f32, a: f32, b: f32 ) -> f32 {

				let denominator = a + sqrt( mix( a * a, b * b, u ) );
				return select( u, min( u * ( a + b ) / denominator, ONE_MINUS_EPSILON ), denominator > 0.0 );

			}
		`,n=et`
			fn getEnvPatchPdf( corners: vec4f, local: vec2f, uv: vec2f ) -> f32 {

				// the bilinear weight over the total is the pdf over the map in texels
				let weight = mix( mix( corners.x, corners.y, local.x ), mix( corners.z, corners.w, local.x ), local.y );
				let total = ${this.getTotalSum}();
				let resolution = vec2f( textureDimensions( ${e} ) );

				// the equirect projection stretches the map by 1 / sin( theta ) over the sphere
				let sinTheta = sin( ${yr} * uv.y );
				let isValid = sinTheta > 0.0 && total > 0.0;
				return select( 0.0, weight * resolution.x * resolution.y / ( total * 2.0 * ${yr} * ${yr} * sinTheta ), isValid );

			}
		`;this.sampleColor=et`
			fn sampleEnv( direction: vec3f ) -> vec4f {

				let sampleDir = ${a} * direction;
				let mapUv = ${ft}( sampleDir );
				let col = textureSampleLevel( ${e}, ${t}, mapUv, 0 );

				return vec4f( ${i} * col.rgb, col.a );

			}
		`,this.sampleDir=et`
			fn sampleEnvDir( r: vec2f ) -> ${Vi} {

				var result: ${Vi};

				// pick a patch: the marginal CDF picks its row and that row's CDF picks its column. Where each random
				// value falls between its two CDF entries is kept as a fraction, to place the sample within the patch
				let resolution = textureDimensions( ${e} );
				var rowFraction = 0.0;
				var columnFraction = 0.0;
				let row = ${Hs}( ${r}, r.x, 0u, resolution.y + 1u, &rowFraction );
				let column = ${Hs}( ${r}, r.y, resolution.y + 2u + row * ( resolution.x + 1u ), resolution.x, &columnFraction );
				let cell = vec2u( column, row );

				// place the sample within the patch in proportion to its bilinear weight, from 0 to 1 on each axis: its
				// height from the summed top and bottom corner weights, then its position across at that height
				let corners = ${xr}( ${e}, cell );
				var local: vec2f;
				local.y = ${s}( rowFraction, corners.x + corners.y, corners.z + corners.w );
				local.x = ${s}( columnFraction, mix( corners.x, corners.z, local.y ), mix( corners.y, corners.w, local.y ) );

				// the sample's position in texels. Patch column "column" starts at texel center "column", so the last
				// column wraps around the seam
				let position = vec2f(
					f32( column ) + 0.5 + local.x,
					mix( ${Re}( ${e}, row ), ${Re}( ${e}, row + 1u ), local.y ),
				);
				let uv = vec2f( fract( position.x / f32( resolution.x ) ), position.y / f32( resolution.y ) );

				let direction = ${hn}( uv );
				let color = textureSampleLevel( ${e}, ${t}, uv, 0 ).rgb;

				result.direction = transpose( ${a} ) * direction;
				result.color = color * ${i};
				result.pdf = ${n}( corners, local, uv );

				return result;

			}
		`,this.getWeight=et`
			fn getEnvWeight() -> f32 {

				let resolution = textureDimensions( ${e} );
				return ${i} * ${yr} * ${yr} * ${this.getTotalSum}() / ( 2.0 * f32( resolution.x * resolution.y ) );

			}
		`,this.getDirPdf=et`
			fn getEnvDirPdf( direction: vec3f ) -> f32 {

				// the patch holding the direction, and where in it the direction falls from 0 to 1 on each axis. Patch
				// column "x" starts at texel center "x", so directions left of texel center 0 fall in the last column
				let rotatedDir = ${a} * direction;
				let mapUv = ${ft}( rotatedDir );
				let resolution = textureDimensions( ${e} );
				let x = mapUv.x * f32( resolution.x ) - 0.5;
				let y = mapUv.y * f32( resolution.y );
				let column = u32( floor( x ) + f32( resolution.x ) ) % resolution.x;
				let row = min( u32( y + 0.5 ), resolution.y );
				let start = ${Re}( ${e}, row );
				let end = ${Re}( ${e}, row + 1u );
				let local = vec2f( x - floor( x ), saturate( ( y - start ) / ( end - start ) ) );

				return ${n}( ${xr}( ${e}, vec2u( column, row ) ), local, mapUv );

			}
		`}};import{texture as Us,uniform as nm}from"three/tsl";import{Box3 as lm,RGBAFormat as Xl,RGIntegerFormat as Yl,RGBAIntegerFormat as Zl,FloatType as Jl,UnsignedIntType as si}from"three/webgpu";import{wgslTagFn as Ee,contextProxy as cm,contextProxyFn as oi}from"three-mesh-bvh/webgpu";import{BVH as em,CENTER as tm}from"three-mesh-bvh";var ql=8,jl=6,rm=15,am=65535,ri=8,ai=3,im=4,Kl=7,ii=class extends em{constructor(e,t){super(),this.triangleBounds=e,this.trianglePowers=t,this.primitiveBuffer=new Uint32Array(e.length/6).map((r,a)=>a),this.primitiveBufferStride=1,this.init({strategy:tm,targetLeafSize:1,_strictLeafSize:1,maxDepth:1/0,verbose:!1})}getRootRanges(){return[{offset:0,count:this.primitiveBuffer.length}]}writePrimitiveBounds(e,t,r){for(let a=0;a<6;a++)t[r+a]=this.triangleBounds[e*6+a]}packNodesBuffer(){let{trianglePowers:e,primitiveBuffer:t}=this,r=this._roots[0],a=new Float32Array(r),i=new Uint32Array(r),s=new Uint16Array(r),n=a.length/ql,o=new Float32Array(n*ri),u=new Uint32Array(e.length);for(let c=n-1;c>=0;c--){let d=c*ql,h=c*ri;for(let f=0;f<3;f++)o[h+f]=a[d+f],o[h+im+f]=a[d+3+f];if(s[d*2+rm]===am){let f=i[d+jl],p=t[f];o[h+ai]=e[p],o[h+Kl]=-(p+1),u[p]=c}else{let f=c+1,p=c+i[d+jl],g=o[f*ri+ai],y=o[p*ri+ai];o[h+ai]=g+y,o[h+Kl]=p}}return{nodesBuffer:o,leafNodeIndices:u}}};import{DataTexture as sm,NearestFilter as Ql}from"three/webgpu";var om=8192,De=class extends sm{constructor(e,t,r,a){let i=e.length/t,s=Math.min(Math.max(i,1),om),n=Math.max(Math.ceil(i/s),1),o=new e.constructor(s*n*t);o.set(e),super(o,s,n,r,a),this.minFilter=Ql,this.magFilter=Ql,this.generateMipmaps=!1,this.needsUpdate=!0}};var um=1e-20,Vs=new lm,ni=class{constructor(){this.triangleCountNode=nm(0,"uint"),this.lightTreeTextureNode=Us(new De(new Float32Array(0),4,Xl,Jl)).setName("lightTree"),this.emissiveTrianglesTextureNode=Us(new De(new Uint32Array(0),4,Zl,si)).setName("emissiveTriangles"),this.firstTrianglesTextureNode=Us(new De(new Uint32Array(0),2,Yl,si)).setName("firstEmissiveTriangles"),this._initFns()}update(e){if(e.bvh===null)return;let t=e.getAllObjectInfo(),r=new Uint32Array(t.length*2),a=[],i=0;t.forEach(h=>{let{objectIndex:m,primitiveOffset:f,primitiveCount:p,visible:g}=h,y=e.shadingModel.getEmissiveLuminance(e.getMaterial(h));y>0&&g&&(r[m*2]=i+1,r[m*2+1]=f,a.push({objectIndex:m,luminance:y}),i+=p)});let s=new Uint32Array(i*4),n=new Float32Array(s.buffer),o=new Float32Array(i*6),u=new Float32Array(i),c=0;a.forEach(({objectIndex:h,luminance:m})=>{e.forEachTriangle(h,(f,p)=>{let g=f.getArea();s[c*4]=h,s[c*4+1]=p,n[c*4+3]=g,u[c]=g*m,Vs.makeEmpty().expandByPoint(f.a).expandByPoint(f.b).expandByPoint(f.c),Vs.min.toArray(o,c*6),Vs.max.toArray(o,c*6+3),c++})});let d=new Float32Array(0);if(i>0){let{nodesBuffer:h,leafNodeIndices:m}=new ii(o,u).packNodesBuffer();m.forEach((f,p)=>s[p*4+2]=f),d=h}this.dispose(),this.triangleCountNode.value=i,this.lightTreeTextureNode.value=new De(d,4,Xl,Jl),this.emissiveTrianglesTextureNode.value=new De(s,4,Zl,si),this.firstTrianglesTextureNode.value=new De(r,2,Yl,si)}dispose(){this.lightTreeTextureNode.value.dispose(),this.emissiveTrianglesTextureNode.value.dispose(),this.firstTrianglesTextureNode.value.dispose()}_initFns(){let{lightTreeTextureNode:e,emissiveTrianglesTextureNode:t,firstTrianglesTextureNode:r,triangleCountNode:a}=this,i=cm("bvhData.storage.objects"),s=oi("bvhData.fns.getTriangleIndices"),n=oi("bvhData.fns.getVertexPosition"),o=oi("shadingModel.fns.getHitEmission"),u=oi("shadingModel.fns.getHitOpacity"),c=Ee`
			fn readLightTreeNode( nodeIndex: u32 ) -> ${at} {

				let firstTexel = ${Ji}( ${e}, nodeIndex * 2u );
				let secondTexel = ${Ji}( ${e}, nodeIndex * 2u + 1u );

				// negative for a leaf
				let childOrTriangle = secondTexel.w;

				var node: ${at};
				node.boundsMin = firstTexel.xyz;
				node.power = firstTexel.w;
				node.boundsMax = secondTexel.xyz;
				node.isLeaf = childOrTriangle < 0.0;
				if ( node.isLeaf ) {

					node.emissiveTriangleIndex = u32( - childOrTriangle - 1.0 );

				} else {

					node.firstChildIndex = nodeIndex + 1u;
					node.secondChildIndex = u32( childOrTriangle );

				}

				return node;

			}
		`,d=Ee`
			fn readEmissiveTriangle( emissiveTriangleIndex: u32 ) -> ${Wi} {

				let texel = ${es}( ${t}, emissiveTriangleIndex );

				var triangle: ${Wi};
				triangle.objectIndex = texel.x;
				triangle.triangleIndex = texel.y;
				triangle.leafNodeIndex = texel.z;
				triangle.area = bitcast<f32>( texel.w );
				return triangle;

			}
		`,h=Ee`
			fn getEmissiveTriangleIndex( objectIndex: u32, triangleIndex: u32 ) -> i32 {

				let texel = vec2i( ${es}( ${r}, objectIndex ).xy );
				let firstEmissiveTriangleIndex = texel.x - 1;
				let firstTriangleIndex = texel.y;
				if ( firstEmissiveTriangleIndex < 0 ) {

					return - 1;

				}

				return firstEmissiveTriangleIndex + i32( triangleIndex ) - firstTriangleIndex;

			}
		`,m=Ee`
			fn getLightTreeNodeImportance( node: ${at}, position: vec3f ) -> f32 {

				let toCenter = ( node.boundsMin + node.boundsMax ) * 0.5 - position;
				let boundsSize = node.boundsMax - node.boundsMin;
				let distSq = dot( toCenter, toCenter );
				let radiusSq = dot( boundsSize, boundsSize ) * 0.25;
				return node.power / max( max( distSq, radiusSq ), ${um} );

			}
		`,f=Ee`
			fn getFirstChildChance( firstChild: ${at}, secondChild: ${at}, position: vec3f ) -> f32 {

				let firstImportance = ${m}( firstChild, position );
				let secondImportance = ${m}( secondChild, position );
				let totalImportance = firstImportance + secondImportance;
				if ( totalImportance <= 0.0 ) {

					return - 1.0;

				}

				return firstImportance / totalImportance;

			}
		`;this.getWeight=Ee`
			fn getEmissiveWeight( position: vec3f ) -> f32 {

				if ( ${a} == 0u ) {

					return 0.0;

				}

				return ${m}( ${c}( 0u ), position );

			}
		`,this.sample=Ee`
			fn sampleEmissiveTriangle( position: vec3f, ruv: vec3f ) -> ${N} {

				var lightRec: ${N};

				// pick a leaf by walking down the tree, rescaling the random number to reuse it at each node
				var node = ${c}( 0u );
				var trianglePdf = 1.0;
				var random = ruv.x;
				while ( ! node.isLeaf ) {

					let firstChild = ${c}( node.firstChildIndex );
					let secondChild = ${c}( node.secondChildIndex );
					let firstChildChance = ${f}( firstChild, secondChild, position );
					if ( firstChildChance < 0.0 ) {

						return lightRec;

					}

					if ( random < firstChildChance ) {

						node = firstChild;
						trianglePdf *= firstChildChance;
						random = random / firstChildChance;

					} else {

						node = secondChild;
						trianglePdf *= 1.0 - firstChildChance;
						random = ( random - firstChildChance ) / ( 1.0 - firstChildChance );

					}

				}

				// get the triangle of the leaf
				let triangle = ${d}( node.emissiveTriangleIndex );
				let objectInfo = ${i}[ triangle.objectIndex ];
				let indices = ${s}( triangle.triangleIndex, objectInfo.indexOffset );
				let a = ${n}( indices.x, objectInfo.attributesOffset );
				let b = ${n}( indices.y, objectInfo.attributesOffset );
				let c = ${n}( indices.z, objectInfo.attributesOffset );
				let triangleNormal = normalize( ( transpose( objectInfo.inverseMatrixWorld ) * vec4f( cross( b - a, c - a ), 0.0 ) ).xyz );

				// pick a point uniformly over the triangle's area
				let sqrtRandom = sqrt( ruv.y );
				let barycoord = vec3f( 1.0 - sqrtRandom, ruv.z * sqrtRandom, ( 1.0 - ruv.z ) * sqrtRandom );
				let localPoint = barycoord.x * a + barycoord.y * b + barycoord.z * c;
				let lightPoint = ( objectInfo.matrixWorld * vec4f( localPoint, 1.0 ) ).xyz;

				let toPosition = position - lightPoint;
				let distSq = dot( toPosition, toPosition );
				let cosLight = dot( triangleNormal, toPosition ) * inverseSqrt( distSq );
				let side = select( - 1.0, 1.0, cosLight > 0.0 );

				// get the light emitted toward the position, scaled by the surface's opacity
				let opacity = ${u}( objectInfo.materialIndex, objectInfo.color.a, indices, objectInfo.attributesOffset, barycoord, side );
				let emission = opacity * ${o}(
					triangle.objectIndex, indices, barycoord, side, triangleNormal * side, toPosition * inverseSqrt( distSq ),
				);
				if ( triangle.area <= 0.0 || distSq <= 0.0 || cosLight == 0.0 || all( emission == vec3f( 0.0 ) ) ) {

					return lightRec;

				}

				${gt}( &lightRec, position, lightPoint, triangleNormal );
				lightRec.emission = emission;
				lightRec.lightType = ${os};

				// convert the pdf from the triangle's area to solid angle
				lightRec.pdf = trianglePdf / triangle.area * distSq / abs( cosLight );
				return lightRec;

			}
		`,this.getPdf=Ee`
			fn getEmissiveTrianglePdf( position: vec3f, lightPoint: vec3f, triangleNormal: vec3f, objectIndex: u32, triangleIndex: u32 ) -> f32 {

				if ( ${a} == 0u ) {

					return 0.0;

				}

				let emissiveTriangleIndex = ${h}( objectIndex, triangleIndex );
				if ( emissiveTriangleIndex < 0 ) {

					return 0.0;

				}

				let triangle = ${d}( u32( emissiveTriangleIndex ) );
				let toPosition = position - lightPoint;
				let distSq = dot( toPosition, toPosition );
				let cosLight = abs( dot( triangleNormal, toPosition ) ) * inverseSqrt( distSq );
				if ( triangle.area <= 0.0 || distSq <= 0.0 || cosLight <= 0.0 ) {

					return 0.0;

				}

				// walk down the tree to the triangle's leaf. Nodes before the second child are under the first child
				var node = ${c}( 0u );
				var trianglePdf = 1.0;
				while ( ! node.isLeaf ) {

					let firstChild = ${c}( node.firstChildIndex );
					let secondChild = ${c}( node.secondChildIndex );
					let firstChildChance = ${f}( firstChild, secondChild, position );
					if ( firstChildChance < 0.0 ) {

						return 0.0;

					}

					if ( triangle.leafNodeIndex < node.secondChildIndex ) {

						node = firstChild;
						trianglePdf *= firstChildChance;

					} else {

						node = secondChild;
						trianglePdf *= 1.0 - firstChildChance;

					}

				}

				// convert the pdf from the triangle's area to solid angle
				return trianglePdf / triangle.area * distSq / cosLight;

			}
		`}};import{DataTexture as dm,RGBAFormat as hm,ClampToEdgeWrapping as tc,FloatType as fm,Vector3 as br,Quaternion as mm,Matrix4 as pm,NearestFilter as rc}from"three";function ec(l){let e=0;if(l.byteLength!==0){let t=new Uint8Array(l);for(let r=0;r<l.byteLength;r++){let a=t[r];e=(e<<5)-e+a,e|=0}}return e}var Ws=6,gm=11,xm=0,vm=1,ym=2,bm=3,Sm=4,le=new br,U=new br,ac=new pm,Pt=new mm,ic=new br,pe=new br,Tm=new br(0,1,0),li=class{constructor(){let e=new dm(new Float32Array(4),1,1);e.format=hm,e.type=fm,e.wrapS=tc,e.wrapT=tc,e.generateMipmaps=!1,e.minFilter=rc,e.magFilter=rc,this.tex=e,this.count=0}updateFrom(e,t=[]){let r=this.tex,a=Math.max(e.length*Ws,1),i=Math.ceil(Math.sqrt(a));r.image.width!==i&&(r.dispose(),r.image.data=new Float32Array(i*i*4),r.image.width=i,r.image.height=i);let s=r.image.data;for(let o=0,u=e.length;o<u;o++){let c=e[o],d=o*Ws*4,h=0;for(let f=0;f<Ws*4;f++)s[d+f]=0;c.getWorldPosition(U),s[d+h++]=U.x,s[d+h++]=U.y,s[d+h++]=U.z;let m=xm;if(c.isRectAreaLight&&c.isCircular?m=vm:c.isSpotLight?m=ym:c.isDirectionalLight||c.isSunLight?m=bm:c.isPointLight&&(m=Sm),s[d+h++]=m,s[d+h++]=c.color.r,s[d+h++]=c.color.g,s[d+h++]=c.color.b,s[d+h++]=c.intensity,c.getWorldQuaternion(Pt),c.isRectAreaLight)le.set(c.width,0,0).applyQuaternion(Pt),s[d+h++]=le.x,s[d+h++]=le.y,s[d+h++]=le.z,h++,U.set(0,c.height,0).applyQuaternion(Pt),s[d+h++]=U.x,s[d+h++]=U.y,s[d+h++]=U.z,s[d+h++]=le.cross(U).length()*(c.isCircular?Math.PI/4:1);else if(c.isSpotLight){let f=c.radius||0;ic.setFromMatrixPosition(c.matrixWorld),pe.setFromMatrixPosition(c.target.matrixWorld),ac.lookAt(ic,pe,Tm),Pt.setFromRotationMatrix(ac),le.set(1,0,0).applyQuaternion(Pt),s[d+h++]=le.x,s[d+h++]=le.y,s[d+h++]=le.z,h++,U.set(0,1,0).applyQuaternion(Pt),s[d+h++]=U.x,s[d+h++]=U.y,s[d+h++]=U.z,s[d+h++]=Math.PI*f*f,s[d+h++]=f,s[d+h++]=c.decay,s[d+h++]=c.distance,s[d+h++]=Math.cos(c.angle),s[d+h++]=Math.cos(c.angle*(1-c.penumbra)),s[d+h++]=c.iesMap?t.indexOf(c.iesMap):-1}else if(c.isPointLight){let f=le.setFromMatrixPosition(c.matrixWorld);s[d+h++]=f.x,s[d+h++]=f.y,s[d+h++]=f.z,h++,h+=4,h+=1,s[d+h++]=c.decay,s[d+h++]=c.distance}else if(c.isDirectionalLight){let f=le.setFromMatrixPosition(c.matrixWorld),p=U.setFromMatrixPosition(c.target.matrixWorld);pe.subVectors(f,p).normalize(),s[d+h++]=pe.x,s[d+h++]=pe.y,s[d+h++]=pe.z}else c.isSunLight&&(pe.setFromMatrixPosition(c.matrixWorld).normalize(),s[d+h++]=pe.x,s[d+h++]=pe.y,s[d+h++]=pe.z);s[d+gm]=c.visibleToCameraRays?1:0}this.count=e.length;let n=ec(s.buffer);return this.hash!==n?(this.hash=n,r.needsUpdate=!0,!0):!1}};var ci=class extends li{constructor(){super(),this.envInfo=new ti,this.emissiveTriangles=new ni,this.countNode=Im(this.count,"uint"),this.buffer=new sc(new Float32Array(2*be.getLength()),be.getLength()),this.bufferNode=wm(this.buffer,be).toReadOnly().setName("lights"),this.iesAtlas=new At({type:_m},"Ies"),this._initFns()}updateFrom(e,t){let r=Array.from(new Set(t.map(u=>u.iesMap).filter(u=>u)));super.updateFrom(t,r),this.iesAtlas.setTextures(e,r);let a=be.getLength(),i=this.count,s=Math.max(i,2);this.buffer.array.length!==s*a&&(this.buffer.dispose(),this.buffer=new sc(new Float32Array(s*a),a),this.bufferNode.value=this.buffer);let n=this.tex.image.data;this.buffer.array.set(n.subarray(0,i*a));let o=new Int32Array(this.buffer.array.buffer);for(let u=0;u<i;u++){let c=u*a;o[c+3]=Math.round(n[c+3]),o[c+11]=Math.round(n[c+11]),o[c+21]=Math.round(n[c+21])}this.buffer.needsUpdate=!0,this.countNode.value=this.count}_initFns(){let{bufferNode:e,countNode:t,iesAtlas:r,envInfo:a,emissiveTriangles:i}=this;this.isLightVisibleToCamera=ce`
			fn isLightVisibleToCamera( index: u32 ) -> bool {

				return ${e}[ index ].visibleToCameraRays != 0;

			}
		`,this.getLightWeight=ce`
			fn getLightWeight( index: u32, position: vec3f ) -> f32 {

				let light = ${e}[ index ];
				let power = ${dn}( light.color * light.intensity );
				if ( light.lightType == ${rs} ) {

					// the most any point on the spot's disc lights the position. Ies profiles are not
					// evaluated here
					let nearest = ${vn}( light, position );
					var attenuation = 1.0;
					if ( light.iesProfile < 0 ) {

						attenuation = ${ns}( light.coneCos, light.penumbraCos, nearest.x );

					}

					return power * attenuation * ${ia}( nearest.y, light.distance, light.decay );

				} else if ( light.lightType == ${is} ) {

					// the point light's world position is packed into the u slot
					let dist = length( light.u - position );
					return power * ${ia}( dist, light.distance, light.decay );

				} else if ( light.lightType == ${as} ) {

					return power;

				} else {

					let toLight = light.position - position;
					let distSq = dot( toLight, toLight );
					if ( distSq == 0.0 ) {

						return 0.0;

					}

					// area lights only emit from their front face, and the distance is held above the size
					// of the light so positions on or near it do not dominate
					let normal = normalize( cross( light.u, light.v ) );
					let cosTheta = dot( toLight, normal ) * inverseSqrt( distSq );
					return power * light.area * max( cosTheta, 0.0 ) / max( distSq, light.area );

				}

			}
		`,this.getLightsWeight=ce`
			fn getLightsWeight( position: vec3f ) -> f32 {

				var total = ${a.getWeight}();
				${x("EMISSIVE_TRIANGLES")`total += ${i.getWeight}( position );`}
				for ( var i = 0u; i < ${t}; i ++ ) {

					total += ${this.getLightWeight}( i, position );

				}

				return total;

			}
		`,this.getEnvironmentPdf=ce`
			fn getEnvironmentPdf( position: vec3f, direction: vec3f ) -> f32 {

				let envWeight = ${a.getWeight}();
				if ( envWeight <= 0.0 ) {

					return 0.0;

				}

				return ${a.getDirPdf}( direction ) * envWeight / ${this.getLightsWeight}( position );

			}
		`,this.selectLight=ce`
			fn selectLight( position: vec3f, r: f32, selectionPdf: ptr<function, f32> ) -> u32 {

				let count = ${t};
				let envWeight = ${a.getWeight}();
				let totalWeight = ${this.getLightsWeight}( position );
				if ( totalWeight <= 0.0 ) {

					*selectionPdf = 0.0;
					return 0u;

				}

				let targetWeight = r * totalWeight;
				var accumulated = 0.0;

				// choose the emissive triangles
				${x("EMISSIVE_TRIANGLES")`
					let emissiveWeight = ${i.getWeight}( position );
					if ( targetWeight < emissiveWeight ) {

						*selectionPdf = emissiveWeight / totalWeight;
						return count + 1u;

					}

					accumulated = emissiveWeight;
				`}

				var lastWeighted = 0u;
				var index = count;
				for ( var i = 0u; i < count; i ++ ) {

					let lightWeight = ${this.getLightWeight}( i, position );
					accumulated += lightWeight;
					if ( lightWeight > 0.0 ) {

						lastWeighted = i;

					}

					if ( targetWeight < accumulated ) {

						index = i;
						break;

					}

				}

				// rounding can carry the target past the last light when there is no environment
				if ( index == count && envWeight <= 0.0 ) {

					index = lastWeighted;

				}

				var weight = envWeight;
				if ( index < count ) {

					weight = ${this.getLightWeight}( index, position );

				}

				*selectionPdf = weight / totalWeight;
				return index;

			}
		`,this.randomLightSample=ce`
			fn randomLightSample( lightIndex: u32, rayOrigin: vec3f, ruv: vec2f ) -> ${N} {

				let light = ${e}[ lightIndex ];

				var result: ${N};
				if ( light.lightType == ${rs} ) {

					result = ${xn}( light, rayOrigin, ruv );

					let spotNormal = normalize( cross( light.u, light.v ) );
					let cosTheta = dot( result.direction, spotNormal );
					var spotAttenuation: f32;
					if ( light.iesProfile >= 0 ) {

						// half a texel of the profile's tile in the atlas
						let texelInset = 0.5 / ${r.getTextureSize}( light.iesProfile );

						// tilt spans [ 0, 180 ]deg inset to the texel centers, twist covers [ 0, 359 ]deg and wraps
						let tiltAngle = mix( texelInset.x, 1.0 - texelInset.x, acos( cosTheta ) / PI );
						let twistAngle = ( atan2( dot( result.direction, light.v ), dot( result.direction, light.u ) ) + PI ) / ( 2.0 * PI ) + texelInset.y;
						let packedProfile = ( 1 << 25 ) | light.iesProfile;
						spotAttenuation = ${r.sampleTexel}( vec2f( tiltAngle, twistAngle ), packedProfile, 0.0 ).r;

					} else {

						spotAttenuation = ${ns}( light.coneCos, light.penumbraCos, cosTheta );

					}

					result.emission *= spotAttenuation;

				} else if ( light.lightType == ${is} ) {

					// the point light's world position is packed into the u slot
					let lightRay = light.u - rayOrigin;
					let lightDist = length( lightRay );
					let cutoffDistance = light.distance;
					var distanceFalloff = 1.0 / max( pow( lightDist, light.decay ), 0.01 );
					if ( cutoffDistance > 0.0 ) {

						let window = clamp( 1.0 - pow( lightDist / cutoffDistance, 4.0 ), 0.0, 1.0 );
						distanceFalloff *= window * window;

					}

					${gt}( &result, rayOrigin, light.u, lightRay );
					result.pdf = 1.0;
					result.emission = light.color * light.intensity * distanceFalloff;
					result.lightType = light.lightType;

				} else if ( light.lightType == ${as} ) {

					// the directional light's direction is packed into the u slot
					result.dist = ${Y};
					result.direction = light.u;
					result.pdf = 1.0;
					result.emission = light.color * light.intensity;
					result.lightType = light.lightType;

				} else {

					result = ${gn}( light, rayOrigin, ruv );

				}

				return result;

			}
		`,this.sampleLight=ce`
			fn sampleLight( position: vec3f, random: vec4f ) -> ${N} {

				var lightRec: ${N};
				var selectionPdf = 0.0;
				let lightIndex = ${this.selectLight}( position, random.x, &selectionPdf );
				if ( selectionPdf <= 0.0 ) {

					return lightRec;

				}

				let environmentIndex = ${t};
				${x("EMISSIVE_TRIANGLES")`
					let emissiveTrianglesIndex = ${t} + 1u;
					if ( lightIndex == emissiveTrianglesIndex ) {

						lightRec = ${i.sample}( position, random.yzw );

					} else
				`}
				if ( lightIndex == environmentIndex ) {

					// the environment, sampled from its CDF, as a light of kind ENVIRONMENT
					let envSample = ${a.sampleDir}( random.zw );
					lightRec.direction = envSample.direction;
					lightRec.emission = envSample.color;
					lightRec.pdf = envSample.pdf;
					lightRec.dist = ${Y};
					lightRec.lightType = ${ss};

				} else {

					lightRec = ${this.randomLightSample}( lightIndex, position, random.zw );

				}

				lightRec.pdf *= selectionPdf;
				return lightRec;

			}
		`,this.intersectLightAtIndex=ce`
			fn intersectLightAtIndex( rayOrigin: vec3f, rayDirection: vec3f, index: u32, lightRec: ptr<function, ${N}> ) -> bool {

				let light = ${e}[ index ];

				var u = light.u;
				var v = light.v;
				let normal = normalize( cross( u, v ) );

				// only front-facing area lights can be hit
				if ( dot( normal, rayDirection ) > 0.0 ) {

					u *= 1.0 / dot( u, u );
					v *= 1.0 / dot( v, v );

					var dist = - 1.0;
					if ( light.lightType == ${ta} ) {

						dist = ${mn}( light.position, normal, u, v, rayOrigin, rayDirection );

					} else if ( light.lightType == ${ra} ) {

						dist = ${pn}( light.position, normal, u, v, rayOrigin, rayDirection );

					}

					if ( dist > 0.0 ) {

						let cosTheta = dot( rayDirection, normal );
						lightRec.dist = dist;
						lightRec.pdf = ( dist * dist ) / ( light.area * cosTheta );
						lightRec.emission = light.color * light.intensity;
						lightRec.direction = rayDirection;
						lightRec.lightType = light.lightType;
						return true;

					}

				}

				return false;

			}
		`,this.getDirectLight=ce`
			fn getDirectLight(
				lightPdf: f32, lightEmission: vec3f, lightType: i32, evalColor: vec3f, evalPdf: f32,
				transmittance: vec3f, skippedOcclusion: f32, throughput: vec3f, bounce: u32, maxBounces: u32,
			) -> vec3f {

				let isMISWeighted = ${fn}( lightType ) && bounce < maxBounces;
				let misWeight = select( 1.0, mix( ${he}( lightPdf, evalPdf ), 1.0, skippedOcclusion ), isMISWeighted );
				let directLight = throughput * lightEmission * transmittance * evalColor * misWeight / lightPdf;
				return ${E}( directLight, bounce );

			}
		`,this.getLightHits=ce`
			fn getLightHits(
				origin: vec3f, direction: vec3f, start: f32, end: f32,
				throughput: vec3f, scatterPdf: f32, isMISWeighted: bool, bounce: u32,
			) -> vec4f {

				// NEE's total weight at the ray's origin
				var lightTotalWeight = 0.0;
				if ( isMISWeighted ) {

					lightTotalWeight = ${this.getLightsWeight}( origin );

				}

				var light = vec3f( 0.0 );
				var didHit = false;
				for ( var i = 0u; i < ${t}; i ++ ) {

					if ( bounce == 0u && ! ${this.isLightVisibleToCamera}( i ) ) {

						continue;

					}

					var lightRec: ${N};
					if ( ${this.intersectLightAtIndex}( origin, direction, i, &lightRec ) && lightRec.dist > start && lightRec.dist < end ) {

						var misWeight = 1.0;
						if ( isMISWeighted ) {

							let selectionPdf = ${this.getLightWeight}( i, origin ) / lightTotalWeight;
							misWeight = ${he}( scatterPdf, lightRec.pdf * selectionPdf );

						}

						light += ${E}( lightRec.emission * throughput * misWeight, bounce );
						didHit = true;

					}

				}

				return vec4f( light, select( 0.0, 1.0, didHit ) );

			}
		`,this.getEmissiveHitWeight=ce`
			fn getEmissiveHitWeight(
				origin: vec3f, position: vec3f, normal: vec3f, objectIndex: u32, triangleIndex: u32, scatterPdf: f32,
			) -> f32 {

				${x("EMISSIVE_TRIANGLES")`
					let trianglePdf = ${i.getPdf}( origin, position, normal, objectIndex, triangleIndex );
					if ( trianglePdf > 0.0 ) {

						let selectionPdf = ${i.getWeight}( origin ) / ${this.getLightsWeight}( origin );
						return ${he}( scatterPdf, trianglePdf * selectionPdf );

					}
				`}

				return 1.0;

			}
		`}dispose(){this.tex.dispose(),this.buffer.dispose(),this.iesAtlas.dispose(),this.envInfo.dispose(),this.emissiveTriangles.dispose()}};import{DataTexture as $m,LinearFilter as oc,Matrix4 as Rm,RGBAFormat as Dm,RepeatWrapping as nc}from"three";import{sampler as Fm,texture as Cm,uniform as Gs}from"three/tsl";import{wgslTagFn as Mm}from"three-mesh-bvh/webgpu";var ui=class{get map(){return this.mapNode.value}set map(e){this.mapNode.value=e}get blur(){return this.blurNode.value}set blur(e){this.blurNode.value=e}get rotation(){return this.rotationNode.value}get intensity(){return this.intensityNode.value}set intensity(e){this.intensityNode.value=e}constructor(){let e=new $m(new Uint8Array([0,0,0,255]),1,1,Dm);e.minFilter=oc,e.magFilter=oc,e.wrapS=nc,e.wrapT=nc,e.generateMipmaps=!1,e.needsUpdate=!0,this.mapNode=Cm(e),this.mapSampler=Fm(this.mapNode),this.blurNode=Gs(0),this.rotationNode=Gs(new Rm),this.intensityNode=Gs(1),this._initFns()}dispose(){this.map.dispose()}_initFns(){let{mapNode:e,mapSampler:t,blurNode:r,rotationNode:a,intensityNode:i}=this;this.sampleColor=Mm`
			fn sampleBackground( direction: vec3f, uv: vec2f ) -> vec4f {

				let rotatedDir = ( ${a} * vec4f( direction, 0.0 ) ).xyz;
				let offsetDir = ${cn}( rotatedDir, uv ) * 0.5 * ${r};
				let sampleDir = normalize( rotatedDir + offsetDir );

				let mapUv = ${ft}( sampleDir );
				let col = textureSampleLevel( ${e}, ${t}, mapUv, 0 );

				return vec4f( ${i} * col.rgb, col.a );

			}
		`}};import{EquirectangularReflectionMapping as qm,FloatType as jm,LinearFilter as Km,LinearMipMapLinearFilter as Qm,RepeatWrapping as fc,NodeMaterial as Xm,QuadMesh as Ym,RenderTarget as Zm}from"three/webgpu";import{cubeTexture as Jm,uv as ep}from"three/tsl";import{RenderTarget as Nm,FloatType as Am,HalfFloatType as Pm,RGBAFormat as lc,DataTexture as Em,DataUtils as Lm,EquirectangularReflectionMapping as km,NodeMaterial as Bm,QuadMesh as Om}from"three/webgpu";import{Fn as zm,pmremTexture as Hm,uniform as Um,uv as Vm,vec3 as Wm,float as Gm,sin as cc,cos as uc}from"three/tsl";var dc=Math.PI,qs=zm(([l])=>{let e=l.x.sub(.5),t=Gm(1).sub(l.y),r=e.mul(2*dc),a=t.mul(dc),i=cc(a);return Wm(i.mul(uc(r)),uc(a),i.mul(cc(r)))}),hc=class{constructor(e){this.renderer=e,this._blur=Um(0),this._pmremNode=Hm(null,qs(Vm()),this._blur);let t=new Bm;t.colorNode=this._pmremNode,t.toneMapped=!1,this.quad=new Om(t),this.renderTarget=new Nm(1,1,{type:Am,format:lc,depthBuffer:!1})}dispose(){this._pmremNode.value=null,this._pmremNode.dispose(),this.quad.material.dispose(),this.renderTarget.dispose()}async generate(e,t=0,r=null,a=null){let{renderTarget:i,quad:s,renderer:n}=this,o=e.clone();r=r??o.image.width,a=a??o.image.height,i.setSize(r,a),i.texture.colorSpace=o.colorSpace,this._pmremNode.value=o,this._blur.value=t;let u=n.getRenderTarget();n.setRenderTarget(i),s.render(n),n.setRenderTarget(u);let c=await n.readRenderTargetPixelsAsync(i,0,0,r,a),d=new Uint16Array(r*a*4);for(let m=0,f=d.length;m<f;m++)d[m]=Lm.toHalfFloat(c[m]);let h=new Em(d,r,a,lc,Pm);return h.minFilter=o.minFilter,h.magFilter=o.magFilter,h.wrapS=o.wrapS,h.wrapT=o.wrapT,h.mapping=km,h.colorSpace=o.colorSpace,h.needsUpdate=!0,this._pmremNode.value=null,o.dispose(),h}};var js=class extends Xm{constructor(){super(),this.envMapNode=Jm(null,qs(ep())),this.colorNode=this.envMapNode,this.toneMapped=!1,this.depthWrite=!1,this.depthTest=!1}},di=class{constructor(e){this._renderer=e,this._quad=new Ym(new js)}generate(e,t=null,r=null){if(!e.isCubeTexture)throw new Error("CubeToEquirectMaterial: Source can only be cube textures.");let a=e.images[0],i=this._renderer,s=this._quad;t===null&&(t=4*a.height),r===null&&(r=2*a.height);let n=new Zm(t,r,{type:jm,colorSpace:a.colorSpace,depthBuffer:!1});s.material.envMapNode.value=e;let o=i.getRenderTarget(),u=i.autoClear;i.autoClear=!0,i.setRenderTarget(n),s.render(i),i.setRenderTarget(o),i.autoClear=u;let c=n.texture;return c.minFilter=Qm,c.magFilter=Km,c.wrapS=fc,c.wrapT=fc,c.mapping=qm,n}dispose(){this._quad.material.dispose()}};import{DataUtils as tp}from"three";function hi(l){let e=new Uint16Array(l.length);for(let t=0,r=l.length;t<r;++t)e[t]=tp.toHalfFloat(l[t]);return e}var fi=class{constructor(e){this.onStop=e,this._called=!1,this._frame=null,this._check=()=>{if(!this._called){this._frame=null,this.onStop();return}this._called=!1,this._frame=requestAnimationFrame(this._check)}}markCalled(){this._called=!0,this._frame===null&&typeof requestAnimationFrame<"u"&&(this._frame=requestAnimationFrame(this._check))}dispose(){this._frame!==null&&(cancelAnimationFrame(this._frame),this._frame=null)}};import{BufferAttribute as rp,BufferGeometry as ap,StructTypeNode as eo,Vector4 as ip,SkinnedMesh as sp,Matrix3 as op,Matrix4 as to,Raycaster as np,Triangle as lp,Vector3 as wc,MeshBasicMaterial as cp,DoubleSide as up}from"three/webgpu";import{BVHComputeData as dp,intersectRayTriangle as Ks,bvhNodeBoundsStruct as Qs,bvhNodeStruct as hp,rayStruct as ue,wgslTagFn as V,contextProxyFn as Xs}from"three-mesh-bvh/webgpu";import{float as fp,uint as mp}from"three/tsl";import{SkinnedMeshBVH as mc,MeshBVH as pp,SAH as pc,NOT_INTERSECTED as Ys,INTERSECTED as gc,STOP_TRAVERSAL as gp,OrientedBox as xp}from"three-mesh-bvh";var Sr=new ip,Ir=new to,xc=new to,mi=new to,vc=new lp,pi=new xp,yc=new op,bc=new wc,Sc=new wc(0,0,1),Zs=new np,vp={matrixWorld:Ir,material:new cp({side:up})},Tc=32,yp=35,bp=36,Sp=40,Tr=new eo({matrixWorld:"mat4x4f",inverseMatrixWorld:"mat4x4f",visible:"uint",indexOffset:"uint",attributesOffset:"uint",materialIndex:"uint",visibleToShadowRays:"uint",_alignment0:"uint",_alignment1:"uint",_alignment2:"uint",color:"vec4f"},"PathTracerObjectRecord");function Tp(l,e){if(l.isBatchedMesh&&!l.getVisibleAt(e))return!1;for(let t=l;t;t=t.parent)if(t.visible===!1)return!1;return!0}var wr=new eo({indices:"vec4u",normal:"vec3f",didHit:"bool",barycoord:"vec3f",objectIndex:"uint",fogDepth:"vec3f",side:"float",dist:"float",skippedOcclusion:"float",occlusion:"float"},"PathTracerIntersectionResult"),Js=new eo({didHit:"bool",materialIndex:"uint",dist:"float",side:"float",minDist:"float"},"VolumeHit"),_r=class extends dp{constructor(e,t,r={}){super(e,{attributes:{position:"vec3f",normal:"oct16",tangent:"oct16"},...r}),this.shadingModel=t,this.structs.objectRecord=Tr,this.bvhMap=new Map}boxIntersectsMesh(e,t,r){let a=this.bvh.bvhMap.get(r)||[];for(let i=0;i<a.length;i++){let s=a[i];if(!s)continue;if(Ir.copy(r.matrixWorld),(r.isInstancedMesh||r.isBatchedMesh)&&r.getMatrixAt(i,Ir).premultiply(r.matrixWorld),xc.copy(Ir).invert().multiply(t),pi.set(e.min,e.max,xc),pi.needsUpdate=!0,s.shapecast({intersectsBounds:u=>pi.intersectsBox(u),intersectsTriangle:u=>pi.intersectsTriangle(u)}))return!0;e.getCenter(bc).applyMatrix4(t),Zs.set(bc,Sc),Zs.firstHitOnly=!0;let o=s.raycastObject3D(vp,Zs)[0];if(o&&(yc.getNormalMatrix(Ir),o.face.normal.applyMatrix3(yc).dot(Sc)>0))return!0}return!1}updateUvAttributesFromScene(){let{attributes:e}=this,t=new Set(["color"]);delete e.color;for(let r=0;r<8;r++){let a=r===0?"uv":"uv"+r;delete e[a],t.add(a)}this.getRootObject().traverse(r=>{if(r.geometry)for(let a in r.geometry.attributes)t.has(a)&&(a==="color"?e[a]="4x16float":/^uv/.test(a)?e[a]="vec2f":e[a]="vec4f")})}updateUvSampleFunction(){let{structs:e,fns:t}=this,r=[],a=null;e.attributes.membersLayout.forEach(({name:i})=>{if(/^uv/.test(i)){let s=i==="uv"?0:Number(i.replace(/^uv/,""));r.push(`
					case ${s}u: {

						return vertexData.${i}.xy;

					}
				`),a===null&&(a=`vertexData.${i}.xy`)}}),t.getUvFromChannel=V`
			fn getUvFromChannel( vertexData: ${e.attributes}, packed: i32 ) -> vec2f {

				// the uv channel is packed into bits 22-24 of the "*Map" descriptor
				let channel = u32( ( packed >> 22 ) & 0x7 );
				switch ( channel ) {

					${r.join(`
`)}
					default: {

						return ${a??"vec2f( 0.0 )"};

					}

				}

			}
		`}updateColorSampleFn(){let{structs:e,fns:t}=this;!!e.attributes.membersLayout.find(({name:a})=>a==="color")?t.getColor=V`
				fn getColor( vertexData: ${e.attributes} ) -> vec4f {

					return vertexData.color;

				}
			`:t.getColor=V`
				fn getColor( vertexData: ${e.attributes} ) -> vec4f {

					return vec4f( 1.0 );

				}
			`}useTransparencyRaycastFn(){let{storage:e,fns:t}=this,r=Xs("shadingModel.fns.getHitOpacity"),a=Xs("shadingModel.fns.getHitTransmission"),i=Xs("shadingModel.fns.getMaterialMedium"),s=mp().toVar("bvh_objectIndex"),n=fp(1).toVar("bvh_rayScalar"),o=V`
			fn rayBoundsDistance( ray: ${ue}, bounds: ${Qs} ) -> f32 {

				let boundsMin = vec3( bounds.min[0], bounds.min[1], bounds.min[2] );
				let boundsMax = vec3( bounds.max[0], bounds.max[1], bounds.max[2] );

				// avoid 0 * infinity for rays parallel to a slab and on its boundary, as in three-mesh-bvh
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
				if ( t1 < dist ) {

					return - 1.0;

				}

				return dist * ${n};

			}
		`,u={shapeStruct:ue,resultStruct:wr,boundsOrderFn:V`
				fn getBoundsOrder( ray: ${ue}, splitAxis: u32, node: ${hp} ) -> bool {

					return ray.direction[ splitAxis ] >= 0.0;

				}
			`,intersectsBoundsFn:V`
				fn rayIntersectsBounds( ray: ${ue}, bounds: ${Qs}, result: ptr<function, ${wr}> ) -> u32 {

					let dist = ${o}( ray, bounds );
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

			`,transformShapeFn:V`
				fn transformRay( ray: ptr<function, ${ue}>, objectIndex: u32 ) -> bool {

					let toLocal = ${e.objects}[ objectIndex ].inverseMatrixWorld;
					ray.origin = ( toLocal * vec4f( ray.origin, 1.0 ) ).xyz;
					ray.direction = ( toLocal * vec4f( ray.direction, 0.0 ) ).xyz;

					let len = length( ray.direction );
					ray.direction /= len;
					${n} = 1.0 / len;
					${s} = objectIndex;
					return true;

				}
			`,transformResultFn:V`
				fn transformResult( hit: ptr<function, ${wr}>, objectIndex: u32 ) -> void {

					let toLocal = ${e.objects}[ objectIndex ].inverseMatrixWorld;
					hit.normal = normalize( ( transpose( toLocal ) * vec4f( hit.normal, 0.0 ) ).xyz );
					hit.objectIndex = objectIndex;

				}
			`,resetShapeFn:V`
				fn resetRayScalar( objectIndex: u32 ) -> void {

					${n} = 1.0;

				}
			`};t.raycastFirstHit=this.getShapecastFn({...u,name:"raycastFirstHit",intersectRangeFn:V`
				fn intersectRange( ray: ${ue}, offset: u32, count: u32, indexOffset: u32, attributesOffset: u32, result: ptr<function, ${wr}> ) -> u32 {

					var didHit = false;
					for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

						let indices = ${t.getTriangleIndices}( ti, indexOffset );
						let a = ${t.getVertexPosition}( indices.x, attributesOffset );
						let b = ${t.getVertexPosition}( indices.y, attributesOffset );
						let c = ${t.getVertexPosition}( indices.z, attributesOffset );

						var triResult = ${Ks}( ray, a, b, c, 0.0 );
						triResult.dist *= ${n};
						if ( triResult.didHit && ( ray.maxDist <= 0.0 || triResult.dist < ray.maxDist ) && ( ! result.didHit || triResult.dist < result.dist ) ) {

							// partial opacity is resolved at surface processing, but faces on the side the material
							// doesn't render, fully transparent and alpha tested surfaces are skipped here
							let object = ${e.objects}[ ${s} ];
							let opacity = ${r}( object.materialIndex, object.color.a, indices, attributesOffset, triResult.barycoord, triResult.side );
							if ( opacity <= 0.0 ) {

								continue;

							}

							result.didHit = true;
							result.dist = triResult.dist;
							result.normal = triResult.normal;
							result.side = triResult.side;
							result.barycoord = triResult.barycoord;
							result.indices = vec4u( indices, ti );

							didHit = true;

						}

					}

					return select( ${Ys}u, ${gc}u, didHit );

				}
			`}),t.raycastShadow=this.getShapecastFn({...u,name:"raycastShadow",intersectRangeFn:V`
				fn intersectShadowRange( ray: ${ue}, offset: u32, count: u32, indexOffset: u32, attributesOffset: u32, result: ptr<function, ${wr}> ) -> u32 {

					for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

						let indices = ${t.getTriangleIndices}( ti, indexOffset );
						let a = ${t.getVertexPosition}( indices.x, attributesOffset );
						let b = ${t.getVertexPosition}( indices.y, attributesOffset );
						let c = ${t.getVertexPosition}( indices.z, attributesOffset );

						var triResult = ${Ks}( ray, a, b, c, 0.0 );
						triResult.dist *= ${n};
						if ( triResult.didHit && ( ray.maxDist <= 0.0 || triResult.dist < ray.maxDist ) ) {

							let object = ${e.objects}[ ${s} ];

							// pass fog volume boundaries, in any order: entering adds the fog's optical depth back from
							// the fog shadow distance, and leaving takes it away
							${x("FOG")`
								let medium = ${i}( object.materialIndex );
								if ( medium.fogVolume ) {

									let depth = medium.extinction * ( ${ls}( ray.maxDist ) - triResult.dist );
									result.fogDepth += select( - depth, depth, triResult.side > 0.0 );
									continue;

								}
							`}

							// faces on either side block the light, past fully transparent and alpha tested surfaces
							let opacity = ${r}( object.materialIndex, object.color.a, indices, attributesOffset, triResult.barycoord, 0.0 );
							if ( opacity <= 0.0 ) {

								continue;

							}

							// skip the objects not visible to shadow rays. Record the share of bsdf rays this face
							// would stop on the side the material renders: all of them if it's opaque, its opacity if
							// it's partially transparent, less the share it transmits, which bsdf rays pass
							if ( object.visibleToShadowRays == 0u ) {

								let sideOpacity = ${r}( object.materialIndex, object.color.a, indices, attributesOffset, triResult.barycoord, triResult.side );
								let transmission = ${a}( object.materialIndex, indices, attributesOffset, triResult.barycoord );
								result.skippedOcclusion += ( 1.0 - result.skippedOcclusion ) * sideOpacity * ( 1.0 - transmission );
								continue;

							}

							// pass partially transparent surfaces, each blocking its opacity's share of the light still
							// getting through, just as bsdf rays pass them by chance
							if ( opacity < 1.0 ) {

								result.occlusion += ( 1.0 - result.occlusion ) * opacity;
								continue;

							}

							// the first opaque hit ends the whole traversal
							result.didHit = true;
							return ${gp}u;

						}

					}

					return ${Ys}u;

				}
			`}),t.raycastVolumeHit=this.getShapecastFn({name:"raycastVolumeHit",shapeStruct:ue,resultStruct:Js,boundsOrderFn:u.boundsOrderFn,intersectsBoundsFn:V`
				fn volumeRayIntersectsBounds( ray: ${ue}, bounds: ${Qs}, result: ptr<function, ${Js}> ) -> u32 {

					let dist = ${o}( ray, bounds );
					if ( dist < 0.0 || ( result.didHit && dist >= result.dist ) ) {

						return 0u;

					}

					return 1u;

				}
			`,intersectRangeFn:V`
				fn intersectVolumeRange( ray: ${ue}, offset: u32, count: u32, indexOffset: u32, attributesOffset: u32, result: ptr<function, ${Js}> ) -> u32 {

					let object = ${e.objects}[ ${s} ];

					var didHit = false;
					for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

						let indices = ${t.getTriangleIndices}( ti, indexOffset );
						let a = ${t.getVertexPosition}( indices.x, attributesOffset );
						let b = ${t.getVertexPosition}( indices.y, attributesOffset );
						let c = ${t.getVertexPosition}( indices.z, attributesOffset );

						var triResult = ${Ks}( ray, a, b, c, 0.0 );
						triResult.dist *= ${n};
						if ( ! triResult.didHit || triResult.dist <= result.minDist || ( result.didHit && triResult.dist >= result.dist ) ) {

							continue;

						}

						// fully transparent and alpha tested surfaces on either side are passed
						let opacity = ${r}( object.materialIndex, object.color.a, indices, attributesOffset, triResult.barycoord, 0.0 );
						if ( opacity <= 0.0 ) {

							continue;

						}

						result.didHit = true;
						result.materialIndex = object.materialIndex;
						result.dist = triResult.dist;
						result.side = triResult.side;

						didHit = true;

					}

					return select( ${Ys}u, ${gc}u, didHit );

				}
			`,transformShapeFn:V`
				fn transformVolumeRay( ray: ptr<function, ${ue}>, objectIndex: u32 ) -> bool {

					let isVolume = ${i}( ${e.objects}[ objectIndex ].materialIndex ).volume;
					return isVolume && ${u.transformShapeFn}( ray, objectIndex );

				}
			`,resetShapeFn:u.resetShapeFn})}async update(){this.updateUvAttributesFromScene();let{bvh:e}=this;await super.update(),this.bvh!==e&&(this.updateUvSampleFunction(),this.updateColorSampleFn(),this.bvhMap.clear(),this.useTransparencyRaycastFn())}updateTransforms(){this.bvh!==null&&super.updateTransforms()}setShadingModel(e){this.shadingModel=e,this.updateMaterialIndices()}updateMaterialIndices(){let e=this.storage.objects.proxyNode;e!==null&&(this.getAllObjectInfo().forEach(t=>{this.writeMaterialData(t,t.objectIndex,e.value.array.buffer)}),e.value.needsUpdate=!0)}getMaterial({object:e,group:t}){let{material:r,geometry:a}=e;return Array.isArray(r)?r[a.groups[t].materialIndex]:r}_getObjectInfoAt(e){let t=this.storage.objects.proxyNode.value.array;return{...super._getObjectInfoAt(e),visible:t[e*Tr.getLength()+Tc]!==0}}forEachTriangle(e,t){let{storage:r,attributeLayout:a}=this,{indexOffset:i,attributesOffset:s,primitiveOffset:n,primitiveCount:o}=this._getObjectInfoAt(e),u=r.geometry.proxyNode.value.array,c=new Float32Array(u.buffer,u.byteOffset,u.length),d=r.objects.proxyNode.value.array;mi.fromArray(new Float32Array(d.buffer,d.byteOffset,d.length),e*Tr.getLength());let{stride:h,members:m}=a,f=s+m.find(({name:S})=>S==="position").offset,{a:p,b:g,c:y}=vc;for(let S=n;S<n+o;S++){let I=i+S*3;p.fromArray(c,f+u[I]*h).applyMatrix4(mi),g.fromArray(c,f+u[I+1]*h).applyMatrix4(mi),y.fromArray(c,f+u[I+2]*h).applyMatrix4(mi),t(vc,S)}}writeMaterialData(e,t,r){let{shadingModel:a}=this,{object:i,instanceId:s}=e,n=t*Tr.getLength(),o=new Uint32Array(r),u=a.getMaterialIndex(this.getMaterial(e));o[n+Tc]=u!==-1&&Tp(i,s)?1:0,o[n+yp]=u,i.isInstancedMesh&&i.instanceColor?(i.getColorAt(s,Sr),Sr.w=1):i.isBatchedMesh&&i._colorsTexture?i.getColorAt(s,Sr):Sr.setScalar(1),Sr.toArray(new Float32Array(r),n+Sp)}writeObjectRecord(e,t,r,a){super.writeObjectRecord(e,t,r,a),this.writeMaterialData(e,r,a);let i=new Uint32Array(a);i[r*Tr.getLength()+bp]=e.object.visibleToShadowRays===!1?0:1}getBVH(e,t,r){let{bvhMap:a}=this,i=super.getBVH(e,t,r);if(a.has(i)){let s=a.get(i);return Object.assign(r,s.range),s.bvh}else if(i.indirect){let s=new ap;s.attributes=i.geometry.attributes;let n;if(i.geometry.index)n=i.geometry.index.array.slice(r.start,r.count+r.start);else{let{start:u,count:c}=r;n=new Uint32Array(c);for(let d=0,h=r.count;d<h;d++)n[d]=u+d}s.index=new rp(n,1),r.start=0;let o;if(i instanceof mc){let u=i.mesh,c=new sp(s);c.copy(u),c.matrixWorld.copy(u.matrixWorld).decompose(c.position,c.quaternion,c.scale),o=new mc(c,{strategy:pc,targetLeafSize:5})}else o=new pp(s,{strategy:pc,targetLeafSize:5});return a.set(i,{bvh:o,range:{...r}}),o}else return i}};import{MeshBasicNodeMaterial as wp,DataTexture as Ip,NoBlending as _p}from"three/webgpu";import{uv as $p,varying as Rp,texture as Dp,uniform as Fp,wgslFn as Cp}from"three/tsl";var gi=class extends wp{set texture(e){this._texNode.value=e}set layer(e){this._layerUniform.value=e}constructor(){super(),this.blending=_p,this._texNode=Dp(new Ip),this._layerUniform=Fp(0),this.colorNode=Cp(`
			fn atlasDebug( tex: texture_2d_array<f32>, coord: vec2f, layer: f32 ) -> vec4f {

				// flip y so texel origin shows at the top-left
				let dims = vec2f( textureDimensions( tex, 0 ).xy );
				let texel = vec2i( vec2f( coord.x, 1.0 - coord.y ) * dims );
				return textureLoad( tex, texel, i32( layer ), 0 );

			}
		`)(this._texNode,Rp($p()),this._layerUniform)}};import{MeshBasicNodeMaterial as Mp,NoBlending as Np,StorageTexture as Ap}from"three/webgpu";import{uv as Pp,varying as Ep,texture as Lp,uniform as Ic}from"three/tsl";import{wgslTagFn as kp}from"three-mesh-bvh/webgpu";var xi=class extends Mp{set texture(e){this._texNode.value=e}set minCount(e){this._minUniform.value=e}set maxCount(e){this._maxUniform.value=e}constructor(){super(),this.blending=Np,this._texNode=Lp(new Ap(1,1)),this._minUniform=Ic(0),this._maxUniform=Ic(1);let e=kp`
			fn sampleDensity( tex: texture_2d<u32>, coord: vec2f, minCount: f32, maxCount: f32 ) -> vec4f {

				let dims = vec2f( textureDimensions( tex, 0 ) );
				let texel = vec2i( coord * dims );

				// the high bits hold the ray state flags rather than part of the count
				let samples = textureLoad( tex, texel, 0 ).r & ${j}u;

				// stretched across the recorded range rather than from zero, otherwise a converged
				// image with counts bunched near the max reads as uniformly hot
				let range = max( maxCount - minCount, 1.0 );
				let t = clamp( ( f32( samples ) - minCount ) / range, 0.0, 1.0 );

				return vec4f( ${ji}( t ), 1.0 );

			}
		`;this.colorNode=e(this._texNode,Ep(Pp()),this._minUniform,this._maxUniform)}};import{MeshBasicNodeMaterial as Bp,NoBlending as Op}from"three/webgpu";import{uv as zp,varying as Hp,texture as Up,uniform as Vp}from"three/tsl";import{wgslTagFn as Wp}from"three-mesh-bvh/webgpu";var vi=class extends Bp{set texture(e){this._texNode.value=e}set showNormal(e){this._showNormalUniform.value=e?1:0}constructor(){super(),this.blending=Op,this._texNode=Up(te()),this._showNormalUniform=Vp(0,"uint");let e=Wp`
			fn auxDebug( tex: texture_2d_array<u32>, coord: vec2f, showNormal: u32 ) -> vec4f {

				// the rows are stored top down, so the quad's bottom up uv is flipped
				let texel = vec2u( vec2f( coord.x, 1.0 - coord.y ) * vec2f( textureDimensions( tex, 0 ) ) );
				var packed: vec3u;
				for ( var layer = 0u; layer < ${L}u; layer ++ ) {

					packed[ layer ] = textureLoad( tex, texel, layer, 0 ).r;

				}

				let albedo = ${zt}( packed );
				let normal = ${Ht}( packed );
				return vec4f( select( albedo, normal, showNormal == 1u ), 1.0 );

			}
		`;this.colorNode=e(this._texNode,Hp(zp()),this._showNormalUniform)}};import{BufferAttribute as yi}from"three";function _c(l,e){if(!l.index){let t=l.attributes.position.count,r=new Array(t);for(let a=0;a<t;a++)r[a]=a;l.setIndex(r)}if(!l.attributes.normal&&e&&e.includes("normal")&&l.computeVertexNormals(),!l.attributes.uv&&e&&e.includes("uv")){let t=l.attributes.position.count;l.setAttribute("uv",new yi(new Float32Array(t*2),2,!1))}if(!l.attributes.uv2&&e&&e.includes("uv2")){let t=l.attributes.position.count;l.setAttribute("uv2",new yi(new Float32Array(t*2),2,!1))}if(!l.attributes.tangent&&e&&e.includes("tangent"))if(l.attributes.uv&&l.attributes.normal)l.computeTangents();else{let t=l.attributes.position.count;l.setAttribute("tangent",new yi(new Float32Array(t*4),4,!1))}if(!l.attributes.color&&e&&e.includes("color")){let t=l.attributes.position.count,r=new Float32Array(t*4);r.fill(1),l.setAttribute("color",new yi(r,4))}}import{BackSide as ox,FrontSide as nx,DoubleSide as lx,ColorManagement as cx,Vector3 as eu}from"three/webgpu";import{float as tu,vec3 as ux,cameraWorldMatrix as dx,diffuseColor as hx,diffuseContribution as fx,metalness as mx,roughness as px,ior as gx,specularColor as xx,specularColorBlended as vx,specularF90 as yx,diffuseRoughness as bx,clearcoat as Sx,clearcoatRoughness as Tx,sheen as wx,sheenRoughness as Ix,iridescence as _x,iridescenceIOR as $x,iridescenceThickness as Rx,transmission as Dx,dispersion as Fx,emissive as Cx}from"three/tsl";import{wgslTagFn as Dr,contextProxy as uo,contextProxyFn as ho}from"three-mesh-bvh/webgpu";import{RepeatWrapping as qp,ClampToEdgeWrapping as jp,MirroredRepeatWrapping as Kp,NearestFilter as Qp,SRGBColorSpace as Xp,StorageBufferAttribute as $c,StructTypeNode as Dc}from"three/webgpu";import{storage as Yp}from"three/tsl";import{wgslTagFn as ge,proxyFn as Zp,contextProxy as Jp}from"three-mesh-bvh/webgpu";import{proxy as Gp}from"three-mesh-bvh/webgpu";var Et=class{constructor(e={},t=Gp){let r={};return new Proxy({...e},{get(a,i){return r[i]||(r[i]=t(i,a)),r[i]},set(a,i,s){return a[i]=s,!0}})}};var bi=class{constructor(){this._features={}}isUsed(e){return e in this._features}getUsedFeatures(){return Object.keys(this._features)}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}};function Rc(l){switch(l){case qp:return 0;case jp:return 1;case Kp:return 2;default:return 0}}var eg=new Dc({color:"vec3"},"Material"),tg=new Dc({normal:"vec3f",color:"vec3f",emission:"vec3f",opacity:"f32"},"SurfaceRecord"),Si=class{constructor(){this.structs=new Et({material:null,surfaceRecord:null}),this.storage=new Et({materials:null}),this.fns=new Et({sampleTexel:null,getTextureSize:null,getSurfaceRecord:null,bsdfSample:null,bsdfEvalPdf:null,getHitOpacity:null,getHitTransmission:null,getHitEmission:null,getMaterialMedium:null,applyDispersion:null,isAuxSurface:null,isMatte:null},Zp),this.textureAtlas=new At,this.features=new bi,this.materials=[],this.materialsMap=new Map,this.textures=[],this.texturesMap=new Map,this.materialGraphs=null,this.materialGraphOutputs=[],this.materialGraphProperties=[]}init(){}updateFunctions(){let{structs:e,fns:t,textureAtlas:r}=this;e.material=eg,e.surfaceRecord=tg,t.sampleTexel=r.sampleTexel,t.getTextureSize=r.getTextureSize,t.getSurfaceRecord=ge`

			fn getSurfaceRecord(
				material: ${e.material},
				objectColor: vec4f,
				vertexData: ${Jp("bvhData.structs.attributes")},
				hit: ${D},
				view: vec3f,
				blurRoughness: f32,
			) -> ${e.surfaceRecord} {

				var surf: ${e.surfaceRecord};
				surf.normal = hit.normal;
				surf.color = material.color * objectColor.rgb;
				surf.opacity = 1.0;
				return surf;

			}

		`,t.bsdfSample=ge`

			fn bsdfSample( hit: ${D}, surf: ${e.surfaceRecord}, worldWo: vec3f ) -> ${R} {

				var record: ${R};

				let basis = ${We}( surf.normal );
				let wo = normalize( worldWo * basis );
				let wi = ${ln}( wo, ${F}( ${qr} ) );
				record.color = surf.color * max( wi.z, 0.0 ) / PI;
				record.pdf = max( wi.z, 0.0 ) / PI;
				record.direction = normalize( basis * wi );

				return record;

			}

		`,t.bsdfEvalPdf=ge`

			fn bsdfEvalPdf( hit: ${D}, surf: ${e.surfaceRecord}, worldWo: vec3f, worldWi: vec3f ) -> ${R} {

				var record: ${R};
				record.direction = worldWi;

				let cosine = max( dot( surf.normal, worldWi ), 0.0 );
				record.color = surf.color * cosine / PI;
				record.pdf = cosine / PI;

				return record;

			}

		`,t.getHitOpacity=ge`

			fn getHitOpacity( materialIndex: u32, objectAlpha: f32, indices: vec3u, attributesOffset: u32, barycoord: vec3f, side: f32 ) -> f32 {

				return 1.0;

			}

		`,t.getHitTransmission=ge`

			fn getHitTransmission( materialIndex: u32, indices: vec3u, attributesOffset: u32, barycoord: vec3f ) -> f32 {

				return 0.0;

			}

		`,t.getHitEmission=ge`

			fn getHitEmission( objectIndex: u32, indices: vec3u, barycoord: vec3f, side: f32, faceNormal: vec3f, view: vec3f ) -> vec3f {

				return vec3f( 0.0 );

			}

		`,t.getMaterialMedium=ge`

			fn getMaterialMedium( materialIndex: u32 ) -> ${rt} {

				var medium: ${rt};
				return medium;

			}

		`,t.applyDispersion=ge`

			fn applyDispersion( surf: ptr<function, ${e.surfaceRecord}>, wavelength: f32 ) -> bool {

				return false;

			}

		`,t.isAuxSurface=ge`

			fn isAuxSurface( surf: ${e.surfaceRecord}, scatterRec: ${R} ) -> bool {

				return true;

			}

		`,t.isMatte=ge`

			fn isMatte( surf: ${e.surfaceRecord} ) -> bool {

				return false;

			}

		`}updateFeatures(){let{features:e}=this,t=e.getUsedFeatures().sort().join();return e.reset(),this.materials.forEach(r=>this.detectFeatures(r,e)),this.materialGraphs&&this.materialGraphs.graphs.length>0&&e.setUsed("MATERIAL_GRAPHS"),e.getUsedFeatures().sort().join()!==t}detectFeatures(){}getEmissiveLuminance(){return 0}updateTextures(e){let{materialGraphs:t}=this;t&&t.descriptorUniforms.forEach((r,a)=>{this.addTexture(a),r.value=this.getAtlasDescriptor(a)}),this.textureAtlas.setTextures(e,this.textures)}getTextureDescriptor(e,t){return t in e&&e[t]?(this.addTexture(e[t]),this.getAtlasDescriptor(e[t])):-1}addTexture(e){let{textures:t,texturesMap:r}=this,a=Nt(e);r.has(a)||(r.set(a,t.length),t.push(e))}getAtlasDescriptor(e){let t=this.texturesMap.get(Nt(e)),r=e.channel&7,a=Rc(e.wrapS),i=Rc(e.wrapT),s=e.magFilter===Qp?1:0;return(e.colorSpace===Xp?1:0)<<30|s<<29|i<<27|a<<25|r<<22|t&4194303}isVolumeMaterial(){return!1}writeTextureMatrixToArray(e,t,r,a){let i=e[t]&&e[t].isTexture?e[t]:null;if(i){i.matrixAutoUpdate&&i.updateMatrix();let s=i.matrix.elements;for(let n=0;n<3;n++)r[a+4*n+0]=s[3*n+0],r[a+4*n+1]=s[3*n+1],r[a+4*n+2]=s[3*n+2],r[a+4*n+3]=0}return 12}writeMaterialsBuffer(e){let t=this.structs.material.proxyNode.getLength(),r=new Float32Array(Math.max(e.length,2)*t);for(let a=0,i=e.length;a<i;a++){let s=e[a],n=a*t;r[n+0]="color"in s?s.color.r:1,r[n+1]="color"in s?s.color.g:1,r[n+2]="color"in s?s.color.b:1}return{materialData:new Int32Array(r.buffer)}}updateMaterials(e,t){let{materials:r,materialsMap:a,textures:i,texturesMap:s,structs:n}=this;if(a.clear(),r.length=0,s.clear(),i.length=0,e.traverse(g=>{g.material&&(Array.isArray(g.material)?g.material.forEach(y=>y&&p(y)):p(g.material))}),r.forEach((g,y)=>{a.set(g,y)}),this.storage.materials.proxyNode===null){let g=n.material.proxyNode,y=new $c(new Uint8Array,g.getLength());this.storage.materials=Yp(y,g).toReadOnly().setName("bvh_materials")}let{materialGraphs:o}=this,u=o?o.update(r,this.materialGraphOutputs):!1,{materialData:c}=this.writeMaterialsBuffer(r),d=n.material.proxyNode,h=this.storage.materials.proxyNode,m=c.length/d.getLength();h.value.count<m&&(h.value.dispose(),h.value=new $c(c,d.getLength())),h.value.array.set(c),h.value.needsUpdate=!0;let f=this.updateFeatures();return this.updateTextures(t),u||f;function p(g){a.has(g)||(r.push(g),a.set(g,-1))}}getMaterialIndex(e){let{materialsMap:t}=this;return t.has(e)?t.get(e):-1}dispose(){this.storage.materials.proxyNode?.value.dispose(),this.storage.materials=null,this.textureAtlas.dispose(),this.initialized=!1}};import{wgslFn as J}from"three/tsl";var rg=J(`

	fn eonDirectionalAlbedo( mu: f32, roughness: f32, A: f32 ) -> f32 {

		let muComp = 1.0 - mu;
		let gOverPi = muComp * (
			0.0571085289 + muComp * (
				0.491881867 + muComp * (
					- 0.332181442 + muComp * 0.0714429953
				)
			)
		);
		return A * ( 1.0 + roughness * gOverPi );

	}

`),Fc=J(`

	fn fonSingleScatter( NdotV: f32, NdotL: f32, VdotH: f32, roughness: f32, A: f32, rho: vec3f ) -> vec3f {

		let VdotL = 2.0 * VdotH * VdotH - 1.0;
		let s = VdotL - NdotV * NdotL;
		let sOverT = select( s, s / max( NdotV, NdotL ), s > 0.0 );

		return ( rho / PI ) * A * ( 1.0 + roughness * sOverT );

	}

`,[b]),i1=J(`

	fn fonBrdf( NdotV: f32, NdotL: f32, VdotH: f32, surf: SurfaceRecord ) -> vec3f {

		let roughness = surf.diffuseRoughness;
		if ( roughness < 1e-5 ) {

			return surf.color / PI;

		}

		let rho = saturate( surf.color );
		let A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );

		return fonSingleScatter( NdotV, NdotL, VdotH, roughness, A, rho );

	}

`,[b,Q,Fc]),Cc=J(`

	fn eonBrdf( NdotV: f32, NdotL: f32, VdotH: f32, surf: SurfaceRecord ) -> vec3f {

		let roughness = surf.diffuseRoughness;
		if ( roughness < 1e-5 ) {

			return surf.color / PI;

		}

		let rho = saturate( surf.color );
		let A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		let singleScatter = fonSingleScatter( NdotV, NdotL, VdotH, roughness, A, rho );

		let averageDirectionalAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		let directionalAlbedoV = eonDirectionalAlbedo( NdotV, roughness, A );
		let directionalAlbedoL = eonDirectionalAlbedo( NdotL, roughness, A );

		let rhoMultiScatter = rho * rho * averageDirectionalAlbedo /
			max( vec3f( 1e-7 ), vec3f( 1.0 ) - rho * ( 1.0 - averageDirectionalAlbedo ) );
		let multiScatter = ( rhoMultiScatter / PI ) *
			max( 1e-7, 1.0 - directionalAlbedoV ) *
			max( 1e-7, 1.0 - directionalAlbedoL ) /
			max( 1e-7, 1.0 - averageDirectionalAlbedo );

		return singleScatter + multiScatter;

	}

`,[b,Q,rg,Fc]),Mc=J(`

	fn eonLtcCoeffs( mu: f32, roughness: f32 ) -> vec4f {

		let a = 1.0 + roughness * (
			0.303392 + ( - 0.518982 + 0.111709 * mu ) * mu +
			( - 0.276266 + 0.335918 * mu ) * roughness
		);
		let b = roughness * (
			- 1.16407 + 1.15859 * mu + ( 0.150815 - 0.150105 * mu ) * roughness
		) / ( mu * mu * mu - 1.43545 );
		let c = 1.0 + roughness * ( 0.20013 + ( - 0.506373 + 0.261777 * mu ) * mu );
		let d = roughness * (
			0.540852 + ( - 1.01625 + 0.475392 * mu ) * mu
		) / ( - 1.0743 + ( 0.0725628 + mu ) * mu );

		return vec4f( a, b, c, d );

	}

`),Nc=J(`

	fn eonLtcBasis( wo: vec3f ) -> mat3x3f {

		let lenSqr = dot( wo.xy, wo.xy );
		let invLen = inverseSqrt( lenSqr );
		let x = select(
			vec3f( 1.0, 0.0, 0.0 ),
			vec3f( wo.x, wo.y, 0.0 ) * invLen,
			lenSqr > 0.0,
		);
		let y = vec3f( - x.y, x.x, 0.0 );

		return mat3x3f( x, y, vec3f( 0.0, 0.0, 1.0 ) );

	}

`),ag=J(`

	fn eonCltcPdf( wo: vec3f, wi: vec3f, roughness: f32 ) -> f32 {

		let toLtc = transpose( eonLtcBasis( wo ) );
		let wiLtc = toLtc * wi;
		let coeffs = eonLtcCoeffs( saturate( wo.z ), roughness );
		let a = coeffs.x;
		let b = coeffs.y;
		let c = coeffs.z;
		let d = coeffs.w;
		let detM = c * ( a - b * d );
		let wh = vec3f(
			c * ( wiLtc.x - b * wiLtc.z ),
			( a - b * d ) * wiLtc.y,
			- c * ( d * wiLtc.x - a * wiLtc.z ),
		);
		let lenSqr = max( dot( wh, wh ), 1e-7 );
		let vz = inverseSqrt( d * d + 1.0 );
		let s = 0.5 * ( 1.0 + vz );
		let jacobian = detM * detM / ( lenSqr * lenSqr );

		return jacobian * max( wh.z, 0.0 ) / ( PI * s );

	}

`,[b,Mc,Nc]),ig=J(`

	fn eonCltcDirection( wo: vec3f, roughness: f32, uv: vec2f ) -> vec3f {

		let coeffs = eonLtcCoeffs( saturate( wo.z ), roughness );
		let a = coeffs.x;
		let b = coeffs.y;
		let c = coeffs.z;
		let d = coeffs.w;
		let radius = sqrt( uv.x );
		let phi = 2.0 * PI * uv.y;
		let y = radius * sin( phi );
		let vz = inverseSqrt( d * d + 1.0 );
		let s = 0.5 * ( 1.0 + vz );
		let x = - mix( sqrt( max( 1.0 - y * y, 0.0 ) ), radius * cos( phi ), s );
		let wh = vec3f( x, y, sqrt( max( 1.0 - x * x - y * y, 0.0 ) ) );
		let wiUnnormalized = vec3f(
			a * wh.x + b * wh.z,
			c * wh.y,
			d * wh.x + wh.z,
		);
		let wi = normalize( eonLtcBasis( wo ) * wiUnnormalized );

		return wi;

	}

`,[b,Mc,Nc]),sg=J(`

	fn eonUniformHemisphereSample( uv: vec2f ) -> vec3f {

		let sinTheta = sqrt( max( 1.0 - uv.x * uv.x, 0.0 ) );
		let phi = 2.0 * PI * uv.y;
		return vec3f( sinTheta * cos( phi ), sinTheta * sin( phi ), uv.x );

	}

`,[b]),Ac=J(`

	fn eonUniformProbability( wo: vec3f, roughness: f32 ) -> f32 {

		let mu = saturate( wo.z );
		return clamp( pow( roughness, 0.1 ), 0.0, 1.0 ) * (
			0.162925 + ( - 0.372058 + ( 0.538233 - 0.290822 * mu ) * mu ) * mu
		);

	}

`),Pc=J(`

	fn eonDirection( wo: vec3f, roughness: f32, uv: vec2f ) -> vec3f {

		let uniformProbability = eonUniformProbability( wo, roughness );
		if ( uv.x <= uniformProbability && uniformProbability > 0.0 ) {

			return eonUniformHemisphereSample( vec2f( uv.x / uniformProbability, uv.y ) );

		}

		let cltcProbability = 1.0 - uniformProbability;
		let cltcUv = vec2f(
			( uv.x - uniformProbability ) / max( cltcProbability, 1e-7 ),
			uv.y,
		);
		return eonCltcDirection( wo, roughness, cltcUv );

	}

`,[ig,sg,Ac]),Ec=J(`

	fn eonPdf( wo: vec3f, wi: vec3f, roughness: f32 ) -> f32 {

		// The EON proposal is defined over the positive hemisphere.
		if ( wo.z <= 0.0 || wi.z <= 0.0 ) {

			return 0.0;

		}

		let uniformProbability = eonUniformProbability( wo, roughness );
		let cltcProbability = 1.0 - uniformProbability;
		let uniformPdf = 1.0 / ( 2.0 * PI );

		return uniformProbability * uniformPdf +
			cltcProbability * eonCltcPdf( wo, wi, roughness );

	}

`,[b,ag,Ac]);import{wgslTagFn as Le}from"three-mesh-bvh/webgpu";var og=Le`

	fn velvetD( cosThetaH: f32, roughness: f32 ) -> f32 {

		var alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		let invAlpha = 1.0 / alpha;
		let sqrCosThetaH = cosThetaH * cosThetaH;
		let sinThetaH = max( 1.0 - sqrCosThetaH, 0.001 );

		return ( 2.0 + invAlpha ) * pow( sinThetaH, 0.5 * invAlpha ) / ( 2.0 * PI );

	}

`,$r=Le`

	fn velvetParamsInterpolate( i: i32, oneMinusAlphaSquared: f32 ) -> f32 {

		let p0 = array<f32, 5>( 25.3245, 3.32435, 0.16801, - 1.27393, - 4.85967 );
		let p1 = array<f32, 5>( 21.5473, 3.82987, 0.19823, - 1.97760, - 4.32054 );

		return mix( p1[ i ], p0[ i ], oneMinusAlphaSquared );

	}

`,ro=Le`

	fn velvetL( x: f32, alpha: f32 ) -> f32 {

		let oneMinusAlpha = 1.0 - alpha;
		let oneMinusAlphaSquared = oneMinusAlpha * oneMinusAlpha;

		let a = ${$r}( 0, oneMinusAlphaSquared );
		let b = ${$r}( 1, oneMinusAlphaSquared );
		let c = ${$r}( 2, oneMinusAlphaSquared );
		let d = ${$r}( 3, oneMinusAlphaSquared );
		let e = ${$r}( 4, oneMinusAlphaSquared );

		return a / ( 1.0 + b * pow( abs( x ), c ) ) + d * x + e;

	}

`,Lc=Le`

	fn velvetLambda( cosTheta: f32, alpha: f32 ) -> f32 {

		if ( abs( cosTheta ) < 0.5 ) {

			return exp( ${ro}( cosTheta, alpha ) );

		} else {

			return exp( 2.0 * ${ro}( 0.5, alpha ) - ${ro}( 1.0 - cosTheta, alpha ) );

		}

	}

`,ng=Le`

	fn velvetG( cosThetaO: f32, cosThetaI: f32, roughness: f32 ) -> f32 {

		var alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		return 1.0 / ( 1.0 + ${Lc}( cosThetaO, alpha ) + ${Lc}( cosThetaI, alpha ) );

	}

`,kc=Le`

	fn directionalAlbedoSheen( cosThetaIn: f32, alpha: f32 ) -> f32 {

		let cosTheta = saturate( cosThetaIn );
		let c = 1.0 - cosTheta;
		let c3 = c * c * c;

		return 0.65584461 * c3 + 1.0 / ( 4.16526551 + exp( -7.97291361 * sqrt( alpha ) + 6.33516894 ) );

	}

`,Bc=Le`

	fn sheenAlbedoScaling( wo: vec3f, wi: vec3f, surf: ${Q} ) -> f32 {

		var alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		let maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		let eWo = ${kc}( clamp( wo.z, 0.001, 1.0 ), alpha );
		let eWi = ${kc}( clamp( wi.z, 0.001, 1.0 ), alpha );

		return min( 1.0 - maxSheenColor * eWo, 1.0 - maxSheenColor * eWi );

	}

`,Oc=Le`

	fn sheenColor( wo: vec3f, wi: vec3f, wh: vec3f, surf: ${Q} ) -> vec3f {

		let cosThetaO = clamp( wo.z, 0.001, 1.0 );
		let cosThetaI = clamp( wi.z, 0.001, 1.0 );
		let cosThetaH = wh.z;

		let D = ${og}( cosThetaH, surf.sheenRoughness );
		let G = ${ng}( cosThetaO, cosThetaI, surf.sheenRoughness );

		// See equation (1) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
		var color = surf.sheenColor;
		color *= D * G / ( 4.0 * abs( cosThetaO * cosThetaI ) );

		return color;

	}

`;import{Storage3DTexture as lg,RGBAFormat as cg,LinearFilter as zc,HalfFloatType as ug,MathUtils as Hc}from"three/webgpu";import{storageTexture3D as dg,globalId as hg,uniform as Ti,texture3D as fg,sampler as mg}from"three/tsl";import{wgslTagFn as wi,proxyFn as ao}from"three-mesh-bvh/webgpu";var Ii=32,_i=16,$i=class extends lg{constructor(){super(Ii,Ii,31),this.type=ug,this.format=cg,this.minFilter=zc,this.magFilter=zc,this.dielectricLayerCount=10,this.transmissiveLayerCount=10,this.minIoR=1,this.maxIoR=2.5,this.sampleConductorFn=ao("_sampleConductorFn",this),this.sampleDielectricFn=ao("_sampleDielectricFn",this),this.sampleTransmissiveFn=ao("_sampleTransmissiveFn",this)}generate(e){let{dielectricLayerCount:t,transmissiveLayerCount:r,minIoR:a,maxIoR:i}=this,s={outputTarget:dg(this).toWriteOnly(),globalId:hg,eta:Ti(1),layer:Ti(0,"uint"),includeFresnel:Ti(0),includeRefraction:Ti(0)},n=[Ii/_i,Ii/_i,1],o=new v(Hn(s.outputTarget)(s),{workgroupSize:[_i,_i,1]});s.layer.value=0,s.eta.value=1,s.includeFresnel.value=0,s.includeRefraction.value=0,e.compute(o.kernel,n);for(let p=0;p<t;p++)s.layer.value++,s.eta.value=1/Hc.mapLinear(p,0,t-1,a,i),s.includeFresnel.value=1,e.compute(o.kernel,n);s.includeFresnel.value=1,s.includeRefraction.value=1;for(let p=0;p<r;p++){let g=Hc.mapLinear(p,0,r-1,a,i);s.layer.value=1+t+p,s.eta.value=1/g,e.compute(o.kernel,n),s.layer.value=1+t+r+p,s.eta.value=g,e.compute(o.kernel,n)}o.dispose();let u=wi`
			fn mapLinearClamped( v: f32, a0: f32, a1: f32, b0: f32, b1: f32 ) -> f32 {

				let mapped = saturate( ( v - a0 ) / ( a1 - a0 ) );
				return mix( b0, b1, mapped );

			}
		`,c=fg(this).setName("turquinTexture"),d=mg(this).setName("turquinSampler"),h=1/(1+t+2*r);this._sampleConductorFn=wi`
			fn sampleConductor( cosTheta0: f32, roughness: f32 ) -> f32 {

				let layer = 0.5;
				let uvw = vec3f( cosTheta0, roughness, layer * ${h} );
				return textureSampleLevel( ${c}, ${d}, uvw, 0 ).r;

			}
		`,this._sampleDielectricFn=wi`
			fn sampleDielectric( cosTheta0: f32, roughness: f32, ior: f32 ) -> f32 {

				let blockStart = 1.0;
				let layer = ${u}(
					ior,
					f32( ${a} ), f32( ${i} ),
					0.5, f32( ${t} ) - 0.5,
				) + blockStart;

				let uvw = vec3f( cosTheta0, roughness, layer * ${h} );
				return textureSampleLevel( ${c}, ${d}, uvw, 0 ).r;

			}
		`;let m=1+t,f=1+t+r;this._sampleTransmissiveFn=wi`
			fn sampleTransmissive( cosTheta0: f32, roughness: f32, ior: f32, entering: bool ) -> f32 {

				let blockStart = select(
					f32( ${f} ),
					f32( ${m} ),
					entering
				);
				let layer = ${u}(
					ior,
					f32( ${a} ), f32( ${i} ),
					0.5, f32( ${r} ) - 0.5,
				) + blockStart;

				let uvw = vec3f( cosTheta0, roughness, layer * ${h} );
				return textureSampleLevel( ${c}, ${d}, uvw, 0 ).r;

			}
		`}};import{uniform as ix}from"three/tsl";import{wgslTagFn as Kc,wgslTagCode as Ri,contextProxy as Di}from"three-mesh-bvh/webgpu";import{BufferAttribute as xg,BufferGeometry as vg,Node as yg,PerspectiveCamera as bg,WGSLNodeBuilder as Sg}from"three/webgpu";import{overrideNodes as Tg,expression as Fe,convert as wg,float as Ig,mat3 as _g,vec3 as $g,vec4 as Rg,frontFacing as Dg,positionViewDirection as Fg,normalFlat as Cg,modelWorldMatrix as Mg,modelWorldMatrixInverse as Ng,modelNormalMatrix as Ag,modelPosition as Pg,modelScale as Eg,modelDirection as Lg,modelViewPosition as kg,cameraViewMatrix as Bg,cameraWorldMatrix as Og,cameraNormalMatrix as zg,cameraPosition as Hg,cameraProjectionMatrix as Ug,cameraProjectionMatrixInverse as Vg,cameraNear as Wg,cameraFar as Gg}from"three/tsl";import{wgslTagFn as ke,wgslTagCode as qg,contextProxy as no,contextProxyFn as lo}from"three-mesh-bvh/webgpu";import{VaryingNode as pg}from"three/webgpu";import{WGSLTagFnNode as gg}from"three-mesh-bvh/webgpu";pg.prototype.setup=function(l){let e=l.shaderStage==="compute"&&l.renderer.backend.isWebGLBackend!==!0;if(e||l.context.inlineVaryings===!0&&l.shaderStage==="fragment"){let t=this.node;for(;t.isSubBuildNode===!0;)t=t.node;if((e||t.isIndexNode!==!0)&&(t.isAttributeNode!==!0||t.getContextAttribute(l)))return this.node}this.setupVarying(l),l.flowNodeFromShaderStage("vertex",this.node)};gg.prototype.getNodeFunction=function(l){this._normalizedArgs===void 0&&this.setup(l);let{tokens:e,_normalizedArgs:t}=this,r=l.getDataFromNode(this),a=r.nodeFunction;if(a===void 0){let i="";for(let s=0,n=e.length;s<n;s++)if(i+=e[s],s<t.length){let o=t[s];Array.isArray(o)||(typeof o=="string"||typeof o=="number"?i+=String(o):o.isStructLayoutNode?i+=o.getNodeType(l):o.isStruct?i+=o.layout.getNodeType(l):i+="_arg"+s)}i=i.replace(/\/\/.*[\n\r]/g,""),a=l.parser.parseFunction(i),r.nodeFunction=a}return a};var Uc=no("bvhData.structs.attributes"),Vc=no("shadingModel.structs.surfaceRecord"),jg=no("bvhData.storage.objects"),io=lo("bvhData.fns.getVertex"),Lt=lo("bvhData.fns.getUvFromChannel"),Kg=lo("bvhData.fns.getColor"),xe=qg`
	var<private> graphHit: ${D};
	var<private> graphVertexData: ${Uc};
	var<private> graphMatrixWorld: mat4x4f;
	var<private> graphMatrixWorldInverse: mat4x4f;
	var<private> graphAttributesOffset: u32;
	var<private> graphView: vec3f;
	var<private> graphSurf: ${Vc};
	var<private> graphDiscarded: bool;
`,Wc=ke`
	fn setMaterialGraphHit( hit: ${D}, vertexData: ${Uc}, view: vec3f, surf: ${Vc} ) -> void {

		${[xe]}
		let objectInfo = &${jg}[ hit.objectIndex ];
		graphHit = hit;
		graphVertexData = vertexData;
		graphMatrixWorld = objectInfo.matrixWorld;
		graphMatrixWorldInverse = objectInfo.inverseMatrixWorld;
		graphAttributesOffset = objectInfo.attributesOffset;
		graphView = view;
		graphSurf = surf;
		graphDiscarded = false;

	}
`,co=l=>l.replace(/\bsurf\b/g,"graphSurf"),Qg=ke`
	fn getGraphPosition() -> vec3f {

		${[xe]}
		return ( graphMatrixWorldInverse * vec4f( graphVertexData.position.xyz, 1.0 ) ).xyz;

	}
`,Gc=ke`
	fn getGraphNormal() -> vec3f {

		${[xe]}
		return normalize( ( transpose( graphMatrixWorld ) * vec4f( graphVertexData.normal.xyz, 0.0 ) ).xyz );

	}
`,Xg=ke`
	fn getGraphUv() -> vec2f {

		${[xe]}
		return ${Lt}( graphVertexData, 0 );

	}
`,Yg=ke`
	fn getGraphUv1() -> vec2f {

		${[xe]}
		return ${Lt}( graphVertexData, 1 << 22 );

	}
`,Zg=ke`
	fn getGraphColor() -> vec4f {

		${[xe]}
		return ${Kg}( graphVertexData );

	}
`,Jg=ke`
	fn getGraphTangent() -> vec4f {

		${[xe]}
		let normal = ${Gc()};
		let vertexTangent = vec4f( ( graphMatrixWorldInverse * vec4f( graphVertexData.tangent.xyz, 0.0 ) ).xyz, graphVertexData.tangent.w );
		if ( length( vertexTangent.xyz ) > 0.0 && vertexTangent.w != 0.0 ) {

			return vertexTangent;

		}

		let indices = graphHit.indices;
		let v0 = ${io}( indices.x, graphAttributesOffset );
		let v1 = ${io}( indices.y, graphAttributesOffset );
		let v2 = ${io}( indices.z, graphAttributesOffset );
		let edge1 = v1.position.xyz - v0.position.xyz;
		let edge2 = v2.position.xyz - v0.position.xyz;
		let uvEdge1 = ${Lt}( v1, 0 ) - ${Lt}( v0, 0 );
		let uvEdge2 = ${Lt}( v2, 0 ) - ${Lt}( v0, 0 );
		let uvDet = uvEdge1.x * uvEdge2.y - uvEdge2.x * uvEdge1.y;
		let du = ( edge1 * uvEdge2.y - edge2 * uvEdge1.y ) / select( 1.0, uvDet, uvDet != 0.0 );
		let dv = ( edge2 * uvEdge1.x - edge1 * uvEdge2.x ) / select( 1.0, uvDet, uvDet != 0.0 );
		let tangent = du - normal * dot( normal, du );
		if ( uvDet == 0.0 || length( tangent ) == 0.0 ) {

			return vec4f( ${We}( normal )[ 0 ], 1.0 );

		}

		return vec4f( normalize( tangent ), select( - 1.0, 1.0, dot( cross( normal, tangent ), dv ) >= 0.0 ) );

	}
`;function qc(l,e,t,r,a){return ke`
		fn ${l}() -> ${i=>i.getType(r)} {

			${[xe]}
			${new so(e,t,r,a)}

		}
	`}function Rr(l){return!!(l&&l.isTexture)&&!l.isCubeTexture&&!l.isData3DTexture&&!l.isDataArrayTexture&&!l.isArrayTexture&&!l.isDepthTexture&&!l.isStorageTexture}var so=class extends yg{constructor(e,t,r,a){super(),this.material=e,this.graphType=r,this.materialGraphs=a,this._graphNode=t}build(e){return new oo(e,this.material,this.materialGraphs).buildGraph(this._graphNode,this.graphType)}},oo=class extends Sg{constructor(e,t,r){super(e.object,e.renderer),this.kernelBuilder=e,this.material=t,this.materialGraphs=r,this.camera=new bg,this.geometry=new vg,Object.entries({position:3,normal:3,tangent:4,uv:2,uv1:2,color:4}).forEach(([a,i])=>{this.geometry.setAttribute(a,new xg(new Float32Array(i),i))}),this.setShaderStage("compute")}getUniformFromNode(e,t,r,a=null){let{kernelBuilder:i}=this,{textureAtlas:s}=i.getContext().shadingModel,n=e.value===s.texture||e.value===s.textureInfo;return e.isTextureNode&&!n&&Rr(e.value)?super.getUniformFromNode(e,t,r,a):i.getUniformFromNode(e,t,i.shaderStage,a)}generateTexture(e,t,r,...a){if(!Rr(e))return super.generateTexture(e,t,r,...a);let{shadingModel:i}=this.kernelBuilder.getContext(),s=this.materialGraphs.getDescriptorUniform(e);return i.fns.sampleTexel(Fe(r,"vec2"),s,Ig(0)).build(this,"vec4")}generateTextureLevel(e,t,r,...a){return Rr(e)?this.generateTexture(e,t,r):super.generateTextureLevel(e,t,r,...a)}generateTextureBias(e,t,r,...a){return Rr(e)?this.generateTexture(e,t,r):super.generateTextureBias(e,t,r,...a)}generateTextureGrad(e,t,r,...a){return Rr(e)?this.generateTexture(e,t,r):super.generateTextureGrad(e,t,r,...a)}getCodeFromNode(e,t){let{kernelBuilder:r}=this;return r.getCodeFromNode(e,t,r.shaderStage)}getStructTypeFromNode(e,t,r=null){let{kernelBuilder:a}=this;return a.getStructTypeFromNode(e,t,r,a.shaderStage)}addLineFlowCode(e,t){return super.addLineFlowCode(e==="discard"?"graphDiscarded = true":e,t)}buildGraph(e,t){let{kernelBuilder:r,material:a}=this,{camera:i,shadingModel:s}=r.getContext(),n={position:Qg().toVar(),normal:Gc().toVar(),tangent:Jg().toVar(),uv:Xg(),uv1:Yg(),color:Zg()},o=Fe("graphMatrixWorld","mat4"),u=Fe("graphMatrixWorldInverse","mat4"),{viewMatrix:c}=i,d=o.element(3).xyz,h=[...s.materialGraphProperties.map(({node:p,type:g,read:y})=>[p,Fe(co(y),g)]),[Bg,c],[Og,i.worldMatrix],[zg,i.normalMatrix],[Hg,i.position],[Ug,i.projectionMatrix],[Vg,i.projectionMatrixInverse],[Wg,i.near],[Gg,i.far],[Mg,o],[Ng,u],[Ag,_g(u).transpose()],[Pg,d],[Eg,$g(o.element(0).xyz.length(),o.element(1).xyz.length(),o.element(2).xyz.length())],[Lg,o.element(2).xyz.normalize()],[kg,c.mul(Rg(d,1)).xyz],[Dg,Fe("graphHit.side == 1.0","bool")],[Cg,Fe("graphHit.normal","vec3").transformDirection(c)],[Fg,Fe("graphView","vec3").transformDirection(c)]];this.context={...r.getContext(),getAttribute:p=>n[p]??null,setupNormal:()=>Fe("graphSurf.normal","vec3").transformDirection(c),setupClearcoatNormal:()=>Fe("graphSurf.clearcoatNormal","vec3").transformDirection(c),setupPositionView:()=>a.setupPositionView(this)};let m=Tg(h,wg(e,t)),f=this.flowStagesNode(m,t);return this.nodes.forEach(p=>r.addNode(p)),this.sequentialNodes.forEach(p=>r.addSequentialNode(p)),`${f.vars}
${f.code}
	return ${f.result};`}};var ex=Di("bvhData.structs.attributes"),tx=Di("shadingModel.structs.surfaceRecord"),rx=Di("bvhData.storage.objects"),ax=Di("shadingModel.storage.materials");function Qc(l,e){let t=l.map(({material:r,outputs:a},i)=>{let s=a.map(({field:n,type:o,node:u,transform:c,write:d})=>{let h=c?c(u):u,m=qc(`materialGraph${i}_${n}`,r,h,o,e);return d?Ri`{ let value = ${m}(); ${co(d)} }`:Ri`graphSurf.${n} = ${m}();`});return Ri`
			case ${i}: {

				${jc(s)}

			}
		`});return Kc`
		fn evaluateMaterialGraph(
			hit: ${D},
			vertexData: ${ex},
			view: vec3f,
			surf: ptr<function, ${tx}>,
			discarded: ptr<function, bool>,
		) -> void {

			${[xe]}
			${Wc}( hit, vertexData, view, *surf );

			let materialIndex = ${rx}[ hit.objectIndex ].materialIndex;
			switch ( ${ax}[ materialIndex ].graphIndex ) {

				${jc(t)}
				default: {}

			}

			*surf = graphSurf;
			*discarded = graphDiscarded;

		}
	`}function Xc(l){let e=[];l.forEach(({outputs:r},a)=>{r.some(({field:i})=>i==="emission")&&e.push(a)});let t=e.length===0?"":`
		case ${e.join(", ")}: {

			return true;

		}
	`;return Kc`
		fn hasEmissionGraph( graphIndex: i32 ) -> bool {

			switch ( graphIndex ) {

				${t}
				default: {

					return false;

				}

			}

		}
	`}function jc(l){return Ri(["",...l.map(()=>`
`)],...l)}var Fi=class{constructor(){this.graphs=[],this.graphIndices=new Map,this.descriptorUniforms=new Map,this.evaluateFn=null,this.hasEmissionFn=null}update(e,t){let r=[];this.graphIndices.clear(),e.forEach(i=>{if(!i.isNodeMaterial)return;let s=t.filter(({property:n})=>i[n]).map(({property:n,...o})=>({...o,node:i[n]}));s.length>0&&(this.graphIndices.set(i,r.length),r.push({material:i,outputs:s}))});let a=this.evaluateFn===null||!sx(r,this.graphs);return this.graphs=r,a&&(this.evaluateFn=Qc(r,this),this.hasEmissionFn=Xc(r),this.descriptorUniforms.clear()),a}getGraphIndex(e){return this.graphIndices.get(e)??-1}getDescriptorUniform(e){let{descriptorUniforms:t}=this;return t.has(e)||t.set(e,ix(0,"int")),t.get(e)}};function sx(l,e){if(l.length!==e.length)return!1;for(let t=0;t<l.length;t++){let r=l[t],a=e[t];if(r.material!==a.material||r.outputs.length!==a.outputs.length)return!1;for(let i=0;i<r.outputs.length;i++){let s=r.outputs[i],n=a.outputs[i];if(s.node!==n.node||s.field!==n.field||s.type!==n.type)return!1}}return!0}var Mx=new eu,Yc=new eu,Zc=tu(1.5),Jc=tu(1e6),Ci=class extends Si{constructor(e={}){super();let{specularBrdf:t=ds,specularBtdf:r=hs,diffuseBrdf:a=Cc,fresnelMix:i=kn,conductorFresnel:s=On,fresnelCoat:n=zn,iridescentFresnel:o=fs}=e;this.turquinTexture=new $i,this.specularBrdf=t,this.specularBtdf=r,this.diffuseBrdf=a,this.fresnelMix=i,this.conductorFresnel=s,this.fresnelCoat=n,this.iridescentFresnel=o,this.transmissionFresnel=Bn(o),this.materialGraphs=new Fi;let u=h=>ux(h).transformDirection(dx);this.materialGraphOutputs=[{property:"normalNode",field:"normal",type:"vec3",transform:u},{property:"clearcoatNormalNode",field:"clearcoatNormal",type:"vec3",transform:u},{property:"opacityNode",field:"opacity",type:"float"},{property:"colorNode",field:"color",type:"vec4",write:"surf.color = value.rgb; surf.opacity *= value.a;"},{property:"metalnessNode",field:"metalness",type:"float"},{property:"roughnessNode",field:"roughness",type:"float"},{property:"iorNode",field:"ior",type:"float"},{property:"specularColorNode",field:"specularColor",type:"vec3"},{property:"specularIntensityNode",field:"specularIntensity",type:"float"},{property:"diffuseRoughnessNode",field:"diffuseRoughness",type:"float"},{property:"clearcoatNode",field:"clearcoat",type:"float"},{property:"clearcoatRoughnessNode",field:"clearcoatRoughness",type:"float"},{property:"sheenNode",field:"sheenColor",type:"vec3",write:"surf.sheenColor = value; surf.sheen = 1.0;"},{property:"sheenRoughnessNode",field:"sheenRoughness",type:"float"},{property:"iridescenceNode",field:"iridescence",type:"float"},{property:"iridescenceIORNode",field:"iridescenceIor",type:"float"},{property:"iridescenceThicknessNode",field:"iridescenceThickness",type:"float"},{property:"anisotropyNode",field:"anisotropyVector",type:"vec2"},{property:"transmissionNode",field:"transmission",type:"float"},{property:"dispersionNode",field:"dispersion",type:"float"},{property:"emissiveNode",field:"emission",type:"vec3"}];let c="( ( surf.ior - 1.0 ) / ( surf.ior + 1.0 ) )",d=`min( ${c} * ${c} * surf.specularColor, vec3f( 1.0 ) ) * surf.specularIntensity`;this.materialGraphProperties=[{node:hx,type:"vec4",read:"vec4f( surf.color, surf.opacity )"},{node:fx,type:"vec3",read:"surf.color * ( 1.0 - surf.metalness )"},{node:mx,type:"float",read:"surf.metalness"},{node:px,type:"float",read:"clamp( surf.roughness, 0.045, 1.0 )"},{node:gx,type:"float",read:"surf.ior"},{node:xx,type:"vec3",read:d},{node:vx,type:"vec3",read:`mix( ${d}, surf.color, surf.metalness )`},{node:yx,type:"float",read:"mix( surf.specularIntensity, 1.0, surf.metalness )"},{node:bx,type:"float",read:"saturate( surf.diffuseRoughness )"},{node:Sx,type:"float",read:"surf.clearcoat"},{node:Tx,type:"float",read:"clamp( surf.clearcoatRoughness, 0.045, 1.0 )"},{node:wx,type:"vec3",read:"surf.sheenColor * surf.sheen"},{node:Ix,type:"float",read:"surf.sheenRoughness"},{node:_x,type:"float",read:"surf.iridescence"},{node:$x,type:"float",read:"surf.iridescenceIor"},{node:Rx,type:"float",read:"surf.iridescenceThickness"},{node:Dx,type:"float",read:"surf.transmission"},{node:Fx,type:"float",read:"surf.dispersion"},{node:Cx,type:"vec3",read:"surf.emission"}]}init(e){this.turquinTexture.generate(e)}dispose(){super.dispose(),this.turquinTexture.dispose()}updateFunctions(){super.updateFunctions();let{structs:e,fns:t}=this;e.material=Do,e.surfaceRecord=Q,t.getSurfaceRecord=Cn({materialStruct:e.material,surfaceRecordStruct:e.surfaceRecord,attributesStruct:uo("bvhData.structs.attributes"),getVertex:ho("bvhData.fns.getVertex"),objectsStorage:uo("bvhData.storage.objects"),sampleTexel:t.sampleTexel,getTextureSize:t.getTextureSize,getUvFromChannel:ho("bvhData.fns.getUvFromChannel"),getColor:ho("bvhData.fns.getColor")});let r=e.surfaceRecord,a=Dr`

			// The material is organized as one scoped block per lobe in cascade order - clearcoat,
			// sheen, transmission, specular, diffuse - each accumulating into a shared result and
			// guarding its own hemisphere.
			// TODO: energy only cascades downward through front faces, so the layers are always traversed
			// outside-in and cannot reflect energy back into the glass from below.
			fn bsdfEval( ctx: ${qi}, surf: ${r} ) -> vec3f {

				let NdotV = ctx.V.z;
				let NdotL = ctx.L.z;

				// Each lobe contributes into "result" within its own scope, evaluated in cascade.
				// "attenuation" carries the fraction of energy each layer passes through to
				// the layers beneath it. Every lobe guards its own hemisphere.
				var result = vec3f( 0.0 );
				var attenuation = vec3f( 1.0 );

				${x("CLEARCOAT")`
					// clearcoat
					if ( NdotL > 0.0 && surf.clearcoat > 0.0 ) {

						// the clearcoat evaluates in its own frame
						let toClearcoatMat = surf.clearcoatInvBasis * surf.normalBasis;
						let Vc = normalize( toClearcoatMat * ctx.V );
						let Lc = normalize( toClearcoatMat * ctx.L );
						let Hc = normalize( toClearcoatMat * ctx.H );
						let NdotVc = Vc.z;

						let clearcoatAlpha = surf.clearcoatRoughness * surf.clearcoatRoughness;

						// reuse the same pattern for energy conservation used in the dielectric layer
						let clearcoatEnergySS = max( ${this.turquinTexture.sampleConductorFn}( NdotVc, surf.clearcoatRoughness ), 1e-5 );
						let clearcoatBoost = 1.0 + ${q}( 1.5 ) * ( 1.0 - clearcoatEnergySS ) / clearcoatEnergySS;

						let clearcoatSpecular = ${this.specularBrdf}( Vc, Lc, Hc, vec2( clearcoatAlpha ) ) * clearcoatBoost;
						let clearcoatFresnel = ${de}( abs( dot( Vc, Hc ) ), ${q}( 1.5 ) );

						// retrieve specular energy reflected by this layer
						let clearcoatFresnelEnergySS = ${this.turquinTexture.sampleDielectricFn}( NdotVc, surf.clearcoatRoughness, 1.5 ) * clearcoatBoost;

						result += surf.clearcoat * clearcoatFresnel * clearcoatSpecular;
						attenuation *= 1.0 - surf.clearcoat * clearcoatFresnelEnergySS;

					}
				`}

				${x("SHEEN")`
					// sheen
					if ( NdotL > 0.0 && surf.sheen > 0.0 ) {

						result += attenuation * surf.sheen * ${Oc}( ctx.V, ctx.L, ctx.H, surf );
						attenuation *= mix( 1.0, ${Bc}( ctx.V, ctx.L, surf ), surf.sheen );

					}
				`}

				${x("TRANSMISSION")`
					// transmission
					// handles specular reflection and transmission
					if ( surf.transmission > 0.0 ) {

						let matchedIor = ${bt}( surf.eta );

						// anisotropic roughness along tangent, bitangent
						let alphaB = surf.roughness * surf.roughness;
						let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
						let alpha = vec2( alphaT, alphaB );

						// multiscatter compensation, looked up at the RMS alpha as in the specular lobe below
						let compensationRoughness = sqrt( sqrt( 0.5 * dot( alpha, alpha ) ) );
						var glassBoost = 0.0;
						if ( matchedIor ) {

							glassBoost = 1.0;

						} else if ( surf.thinWall ) {

							// thin wall halves are reflection-shaped so each is compensated with the conductor albedo at its own roughness.
							glassBoost = 1.0 / max( ${this.turquinTexture.sampleConductorFn}( NdotV, compensationRoughness ), 1e-5 );

						} else {

							// volumetric bsdf is scaled by its total reflected + refracted energy
							glassBoost = 1.0 / max( ${this.turquinTexture.sampleTransmissiveFn}( NdotV, compensationRoughness, surf.ior, surf.frontFace ), 1e-5 );

						}

						let fresnelCosine = select( ctx.VdotH, NdotV, surf.thinWall );
						let fresnel = ${this.transmissionFresnel}( fresnelCosine, surf );

						if ( NdotL < 0.0 ) {

							var refraction = vec3f( 0.0 );
							if ( surf.thinWall && ! matchedIor ) {

								// evaluate the flipped reflection, compensated at the remapped roughness
								let wiMirror = vec3f( ctx.L.xy, - ctx.L.z );
								let thinWallAlpha = vec2f( ${ba}( alphaB, surf.ior ) );
								let thinWallEnergySS = max( ${this.turquinTexture.sampleConductorFn}( NdotV, sqrt( thinWallAlpha.x ) ), 1e-5 );
								refraction = fresnel.transmittance * ${this.specularBrdf}( ctx.V, wiMirror, ctx.H, thinWallAlpha ) / thinWallEnergySS;

							} else if ( ! matchedIor ) {

								// The default BTDF contains the plain dielectric Fresnel complement. Replace it
								// with the colored thin-film-aware coefficient shared by sampling and the PDF.
								let dielectricTransmittance = 1.0 - ${Ge}( abs( ctx.VdotH ), surf.eta );
								if ( dielectricTransmittance > EPSILON ) {

									refraction = ${this.specularBtdf}( ctx.V, ctx.L, ctx.H, alpha, surf.eta ) *
										fresnel.transmittance / dielectricTransmittance * glassBoost;

								}

							}

							// the refracted half is not attenuated by the layers above. A volume is entered and exited,
							// so each crossing takes the square root of the color, as in Cycles
							let transmissionTint = select( sqrt( surf.color ), surf.color, surf.thinWall );
							result += ( 1.0 - surf.metalness ) * surf.transmission * refraction * transmissionTint;

						} else {

							// the raw single scatter lobe scaled by the glass compensation boost rather
							// than the opaque dielectric boost
							let specular = ${this.specularBrdf}( ctx.V, ctx.L, ctx.H, alpha );
							let dielectricSpecular = specular * glassBoost;

							let reflection = dielectricSpecular * fresnel.reflectance;

							result += attenuation * ( 1.0 - surf.metalness ) * surf.transmission * reflection;

						}

					}
				`}

				// specular
				// metallic + dielectric + iridescence
				if ( NdotL > 0.0 ) {

					// anisotropic roughness along tangent, bitangent
					let alphaB = surf.roughness * surf.roughness;
					let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
					let alpha = vec2( alphaT, alphaB );

					// Sample the single scatter energy for specular. Anisotropic lobes are looked up at the root mean square
					// of their projected alpha over the view azimuth, which is the base roughness when isotropic
					let compensationRoughness = sqrt( sqrt( 0.5 * dot( alpha, alpha ) ) );
					let energySS = max( ${this.turquinTexture.sampleConductorFn}( NdotV, compensationRoughness ), 1e-5 );
					let specular = ${this.specularBrdf}( ctx.V, ctx.L, ctx.H, alpha );

					// metallic with the multiscatter comp
					let metallicBoost = 1.0 + surf.color * ( 1.0 - energySS ) / energySS;
					let metallicSpecular = specular * metallicBoost;
					var metallicReflectance = ${this.conductorFresnel}( ctx.VdotH, surf.color, vec3f( 1.0 ) );

					// dielectric with the multiscatter comp
					let dielectricBoost = 1.0 + surf.f0 * ( 1.0 - energySS ) / energySS;
					let dielectricSpecular = specular * dielectricBoost;

					// KHR_materials_specular: fold the specular color and intensity into the dielectric f0.
					// Schlick is used on both hit sides, matching Cycles - the opaque specular carries no
					// TIR so the energy removed from the base always matches the energy paid back
					let dielectricF0 = min( surf.f0 * surf.specularColor, vec3f( 1.0 ) );
					let dielectricFr = ${dt}( ctx.VdotH, dielectricF0, vec3f( 1.0 ) );
					var dielectricReflectance = surf.specularIntensity * dielectricFr;

					// iridescence
					var filmFresnelMax = 0.0;
					${x("IRIDESCENCE")`
						if ( surf.iridescence > 0.0 ) {

							// the media on either side of the film - air outside and the volume interior
							// as the base on front faces, swapped on back faces so TIR can take effect
							let outsideIor = select( surf.ior, 1.0, surf.frontFace );
							let filmBaseIor = select( 1.0, surf.ior, surf.frontFace );

							let metallicFilmFresnel = ${this.iridescentFresnel}( ctx.VdotH, surf.color, surf.iridescenceIor, outsideIor, surf.iridescenceThickness );
							metallicReflectance = mix( metallicReflectance, metallicFilmFresnel, surf.iridescence );

							let dielectricFilmFresnel = ${this.iridescentFresnel}( ctx.VdotH, vec3f( ${q}( filmBaseIor ) ), surf.iridescenceIor, outsideIor, surf.iridescenceThickness );
							dielectricReflectance = mix( dielectricReflectance, dielectricFilmFresnel, surf.iridescence );
							filmFresnelMax = max( max( dielectricFilmFresnel.r, dielectricFilmFresnel.g ), dielectricFilmFresnel.b );

						}
					`}

					let metallic = metallicSpecular * metallicReflectance;
					let dielectric = dielectricSpecular * dielectricReflectance;

					// The energy the specular interface takes from the layers below, at the lobe's specular color
					// and intensity. The table holds the albedo at the ior's f0, and the Schlick albedo is linear
					// in f0, so the tinted albedo slides from it toward the conductor albedo at f0 = 1
					let iorEnergySS = ${this.turquinTexture.sampleDielectricFn}( NdotV, compensationRoughness, surf.ior );
					let tintedEnergySS = iorEnergySS + ( dielectricF0 - surf.f0 ) * ( energySS - iorEnergySS ) / ( 1.0 - surf.f0 );
					let fresnelEnergySS = surf.specularIntensity * tintedEnergySS * dielectricBoost;

					result += attenuation * mix( ( 1.0 - surf.transmission ) * dielectric, metallic, surf.metalness );
					attenuation *= ( 1.0 - surf.metalness ) * mix( 1.0 - fresnelEnergySS, vec3f( 1.0 - filmFresnelMax ), surf.iridescence );

				}

				// diffuse
				if ( NdotL > 0.0 ) {

					// the dielectric base mixes diffuse with transmission - the transmissive half
					// is carried by the glass lobe above
					let diffuseVdotH = sqrt( saturate( 0.5 * ( 1.0 + dot( ctx.V, ctx.L ) ) ) );
					let reflection = ${this.diffuseBrdf}( NdotV, NdotL, diffuseVdotH, surf );
					let diffuse = ( 1.0 - surf.transmission ) * reflection;

					result += attenuation * diffuse;

				}

				return result;

			}

		`;t.bsdfSample=Dr`

			fn bsdfSample( hit: ${D}, surf: ${r}, worldWo: vec3f ) -> ${R} {

				var result: ${R};
				result.color = vec3f( 0.0 );
				result.isTransmissive = false;
				result.direction = vec3f( 0.0 );
				result.pdf = 0.0;

				let wo = normalize( surf.normalInvBasis * worldWo );

				// the view direction in the clearcoat's frame, or the base frame's without clearcoat
				var woClearcoat = wo;
				${x("CLEARCOAT")`
					woClearcoat = normalize( surf.clearcoatInvBasis * worldWo );
				`}

				// TODO: mirror bsdfEval's layer structure - the glass layer should own both its
				// reflection and refraction halves
				// lobe selection weights and cumulative bounds in cascade order:
				// clearcoat, specular, transmission, diffuse
				let weights = ${ts}( wo, wo, woClearcoat, vec3( 0, 0, 1 ), ${Zc}, surf );
				let cdfClearcoat = weights.clearcoat;
				let cdfSpecular = cdfClearcoat + weights.specular;
				let cdfTransmission = cdfSpecular + weights.transmission;
				let cdfTotal = cdfTransmission + weights.diffuse;

				// random samples for lobes
				let lobeSample = ${re}( ${Qo} ) * cdfTotal;
				let directionUV = ${F}( ${qr} );

				// output
				var wi: vec3f;
				var wh: vec3f;

				// TODO: see if we can clean up these flags so they're not necessary
				var isTransmissionLobe = false;
				var isDead = false;
				${x("TRANSMISSION")`
					var isDeltaTransmission = false;
					var deltaTransmittance = vec3f( 1.0 );
					var deltaProbability = 1.0;
				`}

				// without clearcoat the lobe chain starts at the specular lobe, so the gated "else" chains onto its "if"
				${x("CLEARCOAT")`
					if ( lobeSample <= cdfClearcoat ) {

						// clearcoat
						let clearcoatAlpha = surf.clearcoatRoughness * surf.clearcoatRoughness;
						let whCoat = ${Ke}( woClearcoat, vec2( clearcoatAlpha ), directionUV );
						let wiCoat = - normalize( reflect( woClearcoat, whCoat ) );

						wi = normalize( surf.normalInvBasis * surf.clearcoatBasis * wiCoat );
						wh = normalize( surf.normalInvBasis * surf.clearcoatBasis * whCoat );

						// reflected rays must leave above the geometry surface - flip rays that land
						// below it due to the shading normal. Rays below the shading hemisphere are
						// left as is since their loss is refunded by the energy compensation tables
						let faceNormal = normalize( surf.normalInvBasis * surf.faceNormal );
						let geomDotDir = dot( wi, faceNormal );
						if ( wi.z > 0.0 && geomDotDir < 0.0 ) {

							wi = normalize( wi - 2.0 * geomDotDir * faceNormal );

						}

					} else
				`} if ( lobeSample <= cdfSpecular ) {

					// specular
					// anisotropic roughness along tangent, bitangent
					let alphaB = surf.roughness * surf.roughness;
					let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
					let alpha = vec2( alphaT, alphaB );

					wh = ${Ke}( wo, alpha, directionUV );
					wi = - normalize( reflect( wo, wh ) );

					// reflected rays must leave above the geometry surface - flip rays that land
					// below it due to the shading normal. Rays below the shading hemisphere are
					// left as is since their loss is refunded by the energy compensation tables
					let faceNormal = normalize( surf.normalInvBasis * surf.faceNormal );
					let geomDotDir = dot( wi, faceNormal );
					if ( wi.z > 0.0 && geomDotDir < 0.0 ) {

						wi = normalize( wi - 2.0 * geomDotDir * faceNormal );

					}

				} else
				// without transmission the specular "else" chains onto the diffuse "if"
				${x("TRANSMISSION")`
					if ( lobeSample <= cdfTransmission ) {

						// transmission
						isTransmissionLobe = true;

						// anisotropic roughness along tangent, bitangent
						let alphaB = surf.roughness * surf.roughness;
						let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
						let alpha = vec2( alphaT, alphaB );

						// sample the half vector first and select reflection or refraction by the
						// facet fresnel, matching Cycles - total internal reflection drives the
						// fresnel to 1 so TIR facets always reflect with a matching pdf
						wh = ${Ke}( wo, alpha, directionUV );

						let fresnelCosine = select( dot( wo, wh ), wo.z, surf.thinWall );
						let fresnel = ${this.transmissionFresnel}( fresnelCosine, surf );

						let fresnelSample = ( lobeSample - cdfSpecular ) / ( cdfTransmission - cdfSpecular );
						let doReflect = fresnelSample < fresnel.reflectProbability;
						if ( doReflect ) {

							wi = - normalize( reflect( wo, wh ) );

						} else if ( ${bt}( surf.eta ) ) {

							// With no IOR boundary, rough transmission collapses to straight-through
							// delta transmission independent of the sampled microfacet.
							wi = - wo;
							wh = vec3f( 0.0, 0.0, 1.0 );
							isDeltaTransmission = true;
							deltaTransmittance = fresnel.transmittance;
							deltaProbability = 1.0 - fresnel.reflectProbability;

						} else if ( surf.thinWall ) {

							// model the double refraction as a single reflection flipped through the
							// surface at the remapped thin wall roughness
							let thinWallAlpha = vec2f( ${ba}( alphaB, surf.ior ) );
							wh = ${Ke}( wo, thinWallAlpha, directionUV );
							wi = - normalize( reflect( wo, wh ) );
							wi = vec3f( wi.xy, - wi.z );

						} else {

							wi = refract( - wo, wh, surf.eta );

							// "refract" returns zero on total internal reflection, so reflect instead and let "isDead" drop it
							if ( dot( wi, wi ) == 0.0 ) {

								wi = - normalize( reflect( wo, wh ) );

							}

						}

						// the facet choice must agree with the resulting hemisphere - reflection above,
						// transmission below. Mismatched samples are dropped since their loss is
						// refunded by the energy compensation tables
						isDead = doReflect != ( wi.z > 0.0 );

					} else
				`} if ( lobeSample <= cdfTotal ) {

					// diffuse
					// all diffuse BRDF variants share the EON sampling proposal
					wi = ${Pc}( wo, surf.diffuseRoughness, directionUV );
					wh = normalize( wi + wo );

					// reflected rays must leave above the geometry surface - flip rays that land
					// below it due to the shading normal. Rays below the shading hemisphere are
					// left as is since their loss is refunded by the energy compensation tables
					let faceNormal = normalize( surf.normalInvBasis * surf.faceNormal );
					let geomDotDir = dot( wi, faceNormal );
					if ( wi.z > 0.0 && geomDotDir < 0.0 ) {

						wi = normalize( wi - 2.0 * geomDotDir * faceNormal );

					}

				}

				let worldWi = normalize( surf.normalBasis * wi );
				${x("TRANSMISSION")`
					if ( isDeltaTransmission ) {

						// Cycles represents a singular event with a large matching BSDF and PDF. Their
						// ratio preserves throughput while forward MIS correctly gives the event full weight.
						let transmissionTint = select( sqrt( surf.color ), surf.color, surf.thinWall );
						result.color = ( 1.0 - surf.metalness ) * surf.transmission * transmissionTint *
							deltaTransmittance * ${Jc};
						result.direction = worldWi;
						result.pdf = weights.transmission * deltaProbability * ${Jc};
						result.isTransmissive = dot( worldWi, surf.faceNormal ) < 0.0;

					} else
				`} {

					// evaluate the shared eval / pdf function for the sampled direction so the sample
					// and light-sampling paths can never disagree on color or pdf
					result = ${t.bsdfEvalPdf}( hit, surf, worldWo, worldWi );

				}

				// mismatched glass facets and reflection lobe samples that land below the
				// hemisphere carry no energy - their loss is refunded by the compensation tables
				let invalid = isDead || ( ! isTransmissionLobe && wi.z <= 0.0 );
				result.color *= select( 1.0, 0.0, invalid );

				return result;

			}

		`,t.bsdfEvalPdf=Dr`

			fn bsdfEvalPdf( hit: ${D}, surf: ${r}, worldWo: vec3f, worldWi: vec3f ) -> ${R} {

				var result: ${R};
				result.color = vec3f( 0.0 );
				result.isTransmissive = false;
				result.direction = worldWi;
				result.pdf = 0.0;

				let wo = normalize( surf.normalInvBasis * worldWo );
				let wi = normalize( surf.normalInvBasis * worldWi );

				let isTransmission = wi.z < 0.0;
				if ( isTransmission && ${bt}( surf.eta ) ) {

					// Delta transmission has no finite solid-angle BSDF or PDF. It is handled
					// explicitly by bsdfSample, matching PBRT-v4's eta == 1 path.
					return result;

				}

				// reconstruct the half vector bsdfSample would have used for this direction -
				// reflections use the standard half vector while refractions use the generalized
				// form scaled by the ior ratio, oriented into the upper hemisphere
				var wh: vec3f;
				if ( ! isTransmission ) {

					wh = normalize( wo + wi );

				} else ${x("TRANSMISSION")`
					if ( surf.thinWall ) {

						// thin wall transmission is modeled as a reflection flipped through the surface
						wh = normalize( wo + vec3f( wi.xy, - wi.z ) );

					} else
				`} {

					wh = normalize( wi + wo * surf.eta );
					wh *= sign( wh.z );

				}

				// the view direction in the clearcoat's frame, or the base frame's without clearcoat
				var woClearcoat = wo;
				${x("CLEARCOAT")`
					woClearcoat = normalize( surf.clearcoatInvBasis * worldWo );
				`}

				let weights = ${ts}( wo, wo, woClearcoat, vec3( 0, 0, 1 ), ${Zc}, surf );

				// TODO: mirror bsdfEval's layer structure - the glass layer should own both its
				// reflection and refraction halves
				// pdf mixture - every lobe that can produce the direction contributes its share,
				// in the same cascade order and with the same terms as bsdfSample

				${x("CLEARCOAT")`
					// clearcoat
					if ( weights.clearcoat > 0.0 ) {

						// the clearcoat lobe evaluates in its own frame
						let toClearcoatMat = surf.clearcoatInvBasis * surf.normalBasis;
						let wiClearcoat = normalize( toClearcoatMat * wi );
						if ( wiClearcoat.z > 0.0 ) {

							let whClearcoat = normalize( toClearcoatMat * wh );
							let clearcoatAlpha = surf.clearcoatRoughness * surf.clearcoatRoughness;
							result.pdf += weights.clearcoat * ${Qe}( woClearcoat, whClearcoat, vec2( clearcoatAlpha ) );

						}

					}
				`}

				// specular
				if ( weights.specular > 0.0 && wi.z > 0.0 ) {

					// anisotropic roughness along tangent, bitangent
					let alphaB = surf.roughness * surf.roughness;
					let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
					let alpha = vec2( alphaT, alphaB );

					result.pdf += weights.specular * ${Qe}( wo, wh, alpha );

				}

				${x("TRANSMISSION")`
					// transmission
					if ( weights.transmission > 0.0 ) {

						// anisotropic roughness along tangent, bitangent
						let alphaB = surf.roughness * surf.roughness;
						let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
						let alpha = vec2( alphaT, alphaB );

						// the glass lobe selects reflection or refraction by the facet fresnel so
						// each side carries the corresponding share of the transmission pdf
						let fresnelCosine = select( dot( wo, wh ), wo.z, surf.thinWall );
						let fresnel = ${this.transmissionFresnel}( fresnelCosine, surf );

						if ( wi.z > 0.0 ) {

							result.pdf += weights.transmission * fresnel.reflectProbability * ${Qe}( wo, wh, alpha );

						} else if ( surf.thinWall ) {

							// the flipped reflection shares the reflection pdf at the remapped roughness
							let thinWallAlpha = vec2f( ${ba}( alphaB, surf.ior ) );
							result.pdf += weights.transmission * ( 1.0 - fresnel.reflectProbability ) * ${Qe}( wo, wh, thinWallAlpha );

						} else {

							result.pdf += weights.transmission * ( 1.0 - fresnel.reflectProbability ) * ${xa}( wo, wi, wh, alpha, surf.eta );

						}

					}
				`}

				// diffuse
				if ( weights.diffuse > 0.0 ) {

					result.pdf += weights.diffuse * ${Ec}( wo, wi, surf.diffuseRoughness );

				}

				//

				// construct the scatter context
				var ctx: ${qi};
				ctx.V = wo;
				ctx.L = wi;
				ctx.H = wh;
				ctx.VdotH = saturate( dot( wo, wh ) );

				// evaluate the bsdf for the direction
				result.color = ${a}( ctx, surf ) * abs( wi.z );

				// a direction crossing below the surface enters or leaves the volume
				result.isTransmissive = isTransmission && dot( worldWi, surf.faceNormal ) < 0.0;

				return result;

			}

		`,t.getHitOpacity=Nn,t.getHitTransmission=An,t.getHitEmission=Pn;let i=uo("shadingModel.storage.materials");t.getMaterialMedium=Dr`

			fn getMaterialMedium( materialIndex: u32 ) -> ${rt} {

				let material = &${i}[ materialIndex ];
				var medium: ${rt};
				medium.extinction = ${wn}( material.attenuationColor, material.attenuationDistance );
				medium.fogVolume = material.fogVolume != 0;
				medium.multiscatterColor = material.multiscatterColor;
				medium.scatterStrength = material.scatterStrength;
				medium.scatterAnisotropy = material.scatterAnisotropy;
				medium.volume = medium.fogVolume || ( material.transmission > 0.0 && material.thinWall == 0 );
				return medium;

			}

		`,t.applyDispersion=En,t.isAuxSurface=Fo,t.isMatte=Dr`

			fn isMatte( surf: ${r} ) -> bool {

				return surf.matte;

			}

		`}getField(e,t,r){return t in e?e[t]:r}isVolumeMaterial(e){let t=!!e.isFogVolumeMaterial;return!(this.getField(e,"thickness",0)===0&&this.getField(e,"attenuationDistance",1/0)===1/0)&&e.transmission>0||t}detectFeatures(e,t){super.detectFeatures(e,t),e.isFogVolumeMaterial&&t.setUsed("FOG"),(this.getField(e,"clearcoat",0)>0||e.clearcoatNode)&&t.setUsed("CLEARCOAT"),(this.getField(e,"sheen",0)>0||e.sheenNode)&&t.setUsed("SHEEN"),(this.getField(e,"iridescence",0)>0||e.iridescenceNode)&&t.setUsed("IRIDESCENCE"),(this.getField(e,"anisotropy",0)>0||e.anisotropyNode)&&t.setUsed("ANISOTROPY"),(this.getField(e,"transmission",0)>0||e.transmissionNode)&&t.setUsed("TRANSMISSION"),this.getField(e,"scatterStrength",0)>0&&t.setUsed("SUBSURFACE"),this.getEmissiveLuminance(e)>0&&t.setUsed("EMISSIVE_TRIANGLES")}getEmissiveLuminance(e){return!e||e.isFogVolumeMaterial||!(e.emissive||e.emissiveNode)?0:e.emissiveNode?1:(cx.getLuminanceCoefficients(Yc),Mx.setFromColor(e.emissive).dot(Yc)*this.getField(e,"emissiveIntensity",1))}writeMaterialsBuffer(e){let t=0,r=Math.max(e.length,2),a=new Float32Array(r*this.structs.material.proxyNode.getLength()),i=new Int32Array(a.buffer);for(let s=0,n=e.length;s<n;s++){let o=e[s],u=!!o.isFogVolumeMaterial;"color"in o?(a[t++]=o.color.r,a[t++]=o.color.g,a[t++]=o.color.b):(a[t++]=1,a[t++]=1,a[t++]=1),i[t++]=this.getTextureDescriptor(o,"map"),a[t++]=this.getField(o,"metalness",0),i[t++]=this.getTextureDescriptor(o,"metalnessMap"),a[t++]=this.getField(o,"roughness",0),i[t++]=this.getTextureDescriptor(o,"roughnessMap"),a[t++]=this.getField(o,"ior",1.5),a[t++]=this.getField(o,"transmission",0),i[t++]=this.getTextureDescriptor(o,"transmissionMap"),a[t++]=this.getField(o,"emissiveIntensity",0),"emissive"in o?(a[t++]=o.emissive.r,a[t++]=o.emissive.g,a[t++]=o.emissive.b):(a[t++]=0,a[t++]=0,a[t++]=0),i[t++]=this.getTextureDescriptor(o,"emissiveMap"),i[t++]=o.normalNode?-1:this.getTextureDescriptor(o,"normalMap"),t++,"normalScale"in o?(a[t++]=o.normalScale.x,a[t++]=o.normalScale.y):(a[t++]=1,a[t++]=1),a[t++]=this.getField(o,"clearcoat",0),i[t++]=this.getTextureDescriptor(o,"clearcoatMap"),i[t++]=o.clearcoatNormalNode?-1:this.getTextureDescriptor(o,"clearcoatNormalMap"),t++,"clearcoatNormalScale"in o?(a[t++]=o.clearcoatNormalScale.x,a[t++]=o.clearcoatNormalScale.y):(a[t++]=1,a[t++]=1),a[t++]=this.getField(o,"clearcoatRoughness",0),i[t++]=this.getTextureDescriptor(o,"clearcoatRoughnessMap"),i[t++]=this.getTextureDescriptor(o,"iridescenceMap"),i[t++]=this.getTextureDescriptor(o,"iridescenceThicknessMap"),a[t++]=this.getField(o,"iridescence",0),a[t++]=this.getField(o,"iridescenceIOR",1.3),a[t++]=this.getField(o,"iridescenceThicknessMinimum",100),a[t++]=this.getField(o,"iridescenceThicknessMaximum",400),a[t++]=this.getField(o,"diffuseRoughness",0),a[t++]=this.getField(o,"dispersion",0),"specularColor"in o?(a[t++]=o.specularColor.r,a[t++]=o.specularColor.g,a[t++]=o.specularColor.b):(a[t++]=1,a[t++]=1,a[t++]=1),i[t++]=this.getTextureDescriptor(o,"specularColorMap"),a[t++]=this.getField(o,"specularIntensity",1),i[t++]=this.getTextureDescriptor(o,"specularIntensityMap");let c=this.getField(o,"thickness",0)===0&&this.getField(o,"attenuationDistance",1/0)===1/0;if(i[t++]=Number(c),t++,u?(a[t++]=Math.exp(-1),a[t++]=Math.exp(-1),a[t++]=Math.exp(-1)):"attenuationColor"in o?(a[t++]=o.attenuationColor.r,a[t++]=o.attenuationColor.g,a[t++]=o.attenuationColor.b):(a[t++]=1,a[t++]=1,a[t++]=1),u?a[t++]=o.density>0?1/o.density:1/0:a[t++]=this.getField(o,"attenuationDistance",1/0),i[t++]=this.getTextureDescriptor(o,"alphaMap"),a[t++]=o.opacity,a[t++]=o.alphaTest,this.isVolumeMaterial(o))a[t++]=0;else switch(o.side){case nx:a[t++]=1;break;case ox:a[t++]=-1;break;case lx:a[t++]=0;break}i[t++]=Number(this.getField(o,"matte",!1)),a[t++]=this.getField(o,"sheen",0),t+=2,"sheenColor"in o?(a[t++]=o.sheenColor.r,a[t++]=o.sheenColor.g,a[t++]=o.sheenColor.b):(a[t++]=0,a[t++]=0,a[t++]=0),i[t++]=this.getTextureDescriptor(o,"sheenColorMap"),a[t++]=this.getField(o,"sheenRoughness",0),i[t++]=this.getTextureDescriptor(o,"sheenRoughnessMap"),i[t++]=Number(o.vertexColors),i[t++]=Number(o.flatShading),i[t++]=Number(o.transparent),i[t++]=Number(u),a[t++]=this.getField(o,"anisotropy",0),a[t++]=this.getField(o,"anisotropyRotation",0),i[t++]=this.getTextureDescriptor(o,"anisotropyMap"),i[t++]=this.getTextureDescriptor(o,"bumpMap"),a[t++]=this.getField(o,"bumpScale",1),t++,t+=this.writeTextureMatrixToArray(o,"map",a,t),t+=this.writeTextureMatrixToArray(o,"metalnessMap",a,t),t+=this.writeTextureMatrixToArray(o,"roughnessMap",a,t),t+=this.writeTextureMatrixToArray(o,"transmissionMap",a,t),t+=this.writeTextureMatrixToArray(o,"emissiveMap",a,t),t+=this.writeTextureMatrixToArray(o,"normalMap",a,t),t+=this.writeTextureMatrixToArray(o,"clearcoatMap",a,t),t+=this.writeTextureMatrixToArray(o,"clearcoatNormalMap",a,t),t+=this.writeTextureMatrixToArray(o,"clearcoatRoughnessMap",a,t),t+=this.writeTextureMatrixToArray(o,"sheenColorMap",a,t),t+=this.writeTextureMatrixToArray(o,"sheenRoughnessMap",a,t),t+=this.writeTextureMatrixToArray(o,"iridescenceMap",a,t),t+=this.writeTextureMatrixToArray(o,"iridescenceThicknessMap",a,t),t+=this.writeTextureMatrixToArray(o,"specularColorMap",a,t),t+=this.writeTextureMatrixToArray(o,"specularIntensityMap",a,t),t+=this.writeTextureMatrixToArray(o,"alphaMap",a,t),t+=this.writeTextureMatrixToArray(o,"anisotropyMap",a,t),t+=this.writeTextureMatrixToArray(o,"bumpMap",a,t);let d=u?o.color:this.getField(o,"multiscatterColor",null);a[t++]=d?d.r:1,a[t++]=d?d.g:1,a[t++]=d?d.b:1,a[t++]=this.getField(o,"scatterStrength",0),a[t++]=this.getField(o,"scatterAnisotropy",0),i[t++]=this.materialGraphs.getGraphIndex(o),t+=2}return{materialData:i}}};import{Vector3 as Nx}from"three";var fo=new Nx;function kt(l,e,t=null){for(let r=-1;r<=1;r+=2)for(let a=-1;a<=1;a+=2)fo.set(r,a,0).applyMatrix4(l.projectionMatrixInverse),t&&fo.applyMatrix4(t),e.expandByPoint(fo);return e}var ye=new vo,Mi=new Hx,au=new xo,iu=new Be,Ni=new Be,po=new xo,Ai=new vo,r0=250,su=16,ou=1.15,nu=2,a0=4096,lu={strategy:uu,targetLeafSize:5},i0=4,Pi=0,Ei=1,Li=2;function s0(l){let e=new Map;return l.traverse(t=>{let{geometry:r}=t;t.isBatchedMesh?t._geometryInfo.forEach((a,i)=>{if(a.active&&!t.boundsTrees?.[i]){let s=t.getGeometryRangeAt(i);e.set(a,{geometry:r,options:{...lu,range:s},triangles:s.count/3,setBVH:n=>{t.boundsTrees=t.boundsTrees||[],t.boundsTrees[i]=n}})}}):t.isMesh&&!t.isSkinnedMesh&&!r.boundsTree&&e.set(r,{geometry:r,options:lu,triangles:(r.index?r.index.count:r.attributes.position.count)/3,setBVH:a=>{r.boundsTree=a}})}),e}var ki=class{constructor(e,t){this.key=t,this.renderer=e,this.texture=null,this.hash=null;let r=new ru(hi([1,1,1,1]),1,1);r.type=go,r.minFilter=Bt,r.magFilter=Bt,this.colorTex=r}dispose(){this.colorTex.dispose(),this.texture?.dispose()}setFromScene(e){let{renderer:t,key:r,colorTex:a}=this,i=e[r],s="";if(i)if(i.isColor)a.image.data.set(hi([i.r,i.g,i.b,1])),i=a,s=a.image.data.join(),a.needsUpdate=s!==this.hash;else if(i.isCubeTexture){s=null;let o=new di(t);i=o.generate(i),o.dispose()}else if(i.isRenderTargetTexture){s=null;let{width:o,height:u}=i.image,c=new ru(null,o,u,Ax,i.type);c.colorSpace=i.colorSpace,c.minFilter=Bt,c.magFilter=Bt,c.source.dataReady=!1,c.needsUpdate=!0,t.copyTextureToTexture(i,c),i=c}else s=i.uuid+"_"+i.version,s!==this.hash&&(i=i.clone(),i.minFilter=Bt,i.magFilter=Bt);else{let o=t.getClearAlpha();t.getClearColor(Mi),a.image.data.set(hi([Mi.r,Mi.g,Mi.b,o])),i=a,s=a.image.data.join(),a.needsUpdate=s!==this.hash}let n=s===null||s!==this.hash;if(n){let o=i.isRenderTarget?i.texture:i;o.wrapS=Ex,o.wrapT=Lx,this.texture?.dispose(),this.texture=i,this.hash=s}return n}},cu=class extends Px{get maxBounces(){return this._pathTracer.maxBounces}set maxBounces(e){this._pathTracer.maxBounces=e,this.reset()}get frameBudget(){return this._pathTracer.frameBudget}set frameBudget(e){this._pathTracer.frameBudget=e}get frameTime(){return this._pathTracer.timing.frameTime}get maxTransparentBounces(){return this._pathTracer.maxTransparentBounces}set maxTransparentBounces(e){this._pathTracer.maxTransparentBounces=e,this.reset()}get maxSubsurfaceBounces(){return this._pathTracer.maxSubsurfaceBounces}set maxSubsurfaceBounces(e){this._pathTracer.maxSubsurfaceBounces=e,this.reset()}get maxFogBounces(){return this._pathTracer.maxFogBounces}set maxFogBounces(e){this._pathTracer.maxFogBounces=e,this.reset()}get maxSamples(){return this._pathTracer.maxSamples}set maxSamples(e){this._pathTracer.maxSamples=e,this._denoiser?.reset(),this._lastSampleCounts.finished=0}get complete(){let e=this._denoiser;return this._lastSampleCounts.finished>=1&&(!e||e.complete)}async getSampleCountsAsync(){let e=this._pathTracer,t=this._lastSampleCounts,r=await e.getSampleCountsAsync();return t.min=r.min,t.max=r.max,t.avg=r.avg,t.finished=r.finished,t.renderTime=this.getRenderTime(),t.elapsedTime=Math.max(this._resetTime,0),t.samplesPerSecond=t.renderTime>0?1e3*t.avg/t.renderTime:0,{...t}}get transmissiveBackground(){return this._transmissiveBackground}set transmissiveBackground(e){this._transmissiveBackground!==e&&(this._transmissiveBackground=e,this._pathTracer.setTransmissiveBackground(e),this.reset())}get filterGlossyFactor(){return this._filterGlossyFactor}set filterGlossyFactor(e){this._filterGlossyFactor!==e&&(this._filterGlossyFactor=e,this._pathTracer.setFilterGlossy(e))}get multipleImportanceSampling(){return this._multipleImportanceSampling}set multipleImportanceSampling(e){this._multipleImportanceSampling!==e&&this.setMultipleImportanceSampling(e)}get clampDirect(){return this._clampDirect}set clampDirect(e){e=Math.max(0,e),this._clampDirect!==e&&(this._clampDirect=e,this._pathTracer.setClamping(e,this._clampIndirect))}get clampIndirect(){return this._clampIndirect}set clampIndirect(e){e=Math.max(0,e),this._clampIndirect!==e&&(this._clampIndirect=e,this._pathTracer.setClamping(this._clampDirect,e))}get fadeState(){return this._fadeState}get lowResTarget(){return this._lowResTarget}get lowResMode(){return this._pathTracer.lowResMode}get compiling(){return this._pathTracer.compiling}get textureAtlas(){return this._shadingModel.textureAtlas}useMegakernel(e){let t=this._pathTracer.maxSamples;this._pathTracer.dispose(),this._pathTracer=e?new Pa(this._renderer):new mr(this._renderer),this._pathTracer.maxSamples=t,this._timingCount=0,this._pathTracer.setBVHData(this._bvhData),this._pathTracer.setLightsInfo(this._lightsInfo),this._pathTracer.setBackgroundInfo(this._backgroundInfo),this._pathTracer.setShadingModel(this._shadingModel),this._pathTracer.setCameraUniforms(this._cameraUniforms),this._pathTracer.setRandom(this._random),this._pathTracer.setMultipleImportanceSampling(this.multipleImportanceSampling),this._pathTracer.setTransmissiveBackground(this._transmissiveBackground),this._pathTracer.setFilterGlossy(this._filterGlossyFactor),this._pathTracer.setClamping(this._clampDirect,this._clampIndirect),this._pathTracer.setAccumulateAux(!!(this._denoiser&&this._denoiser.useAuxiliaryBuffers)),this.setCamera(this.camera),this.reset()}constructor(e){super(),this._renderer=e,this._timer=new Ux,typeof document<"u"&&this._timer.connect(document),this._environmentCache=new ki(e,"environment"),this._backgroundCache=new ki(e,"background"),this._resetTime=-1,this._fadeState=0,this._lastSampleCounts={min:0,max:0,avg:0,finished:0,samplesPerSecond:0,renderTime:0,elapsedTime:0},this._size=new vo,this._renderTime=0,this._renderedLastCall=!1,this._renderWatchdog=new fi(()=>{this._timer.update(),this._renderedLastCall&&(this._renderTime+=1e3*this._timer.getDelta()),this._renderedLastCall=!1}),this._blitQuad=new Fr(new Br),this._timingCount=0,this._frameTimeTotal=0,this._frameWorkTotal=0,this._frameTimeCount=0,this._warnedTimestamps=!1,this._fullFrameBudget=null,this._lowResTarget=ee("Low Res Preview"),this._lightsInfo=new ci,this._backgroundInfo=new ui,this._cameraUniforms={viewMatrix:ve(new Be),worldMatrix:ve(new Be),normalMatrix:ve(new Wx),position:ve(new Bx),projectionMatrix:ve(new Be),projectionMatrixInverse:ve(new Be),near:ve(0),far:ve(0)},this._pathTracer=new mr(e),this._pathTracer.setLightsInfo(this._lightsInfo),this._pathTracer.setBackgroundInfo(this._backgroundInfo),this._pathTracer.setCameraUniforms(this._cameraUniforms),this._denoiser=null,this._upscaler=null,this._inputTarget=null,this._onDenoiserProgress=t=>this.dispatchEvent({type:"progress",stage:"denoising",progress:t.progress}),this._stage=Pi,this._sceneAbortController=new AbortController,this.minSamples=1,this.renderDelay=16,this.fadeDuration=250,this.dynamicLowRes=!0,this.adaptiveFrameBudget=!0,this.targetFrameTime=16,this.renderScale=1,this.interpolateDisplay=!0,this.synchronizeRenderSize=!0,this.renderToCanvas=!0,this.generateMissingAttributes=!0,this.commonAttributes=["normal","tangent"],this.stableNoise=!0,this.pause=!1,this.filterGlossyFactor=1,this._clampDirect=0,this._clampIndirect=10,this.multipleImportanceSampling=!0,this.transmissiveBackground=Tt,this._random=Kn,this._shadingModel=new Ci,this._cameraWorldMatrix=ve(new Be),this._cameraProjectionInverse=ve(new Be),this._cameraRayFnHandle=null,this._BVHWorker=null,this._lastCompleteCheck=0,this._wasComplete=!1,this.setShadingModel(this._shadingModel),this.setRandom(this._random),this.scene=new Ox,this._bvhData=new _r(this.scene,this._shadingModel),this._bvhData.update(),this._pathTracer.setBVHData(this._bvhData),this.setCamera(new zx)}setMultipleImportanceSampling(e){this._multipleImportanceSampling=e,this._pathTracer.setMultipleImportanceSampling(e),this.reset()}setDenoiser(e){this._denoiser?.reset(),this._denoiser?.removeEventListener("progress",this._onDenoiserProgress),this._denoiser=e,e&&(e.init(this._renderer),e.addEventListener("progress",this._onDenoiserProgress)),this._pathTracer.setAccumulateAux(!!(e&&e.useAuxiliaryBuffers)),this._updateInputTarget(),this.reset()}setUpscaler(e){this._upscaler=e,e&&e.init(this._renderer),this._updateInputTarget()}_updateInputTarget(){let e=!!(this._denoiser||this._upscaler);e&&!this._inputTarget?this._inputTarget=new qx(1,1,{type:go,depthBuffer:!1}):!e&&this._inputTarget&&(this._inputTarget.dispose(),this._inputTarget=null)}_upscale(e,t){let r=this._denoiser?.texture??this._renderInput();this._upscaler.upscale(r,this.camera,e,t)}_renderInput(){return this.renderTo(this._inputTarget,{output:"accumulated"}),this._inputTarget.texture}async setScene(e,t){this._sceneAbortController.abort(),this._sceneAbortController=new AbortController;let{signal:r}=this._sceneAbortController;this._setStage(Pi),this._denoiser?.reset();try{let a=s0(e);if(this._BVHWorker&&a.size>0){if(await this._buildBVHsInWorkers(a,r),r.aborted)return}else a.forEach(({geometry:i,options:s,setBVH:n})=>{n(new Zx(i,s))});await this._setBuiltScene(e,t,r)}catch(a){throw r.aborted||(this._setStage(Ei),this.updateMaterials()),a}}setBVHWorker(e){this._BVHWorker=e}async _buildBVHsInWorkers(e,t){let r=[...e.values()],a=[];for(let u=0,c=Math.min(i0,r.length);u<c;u++)a.push(new this._BVHWorker);let i=r.reduce((u,c)=>u+c.triangles,0),s=0,n=async u=>{for(;r.length>0;){let{geometry:c,options:d,triangles:h,setBVH:m}=r.shift(),f=0,p=g=>{s+=(g-f)*h,f=g,this.dispatchEvent({type:"progress",stage:"building",progress:s/i})};m(await u.generate(c,{...d,onProgress:p})),p(1)}},o=new Promise(u=>t.addEventListener("abort",u));try{await Promise.race([o,Promise.all(a.map(n))])}finally{r.length=0,a.forEach(u=>u.dispose())}}async _setBuiltScene(e,t,r){e.updateMatrixWorld(!0),t.updateMatrixWorld(),e.traverse(s=>{this.generateMissingAttributes&&s.geometry?.isBufferGeometry&&_c(s.geometry,this.commonAttributes),s.isSkinnedMesh&&(s.boundsTree?s.boundsTree.refit():s.boundsTree=new Yx(s,{strategy:uu,targetLeafSize:5,indirect:!0}),s.boundingBox===null&&(s.boundingBox=new xo),s.boundsTree.getBoundingBox(s.boundingBox))});let{_shadingModel:a}=this,i=new _r(e,a);if(await i.update(),r.aborted){i.dispose();return}a.updateMaterials(e,this._renderer),i.updateMaterialIndices(),this._setStage(Ei),this._bvhData&&this._bvhData.dispose(),this.scene=e,this._bvhData=i,this._pathTracer.setBVHData(i),this._updateEmissiveTriangles(),this.setCamera(t),this.updateEnvironment(),this.updateLights()}getShadingModel(){return this._shadingModel}setShadingModel(e){this._shadingModel=e,e.updateFunctions();let{_bvhData:t,_renderer:r,scene:a}=this;t&&(e.updateMaterials(a,r),t.setShadingModel(e),this._updateEmissiveTriangles()),this._pathTracer.setShadingModel(e),this.reset()}setRandom(e){this._random=e,this._pathTracer.setRandom(e),this.reset()}setCamera(e){if(this.camera=e,e.getCameraRayFn)this._cameraRayFnHandle=e.getCameraRayFn();else{let{_cameraWorldMatrix:t,_cameraProjectionInverse:r}=this;this._cameraRayFnHandle={update:()=>(e.coordinateSystem=Gx,e.updateMatrixWorld(),(e.isOrthographicCamera||e.isPerspectiveCamera)&&e.updateProjectionMatrix(),t.value.copy(e.matrixWorld),r.value.copy(e.projectionMatrixInverse),!1),fn:t0`
					fn getCameraRay( pixel: vec2u, sample: vec2f, resolution: vec2f, ray: ptr<function, ${e0}> ) -> bool {

						let uv = ( vec2f( pixel ) + sample ) / resolution;
						let ndc = uv * 2.0 - vec2f( 1.0 );
						*ray = ${Jx}( ndc, ${t}, ${r} );
						return true;

					}
				`,getRayOriginBounds:e.isPerspectiveCamera||e.isOrthographicCamera?(a,i)=>(i.copy(e.matrixWorld),kt(e,a)):null}}this._bvhData.fns.getCameraRay=this._cameraRayFnHandle.fn,this._cameraRayFnHandle.update(),this._updateCameraUniforms(),this._updateCameraInVolume(),this._pathTracer.rebuild(),this.reset()}updateMaterials(){let{_bvhData:e,_renderer:t,_shadingModel:r,scene:a}=this,i=r.updateMaterials(a,t);e.updateMaterialIndices(),this._updateEmissiveTriangles(),i&&this._pathTracer.rebuild(),this._updateCameraInVolume(),this.reset()}updateTransforms(){this.scene.updateMatrixWorld(!0),this._bvhData.updateTransforms(),this._updateEmissiveTriangles(),this._updateCameraInVolume(),this.reset()}updateCamera(){let{_cameraRayFnHandle:e,_pathTracer:t}=this;e.update()&&t.rebuild(),this._updateCameraUniforms(),this._updateCameraInVolume(),this.reset()}_updateCameraUniforms(){let{camera:e,_cameraUniforms:t}=this;t.viewMatrix.value.copy(e.matrixWorldInverse),t.worldMatrix.value.copy(e.matrixWorld),t.normalMatrix.value.getNormalMatrix(e.matrixWorldInverse),t.position.value.setFromMatrixPosition(e.matrixWorld),t.projectionMatrix.value.copy(e.projectionMatrix),t.projectionMatrixInverse.value.copy(e.projectionMatrixInverse),t.near.value=e.near??0,t.far.value=e.far??0}_updateEmissiveTriangles(){this._lightsInfo.emissiveTriangles.update(this._bvhData)}_updateCameraInVolume(){let{_cameraRayFnHandle:e,_bvhData:t,_shadingModel:r,_pathTracer:a,scene:i}=this,s=!!e.getRayOriginBounds;s&&e.getRayOriginBounds(au.makeEmpty(),iu);let n=!1;i.traverse(o=>{if(n||!o.isMesh)return;(Array.isArray(o.material)?o.material:[o.material]).some(c=>r.isVolumeMaterial(c))&&(n=!s||t.boxIntersectsMesh(au,iu,o))}),a.cameraInVolume=n}updateEnvironment(){let{_lightsInfo:e,_backgroundInfo:t,scene:r,_environmentCache:a,_backgroundCache:i}=this,{envInfo:s}=e;if(a.setFromScene(r)){let{texture:n}=a;s.updateFrom(this._renderer,n.isRenderTarget?n.texture:n)}if(i.setFromScene(r)){t.dispose();let{texture:n}=i;t.map=n.isRenderTarget?n.texture:n}Ni.makeRotationFromEuler(r.environmentRotation).invert(),s.rotationNode.value.setFromMatrix4(Ni),s.intensityNode.value=r.environmentIntensity,Ni.makeRotationFromEuler(r.backgroundRotation).invert(),t.rotationNode.value.copy(Ni),t.intensity=r.backgroundIntensity,t.blur=r.backgroundBlurriness,this.reset()}updateLights(){let{_lightsInfo:e,_renderer:t,scene:r}=this;e.updateFrom(t,Cl(r)),this.reset()}setSize(e,t){(this._size.x!==e||this._size.y!==t)&&(this._size.set(e,t),this._cameraRayFnHandle?this.updateCamera():this.reset())}reset(){this._pathTracer.reset(),this._denoiser?.reset(),this._resetTime=-1,this._renderTime=0,this._renderedLastCall=!1,this._fadeState=0,this._timer.update(),this._lastSampleCounts={min:0,max:0,avg:0,finished:0,samplesPerSecond:0,renderTime:0,elapsedTime:0},this._lastCompleteCheck=0,this._wasComplete=!1,this.adaptiveFrameBudget&&this._fullFrameBudget!==null&&(this.frameBudget=this._fullFrameBudget),this._fullFrameBudget=null}_setStage(e){this._stage!==e&&(this._stage=e,e===Pi?this.dispatchEvent({type:"progress",stage:"building",progress:0}):e===Ei?this.dispatchEvent({type:"progress",stage:"compiling",progress:null}):this._dispatchRenderProgress({min:0,max:0,avg:0,finished:0,samplesPerSecond:0,renderTime:0,elapsedTime:0}))}_measureSamples(){let e=this._lastSampleCounts;this.getSampleCountsAsync().then(t=>{if(e===this._lastSampleCounts&&this._stage===Li){let{maxSamples:r}=this;this.adaptiveFrameBudget&&this._fullFrameBudget===null&&r>0&&t.max>=r&&(this._fullFrameBudget=this.frameBudget),this._dispatchRenderProgress(t)}})}_dispatchRenderProgress(e){let{maxSamples:t}=this,r=t>0?Math.min(e.avg/t,1):null;this.dispatchEvent({type:"progress",stage:"rendering",progress:r,samples:e})}_readTiming(){let{timing:e,gpuTimer:t}=this._pathTracer;if(this.adaptiveFrameBudget&&!this._pathTracer.canMeasureFrameTime()&&!this._warnedTimestamps&&(console.warn(t?'WebGPUPathTracer: "adaptiveFrameBudget" needs a device with the "timestamp-query" feature.':'WebGPUPathTracer: "adaptiveFrameBudget" needs timestamp queries. Create the renderer with "trackTimestamp: true" on a device that supports them.'),this._warnedTimestamps=!0),e.count===this._timingCount)return;this._timingCount=e.count;let{frameBudget:r}=e;if(!this.adaptiveFrameBudget||r!==this.frameBudget){this._frameTimeTotal=0,this._frameWorkTotal=0,this._frameTimeCount=0;return}let{targetFrameTime:a}=this;if(this._frameTimeTotal+=e.frameTime,this._frameWorkTotal+=e.frameWork,this._frameTimeCount++,this._frameTimeCount<su&&this._frameTimeTotal<su*a)return;let i=this._frameTimeTotal/this._frameTimeCount,s=this._frameWorkTotal/this._frameTimeTotal;this._frameTimeTotal=0,this._frameWorkTotal=0,this._frameTimeCount=0;let n=i/a;if(n<ou&&n>1/ou)return;let o=s*a,u=kx.clamp(o,r/nu,r*nu);this.frameBudget=Math.max(Math.round(u),a0)}renderSample(){let e=this._renderer,t=this._size,r=this._pathTracer,a=this._lowResTarget,i=this._timer,{renderDelay:s,dynamicLowRes:n,synchronizeRenderSize:o,renderScale:u,minSamples:c,maxSamples:d}=this;if(i.update(),this._renderWatchdog.markCalled(),!this._renderer._initialized)return;this._shadingModel.initialized||(this._shadingModel.init(e),this._shadingModel.initialized=!0),!this.pause&&this._stage>Pi&&(r.compileKernels(),this._setStage(r.compiling?Ei:Li),this._shadingModel.updateTextures(e));let h=1e3*i.getDelta(),m=this._resetTime===-1;m&&(this._resetTime=0,h=0),this._resetTime+=h;let f=e.getRenderTarget(),p=e.autoClear;if(o){e.getDrawingBufferSize(ye);let O=Math.floor(u*ye.x),ze=Math.floor(u*ye.y);this.setSize(O,ze)}let{width:g,height:y}=t,S=this._resetTime<s||m&&n&&c!==0;if(S){let O=Math.min(Math.sqrt(r.getPreviewPixelBudget()/(g*y)),1);g=Math.max(1,Math.floor(O*g)),y=Math.max(1,Math.floor(O*y))}if(r.getSize(ye),!S&&r.lowResMode&&n){let{depth:O}=r.outputTarget;a.setSize(ye.x,ye.y,O),po.min.set(0,0,0),po.max.set(ye.x,ye.y,O),e.copyTextureToTexture(r.outputTarget,a,po)}(ye.x!==g||ye.y!==y)&&r.setSize(g,y);let I=this._lastSampleCounts.finished>=1,T=!1;if(!this.pause&&!I&&this._stage===Li&&(!S||S&&n)&&(r.lowResMode=S,r.stableNoise=this.stableNoise,r.update(),this._readTiming(),T=!0),this._renderedLastCall&&(this._renderTime+=h),this._renderedLastCall=T,this._stage<Li){this._resetTime=-1;return}let _=this._denoiser,$=this._upscaler,M=!!_&&!_.complete&&!_.running&&d>0;S||(!I&&this._fadeState<1&&c>0?this._measureSamples():!I&&this._resetTime-this._lastCompleteCheck>=r0&&(this._lastCompleteCheck=this._resetTime,this._measureSamples()),this._lastSampleCounts.avg>=c&&(this._fadeState+=h/this.fadeDuration,this._fadeState=Math.min(1,this._fadeState)||1)),S||(M&&I&&_.update(this._renderInput(),r.auxTarget),$&&(e.getDrawingBufferSize(Ai),this._upscale(Ai.x,Ai.y),e.setRenderTarget(f))),this.renderToCanvas&&this._drawOutput("beauty"),e.autoClear=p,e.setRenderTarget(f);let Oe=this.complete;Oe&&!this._wasComplete&&this.dispatchEvent({type:"complete"}),this._wasComplete=Oe}renderTo(e=null,t={}){let{output:r="beauty",resize:a=!0}=t,i=this._renderer,s=i.getRenderTarget(),n=r==="beauty"&&this._upscaler;if(e!==null&&a){let o=n?i.getDrawingBufferSize(Ai):this._size;e.setSize(o.x,o.y)}else e!==null&&n&&!this.lowResMode&&this._upscale(e.width,e.height);i.setRenderTarget(e),this._drawOutput(r),i.setRenderTarget(s)}_drawOutput(e){let t=this._renderer,r=this._blitQuad,a=r.material,i=t.autoClear,s=e!=="accumulated";if(a.blending=s?jx:Kx,s){let{lowResMode:n,dynamicLowRes:o,minSamples:u}=this,c=n?null:this._upscaler?.texture??this._denoiser?.texture??null,d=n&&o?1:this._fadeState,h=this._fadeState<1||u===0&&this._lastSampleCounts.min<1;t.autoClear=o?!0:d===1,a.transition=o?d:1,a.showPreview=o&&!n&&h,a.opacity=o?1:d,a.texture=c??this._pathTracer.outputTarget}else a.transition=1,a.showPreview=!1,a.opacity=1,a.texture=this._pathTracer.outputTarget;a.nearest=!this.interpolateDisplay,a.fromTexture=this._lowResTarget,a.maxValue=t.getRenderTarget()?.texture.type===go?65504:0,a.clampNegative=s,r.render(t),t.autoClear=i}renderDebugBounds(e={}){let{displayTLAS:t=!0,displayBLAS:r=!0,stopAtSurface:a=!1,saturationCount:i=64}=e,s=this._renderer,n=this.camera;if(!s._initialized)return;n.updateMatrixWorld(),(this._debugBoundsQuad===void 0||this._debugBoundsData!==this._bvhData||this._debugBoundsShadingModel!==this._shadingModel)&&this._buildDebugBoundsQuad();let o=this._debugBoundsUniforms;o.cameraToModelMatrix.value.copy(n.matrixWorld),o.inverseProjectionMatrix.value.copy(n.projectionMatrixInverse),o.displayTLAS.value=t?1:0,o.displayBLAS.value=r?1:0,o.stopAtSurface.value=a?1:0,o.saturationCount.value=i;let u=s.getRenderTarget(),c=s.autoClear,d=s.toneMapping;s.setRenderTarget(null),s.autoClear=!0,s.toneMapping=mo,this._debugBoundsQuad.render(s),s.setRenderTarget(u),s.autoClear=c,s.toneMapping=d}_buildDebugBoundsQuad(){let{_bvhData:e,_shadingModel:t}=this,r=Vo(e,t),a=new Vx;a.colorNode=r(Xx(Qx())).context({bvhData:e,shadingModel:t}),this._debugBoundsQuad===void 0?this._debugBoundsQuad=new Fr(a):(this._debugBoundsQuad.material.dispose(),this._debugBoundsQuad.material=a),this._debugBoundsUniforms=r.uniforms,this._debugBoundsData=e,this._debugBoundsShadingModel=t}renderTextureAtlas(e=0){let t=this._renderer;this._atlasDebugQuad||(this._atlasDebugQuad=new Fr(new gi));let r=this._atlasDebugQuad;r.material.texture=this.textureAtlas.texture,r.material.layer=e,t.setRenderTarget(null),r.render(t)}renderSampleDensity(){let e=this._renderer;if(!e._initialized)return;this.getSampleCountsAsync(),this._sampleDensityQuad||(this._sampleDensityQuad=new Fr(new xi));let t=e.toneMapping;e.toneMapping=mo;let r=this._sampleDensityQuad;r.material.texture=this._pathTracer.sampleCountTarget,r.material.minCount=this._lastSampleCounts.min,r.material.maxCount=this._lastSampleCounts.max,e.setRenderTarget(null),r.render(e),e.toneMapping=t}renderAuxBuffer(e="albedo"){let t=this._renderer,r=this._pathTracer;if(!t._initialized||!r.auxTarget)return;this._auxDebugQuad||(this._auxDebugQuad=new Fr(new vi));let a=t.toneMapping;t.toneMapping=mo;let i=this._auxDebugQuad;i.material.texture=r.auxTarget,i.material.showNormal=e==="normal",t.setRenderTarget(null),i.render(t),t.toneMapping=a}dispose(){this._pathTracer.dispose(),this._bvhData.dispose(),this._lightsInfo.dispose(),this._shadingModel.dispose(),this._environmentCache.dispose(),this._backgroundCache.dispose(),this._lowResTarget.dispose(),this._inputTarget?.dispose(),this._blitQuad.dispose(),this._blitQuad.material.dispose(),this._atlasDebugQuad?.dispose(),this._atlasDebugQuad?.material.dispose(),this._sampleDensityQuad?.dispose(),this._sampleDensityQuad?.material.dispose(),this._auxDebugQuad?.dispose(),this._auxDebugQuad?.material.dispose(),this._debugBoundsQuad!==void 0&&(this._debugBoundsQuad.dispose(),this._debugBoundsQuad.material.dispose()),this._timer.dispose(),this._renderWatchdog.dispose()}getRenderTime(){return this._renderTime}};import{BackSide as o0,MeshBasicNodeMaterial as n0,Vector3 as du}from"three/webgpu";import{Fn as l0,uniform as yo,vec4 as hu,positionWorld as c0,positionView as u0,cameraPosition as fu,cameraNear as d0,cameraFar as h0,modelWorldMatrixInverse as mu,viewportDepthTexture as f0,perspectiveDepthToViewZ as m0,screenUV as p0}from"three/tsl";var pu=class extends n0{static get type(){return"FogVolumeNodeMaterial"}constructor(e){super(),this.isFogVolumeMaterial=!0,this.density=.015,this.scatterAnisotropy=0,this.side=o0,this.transparent=!0,this.depthTest=!1,this.depthWrite=!1;let t=yo(0).onObjectUpdate(({material:i})=>i.density),r=yo(new du).onObjectUpdate(({object:i})=>gu(i).min),a=yo(new du).onObjectUpdate(({object:i})=>gu(i).max);this.opacityNode=l0(()=>{let i=c0.sub(fu),s=mu.mul(hu(fu,1)).xyz,n=mu.mul(hu(i.normalize(),0)).xyz,o=r.sub(s).div(n),u=a.sub(s).div(n),c=o.min(u),d=o.max(u),h=c.x.max(c.y).max(c.z).max(0),m=m0(f0(p0),d0,h0),f=i.length().mul(m.div(u0.z));return d.x.min(d.y).min(d.z).min(f).sub(h).max(0).mul(t).negate().exp().oneMinus()})(),this.setValues(e)}};function gu(l){let{geometry:e}=l;return e.boundingBox===null&&e.computeBoundingBox(),e.boundingBox}import{EventDispatcher as v0,ExternalTexture as y0}from"three/webgpu";import{textureStore as bo,globalId as g0}from"three/tsl";import{wgslTagFn as x0}from"three-mesh-bvh/webgpu";var Bi=class extends v{constructor(){let e={auxTarget:bo(te()).toReadOnly(),albedoTarget:bo(it()).toWriteOnly(),normalTarget:bo(it()).toWriteOnly(),globalId:g0},t=x0`
			fn compute( globalId: vec3u ) -> void {

				let dims = textureDimensions( ${e.auxTarget} );
				if ( globalId.x >= dims.x || globalId.y >= dims.y ) {

					return;

				}

				var packed: vec3u;
				for ( var layer = 0u; layer < ${L}u; layer ++ ) {

					packed[ layer ] = textureLoad( ${e.auxTarget}, globalId.xy, layer ).r;

				}

				textureStore( ${e.albedoTarget}, globalId.xy, vec4f( ${zt}( packed ), 1.0 ) );
				textureStore( ${e.normalTarget}, globalId.xy, vec4f( ${Ht}( packed ), 1.0 ) );

			}
		`;super(t(e)),this.defineUniformAccessors(e)}};var xu=class extends v0{get texture(){return this._texture}get complete(){return this._complete}get running(){return this._running}constructor(e={}){super();let{initUNetFromURL:t,auxWeightsUrl:r,colorWeightsUrl:a,useAuxiliaryBuffers:i=!0,maxTileSize:s=null,dynamicTile:n=null}=e;if(!t)throw new Error('OIDNDenoiser: "initUNetFromURL" from "oidn-webgpu" must be provided.');this.initUNetFromURL=t,this.auxWeightsUrl=r,this.colorWeightsUrl=a,this.useAuxiliaryBuffers=i,this.maxTileSize=s,this.dynamicTile=n,this.renderer=null,this._texture=null,this._running=!1,this._complete=!1,this._abort=null,this._requestId=0,this._failed=!1,this._unets={aux:null,color:null},this._resultPipeline=null,this._rawTexture=null,this._unpackAuxKernel=new Bi().setWorkgroupSize(8,8,1),this._albedoTarget=it("Denoiser Albedo"),this._normalTarget=it("Denoiser Normal")}init(e){this.renderer=e}update(e,t=null){if(this._complete||this._running||this._failed)return this._texture;let r=null,a=null;return this.useAuxiliaryBuffers&&t&&(this._unpackAux(t),r=this._albedoTarget,a=this._normalTarget),this.denoise(e,r,a).catch(i=>{this._failed=!0,this.dispatchEvent({type:"error",error:i})}),this._texture}async denoise(e,t=null,r=null){if(this._complete||this._running)return;this._running=!0;let a=!!(t&&r),i=++this._requestId,s;try{s=await this._initUNet(a)}catch(h){throw this._running=!1,h}if(i!==this._requestId||!this._running)return;let{renderer:n}=this,o=n.backend;n.initTexture(e);let{width:u,height:c}=e,d={color:{data:o.get(e).texture,width:u,height:c},scheduling:"animation-frame",progress:(h,m,f,p,g)=>{this._copyOutputToTexture(h,u,c),this.dispatchEvent({type:"progress",progress:(p+1)/g})},done:h=>{this._running=!1,this._complete=!0,this._abort=null,this._disposeAuxImages()}};a&&(n.initTexture(t),n.initTexture(r),d.albedo={data:o.get(t).texture,width:u,height:c},d.normal={data:o.get(r).texture,width:u,height:c}),this._abort=s.tileExecute(d)}reset(){this._abort?.(),this._abort=null,this._texture?.dispose(),this._texture=null,this._rawTexture?.destroy(),this._rawTexture=null,this._disposeAuxImages(),this._running=!1,this._complete=!1,this._failed=!1}dispose(){this.reset(),this._unpackAuxKernel.dispose();for(let e in this._unets)this._unets[e]?.then(t=>t.dispose()),this._unets[e]=null}_unpackAux(e){let{renderer:t,_unpackAuxKernel:r,_albedoTarget:a,_normalTarget:i}=this,{width:s,height:n}=e.image;a.setSize(s,n),i.setSize(s,n),r.auxTarget=e,r.albedoTarget=a,r.normalTarget=i,t.compute(r.kernel,r.getDispatchSize(s,n))}_disposeAuxImages(){this._albedoTarget.dispose(),this._normalTarget.dispose()}_initUNet(e){let t=e?"aux":"color";return this._unets[t]||(this._unets[t]=(async()=>{let r=this.renderer.backend.device,a=e?this.auxWeightsUrl:this.colorWeightsUrl;if(!a)throw new Error(`OIDNDenoiser: no ${e?"auxWeightsUrl":"colorWeightsUrl"} was provided.`);let i={aux:e,hdr:!0};return this.maxTileSize!==null&&(i.maxTileSize=this.maxTileSize),this.dynamicTile!==null&&(i.dynamicTile=this.dynamicTile),this.initUNetFromURL(a,{device:r},i)})()),this._unets[t]}_copyOutputToTexture(e,t,r){let a=this.renderer.backend.device;if(!this._resultPipeline){let o=a.createShaderModule({code:`
					@group( 0 ) @binding( 0 ) var<storage, read> src : array<vec4f>;
					@group( 0 ) @binding( 1 ) var dst : texture_storage_2d<rgba16float, write>;

					@compute @workgroup_size( 8, 8 )
					fn main( @builtin( global_invocation_id ) gid : vec3u ) {

						let dims = textureDimensions( dst );
						if ( gid.x >= dims.x || gid.y >= dims.y ) {

							return;

						}

						textureStore( dst, gid.xy, src[ gid.y * dims.x + gid.x ] );

					}
				`});this._resultPipeline=a.createComputePipeline({layout:"auto",compute:{module:o,entryPoint:"main"}})}(!this._rawTexture||this._rawTexture.width!==t||this._rawTexture.height!==r)&&(this._rawTexture?.destroy(),this._rawTexture=a.createTexture({size:[t,r],format:"rgba16float",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this._texture?.dispose(),this._texture=new y0(this._rawTexture),this._texture.image={width:t,height:r});let i=a.createBindGroup({layout:this._resultPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:e.data}},{binding:1,resource:this._rawTexture.createView()}]}),s=a.createCommandEncoder(),n=s.beginComputePass();n.setPipeline(this._resultPipeline),n.setBindGroup(0,i),n.dispatchWorkgroups(Math.ceil(t/8),Math.ceil(r/8)),n.end(),a.queue.submit([s.finish()])}};var vu=class{get texture(){return this._texture}constructor(e={}){let{Upscaler:t,sharpness:r=1}=e;if(!t)throw new Error('FSRUpscaler: the "Upscaler" class from "@pmndrs/upscaler" must be provided.');this.Upscaler=t,this.sharpness=r,this.renderer=null,this._upscaler=null,this._texture=null}init(e){this.renderer=e,this._upscaler?.dispose(),this._upscaler=new this.Upscaler({renderer:e}),this._upscaler.init()}upscale(e,t,r,a){let{renderer:i,_upscaler:s}=this;return i.initTexture(e),(s.displayWidth!==r||s.displayHeight!==a||s.renderWidth!==e.width||s.renderHeight!==e.height)&&s.configure({displayWidth:r,displayHeight:a,renderWidth:e.width,renderHeight:e.height,path:"spatial"}),s.settings.sharpness=this.sharpness,s.dispatch({color:e},t),this._texture=s.outputTexture,this._texture}dispose(){this._upscaler?.dispose(),this._upscaler=null,this._texture=null}};import{Matrix4 as S0,Vector3 as T0}from"three";import{uniform as w0,PI as yu}from"three/tsl";import{wgslTagFn as I0,rayStruct as _0}from"three-mesh-bvh/webgpu";import{Camera as b0}from"three";var Cr=class extends b0{constructor(){super(),this.isEquirectCamera=!0}};var bu=new T0;Cr.prototype.getCameraRayFn=function(){let e=w0(new S0);return{fn:I0`
		fn getCameraRay( pixel: vec2u, sample: vec2f, resolution: vec2f, ray: ptr<function, ${_0}> ) -> bool {

			// screen uv to spherical direction, matching three.js' equirect orientation
			let uv = ( vec2f( pixel ) + sample ) / resolution;
			let theta = ( uv.x - 0.5 ) * 2.0 * ${yu};
			let phi = ( 1.0 - uv.y ) * ${yu};
			let sinPhi = sin( phi );
			let direction = vec3f( sinPhi * cos( theta ), cos( phi ), sinPhi * sin( theta ) );

			// equirect ignores the projection - orient by the camera world matrix and place the origin.
			// there is no projection far plane, so the trace distance is unbounded
			ray.origin = ( ${e} * vec4f( 0.0, 0.0, 0.0, 1.0 ) ).xyz;
			ray.direction = ( ${e} * vec4f( direction, 0.0 ) ).xyz;
			ray.maxDist = 0.0;
			return true;

		}
	`,update:()=>(e.value.copy(this.matrixWorld),!1),getRayOriginBounds:(i,s)=>(s.copy(this.matrixWorld),i.set(bu.set(0,0,0),bu))}};import{Matrix4 as Su,WebGPUCoordinateSystem as R0}from"three";import{uniform as tt,PI as Tu}from"three/tsl";import{wgslTagFn as Ot,rayStruct as D0,ndcToCameraRay as F0}from"three-mesh-bvh/webgpu";import{PerspectiveCamera as $0}from"three";var Mr=class extends $0{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}};var C0=Ot`
	fn sampleCircle( uv: vec2f ) -> vec2f {

		let angle = 2.0 * ${Tu} * uv.x;
		let radius = sqrt( uv.y );
		return vec2f( cos( angle ), sin( angle ) ) * radius;

	}
`,M0=Ot`
	fn sampleTriangle( a: vec2f, b: vec2f, c: vec2f, rIn: vec2f ) -> vec2f {

		let e1 = a - b;
		let e2 = c - b;

		var r = rIn;
		if ( r.x + r.y > 1.0 ) {

			r = vec2f( 1.0 ) - r;

		}

		return e1 * r.x + e2 * r.y;

	}
`,N0=Ot`
	fn sampleRegularPolygon( sidesIn: i32, uvw: vec3f ) -> vec2f {

		let sides = max( sidesIn, 3 );
		let anglePerSegment = 2.0 * ${Tu} / f32( sides );
		let segment = floor( f32( sides ) * uvw.x );

		let angle1 = anglePerSegment * segment;
		let angle2 = angle1 + anglePerSegment;
		let a = vec2f( sin( angle1 ), cos( angle1 ) );
		let b = vec2f( 0.0, 0.0 );
		let c = vec2f( sin( angle2 ), cos( angle2 ) );

		return ${M0}( a, b, c, uvw.yz );

	}
`,A0=Ot`
	fn sampleAperture( blades: i32, uvw: vec3f ) -> vec2f {

		if ( blades == 0 ) {

			return ${C0}( uvw.xy );

		} else {

			return ${N0}( blades, uvw );

		}

	}
`,P0=Ot`
	fn rotateVector( v: vec2f, t: f32 ) -> vec2f {

		let vc = cos( t );
		let vs = sin( t );
		return vec2f( v.x * vc - v.y * vs, v.x * vs + v.y * vc );

	}
`;Mr.prototype.getCameraRayFn=function(){let e=tt(new Su),t=tt(new Su),r=tt(0),a=tt(0),i=tt(0,"int"),s=tt(0),n=tt(1);return{fn:Ot`
		fn getCameraRay( pixel: vec2u, sample: vec2f, resolution: vec2f, ray: ptr<function, ${D0}> ) -> bool {

			// base ray
			let uv = ( vec2f( pixel ) + sample ) / resolution;
			let ndc = uv * 2.0 - vec2f( 1.0 );
			*ray = ${F0}( ndc, ${e}, ${t} );

			// camera state
			let forward = normalize( ( ${e} * vec4f( 0.0, 0.0, - 1.0, 0.0 ) ).xyz );
			let cameraOrigin = ( ${e} * vec4f( 0.0, 0.0, 0.0, 1.0 ) ).xyz;

			// depth of field
			// measure focus distance from the camera origin along the optical axis so the focal
			// surface is a flat plane perpendicular to the camera forward vector rather than a sphere
			let focalPoint = cameraOrigin + ray.direction * ( ${r} / dot( ray.direction, forward ) );
			let nearDistance = dot( ray.origin - cameraOrigin, forward );

			// sample the aperture shape
			let shapeUVW = ${Yo}( ${Xo} );
			var apertureSample = ${A0}( ${i}, shapeUVW );
			apertureSample *= ${a} * 0.5 * 1e-3;

			// rotate + squash the sample for anamorphic apertures
			apertureSample =
				${P0}( apertureSample, ${s} )
				* vec2f( ${n}, 1.0 / ${n} );

			// aim from the aperture through the focal point, starting on the near plane like the base ray
			ray.origin = cameraOrigin + ( ${e} * vec4f( apertureSample, 0.0, 0.0 ) ).xyz;
			ray.direction = normalize( focalPoint - ray.origin );
			ray.origin += ray.direction * ( nearDistance / dot( ray.direction, forward ) );

			return true;

		}
	`,update:()=>(this.coordinateSystem=R0,this.updateMatrixWorld(),this.updateProjectionMatrix(),e.value.copy(this.matrixWorld),t.value.copy(this.projectionMatrixInverse),r.value=this.focusDistance,a.value=this.bokehSize,i.value=this.apertureBlades,s.value=this.apertureRotation,n.value=this.anamorphicRatio,!1),getRayOriginBounds:(d,h)=>{let m=this.bokehSize*.5*.001*Math.max(this.anamorphicRatio,1/this.anamorphicRatio);return h.copy(this.matrixWorld),kt(this,d).expandByScalar(m)}}};import{ArrayCamera as E0,Matrix4 as Oi,Vector4 as L0,WebGPUCoordinateSystem as k0}from"three";import{uniformArray as So,int as B0}from"three/tsl";import{ndcToCameraRay as O0,rayStruct as z0,wgslTagFn as H0}from"three-mesh-bvh/webgpu";var wu=new Oi,Iu=new Oi;E0.prototype.getCameraRayFn=function(){let e={fn:null,update:null,getRayOriginBounds:null},t=B0(0),r=So([],"mat4"),a=So([],"mat4"),i=So([],"vec4");return e.fn=H0`
		fn getCameraRay( pixel: vec2u, sample: vec2f, resolution: vec2f, ray: ptr<function, ${z0}> ) -> bool {

			let point = vec2f( pixel ) + sample;

			for ( var i = 0u; i < ${t}u; i ++ ) {

				let viewport = ${i}[ i ];
				let viewportMax = viewport.xy + viewport.zw;
				if ( all( point >= viewport.xy ) && all( point < viewportMax ) ) {

					let cameraUv = ( point - viewport.xy ) / viewport.zw;
					let ndc = cameraUv * 2.0 - vec2f( 1.0 );
					*ray = ${O0}( ndc, ${r}[ i ], ${a}[ i ] );
					return true;

				}

			}

			return false;

		}
	`,e.update=()=>{let{cameras:s}=this,n=t.value!==s.length;for(t.value=s.length;i.array.length<s.length;)i.array.push(new L0),r.array.push(new Oi),a.array.push(new Oi);r.array.length=s.length,a.array.length=s.length,i.array.length=s.length;for(let o=0;o<s.length;o++){let u=s[o],c=u.viewport;u.coordinateSystem=k0,u.updateMatrixWorld(),u.updateProjectionMatrix(),r.array[o].copy(u.matrixWorld),a.array[o].copy(u.projectionMatrixInverse),i.array[o].copy(c)}return n},e.getRayOriginBounds=(s,n)=>{n.copy(this.matrixWorld),wu.copy(this.matrixWorld).invert();for(let o of this.cameras)Iu.multiplyMatrices(wu,o.matrixWorld),kt(o,s,Iu);return s},e};export{hc as BlurredEnvMapGenerator,Cr as EquirectCamera,vu as FSRUpscaler,pu as FogVolumeNodeMaterial,xu as OIDNDenoiser,Mr as PhysicalCamera,xy as RANDOM_BLUE_DITHER,gy as RANDOM_PCG,Kn as RANDOM_SOBOL,Br as RenderToScreenNodeMaterial,wt as SAMPLE_ACTIVE_FLAG,j as SAMPLE_COUNT_MASK,Ne as SAMPLE_DISPATCHED_FLAG,Fa as TRANSMISSIVE_BACKGROUND_ENVIRONMENT,Tt as TRANSMISSIVE_BACKGROUND_OVERLAY,Ca as TRANSMISSIVE_BACKGROUND_TRANSPARENT,cu as WebGPUPathTracer,qs as equirectUvToDirection};
