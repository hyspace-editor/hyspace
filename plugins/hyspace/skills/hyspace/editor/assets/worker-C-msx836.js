let e=()=>({emit(e,...t){for(let n=this.events[e]||[],r=0,i=n.length;r<i;r++)n[r](...t)},events:{},on(e,t){return(this.events[e]||=[]).push(t),()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}});var t=class extends AggregateError{committed=!0;constructor(e){super(e,`Committed graph event delivery failed`),this.name=`CommittedGraphEventError`}},n=class{delegate=e();buffers=[];get events(){return this.delegate.events}set events(e){this.delegate.events=e}on(e,t){return this.delegate.on(e,t)}emit(e,...t){let n=this.buffers.at(-1);n?n.push(()=>this.delegate.emit(e,...t)):this.delegate.emit(e,...t)}batch(e){let n=[];this.buffers.push(n);let r;try{r=e()}catch(e){throw this.buffers.pop(),e}this.buffers.pop();let i=this.buffers.at(-1);if(i)for(let e of n)i.push(e);else{let e=[];for(let t of n)try{t()}catch(t){e.push(t)}if(e.length)throw new t(e)}return r}};function r(e){if(!Number.isInteger(e)||e<=0)throw RangeError(`length must be a positive integer`);let t=4294967296,n=t-t%e,r=/* @__PURE__ */ new Uint32Array(1);do crypto.getRandomValues(r);while(r[0]>=n);return r[0]%e}function i(){return 2+r(0x7ffffffe)}let a=i(),o=1;function s(){return`${a}:${o++}`}const c=[`add`,`subtract`,`multiply`,`divide`,`negate`,`equal`,`notEqual`,`less`,`lessOrEqual`,`greater`,`greaterOrEqual`,`and`,`or`,`not`,`text`,`truthy`,`if`],l=[`ALL_SCOPES`,`TEXT_CONTENT`,`CORNER_RADIUS`,`WIDTH_HEIGHT`,`GAP`,`ALL_FILLS`,`FRAME_FILL`,`SHAPE_FILL`,`TEXT_FILL`,`STROKE`,`STROKE_FLOAT`,`EFFECT_FLOAT`,`EFFECT_COLOR`,`OPACITY`,`FONT_STYLE`,`FONT_FAMILY`,`FONT_SIZE`,`LINE_HEIGHT`,`LETTER_SPACING`,`PARAGRAPH_SPACING`,`PARAGRAPH_INDENT`,`FONT_VARIATIONS`,`TRANSFORM`],u=[`WEB`,`ANDROID`,`iOS`],d=[`none`,`px`,`rem`,`%`,`ms`,`s`,`deg`],f=/^[A-Za-z_][\w-]*$/,p=/* @__PURE__ */ new Set(/* @__PURE__ */ `opacity.width.height.minWidth.maxWidth.minHeight.maxHeight.x.y.rotation.cornerRadius.topLeftRadius.topRightRadius.bottomLeftRadius.bottomRightRadius.strokeWeight.borderTopWeight.borderBottomWeight.borderLeftWeight.borderRightWeight.fontSize.letterSpacing.lineHeight.paddingLeft.paddingRight.paddingTop.paddingBottom.itemSpacing.counterAxisSpacing.gridRowGap.gridColumnGap`.split(`.`));function m(e){return p.has(e)}const h=/* @__PURE__ */ new Set([`text`,`fontFamily`]),g=[`STRING`,`FLOAT`],_=/* @__PURE__ */ new Set([`visible`]),v=[`BOOLEAN`,`STRING`],y=/^(fills|strokes)\/(\d+)\/color$/;function b(e){if(!e.endsWith(`/color`))return null;let t=y.exec(e);return t?{list:t[1]===`fills`?`fills`:`strokes`,index:Number(t[2])}:null}const x=[`color`,`radius`,`spread`,`offsetX`,`offsetY`],ee=/^effects\/(\d+)\/(color|radius|spread|offsetX|offsetY)$/,S=[`radius`];function C(e,t){return`effects/${e}/${t}`}function w(e){if(!e.startsWith(`effects/`))return null;let t=ee.exec(e);return t?{index:Number(t[1]),property:t[2]}:null}function T(e){return e===`DROP_SHADOW`||e===`INNER_SHADOW`?x:S}function te(e){return e===`color`?`COLOR`:`FLOAT`}function E(e){return Object.getOwnPropertySymbols(e).filter(t=>Object.prototype.propertyIsEnumerable.call(e,t))}function ne(e){return e==null?e===void 0?`[object Undefined]`:`[object Null]`:Object.prototype.toString.call(e)}const re=`[object Object]`,ie=typeof globalThis==`object`&&globalThis||typeof window==`object`&&window||typeof self==`object`&&self||typeof global==`object`&&global||(function(){return this})();function ae(e){return ie.Buffer!==void 0&&ie.Buffer.isBuffer(e)}function D(e){if(!e||typeof e!=`object`)return!1;let t=Object.getPrototypeOf(e);return t!==null&&t!==Object.prototype&&Object.getPrototypeOf(t)!==null?!1:Object.prototype.toString.call(e)===`[object Object]`}function oe(e){let t={},n=Object.keys(e);for(let r=0;r<n.length;r++){let i=n[r],a=e[i];t[a]=i}return t}function O(e,t){let n={},r=Object.keys(e);for(let i=0;i<r.length;i++){let a=r[i];n[a]=t(e[a],a,e)}return n}function se(e,t){let n={...e};for(let e=0;e<t.length;e++){let r=t[e];delete n[r]}return n}function ce(e,t){let n={},r=Object.keys(e);for(let i=0;i<r.length;i++){let a=r[i],o=a,s=e[o];t(s,a)||(n[o]=s)}return n}function le(e,t){let n={};for(let r=0;r<t.length;r++){let i=t[r];Object.hasOwn(e,i)&&(n[i]=e[i])}return n}function ue(e,t){let n={},r=Object.keys(e);for(let i=0;i<r.length;i++){let a=r[i],o=a,s=e[o];t(s,a)&&(n[o]=s)}return n}function de(e,t){let n=w(t),r=n&&e.effects.at(n.index);return!r||T(r.type).includes(n.property)}function k(e,t,n){let r=e[t].length,i=Object.keys(e.boundVariables).filter(n=>{if(n===t)return!0;if(!n.startsWith(`${t}/`))return!1;let i=Number.parseInt(n.split(`/`)[1]??``,10);return Number.isNaN(i)||i<0||i>=r?!0:t===`effects`&&!de(e,n)});i.length!==0&&(e.boundVariables=se(e.boundVariables,i),n.boundVariables={...e.boundVariables})}const fe=()=>[1,0,0,0,1,0,0,0,1],pe=(e,t)=>[e[0]*t[0]+e[1]*t[3]+e[2]*t[6],e[0]*t[1]+e[1]*t[4]+e[2]*t[7],e[0]*t[2]+e[1]*t[5]+e[2]*t[8],e[3]*t[0]+e[4]*t[3]+e[5]*t[6],e[3]*t[1]+e[4]*t[4]+e[5]*t[7],e[3]*t[2]+e[4]*t[5]+e[5]*t[8],e[6]*t[0]+e[7]*t[3]+e[8]*t[6],e[6]*t[1]+e[7]*t[4]+e[8]*t[7],e[6]*t[2]+e[7]*t[5]+e[8]*t[8]],me=(...e)=>{if(e.length===0)return fe();let t=e[0].slice();for(let n=1;n<e.length;n++)t=pe(t,e[n]);return t},he=(e,t)=>[1,0,e,0,1,t,0,0,1],ge=(e,t=0,n=0)=>{let r=Math.sin(e),i=Math.cos(e);return[i,-r,r*n+(1-i)*t,r,i,-r*t+(1-i)*n,0,0,1]},_e=(e,t,n=0,r=0)=>[e,0,n-e*n,0,t,r-t*r,0,0,1],ve=e=>{let t=e[0]*e[4]*e[8]+e[1]*e[5]*e[6]+e[2]*e[3]*e[7]-e[2]*e[4]*e[6]-e[1]*e[3]*e[8]-e[0]*e[5]*e[7];return t?[(e[4]*e[8]-e[5]*e[7])/t,(e[2]*e[7]-e[1]*e[8])/t,(e[1]*e[5]-e[2]*e[4])/t,(e[5]*e[6]-e[3]*e[8])/t,(e[0]*e[8]-e[2]*e[6])/t,(e[2]*e[3]-e[0]*e[5])/t,(e[3]*e[7]-e[4]*e[6])/t,(e[1]*e[6]-e[0]*e[7])/t,(e[0]*e[4]-e[1]*e[3])/t]:null},ye=(e,t)=>{if(t.length%2)throw Error(`mapPoints requires even length [x,y,...].`);let n=t.slice();for(let t=0;t<n.length;t+=2){let r=n[t],i=n[t+1],a=e[6]*r+e[7]*i+e[8],o=e[0]*r+e[1]*i+e[2],s=e[3]*r+e[4]*i+e[5];n[t]=o/a,n[t+1]=s/a}return n},A={identity:fe,multiply:me,translated:he,rotated:ge,scaled:_e,invert:ve,mapPoints:ye,mapPoint:(e,t)=>{let n=ye(e,[t.x,t.y]);return{x:n[0],y:n[1]}},fromAffine:e=>[e.m00,e.m01,e.m02,e.m10,e.m11,e.m12,0,0,1]},be={r:0,g:0,b:0,a:1},xe={r:0,g:0,b:0,a:0},Se={refraction:0,depth:1,lightAngle:0,lightIntensity:0,dispersion:0},Ce={noiseType:`MONOTONE`,noiseSize:{x:1,y:1},density:0},we={noiseSize:{x:1,y:1},clipToShape:!0},Te=`boundVariables/`;function Ee(e){return`${Te}${e}`}function De(e){return e.startsWith(Te)?e.slice(15):null}function Oe(){return{self:/* @__PURE__ */ new Map,descendants:/* @__PURE__ */ new Map}}function ke(e){return{self:new Map([...e.self].map(([e,t])=>[e,structuredClone(t)])),descendants:new Map([...e.descendants].map(([e,t])=>[e,new Map([...t].map(([e,t])=>[e,structuredClone(t)]))]))}}const Ae=`componentPropertyAssignments/`;function je(e){return`${Ae}${e}`}function Me(e){return e.startsWith(Ae)?e.slice(29):void 0}const Ne=`variableModes/`;function Pe(e){return`${Ne}${e}`}function Fe(e){return e.startsWith(Ne)?e.slice(14):void 0}function Ie(e,t){let n=(e,n)=>typeof n==`string`?e===`componentId`||e===`sourceComponentId`?t.node(n):De(e)===null?n:t.variable(n):structuredClone(n),r=e=>{let n=Me(e);if(n!==void 0&&t.property){let e=t.property(n);return e===void 0?void 0:je(e)}let r=Fe(e);if(r===void 0||!t.collection)return e;let i=t.collection(r);return i===void 0?void 0:Pe(i)},i=e=>new Map([...e].flatMap(([e,t])=>{let i=r(e);return i===void 0?[]:[[i,n(e,t)]]})),a=/* @__PURE__ */ new Map;for(let[n,r]of e.descendants){let e=t.node(n);if(a.has(e))throw Error(`Duplicate remapped override target ${e}`);a.set(e,i(r))}return{self:i(e.self),descendants:a}}function Le(e,t,n,r){return n===t?e.self.get(r):e.descendants.get(n)?.get(r)}function Re(e,t,n){let r=Le(e,t,n.id,`sourceComponentId`);return typeof r==`string`?r:n.componentId??void 0}function ze(e,t,n,r){return(n===t?e.self:e.descendants.get(n))?.has(r)??!1}function j(e,t,n,r,i=!0){if(n===t){e.self.set(r,i);return}let a=e.descendants.get(n)??/* @__PURE__ */ new Map;a.set(r,i),e.descendants.set(n,a)}function Be(e){e.self.clear(),e.descendants.clear()}function Ve(e,t){for(let[n,r]of e.self)t(``,n,r);for(let[n,r]of e.descendants)for(let[e,i]of r)t(n,e,i)}const He={value:0,unit:`PERCENT`};function Ue(e,t){return e.unit===`PIXELS`?e.value:e.value/100*t}function We(e,t){return e?Ue(e,t):null}function Ge(e){return{value:e,unit:`PIXELS`}}function Ke(e){return{value:e,unit:`PERCENT`}}function qe(e,t){return e.unit===`PIXELS`?Ge(e.value*t):e}function Je(){return{format:null,id:null,orderKey:null,editedFields:[],fig:{rawSize:null,rawTransform:null,rawNodeFields:{},layout:null,symbolOverrides:[],componentPropAssignments:[],derivedSymbolData:[],derivedSymbolDataLayoutVersion:null,uniformScaleFactor:null}}}function Ye(e){return e===`LINE`||e===`VECTOR`?`CENTER`:e===`TEXT`?`OUTSIDE`:`INSIDE`}function M(e){return e??[]}function Xe(e){return e??{}}function Ze(e){return e===`TEXT`?[{type:`SOLID`,color:be,opacity:1,visible:!0}]:[]}function Qe(e,t,n={}){return{id:e(),type:t,name:t.charAt(0)+t.slice(1).toLowerCase(),parentId:null,childIds:M(n.childIds),x:0,y:0,width:100,height:100,rotation:0,source:n.source??Je(),derivedLayout:null,fills:n.fills??Ze(t),strokes:M(n.strokes),effects:M(n.effects),layoutGrids:M(n.layoutGrids),guides:M(n.guides),fillStyleId:null,strokeStyleId:null,textStyleId:null,effectStyleId:null,gridStyleId:null,sharedStyleType:null,opacity:1,cornerRadius:0,topLeftRadius:0,topRightRadius:0,bottomRightRadius:0,bottomLeftRadius:0,independentCorners:!1,cornerSmoothing:0,visible:!0,locked:!1,clipsContent:!1,text:``,fontSize:14,fontFamily:`Inter`,fontWeight:400,italic:!1,fontStyle:null,textAlignHorizontal:`LEFT`,textDirection:`AUTO`,textLanguage:null,leadingTrim:`NONE`,lineHeight:null,letterSpacing:He,layoutMode:`NONE`,layoutDirection:`AUTO`,layoutWrap:`NO_WRAP`,primaryAxisAlign:`MIN`,counterAxisAlign:`MIN`,primaryAxisSizing:`FIXED`,counterAxisSizing:`FIXED`,itemSpacing:0,counterAxisSpacing:0,paddingTop:0,paddingRight:0,paddingBottom:0,paddingLeft:0,blendMode:`PASS_THROUGH`,layoutPositioning:`AUTO`,layoutGrow:0,layoutAlignSelf:`AUTO`,vectorNetwork:null,handleMirroring:`NONE`,fillGeometry:M(n.fillGeometry),strokeGeometry:M(n.strokeGeometry),arcData:null,textAlignVertical:`TOP`,textAutoResize:`NONE`,textCase:`ORIGINAL`,textDecoration:`NONE`,textDecorationStyle:`SOLID`,textDecorationThickness:null,textDecorationFills:M(n.textDecorationFills),textDecorationSkipInk:!0,textUnderlineOffset:null,maxLines:null,textParagraphs:M(n.textParagraphs),listSpacing:0,paragraphSpacing:0,paragraphIndent:0,hangingList:!1,styleRuns:M(n.styleRuns),fontVariations:M(n.fontVariations),opticalSizeFromFontSize:!0,fontFeatures:M(n.fontFeatures),horizontalConstraint:`MIN`,verticalConstraint:`MIN`,strokeCap:`NONE`,strokeJoin:`MITER`,dashPattern:M(n.dashPattern),borderTopWeight:0,borderRightWeight:0,borderBottomWeight:0,borderLeftWeight:0,independentStrokeWeights:!1,strokeWeight:1,strokeAlign:Ye(t),strokeMiterLimit:4,minWidth:null,maxWidth:null,minHeight:null,maxHeight:null,targetAspectRatio:null,connectorStart:null,connectorEnd:null,connectorLineType:`ELBOWED`,connectorStartCap:`ROUND`,connectorEndCap:`ARROW_LINES`,connectorControlPoints:M(n.connectorControlPoints),connectorCurveHandles:null,connectorLabelPosition:null,isMask:!1,maskType:`ALPHA`,maskIsOutline:!1,gridTemplateColumns:M(n.gridTemplateColumns),gridTemplateRows:M(n.gridTemplateRows),gridColumnGap:0,gridRowGap:0,gridPosition:null,counterAxisAlignContent:`AUTO`,itemReverseZIndex:!1,strokesIncludedInLayout:!1,expanded:!0,textTruncation:`DISABLED`,autoRename:!0,pointCount:5,starInnerRadius:(3-Math.sqrt(5))/2,shapeWithTextType:`SQUARE`,shapeUserHeight:0,shapeTruncates:!1,componentId:null,instanceOverrides:n.instanceOverrides??Oe(),componentPropertyDefinitions:M(n.componentPropertyDefinitions),componentPropertyReferences:M(n.componentPropertyReferences),componentPropertyAssignments:Xe(n.componentPropertyAssignments),componentPropertyValues:Xe(n.componentPropertyValues),componentKey:null,sourceLibraryKey:null,publishId:null,overrideKey:null,sharedSymbolVersion:null,publishedVersion:null,librarySource:null,libraryLayerId:null,isPublishable:!1,isSymbolPublishable:!1,isExposedInstance:!1,symbolDescription:``,symbolLinks:M(n.symbolLinks),variantPropSpecs:M(n.variantPropSpecs),boundVariables:Xe(n.boundVariables),variableBindingScales:Xe(n.variableBindingScales),variableAssignmentScales:Xe(n.variableAssignmentScales),componentScale:1,variableModes:Xe(n.variableModes),exportSettings:M(n.exportSettings),status:null,pluginData:M(n.pluginData),pluginRelaunchData:M(n.pluginRelaunchData),internalOnly:!1,flipX:!1,flipY:!1,textPicture:null,derivedTextGlyphs:null,derivedTextHeight:null,textPathData:null,textPathBox:null,booleanOperation:void 0,...n}}const $e=/* @__PURE__ */ new Set([`GROUP`,`BOOLEAN_OPERATION`]),et=/* @__PURE__ */ new Set([`FRAME`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`]);function tt(e){return e.clipsContent&&et.has(e.type)}const nt=/* @__PURE__ */ new Set([`CANVAS`,`FRAME`,`GROUP`,`BOOLEAN_OPERATION`,`SECTION`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`]);function rt(e,t){let n=[],r=e;for(;r&&(n.unshift(r),r.parentId);)r=t.getNode(r.parentId);let i=A.identity();for(let e of n){let t=ut(e);i=A.multiply(i,t)}return i}function it(e){if(e.length===0)return{x:0,y:0,width:0,height:0};let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a=0;a<e.length;a+=2)t=Math.min(t,e[a]),n=Math.min(n,e[a+1]),r=Math.max(r,e[a]),i=Math.max(i,e[a+1]);return{x:t,y:n,width:r-t,height:i-n}}function at(e){return[0,0,e.width,0,e.width,e.height,0,e.height]}function ot(e,t){return!e||e.id===t.rootId?A.identity():rt(e,t)}function st(e,t,n){let r=A.invert(ot(n.getNode(t),n))??A.identity();return it(e.flatMap(e=>A.mapPoints(A.multiply(r,rt(e,n)),at(e))))}function ct(e,t){let n=rt(e,t),r=A.mapPoints(n,[0,0]);return{x:r[0],y:r[1]}}function lt(e){return e.type===`LINE`?{x:0,y:0}:{x:e.width/2,y:e.height/2}}function ut(e,t=e){let n=A.translated(t.x,t.y);if((e.flipX||e.flipY)&&(n=A.multiply(n,A.scaled(e.flipX?-1:1,e.flipY?-1:1,e.width/2,e.height/2))),e.rotation){let t=lt(e);n=A.multiply(n,A.rotated(e.rotation*Math.PI/180,t.x,t.y))}return n}function dt(e,t,n){let r=A.invert(n);if(!r)return null;let i=A.multiply(r,t),[a,o,,s,c]=i,l=e.flipX?-1:1,u=a*c-o*s<0?-l:l,d=Math.atan2(u*s,l*a)*180/Math.PI;Math.abs(d)<1e-9&&(d=0);let f={rotation:d,flipX:l<0,flipY:u<0},p=ut({...e,...f},{x:0,y:0});return{...f,x:i[2]-p[2],y:i[5]-p[5]}}function ft(e){return e[0]===1&&e[1]===0&&e[3]===0&&e[4]===1}function pt(e,t,n,r,i){let a=1-i,o=a*a*a,s=3*a*a*i,c=3*a*i*i,l=i*i*i;return{x:o*e.x+s*t.x+c*n.x+l*r.x,y:o*e.y+s*t.y+c*n.y+l*r.y}}const mt=5/Math.sqrt(3),ht=8/3,gt=Math.PI/4,_t=Math.max(5,Math.hypot(5,mt),ht),vt=/* @__PURE__ */ new Set([`ARROW_LINES`,`ARROW_EQUILATERAL`,`TRIANGLE_FILLED`,`DIAMOND_FILLED`,`CIRCLE_FILLED`]);function yt(e){return e!==void 0&&vt.has(e)}function bt(e,t,n){let r=n?.vertices.some(e=>yt(e.strokeCap))??!1,i=0;for(let n of e??[])n.visible&&(r||yt(n.cap??t))&&(i=Math.max(i,_t*n.weight));return i}function xt(e,t){let n=Array.from({length:e.vertices.length},()=>0);for(let t of e.segments)n[t.start]++,n[t.end]++;let r=[];return e.segments.forEach((i,a)=>{for(let o of[`start`,`end`]){let s=e.vertices[i[o]];if(n[i[o]]!==1)continue;let c=s.strokeCap??t;yt(c)&&r.push({segment:a,side:o,cap:c})}}),r}function St(e,t){let n=[];for(let{segment:r,side:i,cap:a}of xt(e,t)){let t=e.segments[r],o=e.vertices[t[i]],s=i===`start`?t.tangentStart:t.tangentEnd,c,l;if(Math.abs(s.x)>.001||Math.abs(s.y)>.001)c=o.x+s.x,l=o.y+s.y;else{let n=e.vertices[i===`start`?t.end:t.start];c=n.x,l=n.y}let u=o.x-c,d=o.y-l;(u!==0||d!==0)&&n.push({x:o.x,y:o.y,angle:Math.atan2(d,u),cap:a})}return n}function Ct(e,t,n,r){let{dir:i,perp:a}=Tt(n),o=mt*r,s=e-5*r*i.x,c=t-5*r*i.y;return[{x:e,y:t},{x:s-o*a.x,y:c-o*a.y},{x:s+o*a.x,y:c+o*a.y}]}function wt(e,t,n,r){let i=4.5*r,a={x:e,y:t},o=n=>({from:a,to:{x:e+i*Math.cos(n),y:t+i*Math.sin(n)}});return[o(n+Math.PI-gt),o(n+Math.PI+gt)]}function Tt(e){let t={x:Math.cos(e),y:Math.sin(e)};return{dir:t,perp:{x:-t.y,y:t.x}}}function Et(e,t,n,r){let{dir:i,perp:a}=Tt(n),o={x:e-5*r*i.x,y:t-5*r*i.y},s=(e,t)=>({x:e.x+t*a.x,y:e.y+t*a.y}),c=mt*r;return[s(o,r/2),s({x:e,y:t},c),s({x:e,y:t},-c),s(o,-r/2)]}function Dt(e,t,n,r){let{dir:i,perp:a}=Tt(n),o=mt*r;return[{x:e+o*i.x,y:t+o*i.y},{x:e+o*a.x,y:t+o*a.y},{x:e-o*i.x,y:t-o*i.y},{x:e-o*a.x,y:t-o*a.y}]}function Ot(e){return ht*e}function kt(e,t,n,r,i=!1){let a=Math.hypot(e,t);if(a===0)return{start:{x:0,y:0},end:{x:0,y:0}};let o=e/a,s=t/a,c=r===void 0||r===`NONE`||r===`ARROW_EQUILATERAL`?0:(i?n:Math.min(n,a))/2,l={x:s*n/2,y:-o*n/2};return{start:{x:o*c+l.x,y:s*c+l.y},end:{x:e-o*c+l.x,y:t-s*c+l.y}}}function At(e){if(e.length===0)return[];let t=/* @__PURE__ */ new Map;for(let n=0;n<e.length;n++){let r=e[n],i=t.get(r.start)??[];i.push(n),t.set(r.start,i);let a=t.get(r.end)??[];a.push(n),t.set(r.end,a)}let n=/* @__PURE__ */ new Set,r=[],i=[...[...t.entries()].filter(([,e])=>e.length===1).map(([e])=>e),...e.map(e=>e.start)];for(let a of i){let i=a,o=[];for(;;){let r=t.get(i);if(!r)break;let a=r.find(e=>!n.has(e));if(a===void 0)break;n.add(a),o.push(a);let s=e[a];i=s.start===i?s.end:s.start}let s=o.length===1?e[o[0]].start:a;o.length>0&&r.push({start:s,segments:o})}return r}const jt=2*Math.PI;function Mt(e,t){return jt-Math.abs(t-e)<.001}function Nt(){return{minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0}}function Pt(e,t,n){e.minX=Math.min(e.minX,t),e.minY=Math.min(e.minY,n),e.maxX=Math.max(e.maxX,t),e.maxY=Math.max(e.maxY,n)}function Ft(e){return{x:e.minX,y:e.minY,width:e.maxX-e.minX,height:e.maxY-e.minY}}function It(e){return e.minX===1/0?{x:0,y:0,width:0,height:0}:Ft(e)}function Lt(e){let t=e.width/2,n=e.height/2,r=e.width/2,i=e.height/2,a=Math.max(3,e.pointCount),o=e.type===`STAR`,s=o?e.starInnerRadius:1,c=o?a*2:a,l=-Math.PI/2;return Array.from({length:c},(e,a)=>{let u=l+2*Math.PI*a/c,d=o&&a%2==1?s:1;return{x:t+r*d*Math.cos(u),y:n+i*d*Math.sin(u)}})}const Rt=/* @__PURE__ */ new Set([`FRAME`,`RECTANGLE`,`ROUNDED_RECTANGLE`,`COMPONENT`,`INSTANCE`,`SECTION`,`GROUP`]);function zt(e){return e.independentStrokeWeights===!0&&(!e.type||Rt.has(e.type))}function Bt(e){return[e.borderTopWeight,e.borderRightWeight,e.borderBottomWeight,e.borderLeftWeight]}function Vt(e,t){return zt(e)?Math.max(e.borderTopWeight??0,e.borderRightWeight??0,e.borderBottomWeight??0,e.borderLeftWeight??0):t.weight}const Ht={CLOSE:0,MOVE:1,LINE:2,QUAD:3,CUBIC:4};function Ut(e){return e===Ht.CLOSE?0:e===Ht.MOVE||e===Ht.LINE?1:e===Ht.QUAD?2:e===Ht.CUBIC?3:null}function Wt(e,t){let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=[],i=0;for(;i<e.length;){let a=e[i],o=Ut(a);if(o===null||i+1+o*8>e.length)return;i+=1,r.length=0;for(let e=0;e<o;e++)r.push(n.getFloat32(i+e*8,!0),n.getFloat32(i+e*8+4,!0));t(a,r,i),i+=o*8}}function Gt(e){let t=Nt();for(let n of e)Wt(n.commandsBlob,(e,n)=>{for(let e=0;e<n.length;e+=2)Pt(t,n[e],n[e+1])});return t.minX===1/0?null:It(t)}function Kt(e){let t={...e,color:{...e.color}};return e.gradientStops&&(t.gradientStops=e.gradientStops.map(dn)),e.gradientTransform&&(t.gradientTransform={...e.gradientTransform}),e.imageTransform&&(t.imageTransform={...e.imageTransform}),e.filters&&(t.filters={...e.filters}),e.patternSpacing&&(t.patternSpacing={...e.patternSpacing}),e.noiseSize&&(t.noiseSize={...e.noiseSize}),t}function qt(e){let t=Kt(e);return e.dashPattern&&(t.dashPattern=[...e.dashPattern]),t}function Jt(e){let t={...e,color:{...e.color},offset:{...e.offset}};return e.glass&&(t.glass={...e.glass}),e.noise&&(t.noise=structuredClone(e.noise)),e.texture&&(t.texture=structuredClone(e.texture)),e.progressive&&(t.progressive={startRadius:e.progressive.startRadius,startOffset:{...e.progressive.startOffset},endOffset:{...e.progressive.endOffset}}),t}function Yt(e){let t={...e,style:{...e.style,fills:e.style.fills?e.style.fills.map(Kt):void 0,textDecorationFills:e.style.textDecorationFills?e.style.textDecorationFills.map(Kt):void 0,fontVariations:e.style.fontVariations?e.style.fontVariations.map(e=>({...e})):void 0,fontFeatures:e.style.fontFeatures?e.style.fontFeatures.map(e=>({...e})):void 0}};return e.style.hyperlink&&(t.style.hyperlink={...e.style.hyperlink}),e.style.lineHeight&&(t.style.lineHeight={...e.style.lineHeight}),e.style.letterSpacing&&(t.style.letterSpacing={...e.style.letterSpacing}),e.style.boundVariables&&(t.style.boundVariables={...e.style.boundVariables}),t}const Xt=/* @__PURE__ */ new WeakMap;function Zt(e,t){return Xt.set(t,Xt.get(e)??e),t}function Qt(e){return e.map(Kt)}function $t(e){return e.map(qt)}function en(e){return e.map(Jt)}function tn(e){return e.map(e=>({...e,color:e.color?{...e.color}:void 0}))}function nn(e){return e.map(Yt)}function rn(e,t=e.loops.map(e=>[...e])){let n={windingRule:e.windingRule,loops:t};return e.fills&&(n.fills=Qt(e.fills)),e.fillStyleId&&(n.fillStyleId=e.fillStyleId),n}function an(e){return{vertices:e.vertices.map(e=>({...e})),segments:e.segments.map(e=>({...e,tangentStart:{...e.tangentStart},tangentEnd:{...e.tangentEnd}})),regions:e.regions.map(e=>rn(e))}}function on(e){return e.map(e=>({windingRule:e.windingRule,commandsBlob:e.commandsBlob.slice()}))}function sn(e,t,n,r,i,a=0,o=0){let s=e.slice(),c=new DataView(s.buffer,s.byteOffset,s.byteLength);return Wt(s,(e,s,l)=>{for(let e=0;e<s.length;e+=2){let u=s[e],d=s[e+1];c.setFloat32(l+e*4,t*u+n*d+a,!0),c.setFloat32(l+e*4+4,r*u+i*d+o,!0)}}),s}function cn(e,t,n,r,i,a=0,o=0){return e.map(e=>({windingRule:e.windingRule,commandsBlob:sn(e.commandsBlob,t,n,r,i,a,o)}))}function ln(e,t,n){return t===1&&n===1?on(e):cn(e,t,0,0,n)}function un(e,t){if(e!==void 0)return e.length>0?t(e):[]}function dn(e){return{color:{...e.color},position:e.position}}function fn(e){return e?.map(e=>({...e}))??[]}function pn(e){return e?.map(e=>({...e,variantOptions:e.variantOptions?[...e.variantOptions]:void 0,preferredValues:e.preferredValues?[...e.preferredValues]:void 0,slotSettings:e.slotSettings?{...e.slotSettings}:void 0}))??[]}function mn(e){return e?e.map(e=>({...e,commandsBlob:new Uint8Array(e.commandsBlob),...e.emojiCodePoints?{emojiCodePoints:[...e.emojiCodePoints]}:{}})):null}function hn(e){return{...e,position:{...e.position}}}function gn(e){return{startingAngle:e.startingAngle,endingAngle:e.endingAngle,innerRadius:e.innerRadius}}function _n(e){return{lineHeight:e.lineHeight&&{...e.lineHeight},letterSpacing:{...e.letterSpacing}}}function vn(e,t,n=`deep`){let{id:r,parentId:i,childIds:a,...o}=e;return n===`fig-import`?{...o,...t===null?{}:{componentId:t},source:Je(),boundVariables:{...e.boundVariables},variableBindingScales:{...e.variableBindingScales},variableAssignmentScales:{...e.variableAssignmentScales},variableModes:{...e.variableModes},instanceOverrides:ke(e.instanceOverrides),componentPropertyAssignments:{...e.componentPropertyAssignments},componentPropertyValues:{...e.componentPropertyValues}}:{...o,...t===null?{}:{componentId:t},boundVariables:{...e.boundVariables},variableBindingScales:{...e.variableBindingScales},variableAssignmentScales:{...e.variableAssignmentScales},variableModes:{...e.variableModes},instanceOverrides:ke(e.instanceOverrides),fills:un(e.fills,e=>Zt(e,Qt(e))),strokes:un(e.strokes,e=>Zt(e,$t(e))),effects:un(e.effects,e=>Zt(e,en(e))),layoutGrids:un(e.layoutGrids,tn),guides:un(e.guides,e=>e.map(e=>({...e}))),styleRuns:un(e.styleRuns,e=>Zt(e,nn(e))),source:t===null?structuredClone(e.source):Je(),dashPattern:un(e.dashPattern,e=>[...e]),fontVariations:un(e.fontVariations,e=>e.map(e=>({...e}))),..._n(e),fontFeatures:un(e.fontFeatures,e=>e.map(e=>({...e}))),textParagraphs:un(e.textParagraphs,e=>e.map(e=>({...e}))),textDecorationFills:un(e.textDecorationFills,Qt),fillGeometry:un(e.fillGeometry,on),strokeGeometry:un(e.strokeGeometry,on),gridTemplateColumns:fn(e.gridTemplateColumns),gridTemplateRows:fn(e.gridTemplateRows),componentPropertyDefinitions:pn(e.componentPropertyDefinitions),componentPropertyReferences:fn(e.componentPropertyReferences),componentPropertyAssignments:{...e.componentPropertyAssignments},symbolLinks:fn(e.symbolLinks),variantPropSpecs:fn(e.variantPropSpecs),pluginData:fn(e.pluginData),pluginRelaunchData:fn(e.pluginRelaunchData),exportSettings:fn(e.exportSettings),status:t===null?e.status:null,componentPropertyValues:{...e.componentPropertyValues},derivedLayout:e.derivedLayout?{...e.derivedLayout}:null,arcData:e.arcData?gn(e.arcData):null,vectorNetwork:e.vectorNetwork?an(e.vectorNetwork):null,textPicture:e.textPicture?new Uint8Array(e.textPicture):null,derivedTextGlyphs:e.derivedTextGlyphs?Zt(e.derivedTextGlyphs,mn(e.derivedTextGlyphs)??[]):null,textPathData:e.textPathData?structuredClone(e.textPathData):null,textPathBox:e.textPathBox?{...e.textPathBox}:null,gridPosition:e.gridPosition?{...e.gridPosition}:null,targetAspectRatio:e.targetAspectRatio?{...e.targetAspectRatio}:null,connectorStart:e.connectorStart?hn(e.connectorStart):null,connectorEnd:e.connectorEnd?hn(e.connectorEnd):null,connectorControlPoints:structuredClone(e.connectorControlPoints),connectorCurveHandles:structuredClone(e.connectorCurveHandles),connectorLabelPosition:e.connectorLabelPosition?{...e.connectorLabelPosition}:null}}function yn(e,t){let n=[t.created?e.on(`node:created`,t.created):null,t.updated?e.on(`node:updated`,t.updated):null,t.previewUpdated?e.on(`node:previewUpdated`,t.previewUpdated):null,t.deleted?e.on(`node:deleted`,t.deleted):null,t.reparented?e.on(`node:reparented`,t.reparented):null,t.reordered?e.on(`node:reordered`,t.reordered):null].filter(e=>!!e);return()=>{for(let e of n)e()}}const bn=[`x`,`y`,`rotation`,`flipX`,`flipY`],xn=[`width`,`height`],Sn=[`layoutMode`,`layoutDirection`,`layoutWrap`,`primaryAxisAlign`,`counterAxisAlign`,`counterAxisAlignContent`,`primaryAxisSizing`,`counterAxisSizing`,`itemSpacing`,`counterAxisSpacing`,`paddingTop`,`paddingRight`,`paddingBottom`,`paddingLeft`,`strokesIncludedInLayout`,`gridTemplateColumns`,`gridTemplateRows`,`gridColumnGap`,`gridRowGap`],Cn=[`minWidth`,`maxWidth`,`minHeight`,`maxHeight`,`targetAspectRatio`],wn=/* @__PURE__ */ new Set([...bn,...xn,...Sn,`layoutPositioning`,`layoutGrow`,`layoutAlignSelf`,`horizontalConstraint`,`verticalConstraint`,`gridPosition`,...Cn]),Tn={r:117/255,g:117/255,b:117/255,a:1},En={family:`Inter`,weight:500};function Dn(e=Tn){return{type:`SOLID`,color:{...e},opacity:1,visible:!0,weight:4,align:`CENTER`,cap:`ROUND`,join:`ROUND`}}function On(e,t){let n=e.getChildren(t.id);if(n.length!==3)return null;let[r,i,a]=n;return r.type!==`VECTOR`||a.type!==`TEXT`?null:{line:r,labelBackground:i,label:a}}const kn={complete:(e,t)=>On(e,t)!==null,text:(e,t)=>On(e,t)?.label,rotates:!1,resizes:!1,namedByText:!1};function An(e,t=1){return{type:`SOLID`,color:{...e},opacity:t,visible:!0}}function jn(e,t,n={}){return{line:e.createNode(`VECTOR`,t.id,{name:`Line`,vectorNetwork:{vertices:[],segments:[],regions:[]},fills:[],strokes:[Dn()],strokeWeight:4,cornerRadius:24,...n.line}),labelBackground:e.createNode(`RECTANGLE`,t.id,{name:`Label background`,fills:[An({r:1,g:1,b:1,a:1})],cornerRadius:3,visible:!1,...n.labelBackground}),label:e.createNode(`TEXT`,t.id,{name:`Label`,text:``,fontFamily:En.family,fontWeight:En.weight,fontSize:16,lineHeight:Ge(24),textAlignHorizontal:`CENTER`,textAutoResize:`WIDTH_AND_HEIGHT`,fills:[An(be)],visible:!1,...n.label})}}function Mn(e,t){let n=Nn(e,t);if(!n)return null;let r=e=>({x:t.x+n.line.x+e.x,y:t.y+n.line.y+e.y});return{start:r(n.start),end:r(n.end)}}function Nn(e,t){let n=On(e,t)?.line,r=n?.vectorNetwork?.vertices??[],i=r.at(0),a=r.at(-1);return n&&i&&a?{line:n,start:i,end:a}:null}const Pn={small:{fontSize:16,tracking:-1.1},medium:{fontSize:24,tracking:-1.9},large:{fontSize:40,tracking:-2.2},extraLarge:{fontSize:64,tracking:-2.2},huge:{fontSize:96,tracking:-2.3}},Fn={simple:{fontFamily:`Inter`,fontWeight:500,tracked:!0},bookish:{fontFamily:`Merriweather`,fontWeight:400,tracked:!0},technical:{fontFamily:`Roboto Mono`,fontWeight:500,tracked:!0},scribbled:{fontFamily:`Figma Hand`,fontWeight:400,tracked:!1}};function In(e,t=`simple`){let{fontSize:n,tracking:r}=Pn[e],i=Fn[t].tracked;return{fontSize:n,lineHeight:Ke(150),letterSpacing:Ke(i?r:0)}}function Ln(e,t){return Math.min(24,t*.25,e*.25)}function Rn(e,t){return Math.min(e,t)<100?8:16}function zn(e){return e>=300}function Bn(e,t){let n=4*t/e;return[t/2+n,8+n]}const Vn=(e,t)=>{let n=Math.round(e/Math.SQRT2),r=(e-n)/2,i=(t-t*Math.sqrt(1-(n/e)**2))/2;return[r,i,r,i]},Hn={SQUARE:(e,t,n)=>[n,n,n,n],ROUNDED_RECTANGLE:(e,t,n)=>{let r=zn(e)?n*2:n;return[r,r,r,r]},ELLIPSE:Vn,SUMMING_JUNCTION:Vn,OR:Vn,DIAMOND:(e,t)=>[e/4+4,t/4+4,e/4+4,t/4+4],TRIANGLE_UP:(e,t)=>{let[n,r]=Bn(e,t);return[e/4,n,e/4,r]},TRIANGLE_DOWN:(e,t)=>{let[n,r]=Bn(e,t);return[e/4,r,e/4,n]},PARALLELOGRAM_RIGHT:(e,t,n)=>[13*e/62+6,n,13*e/62+6,n],PARALLELOGRAM_LEFT:(e,t,n)=>[13*e/62+6,n,13*e/62+6,n],ENG_DATABASE:(e,t,n)=>[n,Ln(e,t)*2+n,n,Ln(e,t)],ENG_QUEUE:(e,t,n)=>[24,n,64,n],ENG_FILE:(e,t,n)=>[n,64,n,64],ENG_FOLDER:(e,t,n)=>[n,60,n,n],TRAPEZOID:(e,t,n)=>[16*e/121,n,16*e/121,n],HEXAGON:(e,t,n)=>[8*e/121,n,8*e/121,n],PREDEFINED_PROCESS:e=>zn(e)?[48,24,48,24]:[32,16,32,16],INTERNAL_STORAGE:e=>zn(e)?[40,40,24,24]:[24,24,16,16],SHIELD:(e,t,n)=>[n,t*.075,n,t*.1977],DOCUMENT_SINGLE:(e,t,n)=>[n,n,n,28],DOCUMENT_MULTIPLE:(e,t,n)=>[32,n,n,28],MANUAL_INPUT:(e,t,n)=>[n,24,n,n],CHEVRON:(e,t,n)=>[43,n,43,n],PENTAGON:(e,t)=>[e*.115,t*.27403,e*.115,t*.08454],OCTAGON:(e,t)=>[e*.11466,t*.1193,e*.11466,t*.1193],STAR:(e,t)=>[e*.19531,t*.3028,e*.19531,t*.109],PLUS:(e,t,n)=>[n,t*5/18,n,t*5/18],ARROW_LEFT:(e,t,n)=>[54,t*.25465,n,t*.25465],ARROW_RIGHT:(e,t,n)=>[n,t*.25465,54,t*.25465],SPEECH_BUBBLE:(e,t,n)=>[n,n,n,n+Math.min(32,Math.min(e,t)/8)]};function Un(e,t,n){let[r,i,a,o]=Hn[e](t,n,Rn(t,n)),s=Wn(r,a,t),c=Wn(i,o,n);return{x:s,y:c,width:Math.max(0,t-s-a),height:Math.max(0,n-c-o)}}function Wn(e,t,n){return e+t<=n?e:n*e/(e+t)}const Gn={type:`SOLID`,color:{...be},opacity:.8,visible:!0},Kn={textAutoResize:`HEIGHT`,layoutAlignSelf:`STRETCH`};function qn(e,t,n){let r=Un(e,t,n);return{layoutMode:`VERTICAL`,primaryAxisAlign:`CENTER`,counterAxisAlign:`CENTER`,primaryAxisSizing:`FIXED`,counterAxisSizing:`FIXED`,itemSpacing:0,paddingTop:r.y,paddingRight:Math.max(0,t-r.x-r.width),paddingBottom:Math.max(0,n-r.y-r.height),paddingLeft:r.x,clipsContent:!1,...e===`ROUNDED_RECTANGLE`?{cornerRadius:.4*Math.min(t,n)}:{}}}function Jn(){return{name:`Text`,fontFamily:Fn.simple.fontFamily,fontWeight:Fn.simple.fontWeight,...In(`small`),textAlignHorizontal:`CENTER`,textAlignVertical:`TOP`,fills:[{...Gn,color:{...Gn.color}}],...Kn}}function Yn(e,t){if(t.type!==`SHAPE_WITH_TEXT`)return null;let n=e.getChildren(t.id);if(n.length!==1)return null;let[r]=n;return r.type===`TEXT`?r:null}const Xn={complete:(e,t)=>Yn(e,t)!==null,text:(e,t)=>Yn(e,t)??void 0,rotates:!0,resizes:!0,namedByText:!0,sized:({height:e},t)=>e===void 0||e===t.height?{}:{shapeUserHeight:e,shapeTruncates:!0}};function Zn(e,t,n={}){let r=Un(t.shapeWithTextType,t.width,t.height),i=Jn();return e.createNode(`TEXT`,t.id,{...i,x:r.x,y:r.y,width:r.width,height:We(i.lineHeight??null,i.fontSize??0)??void 0,text:``,...n})}({white:{r:1,g:1,b:1,a:1},gray:{r:230/255,g:230/255,b:230/255,a:1},red:{r:1,g:175/255,b:163/255,a:1},orange:{r:1,g:211/255,b:168/255,a:1},yellow:{r:1,g:226/255,b:.6,a:1},green:{r:179/255,g:239/255,b:189/255,a:1},teal:{r:179/255,g:244/255,b:239/255,a:1},blue:{r:168/255,g:218/255,b:1,a:1},violet:{r:211/255,g:189/255,b:1,a:1},pink:{r:1,g:168/255,b:219/255,a:1}}).blue;function Qn(e,t=1){return{type:`SOLID`,color:{...e},opacity:t,visible:!0}}function $n(e=1){let t=20*e;return{layoutMode:`VERTICAL`,primaryAxisAlign:`SPACE_BETWEEN`,counterAxisAlign:`MIN`,primaryAxisSizing:`HUG`,counterAxisSizing:`FIXED`,itemSpacing:16*e,paddingTop:t,paddingRight:t,paddingBottom:t,paddingLeft:t,minHeight:240*e,cornerRadius:0,clipsContent:!1}}const er={textAutoResize:`HEIGHT`,layoutAlignSelf:`STRETCH`};function tr(e,t=1,n=e===`body`?16*t:12*t){return{name:e===`body`?`Text`:`Author`,fontFamily:`Inter`,fontWeight:500,fontSize:n,lineHeight:e===`body`?Ke(150):Ge(16*t),letterSpacing:Ke(-1.1),textAlignHorizontal:`LEFT`,textAlignVertical:`TOP`,...er,fills:[Qn(be,e===`body`?.8:128/255)]}}function nr(e){return e?e.fontSize/12:1}function rr(e,t){let n=e.getChildren(t.id);if(n.length!==2)return null;let[r,i]=n;return r.type!==`TEXT`||i.type!==`TEXT`?null:{body:r,author:i}}const ir={complete:(e,t)=>rr(e,t)!==null,text:(e,t)=>rr(e,t)?.body,rotates:!1,resizes:!1,namedByText:!0};function ar(e,t,n={},r={}){let i=n.scale??1,a=t.width-40*i,o=tr(`body`,i),s=tr(`author`,i);return{body:e.createNode(`TEXT`,t.id,{...o,width:a,height:We(o.lineHeight??null,o.fontSize??0)??void 0,text:n.text??``,...r.body}),author:e.createNode(`TEXT`,t.id,{...s,width:a,height:We(s.lineHeight??null,s.fontSize??0)??void 0,text:n.author??``,visible:n.authorVisible??!0,...r.author})}}const or={SHAPE_WITH_TEXT:Xn,STICKY:ir,CONNECTOR:kn},sr=new Set(Object.keys(or));function cr(e){return lr(e)?or[e.type]:void 0}function lr(e){return sr.has(e.type)}function ur(e,t){let n=cr(e);return!n?.sized||t.width===void 0&&t.height===void 0?t:{...n.sized(t,e),...t}}function dr(e,t){let n=0;for(let r of e)for(let e=0;e<r.length;e++){let i=r[e],a=r[(e+1)%r.length],o=(a.x-i.x)*(t.y-i.y)-(t.x-i.x)*(a.y-i.y);i.y<=t.y?a.y>t.y&&o>0&&n++:a.y<=t.y&&o<0&&n--}return n}function fr(e,t,n){let r=dr(e,n);return t===`EVENODD`?r%2!=0:r!==0}function pr(e,t,n){let r=n.x-t.x,i=n.y-t.y,a=r*r+i*i,o=a===0?0:Math.max(0,Math.min(1,((e.x-t.x)*r+(e.y-t.y)*i)/a));return Math.hypot(e.x-(t.x+o*r),e.y-(t.y+o*i))}function mr(e,t){let n=1/0;for(let r of e){r.length===1&&(n=Math.min(n,Math.hypot(t.x-r[0].x,t.y-r[0].y)));for(let e=0;e+1<r.length;e++)n=Math.min(n,pr(t,r[e],r[e+1]))}return n}function hr(e){let{handleFrom:t,handleTo:n}=e;return t.x===0&&t.y===0&&n.x===0&&n.y===0}function gr(e){let{from:t,to:n}=e;return[{x:t.x+e.handleFrom.x,y:t.y+e.handleFrom.y},{x:n.x+e.handleTo.x,y:n.y+e.handleTo.y}]}function _r(e,t){let{from:n,to:r}=e;if(hr(e))return{x:n.x+(r.x-n.x)*t,y:n.y+(r.y-n.y)*t};let[i,a]=gr(e);return pt(n,i,a,r,t)}function vr(e,t,n,r,i=0){let a=On(e,t)?.line,o=a?.vectorNetwork;if(!a||!o)return!1;let s=A.invert(rt(a,e));if(!s)return!1;let[c,l]=A.mapPoints(s,[n,r]),u={x:c,y:l},d=(a.strokes[0]?.weight??a.strokeWeight)/2+4+i;return o.segments.some(e=>{let t={from:o.vertices[e.start],to:o.vertices[e.end],handleFrom:e.tangentStart,handleTo:e.tangentEnd};if(hr(t))return pr(u,t.from,t.to)<=d;let n=t.from;for(let e=1;e<=24;e++){let r=_r(t,e/24);if(pr(u,n,r)<=d)return!0;n=r}return!1})}function yr(e){return e.maskType===`VECTOR`?{...e,fills:e.fills.map(e=>({...e,opacity:1,color:{...e.color,a:1}}))}:e}function br(e){return e.visible&&e.isMask}function xr(e,t){let n=[],r=0;for(;r<e.length;){if(!t(e[r])){r++;continue}let i=r;for(;r<e.length&&t(e[r]);)r++;let a=r;for(;r<e.length&&!t(e[r]);)r++;n.push({start:i,maskedStart:a,end:r})}return n}function Sr(e){return!e.visible||!(e.opacity>0)?!1:e.gradientStops?e.gradientStops.some(e=>e.color.a>0):e.type!==`SOLID`||e.color.a>0}const Cr={ARROW_EQUILATERAL:Ct,TRIANGLE_FILLED:Et,DIAMOND_FILLED:Dt};function wr(e,t,n,r,i){for(let{x:a,y:o,angle:s,cap:c}of St(e,t)){if(c===`CIRCLE_FILLED`){if(Math.hypot(r.x-a,r.y-o)<=Ot(n)+i)return!0;continue}if(c===`ARROW_LINES`){if(wt(a,o,s,n).some(e=>pr(r,e.from,e.to)<=n/2+i))return!0;continue}let e=Cr[c](a,o,s,n);if(fr([e],`NONZERO`,r)||mr([[...e,e[0]]],r)<=i)return!0}return!1}function Tr(e){return(e.independentCorners?[e.topLeftRadius,e.topRightRadius,e.bottomRightRadius,e.bottomLeftRadius]:[e.cornerRadius,e.cornerRadius,e.cornerRadius,e.cornerRadius]).map(e=>Math.max(0,e))}function Er(e,t,n){let[r,i,a,o]=n,s=(e,t,n)=>t+n>e?Math.max(0,e)/(t+n):1,c=s(e,r,i),l=s(t,i,a),u=s(e,a,o),d=s(t,o,r);return[r*Math.min(c,d),i*Math.min(c,l),a*Math.min(l,u),o*Math.min(u,d)]}function Dr(e){return Er(e.width,e.height,Tr(e))}const Or=Math.PI*2,kr={startingAngle:0,endingAngle:Or,innerRadius:0};function Ar(e){let{startingAngle:t,endingAngle:n,innerRadius:r}=e.arcData??kr,i=e.width/2,a=e.height/2,o=Mt(t,n),s=o?Or:n-t,c={type:`arc`,rx:i,ry:a,start:t,sweep:s};if(r>0){let e={type:`arc`,rx:i*r,ry:a*r,start:t+s,sweep:-s};return{cx:i,cy:a,contours:o?[[c],[e]]:[[c,e]]}}return{cx:i,cy:a,contours:[o?[c]:[c,{type:`centre`}]]}}const jr={min:3,max:60},Mr=(e,t)=>({x:e.x-t.x,y:e.y-t.y}),Nr=(e,t,n)=>({x:e.x+t.x*n,y:e.y+t.y*n});function Pr(e){let t=Math.hypot(e.x,e.y);return t>0?{x:e.x/t,y:e.y/t}:{x:0,y:0}}function Fr(e,t){let n={x:-e.y,y:e.x};return n.x*t.x+n.y*t.y<0?{x:e.y,y:-e.x}:n}function Ir(e){let t=Lt(e),n=t.length,r=e=>t[(e+n)%n],i=t.map((e,t)=>{let n=Pr(Mr(e,r(t-1))),i=Pr(Mr(r(t+1),e)),a=Math.min(1,Math.max(-1,n.x*i.x+n.y*i.y)),o=Math.acos(a);return{vertex:e,incoming:n,outgoing:i,turn:o,factor:Math.tan(o/2)}}),a=e=>{let t=i[(e+n)%n],r=i[(e+1+n)%n],a=Math.hypot(r.vertex.x-t.vertex.x,r.vertex.y-t.vertex.y),o=t.factor+r.factor;return o>0?a/o:1/0},o=Math.max(0,e.cornerRadius);return i.map(({factor:e,...t},n)=>{let r=Math.min(o,a(n-1),a(n));return{...t,radius:r,extent:r*e}})}function Lr(e,t){let{radius:n,extent:r}=e,i=(1+t)*r,a=e.turn*t/2,o=n*Math.tan(a/2),s=o*Math.cos(a),c=o*Math.sin(a),l=(i-(r-n*Math.sin(a)-c)-s-c)/3;return{p:i,a:2*l,b:l,c:s,d:c,ease:a}}function Rr(e,t,n){let r=Fr(e,t);return{x:e.x*Math.cos(n)+r.x*Math.sin(n),y:e.y*Math.cos(n)+r.y*Math.sin(n)}}function zr(e,t,n){return{type:`C`,x1:e.x,y1:e.y,x2:t.x,y2:t.y,x:n.x,y:n.y}}function Br(e,t){let{vertex:n,incoming:r,outgoing:i,radius:a,turn:o}=e,{p:s,a:c,b:l,c:u,d,ease:f}=t,p={x:-r.x,y:-r.y},m=Nr(n,p,s),h=Nr(n,i,s),g=Fr(r,i),_=Fr(i,p),v=Nr(Nr(m,r,c+l+u),g,d),y=Nr(Nr(h,i,-(c+l+u)),_,d),b=[];f>0&&b.push(zr(Nr(m,r,c),Nr(m,r,c+l),v));let x=o-2*f;if(x>0){let e=4/3*Math.tan(x/4)*a,t=Rr(r,i,f),n=Rr(i,r,f);b.push(zr(Nr(v,t,e),Nr(y,n,-e),y))}return f>0&&b.push(zr(Nr(h,i,-(c+l)),Nr(h,i,-c),h)),b}function Vr(e,t){let n=e.length,r=(e,t)=>Math.hypot(t.vertex.x-e.vertex.x,t.vertex.y-e.vertex.y)*e.extent/(e.extent+t.extent);return e.reduce((t,i,a)=>{if(!(i.extent>0))return t;let o=Math.min(r(i,e[(a-1+n)%n]),r(i,e[(a+1)%n]));return Math.min(t,o/i.extent-1)},Math.min(Math.max(t,0),1))}function Hr(e){let t=Ir(e),n=Math.max(0,Vr(t,e.cornerSmoothing)),r=[],i=null,a=({x:e,y:t})=>{i&&Math.hypot(e-i.x,t-i.y)<1e-6||(r.push({type:i?`L`:`M`,x:e,y:t}),i={x:e,y:t})};for(let e of t){if(!(e.radius>0)||!(e.turn>0)){a(e.vertex);continue}let t=Lr(e,n);a(Nr(e.vertex,{x:-e.incoming.x,y:-e.incoming.y},t.p));for(let n of Br(e,t))r.push(n),n.type===`C`&&(i={x:n.x,y:n.y})}return r.push({type:`Z`}),r}function Ur(e,t){for(let n of t)e.push(n)}function Wr(e){let t=-1/0;for(let n of e){if(Number.isNaN(n))return NaN;n>t&&(t=n)}return t}function Gr(e){let t=1/0;for(let n of e){if(Number.isNaN(n))return NaN;n<t&&(t=n)}return t}const Kr=65536;function qr(e,t,n,r,i){let a=Math.max(Math.hypot(e.x-2*t.x+n.x,e.y-2*t.y+n.y),Math.hypot(t.x-2*n.x+r.x,t.y-2*n.y+r.y)),o=Math.ceil(Math.sqrt(6*a/(8*i)));return Math.min(Kr,Math.max(1,o))}function Jr(e,t,n,r,i){let a=qr(e,t,n,r,i),o=[];for(let i=1;i<=a;i++)o.push(pt(e,t,n,r,i/a));return o}function Yr(e,t,n){if(!Number.isInteger(t)||t<0)return null;let r=e.segments.at(t);if(!r||r.start<0||r.end<0)return null;let i=e.vertices.at(r.start),a=e.vertices.at(r.end);if(!i||!a)return null;let{tangentStart:o,tangentEnd:s}=r;return o.x===0&&o.y===0&&s.x===0&&s.y===0?[i,a]:[i,...Jr(i,{x:i.x+o.x,y:i.y+o.y},{x:a.x+s.x,y:a.y+s.y},a,n)]}function Xr(e,t,n){let{segments:r}=e,i=r.at(t[0]??-1),a=r.at(t[1]??-1);if(!i)return[];let o=!a||i.end===a.start||i.end===a.end?i.start:i.end,s=[];for(let i of t){let t=r.at(i),a=Yr(e,i,n);if(!t||!a)continue;let c=t.start===o;Ur(s,c?a:a.toReversed()),o=c?t.end:t.start}return s}function Zr(e,t){let n=[];for(let r of At(e.segments)){let i=r.start,a=[];for(let o of r.segments){let r=e.segments[o],s=r.start===i;i=s?r.end:r.start;let c=Yr(e,o,t);if(!c){a.length>1&&n.push(a),a=[];continue}let l=s?c:c.toReversed();Ur(a,a.length>0?l.slice(1):l)}a.length>1&&n.push(a)}return n}function Qr(e,t){let n=[],r=[],i=()=>{r.length>1&&n.push(r),r=[]};return Wt(e,(e,n)=>{if(e===Ht.CLOSE)return i();if(e===Ht.MOVE){i(),r.push({x:n[0],y:n[1]});return}let a={x:n[n.length-2],y:n[n.length-1]},o=r.at(-1);if(!o||e===Ht.LINE)r.push(a);else if(e===Ht.QUAD){let e={x:n[0],y:n[1]},i={x:o.x+2/3*(e.x-o.x),y:o.y+2/3*(e.y-o.y)},s={x:a.x+2/3*(e.x-a.x),y:a.y+2/3*(e.y-a.y)};Ur(r,Jr(o,i,s,a,t))}else Ur(r,Jr(o,{x:n[0],y:n[1]},{x:n[2],y:n[3]},a,t))}),i(),n}function $r(e,t){let n=[],r=[];for(let i of e){if(i.type===`Z`||i.type===`M`){r.length>1&&n.push(r),r=i.type===`M`?[{x:i.x,y:i.y}]:[];continue}let e=r.at(-1)??{x:0,y:0};i.type===`C`?Ur(r,Jr(e,{x:i.x1,y:i.y1},{x:i.x2,y:i.y2},{x:i.x,y:i.y},t)):r.push({x:i.x,y:i.y})}return r.length>1&&n.push(r),n}function ei(e,t,n,r,i,a,o){let s=Math.max(n,r),c=s>o?2*Math.acos(Math.max(-1,1-o/s)):Math.PI/2,l=Math.min(Kr,Math.max(1,Math.ceil(Math.abs(a-i)/Math.max(c,.001)))),u=[];for(let o=0;o<=l;o++){let s=i+(a-i)*o/l;u.push({x:e+n*Math.cos(s),y:t+r*Math.sin(s)})}return u}function ti(e){let t=e.at(0),n=e.at(-1);return!t||!n||t.x===n.x&&t.y===n.y?e:[...e,t]}function ni(e,t=`NONZERO`){return{areas:[{windingRule:t,contours:e}],lines:e.map(ti)}}function ri(e,t){let{width:n,height:r}=e,[i,a,o,s]=Dr(e),c=(e,n,r,i)=>r>0?ei(e,n,r,r,i,i+Math.PI/2,t):[{x:e,y:n}];return[...c(n-a,a,a,-Math.PI/2),...c(n-o,r-o,o,0),...c(s,r-s,s,Math.PI/2),...c(i,i,i,Math.PI)]}function ii(e,t){let{width:n,height:r}=e,[i,a,o,s]=Dr(e),c=Math.PI/4,l=(e,n,r,i)=>r>0?ei(e,n,r,r,i,i+c,t):[{x:e,y:n}];return{lines:[[...l(i,i,i,5*c),...l(n-a,a,a,-2*c)],[...l(n-a,a,a,-c),...l(n-o,r-o,o,0)],[...l(n-o,r-o,o,c),...l(s,r-s,s,2*c)],[...l(s,r-s,s,3*c),...l(i,i,i,4*c)]],lineWeights:[...Bt(e)]}}function ai(e,t){let{cx:n,cy:r,contours:i}=Ar(e);return i.map(e=>e.flatMap(e=>e.type===`centre`?[{x:n,y:r}]:ei(n,r,e.rx,e.ry,e.start,e.start+e.sweep,t)))}function oi(e,t){let n=e.vectorNetwork,r=e.fillGeometry.map(e=>({windingRule:e.windingRule,contours:e.commandsBlob.length>0?Qr(e.commandsBlob,t):[]}));if(!n)return r.length===0&&e.strokeGeometry.length===0?null:{areas:r,lines:[],strokeAreas:e.strokeGeometry.map(e=>({windingRule:e.windingRule,contours:e.commandsBlob.length>0?Qr(e.commandsBlob,t):[]}))};let i=/* @__PURE__ */ new Map;for(let e of n.segments)i.set(e.start,(i.get(e.start)??0)+1),i.set(e.end,(i.get(e.end)??0)+1);let a=[],o=[];for(let[e,r]of n.segments.entries()){let s=Yr(n,e,t);s&&(a.push(s),o.push([i.get(r.start)===1,i.get(r.end)===1]))}let s=o.some(([e,t])=>e||t),c=n.regions.length===0&&(s||e.strokeGeometry.length===0);return r.length>0?{areas:r,lines:a,lineEnds:o,strokeCentered:c}:{areas:n.regions.length>0?n.regions.map(e=>({windingRule:e.windingRule,contours:e.loops.map(e=>Xr(n,e,t))})):[{windingRule:`NONZERO`,contours:Zr(n,t)}],lines:a,lineEnds:o,strokeCentered:c}}function si(e,t){switch(e.type){case`RECTANGLE`:case`ROUNDED_RECTANGLE`:{let n=ni([ri(e,t)]);return e.independentStrokeWeights?{...n,...ii(e,t)}:n}case`ELLIPSE`:return e.fillGeometry.length>0?oi(e,t):ni(ai(e,t));case`POLYGON`:case`STAR`:return ni($r(Hr(e),t));case`LINE`:return{areas:[],lines:[[{x:0,y:0},{x:e.width,y:e.height}]],lineEnds:[[!0,!0]]};case`VECTOR`:return oi(e,t);default:return null}}function ci(e){let t=[];for(let n=0;n<e.length;n++){let r=e[n];r&&t.push(r)}return t}function li(e,t){let n=new Set(t);return e.filter(e=>!n.has(e))}function ui(e,t){let n={};for(let r=0;r<e.length;r++){let i=e[r],a=t(i,r,e);Object.hasOwn(n,a)||(n[a]=[]),n[a].push(i)}return n}function di(e){return Number.isNaN(e)?1:e===null?2:e===void 0?3:0}function fi(e,t){let n=di(e),r=di(t);return n<r?-1:n>r?1:n===0?e<t?-1:+(e>t):0}function pi(e,t,n){return n===`asc`?fi(e,t):fi(t,e)}function mi(e,t,n){return e.slice().sort((e,r)=>{let i=n.length;for(let a=0;a<t.length;a++){let o=i>a?n[a]:n[i-1],s=t[a],c=typeof s==`function`,l=pi(c?s(e):e[s],c?s(r):r[s],o);if(l!==0)return l}return 0})}function hi(e,t){let n=[],r=[];for(let i=0;i<e.length;i++){let a=e[i];t(a,i,e)?n.push(a):r.push(a)}return[n,r]}function gi(e,t){return mi(e,t,[`asc`])}function _i(e){return[...new Set(e)]}function vi(){}function yi(e,t,n){return n==null?Math.min(e,t):Math.min(Math.max(e,t),n)}function bi(e){return D(e)&&Object.keys(e).length===0}function xi(e,t){return e===t||Number.isNaN(e)&&Number.isNaN(t)}function Si(e,t,n){return Ci(e,t,void 0,void 0,void 0,void 0,n)}function Ci(e,t,n,r,i,a,o){let s=o(e,t,n,r,i,a);if(s!==void 0)return s;if(typeof e==typeof t)switch(typeof e){case`bigint`:case`string`:case`boolean`:case`symbol`:case`undefined`:return e===t;case`number`:return e===t||Object.is(e,t);case`function`:return e===t;case`object`:return wi(e,t,a,o)}return wi(e,t,a,o)}function wi(e,t,n,r){if(Object.is(e,t))return!0;let i=ne(e),a=ne(t);if(i===`[object Arguments]`&&(i=re),a===`[object Arguments]`&&(a=re),i!==a)return!1;switch(i){case`[object String]`:return e.toString()===t.toString();case`[object Number]`:return xi(e.valueOf(),t.valueOf());case`[object Boolean]`:case`[object Date]`:case`[object Symbol]`:return Object.is(e.valueOf(),t.valueOf());case`[object RegExp]`:return e.source===t.source&&e.flags===t.flags;case`[object Function]`:return e===t}n??=/* @__PURE__ */ new Map;let o=n.get(e),s=n.get(t);if(o!=null&&s!=null)return o===t;n.set(e,t),n.set(t,e);try{switch(i){case`[object Map]`:if(e.size!==t.size)return!1;for(let[i,a]of e.entries())if(!t.has(i)||!Ci(a,t.get(i),i,e,t,n,r))return!1;return!0;case`[object Set]`:{if(e.size!==t.size)return!1;let i=Array.from(e.values()),a=Array.from(t.values());for(let o=0;o<i.length;o++){let s=i[o],c=a.findIndex(i=>Ci(s,i,void 0,e,t,n,r));if(c===-1)return!1;a.splice(c,1)}return!0}case`[object Array]`:case`[object Uint8Array]`:case`[object Uint8ClampedArray]`:case`[object Uint16Array]`:case`[object Uint32Array]`:case`[object BigUint64Array]`:case`[object Int8Array]`:case`[object Int16Array]`:case`[object Int32Array]`:case`[object BigInt64Array]`:case`[object Float32Array]`:case`[object Float64Array]`:if(ae(e)!==ae(t)||e.length!==t.length)return!1;for(let i=0;i<e.length;i++)if(!Ci(e[i],t[i],i,e,t,n,r))return!1;return!0;case`[object ArrayBuffer]`:return e.byteLength===t.byteLength&&wi(new Uint8Array(e),new Uint8Array(t),n,r);case`[object DataView]`:return e.byteLength!==t.byteLength||e.byteOffset!==t.byteOffset?!1:wi(new Uint8Array(e),new Uint8Array(t),n,r);case`[object Error]`:return e.name===t.name&&e.message===t.message;case re:{if(!(wi(e.constructor,t.constructor,n,r)||D(e)&&D(t)))return!1;let i=[...Object.keys(e),...E(e)],a=[...Object.keys(t),...E(t)];if(i.length!==a.length)return!1;for(let a=0;a<i.length;a++){let o=i[a],s=e[o];if(!Object.hasOwn(t,o)||!Ci(s,t[o],o,e,t,n,r))return!1}return!0}default:return!1}}finally{n.delete(e),n.delete(t)}}function N(e,t){return Si(e,t,vi)}function Ti(e){return e===void 0}const Ei=.25;function Di(e,t){return fr(e.contours,e.windingRule,t)}function Oi(e,t){let n=Vt(e,t);return Number.isFinite(n)?n:e.strokeWeight}function ki(e){let t=0;for(let n of e.strokes){if(!Sr(n))continue;let r=Oi(e,n),i=e.type===`LINE`||n.align===`OUTSIDE`;t=Math.max(t,i?r:r/2)}let n=e.strokes.filter(Sr);return Math.max(t,bt(n,e.strokeCap,e.vectorNetwork))}function Ai(e,t,n,r){let i=A.invert(rt(t,e));if(!i)return null;let[a,o]=A.mapPoints(i,[n,r]);return{x:a,y:o}}function ji(e,t,n,r,i){let a=Math.max(1e-6,Math.min(i,r/4)/4);for(let i of e)for(let e=0;e+1<i.length;e++){let o=i[e],s=i[e+1];if(o.x===s.x&&o.y===s.y||pr(n,o,s)>r)continue;let c=s.x-o.x,l=s.y-o.y,u=Math.hypot(c,l),d=-l/u,f=c/u,p=((n.x-o.x)*c+(n.y-o.y)*l)/(u*u),m=Math.abs((n.x-o.x)*d+(n.y-o.y)*f),h=Math.sqrt(Math.max(0,r*r-m*m))/u,g=Math.max(0,p-h),_=Math.min(1,p+h);for(let e=0;e<=8;e++){let n=g+(_-g)*e/8,r=o.x+c*n,i=o.y+l*n,s=t(r+d*a,i+f*a),u=t(r-d*a,i-f*a);if(s!==null&&u!==null&&s!==u)return!0}}return!1}function Mi(e,t,n){let r={distance:mr([e],n),beyond:0,across:0};if(!t||e.length<2)return r;let i=[[t[0],e[0],e[1]],[t[1],e[e.length-1],e[e.length-2]]];for(let[e,t,a]of i){if(!e)continue;let i=t.x-a.x,o=t.y-a.y,s=Math.hypot(i,o);if(s===0)continue;let c=((n.x-t.x)*i+(n.y-t.y)*o)/s;c<=0||Math.hypot(n.x-t.x,n.y-t.y)>r.distance+1e-9||(r.beyond=c,r.across=Math.abs((n.x-t.x)*o-(n.y-t.y)*i)/s)}return r}function Ni(e,t,n){let r=(t,n)=>e.areas.some(e=>Di(e,{x:t,y:n})),i=e.areas.flatMap(e=>e.contours.map(Pi)),{strokeAreas:a}=e;return{inside:r(t.x,t.y),local:t,edgeWithin:e=>ji(i,r,t,e,n),lines:e.lines.map((n,r)=>Mi(n,e.lineEnds?.[r],t)),lineWeights:e.lineWeights,closed:e.areas.some(e=>e.contours.length>0),centered:e.strokeCentered,strokeAreaWithin:a?e=>a.some(e=>Di(e,t))||ji(a.flatMap(e=>e.contours.map(Pi)),(e,t)=>a.some(n=>Di(n,{x:e,y:t})),t,e,n):void 0}}function Pi(e){let t=e.at(0);return t?[...e,t]:e}const Fi={UNION:e=>e.some(Boolean),INTERSECT:e=>e.length>0&&e.every(Boolean),SUBTRACT:([e=!1,...t])=>e&&!t.some(Boolean),EXCLUDE:e=>ci(e).length%2==1};function Ii(e,t,n){if(t.type===`BOOLEAN_OPERATION`&&t.fillGeometry.length===0)return e.getChildren(t.id).filter(e=>e.visible).flatMap(t=>Ii(e,t,n));let r=t.type===`BOOLEAN_OPERATION`?si({...t,type:`VECTOR`,vectorNetwork:null},n):si(t,n);if(!r)return[];let i=rt(t,e);return[...r.lines,...r.areas.flatMap(e=>e.contours.map(Pi))].map(e=>e.map(e=>{let[t,n]=A.mapPoints(i,[e.x,e.y]);return{x:t,y:n}}))}function Li(e,t,n,r,i){let a=e.getChildren(t.id).filter(e=>e.visible);if(a.length===0)return null;let o=Fi[t.booleanOperation??`UNION`],s=(t,n)=>{let r=[];for(let o of a){let a=Ri(e,o,t,n,i);if(!a)return null;r.push(a.inside)}return o(r)},c=s(n,r);if(c===null)return null;let l={x:n,y:r},u=a.flatMap(t=>Ii(e,t,i));return{inside:c,edgeWithin:e=>ji(u,s,l,e,i),lines:[],closed:!0,strokeOnEdge:!0}}function Ri(e,t,n,r,i){if(t.type===`BOOLEAN_OPERATION`&&t.fillGeometry.length===0)return Li(e,t,n,r,i);let a=t.type===`BOOLEAN_OPERATION`?si({...t,type:`VECTOR`,vectorNetwork:null},i):si(t,i);if(!a)return null;let o=Ai(e,t,n,r);return o?Ni(a,o,i):null}function zi(e,t,n){return e===`INSIDE`?n?t:0:e===`OUTSIDE`?n?0:t:t/2}function Bi(e,t,n,r){if(n.strokeAreaWithin)return n.strokeAreaWithin(r);let i=n.closed&&!n.centered?t.align:`CENTER`;if(n.strokeOnEdge){let a=Oi(e,t);return n.edgeWithin(zi(i,a,n.inside)+r)}let a=t.cap??e.strokeCap,o=a===`NONE`,s=(e,t)=>o&&e.beyond>0?Math.hypot(e.beyond,Math.max(0,e.across-t))<=r:e.distance<=t+r;if(e.type===`LINE`&&n.local){let i=Oi(e,t);if(!(i>0))return!1;let{start:o,end:c}=kt(e.width,e.height,i,a);if(s(Mi([o,c],[!0,!0],n.local),i/2))return!0;if(!yt(a))return!1;let l={x:0,y:0};return wr({vertices:[o,c],segments:[{start:0,end:1,tangentStart:l,tangentEnd:l}],regions:[]},a,i,n.local,r)}let c=e.type===`VECTOR`?e.vectorNetwork:null;if(c&&n.local){let i=Oi(e,t);if(i>0&&wr(c,a,i,n.local,r))return!0}return n.lines.some((r,a)=>{let o=n.lineWeights?.[a]??Oi(e,t);return o>0&&s(r,zi(i,o,n.inside))})}function Vi(e,t,n,r,i=0){let a=Ri(e,t,n,r,i>0?Math.min(Ei,i/4):Ei);return a?t.fills.filter(Sr).length>0&&a.closed&&(a.inside||a.edgeWithin(i))?!0:t.strokes.some(e=>Sr(e)&&Bi(t,e,a,i)):null}const Hi=/* @__PURE__ */ new Set([`CANVAS`,`FRAME`,`GROUP`,`SECTION`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`]),Ui=/* @__PURE__ */ new Set([`COMPONENT`,`INSTANCE`]);function Wi(e){return e.fills.some(Sr)||e.strokes.some(Sr)}function Gi(e,t){let n=t.parentId?e.nodes.get(t.parentId):void 0;return n?.type===`CANVAS`||n?.type===`SECTION`}function Ki(e,t){return t.type===`FRAME`&&t.layoutMode!==`NONE`&&Gi(e,t)}function qi(e,t,n){let r=n.get(e.id);if(r!==void 0)return r;let i=e.parentId?t.getNode(e.parentId):void 0,a=e.rotation!==0||e.flipX||e.flipY||(i?qi(i,t,n):!1);return n.set(e.id,a),a}function Ji(e,t,n,r,i,a=0){if(!qi(n,r,i)){let i=r.getAbsolutePosition(n.id);return e>=i.x-a&&e<=i.x+n.width+a&&t>=i.y-a&&t<=i.y+n.height+a}let o=rt(n,r),s=A.invert(o);if(!s)return!1;let[c,l]=A.mapPoints(s,[e,t]);return c>=-a&&c<=n.width+a&&l>=-a&&l<=n.height+a}function Yi(e,t=0,n=!1,r=!1){return{deep:e,pad:t,instanceBodies:n,locked:r,transformCache:/* @__PURE__ */ new Map}}function Xi(e,t,n){return t.type===`COMPONENT`||Wi(t)||Ki(e,t)?!0:n.instanceBodies&&t.type===`INSTANCE`}function Zi(e,t,n){return e.locked||!n?e:t}function Qi(e,t,n,r,i){if(r.type===`GROUP`){if(!Ji(t,n,r,e,i.transformCache,i.pad))return null;let a=ta(e,t,n,r.id,i);return a?Zi(r,a,i.deep):null}let a=ta(e,t,n,r.id,i);return a?Zi(r,a,!0):Ji(t,n,r,e,i.transformCache)&&Xi(e,r,i)?r:null}function $i(e,t){let n=xr(t,t=>{let n=e.nodes.get(t);return n!==void 0&&br(n)}),r=n.length-1;return e=>{for(;r>=0&&n[r].start>e;)r--;let t=n.at(r);return t&&r>=0&&e>=t.maskedStart?t:void 0}}function ea(e,t,n,r,i,a){return!i||r.slice(i.start,i.maskedStart).some(r=>{let i=e.nodes.get(r);if(!i)return!1;if(!Hi.has(i.type))return na(e,t,n,yr(i),a.transformCache,0);if(Wi(i)&&Ji(t,n,i,e,a.transformCache))return!0;let o={...a,deep:!0,pad:0,locked:!0};return ta(e,t,n,i.id,o)!==null})}function ta(e,t,n,r,i){let a=e.nodes.get(r);if(!a)return null;let{transformCache:o,pad:s}=i;if(tt(a)&&!Ji(t,n,a,e,o))return null;let c=$i(e,a.childIds),l=/* @__PURE__ */ new Map,u=r=>{if(!r)return!0;let o=l.get(r);return o===void 0&&(o=ea(e,t,n,a.childIds,r,i),l.set(r,o)),o};for(let r=a.childIds.length-1;r>=0;r--){let l=c(r),d=e.nodes.get(a.childIds[r]);if(!(!d||d.internalOnly||!d.visible||d.locked&&!i.locked)&&u(l)){if(Hi.has(d.type)){if(Ui.has(d.type)&&!i.deep){if(Ji(t,n,d,e,o))return d;continue}let r=Qi(e,t,n,d,i);if(r)return r}else if(d.type===`CONNECTOR`){if(vr(e,d,t,n,s))return d}else if(na(e,t,n,d,o,s))return d}}return null}function na(e,t,n,r,i,a){return Ji(t,n,r,e,i,a+ki(r))?Vi(e,r,t,n,a)??Ji(t,n,r,e,i,a):!1}function ra(e,t,n,r){return ta(e,t,n,r??e.rootId,Yi(!1))}function ia(e,t,n,r,i=0){return ta(e,t,n,r??e.rootId,Yi(!0,i))}function aa(e,t,n=!0){return t.type===`COMPONENT_SET`?!0:t.childIds.length===0?!1:t.type===`SECTION`||n&&t.type===`FRAME`&&Gi(e,t)}function oa(e,t,n,r,i=!0,a=!1){let o=/* @__PURE__ */ new Map;for(let s=t.childIds.length-1;s>=0;s--){let c=e.nodes.get(t.childIds[s]);if(c&&!c.internalOnly&&c.visible&&c.type===`FRAME`&&(!c.locked||a)&&(!aa(e,c,i)||Ki(e,c))&&Ji(n,r,c,e,o))return c}return null}function sa(e,t,n,r,i){let a=/* @__PURE__ */ new Set;for(let t=i;t&&t!==n&&!a.has(t);)a.add(t),t=e.nodes.get(t)?.parentId??null;for(let i of t){let t=e.nodes.get(i);t&&t.childIds.length>0&&t.type!==`GROUP`&&t.type!==`BOOLEAN_OPERATION`&&(r||t.type!==`FRAME`||!Gi(e,t))&&a.add(i);let o=t?.parentId;for(;o&&o!==n&&!a.has(o);)a.add(o),o=e.nodes.get(o)?.parentId}return a}function ca(e,t,n,r,i,a={}){let{pad:o=0,framesOpen:s=!0,enteredId:c=null,locked:l=!1}=a,u=ta(e,t,n,r,Yi(!0,o,!0,l));if(!u){let i=e.nodes.get(r);return i?oa(e,i,t,n,s,l):null}let d=[];for(let t=u;t&&t.id!==r;)d.unshift(t),t=t.parentId?e.nodes.get(t.parentId):void 0;let f=sa(e,i,r,s,c);for(let t of d)if(t.locked||!f.has(t.id)&&!aa(e,t,s))return t;let p=d.at(-1);return p?oa(e,p,t,n,s,l)||(Ki(e,p)||f.has(p.id)&&!aa(e,p,s)?p:null):null}function la(e,t,n=!0){let r=e.nodes.get(t);return r!==void 0&&aa(e,r,n)}function ua(e,t,n,r){let i=ta(e,t,n,r,Yi(!0));for(let t=i??void 0;t&&t.id!==r;){if(!aa(e,t)||Ki(e,t))return null;t=t.parentId?e.nodes.get(t.parentId):void 0}return i}function da(e,t,n,r){let i=e.nodes.get(t);return i!==void 0&&Ji(n,r,i,e,/* @__PURE__ */ new Map)}const fa=/* @__PURE__ */ new Set([`FRAME`,`SECTION`,`COMPONENT`,`INSTANCE`]),pa=/* @__PURE__ */ new Set([`FRAME`,`SECTION`,`INSTANCE`]);function ma(e){let{componentSetIds:t}=e;return t?{takes:e=>pa.has(e.type)||e.type===`COMPONENT_SET`&&t.has(e.id),passThrough:/* @__PURE__ */ new Set([`GROUP`])}:{takes:e=>fa.has(e.type),passThrough:/* @__PURE__ */ new Set([`GROUP`,`COMPONENT_SET`])}}function ha(e,t,n,r,i,a,o){if(tt(r)&&!Ji(t,n,r,e,o))return null;for(let s=r.childIds.length-1;s>=0;s--){let c=r.childIds[s];if(i.has(c))continue;let l=e.nodes.get(c);if(!l||l.internalOnly||!l.visible||l.locked)continue;let u=a.takes(l);if(!u&&!a.passThrough.has(l.type))continue;let d=ha(e,t,n,l,i,a,o);if(d)return d;if(u&&Ji(t,n,l,e,o))return l}return null}function ga(e,t,n,r,i,a={}){let o=e.nodes.get(i??e.rootId);return o?ha(e,t,n,o,r,ma(a),/* @__PURE__ */ new Map):null}const _a=[`weight`,`align`,`cap`,`join`,`dashPattern`],va={weight:`strokeWeight`,align:`strokeAlign`,cap:`strokeCap`,join:`strokeJoin`,dashPattern:`dashPattern`};function ya(e,t){return t===`dashPattern`?e.dashPattern??[]:e[t]}function ba(e,t){return e.map(e=>{let n=qt(e);for(let e of _a){let r=t[e];r!==void 0&&Reflect.set(n,e,structuredClone(r))}return n})}function xa(e,t){if(t.strokes){let n=t.strokes.at(0);if(!n)return{};let r={};for(let i of _a){let a=va[i],o=a in t?t[a]:e[a],s=ya(n,i)??o;N(o,s)||Reflect.set(r,a,structuredClone(s))}let i=r.strokeCap??t.strokeCap??e.strokeCap,a=r.strokeJoin??t.strokeJoin??e.strokeJoin;return t.strokes.some(e=>e.cap===void 0||e.join===void 0)&&(r.strokes=t.strokes.map(e=>({...qt(e),cap:e.cap??i,join:e.join??a}))),r}if(e.strokes.length===0)return{};let n={},r=!1;for(let e of _a){let i=t[va[e]];i!==void 0&&(Reflect.set(n,e,i),r=!0)}if(!r)return{};let i=ba(e.strokes,n);return N(i,e.strokes)?{}:{strokes:i}}var Sa=class extends Error{name=`VariableFormulaError`};function Ca(e){return typeof e==`object`&&`operator`in e}function wa(e){return typeof e==`object`&&`aliasId`in e}function Ta(e,t,n=0){if(n>64)throw new Sa(`Formula is too deeply nested`);return Ca(e)?t.operation(e,e.operands.map(e=>Ta(e,t,n+1))):wa(e)?t.reference(e.aliasId):t.literal(e)}function Ea(e,t){return Ta(e,{literal:e=>typeof e==`object`?{...e}:e,reference:e=>({aliasId:t(e)}),operation:({operator:e},t)=>({operator:e,operands:t})})}function Da(e){if(typeof e==`string`)return e;if(typeof e==`boolean`)return String(e);if(typeof e==`number`&&Number.isFinite(e))return Oa(e)}function Oa(e){let t=Math.fround(e);if(Math.abs(t)<1e-6)return`0`;if(Number.isInteger(t))return String(Math.min(0x7fffffff,Math.max(-0x80000000,t)));let n=Math.abs(t)*100,r=Math.floor(n),i=n-r===.5?r+r%2:Math.round(n);return`${t<0?`-`:``}${Math.floor(i/100)}.${String(i%100).padStart(2,`0`)}`}const ka=/* @__PURE__ */ new Set([`false`,`no`,`off`]);function Aa(e){if(typeof e==`boolean`)return e;if(typeof e==`number`)return e!==0;if(typeof e==`string`)return e!==``&&!ka.has(e.trim().toLowerCase())}const ja=[`FLOAT`,`FLOAT`],Ma=[`FLOAT`,`BOOLEAN`,`STRING`],Na={add:{spellings:[`+`],arity:2,precedence:5,associative:!0,overloads:[{operands:ja,result:`FLOAT`},{operands:[`STRING`,`STRING`],result:`STRING`},...[`FLOAT`,`BOOLEAN`].flatMap(e=>[{operands:[`STRING`,e],result:`STRING`},{operands:[e,`STRING`],result:`STRING`}])],needs:`adds numbers or joins text`,apply:([e,t])=>typeof e==`number`&&typeof t==`number`?e+t:`${Da(e)??``}${Da(t)??``}`},subtract:Pa(`-`,5,(e,t)=>e-t),multiply:{...Pa(`*`,6,(e,t)=>e*t),associative:!0},divide:Pa(`/`,6,(e,t)=>{if(t===0)throw new Sa(`Cannot divide by zero`);return e/t}),negate:{spellings:[`-`],arity:1,precedence:7,overloads:[{operands:[`FLOAT`],result:`FLOAT`}],needs:`needs numbers`,apply:([e])=>-Number(e)},equal:Ia(`==`,(e,t)=>e===t),notEqual:Ia(`!=`,(e,t)=>e!==t),less:Fa(`<`,(e,t)=>e<t),lessOrEqual:Fa(`<=`,(e,t)=>e<=t),greater:Fa(`>`,(e,t)=>e>t),greaterOrEqual:Fa(`>=`,(e,t)=>e>=t),and:La([`and`,`&&`],2,(e,t)=>e&&t),or:La([`or`,`||`],1,(e,t)=>e||t),not:{spellings:[`not`,`!`],arity:1,precedence:7,overloads:[{operands:[`BOOLEAN`],result:`BOOLEAN`}],needs:`needs true or false`,apply:([e])=>e!==!0},text:{spellings:[`text`],call:!0,arity:1,overloads:Ma.map(e=>({operands:[e],result:`STRING`})),needs:`needs a number, text, or true or false`,apply:([e])=>Da(e)??``},truthy:{spellings:[`truthy`],call:!0,arity:1,overloads:Ma.map(e=>({operands:[e],result:`BOOLEAN`})),needs:`needs a number, text, or true or false`,apply:([e])=>Aa(e)??!1},if:{spellings:[`if`],call:!0,arity:3,overloads:[`FLOAT`,`BOOLEAN`,`STRING`,`COLOR`].map(e=>({operands:[`BOOLEAN`,e,e],result:e})),needs:`needs true or false, then two values of the same type`,apply:([e,t,n])=>e===!0?t:n}};function Pa(e,t,n){return{spellings:[e],arity:2,precedence:t,overloads:[{operands:ja,result:`FLOAT`}],needs:`needs numbers`,apply:([e,t])=>n(Number(e),Number(t))}}function Fa(e,t){return{spellings:[e],arity:2,precedence:4,nonAssociative:!0,overloads:[{operands:ja,result:`BOOLEAN`}],needs:`needs numbers`,apply:([e,n])=>t(Number(e),Number(n))}}function Ia(e,t){return{spellings:[e],arity:2,precedence:3,nonAssociative:!0,overloads:Ma.map(e=>({operands:[e,e],result:`BOOLEAN`})),needs:`compares two numbers, two texts, or two true or false values`,apply:([e,n])=>t(e,n)}}function La(e,t,n){return{spellings:e,arity:2,precedence:t,associative:!0,overloads:[{operands:[`BOOLEAN`,`BOOLEAN`],result:`BOOLEAN`}],needs:`needs true or false`,apply:([e,t])=>n(e===!0,t===!0)}}const Ra=Object.keys(Na);function za(e){return new Map(Ra.filter(t=>e(Na[t])).flatMap(e=>Na[e].spellings.map(t=>[t,e])))}const Ba=za(({arity:e,call:t})=>e===2&&!t),Va=za(({arity:e,call:t})=>e===1&&!t);za(({call:e})=>e===!0),new Set([...Ba.keys(),...Va.keys()].filter(e=>/^\p{L}+$/u.test(e)));function Ha(e){return Object.hasOwn(Na,e)}function Ua(e){return Na[e].arity}function Wa(e){return Na[e].spellings[0]}function Ga(e){return Na[e].call===!0}new Set(Ra.flatMap(e=>{let{nonAssociative:t,precedence:n}=Na[e];return t&&n!==void 0?[n]:[]}));function Ka(e){return Na[e].overloads}function qa(e){let{call:t,needs:n}=Na[e],r=Wa(e);return{name:t?`${r}()`:r,needs:n}}function Ja(e,t){return Na[e].apply(t)}function Ya(e,t){let n=[];if(t.length!==Ua(e))return n;for(let{operands:r,result:i}of Ka(e)){let e=!0;for(let n=0;e&&n<r.length;n++)e=t[n]===void 0||t[n]===r[n];e&&!n.includes(i)&&n.push(i)}return n}function Xa(e,t){for(let n of Ka(e)){let{operands:e}=n,r=e.length===t.length;for(let n=0;r&&n<e.length;n++)r=e[n]===t[n];if(r)return n}}function Za(e,t){let n=Xa(e,t);if(n)return n.result;let r=Ua(e),{name:i,needs:a}=qa(e);throw t.length===r?new Sa(`${i} ${a}`):Ga(e)?new Sa(`${i} takes ${r} ${r===1?`value`:`values`}`):new Sa(`Wrong number of operands for ${e}`)}function Qa(e){let t={...e};return[`r`,`g`,`b`,`a`].every(e=>Number.isFinite(t[e]))}function $a(e){if(typeof e==`number`)return`FLOAT`;if(typeof e==`boolean`)return`BOOLEAN`;if(typeof e==`string`)return`STRING`;if(Qa(e))return`COLOR`;throw new Sa(`Formulas use numbers, text, true or false, and colors`)}function eo(e,t=()=>void 0){return Ta(e,{literal:$a,reference:t,operation:({operator:e},t)=>{if(t.every(e=>e!==void 0))return Za(e,t);let n=Ya(e,t);return n.length||Za(e,t.map(e=>e??`FLOAT`)),n.length===1?n[0]:void 0}})}function to(e){if(typeof e!=`number`)$a(e);else if(!Number.isFinite(e))throw new Sa(`Formula result must be finite`);return e}function no(e,t){return Ta(e,{literal:to,reference:e=>{let n=t(e);if(n===void 0)throw new Sa(`Cannot resolve variable ${e}`);return to(n)},operation:({operator:e},t)=>{if(!Ha(e))throw new Sa(`Unknown formula operator ${String(e)}`);return Za(e,t.map($a)),to(Ja(e,t))}})}const ro={lang:void 0,message:void 0,abortEarly:void 0,abortPipeEarly:void 0};/* @__NO_SIDE_EFFECTS__ */
function io(e){return e?{lang:e?.lang??void 0,message:e?.message,abortEarly:e?.abortEarly??void 0,abortPipeEarly:e?.abortPipeEarly??void 0}:ro}/* @__NO_SIDE_EFFECTS__ */
function ao(e){let t=typeof e;return t===`string`?`"${e}"`:t===`number`||t===`bigint`||t===`boolean`?`${e}`:t===`object`||t===`function`?(e&&Object.getPrototypeOf(e)?.constructor?.name)??`null`:t}function P(e,t,n,r,i){let a=i&&`input`in i?i.input:n.value,o=i?.expected??e.expects??null,s=i?.received??/* @__PURE__ */ ao(a),c={kind:e.kind,type:e.type,input:a,expected:o,received:s,message:`Invalid ${t}: ${o?`Expected ${o} but r`:`R`}eceived ${s}`,requirement:e.requirement,path:i?.path,issues:i?.issues,lang:r.lang,abortEarly:r.abortEarly,abortPipeEarly:r.abortPipeEarly},l=e.kind===`schema`,u=i?.message??e.message??(e.reference,c.lang,void 0)??(l?(c.lang,void 0):null)??r.message??(c.lang,void 0);u!==void 0&&(c.message=typeof u==`function`?u(c):u),l&&(n.typed=!1),n.issues?n.issues.push(c):n.issues=[c]}/* @__NO_SIDE_EFFECTS__ */
function oo(e,t){return e===t||Number.isNaN(e)&&Number.isNaN(t)}/* @__NO_SIDE_EFFECTS__ */
function so(e,t){return Object.prototype.hasOwnProperty.call(e,t)&&t!==`__proto__`&&t!==`prototype`&&t!==`constructor`}/* @__NO_SIDE_EFFECTS__ */
function co(e,t){let n=[...new Set(e)];return n.length>1?`(${n.join(` ${t} `)})`:n[0]??`never`}function lo(e){return e[`~standard`]={version:1,vendor:`valibot`,validate:t=>e[`~run`]({value:t},/* @__PURE__ */ io())},e}var uo=class extends Error{constructor(e){super(e[0].message),this.name=`ValiError`,this.issues=e}};/* @__NO_SIDE_EFFECTS__ */
function fo(e,t){return{kind:`validation`,type:`check`,reference:fo,async:!1,expects:null,requirement:e,message:t,"~run"(e,t){return e.typed&&!this.requirement(e.value)&&P(this,`input`,e,t),e}}}/* @__NO_SIDE_EFFECTS__ */
function po(e){return{kind:`validation`,type:`finite`,reference:po,async:!1,expects:null,requirement:Number.isFinite,message:e,"~run"(e,t){return e.typed&&!this.requirement(e.value)&&P(this,`finite`,e,t),e}}}/* @__NO_SIDE_EFFECTS__ */
function mo(e,t){return{kind:`validation`,type:`max_length`,reference:mo,async:!1,expects:`<=${e}`,requirement:e,message:t,"~run"(e,t){return e.typed&&e.value.length>this.requirement&&P(this,`length`,e,t,{received:`${e.value.length}`}),e}}}/* @__NO_SIDE_EFFECTS__ */
function ho(e,t){return{kind:`validation`,type:`max_value`,reference:ho,async:!1,expects:`<=${e instanceof Date?e.toJSON():/* @__PURE__ */ ao(e)}`,requirement:e,message:t,"~run"(e,t){return e.typed&&!(e.value<=this.requirement)&&P(this,`value`,e,t,{received:e.value instanceof Date?e.value.toJSON():/* @__PURE__ */ ao(e.value)}),e}}}/* @__NO_SIDE_EFFECTS__ */
function go(e,t){return{kind:`validation`,type:`min_length`,reference:go,async:!1,expects:`>=${e}`,requirement:e,message:t,"~run"(e,t){return e.typed&&e.value.length<this.requirement&&P(this,`length`,e,t,{received:`${e.value.length}`}),e}}}/* @__NO_SIDE_EFFECTS__ */
function _o(e,t){return{kind:`validation`,type:`min_value`,reference:_o,async:!1,expects:`>=${e instanceof Date?e.toJSON():/* @__PURE__ */ ao(e)}`,requirement:e,message:t,"~run"(e,t){return e.typed&&!(e.value>=this.requirement)&&P(this,`value`,e,t,{received:e.value instanceof Date?e.value.toJSON():/* @__PURE__ */ ao(e.value)}),e}}}/* @__NO_SIDE_EFFECTS__ */
function vo(e){return{kind:`validation`,type:`non_empty`,reference:vo,async:!1,expects:`!0`,message:e,"~run"(e,t){return e.typed&&e.value.length===0&&P(this,`length`,e,t,{received:`0`}),e}}}/* @__NO_SIDE_EFFECTS__ */
function yo(e,t){return{kind:`transformation`,type:`parse_json`,reference:yo,config:e,message:t,async:!1,"~run"(e,t){try{e.value=JSON.parse(e.value,this.config?.reviver)}catch(n){if(n instanceof Error)P(this,`JSON`,e,t,{received:`"${n.message}"`}),e.typed=!1;else throw n}return e}}}/* @__NO_SIDE_EFFECTS__ */
function bo(e,t){return{kind:`validation`,type:`regex`,reference:bo,async:!1,expects:`${e}`,requirement:e,message:t,"~run"(e,t){return e.typed&&!this.requirement.test(e.value)&&P(this,`format`,e,t),e}}}/* @__NO_SIDE_EFFECTS__ */
function xo(e){return{kind:`transformation`,type:`transform`,reference:xo,async:!1,operation:e,"~run"(e){return e.value=this.operation(e.value),e}}}/* @__NO_SIDE_EFFECTS__ */
function So(){return{kind:`transformation`,type:`trim`,reference:So,async:!1,"~run"(e){return e.value=e.value.trim(),e}}}/* @__NO_SIDE_EFFECTS__ */
function Co(e,t,n){return typeof e.fallback==`function`?e.fallback(t,n):e.fallback}/* @__NO_SIDE_EFFECTS__ */
function wo(e,t){return lo({...e,fallback:t,"~run"(t,n){let r=e[`~run`](t,n);return r.issues?{typed:!0,value:/* @__PURE__ */ Co(this,r,n)}:r}})}/* @__NO_SIDE_EFFECTS__ */
function To(e,t,n){return typeof e.default==`function`?e.default(t,n):e.default}/* @__NO_SIDE_EFFECTS__ */
function Eo(e,t){return lo({kind:`schema`,type:`array`,reference:Eo,expects:`Array`,async:!1,item:e,message:t,"~run"(e,t){let n=e.value;if(Array.isArray(n)){e.typed=!0,e.value=[];for(let r=0;r<n.length;r++){let i=n[r],a=this.item[`~run`]({value:i},t);if(a.issues){let o={type:`array`,origin:`value`,input:n,key:r,value:i};for(let t of a.issues)t.path?t.path.unshift(o):t.path=[o],e.issues?.push(t);if(e.issues||=a.issues,t.abortEarly){e.typed=!1;break}}a.typed||(e.typed=!1),e.value.push(a.value)}}else P(this,`type`,e,t);return e}})}/* @__NO_SIDE_EFFECTS__ */
function Do(e){return lo({kind:`schema`,type:`boolean`,reference:Do,expects:`boolean`,async:!1,message:e,"~run"(e,t){return typeof e.value==`boolean`?e.typed=!0:P(this,`type`,e,t),e}})}/* @__NO_SIDE_EFFECTS__ */
function Oo(e,t){return lo({kind:`schema`,type:`custom`,reference:Oo,expects:`unknown`,async:!1,check:e,message:t,"~run"(e,t){return this.check(e.value)?e.typed=!0:P(this,`type`,e,t),e}})}/* @__NO_SIDE_EFFECTS__ */
function ko(e){return lo({kind:`schema`,type:`lazy`,reference:ko,expects:`unknown`,async:!1,getter:e,"~run"(e,t){return this.getter(e.value)[`~run`](e,t)}})}/* @__NO_SIDE_EFFECTS__ */
function Ao(e,t){return lo({kind:`schema`,type:`literal`,reference:Ao,expects:/* @__PURE__ */ ao(e),async:!1,literal:e,message:t,"~run"(e,t){return/* @__PURE__ */ oo(e.value,this.literal)?e.typed=!0:P(this,`type`,e,t),e}})}/* @__NO_SIDE_EFFECTS__ */
function jo(e,t){return lo({kind:`schema`,type:`loose_object`,reference:jo,expects:`Object`,async:!1,entries:e,message:t,"~run"(e,t){let n=e.value;if(n&&typeof n==`object`){e.typed=!0,e.value={};for(let r in this.entries){let i=this.entries[r];if(r in n||(i.type===`exact_optional`||i.type===`optional`||i.type===`nullish`)&&i.default!==void 0){let a=r in n?n[r]:/* @__PURE__ */ To(i),o=i[`~run`]({value:a},t);if(o.issues){let i={type:`object`,origin:`value`,input:n,key:r,value:a};for(let t of o.issues)t.path?t.path.unshift(i):t.path=[i],e.issues?.push(t);if(e.issues||=o.issues,t.abortEarly){e.typed=!1;break}}o.typed||(e.typed=!1),e.value[r]=o.value}else if(i.fallback!==void 0)e.value[r]=/* @__PURE__ */ Co(i);else if(i.type!==`exact_optional`&&i.type!==`optional`&&i.type!==`nullish`&&(P(this,`key`,e,t,{input:void 0,expected:`"${r}"`,path:[{type:`object`,origin:`key`,input:n,key:r,value:n[r]}]}),t.abortEarly))break}if(!e.issues||!t.abortEarly)for(let t in n)/* @__PURE__ */ so(n,t)&&!Object.prototype.hasOwnProperty.call(this.entries,t)&&(e.value[t]=n[t])}else P(this,`type`,e,t);return e}})}/* @__NO_SIDE_EFFECTS__ */
function Mo(e,t){return lo({kind:`schema`,type:`nullable`,reference:Mo,expects:`(${e.expects} | null)`,async:!1,wrapped:e,default:t,"~run"(e,t){return e.value===null&&(this.default!==void 0&&(e.value=/* @__PURE__ */ To(this,e,t)),e.value===null)?(e.typed=!0,e):this.wrapped[`~run`](e,t)}})}/* @__NO_SIDE_EFFECTS__ */
function F(e){return lo({kind:`schema`,type:`number`,reference:F,expects:`number`,async:!1,message:e,"~run"(e,t){return typeof e.value==`number`&&!isNaN(e.value)?e.typed=!0:P(this,`type`,e,t),e}})}/* @__NO_SIDE_EFFECTS__ */
function I(e,t){return lo({kind:`schema`,type:`object`,reference:I,expects:`Object`,async:!1,entries:e,message:t,"~run"(e,t){let n=e.value;if(n&&typeof n==`object`){e.typed=!0,e.value={};for(let r in this.entries){let i=this.entries[r];if(r in n||(i.type===`exact_optional`||i.type===`optional`||i.type===`nullish`)&&i.default!==void 0){let a=r in n?n[r]:/* @__PURE__ */ To(i),o=i[`~run`]({value:a},t);if(o.issues){let i={type:`object`,origin:`value`,input:n,key:r,value:a};for(let t of o.issues)t.path?t.path.unshift(i):t.path=[i],e.issues?.push(t);if(e.issues||=o.issues,t.abortEarly){e.typed=!1;break}}o.typed||(e.typed=!1),e.value[r]=o.value}else if(i.fallback!==void 0)e.value[r]=/* @__PURE__ */ Co(i);else if(i.type!==`exact_optional`&&i.type!==`optional`&&i.type!==`nullish`&&(P(this,`key`,e,t,{input:void 0,expected:`"${r}"`,path:[{type:`object`,origin:`key`,input:n,key:r,value:n[r]}]}),t.abortEarly))break}}else P(this,`type`,e,t);return e}})}/* @__NO_SIDE_EFFECTS__ */
function L(e,t){return lo({kind:`schema`,type:`optional`,reference:L,expects:`(${e.expects} | undefined)`,async:!1,wrapped:e,default:t,"~run"(e,t){return e.value===void 0&&(this.default!==void 0&&(e.value=/* @__PURE__ */ To(this,e,t)),e.value===void 0)?(e.typed=!0,e):this.wrapped[`~run`](e,t)}})}/* @__NO_SIDE_EFFECTS__ */
function No(e,t){return lo({kind:`schema`,type:`picklist`,reference:No,expects:/* @__PURE__ */ co(e.map(ao),`|`),async:!1,options:e,message:t,"~run"(e,t){return this.options.includes(e.value)?e.typed=!0:P(this,`type`,e,t),e}})}/* @__NO_SIDE_EFFECTS__ */
function Po(e,t,n){return lo({kind:`schema`,type:`record`,reference:Po,expects:`Object`,async:!1,key:e,value:t,message:n,"~run"(e,t){let n=e.value;if(n&&typeof n==`object`){e.typed=!0,e.value={};for(let r in n)if(/* @__PURE__ */ so(n,r)){let i=n[r],a=this.key[`~run`]({value:r},t);if(a.issues){let o={type:`object`,origin:`key`,input:n,key:r,value:i};for(let t of a.issues)t.path=[o],e.issues?.push(t);if(e.issues||=a.issues,t.abortEarly){e.typed=!1;break}}let o=this.value[`~run`]({value:i},t);if(o.issues){let a={type:`object`,origin:`value`,input:n,key:r,value:i};for(let t of o.issues)t.path?t.path.unshift(a):t.path=[a],e.issues?.push(t);if(e.issues||=o.issues,t.abortEarly){e.typed=!1;break}}a.typed&&o.typed||(e.typed=!1),a.typed&&(e.value[a.value]=o.value)}}else P(this,`type`,e,t);return e}})}/* @__NO_SIDE_EFFECTS__ */
function R(e){return lo({kind:`schema`,type:`string`,reference:R,expects:`string`,async:!1,message:e,"~run"(e,t){return typeof e.value==`string`?e.typed=!0:P(this,`type`,e,t),e}})}/* @__NO_SIDE_EFFECTS__ */
function Fo(e){let t;if(e)for(let n of e)if(t)for(let e of n.issues)t.push(e);else t=n.issues;return t}/* @__NO_SIDE_EFFECTS__ */
function Io(e,t){return lo({kind:`schema`,type:`union`,reference:Io,expects:/* @__PURE__ */ co(e.map(e=>e.expects),`|`),async:!1,options:e,message:t,"~run"(e,t){let n,r,i;for(let a of this.options){let o=a[`~run`]({value:e.value},t);if(o.typed){if(o.issues)r?r.push(o):r=[o];else{n=o;break}}else i?i.push(o):i=[o]}if(n)return n;if(r){if(r.length===1)return r[0];P(this,`type`,e,t,{issues:/* @__PURE__ */ Fo(r)}),e.typed=!0}else if(i?.length===1)return i[0];else P(this,`type`,e,t,{issues:/* @__PURE__ */ Fo(i)});return e}})}/* @__NO_SIDE_EFFECTS__ */
function Lo(){return lo({kind:`schema`,type:`unknown`,reference:Lo,expects:`unknown`,async:!1,"~run"(e){return e.typed=!0,e}})}function Ro(e,t,n){let r=e[`~run`]({value:t},/* @__PURE__ */ io(n));if(r.issues)throw new uo(r.issues);return r.value}/* @__NO_SIDE_EFFECTS__ */
function z(...e){return lo({...e[0],pipe:e,"~run"(t,n){for(let r of e)if(r.kind!==`metadata`){if(t.issues&&(r.kind===`schema`||r.kind===`transformation`)){t.typed=!1;break}t.issues&&(n.abortEarly||n.abortPipeEarly)||(t=r[`~run`](t,n))}return t}})}/* @__NO_SIDE_EFFECTS__ */
function zo(e,t,n){let r=e[`~run`]({value:t},/* @__PURE__ */ io(n));return{typed:r.typed,success:!r.issues,output:r.value,issues:r.issues}}const Bo=/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ po()),Vo=/* @__PURE__ */ I({r:Bo,g:Bo,b:Bo,a:Bo}),Ho=/* @__PURE__ */ I({aliasId:/* @__PURE__ */ R()}),Uo=/* @__PURE__ */ I({expression:/* @__PURE__ */ Ao(`COMPOSE_COLOR`),color:/* @__PURE__ */ Io([Ho,Vo]),opacity:/* @__PURE__ */ Io([Ho,Bo])});function Wo(e){return typeof e==`object`&&`expression`in e&&e.expression===`UNSUPPORTED`}function Go(e){if(Wo(e))return ci(e.references);if(typeof e!=`object`)return[];if(`aliasId`in e)return[e.aliasId];if(`expression`in e&&e.expression===`FORMULA`){let t=[];return Ea(e.value,e=>(t.push(e),e)),t}return`expression`in e?[...Go(e.color),...Go(e.opacity)]:[]}function Ko(e,t){if(Wo(e))return;if(typeof e!=`object`)return e;if(`aliasId`in e)return t(e.aliasId);if(!(`expression`in e))return e;if(e.expression===`FORMULA`){let n=no(e.value,t);if($a(n)!==e.type)throw new Sa(`Wrong formula result type`);return n}let n=Ro(Uo,e),r=`aliasId`in n.color?t(n.color.aliasId):n.color,i=typeof n.opacity==`object`?t(n.opacity.aliasId):n.opacity;if(r&&typeof r==`object`&&Object.values(r).every(Number.isFinite)&&typeof i==`number`&&Number.isFinite(i))return{...r,a:Math.min(1,Math.max(0,i/100))}}function qo(e,t){return e.variableCollections.get(t)?.defaultModeId??``}function Jo(e,t,n){return Yo(e,t,n)??qo(e,n)}function Yo(e,t,n){let r=e.nodes.get(t);for(;r;){let t=r.variableModes[n];if(t)return t;r=r.parentId?e.nodes.get(r.parentId):void 0}return null}function Xo(e,t){let n=[...t],r=/* @__PURE__ */ new Set,i=/* @__PURE__ */ new Set;for(let t=n.pop();t!==void 0;t=n.pop()){if(r.has(t))continue;r.add(t);let a=e.variables.get(t);if(a){i.add(a.collectionId);for(let e of Object.values(a.valuesByMode))Ur(n,Go(e))}}return i}function Zo(e,t,n,r){let i=e.variables.get(t);return ns(e,t,t=>n&&i?.collectionId===t?n:qo(e,t),r)}var Qo=class extends Sa{code;variableId;name=`VariableResolutionError`;constructor(e,t,n){super(n),this.code=e,this.variableId=t}};const $o={FLOAT:`number`,BOOLEAN:`boolean`,STRING:`string`,COLOR:`object`};function es(e,t,n,r=/* @__PURE__ */ new Set,i,a){let o=i?.get(t);if(o!==void 0)return o;if(r.has(t))throw new Qo(`cycle`,t,`Circular variable reference`);if(r.size>=64)throw new Qo(`depth`,t,`Too many linked variables`);let s=e.variables.get(t);if(!s)throw new Qo(`missing-variable`,t,`Missing variable: ${t}`);let c=a?.get(t)??as(e,s,n(s.collectionId));if(c===void 0)throw new Qo(`missing-value`,t,`Missing value: ${s.name}`);return ts(e,s,c,n,r,i,a)}function ts(e,t,n,r,i,a,o){let s=t.id;i.add(s);try{let c=Ko(n,t=>es(e,t,r,i,a,o));if(c===void 0||typeof c!==$o[t.type])throw new Qo(`type`,s,`Wrong result type: ${t.name}`);if(typeof c==`number`&&!Number.isFinite(c))throw new Qo(`non-finite`,s,`Non-finite value: ${t.name}`);return a?.set(s,c),c}finally{i.delete(s)}}function ns(e,t,n,r,i){let a=i?.get(t);if(a!==void 0)return a;let o=e.variables.get(t);if(!o)return;let s=t;for(let a=r?.size??0;a<64;a++){let a=s===t?o:e.variables.get(s);if(!a||r?.has(s))return;let c=as(e,a,n(a.collectionId));if(typeof c==`object`&&`aliasId`in c)s=c.aliasId;else return is(typeof c==`object`&&`expression`in c?rs(e,a,c,n,r,i):c,o.type)}}function rs(e,t,n,r,i,a){try{return ts(e,t,n,r,i??/* @__PURE__ */ new Set,a??/* @__PURE__ */ new Map)}catch{return}}function is(e,t){if(e!==void 0&&typeof e===$o[t]&&(typeof e!=`object`||`r`in e))return typeof e==`number`&&!Number.isFinite(e)?void 0:e}function as(e,t,n){let r=t.valuesByMode;if(Object.hasOwn(r,n))return r[n];let i=e.variableCollections.get(t.collectionId)?.defaultModeId??``;return Object.hasOwn(r,i)?r[i]:Object.values(r).at(0)}function os(e,t){let n=Zo(e,t);if(n&&typeof n==`object`&&`r`in n)return n}function ss(e,t){let n=Zo(e,t);return typeof n==`number`?n:void 0}function cs(e,t,n){let r=us(e,t,n);if(r&&typeof r==`object`&&`r`in r)return r}function ls(e,t,n){let r=us(e,t,n);return typeof r==`number`?r:void 0}function us(e,t,n){return ns(e,n,n=>Jo(e,t,n))}function ds(e,t,n){let r=us(e,t,n);return typeof r==`string`?r:void 0}function fs(e,t){let n=[],r=[...t];for(let t=r.pop();t!==void 0;t=r.pop()){let i=e.getNode(t);if(i){n.push(i);for(let e of i.childIds)r.push(e)}}return n}const ps=/* @__PURE__ */ new WeakMap,ms=[`fills`,`strokes`];function hs(e){let t=[];for(let[n,r]of Object.entries(e.boundVariables)){let i=b(n);i&&e[i.list].at(i.index)&&t.push({field:n,...i,variableId:r})}return t}function gs(e){for(let t in e.boundVariables)if(b(t))return!0;return!1}function _s(e){return{r:e.color.r,g:e.color.g,b:e.color.b,a:e.opacity}}const vs=1e-6;function ys(e,t){return Math.abs(e.r-t.r)<=vs&&Math.abs(e.g-t.g)<=vs&&Math.abs(e.b-t.b)<=vs&&Math.abs(e.a-t.a)<=vs}function bs(e,t,n){let r={};for(let i of Xo(e,[n]))r[i]=Yo(e,t.id,i);return r}function xs(e,t,n,r,i){let a=ps.get(e)?.get(t.field);return a?.variableId===t.variableId?!ys(a.color,r)||!N(a.modes,i):!ys(_s(n),r)}function Ss(e,t){let n=ps.get(e);n&&ps.set(t,new Map(n))}function Cs(e,t,n,r){let i=ps.get(e);i||(i=/* @__PURE__ */ new Map,ps.set(e,i)),i.set(t.field,{variableId:t.variableId,color:{...n},modes:r})}function ws(e,t){e.color={...t,a:1},e.opacity=t.a}function Ts(e,t){return ys(_s(e),t)&&e.color.a===1}function Es(e,t,n){let r={copied:!1},i=e.closest(t.id,e=>e.type===`INSTANCE`&&(r.copied=!0,ze(e.instanceOverrides,e.id,t.id,n)));return r.copied&&!i}function Ds(e,t,n){let r=ms.every(r=>!n[r]||Es(e,t,r)),i=()=>e.updateNode(t.id,n);r?e.applyComponentDerivedDuring(i):i()}function Os(e,t,n){let r,i;for(let a of hs(t)){let o=e.resolveColorVariableForNode(t.id,a.variableId),s=t[a.list].at(a.index);if(!o||!s)continue;let c=bs(e,t,a.variableId),l=xs(t,a,s,o,c);Cs(t,a,o,c),!n(a.field)&&!l||Ts(s,o)||(a.list===`fills`?(r??=Qt(t.fills),ws(r[a.index],o)):(i??=$t(t.strokes),ws(i[a.index],o)))}let a={};r&&(a.fills=r),i&&(a.strokes=i),(r||i)&&Ds(e,t,a)}const ks=()=>!1,As=()=>!0;function js(e,t){gs(t)&&Os(e,t,ks)}function Ms(e,t,n){b(n)&&Os(e,t,e=>e===n)}function Ns(e,t){for(let n of fs(e,[t]))gs(n)&&Os(e,n,As)}function Ps(e,t){for(let n of fs(e,[t]))js(e,n)}function Fs(e,t,n){for(let r of hs(t)){if(!n[r.list])continue;let i=e.resolveColorVariableForNode(t.id,r.variableId);i&&Cs(t,r,i,bs(e,t,r.variableId))}}function Is(e,t,n){if(e.isApplyingImportedState||e.variableCollections.size===0)return;let r=e.nodes.get(t)?.parentId;if(!r)return;let i=n&&e.nodes.has(n)?n:null,a=new Set([...e.variableCollections.keys()].filter(t=>!i||Yo(e,i,t)!==Yo(e,r,t)));if(a.size===0)return;let o=/* @__PURE__ */ new Map,s=t=>{let n=o.get(t);return n===void 0&&(n=[...Xo(e,[t])].some(e=>a.has(e)),o.set(t,n)),n};for(let n of fs(e,[t]))hs(n).some(e=>s(e.variableId))&&Os(e,n,ks)}function Ls(e,t,n){return e[n].some((r,i)=>{let a=`${n}/${i}/color`;return a in t&&t[a]!==e.boundVariables[a]})}function Rs(e,t,n){let r=n.boundVariables??t.boundVariables;for(let i of ms)!n[i]&&Ls(t,r,i)&&Object.assign(n,{[i]:i===`fills`?Qt(t.fills):$t(t.strokes)}),n[i]?.forEach((n,a)=>{let o=`${i}/${a}/color`,s=r[o];if(!s)return;let c={field:o,list:i,index:a,variableId:s},l=t[i].at(a),u=l!==void 0&&t.boundVariables[o]===s;u&&(n.color={...l.color},n.opacity=l.opacity);let d=e.resolveColorVariableForNode(t.id,s);if(!d)return;let f=bs(e,t,s);(!u||xs(t,c,l,d,f))&&ws(n,d),Cs(t,c,d,f)})}function zs(e,t){let n=t=>({x:e[0]*t.x+e[1]*t.y,y:e[3]*t.x+e[4]*t.y});return{vertices:t.vertices.map(t=>({...t,x:e[0]*t.x+e[1]*t.y+e[2],y:e[3]*t.x+e[4]*t.y+e[5]})),segments:t.segments.map(e=>({...e,tangentStart:n(e.tangentStart),tangentEnd:n(e.tangentEnd)})),regions:t.regions.map(e=>rn(e))}}function Bs(e){let t={x:0,y:0};return{vertices:e.vertices,segments:e.segments.map(e=>({start:e.start,end:e.end,tangentStart:e.tangentStart??{...t},tangentEnd:e.tangentEnd??{...t}})),regions:e.regions??[]}}function Vs(e,t){let n=/* @__PURE__ */ new Set,r=t.componentId?e.getNode(t.componentId):void 0;for(;r?.type===`INSTANCE`&&r.componentId&&!n.has(r.id);)n.add(r.id),r=e.getNode(r.componentId);return r?.type===`COMPONENT`?r:void 0}function Hs(e,t){let n=e.instanceOverrides.self;if(t===`fills`||t===`fillStyleId`)return n.has(t)||n.has(`fills`);let r=De(t);return r!==null&&b(r)?.list===`fills`&&(n.has(t)||n.has(`boundVariables`)||n.has(`fills`))}function Us(e,t,n){if(t.type!==`INSTANCE`||n.type!==`INSTANCE`)return t;let r=Vs(e,t),i=Vs(e,n);if(!r||!i||r.id===i.id)return t;let a=(e,t)=>Object.fromEntries([...Object.entries(e).filter(([e])=>!e.startsWith(`fills/`)),...Object.entries(t).filter(([e])=>e.startsWith(`fills/`))]);return{...t,fills:i.fills,fillStyleId:i.fillStyleId,boundVariables:a(t.boundVariables,i.boundVariables),variableBindingScales:a(t.variableBindingScales,i.variableBindingScales)}}function Ws(e,t){let n=e.nodes.get(t);for(;n;){if(n.type===`INSTANCE`)return n;n=n.parentId?e.nodes.get(n.parentId):void 0}}function Gs(e){return e.componentPropertyReferences.find(e=>e.field===`SLOT_CONTENT`)?.propertyId}function Ks(e,t,n=Gs(t)){if(!n)return!1;let r=t.parentId?e.nodes.get(t.parentId):void 0;for(;r&&r.type!==`INSTANCE`;)r=r.parentId?e.nodes.get(r.parentId):void 0;return!!r&&Object.hasOwn(r.componentPropertyAssignments,n)}function qs(e,t,n){let r=Vs(e,t);return[r,r?.parentId?e.nodes.get(r.parentId):void 0].flatMap(e=>e?.componentPropertyDefinitions??[]).find(e=>e.id===n&&e.type===`SLOT`)?.name}function Js(e,t){let n=[],r=t=>{for(let i of t.childIds){let t=e.nodes.get(i);t&&(Gs(t)?n.push(t):t.type!==`INSTANCE`&&r(t))}};return r(t),n}function Ys(e,t){let n=[],r=t=>{for(let i of t.childIds){let t=e.nodes.get(i);t&&!Gs(t)&&(t.type===`INSTANCE`?n.push(t):r(t))}};return r(t),n}function Xs(e,t,n){let r=t;for(let t of n)r&&=Ys(e,r).find(e=>e.name===t);return r}function Zs(e,t){let n={slots:[],propertyIds:[]},r=(i,a)=>{for(let t of Ys(e,i))r(t,[...a,t.name]);for(let r of Js(e,i)){let o=Gs(r);if(!o||!Object.hasOwn(i.componentPropertyAssignments,o))continue;i.id===t.id&&n.propertyIds.push(o);let s=qs(e,i,o),c=[...a,s].join(`\0`);if(!s||n.slots.some(e=>[...e.path,e.name].join(`\0`)===c))continue;let l=[...r.childIds];for(let n of l)e.insertChildAt(n,t.id,t.childIds.length);n.slots.push({path:a,name:s,content:l,ownerId:i.id,propertyId:o})}};return r(t,[]),n}function Qs(e,t,n){return(e.id!==n.ownerId||t!==n.propertyId)&&Object.hasOwn(e.componentPropertyAssignments,t)}function $s(e,t,n){if(n.slots.length!==0||n.propertyIds.length!==0){e.updateNode(t.id,{componentPropertyAssignments:Object.fromEntries(Object.entries(t.componentPropertyAssignments).filter(([e])=>!n.propertyIds.includes(e)))});for(let r of n.slots){let n=Xs(e,t,r.path),i=n&&Js(e,n).find(t=>{let i=Gs(t);return!!i&&qs(e,n,i)===r.name}),a=i&&Gs(i);if(!n||!i||!a||Qs(n,a,r))for(let t of r.content)e.deleteNode(t);else{for(let t of Array.from(i.childIds))e.deleteNode(t);for(let[t,n]of r.content.entries())e.insertChildAt(n,i.id,t);e.updateNode(n.id,{componentPropertyAssignments:{...n.componentPropertyAssignments,[a]:``}})}}}}const ec=[`text`,`fontSize`,`fontFamily`,`fontWeight`,`italic`,`letterSpacing`,`styleRuns`,`fontVariations`,`opticalSizeFromFontSize`,`fontFeatures`,`textParagraphs`,`listSpacing`,`paragraphSpacing`,`paragraphIndent`,`hangingList`,`leadingTrim`],tc=[...ec,`lineHeight`,`textCase`,`textDirection`,`textAlignHorizontal`,`textAlignVertical`],nc=[`width`,`height`,`textAutoResize`,`maxLines`],rc=[`fontFamily`,`fontSize`,`fontWeight`,`italic`,`lineHeight`,`letterSpacing`,`paragraphSpacing`,`paragraphIndent`,`textAlignHorizontal`,`textAlignVertical`,`textCase`,`textDecoration`,`textDecorationStyle`,`textDecorationThickness`,`textUnderlineOffset`,`textDecorationFills`,`textDecorationSkipInk`,`fontFeatures`,`fontVariations`,`opticalSizeFromFontSize`];function ic(e){return e===`VERTICAL`?`VERTICAL`:`HORIZONTAL`}function ac(e,t){if(e&&e.layoutMode!==`NONE`&&t.layoutPositioning!==`ABSOLUTE`)return e}function oc(e,t){return t.parentId?e.getNode(t.parentId):void 0}function sc(e,t,n){return e.layoutMode===`NONE`?!1:n===ic(e.layoutMode)?t.layoutGrow>0:t.layoutAlignSelf===`STRETCH`||t.layoutAlignSelf===`AUTO`&&e.layoutMode!==`GRID`&&e.counterAxisAlign===`STRETCH`}function cc(e,t){if(e.layoutMode!==`NONE`)return t===ic(e.layoutMode)?`primaryAxisSizing`:`counterAxisSizing`}function lc(e,t){return e===`WIDTH_AND_HEIGHT`||t===`VERTICAL`&&e===`HEIGHT`}function uc(e,t){if(e.type===`TEXT`)return lc(e.textAutoResize,t);let n=cc(e,t);return n!==void 0&&e[n]===`HUG`}function dc(e,t,n){return fc(oc(e,t),t,n)}function fc(e,t,n){let r=ac(e,t);return r&&sc(r,t,n)?`FILL`:uc(t,n)&&(r||t.layoutMode!==`NONE`)?`HUG`:`FIXED`}const pc=/* @__PURE__ */ new Set([`FRAME`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`]);function mc(e,t,n){return e?.nodeId===null?{...e,position:{x:e.position.x-t,y:e.position.y-n}}:e}function hc(e){let t=e.filter(e=>e.visible),n=xr(t,br);return n.length===0?t:[...t.slice(0,n[0].start),...n.flatMap(e=>t.slice(e.start,e.maskedStart))]}function gc(e,t,n,r){let i=hc(t);return i.length>0?st(i,n,e):{x:r.x,y:r.y,width:0,height:0}}function _c(e,t,n){let r={x:e.x-t,y:e.y-n};return e.type===`CONNECTOR`?{...r,connectorStart:mc(e.connectorStart,t,n),connectorEnd:mc(e.connectorEnd,t,n)}:r}function vc(e){return e.rotation!==0||e.flipX||e.flipY}function yc(e,t,n,r,i){if(!vc(t)){let a=(t.type===`BOOLEAN_OPERATION`?i.booleanBounds?.(t):null)??gc(e,r,n,t);return{box:a,shift:{x:a.x-t.x,y:a.y-t.y}}}if(t.type===`BOOLEAN_OPERATION`)return null;let a=gc(e,r,t.id,{x:0,y:0}),[o,s]=A.mapPoints(ut(t),[a.x,a.y]),c={...t,width:a.width,height:a.height},[l,u]=A.mapPoints(ut(c,{x:0,y:0}),[0,0]);return{box:{x:o-l,y:s-u,width:a.width,height:a.height},shift:{x:a.x,y:a.y}}}function bc(e,t){return Math.abs(e-t)<=1e-9*Math.max(1,Math.abs(t))}function xc(e,t,n,r={}){if(!t.parentId)return null;let i=yc(e,t,t.parentId,n,r);if(!i)return null;let{box:a,shift:o}=i;if(bc(o.x,0)&&bc(o.y,0)&&bc(a.width,t.width)&&bc(a.height,t.height))return null;let s=/* @__PURE__ */ new Map([[t.id,a]]);for(let e of n)s.set(e.id,_c(e,o.x,o.y));return s}function Sc(e){let t=e.targetAspectRatio;return!t||!(t.x>0)||!(t.y>0)||e.type===`TEXT`&&e.textAutoResize!==`NONE`?null:t.x/t.y}function Cc(e){let t=e.derivedTextGlyphs??[];return t.length===0?!1:!!e.textPathData||!!e.textPathBox||t.some(e=>(e.rotation??0)!==0)}[...pc,...$e];function wc(e,t,n,r,i){let a=Math.round(r)-Math.round(n);if(i===`MAX`)return{position:e+a,size:t};if(i===`CENTER`)return{position:e+Math.round(r/2)-Math.round(n/2),size:t};if(i===`STRETCH`){let n=t+a;return n===0?{position:e,size:t}:n>0?{position:e,size:n}:{position:e+n,size:-n,flipped:!0}}if(i===`SCALE`&&n>0){let i=r/n;return{position:e*i,size:t*i}}return{position:e,size:t}}const Tc=/* @__PURE__ */ new Set([`STRETCH`,`SCALE`]);function Ec(e,t,n){return n===`MAX`?{position:e.position+e.size-t,size:t}:n===`CENTER`?{position:e.position+(e.size-t)/2,size:t}:{position:e.position,size:t}}function Dc(e,t,n,r){let i=Ec({position:e.x,size:e.width},t.width,n),a=Ec({position:e.y,size:e.height},t.height,r);return{x:i.position,y:a.position,width:i.size,height:a.size}}function Oc(e,t,n,r,i){let a=Tc.has(n);return i===null||a===Tc.has(r)?{x:e,y:t}:a?{x:e,y:Ec(t,e.size/i,r)}:{x:Ec(e,t.size*i,n),y:t}}function kc(e,t,n,r,i,a=null){let{x:o,y:s}=Oc(wc(e.x,e.width,t.width,n.width,r),wc(e.y,e.height,t.height,n.height,i),r,i,a),c={x:o.position,y:s.position,width:o.size,height:s.size};return o.flipped&&(c.flipsX=!0),s.flipped&&(c.flipsY=!0),c}function Ac(e,t,n=!1,r=!1){let i={},a=e.flipX!==n,o=e.flipY!==r;return a!==t.flipX&&(i.flipX=a),o!==t.flipY&&(i.flipY=o),i}const jc=new Set(ec);function Mc(e,t,n,r){let i={...t,...r};if(i.type===`TEXT`){if(tc.every(e=>N(i[e],n[e])))return{width:!1,height:!1};let e=i.textAutoResize;return{width:e===`WIDTH_AND_HEIGHT`,height:e===`WIDTH_AND_HEIGHT`||e===`HEIGHT`}}let a=t=>{let n=dc(e,i,t);return n===`FILL`||n===`HUG`&&i.layoutMode!==`NONE`};return{width:a(`HORIZONTAL`),height:a(`VERTICAL`)}}function Nc(e,t,n,r,i){let a=Mc(e,n,r,t);if(a.width&&Reflect.deleteProperty(t,`width`),a.height&&Reflect.deleteProperty(t,`height`),!i)return;let o={...n,...t},s=Dc(i.placed,o,o.horizontalConstraint,o.verticalConstraint);i.x&&o.width!==i.placed.width&&(t.x=s.x),i.y&&o.height!==i.placed.height&&(t.y=s.y)}function Pc(e,t){t.type===`TEXT`&&t.derivedLayout&&Object.keys(e).some(e=>jc.has(e))&&(e.derivedLayout=null)}function Fc(e,t){return{instanceId:e,overrides:t,matched:/* @__PURE__ */ new Set,leftovers:/* @__PURE__ */ new Set}}function Ic(e,t){return Re(t.overrides,t.instanceId,e)}function Lc(e,t,n){if(t.type===`INSTANCE`||ze(n.overrides,n.instanceId,t.id,`componentId`))return!1;let r=t.componentId?e.nodes.get(t.componentId):void 0;return!r||!Ks(e,t,Gs(r))}function Rc(e,t){if(t.copies)return t.copies;let n=/* @__PURE__ */ new Map,r=i=>{for(let a of i.childIds){let i=e.nodes.get(a);if(!i)continue;let o=Ic(i,t);o&&n.set(o,[...n.get(o)??[],i]),Lc(e,i,t)&&r(i)}},i=e.nodes.get(t.instanceId);return i&&r(i),t.copies=n,n}function zc(e,t,n,r){return Rc(e,t).get(n)?.find(n=>!t.matched.has(n.id)&&e.nodes.has(n.id)&&n.id!==r&&!e.isDescendant(r,n.id))}function Bc(e,t,n){let r=Rc(e,t);return r.size!==0&&(e.nodes.get(n)?.childIds??[]).some(n=>r.get(n)?.some(e=>!t.matched.has(e.id))||Bc(e,t,n))}const Vc=/* @__PURE__ */ new WeakMap;function Hc(e){let t=Vc.get(e);return t||(t={byInstance:/* @__PURE__ */ new Map,removals:[]},Vc.set(e,t)),t}function Uc(e,t){if(t.keys.length===0)return;let n=Hc(e);for(n.removals.push(t);n.removals.length>200;){let e=n.removals.shift();for(let[t,r]of e?.keys??[]){let i=n.byInstance.get(t);i&&i.get(r)?.removals===e&&(i.delete(r),i.size===0&&n.byInstance.delete(t))}}}const Wc=/* @__PURE__ */ new WeakMap;function Gc(e,t){let n=Wc.get(e);if(n)return t(n);let r={keys:[]};Wc.set(e,r);try{return t(r)}finally{Wc.delete(e),Uc(e,r)}}function Kc(e,t,n,r){let i=Hc(e),a=i.byInstance.get(t.instanceId),o=a?.get(n);if(!a||!o)return;a.delete(n),a.size===0&&i.byInstance.delete(t.instanceId);let s=o.nodes.at(0);if(s&&!o.nodes.some(t=>e.nodes.has(t.id))){for(let t of o.nodes){let{id:n,type:i,parentId:a,childIds:o,...c}=structuredClone(t);e.createNodeWithId(n,i,n===s.id?r:a,c)}for(let[e,n]of o.overrides)t.overrides.descendants.set(e,new Map(n));return e.nodes.get(s.id)}}function qc(e,t,n){let r=Hc(e);for(let i of t.leftovers){let a=e.nodes.get(i),o=a?Ic(a,t):void 0;if(!a||!o||t.matched.has(i))continue;let s=[],c=t=>{s.push(structuredClone(t));for(let n of t.childIds){let t=e.nodes.get(n);t&&c(t)}};c(a);let l=/* @__PURE__ */ new Map;for(let e of s){let n=t.overrides.descendants.get(e.id);n&&l.set(e.id,new Map(n)),t.overrides.descendants.delete(e.id)}let u=r.byInstance.get(t.instanceId);u||(u=/* @__PURE__ */ new Map,r.byInstance.set(t.instanceId,u)),u.set(o,{nodes:s,overrides:l,removals:n}),n.keys.push([t.instanceId,o]),e.deleteNode(i)}t.leftovers.clear()}function Jc(e,t){let n=/* @__PURE__ */ new Set;return e.closest(t,t=>{if(t.type===`COMPONENT`&&n.add(t.id),t.type===`INSTANCE`){let r=Vs(e,t);r&&n.add(r.id)}return!1}),n}function Yc(e,t,n){let r=Jc(e,n);if(r.size===0)return!1;let i=/* @__PURE__ */ new Set;function a(t){if(r.has(t))return!0;if(i.has(t))return!1;i.add(t);let n=e.getNode(t);return n?n.type===`INSTANCE`&&n.componentId&&a(n.componentId)?!0:n.childIds.some(a):!1}return a(t)}function Xc(e,t,n){return e.getNode(t)?.type===`COMPONENT`&&!Yc(e,t,n)}const Zc=[`fills`,`strokes`,`effects`,`opacity`,`blendMode`],Qc=[`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`strokeMiterLimit`,`dashPattern`,`independentStrokeWeights`,`borderTopWeight`,`borderRightWeight`,`borderBottomWeight`,`borderLeftWeight`],$c=[`cornerRadius`,`topLeftRadius`,`topRightRadius`,`bottomRightRadius`,`bottomLeftRadius`,`independentCorners`,`cornerSmoothing`];function el(e,t){return e.map(e=>{let{boundVariables:n,textStyleId:r,fillStyleId:i,hyperlink:a}=e.style,o=a?.type===`NODE`&&t.node!==void 0;if(!n&&!r&&!i&&!o)return e;let s={...e.style};return a?.type===`NODE`&&t.node&&(s.hyperlink={type:`NODE`,value:t.node(a.value)}),n&&(s.boundVariables=O(n,e=>e&&t.variable(e))),r&&(s.textStyleId=t.style(r)),i&&(s.fillStyleId=t.style(i)),{...e,style:s}})}const tl=Object.values({fill:`fillStyleId`,stroke:`strokeStyleId`,text:`textStyleId`,effect:`effectStyleId`,grid:`gridStyleId`}),nl=[`fontFamily`,`fontWeight`,`italic`,`fontStyle`,`fontSize`,`lineHeight`,`letterSpacing`,`textDecoration`,`textCase`,`fontFeatures`],rl=[`paragraphSpacing`,`paragraphIndent`,`listSpacing`];[...nl,...rl];function il(e){let t=/* @__PURE__ */ new Map;for(let n of e.getAllNodes())n.sharedStyleType!==null&&n.source.id&&t.set(n.source.id,n);return t}const al=[`name`,`text`,...rc,`textDirection`,`textAutoResize`,`textTruncation`,`maxLines`,`leadingTrim`,`listSpacing`,`hangingList`,`styleRuns`,`textParagraphs`],ol={fillStyleId:`fills`,styleRuns:`text`,textParagraphs:`text`},sl=[...bn,`horizontalConstraint`,`verticalConstraint`,`layoutPositioning`,`counterAxisAlignContent`,`isMask`,`maskType`,`maskIsOutline`,`booleanOperation`,`isExposedInstance`,`connectorStart`,`connectorEnd`,`connectorLineType`,`connectorStartCap`,`connectorEndCap`,`arcData`,`pointCount`,`starInnerRadius`,`shapeWithTextType`,`shapeUserHeight`,`shapeTruncates`],cl=li([...xn,...Cn,...Zc,...Qc,...$c,...Sn,`itemReverseZIndex`,`gridPosition`,`clipsContent`,`layoutGrids`,`boundVariables`,`variableModes`,...tl],sl),ll=[`layoutGrow`,`layoutAlignSelf`,`locked`],ul=[...cl,...al,...ll,`visible`,...sl],dl=e=>!1;function fl(e){let t=/* @__PURE__ */ new Set;for(let n of e){let e=[...n].some(e=>De(e)!==null);for(let r of n)r===`boundVariables`&&e||t.add(r)}return e=>{if(t.has(e))return!0;let n=De(e);if(n===null)return!1;let r=b(n);return r?t.has(r.list):t.has(`effects`)&&w(n)!==null}}function pl(e){return bi(e.boundVariables)&&bi(e.variableBindingScales)}function ml(e,t,n,r){if(r(`boundVariables`)||pl(t)&&pl(e))return;let i={...t.boundVariables},a={...t.variableBindingScales};for(let n of/* @__PURE__ */ new Set([...Object.keys(t.boundVariables),...Object.keys(e.boundVariables),...Object.keys(e.variableBindingScales)]))r(Ee(n))&&(Object.hasOwn(e.boundVariables,n)?i[n]=e.boundVariables[n]:Reflect.deleteProperty(i,n),e.variableBindingScales[n]===void 0?Reflect.deleteProperty(a,n):a[n]=e.variableBindingScales[n]);n.boundVariables=i,n.variableBindingScales=a}function hl(e,t,n){return n(t)||t in e.boundVariables&&(n(`boundVariables`)||n(Ee(t)))}function gl(e,t){let n=[];return t.parentId&&e.closest(t.parentId,e=>(e.type===`INSTANCE`&&n.push(new Set(e.instanceOverrides.descendants.get(t.id)?.keys())),!1)),n}function _l(e,t,n){let r=gl(e,t);if(r.push(new Set(n.descendants.get(t.id)?.keys())),t.instanceOverrides.self.size===0&&r.every(e=>e.size===0))return dl;let i=fl(r);return e=>i(e)||Hs(t,e)}function vl(e,t,n,r=!1){if(t.type!==`INSTANCE`||!t.componentId)return;let i=e.getNode(t.componentId);if(!i)return;let a=(i,o)=>{let s=/* @__PURE__ */ new Map;for(let n of e.getChildren(o.id)){let e=Re(t.instanceOverrides,t.id,n);if(e){if(r&&s.has(e))throw Error(`Ambiguous component-property target ${e}`);s.set(e,n)}}for(let t of i.childIds){let r=e.getNode(t),i=s.get(t);r&&i&&n(r,i)&&a(r,i)}};a(i,t)}const yl={VISIBLE:`visible`,TEXT:`text`,INSTANCE_SWAP:`componentId`};function bl(e,t,n){let r=t.componentId?e.nodes.get(t.componentId):void 0;for(let t=0;r?.type===`INSTANCE`&&t<16;t++)r=r.componentId?e.nodes.get(r.componentId):void 0;let i=r?.parentId?e.nodes.get(r.parentId):void 0,a=i?.type===`COMPONENT_SET`?i:void 0;return[r,a].flatMap(e=>e?.componentPropertyDefinitions??[]).some(e=>e.id===n)}function xl(e,t,n){let r=t.parentId?e.nodes.get(t.parentId):void 0;for(;r;){if(r.type===`INSTANCE`){if(Object.hasOwn(r.componentPropertyAssignments,n))return{instance:r,value:r.componentPropertyAssignments[n]};if(bl(e,r,n))return}r=r.parentId?e.nodes.get(r.parentId):void 0}}function Sl(e,t,n){return xl(e,t,n)?.value}function Cl(e,t){let n=[];return t.parentId&&e.closest(t.parentId,e=>(e.type===`INSTANCE`&&n.push(e),!1)),n}function wl(e,t,n){return e.findLastIndex(e=>e.instanceOverrides.descendants.get(t.id)?.has(n))}function Tl(e,t,n,r){let i=Cl(e,t),a=wl(i,t,`text`);if(a<0)return!1;let o=wl(i,r.instance,je(n));return a>(o<0?i.indexOf(r.instance):o)}function El(e,t,n){return Sl(e,t,n)!==void 0}function Dl(e,t){for(let n of t.componentPropertyReferences){let r=yl[n.field];if(!r)continue;let i=Sl(e,t,n.propertyId);i!==void 0&&(r===`visible`?e.updateNode(t.id,{visible:i===`true`}):r===`text`?e.updateNode(t.id,{text:i}):r===`componentId`&&t.type===`INSTANCE`&&e.nodes.has(i)&&e.swapInstanceComponent(t.id,i))}for(let n of e.getChildren(t.id))Dl(e,n)}function Ol(e,t,n){let r=/* @__PURE__ */ new Set;for(let i of n.componentPropertyReferences){let n=yl[i.field];n&&El(e,t,i.propertyId)&&r.add(n)}return r}function kl(e,t,n){let r={};for(let i of n.componentPropertyReferences){let n=xl(e,t,i.propertyId);n&&(i.field===`TEXT`&&t.type===`TEXT`?Tl(e,t,i.propertyId,n)||(r.text=n.value):i.field===`VISIBLE`&&(r.visible=n.value===`true`))}return r}Object.freeze({listType:`NONE`,indentation:0});const Al=[`listSpacing`,`paragraphSpacing`,`paragraphIndent`];function jl(e){return Al.some(t=>e[t]!==void 0)}function Ml(e,t,n){let{[t]:r,...i}=e;return n===void 0?i:{...i,[t]:n}}function Nl(e,t){let n=e.slice(0,t).map(e=>({...e}));for(;n.length>0;){let e=n[n.length-1];if(e.listType!==`NONE`||e.indentation!==0||jl(e))break;n.pop()}return n}function Pl(e,t){return e.listType===`NONE`?{...e,indentation:Math.max(0,Math.min(5,Math.round(t)))}:{...e,indentation:Fl(t)}}function Fl(e){return Math.max(1,Math.min(5,Math.round(e)))}function Il(e,t){return e==null?null:e*t}function Ll(e,t){return e.map(e=>({...structuredClone(e),weight:e.weight*t,dashPattern:e.dashPattern?.map(e=>e*t)}))}function Rl(e,t){return e.map(e=>({...structuredClone(e),offset:{x:e.offset.x*t,y:e.offset.y*t},radius:e.radius*t,spread:e.spread*t,...e.progressive?{progressive:{...structuredClone(e.progressive),startRadius:e.progressive.startRadius*t}}:{}}))}function zl(e,t){return e.map(e=>({...structuredClone(e),scale:e.scale==null?void 0:e.scale*t,spacing:e.spacing==null?void 0:e.spacing*t,patternSpacing:e.patternSpacing?{x:e.patternSpacing.x*t,y:e.patternSpacing.y*t}:void 0,noiseSize:e.noiseSize?{x:e.noiseSize.x*t,y:e.noiseSize.y*t}:void 0}))}function Bl(e,t){return e.map(e=>({...structuredClone(e),style:{...structuredClone(e.style),fontSize:e.style.fontSize==null?void 0:e.style.fontSize*t,letterSpacing:e.style.letterSpacing&&qe(e.style.letterSpacing,t),lineHeight:e.style.lineHeight&&qe(e.style.lineHeight,t),textDecorationThickness:Il(e.style.textDecorationThickness??null,t),textUnderlineOffset:Il(e.style.textUnderlineOffset??null,t)}}))}function Vl(e,t){return e.map(e=>{let n={...e};for(let r of Al){let i=e[r];i!==void 0&&(n[r]=i*t)}return n})}function Hl(e,t){return e.map(e=>({...structuredClone(e),offset:e.offset==null?void 0:e.offset*t,sectionSize:e.sectionSize==null?void 0:e.sectionSize*t,gutterSize:e.gutterSize==null?void 0:e.gutterSize*t}))}function Ul(e,t){return e.map(e=>({...e,value:e.sizing===`FIXED`?e.value*t:e.value}))}function Wl(e,t){if(!e.vectorNetwork)return null;let n=an(e.vectorNetwork);for(let e of n.vertices)e.x*=t,e.y*=t;for(let e of n.segments)e.tangentStart.x*=t,e.tangentStart.y*=t,e.tangentEnd.x*=t,e.tangentEnd.y*=t;for(let e of n.regions)e.fills&&=zl(e.fills,t);return n}function Gl(e,t){if(!e.textPathData&&!Cc(e))return{};let n=e.textPathBox;return{derivedTextGlyphs:mn(e.derivedTextGlyphs)?.map(e=>({...e,x:e.x*t,y:e.y*t,fontSize:e.fontSize*t,...e.advance===void 0?{}:{advance:e.advance*t}}))??null,textPathBox:n&&{x:n.x*t,y:n.y*t,width:n.width*t,height:n.height*t}}}function Kl(e,t,n){return{x:n?e.x*t:e.x,y:n?e.y*t:e.y,width:e.width*t,height:e.height*t,minWidth:Il(e.minWidth,t),maxWidth:Il(e.maxWidth,t),minHeight:Il(e.minHeight,t),maxHeight:Il(e.maxHeight,t),cornerRadius:e.cornerRadius*t,topLeftRadius:e.topLeftRadius*t,topRightRadius:e.topRightRadius*t,bottomRightRadius:e.bottomRightRadius*t,bottomLeftRadius:e.bottomLeftRadius*t,fontSize:e.fontSize*t,letterSpacing:qe(e.letterSpacing,t),lineHeight:e.lineHeight&&qe(e.lineHeight,t),textDecorationThickness:Il(e.textDecorationThickness,t),textUnderlineOffset:Il(e.textUnderlineOffset,t),styleRuns:Bl(e.styleRuns,t),listSpacing:e.listSpacing*t,paragraphSpacing:e.paragraphSpacing*t,paragraphIndent:e.paragraphIndent*t,textParagraphs:Vl(e.textParagraphs,t),derivedTextHeight:Il(e.derivedTextHeight,t),itemSpacing:e.itemSpacing*t,counterAxisSpacing:e.counterAxisSpacing===null?null:e.counterAxisSpacing*t,paddingTop:e.paddingTop*t,paddingRight:e.paddingRight*t,paddingBottom:e.paddingBottom*t,paddingLeft:e.paddingLeft*t,gridColumnGap:e.gridColumnGap*t,gridRowGap:e.gridRowGap*t,gridTemplateColumns:Ul(e.gridTemplateColumns,t),gridTemplateRows:Ul(e.gridTemplateRows,t),strokes:Ll(e.strokes,t),strokeWeight:e.strokeWeight*t,dashPattern:e.dashPattern.map(e=>e*t),borderTopWeight:e.borderTopWeight*t,borderRightWeight:e.borderRightWeight*t,borderBottomWeight:e.borderBottomWeight*t,borderLeftWeight:e.borderLeftWeight*t,strokeMiterLimit:e.strokeMiterLimit,effects:Rl(e.effects,t),fills:zl(e.fills,t),layoutGrids:Hl(e.layoutGrids,t),vectorNetwork:Wl(e,t),fillGeometry:ln(e.fillGeometry,t,t),strokeGeometry:ln(e.strokeGeometry,t,t),...Gl(e,t)}}function ql(e,t){let n=t,r=t;for(;r&&r.type!==`COMPONENT`&&r.type!==`COMPONENT_SET`;)r.type===`INSTANCE`&&(n=r),r=r.parentId?e.getNode(r.parentId):void 0;return n}function Jl(e,t,n){if(!m(n))return;let r=ql(e,t);t.variableBindingScales={...t.variableBindingScales,[n]:r.variableAssignmentScales[n]??1}}const Yl=/* @__PURE__ */ new Set([`lineHeight`,`letterSpacing`]);function Xl(e,t,n){let r=e.closest(t,e=>e.type===`INSTANCE`);return!!r&&ze(r.instanceOverrides,r.id,t,n)}function Zl(e,t){return Yl.has(e)?Ge(t):t}function Ql(e,t){let n={};for(let[r,i]of Object.entries(t.boundVariables)){if(!p.has(r)||(r===`width`||r===`height`)&&Xl(e,t.id,r))continue;let a=e.resolveNumberVariableForNode(t.id,i);if(a===void 0||!Number.isFinite(a))continue;let o=a*(t.variableBindingScales[r]??1);if(!Number.isFinite(o))continue;let s=Zl(r,r===`opacity`?Math.max(0,Math.min(1,o)):o);N(t[r],s)||Object.assign(n,{[r]:s})}return n}function $l(e,t){let n={},r=n=>{let r=t.boundVariables[n];if(r&&!Xl(e,t.id,n))return e.resolveVariableForNode(t.id,r)},i=t.type===`TEXT`?Da(r(`text`)):void 0;i!==void 0&&i!==t.text&&(n.text=i);let a=Aa(r(`visible`));return a!==void 0&&a!==t.visible&&(n.visible=a),n}function eu(e,t,n){return typeof n==`number`?t===`offsetX`?{...e,offset:{...e.offset,x:n}}:t===`offsetY`?{...e,offset:{...e.offset,y:n}}:t===`radius`||t===`spread`?{...e,[t]:n}:e:t===`color`?{...e,color:n}:e}function tu(e,t){return e===void 0?void 0:e*t.componentScale}function nu(e,t){let n;for(let[r,i]of Object.entries(t.boundVariables)){let a=w(r);if(!a)continue;let o=(n??t.effects).at(a.index);if(!o||!T(o.type).includes(a.property))continue;let s=a.property===`color`?e.resolveColorVariableForNode(t.id,i):tu(e.resolveNumberVariableForNode(t.id,i),t);if(s==null||typeof s==`number`&&!Number.isFinite(s))continue;let c=eu(o,a.property,s);N(c,o)||(n??=[...t.effects],n[a.index]=c)}return n?{effects:n}:{}}function ru(e,t){let n={...e.variableBindingScales},r={...e.variableAssignmentScales};for(let i of p)i!==`opacity`&&i!==`rotation`&&(i in e.boundVariables&&(n[i]=(n[i]??1)*t),e.type===`INSTANCE`&&(r[i]=(r[i]??1)*t));return{variableBindingScales:n,variableAssignmentScales:r}}function iu(e,t,n,r,i){let{overrides:a}=t,o=ze(a,n,r.id,`sourceComponentId`);if(r.type===`INSTANCE`||o){let o=e.nodes.get(t.instanceId);e.willChangeNode(o),j(a,n,r.id,`sourceComponentId`,i),o&&e.updateNode(o.id,{instanceOverrides:o.instanceOverrides})}r.type!==`INSTANCE`&&e.updateNode(r.id,{componentId:i})}function au(e,t,n,r,i,a,o){let s=/* @__PURE__ */ new Map,c=/* @__PURE__ */ new Map,l=/* @__PURE__ */ new Map;for(let n of t.childIds){if(a.has(n))continue;let t=e.nodes.get(n);t&&l.set(t.type,(l.get(t.type)??0)+1)}for(let t of n.childIds){let n=e.nodes.get(t);if(!n||o.has(n.id))continue;c.set(n.type,(c.get(n.type)??0)+1);let r=s.get(n.type);r||(r=/* @__PURE__ */ new Map,s.set(n.type,r));let i=r.get(n.name);i?i.push(n):r.set(n.name,[n])}for(let n of t.childIds){if(a.has(n))continue;let t=e.nodes.get(n);if(!t)continue;let u=s.get(t.type),d=c.get(t.type)??0;if(d>(l.get(t.type)??0))continue;let f=u?.get(t.name)?.shift();f&&(c.set(t.type,d-1),a.set(n,f),o.add(f.id),iu(e,i,r,f,n))}}function ou(e,t,n,r,i,a,o){for(let s of t.childIds){let t=e.nodes.get(s);if(!t)continue;let c=Re(r,n,t);c&&i.has(c)&&(a.set(c,t),o.add(t.id))}}const su=/* @__PURE__ */ new Set([`x`,`y`,`width`,`height`,`flipX`,`flipY`]);function cu(e,t){let n=A.identity(),r=e.closest(t.id,e=>!$e.has(e.type)||(n=A.multiply(ut(e),n),!1));return r?{frame:r,toFrame:n}:null}function lu(e,t,n,r,i){if($e.has(t.type))return t;let a=cu(e,n),o=cu(e,r);if(!a||!o)return t;let s={width:a.frame.width*i,height:a.frame.height*i};if(s.width===o.frame.width&&s.height===o.frame.height)return t;let c=A.multiply(A.scaled(i,i),A.multiply(a.toFrame,A.scaled(1/i,1/i))),{flipsX:l,flipsY:u,...d}=kc({...A.mapPoint(c,t),width:t.width,height:t.height},s,o.frame,t.horizontalConstraint,t.verticalConstraint,Sc(t)),f=A.invert(o.toFrame),p=f?A.mapPoint(f,d):d,m={...t,...d,...p,...Ac(t,t,l,u)};return[...su].some(e=>m[e]!==t[e])?m:t}function uu(e,t){let n=e.getNode(t);if(!n||!$e.has(n.type))return;let r=xc(e,n,e.getChildren(t));for(let[t,n]of r??[])e.updateNode(t,n)}const du=[`strokes`,`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`strokeMiterLimit`,`dashPattern`],fu=(e,t)=>Math.abs(e-t)<=.001;function pu(e,t){if(!e||!t)return e===t;if(e.vertices.length!==t.vertices.length||e.segments.length!==t.segments.length)return!1;let n=e.vertices.every((e,n)=>{let{x:r,y:i,...a}=e,{x:o,y:s,...c}=t.vertices[n];return fu(r,o)&&fu(i,s)&&N(a,c)}),r=e.segments.every((e,n)=>{let r=t.segments[n];return e.start===r.start&&e.end===r.end&&fu(e.tangentStart.x,r.tangentStart.x)&&fu(e.tangentStart.y,r.tangentStart.y)&&fu(e.tangentEnd.x,r.tangentEnd.x)&&fu(e.tangentEnd.y,r.tangentEnd.y)});return n&&r&&N(e.regions,t.regions)}function mu(e,t,n){if(n.type!==`VECTOR`)return;let r=e.width??t.width,i=e.height??t.height,a=n.width>0?r/n.width:1,o=n.height>0?i/n.height:1,s=a!==1||o!==1,c=n.vectorNetwork?(e=>s?zs([a,0,0,0,o,0,0,0,1],e):an(e))(n.vectorNetwork):null;if(pu(t.vectorNetwork,c))return;let l=e=>s?ln(e,a,o):on(e),u=du.every(r=>N(e[r]??t[r],n[r]));e.vectorNetwork=c,e.fillGeometry=l(n.fillGeometry),e.strokeGeometry=u?l(n.strokeGeometry):[]}function hu(e,t,n){e[t]=n}function gu(e,t,n){if(n===`fills`)hu(e,n,Qt(t.fills));else if(n===`strokes`)hu(e,n,$t(t.strokes));else if(n===`effects`)hu(e,n,en(t.effects));else if(n===`styleRuns`)hu(e,n,nn(t.styleRuns));else if(n===`boundVariables`)hu(e,n,{...t.boundVariables}),hu(e,`variableBindingScales`,{...t.variableBindingScales});else if(n===`variableModes`)hu(e,n,{...t.variableModes});else if(n===`gridPosition`)hu(e,n,t.gridPosition?{...t.gridPosition}:null);else if(n===`targetAspectRatio`)hu(e,n,t.targetAspectRatio?{...t.targetAspectRatio}:null);else if(n===`booleanOperation`)hu(e,n,t.booleanOperation??`UNION`);else{let r=t[n];hu(e,n,Array.isArray(r)?structuredClone(r):r)}}function _u(e,t){let n=t/e.componentScale;if(!Number.isFinite(n)||n<=0)throw Error(`Invalid component coordinate scale`);return n===1?e:{...e,...Kl(e,n,!0),...ru(e,n)}}const vu=ul.filter(e=>e!==`boundVariables`).map(e=>({key:e,owner:ol[e],placement:su.has(e),position:e===`x`||e===`y`}));function yu(e,t,n,r,{compParent:i,instParent:a,factor:o,skip:s}){let c=a.layoutMode!==`NONE`&&r.layoutPositioning!==`ABSOLUTE`,l=c?r:lu(e,r,i,a,o);for(let{key:e,owner:i,placement:a,position:o}of vu){if(c&&o||s(e)||i&&s(i))continue;let u=a?l:r;n[e]===u[e]||N(n[e],u[e])||gu(t,u,e)}return t.fills&&(t.fillStyleId=s(`fillStyleId`)?n.fillStyleId:r.fillStyleId),mu(t,n,r),Pc(t,n),{placed:l,x:!c&&!s(`x`),y:!c&&!s(`y`)}}function bu(e,t,n,r=()=>!1){Su(e,t,n,r),(n.fills||n.strokes||n.boundVariables)&&(Cu(e,t,n),Rs(e,t,n)),xu(t,n,r);let i;for(let e of Object.keys(n)){let r=t[e],a=n[e];r!==a&&!N(r,a)&&(i??={},Reflect.set(i,e,a))}i&&(i.fills&&n.fillStyleId!==void 0&&(i.fillStyleId=n.fillStyleId),e.updateNode(t.id,i))}function xu(e,t,n){let r=t.strokes,i=r?.at(0);if(!r||!i)return;let a={},o=!1;for(let s of _a){let c=va[s],l=n(c),u=l?e[c]:t[c];u!==void 0&&(l?r.some(e=>!N(u,ya(e,s))):!N(u,ya(i,s)))&&(Reflect.set(a,s,u),o=!0)}o&&(t.strokes=ba(r,a))}function Su(e,t,n,r){let i=n.boundVariables??t.boundVariables,a=n.boundVariables?Object.keys(i).filter(e=>i[e]!==t.boundVariables[e]):[],o=_i([...Object.keys(n),...a]).filter(e=>m(e)&&i[e]&&!r(e));if(o.length===0)return;Cu(e,t,n);let s=Ql(e,{...t,...n});Object.assign(n,le(s,o))}function Cu(e,t,n){n.variableModes&&!N(n.variableModes,t.variableModes)&&e.updateNode(t.id,{variableModes:n.variableModes})}function wu(e,t,n,r,i=`deep`){let a=t.componentScale*r.componentScale/n.componentScale,o=e.createNode(t.type,r.id,{...vn(_u(t,a),t.id,i),componentScale:a});return Ss(t,o),o}function Tu(e,t,n,r=`deep`){if(t===n||e.isDescendant(n,t))return;let i=e.nodes.get(t),a=e.nodes.get(n);if(i&&a)for(let t of i.childIds){let n=e.nodes.get(t);if(!n)continue;let o=wu(e,n,i,a,r);n.childIds.length>0&&Tu(e,t,o.id,r)}}function Eu(e,t,n,r,i){let a=/* @__PURE__ */ new Map;for(let e=0;e<r.length;e++)a.set(r[e],e);let o=/* @__PURE__ */ new Map;for(let s=0;s<t.childIds.length;s++){let c=t.childIds[s],l=e.nodes.get(c),u=l&&Re(i,n,l),d=u?a.get(u):void 0;o.set(c,d??r.length+s)}t.childIds.toSorted((e,t)=>(o.get(e)??0)-(o.get(t)??0)).forEach((r,i)=>{t.childIds[i]!==r&&e.insertChildAt(r,n,i)})}function Du(e,{compParent:t,instParent:n,compChild:r,instChild:i},a,o){let s=Ol(e,i,r),c=s.size===0&&a===dl?dl:e=>s.has(e)||hl(i,e,a),l=r.componentScale*n.componentScale/t.componentScale,u=_u(Us(e,r,i),l),d={};i.componentScale!==l&&(d.componentScale=l),N(i.componentPropertyReferences,r.componentPropertyReferences)||(d.componentPropertyReferences=structuredClone(r.componentPropertyReferences)),o!==void 0&&(d.componentId=o),ml(i,u,d,a);let f=yu(e,d,i,u,{compParent:t,instParent:n,factor:l/r.componentScale,skip:c});return Object.assign(d,kl(e,i,r)),Nc(e,d,i,u,f),bu(e,i,d,c),f.placed!==u}function Ou(e,t,n){return t===n||e.isDescendant(n,t)}function ku(e,t,n,r,i,a){for(let e of r.values())a.matched.add(e.id);for(let o of t.childIds){if(r.has(o))continue;let s=zc(e,a,o,n.id)??Kc(e,a,o,n.id);if(s){e.insertChildAt(s.id,n.id,n.childIds.length),r.set(o,s),i.add(s.id),a.matched.add(s.id);continue}let c=e.nodes.get(o);if(!c)continue;let l=wu(e,c,t,n);c.childIds.length>0&&!Bc(e,a,o)&&Tu(e,o,l.id),Dl(e,l),Ns(e,l.id),r.set(o,l),i.add(l.id),a.matched.add(l.id)}for(let e of n.childIds)i.has(e)||a.leftovers.add(e)}function Au(e,t,n,r,i=Fc(n,r)){if(Ou(e,t,n))return!1;let a=e.nodes.get(t),o=e.nodes.get(n);if(!a||!o)return!1;let s=/* @__PURE__ */ new Map,c=/* @__PURE__ */ new Set;ou(e,o,n,r,new Set(a.childIds),s,c),au(e,a,o,n,i,s,c),ku(e,a,o,s,c,i);let l=!1;for(let t of a.childIds){let c=e.nodes.get(t),u=s.get(t);c&&u&&(Du(e,{compParent:a,instParent:o,compChild:c,instChild:u},_l(e,u,r))&&(l=!0),c.childIds.length>0&&!ze(r,n,u.id,`componentId`)&&!Ks(e,u,Gs(c))&&Au(e,t,u.id,r,i)&&(l=!0))}return Eu(e,o,n,a.childIds,r),l&&uu(e,n),l}function ju(e,t){if(t.type!==`INSTANCE`)return[];let n=Vs(e,t);if(!n)return[];let r=n.parentId?e.getNode(n.parentId):null;return r?.type===`COMPONENT_SET`?[r,n]:[n]}function Mu(e,t){let n=/* @__PURE__ */ new Map;for(let r of ju(e,t))for(let e of r.componentPropertyDefinitions)n.has(e.id)||n.set(e.id,e);return[...n.values()]}function Nu(e,t){let n=e.getNode(t);if(n?.type===`COMPONENT`)return n;if(n?.type===`COMPONENT_SET`){let t=n.childIds.find(t=>e.getNode(t)?.type===`COMPONENT`);return t?e.getNode(t)??null:null}for(let n of e.getAllNodes())if(n.type===`COMPONENT`&&(n.componentKey===t||n.sourceLibraryKey===t||n.source.id===t))return n;return null}function Pu(e,t,n){let r=[];return vl(e,t,(e,t)=>{let i=e.componentPropertyReferences.find(e=>e.propertyId===n);return i&&r.push({node:t,field:i.field,source:e}),!0},!0),r}function Fu(e,t,n,r){for(let i of n)i.field===`TEXT`&&i.node.type===`TEXT`&&(e.updateNode(i.node.id,{text:r}),Ws(e,i.node.id)&&j(t.instanceOverrides,t.id,i.node.id,`text`,r))}function Iu(e,t,n,r){for(let i of n){if(i.field!==`VISIBLE`)continue;let n=Ws(e,i.node.id);e.updateNode(i.node.id,{visible:r===`true`}),n&&j(t.instanceOverrides,t.id,i.node.id,`visible`,r===`true`)}}function Lu(e,t,n,r){for(let i of n)i.field===`INSTANCE_SWAP`&&i.node.type===`INSTANCE`&&(e.swapInstanceComponent(i.node.id,r.id),j(t.instanceOverrides,t.id,i.node.id,`name`,r.name),j(t.instanceOverrides,t.id,i.node.id,`componentId`,r.id),j(t.instanceOverrides,t.id,i.node.id,`sourceComponentId`,i.source.id),e.updateNode(t.id,{instanceOverrides:t.instanceOverrides}))}function Ru(e,t,n,r){let i=e.getNode(t);if(i?.type!==`INSTANCE`||n.type===`VARIANT`)return null;let a=Pu(e,i,n.id),o=n.type===`INSTANCE_SWAP`?Nu(e,r):null;return n.type===`INSTANCE_SWAP`&&!o?null:(n.type===`TEXT`?Fu(e,i,a,r):n.type===`BOOLEAN`?Iu(e,i,a,r):o&&Lu(e,i,a,o),e.updateNode(i.id,{componentPropertyAssignments:{...i.componentPropertyAssignments,[n.id]:n.type===`INSTANCE_SWAP`&&o?o.id:r}}),n.type===`INSTANCE_SWAP`?o:i)}function zu(e,t){let n=e.getNode(t);if(n?.type!==`INSTANCE`)return[];let r=new Map(Mu(e,n).map(e=>[e.id,e])),i=[];for(let[a,o]of Object.entries(n.componentPropertyAssignments)){let n=r.get(a);n&&n.type!==`VARIANT`&&(Ru(e,t,n,o),i.push(n))}return i}const Bu=/* @__PURE__ */ new Set([`sourceComponentId`,`componentId`]),Vu=/* @__PURE__ */ new WeakMap;function Hu(e,t){let n=Vu.get(e.graph);!n&&t&&(n=/* @__PURE__ */ new Map,Vu.set(e.graph,n));let r=n?.get(e.instance.id);return!r&&n&&t&&(r=/* @__PURE__ */ new Map,n.set(e.instance.id,r)),r}function Uu(e,t){let n=[],r=t;for(;r.id!==e.instance.id;){let t=r.parentId?e.graph.getNode(r.parentId):void 0;if(!t)return;let i=0;for(let n of t.childIds){if(n===r.id)break;e.graph.getNode(n)?.name===r.name&&i++}n.push(`${r.name}\u0000${i}`),r=t}return n.reverse().join(``)}function Wu(e,t,n,r,i){let a=new Map([...i].filter(([e])=>!Bu.has(e))),o=i.has(`componentId`)&&t.type===`INSTANCE`?Vs(e,t)?.id:void 0;if(a.size===0&&!o)return;let s={},c={},l={};for(let e of a.keys()){let n=De(e),r=Me(e);r===void 0?n===null?e in t&&e!==`boundVariables`&&Object.assign(s,{[e]:structuredClone(t[e])}):c[n]={variableId:t.boundVariables[n],scale:t.variableBindingScales[n]}:Object.hasOwn(t.componentPropertyAssignments,r)&&(l[r]=t.componentPropertyAssignments[r])}return{owner:n,self:r,fields:a,values:s,bindings:c,allBindings:a.has(`boundVariables`)?{boundVariables:{...t.boundVariables},scales:{...t.variableBindingScales}}:void 0,swappedTo:o,assignments:l}}function Gu(e,t,n){let r=[];for(let n of e.owners){let i=n.instanceOverrides.descendants.get(t.id);if(!i)continue;e.willChange(n),n.instanceOverrides.descendants.delete(t.id);let a=Wu(e.graph,t,{id:n.id},!1,i);a&&r.push(a)}for(let i of n){let n=i.instanceOverrides.descendants.get(t.id),a=Uu(e,i),o=n&&a?Wu(e.graph,t,{path:a},!1,n):void 0;o&&r.push(o)}let i=t.type===`INSTANCE`?Uu(e,t):void 0,a=i?Wu(e.graph,t,{path:i},!0,t.instanceOverrides.self):void 0;return a&&r.push(a),r}function Ku(e,t,n=[]){let r=Uu(e,t),i=Gu(e,t,n);r&&i.length>0?Hu(e,!0).set(r,i):r&&Hu(e,!1)?.delete(r);let a=t.type===`INSTANCE`?[...n,t]:n;for(let n of e.graph.getChildren(t.id))Ku(e,n,a)}function qu(e,t){if(`id`in t)return e.owners.find(e=>e.id===t.id);let n=e.instance;for(let r of t.path.split(``)){let[t,i]=r.split(`\0`);n=n?e.graph.getChildren(n.id).filter(e=>e.name===t)[Number(i)]:void 0}return n?.type===`INSTANCE`?n:void 0}function Ju(e,t,n){let r=n.find(e=>e.swappedTo)?.swappedTo;return r&&t.type===`INSTANCE`&&e.graph.getNode(r)&&Vs(e.graph,t)?.id!==r&&e.graph.swapInstanceComponent(t.id,r),e.graph.getNode(t.id)??t}function Yu(e,t){let n={...e.boundVariables},r={...e.variableBindingScales};for(let{bindings:e,allBindings:i}of t){i&&(n={...i.boundVariables},r={...i.scales});for(let[t,{variableId:i,scale:a}]of Object.entries(e))n=i?{...n,[t]:i}:se(n,[t]),r=a===void 0?se(r,[t]):{...r,[t]:a}}return{boundVariables:n,scales:r}}function Xu(e,t,n){let r=n.flatMap(t=>{let n=qu(e,t.owner);return n?[{entry:t,owner:n}]:[]}),i=r.map(({entry:e})=>e),a=Ju(e,t,i),o={};for(let{entry:t,owner:n}of r){let{self:r,fields:i,values:s}=t;e.willChange(n);let c=r?n.instanceOverrides.self:n.instanceOverrides.descendants.get(a.id),l=new Map([...c??[],...i]);r?n.instanceOverrides.self=l:n.instanceOverrides.descendants.set(a.id,l),Object.assign(o,structuredClone(s))}let{boundVariables:s,scales:c}=Yu(a,i);N(s,a.boundVariables)||(o.boundVariables=s),N(c,a.variableBindingScales)||(o.variableBindingScales=c);let l=Object.assign({},...i.map(e=>e.assignments)),u=Object.keys(l).length>0;u&&(o.componentPropertyAssignments={...a.componentPropertyAssignments,...l}),Object.keys(o).length>0&&e.graph.updateNode(a.id,o),u&&zu(e.graph,a.id)}function Zu(e,t){let n=Hu(e,!1);if(!n?.size)return;let r=t=>{let i=Uu(e,t),a=i?n.get(i):void 0;a&&Xu(e,t,a);for(let n of e.graph.getChildren(t.id))r(n)};r(t)}const Qu=[`textPathData`,`textPathBox`,`exportSettings`];function $u(e,t){for(let n=e.owners.length-1;n>=0;n--){let r=e.owners[n].instanceOverrides.descendants.get(t.id)?.get(`sourceComponentId`);if(typeof r==`string`)return e.graph.getNode(r)}let n=t.componentId?e.graph.getNode(t.componentId):void 0;return n?.type===`COMPONENT`?void 0:n}function ed(e,t){let n=e.namesakeOrdinals.get(t.id);if(n!==void 0)return n;let r=t.parentId?e.graph.getNode(t.parentId):void 0,i=/* @__PURE__ */ new Map;for(let t of r?.childIds??[]){let n=e.graph.getNode(t);if(n){let r=i.get(n.name)??0;i.set(n.name,r+1),e.namesakeOrdinals.set(t,r)}}return e.namesakeOrdinals.get(t.id)??0}function td(e,t,n,r){let i=e.linked.get(n.name)??[];return e.linked.set(n.name,i),i[r]===void 0&&(i[r]=t,!0)}function nd(e,t){let n=e.unlinked.get(t.name);n?n.push(t):e.unlinked.set(t.name,[t])}function rd(e,t,n){let r={linked:/* @__PURE__ */ new Map,unlinked:/* @__PURE__ */ new Map};for(let i of t.childIds){let t=e.graph.getNode(i);if(!t||e.parked.has(i))continue;let a=$u(e,t);a?td(r,t,a,ed(e,a))||n.push(t):nd(r,t)}return r}function id(e,t,n){let r=e.linked.get(t),i=r?.[n];return r&&i?(r[n]=void 0,i):e.unlinked.get(t)?.shift()}function ad(e){let t=[];for(let n of e.linked.values())for(let e of n)e&&t.push(e);for(let n of e.unlinked.values())Ur(t,n);return t}function od(e,t){e.changedOwners.has(t)||(e.graph.willChangeNode(t),e.changedOwners.add(t))}function sd(e,t){for(let n of e.owners)n.instanceOverrides.descendants.has(t.id)&&(od(e,n),n.instanceOverrides.descendants.delete(t.id));for(let n of e.graph.getChildren(t.id))sd(e,n)}function cd(e,t){e.owners.some(e=>e.instanceOverrides.descendants.size>0)&&sd(e,t),e.graph.deleteNode(t.id)}function ld(e){return{graph:e.graph,instance:e.instance,owners:e.owners,willChange:t=>od(e,t)}}function ud(e,t){Ku(ld(e),t),cd(e,t)}function dd(e,t){return e.owners.some(e=>ze(e.instanceOverrides,e.id,t.id,`componentId`))}function fd(e,t,n){for(let r of e.owners)r.instanceOverrides.descendants.get(t.id)?.has(`sourceComponentId`)&&(od(e,r),j(r.instanceOverrides,r.id,t.id,`sourceComponentId`,n.id))}function pd(e,t,n,r){return fd(e,t,n),r||t.componentId===n.id?void 0:n.id}function md(e,t,n){let r=[];for(let n of e.owners){let e=n.instanceOverrides.descendants.get(t.id);e&&r.push(new Set(e.keys()))}let i=e=>Hs(t,e)||n!==void 0&&hd(t,n,e);if(r.length===0)return t.instanceOverrides.self.size===0?dl:i;let a=fl(r);return e=>a(e)||i(e)}function hd(e,t,n){let r=e.instanceOverrides.self,i=De(n);if(i!==null)return(r.has(n)||r.has(`boundVariables`))&&!N(e.boundVariables[i],t.boundVariables[i]);if(n===`boundVariables`||!r.has(n))return!1;let a=n;return!N(e[a],t[a])}function gd(e,t,n){let r={};for(let e of Qu)t[e]!==n[e]&&!N(t[e],n[e])&&Object.assign(r,{[e]:structuredClone(n[e])});Object.keys(r).length>0&&e.updateNode(t.id,r)}function _d(e,t){let n=/* @__PURE__ */ new Set;for(let r of e.owners)for(let e of r.instanceOverrides.descendants.get(t.id)?.keys()??[]){let t=Me(e);t!==void 0&&n.add(t)}return n}function vd(e,t,n){if(N(t.componentPropertyAssignments,n.componentPropertyAssignments))return!1;let r=_d(e,t),i={...n.componentPropertyAssignments};for(let[e,n]of Object.entries(t.componentPropertyAssignments))r.has(e)&&(i[e]=n);return!N(i,t.componentPropertyAssignments)&&(e.graph.updateNode(t.id,{componentPropertyAssignments:i}),!0)}function yd(e,t,n,r){let i=wu(e.graph,r,t,n);return r.childIds.length>0&&Tu(e.graph,r.id,i.id),Ns(e.graph,i.id),i}function bd(e,t,n){let r=n.type===`INSTANCE`;r&&e.owners.push(n),Td(e,t,n),r&&e.owners.pop()}function xd(e,t,n){let r=[],i=/* @__PURE__ */ new Map,a=rd(e,n,r),o=/* @__PURE__ */ new Map,s=t.childIds.map((t,n)=>{let r=e.graph.getNode(t);if(!r)return;let s=o.get(r.name)??0;o.set(r.name,s+1);let c=id(a,r.name,s);if(!c||c.type===r.type)return c;i.set(n,c)});return Ur(r,ad(a)),{matched:s,stale:r,retyped:i}}function Sd(e,t,n,r){if(t.type!==n.type||e.parked.has(t.id))return!1;let i=$u(e,t);if(!i)return t.name===n.name;let a=i.parentId?e.graph.getNode(i.parentId):void 0;return i.name===n.name&&a?.childIds[r]===i.id}function Cd(e,t,n){let r=t.childIds,i=n.childIds;if(r.length!==i.length)return!1;for(let t=0;t<r.length;t++){let n=e.graph.getNode(r[t]),a=e.graph.getNode(i[t]);if(!n||!a||!Sd(e,a,n,t))return!1}return!0}function wd(e,t,n){t.childIds.forEach((r,i)=>{let a=e.graph.getNode(r),o=e.graph.getNode(n.childIds[i]);a&&o&&Ed(e,{compParent:t,instParent:n,compChild:a,instChild:o})})}function Td(e,t,n){if(Cd(e,t,n)){wd(e,t,n);return}let{graph:r}=e,{matched:i,stale:a,retyped:o}=xd(e,t,n);for(let t of[...a,...o.values()])ud(e,t);t.childIds.forEach((a,o)=>{let s=r.getNode(a);if(!s)return;let c=i[o]??yd(e,t,n,s);n.childIds[o]!==c.id&&r.insertChildAt(c.id,n.id,o),c===i[o]?Ed(e,{compParent:t,instParent:n,compChild:s,instChild:c}):(Dl(r,c),Zu(ld(e),c),Ps(r,c.id))})}function Ed(e,t){let{compChild:n,instChild:r}=t,i=dd(e,r),a=$u(e,r),o=md(e,r,a),s=pd(e,r,n,i);if(Du(e.graph,t,o,s),a!==n&&gd(e.graph,r,n),i||Ks(e.graph,r,Gs(n)))return;let c=r.type===`INSTANCE`&&vd(e,r,n);bd(e,n,r),c&&zu(e.graph,r.id)}function Dd(e,t){let n=[];return e.closest(t.id,e=>(e.type===`INSTANCE`&&n.push(e),!1)),n.reverse()}function Od(e,t,n,r){let i={graph:e,instance:t,owners:Dd(e,t),changedOwners:/* @__PURE__ */ new Set,parked:r,namesakeOrdinals:/* @__PURE__ */ new Map};Td(i,n,t);for(let t of i.changedOwners)e.updateNode(t.id,{instanceOverrides:t.instanceOverrides})}function kd(e){let t={};for(let n of cl)gu(t,e,n);return t}function Ad(e,t,n,r={}){let i=e.nodes.get(t);if(i?.type!==`COMPONENT`||!Xc(e,t,n))return null;let a={...kd(i),name:i.name},o=e.createNode(`INSTANCE`,n,{...a,...r,componentId:t});return Tu(e,i.id,o.id),Ns(e,o.id),o}function jd(e,t,n,r=`deep`){let i=e.nodes.get(t),a=e.nodes.get(n);i&&a&&i.type===`INSTANCE`&&Tu(e,n,t,r)}function Md(e,t,n){let r=t.parentId?Ws(e,t.parentId):void 0;r&&(typeof Le(r.instanceOverrides,r.id,t.id,`sourceComponentId`)!=`string`&&t.componentId&&j(r.instanceOverrides,r.id,t.id,`sourceComponentId`,t.componentId),j(r.instanceOverrides,r.id,t.id,`componentId`,n),e.updateNode(r.id,{instanceOverrides:r.instanceOverrides}))}function Nd(e,t,n){let r=Vs(e,t),i=r?.parentId?e.nodes.get(r.parentId):void 0;return i?.type===`COMPONENT_SET`&&n.parentId===i.id?r:t.componentId?e.nodes.get(t.componentId):void 0}function Pd(e,t,n,{keepName:r=!1}={}){let i=e.nodes.get(t),a=e.nodes.get(n);if(!i||a?.type!==`COMPONENT`||i.type!==`INSTANCE`||i.parentId&&!Xc(e,n,i.parentId))return;let o=Nd(e,i,a);Md(e,i,n);let s=Ld(e,i,_u(a,i.componentScale)),c={componentId:n,...s.updates};r||o&&i.name!==o.name||(c.name=a.name),Rs(e,i,c),xu(i,c,s.kept);let l=Zs(e,i);e.updateNode(t,c),Od(e,i,a,Id(l)),$s(e,i,l)}const Fd=/* @__PURE__ */ new Set;function Id(e){return e.slots.length===0?Fd:new Set(e.slots.flatMap(e=>e.content))}function Ld(e,t,n){let r=gl(e,t);r.push(new Set(t.instanceOverrides.self.keys()));let i=fl(r),a={};ml(t,n,a,i);let o=e=>hl(t,e,i);for(let e of cl)e!==`boundVariables`&&!o(e)&&gu(a,n,e);return{updates:a,kept:o}}const Rd=/* @__PURE__ */ new WeakMap;function zd(e,t){Hd(e,t,Jd(e,t))}function Bd(e,t){Gc(e,()=>{for(let n of t)zd(e,n)})}function Vd(e,t){let n=e.nodes.get(t);n?.type===`INSTANCE`&&n.componentId&&Hd(e,n.componentId,[n])}function Hd(e,t,n){let r=e.nodes.get(t);if(r?.type!==`COMPONENT`)return;let i=Rd.get(e);if(i||(i=/* @__PURE__ */ new Set,Rd.set(e,i)),!i.has(t)){i.add(t);try{Gc(e,t=>{for(let i of n){let n=_u(r,i.componentScale),{updates:a,kept:o}=Ld(e,i,n);Nc(e,a,i,n),bu(e,i,a,o);let s=Fc(i.id,i.instanceOverrides);Au(e,r.id,i.id,i.instanceOverrides,s),qc(e,s,t)}})}finally{i.delete(t)}}}function Ud(e,t){let n=e.nodes.get(t);if(n?.type===`INSTANCE`){for(let t of Gd(e,n))Kd(e,n,t);n.componentId&&e.instanceIndex.get(n.componentId)?.delete(t),n.type=`FRAME`,n.componentId=null,Be(n.instanceOverrides)}}const Wd=/* @__PURE__ */ new Set([`componentId`,`sourceComponentId`]);function Gd(e,t){return e.getChildren(t.id).flatMap(t=>t.type===`INSTANCE`?[t]:Gd(e,t))}function Kd(e,t,n){let r=/* @__PURE__ */ new Map;vl(e,n,(e,t)=>(r.set(e.id,t.id),!0));let{self:i,descendants:a}=ke(n.instanceOverrides),o=ke(t.instanceOverrides).descendants,s=/* @__PURE__ */ new Map,c=(e,t)=>{let n=s.get(e);if(!n)s.set(e,t);else for(let[e,r]of t)n.set(e,r)};for(let[e,t]of a)r.has(e)&&c(r.get(e)??e,t);for(let[e,t]of a)r.has(e)||c(e,t);for(let[t,r]of o)if(t===n.id)for(let[e,t]of r)Wd.has(e)||i.set(e,t);else e.isDescendant(t,n.id)&&c(t,r);e.updateNode(n.id,{instanceOverrides:{self:i,descendants:s}})}function qd(e,t){let n=e.nodes.get(t);if(n?.componentId)return e.nodes.get(n.componentId)}function Jd(e,t){let n=e.instanceIndex.get(t);if(!n)return[];let r=[];for(let t of n){let n=e.nodes.get(t);n&&r.push(n)}return r}const Yd=/* @__PURE__ */ new Set([...bn,...xn]);var Xd=class{layers=/* @__PURE__ */ new Map;record(e,t,n){let r=this.layers.get(e.id);r||(r={before:{},changed:/* @__PURE__ */ new Set,edited:/* @__PURE__ */ new Set},this.layers.set(e.id,r));for(let i of Object.keys(t))Object.hasOwn(r.before,i)||Object.assign(r.before,{[i]:e[i]}),Object.is(e[i],t[i])||r.changed.add(i),n&&Yd.has(i)&&r.edited.add(i)}*updates(e){for(let[t,{before:n,changed:r,edited:i}]of this.layers){let a=e(t);if(!a)continue;let o={};for(let e of Object.keys(n))r.has(e)&&Object.is(a[e],n[e])||Object.assign(o,{[e]:a[e]});let s=Object.keys(o);s.length>0&&(yield[a,o,s.filter(e=>i.has(e))])}}};const Zd=/* @__PURE__ */ new Set([...tc,`textDecoration`,`fills`,`width`,`height`]),Qd=new Set(tc);function $d(e,t){let n={},r=Object.keys(t).filter(n=>!N(e[n],t[n]));e.textPicture&&r.some(e=>Zd.has(e))&&(n.textPicture=null);let i=r.some(e=>Qd.has(e))||nc.some(e=>r.includes(e));if(i&&!(`derivedLayout`in t)&&(n.derivedLayout=null),i&&!t.derivedTextGlyphs){let i=!!e.textPathData&&r.every(e=>e===`width`||e===`height`),a=r.includes(`textPathBox`)&&!!t.textPathBox;e.derivedTextGlyphs&&!i&&(n.derivedTextGlyphs=null),e.textPathData&&!i&&!a&&(n.textPathData=null)}return n}const ef=/* @__PURE__ */ new Set(/* @__PURE__ */ `x.y.width.height.rotation.flipX.flipY.parentId.childIds.layoutMode.layoutDirection.layoutWrap.primaryAxisSizing.counterAxisSizing.itemSpacing.counterAxisSpacing.paddingTop.paddingRight.paddingBottom.paddingLeft.layoutGrow.layoutAlignSelf.layoutPositioning.minWidth.maxWidth.minHeight.maxHeight.visible.text.fontSize.lineHeight.letterSpacing.styleRuns.textAutoResize`.split(`.`));function tf(e,t,n,r){let i=e.nodes.get(t);if(!i||(n=Object.fromEntries(Object.entries(n).filter(([,e])=>e!==void 0)),Object.keys(n).every(e=>i[e]===n[e])))return null;Object.keys(n).some(e=>ef.has(e))&&e.clearAbsPosCache();let a=n;return i.type===`TEXT`&&(a={...$d(i,n),...n}),n.vectorNetwork&&(a={...a,vectorNetwork:Bs(n.vectorNetwork)}),r?.(i,a),e.positionPreviewVersion++,Object.assign(i,a),a}function nf(e,t){if(t.length===0)return;let n=new Set(e.source.editedFields);for(let e of t)n.add(e);e.source.editedFields=[...n]}function rf(e){return e.filter(e=>e.type===`INSTANCE_SWAP`).map(e=>e.id)}function af(e){return new Set([...e].flatMap(e=>rf(e.componentPropertyDefinitions)))}function of(e,t,n,r){let i={},a=e.componentId?n.component(e.componentId,t.componentId):null;a!==e.componentId&&(i.componentId=a);let o=Ie(e.instanceOverrides,{node:e=>n.layer(e,a),variable:n.variable});N(o,e.instanceOverrides)||(i.instanceOverrides=o);let s=new Map(t.componentPropertyDefinitions.map(e=>[e.id,e.defaultValue])),c=e.componentPropertyDefinitions.map(e=>e.type===`INSTANCE_SWAP`&&e.defaultValue?{...e,defaultValue:n.component(e.defaultValue,s.get(e.id)??null)}:e);N(c,e.componentPropertyDefinitions)||(i.componentPropertyDefinitions=c);let l=O(e.componentPropertyAssignments,(e,i)=>r.has(i)?n.component(e,t.componentPropertyAssignments[i]??null):e);N(l,e.componentPropertyAssignments)||(i.componentPropertyAssignments=l);for(let t of[`connectorStart`,`connectorEnd`]){let r=e[t],a=r?.nodeId?n.endpoint(r.nodeId):null;r&&a&&a!==r.nodeId&&(i[t]={...r,nodeId:a})}if(n.link){let t=el(e.styleRuns,{variable:e=>e,style:e=>e,node:n.link});N(t,e.styleRuns)||(i.styleRuns=t)}return i}function sf(e,t,n={}){let r=e=>t.get(e)??e,i={component:r,layer:r,endpoint:r,link:n.followTextLinks?r:void 0,variable:e=>e},a=[...t.values()].flatMap(t=>e.getNode(t)??[]),o=af(a);for(let t of a){let n=of(t,t,i,/* @__PURE__ */ new Set([...o,...rf(Mu(e,t))]));Object.keys(n).length>0&&e.updateNode(t.id,n)}}function cf(e,t){return e===t?0:e<t?-1:1}function lf(e){let t=Math.floor(e/94),n=String.fromCharCode(33+e%94);return`~`.repeat(t)+n}function uf(e,t){if(e!==null&&t!==null&&e>=t)return null;let n=e??``,r=t??``,i=0;for(;i<n.length&&i<r.length&&n[i]===r[i];)i++;let a=i<n.length?n.charCodeAt(i):32,o=t!==null&&i<t.length?t.charCodeAt(i):127;if(o-a>1)return n.slice(0,i)+String.fromCharCode(Math.floor((a+o)/2));if(i<n.length)return n.slice(0,i+1)+(uf(n.slice(i+1),null)??`O`);let s=t?.slice(i+1)??``;return!t||s===``?null:t.slice(0,i+1)+(uf(null,s)??``)}function df(e,t,n){for(let r=uf(e,t);r!==null;r=uf(r,t)){if(r+n<t)return r+n;if(!t.startsWith(r))return null}return null}function ff(e,t,n=``){let r=uf(e,t);return r===null?(uf(e,null)??`O`)+n:n?t===null?r+n:df(e,t,n)??r:r}function pf(e,t){return uf(e,t)!==null}function mf(e){let t=[],n=/* @__PURE__ */ new Map;for(let r=0;r<e.length;r++){let i=e[r];if(!i)continue;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;(e[t[n]]??``)<i?a=n+1:o=n}a===0&&r>0&&!pf(null,i)||(a>0&&n.set(r,t[a-1]),t[a]=r)}let r=/* @__PURE__ */ new Set;for(let e=t.at(-1);e!==void 0;e=n.get(e))r.add(e);return r}function hf(e,t={}){let n=[],r=null,i=[],a=(e,n,r)=>{if(t.suffix){let e=ff(n,r,t.suffix());return r===null||e<r?e:null}let i=lf(e);return(n===null||i>n)&&(r===null||i<r)?i:uf(n,r)},o=e=>{let t=[],n=r;for(let r of i){let i=a(r,n,e);if(i===null)return null;t.push(i),n=i}return t},s=mf(e);for(let t=0;t<e.length;t++){let a=e[t],c=a&&s.has(t)?o(a):null;a&&c?(i.forEach((e,t)=>n[e]=c[t]),n[t]=a,r=a,i=[]):i.push(t)}let c=o(null)??[];return i.forEach((e,t)=>n[e]=c[t]),n}const gf=(e,t)=>{if(typeof e==`number`){if(t===3)return{mode:`rgb`,r:(e>>8&15|e>>4&240)/255,g:(e>>4&15|e&240)/255,b:(e&15|e<<4&240)/255};if(t===4)return{mode:`rgb`,r:(e>>12&15|e>>8&240)/255,g:(e>>8&15|e>>4&240)/255,b:(e>>4&15|e&240)/255,alpha:(e&15|e<<4&240)/255};if(t===6)return{mode:`rgb`,r:(e>>16&255)/255,g:(e>>8&255)/255,b:(e&255)/255};if(t===8)return{mode:`rgb`,r:(e>>24&255)/255,g:(e>>16&255)/255,b:(e>>8&255)/255,alpha:(e&255)/255}}},_f={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vf=e=>gf(_f[e.toLowerCase()],6),yf=/^#?([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})$/i,bf=e=>{let t;return(t=e.match(yf))?gf(parseInt(t[1],16),t[1].length):void 0},xf=`([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)`,Sf=`${xf}%`,Cf=`(?:${xf}%|${xf})`,wf=`(?:${xf}%|${xf}|none)`,Tf=`(?:${xf}(deg|grad|rad|turn)|${xf})`,Ef=`\\s*,\\s*`;RegExp(`^`+wf+`$`);const Df=RegExp(`^rgba?\\(\\s*${xf}${Ef}${xf}${Ef}${xf}\\s*(?:,\\s*${Cf}\\s*)?\\)$`),Of=RegExp(`^rgba?\\(\\s*${Sf}${Ef}${Sf}${Ef}${Sf}\\s*(?:,\\s*${Cf}\\s*)?\\)$`),kf=e=>{let t={mode:`rgb`},n;if(n=e.match(Df))n[1]!==void 0&&(t.r=n[1]/255),n[2]!==void 0&&(t.g=n[2]/255),n[3]!==void 0&&(t.b=n[3]/255);else if(n=e.match(Of))n[1]!==void 0&&(t.r=n[1]/100),n[2]!==void 0&&(t.g=n[2]/100),n[3]!==void 0&&(t.b=n[3]/100);else return;return n[4]===void 0?n[5]!==void 0&&(t.alpha=Math.max(0,Math.min(1,+n[5]))):t.alpha=Math.max(0,Math.min(1,n[4]/100)),t},Af=(e,t)=>e===void 0?void 0:typeof e==`object`?e.mode===void 0?t?{...e,mode:t}:void 0:e:Qf(e),jf=(e=`rgb`)=>t=>(t=Af(t,e))===void 0?void 0:t.mode===e?t:Mf[t.mode][e]?Mf[t.mode][e](t):e===`rgb`?Mf[t.mode].rgb(t):Mf.rgb[e](Mf[t.mode].rgb(t)),Mf={},Nf={},Pf=[],Ff={},If=e=>e,B=e=>(Mf[e.mode]={...Mf[e.mode],...e.toMode},Object.keys(e.fromMode||{}).forEach(t=>{Mf[t]||(Mf[t]={}),Mf[t][e.mode]=e.fromMode[t]}),e.ranges||={},e.difference||={},e.channels.forEach(t=>{if(e.ranges[t]===void 0&&(e.ranges[t]=[0,1]),!e.interpolate[t])throw Error(`Missing interpolator for: ${t}`);typeof e.interpolate[t]==`function`&&(e.interpolate[t]={use:e.interpolate[t]}),e.interpolate[t].fixup||(e.interpolate[t].fixup=If)}),Nf[e.mode]=e,(e.parse||[]).forEach(t=>{Rf(t,e.mode)}),jf(e.mode)),Lf=e=>Nf[e],Rf=(e,t)=>{if(typeof e==`string`){if(!t)throw Error(`'mode' required when 'parser' is a string`);Ff[e]=t}else typeof e==`function`&&Pf.indexOf(e)<0&&Pf.push(e)},zf=/[^\x00-\x7F]|[a-zA-Z_]/,Bf=/[^\x00-\x7F]|[-\w]/,V={Function:`function`,Ident:`ident`,Number:`number`,Percentage:`percentage`,ParenClose:`)`,None:`none`,Hue:`hue`,Alpha:`alpha`};let H=0;function Vf(e){let t=e[H],n=e[H+1];return t===`-`||t===`+`?/\d/.test(n)||n===`.`&&/\d/.test(e[H+2]):t===`.`?/\d/.test(n):/\d/.test(t)}function Hf(e){if(H>=e.length)return!1;let t=e[H];if(zf.test(t))return!0;if(t===`-`){if(e.length-H<2)return!1;let t=e[H+1];return!!(t===`-`||zf.test(t))}return!1}const Uf={deg:1,rad:180/Math.PI,grad:.9,turn:360};function Wf(e){let t=``;if((e[H]===`-`||e[H]===`+`)&&(t+=e[H++]),t+=Gf(e),e[H]===`.`&&/\d/.test(e[H+1])&&(t+=e[H++]+Gf(e)),(e[H]===`e`||e[H]===`E`)&&((e[H+1]===`-`||e[H+1]===`+`)&&/\d/.test(e[H+2])?t+=e[H++]+e[H++]+Gf(e):/\d/.test(e[H+1])&&(t+=e[H++]+Gf(e))),Hf(e)){let n=Kf(e);return n===`deg`||n===`rad`||n===`turn`||n===`grad`?{type:V.Hue,value:t*Uf[n]}:void 0}return e[H]===`%`?(H++,{type:V.Percentage,value:+t}):{type:V.Number,value:+t}}function Gf(e){let t=``;for(;/\d/.test(e[H]);)t+=e[H++];return t}function Kf(e){let t=``;for(;H<e.length&&Bf.test(e[H]);)t+=e[H++];return t}function qf(e){let t=Kf(e);return e[H]===`(`?(H++,{type:V.Function,value:t}):t===`none`?{type:V.None,value:void 0}:{type:V.Ident,value:t}}function Jf(e=``){let t=e.trim(),n=[],r;for(H=0;H<t.length;)if(r=t[H++],r===`
`||r===`	`||r===` `)for(;H<t.length&&(t[H]===`
`||t[H]===`	`||t[H]===` `);)H++;else{if(r===`,`)return;if(r===`)`)n.push({type:V.ParenClose});else{if(r===`+`){if(H--,Vf(t)){n.push(Wf(t));continue}return}if(r===`-`){if(H--,Vf(t)){n.push(Wf(t));continue}if(Hf(t)){n.push({type:V.Ident,value:Kf(t)});continue}return}if(r===`.`){if(H--,Vf(t)){n.push(Wf(t));continue}return}if(r===`/`){for(;H<t.length&&(t[H]===`
`||t[H]===`	`||t[H]===` `);)H++;let e;if(Vf(t)&&(e=Wf(t),e.type!==V.Hue)){n.push({type:V.Alpha,value:e});continue}if(Hf(t)&&Kf(t)===`none`){n.push({type:V.Alpha,value:{type:V.None,value:void 0}});continue}return}if(/\d/.test(r))H--,n.push(Wf(t));else if(zf.test(r))H--,n.push(qf(t));else return}}return n}function Yf(e){e._i=0;let t=e[e._i++];if(!t||t.type!==V.Function||t.value!==`color`||(t=e[e._i++],t.type!==V.Ident))return;let n=Ff[t.value];if(!n)return;let r={mode:n},i=Xf(e,!1);if(!i)return;let a=Lf(n).channels;for(let e=0,t,n;e<a.length;e++)t=i[e],n=a[e],t.type!==V.None&&(r[n]=t.type===V.Number?t.value:t.value/100,n===`alpha`&&(r[n]=Math.max(0,Math.min(1,r[n]))));return r}function Xf(e,t){let n=[],r;for(;e._i<e.length;)if(r=e[e._i++],r.type===V.None||r.type===V.Number||r.type===V.Alpha||r.type===V.Percentage||t&&r.type===V.Hue)n.push(r);else if(r.type===V.ParenClose){if(e._i<e.length)return}else return;if(!(n.length<3||n.length>4)){if(n.length===4){if(n[3].type!==V.Alpha)return;n[3]=n[3].value}return n.length===3&&n.push({type:V.None,value:void 0}),n.every(e=>e.type!==V.Alpha)?n:void 0}}function Zf(e,t){e._i=0;let n=e[e._i++];if(!n||n.type!==V.Function)return;let r=Xf(e,t);if(r)return r.unshift(n.value),r}const Qf=e=>{if(typeof e!=`string`)return;let t=Jf(e),n=t?Zf(t,!0):void 0,r,i=0,a=Pf.length;for(;i<a;)if((r=Pf[i++](e,n))!==void 0)return r;return t?Yf(t):void 0};function $f(e,t){if(!t||t[0]!==`rgb`&&t[0]!==`rgba`)return;let n={mode:`rgb`},[,r,i,a,o]=t;if(r.type!==V.Hue&&i.type!==V.Hue&&a.type!==V.Hue)return r.type!==V.None&&(n.r=r.type===V.Number?r.value/255:r.value/100),i.type!==V.None&&(n.g=i.type===V.Number?i.value/255:i.value/100),a.type!==V.None&&(n.b=a.type===V.Number?a.value/255:a.value/100),o.type!==V.None&&(n.alpha=Math.min(1,Math.max(0,o.type===V.Number?o.value:o.value/100))),n}const ep=e=>e===`transparent`?{mode:`rgb`,r:0,g:0,b:0,alpha:0}:void 0,tp=(e,t,n)=>e+n*(t-e),np=e=>{let t=[];for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1];r===void 0&&i===void 0?t.push(void 0):r!==void 0&&i!==void 0?t.push([r,i]):t.push(r===void 0?[i,i]:[r,r])}return t},U=(e=>t=>{let n=np(t);return t=>{let r=t*n.length,i=t>=1?n.length-1:Math.max(Math.floor(r),0),a=n[i];return a===void 0?void 0:e(a[0],a[1],r-i)}})(tp),rp=e=>{let t=!1,n=e.map(e=>e===void 0?1:(t=!0,e));return t?n:e},ip={mode:`rgb`,channels:[`r`,`g`,`b`,`alpha`],parse:[$f,bf,kf,vf,ep,`srgb`],serialize:`srgb`,interpolate:{r:U,g:U,b:U,alpha:{use:U,fixup:rp}},gamut:!0,white:{r:1,g:1,b:1},black:{r:0,g:0,b:0}},ap=(e=0)=>Math.abs(e)**(563/256)*Math.sign(e),op=e=>{let t=ap(e.r),n=ap(e.g),r=ap(e.b),i={mode:`xyz65`,x:.5766690429101305*t+.1855582379065463*n+.1882286462349947*r,y:.297344975250536*t+.6273635662554661*n+.0752914584939979*r,z:.0270313613864123*t+.0706888525358272*n+.9913375368376386*r};return e.alpha!==void 0&&(i.alpha=e.alpha),i},sp=e=>Math.abs(e)**(256/563)*Math.sign(e),cp=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`a98`,r:sp(e*2.0415879038107465-t*.5650069742788597-.3447313507783297*n),g:sp(e*-.9692436362808798+t*1.8759675015077206+.0415550574071756*n),b:sp(e*.0134442806320312-t*.1183623922310184+1.0151749943912058*n)};return r!==void 0&&(i.alpha=r),i},lp=(e=0)=>{let t=Math.abs(e);return t<=.04045?e/12.92:(Math.sign(e)||1)*((t+.055)/1.055)**2.4},up=({r:e,g:t,b:n,alpha:r})=>{let i={mode:`lrgb`,r:lp(e),g:lp(t),b:lp(n)};return r!==void 0&&(i.alpha=r),i},dp=e=>{let{r:t,g:n,b:r,alpha:i}=up(e),a={mode:`xyz65`,x:.4123907992659593*t+.357584339383878*n+.1804807884018343*r,y:.2126390058715102*t+.715168678767756*n+.0721923153607337*r,z:.0193308187155918*t+.119194779794626*n+.9505321522496607*r};return i!==void 0&&(a.alpha=i),a},fp=(e=0)=>{let t=Math.abs(e);return t>.0031308?(Math.sign(e)||1)*(1.055*t**(1/2.4)-.055):e*12.92},pp=({r:e,g:t,b:n,alpha:r},i=`rgb`)=>{let a={mode:i,r:fp(e),g:fp(t),b:fp(n)};return r!==void 0&&(a.alpha=r),a},mp=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=pp({r:e*3.2409699419045226-t*1.537383177570094-.4986107602930034*n,g:e*-.9692436362808796+t*1.8759675015077204+.0415550574071756*n,b:e*.0556300796969936-t*.2039769588889765+1.0569715142428784*n});return r!==void 0&&(i.alpha=r),i},hp={...ip,mode:`a98`,parse:[`a98-rgb`],serialize:`a98-rgb`,fromMode:{rgb:e=>cp(dp(e)),xyz65:cp},toMode:{rgb:e=>mp(op(e)),xyz65:op}},gp=e=>(e%=360)<0?e+360:e,_p=(e,t)=>e.map((n,r,i)=>{if(n===void 0)return n;let a=gp(n);return r===0||e[r-1]===void 0?a:t(a-gp(i[r-1]))}).reduce((e,t)=>!e.length||t===void 0||e[e.length-1]===void 0?(e.push(t),e):(e.push(t+e[e.length-1]),e),[]),vp=e=>_p(e,e=>Math.abs(e)<=180?e:e-360*Math.sign(e)),yp=[-.14861,1.78277,-.29227,-.90649,1.97294,0],bp=Math.PI/180,xp=180/Math.PI;let Sp=yp[3]*yp[4],Cp=yp[1]*yp[4],wp=yp[1]*yp[2]-yp[0]*yp[3];const Tp=({r:e,g:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(wp*n+e*Sp-t*Cp)/(wp+Sp-Cp),a=n-i,o=(yp[4]*(t-i)-yp[2]*a)/yp[3],s={mode:`cubehelix`,l:i,s:i===0||i===1?void 0:Math.sqrt(a*a+o*o)/(yp[4]*i*(1-i))};return s.s&&(s.h=Math.atan2(o,a)*xp-120),r!==void 0&&(s.alpha=r),s},Ep=({h:e,s:t,l:n,alpha:r})=>{let i={mode:`rgb`};e=(e===void 0?0:e+120)*bp,n===void 0&&(n=0);let a=t===void 0?0:t*n*(1-n),o=Math.cos(e),s=Math.sin(e);return i.r=n+a*(yp[0]*o+yp[1]*s),i.g=n+a*(yp[2]*o+yp[3]*s),i.b=n+a*(yp[4]*o+yp[5]*s),r!==void 0&&(i.alpha=r),i},Dp=(e,t)=>{if(e.h===void 0||t.h===void 0||!e.s||!t.s)return 0;let n=gp(e.h),r=gp(t.h),i=Math.sin((r-n+360)/2*Math.PI/180);return 2*Math.sqrt(e.s*t.s)*i},Op=(e,t)=>{if(e.h===void 0||t.h===void 0)return 0;let n=gp(e.h),r=gp(t.h);return Math.abs(r-n)>180?n-(r-360*Math.sign(r-n)):r-n},kp=(e,t)=>{if(e.h===void 0||t.h===void 0||!e.c||!t.c)return 0;let n=gp(e.h),r=gp(t.h),i=Math.sin((r-n+360)/2*Math.PI/180);return 2*Math.sqrt(e.c*t.c)*i},Ap=(e=`rgb`,t=[1,1,1,0])=>{let n=Lf(e),r=n.channels,i=n.difference,a=jf(e);return(e,n)=>{let o=a(e),s=a(n);return Math.sqrt(r.reduce((e,n,r)=>{let a=i[n]?i[n](o,s):o[n]-s[n];return e+(t[r]||0)*(isNaN(a)?0:a)**2},0))}},jp=e=>{let t=e.reduce((e,t)=>{if(t!==void 0){let n=t*Math.PI/180;e.sin+=Math.sin(n),e.cos+=Math.cos(n)}return e},{sin:0,cos:0}),n=Math.atan2(t.sin,t.cos)*180/Math.PI;return n<0?360+n:n},Mp={mode:`cubehelix`,channels:[`h`,`s`,`l`,`alpha`],parse:[`--cubehelix`],serialize:`--cubehelix`,ranges:{h:[0,360],s:[0,4.614],l:[0,1]},fromMode:{rgb:Tp},toMode:{rgb:Ep},interpolate:{h:{use:U,fixup:vp},s:U,l:U,alpha:{use:U,fixup:rp}},difference:{h:Dp},average:{h:jp}},Np=({l:e,a:t,b:n,alpha:r},i=`lch`)=>{t===void 0&&(t=0),n===void 0&&(n=0);let a=Math.sqrt(t*t+n*n),o={mode:i,l:e,c:a};return a&&(o.h=gp(Math.atan2(n,t)*180/Math.PI)),r!==void 0&&(o.alpha=r),o},Pp=({l:e,c:t,h:n,alpha:r},i=`lab`)=>{n===void 0&&(n=0);let a={mode:i,l:e,a:t?t*Math.cos(n/180*Math.PI):0,b:t?t*Math.sin(n/180*Math.PI):0};return r!==void 0&&(a.alpha=r),a},Fp=29**3/27,Ip=216/29**3,W={X:.3457/.3585,Y:1,Z:.2958/.3585},Lp={X:.3127/.329,Y:1,Z:.3583/.329};let Rp=e=>e**3>Ip?e**3:(116*e-16)/Fp;const zp=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(e+16)/116,a=t/500+i,o=i-n/200,s={mode:`xyz65`,x:Rp(a)*Lp.X,y:Rp(i)*Lp.Y,z:Rp(o)*Lp.Z};return r!==void 0&&(s.alpha=r),s},Bp=e=>mp(zp(e)),Vp=e=>e>Ip?Math.cbrt(e):(Fp*e+16)/116,Hp=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Vp(e/Lp.X),a=Vp(t/Lp.Y),o=Vp(n/Lp.Z),s={mode:`lab65`,l:116*a-16,a:500*(i-a),b:200*(a-o)};return r!==void 0&&(s.alpha=r),s},Up=e=>{let t=Hp(dp(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t},Wp=26/180*Math.PI,Gp=Math.cos(Wp),Kp=Math.sin(Wp),qp=100/Math.log(1.39),Jp=({l:e,c:t,h:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`lab65`,l:(Math.exp(+e/qp)-1)/.0039},a=(Math.exp(.0435*t)-1)/.075,o=a*Math.cos(n/180*Math.PI-Wp),s=a*Math.sin(n/180*Math.PI-Wp);return i.a=o*Gp-s/.83*Kp,i.b=o*Kp+s/.83*Gp,r!==void 0&&(i.alpha=r),i},Yp=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=t*Gp+n*Kp,a=.83*(n*Gp-t*Kp),o=Math.sqrt(i*i+a*a),s={mode:`dlch`,l:+qp*Math.log(1+.0039*e),c:Math.log(1+.075*o)/.0435};return s.c&&(s.h=gp((Math.atan2(a,i)+Wp)/Math.PI*180)),r!==void 0&&(s.alpha=r),s},Xp=e=>Jp(Np(e,`dlch`)),Zp=e=>Pp(Yp(e),`dlab`),Qp={mode:`dlab`,parse:[`--din99o-lab`],serialize:`--din99o-lab`,toMode:{lab65:Xp,rgb:e=>Bp(Xp(e))},fromMode:{lab65:Zp,rgb:e=>Zp(Up(e))},channels:[`l`,`a`,`b`,`alpha`],ranges:{l:[0,100],a:[-40.09,45.501],b:[-40.469,44.344]},interpolate:{l:U,a:U,b:U,alpha:{use:U,fixup:rp}}},$p={mode:`dlch`,parse:[`--din99o-lch`],serialize:`--din99o-lch`,toMode:{lab65:Jp,dlab:e=>Pp(e,`dlab`),rgb:e=>Bp(Jp(e))},fromMode:{lab65:Yp,dlab:e=>Np(e,`dlch`),rgb:e=>Yp(Up(e))},channels:[`l`,`c`,`h`,`alpha`],ranges:{l:[0,100],c:[0,51.484],h:[0,360]},interpolate:{l:U,c:U,h:{use:U,fixup:vp},alpha:{use:U,fixup:rp}},difference:{h:kp},average:{h:jp}};function em({h:e,s:t,i:n,alpha:r}){e=gp(e===void 0?0:e),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.abs(e/60%2-1),a;switch(Math.floor(e/60)){case 0:a={r:n*(1+t*(3/(2-i)-1)),g:n*(1+t*(3*(1-i)/(2-i)-1)),b:n*(1-t)};break;case 1:a={r:n*(1+t*(3*(1-i)/(2-i)-1)),g:n*(1+t*(3/(2-i)-1)),b:n*(1-t)};break;case 2:a={r:n*(1-t),g:n*(1+t*(3/(2-i)-1)),b:n*(1+t*(3*(1-i)/(2-i)-1))};break;case 3:a={r:n*(1-t),g:n*(1+t*(3*(1-i)/(2-i)-1)),b:n*(1+t*(3/(2-i)-1))};break;case 4:a={r:n*(1+t*(3*(1-i)/(2-i)-1)),g:n*(1-t),b:n*(1+t*(3/(2-i)-1))};break;case 5:a={r:n*(1+t*(3/(2-i)-1)),g:n*(1-t),b:n*(1+t*(3*(1-i)/(2-i)-1))};break;default:a={r:n*(1-t),g:n*(1-t),b:n*(1-t)}}return a.mode=`rgb`,r!==void 0&&(a.alpha=r),a}function tm({r:e,g:t,b:n,alpha:r}){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.max(e,t,n),a=Math.min(e,t,n),o={mode:`hsi`,s:e+t+n===0?0:1-3*a/(e+t+n),i:(e+t+n)/3};return i-a!==0&&(o.h=(i===e?(t-n)/(i-a)+(t<n)*6:i===t?(n-e)/(i-a)+2:(e-t)/(i-a)+4)*60),r!==void 0&&(o.alpha=r),o}const nm={mode:`hsi`,toMode:{rgb:em},parse:[`--hsi`],serialize:`--hsi`,fromMode:{rgb:tm},channels:[`h`,`s`,`i`,`alpha`],ranges:{h:[0,360]},gamut:`rgb`,interpolate:{h:{use:U,fixup:vp},s:U,i:U,alpha:{use:U,fixup:rp}},difference:{h:Dp},average:{h:jp}};function rm({h:e,s:t,l:n,alpha:r}){e=gp(e===void 0?0:e),t===void 0&&(t=0),n===void 0&&(n=0);let i=n+t*(n<.5?n:1-n),a=i-(i-n)*2*Math.abs(e/60%2-1),o;switch(Math.floor(e/60)){case 0:o={r:i,g:a,b:2*n-i};break;case 1:o={r:a,g:i,b:2*n-i};break;case 2:o={r:2*n-i,g:i,b:a};break;case 3:o={r:2*n-i,g:a,b:i};break;case 4:o={r:a,g:2*n-i,b:i};break;case 5:o={r:i,g:2*n-i,b:a};break;default:o={r:2*n-i,g:2*n-i,b:2*n-i}}return o.mode=`rgb`,r!==void 0&&(o.alpha=r),o}function im({r:e,g:t,b:n,alpha:r}){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.max(e,t,n),a=Math.min(e,t,n),o={mode:`hsl`,s:i===a?0:(i-a)/(1-Math.abs(i+a-1)),l:.5*(i+a)};return i-a!==0&&(o.h=(i===e?(t-n)/(i-a)+(t<n)*6:i===t?(n-e)/(i-a)+2:(e-t)/(i-a)+4)*60),r!==void 0&&(o.alpha=r),o}const am=(e,t)=>{switch(t){case`deg`:return+e;case`rad`:return e/Math.PI*180;case`grad`:return e/10*9;case`turn`:return e*360}},om=RegExp(`^hsla?\\(\\s*${Tf}${Ef}${Sf}${Ef}${Sf}\\s*(?:,\\s*${Cf}\\s*)?\\)$`),sm=e=>{let t=e.match(om);if(!t)return;let n={mode:`hsl`};return t[3]===void 0?t[1]!==void 0&&t[2]!==void 0&&(n.h=am(t[1],t[2])):n.h=+t[3],t[4]!==void 0&&(n.s=Math.min(Math.max(0,t[4]/100),1)),t[5]!==void 0&&(n.l=Math.min(Math.max(0,t[5]/100),1)),t[6]===void 0?t[7]!==void 0&&(n.alpha=Math.max(0,Math.min(1,+t[7]))):n.alpha=Math.max(0,Math.min(1,t[6]/100)),n};function cm(e,t){if(!t||t[0]!==`hsl`&&t[0]!==`hsla`)return;let n={mode:`hsl`},[,r,i,a,o]=t;if(r.type!==V.None){if(r.type===V.Percentage)return;n.h=r.value}if(i.type!==V.None){if(i.type===V.Hue)return;n.s=i.value/100}if(a.type!==V.None){if(a.type===V.Hue)return;n.l=a.value/100}return o.type!==V.None&&(n.alpha=Math.min(1,Math.max(0,o.type===V.Number?o.value:o.value/100))),n}const lm={mode:`hsl`,toMode:{rgb:rm},fromMode:{rgb:im},channels:[`h`,`s`,`l`,`alpha`],ranges:{h:[0,360]},gamut:`rgb`,parse:[cm,sm],serialize:e=>`hsl(${e.h===void 0?`none`:e.h} ${e.s===void 0?`none`:e.s*100+`%`} ${e.l===void 0?`none`:e.l*100+`%`}${e.alpha<1?` / ${e.alpha}`:``})`,interpolate:{h:{use:U,fixup:vp},s:U,l:U,alpha:{use:U,fixup:rp}},difference:{h:Dp},average:{h:jp}};function um({h:e,s:t,v:n,alpha:r}){e=gp(e===void 0?0:e),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.abs(e/60%2-1),a;switch(Math.floor(e/60)){case 0:a={r:n,g:n*(1-t*i),b:n*(1-t)};break;case 1:a={r:n*(1-t*i),g:n,b:n*(1-t)};break;case 2:a={r:n*(1-t),g:n,b:n*(1-t*i)};break;case 3:a={r:n*(1-t),g:n*(1-t*i),b:n};break;case 4:a={r:n*(1-t*i),g:n*(1-t),b:n};break;case 5:a={r:n,g:n*(1-t),b:n*(1-t*i)};break;default:a={r:n*(1-t),g:n*(1-t),b:n*(1-t)}}return a.mode=`rgb`,r!==void 0&&(a.alpha=r),a}function dm({r:e,g:t,b:n,alpha:r}){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.max(e,t,n),a=Math.min(e,t,n),o={mode:`hsv`,s:i===0?0:1-a/i,v:i};return i-a!==0&&(o.h=(i===e?(t-n)/(i-a)+(t<n)*6:i===t?(n-e)/(i-a)+2:(e-t)/(i-a)+4)*60),r!==void 0&&(o.alpha=r),o}const fm={mode:`hsv`,toMode:{rgb:um},parse:[`--hsv`],serialize:`--hsv`,fromMode:{rgb:dm},channels:[`h`,`s`,`v`,`alpha`],ranges:{h:[0,360]},gamut:`rgb`,interpolate:{h:{use:U,fixup:vp},s:U,v:U,alpha:{use:U,fixup:rp}},difference:{h:Dp},average:{h:jp}};function pm({h:e,w:t,b:n,alpha:r}){if(t===void 0&&(t=0),n===void 0&&(n=0),t+n>1){let e=t+n;t/=e,n/=e}return um({h:e,s:n===1?1:1-t/(1-n),v:1-n,alpha:r})}function mm(e){let t=dm(e);if(t===void 0)return;let n=t.s===void 0?0:t.s,r=t.v===void 0?0:t.v,i={mode:`hwb`,w:(1-n)*r,b:1-r};return t.h!==void 0&&(i.h=t.h),t.alpha!==void 0&&(i.alpha=t.alpha),i}function hm(e,t){if(!t||t[0]!==`hwb`)return;let n={mode:`hwb`},[,r,i,a,o]=t;if(r.type!==V.None){if(r.type===V.Percentage)return;n.h=r.value}if(i.type!==V.None){if(i.type===V.Hue)return;n.w=i.value/100}if(a.type!==V.None){if(a.type===V.Hue)return;n.b=a.value/100}return o.type!==V.None&&(n.alpha=Math.min(1,Math.max(0,o.type===V.Number?o.value:o.value/100))),n}const gm={mode:`hwb`,toMode:{rgb:pm},fromMode:{rgb:mm},channels:[`h`,`w`,`b`,`alpha`],ranges:{h:[0,360]},gamut:`rgb`,parse:[hm],serialize:e=>`hwb(${e.h===void 0?`none`:e.h} ${e.w===void 0?`none`:e.w*100+`%`} ${e.b===void 0?`none`:e.b*100+`%`}${e.alpha<1?` / ${e.alpha}`:``})`,interpolate:{h:{use:U,fixup:vp},w:U,b:U,alpha:{use:U,fixup:rp}},difference:{h:Op},average:{h:jp}},_m=.1593017578125,vm=78.84375,ym=.8359375,bm=18.8515625,xm=18.6875;function Sm(e){if(e<0)return 0;let t=e**(1/vm);return 1e4*(Math.max(0,t-ym)/(bm-xm*t))**(1/_m)}function Cm(e){if(e<0)return 0;let t=(e/1e4)**_m;return((ym+bm*t)/(1+xm*t))**vm}const wm=e=>Math.max(e/203,0),Tm=({i:e,t,p:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Sm(e+.008609037037932761*t+.11102962500302593*n),a=Sm(e-.00860903703793275*t-.11102962500302599*n),o=Sm(e+.5600313357106791*t-.32062717498731885*n),s={mode:`xyz65`,x:wm(2.070152218389422*i-1.3263473389671556*a+.2066510476294051*o),y:wm(.3647385209748074*i+.680566024947227*a-.0453045459220346*o),z:wm(-.049747207535812*i-.0492609666966138*a+1.1880659249923042*o)};return r!==void 0&&(s.alpha=r),s},Em=(e=0)=>Math.max(e*203,0),Dm=({x:e,y:t,z:n,alpha:r})=>{let i=Em(e),a=Em(t),o=Em(n),s=Cm(.3592832590121217*i+.6976051147779502*a-.0358915932320289*o),c=Cm(-.1920808463704995*i+1.1004767970374323*a+.0753748658519118*o),l=Cm(.0070797844607477*i+.0748396662186366*a+.8433265453898765*o),u={mode:`itp`,i:.5*s+.5*c,t:1.61376953125*s-3.323486328125*c+1.709716796875*l,p:4.378173828125*s-4.24560546875*c-.132568359375*l};return r!==void 0&&(u.alpha=r),u},Om={mode:`itp`,channels:[`i`,`t`,`p`,`alpha`],parse:[`--ictcp`],serialize:`--ictcp`,toMode:{xyz65:Tm,rgb:e=>mp(Tm(e))},fromMode:{xyz65:Dm,rgb:e=>Dm(dp(e))},ranges:{i:[0,.581],t:[-.369,.272],p:[-.164,.331]},interpolate:{i:U,t:U,p:U,alpha:{use:U,fixup:rp}}},km=e=>{if(e<0)return 0;let t=(e/1e4)**_m;return((ym+bm*t)/(1+xm*t))**134.03437499999998},Am=(e=0)=>Math.max(e*203,0),jm=({x:e,y:t,z:n,alpha:r})=>{e=Am(e),t=Am(t),n=Am(n);let i=1.15*e-.15*n,a=.66*t+.34*e,o=km(.41478972*i+.579999*a+.014648*n),s=km(-.20151*i+1.120649*a+.0531008*n),c=km(-.0166008*i+.2648*a+.6684799*n),l=(o+s)/2,u={mode:`jab`,j:.44*l/(1-.56*l)-16295499532821565e-27,a:3.524*o-4.066708*s+.542708*c,b:.199076*o+1.096799*s-1.295875*c};return r!==void 0&&(u.alpha=r),u},Mm=16295499532821565e-27,Nm=e=>{if(e<0)return 0;let t=e**.007460772656268216;return 1e4*((ym-t)/(xm*t-bm))**(1/_m)},Pm=e=>e/203,Fm=({j:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(e+Mm)/(.44+.56*(e+Mm)),a=Nm(i+.13860504*t+.058047316*n),o=Nm(i-.13860504*t-.058047316*n),s=Nm(i-.096019242*t-.8118919*n),c={mode:`xyz65`,x:Pm(1.661373024652174*a-.914523081304348*o+.23136208173913045*s),y:Pm(-.3250758611844533*a+1.571847026732543*o-.21825383453227928*s),z:Pm(-.090982811*a-.31272829*o+1.5227666*s)};return r!==void 0&&(c.alpha=r),c},Im=e=>{let t=jm(dp(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t},Lm=e=>mp(Fm(e)),Rm={mode:`jab`,channels:[`j`,`a`,`b`,`alpha`],parse:[`--jzazbz`],serialize:`--jzazbz`,fromMode:{rgb:Im,xyz65:jm},toMode:{rgb:Lm,xyz65:Fm},ranges:{j:[0,.222],a:[-.109,.129],b:[-.185,.134]},interpolate:{j:U,a:U,b:U,alpha:{use:U,fixup:rp}}},zm=({j:e,a:t,b:n,alpha:r})=>{t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.sqrt(t*t+n*n),a={mode:`jch`,j:e,c:i};return i&&(a.h=gp(Math.atan2(n,t)*180/Math.PI)),r!==void 0&&(a.alpha=r),a},Bm=({j:e,c:t,h:n,alpha:r})=>{n===void 0&&(n=0);let i={mode:`jab`,j:e,a:t?t*Math.cos(n/180*Math.PI):0,b:t?t*Math.sin(n/180*Math.PI):0};return r!==void 0&&(i.alpha=r),i},Vm={mode:`jch`,parse:[`--jzczhz`],serialize:`--jzczhz`,toMode:{jab:Bm,rgb:e=>Lm(Bm(e))},fromMode:{rgb:e=>zm(Im(e)),jab:zm},channels:[`j`,`c`,`h`,`alpha`],ranges:{j:[0,.221],c:[0,.19],h:[0,360]},interpolate:{h:{use:U,fixup:vp},c:U,j:U,alpha:{use:U,fixup:rp}},difference:{h:kp},average:{h:jp}},Hm=29**3/27,Um=216/29**3;let Wm=e=>e**3>Um?e**3:(116*e-16)/Hm;const Gm=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(e+16)/116,a=t/500+i,o=i-n/200,s={mode:`xyz50`,x:Wm(a)*W.X,y:Wm(i)*W.Y,z:Wm(o)*W.Z};return r!==void 0&&(s.alpha=r),s},Km=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=pp({r:e*3.1341359569958707-t*1.6173863321612538-.4906619460083532*n,g:e*-.978795502912089+t*1.916254567259524+.03344273116131949*n,b:e*.07195537988411677-t*.2289768264158322+1.405386058324125*n});return r!==void 0&&(i.alpha=r),i},qm=e=>Km(Gm(e)),Jm=e=>{let{r:t,g:n,b:r,alpha:i}=up(e),a={mode:`xyz50`,x:.436065742824811*t+.3851514688337912*n+.14307845442264197*r,y:.22249319175623702*t+.7168870538238823*n+.06061979053616537*r,z:.013923904500943465*t+.09708128566574634*n+.7140993584005155*r};return i!==void 0&&(a.alpha=i),a},Ym=e=>e>Um?Math.cbrt(e):(Hm*e+16)/116,Xm=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Ym(e/W.X),a=Ym(t/W.Y),o=Ym(n/W.Z),s={mode:`lab`,l:116*a-16,a:500*(i-a),b:200*(a-o)};return r!==void 0&&(s.alpha=r),s},Zm=e=>{let t=Xm(Jm(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t};function Qm(e,t){if(!t||t[0]!==`lab`)return;let n={mode:`lab`},[,r,i,a,o]=t;if(r.type!==V.Hue&&i.type!==V.Hue&&a.type!==V.Hue)return r.type!==V.None&&(n.l=Math.min(Math.max(0,r.value),100)),i.type!==V.None&&(n.a=i.type===V.Number?i.value:i.value*125/100),a.type!==V.None&&(n.b=a.type===V.Number?a.value:a.value*125/100),o.type!==V.None&&(n.alpha=Math.min(1,Math.max(0,o.type===V.Number?o.value:o.value/100))),n}const $m={mode:`lab`,toMode:{xyz50:Gm,rgb:qm},fromMode:{xyz50:Xm,rgb:Zm},channels:[`l`,`a`,`b`,`alpha`],ranges:{l:[0,100],a:[-125,125],b:[-125,125]},parse:[Qm],serialize:e=>`lab(${e.l===void 0?`none`:e.l} ${e.a===void 0?`none`:e.a} ${e.b===void 0?`none`:e.b}${e.alpha<1?` / ${e.alpha}`:``})`,interpolate:{l:U,a:U,b:U,alpha:{use:U,fixup:rp}}},eh={...$m,mode:`lab65`,parse:[`--lab-d65`],serialize:`--lab-d65`,toMode:{xyz65:zp,rgb:Bp},fromMode:{xyz65:Hp,rgb:Up},ranges:{l:[0,100],a:[-125,125],b:[-125,125]}};function th(e,t){if(!t||t[0]!==`lch`)return;let n={mode:`lch`},[,r,i,a,o]=t;if(r.type!==V.None){if(r.type===V.Hue)return;n.l=Math.min(Math.max(0,r.value),100)}if(i.type!==V.None&&(n.c=Math.max(0,i.type===V.Number?i.value:i.value*150/100)),a.type!==V.None){if(a.type===V.Percentage)return;n.h=a.value}return o.type!==V.None&&(n.alpha=Math.min(1,Math.max(0,o.type===V.Number?o.value:o.value/100))),n}const nh={mode:`lch`,toMode:{lab:Pp,rgb:e=>qm(Pp(e))},fromMode:{rgb:e=>Np(Zm(e)),lab:Np},channels:[`l`,`c`,`h`,`alpha`],ranges:{l:[0,100],c:[0,150],h:[0,360]},parse:[th],serialize:e=>`lch(${e.l===void 0?`none`:e.l} ${e.c===void 0?`none`:e.c} ${e.h===void 0?`none`:e.h}${e.alpha<1?` / ${e.alpha}`:``})`,interpolate:{h:{use:U,fixup:vp},c:U,l:U,alpha:{use:U,fixup:rp}},difference:{h:kp},average:{h:jp}},rh={...nh,mode:`lch65`,parse:[`--lch-d65`],serialize:`--lch-d65`,toMode:{lab65:e=>Pp(e,`lab65`),rgb:e=>Bp(Pp(e,`lab65`))},fromMode:{rgb:e=>Np(Up(e),`lch65`),lab65:e=>Np(e,`lch65`)},ranges:{l:[0,100],c:[0,150],h:[0,360]}},ih=({l:e,u:t,v:n,alpha:r})=>{t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.sqrt(t*t+n*n),a={mode:`lchuv`,l:e,c:i};return i&&(a.h=gp(Math.atan2(n,t)*180/Math.PI)),r!==void 0&&(a.alpha=r),a},ah=({l:e,c:t,h:n,alpha:r})=>{n===void 0&&(n=0);let i={mode:`luv`,l:e,u:t?t*Math.cos(n/180*Math.PI):0,v:t?t*Math.sin(n/180*Math.PI):0};return r!==void 0&&(i.alpha=r),i},oh=(e,t,n)=>4*e/(e+15*t+3*n),sh=(e,t,n)=>9*t/(e+15*t+3*n),ch=oh(W.X,W.Y,W.Z),lh=sh(W.X,W.Y,W.Z),uh=e=>e<=Um?Hm*e:116*Math.cbrt(e)-16,dh=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=uh(t/W.Y),a=oh(e,t,n),o=sh(e,t,n);!isFinite(a)||!isFinite(o)?i=a=o=0:(a=13*i*(a-ch),o=13*i*(o-lh));let s={mode:`luv`,l:i,u:a,v:o};return r!==void 0&&(s.alpha=r),s},fh=(e,t,n)=>4*e/(e+15*t+3*n),ph=(e,t,n)=>9*t/(e+15*t+3*n),mh=fh(W.X,W.Y,W.Z),hh=ph(W.X,W.Y,W.Z),gh=({l:e,u:t,v:n,alpha:r})=>{if(e===void 0&&(e=0),e===0)return{mode:`xyz50`,x:0,y:0,z:0};t===void 0&&(t=0),n===void 0&&(n=0);let i=t/(13*e)+mh,a=n/(13*e)+hh,o=W.Y*(e<=8?e/Hm:((e+16)/116)**3),s={mode:`xyz50`,x:9*i*o/(4*a),y:o,z:o*(12-3*i-20*a)/(4*a)};return r!==void 0&&(s.alpha=r),s},_h={mode:`lchuv`,toMode:{luv:ah,rgb:e=>Km(gh(ah(e)))},fromMode:{rgb:e=>ih(dh(Jm(e))),luv:ih},channels:[`l`,`c`,`h`,`alpha`],parse:[`--lchuv`],serialize:`--lchuv`,ranges:{l:[0,100],c:[0,176.956],h:[0,360]},interpolate:{h:{use:U,fixup:vp},c:U,l:U,alpha:{use:U,fixup:rp}},difference:{h:kp},average:{h:jp}},vh={...ip,mode:`lrgb`,toMode:{rgb:pp},fromMode:{rgb:up},parse:[`srgb-linear`],serialize:`srgb-linear`},yh={mode:`luv`,toMode:{xyz50:gh,rgb:e=>Km(gh(e))},fromMode:{xyz50:dh,rgb:e=>dh(Jm(e))},channels:[`l`,`u`,`v`,`alpha`],parse:[`--luv`],serialize:`--luv`,ranges:{l:[0,100],u:[-84.936,175.042],v:[-125.882,87.243]},interpolate:{l:U,u:U,v:U,alpha:{use:U,fixup:rp}}},bh=({r:e,g:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.cbrt(.412221469470763*e+.5363325372617348*t+.0514459932675022*n),a=Math.cbrt(.2119034958178252*e+.6806995506452344*t+.1073969535369406*n),o=Math.cbrt(.0883024591900564*e+.2817188391361215*t+.6299787016738222*n),s={mode:`oklab`,l:.210454268309314*i+.7936177747023054*a-.0040720430116193*o,a:1.9779985324311684*i-2.42859224204858*a+.450593709617411*o,b:.0259040424655478*i+.7827717124575296*a-.8086757549230774*o};return r!==void 0&&(s.alpha=r),s},xh=e=>{let t=bh(up(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t},Sh=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(e+.3963377773761749*t+.2158037573099136*n)**3,a=(e-.1055613458156586*t-.0638541728258133*n)**3,o=(e-.0894841775298119*t-1.2914855480194092*n)**3,s={mode:`lrgb`,r:4.076741636075957*i-3.3077115392580616*a+.2309699031821044*o,g:-1.2684379732850317*i+2.6097573492876887*a-.3413193760026573*o,b:-.0041960761386756*i-.7034186179359362*a+1.7076146940746117*o};return r!==void 0&&(s.alpha=r),s},Ch=e=>pp(Sh(e));function wh(e){let t=.206,n=1.206/1.03;return .5*(n*e-t+Math.sqrt((n*e-t)*(n*e-t)+.12*n*e))}function Th(e){return(e*e+.206*e)/(1.206/1.03*(e+.03))}function Eh(e,t){let n,r,i,a,o,s,c,l;-1.88170328*e-.80936493*t>1?(n=1.19086277,r=1.76576728,i=.59662641,a=.75515197,o=.56771245,s=4.0767416621,c=-3.3077115913,l=.2309699292):1.81444104*e-1.19445276*t>1?(n=.73956515,r=-.45954404,i=.08285427,a=.1254107,o=.14503204,s=-1.2684380046,c=2.6097574011,l=-.3413193965):(n=1.35733652,r=-.00915799,i=-1.1513021,a=-.50559606,o=.00692167,s=-.0041960863,c=-.7034186147,l=1.707614701);let u=n+r*e+i*t+a*e*e+o*e*t,d=.3963377774*e+.2158037573*t,f=-.1055613458*e-.0638541728*t,p=-.0894841775*e-1.291485548*t;{let e=1+u*d,t=1+u*f,n=1+u*p,r=e*e*e,i=t*t*t,a=n*n*n,o=3*d*e*e,m=3*f*t*t,h=3*p*n*n,g=6*d*d*e,_=6*f*f*t,v=6*p*p*n,y=s*r+c*i+l*a,b=s*o+c*m+l*h,x=s*g+c*_+l*v;u-=y*b/(b*b-.5*y*x)}return u}function Dh(e,t){let n=Eh(e,t),r=Sh({l:1,a:n*e,b:n*t}),i=Math.cbrt(1/Math.max(r.r,r.g,r.b));return[i,i*n]}function Oh(e,t,n,r,i,a=null){a||=Dh(e,t);let o;if((n-i)*a[1]-(a[0]-i)*r<=0)o=a[1]*i/(r*a[0]+a[1]*(i-n));else{o=a[1]*(i-1)/(r*(a[0]-1)+a[1]*(i-n));{let a=n-i,s=r,c=.3963377774*e+.2158037573*t,l=-.1055613458*e-.0638541728*t,u=-.0894841775*e-1.291485548*t,d=a+s*c,f=a+s*l,p=a+s*u;{let e=i*(1-o)+o*n,t=o*r,a=e+t*c,s=e+t*l,m=e+t*u,h=a*a*a,g=s*s*s,_=m*m*m,v=3*d*a*a,y=3*f*s*s,b=3*p*m*m,x=6*d*d*a,ee=6*f*f*s,S=6*p*p*m,C=4.0767416621*h-3.3077115913*g+.2309699292*_-1,w=4.0767416621*v-3.3077115913*y+.2309699292*b,T=4.0767416621*x-3.3077115913*ee+.2309699292*S,te=w/(w*w-.5*C*T),E=-C*te,ne=-1.2684380046*h+2.6097574011*g-.3413193965*_-1,re=-1.2684380046*v+2.6097574011*y-.3413193965*b,ie=-1.2684380046*x+2.6097574011*ee-.3413193965*S,ae=re/(re*re-.5*ne*ie),D=-ne*ae,oe=-.0041960863*h-.7034186147*g+1.707614701*_-1,O=-.0041960863*v-.7034186147*y+1.707614701*b,se=-.0041960863*x-.7034186147*ee+1.707614701*S,ce=O/(O*O-.5*oe*se),le=-oe*ce;E=te>=0?E:1e6,D=ae>=0?D:1e6,le=ce>=0?le:1e6,o+=Math.min(E,Math.min(D,le))}}}return o}function kh(e,t,n=null){n||=Dh(e,t);let r=n[0],i=n[1];return[i/r,i/(1-r)]}function Ah(e,t,n){let r=Dh(t,n),i=Oh(t,n,e,1,e,r),a=kh(t,n,r),o=.11516993+1/(7.4477897+4.1590124*n+t*(-2.19557347+1.75198401*n+t*(-2.13704948-10.02301043*n+t*(-4.24894561+5.38770819*n+4.69891013*t)))),s=.11239642+1/(1.6132032-.68124379*n+t*(.40370612+.90148123*n+t*(-.27087943+.6122399*n+t*(.00299215-.45399568*n-.14661872*t)))),c=i/Math.min(e*a[0],(1-e)*a[1]),l=e*o,u=(1-e)*s,d=.9*c*Math.sqrt(Math.sqrt(1/(1/(l*l*l*l)+1/(u*u*u*u))));return l=e*.4,u=(1-e)*.8,[Math.sqrt(1/(1/(l*l)+1/(u*u))),d,i]}function jh(e){let t=e.l===void 0?0:e.l,n=e.a===void 0?0:e.a,r=e.b===void 0?0:e.b,i={mode:`okhsl`,l:wh(t)};e.alpha!==void 0&&(i.alpha=e.alpha);let a=Math.sqrt(n*n+r*r);if(!a)return i.s=0,i;let[o,s,c]=Ah(t,n/a,r/a),l;if(a<s){let e=.8*o,t=1-e/s;l=+a/(e+t*+a)*.8}else{let e=s,t=.2*s*s*1.25*1.25/o,n=1-t/(c-s);l=.8+.2*((a-e)/(t+n*(a-e)))}return l&&(i.s=l,i.h=gp(Math.atan2(r,n)*180/Math.PI)),i}function Mh(e){let t=e.h===void 0?0:e.h,n=e.s===void 0?0:e.s,r=e.l===void 0?0:e.l,i={mode:`oklab`,l:Th(r)};if(e.alpha!==void 0&&(i.alpha=e.alpha),!n||r===1)return i.a=i.b=0,i;let a=Math.cos(t/180*Math.PI),o=Math.sin(t/180*Math.PI),[s,c,l]=Ah(i.l,a,o),u,d,f,p;n<.8?(u=1.25*n,d=0,f=.8*s,p=1-f/c):(u=5*(n-.8),d=c,f=.2*c*c*1.25*1.25/s,p=1-f/(l-c));let m=d+u*f/(1-p*u);return i.a=m*a,i.b=m*o,i}const Nh={...lm,mode:`okhsl`,channels:[`h`,`s`,`l`,`alpha`],parse:[`--okhsl`],serialize:`--okhsl`,fromMode:{oklab:jh,rgb:e=>jh(xh(e))},toMode:{oklab:Mh,rgb:e=>Ch(Mh(e))}};function Ph(e){let t=e.l===void 0?0:e.l,n=e.a===void 0?0:e.a,r=e.b===void 0?0:e.b,i=Math.sqrt(n*n+r*r),a=i?n/i:1,o=i?r/i:1,[s,c]=kh(a,o),l=.5,u=1-l/s,d=c/(i+t*c),f=d*t,p=d*i,m=Th(f),h=p*m/f,g=Sh({l:m,a:a*h,b:o*h}),_=Math.cbrt(1/Math.max(g.r,g.g,g.b,0));t/=_,i=i/_*wh(t)/t,t=wh(t);let v={mode:`okhsv`,s:i?(l+c)*p/(c*l+c*u*p):0,v:t?t/f:0};return v.s&&(v.h=gp(Math.atan2(r,n)*180/Math.PI)),e.alpha!==void 0&&(v.alpha=e.alpha),v}function Fh(e){let t={mode:`oklab`};e.alpha!==void 0&&(t.alpha=e.alpha);let n=e.h===void 0?0:e.h,r=e.s===void 0?0:e.s,i=e.v===void 0?0:e.v,a=Math.cos(n/180*Math.PI),o=Math.sin(n/180*Math.PI),[s,c]=kh(a,o),l=.5,u=1-l/s,d=1-r*l/(l+c-c*u*r),f=r*c*l/(l+c-c*u*r),p=Th(d),m=f*p/d,h=Sh({l:p,a:a*m,b:o*m}),g=Math.cbrt(1/Math.max(h.r,h.g,h.b,0)),_=Th(i*d),v=f*_/d;return t.l=_*g,t.a=v*a*g,t.b=v*o*g,t}const Ih={...fm,mode:`okhsv`,channels:[`h`,`s`,`v`,`alpha`],parse:[`--okhsv`],serialize:`--okhsv`,fromMode:{oklab:Ph,rgb:e=>Ph(xh(e))},toMode:{oklab:Fh,rgb:e=>Ch(Fh(e))}};function Lh(e,t){if(!t||t[0]!==`oklab`)return;let n={mode:`oklab`},[,r,i,a,o]=t;if(r.type!==V.Hue&&i.type!==V.Hue&&a.type!==V.Hue)return r.type!==V.None&&(n.l=Math.min(Math.max(0,r.type===V.Number?r.value:r.value/100),1)),i.type!==V.None&&(n.a=i.type===V.Number?i.value:i.value*.4/100),a.type!==V.None&&(n.b=a.type===V.Number?a.value:a.value*.4/100),o.type!==V.None&&(n.alpha=Math.min(1,Math.max(0,o.type===V.Number?o.value:o.value/100))),n}const Rh={...$m,mode:`oklab`,toMode:{lrgb:Sh,rgb:Ch},fromMode:{lrgb:bh,rgb:xh},ranges:{l:[0,1],a:[-.4,.4],b:[-.4,.4]},parse:[Lh],serialize:e=>`oklab(${e.l===void 0?`none`:e.l} ${e.a===void 0?`none`:e.a} ${e.b===void 0?`none`:e.b}${e.alpha<1?` / ${e.alpha}`:``})`};function zh(e,t){if(!t||t[0]!==`oklch`)return;let n={mode:`oklch`},[,r,i,a,o]=t;if(r.type!==V.None){if(r.type===V.Hue)return;n.l=Math.min(Math.max(0,r.type===V.Number?r.value:r.value/100),1)}if(i.type!==V.None&&(n.c=Math.max(0,i.type===V.Number?i.value:i.value*.4/100)),a.type!==V.None){if(a.type===V.Percentage)return;n.h=a.value}return o.type!==V.None&&(n.alpha=Math.min(1,Math.max(0,o.type===V.Number?o.value:o.value/100))),n}const Bh={...nh,mode:`oklch`,toMode:{oklab:e=>Pp(e,`oklab`),rgb:e=>Ch(Pp(e,`oklab`))},fromMode:{rgb:e=>Np(xh(e),`oklch`),oklab:e=>Np(e,`oklch`)},parse:[zh],serialize:e=>`oklch(${e.l===void 0?`none`:e.l} ${e.c===void 0?`none`:e.c} ${e.h===void 0?`none`:e.h}${e.alpha<1?` / ${e.alpha}`:``})`,ranges:{l:[0,1],c:[0,.4],h:[0,360]}},Vh=e=>{let{r:t,g:n,b:r,alpha:i}=up(e),a={mode:`xyz65`,x:.486570948648216*t+.265667693169093*n+.1982172852343625*r,y:.2289745640697487*t+.6917385218365062*n+.079286914093745*r,z:0*t+.0451133818589026*n+1.043944368900976*r};return i!==void 0&&(a.alpha=i),a},Hh=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=pp({r:e*2.4934969119414263-t*.9313836179191242-.402710784450717*n,g:e*-.8294889695615749+t*1.7626640603183465+.0236246858419436*n,b:e*.0358458302437845-t*.0761723892680418+.9568845240076871*n},`p3`);return r!==void 0&&(i.alpha=r),i},Uh={...ip,mode:`p3`,parse:[`display-p3`],serialize:`display-p3`,fromMode:{rgb:e=>Hh(dp(e)),xyz65:Hh},toMode:{rgb:e=>mp(Vh(e)),xyz65:Vh}},Wh=e=>{let t=Math.abs(e);return t>=1/512?Math.sign(e)*t**(1/1.8):16*e},Gh=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`prophoto`,r:Wh(e*1.3457868816471585-t*.2555720873797946-.0511018649755453*n),g:Wh(e*-.5446307051249019+t*1.5082477428451466+.0205274474364214*n),b:Wh(e*0+t*0+1.2119675456389452*n)};return r!==void 0&&(i.alpha=r),i},Kh=(e=0)=>{let t=Math.abs(e);return t>=.03125?Math.sign(e)*t**1.8:e/16},qh=e=>{let t=Kh(e.r),n=Kh(e.g),r=Kh(e.b),i={mode:`xyz50`,x:.7977666449006423*t+.1351812974005331*n+.0313477341283922*r,y:.2880748288194013*t+.7118352342418731*n+899369387256e-16*r,z:0*t+0*n+.8251046025104602*r};return e.alpha!==void 0&&(i.alpha=e.alpha),i},Jh={...ip,mode:`prophoto`,parse:[`prophoto-rgb`],serialize:`prophoto-rgb`,fromMode:{xyz50:Gh,rgb:e=>Gh(Jm(e))},toMode:{xyz50:qh,rgb:e=>Km(qh(e))}},Yh=e=>{let t=Math.abs(e);return t>.018053968510807?(Math.sign(e)||1)*(1.09929682680944*t**.45-.09929682680944008):4.5*e},Xh=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`rec2020`,r:Yh(e*1.7166511879712683-t*.3556707837763925-.2533662813736599*n),g:Yh(e*-.6666843518324893+t*1.6164812366349395+.0157685458139111*n),b:Yh(e*.0176398574453108-t*.0427706132578085+.9421031212354739*n)};return r!==void 0&&(i.alpha=r),i},Zh=1.09929682680944,Qh=(e=0)=>{let t=Math.abs(e);return t<.08124285829863151?e/4.5:(Math.sign(e)||1)*((t+Zh-1)/Zh)**(1/.45)},$h=e=>{let t=Qh(e.r),n=Qh(e.g),r=Qh(e.b),i={mode:`xyz65`,x:.6369580483012911*t+.1446169035862083*n+.1688809751641721*r,y:.262700212011267*t+.6779980715188708*n+.059301716469862*r,z:0*t+.0280726930490874*n+1.0609850577107909*r};return e.alpha!==void 0&&(i.alpha=e.alpha),i},eg={...ip,mode:`rec2020`,fromMode:{xyz65:Xh,rgb:e=>Xh(dp(e))},toMode:{xyz65:$h,rgb:e=>mp($h(e))},parse:[`rec2020`],serialize:`rec2020`},tg=.0037930732552754493,ng=Math.cbrt(tg),rg=e=>Math.cbrt(e)-ng,ig=e=>{let{r:t,g:n,b:r,alpha:i}=up(e),a=rg(.3*t+.622*n+.078*r+tg),o=rg(.23*t+.692*n+.078*r+tg),s=rg(.2434226892454782*t+.2047674442449682*n+.5518098665095535*r+tg),c={mode:`xyb`,x:(a-o)/2,y:(a+o)/2,b:s-(a+o)/2};return i!==void 0&&(c.alpha=i),c},ag=e=>(e+ng)**3,og={mode:`xyb`,channels:[`x`,`y`,`b`,`alpha`],parse:[`--xyb`],serialize:`--xyb`,toMode:{rgb:({x:e,y:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=ag(e+t)-tg,a=ag(t-e)-tg,o=ag(n+t)-tg,s=pp({r:11.031566904639861*i-9.866943908131562*a-.16462299650829934*o,g:-3.2541473810744237*i+4.418770377582723*a-.16462299650829934*o,b:-3.6588512867136815*i+2.7129230459360922*a+1.9459282407775895*o});return r!==void 0&&(s.alpha=r),s}},fromMode:{rgb:ig},ranges:{x:[-.0154,.0281],y:[0,.8453],b:[-.2778,.388]},interpolate:{x:U,y:U,b:U,alpha:{use:U,fixup:rp}}},sg={mode:`xyz50`,parse:[`xyz-d50`],serialize:`xyz-d50`,toMode:{rgb:Km,lab:Xm},fromMode:{rgb:Jm,lab:Gm},channels:[`x`,`y`,`z`,`alpha`],ranges:{x:[0,.964],y:[0,.999],z:[0,.825]},interpolate:{x:U,y:U,z:U,alpha:{use:U,fixup:rp}}},cg={mode:`xyz65`,toMode:{rgb:mp,xyz50:e=>{let{x:t,y:n,z:r,alpha:i}=e;t===void 0&&(t=0),n===void 0&&(n=0),r===void 0&&(r=0);let a={mode:`xyz50`,x:1.0479298208405488*t+.0229467933410191*n-.0501922295431356*r,y:.0296278156881593*t+.990434484573249*n-.0170738250293851*r,z:-.0092430581525912*t+.0150551448965779*n+.7518742899580008*r};return i!==void 0&&(a.alpha=i),a}},fromMode:{rgb:dp,xyz50:e=>{let{x:t,y:n,z:r,alpha:i}=e;t===void 0&&(t=0),n===void 0&&(n=0),r===void 0&&(r=0);let a={mode:`xyz65`,x:.9554734527042182*t-.0230985368742614*n+.0632593086610217*r,y:-.0283697069632081*t+1.0099954580058226*n+.021041398966943*r,z:.0123140016883199*t-.0205076964334779*n+1.3303659366080753*r};return i!==void 0&&(a.alpha=i),a}},ranges:{x:[0,.95],y:[0,1],z:[0,1.088]},channels:[`x`,`y`,`z`,`alpha`],parse:[`xyz`,`xyz-d65`],serialize:`xyz-d65`,interpolate:{x:U,y:U,z:U,alpha:{use:U,fixup:rp}}},lg={mode:`yiq`,toMode:{rgb:({y:e,i:t,q:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`rgb`,r:e+.95608445*t+.6208885*n,g:e-.27137664*t-.6486059*n,b:e-1.10561724*t+1.70250126*n};return r!==void 0&&(i.alpha=r),i}},fromMode:{rgb:({r:e,g:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`yiq`,y:.29889531*e+.58662247*t+.11448223*n,i:.59597799*e-.2741761*t-.32180189*n,q:.21147017*e-.52261711*t+.31114694*n};return r!==void 0&&(i.alpha=r),i}},channels:[`y`,`i`,`q`,`alpha`],parse:[`--yiq`],serialize:`--yiq`,ranges:{i:[-.595,.595],q:[-.522,.522]},interpolate:{y:U,i:U,q:U,alpha:{use:U,fixup:rp}}};B(hp),B(Mp),B(Qp),B($p),B(nm),B(lm),B(fm),B(gm),B(Om),B(Rm),B(Vm),B($m),B(eh),B(nh),B(rh),B(_h),B(vh),B(yh),B(Nh),B(Ih),B(Rh),B(Bh),B(Uh),B(Jh),B(eg),B(ip),B(og),B(sg),B(cg),B(lg);function G(e,t,n){let r=/* @__PURE__ */ z(/* @__PURE__ */ R(),/* @__PURE__ */ yo(),n);return{key:e,role:t,decode(e){let t=/* @__PURE__ */ zo(r,e);return t.success?t.output:void 0},encode:e=>JSON.stringify(e)}}function ug(e,t,n){let r=/* @__PURE__ */ No(n);return{key:e,role:t,decode(e){let t=/* @__PURE__ */ zo(r,e);return t.success?t.output:void 0},encode:e=>e}}function dg(e,t){return e.pluginId===`open-pencil`&&e.key===t.key}function fg(e,t){return e.filter(e=>!t.some(t=>dg(e,t)))}const pg=[`button`,`textField`,`textarea`,`numberField`,`toggle`,`switch`,`checkbox`,`radio`,`radioGroup`,`toggleGroup`,`slider`,`progress`,`tabs`,`tab`,`collapsible`,`accordion`],mg={id:`disabled`,type:`boolean`,required:!1},hg={id:`invalid`,type:`boolean`,required:!1},gg={values:[{id:`value`,type:`text`,required:!0},{id:`filled`,type:`boolean`,required:!1},mg,hg],parts:[]},_g={button:{values:[mg],parts:[]},textField:gg,textarea:gg,numberField:{values:[{id:`value`,type:`number`,required:!1},{id:`text`,type:`text`,required:!0},mg,hg],parts:[{id:`increment`,required:!1},{id:`decrement`,required:!1}]},toggle:{values:[{id:`value`,type:`boolean`,required:!0},mg],parts:[]},switch:{values:[{id:`value`,type:`boolean`,required:!0},mg,hg],parts:[{id:`thumb`,required:!1}]},checkbox:{values:[{id:`value`,type:`boolean`,required:!0},mg,hg],parts:[{id:`indicator`,required:!1}]},radio:{values:[{id:`value`,type:`boolean`,required:!0},mg,hg],parts:[{id:`indicator`,required:!1}]},radioGroup:{values:[mg,hg],parts:[{id:`items`,required:!0,items:!0,children:`item`}]},toggleGroup:{values:[mg],parts:[{id:`items`,required:!0,items:!0,children:`item`}]},slider:{values:[{id:`value`,type:`number`,required:!1},mg],parts:[{id:`track`,required:!0},{id:`range`,required:!1},{id:`thumb`,required:!0}]},tabs:{values:[{id:`value`,type:`choice`,required:!1}],parts:[{id:`list`,required:!0,items:!0,children:`trigger`},{id:`panels`,required:!1,children:`content`}]},tab:{values:[{id:`value`,type:`boolean`,required:!0},{id:`disabled`,type:`boolean`,required:!1}],parts:[]},progress:{values:[{id:`value`,type:`number`,required:!1}],parts:[{id:`track`,required:!0},{id:`indicator`,required:!0}]},collapsible:{values:[{id:`open`,type:`boolean`,required:!1},mg],parts:[{id:`trigger`,required:!0},{id:`content`,required:!0}]},accordion:{values:[mg],parts:[{id:`items`,required:!0,items:!0,children:`item`}]}};function vg(e){return _g[e].values.some(e=>e.id===`invalid`)}const yg=/* @__PURE__ */ I({propertyId:/* @__PURE__ */ R(),on:/* @__PURE__ */ L(/* @__PURE__ */ R()),off:/* @__PURE__ */ L(/* @__PURE__ */ R())});function bg(e){return e.max>e.min&&e.step>0}const xg=/* @__PURE__ */ z(/* @__PURE__ */ I({min:/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ po()),max:/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ po()),step:/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ po()),default:/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ po())}),/* @__PURE__ */ fo(e=>bg(e),`A number value needs max above min and a positive step`)),Sg={rest:/* @__PURE__ */ L(/* @__PURE__ */ R()),hover:/* @__PURE__ */ L(/* @__PURE__ */ R()),pressed:/* @__PURE__ */ L(/* @__PURE__ */ R()),focus:/* @__PURE__ */ L(/* @__PURE__ */ R()),disabled:/* @__PURE__ */ L(/* @__PURE__ */ R()),invalid:/* @__PURE__ */ L(/* @__PURE__ */ R())},Cg=/* @__PURE__ */ I({propertyId:/* @__PURE__ */ R(),...Sg}),wg=/* @__PURE__ */ I({kind:/* @__PURE__ */ No(pg),booleans:/* @__PURE__ */ Po(/* @__PURE__ */ R(),yg),texts:/* @__PURE__ */ L(/* @__PURE__ */ Po(/* @__PURE__ */ R(),/* @__PURE__ */ I({propertyId:/* @__PURE__ */ R()})),{}),numbers:/* @__PURE__ */ Po(/* @__PURE__ */ R(),xg),parts:/* @__PURE__ */ Po(/* @__PURE__ */ R(),/* @__PURE__ */ R()),states:/* @__PURE__ */ L(Cg)});function Tg(e){if(e.states?.invalid===void 0||vg(e.kind))return e;let{invalid:t,...n}=e.states;return{...e,states:n}}const Eg=/* @__PURE__ */ z(wg,/* @__PURE__ */ xo(Tg));({...Sg});const Dg={author:/* @__PURE__ */ wo(/* @__PURE__ */ R(),``),authorColor:/* @__PURE__ */ wo(/* @__PURE__ */ L(/* @__PURE__ */ I({r:/* @__PURE__ */ F(),g:/* @__PURE__ */ F(),b:/* @__PURE__ */ F(),a:/* @__PURE__ */ F()})),void 0),agent:/* @__PURE__ */ wo(/* @__PURE__ */ L(/* @__PURE__ */ R()),void 0),text:/* @__PURE__ */ wo(/* @__PURE__ */ R(),``),createdAt:/* @__PURE__ */ wo(/* @__PURE__ */ R(),``),deleted:/* @__PURE__ */ L(/* @__PURE__ */ Do())},Og=/* @__PURE__ */ I({id:/* @__PURE__ */ R(),...Dg}),kg=/* @__PURE__ */ I({id:/* @__PURE__ */ R(),pageId:/* @__PURE__ */ R(),pageName:/* @__PURE__ */ L(/* @__PURE__ */ R()),nodeId:/* @__PURE__ */ L(/* @__PURE__ */ Mo(/* @__PURE__ */ R())),nodeName:/* @__PURE__ */ L(/* @__PURE__ */ Mo(/* @__PURE__ */ R())),offsetX:/* @__PURE__ */ L(/* @__PURE__ */ F()),offsetY:/* @__PURE__ */ L(/* @__PURE__ */ F()),x:/* @__PURE__ */ wo(/* @__PURE__ */ F(),0),y:/* @__PURE__ */ wo(/* @__PURE__ */ F(),0),...Dg,updatedAt:/* @__PURE__ */ wo(/* @__PURE__ */ R(),``),resolved:/* @__PURE__ */ wo(/* @__PURE__ */ Do(),!1),resolvedAt:/* @__PURE__ */ L(/* @__PURE__ */ Mo(/* @__PURE__ */ R())),replies:/* @__PURE__ */ wo(/* @__PURE__ */ Eo(Og),[])}),Ag=/* @__PURE__ */ z(/* @__PURE__ */ Eo(/* @__PURE__ */ Lo()),/* @__PURE__ */ xo(e=>e.flatMap(e=>{let t=/* @__PURE__ */ zo(kg,e);if(!t.success)return[];let n=t.output;return[{...n,updatedAt:n.updatedAt||n.createdAt}]}))),jg=[`png`,`jpg`,`webp`,`svg`,`pdf`,`pptx`,`drawio`];function Mg(e){return jg.some(t=>t===e)}const Ng={suffix:``,contentsOnly:!0,useAbsoluteBounds:!1,colorProfile:`DOCUMENT`,svgOutlineText:!0,svgIdAttribute:!1,svgSimplifyStroke:!0};function Pg({scale:e,format:t,size:n,...r}){let i=ce(r,(e,t)=>e===void 0||e===Ng[t]);return n?{scale:e,format:t,size:n,...i}:{scale:e,format:t,...i}}function Fg(e){return Math.min(1024,Math.max(.01,e))}const Ig=[`fast`,`smaller`,`smallest`],Lg=/* @__PURE__ */ I({name:/* @__PURE__ */ z(/* @__PURE__ */ R(),/* @__PURE__ */ bo(/^[a-z0-9]+(?:-[a-z0-9]+)*:[a-z0-9]+(?:[-_.][a-z0-9]+)*$/)),glyph:/* @__PURE__ */ L(/* @__PURE__ */ R()),options:/* @__PURE__ */ L(/* @__PURE__ */ Po(/* @__PURE__ */ R(),/* @__PURE__ */ Io([/* @__PURE__ */ F(),/* @__PURE__ */ R()])))}),Rg=/* @__PURE__ */ z(/* @__PURE__ */ Eo(/* @__PURE__ */ No([`fill`,`stroke`])),/* @__PURE__ */ go(1)),zg=/* @__PURE__ */ I({type:/* @__PURE__ */ z(/* @__PURE__ */ R(),/* @__PURE__ */ vo(),/* @__PURE__ */ mo(100)),id:/* @__PURE__ */ L(/* @__PURE__ */ R()),props:/* @__PURE__ */ L(/* @__PURE__ */ Po(/* @__PURE__ */ R(),/* @__PURE__ */ Lo())),children:/* @__PURE__ */ L(/* @__PURE__ */ Eo(/* @__PURE__ */ ko(()=>zg)))}),Bg=/* @__PURE__ */ I({image:/* @__PURE__ */ z(/* @__PURE__ */ R(),/* @__PURE__ */ vo()),preset:/* @__PURE__ */ I({components:/* @__PURE__ */ z(/* @__PURE__ */ Eo(zg),/* @__PURE__ */ go(1)),structureVersion:/* @__PURE__ */ L(/* @__PURE__ */ F())}),frame:/* @__PURE__ */ L(/* @__PURE__ */ I({width:/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ po(),/* @__PURE__ */ _o(0)),height:/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ po(),/* @__PURE__ */ _o(0)),preset:/* @__PURE__ */ z(/* @__PURE__ */ R(),/* @__PURE__ */ vo())}))}),Vg=/* @__PURE__ */ z(/* @__PURE__ */ I({preset:/* @__PURE__ */ L(/* @__PURE__ */ R()),states:/* @__PURE__ */ z(/* @__PURE__ */ Eo(/* @__PURE__ */ I({id:/* @__PURE__ */ z(/* @__PURE__ */ R(),/* @__PURE__ */ vo()),name:/* @__PURE__ */ z(/* @__PURE__ */ R(),/* @__PURE__ */ So(),/* @__PURE__ */ vo(),/* @__PURE__ */ mo(100)),color:/* @__PURE__ */ I({r:/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ _o(0),/* @__PURE__ */ ho(1)),g:/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ _o(0),/* @__PURE__ */ ho(1)),b:/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ _o(0),/* @__PURE__ */ ho(1)),a:/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ _o(0),/* @__PURE__ */ ho(1))})})),/* @__PURE__ */ go(1))}),/* @__PURE__ */ fo(({states:e})=>new Set(e.map(e=>e.id)).size===e.length,`Status ids must be unique`)),Hg=/* @__PURE__ */ z(/* @__PURE__ */ R(),/* @__PURE__ */ vo()),Ug=[`AUTO`,`LTR`,`RTL`],Wg=/* @__PURE__ */ z(/* @__PURE__ */ I({x:/* @__PURE__ */ F(),y:/* @__PURE__ */ F(),width:/* @__PURE__ */ F(),height:/* @__PURE__ */ F()}),/* @__PURE__ */ fo(({x:e,y:t,width:n,height:r})=>Number.isFinite(e+t+n+r)&&n>0&&r>0)),Gg=/* @__PURE__ */ z(/* @__PURE__ */ Oo(e=>typeof e==`object`&&!!e&&!Array.isArray(e)),/* @__PURE__ */ xo(e=>Object.fromEntries(Object.entries(e).filter(e=>typeof e[1]==`string`)))),Kg=/* @__PURE__ */ Eo(/* @__PURE__ */ z(/* @__PURE__ */ I({scale:/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ po()),format:/* @__PURE__ */ Oo(Mg),suffix:/* @__PURE__ */ L(/* @__PURE__ */ R()),size:/* @__PURE__ */ L(/* @__PURE__ */ I({type:/* @__PURE__ */ No([`WIDTH`,`HEIGHT`]),value:/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ po())})),contentsOnly:/* @__PURE__ */ L(/* @__PURE__ */ Do()),useAbsoluteBounds:/* @__PURE__ */ L(/* @__PURE__ */ Do()),colorProfile:/* @__PURE__ */ L(/* @__PURE__ */ No([`DOCUMENT`,`SRGB`,`DISPLAY_P3_V4`])),svgOutlineText:/* @__PURE__ */ L(/* @__PURE__ */ Do()),svgIdAttribute:/* @__PURE__ */ L(/* @__PURE__ */ Do()),svgSimplifyStroke:/* @__PURE__ */ L(/* @__PURE__ */ Do())}),/* @__PURE__ */ xo(e=>({...e,scale:Fg(e.scale)})))),qg=/* @__PURE__ */ z(/* @__PURE__ */ I({identity:/* @__PURE__ */ I({libraryId:/* @__PURE__ */ R(),assetKey:/* @__PURE__ */ R(),revisionId:/* @__PURE__ */ R()}),sourceNodeId:/* @__PURE__ */ L(/* @__PURE__ */ Lo()),readOnly:/* @__PURE__ */ L(/* @__PURE__ */ Lo())}),/* @__PURE__ */ xo(({identity:e,sourceNodeId:t,readOnly:n})=>({identity:e,sourceNodeId:typeof t==`string`?t:null,readOnly:n===!0}))),Jg=/* @__PURE__ */ I({libraryId:/* @__PURE__ */ R(),revisionId:/* @__PURE__ */ R(),enabled:/* @__PURE__ */ L(/* @__PURE__ */ Lo())}),Yg=/* @__PURE__ */ z(/* @__PURE__ */ Eo(/* @__PURE__ */ Lo()),/* @__PURE__ */ xo(e=>e.flatMap(e=>{let t=/* @__PURE__ */ zo(Jg,e);if(!t.success)return[];let{libraryId:n,revisionId:r,enabled:i}=t.output;return[{libraryId:n,revisionId:r,enabled:i===!0}]}))),Xg=/* @__PURE__ */ z(/* @__PURE__ */ R(),/* @__PURE__ */ So(),/* @__PURE__ */ vo(),/* @__PURE__ */ mo(1e3)),Zg=/* @__PURE__ */ I({unit:/* @__PURE__ */ L(/* @__PURE__ */ No(d)),expressions:/* @__PURE__ */ L(/* @__PURE__ */ Po(/* @__PURE__ */ R(),/* @__PURE__ */ I({css:Xg,resolved:/* @__PURE__ */ L(/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ po()))})))}),Qg=/* @__PURE__ */ I({version:/* @__PURE__ */ Ao(1),kind:/* @__PURE__ */ No([`fill`,`stroke`]),index:/* @__PURE__ */ F(),color:/* @__PURE__ */ I({h:/* @__PURE__ */ F(),c:/* @__PURE__ */ F(),l:/* @__PURE__ */ F(),a:/* @__PURE__ */ wo(/* @__PURE__ */ L(/* @__PURE__ */ F()),void 0)})}),$g=/* @__PURE__ */ I({libraryId:/* @__PURE__ */ R(),revisionId:/* @__PURE__ */ R(),name:/* @__PURE__ */ R(),catalogSource:/* @__PURE__ */ L(/* @__PURE__ */ R())}),e_={textDirection:ug(`textDirection`,`format`,Ug),layoutDirection:ug(`layoutDirection`,`format`,Ug),nodeType:ug(`nodeType`,`format`,[`COMPONENT_SET`]),boundVariables:G(`boundVariables`,`format`,Gg),exportSettings:G(`exportSettings`,`format`,Kg),textPathBox:G(`textPathBox`,`format`,Wg),librarySource:G(`librarySource`,`bookkeeping`,qg),libraryLayer:G(`libraryLayer`,`bookkeeping`,/* @__PURE__ */ z(/* @__PURE__ */ R(),/* @__PURE__ */ vo(),/* @__PURE__ */ mo(1024))),documentId:G(`documentId`,`bookkeeping`,/* @__PURE__ */ z(/* @__PURE__ */ R(),/* @__PURE__ */ vo(),/* @__PURE__ */ mo(64))),enabledLibraries:G(`enabledLibraries`,`bookkeeping`,Yg),sourceLibraryPublication:G(`sourceLibraryPublication`,`bookkeeping`,$g),comments:G(`comments`,`bookkeeping`,Ag),statuses:G(`statuses`,`bookkeeping`,Vg),figCompression:ug(`figCompression`,`bookkeeping`,Ig),status:G(`status`,`format`,Hg),token:G(`token`,`format`,Zg),modeConditions:G(`modeConditions`,`format`,/* @__PURE__ */ Po(/* @__PURE__ */ R(),Xg)),modeAttribute:G(`modeAttribute`,`format`,/* @__PURE__ */ z(/* @__PURE__ */ R(),/* @__PURE__ */ So(),/* @__PURE__ */ mo(100),/* @__PURE__ */ bo(f))),libraryModes:G(`libraryModes`,`format`,/* @__PURE__ */ Po(/* @__PURE__ */ R(),/* @__PURE__ */ R())),okhcl:G(`okhcl`,`content`,Qg),behaviour:G(`behaviour`,`content`,Eg),icon:G(`icon`,`content`,Lg),iconTint:G(`iconTint`,`content`,Rg),shader:G(`shader`,`content`,Bg)};Object.values(e_).filter(e=>e.role!==`content`);const t_=jf(`rgb`);function n_(e){let t=Qf(e);if(!t)return null;let n=t_(t);return{r:n.r,g:n.g,b:n.b,a:t.alpha??1}}function r_(e){return n_(e)??{...be}}Ap(`rgb`);const i_=/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ po()),a_=/* @__PURE__ */ Do(),o_=/* @__PURE__ */ R(),s_=/* @__PURE__ */ I({r:i_,g:i_,b:i_,a:i_});function c_(e,t){let n=t.get(e);if(n)return n;let r=e>0?/* @__PURE__ */ z(/* @__PURE__ */ I({operator:/* @__PURE__ */ No(c),operands:/* @__PURE__ */ z(/* @__PURE__ */ Eo(c_(e-1,t)),/* @__PURE__ */ go(1),/* @__PURE__ */ mo(3))}),/* @__PURE__ */ fo(e=>e.operands.length===Ua(e.operator),`Wrong number of operands`)):void 0,i=/* @__PURE__ */ ko(e=>typeof e==`number`?i_:typeof e==`boolean`?a_:typeof e==`string`?o_:typeof e==`object`&&e&&`operator`in e&&r?r:typeof e==`object`&&e&&`aliasId`in e?Ho:s_);return t.set(e,i),i}function l_(e){try{let t=eo(e.value);return t===void 0||t===e.type}catch{return!1}}const u_=/* @__PURE__ */ z(/* @__PURE__ */ I({expression:/* @__PURE__ */ Ao(`FORMULA`),type:/* @__PURE__ */ No([`FLOAT`,`BOOLEAN`,`STRING`,`COLOR`]),value:c_(64,/* @__PURE__ */ new Map)}),/* @__PURE__ */ fo(l_,`Formula operands do not fit their operators`));function d_(e,t){e.willChangeVariable(t.id),e.variables.set(t.id,t);let n=e.variableCollections.get(t.collectionId);n&&!n.variableIds.includes(t.id)&&(e.willChangeCollection(n.id),n.variableIds.push(t.id))}function f_(e,t){let n=e.variables.get(t);if(!n)return;e.willChangeVariable(t),e.variables.delete(t);let r=e.variableCollections.get(n.collectionId);r&&(e.willChangeCollection(r.id),r.variableIds=r.variableIds.filter(e=>e!==t));for(let n of e.nodes.values())Object.values(n.boundVariables).includes(t)&&(e.willChangeNode(n),n.boundVariables=ce(n.boundVariables,e=>e===t),n.variableBindingScales=ce(n.variableBindingScales,(e,t)=>!(t in n.boundVariables)),e.emitter.emit(`node:updated`,n.id,{boundVariables:{...n.boundVariables},variableBindingScales:{...n.variableBindingScales}}),j_(e,n.id))}function p_(e,t){e.willChangeCollection(t.id),e.variableCollections.set(t.id,t)}function m_(e,t){return t===void 0?e===`COLOR`?{...be}:e===`FLOAT`?0:e!==`BOOLEAN`&&``:t}function h_(e,t,n,r,i,a){let o=e.variableCollections.get(i);if(!o)throw Error(`Collection "${i}" not found`);let s=t(),c=m_(r,a),l={};for(let e of o.modes)l[e.modeId]=structuredClone(c);let u={id:s,name:n,type:r,collectionId:i,valuesByMode:l,description:``,hiddenFromPublishing:!1};return d_(e,u),u}function g_(e,t,n){let r=t(),i=t(),a={id:r,name:n,modes:[{modeId:i,name:`Mode 1`}],defaultModeId:i,variableIds:[]};return p_(e,a),a}function __(e,t){let n=e.variableCollections.get(t);if(n)for(let t of Array.from(n.variableIds))f_(e,t);e.willChangeCollection(t),e.variableCollections.delete(t)}function v_(e,t,n,r,i){let a=e.variableCollections.get(t);if(!a)return;e.willChangeCollection(t),a.modes.push({modeId:n,name:r});let o=i??a.defaultModeId;for(let t of a.variableIds){let r=e.variables.get(t);r&&(e.willChangeVariable(t),r.valuesByMode[n]=structuredClone(r.valuesByMode[o]??Object.values(r.valuesByMode)[0]))}}function y_(e,t,n,r,i){if(!e.variableCollections.has(n))return;let a=t();return v_(e,n,a,r,i),a}function b_(e,t,n){let r=e.variableCollections.get(t);if(!(!r||r.modes.length<=1)){e.willChangeCollection(t),r.modes=r.modes.filter(e=>e.modeId!==n),r.defaultModeId===n&&(r.defaultModeId=r.modes[0].modeId);for(let t of r.variableIds){let r=e.variables.get(t);r&&(e.willChangeVariable(t),r.valuesByMode=se(r.valuesByMode,[n]))}}}function x_(e,t,n,r){let i=e.variableCollections.get(t);if(!i)return;let a=i.modes.find(e=>e.modeId===n);a&&(e.willChangeCollection(t),a.name=r)}function S_(e,t,n){let r=e.variableCollections.get(t);r&&r.modes.some(e=>e.modeId===n)&&(e.willChangeCollection(t),r.defaultModeId=n,r.modes=C_(w_(r)))}function C_(e){if(e.every(e=>!e.sortPosition))return e;let t=hf(e.map(e=>e.sortPosition));return e.map((e,n)=>({...e,sortPosition:t[n]}))}function w_(e){let[t,n]=hi(e.modes,t=>t.modeId===e.defaultModeId);return[...t,...n]}function T_(e,t){let n=e.variableCollections.get(t);return n?n.variableIds.map(t=>e.variables.get(t)).filter(e=>e!==void 0):[]}function E_(e,t){return[...e.variables.values()].filter(e=>e.type===t)}function D_(e,t,n,r){let i=e.at(t.index);if(!i)throw Error(`Index ${t.index} out of range for effects (length ${e.length})`);if(!T(i.type).includes(t.property))throw Error(`A ${i.type} effect has no bindable ${t.property} ("${r}")`);if(n!==te(t.property))throw Error(`Cannot bind ${n} variable to effect field "${r}"`)}function O_(e,t,n,r,i){if(r.type!==`COLOR`)throw Error(`Cannot bind ${r.type} variable to color field "${i}"`);let a=t[n.list].length;if(n.index>=a)throw Error(`Index ${n.index} out of range for ${n.list} (length ${a})`);n.list in t.boundVariables&&(e.willChangeNode(t),t.boundVariables=se(t.boundVariables,[n.list]))}function k_(e,t,n,r){let i=e.nodes.get(t);if(!i)return;let a=e.variables.get(r);if(!a)throw Error(`Variable "${r}" not found`);let o=b(n);o&&O_(e,i,o,a,n);let s=w(n);if(s&&D_(i.effects,s,a.type,n),m(n)&&a.type!==`FLOAT`)throw Error(`Cannot bind ${a.type} variable to scalar field "${n}"`);let c=n===`text`?g:[`STRING`];if(h.has(n)&&!c.includes(a.type))throw Error(`Cannot bind ${a.type} variable to string field "${n}"`);if(_.has(n)&&!v.some(e=>e===a.type))throw Error(`Cannot bind ${a.type} variable to boolean field "${n}"`);if(!(m(n)||h.has(n)||_.has(n)||o!==null||s!==null))throw Error(`Unknown binding field "${n}"`);e.willChangeNode(i),i.boundVariables={...i.boundVariables,[n]:r},Jl(e,i,n),j_(e,t,n),e.emitter.emit(`node:updated`,t,{boundVariables:{...i.boundVariables},variableBindingScales:{...i.variableBindingScales}}),o&&Ms(e,i,n)}function A_(e,t,n){let r=e.nodes.get(t);r&&n in r.boundVariables&&(e.willChangeNode(r),r.boundVariables=se(r.boundVariables,[n]),r.variableBindingScales=se(r.variableBindingScales,[n]),j_(e,t,n),e.emitter.emit(`node:updated`,t,{boundVariables:{...r.boundVariables},variableBindingScales:{...r.variableBindingScales}}))}function j_(e,t,n){let r=e.nodes.get(t);if(!r)return;let i=ql(e,r);if(i.type!==`INSTANCE`)return;let a=Ws(e,t),o=_i(ci([a,i])).filter(e=>e.id!==t);for(let t of o)e.willChangeNode(t);if(a&&j(a.instanceOverrides,a.id,t,`boundVariables`),j(i.instanceOverrides,i.id,t,`boundVariables`),n)for(let e of _i(ci([a,i])))j(e.instanceOverrides,e.id,t,Ee(n),r.boundVariables[n]??null);for(let t of o)e.updateNode(t.id,{instanceOverrides:t.instanceOverrides})}var M_=class{idGenerator;nodes=/* @__PURE__ */ new Map;images=/* @__PURE__ */ new Map;variables=/* @__PURE__ */ new Map;variableCollections=/* @__PURE__ */ new Map;rootId;figKiwiVersion=null;figSchemaDeflated=null;documentColorSpace=`srgb`;documentKind=`design`;enabledLibraries=/* @__PURE__ */ new Map;emitter=new n;absPosCache=/* @__PURE__ */ new Map;scopeDepths={preview:0,sourceMetadata:0,importedState:0,layout:0,derivedLayout:0,componentDerived:0};previewObservers=[];changeObservers=/* @__PURE__ */ new Set;outsideWaits=/* @__PURE__ */ new Map;outsideWrites=0;importedIdGenerator;layoutWrites=null;positionPreviewVersion=0;instanceIndex=/* @__PURE__ */ new Map;connectorIds=/* @__PURE__ */ new Set;constructor(e=s){this.idGenerator=e;let t=Qe(this.idGenerator,`FRAME`,{name:`Document`,width:0,height:0});this.rootId=t.id,this.nodes.set(t.id,t),this.addPage(`Page 1`)}addPage(e){return this.createNode(`CANVAS`,this.rootId,{name:e,width:0,height:0})}getPages(e=!1){return this.getChildren(this.rootId).filter(t=>t.type===`CANVAS`&&(e||!t.internalOnly))}getAllNodes(){return this.nodes.values()}getNode(e){return this.nodes.get(e)}onNodeEvents(e){return yn(this.emitter,e)}observeNodeChanges(e){return this.changeObservers.add(e),()=>this.changeObservers.delete(e)}async waitOutsideEdit(e){let t=this.pauseOpenEdits();try{return await e}finally{t()}}runOutsideEdits(e){let t=this.pauseOpenEdits();this.outsideWrites++;try{return e()}finally{this.outsideWrites--,t()}}get isWritingOutsideEdits(){return this.outsideWrites>0}pauseOpenEdits(){let e=[...this.changeObservers];for(let t of e){let e=this.outsideWaits.get(t)??0;e===0&&t.pause?.(),this.outsideWaits.set(t,e+1)}return()=>{for(let t of e){let e=(this.outsideWaits.get(t)??1)-1;e>0?this.outsideWaits.set(t,e):(this.outsideWaits.delete(t),this.changeObservers.has(t)&&t.resume?.())}}}willChangeNode(e){if(e)for(let t of this.changeObservers)t.before(e)}willChangeVariable(e){for(let t of this.changeObservers)t.beforeRecord?.(`variable`,e)}willChangeCollection(e){for(let t of this.changeObservers)t.beforeRecord?.(`collection`,e)}countDescendants(e){let t=this.nodes.get(e);if(!t)return 0;let n=0,r=[...t.childIds];for(;r.length>0;){let e=r.pop();if(e===void 0)break;n++;let t=this.nodes.get(e);if(t)for(let e of t.childIds)r.push(e)}return n}addVariable(e){d_(this,e)}removeVariable(e){f_(this,e)}addCollection(e){p_(this,e)}createVariable(e,t,n,r){return h_(this,()=>this.generateEntityId(),e,t,n,r)}createCollection(e){let t=/* @__PURE__ */ new Set;return g_(this,()=>this.generateEntityId(t),e)}createMode(e,t,n){return y_(this,()=>this.generateEntityId(),e,t,n)}removeCollection(e){__(this,e)}getNodeVariableModeId(e,t){return Jo(this,e,t)}addMode(e,t,n,r){v_(this,e,t,n,r)}removeMode(e,t){b_(this,e,t)}renameMode(e,t,n){x_(this,e,t,n)}setDefaultMode(e,t){S_(this,e,t)}resolveVariable(e,t,n){return Zo(this,e,t,n)}resolveColorVariable(e){return os(this,e)}resolveNumberVariable(e){return ss(this,e)}resolveColorVariableForNode(e,t){return cs(this,e,t)}resolveNumberVariableForNode(e,t){return ls(this,e,t)}resolveVariableForNode(e,t){return us(this,e,t)}resolveStringVariableForNode(e,t){return ds(this,e,t)}getVariablesForCollection(e){return T_(this,e)}getVariablesByType(e){return E_(this,e)}bindVariable(e,t,n){k_(this,e,t,n)}unbindVariable(e,t){A_(this,e,t)}getChildren(e){let t=this.nodes.get(e);return t?t.childIds.map(e=>this.nodes.get(e)).filter(e=>e!==void 0):[]}isContainer(e){let t=this.nodes.get(e);return t?nt.has(t.type):!1}isDescendant(e,t){return this.closest(e,e=>e.id===t)!==void 0}closest(e,t){let n=this.nodes.get(e);for(let e=0;n&&e<this.nodes.size;e++){if(t(n))return n;n=n.parentId?this.nodes.get(n.parentId):void 0}}pageOf(e){return this.closest(e,e=>e.type===`CANVAS`)?.id??null}clearAbsPosCache(){this.absPosCache.clear()}getAbsolutePosition(e){let t=this.absPosCache.get(e);if(t)return t;let n=this.getNode(e);if(!n)return{x:0,y:0};let r=ct(n,this);return this.absPosCache.set(e,r),r}getAbsoluteBounds(e){let t=this.getAbsolutePosition(e),n=this.nodes.get(e);return{x:t.x,y:t.y,width:n?.width??0,height:n?.height??0}}generateEntityId(e){let t=1/0;for(let n=0;n<t;n++){let n=(this.importedIdGenerator??this.idGenerator)();if(this.isEntityIdTaken(n)||e?.has(n))t===1/0&&(t=this.entityIdCount()+(e?.size??0)+1);else return e?.add(n),n}throw Error(`The ID generator only returned IDs that are in use`)}entityIdCount(){let e=this.nodes.size+this.variables.size+this.variableCollections.size;for(let t of this.variableCollections.values())e+=t.modes.length;return e}isEntityIdTaken(e){if(this.nodes.has(e)||this.variables.has(e)||this.variableCollections.has(e))return!0;for(let t of this.variableCollections.values())for(let n of t.modes)if(n.modeId===e)return!0;return!1}indexInstance(e,t){let n=this.instanceIndex.get(e);n||(n=/* @__PURE__ */ new Set,this.instanceIndex.set(e,n)),n.add(t)}unindexInstance(e,t){this.instanceIndex.get(e)?.delete(t)}registerNode(e,t){e.parentId=t,this.nodes.set(e.id,e),e.type===`CONNECTOR`&&this.connectorIds.add(e.id);for(let t of this.changeObservers)t.created(e);return e.type===`INSTANCE`&&e.componentId&&this.indexInstance(e.componentId,e.id),this.emitter.emit(`node:created`,e),e}withBufferedEvents(e){return this.emitter.batch(e)}createNode(e,t,n={}){let r=Qe(()=>this.generateEntityId(),e,n);Object.assign(r,xa(r,n));let i=this.nodes.get(t);return this.willChangeNode(i),i?.childIds.push(r.id),this.registerNode(r,t)}createNodeWithId(e,t,n,r={}){let i=Qe(()=>e,t,r);i.id=e;let a=n?this.nodes.get(n):void 0;return a&&!a.childIds.includes(e)&&(this.willChangeNode(a),a.childIds.push(e)),this.registerNode(i,n)}withScope(e,t){this.scopeDepths[e]++;try{return t()}finally{this.scopeDepths[e]--}}runPreviewUpdates(e,t){t&&this.previewObservers.push(t);try{this.withScope(`preview`,e)}finally{t&&this.previewObservers.pop()}}preserveSourceMetadataDuring(e){return this.withScope(`sourceMetadata`,e)}get isPreservingSourceMetadata(){return this.scopeDepths.sourceMetadata>0}applyImportedStateDuring(e,t){let n=this.importedIdGenerator;this.importedIdGenerator=t??n;try{return this.withScope(`importedState`,()=>this.preserveSourceMetadataDuring(e))}finally{this.importedIdGenerator=n}}get isApplyingImportedState(){return this.scopeDepths.importedState>0}applyDerivedLayoutDuring(e){this.withScope(`derivedLayout`,e)}applyComponentDerivedDuring(e){this.withScope(`componentDerived`,()=>this.preserveSourceMetadataDuring(e))}get isApplyingComponentDerived(){return this.scopeDepths.componentDerived>0}get isApplyingDerivedLayout(){return this.scopeDepths.derivedLayout>0}withLayoutMutations(e){let t=this.scopeDepths.layout===0;this.scopeDepths.layout++,t&&(this.layoutWrites=new Xd);try{e()}finally{try{t&&this.publishLayoutUpdates()}finally{this.scopeDepths.layout--}}}publishLayoutUpdates(){let e=this.layoutWrites;if(this.layoutWrites=null,e)for(let[t,n,r]of e.updates(e=>this.nodes.get(e)))nf(t,r),this.emitter.emit(`node:updated`,t.id,n)}get isApplyingLayout(){return this.scopeDepths.layout>0}updateNodePositionPreview(e,t,n){this.updateNodePreview(e,{x:t,y:n})}updateNodePreview(e,t){let n=this.nodes.get(e);n&&(t=this.impliedChanges(n,t));let r=tf(this,e,t,(e,t)=>{for(let t of this.changeObservers)t.previewed?.(e);for(let n of this.previewObservers)n(e,t)});r&&this.emitter.emit(`node:previewUpdated`,e,r)}updateNode(e,t){if(this.scopeDepths.preview>0){this.updateNodePreview(e,t);return}let n=this.nodes.get(e);n&&this.applyNodeChanges(n,this.impliedChanges(n,ce(t,Ti)))}impliedChanges(e,t){let n=this.isApplyingLayout?t:ur(e,t),r=xa(e,n);return bi(r)?n:{...n,...r}}restoreNodeProperties(e,t,n){let r=this.nodes.get(e);r&&this.applyNodeChanges(r,t,n)}applyNodeChanges(e,t,n=[]){let{id:r}=e;if(this.willChangeNode(e),n.length){t={...t};for(let e of n)Reflect.set(t,e,void 0)}Object.keys(t).some(e=>wn.has(e))&&this.absPosCache.clear(),e.type===`INSTANCE`&&`componentId`in t&&t.componentId!==e.componentId&&(e.componentId&&this.unindexInstance(e.componentId,r),t.componentId&&this.indexInstance(t.componentId,r)),this.markEdited(e,Object.keys(t)),e.type===`TEXT`&&(t={...ce($d(e,t),(t,n)=>Object.is(e[n],t)),...t}),t.vectorNetwork&&(t={...t,vectorNetwork:Bs(t.vectorNetwork)}),this.layoutWrites?.record(e,t,this.scopeDepths.sourceMetadata===0&&!this.isApplyingDerivedLayout),Object.assign(e,t),this.followListBindings(e,t);for(let t of n)Reflect.deleteProperty(e,t);this.publishNodeUpdate(r,t)}followListBindings(e,t){t.fills&&k(e,`fills`,t),t.strokes&&k(e,`strokes`,t),t.effects&&k(e,`effects`,t),(t.fills||t.strokes)&&!this.isApplyingImportedState&&Fs(this,e,t)}markEdited(e,t){this.scopeDepths.sourceMetadata===0&&!this.isApplyingLayout&&nf(e,t)}publishNodeUpdate(e,t){this.layoutWrites||this.emitter.emit(`node:updated`,e,t)}reparentNode(e,t){let n=this.nodes.get(e);if(!n||e===this.rootId||this.isDescendant(t,e))return;let r=n.parentId?this.nodes.get(n.parentId):void 0,i=this.nodes.get(t);if(!i||n.parentId===t)return;let a=n.parentId;this.willChangeNode(n),this.willChangeNode(r),this.willChangeNode(i),this.absPosCache.clear();let o=ot(r,this),s=ot(i,this);r&&(r.childIds=r.childIds.filter(t=>t!==e)),n.parentId=t,i.childIds.push(e);let c=le(n,bn);if(ft(o)&&ft(s))n.x+=o[2]-s[2],n.y+=o[5]-s[5];else{let e=dt(n,A.multiply(o,ut(n)),s);e&&Object.assign(n,e)}this.markEdited(n,bn.filter(e=>n[e]!==c[e])),this.emitter.emit(`node:reparented`,e,a,t),Is(this,e,a)}insertChildAt(e,t,n){let r=this.nodes.get(e),i=this.nodes.get(t);if(!r||!i||this.isDescendant(t,e))return;let a=r.parentId,o=a?this.nodes.get(a):void 0;this.willChangeNode(r),this.willChangeNode(o),this.willChangeNode(i),o&&(o.childIds=o.childIds.filter(t=>t!==e)),i.childIds=i.childIds.filter(t=>t!==e);let s=Math.min(n,i.childIds.length);i.childIds.splice(s,0,e),r.parentId=t,this.absPosCache.clear(),this.emitter.emit(`node:reordered`,e,t,s,a),a!==t&&Is(this,e,a)}deleteNode(e){let t=this.nodes.get(e);if(t&&e!==this.rootId){if(this.willChangeNode(t),t.parentId){let n=this.nodes.get(t.parentId);this.willChangeNode(n),n&&(n.childIds=n.childIds.filter(t=>t!==e))}for(let e of Array.from(t.childIds))this.deleteNode(e);t.type===`INSTANCE`&&t.componentId&&this.unindexInstance(t.componentId,e),this.connectorIds.delete(e),this.nodes.delete(e),this.emitter.emit(`node:deleted`,e,t.parentId)}}hitTest(e,t,n){return ra(this,e,t,n)}hitTestDeep(e,t,n,r=0){return ia(this,e,t,n,r)}hitTestSelectable(e,t,n,r,i){return ca(this,e,t,n,r,i)}hitTestOpenContainer(e,t,n){return ua(this,e,t,n)}isOpenContainer(e,t=!0){return la(this,e,t)}isPointInNode(e,t,n){return da(this,e,t,n)}hitTestDropTarget(e,t,n,r,i){return ga(this,e,t,n,r,i)}cloneTree(e,t,n={}){let r=/* @__PURE__ */ new Map,i=this.cloneSubtree(e,t,n,r);return sf(this,r),i&&Is(this,i.id,this.nodes.get(e)?.parentId),i}cloneSubtree(e,t,n,r){let i=this.nodes.get(e);if(!i)return null;let a=vn(i,null);a.source&&={...a.source,id:null,orderKey:null},a.status=null;let o=this.createNode(i.type,t,{...a,...n});Ss(i,o),i.status&&nf(o,[`status`]),r.set(i.id,o.id);for(let e of i.childIds)this.cloneSubtree(e,o.id,{},r);return o}createInstance(e,t,n={}){return Ad(this,e,t,n)}populateInstanceChildren(e,t,n=`deep`){jd(this,e,t,n)}swapInstanceComponent(e,t,n){Pd(this,e,t,n)}syncInstances(e){zd(this,e)}syncInstancesTogether(e){Bd(this,e)}syncInstance(e){Vd(this,e)}detachInstance(e){Ud(this,e)}getMainComponent(e){return qd(this,e)}getInstances(e){return Jd(this,e)}flattenTree(e,t=0){let n=e??this.rootId,r=this.nodes.get(n);if(!r)return[];let i=[],a=[{node:r,depth:t,index:0}],o=/* @__PURE__ */ new Set([r]);for(;a.length>0;){let e=a.at(-1);if(!e)break;if(e.index>=e.node.childIds.length){a.pop();continue}let t=this.nodes.get(e.node.childIds[e.index++]);if(!t)continue;let n=t.childIds.length>0;n&&o.has(t)||(i.push({node:t,depth:e.depth}),n&&(o.add(t),a.push({node:t,depth:e.depth+1,index:0})))}return i}};function N_(e){return{rootId:e.rootId,nodes:[...e.nodes],images:[...e.images],variables:[...e.variables],variableCollections:[...e.variableCollections],instanceIndex:[...e.instanceIndex].map(([e,t])=>[e,[...t]]),figKiwiVersion:e.figKiwiVersion,figSchemaDeflated:e.figSchemaDeflated,documentColorSpace:e.documentColorSpace,documentKind:e.documentKind,enabledLibraries:[...e.enabledLibraries]}}function P_(e){return e instanceof Error?e.message:String(e)}function F_(e,t){let n=e.getReader(),r=(e,n=[])=>t.postMessage(e,n);t.onmessage=async e=>{if(e.data.type===`cancel`)t.close(),await n.cancel();else try{let e=await n.read();if(e.done){r({type:`done`}),t.close();return}let i=e.value.slice();r({type:`chunk`,bytes:i},[i.buffer])}catch(e){r({type:`error`,message:P_(e)}),t.close()}}}const I_={sessionID:0xffffffff,localID:0xffffffff};function L_(e){return e.sessionID===I_.sessionID&&e.localID===I_.localID}function K(e){return`${e.sessionID}:${e.localID}`}function R_(e){let t=e.match(/^(?:VariableID:|VariableCollectionId:)?(\d+):(\d+)$/);if(t)return{sessionID:Number.parseInt(t[1],10),localID:Number.parseInt(t[2],10)};let[n,r]=e.split(`:`);return{sessionID:Number.parseInt(n,10),localID:Number.parseInt(r,10)}}Object.freeze({r:1,g:0,b:0,a:.1});function z_(e){return e.type!==void 0||e.alignment!==void 0}const B_=new Set(/* @__PURE__ */ `SQUARE.ELLIPSE.DIAMOND.TRIANGLE_UP.TRIANGLE_DOWN.ROUNDED_RECTANGLE.PARALLELOGRAM_RIGHT.PARALLELOGRAM_LEFT.ENG_DATABASE.ENG_QUEUE.ENG_FILE.ENG_FOLDER.TRAPEZOID.PREDEFINED_PROCESS.SHIELD.DOCUMENT_SINGLE.DOCUMENT_MULTIPLE.MANUAL_INPUT.HEXAGON.CHEVRON.PENTAGON.OCTAGON.STAR.PLUS.ARROW_LEFT.ARROW_RIGHT.SUMMING_JUNCTION.OR.SPEECH_BUBBLE.INTERNAL_STORAGE`.split(`.`));function V_(e){return typeof e==`string`&&B_.has(e)}function H_(e){let t={};for(let n of e.split(`,`).map(e=>e.trim())){let e=n.indexOf(`=`);e!==-1&&(t[n.slice(0,e).trim()]=n.slice(e+1).trim())}return t}var q=Uint8Array,U_=Uint16Array,W_=Int32Array,G_=new q([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),K_=new q([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),q_=new q([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),J_=function(e,t){for(var n=new U_(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new W_(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},Y_=J_(G_,2),X_=Y_.b,Z_=Y_.r;X_[28]=258,Z_[258]=28;for(var Q_=J_(K_,0),$_=Q_.b,e1=Q_.r,t1=new U_(32768),J=0;J<32768;++J){var n1=(J&43690)>>1|(J&21845)<<1;n1=(n1&52428)>>2|(n1&13107)<<2,n1=(n1&61680)>>4|(n1&3855)<<4,t1[J]=((n1&65280)>>8|(n1&255)<<8)>>1}for(var r1=(function(e,t,n){for(var r=e.length,i=0,a=new U_(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new U_(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new U_(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[t1[d]>>c]=l}else for(s=new U_(r),i=0;i<r;++i)e[i]&&(s[i]=t1[o[e[i]-1]++]>>15-e[i]);return s}),i1=new q(288),J=0;J<144;++J)i1[J]=8;for(var J=144;J<256;++J)i1[J]=9;for(var J=256;J<280;++J)i1[J]=7;for(var J=280;J<288;++J)i1[J]=8;for(var a1=new q(32),J=0;J<32;++J)a1[J]=5;var o1=/*#__PURE__*/ r1(i1,9,0),s1=/*#__PURE__*/ r1(i1,9,1),c1=/*#__PURE__*/ r1(a1,5,0),l1=/*#__PURE__*/ r1(a1,5,1),u1=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},d1=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},f1=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},p1=function(e){return(e+7)/8|0},m1=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new q(e.subarray(t,n))},h1=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],Y=function(e,t,n){var r=Error(t||h1[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,Y),!n)throw r;return r},g1=function(e,t,n,r){var i=e.length,a=r?r.length:0;if(!i||t.f&&!t.l)return n||new q(0);var o=!n,s=o||t.i!=2,c=t.i;o&&(n=new q(i*3));var l=function(e){var t=n.length;if(e>t){var r=new q(Math.max(t*2,e));r.set(n),n=r}},u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n,_=i*8;do{if(!p){u=d1(e,d,1);var v=d1(e,d+1,3);if(d+=3,!v){var y=p1(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&Y(0);break}s&&l(f+b),n.set(e.subarray(y,x),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=s1,m=l1,h=9,g=5;else if(v==2){var ee=d1(e,d,31)+257,S=d1(e,d+10,15)+4,C=ee+d1(e,d+5,31)+1;d+=14;for(var w=new q(C),T=new q(19),te=0;te<S;++te)T[q_[te]]=d1(e,d+te*3,7);d+=S*3;for(var E=u1(T),ne=(1<<E)-1,re=r1(T,E,1),te=0;te<C;){var ie=re[d1(e,d,ne)];d+=ie&15;var y=ie>>4;if(y<16)w[te++]=y;else{var ae=0,D=0;for(y==16?(D=3+d1(e,d,3),d+=2,ae=w[te-1]):y==17?(D=3+d1(e,d,7),d+=3):y==18&&(D=11+d1(e,d,127),d+=7);D--;)w[te++]=ae}}var oe=w.subarray(0,ee),O=w.subarray(ee);h=u1(oe),g=u1(O),p=r1(oe,h,1),m=r1(O,g,1)}else Y(1);if(d>_){c&&Y(0);break}}s&&l(f+131072);for(var se=(1<<h)-1,ce=(1<<g)-1,le=d;;le=d){var ae=p[f1(e,d)&se],ue=ae>>4;if(d+=ae&15,d>_){c&&Y(0);break}if(ae||Y(2),ue<256)n[f++]=ue;else if(ue==256){le=d,p=null;break}else{var de=ue-254;if(ue>264){var te=ue-257,k=G_[te];de=d1(e,d,(1<<k)-1)+X_[te],d+=k}var fe=m[f1(e,d)&ce],pe=fe>>4;fe||Y(3),d+=fe&15;var O=$_[pe];if(pe>3){var k=K_[pe];O+=f1(e,d)&(1<<k)-1,d+=k}if(d>_){c&&Y(0);break}s&&l(f+131072);var me=f+de;if(f<O){var he=a-O,ge=Math.min(O,me);for(he+f<0&&Y(3);f<ge;++f)n[f]=r[he+f]}for(;f<me;++f)n[f]=n[f-O]}}t.l=p,t.p=le,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u);return f!=n.length&&o?m1(n,0,f):n.subarray(0,f)},_1=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},v1=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},y1=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(!i)return{t:E1,l:0};if(i==1){var o=new q(n[0].s+1);return o[n[0].s]=1,{t:o,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var s=n[0],c=n[1],l=0,u=1,d=2;for(n[0]={s:-1,f:s.f+c.f,l:s,r:c};u!=i-1;)s=n[n[l].f<n[d].f?l++:d++],c=n[l!=u&&n[l].f<n[d].f?l++:d++],n[u++]={s:-1,f:s.f+c.f,l:s,r:c};for(var f=a[0].s,r=1;r<i;++r)a[r].s>f&&(f=a[r].s);var p=new U_(f+1),m=b1(n[u-1],p,0);if(m>t){var r=0,h=0,g=m-t,_=1<<g;for(a.sort(function(e,t){return p[t.s]-p[e.s]||e.f-t.f});r<i;++r){var v=a[r].s;if(p[v]>t)h+=_-(1<<m-p[v]),p[v]=t;else break}for(h>>=g;h>0;){var y=a[r].s;p[y]<t?h-=1<<t-p[y]++-1:++r}for(;r>=0&&h;--r){var b=a[r].s;p[b]==t&&(--p[b],++h)}m=t}return{t:new q(p),l:m}},b1=function(e,t,n){return e.s==-1?Math.max(b1(e.l,t,n+1),b1(e.r,t,n+1)):t[e.s]=n},x1=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new U_(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},S1=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},C1=function(e,t,n){var r=n.length,i=p1(t+2);e[i]=r&255,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},w1=function(e,t,n,r,i,a,o,s,c,l,u){_1(t,u++,n),++i[256];for(var d=y1(i,15),f=d.t,p=d.l,m=y1(a,15),h=m.t,g=m.l,_=x1(f),v=_.c,y=_.n,b=x1(h),x=b.c,ee=b.n,S=new U_(19),C=0;C<v.length;++C)++S[v[C]&31];for(var C=0;C<x.length;++C)++S[x[C]&31];for(var w=y1(S,7),T=w.t,te=w.l,E=19;E>4&&!T[q_[E-1]];--E);var ne=l+5<<3,re=S1(i,i1)+S1(a,a1)+o,ie=S1(i,f)+S1(a,h)+o+14+3*E+S1(S,T)+2*S[16]+3*S[17]+7*S[18];if(c>=0&&ne<=re&&ne<=ie)return C1(t,u,e.subarray(c,c+l));var ae,D,oe,O;if(_1(t,u,1+(ie<re)),u+=2,ie<re){ae=r1(f,p,0),D=f,oe=r1(h,g,0),O=h;var se=r1(T,te,0);_1(t,u,y-257),_1(t,u+5,ee-1),_1(t,u+10,E-4),u+=14;for(var C=0;C<E;++C)_1(t,u+3*C,T[q_[C]]);u+=3*E;for(var ce=[v,x],le=0;le<2;++le)for(var ue=ce[le],C=0;C<ue.length;++C){var de=ue[C]&31;_1(t,u,se[de]),u+=T[de],de>15&&(_1(t,u,ue[C]>>5&127),u+=ue[C]>>12)}}else ae=o1,D=i1,oe=c1,O=a1;for(var C=0;C<s;++C){var k=r[C];if(k>255){var de=k>>18&31;v1(t,u,ae[de+257]),u+=D[de+257],de>7&&(_1(t,u,k>>23&31),u+=G_[de]);var fe=k&31;v1(t,u,oe[fe]),u+=O[fe],fe>3&&(v1(t,u,k>>5&8191),u+=K_[fe])}else v1(t,u,ae[k]),u+=D[k]}return v1(t,u,ae[256]),u+D[256]},T1=/*#__PURE__*/ new W_([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),E1=/*#__PURE__*/ new q(0),D1=function(e,t,n,r,i,a){var o=a.z||e.length,s=new q(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7;if(t){u&&(c[0]=a.r>>3);for(var d=T1[t-1],f=d>>13,p=d&8191,m=(1<<n)-1,h=a.p||new U_(32768),g=a.h||new U_(m+1),_=Math.ceil(n/3),v=2*_,y=function(t){return(e[t]^e[t+1]<<_^e[t+2]<<v)&m},b=new W_(25e3),x=new U_(288),ee=new U_(32),S=0,C=0,w=a.i||0,T=0,te=a.w||0,E=0;w+2<o;++w){var ne=y(w),re=w&32767,ie=g[ne];if(h[re]=ie,g[ne]=re,te<=w){var ae=o-w;if((S>7e3||T>24576)&&(ae>423||!l)){u=w1(e,c,0,b,x,ee,C,T,E,w-E,u),T=S=C=0,E=w;for(var D=0;D<286;++D)x[D]=0;for(var D=0;D<30;++D)ee[D]=0}var oe=2,O=0,se=p,ce=re-ie&32767;if(ae>2&&ne==y(w-ce))for(var le=Math.min(f,ae)-1,ue=Math.min(32767,w),de=Math.min(258,ae);ce<=ue&&--se&&re!=ie;){if(e[w+oe]==e[w+oe-ce]){for(var k=0;k<de&&e[w+k]==e[w+k-ce];++k);if(k>oe){if(oe=k,O=ce,k>le)break;for(var fe=Math.min(ce,k-2),pe=0,D=0;D<fe;++D){var me=w-ce+D&32767,he=me-h[me]&32767;he>pe&&(pe=he,ie=me)}}}re=ie,ie=h[re],ce+=re-ie&32767}if(O){b[T++]=268435456|Z_[oe]<<18|e1[O];var ge=Z_[oe]&31,_e=e1[O]&31;C+=G_[ge]+K_[_e],++x[257+ge],++ee[_e],te=w+oe,++S}else b[T++]=e[w],++x[e[w]]}}for(w=Math.max(w,te);w<o;++w)b[T++]=e[w],++x[e[w]];u=w1(e,c,l,b,x,ee,C,T,E,w-E,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=g,a.p=h,a.i=w,a.w=te)}else{for(var w=a.w||0;w<o+l;w+=65535){var ve=w+65535;ve>=o&&(c[u/8|0]=l,ve=o),u=C1(c,u+1,e.subarray(w,ve))}a.i=o}return m1(s,0,r+p1(u)+i)},O1=/*#__PURE__*/ (function(){for(var e=/* @__PURE__ */ new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),k1=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=O1[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},A1=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new q(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return D1(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},j1=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},M1=function(e,t){return e[t]|e[t+1]<<8},N1=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},P1=function(e,t){return N1(e,t)+N1(e,t+4)*4294967296},X=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},F1=/* @__PURE__ */ function(){function e(e,t){if(typeof e==`function`&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new q(98304),this.o.dictionary){var n=this.o.dictionary.subarray(-32768);this.b.set(n,32768-n.length),this.s.i=32768-n.length}}return e.prototype.p=function(e,t){this.ondata(A1(e,this.o,0,0,this.s),t)},e.prototype.push=function(e,t){this.ondata||Y(5),this.s.l&&Y(4);var n=e.length+this.s.z;if(n>this.b.length){if(n>2*this.b.length-32768){var r=new q(n&-32768);r.set(this.b.subarray(0,this.s.z)),this.b=r}var i=this.b.length-this.s.z;this.b.set(e.subarray(0,i),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(i),32768),this.s.z=e.length-i+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2),t&&(this.s=this.o={},this.b=E1)},e.prototype.flush=function(e){if(this.ondata||Y(5),this.s.l&&Y(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,e){var t=new q(6);t[0]=this.s.r>>3;var n=C1(t,this.s.r,E1);this.s.r=0,this.ondata(t.subarray(0,n>>3),!1)}},e}();function I1(e,t){return A1(e,t||{},0,0)}function L1(e,t){return g1(e,{i:2},t&&t.out,t&&t.dictionary)}var R1=typeof TextEncoder<`u`&&/*#__PURE__*/ new TextEncoder,z1=typeof TextDecoder<`u`&&/*#__PURE__*/ new TextDecoder;try{z1.decode(E1,{stream:!0})}catch{}var B1=function(e){for(var t=``,n=0;;){var r=e[n++],i=(r>127)+(r>223)+(r>239);if(n+i>e.length)return{s:t,r:m1(e,n-1)};i?i==3?(r=((r&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|r>>10,56320|r&1023)):i&1?t+=String.fromCharCode((r&31)<<6|e[n++]&63):t+=String.fromCharCode((r&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(r)}};function V1(e,t){if(t){for(var n=new q(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(R1)return R1.encode(e);for(var i=e.length,a=new q(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new q(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+(l&0xffc00)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return m1(a,0,o)}function H1(e,t){if(t){for(var n=``,r=0;r<e.length;r+=16384)n+=String.fromCharCode.apply(null,e.subarray(r,r+16384));return n}if(z1)return z1.decode(e);var i=B1(e),a=i.s,n=i.r;return n.length&&Y(8),a}var U1=function(e){return e==1?3:e<6?2:+(e==9)},W1=function(e,t){return t+30+M1(e,t+26)+M1(e,t+28)},G1=function(e,t,n){var r=M1(e,t+28),i=M1(e,t+30),a=H1(e.subarray(t+46,t+46+r),!(M1(e,t+8)&2048)),o=t+46+r,s=K1(e,o,i,n,N1(e,t+20),N1(e,t+24),N1(e,t+42)),c=s[0],l=s[1],u=s[2];return[M1(e,t+10),c,l,a,o+i+M1(e,t+32),u]},K1=function(e,t,n,r,i,a,o){var s=i==0xffffffff,c=a==0xffffffff,l=o==0xffffffff,u=t+n,d=s+c+l;if(r&&d){for(;t+4<u;t+=4+M1(e,t+2))if(M1(e,t)==1)return[s?P1(e,t+4+8*c):i,c?P1(e,t+4):a,l?P1(e,t+4+8*(c+s)):o,1];r<2&&Y(13)}return[i,a,o,0]},q1=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;r>65535&&Y(9),t+=r+4}return t},J1=function(e,t,n,r,i,a,o,s){var c=r.length,l=n.extra,u=s&&s.length,d=q1(l);X(e,t,o==null?67324752:33639248),t+=4,o!=null&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression&255,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&Y(10),X(e,t,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,a!=-1&&(X(e,t,n.crc),X(e,t+4,a<0?-a-2:a),X(e,t+8,n.size)),X(e,t+12,c),X(e,t+14,d),t+=16,o!=null&&(X(e,t,u),X(e,t+6,n.attrs),X(e,t+10,o),t+=14),e.set(r,t),t+=c,d)for(var m in l){var h=l[m],g=h.length;X(e,t,+m),X(e,t+2,g),e.set(h,t+4),t+=4+g}return u&&(e.set(s,t),t+=u),t},Y1=function(e,t,n,r,i){X(e,t,0x6054b50),X(e,t+8,n),X(e,t+10,n),X(e,t+12,r),X(e,t+16,i)},X1=/* @__PURE__ */ function(){function e(e){this.filename=e,this.c=k1(),this.size=0,this.compression=0}return e.prototype.process=function(e,t){this.ondata(null,e,t)},e.prototype.push=function(e,t){this.ondata||Y(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},e}(),Z1=/* @__PURE__ */ function(){function e(e,t){var n=this;t||={},X1.call(this,e),this.d=new F1(t,function(e,t){n.ondata(null,e,t)}),this.compression=8,this.flag=U1(t.level)}return e.prototype.process=function(e,t){try{this.d.push(e,t)}catch(e){this.ondata(e,null,t)}},e.prototype.push=function(e,t){X1.prototype.push.call(this,e,t)},e}(),Q1=/* @__PURE__ */ function(){function e(e){this.ondata=e,this.u=[],this.d=1}return e.prototype.add=function(e){var t=this;if(this.ondata||Y(5),this.d&2)this.ondata(Y(4+(this.d&1)*8,0,1),null,!1);else{var n=V1(e.filename),r=n.length,i=e.comment,a=i&&V1(i),o=r!=e.filename.length||a&&i.length!=a.length,s=r+q1(e.extra)+30;r>65535&&this.ondata(Y(11,0,1),null,!1);var c=new q(s);J1(c,0,e,n,o,-1);var l=[c],u=function(){for(var e=0,n=l;e<n.length;e++){var r=n[e];t.ondata(null,r,!1)}l=[]},d=this.d;this.d=0;var f=this.u.length,p=j1(e,{f:n,u:o,o:a,t:function(){e.terminate&&e.terminate()},r:function(){if(u(),d){var e=t.u[f+1];e?e.r():t.d=1}d=1}}),m=0;e.ondata=function(n,r,i){if(n)t.ondata(n,r,i),t.terminate();else if(m+=r.length,l.push(r),i){var a=new q(16);X(a,0,0x8074b50),X(a,4,e.crc),X(a,8,m),X(a,12,e.size),l.push(a),p.c=m,p.b=s+m+16,p.crc=e.crc,p.size=e.size,d&&p.r(),d=1}else d&&u()},this.u.push(p)}},e.prototype.end=function(){var e=this;this.d&2?this.ondata(Y(4+(this.d&1)*8,0,1),null,!0):(this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3)},e.prototype.e=function(){for(var e=0,t=0,n=0,r=0,i=this.u;r<i.length;r++){var a=i[r];n+=46+a.f.length+q1(a.extra)+(a.o?a.o.length:0)}for(var o=new q(n+22),s=0,c=this.u;s<c.length;s++){var a=c[s];J1(o,e,a,a.f,a.u,-a.c-2,t,a.o),e+=46+a.f.length+q1(a.extra)+(a.o?a.o.length:0),t+=a.b}Y1(o,e,this.u.length,n,t),this.ondata(null,o,!0),this.d=2},e.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++)t[e].t();this.d=2},e}();function $1(e,t){for(var n={},r=e.length-22;N1(e,r)!=0x6054b50;--r)(!r||e.length-r>65558)&&Y(13);var i=M1(e,r+8);if(!i)return{};var a=N1(e,r+16),o=N1(e,r-20)==0x7064b50;if(o){var s=N1(e,r-12);o=N1(e,s)==0x6064b50,o&&(i=N1(e,s+32),a=N1(e,s+48))}for(var c=t&&t.filter,l=0;l<i;++l){var u=G1(e,a,o),d=u[0],f=u[1],p=u[2],m=u[3],h=u[4],g=W1(e,u[5]);a=h,(!c||c({name:m,size:f,originalSize:p,compression:d}))&&(d?d==8?n[m]=L1(e.subarray(g,g+f),{out:new q(p)}):Y(14,`unknown compression type `+d):n[m]=m1(e,g,g+f))}return n}let e0=/* @__PURE__ */ new Int32Array(1),t0=new Float32Array(e0.buffer);const n0=new TextDecoder;var r0=class{_data;_index;length;constructor(e){if(e&&!(e instanceof Uint8Array))throw Error(`Must initialize a ByteBuffer with a Uint8Array`);this._data=e||/* @__PURE__ */ new Uint8Array(256),this._index=0,this.length=e?e.length:0}get offset(){return this._index}set offset(e){this._index=e}get bytes(){return this._data}toUint8Array(){return this._data.subarray(0,this.length)}readByte(){return this._data[this._index++]}readByteArray(){let e=this.readVarUint(),t=this._index;return this._index=t+e,this._data.slice(t,t+e)}skipByteArray(){let e=this.readVarUint();this._index+=e}readVarFloat(){let e=this._index,t=this._data,n=t[e];if(n===0)return this._index=e+1,0;let r=n|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24;return this._index=e+4,r=r<<23|r>>>9,e0[0]=r,t0[0]}readVarUint(){let e=this._data,t=this._index,n=e[t++],r=n&127;return n<128||(n=e[t++],r|=(n&127)<<7,n<128)||(n=e[t++],r|=(n&127)<<14,n<128)||(n=e[t++],r|=(n&127)<<21,n<128)?(this._index=t,r):(n=e[t++],r|=(n&127)<<28,this._index=t,r>>>0)}readVarInt(){let e=this.readVarUint()|0;return e&1?~(e>>>1):e>>>1}readVarUint64(){let e=BigInt(0),t=BigInt(0),n=BigInt(7),r=this.readByte();for(;r&128&&t<56;)e|=BigInt(r&127)<<t,t+=n,r=this.readByte();return e|=BigInt(r)<<t,e}readVarInt64(){let e=this.readVarUint64(),t=BigInt(1),n=e&t;return e>>=t,n?~e:e}readString(){let e=this._index,t=this.findStringTerminator(e);return this._index=t+1,n0.decode(this._data.subarray(e,t))}skipString(){this._index=this.findStringTerminator(this._index)+1}findStringTerminator(e){let t=this._data,n=e;for(;n<t.length&&t[n]!==0;)n++;if(n>=t.length)throw Error(`Unterminated string in Kiwi message`);return n}_growBy(e){if(this.length+e>this._data.length){let t=new Uint8Array(this.length+e<<1);t.set(this._data),this._data=t}this.length+=e}writeByte(e){let t=this.length;this._growBy(1),this._data[t]=e}writeByteArray(e){if(!(e instanceof Uint8Array)&&!Array.isArray(e))throw TypeError(`Expected byte array`);this.writeVarUint(e.length);let t=this.length;this._growBy(e.length),this._data.set(e,t)}writeVarFloat(e){let t=this.length;t0[0]=e;let n=e0[0];if(n=n>>>23|n<<9,!(n&255)){this.writeByte(0);return}this._growBy(4);let r=this._data;r[t]=n,r[t+1]=n>>8,r[t+2]=n>>16,r[t+3]=n>>24}writeVarUint(e){if(e<0||e>0xffffffff)throw Error(`Outside uint range: `+e);do{let t=e&127;e>>>=7,this.writeByte(e?t|128:t)}while(e)}writeVarInt(e){if(e<-0x80000000||e>0x7fffffff)throw Error(`Outside int range: `+e);this.writeVarUint((e<<1^e>>31)>>>0)}writeVarUint64(e){if(typeof e==`string`)e=BigInt(e);else if(typeof e!=`bigint`)throw Error(`Expected bigint but got ${typeof e}: ${String(e)}`);if(e<0||e>BigInt(`0xFFFFFFFFFFFFFFFF`))throw Error(`Outside uint64 range: `+e);let t=BigInt(127),n=BigInt(7);for(let r=0;e>t&&r<8;r++)this.writeByte(Number(e&t)|128),e>>=n;this.writeByte(Number(e))}writeVarInt64(e){if(typeof e==`string`)e=BigInt(e);else if(typeof e!=`bigint`)throw Error(`Expected bigint but got ${typeof e}: ${String(e)}`);if(e<-BigInt(`0x8000000000000000`)||e>BigInt(`0x7FFFFFFFFFFFFFFF`))throw Error(`Outside int64 range: `+e);let t=BigInt(1);this.writeVarUint64(e<0?~(e<<t):e<<t)}writeString(e){let t;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);if(n+1===e.length||r<55296||r>=56320)t=r;else{let i=e.charCodeAt(++n);t=(r<<10)+i+-56613888}if(t===0)throw Error(`Cannot encode a string containing the null character`);t<128?this.writeByte(t):(t<2048?this.writeByte(t>>6&31|192):(t<65536?this.writeByte(t>>12&15|224):(this.writeByte(t>>18&7|240),this.writeByte(t>>12&63|128)),this.writeByte(t>>6&63|128)),this.writeByte(t&63|128))}this.writeByte(0)}};function Z(e){return JSON.stringify(e)}function i0(e,t,n){var r=Error(e);throw r.line=t,r.column=n,r}const Q={BOOL:0,BYTE:1,INT:2,UINT:3,FLOAT:4,STRING:5,INT64:6,UINT64:7,ENUM:8,STRUCT:9,MESSAGE:10},a0=/* @__PURE__ */ new Map([[`bool`,Q.BOOL],[`byte`,Q.BYTE],[`int`,Q.INT],[`uint`,Q.UINT],[`float`,Q.FLOAT],[`string`,Q.STRING],[`int64`,Q.INT64],[`uint64`,Q.UINT64]]),o0={ENUM:Q.ENUM,STRUCT:Q.STRUCT,MESSAGE:Q.MESSAGE},s0=Symbol(`header bytes`),c0=Symbol(`header start`),l0=Symbol(`header whole decoder`);function u0(e){let t=Reflect.get(e,s0),n=Reflect.get(e,c0),r=Reflect.get(e,l0);if(!(t instanceof Uint8Array)||typeof n!=`number`||typeof r!=`function`)return;let i=new r0(t);return i.offset=n,r(i)}function d0(e,t,n){Reflect.defineProperty(e,t,{value:n,enumerable:!1})}function f0(){throw Error(`Attempted to parse invalid message`)}function p0(e,t){let n=/* @__PURE__ */ new Map;for(let t of e.definitions)n.set(t.name,t);let r=/* @__PURE__ */ new Map,i=e.definitions.map(e=>{let n=[],i=[],a=[],o=/* @__PURE__ */ new Map;if(e.kind===`ENUM`)for(let t of e.fields)a[t.value]=t.name,o.set(t.name,t.value);let s=t?.[e.name],c={name:e.name,kind:e.kind,fields:n,byId:i,names:a,values:o,header:e.kind===`MESSAGE`&&s!==void 0};return r.set(e.name,c),c});return e.definitions.forEach((e,a)=>{if(e.kind===`ENUM`)return;let o=i[a],s=o.fields,c=o.byId,l=t?.[e.name];for(let t of e.fields){let e=m0(t,l,n,r);s.push(e),c[t.value]=e}}),i}function m0(e,t,n,r){let i=e.type;i===null&&i0(`Invalid type null for field `+Z(e.name),e.line,e.column);let a=a0.get(i),o=a===void 0?n.get(i):void 0;return a===void 0&&!o&&i0(`Invalid type `+Z(i)+` for field `+Z(e.name),e.line,e.column),{name:e.name,id:e.value,isArray:e.isArray,isDeprecated:e.isDeprecated,type:a??o0[o.kind],definition:o?r.get(o.name)??null:null,kept:t===void 0||t.includes(e.name)}}function h0(e,t){let n=p0(e,t),r=new Map(n.map(e=>[e.name,e])),i=0,a=/* @__PURE__ */ new WeakMap,o=e=>{let t=r.get(e);return t||i0(`Invalid type `+Z(e),0,0),t},s=(e,t)=>{switch(e.type){case Q.BOOL:return!!t.readByte();case Q.BYTE:return t.readByte();case Q.INT:return t.readVarInt();case Q.UINT:return t.readVarUint();case Q.FLOAT:return t.readVarFloat();case Q.STRING:return t.readString();case Q.INT64:return t.readVarInt64();case Q.UINT64:return t.readVarUint64();case Q.ENUM:return e.definition.names[t.readVarUint()];default:return f(e.definition,t)}},c=(e,t)=>{if(!e.isArray)return s(e,t);if(e.type===Q.BYTE)return t.readByteArray();let n=t.readVarUint(),r=Array.from({length:n});for(let i=0;i<n;i++)r[i]=s(e,t);return r},l=(e,t)=>{switch(e.type){case Q.BOOL:case Q.BYTE:t.readByte();return;case Q.INT:case Q.UINT:case Q.ENUM:t.readVarUint();return;case Q.FLOAT:t.readVarFloat();return;case Q.STRING:t.skipString();return;case Q.INT64:case Q.UINT64:t.readVarUint64();return;case Q.STRUCT:for(let n of e.definition.fields)u(n,t);return;default:{let n=e.definition.byId;for(let e=t.readVarUint();e!==0;e=t.readVarUint())u(n[e]??f0(),t)}}},u=(e,t)=>{if(!e.isArray)l(e,t);else if(e.type===Q.BYTE)t.skipByteArray();else for(let n=t.readVarUint();n>0;n--)l(e,t)},d=(e,t,n)=>{e.isDeprecated?u(e,t):n[e.name]=c(e,t)},f=(e,t)=>{let n={};if(e.kind===`STRUCT`){for(let r of e.fields)d(r,t,n);return n}let r=e.header&&i===0;r&&(d0(n,s0,t.bytes),d0(n,c0,t.offset),d0(n,l0,p(e)));let a=e.byId;for(let e=t.readVarUint();e!==0;e=t.readVarUint()){let i=a[e]??f0();r&&!i.kept?u(i,t):d(i,t,n)}return n},p=e=>{let t=a.get(e);return t||(t=t=>{i++;try{return f(e,t)}finally{i--}},a.set(e,t)),t},m=(e,t,n)=>{switch(e.type){case Q.BOOL:case Q.BYTE:n.writeByte(t);return;case Q.INT:n.writeVarInt(t);return;case Q.UINT:n.writeVarUint(t);return;case Q.FLOAT:n.writeVarFloat(t);return;case Q.STRING:n.writeString(t);return;case Q.INT64:n.writeVarInt64(t);return;case Q.UINT64:n.writeVarUint64(t);return;case Q.ENUM:{let r=e.definition,i=r.values.get(t);if(i===void 0)throw Error(`Invalid value `+JSON.stringify(t)+` for enum `+Z(r.name));n.writeVarUint(i);return}default:g(e.definition,t,n)}},h=(e,t,n)=>{if(!e.isArray){m(e,t,n);return}if(e.type===Q.BYTE){n.writeByteArray(t);return}let r=t;n.writeVarUint(r.length);for(let t of r)m(e,t,n)},g=(e,t,n)=>{let r=e.kind===`MESSAGE`;for(let i of e.fields){if(i.isDeprecated)continue;let e=t[i.name];if(e!=null)r&&n.writeVarUint(i.id),h(i,e,n);else if(!r)throw Error(`Missing required field `+Z(i.name))}r&&n.writeVarUint(0)};return{definitions:n,definition:o,read:c,skip:u,write:h,decode:f,encode:g}}function g0(e,t){let n=h0(e,t),r={ByteBuffer:r0,schema:n};for(let e of n.definitions)if(e.kind===`ENUM`){let t={};for(let[n,r]of e.values)t[n]=r,t[r]=n;r[e.name]=t}else r[`decode`+e.name]=t=>n.decode(e,t instanceof r.ByteBuffer?t:new r.ByteBuffer(t)),r[`encode`+e.name]=(t,i)=>{let a=i??new r.ByteBuffer;return n.encode(e,t,a),i?void 0:a.toUint8Array()};return r}let _0=[`bool`,`byte`,`int`,`uint`,`float`,`string`,`int64`,`uint64`],v0=[`ENUM`,`STRUCT`,`MESSAGE`];function y0(e){let t=e instanceof r0?e:new r0(e),n=t.readVarUint(),r=[];for(let e=0;e<n;e++){let e=t.readString(),n=t.readByte(),i=t.readVarUint(),a=[];for(let e=0;e<i;e++){let e=t.readString(),r=t.readVarInt(),i=!!(t.readByte()&1),o=t.readVarUint();a.push({name:e,line:0,column:0,type:v0[n]===`ENUM`?null:r,isArray:i,isDeprecated:!1,value:o})}r.push({name:e,line:0,column:0,kind:v0[n],fields:a})}for(let e=0;e<n;e++){let t=r[e].fields;for(let e=0;e<t.length;e++){let n=t[e],i=n.type;if(i!==null&&i<0){if(~i>=_0.length)throw Error(`Invalid type `+i);n.type=_0[~i]}else{if(i!==null&&i>=r.length)throw Error(`Invalid type `+i);n.type=i===null?null:r[i].name}}}return{package:null,definitions:r}}let b0=[`bool`,`byte`,`float`,`int`,`int64`,`string`,`uint`,`uint64`],x0=[`ByteBuffer`,`package`],S0=/((?:-|\b)\d+\b|[=;{}]|\[\]|\[deprecated\]|\b[A-Za-z_][A-Za-z0-9_]*\b|\/\/.*|\s+)/g,C0=/^[A-Za-z_][A-Za-z0-9_]*$/,w0=/^\/\/.*|\s+$/,T0=/^=$/,E0=/^$/,D0=/^;$/,O0=/^-?\d+$/,k0=/^\{$/,A0=/^\}$/,j0=/^\[\]$/,M0=/^enum$/,N0=/^struct$/,P0=/^message$/,F0=/^package$/,I0=/^\[deprecated\]$/;function L0(e){let t=e.split(S0),n=[],r=0,i=0;for(let e=0;e<t.length;e++){let a=t[e];e&1?w0.test(a)||n.push({text:a,line:i+1,column:r+1}):a!==``&&i0(`Syntax error `+Z(a),i+1,r+1);let o=a.split(`
`);o.length>1&&(r=0),i+=o.length-1,r+=o[o.length-1].length}return n.push({text:``,line:i,column:r}),n}function R0(e){function t(){return e[s]}function n(e){return e.test(t().text)?(s++,!0):!1}function r(e,r){if(!n(e)){let e=t();i0(`Expected `+r+` but found `+Z(e.text),e.line,e.column)}}function i(){let e=t();i0(`Unexpected token `+Z(e.text),e.line,e.column)}let a=[],o=null,s=0;for(n(F0)&&(o=t().text,r(C0,`identifier`),r(D0,`";"`));s<e.length&&!n(E0);){let e=[],o;n(M0)?o=`ENUM`:n(N0)?o=`STRUCT`:n(P0)?o=`MESSAGE`:i();let s=t();for(r(C0,`identifier`),r(k0,`"{"`);!n(A0);){let i=null,a=!1,s=!1;o!==`ENUM`&&(i=t().text,r(C0,`identifier`),a=n(j0));let c=t();r(C0,`identifier`);let l=null;o!==`STRUCT`&&(r(T0,`"="`),l=t(),r(O0,`integer`),(l.text|0)+``!==l.text&&i0(`Invalid integer `+Z(l.text),l.line,l.column));let u=t();n(I0)&&(o!==`MESSAGE`&&i0(`Cannot deprecate this field`,u.line,u.column),s=!0),r(D0,`";"`),e.push({name:c.text,line:c.line,column:c.column,type:i,isArray:a,isDeprecated:s,value:l===null?e.length+1:l.text|0})}a.push({name:s.text,line:s.line,column:s.column,kind:o,fields:e})}return{package:o,definitions:a}}function z0(e){let t=b0.slice(),n={};for(let r=0;r<e.definitions.length;r++){let i=e.definitions[r];t.includes(i.name)&&i0(`The type `+Z(i.name)+` is defined twice`,i.line,i.column),x0.includes(i.name)&&i0(`The type name `+Z(i.name)+` is reserved`,i.line,i.column),t.push(i.name),n[i.name]=i}for(let n=0;n<e.definitions.length;n++){let r=e.definitions[n],i=r.fields;if(r.kind===`ENUM`||i.length===0)continue;for(let e=0;e<i.length;e++){let n=i[e];t.includes(n.type)||i0(`The type `+Z(n.type)+` is not defined for field `+Z(n.name),n.line,n.column)}let a=[];for(let e=0;e<i.length;e++){let t=i[e];a.includes(t.value)&&i0(`The id for field `+Z(t.name)+` is used twice`,t.line,t.column),t.value<=0&&i0(`The id for field `+Z(t.name)+` must be positive`,t.line,t.column),a.push(t.value)}}let r={},i=e=>{let t=n[e];if(t&&t.kind===`STRUCT`&&(r[e]===1&&i0(`Recursive nesting of `+Z(e)+` is not allowed`,t.line,t.column),r[e]!==2&&t)){r[e]=1;let n=t.fields;for(let e=0;e<n.length;e++){let t=n[e];t.isArray||i(t.type)}r[e]=2}return!0};for(let t=0;t<e.definitions.length;t++)i(e.definitions[t].name)}function B0(e){let t=R0(L0(e));return z0(t),t}function V0(e){for(let t of e.definitions)H0(t),t.kind===`ENUM`&&U0(t)}function H0(e){let t=/* @__PURE__ */ new Set;for(let n of e.fields)t.has(n.name)&&i0(`The field ${Z(n.name)} is defined twice in ${Z(e.name)}`,n.line,n.column),t.add(n.name)}function U0(e){let t=/* @__PURE__ */ new Set;for(let n of e.fields)t.has(n.value)&&i0(`The enum value ${n.value} is used twice in ${Z(e.name)}`,n.line,n.column),t.add(n.value)}const W0=B0(`enum MessageType {
  JOIN_START = 0;
  NODE_CHANGES = 1;
  USER_CHANGES = 2;
  JOIN_END = 3;
  SIGNAL = 4;
  STYLE = 5;
  STYLE_SET = 6;
  JOIN_START_SKIP_RELOAD = 7;
  NOTIFY_SHOULD_UPGRADE = 8;
  UPGRADE_DONE = 9;
  UPGRADE_REFRESH = 10;
  SCENE_GRAPH_QUERY = 11;
  SCENE_GRAPH_REPLY = 12;
  DIFF = 13;
  CLIENT_BROADCAST = 14;
  JOIN_START_JOURNALED = 15;
  STREAM_START = 16;
  STREAM_END = 17;
  INTERACTIVE_SLIDE_CHANGE = 18;
  RECONNECT_SCENE_GRAPH_QUERY = 19;
  RECONNECT_SCENE_GRAPH_REPLY = 20;
  JOIN_END_INCREMENTAL_RECONNECT = 21;
  NODE_STATUS_CHANGE = 22;
  CLIENT_RENDERED = 23;
  BUZZ_APPROVAL_CHANGE = 24;
}

enum Axis {
  X = 0;
  Y = 1;
}

enum Access {
  READ_ONLY = 0;
  READ_WRITE = 1;
}

enum NodePhase {
  CREATED = 0;
  REMOVED = 1;
}

enum WindingRule {
  NONZERO = 0;
  ODD = 1;
}

enum NodeType {
  NONE = 0;
  DOCUMENT = 1;
  CANVAS = 2;
  GROUP = 3;
  FRAME = 4;
  BOOLEAN_OPERATION = 5;
  VECTOR = 6;
  STAR = 7;
  LINE = 8;
  ELLIPSE = 9;
  RECTANGLE = 10;
  REGULAR_POLYGON = 11;
  ROUNDED_RECTANGLE = 12;
  TEXT = 13;
  SLICE = 14;
  SYMBOL = 15;
  INSTANCE = 16;
  STICKY = 17;
  SHAPE_WITH_TEXT = 18;
  CONNECTOR = 19;
  CODE_BLOCK = 20;
  WIDGET = 21;
  STAMP = 22;
  MEDIA = 23;
  HIGHLIGHT = 24;
  SECTION = 25;
  SECTION_OVERLAY = 26;
  WASHI_TAPE = 27;
  VARIABLE = 28;
  TABLE = 29;
  TABLE_CELL = 30;
  VARIABLE_SET = 31;
  SLIDE = 32;
  ASSISTED_LAYOUT = 33;
  INTERACTIVE_SLIDE_ELEMENT = 34;
  VARIABLE_OVERRIDE = 35;
  MODULE = 36;
  SLIDE_GRID = 37;
  SLIDE_ROW = 38;
  RESPONSIVE_SET = 39;
  CODE_COMPONENT = 40;
  TEXT_PATH = 41;
  CODE_INSTANCE = 42;
  CODE_LIBRARY = 43;
  CODE_FILE = 44;
  CODE_LAYER = 45;
  BRUSH = 46;
  MANAGED_STRING = 47;
  TRANSFORM = 48;
  CMS_RICH_TEXT = 49;
  REPEATER = 50;
  JSX = 51;
  EMBEDDED_PROTOTYPE = 52;
  REACT_FIBER = 53;
  RESPONSIVE_NODE_SET = 54;
  WEBPAGE = 55;
  KEYFRAME = 56;
  KEYFRAME_TRACK = 57;
  ANIMATION_PRESET_INSTANCE = 58;
  CODE_EMBED = 59;
  BINARY_FILE = 60;
  SPEC_BLOCK = 61;
  TOOL_INSTANCE = 62;
  CUSTOM_EFFECT_INSTANCE = 63;
  NATIVE_CODE_LAYER_INSTANCE = 64;
}

enum ShapeWithTextType {
  SQUARE = 0;
  ELLIPSE = 1;
  DIAMOND = 2;
  TRIANGLE_UP = 3;
  TRIANGLE_DOWN = 4;
  ROUNDED_RECTANGLE = 5;
  PARALLELOGRAM_RIGHT = 6;
  PARALLELOGRAM_LEFT = 7;
  ENG_DATABASE = 8;
  ENG_QUEUE = 9;
  ENG_FILE = 10;
  ENG_FOLDER = 11;
  TRAPEZOID = 12;
  PREDEFINED_PROCESS = 13;
  SHIELD = 14;
  DOCUMENT_SINGLE = 15;
  DOCUMENT_MULTIPLE = 16;
  MANUAL_INPUT = 17;
  HEXAGON = 18;
  CHEVRON = 19;
  PENTAGON = 20;
  OCTAGON = 21;
  STAR = 22;
  PLUS = 23;
  ARROW_LEFT = 24;
  ARROW_RIGHT = 25;
  SUMMING_JUNCTION = 26;
  OR = 27;
  SPEECH_BUBBLE = 28;
  INTERNAL_STORAGE = 29;
}

enum BlendMode {
  PASS_THROUGH = 0;
  NORMAL = 1;
  DARKEN = 2;
  MULTIPLY = 3;
  LINEAR_BURN = 4;
  COLOR_BURN = 5;
  LIGHTEN = 6;
  SCREEN = 7;
  LINEAR_DODGE = 8;
  COLOR_DODGE = 9;
  OVERLAY = 10;
  SOFT_LIGHT = 11;
  HARD_LIGHT = 12;
  DIFFERENCE = 13;
  EXCLUSION = 14;
  HUE = 15;
  SATURATION = 16;
  COLOR = 17;
  LUMINOSITY = 18;
}

enum PaintType {
  SOLID = 0;
  GRADIENT_LINEAR = 1;
  GRADIENT_RADIAL = 2;
  GRADIENT_ANGULAR = 3;
  GRADIENT_DIAMOND = 4;
  IMAGE = 5;
  EMOJI = 6;
  VIDEO = 7;
  PATTERN = 8;
  NOISE = 9;
  CUSTOM = 10;
}

enum ImageScaleMode {
  STRETCH = 0;
  FIT = 1;
  FILL = 2;
  TILE = 3;
}

enum EffectType {
  INNER_SHADOW = 0;
  DROP_SHADOW = 1;
  FOREGROUND_BLUR = 2;
  BACKGROUND_BLUR = 3;
  REPEAT = 4;
  SYMMETRY = 5;
  GRAIN = 6;
  NOISE = 7;
  GLASS = 8;
  CUSTOM = 9;
}

enum TextCase {
  ORIGINAL = 0;
  UPPER = 1;
  LOWER = 2;
  TITLE = 3;
  SMALL_CAPS = 4;
  SMALL_CAPS_FORCED = 5;
}

enum TextDecoration {
  NONE = 0;
  UNDERLINE = 1;
  STRIKETHROUGH = 2;
}

enum TextDecorationStyle {
  SOLID = 0;
  DOTTED = 1;
  WAVY = 2;
}

enum LeadingTrim {
  NONE = 0;
  CAP_HEIGHT = 1;
}

enum NumberUnits {
  RAW = 0;
  PIXELS = 1;
  PERCENT = 2;
}

enum ConstraintType {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  STRETCH = 3;
  SCALE = 4;
  FIXED_MIN = 5;
  FIXED_MAX = 6;
}

enum StrokeAlign {
  CENTER = 0;
  INSIDE = 1;
  OUTSIDE = 2;
  OFFSET = 3;
}

enum StrokeCap {
  NONE = 0;
  ROUND = 1;
  SQUARE = 2;
  ARROW_LINES = 3;
  ARROW_EQUILATERAL = 4;
  DIAMOND_FILLED = 5;
  TRIANGLE_FILLED = 6;
  HIGHLIGHT = 7;
  WASHI_TAPE_1 = 8;
  WASHI_TAPE_2 = 9;
  WASHI_TAPE_3 = 10;
  WASHI_TAPE_4 = 11;
  WASHI_TAPE_5 = 12;
  WASHI_TAPE_6 = 13;
  CIRCLE_FILLED = 14;
  ERD_ZERO_OR_ONE = 15;
  ERD_EXACTLY_ONE = 16;
  ERD_ZERO_OR_MORE = 17;
  ERD_ONE_OR_MORE = 18;
  ERD_ONE = 19;
  ERD_MANY = 20;
}

enum StrokeJoin {
  MITER = 0;
  BEVEL = 1;
  ROUND = 2;
}

enum BooleanOperation {
  UNION = 0;
  INTERSECT = 1;
  SUBTRACT = 2;
  XOR = 3;
}

enum TextAlignHorizontal {
  LEFT = 0;
  CENTER = 1;
  RIGHT = 2;
  JUSTIFIED = 3;
}

enum TextAlignVertical {
  TOP = 0;
  CENTER = 1;
  BOTTOM = 2;
}

enum MouseCursor {
  DEFAULT = 0;
  CROSSHAIR = 1;
  EYEDROPPER = 2;
  HAND = 3;
  PAINT_BUCKET = 4;
  PEN = 5;
  PENCIL = 6;
  MARKER = 7;
  ERASER = 8;
  HIGHLIGHTER = 9;
  LASSO = 10;
}

enum VectorMirror {
  NONE = 0;
  ANGLE = 1;
  ANGLE_AND_LENGTH = 2;
}

enum DashMode {
  CLIP = 0;
  STRETCH = 1;
}

enum ImageType {
  PNG = 0;
  JPEG = 1;
  SVG = 2;
  PDF = 3;
  MP4 = 4;
  GIF = 5;
}

enum ExportConstraintType {
  CONTENT_SCALE = 0;
  CONTENT_WIDTH = 1;
  CONTENT_HEIGHT = 2;
}

enum LayoutGridType {
  MIN = 0;
  CENTER = 1;
  STRETCH = 2;
  MAX = 3;
}

enum LayoutGridPattern {
  STRIPES = 0;
  GRID = 1;
}

enum TextAutoResize {
  NONE = 0;
  WIDTH_AND_HEIGHT = 1;
  HEIGHT = 2;
}

enum TextTruncation {
  DISABLED = 0;
  ENDING = 1;
}

enum StyleSetType {
  PERSONAL = 0;
  TEAM = 1;
  CUSTOM = 2;
  FREQUENCY = 3;
  TEMPORARY = 4;
}

enum StyleSetContentType {
  SOLID = 0;
  GRADIENT = 1;
  IMAGE = 2;
}

enum StackMode {
  NONE = 0;
  HORIZONTAL = 1;
  VERTICAL = 2;
  GRID = 3;
}

enum StackAlign {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  BASELINE = 3;
}

enum StackCounterAlign {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  STRETCH = 3;
  AUTO = 4;
  BASELINE = 5;
}

enum StackJustify {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  SPACE_EVENLY = 3;
  SPACE_BETWEEN = 4;
}

enum GridChildAlign {
  AUTO = 0;
  MIN = 1;
  CENTER = 2;
  MAX = 3;
}

enum GridAutoTracks {
  NONE = 0;
  ROWS = 1;
}

enum StackSize {
  FIXED = 0;
  RESIZE_TO_FIT = 1;
  RESIZE_TO_FIT_WITH_IMPLICIT_SIZE = 2;
}

enum StackPositioning {
  AUTO = 0;
  ABSOLUTE = 1;
}

enum StackWrap {
  NO_WRAP = 0;
  WRAP = 1;
}

enum StackCounterAlignContent {
  AUTO = 0;
  SPACE_BETWEEN = 1;
}

enum ConnectionType {
  NONE = 0;
  INTERNAL_NODE = 1;
  URL = 2;
  BACK = 3;
  CLOSE = 4;
  SET_VARIABLE = 5;
  UPDATE_MEDIA_RUNTIME = 6;
  CONDITIONAL = 7;
  SET_VARIABLE_MODE = 8;
  OBJECT_ANIMATION = 9;
  UPDATE_ANIMATION_TIMELINE_STATE = 10;
}

enum InteractionType {
  ON_CLICK = 0;
  AFTER_TIMEOUT = 1;
  MOUSE_IN = 2;
  MOUSE_OUT = 3;
  ON_HOVER = 4;
  MOUSE_DOWN = 5;
  MOUSE_UP = 6;
  ON_PRESS = 7;
  NONE = 8;
  DRAG = 9;
  ON_KEY_DOWN = 10;
  ON_VOICE = 11;
  ON_MEDIA_HIT = 12;
  ON_MEDIA_END = 13;
  MOUSE_ENTER = 14;
  MOUSE_LEAVE = 15;
}

enum TransitionType {
  INSTANT_TRANSITION = 0;
  DISSOLVE = 1;
  FADE = 2;
  SLIDE_FROM_LEFT = 3;
  SLIDE_FROM_RIGHT = 4;
  SLIDE_FROM_TOP = 5;
  SLIDE_FROM_BOTTOM = 6;
  PUSH_FROM_LEFT = 7;
  PUSH_FROM_RIGHT = 8;
  PUSH_FROM_TOP = 9;
  PUSH_FROM_BOTTOM = 10;
  MOVE_FROM_LEFT = 11;
  MOVE_FROM_RIGHT = 12;
  MOVE_FROM_TOP = 13;
  MOVE_FROM_BOTTOM = 14;
  SLIDE_OUT_TO_LEFT = 15;
  SLIDE_OUT_TO_RIGHT = 16;
  SLIDE_OUT_TO_TOP = 17;
  SLIDE_OUT_TO_BOTTOM = 18;
  MOVE_OUT_TO_LEFT = 19;
  MOVE_OUT_TO_RIGHT = 20;
  MOVE_OUT_TO_TOP = 21;
  MOVE_OUT_TO_BOTTOM = 22;
  MAGIC_MOVE = 23;
  SMART_ANIMATE = 24;
  SCROLL_ANIMATE = 25;
}

enum EasingType {
  IN_CUBIC = 0;
  OUT_CUBIC = 1;
  INOUT_CUBIC = 2;
  LINEAR = 3;
  IN_BACK_CUBIC = 4;
  OUT_BACK_CUBIC = 5;
  INOUT_BACK_CUBIC = 6;
  CUSTOM_CUBIC = 7;
  SPRING = 8;
  GENTLE_SPRING = 9;
  CUSTOM_SPRING = 10;
  SPRING_PRESET_ONE = 11;
  SPRING_PRESET_TWO = 12;
  SPRING_PRESET_THREE = 13;
  HOLD = 14;
}

enum ScrollDirection {
  NONE = 0;
  HORIZONTAL = 1;
  VERTICAL = 2;
  BOTH = 3;
}

enum ScrollContractedState {
  EXPANDED = 0;
  CONTRACTED = 1;
}

struct GUID {
  uint sessionID;
  uint localID;
}

struct Color {
  float r;
  float g;
  float b;
  float a;
}

struct Vector {
  float x;
  float y;
}

struct Rect {
  float x;
  float y;
  float w;
  float h;
}

struct ColorStop {
  Color color;
  float position;
}

message ColorStopVar {
  Color color = 1;
  VariableData colorVar = 2;
  float position = 3;
}

struct Matrix {
  float m00;
  float m01;
  float m02;
  float m10;
  float m11;
  float m12;
}

struct ParentIndex {
  GUID guid;
  string position;
}

struct Number {
  float value;
  NumberUnits units;
}

struct FontName {
  string family;
  string style;
  string postscript;
}

enum FontVariantNumericFigure {
  NORMAL = 0;
  LINING = 1;
  OLDSTYLE = 2;
}

enum FontVariantNumericSpacing {
  NORMAL = 0;
  PROPORTIONAL = 1;
  TABULAR = 2;
}

enum FontVariantNumericFraction {
  NORMAL = 0;
  DIAGONAL = 1;
  STACKED = 2;
}

enum FontVariantCaps {
  NORMAL = 0;
  SMALL = 1;
  ALL_SMALL = 2;
  PETITE = 3;
  ALL_PETITE = 4;
  UNICASE = 5;
  TITLING = 6;
}

enum FontVariantPosition {
  NORMAL = 0;
  SUB = 1;
  SUPER = 2;
}

enum FontStyle {
  NORMAL = 0;
  ITALIC = 1;
}

enum SemanticWeight {
  NORMAL = 0;
  BOLD = 1;
}

enum SemanticItalic {
  NORMAL = 0;
  ITALIC = 1;
}

enum CodeSnapshotState {
  INITIAL = 0;
  SNAPSHOTTING = 1;
  OK = 2;
  SNAPSHOT_ERROR = 3;
  LLM_IN_PROGRESS = 4;
}

enum SnapshotCaptureMode {
  FULL = 0;
  PARTIAL = 1;
}

message CodeSourceInfo {
  string originReferenceId = 1;
  GUID originNodeId = 2;
  GUID linkedSnapshotId = 3;
  SnapshotCaptureMode captureMode = 4;
  string sourceBlobRef = 5;
  string sourceElementId = 6;
}

enum CodeObjectType {
  WEB_LAYER = 0;
  WEB_INTERACTION = 1;
  NATIVE_LAYER = 2;
  ANIMATION_PRESET = 3;
  TOOL = 4;
  CUSTOM_EFFECT = 5;
  PLUGIN = 6;
  WEB_LAYER_GENERIC = 7;
  CUSTOM_FILL = 8;
}

message CustomToolArtifactRef {
  string customToolId = 1;
  string customToolVersion = 2;
  string publishedCustomToolId = 3;
  string publishedCustomToolVersionId = 4;
}

enum LockMode {
  NONE = 0;
  ALL = 1;
  BACKGROUND_ONLY = 2;
}

enum OpenTypeFeature {
  PCAP = 0;
  C2PC = 1;
  CASE = 2;
  CPSP = 3;
  TITL = 4;
  UNIC = 5;
  ZERO = 6;
  SINF = 7;
  ORDN = 8;
  AFRC = 9;
  DNOM = 10;
  NUMR = 11;
  LIGA = 12;
  CLIG = 13;
  DLIG = 14;
  HLIG = 15;
  RLIG = 16;
  AALT = 17;
  CALT = 18;
  RCLT = 19;
  SALT = 20;
  RVRN = 21;
  VERT = 22;
  SWSH = 23;
  CSWH = 24;
  NALT = 25;
  CCMP = 26;
  STCH = 27;
  HIST = 28;
  SIZE = 29;
  ORNM = 30;
  ITAL = 31;
  RAND = 32;
  DTLS = 33;
  FLAC = 34;
  MGRK = 35;
  SSTY = 36;
  KERN = 37;
  FWID = 38;
  HWID = 39;
  HALT = 40;
  TWID = 41;
  QWID = 42;
  PWID = 43;
  JUST = 44;
  LFBD = 45;
  OPBD = 46;
  RTBD = 47;
  PALT = 48;
  PKNA = 49;
  LTRA = 50;
  LTRM = 51;
  RTLA = 52;
  RTLM = 53;
  ABRV = 54;
  ABVM = 55;
  ABVS = 56;
  VALT = 57;
  VHAL = 58;
  BLWF = 59;
  BLWM = 60;
  BLWS = 61;
  AKHN = 62;
  CJCT = 63;
  CFAR = 64;
  CPCT = 65;
  CURS = 66;
  DIST = 67;
  EXPT = 68;
  FALT = 69;
  FINA = 70;
  FIN2 = 71;
  FIN3 = 72;
  HALF = 73;
  HALN = 74;
  HKNA = 75;
  HNGL = 76;
  HOJO = 77;
  INIT = 78;
  ISOL = 79;
  JP78 = 80;
  JP83 = 81;
  JP90 = 82;
  JP04 = 83;
  LJMO = 84;
  LOCL = 85;
  MARK = 86;
  MEDI = 87;
  MED2 = 88;
  MKMK = 89;
  NLCK = 90;
  NUKT = 91;
  PREF = 92;
  PRES = 93;
  VPAL = 94;
  PSTF = 95;
  PSTS = 96;
  RKRF = 97;
  RPHF = 98;
  RUBY = 99;
  SMPL = 100;
  TJMO = 101;
  TNAM = 102;
  TRAD = 103;
  VATU = 104;
  VJMO = 105;
  VKNA = 106;
  VKRN = 107;
  VRTR = 108;
  VRT2 = 109;
  SS01 = 110;
  SS02 = 111;
  SS03 = 112;
  SS04 = 113;
  SS05 = 114;
  SS06 = 115;
  SS07 = 116;
  SS08 = 117;
  SS09 = 118;
  SS10 = 119;
  SS11 = 120;
  SS12 = 121;
  SS13 = 122;
  SS14 = 123;
  SS15 = 124;
  SS16 = 125;
  SS17 = 126;
  SS18 = 127;
  SS19 = 128;
  SS20 = 129;
  CV01 = 130;
  CV02 = 131;
  CV03 = 132;
  CV04 = 133;
  CV05 = 134;
  CV06 = 135;
  CV07 = 136;
  CV08 = 137;
  CV09 = 138;
  CV10 = 139;
  CV11 = 140;
  CV12 = 141;
  CV13 = 142;
  CV14 = 143;
  CV15 = 144;
  CV16 = 145;
  CV17 = 146;
  CV18 = 147;
  CV19 = 148;
  CV20 = 149;
  CV21 = 150;
  CV22 = 151;
  CV23 = 152;
  CV24 = 153;
  CV25 = 154;
  CV26 = 155;
  CV27 = 156;
  CV28 = 157;
  CV29 = 158;
  CV30 = 159;
  CV31 = 160;
  CV32 = 161;
  CV33 = 162;
  CV34 = 163;
  CV35 = 164;
  CV36 = 165;
  CV37 = 166;
  CV38 = 167;
  CV39 = 168;
  CV40 = 169;
  CV41 = 170;
  CV42 = 171;
  CV43 = 172;
  CV44 = 173;
  CV45 = 174;
  CV46 = 175;
  CV47 = 176;
  CV48 = 177;
  CV49 = 178;
  CV50 = 179;
  CV51 = 180;
  CV52 = 181;
  CV53 = 182;
  CV54 = 183;
  CV55 = 184;
  CV56 = 185;
  CV57 = 186;
  CV58 = 187;
  CV59 = 188;
  CV60 = 189;
  CV61 = 190;
  CV62 = 191;
  CV63 = 192;
  CV64 = 193;
  CV65 = 194;
  CV66 = 195;
  CV67 = 196;
  CV68 = 197;
  CV69 = 198;
  CV70 = 199;
  CV71 = 200;
  CV72 = 201;
  CV73 = 202;
  CV74 = 203;
  CV75 = 204;
  CV76 = 205;
  CV77 = 206;
  CV78 = 207;
  CV79 = 208;
  CV80 = 209;
  CV81 = 210;
  CV82 = 211;
  CV83 = 212;
  CV84 = 213;
  CV85 = 214;
  CV86 = 215;
  CV87 = 216;
  CV88 = 217;
  CV89 = 218;
  CV90 = 219;
  CV91 = 220;
  CV92 = 221;
  CV93 = 222;
  CV94 = 223;
  CV95 = 224;
  CV96 = 225;
  CV97 = 226;
  CV98 = 227;
  CV99 = 228;
}

struct ExportConstraint {
  ExportConstraintType type;
  float value;
}

struct GUIDMapping {
  GUID from;
  GUID to;
}

struct Blob {
  byte[] bytes;
}

message Image {
  byte[] hash = 1;
  string name = 2;
  uint dataBlob = 3;
}

message Video {
  byte[] hash = 1;
  string s3Url = 2;
}

message PasteSource {
  string srcFile = 1;
  GUID srcNode = 2;
}

struct FilterColorAdjust {
  float tint;
  float shadows;
  float highlights;
  float detail;
  float exposure;
  float vignette;
  float temperature;
  float vibrance;
}

message PaintFilterMessage {
  float tint = 1;
  float shadows = 2;
  float highlights = 3;
  float detail = 4;
  float exposure = 5;
  float vignette = 6;
  float temperature = 7;
  float vibrance = 8;
  float contrast = 9;
  float brightness = 10;
}

message Paint {
  PaintType type = 1;
  Color color = 2;
  float opacity = 3;
  bool visible = 4;
  BlendMode blendMode = 5;
  ColorStop[] stops = 6;
  Matrix transform = 7;
  Image image = 8;
  Image imageThumbnail = 9;
  Image animatedImage = 16;
  uint animationFrame = 17;
  ImageScaleMode imageScaleMode = 10;
  bool imageShouldColorManage = 22;
  float rotation = 11;
  float scale = 12;
  FilterColorAdjust filterColorAdjust = 13;
  PaintFilterMessage paintFilter = 14;
  uint[] emojiCodePoints = 15;
  Video video = 18;
  uint originalImageWidth = 19;
  uint originalImageHeight = 20;
  VariableData opacityVar = 38;
  VariableData colorVar = 21;
  VariableData imageVar = 31;
  ColorStopVar[] stopsVar = 23;
  string thumbHashBase64 = 24;
  byte[] thumbHash = 25;
  GUID sourceNodeId = 26;
  float spacing = 27;
  Vector patternSpacing = 37;
  PatternTileType patternTileType = 28;
  PatternAlignment verticalAlignment = 29;
  PatternAlignment horizontalAlignment = 30;
  GUID id = 32;
  string altText = 33;
  NoiseType noiseType = 34;
  float density = 35;
  Vector noiseSize = 36;
  CodeComponentId customEffectId = 39;
  ComponentPropAssignment[] componentPropAssignments = 40;
}

enum NoiseType {
  MULTITONE = 0;
  MONOTONE = 1;
  DUOTONE = 2;
}

enum PatternTileType {
  RECTANGULAR = 0;
  HORIZONTAL_HEXAGONAL = 1;
  VERTICAL_HEXAGONAL = 2;
}

enum PatternAlignment {
  START = 0;
  CENTER = 1;
  END = 2;
}

message FontMetaData {
  FontName key = 1;
  float fontLineHeight = 2;
  byte[] fontDigest = 3;
  FontStyle fontStyle = 4;
  int fontWeight = 5;
}

message FontVariation {
  uint axisTag = 1;
  string axisName = 2;
  float value = 3;
}

message TextData {
  string characters = 1;
  uint[] characterStyleIDs = 2;
  NodeChange[] styleOverrideTable = 3;
  TextLineData[] lines = 12;
  uint layoutVersion = 8;
  FontName[] fallbackFonts = 10;
  float minContentHeight = 17;
  Vector layoutSize = 4;
  Baseline[] baselines = 5;
  Glyph[] glyphs = 6;
  Decoration[] decorations = 7;
  Blockquote[] blockquotes = 16;
  FontMetaData[] fontMetaData = 9;
  HyperlinkBox[] hyperlinkBoxes = 11;
  int truncationStartIndex = 13;
  float truncatedHeight = 14;
  float[] logicalIndexToCharacterOffsetMap = 15;
  MentionBox[] mentionBoxes = 18;
  DerivedTextLineData[] derivedLines = 19;
}

message DerivedTextData {
  Vector layoutSize = 1;
  Baseline[] baselines = 2;
  Glyph[] glyphs = 3;
  Decoration[] decorations = 4;
  Blockquote[] blockquotes = 5;
  FontMetaData[] fontMetaData = 6;
  HyperlinkBox[] hyperlinkBoxes = 7;
  int truncationStartIndex = 8;
  float truncatedHeight = 9;
  float[] logicalIndexToCharacterOffsetMap = 10;
  MentionBox[] mentionBoxes = 11;
  DerivedTextLineData[] derivedLines = 12;
}

message HyperlinkBox {
  Rect bounds = 1;
  string url = 2;
  GUID guid = 3;
  CMSItemPageTarget cmsTarget = 5;
  bool openInNewTab = 6;
  int hyperlinkID = 4;
}

message MentionBox {
  Rect bounds = 1;
  uint startIndex = 2;
  uint endIndex = 3;
  bool isValid = 4;
  uint mentionKey = 5;
}

message Baseline {
  Vector position = 1;
  float width = 2;
  float lineY = 3;
  float lineHeight = 4;
  float lineAscent = 7;
  float ignoreLeadingTrim = 8;
  uint firstCharacter = 5;
  uint endCharacter = 6;
}

message Glyph {
  uint commandsBlob = 1;
  Vector position = 2;
  uint styleID = 3;
  float fontSize = 4;
  uint firstCharacter = 5;
  float advance = 6;
  uint[] emojiCodePoints = 7;
  EmojiImageSet emojiImageSet = 8;
  float rotation = 9;
}

message Decoration {
  Rect[] rects = 1;
  uint styleID = 2;
}

message Blockquote {
  Rect verticalBar = 1;
  Rect quoteMarkBounds = 2;
  uint styleID = 3;
}

message VectorData {
  uint vectorNetworkBlob = 1;
  Vector normalizedSize = 2;
  NodeChange[] styleOverrideTable = 3;
}

message TextPathStart {
  float tValue = 1;
  bool forward = 2;
}

message GUIDPath {
  GUID[] guids = 1;
}

message SymbolData {
  GUID symbolID = 1;
  NodeChange[] symbolOverrides = 2;
  float uniformScaleFactor = 3;
}

message GUIDPathMapping {
  GUID id = 1;
  GUIDPath path = 2;
}

message DerivedBreakpointData {
  NodeChange[] overrides = 1;
}

message NodeGenerationData {
  NodeChange[] overrides = 1;
  bool useFineGrainedSyncing = 2;
  NodeChange[] diffOnlyRemovals = 3;
}

message DerivedImmutableFrameData {
  NodeChange[] overrides = 1;
  uint version = 2;
}

message JsxData {
  NodeChange[] overrides = 1;
}

message DerivedJsxData {
  NodeChange[] overrides = 1;
}

message AssetIdMap {
  AssetIdEntry[] entries = 1;
}

message AssetIdEntry {
  string assetKey = 1;
  AssetId assetId = 2;
}

message AssetRef {
  string key = 1;
  string version = 2;
}

message AssetId {
  GUID guid = 1;
  AssetRef assetRef = 2;
  StateGroupId stateGroupId = 3;
  StyleId styleId = 4;
  SymbolId symbolId = 5;
  VariableID variableId = 6;
  VariableSetID variableSetId = 7;
}

message StateGroupId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message StyleId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message SymbolId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message VariableID {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message VariableOverrideId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message VariableSetID {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ModuleId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ResponsiveSetId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message WebpageId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ThemeID {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CodeLibraryId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CodeFileId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CodeComponentId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CanvasNodeId {
  GUID guid = 1;
  SymbolId symbolId = 2;
  StateGroupId stateGroupId = 3;
}

struct IndexRange {
  uint startIndex;
  uint endIndexExclusive;
}

struct CollaborativeTextOpID {
  uint sessionID;
  uint counterID;
}

enum CollaborativeTextOpType {
  INSERT = 0;
  DELETE = 1;
}

message CollaborativeTextStrippedOpRunWithIDs {
  CollaborativeTextOpID firstId = 1;
  uint runLength = 2;
  CollaborativeTextOpID[] parentIds = 3;
  CollaborativeTextOpID[] rebasedOnOpIds = 4;
}

message CollaborativeTextStrippedOpRunWithLoc {
  CollaborativeTextOpType type = 1;
  IndexRange range = 2;
  bool rangeShouldBeIteratedInReverse = 3;
  IndexRange contentBytesInBuffer = 4;
  IndexRange rebasedRange = 5;
}

message CollaborativeTextOpRun {
  CollaborativeTextOpID id = 1;
  CollaborativeTextOpID[] parentIds = 2;
  CollaborativeTextOpType type = 3;
  IndexRange range = 4;
  bool rangeShouldBeIteratedInReverse = 5;
  string content = 6;
  CollaborativeTextOpID[] rebasedOnOpIds = 7;
  IndexRange rebasedRange = 8;
}

message CollaborativePlainText {
  CollaborativeTextStrippedOpRunWithIDs[] historyOpsWithIds = 1;
  CollaborativeTextStrippedOpRunWithLoc[] historyOpsWithLoc = 2;
  byte[] historyStringContentBuffer = 3;
  CollaborativeTextOpRun[] changesToAppend = 4;
}

message CollaborativeTextSelection {
  GUID node = 1;
  uint field = 2;
  IndexRange selectedRange = 3;
  bool caretAtFront = 4;
  CollaborativeTextOpID[] textVersion = 5;
}

message ResponsiveTextStyleVariant {
  float minWidth = 1;
  NodeChange fields = 2;
  VariableData variableFontSize = 3;
  VariableData variableLineHeight = 4;
  VariableData variableLetterSpacing = 5;
  VariableData variableParagraphSpacing = 6;
  string name = 7;
}

enum FlappType {
  POLL = 0;
  EMBED = 1;
  FACEPILE = 2;
  ALIGNMENT = 3;
  YOUTUBE = 4;
}

message SlideThemeProps {
  string themeVersion = 1;
  VariableSetID variableSetId = 2;
  StyleId[] textStyleIds = 3;
  bool isTextColorManuallySelected = 4;
  bool isBorderColorManuallySelected = 5;
  AssetRef subscribedThemeRef = 6;
  uint schemaVersion = 7;
  bool isGeneratedFromDesign = 8;
}

message SlideThemeMap {
  SlideThemeMapEntry[] entries = 1;
}

message SlideThemeMapEntry {
  ThemeID themeId = 1;
  SlideThemeProps themeProps = 2;
}

message SharedSymbolReference {
  string fileKey = 1;
  GUID symbolID = 2;
  string versionHash = 3;
  GUIDPathMapping[] guidPathMappings = 4;
  byte[] bytes = 5;
  GUIDMapping[] libraryGUIDToSubscribingGUID = 6;
  string componentKey = 7;
  GUIDPathMapping[] unflatteningMappings = 8;
  bool isUnflattened = 9;
}

message SharedComponentMasterData {
  string componentKey = 1;
  GUIDPathMapping[] publishingGUIDPathToTeamLibraryGUID = 2;
  bool isUnflattened = 3;
}

message InstanceOverrideStash {
  GUIDPath overridePathOfSwappedInstance = 1;
  string componentKey = 2;
  NodeChange[] overrides = 3;
}

message InstanceOverrideStashV2 {
  GUIDPath overridePathOfSwappedInstance = 1;
  GUID localSymbolID = 2;
  NodeChange[] overrides = 3;
}

message ImportedCodeFileEntry {
  CodeFileId codeFileId = 1;
}

message ImportedCodeFiles {
  ImportedCodeFileEntry[] entries = 1;
}

enum BlurOpType {
  NORMAL = 0;
  PROGRESSIVE = 1;
}

enum RepeatType {
  LINEAR = 0;
  RADIAL = 1;
}

enum UnitType {
  PIXELS = 0;
  RELATIVE = 1;
}

enum RepeatOrder {
  FORWARD = 0;
  REVERSE = 1;
}

enum EffectAxis {
  X = 0;
  Y = 1;
  X_AND_Y = 2;
}

message Effect {
  EffectType type = 1;
  Vector offset = 3;
  float radius = 4;
  bool visible = 5;
  BlendMode blendMode = 6;
  float spread = 7;
  bool showShadowBehindNode = 8;
  VariableData radiusVar = 9;
  VariableData colorVar = 10;
  VariableData spreadVar = 11;
  VariableData xVar = 12;
  VariableData yVar = 13;
  uint count = 14;
  RepeatType repeatType = 15;
  EffectAxis axis = 16;
  UnitType unitType = 17;
  RepeatOrder order = 18;
  BlurOpType blurOpType = 19;
  Vector startOffset = 20;
  Vector endOffset = 28;
  float startRadius = 21;
  Color color = 2;
  Color secondaryColor = 24;
  Vector noiseSize = 22;
  uint seed = 29;
  bool clipToShape = 23;
  float density = 25;
  NoiseType noiseType = 26;
  float opacity = 27;
  float refractionRadius = 30;
  float specularAngle = 31;
  float specularIntensity = 32;
  float bevelSize = 33;
  float chromaticAberration = 34;
  float reflectionDistance = 35;
  float refractionIntensity = 36;
  VariableData refractionRadiusVar = 37;
  VariableData specularAngleVar = 38;
  VariableData specularIntensityVar = 39;
  VariableData chromaticAberrationVar = 40;
  VariableData splayVar = 41;
  VariableData refractionIntensityVar = 42;
  CodeComponentId customEffectId = 43;
  ComponentPropAssignment[] componentPropAssignments = 44;
  VariableData startRadiusVar = 45;
  VariableData startOffsetXVar = 46;
  VariableData startOffsetYVar = 47;
  VariableData endOffsetXVar = 48;
  VariableData endOffsetYVar = 49;
  VariableData noiseSizeXVar = 50;
  VariableData noiseSizeYVar = 51;
  VariableData densityVar = 52;
  VariableData effectOpacityVar = 53;
  VariableData secondaryColorVar = 54;
  GUID id = 55;
}

enum TransformModifierType {
  REPEAT = 0;
  SYMMETRY = 1;
  SKEW = 2;
}

message TransformModifier {
  TransformModifierType type = 1;
  Vector offset = 2;
  bool visible = 3;
  uint count = 4;
  RepeatType repeatType = 5;
  EffectAxis axis = 6;
  UnitType unitType = 7;
  RepeatOrder order = 8;
  float skewX = 9;
  float skewY = 10;
}

enum TransformSchemaType {
  NONE = 0;
  FIXED_ORDER = 1;
  FREEFORM = 2;
}

struct Matrix4f {
  float m00;
  float m01;
  float m02;
  float m03;
  float m10;
  float m11;
  float m12;
  float m13;
  float m20;
  float m21;
  float m22;
  float m23;
  float m30;
  float m31;
  float m32;
  float m33;
}

message FixedOrderTransform3d {
  float perspective = 1;
  float translateZ = 2;
  float rotateX = 3;
  float rotateY = 4;
  float rotateZ = 5;
}

enum TransformFnType {
  NONE = 0;
  MATRIX_3D = 1;
  PERSPECTIVE = 2;
  TRANSLATE_Z = 3;
  ROTATE_X = 4;
  ROTATE_Y = 5;
  ROTATE_Z = 6;
}

message TransformFnValue {
  Matrix4f matrix3d = 1;
  float perspective = 2;
  float rotateAngle = 3;
  float translateValue = 4;
}

message TransformFn {
  TransformFnType type = 1;
  TransformFnValue value = 2;
}

message TransformSchemaValue {
  FixedOrderTransform3d fixedOrderTransform3d = 1;
  TransformFn[] transformFunctions = 2;
}

message Transform3d {
  TransformSchemaType type = 1;
  TransformSchemaValue value = 2;
  bool backfaceHidden = 3;
}

struct NumberVector2D {
  Number x;
  Number y;
}

message Scene3d {
  float perspective = 1;
  NumberVector2D perspectiveOrigin = 2;
  bool preserve3d = 3;
}

message TransformOrigin {
  Number x = 1;
  Number y = 2;
}

message TransitionInfo {
  TransitionType type = 1;
  float duration = 2;
}

enum PrototypeDeviceType {
  NONE = 0;
  PRESET = 1;
  CUSTOM = 2;
  PRESENTATION = 3;
}

enum DeviceRotation {
  NONE = 0;
  CCW_90 = 1;
}

message PrototypeDevice {
  PrototypeDeviceType type = 1;
  Vector size = 2;
  string presetIdentifier = 3;
  DeviceRotation rotation = 4;
}

enum OverlayPositionType {
  CENTER = 0;
  TOP_LEFT = 1;
  TOP_CENTER = 2;
  TOP_RIGHT = 3;
  BOTTOM_LEFT = 4;
  BOTTOM_CENTER = 5;
  BOTTOM_RIGHT = 6;
  MANUAL = 7;
}

enum OverlayBackgroundInteraction {
  NONE = 0;
  CLOSE_ON_CLICK_OUTSIDE = 1;
}

enum OverlayBackgroundType {
  NONE = 0;
  SOLID_COLOR = 1;
}

message OverlayBackgroundAppearance {
  OverlayBackgroundType backgroundType = 1;
  Color backgroundColor = 2;
}

enum NavigationType {
  NAVIGATE = 0;
  OVERLAY = 1;
  SWAP = 2;
  SWAP_STATE = 3;
  SCROLL_TO = 4;
}

enum ExportColorProfile {
  DOCUMENT = 0;
  SRGB = 1;
  DISPLAY_P3_V4 = 2;
  CMYK = 3;
}

enum ExportBackgroundType {
  SOLID = 0;
  TRANSPARENT = 1;
  GRID = 2;
}

message ExportSettings {
  string suffix = 1;
  ImageType imageType = 2;
  ExportConstraint constraint = 3;
  bool svgDataName = 4;
  ExportSVGIDMode svgIDMode = 5;
  bool svgOutlineText = 6;
  bool contentsOnly = 7;
  bool svgForceStrokeMasks = 8;
  bool useAbsoluteBounds = 9;
  ExportColorProfile colorProfile = 10;
  float quality = 11;
  bool useBicubicSampler = 12;
  int frameRate = 13;
  int loopCount = 14;
  ExportBackgroundType backgroundType = 15;
}

enum ExportSVGIDMode {
  IF_NEEDED = 0;
  ALWAYS = 1;
}

message LayoutGrid {
  LayoutGridType type = 1;
  Axis axis = 2;
  bool visible = 3;
  int numSections = 4;
  float offset = 5;
  float sectionSize = 6;
  float gutterSize = 7;
  Color color = 8;
  LayoutGridPattern pattern = 9;
  VariableData numSectionsVar = 10;
  VariableData offsetVar = 11;
  VariableData sectionSizeVar = 12;
  VariableData gutterSizeVar = 13;
}

message Guide {
  Axis axis = 1;
  float offset = 2;
  GUID guid = 3;
}

message Path {
  WindingRule windingRule = 1;
  uint commandsBlob = 2;
  uint styleID = 3;
}

enum StyleType {
  NONE = 0;
  FILL = 1;
  STROKE = 2;
  TEXT = 3;
  EFFECT = 4;
  EXPORT = 5;
  GRID = 6;
  ANIMATION = 7;
}

enum BrushOrientation {
  FORWARD = 0;
  REVERSE = 1;
}

enum BrushType {
  STRETCH = 0;
  SCATTER = 1;
}

message DynamicStrokeSettings {
  float frequency = 1;
  float wiggle = 2;
  float smoothen = 3;
}

message ScatterStrokeSettings {
  float gap = 1;
  float wiggle = 2;
  float angularJitter = 3;
  float rotation = 4;
  float sizeJitter = 5;
}

message StretchStrokeSettings {
  BrushOrientation orientation = 1;
}

message StrokeData {
  Stroke[] strokes = 1;
  uint version = 2;
}

message Stroke {
  int strokeId = 1;
  float strokeWeight = 2;
  VariableData strokeWeightVar = 3;
  Paint[] strokePaint = 4;
  StyleId styleIdForStrokeFill = 5;
  StrokeAlign strokeAlign = 6;
  StrokeCap strokeCap = 7;
  Number strokeCapSize = 8;
  StrokeJoin strokeJoin = 9;
  float miterLimit = 10;
  float[] dashPattern = 11;
  OptionalVector pathTrim = 12;
  float strokeOffset = 13;
  bool isDeleted = 14;
}

message VariableWidthPoint {
  float position = 1;
  float ascent = 2;
  float descent = 3;
  int segmentId = 4;
}

message SharedStyleReference {
  string styleKey = 1;
  string versionHash = 2;
}

message SharedStyleMasterData {
  string styleKey = 1;
  string sortPosition = 2;
  string fileKey = 3;
}

enum ScrollBehavior {
  SCROLLS = 0;
  FIXED_WHEN_CHILD_OF_SCROLLING_FRAME = 1;
  STICKY_SCROLLS = 2;
}

message ArcData {
  float startingAngle = 1;
  float endingAngle = 2;
  float innerRadius = 3;
}

message SymbolLink {
  string uri = 1;
  string displayName = 2;
  string displayText = 3;
}

message PluginData {
  string pluginID = 1;
  string value = 2;
  string key = 3;
}

message PluginRelaunchData {
  string pluginID = 1;
  string message = 2;
  string command = 3;
  bool isDeleted = 4;
  CodeComponentId customToolId = 5;
}

message MultiplayerFieldVersion {
  uint counter = 1;
  uint sessionID = 2;
}

enum ConnectorMagnet {
  NONE = 0;
  AUTO = 1;
  TOP = 2;
  LEFT = 3;
  BOTTOM = 4;
  RIGHT = 5;
  CENTER = 6;
  AUTO_HORIZONTAL = 7;
  EDGE = 8;
  ABSOLUTE = 9;
}

message ConnectorEndpoint {
  GUID endpointNodeID = 1;
  Vector position = 2;
  ConnectorMagnet magnet = 3;
  Vector relativePosition = 4;
}

message ConnectorControlPoint {
  Vector position = 1;
  Vector axis = 2;
}

enum ConnectorTextSection {
  MIDDLE_TO_START = 0;
  MIDDLE_TO_END = 1;
}

enum ConnectorOffAxisOffset {
  NONE = 0;
  ABOVE = 1;
  BELOW = 2;
}

message ConnectorTextMidpoint {
  ConnectorTextSection section = 1;
  float offset = 2;
  ConnectorOffAxisOffset offAxisOffset = 3;
}

enum ConnectorLineStyle {
  ELBOWED = 0;
  STRAIGHT = 1;
  CURVED = 2;
}

enum ConnectorType {
  MANUAL = 0;
  DIAGRAM = 1;
}

enum AnnotationPropertyType {
  FILL = 0;
  STROKE = 1;
  WIDTH = 2;
  HEIGHT = 3;
  MIN_WIDTH = 4;
  MIN_HEIGHT = 5;
  MAX_WIDTH = 6;
  MAX_HEIGHT = 7;
  STROKE_WIDTH = 8;
  CORNER_RADIUS = 9;
  EFFECT = 10;
  TEXT_STYLE = 11;
  TEXT_ALIGN_HORIZONTAL = 12;
  FONT_FAMILY = 13;
  FONT_SIZE = 14;
  FONT_WEIGHT = 15;
  LINE_HEIGHT = 16;
  LETTER_SPACING = 17;
  STACK_SPACING = 18;
  STACK_PADDING = 19;
  STACK_MODE = 20;
  STACK_ALIGNMENT = 21;
  OPACITY = 22;
  COMPONENT = 23;
  FONT_STYLE = 24;
  GRID_ROW_GAP = 25;
  GRID_COLUMN_GAP = 26;
  GRID_ROW_COUNT = 27;
  GRID_COLUMN_COUNT = 28;
  GRID_ROW_ANCHOR_INDEX = 29;
  GRID_COLUMN_ANCHOR_INDEX = 30;
  GRID_ROW_SPAN = 31;
  GRID_COLUMN_SPAN = 32;
}

message AnnotationProperty {
  AnnotationPropertyType type = 1;
}

enum AnnotationCategoryPreset {
  NONE = 0;
  ACCESSIBILITY = 1;
  BEHAVIOR = 2;
  CONTENT = 3;
  DEVELOPMENT = 4;
  INTERACTION = 5;
}

enum AnnotationCategoryColor {
  YELLOW = 0;
  ORANGE = 1;
  RED = 2;
  PINK = 3;
  VIOLET = 4;
  BLUE = 5;
  TEAL = 6;
  GREEN = 7;
}

message AnnotationCategoryCustom {
  AnnotationCategoryColor color = 1;
  Color customColor = 2;
  string label = 3;
}

message AnnotationCategory {
  GUID id = 1;
  AnnotationCategoryPreset preset = 2;
  AnnotationCategoryCustom custom = 3;
}

message AnnotationCategories {
  uint version = 1;
  AnnotationCategory[] items = 2;
}

message Annotation {
  string label = 1;
  AnnotationProperty[] properties = 2;
  string labelV2 = 3;
  GUID categoryId = 4;
}

enum AnnotationMeasurementNodeSide {
  TOP = 0;
  BOTTOM = 1;
  LEFT = 2;
  RIGHT = 3;
}

message AnnotationMeasurement {
  GUID id = 1;
  GUID fromNode = 2;
  GUID toNode = 3;
  AnnotationMeasurementNodeSide fromNodeSide = 4;
  bool toSameSide = 5;
  float innerOffsetRelative = 6;
  float outerOffsetFixed = 7;
  GUIDPath toNodeStablePath = 8;
  string freeText = 9;
}

message LibraryMoveInfo {
  string oldKey = 1;
  string pasteFileKey = 2;
}

message LibraryMoveHistoryItem {
  GUID sourceNodeId = 1;
  string sourceComponentKey = 2;
}

message DeveloperRelatedLink {
  string nodeId = 1;
  string fileKey = 2;
  string linkName = 3;
  string linkUrl = 4;
}

message WidgetPointer {
  GUID nodeId = 1;
}

message EditInfo {
  string timestampIso8601 = 1;
  string userId = 2;
  uint lastEditedAt = 3;
  uint createdAt = 4;
}

enum EditorType {
  DESIGN = 0;
  WHITEBOARD = 1;
  SLIDES = 2;
  DEV_HANDOFF = 3;
  SITES = 4;
  COOPER = 5;
  ILLUSTRATION = 6;
  FIGMAKE = 7;
  FIGSPEC = 8;
}

enum MaskType {
  ALPHA = 0;
  OUTLINE = 1;
  LUMINANCE = 2;
}

enum ModuleType {
  NONE = 0;
  SINGLE_NODE = 1;
  MULTI_NODE = 2;
}

enum SectionStatus {
  NONE = 0;
  BUILD = 1;
  COMPLETED = 2;
}

message SectionStatusInfo {
  SectionStatus status = 1;
  uint lastUpdateUnixTimestamp = 2;
  string description = 3;
  string userId = 4;
  SectionStatus prevStatus = 5;
}

message BuzzApprovalRequestInfo {
  string requestId = 1;
  string requesterUserId = 2;
  uint requestedAt = 3;
  string[] reviewerUserIds = 4;
  string title = 5;
  string note = 6;
  GUID[] assetsInRequest = 7;
}

message BuzzApprovalRequests {
  BuzzApprovalRequestInfo[] requests = 1;
}

enum BuzzApprovalNodeStatus {
  NONE = 0;
  IN_REVIEW = 1;
  APPROVED = 2;
  CHANGES_REQUESTED = 3;
}

message BuzzApprovalNodeStatusInfo {
  BuzzApprovalNodeStatus currentStatus = 1;
  bool wasPreviouslyApproved = 2;
  uint[] approvalRevokedAtHistory = 3;
}

message CodeEmbedInfo {
  string url = 1;
  string srcUrl = 2;
  string title = 3;
  string thumbnailImageHash = 4;
  bool isPublishedSite = 5;
}

enum VariableTimingDisplayUnit {
  MILLISECONDS = 0;
  SECONDS = 1;
}

message NodeChange {
  GUID guid = 1;
  uint guidTag = 53;
  NodePhase phase = 2;
  uint phaseTag = 54;
  ParentIndex parentIndex = 3;
  uint parentIndexTag = 55;
  NodeType type = 4;
  uint typeTag = 56;
  string name = 5;
  uint nameTag = 57;
  bool isPublishable = 174;
  string description = 318;
  LibraryMoveInfo libraryMoveInfo = 256;
  LibraryMoveHistoryItem[] libraryMoveHistory = 281;
  string key = 319;
  AssetIdMap fileAssetIds = 383;
  uint styleID = 49;
  uint styleIDTag = 101;
  bool isFillStyle = 157;
  bool isStrokeStyle = 161;
  bool isOverrideOverTextStyle = 376;
  StyleType styleType = 163;
  string styleDescription = 191;
  string version = 171;
  string userFacingVersion = 399;
  string sortPosition = 320;
  SharedStyleMasterData ojansSuperSecretNodeField = 345;
  SharedStyleMasterData sevMoonlitLilyData = 348;
  bool isSoftDeletedStyle = 176;
  bool isNonUpdateable = 177;
  SharedStyleMasterData sharedStyleMasterData = 172;
  SharedStyleReference sharedStyleReference = 173;
  GUID inheritFillStyleID = 158;
  GUID inheritStrokeStyleID = 162;
  GUID inheritTextStyleID = 167;
  GUID inheritExportStyleID = 168;
  GUID inheritEffectStyleID = 169;
  GUID inheritGridStyleID = 170;
  GUID inheritFillStyleIDForStroke = 185;
  StyleId styleIdForFill = 332;
  StyleId styleIdForStrokeFill = 333;
  StyleId styleIdForText = 334;
  StyleId styleIdForEffect = 335;
  StyleId styleIdForGrid = 336;
  StyleAnimation[] styleAnimations = 580;
  Paint[] backgroundPaints = 193;
  GUID inheritFillStyleIDForBackground = 194;
  bool isStateGroup = 225;
  StateGroupPropertyValueOrder[] stateGroupPropertyValueOrders = 238;
  PartialPasteAnnotation partialPasteAnnotation = 581;
  SharedSymbolReference sharedSymbolReference = 122;
  bool isSymbolPublishable = 123;
  GUIDPathMapping[] sharedSymbolMappings = 124;
  string sharedSymbolVersion = 126;
  SharedComponentMasterData sharedComponentMasterData = 152;
  string symbolDescription = 144;
  GUIDPathMapping[] unflatteningMappings = 164;
  GUIDPathMapping[] forceUnflatteningMappings = 228;
  string publishFile = 214;
  string sourceLibraryKey = 395;
  GUID publishID = 215;
  string componentKey = 216;
  bool isC2 = 217;
  string publishedVersion = 218;
  string originComponentKey = 252;
  ComponentPropDef[] componentPropDefs = 266;
  ComponentPropRef[] componentPropRefs = 267;
  VariantPropSpec[] variantPropSpecs = 483;
  SymbolData symbolData = 113;
  uint symbolDataTag = 114;
  NodeChange[] derivedSymbolData = 125;
  bool nestedInstanceResizeEnabled = 394;
  GUID overriddenSymbolID = 143;
  ComponentPropAssignment[] componentPropAssignments = 268;
  bool propsAreBubbled = 305;
  InstanceOverrideStash[] overrideStash = 248;
  InstanceOverrideStashV2[] overrideStashV2 = 250;
  GUIDPath guidPath = 111;
  uint guidPathTag = 112;
  int overrideLevel = 321;
  ModuleType moduleType = 382;
  bool isSlot = 463;
  bool isSlotContent = 495;
  float fontSize = 21;
  uint fontSizeTag = 73;
  float paragraphIndent = 22;
  uint paragraphIndentTag = 74;
  float paragraphSpacing = 23;
  uint paragraphSpacingTag = 75;
  TextAlignHorizontal textAlignHorizontal = 32;
  uint textAlignHorizontalTag = 84;
  TextAlignVertical textAlignVertical = 33;
  uint textAlignVerticalTag = 85;
  TextCase textCase = 34;
  uint textCaseTag = 86;
  TextDecoration textDecoration = 35;
  uint textDecorationTag = 87;
  Number lineHeight = 40;
  uint lineHeightTag = 92;
  FontName fontName = 41;
  uint fontNameTag = 93;
  TextData textData = 42;
  uint textDataTag = 94;
  DerivedTextData derivedTextData = 359;
  bool fontVariantCommonLigatures = 127;
  bool fontVariantContextualLigatures = 128;
  bool fontVariantDiscretionaryLigatures = 129;
  bool fontVariantHistoricalLigatures = 130;
  bool fontVariantOrdinal = 131;
  bool fontVariantSlashedZero = 132;
  FontVariantNumericFigure fontVariantNumericFigure = 133;
  FontVariantNumericSpacing fontVariantNumericSpacing = 134;
  FontVariantNumericFraction fontVariantNumericFraction = 135;
  FontVariantCaps fontVariantCaps = 136;
  FontVariantPosition fontVariantPosition = 137;
  Number letterSpacing = 165;
  string fontVersion = 202;
  LeadingTrim leadingTrim = 322;
  bool hangingPunctuation = 337;
  bool hangingList = 339;
  bool fallbackGlyphs = 550;
  int maxLines = 351;
  ResponsiveTextStyleVariant[] responsiveTextStyleVariants = 417;
  SectionStatus sectionStatus = 352;
  SectionStatusInfo sectionStatusInfo = 355;
  uint textUserLayoutVersion = 203;
  uint textExplicitLayoutVersion = 396;
  OpenTypeFeature[] toggledOnOTFeatures = 205;
  OpenTypeFeature[] toggledOffOTFeatures = 206;
  Hyperlink hyperlink = 223;
  Mention mention = 340;
  FontVariation[] fontVariations = 260;
  uint textBidiVersion = 279;
  TextTruncation textTruncation = 280;
  bool hasHadRTLText = 292;
  EmojiImageSet emojiImageSet = 391;
  string slideThumbnailHash = 392;
  bool visible = 6;
  uint visibleTag = 58;
  bool locked = 7;
  uint lockedTag = 59;
  LockMode lockMode = 434;
  float opacity = 8;
  uint opacityTag = 60;
  BlendMode blendMode = 9;
  uint blendModeTag = 61;
  Vector size = 11;
  uint sizeTag = 63;
  Matrix transform = 12;
  uint transformTag = 64;
  float[] dashPattern = 13;
  uint dashPatternTag = 65;
  bool mask = 16;
  uint maskTag = 68;
  Vector rotationOrigin = 424;
  bool maskIsOutline = 18;
  uint maskIsOutlineTag = 70;
  MaskType maskType = 317;
  float backgroundOpacity = 19;
  uint backgroundOpacityTag = 71;
  float cornerRadius = 20;
  uint cornerRadiusTag = 72;
  float strokeWeight = 26;
  uint strokeWeightTag = 78;
  StrokeAlign strokeAlign = 29;
  uint strokeAlignTag = 81;
  StrokeCap strokeCap = 30;
  uint strokeCapTag = 82;
  Number strokeCapSize = 497;
  StrokeJoin strokeJoin = 31;
  uint strokeJoinTag = 83;
  Paint[] fillPaints = 38;
  uint fillPaintsTag = 90;
  Paint[] strokePaints = 39;
  uint strokePaintsTag = 91;
  Effect[] effects = 43;
  uint effectsTag = 95;
  Color backgroundColor = 50;
  uint backgroundColorTag = 102;
  Path[] fillGeometry = 51;
  uint fillGeometryTag = 103;
  Path[] strokeGeometry = 52;
  uint strokeGeometryTag = 104;
  Path[] offsetFillMaskGeometry = 564;
  Paint[] textDecorationFillPaints = 411;
  bool textDecorationSkipInk = 412;
  Number textUnderlineOffset = 413;
  Number textDecorationThickness = 415;
  TextDecorationStyle textDecorationStyle = 416;
  TransformModifier[] transformModifiers = 455;
  Transform3d transform3d = 570;
  StrokeData strokeData = 571;
  Scene3d scene3d = 572;
  TransformOrigin transformOrigin = 587;
  float rectangleTopLeftCornerRadius = 145;
  float rectangleTopRightCornerRadius = 146;
  float rectangleBottomLeftCornerRadius = 147;
  float rectangleBottomRightCornerRadius = 148;
  bool rectangleCornerRadiiIndependent = 149;
  bool rectangleCornerToolIndependent = 150;
  bool proportionsConstrained = 151;
  OptionalVector targetAspectRatio = 423;
  bool useAbsoluteBounds = 258;
  bool borderTopHidden = 287;
  bool borderBottomHidden = 288;
  bool borderLeftHidden = 289;
  bool borderRightHidden = 290;
  bool bordersTakeSpace = 294;
  float borderTopWeight = 295;
  float borderBottomWeight = 296;
  float borderLeftWeight = 297;
  float borderRightWeight = 298;
  bool borderStrokeWeightsIndependent = 299;
  ConstraintType horizontalConstraint = 28;
  uint horizontalConstraintTag = 80;
  StackMode stackMode = 105;
  uint stackModeTag = 106;
  float stackSpacing = 107;
  uint stackSpacingTag = 108;
  float stackPadding = 109;
  uint stackPaddingTag = 110;
  StackCounterAlign stackCounterAlign = 120;
  StackJustify stackJustify = 121;
  StackAlign stackAlign = 208;
  float stackHorizontalPadding = 209;
  float stackVerticalPadding = 210;
  StackSize stackWidth = 211;
  StackSize stackHeight = 212;
  StackSize stackPrimarySizing = 229;
  StackJustify stackPrimaryAlignItems = 230;
  StackAlign stackCounterAlignItems = 231;
  float stackChildPrimaryGrow = 232;
  float stackPaddingRight = 233;
  float stackPaddingBottom = 234;
  StackCounterAlign stackChildAlignSelf = 236;
  StackPositioning stackPositioning = 269;
  bool stackReverseZIndex = 271;
  StackWrap stackWrap = 323;
  float stackCounterSpacing = 324;
  OptionalVector minSize = 325;
  OptionalVector maxSize = 326;
  StackCounterAlignContent stackCounterAlignContent = 343;
  int[] sortedMovingChildIndices = 406;
  uint stackLayoutVersion = 574;
  GUIDPositionMap gridRows = 435;
  GUIDPositionMap gridColumns = 436;
  float gridRowGap = 437;
  float gridColumnGap = 438;
  GUID gridRowAnchor = 439;
  GUID gridColumnAnchor = 440;
  uint gridRowSpan = 441;
  uint gridColumnSpan = 442;
  GUIDGridTrackSizeMap gridColumnsSizing = 474;
  GUIDGridTrackSizeMap gridRowsSizing = 475;
  GridChildAlign gridChildVerticalAlign = 476;
  GridChildAlign gridChildHorizontalAlign = 477;
  GridAutoTracks gridAutoTracks = 555;
  bool gridReflowEnabled = 556;
  bool isSnakeGameBoard = 344;
  GUID transitionNodeID = 139;
  GUID prototypeStartNodeID = 140;
  Color prototypeBackgroundColor = 141;
  TransitionInfo transitionInfo = 153;
  TransitionType transitionType = 154;
  float transitionDuration = 155;
  EasingType easingType = 156;
  bool transitionPreserveScroll = 181;
  ConnectionType connectionType = 182;
  string connectionURL = 183;
  PrototypeDevice prototypeDevice = 184;
  InteractionType interactionType = 187;
  float transitionTimeout = 188;
  bool interactionMaintained = 189;
  float interactionDuration = 190;
  bool destinationIsOverlay = 192;
  bool transitionShouldSmartAnimate = 207;
  PrototypeInteraction[] prototypeInteractions = 226;
  PrototypeInteraction[] objectAnimations = 426;
  PrototypeStartingPoint prototypeStartingPoint = 249;
  PluginData[] pluginData = 204;
  PluginRelaunchData[] pluginRelaunchData = 219;
  ConnectorEndpoint connectorStart = 242;
  ConnectorEndpoint connectorEnd = 243;
  ConnectorLineStyle connectorLineStyle = 244;
  StrokeCap connectorStartCap = 245;
  StrokeCap connectorEndCap = 246;
  ConnectorControlPoint[] connectorControlPoints = 253;
  ConnectorControlPoint[] connectorBezierControlPoints = 479;
  ConnectorTextMidpoint connectorTextMidpoint = 255;
  ConnectorType connectorType = 373;
  int connectorVersion = 533;
  Annotation[] annotations = 369;
  AnnotationMeasurement[] measurements = 384;
  AnnotationCategories annotationCategories = 453;
  ShapeWithTextType shapeWithTextType = 241;
  float shapeUserHeight = 247;
  bool isStrokePaintDerived = 530;
  DerivedImmutableFrameData derivedImmutableFrameData = 254;
  MultiplayerFieldVersion derivedImmutableFrameDataVersion = 338;
  NodeGenerationData nodeGenerationData = 240;
  JsxData jsxData = 491;
  DerivedJsxData derivedJsxData = 492;
  string stableKey = 493;
  CodeBlockLanguage codeBlockLanguage = 259;
  CodeBlockTheme codeBlockTheme = 433;
  LinkPreviewData linkPreviewData = 278;
  bool shapeTruncates = 282;
  bool sectionContentsHidden = 283;
  VideoPlayback videoPlayback = 300;
  StampData stampData = 301;
  SectionPresetInfo sectionPresetInfo = 370;
  PlatformShapeDefinition platformShapeDefinition = 409;
  MultiplayerMap widgetSyncedState = 273;
  uint widgetSyncCursor = 274;
  WidgetDerivedSubtreeCursor widgetDerivedSubtreeCursor = 275;
  WidgetPointer widgetCachedAncestor = 276;
  WidgetInputBehavior widgetInputBehavior = 285;
  string widgetTooltip = 286;
  WidgetHoverStyle widgetHoverStyle = 291;
  bool isWidgetStickable = 293;
  bool shouldHideCursorsOnWidgetHover = 360;
  WidgetMetadata widgetMetadata = 262;
  WidgetEvent[] widgetEvents = 263;
  WidgetPropertyMenuItem[] widgetPropertyMenuItems = 265;
  WidgetInputTextNodeType widgetInputTextNodeType = 401;
  MultiplayerMap jsxProps = 489;
  TableRowColumnPositionMap tableRowPositions = 308;
  TableRowColumnPositionMap tableColumnPositions = 309;
  TableRowColumnSizeMap tableRowHeights = 310;
  TableRowColumnSizeMap tableColumnWidths = 311;
  TableMergedCellMap tableMergedCells = 538;
  MultiplayerMap interactiveSlideConfigData = 371;
  MultiplayerMap interactiveSlideParticipantData = 372;
  FlappType flappType = 402;
  bool isEmbeddedPrototype = 486;
  string slideSpeakerNotes = 389;
  bool isSkippedSlide = 410;
  MultiplayerMap presentationOutlines = 573;
  ThemeID themeID = 379;
  SlideThemeData slideThemeData = 381;
  SlideThemeMap slideThemeMap = 390;
  string slideTemplateFileKey = 393;
  SlideNumber slideNumber = 443;
  string slideNumberSeparator = 456;
  GUID diagramParentId = 363;
  GUID layoutRoot = 362;
  string layoutPosition = 364;
  DiagramLayoutRuleType diagramLayoutRuleType = 366;
  DiagramParentIndex diagramParentIndex = 367;
  DiagramLayoutPaused diagramLayoutPaused = 368;
  bool isPageDivider = 380;
  InternalEnumForTest internalEnumForTest = 251;
  InternalDataForTest internalDataForTest = 257;
  bool autoRename = 14;
  uint autoRenameTag = 66;
  bool backgroundEnabled = 15;
  uint backgroundEnabledTag = 67;
  bool exportContentsOnly = 17;
  uint exportContentsOnlyTag = 69;
  float miterLimit = 25;
  uint miterLimitTag = 77;
  float textTracking = 27;
  uint textTrackingTag = 79;
  ConstraintType verticalConstraint = 37;
  uint verticalConstraintTag = 89;
  ExportSettings[] exportSettings = 45;
  uint exportSettingsTag = 97;
  TextAutoResize textAutoResize = 46;
  uint textAutoResizeTag = 98;
  LayoutGrid[] layoutGrids = 47;
  uint layoutGridsTag = 99;
  bool frameMaskDisabled = 115;
  uint frameMaskDisabledTag = 116;
  bool resizeToFit = 117;
  uint resizeToFitTag = 118;
  BooleanOperation booleanOperation = 36;
  uint booleanOperationTag = 88;
  VectorMirror handleMirroring = 44;
  uint handleMirroringTag = 96;
  uint count = 10;
  uint countTag = 62;
  float starInnerScale = 24;
  uint starInnerScaleTag = 76;
  ArcData arcData = 195;
  VectorData vectorData = 48;
  uint vectorDataTag = 100;
  uint vectorOperationVersion = 425;
  TextPathStart textPathStart = 432;
  bool exportBackgroundDisabled = 119;
  Guide[] guides = 138;
  bool internalOnly = 142;
  ScrollDirection scrollDirection = 159;
  float cornerSmoothing = 160;
  Vector scrollOffset = 166;
  bool exportTextAsSVGText = 175;
  ScrollContractedState scrollContractedState = 178;
  Vector contractedSize = 179;
  string fixedChildrenDivider = 180;
  ScrollBehavior scrollBehavior = 186;
  int derivedSymbolDataLayoutVersion = 196;
  NavigationType navigationType = 197;
  OverlayPositionType overlayPositionType = 198;
  Vector overlayRelativePosition = 199;
  OverlayBackgroundInteraction overlayBackgroundInteraction = 200;
  OverlayBackgroundAppearance overlayBackgroundAppearance = 201;
  GUID overrideKey = 213;
  bool containerSupportsFillStrokeAndCorners = 220;
  StackSize stackCounterSizing = 221;
  bool containersSupportFillStrokeAndCorners = 222;
  KeyTrigger keyTrigger = 224;
  string voiceEventPhrase = 227;
  GUID[] ancestorPathBeforeDeletion = 235;
  SymbolLink[] symbolLinks = 237;
  TextListData textListData = 239;
  bool detachOpticalSizeFromFontSize = 261;
  float listSpacing = 264;
  EmbedData embedData = 270;
  RichMediaData richMediaData = 272;
  MultiplayerMap renderedSyncedState = 277;
  bool simplifyInstancePanels = 284;
  HTMLTag accessibleHTMLTag = 302;
  ARIARole ariaRole = 303;
  ARIAAttributesMap ariaAttributes = 357;
  string accessibleLabel = 304;
  bool isDecorativeImage = 490;
  VariableData variableData = 306;
  VariableDataMap variableConsumptionMap = 307;
  VariableModeBySetMap variableModeBySetMap = 316;
  VariableSetMode[] variableSetModes = 312;
  VariableSetID variableSetID = 313;
  VariableResolvedDataType variableResolvedType = 314;
  VariableDataValues variableDataValues = 315;
  string variableTokenName = 350;
  VariableTimingDisplayUnit timingDisplayUnit = 566;
  VariableScope[] variableScopes = 353;
  VariableDataMap parameterConsumptionMap = 445;
  CodeSyntaxMap codeSyntax = 358;
  PasteSource pasteSource = 388;
  EditorType pageType = 397;
  GUID strokeBrushGuid = 446;
  uint64 strokeSeed = 482;
  VariableWidthPoint[] variableWidthPoints = 447;
  DynamicStrokeSettings dynamicStrokeSettings = 448;
  ScatterStrokeSettings scatterStrokeSettings = 449;
  StretchStrokeSettings stretchStrokeSettings = 450;
  Matrix[] scatterBrushTransforms = 488;
  BrushType brushType = 452;
  OptionalVector pathTrim = 542;
  float strokeOffset = 554;
  VariableSetID backingVariableSetId = 377;
  VariableID overriddenVariableId = 464;
  VariableIdOrVariableOverrideId backingVariableId = 378;
  bool isCollectionExtendable = 385;
  string rootVariableKey = 386;
  InheritedVariablesData inheritedVariableIds = 517;
  HandoffStatusMap handoffStatusMap = 361;
  AgendaPositionMap agendaPositionMap = 327;
  AgendaMetadataMap agendaMetadataMap = 328;
  MigrationStatus migrationStatus = 329;
  bool isSoftDeleted = 330;
  EditInfo editInfo = 331;
  ColorProfile colorProfile = 341;
  SymbolId detachedSymbolId = 342;
  ChildReadingDirection childReadingDirection = 346;
  string readingIndex = 347;
  DocumentColorProfile documentColorProfile = 349;
  DeveloperRelatedLink[] developerRelatedLinks = 354;
  string slideActiveThemeLibKey = 356;
  EditScopeInfo editScopeInfo = 365;
  SemanticWeight semanticWeight = 374;
  SemanticItalic semanticItalic = 375;
  bool areSlidesManuallyIndented = 403;
  bool isResponsiveSet = 387;
  DerivedBreakpointData derivedBreakpointData = 500;
  GUID defaultResponsiveSetId = 398;
  bool isPrimaryBreakpoint = 458;
  GUID primaryResponsiveNodeId = 457;
  GUID multiEditGlueId = 462;
  float breakpointMinWidth = 501;
  bool isBreakpointInFocus = 522;
  ResponsiveSetSettings responsiveSetSettings = 400;
  NodeBehaviors behaviors = 404;
  string sourceCode = 414;
  CollaborativeTextOpID[] sourceCodeCollaborativeTextVersion = 534;
  CollaborativePlainText collaborativeSourceCode = 444;
  CodeLibraryId belongsToCodeLibraryId = 427;
  ImportedCodeFiles importedCodeFiles = 467;
  CanvasNodeId codeFileCanvasNodeId = 468;
  bool isEntrypointCodeFile = 498;
  string componentOrStateGroupKey = 502;
  uint componentOrStateGroupVersion = 503;
  string sourceCodeLibraryKey = 504;
  string[] sourceCodeLibraryKeys = 515;
  UsedMakeLibrary[] usedMakeLibraries = 524;
  string makeLibraryComponentId = 518;
  bool shouldHidePreviewForMakeKitCreation = 520;
  bool isMakeKit = 551;
  PrototypeDevice codePreviewSettings = 531;
  CodeExample[] codeExamples = 525;
  CodeFileId exportedFromCodeFileId = 428;
  string codeExportName = 430;
  string codeComponentDescription = 547;
  CodeComponentId backingCodeComponentId = 429;
  bool isMainCodeComponent = 487;
  CodeSnapshotState codeSnapshotState = 431;
  NodeChatMessage[] chatMessages = 451;
  NodeChatCompressionState chatCompressionState = 485;
  AIChatThread aiChatThread = 496;
  string codeChatMessagesKey = 484;
  CodeSnapshot codeSnapshot = 459;
  CodeSnapshotLayers codeSnapshotLayers = 589;
  uint codeSnapshotInvalidatedAt = 480;
  bool isCodeBehavior = 465;
  bool autoForkCode = 469;
  bool hasBeenManuallyRenamed = 470;
  bool codeCreatedFromDesign = 471;
  CanvasNodeId codeCreatedFromDesignNodeId = 481;
  ImageImportMap imageImports = 473;
  CodeObjectType codeObjectType = 516;
  string codeFilePath = 472;
  CodeBehaviorData codeBehaviorData = 478;
  uint codeLibraryFormat = 519;
  bool isCodePreviewPlayingOnCanvas = 527;
  CodeEmbedInfo codeEmbedInfo = 532;
  bool isEmbedCodeLayer = 546;
  CodeSourceInfo codeSourceInfo = 558;
  string mimeType = 536;
  byte[] blobRef = 537;
  CMSSelector cmsSelector = 419;
  CMSConsumptionMap cmsConsumptionMap = 420;
  CMSRichTextStyleMap cmsRichTextStyleMap = 460;
  SymbolId repeaterSymbolId = 539;
  RepeaterCmsOverrideData repeaterCmsOverrideData = 540;
  RepeaterSymbolOverrideData repeaterSymbolOverrideData = 549;
  RepeaterOverrideData repeaterOverrideData = 541;
  uint[] aiEditedNodeChangeFieldNumbers = 405;
  string aiEditScopeLabel = 408;
  FirstDraftData firstDraftData = 407;
  FirstDraftKitElementData firstDraftKitElementData = 418;
  CooperRevertData cooperRevertData = 421;
  CooperTemplateData cooperTemplateData = 461;
  BuzzApprovalRequests buzzApprovalRequests = 528;
  BuzzApprovalNodeStatusInfo buzzApprovalNodeStatusInfo = 529;
  HubFileAttribution hubFileAttribution = 422;
  ManagedStringData managedStringData = 454;
  ThumbnailInfo thumbnailInfo = 466;
  AiCanvasPrompt aiCanvasPrompt = 494;
  CanvasNodeId backingNodeId = 499;
  string pageStatus = 548;
  TRSSTransform2D motionTransform = 523;
  int64 timelinePosition = 506;
  KeyframeValueData keyframeValue = 507;
  VariableData keyframeValueRef = 586;
  InterpolationType interpolationType = 505;
  BezierHandles bezierHandles = 508;
  EasingData easingData = 535;
  KeyframeOperation keyframeOperation = 509;
  TimelinePositionType timelinePositionType = 510;
  bool isClip = 545;
  GUID clipId = 511;
  uint64 timelineDuration = 512;
  int64 timelineOffset = 513;
  bool timelineDisabled = 543;
  PlaybackStyle playbackStyle = 514;
  TimelineDefinitionsMap timelineDefinitions = 552;
  TimelineAssignmentsMap timelineAssignments = 553;
  AnimationPresets animationPresets = 521;
  StyleIdForAnimation[] styleIdsForAnimation = 582;
  AnimationPresetId backingAnimationPresetId = 583;
  Tools tools = 568;
  CustomEffects customEffects = 569;
  TransitionOverrideData transitionOverrides = 526;
  bool useLegacySmartAnimate = 544;
  SourceControlConfig sourceControlConfig = 557;
  SpecBlockType specBlockType = 559;
  CollaborativePlainText specBlockContent = 560;
  string specCodeBlockLanguage = 561;
  string specBlockTableAlignment = 562;
  int specBlockIndentLevel = 563;
  string specImageHash = 575;
  int specWidth = 576;
  int specHeight = 577;
  TableRowColumnSizeMap specBlockTableRowHeights = 578;
  TableRowColumnSizeMap specBlockTableColumnWidths = 579;
  string specEmbedUrl = 590;
  bool placeholder = 565;
  string placeholderClientLifecycleId = 584;
  int placeholderInvalidateAt = 585;
  bool disableJitDst = 567;
  CustomToolArtifactRef customToolArtifactRef = 588;
}

enum GitRepoRefProvider {
  UGIT = 0;
  GITHUB = 1;
  OTHER = 2;
}

message GitRepoRef {
  GitRepoRefProvider provider = 1;
  string gitRepo = 2;
  string gitRef = 3;
}

message SourceControlConfig {
  GitRepoRef origin = 1;
  GitRepoRef upstream = 2;
}

message CodeSnapshot {
  CodeSnapshotState state = 6;
  uint invalidatedAt = 7;
  Paint[] paints = 1;
  Vector offset = 2;
  Vector layoutSize = 3;
  Vector canvasSize = 5;
  uint devicePixelRatio = 4;
}

message CodeOutputLayer {
  NodeChange node = 1;
}

message CodeSnapshotLayers {
  CodeSnapshotState state = 1;
  uint invalidatedAt = 2;
  CodeOutputLayer[] layers = 3;
}

message CodeBehaviorData {
  string name = 1;
  string icon = 2;
  string[] nodeTypes = 3;
  string category = 4;
  uint apiVersion = 5;
}

message CodeExample {
  string exampleName = 1;
  string codeExportName = 2;
}

message UsedMakeLibrary {
  string makeLibraryId = 1;
}

message CookieBannerText {
  string bannerHeader = 1;
  string bannerDisclaimerExplicit = 2;
  string bannerDisclaimerImplicit = 3;
  string policyLabel = 4;
  string acceptText = 5;
  string acknowledgeText = 6;
  string manageText = 7;
  string rejectText = 8;
  string necessaryText = 9;
  string necessaryDescription = 10;
  string analyticsText = 11;
  string analyticsDescription = 12;
  string preferencesText = 13;
  string preferencesDescription = 14;
  string marketingText = 15;
  string marketingDescription = 16;
  string saveLabel = 17;
  string triggerLabel = 18;
}

message CookieBannerSettings {
  bool enabled = 1;
  CookieBannerComponentType componentType = 2;
  CookieXAlignment xAlignment = 3;
  CookieYAlignment yAlignment = 4;
  CookieXAlignment triggerXAlignment = 5;
  CookieYAlignment triggerYAlignment = 6;
  TriggerComponentType triggerComponentType = 7;
  string policyUrl = 8;
  CookieBannerText text = 9;
  GUID policyLink = 10;
  string locale = 11;
}

enum CookieBannerComponentType {
  BANNER = 0;
  MODAL = 1;
}

enum TriggerComponentType {
  BANNER = 0;
  TAG = 1;
}

enum CookieXAlignment {
  LEFT = 0;
  CENTER = 1;
  RIGHT = 2;
}

enum CookieYAlignment {
  TOP = 0;
  CENTER = 1;
  BOTTOM = 2;
}

message ResponsiveSetSettings {
  string title = 1;
  string description = 2;
  ResponsiveScalingMode scalingMode = 3;
  float scalingMinFontSize = 4;
  float scalingMaxFontSize = 5;
  float scalingMinLayoutWidth = 6;
  float scalingMaxLayoutWidth = 7;
  string lang = 8;
  string faviconHash = 9;
  string socialImageHash = 10;
  string googleAnalyticsID = 11;
  bool blockSearchIndexing = 12;
  string customCodeHeadStart = 13;
  string customCodeHeadEnd = 14;
  string customCodeBodyStart = 15;
  string customCodeBodyEnd = 16;
  GUID faviconID = 17;
  GUID socialImageID = 18;
  bool addBypassLinks = 19;
  bool ignoreReducedMotion = 20;
  CookieBannerSettings cookieBanner = 21;
}

enum ResponsiveScalingMode {
  REFLOW = 0;
  SCALE = 1;
}

message CMSSelector {
  string cmsCollectionId = 1;
  CMSFilterCritera filterCriteria = 2;
  CMSSelectorSort[] sorts = 3;
  uint limit = 4;
}

message CMSFilterCritera {
  CMSFilterCriteriaMatchType matchType = 1;
  CMSSelectorFilter[] filters = 2;
}

enum CMSFilterCriteriaMatchType {
  MATCH_ALL = 0;
  MATCH_ANY = 1;
}

message CMSSelectorFilter {
  string cmsFieldId = 1;
  CMSSelectorFilterOperator op = 2;
  string comparisonValue = 3;
}

enum CMSSelectorFilterOperator {
  EQUALS = 0;
}

message CMSSelectorSort {
  string cmsFieldId = 1;
  CMSFieldOrderBy orderBy = 2;
}

enum CMSFieldOrderBy {
  ASCENDING = 0;
  DESCENDING = 1;
}

message CMSConsumptionMap {
  CMSConsumptionMapEntry[] entries = 1;
}

message CMSConsumptionMapEntry {
  CMSConsumptionField consumptionField = 1;
  string cmsFieldId = 2;
}

enum CMSConsumptionField {
  MISSING = 0;
  TEXT_DATA = 1;
}

message CMSRichTextStyleMap {
  CMSRichTextStyleEntry[] entries = 1;
}

message CMSRichTextStyleEntry {
  CMSRichTextStyleClass styleClass = 1;
  CMSRichTextDescriptor textDescriptor = 2;
}

enum CMSRichTextStyleClass {
  HEADING1 = 0;
  HEADING2 = 1;
  HEADING3 = 2;
  HEADING4 = 3;
  HEADING5 = 4;
  HEADING6 = 5;
  PARAGRAPH = 6;
  LINK = 7;
  BLOCKQUOTE = 8;
}

message CMSRichTextDescriptor {
  StyleId textStyleId = 1;
  FontName[] fontNameVariants = 2;
}

message RepeaterCmsOverrideData {
  NodeChange[] overrides = 1;
}

message RepeaterOverrideData {
  NodeChange[] parentIndexOverrides = 1;
}

message RepeaterSymbolOverrideData {
  RepeaterPositionOverrides[] overridesByPosition = 1;
}

message RepeaterPositionOverrides {
  ParentIndex position = 1;
  NodeChange[] overrides = 2;
}

message InheritedVariablesData {
  InheritedVariableEntry[] variableIds = 1;
}

message InheritedVariableEntry {
  VariableID variableId = 1;
}

message HubFileAttribution {
  string hubFileId = 1;
  string hubFileName = 2;
}

message ManagedStringData {
  string key = 1;
  string context = 2;
  string locale = 3;
  ManagedStringNode content = 4;
  ManagedStringContentSchema contentSchema = 5;
}

enum ManagedStringContentSchema {
  V0 = 0;
}

enum ManagedStringNodeType {
  TEXT = 0;
  CONCATENATE = 1;
  PLURAL = 2;
  PLACEHOLDER = 3;
}

message ManagedStringNode {
  ManagedStringNodeType type = 1;
  ManagedStringTextNodeData textNodeData = 2;
  ManagedStringConcatenateAstNodeData concatenateNodeData = 3;
  ManagedStringPluralAstNodeData pluralNodeData = 4;
  ManagedStringPlaceholderAstNodeData placeholderNodeData = 5;
}

message ManagedStringTextNodeData {
  string value = 1;
}

message ManagedStringConcatenateAstNodeData {
  ManagedStringNode[] values = 1;
}

enum ManagedStringPluralType {
  ZERO = 0;
  ONE = 1;
  TWO = 2;
  FEW = 3;
  MANY = 4;
  OTHER = 5;
}

message ManagedStringPluralAstNodeData {
  string identifier = 1;
  ManagedStringPluralTypeMapEntry[] conditions = 2;
}

message ManagedStringPluralTypeMapEntry {
  ManagedStringPluralType key = 1;
  ManagedStringNode value = 2;
}

enum ManagedStringFormatType {
  TEXT = 0;
  DATE = 1;
  TIME = 2;
  NUMBER = 3;
}

message ManagedStringPlaceholderAstNodeData {
  string identifier = 1;
  ManagedStringFormatType formatType = 2;
  string formatPattern = 3;
}

message CooperRevertData {
  NodeChange originalValues = 1;
}

message VideoPlayback {
  bool autoplay = 1;
  bool mediaLoop = 2;
  bool muted = 3;
  bool showControls = 4;
  uint startTimeMs = 5;
  uint endTimeMs = 6;
}

enum MediaAction {
  PLAY = 0;
  PAUSE = 1;
  TOGGLE_PLAY_PAUSE = 2;
  MUTE = 3;
  UNMUTE = 4;
  TOGGLE_MUTE_UNMUTE = 5;
  SKIP_FORWARD = 6;
  SKIP_BACKWARD = 7;
  SKIP_TO = 8;
  SET_PLAYBACK_RATE = 9;
}

enum AnimationTimelineAction {
  PLAY = 0;
  PAUSE = 1;
  TOGGLE_PLAY_PAUSE = 2;
  SET_PLAYHEAD = 3;
}

message WidgetHoverStyle {
  Paint[] fillPaints = 1;
  Paint[] strokePaints = 2;
  float opacity = 3;
  bool areFillPaintsSet = 4;
  bool areStrokePaintsSet = 5;
  bool isOpacitySet = 6;
}

message WidgetDerivedSubtreeCursor {
  uint sessionID = 1;
  uint counter = 2;
}

message MultiplayerMap {
  MultiplayerMapEntry[] entries = 1;
}

message MultiplayerMapEntry {
  string key = 1;
  string value = 2;
}

message VariableDataMap {
  VariableDataMapEntry[] entries = 1;
}

message VariableDataMapEntry {
  uint nodeField = 1;
  VariableData variableData = 2;
  VariableField variableField = 3;
}

enum VariableField {
  MISSING = 0;
  CORNER_RADIUS = 1;
  PARAGRAPH_SPACING = 2;
  PARAGRAPH_INDENT = 3;
  STROKE_WEIGHT = 4;
  STACK_SPACING = 5;
  STACK_PADDING_LEFT = 6;
  STACK_PADDING_TOP = 7;
  STACK_PADDING_RIGHT = 8;
  STACK_PADDING_BOTTOM = 9;
  VISIBLE = 10;
  TEXT_DATA = 11;
  WIDTH = 12;
  HEIGHT = 13;
  RECTANGLE_TOP_LEFT_CORNER_RADIUS = 14;
  RECTANGLE_TOP_RIGHT_CORNER_RADIUS = 15;
  RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS = 16;
  RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS = 17;
  BORDER_TOP_WEIGHT = 18;
  BORDER_BOTTOM_WEIGHT = 19;
  BORDER_LEFT_WEIGHT = 20;
  BORDER_RIGHT_WEIGHT = 21;
  VARIANT_PROPERTIES = 22;
  STACK_COUNTER_SPACING = 23;
  MIN_WIDTH = 24;
  MAX_WIDTH = 25;
  MIN_HEIGHT = 26;
  MAX_HEIGHT = 27;
  FONT_FAMILY = 28;
  FONT_STYLE = 29;
  FONT_VARIATIONS = 30;
  OPACITY = 31;
  FONT_SIZE = 32;
  LETTER_SPACING = 34;
  LINE_HEIGHT = 36;
  OVERRIDDEN_SYMBOL_ID = 37;
  HYPERLINK = 38;
  CMS_SERIALIZED_RICH_TEXT_DATA = 39;
  SLOT_CONTENT_ID = 40;
  GRID_ROW_GAP = 41;
  GRID_COLUMN_GAP = 42;
  X_POSITION = 43;
  Y_POSITION = 44;
  ROTATION = 45;
  MOTION_TRANSLATION_X = 46;
  MOTION_TRANSLATION_Y = 47;
  MOTION_ROTATION = 48;
  MOTION_SCALE_X = 49;
  MOTION_SCALE_Y = 50;
  MOTION_SHEAR = 51;
  SCROLL_OFFSET_X = 52;
  SCROLL_OFFSET_Y = 53;
  PATH_TRIM_START = 54;
  PATH_TRIM_END = 55;
  DISSOLVE_PROGRESS = 56;
  EASING_DATA = 57;
  MEDIA_CURRENT_TIME = 58;
  TRANSFORM_3D_PERSPECTIVE = 59;
  TRANSFORM_3D_TRANSLATION_Z = 60;
  TRANSFORM_3D_ROTATION_X = 61;
  TRANSFORM_3D_ROTATION_Y = 62;
  TRANSFORM_3D_ROTATION_Z = 63;
  POLYGON_COUNT = 64;
  ARC_DATA_STARTING_ANGLE = 65;
  ARC_DATA_ENDING_ANGLE = 66;
  ARC_DATA_INNER_RADIUS = 67;
}

message VariableModeBySetMap {
  VariableModeBySetMapEntry[] entries = 1;
}

message VariableModeBySetMapEntry {
  VariableSetID variableSetID = 1;
  GUID variableModeID = 2;
  VariableSetID variableSetExtensionID = 3;
}

message CodeSyntaxMap {
  CodeSyntaxMapEntry[] entries = 1;
}

message CodeSyntaxMapEntry {
  CodeSyntaxPlatform platform = 1;
  string value = 2;
}

message TableMergedCellMap {
  TableMergedCellMapEntry[] entries = 1;
}

message TableMergedCellMapEntry {
  GUID rowId = 1;
  GUID colId = 2;
  int rowSpan = 3;
  int colSpan = 4;
}

message TableRowColumnPositionMap {
  TableRowColumnPositionMapEntry[] entries = 1;
}

message TableRowColumnPositionMapEntry {
  GUID id = 1;
  string position = 2;
}

message GUIDPositionMap {
  GUIDPositionMapEntry[] entries = 1;
}

message GUIDPositionMapEntry {
  GUID id = 1;
  string position = 2;
}

message GUIDGridTrackSizeMap {
  GUIDGridTrackSizeMapEntry[] entries = 1;
}

message GUIDGridTrackSizeMapEntry {
  GUID id = 1;
  GridTrackSize trackSize = 2;
}

message ObjectAnimationList {
  ObjectAnimationListItem[] entries = 1;
}

message ObjectAnimationListItem {
  GUID targetNodeId = 1;
  PrototypeAction animation = 2;
}

message GridTrackSize {
  GridTrackSizingFunction minSizing = 1;
  GridTrackSizingFunction maxSizing = 2;
}

message GridTrackSizingFunction {
  GridTrackSizingType type = 1;
  float value = 2;
}

enum GridTrackSizingType {
  FLEX = 0;
  FIXED = 1;
  HUG = 2;
}

message TableRowColumnSizeMap {
  TableRowColumnSizeMapEntry[] entries = 1;
}

message TableRowColumnSizeMapEntry {
  GUID id = 1;
  float size = 2;
}

message AgendaPositionMap {
  AgendaPositionMapEntry[] entries = 1;
}

message AgendaPositionMapEntry {
  GUID id = 1;
  string position = 2;
}

enum AgendaItemType {
  NODE = 0;
  BLOCK = 1;
}

message AgendaMetadataMap {
  AgendaMetadataMapEntry[] entries = 1;
}

message AgendaMetadataMapEntry {
  GUID id = 1;
  AgendaMetadata data = 2;
}

message AgendaMetadata {
  string name = 1;
  AgendaItemType type = 2;
  GUID targetNodeID = 3;
  AgendaTimerInfo timerInfo = 4;
  AgendaVoteInfo voteInfo = 5;
  AgendaMusicInfo musicInfo = 6;
}

message AgendaTimerInfo {
  uint timerLength = 1;
}

message AgendaVoteInfo {
  uint voteCount = 1;
}

message AgendaMusicInfo {
  string songID = 1;
  uint startTimeMs = 2;
}

enum DiagramLayoutRuleType {
  NONE = 0;
  TREE = 1;
}

struct DiagramParentIndex {
  GUID guid;
  string position;
}

enum DiagramLayoutPaused {
  NO = 0;
  YES = 1;
}

message ComponentPropRef {
  uint nodeField = 1;
  GUID defID = 2;
  string zombieFallbackName = 3;
  ComponentPropNodeField componentPropNodeField = 4;
  bool isDeleted = 5;
}

enum ComponentPropNodeField {
  VISIBLE = 0;
  TEXT_DATA = 1;
  OVERRIDDEN_SYMBOL_ID = 2;
  INHERIT_FILL_STYLE_ID = 3;
  SLOT_CONTENT_ID = 4;
}

message ComponentPropAssignment {
  GUID defID = 1;
  ComponentPropValue value = 2;
  VariableData varValue = 3;
  DerivedTextData legacyDerivedTextData = 4;
}

message ComponentPropDef {
  GUID id = 1;
  string name = 2;
  ComponentPropValue initialValue = 3;
  string sortPosition = 4;
  GUID parentPropDefId = 5;
  ComponentPropType type = 6;
  bool isDeleted = 7;
  ComponentPropPreferredValues preferredValues = 8;
  VariableData varValue = 9;
  ParameterConfig parameterConfig = 10;
  string description = 11;
  SlotPropConfig slotPropConfig = 12;
  ColorArrayConfig colorArrayConfig = 13;
}

message ComponentPropValue {
  bool boolValue = 1;
  TextData textValue = 2;
  GUID guidValue = 3;
  float floatValue = 4;
  EasingData easingData = 5;
  Vector vectorValue = 6;
  Line lineValue = 7;
  Circle circleValue = 8;
  Rotation3D rotation3DValue = 9;
  CirclePoint circlePointValue = 10;
  Gradient gradientValue = 11;
  ColorPoint colorPointValue = 12;
}

message TimelineData {
  uint64 durationUs = 1;
  bool defaultTimeline = 2;
  GUID parentTimelineDefId = 3;
  PlaybackStyle playbackStyle = 4;
}

message TimelineDefinitionsMap {
  TimelineDefinitionsMapEntry[] entries = 1;
}

message TimelineDefinitionsMapEntry {
  GUID id = 1;
  TimelineData data = 2;
}

message TimelineAssignmentKey {
  GUID assignedTimelineId = 1;
  GUID containingTimelineId = 2;
}

message TimelineBindingData {
  int64 offsetUs = 1;
  bool disabled = 2;
}

message TimelineAssignmentsMap {
  TimelineAssignmentsMapEntry[] entries = 1;
}

message TimelineAssignmentsMapEntry {
  TimelineAssignmentKey key = 1;
  TimelineBindingData value = 2;
}

enum ComponentPropType {
  BOOL = 0;
  TEXT = 1;
  COLOR = 2;
  INSTANCE_SWAP = 3;
  VARIANT = 4;
  NUMBER = 5;
  IMAGE = 6;
  SLOT = 7;
  EASING = 8;
  COLOR_ARRAY = 9;
  VECTOR = 10;
  LINE = 11;
  CIRCLE = 12;
  ROTATION_3D = 13;
  CIRCLE_POINT = 14;
  GRADIENT = 15;
  COLOR_POINT = 16;
}

message ComponentPropPreferredValues {
  string[] stringValues = 1;
  InstanceSwapPreferredValue[] instanceSwapValues = 2;
}

message ParameterConfig {
  NumberPropConfig numberPropConfig = 1;
  ParameterConfigControl control = 2;
  SliderConfig sliderConfig = 3;
  VariableData label = 4;
  InputConfig inputConfig = 5;
  SelectConfig selectConfig = 6;
  PointConfig pointConfig = 7;
  LineConfig lineConfig = 8;
  PointRadiusConfig pointRadiusConfig = 9;
  Rotation3DConfig rotation3DConfig = 10;
  CirclePointConfig circlePointConfig = 11;
  ColorPointConfig colorPointConfig = 12;
  bool showDividerAbove = 13;
}

enum ParameterConfigControl {
  DEFAULT = 0;
  SLIDER = 1;
  INPUT = 2;
  SELECT = 3;
}

message InputConfig {
  VariableData unit = 1;
  VariableData min = 2;
  VariableData max = 3;
}

message SliderConfig {
  VariableData min = 1;
  VariableData max = 2;
  VariableData step = 3;
  VariableData unit = 4;
}

enum PointMode {
  CANVAS_AND_UI = 0;
  CANVAS = 1;
  UI = 2;
}

message PointConfig {
  PointMode mode = 1;
  NumberUnits unit = 2;
}

message Line {
  Vector a = 1;
  Vector b = 2;
}

message LineConfig {
  PointMode mode = 1;
  NumberUnits unit = 2;
}

message Circle {
  Vector center = 1;
  float radius = 2;
}

message PointRadiusConfig {
  PointMode mode = 1;
  NumberUnits positionUnit = 2;
  NumberUnits radiusUnit = 3;
  float minRadius = 4;
  float maxRadius = 5;
}

message Rotation3D {
  float x = 1;
  float y = 2;
  float z = 3;
  float translateZ = 4;
}

message Rotation3DConfig {
  PointMode mode = 1;
}

message CirclePoint {
  Vector center = 1;
  float radius = 2;
  float angle = 3;
}

message CirclePointConfig {
  PointMode mode = 1;
  NumberUnits positionUnit = 2;
  NumberUnits radiusUnit = 3;
  float minRadius = 4;
  float maxRadius = 5;
}

message ColorPoint {
  Vector point = 1;
  VariableData color = 2;
}

message ColorPointConfig {
  PointMode mode = 1;
  NumberUnits unit = 2;
}

message Gradient {
  GradientStop[] stops = 1;
}

message GradientStop {
  float position = 1;
  VariableData color = 2;
}

message SelectOption {
  VariableData value = 1;
  string label = 2;
}

message SelectConfig {
  SelectOption[] options = 1;
}

message ColorArrayConfig {
  uint minLength = 1;
  uint maxLength = 2;
}

message SlotPropConfig {
  bool stretchChildOnInsert = 1;
  bool displayByDefault = 2;
  uint minChildren = 3;
  uint maxChildren = 4;
  bool allowPreferredValuesOnly = 5;
}

message NumberPropConfig {
  ParameterConfigControl control = 1;
  VariableData min = 2;
  VariableData max = 3;
  VariableData step = 4;
}

message InstanceSwapPreferredValue {
  InstanceSwapPreferredValueType type = 1;
  string key = 2;
}

enum InstanceSwapPreferredValueType {
  COMPONENT = 0;
  STATE_GROUP = 1;
}

enum WidgetEvent {
  MOUSE_DOWN = 0;
  CLICK = 1;
  TEXT_EDIT_END = 2;
  ATTACHED_STICKABLES_CHANGED = 3;
  STUCK_STATUS_CHANGED = 4;
}

enum WidgetInputBehavior {
  WRAP = 0;
  TRUNCATE = 1;
  MULTILINE = 2;
}

message WidgetMetadata {
  string pluginID = 1;
  string pluginVersionID = 2;
  string widgetName = 3;
  bool isResizable = 4;
  bool isRotatable = 5;
}

enum WidgetPropertyMenuItemType {
  ACTION = 0;
  SEPARATOR = 1;
  COLOR = 2;
  DROPDOWN = 3;
  COLOR_SELECTOR = 4;
  TOGGLE = 5;
  LINK = 6;
}

message WidgetPropertyMenuSelectorOption {
  string option = 1;
  string tooltip = 2;
}

enum WidgetInputTextNodeType {
  WIDGET_CONTROLLED = 0;
  RICH_TEXT = 1;
}

message WidgetPropertyMenuItem {
  string propertyName = 1;
  string tooltip = 2;
  WidgetPropertyMenuItemType itemType = 3;
  string icon = 4;
  WidgetPropertyMenuSelectorOption[] options = 5;
  string selectedOption = 6;
  bool isToggled = 7;
  string href = 8;
  bool allowCustomColor = 9;
}

enum CodeBlockLanguage {
  TYPESCRIPT = 0;
  CPP = 1;
  RUBY = 2;
  CSS = 3;
  JAVASCRIPT = 4;
  HTML = 5;
  JSON = 6;
  GRAPHQL = 7;
  PYTHON = 8;
  GO = 9;
  SQL = 10;
  SWIFT = 11;
  KOTLIN = 12;
  RUST = 13;
  BASH = 14;
  PLAINTEXT = 15;
  MARKDOWN = 16;
}

enum CodeBlockTheme {
  FIGJAM_DARK = 0;
  DRACULA = 1;
  DUOTONE_SEA = 2;
  DUOTONE_SPACE = 3;
  DUOTONE_EARTH = 4;
  DUOTONE_FOREST = 5;
  DUOTONE_LIGHT = 6;
}

enum SpecBlockType {
  DEFAULT = 0;
  PARAGRAPH = 1;
  HEADING_1 = 2;
  HEADING_2 = 3;
  HEADING_3 = 4;
  HEADING_4 = 5;
  HEADING_5 = 6;
  HEADING_6 = 7;
  CODE_BLOCK = 8;
  BLOCK_QUOTE = 9;
  HORIZONTAL_RULE = 10;
  ORDERED_LIST_ITEM = 11;
  UNORDERED_LIST_ITEM = 12;
  DOCUMENT = 13;
  TABLE = 14;
  TABLE_ROW = 15;
  TABLE_CELL = 16;
  TODO_LIST_ITEM_UNCHECKED = 17;
  TODO_LIST_ITEM_CHECKED = 18;
  IMAGE = 19;
  EMBED = 20;
}

enum InternalEnumForTest {
  OLD = 1;
}

message InternalDataForTest {
  int testFieldA = 1;
}

message StateGroupPropertyValueOrder {
  string property = 1;
  string[] values = 2;
}

enum BackfillError {
  NONE = 0;
  TRANSIENT_RETRYING = 1;
  PERMANENTLY_FAILED = 2;
  PASTE_FAILED = 3;
}

message PartialPasteAnnotation {
  bool isPartial = 1;
  uint64 annotatedAt = 2;
  BackfillError errorState = 3;
}

message VariantPropSpec {
  GUID propDefId = 1;
  string value = 2;
}

message TextListData {
  int listID = 1;
  BulletType bulletType = 2;
  int indentationLevel = 3;
  int lineNumber = 4;
}

enum BulletType {
  ORDERED = 0;
  UNORDERED = 1;
  INDENT = 2;
  NO_LIST = 3;
}

message TextLineData {
  LineType lineType = 1;
  int styleId = 10;
  int indentationLevel = 2;
  SourceDirectionality sourceDirectionality = 9;
  Directionality directionality = 3;
  DirectionalityIntent directionalityIntent = 4;
  int downgradeStyleId = 5;
  int consistencyStyleId = 6;
  int listStartOffset = 7;
  bool isFirstLineOfList = 8;
}

message DerivedTextLineData {
  Directionality directionality = 1;
}

enum LineType {
  PLAIN = 0;
  ORDERED_LIST = 1;
  UNORDERED_LIST = 2;
  BLOCKQUOTE = 3;
  HEADER = 4;
}

enum SourceDirectionality {
  AUTO = 0;
  LTR = 1;
  RTL = 2;
}

enum Directionality {
  LTR = 0;
  RTL = 1;
}

enum DirectionalityIntent {
  IMPLICIT = 0;
  EXPLICIT = 1;
}

message PrototypeInteraction {
  GUID id = 1;
  PrototypeEvent event = 2;
  PrototypeAction[] actions = 3;
  bool isDeleted = 4;
  int stateManagementVersion = 5;
}

message PrototypeEvent {
  InteractionType interactionType = 1;
  bool interactionMaintained = 2;
  float interactionDuration = 3;
  KeyTrigger keyTrigger = 4;
  string voiceEventPhrase = 5;
  float transitionTimeout = 6;
  float mediaHitTime = 7;
}

message PrototypeVariableTarget {
  VariableID id = 1;
  NodeFieldAlias nodeFieldAlias = 2;
}

message ConditionalActions {
  PrototypeAction[] actions = 1;
  VariableData condition = 2;
}

message PrototypeAction {
  GUID transitionNodeID = 1;
  TransitionType transitionType = 2;
  float transitionDuration = 3;
  EasingType easingType = 4;
  float transitionTimeout = 5;
  bool transitionShouldSmartAnimate = 6;
  ConnectionType connectionType = 7;
  Vector overlayRelativePosition = 9;
  NavigationType navigationType = 10;
  bool transitionPreserveScroll = 11;
  float[] easingFunction = 12;
  Vector extraScrollOffset = 13;
  bool transitionResetScrollPosition = 25;
  bool transitionResetInteractiveComponents = 26;
  bool transitionOverridesEnabled = 42;
  string connectionURL = 8;
  bool openUrlInNewTab = 18;
  VariableData linkParam = 34;
  CMSItemPageTarget cmsTarget = 35;
  GUID targetVariableID = 14;
  VariableAnyValue targetVariableValue = 15;
  PrototypeVariableTarget targetVariable = 19;
  VariableData targetVariableData = 20;
  MediaAction mediaAction = 16;
  bool transitionResetVideoPosition = 17;
  float mediaSkipToTime = 21;
  float mediaSkipByAmount = 22;
  float mediaPlaybackRate = 36;
  VariableData[] conditions = 23;
  ConditionalActions[] conditionalActions = 24;
  VariableSetID targetVariableSetID = 27;
  GUID targetVariableModeID = 28;
  string targetVariableSetKey = 29;
  VariableSetID variableSetTargetExtensionId = 38;
  AnimationType animationType = 30;
  GUID animationTargetId = 31;
  AnimationPhase animationPhase = 32;
  AnimationState animationState = 33;
  bool simpleLink = 37;
  AnimationTimelineAction animationTimelineAction = 39;
  GUID animationTimelineDefId = 41;
  float animationSkipToTime = 40;
}

enum AnimationPhase {
  IN = 0;
  OUT = 1;
}

enum AnimationType {
  NONE = 0;
  FADE = 1;
  SLIDE_FROM_LEFT = 2;
  SLIDE_FROM_RIGHT = 3;
  SLIDE_FROM_TOP = 4;
  SLIDE_FROM_BOTTOM = 5;
}

message AnimationState {
  float opacity = 1;
  Matrix transform = 2;
}

message PrototypeStartingPoint {
  string name = 1;
  string description = 2;
  string position = 3;
}

enum TriggerDevice {
  KEYBOARD = 0;
  UNKNOWN_CONTROLLER = 1;
  XBOX_ONE = 2;
  PS4 = 3;
  SWITCH_PRO = 4;
}

message KeyTrigger {
  int[] keyCodes = 1;
  TriggerDevice triggerDevice = 2;
}

message Hyperlink {
  string url = 1;
  GUID guid = 2;
  CMSItemPageTarget cmsTarget = 4;
  bool openInNewTab = 3;
}

message CMSItemPageTarget {
  GUID nodeId = 1;
  string cmsItemId = 2;
  string fieldSchemaId = 3;
}

enum MentionSource {
  DEFAULT = 0;
  COPY_DUPLICATE = 1;
  SILENT_INSERT = 2;
}

message Mention {
  GUID id = 1;
  string mentionedUserId = 2;
  string mentionedByUserId = 3;
  string fileKey = 4;
  MentionSource source = 5;
  uint64 mentionedUserIdInt = 6;
  uint64 mentionedByUserIdInt = 7;
  string mentionedUserGroupId = 8;
}

message EmbedData {
  string url = 1;
  string srcUrl = 2;
  string title = 3;
  string thumbnailUrl = 4;
  float width = 5;
  float height = 6;
  string embedType = 7;
  string thumbnailImageHash = 8;
  string faviconImageHash = 9;
  string provider = 10;
  string originalText = 11;
  string description = 12;
  string embedVersionId = 13;
  bool isPublishedSite = 14;
}

message StampData {
  string userId = 1;
  string votingSessionId = 2;
  string stampedByUserId = 3;
}

message LinkPreviewData {
  string url = 1;
  string title = 2;
  string provider = 3;
  string description = 4;
  string thumbnailImageHash = 5;
  string faviconImageHash = 6;
  float thumbnailImageWidth = 7;
  float thumbnailImageHeight = 8;
}

message Viewport {
  Rect canvasSpaceBounds = 1;
  bool pixelPreview = 2;
  float pixelDensity = 3;
  GUID canvasGuid = 4;
}

message Mouse {
  MouseCursor cursor = 1;
  Vector canvasSpaceLocation = 2;
  Rect canvasSpaceSelectionBox = 3;
  GUID canvasGuid = 4;
  uint cursorHiddenReason = 5;
}

struct Click {
  uint id;
  Vector point;
}

struct ScrollPosition {
  GUID node;
  Vector scrollOffset;
}

struct TriggeredOverlay {
  GUID overlayGuid;
  GUID hotspotGuid;
  GUID swapGuid;
}

message TriggeredOverlayData {
  GUID overlayGuid = 1;
  GUID hotspotGuid = 2;
  GUID swapGuid = 3;
  GUID prototypeInteractionGuid = 4;
  GUIDPath hotspotBlueprintId = 5;
}

message TriggeredSetVariableActionData {
  GUID nodeForFindingTopmostScreenId = 1;
  string targetVariableId = 2;
  string targetVariableData = 3;
  string resolvedVariableModes = 4;
}

message TriggeredSetVariableModeActionData {
  GUID nodeForFindingTopmostScreenId = 1;
  string targetVariableSetKey = 2;
  string targetVariableModeId = 3;
  VariableSetID targetVariableSetId = 4;
}

message VideoStateChangeData {
  GUID targetNodeId = 1;
  bool isPlaying = 2;
  bool isPlayingSound = 3;
  uint[] currentTimes = 4;
  uint actionTakenTimestamp = 5;
}

message EmbeddedPrototypeData {
  GUID nodeId = 1;
  uint sessionId = 2;
}

message PresentedState {
  GUID baseScreenID = 1;
  TriggeredOverlayData[] overlays = 2;
}

enum TransitionDirection {
  FORWARD = 0;
  REVERSE = 1;
}

message TopLevelPlaybackChange {
  PresentedState oldState = 1;
  PresentedState newState = 2;
  GUIDPath hotspotBlueprintID = 3;
  GUID interactionID = 4;
  bool isHotspotInNewPresentedState = 5;
  TransitionDirection direction = 6;
  GUIDPath instanceStablePath = 7;
}

message InstanceStateChange {
  GUID stateID = 1;
  GUID interactionID = 2;
  GUIDPath hotspotStablePath = 3;
  GUIDPath instanceStablePath = 4;
  PlaybackChangePhase phase = 5;
}

message TextCursor {
  Rect selectionBox = 1;
  GUID canvasGuid = 2;
  GUID textNodeGuid = 3;
}

message TextSelection {
  Rect[] selectionBoxes = 1;
  GUID canvasGuid = 2;
  GUID textNodeGuid = 3;
  Vector textSelectionRange = 4;
  GUID textNodeOrContainingIfGuid = 5;
  GUID tableCellRowId = 6;
  GUID tableCellColId = 7;
}

enum PlaybackChangePhase {
  INITIATED = 0;
  ABORTED = 1;
  COMMITTED = 2;
}

message PlaybackChangeKeyframe {
  PlaybackChangePhase phase = 1;
  float progress = 2;
  float timestamp = 3;
}

message StateMapping {
  GUIDPath stablePath = 1;
  TopLevelPlaybackChange lastTopLevelChange = 2;
  PlaybackChangeKeyframe lastTopLevelChangeStatus = 3;
  float timestamp = 4;
}

message ScrollMapping {
  GUIDPath blueprintID = 1;
  uint overlayIndex = 2;
  Vector scrollOffset = 3;
}

message PlaybackUpdate {
  TopLevelPlaybackChange lastTopLevelChange = 1;
  PlaybackChangeKeyframe lastTopLevelChangeStatus = 2;
  ScrollMapping[] scrollMappings = 3;
  float timestamp = 4;
  Vector pointerLocation = 5;
  bool isTopLevelFrameChange = 6;
  StateMapping[] stateMappings = 7;
}

message ChatMessage {
  string text = 1;
  string previousText = 2;
}

message VoiceMetadata {
  string connectedCallId = 1;
}

message AprilFunCursor {
  string id = 1;
  bool trailEnabled = 2;
}

message AprilFunFigPal {
  string customization = 1;
  string name = 2;
}

enum Heartbeat {
  FOREGROUND = 0;
  BACKGROUND = 1;
}

enum SitesViewState {
  FILE = 0;
  CODE = 1;
  DAKOTA = 2;
  SETTINGS = 3;
  INSERT = 4;
  VARIABLES = 5;
}

enum DesignFullPageViewState {
  NONE = 0;
  DESIGN_SYSTEM = 1;
  VARIABLES = 2;
}

message AgentInfo {
  string name = 1;
  string logo = 2;
  string oauthClientId = 3;
}

message UserChange {
  uint sessionID = 1;
  string stableSessionID = 44;
  bool connected = 2;
  string name = 3;
  Color color = 4;
  string imageURL = 5;
  Viewport viewport = 6;
  Mouse mouse = 7;
  GUID[] selection = 8;
  uint[] observing = 9;
  string deviceName = 10;
  Click[] recentClicks = 11;
  ScrollPosition[] scrollPositions = 12;
  TriggeredOverlay[] triggeredOverlays = 13;
  string userID = 14;
  GUID lastTriggeredHotspot = 15;
  GUID lastTriggeredPrototypeInteractionID = 16;
  uint lastTriggeredObjectAnimationIndex = 38;
  TriggeredOverlayData[] triggeredOverlaysData = 17;
  PlaybackUpdate[] playbackUpdates = 18;
  ChatMessage chatMessage = 19;
  VoiceMetadata voiceMetadata = 20;
  bool canWrite = 21;
  bool highFiveStatus = 22;
  InstanceStateChange[] instanceStateChanges = 23;
  TextCursor textCursor = 24;
  TextSelection textSelection = 25;
  uint connectedAtTimeS = 26;
  bool focusOnTextCursor = 27;
  Heartbeat heartbeat = 28;
  TriggeredSetVariableActionData[] triggeredSetVariableActionData = 29;
  VideoStateChangeData[] videoStateChangeData = 30;
  string clientID = 31;
  GUID focusedSlideId = 32;
  TriggeredSetVariableModeActionData[] triggeredSetVariableModeActionData = 33;
  AprilFunCursor aprilFunCursor = 34;
  EmbeddedPrototypeData[] embeddedPrototypeData = 35;
  GUID activeSlidesEmbeddablePrototype = 36;
  GUID[] activeEmbeddedPrototypes = 43;
  GUID activeCodeComponentId = 37;
  AprilFunFigPal aprilFunFigPal = 39;
  CollaborativeTextSelection collaborativeTextSelection = 40;
  SitesViewState sitesViewState = 41;
  NodeChatExchange[] nodeChatExchanges = 42;
  DesignFullPageViewState designFullPageViewState = 45;
  AgentInfo agentInfo = 46;
}

message InteractiveSlideElementChange {
  string userID = 1;
  string anonymousUserID = 2;
  GUID nodeID = 3;
  string responseData = 4;
}

message NodeStatusChange {
  GUID[] nodeIds = 1;
  SectionStatusInfo statusInfo = 2;
}

message BuzzApprovalAssetEntry {
  GUID assetNodeId = 1;
  bool approved = 2;
}

message BuzzApprovalChange {
  BuzzApprovalAssetEntry[] assetEntries = 1;
  GUID canvasGridNodeId = 2;
  string requestId = 3;
}

enum SceneGraphQueryBehavior {
  DEFAULT = 0;
  CONTAINING_PAGE = 1;
  PLUGIN = 2;
}

enum SceneGraphQueryMode {
  ADD = 0;
  SET = 1;
}

message SceneGraphQuery {
  GUID startingNode = 1;
  uint depth = 2;
  SceneGraphQueryBehavior behavior = 3;
}

message NodeChangesMetadata {
  uint blobsFieldOffset = 1;
}

message CursorReaction {
  string imageUrl = 1;
}

message TimerInfo {
  bool isPaused = 1;
  uint timeRemainingMs = 2;
  uint totalTimeMs = 3;
  uint timerID = 4;
  string setBy = 5;
  uint songID = 6;
  uint lastReceivedSongTimestampMs = 7;
  string songUUID = 8;
}

message MusicInfo {
  bool isPaused = 1;
  uint messageID = 2;
  string songID = 3;
  uint lastReceivedSongTimestampMs = 4;
  bool isStopped = 5;
}

message PresenterNomination {
  uint sessionID = 1;
  bool isCancelled = 2;
}

message PresenterInfo {
  uint sessionID = 1;
  PresenterNomination nomination = 2;
  bool isReconnected = 3;
}

message ClientBroadcast {
  uint sessionID = 1;
  CursorReaction cursorReaction = 2;
  TimerInfo timer = 3;
  PresenterInfo presenter = 4;
  PresenterInfo prototypePresenter = 5;
  MusicInfo music = 6;
}

enum PasteAssetType {
  UNKNOWN = 0;
  VARIABLE = 1;
  STYLE_PROPERTIES = 2;
  STYLE_PROPERTIES_FILL = 3;
  STYLE_PROPERTIES_STROKE = 4;
  STYLE_PROPERTIES_EFFECT = 5;
}

message Message {
  MessageType type = 1;
  uint sessionID = 2;
  string stableSessionID = 42;
  uint ackID = 3;
  bool isRetransmission = 37;
  NodeChange[] nodeChanges = 4;
  UserChange[] userChanges = 5;
  InteractiveSlideElementChange interactiveSlideElementChange = 32;
  NodeStatusChange nodeStatusChange = 36;
  BuzzApprovalChange buzzApprovalChange = 44;
  Blob[] blobs = 6;
  uint blobBaseIndex = 30;
  string signalName = 7;
  Access access = 8;
  string styleSetName = 9;
  StyleSetType styleSetType = 10;
  StyleSetContentType styleSetContentType = 11;
  int pasteID = 12;
  Vector pasteOffset = 13;
  string pasteFileKey = 14;
  string signalPayload = 15;
  SceneGraphQuery[] sceneGraphQueries = 16;
  NodeChangesMetadata nodeChangesMetadata = 17;
  uint fileVersion = 18;
  bool pasteIsPartiallyOutsideEnclosingFrame = 19;
  GUID pastePageId = 20;
  bool isCut = 21;
  Message[] localUndoStack = 22;
  Message[] localRedoStack = 23;
  ClientBroadcast[] broadcasts = 24;
  uint reconnectSequenceNumber = 25;
  string pasteBranchSourceFileKey = 26;
  EditorType pasteEditorType = 27;
  string postSyncActions = 28;
  GUID[] publishedAssetGuids = 29;
  bool dirtyFromInitialLoad = 31;
  ClipboardSelectionRegion[] clipboardSelectionRegions = 33;
  EncodedOffsetsIndex encodedOffsetsIndex = 34;
  bool hasRepeatingContent = 35;
  uint64 sentTimestamp = 38;
  AnnotationCategory[] annotationCategories = 39;
  ClientRenderedMetadata clientRenderedMetadata = 40;
  PasteAssetType pasteAssetType = 41;
  ObjectAnimationList objectAnimations = 43;
  SceneGraphQueryMode sceneGraphQueryMode = 45;
}

message EncodedOffsetsIndex {
  uint nodeChangesFieldOffset = 1;
  uint nodeChangesFieldLength = 2;
  uint blobsFieldOffset = 3;
  GUIDAndEncodedOffset[] nodeChangeOffsets = 4;
}

struct GUIDAndEncodedOffset {
  GUID guid;
  uint offset;
}

message DiffChunk {
  uint[] nodeChanges = 1;
  NodePhase phase = 2;
  NodeChange displayNode = 3;
  GUID canvasId = 4;
  string canvasName = 5;
  bool canvasIsInternal = 6;
  uint[] chunksAffectingThisChunk = 7;
  NodeChange[] basisParentHierarchy = 8;
  NodeChange[] parentHierarchy = 9;
  GUID[] basisParentHierarchyGuids = 10;
  GUID[] parentHierarchyGuids = 11;
}

enum DiffType {
  BRANCHING = 0;
  NODE_CHANGES_ONLY = 1;
}

message DiffPayload {
  NodeChange[] nodeChanges = 1;
  Blob[] blobs = 2;
  DiffChunk[] diffChunks = 3;
  NodeChange[] diffBasis = 4;
  NodeChange[] basisParentNodeChanges = 5;
  NodeChange[] parentNodeChanges = 6;
  DiffType diffType = 7;
}

enum RichMediaType {
  ANIMATED_IMAGE = 0;
  VIDEO = 1;
}

message RichMediaData {
  string mediaHash = 1;
  RichMediaType richMediaType = 2;
}

enum VariableDataType {
  BOOLEAN = 0;
  FLOAT = 1;
  STRING = 2;
  ALIAS = 3;
  COLOR = 4;
  EXPRESSION = 5;
  MAP = 6;
  SYMBOL_ID = 7;
  FONT_STYLE = 8;
  TEXT_DATA = 9;
  INVALID = 10;
  NODE_FIELD_ALIAS = 11;
  CMS_ALIAS = 12;
  PROP_REF = 13;
  IMAGE = 14;
  MANAGED_STRING_ALIAS = 15;
  LINK = 16;
  JS_RUNTIME_ALIAS = 17;
  SLOT_CONTENT_ID = 18;
  DATE = 19;
  KEYFRAME_TRACK_ID = 20;
  KEYFRAME_TRACK_PARAMETER_DATA = 21;
  EASING = 22;
  TIMING = 23;
  VECTOR = 24;
  COLOR_ARRAY = 25;
  LINE = 26;
  CIRCLE = 27;
  ROTATION_3D = 28;
  CIRCLE_POINT = 29;
  GRADIENT = 30;
  COLOR_POINT = 31;
}

enum VariableResolvedDataType {
  BOOLEAN = 0;
  FLOAT = 1;
  STRING = 2;
  COLOR = 4;
  MAP = 5;
  SYMBOL_ID = 6;
  FONT_STYLE = 7;
  TEXT_DATA = 8;
  IMAGE = 9;
  LINK = 10;
  JS_RUNTIME_ALIAS = 11;
  SLOT_CONTENT_ID = 12;
  KEYFRAME_TRACK_ID = 13;
  KEYFRAME_TRACK_PARAMETER_DATA = 14;
  EASING = 15;
  TIMING = 16;
  VECTOR = 17;
  COLOR_ARRAY = 18;
  LINE = 19;
  CIRCLE = 20;
  ROTATION_3D = 21;
  CIRCLE_POINT = 22;
  GRADIENT = 23;
  COLOR_POINT = 24;
}

message VariableAnyValue {
  bool boolValue = 1;
  string textValue = 2;
  float floatValue = 3;
  VariableID alias = 4;
  Color colorValue = 5;
  Expression expressionValue = 6;
  VariableMap mapValue = 7;
  SymbolId symbolIdValue = 8;
  VariableFontStyle fontStyleValue = 9;
  TextData textDataValue = 10;
  NodeFieldAlias nodeFieldAliasValue = 11;
  CMSAlias cmsAliasValue = 12;
  PropRefValue propRefValue = 13;
  ImageParameterValue imageValue = 14;
  ManagedStringAlias managedStringAliasValue = 15;
  Hyperlink linkValue = 16;
  JsRuntimeAlias jsRuntimeAliasValue = 17;
  SlotContentId slotContentIdValue = 18;
  KeyframeTrackId keyframeTrackIdValue = 19;
  KeyframeTrackParameterValue keyframeTrackParameterValue = 20;
  EasingData easingValue = 21;
  Vector vectorValue = 22;
  ColorArray colorArrayValue = 23;
  Line lineValue = 24;
  Circle circleValue = 25;
  Rotation3D rotation3DValue = 26;
  CirclePoint circlePointValue = 27;
  Gradient gradientValue = 28;
  ColorPoint colorPointValue = 29;
}

enum ExpressionFunction {
  ADDITION = 0;
  SUBTRACTION = 1;
  RESOLVE_VARIANT = 2;
  MULTIPLY = 3;
  DIVIDE = 4;
  EQUALS = 5;
  NOT_EQUAL = 6;
  LESS_THAN = 7;
  LESS_THAN_OR_EQUAL = 8;
  GREATER_THAN = 9;
  GREATER_THAN_OR_EQUAL = 10;
  AND = 11;
  OR = 12;
  NOT = 13;
  STRINGIFY = 14;
  TERNARY = 15;
  VAR_MODE_LOOKUP = 16;
  NEGATE = 17;
  IS_TRUTHY = 18;
  KEYFRAME = 19;
  COMPOSE_COLOR = 20;
}

message Expression {
  ExpressionFunction expressionFunction = 1;
  VariableData[] expressionArguments = 2;
}

message VariableMapValue {
  string key = 1;
  VariableData value = 2;
  GUID guidKey = 3;
}

message VariableMap {
  VariableMapValue[] values = 1;
}

message ColorArray {
  VariableData[] colors = 1;
}

message VariableFontStyle {
  VariableData asString = 1;
  VariableData asFloat = 2;
  VariableData asVariations = 3;
}

message ImageParameterValue {
  Image image = 1;
  Image imageThumbnail = 2;
  Image animatedImage = 6;
  string altText = 3;
  uint originalImageHeight = 4;
  uint originalImageWidth = 5;
  uint animationFrame = 7;
}

message ThumbnailInfo {
  GUID nodeID = 1;
  string thumbnailVersion = 2;
}

message AiCanvasPrompt {
  string userPrompt = 1;
  string authorId = 2;
  GUID[] parentNodeIds = 3;
}

message NodeFieldAlias {
  GUIDPath stablePathToNode = 1;
  NodeFieldAliasType nodeField = 2;
  string indexOrKey = 3;
}

enum NodeFieldAliasType {
  MISSING = 0;
  COMPONENT_PROP_ASSIGNMENTS = 1;
}

message CMSAlias {
  string collectionId = 1;
  string itemId = 2;
  string fieldId = 3;
  VariableDataType type = 4;
}

message JsRuntimeAlias {
  string lookupKey = 1;
}

message PropRefValue {
  GUID defId = 1;
}

message ManagedStringId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ManagedStringPlaceholderMapEntry {
  string key = 1;
  string value = 2;
}

message SlotContentId {
  GUID guid = 1;
}

message ManagedStringAlias {
  ManagedStringId managedStringId = 1;
  ManagedStringPlaceholderMapEntry[] placeholderValues = 2;
}

message KeyframeTrackId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message AnimationPresetId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ToolId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CustomEffectId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message TRSSTransform2D {
  Vector translation = 1;
  float rotation = 2;
  Vector scale = 3;
  float shearX = 4;
}

message VariableData {
  VariableAnyValue value = 1;
  VariableDataType dataType = 2;
  VariableResolvedDataType resolvedDataType = 3;
}

message VariableSetMode {
  GUID id = 1;
  string name = 2;
  string sortPosition = 3;
  VariableSetID parentVariableSetId = 4;
  GUID parentModeId = 5;
}

message VariableDataValues {
  VariableDataValuesEntry[] entries = 1;
}

message VariableDataValuesEntry {
  GUID modeID = 1;
  VariableData variableData = 2;
}

enum VariableScope {
  ALL_SCOPES = 0;
  TEXT_CONTENT = 1;
  CORNER_RADIUS = 2;
  WIDTH_HEIGHT = 3;
  GAP = 4;
  ALL_FILLS = 5;
  FRAME_FILL = 6;
  SHAPE_FILL = 7;
  TEXT_FILL = 8;
  STROKE = 9;
  STROKE_FLOAT = 10;
  EFFECT_FLOAT = 11;
  EFFECT_COLOR = 12;
  OPACITY = 13;
  FONT_STYLE = 14;
  FONT_FAMILY = 15;
  FONT_SIZE = 16;
  LINE_HEIGHT = 17;
  LETTER_SPACING = 18;
  PARAGRAPH_SPACING = 19;
  PARAGRAPH_INDENT = 20;
  FONT_VARIATIONS = 21;
  TRANSFORM = 22;
}

message KeyframeAnyValue {
  float floatValue = 1;
  Color colorValue = 2;
  TextData textDataValue = 3;
  Vector vectorValue = 4;
}

enum KeyframeValueType {
  FLOAT = 0;
  INVALID = 1;
  COLOR = 2;
  TEXT_DATA = 3;
  VECTOR = 4;
}

message KeyframeValueData {
  KeyframeAnyValue value = 1;
  KeyframeValueType valueType = 2;
}

enum KeyframeTrackParameterType {
  INVALID = 0;
  MANUAL = 1;
  ANIMATION_PRESET = 2;
}

message ManualKeyframeTrackParameter {
  KeyframeTrackId keyframeTrackId = 1;
  GUID timelineDefId = 2;
}

message AnimationPresetKeyframeTrackParameter {
  AnimationPresetId animationPresetId = 1;
  KeyframeTrackId keyframeTrackId = 2;
  GUID timelineDefId = 3;
}

message KeyframeTrackAnyParameter {
  ManualKeyframeTrackParameter manual = 1;
  AnimationPresetKeyframeTrackParameter animationPreset = 2;
  GUID animationStyleBindingId = 3;
}

message KeyframeTrackParameter {
  KeyframeTrackAnyParameter value = 1;
  KeyframeTrackParameterType type = 2;
}

message KeyframeTrackParameterValue {
  KeyframeTrackParameter[] parameters = 1;
}

message AnimationPresets {
  AnimationPresetData[] presets = 1;
}

message AnimationPresetData {
  AnimationPresetId animationPresetId = 1;
  GUID timelineDefId = 2;
}

message StyleAnimation {
  AnimationPresetId animationPresetId = 1;
}

message StyleIdForAnimation {
  GUID id = 1;
  GUID timelineDefId = 2;
  StyleId animationStyleId = 3;
  int64 timelineOffset = 4;
}

message Tools {
  ToolData[] tools = 1;
}

message ToolData {
  ToolId toolId = 1;
  CodeComponentId backingCodeComponentId = 2;
  ComponentPropAssignment[] componentPropAssignments = 3;
}

message CustomEffects {
  CustomEffectData[] customEffects = 1;
}

message CustomEffectData {
  CustomEffectId customEffectId = 1;
}

message SpringParams {
  float stiffness = 1;
  float damping = 2;
  float mass = 3;
}

message TransitionEasingAnyValue {
  SpringParams springEasing = 1;
  BezierHandles bezierEasing = 2;
}

message EasingData {
  EasingType easingType = 1;
  TransitionEasingAnyValue easingValue = 2;
}

message TransitionOverride {
  GUID id = 1;
  float duration = 2;
  VariableData durationVar = 3;
  float delay = 4;
  VariableData delayVar = 5;
  EasingData easing = 6;
  VariableData easingVar = 7;
  uint64 createdAtMs = 8;
  GUID[] interactionIDs = 9;
  bool disabled = 10;
}

message TransitionOverrideData {
  TransitionOverride[] all = 1;
  TransitionOverridePropMap propertyOverrides = 2;
}

enum TransitionOverrideProp {
  ALL = 0;
  OPACITY = 1;
  TRANSLATION = 2;
  ROTATION = 3;
  SCALE = 4;
}

enum TransitionOverrideBindingTopLevelField {
  MISSING = 0;
  PARAMETER_CONSUMPTION_MAP = 1;
  EFFECT_DATA = 2;
  FILL_PAINT_DATA = 3;
  STROKE_PAINT_DATA = 4;
}

message TransitionOverrideBindingLocation {
  TransitionOverrideBindingTopLevelField topLevelField = 1;
  int parameterFieldValue = 2;
  int index = 3;
  int effectParametrizedFieldValue = 4;
}

enum KeyframeBindingEffectParametrizedField {
  MISSING = 0;
  OFFSET_X = 1;
  OFFSET_Y = 2;
  RADIUS = 3;
  SPREAD = 4;
  COLOR = 5;
  REFRACTION_RADIUS = 6;
  SPECULAR_ANGLE = 7;
  SPECULAR_INTENSITY = 8;
  CHROMATIC_ABERRATION = 9;
  SPLAY = 10;
  REFRACTION_INTENSITY = 11;
  START_RADIUS = 12;
  START_OFFSET_X = 13;
  START_OFFSET_Y = 14;
  END_OFFSET_X = 15;
  END_OFFSET_Y = 16;
  NOISE_SIZE_X = 17;
  NOISE_SIZE_Y = 18;
  DENSITY = 19;
  EFFECT_OPACITY = 20;
  SECONDARY_COLOR = 21;
}

message NodeContentsKeyframeBindingLocation {
  TransitionOverrideBindingTopLevelField topLevelField = 1;
  VariableField parameterFieldValue = 2;
  int index = 3;
  KeyframeBindingEffectParametrizedField effectParametrizedFieldValue = 4;
}

message TransitionOverridePropMap {
  TransitionOverridePropMapEntry[] entries = 1;
}

message TransitionOverridePropMapEntry {
  TransitionOverrideProp prop = 1;
  TransitionOverride[] overrides = 2;
  TransitionOverrideBindingLocation bindingLocation = 3;
  NodeContentsKeyframeBindingLocation nodeContentsBindingLocation = 4;
}

enum CodeSyntaxPlatform {
  WEB = 0;
  ANDROID = 1;
  iOS = 2;
}

message OptionalVector {
  Vector value = 1;
}

enum HTMLTag {
  AUTO = 0;
  ARTICLE = 1;
  SECTION = 2;
  NAV = 3;
  ASIDE = 4;
  H1 = 5;
  H2 = 6;
  H3 = 7;
  H4 = 8;
  H5 = 9;
  H6 = 10;
  HGROUP = 11;
  HEADER = 12;
  FOOTER = 13;
  ADDRESS = 14;
  P = 15;
  HR = 16;
  PRE = 17;
  BLOCKQUOTE = 18;
  OL = 19;
  UL = 20;
  MENU = 21;
  LI = 22;
  DL = 23;
  DT = 24;
  DD = 25;
  FIGURE = 26;
  FIGCAPTION = 27;
  MAIN = 28;
  DIV = 29;
  A = 30;
  EM = 31;
  STRONG = 32;
  SMALL = 33;
  S = 34;
  CITE = 35;
  Q = 36;
  DFN = 37;
  ABBR = 38;
  RUBY = 39;
  RT = 40;
  RP = 41;
  DATA = 42;
  TIME = 43;
  CODE = 44;
  VAR = 45;
  SAMP = 46;
  KBD = 47;
  SUB = 48;
  SUP = 49;
  I = 50;
  B = 51;
  U = 52;
  MARK = 53;
  BDI = 54;
  BDO = 55;
  SPAN = 56;
  BR = 57;
  WBR = 58;
  PICTURE = 59;
  SOURCE = 60;
  IMG = 61;
  FORM = 62;
  LABEL = 63;
  INPUT = 64;
  BUTTON = 65;
  SELECT = 66;
  DATALIST = 67;
  OPTGROUP = 68;
  OPTION = 69;
  TEXTAREA = 70;
  OUTPUT = 71;
  PROGRESS = 72;
  METER = 73;
  FIELDSET = 74;
  LEGEND = 75;
  VIDEO = 76;
}

enum ARIARole {
  AUTO = 0;
  NONE = 52;
  APPLICATION = 30;
  BANNER = 67;
  COMPLEMENTARY = 68;
  CONTENTINFO = 69;
  FORM = 70;
  MAIN = 71;
  NAVIGATION = 72;
  REGION = 73;
  SEARCH = 74;
  SEPARATOR = 13;
  ARTICLE = 31;
  COLUMNHEADER = 35;
  DEFINITION = 36;
  DIRECTORY = 38;
  DOCUMENT = 39;
  GROUP = 44;
  HEADING = 45;
  IMG = 46;
  LIST = 48;
  LISTITEM = 49;
  MATH = 50;
  NOTE = 53;
  PRESENTATION = 55;
  ROW = 56;
  ROWGROUP = 57;
  ROWHEADER = 58;
  TABLE = 62;
  TOOLBAR = 65;
  BUTTON = 1;
  CHECKBOX = 2;
  GRIDCELL = 3;
  LINK = 4;
  MENUITEM = 5;
  MENUITEMCHECKBOX = 6;
  MENUITEMRADIO = 7;
  OPTION = 8;
  PROGRESSBAR = 9;
  RADIO = 10;
  SCROLLBAR = 11;
  SLIDER = 14;
  SPINBUTTON = 15;
  TAB = 17;
  TABPANEL = 18;
  TEXTBOX = 19;
  TREEITEM = 20;
  COMBOBOX = 21;
  GRID = 22;
  LISTBOX = 23;
  MENU = 24;
  MENUBAR = 25;
  RADIOGROUP = 26;
  TABLIST = 27;
  TREE = 28;
  TREEGRID = 29;
  TOOLTIP = 66;
  ALERT = 75;
  LOG = 76;
  MARQUEE = 77;
  STATUS = 78;
  TIMER = 79;
  ALERTDIALOG = 80;
  DIALOG = 81;
  SEARCHBOX = 12;
  SWITCH = 16;
  BLOCKQUOTE = 32;
  CAPTION = 33;
  CELL = 34;
  DELETION = 37;
  EMPHASIS = 40;
  FEED = 41;
  FIGURE = 42;
  GENERIC = 43;
  INSERTION = 47;
  METER = 51;
  PARAGRAPH = 54;
  STRONG = 59;
  SUBSCRIPT = 60;
  SUPERSCRIPT = 61;
  TERM = 63;
  TIME = 64;
  IMAGE = 82;
  HEADING_1 = 83;
  HEADING_2 = 84;
  HEADING_3 = 85;
  HEADING_4 = 86;
  HEADING_5 = 87;
  HEADING_6 = 88;
  HEADER = 89;
  FOOTER = 90;
  SIDEBAR = 91;
  SECTION = 92;
  MAINCONTENT = 93;
  TABLE_CELL = 94;
  WIDGET = 95;
}

message MigrationStatus {
  bool dsdCleanup = 1;
}

message NodeFieldMap {
  NodeFieldMapEntry[] entries = 1;
}

message NodeFieldMapEntry {
  GUID guid = 1;
  uint field = 2;
  uint lastModifiedSequenceNumber = 3;
}

enum ColorProfile {
  SRGB = 0;
  DISPLAY_P3 = 1;
}

enum DocumentColorProfile {
  LEGACY = 0;
  SRGB = 1;
  DISPLAY_P3 = 2;
}

enum ChildReadingDirection {
  NONE = 0;
  LEFT_TO_RIGHT = 1;
  RIGHT_TO_LEFT = 2;
}

message ARIAAttributeAnyValue {
  bool boolValue = 1;
  string stringValue = 2;
  float floatValue = 3;
  int intValue = 4;
  string[] stringArrayValue = 5;
}

enum ARIAAttributeDataType {
  BOOLEAN = 0;
  STRING = 1;
  FLOAT = 2;
  INT = 3;
  STRING_LIST = 4;
}

message ARIAAttributeData {
  ARIAAttributeDataType type = 1;
  ARIAAttributeAnyValue value = 2;
}

message ARIAAttributesMap {
  ARIAAttributesMapEntry[] entries = 1;
}

message ARIAAttributesMapEntry {
  string attribute = 1;
  ARIAAttributeData value = 2;
}

message HandoffStatusMapEntry {
  GUID guid = 1;
  SectionStatusInfo handoffStatus = 2;
}

message HandoffStatusMap {
  HandoffStatusMapEntry[] entries = 1;
}

message EditScopeInfo {
  EditScopeStack[] editScopeStacks = 1;
  EditScopeSnapshot[] snapshots = 2;
}

message EditScopeSnapshot {
  EditScopeStack[] frames = 1;
  uint[] nodeChangeFieldNumbers = 2;
}

message EditScopeStack {
  EditScope[] stack = 1;
}

message EditScope {
  EditScopeType type = 1;
  string label = 2;
  EditorType editorType = 3;
}

enum EditScopeType {
  INVALID = 0;
  TEST_SETUP = 1;
  USER = 2;
  PLUGIN = 3;
  SYSTEM = 4;
  REST_API = 5;
  ONBOARDING = 6;
  AUTOSAVE = 7;
  AI = 8;
}

enum SectionPresetState {
  INSERTED = 0;
  USER_EDITED = 1;
}

enum EmojiImageSet {
  APPLE = 0;
  NOTO = 1;
}

enum SelectionRegionFocusType {
  NONE = 0;
  PRIMARY = 1;
  SECONDARY = 2;
}

message SectionPresetInfo {
  uint64 shelfId = 1;
  uint64 templateId = 2;
  string templateName = 3;
  SectionPresetState state = 4;
}

message ClipboardSelectionRegion {
  GUID parent = 1;
  GUID[] nodes = 2;
  Vector enclosingFrameOffset = 3;
  bool pasteIsPartiallyOutsideEnclosingFrame = 4;
  SelectionRegionFocusType focusType = 5;
}

enum FirstDraftKitType {
  LOCAL = 0;
  LIBRARY = 1;
  NONE = 2;
}

message FirstDraftKit {
  string key = 1;
  FirstDraftKitType type = 2;
}

message FirstDraftData {
  string generationId = 1;
  FirstDraftKit kit = 2;
}

enum FirstDraftKitElementType {
  NONE = 0;
  BUILDING_BLOCK = 1;
  GROUPED_COMPONENT = 2;
}

message FirstDraftKitElementData {
  FirstDraftKitElementType type = 1;
}

enum PlatformShapeProperty {
  FILL = 0;
  STROKE = 1;
  TEXT = 2;
  STROKE_COLOR = 3;
}

enum PlatformShapeBehaviorType {
  SHAPE = 0;
  CONTAINER = 1;
  ADVANCED_CONTAINER = 2;
}

message PlatformShapePropertyMapEntry {
  PlatformShapeProperty property = 1;
  GUIDPath[] nodePaths = 2;
}

message PlatformShapeDefinition {
  PlatformShapePropertyMapEntry[] propertyMapEntries = 1;
  PlatformShapeBehaviorType behaviorType = 2;
  GUIDPath thumbnailNode = 3;
}

message NodeBehaviors {
  LinkBehavior link = 1;
  AppearBehavior appear = 2;
  HoverBehavior hover = 3;
  PressBehavior press = 4;
  FocusBehavior focus = 5;
  ScrollParallaxBehavior scrollParallax = 6;
  ScrollTransformBehavior scrollTransform = 7;
  CursorBehavior cursor = 8;
  MarqueeBehavior marquee = 9;
  CodeBehavior[] code = 10;
}

message BehaviorTransition {
  EasingType easingType = 1;
  float[] easingFunction = 2;
  float transitionDuration = 3;
  float delay = 4;
  VariableData transitionDurationVar = 5;
  VariableData delayVar = 6;
}

enum AppearBehaviorTrigger {
  PAGE_LOAD = 1;
  THIS_LAYER_IN_VIEW = 2;
  OTHER_LAYER_IN_VIEW = 3;
  SCROLL_DIRECTION = 4;
}

enum RelativeDirection {
  UP = 1;
  DOWN = 2;
  LEFT = 3;
  RIGHT = 4;
}

message AppearBehavior {
  AppearBehaviorTrigger trigger = 1;
  RelativeDirection direction = 2;
  GUID otherLayer = 3;
  BehaviorTransition enterTransition = 4;
  NodeChange enterState = 5;
  BehaviorTransition exitTransition = 6;
  NodeChange exitState = 7;
  bool playsOnce = 8;
  VariableData playsOnceVar = 9;
  bool isDeleted = 10;
}

message HoverBehavior {
  BehaviorTransition transition = 1;
  NodeChange state = 2;
  bool isDeleted = 3;
}

message PressBehavior {
  BehaviorTransition transition = 1;
  NodeChange state = 2;
  bool isDeleted = 3;
}

message FocusBehavior {
  BehaviorTransition transition = 1;
  NodeChange state = 2;
  bool isDeleted = 3;
}

message ScrollParallaxBehavior {
  ScrollDirection axis = 1;
  float speed = 2;
  bool relativeToPage = 3;
  VariableData speedVar = 4;
  bool isDeleted = 5;
}

enum ScrollTransformBehaviorTrigger {
  PAGE_HEIGHT = 1;
  THIS_LAYER_IN_VIEW = 2;
  OTHER_LAYER_IN_VIEW = 3;
}

message ScrollTransformBehavior {
  ScrollTransformBehaviorTrigger trigger = 1;
  GUID otherLayer = 2;
  BehaviorTransition transition = 3;
  NodeChange fromState = 4;
  NodeChange toState = 5;
  bool playsOnce = 6;
  bool playsOnceVar = 7;
  VariableData playsOnceVar2 = 8;
  bool isDeleted = 9;
}

message CursorBehavior {
  float hotspotX = 1;
  float hotspotY = 2;
  GUID cursorGuid = 3;
  bool isDeleted = 4;
}

message MarqueeBehavior {
  RelativeDirection direction = 1;
  float speed = 2;
  bool shouldLoopInfinitely = 3;
  VariableData speedVar = 4;
  VariableData shouldLoopInfinitelyVar = 5;
  VariableData pauseOnHover = 6;
  bool isDeleted = 7;
}

message CodeBehavior {
  CodeComponentId codeComponentId = 1;
  ComponentPropAssignment[] componentPropAssignments = 2;
  bool isDeleted = 3;
}

message ClientRenderedMetadata {
  string loadID = 1;
  string trackingSessionId = 2;
  uint trackingSessionSequenceId = 3;
  string reconnectID = 4;
}

enum LinkBehaviorType {
  URL = 1;
  PAGE = 2;
}

message LinkBehavior {
  LinkBehaviorType type = 1;
  string url = 2;
  GUID page = 3;
  bool openInNewWindow = 4;
}

message VariableIdOrVariableOverrideId {
  VariableID variableId = 1;
  VariableOverrideId variableOverrideId = 2;
}

struct IndexFontVariationAxis {
  string tag;
  string name;
  float min;
  float max;
  float defaultValue;
}

struct IndexFontVariationAxisValue {
  string tag;
  float value;
}

message IndexFontStyle {
  string name = 1;
  string postscript = 2;
  float weight = 3;
  bool italic = 4;
  float stretch = 5;
  IndexFontVariationAxisValue[] variationAxisValues = 6;
}

message IndexFontFile {
  string filename = 1;
  uint version = 2;
  string family = 3;
  IndexFontStyle[] styles = 4;
  IndexFontVariationAxis[] variationAxes = 5;
  bool useFontOpticalSize = 6;
}

struct IndexFamilyRename {
  string oldFamily;
  string newFamily;
}

struct IndexStyleRename {
  string oldStyle;
  string newStyle;
}

struct IndexFamilyStylesRename {
  string familyName;
  IndexStyleRename[] styleRenames;
}

struct IndexRenames {
  IndexFamilyRename[] family;
  IndexFamilyStylesRename[] style;
}

struct IndexEmojiSequence {
  uint[] codepoints;
}

struct IndexEmojis {
  uint revision;
  uint[] sizes;
  IndexEmojiSequence[] sequences;
}

message FontIndex {
  uint schemaVersion = 1;
  IndexFontFile[] files = 2;
  IndexRenames renames = 3;
  IndexEmojis emojis = 4;
}

message SlideThemeData {
  ThemeID themeID = 1;
  string version = 2;
}

enum SlideNumber {
  NONE = 0;
  SLIDE = 1;
  SECTION = 2;
  SUBSECTION = 3;
  TOTAL_WITHIN_DECK = 4;
  TOTAL_WITHIN_SECTION = 5;
}

enum NodeChatMessageType {
  USER_MESSAGE = 0;
  ASSISTANT_MESSAGE = 1;
  TOOL_MESSAGE = 2;
  SYSTEM_MESSAGE = 3;
}

message NodeChatMessage {
  GUID id = 1;
  NodeChatMessageType type = 2;
  string userId = 3;
  string textContent = 4;
  uint sentAt = 5;
  NodeChatToolCall[] toolCalls = 6;
  NodeChatToolResult[] toolResults = 7;
  uint64 sentAt64 = 8;
}

message NodeChatToolCall {
  string toolCallId = 1;
  string toolName = 2;
  string argsJson = 3;
}

message NodeChatToolResult {
  string toolCallId = 1;
  string toolName = 2;
  string resultJson = 3;
}

message NodeChatExchange {
  GUID node = 1;
  NodeChatMessage[] messages = 2;
  bool isTyping = 3;
  FileUpdate[] fileUpdates = 4;
}

message NodeChatCompressionState {
  uint startIndex = 1;
  string summary = 2;
}

message FileUpdate {
  string name = 1;
  string contents = 2;
  bool isDeleted = 3;
}

message AIChatContentPart {
  AIChatContentPartType type = 1;
  AIChatContentPartAnyValue value = 2;
}

enum AIChatContentPartType {
  INVALID = 0;
  TEXT = 1;
  SELECTED_NODE_IDS = 2;
}

message AIChatContentPartAnyValue {
  string textValue = 1;
  string[] selectedNodeIds = 2;
}

enum AIChatMessageRole {
  USER = 0;
  ASSISTANT = 1;
  TOOL = 2;
  SYSTEM = 3;
}

message AIChatMessage {
  uint createdAtMs = 1;
  AIChatMessageRole role = 2;
  AIChatContentPart[] content = 3;
  string clientId = 4;
  uint64 createdAtMs64 = 5;
}

message AIChatThread {
  AIChatMessage[] messages = 1;
}

enum CooperTemplateType {
  CUSTOM = 0;
  TWITTER_POST = 1;
  LINKEDIN_POST = 2;
  INSTA_POST_SQUARE = 3;
  INSTA_POST_PORTRAIT = 4;
  INSTA_STORY = 5;
  INSTA_AD = 6;
  FACEBOOK_POST = 7;
  FACEBOOK_COVER_PHOTO = 8;
  FACEBOOK_EVENT_COVER = 9;
  FACEBOOK_AD_PORTRAIT = 10;
  FACEBOOK_AD_SQUARE = 11;
  PINTEREST_AD_PIN = 12;
  TWITTER_BANNER = 13;
  LINKEDIN_POST_SQUARE = 15;
  LINKEDIN_POST_PORTRAIT = 16;
  LINKEDIN_POST_LANDSCAPE = 17;
  LINKEDIN_PROFILE_BANNER = 18;
  LINKEDIN_ARTICLE_BANNER = 19;
  LINKEDIN_AD_LANDSCAPE = 20;
  LINKEDIN_AD_SQUARE = 21;
  LINKEDIN_AD_VERTICAL = 22;
  YOUTUBE_THUMBNAIL = 23;
  YOUTUBE_BANNER = 24;
  YOUTUBE_AD = 25;
  TWITCH_BANNER = 26;
  GOOGLE_LEADERBOARD_AD = 27;
  GOOGLE_LARGE_AD = 28;
  GOOGLE_MED_AD = 29;
  GOOGLE_MOBILE_BANNER_AD = 30;
  GOOGLE_SKYSCRAPER_AD = 31;
  CARD_HORIZONTAL = 32;
  CARD_VERTICAL = 33;
  PRINT_US_LETTER = 34;
  POSTER = 35;
  BANNER_STANDARD = 36;
  BANNER_WIDE = 37;
  BANNER_ULTRAWIDE = 38;
  NAME_TAG_PORTRAIT = 39;
  NAME_TAG_LANDSCAPE = 40;
  INSTA_REEL_COVER = 41;
  ZOOM_BACKGROUND = 42;
  TIKTOK_POST = 43;
  INSTA_AD_PORTRAIT = 44;
  INSTA_POST_TALL_PORTRAIT = 45;
  TWITTER_POST_SQUARE = 46;
  FACEBOOK_POST_SQUARE = 47;
  FACEBOOK_POST_PORTRAIT = 48;
  FACEBOOK_STORY = 49;
  GOOGLE_SQUARE_AD = 50;
  GOOGLE_SMALL_SQUARE_AD = 51;
  GOOGLE_NARROW_SKYSCRAPER_AD = 52;
  GOOGLE_HALF_PAGE_AD = 53;
  GOOGLE_LARGE_LEADERBOARD_AD = 54;
  GOOGLE_BILLBOARD_AD = 55;
  GOOGLE_BANNER_LEADERBOARD_AD = 56;
  GOOGLE_TOP_BANNER_AD = 57;
  GOOGLE_MOBILE_LEADERBOARD_BANNER_AD = 58;
  GOOGLE_LARGE_MOBILE_BANNER_AD = 59;
  GOOGLE_MOBILE_INTERSTITIAL_AD = 60;
  GOOGLE_MOBILE_MED_RECTANGLE_AD = 61;
  PINTEREST_PIN_STANDARD = 62;
  PINTEREST_PIN_SQUARE = 63;
  PINTEREST_AD_SQUARE = 64;
  PRINT_A4 = 65;
}

message CooperTemplateData {
  CooperTemplateType type = 1;
}

message ImageImportMap {
  ImageImport[] imports = 1;
}

message ImageImport {
  string name = 1;
  Image image = 2;
}

enum InterpolationType {
  HOLD = 0;
  BEZIER = 1;
  SPRING = 2;
}

message BezierHandles {
  float p1x = 1;
  float p1y = 2;
  float p2x = 3;
  float p2y = 4;
}

enum KeyframeOperation {
  SET = 0;
  SCALE = 1;
  OFFSET = 2;
}

enum TimelinePositionType {
  ABSOLUTE = 0;
  RELATIVE = 1;
}

enum PlaybackStyle {
  ONCE = 0;
  LOOP = 1;
  BOOMERANG = 2;
}
`);V0(W0),new Uint8Array([40,181,47,253]);function G0(e){return e.length>=4&&e[0]===40&&e[1]===181&&e[2]===47&&e[3]===253}const K0={design:`fig-kiwi`,board:`fig-jam.`};function q0(e){let t=new TextDecoder().decode(e.slice(0,8));return t===K0.design?`design`:t===K0.board?`board`:null}function J0(){return globalThis.Bun?.zstdCompressSync}function Y0(){return globalThis.Bun?.zstdDecompressSync}const X0=e=>J0()?.(e)??I1(e);let Z0,Q0;function $0(){return Q0??=import(`./dist-C5-oHC2G.js`).then(({Zstd:e})=>e.load()).then(e=>Z0=e).catch(e=>{throw Q0=void 0,e}),Q0}async function ev(e=3){let t=await $0();return n=>t.compress(n,e)}async function tv(e=3){let t=J0();return t?n=>t(n,{level:e}):ev(e)}async function nv(){return Y0()||await $0(),ov}function rv(e){try{return L1(e)}catch{throw Error(`Failed to decompress fig-kiwi data`)}}function iv(e){let t=Y0();if(t){let n=t(e);return new Uint8Array(n.buffer,n.byteOffset,n.byteLength)}if(!Z0)throw Error(`Zstd is not loaded: await loadFigDataDecompressor() before reading`);return Z0.decompress(e)}function av(e){if(!q0(e))return null;let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=12,r=[];for(;n<e.length;){let i=t.getUint32(n,!0);n+=4,r.push(e.slice(n,n+i)),n+=i}return r.length>=2?r:null}function ov(e){return G0(e)?iv(e):rv(e)}function sv(e,t,n=101,r=X0,i=`design`){let a=r(t),o=16+e.length+4+a.length,s=new Uint8Array(o),c=new DataView(s.buffer);s.set(new TextEncoder().encode(K0[i]),0),c.setUint32(8,n,!0);let l=12;return c.setUint32(l,e.length,!0),l+=4,s.set(e,l),l+=e.length,c.setUint32(l,a.length,!0),l+=4,s.set(a,l),s}function cv(e,t){let n=e.readVarUint();return t?.kind===`ENUM`?t.names[n]??null:null}function lv(e,t,n){let r=null,i=null,a=null,o=null,s=null,c=null,l=null,u=null,d=!1;for(let f=e.readVarUint();f!==0;f=e.readVarUint()){let p=n.byId[f];if(!p)throw Error(`Invalid field ${f} in Kiwi NodeChange`);switch(p.name){case`guid`:r=e.readVarUint(),i=e.readVarUint();break;case`parentIndex`:a=e.readVarUint(),o=e.readVarUint(),s=e.offset,e.skipString();break;case`phase`:c=cv(e,p.definition);break;case`type`:l=cv(e,p.definition);break;case`name`:l===`DOCUMENT`||l===`CANVAS`?u=e.readString():e.skipString();break;case`internalOnly`:d=!!e.readByte();break;default:t.skip(p,e)}}if(l!==`DOCUMENT`&&l!==`CANVAS`||r===null||i===null)return null;let f=null;if(s!==null){let t=e.offset;e.offset=s,f=e.readString(),e.offset=t}let p=a===null||o===null?null:`${a}:${o}`;return{sourceId:`${r}:${i}`,parentId:p,position:f,phase:c,type:l,name:u??`Page`,internalOnly:d}}function uv(e,t){let n=e.definition(`Message`),r=e.definition(`NodeChange`);if(n.kind!==`MESSAGE`||r.kind!==`MESSAGE`)return[];let i=new r0(t),a=[];for(let t=i.readVarUint();t!==0;t=i.readVarUint()){let o=n.byId[t];if(!o)throw Error(`Invalid field ${t} in Kiwi Message`);if(o.name!==`nodeChanges`||!o.isArray)e.skip(o,i);else{for(let t=i.readVarUint();t>0;t--){let t=lv(i,e,r);t&&a.push(t)}break}}let o=a.find(e=>e.type===`DOCUMENT`&&e.phase!==`REMOVED`)?.sourceId;return a.filter(e=>e.type===`CANVAS`&&e.phase!==`REMOVED`&&(!o||e.parentId===o)).sort((e,t)=>{let n=e.position??``,r=t.position??``;return n<r?-1:+(n>r)}).map(({sourceId:e,name:t,position:n,internalOnly:r})=>({sourceId:e,name:t,position:n,internalOnly:r}))}function dv(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name===`Uint8Array`&&`BYTES_PER_ELEMENT`in e&&e.BYTES_PER_ELEMENT===1}const fv=e=>e?`"${e}" `:``;function pv(e,t=``){if(typeof e!=`number`)throw TypeError(fv(t)+`expected number, got `+typeof e);if(!Number.isSafeInteger(e)||e<0)throw RangeError(fv(t)+`expected integer >= 0, got `+e);return e}function mv(e,t,n=``){if(dv(e)&&(t===void 0||e.length===t))return e;t!==void 0&&pv(t,`length`);let r=dv(e),i=t===void 0?``:` of length ${t}`,a=r?`length=${e.length}`:`type=${typeof e}`,o=fv(n)+`expected Uint8Array`+i+`, got `+a;throw r?RangeError(o):TypeError(o)}const hv=typeof Uint8Array.from([]).toHex==`function`&&typeof Uint8Array.fromHex==`function`,gv=/* @__PURE__ */ Array.from({length:256},(e,t)=>t.toString(16).padStart(2,`0`));function _v(e){if(mv(e),hv)return e.toHex();let t=``;for(let n=0;n<e.length;n++)t+=gv[e[n]];return t}const{statuses:vv}=e_,yv={READY_FOR_DEV:`ready-for-dev`,COMPLETED:`completed`};yv.READY_FOR_DEV,r_(`#14ae5c`);const bv={id:yv.COMPLETED,name:`Completed`,color:r_(`#8a8a8a`)};r_(`#b3b3b3`),r_(`#0d99ff`),{...bv},r_(`#14ae5c`),r_(`#b3b3b3`),r_(`#9747ff`),r_(`#f24822`),r_(`#0d99ff`),{...bv};function xv(e){return e===yv.READY_FOR_DEV?`READY_FOR_DEV`:e===yv.COMPLETED?`COMPLETED`:null}const Sv=new Map([{weight:100,names:[`thin`,`hairline`,`extrathin`,`ultrathin`]},{weight:200,names:[`extralight`,`ultralight`]},{weight:300,names:[`light`]},{weight:400,names:[`regular`,`normal`,`book`,`roman`,`plain`]},{weight:500,names:[`medium`]},{weight:600,names:[`semibold`,`demibold`]},{weight:700,names:[`bold`]},{weight:800,names:[`extrabold`,`ultrabold`]},{weight:900,names:[`black`,`heavy`]}].flatMap(({names:e,weight:t})=>e.map(e=>[e,t])));function Cv(e){return e.toLowerCase().replace(/italic|oblique/u,``).replace(/[^a-z0-9]+/gu,``)}const wv=new RegExp([`ultracondensed`,`ultracompressed`,`extracompressed`,`extracondensed`,`compressed`,`condensed`,`narrow`,`semicompressed`,`semicondensed`,`demicondensed`,`semiexpanded`,`semiextended`,`expanded`,`extended`,`wide`,`extraexpanded`,`extraextended`,`ultraexpanded`,`ultraextended`].toSorted((e,t)=>t.length-e.length).join(`|`),`u`);function Tv(e){let t=e.match(/(?:^|[^0-9])([1-9]00)(?:[^0-9]|$)/u)?.[1];return t?Number(t):Sv.get(e)??400}function Ev(e){let t=e??``;return{weight:Tv(Cv(t).replace(wv,``)),italic:/(?:italic|oblique)/iu.test(t)}}function Dv(e){if(!e||typeof e!=`object`)return!1;let t=e;return Number.isFinite(t.sessionID)&&Number.isFinite(t.localID)}function Ov(e,t){return e?`fig-guide:${e.sessionID}:${e.localID}`:`guide:${t}`}function kv(e){if(!Array.isArray(e))return[];let t=[];for(let[n,r]of e.entries()){if(!r||typeof r!=`object`)continue;let e=r;if(typeof e.offset!=`number`||!Number.isFinite(e.offset))continue;let i=Dv(e.guid)?e.guid:void 0;e.axis===`X`?t.push({id:Ov(i,n),axis:`x`,position:e.offset,...i?{figGuid:i}:{}}):e.axis===`Y`&&t.push({id:Ov(i,n),axis:`y`,position:e.offset,...i?{figGuid:i}:{}})}return t}function Av(e,t){let n=e.baselines??[];if(e.logicalIndexToCharacterOffsetMap?.length!==t.length+1||n.length!==1)return!1;let r=n[0].position.y;return(e.glyphs??[]).every(e=>(e.rotation??0)===0&&e.position.y===r)}function jv(e){if(!e.emojiCodePoints?.length)return{};let t={emojiCodePoints:[...e.emojiCodePoints]};return e.emojiImageSet===`NOTO`&&(t.emojiImageSet=`NOTO`),t}function Mv(e,t,n){if(!e||Av(e,n))return[];let r=[],i=e.truncationStartIndex??-1,a=e.glyphs??[];for(let e of i>=0?a.slice(0,i):a){let n=e.commandsBlob===void 0?void 0:t[e.commandsBlob];if(!n)return[];let i=e.advance*e.fontSize;r.push({commandsBlob:n,x:e.position.x,y:e.position.y,fontSize:e.fontSize,firstCharacter:e.firstCharacter,rotation:e.rotation,advance:Number.isFinite(i)?i:void 0,...jv(e)})}return r}new Set((W0.definitions.find(e=>e.name===`OpenTypeFeature`)?.fields??[]).map(e=>e.name));const Nv=[[`fontVariantCommonLigatures`,`LIGA`],[`fontVariantContextualLigatures`,`CALT`],[`fontVariantDiscretionaryLigatures`,`DLIG`],[`fontVariantHistoricalLigatures`,`HLIG`],[`fontVariantOrdinal`,`ORDN`],[`fontVariantSlashedZero`,`ZERO`]],Pv=[[`fontVariantNumericFigure`,{LINING:`LNUM`,OLDSTYLE:`ONUM`}],[`fontVariantNumericSpacing`,{PROPORTIONAL:`PNUM`,TABULAR:`TNUM`}],[`fontVariantNumericFraction`,{DIAGONAL:`FRAC`,STACKED:`AFRC`}],[`fontVariantCaps`,{SMALL:`SMCP`,PETITE:`PCAP`,ALL_SMALL:[`SMCP`,`C2SC`],ALL_PETITE:[`PCAP`,`C2PC`],UNICASE:`UNIC`,TITLING:`TITL`}]];Object.fromEntries(Nv.map(([e,t])=>[t,e]));function Fv(e,t,n){let r=t.toUpperCase();e.some(e=>e.tag===r)||e.push({tag:r,enabled:n})}function Iv(e){let t=[];for(let[n,r]of Nv){let i=e[n];i!==void 0&&Fv(t,r,i)}for(let[n,r]of Pv){let i=r[String(e[n])];if(Array.isArray(i))for(let e of i)Fv(t,e,!0);else i&&Fv(t,i,!0)}for(let n of e.toggledOnOTFeatures??[])Fv(t,n,!0);for(let n of e.toggledOffOTFeatures??[])Fv(t,n,!1);return t}function Lv(e){return String.fromCharCode(e>>24&255,e>>16&255,e>>8&255,e&255)}function Rv(e){let t=[];for(let n of e.fontVariations??[]){if(typeof n.value!=`number`)continue;let e=typeof n.axisTag==`number`?Lv(n.axisTag):n.axisName||``;e&&t.push({axis:e,value:n.value})}return t}const zv={exposure:`exposure`,contrast:`contrast`,saturation:`vibrance`,temperature:`temperature`,tint:`tint`,highlights:`highlights`,shadows:`shadows`};oe(zv);function Bv(e,t){if(!t)return;let n=ue(O(e,e=>t[e]),Boolean);return bi(n)?void 0:n}function Vv(e){return e?{r:e.r??0,g:e.g??0,b:e.b??0,a:e.a??1}:{...be}}function Hv(e){return _v(e instanceof Uint8Array?e:Uint8Array.from(Object.values(e)))}function Uv(e){let t=e?.hash;if(t!==void 0)return typeof t==`string`?t:Hv(t)}function Wv(e){if(e)return{m00:e.m00,m01:e.m01,m02:e.m02,m10:e.m10,m11:e.m11,m12:e.m12}}function Gv(e){e.colorVar?.value?.alias}function Kv(e){let t=Gv(e);return t?{color:{...t,a:e.color?.a??1},opacity:e.opacity??t.a}:{color:Vv(e.color),opacity:e.opacity??1}}function qv(e){let{color:t,opacity:n}=Kv(e);return{type:e.type,color:t,opacity:n,visible:e.visible??!0,blendMode:e.blendMode??`NORMAL`}}function Jv(e,t){t.type.startsWith(`GRADIENT`)&&t.stops&&(e.gradientStops=t.stops.map(e=>({color:Vv(e.color),position:e.position})),t.transform&&(e.gradientTransform=Wv(t.transform)))}function Yv(e,t){if(t.type!==`IMAGE`&&t.type!==`VIDEO`)return;let n=Uv(t.image);n&&(e.imageHash=n);let r=t.type===`VIDEO`?Uv(t.video):void 0;r&&(e.videoHash=r),e.imageScaleMode=t.imageScaleMode===`STRETCH`?`CROP`:t.imageScaleMode??`FILL`,t.transform&&e.imageScaleMode===`CROP`&&(e.imageTransform=Wv(t.transform)),t.rotation&&(e.imageRotation=t.rotation);let i=Bv(zv,t.paintFilter);i?.contrast&&(i.contrast/=.3),i&&(e.filters=i)}function Xv(e,t){t.sourceNodeId&&(e.sourceNodeId=K(t.sourceNodeId)),t.scale&&(e.scale=t.scale),t.spacing&&(e.spacing=t.spacing),t.patternSpacing&&(e.patternSpacing=t.patternSpacing),t.patternTileType&&(e.patternTileType=t.patternTileType),t.verticalAlignment&&(e.verticalAlignment=t.verticalAlignment),t.horizontalAlignment&&(e.horizontalAlignment=t.horizontalAlignment),t.noiseType&&(e.noiseType=t.noiseType),t.density!==void 0&&(e.density=t.density),t.noiseSize&&(e.noiseSize=t.noiseSize),t.customEffectId?.guid&&(e.customEffectId=K(t.customEffectId.guid))}function Zv(e){let t=qv(e);return Jv(t,e),Yv(t,e),Xv(t,e),t}function Qv(e){return e?e.map(Zv):[]}function $v(e){return e===`INSIDE`||e===`OUTSIDE`?e:`CENTER`}function ey(e,t,n,r,i,a){if(!e)return[];let o=$v(n);return e.map(e=>({...Zv(e),weight:t??1,align:o,cap:r??`NONE`,join:i??`MITER`,dashPattern:a??[]}))}const ty={DROP_SHADOW:`DROP_SHADOW`,INNER_SHADOW:`INNER_SHADOW`,LAYER_BLUR:`LAYER_BLUR`,BACKGROUND_BLUR:`BACKGROUND_BLUR`,FOREGROUND_BLUR:`FOREGROUND_BLUR`,GLASS:`GLASS`,NOISE:`NOISE`,GRAIN:`TEXTURE`};function ny(e){return ty[e]??null}function ry(e){let t=0;return e.map(e=>ny(e.type)?t++:null)}function iy(e){return e?e.flatMap(e=>{let t=ny(e.type);if(!t)return[];let n={type:t,color:Vv(e.color),offset:e.offset??{x:0,y:0},radius:e.radius??0,spread:e.spread??0,visible:e.visible??!0,blendMode:e.blendMode??`NORMAL`,showShadowBehindNode:e.showShadowBehindNode??!0};return e.type===`GLASS`&&(n.glass=dy(e)),e.type===`NOISE`&&(n.noise=ay(e)),e.type===`GRAIN`&&(n.texture=oy(e)),e.blurOpType===`PROGRESSIVE`&&ly(e.type)&&(n.progressive=uy(e)),[n]}):[]}function ay(e){let t={noiseType:e.noiseType??Ce.noiseType,noiseSize:cy(e.noiseSize,Ce.noiseSize),density:sy(e.density,Ce.density,0,1)};return t.noiseType===`DUOTONE`&&(t.secondaryColor=Vv(e.secondaryColor??e.color)),t.noiseType===`MULTITONE`&&(t.opacity=sy(e.opacity,1,0,1)),e.seed!==void 0&&Number.isFinite(e.seed)&&(t.seed=e.seed),t}function oy(e){let t={noiseSize:cy(e.noiseSize,we.noiseSize),clipToShape:e.clipToShape??we.clipToShape};return e.seed!==void 0&&Number.isFinite(e.seed)&&(t.seed=e.seed),t}function sy(e,t,n,r){return e!==void 0&&Number.isFinite(e)?yi(e,n,r):t}function cy(e,t){return{x:sy(e?.x,t.x,0,100),y:sy(e?.y,t.y,0,100)}}function ly(e){return e===`FOREGROUND_BLUR`||e===`LAYER_BLUR`||e===`BACKGROUND_BLUR`}function uy(e){return{startRadius:e.startRadius??0,startOffset:{...e.startOffset??{x:.5,y:0}},endOffset:{...e.endOffset??{x:.5,y:1}}}}function dy(e){return{refraction:e.refractionIntensity??Se.refraction,depth:e.refractionRadius??Se.depth,lightAngle:e.specularAngle??Se.lightAngle,lightIntensity:e.specularIntensity??Se.lightIntensity,dispersion:e.chromaticAberration??Se.dispersion}}function fy(e,t,n){return t===0&&n===0?e:cn(e,1,0,0,1,t,n)}function py(e,t,n){let r=[...e.fillGeometry??[],...e.strokeGeometry??[]],i=r.length>0?Gt(r):null,a=i?.x??0,o=i?.y??0,s=i?i.x+i.width:t,c=i?i.y+i.height:n;for(let t of e.derivedTextGlyphs??[]){let e=t.fontSize||0;a=Math.min(a,t.x-e*.25),o=Math.min(o,t.y-e),s=Math.max(s,t.x+e),c=Math.max(c,t.y+e*.35)}return{left:Math.max(0,-a+ +(a<0)),top:Math.max(0,-o+ +(o<0)),right:Math.max(0,s-t+ +(s>t)),bottom:Math.max(0,c-n+ +(c>n))}}function my(e,t,n){e.strokeGeometry&&e.strokeGeometry.length>0&&(e.strokeGeometry=fy(e.strokeGeometry,t,n)),e.fillGeometry&&e.fillGeometry.length>0&&(e.fillGeometry=fy(e.fillGeometry,t,n)),e.derivedTextGlyphs?.length&&(e.derivedTextGlyphs=e.derivedTextGlyphs.map(e=>({...e,x:e.x+t,y:e.y+n})))}function hy(e,t){if(e.nodeType!==`TEXT`||!t)return;e.textPathData=t;let n=e.width??0,r=e.height??0;e.textPathBox={x:0,y:0,width:n,height:r};let i=py(e,n,r);if(i.left===0&&i.top===0&&i.right===0&&i.bottom===0)return;let a=i.left,o=i.top;e.x=(e.x??0)-a,e.y=(e.y??0)-o,e.width=n+i.left+i.right,e.height=r+i.top+i.bottom,(a!==0||o!==0)&&(e.textPathBox={x:a,y:o,width:n,height:r},my(e,a,o))}const $=[`textData`,`derivedTextData`,`textUserLayoutVersion`,`textExplicitLayoutVersion`],gy=[`strokeGeometry`,`vectorData`],_y={fillStyleId:[`styleIdForFill`],strokeStyleId:[`styleIdForStrokeFill`],textStyleId:[`styleIdForText`],effectStyleId:[`styleIdForEffect`],gridStyleId:[`styleIdForGrid`],fills:[`fillPaints`,`backgroundPaints`,`backgroundColor`],strokes:[`strokePaints`],effects:[`effects`],blendMode:[`blendMode`],layoutGrids:[`layoutGrids`],guides:[`guides`],exportSettings:[`exportSettings`],status:[`sectionStatusInfo`],cornerRadius:[`cornerRadius`],independentCorners:[`rectangleCornerRadiiIndependent`],topLeftRadius:[`rectangleTopLeftCornerRadius`,`rectangleCornerRadiiIndependent`],topRightRadius:[`rectangleTopRightCornerRadius`,`rectangleCornerRadiiIndependent`],bottomLeftRadius:[`rectangleBottomLeftCornerRadius`,`rectangleCornerRadiiIndependent`],bottomRightRadius:[`rectangleBottomRightCornerRadius`,`rectangleCornerRadiiIndependent`],cornerSmoothing:[`cornerSmoothing`],borderTopWeight:[`borderTopWeight`,...gy],borderRightWeight:[`borderRightWeight`,...gy],borderBottomWeight:[`borderBottomWeight`,...gy],borderLeftWeight:[`borderLeftWeight`,...gy],independentStrokeWeights:[`borderStrokeWeightsIndependent`,`borderTopWeight`,`borderRightWeight`,`borderBottomWeight`,`borderLeftWeight`,...gy],strokeWeight:[`strokeWeight`,...gy],strokeAlign:[`strokeAlign`,...gy],strokeJoin:[`strokeJoin`,...gy],strokeMiterLimit:[`miterLimit`,...gy],strokeCap:[...gy],dashPattern:[...gy],text:[...$],styleRuns:[...$],fontSize:[`fontSize`,...$],fontFamily:[`fontName`,`fontVersion`,...$],fontWeight:[`semanticWeight`,...$],italic:[`semanticItalic`,...$],fontStyle:[`fontName`,`fontVersion`,...$],textAlignHorizontal:[`textAlignHorizontal`,...$],textAlignVertical:[`textAlignVertical`,...$],lineHeight:[`lineHeight`,...$],letterSpacing:[`letterSpacing`,`textTracking`,...$],textAutoResize:[`textAutoResize`,...$],textDecorationStyle:[`textDecorationStyle`,...$],textDecorationThickness:[`textDecorationThickness`,...$],textDecorationFills:[`textDecorationFillPaints`,...$],textUnderlineOffset:[`textUnderlineOffset`,...$],leadingTrim:[`leadingTrim`,...$],maxLines:[`maxLines`,...$],textParagraphs:[...$],listSpacing:[`listSpacing`,...$],paragraphSpacing:[`paragraphSpacing`,...$],paragraphIndent:[`paragraphIndent`,...$],hangingList:[`hangingList`,...$],fontVariations:[`fontVariations`,...$],opticalSizeFromFontSize:[`detachOpticalSizeFromFontSize`,...$],fontFeatures:[`fontVariantCommonLigatures`,`fontVariantContextualLigatures`,`toggledOnOTFeatures`,`toggledOffOTFeatures`,...$],minWidth:[`minSize`],minHeight:[`minSize`],maxWidth:[`maxSize`],maxHeight:[`maxSize`],vectorNetwork:[`vectorData`,`fillGeometry`,`strokeGeometry`],fillGeometry:[`fillGeometry`,`vectorData`],strokeGeometry:[`strokeGeometry`,`vectorData`],isMask:[`mask`],maskType:[`maskType`],maskIsOutline:[`maskIsOutline`],componentPropertyDefinitions:[`componentPropDefs`,`stateGroupPropertyValueOrders`],componentPropertyReferences:[`componentPropRefs`],componentPropertyAssignments:[`componentPropAssignments`],componentPropertyValues:[`variantPropSpecs`],variantPropSpecs:[`variantPropSpecs`]},vy=/* @__PURE__ */ new Set;function yy(e=[]){return e.length===0?vy:new Set(e.flatMap(e=>_y[e]??[]))}function by(e){let t=yy(e.source.editedFields??[]);return t.size===0?e.source.fig.rawNodeFields:Object.fromEntries(Object.entries(e.source.fig.rawNodeFields).filter(([e])=>!t.has(e)))}function xy(e){return Object.getPrototypeOf(e)===Object.prototype}function Sy(e){if(typeof e!=`object`||!e)return e;if(Array.isArray(e))return e.map(e=>Sy(e));if(!xy(e))return structuredClone(e);let t={};for(let n of Object.keys(e))t[n]=Sy(e[n]);return t}function Cy(e){return Sy(e)}function wy(e,t=0){if(t>64)throw Error(`Variable expression exceeds maximum depth`);let n=e?.value;if(e?.dataType===`EXPRESSION`&&!n?.expressionValue)throw Error(`Missing variable expression value`);if(!n)return;if(n.alias)return{multiplier:1,reference:n.alias};if(typeof n.floatValue==`number`&&Number.isFinite(n.floatValue))return{multiplier:n.floatValue};let r=n.expressionValue;if(r){if(r.expressionFunction===`STRINGIFY`||r.expressionFunction===`IS_TRUTHY`)return Ty(r);if(r.expressionFunction!==`MULTIPLY`||!r.expressionArguments?.length)throw Error(`Unsupported variable expression ${r.expressionFunction}`);return Ey(r.expressionArguments,t)}}function Ty(e){let t=e.expressionArguments??[],n=t.length===1?t[0].value?.alias:void 0,r=e.expressionFunction;if(!n)throw Error(`Variable expression ${r} must wrap one alias`);return{multiplier:1,reference:n}}function Ey(e,t){let n={multiplier:1};for(let r of e){let e=wy(r,t+1);if(!e||n.reference&&e.reference)throw Error(`Variable expression is not a constant multiplied by one alias`);n.multiplier*=e.multiplier,e.reference&&(n.reference=e.reference)}if(!Number.isFinite(n.multiplier))throw Error(`Variable expression has a non-finite multiplier`);return n}function Dy(e,t,n=0){if(n>64)throw Error(`Variable expression exceeds maximum depth`);e?.value?.alias&&t(e.value.alias);for(let r of e?.value?.expressionValue?.expressionArguments??[])Dy(r,t,n+1)}const Oy={};function ky(e){return e.variableModeBySetMap?.entries??[]}function Ay(e){let t=e.variableSetID?.guid;return t?K(t):void 0}function jy(e){let t=/* @__PURE__ */ new Map;for(let n of ky(e)){let e=Ay(n);e&&t.set(e,n.variableModeID?K(n.variableModeID):void 0)}return t}function My(e,t){return`variableModeBySetMap`in t?Ny(e,t,`clear`):Oy}function Ny(e,t,n){let r=[],i=/* @__PURE__ */ new Map;for(let a of[...ky(e),...ky(t)]){let e=Ay(a);e?a.variableModeID||n===`keep`?i.set(e,a):i.delete(e):r.push(a)}let a=[...i.values(),...r];return{variableModeBySetMap:{entries:structuredClone(a)}}}const Py={cornerRadius:`CORNER_RADIUS`,topLeftRadius:`RECTANGLE_TOP_LEFT_CORNER_RADIUS`,topRightRadius:`RECTANGLE_TOP_RIGHT_CORNER_RADIUS`,bottomLeftRadius:`RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS`,bottomRightRadius:`RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS`,strokeWeight:`STROKE_WEIGHT`,borderTopWeight:`BORDER_TOP_WEIGHT`,borderBottomWeight:`BORDER_BOTTOM_WEIGHT`,borderLeftWeight:`BORDER_LEFT_WEIGHT`,borderRightWeight:`BORDER_RIGHT_WEIGHT`,itemSpacing:`STACK_SPACING`,paddingLeft:`STACK_PADDING_LEFT`,paddingTop:`STACK_PADDING_TOP`,paddingRight:`STACK_PADDING_RIGHT`,paddingBottom:`STACK_PADDING_BOTTOM`,counterAxisSpacing:`STACK_COUNTER_SPACING`,gridRowGap:`GRID_ROW_GAP`,gridColumnGap:`GRID_COLUMN_GAP`,text:`TEXT_DATA`,visible:`VISIBLE`,opacity:`OPACITY`,width:`WIDTH`,height:`HEIGHT`,minWidth:`MIN_WIDTH`,maxWidth:`MAX_WIDTH`,minHeight:`MIN_HEIGHT`,maxHeight:`MAX_HEIGHT`,x:`X_POSITION`,y:`Y_POSITION`,rotation:`ROTATION`,fontSize:`FONT_SIZE`,letterSpacing:`LETTER_SPACING`,lineHeight:`LINE_HEIGHT`,fontFamily:`FONT_FAMILY`},Fy=Object.fromEntries(Object.entries(Py).map(([e,t])=>[t,e])),Iy=.01;function Ly(e){return e===`ALIAS`||e===`EXPRESSION`}function Ry(e){let t=e.parameterConsumptionMap,n=/* @__PURE__ */ new Map,r=[];for(let i of[...e.variableConsumptionMap?.entries??[],...t?.entries??[]])i.variableField?n.set(i.variableField,i):r.push(i);return[...r,...n.values()]}function zy(e,t){let n=Ry(t);if(n.length===0)return{};let r=[];for(let t of[...Ry(e),...n]){let e=t.variableField?r.findIndex(e=>e.variableField===t.variableField):-1;e<0?r.push(Cy(t)):r[e]=Cy(t)}return{parameterConsumptionMap:{entries:r}}}function By(e,t){return{...zy(e,t),...My(e,t)}}const Vy={fontFamily:`FONT_FAMILY`,fontStyle:`FONT_STYLE`,fontSize:`FONT_SIZE`,letterSpacing:`LETTER_SPACING`,lineHeight:`LINE_HEIGHT`,paragraphSpacing:`PARAGRAPH_SPACING`,paragraphIndent:`PARAGRAPH_INDENT`},Hy=oe(Vy);function Uy(e,t,n){return Object.entries(e).flatMap(([e,r])=>{let i=Vy[e];return!i||!r||!t.variables.has(r)?[]:[Ky(i,r,t,n)]})}function Wy(e){let t={};for(let n of Ry(e)){let e=n.variableField&&Hy[n.variableField],r=e?wy(n.variableData)?.reference?.guid:void 0;e&&r&&(t[e]=K(r))}return t}function Gy(e,t,n){let r=e.variables.get(t);return r?.key?{assetRef:{key:r.key,...r.version?{version:r.version}:{}}}:{guid:n?.get(t)??R_(t)}}function Ky(e,t,n,r,i=1,a=!1){if(!t)return{variableField:e};let o=n.variables.get(t);if(!o)throw Error(`Missing bound variable ${t}`);if(!Number.isFinite(i))throw Error(`Non-finite variable binding multiplier`);let s={dataType:`ALIAS`,resolvedDataType:o.type,value:{alias:Gy(n,t,r)}},c;return e===`VISIBLE`?c=`IS_TRUTHY`:e===`TEXT_DATA`&&o.type!==`STRING`&&(c=`STRINGIFY`),c?{variableField:e,variableData:{dataType:`EXPRESSION`,resolvedDataType:c===`IS_TRUTHY`?`BOOLEAN`:`STRING`,value:{expressionValue:{expressionFunction:c,expressionArguments:[s]}}}}:o.type!==`FLOAT`||!a&&i===1?{variableField:e,variableData:s}:{variableField:e,variableData:{dataType:`EXPRESSION`,resolvedDataType:`FLOAT`,value:{expressionValue:{expressionFunction:`MULTIPLY`,expressionArguments:[{dataType:`FLOAT`,resolvedDataType:`FLOAT`,value:{floatValue:i}},s]}}}}}function qy(e,t){return e===`opacity`?Iy:e===`rotation`?1:t}function Jy(e){let t=e.variableField?Fy[e.variableField]:void 0;if(!t)return;let n=wy(e.variableData);if(e.variableData?.value?.expressionValue&&!n?.reference)throw Error(`Variable expression must contain one alias`);let r=n?.reference?.guid;return r?{field:t,variableId:K(r),multiplier:n.multiplier}:void 0}function Yy(e){let t={};for(let n of Ry(e)){let e=Jy(n);e&&m(e.field)&&(t[e.field]=e.multiplier*(e.field===`opacity`?Iy:1))}return t}function Xy(e=1){return e===1?{}:Object.fromEntries(Object.entries(Zy(Py,e)).filter(([,e])=>e!==1))}function Zy(e,t,n={}){let r={};for(let i of Object.keys(e))m(i)&&(r[i]=n[i]??qy(i,t));return r}function Qy(e,t){return e===`opacity`?{opacity:Math.max(0,Math.min(1,t*Iy))}:m(e)?{[e]:Zl(e,t)}:void 0}const $y={color:`colorVar`,radius:`radiusVar`,spread:`spreadVar`,offsetX:`xVar`,offsetY:`yVar`};function e2(e){return x.flatMap(t=>{let n=e[$y[t]]?.value?.alias;return n?[n]:[]})}function t2(e){let t={},n=ry(e);return e.forEach((e,r)=>{let i=n[r],a=ny(e.type);if(i!==null&&a)for(let n of T(a)){let r=e[$y[n]]?.value?.alias?.guid;r&&(t[C(i,n)]=K(r))}}),t}const{boundVariables:n2,exportSettings:r2,libraryLayer:i2,librarySource:a2,textPathBox:o2}=e_,s2={PNG:`png`,JPEG:`jpg`,SVG:`svg`,PDF:`pdf`};function c2(e,t){return t.decode(e.pluginData?.find(e=>e.pluginID===`open-pencil`&&e.key===t.key)?.value)}function l2(e){return c2(e,o2)??null}function u2(e){let t=c2(e,n2)??{},n=t=>{if(w(t))return e.effects!==void 0;let n=b(t)?.list;return n===`fills`?e.fillPaints!==void 0:n===`strokes`&&e.strokePaints!==void 0};t=Object.fromEntries(Object.entries(t).filter(([e])=>!n(e)));for(let n of Ry(e)){let e=Jy(n);if(e)t[e.field]=e.variableId;else if(n.variableField&&!Ly(n.variableData?.dataType)){let e=Fy[n.variableField];e&&(t=se(t,[e]))}}return e.fillPaints?.forEach((e,n)=>{let r=e.colorVar?.value?.alias?.guid;r&&(t[`fills/${n}/color`]=K(r))}),e.strokePaints?.forEach((e,n)=>{let r=e.colorVar?.value?.alias?.guid;r&&(t[`strokes/${n}/color`]=K(r))}),e.effects&&Object.assign(t,t2(e.effects)),t}function d2(e){return typeof e==`string`?s2[e]??null:e===0?`png`:e===1?`jpg`:e===2?`svg`:e===3?`pdf`:null}function f2(e){return c2(e,r2)||(e.exportSettings??[]).flatMap(e=>{let t=/* @__PURE__ */ zo(_2,e);if(!t.success)return[];let n=d2(t.output.imageType);return n?[v2(t.output,n)]:[]})}function p2(e,t){let n=typeof t==`number`?e[t]:t;return e.find(e=>e===n)}const m2=[`CONTENT_SCALE`,`CONTENT_WIDTH`,`CONTENT_HEIGHT`],h2=[`DOCUMENT`,`SRGB`,`DISPLAY_P3_V4`],g2=[`IF_NEEDED`,`ALWAYS`],_2=/* @__PURE__ */ jo({imageType:/* @__PURE__ */ Lo(),suffix:/* @__PURE__ */ L(/* @__PURE__ */ R()),constraint:/* @__PURE__ */ L(/* @__PURE__ */ jo({type:/* @__PURE__ */ Lo(),value:/* @__PURE__ */ L(/* @__PURE__ */ z(/* @__PURE__ */ F(),/* @__PURE__ */ po()))})),contentsOnly:/* @__PURE__ */ L(/* @__PURE__ */ Do()),useAbsoluteBounds:/* @__PURE__ */ L(/* @__PURE__ */ Do()),colorProfile:/* @__PURE__ */ L(/* @__PURE__ */ Lo()),svgOutlineText:/* @__PURE__ */ L(/* @__PURE__ */ Do()),svgIDMode:/* @__PURE__ */ L(/* @__PURE__ */ Lo()),svgForceStrokeMasks:/* @__PURE__ */ L(/* @__PURE__ */ Do())});function v2(e,t){let n=p2(m2,e.constraint?.type)??`CONTENT_SCALE`,r=e.constraint?.value,i=p2(g2,e.svgIDMode),a=n!==`CONTENT_SCALE`&&r!==void 0;return Pg({scale:n===`CONTENT_SCALE`&&r!==void 0?Fg(r):1,format:t,size:a?{type:n===`CONTENT_WIDTH`?`WIDTH`:`HEIGHT`,value:r}:void 0,suffix:e.suffix,contentsOnly:e.contentsOnly,useAbsoluteBounds:e.useAbsoluteBounds,colorProfile:p2(h2,e.colorProfile),svgOutlineText:e.svgOutlineText,svgIdAttribute:i===void 0?void 0:i===`ALWAYS`,svgSimplifyStroke:e.svgForceStrokeMasks===void 0?void 0:!e.svgForceStrokeMasks})}function y2(e){return(e.pluginData??[]).map(e=>({pluginId:e.pluginID,key:e.key,value:e.value}))}function b2(e){return c2(e,a2)??null}function x2(e){return c2(e,i2)??null}function S2(e){return(e.pluginRelaunchData??[]).map(e=>({pluginId:e.pluginID,command:e.command,message:e.message,isDeleted:e.isDeleted}))}const C2=/* @__PURE__ */ I({status:/* @__PURE__ */ wo(/* @__PURE__ */ No([`NONE`,`BUILD`,`COMPLETED`]),`NONE`)});function w2(e){let t=/* @__PURE__ */ zo(C2,e.sectionStatusInfo),n=t.success?t.output.status:`NONE`;return n===`BUILD`?`READY_FOR_DEV`:n===`COMPLETED`?`COMPLETED`:null}function T2(e){let t=w2(e),n=c2(e,e_.status)??null;return n!==null&&xv(n)===t?n:t?yv[t]:null}const E2=[`fontSize`,`fontName`,`lineHeight`,`letterSpacing`,`textDecoration`,`textCase`,`paragraphSpacing`,`paragraphIndent`,`listSpacing`,`leadingTrim`];function D2(e,t,n){if(t?.guid)return e.get(K(t.guid));if(!t?.assetRef||!n)return;let{key:r,version:i}=t.assetRef,a=(i?n.get(`${r}@${i}`):void 0)??n.get(r);return a?e.get(a):void 0}function O2(e){let t=/* @__PURE__ */ new Map;for(let n of e)if(n.guid&&typeof n.key==`string`){let e=K(n.guid);t.set(n.key,e),typeof n.version==`string`&&t.set(`${n.key}@${n.version}`,e)}return t}function k2(e,t){return n=>{let r=D2(e,n,t);return r?.type===`TEXT`&&r.styleType===`TEXT`?r:void 0}}function A2(e){let t={textDecoration:e.textDecoration};for(let n of E2)e[n]!==void 0&&Object.assign(t,{[n]:e[n]});return t}function j2(e,t,n){let r=D2(e,t.styleIdForFill,n);r?.styleType===`FILL`&&r.fillPaints&&(t.fillPaints=r.fillPaints)}function M2(e,t,n){let r=D2(e,t.styleIdForStrokeFill,n);r?.styleType===`FILL`&&r.fillPaints&&(t.strokePaints=r.fillPaints)}function N2(e,t,n){let r=D2(e,t.styleIdForEffect,n);r?.styleType===`EFFECT`&&r.effects&&(t.effects=r.effects);let i=D2(e,t.styleIdForGrid,n);i?.styleType===`GRID`&&i.layoutGrids&&(t.layoutGrids=i.layoutGrids)}function P2(e,t,n){let r=D2(e,t.styleIdForText,n);r?.type===`TEXT`&&r.styleType===`TEXT`&&Object.assign(t,A2(r))}function F2(e,t,n){j2(e,t,n),M2(e,t,n),N2(e,t,n),P2(e,t,n)}function I2(e){if(!e||typeof e!=`object`||!(`guid`in e))return null;let t=e.guid;return!t||typeof t!=`object`||L_(t)?null:K(t)}function L2(e,t){let n=e.derivedTextData?.fontMetaData?.find(({key:e})=>e.family===t.family&&e.style===t.style);if(n?.fontWeight!==void 0)return{fontWeight:n.fontWeight,italic:n.fontStyle===`ITALIC`};let{weight:r,italic:i}=Ev(t.style);return{fontWeight:r,italic:i}}function R2(e){switch(e){case`UNDERLINE`:return`UNDERLINE`;case`STRIKETHROUGH`:return`STRIKETHROUGH`;default:return`NONE`}}const z2={value:100,units:`PERCENT`};function B2(e){return e?.units===z2.units&&e.value===z2.value}function V2(e){return!e||B2(e)?null:e.units===`PIXELS`?Ge(e.value):e.units===`PERCENT`?Ke(e.value):e.units===`RAW`?Ke(e.value*100):null}function H2(e){return e?e.units===`PIXELS`?Ge(e.value):Ke(e.value):He}const U2=/* @__PURE__ */ new Set([`ORIGINAL`,`UPPER`,`LOWER`,`TITLE`]);function W2(e){if(!e||typeof e!=`object`)return;let t=e;if(typeof t.url==`string`&&t.url!==``)return{type:`URL`,value:t.url};if(t.guid&&!L_(t.guid))return{type:`NODE`,value:K(t.guid)}}function G2(e,t,n){U2.has(t.textCase)&&(e.textCase=t.textCase);let r=W2(t.hyperlink);r&&(e.hyperlink=r);for(let[r,i]of[[`textStyleId`,`styleIdForText`],[`fillStyleId`,`styleIdForFill`]]){if(t[i]===void 0)continue;let a=I2(t[i]);a!==I2(n[i])&&(e[r]=a)}let i=Wy(t);bi(i)||(e.boundVariables=i)}function K2(e,t){let n=t.textDecoration;if(n&&(e.textDecoration=R2(n)),t.textDecorationStyle&&(e.textDecorationStyle=t.textDecorationStyle),t.textDecorationThickness&&(e.textDecorationThickness=t.textDecorationThickness.value??null),t.textDecorationSkipInk!==void 0&&(e.textDecorationSkipInk=t.textDecorationSkipInk),t.textUnderlineOffset&&(e.textUnderlineOffset=t.textUnderlineOffset.value??null),t.textDecorationFillPaints){let n=Qv(t.textDecorationFillPaints);n.length>0&&(e.textDecorationFills=n)}}function q2(e,t){let n={};if(e.fontName){n.fontFamily=e.fontName.family;let r=L2(t,e.fontName);n.fontWeight=r.fontWeight,n.italic=r.italic,n.fontStyle=e.fontName.style||null}e.fontSize!==void 0&&(n.fontSize=e.fontSize);let r=Rv(e);r.length>0&&(n.fontVariations=r),e.detachOpticalSizeFromFontSize!==void 0&&(n.opticalSizeFromFontSize=!e.detachOpticalSizeFromFontSize);let i=Iv(e);if(i.length>0&&(n.fontFeatures=i),e.letterSpacing&&(n.letterSpacing=H2(e.letterSpacing)),e.lineHeight&&(n.lineHeight=V2(e.lineHeight)),K2(n,e),e.fillPaints){let t=Qv(e.fillPaints);t.length>0&&(n.fills=t)}return G2(n,e,t),n}function J2(e,t){let n=/* @__PURE__ */ new Map;for(let r of e){let e=r.styleID;if(e===void 0||e===0)continue;let i=q2(r,t);Object.keys(i).length>0&&n.set(e,i)}return n}function Y2(e,t){let n=[],r=e[0],i=0;for(let a=1;a<=e.length;a++)if(a===e.length||e[a]!==r){let o=t.get(r);o&&n.push({start:i,length:a-i,style:o}),a<e.length&&(r=e[a],i=a)}return n}function X2(e,t,n,r){for(let e of n.values())e.hyperlink??=r;return n.set(0,{hyperlink:r}),Array.from({length:t},(t,n)=>e[n]??0)}function Z2(e){let t=e.textData,n=W2(e.hyperlink),r=t?.characters.length??0,i=J2(t?.styleOverrideTable??[],e),a=n?X2(t?.characterStyleIDs??[],r,i,n):t?.characterStyleIDs??[];return a.length===0||i.size===0?[]:Y2(a,i)}function Q2(e){return e.lineType===`ORDERED_LIST`?`ORDERED`:e.lineType===`UNORDERED_LIST`?`UNORDERED`:`NONE`}function $2(e,t=[]){if(!e)return[];let n=new Map(t.map(e=>[e.styleID,e])),r=e.map(e=>{let t={listType:Q2(e),indentation:e.indentationLevel??0};t.listType!==`NONE`&&(t=Pl(t,t.indentation));let r=e.styleId?n.get(e.styleId):void 0;for(let e of Al){let n=r?.[e];n!==void 0&&(t=Ml(t,e,n))}return t});return Nl(r,r.length)}function e4(e,t){return n4(e,t).network}function t4(e){if(!e?.fillPaints)return{};let t=Qv(e.fillPaints),n=I2(e.styleIdForFill);return n?{fills:t,fillStyleId:n}:{fills:t}}function n4(e,t){let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=0,i=n.getUint32(r,!0);r+=4;let a=n.getUint32(r,!0);r+=4;let o=n.getUint32(r,!0);r+=4;let s=/* @__PURE__ */ new Map;for(let e of t??[])s.set(e.styleID,e);let c=[];for(let e=0;e<i;e++){let e=n.getUint32(r,!0);r+=4;let t=n.getFloat32(r,!0);r+=4;let i=n.getFloat32(r,!0);r+=4;let a=s.get(e),o={x:t,y:i,handleMirroring:a?.handleMirroring??`NONE`};a?.strokeCap&&(o.strokeCap=a.strokeCap),a?.strokeJoin&&(o.strokeJoin=a.strokeJoin),a?.cornerRadius!==void 0&&(o.cornerRadius=a.cornerRadius),c.push(o)}let l=[],u=[];for(let e=0;e<a;e++){u.push(n.getUint32(r,!0)),r+=4;let e=n.getUint32(r,!0);r+=4;let t=n.getFloat32(r,!0);r+=4;let i=n.getFloat32(r,!0);r+=4;let a=n.getUint32(r,!0);r+=4;let o=n.getFloat32(r,!0);r+=4;let s=n.getFloat32(r,!0);r+=4,l.push({start:e,end:a,tangentStart:{x:t,y:i},tangentEnd:{x:o,y:s}})}let d=[];for(let e=0;e<o;e++){let e=n.getUint32(r,!0),t=(e&1)==1?`NONZERO`:`EVENODD`,i=s.get(e>>>1);r+=4;let a=n.getUint32(r,!0);r+=4;let o=[];for(let e=0;e<a;e++){let e=n.getUint32(r,!0);r+=4;let t=[];for(let i=0;i<e;i++)t.push(n.getUint32(r,!0)),r+=4;o.push(t)}d.push({windingRule:t,loops:o,...t4(i)})}return{network:{vertices:c,segments:l,regions:d},segmentStyles:u}}const r4=33554431;function i4(e){let{segmentStyles:t}=n4(e),n=t.findIndex(e=>(e&r4)==r4);return Math.max(n,0)}function a4(e){return e===`ODD`||e===`EVENODD`?`EVENODD`:`NONZERO`}function o4(e,t){let n=t?.regions??[];return e.length===n.length?e.map((e,t)=>({...e,windingRule:n[t].windingRule})):e.length===1&&n.length>0&&n.every(e=>e.windingRule===n[0].windingRule)?[{...e[0],windingRule:n[0].windingRule}]:e}function s4(e,t){let n=e.vectorData;if(n?.vectorNetworkBlob===void 0)return null;let r=n.vectorNetworkBlob;if(r<0||r>=t.length)return null;try{let i=e4(t[r],n.styleOverrideTable),a=n.normalizedSize,o=e.size?.x??0,s=e.size?.y??0,c=a&&a.x>0&&o>0?o/a.x:1,l=a&&a.y>0&&s>0?s/a.y:1;if(c!==1||l!==1){for(let e of i.vertices)e.x*=c,e.y*=l;for(let e of i.segments)e.tangentStart={x:e.tangentStart.x*c,y:e.tangentStart.y*l},e.tangentEnd={x:e.tangentEnd.x*c,y:e.tangentEnd.y*l}}return i}catch{return null}}function c4(e,t){if(!e||e.length===0)return[];let n=[];for(let r of e){if(r.commandsBlob===void 0||r.commandsBlob<0||r.commandsBlob>=t.length)continue;let e=t[r.commandsBlob];e.length!==0&&n.push({windingRule:a4(r.windingRule),commandsBlob:e})}return n}function l4(e){let t={},n=e.variableModeBySetMap;for(let e of n?.entries??[]){let n=e.variableSetID?.guid,r=e.variableModeID;n&&r&&(t[K(n)]=K(r))}return t}const u4={DOCUMENT:`DOCUMENT`,VARIABLE:`VARIABLE`,CANVAS:`CANVAS`,FRAME:`FRAME`,RECTANGLE:`RECTANGLE`,ROUNDED_RECTANGLE:`ROUNDED_RECTANGLE`,ELLIPSE:`ELLIPSE`,TEXT:`TEXT`,LINE:`LINE`,STAR:`STAR`,REGULAR_POLYGON:`POLYGON`,VECTOR:`VECTOR`,BOOLEAN_OPERATION:`BOOLEAN_OPERATION`,GROUP:`GROUP`,SECTION:`SECTION`,COMPONENT:`COMPONENT`,COMPONENT_SET:`COMPONENT_SET`,INSTANCE:`INSTANCE`,SYMBOL:`COMPONENT`,CONNECTOR:`CONNECTOR`,SHAPE_WITH_TEXT:`SHAPE_WITH_TEXT`,STICKY:`STICKY`,TEXT_PATH:`TEXT`};function d4(e){return e?u4[e]??`RECTANGLE`:`RECTANGLE`}function f4(e){if(e.type!==`BOOLEAN_OPERATION`)return;let t=e.booleanOperation;switch(t){case`SUBTRACT`:case`INTERSECT`:return t;case`EXCLUDE`:case`XOR`:return`EXCLUDE`;default:return`UNION`}}function p4(e){switch(e){case`HORIZONTAL`:return`HORIZONTAL`;case`VERTICAL`:return`VERTICAL`;default:return`NONE`}}function m4(e){switch(e){case`RESIZE_TO_FIT`:case`RESIZE_TO_FIT_WITH_IMPLICIT_SIZE`:return`HUG`;default:return`FIXED`}}function h4(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`SPACE_BETWEEN`:case`SPACE_EVENLY`:return`SPACE_BETWEEN`;default:return`MIN`}}function g4(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`BASELINE`:return`BASELINE`;default:return`MIN`}}function _4(e){switch(e){case`MIN`:return`MIN`;case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`BASELINE`:return`BASELINE`;default:return`AUTO`}}function v4(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`SCALE`:return`SCALE`;default:return`MIN`}}function y4(e){return e?{startingAngle:e.startingAngle??0,endingAngle:e.endingAngle??2*Math.PI,innerRadius:e.innerRadius??0}:null}function b4(e){let t=e.size?.x??100,n=e.size?.y??100,r=e.transform?.m02??0,i=e.transform?.m12??0,a=0,o=!1,s=d4(e.type);if(e.transform&&s!==`DOCUMENT`&&s!==`VARIABLE`){let c=e.transform;c.m00*c.m11-c.m01*c.m10<0&&(o=!0),a=Math.atan2(c.m10,o?c.m11:c.m00)*(180/Math.PI);let l=ut({type:s,x:0,y:0,width:t,height:n,rotation:a,flipX:o,flipY:!1});r=c.m02-l[2],i=c.m12-l[5]}return{x:r,y:i,width:t,height:n,rotation:a,flipX:o,flipY:!1}}function x4(e){return{cornerRadius:e.cornerRadius??0,topLeftRadius:e.rectangleTopLeftCornerRadius??e.cornerRadius??0,topRightRadius:e.rectangleTopRightCornerRadius??e.cornerRadius??0,bottomRightRadius:e.rectangleBottomRightCornerRadius??e.cornerRadius??0,bottomLeftRadius:e.rectangleBottomLeftCornerRadius??e.cornerRadius??0,independentCorners:e.rectangleCornerRadiiIndependent??!1,cornerSmoothing:e.cornerSmoothing??0}}function S4(e){let t={};return e.count!==void 0&&(t.pointCount=yi(e.count,jr.min,jr.max)),e.starInnerScale!==void 0&&Number.isFinite(e.starInnerScale)&&(t.starInnerRadius=yi(e.starInnerScale,0,1)),t}function C4(e){if(!e.lineHeight||B2(e.lineHeight))return null;let t=e.derivedTextData?.baselines?.[0];return e.lineHeight.units===`PIXELS`&&t!==void 0&&Number.isFinite(t.lineHeight)&&t.lineHeight<e.lineHeight.value&&!w4(e,t.firstCharacter,t.endCharacter)?Ge(t.lineHeight):V2(e.lineHeight)}function w4(e,t,n){let r=new Set((e.textData?.styleOverrideTable??[]).filter(e=>e.lineHeight).map(e=>e.styleID));return(e.textData?.characterStyleIDs??[]).slice(t,n).some(e=>e!==0&&r.has(e))}function T4(e){return{textDecoration:R2(e.textDecoration),textDecorationStyle:e.textDecorationStyle??`SOLID`,textDecorationThickness:e.textDecorationThickness?.value??null,textDecorationFills:Qv(e.textDecorationFillPaints),textDecorationSkipInk:e.textDecorationSkipInk??!0,textUnderlineOffset:e.textUnderlineOffset?.value??null}}function E4(e){return{textParagraphs:$2(e.textData?.lines,e.textData?.styleOverrideTable),listSpacing:e.listSpacing??0,paragraphSpacing:e.paragraphSpacing??0,paragraphIndent:e.paragraphIndent??0,hangingList:e.hangingList??!1}}function D4(e){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:0}function O4(e){return e.type===`SHAPE_WITH_TEXT`?{shapeWithTextType:V_(e.shapeWithTextType)?e.shapeWithTextType:`SQUARE`,shapeUserHeight:D4(e.shapeUserHeight),shapeTruncates:e.shapeTruncates===!0}:{}}function k4(e,t){let n=e.fontName?L2(e,e.fontName):{fontWeight:400,italic:!1};return{text:e.textData?.characters??``,fontSize:e.fontSize??14,fontFamily:e.fontName?.family??`Inter`,fontWeight:n.fontWeight,italic:n.italic,fontStyle:e.fontName?.style||null,textAlignHorizontal:e.textAlignHorizontal??`LEFT`,textAlignVertical:e.textAlignVertical??`TOP`,textAutoResize:e.textAutoResize??`NONE`,textCase:e.textCase??`ORIGINAL`,...T4(e),leadingTrim:e.leadingTrim??`NONE`,lineHeight:C4(e),letterSpacing:H2(e.letterSpacing),maxLines:e.maxLines??null,...E4(e),styleRuns:Z2(e),fontVariations:Rv(e),opticalSizeFromFontSize:e.detachOpticalSizeFromFontSize!==!0,fontFeatures:Iv(e),textTruncation:e.textTruncation===`ENDING`?`ENDING`:`DISABLED`,textDirection:c2(e,e_.textDirection)??`AUTO`,...A4(e,t)}}function A4(e,t){let n=e.derivedTextData?.layoutSize;return{derivedLayout:n?{width:n.x,height:n.y}:null,derivedTextHeight:j4(e)?null:M4(e),derivedTextGlyphs:Mv(e.derivedTextData,t,e.textData?.characters??``)}}function j4(e){return e.textAutoResize===`HEIGHT`||e.textAutoResize===`WIDTH_AND_HEIGHT`}function M4(e){let t=e.derivedTextData?.baselines??[];if(t.length===0)return null;let n=t.map(e=>e.lineY??e.position.y-e.lineAscent);return Wr(t.map((e,t)=>n[t]+e.lineHeight))-Gr(n)}function N4(e){let t=e.stackPadding??0;return{paddingTop:e.stackVerticalPadding??t,paddingBottom:e.stackPaddingBottom??t,paddingLeft:e.stackHorizontalPadding??t,paddingRight:e.stackPaddingRight??t}}function P4(e,t,n,r){let i=n===`HUG`||r===`HUG`,a=(e.fillPaints?.some(e=>e.visible!==!1)??!1)||(e.strokePaints?.some(e=>e.visible!==!1)??!1);if(t===`NONE`||!i||!a)return;let{x:o,y:s,width:c,height:l}=b4(e);return{x:o,y:s,width:c,height:l}}function F4(e,t){let n=e?.value?.[t];return typeof n==`number`&&Number.isFinite(n)&&n>0?n:null}function I4(e,t){let n=e?.value?.[t];return typeof n==`number`&&Number.isFinite(n)&&n>=0?n:null}function L4(e){let t=e.targetAspectRatio?.value;return!t||!Number.isFinite(t.x)||!Number.isFinite(t.y)?null:{x:t.x,y:t.y}}function R4(e){let t=p4(e.stackMode),n=e.stackPrimarySizing===void 0&&(t===`HORIZONTAL`||t===`VERTICAL`)?`HUG`:m4(e.stackPrimarySizing),r=m4(e.stackCounterSizing),i=P4(e,t,n,r);return{layoutMode:t,itemSpacing:e.stackSpacing??0,...N4(e),primaryAxisSizing:n,counterAxisSizing:r,primaryAxisAlign:h4(e.stackPrimaryAlignItems??e.stackJustify),counterAxisAlign:g4(e.stackCounterAlignItems??e.stackCounterAlign),layoutWrap:e.stackWrap===`WRAP`?`WRAP`:`NO_WRAP`,counterAxisSpacing:Number.isNaN(e.stackCounterSpacing)?null:e.stackCounterSpacing??0,layoutPositioning:e.stackPositioning===`ABSOLUTE`?`ABSOLUTE`:`AUTO`,layoutGrow:e.stackChildPrimaryGrow??0,layoutAlignSelf:_4(e.stackChildAlignSelf),counterAxisAlignContent:e.stackCounterAlignContent===`SPACE_BETWEEN`?`SPACE_BETWEEN`:`AUTO`,itemReverseZIndex:e.stackReverseZIndex??!1,strokesIncludedInLayout:e.strokesIncludedInLayout??!1,layoutDirection:c2(e,e_.layoutDirection)??`AUTO`,...i?{derivedLayout:i}:{}}}function z4(e){return e.strokeCap??`NONE`}function B4(e,t){return e.strokeJoin??t?.vertices.find(e=>e.strokeJoin)?.strokeJoin??`MITER`}function V4(e){return e===`FILL`||e===`TEXT`||e===`EFFECT`||e===`GRID`?e:null}function H4(e){return Array.isArray(e)?structuredClone(e).filter(z_).map(e=>({...e,color:e.color??{...xe}})):[]}function U4(e,t){if(e.type!==`TEXT_PATH`)return null;let n=e.vectorData,r=n?.vectorNetworkBlob,i=n?.normalizedSize;if(typeof r!=`number`||!i||i.x<=0||i.y<=0)return null;let a=t[r],o=e.textPathStart;try{return{network:e4(a,n.styleOverrideTable),normalizedSize:{x:i.x,y:i.y},tValue:o?.tValue??0,forward:o?.forward??!0,startSegment:i4(a)}}catch{return null}}function W4(e,t){let n=s4(e,t),r=z4(e),i=B4(e,n);return{vectorNetwork:n,fillGeometry:o4(c4(e.fillGeometry,t),n),strokeGeometry:c4(e.strokeGeometry,t),arcData:y4(e.arcData),strokeCap:r,strokeJoin:i,dashPattern:e.dashPattern??[],borderTopWeight:e.borderTopWeight??0,borderRightWeight:e.borderRightWeight??0,borderBottomWeight:e.borderBottomWeight??0,borderLeftWeight:e.borderLeftWeight??0,independentStrokeWeights:e.borderStrokeWeightsIndependent??!1,strokeMiterLimit:e.miterLimit??4}}function G4(e){let t=d4(e.type);return t===`FRAME`&&l3(e)||c2(e,e_.nodeType)===`COMPONENT_SET`?`COMPONENT_SET`:t===`FRAME`&&e.resizeToFit===!0&&(e.stackMode===void 0||e.stackMode===`NONE`)?`GROUP`:t}const K4=/* @__PURE__ */ new Set([`stackCounterSpacing`]);function q4(e){let t=(e,t)=>typeof e==`number`&&!Number.isFinite(e)&&!(Number.isNaN(e)&&K4.has(t));return Object.entries(e).some(([e,n])=>t(n,e))?ce(e,t):e}function J4(e,t,n=`source`){let r=q4(e),i=G4(r),a=W4(r,t),o=U4(r,t),s={nodeType:i,name:r.name??i,source:n===`source`?f3(r,t):d3(r),...b4(r),opacity:r.opacity??1,visible:r.visible??!0,locked:r.locked??!1,internalOnly:r.internalOnly===!0||V4(r.styleType)!==null,blendMode:r.blendMode??`PASS_THROUGH`,booleanOperation:f4(r),fills:Qv(r.fillPaints),strokes:ey(r.strokePaints,r.strokeWeight,r.strokeAlign,a.strokeCap,a.strokeJoin,r.dashPattern??[]),strokeWeight:r.strokeWeight??1,strokeAlign:$v(r.strokeAlign),effects:iy(r.effects),layoutGrids:H4(r.layoutGrids),guides:kv(r.guides),fillStyleId:I2(r.styleIdForFill),strokeStyleId:I2(r.styleIdForStrokeFill),textStyleId:I2(r.styleIdForText),effectStyleId:I2(r.styleIdForEffect),gridStyleId:I2(r.styleIdForGrid),sharedStyleType:V4(r.styleType),...x4(r),...S4(r),...k4(r,t),...O4(r),horizontalConstraint:v4(r.horizontalConstraint),verticalConstraint:v4(r.verticalConstraint),...R4(r),...a,minWidth:F4(r.minSize,`x`),maxWidth:I4(r.maxSize,`x`),minHeight:F4(r.minSize,`y`),maxHeight:I4(r.maxSize,`y`),targetAspectRatio:L4(r),isMask:r.mask??!1,maskType:r.maskType===`OUTLINE`?`VECTOR`:r.maskType??`ALPHA`,maskIsOutline:r.maskIsOutline??!1,expanded:!0,autoRename:r.autoRename??!0,boundVariables:u2(r),variableAssignmentScales:Xy(),variableBindingScales:Yy(r),variableModes:l4(r),exportSettings:f2(r),status:T2(r),pluginData:y2(r),librarySource:b2(r),libraryLayerId:x2(r),pluginRelaunchData:S2(r),clipsContent:r.frameMaskDisabled===!1&&r.resizeToFit!==!0,componentId:_3(r),componentPropertyDefinitions:i===`INSTANCE`?[]:Q4(r),componentPropertyReferences:$4(r),componentPropertyAssignments:t3(r),componentPropertyValues:r3(r),...c3(r)};hy(s,o);let c=l2(r);return c&&s.textPathBox&&(s.textPathBox={x:c.x+s.textPathBox.x,y:c.y+s.textPathBox.y,width:c.width,height:c.height}),s}const Y4={VARIANT:`VARIANT`,TEXT:`TEXT`,BOOL:`BOOLEAN`,BOOLEAN:`BOOLEAN`,INSTANCE_SWAP:`INSTANCE_SWAP`,SLOT:`SLOT`};function X4(e){if(!e||typeof e!=`object`)return``;let t=e;return typeof t.boolValue==`boolean`?String(t.boolValue):typeof t.textValue==`string`?t.textValue:t.textValue&&typeof t.textValue==`object`?t.textValue.characters??``:t.guidValue?K(t.guidValue):``}function Z4(e){let t={allowPreferredValuesOnly:e.allowPreferredValuesOnly??!1,displayEmptyByDefault:e.displayByDefault??!1,stretchChildOnInsert:e.stretchChildOnInsert??!1};return e.minChildren!==void 0&&(t.minChildren=e.minChildren),e.maxChildren!==void 0&&(t.maxChildren=e.maxChildren),t}function Q4(e){let t=e.componentPropDefs;if(!t?.length)return[];let n=[];for(let r of t){if(!r.id||!r.name)continue;let t=Y4[r.type??``]??`VARIANT`,i=e.stateGroupPropertyValueOrders?.find(e=>e.property===r.name)?.values,a={id:K(r.id),name:r.name,type:t,defaultValue:X4(r.initialValue),variantOptions:t===`VARIANT`?r.preferredValues?.stringValues??i:void 0,preferredValues:t===`INSTANCE_SWAP`||t===`SLOT`?r.preferredValues?.instanceSwapValues?.map(e=>e.key).filter(e=>e!==void 0):void 0};r.description&&(a.description=r.description),t===`SLOT`&&r.slotPropConfig&&(a.slotSettings=Z4(r.slotPropConfig)),n.push(a)}return n}function $4(e){let t=e.componentPropRefs;if(!t?.length)return[];let n={0:`VISIBLE`,1:`TEXT`,2:`INSTANCE_SWAP`,4:`SLOT_CONTENT`,VISIBLE:`VISIBLE`,TEXT_DATA:`TEXT`,OVERRIDDEN_SYMBOL_ID:`INSTANCE_SWAP`,SLOT_CONTENT_ID:`SLOT_CONTENT`};return t.flatMap(e=>{let t=n[String(e.componentPropNodeField)];return e.defID&&t&&!e.isDeleted?[{propertyId:K(e.defID),field:t}]:[]})}function e3(e){if(e.value&&(e.value.boolValue!==void 0||e.value.textValue!==void 0||e.value.guidValue!==void 0))return X4(e.value);let t=e.varValue?.value;return t?.symbolIdValue?.guid?K(t.symbolIdValue.guid):t?.boolValue===void 0?t?.textValue===void 0?t?.textDataValue?.characters??``:t.textValue:String(t.boolValue)}function t3(e){let t=e.componentPropAssignments;return t?.length?Object.fromEntries(t.flatMap(e=>e.defID?[[K(e.defID),e3(e)]]:[])):{}}function n3(e){let t=e.variantPropSpecs;return t?.length?t.filter(e=>!!e.propDefId).map(e=>({propDefId:K(e.propDefId),value:e.value??``})):[]}function r3(e){let t=n3(e),n=new Map(Q4(e).map(e=>[e.id,e.name]));if(t.length>0&&n.size>0){let e={};for(let r of t)e[n.get(r.propDefId)??r.propDefId]=r.value;return e}let r=e.name;return r?.includes(`=`)?H_(r):{}}function i3(e){if(!e||typeof e!=`object`)return null;let t=e;if(typeof t.sessionID!=`number`||typeof t.localID!=`number`)return null;let n={sessionID:t.sessionID,localID:t.localID};return L_(n)?null:K(n)}function a3(e){return typeof e==`string`?e:null}function o3(e){return typeof e==`string`?e:``}function s3(e){return typeof e==`boolean`&&e}function c3(e){let t=e.symbolLinks??[];return{componentKey:a3(e.componentKey),sourceLibraryKey:a3(e.sourceLibraryKey),publishId:i3(e.publishID),overrideKey:i3(e.overrideKey),sharedSymbolVersion:a3(e.sharedSymbolVersion),publishedVersion:a3(e.publishedVersion),isPublishable:s3(e.isPublishable),isSymbolPublishable:s3(e.isSymbolPublishable),isExposedInstance:s3(e.propsAreBubbled),symbolDescription:o3(e.symbolDescription),symbolLinks:t.filter(e=>typeof e.uri==`string`).map(e=>({uri:e.uri,displayName:e.displayName,displayText:e.displayText})),variantPropSpecs:n3(e)}}function l3(e){return d4(e.type)===`COMPONENT_SET`||!!e.componentPropDefs?.some(e=>e.type===`VARIANT`)||c2(e,e_.nodeType)===`COMPONENT_SET`}function u3(e){return{stackMode:e.stackMode,stackSpacing:e.stackSpacing,stackPadding:e.stackPadding,stackPaddingRight:e.stackPaddingRight,stackPaddingBottom:e.stackPaddingBottom,stackCounterAlign:e.stackCounterAlign,stackJustify:e.stackJustify,stackCounterAlignItems:e.stackCounterAlignItems,stackPrimaryAlignItems:e.stackPrimaryAlignItems,stackPrimarySizing:e.stackPrimarySizing,stackCounterSizing:e.stackCounterSizing,stackVerticalPadding:e.stackVerticalPadding,stackHorizontalPadding:e.stackHorizontalPadding,stackWrap:e.stackWrap,stackPositioning:e.stackPositioning,stackChildPrimaryGrow:e.stackChildPrimaryGrow,stackChildAlignSelf:e.stackChildAlignSelf,stackCounterSpacing:e.stackCounterSpacing,bordersTakeSpace:e.bordersTakeSpace,stackReverseZIndex:e.stackReverseZIndex}}function d3(e){let t=Je();return t.fig.layout=u3(e),t}function f3(e,t){return{format:`fig`,id:e.guid?K(e.guid):null,orderKey:e.parentIndex?.position??null,editedFields:[],fig:{...h3(e,t),...g3(e,t),layout:u3(e)}}}function p3(e,t){if(e instanceof Uint8Array)return e;if(Array.isArray(e))return e.map(e=>p3(e,t));if(!e||typeof e!=`object`)return e;let n={};for(let[r,i]of Object.entries(e))if((r===`commandsBlob`||r===`vectorNetworkBlob`)&&typeof i==`number`){let e=t[i];n[r]=e==null?i:{__openPencilFigmaBlob:e instanceof Uint8Array?e:new Uint8Array(Object.values(e))}}else n[r]=p3(i,t);return n}const m3=/* @__PURE__ */ `styleIdForFill.styleIdForStrokeFill.styleIdForText.styleIdForEffect.styleIdForGrid.styleType.componentPropAssignments.backgroundPaints.layoutGrids.exportSettings.componentPropDefs.componentPropRefs.variantPropSpecs.stateGroupPropertyValueOrders.isStateGroup.version.sourceLibraryKey.userFacingVersion.description.key.sortPosition.detachedSymbolId.documentColorProfile.variableConsumptionMap.variableModeBySetMap.parameterConsumptionMap.editInfo.backgroundColor.blendMode.pageType.isPageDivider.guides.handoffStatusMap.annotationCategories.miterLimit.mask.maskType.maskIsOutline.strokeWeight.strokeJoin.borderStrokeWeightsIndependent.borderTopWeight.borderRightWeight.borderBottomWeight.borderLeftWeight.minSize.maxSize.gridRows.gridColumns.gridRowAnchor.gridColumnAnchor.gridColumnsSizing.gridRowsSizing.gridChildVerticalAlign.gridChildHorizontalAlign.textAutoResize.textAlignHorizontal.textAlignVertical.textData.lineHeight.fontName.fontSize.letterSpacing.textTracking.fontVersion.emojiImageSet.textUserLayoutVersion.textExplicitLayoutVersion.fontVariations.detachOpticalSizeFromFontSize.fontVariantCommonLigatures.fontVariantContextualLigatures.toggledOnOTFeatures.toggledOffOTFeatures.leadingTrim.textDecorationFillPaints.textUnderlineOffset.textDecorationThickness.textDecorationStyle.semanticWeight.semanticItalic.maxLines.textPathStart.derivedTextData.fillPaints.strokePaints.effects.sectionStatusInfo.prototypeStartNodeID.prototypeInteractions.transitionInfo.codeSyntax.lockMode.slideThemeMap.isSoftDeleted.brushType.scatterStrokeSettings.vectorOperationVersion.vectorData.fillGeometry.strokeGeometry`.split(`.`);function h3(e,t){let n={};for(let r of m3){let i=e[r];i!==void 0&&(n[r]=p3(i,t))}return{rawSize:e.size?{...e.size}:null,rawTransform:e.transform?{...e.transform}:null,rawNodeFields:n}}function g3(e,t){let n=e.symbolData;return{symbolOverrides:p3(n?.symbolOverrides??[],t),componentPropAssignments:p3(e.componentPropAssignments??[],t),derivedSymbolData:p3(e.derivedSymbolData??[],t),derivedSymbolDataLayoutVersion:typeof e.derivedSymbolDataLayoutVersion==`number`?e.derivedSymbolDataLayoutVersion:null,uniformScaleFactor:typeof n?.uniformScaleFactor==`number`?n.uniformScaleFactor:null}}function _3(e){let t=e.symbolData;return t?.symbolID?K(t.symbolID):null}function v3(e){let t=Array.from({length:e.text.length}).fill(0),n=/* @__PURE__ */ new Map,r=1;for(let i of e.styleRuns){let e=JSON.stringify(i.style),a=n.get(e);a||(a={id:r++,style:i.style},n.set(e,a));for(let e=i.start;e<i.start+i.length&&e<t.length;e++)t[e]=a.id}return{charIds:t,styleMap:n}}function y3(e){return[...v3(e).styleMap.values()]}function b3(e){let t=/* @__PURE__ */ new Map;for(let n of e.getAllNodes()){if(n.sharedStyleType===null||!n.source.id)continue;let e=by(n);typeof e.key==`string`&&t.set(n.source.id,{assetRef:{key:e.key,...typeof e.version==`string`?{version:e.version}:{}}})}return t}function x3(e,t){e.styleNodeIds||=new Map([...il(e.graph)].map(([e,t])=>[e,t.id]));let n=e.styleNodeIds.get(t);return(n?e.nodeIdToGuid?.get(n):void 0)??e.nodeIdToGuid?.get(t)??R_(t)}function S3(e,t){return e.styleReferences??=b3(e.graph),e.styleReferences.get(t)??{guid:x3(e,t)}}function C3(e,t,n,r){let i=t.boundVariables[r];if(!i){if(!n.colorVar)return n;let{colorVar:e,...t}=n;return t}return{...n,colorVar:{dataType:`ALIAS`,resolvedDataType:`COLOR`,value:{alias:Gy(e.graph,i,e.varIdToGuid)}}}}function w3(e,t){return t.fills.map((n,r)=>C3(e,t,e.fillToKiwiPaint(n),`fills/${r}/color`))}function T3(e,t){return t.strokes.map((n,r)=>C3(e,t,e.fillToKiwiPaint(n),`strokes/${r}/color`))}function E3(e,t,n){let r=t=>e.nodeIdToGuid?.get(t)??R_(t),i=n.hyperlink;i&&(t.hyperlink=i.type===`URL`?{url:i.value}:{guid:r(i.value)}),n.textStyleId!==void 0&&(t.styleIdForText=n.textStyleId?S3(e,n.textStyleId):{guid:{...I_}}),n.fillStyleId!==void 0&&(t.styleIdForFill=n.fillStyleId?S3(e,n.fillStyleId):{guid:{...I_}});let a=Uy(n.boundVariables??{},e.graph,e.varIdToGuid);a.length>0&&(t.parameterConsumptionMap={entries:a})}function D3(e,t,n){let r=n.styleOverrideTable;if(!r)return;let i=new Map(y3(t).map(({id:e,style:t})=>[e,t]));for(let t of r){let n=i.get(t.styleID);n&&E3(e,t,n)}}function O3(e,t,n){e.serializeTextProps(t,n,e.graph,e.fontDigestMap,e.blobs,e.glyphBlobMap),n.textData&&D3(e,t,n.textData)}function k3(e){return{guids:[{sessionID:4e7,localID:e}]}}function A3(e){let t=e.guidPath?.guids;if(t?.length===1&&t[0].sessionID===4e7)return t[0].localID}function j3(e){let t=/* @__PURE__ */ new Map;for(let n of e?.overrides??[]){let e=A3(n);e!==void 0&&t.set(e,n)}return t}function M3(e){return j3(e.nodeGenerationData)}function N3(e){return j3(e.derivedImmutableFrameData)}function P3(e,t,n){let{guidPath:r,...i}=Cy(t??{}),a={...i,type:e};return n?.size&&(a.size=Cy(n.size)),n?.transform&&(a.transform=Cy(n.transform)),n?.vectorData&&(a.vectorData=Cy(n.vectorData)),n?.derivedTextData&&(a.derivedTextData=Cy(n.derivedTextData)),a}function F3(e){return{size:{x:e.width,y:e.height},transform:{m00:1,m01:0,m02:e.x,m10:0,m11:1,m12:e.y}}}function I3(e,t,n){let r={};O3(e,n,r);let{derivedTextData:i,...a}=r,o={...a,guidPath:k3(t),visible:n.visible,fillPaints:w3(e,n)},s={guidPath:k3(t),...F3(n)};return i&&(s.derivedTextData=i),{entry:o,derived:s}}function L3(e,t){return e.text===``||(t.derivedTextData?.glyphs?.length??0)>0}const R3={line:0,label:1,labelBackground:2},z3=[`guid`,`parentIndex`,`phase`,`type`,`name`,`visible`,`opacity`,`blendMode`,`locked`,`size`,`transform`,`autoRename`,`frameMaskDisabled`,`exportSettings`,`pluginData`,`pluginRelaunchData`];function B3(e,t){return Array.isArray(e)?e.map(({position:e,axis:n})=>({position:{x:(e?.x??0)-t.x,y:(e?.y??0)-t.y},direction:n?.x?`HORIZONTAL`:`VERTICAL`})):[]}function V3(e,t){let n=B3(e,t),r=n.at(0),i=n.at(1);return r&&i?[r.position,i.position]:null}function H3(e,t){return e.map(({position:e,direction:n})=>({position:{x:e.x+t.x,y:e.y+t.y},axis:n===`HORIZONTAL`?{x:1,y:0}:{x:0,y:1}}))}const U3=/* @__PURE__ */ new Set([`MIDDLE_TO_START`,`MIDDLE_TO_END`]),W3=/* @__PURE__ */ new Set([`NONE`,`ABOVE`,`BELOW`]);function G3(e){if(!e||typeof e!=`object`)return null;let{section:t,offset:n,offAxisOffset:r}=e;return!t||!U3.has(t)||typeof n!=`number`?null:{section:t,offset:n,offAxis:r&&W3.has(r)?r:`NONE`}}const K3=/* @__PURE__ */ new Set([`NONE`,`AUTO`,`AUTO_HORIZONTAL`,`TOP`,`RIGHT`,`BOTTOM`,`LEFT`,`CENTER`,`EDGE`,`ABSOLUTE`]),q3=/* @__PURE__ */ new Set([`NONE`,`ROUND`,`SQUARE`,`ARROW_LINES`,`ARROW_EQUILATERAL`,`TRIANGLE_FILLED`,`DIAMOND_FILLED`,`CIRCLE_FILLED`]),J3=/* @__PURE__ */ new Set([`ELBOWED`,`STRAIGHT`,`CURVED`]);function Y3(e){return e&&K3.has(e)?e:`NONE`}function X3(e,t){return typeof e==`string`&&q3.has(e)?e:t}function Z3(e){let t=e??{},n=t.endpointNodeID;return{sourceId:n&&!L_(n)?K(n):null,magnet:Y3(t.magnet),position:{x:t.position?.x??0,y:t.position?.y??0}}}function Q3(e,t,n){let r=e.sourceId===null?null:n(e.sourceId)??null;return r||e.sourceId===null?{nodeId:r,magnet:e.magnet,position:e.position}:{nodeId:null,magnet:`NONE`,position:t??e.position}}function $3(e,t,n,r){let i=Mn(e,t);e.updateNode(t.id,{connectorStart:Q3(Z3(n.connectorStart),i?.start,r),connectorEnd:Q3(Z3(n.connectorEnd),i?.end,r)})}function e6(e,t,n,r){let{nodeType:i,name:a,...o}=J4(P3(e,t,n),r,`occurrence`);return o}function t6(e,t,n,r){let i=M3(n),a=N3(n),{line:o,label:s,labelBackground:c}=R3,l=n.connectorLineStyle;e.updateNode(t.id,{fills:[],strokes:[],connectorLineType:typeof l==`string`&&J3.has(l)?l:`ELBOWED`,connectorStartCap:X3(n.connectorStartCap,`ROUND`),connectorEndCap:X3(n.connectorEndCap,`ARROW_LINES`),connectorControlPoints:B3(n.connectorControlPoints,t),connectorCurveHandles:V3(n.connectorBezierControlPoints,t),connectorLabelPosition:G3(n.connectorTextMidpoint)});let u=i.get(s)?.textData?.characters??``,d=e6(`RECTANGLE`,i.get(c),a.get(c),r),f=e6(`TEXT`,i.get(s),a.get(s),r);jn(e,t,{line:e6(`VECTOR`,i.get(o),a.get(o),r),labelBackground:{...d,visible:u!==``},label:{...f,x:(f.x??0)+(d.x??0),y:(f.y??0)+(d.y??0),visible:u!==``}})}function n6(e,t,n){let r=t?.nodeId?e.nodeIdToGuid?.get(t.nodeId):void 0;return t&&(r||!t.nodeId)?{endpointNodeID:r??{...I_},position:{...t.position},magnet:t.magnet}:{endpointNodeID:{...I_},position:{...n??{x:0,y:0}},magnet:`NONE`}}function r6(e,t,n){let r=le(n,z3),i=On(e.graph,t);if(!i)return r;let a=Mn(e.graph,t);if(r.connectorStart=n6(e,t.connectorStart,a?.start),r.connectorEnd=n6(e,t.connectorEnd,a?.end),r.connectorLineStyle=t.connectorLineType,r.connectorStartCap=t.connectorStartCap,r.connectorEndCap=t.connectorEndCap,t.connectorControlPoints.length>0&&(r.connectorControlPoints=H3(t.connectorControlPoints,t)),t.connectorCurveHandles&&(r.connectorBezierControlPoints=H3(t.connectorCurveHandles.map(e=>({position:e,direction:`HORIZONTAL`})),t)),t.connectorLabelPosition){let{section:e,offset:n,offAxis:i}=t.connectorLabelPosition;r.connectorTextMidpoint={section:e,offset:n,offAxisOffset:i}}r.connectorType=`MANUAL`,r.connectorVersion=1;let{line:o,label:s,labelBackground:c}=i,l={guidPath:k3(R3.line),strokePaints:T3(e,o),strokeWeight:o.strokes[0]?.weight??o.strokeWeight,strokeCap:`ROUND`,cornerRadius:o.cornerRadius,dashPattern:[...o.dashPattern]},{entry:u,derived:d}=I3(e,R3.label,s);r.nodeGenerationData={overrides:[l,u,{guidPath:k3(R3.labelBackground),visible:c.visible,fillPaints:w3(e,c),cornerRadius:c.cornerRadius}],useFineGrainedSyncing:!1,diffOnlyRemovals:[]};let f={};return e.serializeGeometry(o,f,e.blobs,t=>S3(e,t)),d.transform={m00:1,m01:0,m02:s.x-c.x,m10:0,m11:1,m12:s.y-c.y},f.vectorData&&L3(s,d)&&(r.derivedImmutableFrameData={overrides:[{guidPath:k3(R3.line),...F3(o),vectorData:f.vectorData},d,{guidPath:k3(R3.labelBackground),...F3(c)}],version:1}),r}const i6={read:t6,link:$3,write:r6};function a6(e,t){if(t.type!==`COMPONENT`||!t.parentId)return;let n=e.getNode(t.parentId);return n?.type===`COMPONENT_SET`?n:void 0}function o6(e,t){let n=e.closest(t.id,n=>n===t?!!a6(e,n):n.type===`INSTANCE`||!!a6(e,n));return n?.type===`INSTANCE`?s6(e,n):n}function s6(e,t){if(t.type!==`INSTANCE`)return;let n=Vs(e,t);return n&&a6(e,n)?n:void 0}function c6(e,t){let n=[...t].map(([t,n])=>({id:R_(t),parentPropDefId:R_(n),keptBy:e.id}));e.source={...e.source,fig:{...e.source.fig,rawNodeFields:{...e.source.fig.rawNodeFields,componentPropDefs:n}}}}function l6(e,t,n){let r=/* @__PURE__ */ new Map,i=t=>{let i=r.get(t.id);if(!i){let a=a6(e,t),o=new Set(a?.componentPropertyDefinitions.map(e=>e.id));i=new Map([...n(t)].filter(([,e])=>o.has(e))),r.set(t.id,i)}return i};for(let n of t){let t=a6(e,n)?i(n):void 0;if(t?.size&&(n.componentPropertyDefinitions=n.componentPropertyDefinitions.filter(e=>!t.has(e.id)),c6(n,t)),n.componentPropertyReferences.length>0){let t=o6(e,n),r=t?i(t):void 0;r?.size&&(n.componentPropertyReferences=n.componentPropertyReferences.map(e=>{let t=r.get(e.propertyId);return t?{...e,propertyId:t}:e}))}let r=s6(e,n),a=r?i(r):void 0;a?.size&&(n.componentPropertyAssignments=Object.fromEntries(Object.entries(n.componentPropertyAssignments).map(([e,t])=>[a.get(e)??e,t])))}}function u6(e){return e.symbolData}function d6(e){return u6(e)?.symbolOverrides??[]}function f6(e){return e.derivedSymbolData??[]}function p6(e){return u6(e)?.uniformScaleFactor??1}function m6(e,t,n){t(e,n);for(let n of d6(e))m6(n,t,n)}function h6(e){let t=e?.slotContentIdValue?.guid;if(t)return L_(t)?void 0:t}const g6={background:0,label:1},_6=[`guid`,`parentIndex`,`phase`,`type`,`name`,`visible`,`opacity`,`blendMode`,`locked`,`size`,`transform`,`autoRename`,`frameMaskDisabled`,`exportSettings`,`pluginData`,`pluginRelaunchData`],v6=[`textAutoResize`,`textTruncation`,`maxLines`],y6=[`fillPaints`,`strokePaints`,`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`dashPattern`,`effects`,`styleIdForFill`,`styleIdForStrokeFill`,`styleIdForEffect`];function b6(e,t){if(!e)return{};let{guidPath:n,...r}=Cy(e);return le(J4({...r,type:`RECTANGLE`},t,`occurrence`),[`fills`,`strokes`,`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`dashPattern`,`cornerRadius`,`effects`,`fillStyleId`,`strokeStyleId`,`effectStyleId`])}function x6(e,t,n){if(!e)return{};let{nodeType:r,name:i,...a}=J4(P3(`TEXT`,e,t),n,`occurrence`);return{...a,...Kn}}function S6(e,t,n,r){let{background:i,label:a}=g6,o=M3(n);e.updateNode(t.id,{...b6(o.get(i),r),shapeUserHeight:t.shapeUserHeight>0?t.shapeUserHeight:t.height,...qn(t.shapeWithTextType,t.width,t.height)});let s=N3(n).get(a);Zn(e,t,x6(o.get(a),s,r))}function C6(e,t,n){let r=Yn(e.graph,t);if(!r)return n;let i=le(n,_6);i.shapeWithTextType=t.shapeWithTextType,t.shapeUserHeight>0&&(i.shapeUserHeight=t.shapeUserHeight),t.shapeTruncates&&(i.shapeTruncates=!0);let a=g6,o={guidPath:k3(a.background),...le(n,y6),cornerRadius:t.cornerRadius},s=I3(e,a.label,r);return i.nodeGenerationData={overrides:[o,se(s.entry,v6)],useFineGrainedSyncing:!1,diffOnlyRemovals:[]},L3(r,s.derived)&&(i.derivedImmutableFrameData={overrides:[{guidPath:k3(a.background),...F3({...t,x:0,y:0})},s.derived],version:1}),i}const w6={read:S6,write:C6},T6={background:0,body:1,author:2},E6=[`guid`,`parentIndex`,`phase`,`type`,`name`,`visible`,`opacity`,`blendMode`,`locked`,`size`,`transform`,`effects`,`autoRename`,`frameMaskDisabled`,`exportSettings`,`pluginData`,`pluginRelaunchData`];function D6(e,t,n){let{nodeType:r,name:i,...a}=J4(P3(`TEXT`,e,t),n,`occurrence`);return{...a,...er}}function O6(e,t,n,r){let i=M3(n),a=N3(n),{background:o,body:s,author:c}=T6,l=D6(i.get(s),a.get(s),r),u=D6(i.get(c),a.get(c),r),d=i.has(c)?nr({fontSize:u.fontSize??0}):1;e.updateNode(t.id,{fills:Qv(i.get(o)?.fillPaints),...$n(d)}),ar(e,t,{scale:d},{body:l,author:u})}function k6(e,t,n){let r=rr(e.graph,t);if(!r)return n;let i=le(n,E6),a=w3(e,t),o=[{guidPath:k3(T6.background),fillPaints:a,cornerRadius:0}],s=[{guidPath:k3(T6.background),...F3({...t,x:0,y:0})}],c=!0;for(let[t,n]of[[T6.body,r.body],[T6.author,r.author]]){let r=I3(e,t,n);o.push(r.entry),s.push(r.derived),c&&=L3(n,r.derived)}return i.nodeGenerationData={overrides:o,useFineGrainedSyncing:!1,diffOnlyRemovals:[]},c&&(i.derivedImmutableFrameData={overrides:s,version:1}),i}const A6={SHAPE_WITH_TEXT:w6,STICKY:{read:O6,write:k6},CONNECTOR:i6};function j6(e){return A6[e]}const M6={guid:{...I_}},N6={name:{scene:[`name`],kind:`scalar`},opacity:{scene:[`opacity`],kind:`scalar`},fontSize:{scene:[`fontSize`],kind:`scalar`,length:!0},visible:{scene:[`visible`],kind:`visible`},variableModeBySetMap:{scene:[`variableModes`],kind:`variable-modes`},textData:{scene:[`text`,`styleRuns`,`textParagraphs`],kind:`text`},styleIdForText:{scene:[`textStyleId`],kind:`text-style`},fillPaints:{scene:[`fills`],kind:`paint`},strokePaints:{scene:[`strokes`],kind:`paint`},size:{scene:[`width`,`height`],kind:`size`,length:!0},stackSpacing:{scene:[`itemSpacing`],kind:`layout-distance`,length:!0},stackCounterSpacing:{scene:[`counterAxisSpacing`],kind:`layout-distance`,length:!0},stackHorizontalPadding:{scene:[`paddingLeft`],kind:`layout-distance`,length:!0},stackVerticalPadding:{scene:[`paddingTop`],kind:`layout-distance`,length:!0},stackPaddingRight:{scene:[`paddingRight`],kind:`layout-distance`,length:!0},stackPaddingBottom:{scene:[`paddingBottom`],kind:`layout-distance`,length:!0},textAutoResize:{scene:[`textAutoResize`],kind:`layout-mode`},stackChildPrimaryGrow:{scene:[`layoutGrow`],kind:`layout-mode`},stackPrimarySizing:{scene:[`primaryAxisSizing`],kind:`layout-mode`},stackCounterSizing:{scene:[`counterAxisSizing`],kind:`layout-mode`},stackChildAlignSelf:{scene:[`layoutAlignSelf`],kind:`layout-mode`},cornerRadius:{scene:[`cornerRadius`],kind:`node`,length:!0,absent:0},rectangleTopLeftCornerRadius:{scene:[`topLeftRadius`],kind:`node`,length:!0,absent:0},rectangleTopRightCornerRadius:{scene:[`topRightRadius`],kind:`node`,length:!0,absent:0},rectangleBottomRightCornerRadius:{scene:[`bottomRightRadius`],kind:`node`,length:!0,absent:0},rectangleBottomLeftCornerRadius:{scene:[`bottomLeftRadius`],kind:`node`,length:!0,absent:0},rectangleCornerRadiiIndependent:{scene:[`independentCorners`],kind:`node`,absent:!1},cornerSmoothing:{scene:[`cornerSmoothing`],kind:`node`,absent:0},strokeWeight:{scene:[`strokeWeight`],kind:`node`,length:!0},strokeAlign:{scene:[`strokeAlign`],kind:`node`,absent:`CENTER`},borderTopWeight:{scene:[`borderTopWeight`],kind:`node`,length:!0},borderRightWeight:{scene:[`borderRightWeight`],kind:`node`,length:!0},borderBottomWeight:{scene:[`borderBottomWeight`],kind:`node`,length:!0},borderLeftWeight:{scene:[`borderLeftWeight`],kind:`node`,length:!0},borderStrokeWeightsIndependent:{scene:[`independentStrokeWeights`],kind:`node`,absent:!1},strokeCap:{scene:[`strokeCap`],kind:`node`,absent:`NONE`},strokeJoin:{scene:[`strokeJoin`],kind:`node`,absent:`MITER`},miterLimit:{scene:[`strokeMiterLimit`],kind:`node`},dashPattern:{scene:[`dashPattern`],kind:`node`,length:!0,absent:[]},blendMode:{scene:[`blendMode`],kind:`node`,absent:`PASS_THROUGH`},effects:{scene:[`effects`],kind:`node`,absent:[]},locked:{scene:[`locked`],kind:`node`,absent:!1},layoutGrids:{scene:[`layoutGrids`],kind:`node`,absent:[]},styleIdForFill:{scene:[`fillStyleId`],kind:`node`,absent:M6},styleIdForStrokeFill:{scene:[`strokeStyleId`],kind:`node`,absent:M6},styleIdForEffect:{scene:[`effectStyleId`],kind:`node`,absent:M6},stackPrimaryAlignItems:{scene:[`primaryAxisAlign`],kind:`node`},stackCounterAlignItems:{scene:[`counterAxisAlign`],kind:`node`},stackPositioning:{scene:[`layoutPositioning`],kind:`node`},fontName:{scene:[`fontFamily`,`fontWeight`,`italic`,`fontStyle`],kind:`node`},fontVariations:{scene:[`fontVariations`],kind:`node`,absent:[]},detachOpticalSizeFromFontSize:{scene:[`opticalSizeFromFontSize`],kind:`node`,absent:!1},lineHeight:{scene:[`lineHeight`],kind:`node`,absent:{value:100,units:`PERCENT`}},letterSpacing:{scene:[`letterSpacing`],kind:`node`},paragraphSpacing:{scene:[`paragraphSpacing`],kind:`node`,length:!0,absent:0},textCase:{scene:[`textCase`],kind:`node`,absent:`ORIGINAL`},textDecoration:{scene:[`textDecoration`],kind:`node`,absent:`NONE`},textAlignHorizontal:{scene:[`textAlignHorizontal`],kind:`node`},textAlignVertical:{scene:[`textAlignVertical`],kind:`node`},textTruncation:{scene:[`textTruncation`],kind:`node`,absent:`DISABLED`},maxLines:{scene:[`maxLines`],kind:`node`}},P6=Object.entries(N6);new Map(Object.entries(ui(P6.flatMap(([e,t])=>t.scene.map(n=>({scene:n,raw:e,field:t}))),e=>e.scene)).map(([e,t])=>[e,t.map(({raw:e,field:t})=>({raw:e,field:t}))]));function F6(e){return P6.flatMap(([t,n])=>n.kind===e?[t]:[])}F6(`scalar`);const I6=Object.fromEntries(F6(`layout-distance`).map(e=>[N6[e].scene[0],e])),L6=[`componentKey`,`sourceLibraryKey`,`publishID`,`publishedVersion`,`sharedSymbolVersion`,`isSymbolPublishable`,`variantPropSpecs`,`componentPropDefs`,`overrideKey`],R6=[`stackChildAlignSelf`,`stackChildPrimaryGrow`,`stackPositioning`,`horizontalConstraint`,`verticalConstraint`],z6=[...L6,...R6],B6=oe({add:`ADDITION`,subtract:`SUBTRACTION`,multiply:`MULTIPLY`,divide:`DIVIDE`,negate:`NEGATE`,equal:`EQUALS`,notEqual:`NOT_EQUAL`,less:`LESS_THAN`,lessOrEqual:`LESS_THAN_OR_EQUAL`,greater:`GREATER_THAN`,greaterOrEqual:`GREATER_THAN_OR_EQUAL`,and:`AND`,or:`OR`,not:`NOT`,text:`STRINGIFY`,truthy:`IS_TRUTHY`,if:`TERNARY`});function V6(e){return e===void 0?void 0:B6[e]}const{token:H6,modeConditions:U6,modeAttribute:W6,libraryModes:G6}=e_;function K6(e){return fg(e,[H6,U6,W6,G6])}function q6(e){return bi(e)?void 0:e}function J6(e,t){return t!==void 0&&Math.fround(e)===Math.fround(t)}function Y6(e,t){let n=c2(e,H6)??{},r=Object.entries(n.expressions??{}).filter(([e,n])=>{if(!Object.hasOwn(t,e))return!1;let r=t[e];return typeof r!=`number`||J6(r,n.resolved)});return{unit:n.unit,expressions:q6(Object.fromEntries(r))}}function X6(e){return c2(e,U6)??{}}function Z6(e){return c2(e,W6)}function Q6(e){return c2(e,G6)??{}}const $6=e=>l.includes(e),eb=e=>u.includes(e);function tb(e){let t=(e.codeSyntax?.entries??[]).flatMap(({platform:e,value:t})=>eb(e)&&t?[[e,t]]:[]);return t.length>0?Object.fromEntries(t):void 0}function nb(e){let t=e.variableScopes?.filter($6),n=K6(y2(e)),r={description:e.description??e.symbolDescription??``,hiddenFromPublishing:e.isPublishable===!1,scopes:t?.length?t:void 0,codeSyntax:tb(e),pluginData:n.length>0?n:void 0};return typeof e.key==`string`&&(r.key=e.key),typeof e.version==`string`&&(r.version=e.version),r}function rb(e,t,n=e=>e){let r=0,i=0,a=e=>{let o=e.value;if(!o)return;o.alias&&=t(o.alias,r++)??o.alias;let s=[...o.expressionValue?.expressionArguments??[],...o.colorArrayValue?.colors??[],o.fontStyleValue?.asString,o.fontStyleValue?.asFloat,o.fontStyleValue?.asVariations];for(let e of o.mapValue?.values??[])e.guidKey&&=n(e.guidKey,i++),s.push(e.value);for(let e of s)e&&a(e)};a(e)}function ib(e){return e.layoutScale??1}function ab(e){return Xy(e.mainComponentId===null?1:ib(e))}function ob(e,t,n){for(let r of Ry(n)){if(r.variableData&&![`ALIAS`,`EXPRESSION`].includes(r.variableData.dataType??``))continue;let n=r.variableField&&Fy[r.variableField];n&&(j(e.instanceOverrides,e.id,t.id,Ee(n),t.boundVariables[n]??null),j(e.instanceOverrides,e.id,t.id,`boundVariables`))}}function sb(e,t){cb(e,t,p6(t))}function cb(e,t,n=1){for(let r of Ry(t)){let t=r.variableField&&Fy[r.variableField];if(!t)continue;e.variableBindingScales??={};let i=wy(r.variableData),a=i?.reference?i.multiplier:1,o=t===`opacity`?.01:1,s=r.variableData?.value?.expressionValue&&t!==`opacity`&&t!==`rotation`;e.variableBindingScales[t]=a*o/(s?n:1)}}function lb(e){let t=/* @__PURE__ */ new Map;for(let n of e){if(!n.guid||typeof n.key!=`string`)continue;let e=t.get(n.key)??/* @__PURE__ */ new Map,r=typeof n.version==`string`?n.version:``,i=K(n.guid);e.has(r)&&e.get(r)!==i||(e.set(r,i),t.set(n.key,e))}return e=>{if(e?.guid)return K(e.guid);let n=e?.assetRef;if(!n)return;let r=t.get(n.key);return n.version?r?.get(n.version):r?.has(``)?r.get(``):r?.size===1?r.values().next().value:void 0}}var ub=class extends Error{name=`UnsupportedExpressionError`};function db(e,t,n=0){if(n>64)throw Error(`Variable expression is too deeply nested`);let{value:r,dataType:i,resolvedDataType:a}=e;if(!r)throw Error(`Missing variable value`);let o=i??a;if(o===`ALIAS`){let e=t(r.alias);if(!e)throw Error(`Unresolved variable alias`);return{aliasId:e}}if(o===`COLOR`&&r.colorValue)return structuredClone(r.colorValue);if(o===`BOOLEAN`&&r.boolValue!==void 0)return r.boolValue;if(o===`STRING`&&r.textValue!==void 0)return r.textValue;if(o===`FLOAT`&&r.floatValue!==void 0)return r.floatValue;if(o===`EXPRESSION`)return fb(e,t,n);throw Error(`Unsupported variable value ${o}`)}function fb(e,t,n){let r=e.value;if(!r)throw Error(`Missing expression`);if(r.expressionValue?.expressionFunction===`COMPOSE_COLOR`)return hb(e,t);let i=r.expressionValue,a=V6(i?.expressionFunction);if(!a)throw i?.expressionFunction?new ub(`Unsupported variable expression ${i.expressionFunction}`):Error(`Missing variable expression function`);let o={operator:a,operands:(i?.expressionArguments??[]).map(e=>{if((e.dataType??e.resolvedDataType)===`ALIAS`&&!t(e.value?.alias))throw new ub(`${a} uses a variable this document lacks`);return mb(db(e,t,n+1))})},s=/* @__PURE__ */ zo(/* @__PURE__ */ No([`FLOAT`,`BOOLEAN`,`STRING`,`COLOR`]),e.resolvedDataType),c=/* @__PURE__ */ zo(u_,{expression:`FORMULA`,type:s.success?s.output:pb(o),value:o});if(!c.success)throw new ub(`Invalid ${a} expression`);return c.output}function pb(e){try{return eo(e)}catch{return}}function mb(e){if(typeof e!=`object`||!(`expression`in e))return e;if(e.expression===`FORMULA`)return e.value;throw new ub(`Unsupported nested ${e.expression} expression`)}function hb(e,t){let n=e.value?.expressionValue,r=n?.expressionArguments;if(n?.expressionFunction!==`COMPOSE_COLOR`||r?.length!==2)throw new ub(`Unsupported variable expression ${n?.expressionFunction}`);if(r.some(e=>e.dataType===`EXPRESSION`))throw new ub(`Unsupported nested color expression`);let i=db(r[0],t),a=db(r[1],t);return Ro(Uo,{expression:`COMPOSE_COLOR`,color:i,opacity:a})}function gb(e,t,n,r){let i=e.variableDataValues?.entries??[];if(!i.length)throw Error(`Missing mode values`);let a={};for(let o of i){let i=K(o.modeID);if(!t.includes(i))throw Error(`Unknown mode`);let s;try{s=db(o.variableData,n)}catch(t){if(!(t instanceof ub)||!r)throw t;let a=structuredClone(o.variableData),c=[],l=[];rb(a,e=>{c.push(n(e)??null)},e=>(l.push(K(e)),e)),s={expression:`UNSUPPORTED`,function:a.value?.expressionValue?.expressionFunction??``,value:{...a},references:c,modes:l},r({sourceId:e.guid?K(e.guid):``,modeId:i,reason:`unsupported-variable-expression`})}if(typeof s==`object`&&`expression`in s&&s.expression===`FORMULA`&&s.type!==e.variableResolvedType)throw Error(`Expression result type does not match ${e.variableResolvedType}`);a[i]=s}return a}function _b(e){return gi(e.variableSetModes??[],[e=>!e.sortPosition,e=>e.sortPosition??``])}function vb(e){let t=/* @__PURE__ */ new Map;for(let n of e){if(n.type!==`VARIABLE_SET`||!n.guid)continue;let e=_b(n).at(0);e&&t.set(K(n.guid),K(e.id))}return t}function yb(e){return e.type===`VARIABLE`||e.type===`VARIABLE_SET`}function bb(e,t=e=>e){let n=e.filter(yb),r=lb(n),i=/* @__PURE__ */ new Map;for(let e of n)e.type===`VARIABLE`&&e.guid&&i.set(K(e.guid),e);let a=/* @__PURE__ */ new Map,o=e=>{if(!a.has(e)){let n=i.get(e);a.set(e,n?xb(t(n),r):void 0)}return a.get(e)},s=/* @__PURE__ */ new Map,c;return{get defaultModes(){return c??=vb(n.filter(e=>e.type===`VARIABLE_SET`).map(t)),c},variableIdOf:r,collectionsReachedFrom(e){let t=s.get(e);return t||(t=Sb(e,o),s.set(e,t)),t}}}function xb(e,t){let n=e.variableSetID?t(e.variableSetID):e.parentIndex?.guid&&K(e.parentIndex.guid),r=[];for(let n of e.variableDataValues?.entries??[])Dy(n.variableData,e=>{let n=t(e);n&&r.push(n)});return{collection:n||void 0,aliases:r}}function Sb(e,t){let n=/* @__PURE__ */ new Set,r=/* @__PURE__ */ new Set,i=[e];for(let e=i.pop();e!==void 0;e=i.pop()){if(r.has(e))continue;r.add(e);let a=t(e);a?.collection&&n.add(a.collection),Ur(i,a?.aliases??[])}return n}function Cb(e,t,n,r){let i=(e,t)=>{if(!n)throw Error(`Unsupported document resource ${e.type}: ${t}`);n(structuredClone(e))};for(let n of t){if(n.type!==`VARIABLE_SET`)continue;let t=_b(n);if(!n.guid||t.length===0){i(n,`missing collection identity or modes`);continue}let r=K6(y2(n)),a=X6(n),o=Q6(n);e.addCollection({id:K(n.guid),name:n.name??`Variables`,modes:t.map(e=>{let t=K(e.id);return{modeId:t,name:e.name,condition:a[t],libraryModeId:o[t],...e.sortPosition?{sortPosition:e.sortPosition}:{}}}),defaultModeId:K(t[0].id),variableIds:[],modeAttribute:Z6(n),pluginData:r.length>0?r:void 0,key:typeof n.key==`string`?n.key:void 0,version:typeof n.version==`string`?n.version:void 0})}wb(e,t,i,r)}function wb(e,t,n,r){let i=lb(t);for(let a of t){if(a.type!==`VARIABLE`)continue;let t=a.variableResolvedType,o=a.variableSetID?i(a.variableSetID):a.parentIndex?.guid&&K(a.parentIndex.guid),s=o&&e.variableCollections.get(o);if(!a.guid||!s||!o||t!==`COLOR`&&t!==`BOOLEAN`&&t!==`STRING`&&t!==`FLOAT`){n(a,`unresolved collection, identity or type`);continue}let c={};try{Object.assign(c,gb(a,s.modes.map(e=>e.modeId),i,r))}catch(e){n(a,e instanceof Error?e.message:`Invalid mode value`);continue}let l=nb(a);e.addVariable({id:K(a.guid),name:a.name??`Variable`,type:t,collectionId:o,valuesByMode:c,...l,...Y6(a,c)})}}function Tb(e,t,n){let r=[],i=(e,a)=>{if(n(e))r.push({match:e,top:a});else if(!t.isInstance(e))for(let n of t.childrenOf(e))i(n,a)};for(let t of e)i(t,t);return r.length===1?{count:1,...r[0]}:{count:r.length}}function*Eb(e,t){yield e;for(let n of t(e))yield*Eb(n,t)}function Db(e){return e.guid?K(e.guid):void 0}function Ob(e){return e.phase!==`REMOVED`}function kb(e){return e.parentIndex?.guid?K(e.parentIndex.guid):void 0}function Ab(e,t){return cf(e.parentIndex?.position??``,t.parentIndex?.position??``)}function jb(e){let t=/* @__PURE__ */ new Map,n=/* @__PURE__ */ new Map;for(let r of e){let e=Db(r);if(e===void 0)continue;if(t.has(e))throw Error(`Duplicate source node ${e}`);t.set(e,r);let i=kb(r);if(i===void 0)continue;let a=n.get(i);a?a.push(r):n.set(i,[r])}for(let e of n.values())e.sort(Ab);return{sources:t,children:n}}function Mb(e,t){return e?.sessionID===t.sessionID&&e.localID===t.localID}function Nb(e){if(!e||typeof e!=`object`||!(`sessionID`in e)||!(`localID`in e)||typeof e.sessionID!=`number`||typeof e.localID!=`number`)return;let t={sessionID:e.sessionID,localID:e.localID};return L_(t)?void 0:t}function Pb(e,t){return Mb(e.guid,t)||Mb(Nb(e.overrideKey),t)}function Fb({children:e}){return{childrenOf:t=>e.get(Db(t)??``)??[],isInstance:e=>e.symbolData?.symbolID!==void 0}}function Ib(e,t,n){let{count:r,match:i,top:a}=Tb(e.children.get(t)??[],Fb(e),e=>Pb(e,n));return{count:r,record:i,topChild:a}}function Lb(e,t,n){let r=K(t);for(let[t,i]of n.entries()){let a=e.sources.get(r);if(!a)return!1;if(t===0&&Pb(a,i))continue;let{record:o}=Ib(e,r,i);if(!o)return!1;if(t===n.length-1)return!0;if(!o.symbolData?.symbolID)return!1;r=K(o.symbolData.symbolID)}return!1}function Rb({sources:e},t){let n=/* @__PURE__ */ new Set;for(let r=t;r!==void 0&&!n.has(r);){n.add(r);let t=e.get(r);if(!t)return;if(t.type===`SYMBOL`)return r;r=kb(t)}}function zb(e,t){let n=t,r=/* @__PURE__ */ new Set;for(;!r.has(n);){r.add(n);let t=e.sources.get(n);if(t?.type!==`INSTANCE`||!t.symbolData?.symbolID)return n;n=K(t.symbolData.symbolID)}return n}function Bb(e){let t=e.value;if(t&&(t.boolValue!==void 0||t.textValue!==void 0||t.guidValue!==void 0||t.textDataValue!==void 0))return t;let n=e.varValue?.value;if(n?.symbolIdValue?.guid)return{guidValue:n.symbolIdValue.guid};if(n?.boolValue!==void 0)return{boolValue:n.boolValue};if(n?.textValue!==void 0)return{textValue:n.textValue};if(n?.textDataValue!==void 0)return{textDataValue:n.textDataValue};if(n?.slotContentIdValue)return{slotContentIdValue:n.slotContentIdValue}}function Vb(e,t,n,r){let i=structuredClone([...e]);for(let e of t){let t=Bb(e);if(!e.defID||!t)continue;let a={id:e.defID,value:structuredClone(t),origin:`assignment`};n!==void 0&&(a.rank=n),r!==void 0&&(a.ownerId=r);let o=i.findIndex(e=>Mb(e.id,a.id));if(o===-1){i.push(a);continue}let s=i[o];i[o]={...a,superseded:[...s.superseded??[],structuredClone(s.value)]}}return i}function Hb(e){return(e.componentPropDefs??[]).flatMap(e=>e.id&&e.initialValue?[{id:e.id,value:structuredClone(e.initialValue),origin:`default`}]:[])}function Ub(e,t,n){let r={...e},i=e.componentPropRefs;for(let e of i??[]){if(!e.defID||e.isDeleted)continue;let i=t.find(t=>Mb(t.id,e.defID));if(!i)continue;let{value:a,origin:o}=i,s=e=>{n?.({definitionId:structuredClone(i.id),field:e,origin:o},i)};if(e.componentPropNodeField===`VISIBLE`&&a.boolValue!==void 0)r.visible=a.boolValue,s(`visible`);else if(e.componentPropNodeField===`TEXT_DATA`){let e=typeof a.textValue==`string`?a.textValue:a.textValue?.characters??a.textDataValue?.characters;e!==void 0&&(e!==r.textData?.characters&&(r.derivedTextData=void 0),r.textData={...r.textData,characters:e},s(`textData`))}else e.componentPropNodeField===`OVERRIDDEN_SYMBOL_ID`&&a.guidValue?(r.symbolData={...r.symbolData,symbolID:a.guidValue},s(`symbolData`)):e.componentPropNodeField===`SLOT_CONTENT_ID`&&a.slotContentIdValue&&s(`slotContent`)}return r}function Wb(e,t){return e.slice(1).flatMap(e=>e.assignments).filter(t).flatMap(e=>e.defID?[K(e.defID)]:[])}function Gb(e,t){let n=[],r=[];e.type===`INSTANCE`&&e.symbolData?.symbolID&&e.variableModeBySetMap&&r.push({path:[e.symbolData.symbolID],props:{variableModeBySetMap:e.variableModeBySetMap}});for(let i of d6(e)){let{guidPath:e,overriddenSymbolID:a,componentPropAssignments:o,...s}=i,c=e?.guids??[];if(!c.length)continue;let l=o??[];(a||l.length)&&n.push({owner:t,declaredPath:c,path:c,swap:a,assignments:l}),Object.keys(s).length&&r.push({path:c,props:s})}return{structural:n,claims:r}}function Kb(e,t,n){for(let r of n??[]){let n=Bb(r);n?.guidValue&&e.push(n.guidValue);let i=n?.slotContentIdValue?.guid;i&&(e.push(i),t.push(i))}}const qb=[];function Jb(e,t){let n=[],r=e.symbolData?.symbolID;r&&n.push(r);for(let r of d6(e))r.overriddenSymbolID&&n.push(r.overriddenSymbolID),Kb(n,t,r.componentPropAssignments);return Kb(n,t,e.componentPropAssignments),n}function Yb(e){let t=[];for(let n of e){let e=n.initialValue;e?.guidValue&&t.push(K(e.guidValue))}return t}function*Xb({sources:e,children:t},n){let r=e.get(n);r&&(yield*Eb(r,e=>{let n=Db(e);return(n===void 0?void 0:t.get(n))??[]}))}function Zb(e){let t=/* @__PURE__ */ new Map,n=/* @__PURE__ */ new Map,r=[],i=/* @__PURE__ */ new Set,a=/* @__PURE__ */ new Set,o=e=>{t.set(e,t.size),n.set(e,t.size-1),r.push(e),i.add(e)};for(let s of e.keys()){if(t.has(s))continue;o(s);let c=[{id:s,next:0}];for(;c.length>0;){let s=c[c.length-1],l=e.get(s.id)??[];if(s.next<l.length){let e=l[s.next++];t.has(e)?i.has(e)&&n.set(s.id,Math.min(n.get(s.id)??0,t.get(e)??0)):(o(e),c.push({id:e,next:0}));continue}c.pop();let u=c.at(-1);if(u&&n.set(u.id,Math.min(n.get(u.id)??0,n.get(s.id)??0)),n.get(s.id)!==t.get(s.id))continue;let d=[],f;do{if(f=r.pop(),f===void 0)break;i.delete(f),d.push(f)}while(f!==s.id);if(d.length>1||l.includes(s.id))for(let e of d)a.add(e)}}return a}function*Qb(e,t){let n=/* @__PURE__ */ new Set;for(let r=t;r!==void 0;r=e(r)){if(n.has(r))return;n.add(r),yield r}}function $b(e,t){let n=/* @__PURE__ */ new Map;return r=>{let i=[],a=null;for(let o=r;o!==void 0;o=e(o)){let e=n.get(o);if(e!==void 0){a=e;break}if(i.includes(o))break;if(i.push(o),t.has(o)){a=o;break}}for(let e of i)n.set(e,a);return a}}function e8(e,t){let n=/* @__PURE__ */ new Set;for(let[,e]of t)for(let t of e)n.add(t);let r=$b(e,n),i=/* @__PURE__ */ new Map,a=(e,t)=>{let n=i.get(e);if(!n)i.set(e,[...t]);else for(let e of t)n.push(e)};for(let[e,n]of t){let t=r(e);t!==null&&a(t,n)}for(let t of n){let n=e(t),i=n===void 0?null:r(n);i!==null&&a(i,[t])}return i}function t8(e,t){let n=/* @__PURE__ */ new Map;for(let[t,r]of e)for(let e of r){let r=n.get(e);r?r.push(t):n.set(e,[t])}let r=new Set(t),i=[...t];for(let e=i.pop();e!==void 0;e=i.pop())for(let t of n.get(e)??[])r.has(t)||(r.add(t),i.push(t));return r}function n8(e){let t=[],n=/* @__PURE__ */ new Map,r=[],i=/* @__PURE__ */ new Map;return{add(e){let a=Db(e);if(a===void 0)return;let o=Jb(e,qb);for(let e of qb)i.set(K(e),a);qb.length=0;let s=e.componentPropDefs;if(!s){o.length>0&&t.push([a,o.map(K)]);return}let c=Yb(s);c.length>0&&n.set(a,c),s.some(e=>e.parentPropDefId)&&r.push(a);let l=[...o.map(K),...c];l.length>0&&t.push([a,l])},slotAssigners:()=>i,reaching(){let i=[...t],a=/* @__PURE__ */ new Map,o=(t,r)=>{if(t===void 0||r.has(t))return[];let i=a.get(t);if(i)return i;r.add(t);let s=n.get(t)??[],c=o(e(t),r),l=s;return s.length===0?l=c:c.length>0&&(l=[...s,...c]),a.set(t,l),l};for(let t of r){let n=o(e(t),/* @__PURE__ */ new Set([t]));n.length>0&&i.push([t,[...n]])}let s=e8(e,i),c=Zb(s);if(c.size===0)return c;let l=t8(s,c);for(let[t,n]of i)if(n.some(e=>l.has(e)))for(let n of Qb(e,t))l.add(n);return l}}}function r8(e){let t=n8(t=>{let n=e.sources.get(t);return n&&kb(n)});for(let n of e.sources.values())t.add(n);return{reaching:t.reaching(),slotAssigners:t.slotAssigners()}}function i8({sources:e}){let t=[];for(let[n,r]of e){let i=kb(r);i!==void 0&&e.has(i)||t.push({id:n,document:r.type===`DOCUMENT`})}return[...t.filter(e=>e.document),...t.filter(e=>!e.document)].map(e=>e.id)}function a8(e,t){let n=[];for(let r of Xb(e,t)){let i=Db(r),a=kb(r);i!==void 0&&i!==t&&r.type===`SYMBOL`&&a!==void 0&&Rb(e,a)===t&&n.push({ownerId:i,componentId:i,held:!0})}return n}function o8(e){let t=e.whole(),{reaching:n,slotAssigners:r}=e.references(),i=t=>{let n=/* @__PURE__ */ new Set;for(let i=t;!n.has(i);){if(n.add(i),Rb(e.order,i)!==void 0)return i;let t;for(let n=i;n!==void 0&&t===void 0;){t=r.get(n);let i=e.order.sources.get(n);n=i&&kb(i)}if(t===void 0)return i;i=t}return t},a=/* @__PURE__ */ new Set,o=/* @__PURE__ */ new Map,s=[],c=e=>{let t=s.findIndex(t=>t.componentId===e);return s.slice(t+1).find(e=>e.enteredBy!==null)?.enteredBy??void 0},l=(r,u)=>{o.set(r,`walking`),s.push({componentId:r,enteredBy:u});let d=/* @__PURE__ */ new Map;for(let t of Xb(e.order,r)){let e=Db(t);e!==void 0&&d.set(e,d.size)}let f=a8(e.order,r),p=()=>[...e.discover(t,r,a).map(e=>({...e,ownerId:i(e.ownerId)})).filter(({ownerId:t})=>Rb(e.order,t)===r),...f].toSorted((e,t)=>(d.get(e.ownerId)??0)-(d.get(t.ownerId)??0)),m=/* @__PURE__ */ new Set,h=p();for(let e=0;e<h.length;e++){let{ownerId:r,componentId:i,held:s}=h[e],u=`${r} ${i}`;if(a.has(r)||m.has(u))continue;m.add(u);let d=zb(t,i),f=o.get(d);if(f===`walking`){let e=s?c(d):r;e!==void 0&&a.add(e)}else if(f===void 0&&n.has(d)&&t.sources.get(d)?.type===`SYMBOL`){let t=a.size;l(d,s?null:r),a.size!==t&&(h=p(),e=-1)}}s.pop(),o.set(r,`done`)};for(let t of i8(e.order))for(let r of Xb(e.order,t)){let e=Db(r);e!==void 0&&r.type===`SYMBOL`&&n.has(e)&&!o.has(e)&&l(e,null)}return a}function s8(e){let t;return{ensure(n,r){if(!t&&e.references().reaching.has(n)){t=o8(e);for(let e of t)r?.(e)}},dropped:()=>t??/* @__PURE__ */ new Set}}function c8(e,t){let n=e.properties;t.derivedTextData&&(n.derivedTextData=structuredClone(t.derivedTextData)),t.fontSize!==void 0&&(n.fontSize=t.fontSize),t.lineHeight!==void 0&&(n.lineHeight=structuredClone(t.lineHeight)),t.letterSpacing!==void 0&&(n.letterSpacing=structuredClone(t.letterSpacing)),t.size&&(n.size=structuredClone(t.size),e.derivedSize=structuredClone(t.size)),t.transform&&(n.transform=structuredClone(t.transform));let{fillGeometry:r,strokeGeometry:i,vectorData:a}=t;r&&(n.fillGeometry=structuredClone(r),e.inheritedOutlineScale&&(e.inheritedOutlineScale.fill={x:1,y:1})),i&&(n.strokeGeometry=structuredClone(i),e.inheritedOutlineScale&&(e.inheritedOutlineScale.stroke={x:1,y:1})),a&&(n.vectorData=structuredClone(a))}const l8={styleIdForFill:[`fillPaints`,`backgroundPaints`,`backgroundColor`],styleIdForStrokeFill:[`strokePaints`],styleIdForText:[`fontName`,`fontVersion`,`fontSize`,`semanticWeight`,`semanticItalic`,`lineHeight`,`letterSpacing`,`textTracking`,`textDecoration`,`textCase`,`fontVariantCommonLigatures`,`fontVariantContextualLigatures`,`toggledOnOTFeatures`,`toggledOffOTFeatures`,`paragraphSpacing`,`paragraphIndent`,`listSpacing`],styleIdForEffect:[`effects`],styleIdForGrid:[`layoutGrids`]};function u8(e){if(!D(e)||!D(e.guid))return!1;let{sessionID:t,localID:n}=e.guid;return t===I_.sessionID&&n===I_.localID}function d8(e,t){let n=e?.[t];if(n!==void 0||!(t in N6))return n;let r=N6[t];return`absent`in r?r.absent:void 0}function f8(e,t,n){for(let r of Object.keys(l8)){if(!u8(t[r]))continue;let i=l8[r];for(let r of i){if(r in t)continue;let i=d8(n,r);i===void 0?Reflect.deleteProperty(e.properties,r):t[r]=structuredClone(i)}}}const p8={fontSize:[`FONT_SIZE`],fontName:[`FONT_FAMILY`,`FONT_STYLE`],lineHeight:[`LINE_HEIGHT`],letterSpacing:[`LETTER_SPACING`],textDecoration:[],textCase:[],paragraphSpacing:[`PARAGRAPH_SPACING`],paragraphIndent:[`PARAGRAPH_INDENT`],listSpacing:[],leadingTrim:[]},m8={textDecoration:`NONE`,textCase:`ORIGINAL`,paragraphSpacing:0,paragraphIndent:0,listSpacing:0,leadingTrim:`NONE`},h8=[`variableConsumptionMap`,`parameterConsumptionMap`];function g8(e){return new Set(Ry(e).flatMap(e=>e.variableField===void 0?[]:[e.variableField]))}function _8(e,t){return p8[t].some(t=>e.has(t))}function v8(e,t){return(e??[]).filter(e=>e.variableField===void 0||!t.has(e.variableField))}function y8(e,t){for(let n of h8){let r=e[n];if(!r)continue;let i=v8(r.entries,t);i.length===0?Reflect.deleteProperty(e,n):e[n]={...r,entries:i}}}function b8(e,t,n){let r=Ry(t).filter(e=>e.variableField!==void 0&&n.has(e.variableField));if(y8(e.properties,n),r.length===0)return;let i=structuredClone(r),a=e.properties.parameterConsumptionMap?.entries??[];e.properties.parameterConsumptionMap={entries:[...a,...i]},cb(e,{parameterConsumptionMap:{entries:i}})}function x8(e,t,n){if(`styleIdForText`in t)return;let r=g8(t),i=E2.filter(e=>e in t||_8(r,e));if(i.length===0)return;let a=n(e.properties.styleIdForText);if(!a)return;let o=g8(a),s=e=>a[e]??m8[e],c=i.filter(e=>s(e)!==void 0||_8(o,e));for(let n of c){let r=s(n);Reflect.deleteProperty(t,n),r!==void 0&&Object.assign(e.properties,{[n]:structuredClone(r)})}let l=new Set(c.flatMap(e=>p8[e]));y8(t,l),b8(e,a,l)}const S8=[`fontSize`,`fontName`,`fontVariations`,`detachOpticalSizeFromFontSize`,`letterSpacing`,`lineHeight`,`textCase`,`textAlignHorizontal`,`textAlignVertical`,`textAutoResize`,`styleIdForText`,`fontVariantCommonLigatures`,`fontVariantContextualLigatures`];function C8(e,t){if(`derivedTextData`in t)return;let n=t.textData;(n!==void 0&&Object.entries(n).some(([t,n])=>!N(n,e.textData?.[t]))||S8.some(n=>n in t&&!N(e[n],t[n])))&&(e.derivedTextData=void 0)}const w8={childrenOf:e=>e.children,isInstance:e=>e.mainComponentId!==null};function T8(e){return Eb(e,e=>e.children)}var E8=class extends Error{diagnostic;constructor(e,t){super(t),this.diagnostic=e,this.name=`InstancePathError`}},D8=class extends Error{count;constructor(e,t){super(`Expected one instance-path target for ${K(t)}; found ${e}`),this.count=e,this.name=`SegmentError`}};function O8(e,t,n,r){return new E8({ownerId:e,mainComponentId:t,path:structuredClone(n),reason:r.count===0?`missing-target`:`ambiguous-target`},`Override declared by ${e}, path [${n.map(K).join(`, `)}]: ${r.message}`)}function k8(e,t){let n=K(t),{count:r,match:i}=Tb(e.children,w8,e=>Mb(e.overrideKey,t)||e.sourceId===n);if(!i)throw new D8(r,t);return i}function A8(e,t){return Mb(e.properties.symbolData?.symbolID,t)||Mb(e.mainComponentOverrideKey,t)||Mb(e.sourceComponentOverrideKey,t)||Mb(e.sourceComponentId,t)}function j8(e,t){let n=e;for(let[r,i]of t.entries())r===0&&A8(e,i)||(n=k8(n,i));return n}function M8(e,t,n=()=>/* @__PURE__ */ new Set){return{index:e,options:t,assignedFields:/* @__PURE__ */ new WeakMap,replacedComponents:/* @__PURE__ */ new WeakMap,dropped:n}}function N8(e,t,n){let r=t=>{let n=e.sources.get(t);return n&&kb(n)},i=/* @__PURE__ */ new Set;for(let e=r(n);e!==void 0;e=r(e)){if(e===t)return!0;if(i.has(e))return!1;i.add(e)}return!1}function P8(e){let t=[e.mainComponentId??e.sourceId],n=e=>{if(e.slotContentId!==void 0&&t.push(e.slotContentId),!w8.isInstance(e))for(let t of e.children)n(t)};for(let t of e.children)n(t);return t}function F8({index:e,dropped:t},n,r){let i=t();if(i.size===0)return!1;let a=P8(n);for(let t of i){let n=e.sources.get(t);if(n&&Pb(n,r)&&a.some(n=>N8(e,n,t)))return!0}return!1}function I8({index:e,assignedFields:t},n,r,i,a){let o=t.get(i),s=Object.fromEntries(Object.entries(a.props).filter(([e])=>{let t=o?.get(e);return t===void 0||t>=r}));x8(i,s,e.textStyle),Object.keys(s).length!==0&&(f8(i,s,e.sources.get(i.sourceId)),cb(i,s),C8(i.properties,s),Object.assign(i.properties,Cy(s),By(i.properties,s)),`name`in s&&(i.hasOwnName=!0),n.propertyClaims.push({declaredBy:n.sourceId,path:structuredClone(a.path),properties:structuredClone(s)}))}function L8(e,t,n){let{index:r,replacedComponents:i}=e,a=t;for(let[t,o]of n.entries()){let s=n.slice(t);if((i.get(a)??[]).some(e=>Lb(r,e,s)))return!0;if(!(t===0&&A8(a,o)))try{a=k8(a,o)}catch(t){if(!(t instanceof D8))throw t;return t.count===0&&F8(e,a,o)}}return!1}function R8(e,t,n){try{return j8(t,n)}catch(r){if(!(r instanceof D8))throw r;let i=O8(t.sourceId,t.mainComponentId,n,r);if(i.diagnostic.reason===`missing-target`&&L8(e,t,n))return;let{options:a}=e;if(!a.onUnresolvedProperty)throw i;a.onUnresolvedProperty(i.diagnostic);return}}function z8(e,t,n,r){for(let i of r){let r=R8(e,t,i.path);r&&I8(e,t,n,r,i)}}function B8(e,t,n){if(!e.options.derivedBounds)return;let r=n.derivedSymbolData;for(let n of r??[]){let r=n.guidPath?.guids;if(!r?.length)continue;let i=R8(e,t,r);i&&i!==t&&c8(i,n)}}function V8(e,t){if(!t)return[];let n=Nb(e.get(K(t))?.overrideKey);return n?[t,n]:[t]}function H8(e,t,n){let r=e.symbolData?.symbolID;return t?[...r?[r]:[],...n].filter(e=>!Mb(e,t)):[]}function U8(e,t,n,r,i,a){let o=n.symbolData?.symbolID,s=H8(t,o,r),c=[...V8(e,t.symbolData?.symbolID),...V8(e,o)],l=e=>c.some(t=>Mb(t,e)),u=[{assignments:n.componentPropAssignments??[],rank:a,ownerId:Db(t)}],d=[],f,p=(t,n)=>{if(!o)throw Error(`Swap target is not an instance`);Mb(o,t)||s.push(o),o=t,f=n;for(let t of V8(e,o))l(t)||c.push(t)};for(let e of i){let t=e.path.length===0||l(e.path[0]);!t||e.path.length>1?d.push(t?{...e,path:e.path.slice(1)}:e):(e.swap&&p(e.swap,e.owner),e.assignments.length&&u.push({assignments:e.assignments,rank:e.owner.rank,ownerId:e.owner.id}))}return{effective:o,replaced:s,swappedBy:f,groups:u,descendant:d}}function W8(e,t){let n=e.get(t.sourceId);if(n?.type===`INSTANCE`)return t.properties.name;let r=n?.parentIndex?.guid,i=r?e.get(K(r)):void 0;return i?.isStateGroup===!0?i.name:t.properties.name}function G8(e,t){let n=h6(t.varValue?.value);return!!n&&!e.has(K(n))}function K8(e,t){return t?{mainComponentId:t.mainComponentId??t.sourceId,mainComponentOverrideKey:t.mainComponentOverrideKey??t.overrideKey,propertyClaims:structuredClone(t.propertyClaims),variableBindingScales:{...t.variableBindingScales},hasOwnName:e.get(t.sourceId)?.type===`INSTANCE`&&t.hasOwnName}:{mainComponentId:null,mainComponentOverrideKey:void 0,propertyClaims:[],variableBindingScales:{},hasOwnName:!1}}function q8(e,t,n,r,{effective:i,replaced:a,groups:o},{base:s,children:c},l){let u=n.symbolData?.symbolID,[,d]=V8(e,u),f=s&&i&&!Mb(u,i)&&r.type===`INSTANCE`?se(r,[`fillPaints`,`styleIdForFill`]):r,p={sourceId:t,sourceComponentId:u,sourceComponentOverrideKey:d,...K8(e,s),bindingClaims:l,overrideKey:Nb(r.overrideKey),properties:{...s&&se(s.properties,z6),...f,...i&&r.symbolData?{symbolData:{...r.symbolData,symbolID:i}}:{},...zy(s?.properties??{},r)},children:c};return r.type===`INSTANCE`&&(p.properties.componentPropAssignments=o.flatMap(e=>e.assignments).filter(t=>!G8(e,t)),p.ownerAssignedProperties=Wb(o,t=>!G8(e,t))),s&&a.length&&!p.hasOwnName&&(p.properties.name=s.defaultInstanceName??s.properties.name),p.defaultInstanceName=W8(e,p),p}const J8=/* @__PURE__ */ new Set,Y8=/* @__PURE__ */ new WeakMap;function X8(e,t,n){for(let r of Ry(e))Dy(r.variableData,e=>{let r=t(e);r&&n.add(r)});for(let r of e.textData?.styleOverrideTable??[])X8(r,t,n);for(let r of d6(e))X8(r,t,n)}function Z8(e){let t=u6(e)?.symbolID,n=d6(e).flatMap(({overriddenSymbolID:e})=>e?[e]:[]);return t?[t,...n]:n}function Q8({sources:e,children:t,variables:n}){let r=i=>{let a=Y8.get(i);if(a)return a;Y8.set(i,J8);let o=/* @__PURE__ */ new Set;X8(i,n.variableIdOf,o);let s=/* @__PURE__ */ new Set;for(let e of o)for(let t of n.collectionsReachedFrom(e))s.add(t);let c=e=>{for(let t of e?r(e):J8)s.add(t)},l=Db(i),u=l?t.get(l):void 0;for(let e of u??[])c(e);for(let t of Z8(i))c(e.get(K(t)));let d=s.size?s:J8;return Y8.set(i,d),d};return r}const $8=/* @__PURE__ */ new Map,ex=[],tx=/* @__PURE__ */ new WeakMap,nx=/* @__PURE__ */ new WeakMap;function rx(e){let t=e?.variableModeBySetMap;if(!e||typeof t!=`object`||!t)return;let n=tx.get(t);if(n)return n;let r=jy(e);return tx.set(t,r),r}function ix(e,...t){let n=t.filter(e=>!!e?.size);if(n.length===0)return e;let r=new Map(e);for(let[t,i]of n.flatMap(e=>[...e])){let n=i??e.get(t);n?r.set(t,n):r.delete(t)}return r}function ax(e){let t=nx.get(e);if(t)return t;let n=/* @__PURE__ */ new Map;return nx.set(e,n),n}function ox(e){return e.flatMap(({path:e,props:t})=>{let n=rx(t);return n&&e.length?[{path:e,modes:n}]:[]})}function sx(e,t){return e.flatMap(e=>{let n=t(e.path[0])?e.path.slice(1):e.path;return n.length?[{path:n,modes:e.modes}]:[]})}function cx(e){if(e.length<2)return e[0];let t=/* @__PURE__ */ new Map;for(let[n,r]of e.flatMap(e=>[...e]))t.has(n)||t.set(n,r);return t}function lx(e,t){let n=[],r=[],i=[];for(let a of e)if(!Pb(t,a.path[0]))i.push(a);else if(a.path.length===1)n.push(a.modes);else{let e={path:a.path.slice(1),modes:a.modes};r.push(e),i.push(e)}if(n.length!==0||r.length!==0)return{ending:cx(n),continuing:r,passing:i}}function ux(e){let{sources:t,variables:n}=e,r=ax(t),i=Q8(e),a=e=>e?t.get(K(e)):void 0,o=e=>{let n=r.get(e);if(n)return n;let i=t.get(e),s=i?kb(i):void 0,c=s?o(s):$8,l=i?.type===`INSTANCE`?a(i.symbolData?.symbolID):void 0,u=ix(c,rx(i)??rx(l));return r.set(e,u),u},s=(e,t)=>e.get(t)??n.defaultModes.get(t),c=(e,t,n)=>{let r=o(n);if(e.placed===r)return!1;let a=i(t),c=e.expandedComponent?i(e.expandedComponent):a,l=t=>(a.has(t)||c.has(t))&&s(e.placed,t)!==s(r,t);return[...e.placed.keys(),...r.keys()].some(l)},l=(e,t,n)=>{if(n.length===0)return ex;let r=e.symbolData?.symbolID,i=[a(t),a(r)];return sx(n,e=>Mb(e,t)||Mb(r,e)||i.some(t=>t!==void 0&&Pb(t,e)))};return{atParentOf(e){let n=t.get(e),r=n?kb(n):void 0;return{placed:r?o(r):$8,descendantClaims:ex}},enter(e,t,n,r){if(e.expandedComponent===t)return e;let i=e.descendantClaims.length?lx(e.descendantClaims,t):void 0,o=rx(t),s=i?.ending;if(!n)return!o&&!i?e:{placed:ix(e.placed,o,s),descendantClaims:i?.passing??e.descendantClaims};let c=a(n),u=[...i?.continuing??ex,...ox(r)];return{placed:ix(e.placed,o??rx(c),s),descendantClaims:l(t,n,u),expandedComponent:c}},applySavedSize(e,t,n){t.type===`INSTANCE`&&t.size&&(e.properties.size=structuredClone(t.size),c(n,t,e.sourceId)||(e.derivedSize=structuredClone(t.size)))}}}function dx(e,t,n){if(t===1&&n===1)return;let r=e.inheritedOutlineScale??{fill:{x:1,y:1},stroke:{x:1,y:1}};e.inheritedOutlineScale={fill:{x:r.fill.x*t,y:r.fill.y*n},stroke:{x:r.stroke.x*t,y:r.stroke.y*n}}}function fx(e,t,n){if(!t?.properties.size||!n.size)return;let r=p6(n);mx(e,{x:t.properties.size.x*r,y:t.properties.size.y*r},n.size)}function px(e,t,n,r,i){let a=r-n;if(i===`SCALE`&&n>0){let i=r/n;return{position:e*i,size:t*i}}return i===`MAX`?{position:e+a,size:t}:i===`CENTER`?{position:e+a/2,size:t}:i===`STRETCH`?{position:e,size:Math.max(0,t+a)}:{position:e,size:t}}function mx(e,t,n){if(t.x===n.x&&t.y===n.y)return;let r=e.properties.stackMode&&e.properties.stackMode!==`NONE`;for(let i of e.children){let e=i.properties;if(r&&e.stackPositioning!==`ABSOLUTE`||!e.size)continue;let a=e.transform??{m00:1,m01:0,m02:0,m10:0,m11:1,m12:0},o=px(a.m02,e.size.x,t.x,n.x,e.horizontalConstraint),s=px(a.m12,e.size.y,t.y,n.y,e.verticalConstraint),c={x:o.size,y:s.size};mx(i,e.size,c),e.type===`VECTOR`&&e.size.x>0&&e.size.y>0&&dx(i,c.x/e.size.x,c.y/e.size.y),e.size=c,e.transform={...a,m02:o.position,m12:s.position}}}const hx=(e,t)=>({x:e.x*t,y:e.y*t});function gx(e,t){e.fontSize!==void 0&&(e.fontSize*=t);for(let n of[`lineHeight`,`letterSpacing`]){let r=e[n];r?.units===`PIXELS`&&(e[n]={...r,value:r.value*t})}if(e.textData?.styleOverrideTable){e.textData=structuredClone(e.textData);for(let n of e.textData.styleOverrideTable??[])gx(n,t)}if(!e.derivedTextData)return;let n=structuredClone(e.derivedTextData);n.layoutSize&&=hx(n.layoutSize,t),n.truncatedHeight!==void 0&&(n.truncatedHeight*=t);for(let e of n.glyphs??[])e.position=hx(e.position,t),e.fontSize*=t;for(let e of n.baselines??[])e.position=hx(e.position,t),e.width*=t,e.lineHeight*=t,e.lineAscent*=t,e.lineY!==void 0&&(e.lineY*=t);e.derivedTextData=n}const _x=[`stackPadding`,...Object.values(I6)],vx=[`strokeWeight`,`cornerRadius`,`rectangleTopLeftCornerRadius`,`rectangleTopRightCornerRadius`,`rectangleBottomLeftCornerRadius`,`rectangleBottomRightCornerRadius`],yx=[`fontSize`,`lineHeight`,`letterSpacing`,`textData`,`derivedTextData`],bx=[..._x,...vx,...yx,`dashPattern`,`effects`,`size`,`transform`];function xx(e,t){for(let n of vx){let r=e[n];typeof r==`number`&&(e[n]=r*t)}e.dashPattern&&=e.dashPattern.map(e=>e*t),e.effects&&=e.effects.map(e=>({...e,offset:e.offset?{x:e.offset.x*t,y:e.offset.y*t}:e.offset,radius:typeof e.radius==`number`?e.radius*t:e.radius,spread:typeof e.spread==`number`?e.spread*t:e.spread}))}function Sx(e,t){let n=p6(t);if(!Number.isFinite(n)||n<=0)throw Error(`Invalid instance uniform scale`);if(n!==1){for(let t of T8(e)){t.layoutScale=(t.layoutScale??1)*n;for(let e of Object.keys(t.variableBindingScales??{}))t.variableBindingScales&&e!==`opacity`&&e!==`rotation`&&(t.variableBindingScales[e]*=n);let e=t.properties;gx(e,n),xx(e,n);for(let t of _x){let r=e[t];typeof r==`number`&&(e[t]=r*n)}e.type===`VECTOR`&&dx(t,n,n),e.size&&={x:e.size.x*n,y:e.size.y*n},e.transform&&={...e.transform,m02:e.transform.m02*n,m12:e.transform.m12*n},t.derivedSize&&={x:t.derivedSize.x*n,y:t.derivedSize.y*n}}for(let n of bx){let r=t[n];r!==void 0&&Object.assign(e.properties,{[n]:structuredClone(r)})}}}function Cx(e){let t=e.componentLoops??s8({order:e,references:Tx(()=>r8(e)),whole:()=>e,discover:Dx}),n=n=>(r,i={})=>Ox(e,r,n,i,{loops:t,dropped:t.dropped});return{instance:n(`INSTANCE`),component:n(`SYMBOL`),page:n(`CANVAS`)}}function wx(e){return s8({...e,discover:Dx})}function Tx(e){let t;return()=>(t??={current:e()}).current}const Ex=()=>void 0;function Dx(e,t,n){let r=[];return Ox(e,t,`SYMBOL`,{onUnresolvedProperty:Ex,onUnresolvedAssignment:Ex,onMissingComponent:Ex,onMissingSlotContent:Ex},{dropped:()=>n,onChoice:e=>r.push(e)}),r}function Ox(e,t,n,r,i){let{sources:a,children:o}=e,s=[],c=ux(e),l=M8(e,r,i.dropped),u=({boundary:t})=>t?.replaced.some(n=>Lb(e,n,t.path))??!1,d=(e,t)=>{if(t.count===0&&u(e))return;let n=O8(e.owner.id,e.owner.mainComponentId,e.declaredPath,t);if(t.count!==0||!r.onUnresolvedAssignment)throw n;e.owner.unresolved.push({...n.diagnostic,assignments:structuredClone(e.assignments)})},f=(t,n)=>{let r=/* @__PURE__ */ new Map;for(let i of n){let[n]=i.path,{count:a,topChild:o}=Ib(e,t,n);if(!o?.guid){d(i,new D8(a,n));continue}let s=K(o.guid),c=Pb(o,n),l={...i,path:c?i.path.slice(1):i.path},u=r.get(s);u?u.push(l):r.set(s,[l])}return r},p=(e,t)=>{let n=[],i=/* @__PURE__ */ new Map,o=[],s,c,l=Ub(e,t,(e,t)=>{if(n.push(e),t.origin===`assignment`&&t.rank!==void 0&&i.set(e.field,t.rank),e.field===`symbolData`&&t.rank!==void 0&&t.ownerId&&(c={ownerId:t.ownerId,rank:t.rank}),e.field===`symbolData`)for(let e of t.superseded??[])e.guidValue&&o.push(e.guidValue);if(e.field===`slotContent`){let e=h6(t.value);s=e?K(e):void 0}});if(s&&!a.has(s)){if(!r.onMissingSlotContent)throw Error(`Missing slot content ${s}`);r.onMissingSlotContent({slotId:Db(e)??``,slotContentId:s}),s=void 0}return{source:l,claims:n,bound:i,symbolOwner:c,superseded:o,slotContent:s}},m=(e,t)=>{let n=s.length-1;for(;n>=0&&s[n].componentId!==e;)n--;if(n<0)return!1;let{rank:r}=s[n];return t<r?!1:s.slice(n+1).every(e=>e.chosenAt>=r)},h=e=>r.onCyclicComponent?.({instanceId:e}),g=(e,{effective:t,swappedBy:n},r,a)=>{if(!t)return;let o=K(t),s=n?{ownerId:n.id,rank:n.rank}:r??{ownerId:e,rank:a};return i.onChoice?.({ownerId:s.ownerId,componentId:o}),i.loops?.ensure(o,h),m(o,s.rank)?(i.loops&&h(e),null):s},_=(e,t,n,o,u,d)=>{r.onProgress?.();let f=a.get(e);if(!f)throw Error(`Missing source node ${e}`);f.type===`SYMBOL`&&d===void 0&&i.loops?.ensure(e,h);let m=p(f,t),{source:_}=m,x=f.type===`SYMBOL`||d!==void 0;x&&s.push({componentId:e,rank:o,chosenAt:d??o});try{let i={id:e,rank:o,mainComponentId:null,unresolved:[]},s=Gb(_,i),d=[...s.structural,...n].sort((e,t)=>t.owner.rank-e.owner.rank),p=U8(a,f,_,m.superseded,d,o),h=g(e,p,m.symbolOwner,o);if(h===null)return null;let x=c.enter(u,f,p.effective,s.claims),S;S=p.effective&&h?v(i,{...p,effective:p.effective},o,h.rank,x):m.slotContent?b(m.slotContent,p.descendant,o,x):y(e,_,t,p.groups,p.descendant,o,x);let C=q8(a,e,f,_,p,S,m.claims);m.slotContent&&(C.slotContentId=m.slotContent),l.assignedFields.set(C,m.bound),S.base&&p.replaced.length&&l.replacedComponents.set(C,p.replaced),sb(C,_);let w=S.dangling?s.claims.filter(({path:e})=>e.length===1&&A8(C,e[0])):s.claims;ee(C,S.base,_,w,o,!S.dangling,x);for(let e of i.unresolved)r.onUnresolvedAssignment?.({...e,mainComponentId:C.mainComponentId});return C}finally{x&&s.pop()}},v=(t,{effective:n,replaced:o,groups:s,descendant:c},l,u,d)=>{let f=K(n);if(!a.has(f)||i.dropped().has(f)){if(!r.onMissingComponent)throw Error(`Missing source node ${f}`);return r.onMissingComponent({ownerId:t.id,componentId:f}),{base:null,children:[],dangling:!0}}t.mainComponentId=zb(e,f);let p=c.map(e=>o.length?{...e,boundary:{replaced:o,path:e.path}}:e),m=s.filter(e=>e.assignments.length).map(e=>({owner:{...t,id:e.ownerId??t.id,rank:e.rank},declaredPath:[],path:[],assignments:e.assignments})),h=_(f,[],[...m,...p],l+1,d,u);return h?{base:h,children:h.children}:{base:null,children:[],dangling:!0}},y=(e,t,n,r,i,a,o)=>{let s=t.type===`SYMBOL`?r.reduce((e,t)=>Vb(e,t.assignments,t.rank,t.ownerId),Hb(t)):n;return x(e,s,i,a,o)},b=(e,t,n,r)=>x(e,[],t,n,r),x=(e,t,n,r,a)=>{let s=f(e,n);return{base:null,children:(o.get(e)??[]).flatMap(e=>{if(!e.guid)throw Error(`Indexed child has no GUID`);let n=K(e.guid);return i.dropped().has(n)?[]:_(n,t,s.get(n)??[],r+1,a)??[]})}},ee=(e,t,n,r,i,a,o)=>{z8(l,e,i,r),Sx(e,n),fx(e,t,n),c.applySavedSize(e,n,o),a&&B8(l,e,n)};if(a.get(t)?.type!==n){let e={INSTANCE:`an instance`,SYMBOL:`a component`,CANVAS:`a page`}[n];throw Error(`Expected ${e} source`)}let S=_(t,[],[],0,c.atParentOf(t));if(!S)throw Error(`Instance ${t} would contain its own component`);return S}function kx(e,t){let n=Je();return n.orderKey=e.properties.parentIndex?.position??null,n.fig.layout=t.source?.fig.layout??null,n.fig.uniformScaleFactor=u6(e.properties)?.uniformScaleFactor??null,n}const Ax=/* @__PURE__ */ new Set([`childIds`,`source`,`instanceOverrides`]);function jx(e){return e instanceof Map||e instanceof Set?!0:typeof e!=`object`||!e||ArrayBuffer.isView(e)?!1:Object.values(e).some(jx)}function Mx(e,t){for(let n of Object.keys(e)){if(Ax.has(n))continue;let r=Reflect.get(e,n),i=Reflect.get(t,n);r!==i&&typeof r==`object`&&r&&!jx(r)&&N(r,i)&&Reflect.set(e,n,i)}let n=e.source.fig.layout,r=t.source.fig.layout;n&&n!==r&&N(n,r)&&(e.source.fig.layout=r)}function Nx(e,t){let n=t.inheritedOutlineScale;n&&(e.fillGeometry&&=ln(e.fillGeometry,n.fill.x,n.fill.y),e.strokeGeometry&&=ln(e.strokeGeometry,n.stroke.x,n.stroke.y))}function Px(e){if(e===`DOCUMENT`||e===`VARIABLE`)throw Error(`Cannot materialize ${e} as an instance descendant`)}function Fx(e,t,n,r,i={}){let{blobs:a=[],sourceChildren:o=/* @__PURE__ */ new Map,existingNodes:s=/* @__PURE__ */ new Map,recordId:c}=i;if(!e.getNode(t))throw Error(`Missing materialization parent`);let l=/* @__PURE__ */ new Map,u=t=>{if(l.has(t))throw Error(`Repeated or cyclic instance occurrence`);let n=J4(t.properties,a,`occurrence`);Nx(n,t),n.nodeType===`TEXT`&&t.derivedSize&&(n.derivedLayout={width:t.derivedSize.x,height:t.derivedSize.y}),Px(n.nodeType);let i=s.get(t);if(i&&(e.getNode(i.id)!==i||i.type!==n.nodeType))throw Error(`Invalid preallocated occurrence ${t.sourceId}`);l.set(t,n);let c=o.get(t);if(c&&e.getNode(c)?.type!==n.nodeType)throw Error(`Invalid source child for ${t.sourceId}`);if(t.mainComponentId!==null){let n=r.get(t.mainComponentId);if(!n||e.getNode(n)?.type!==`COMPONENT`)throw Error(`Missing materialized component ${t.mainComponentId}`)}for(let e of t.children)u(e)};u(n);let d=new Map(s),f=(e,t,n)=>{if(n)for(let r of e.bindingClaims)r.origin===`assignment`&&r.field===`visible`&&j(n.instanceOverrides,n.id,t.id,`visible`,t.visible)},p=(t,n,r,i,a)=>{let o=a?void 0:c?.(t);return o?e.createNodeWithId(o,n,r,i):e.createNode(n,r,i)},m=(t,i,a)=>{let c=l.get(t);if(!c)throw Error(`Missing prepared occurrence`);let{nodeType:u,...h}=c;Px(u);let g=kx(t,c),_={...h,variableAssignmentScales:ab(t),componentScale:ib(t),variableBindingScales:Zy(h.boundVariables??{},t.layoutScale??1,t.variableBindingScales),componentId:t.mainComponentId===null?o.get(t)??null:r.get(t.mainComponentId),source:g},v=s.get(t);if(v&&v.parentId!==i)throw Error(`Preallocated occurrence has wrong parent ${t.sourceId}`);let y=v??p(t,u,i,_,a);v&&e.updateNode(v.id,_);let b=e.getNode(o.get(t)??``);if(b&&Mx(y,b),d.set(t,y),v&&t!==n&&y.type===`COMPONENT`)return y;f(t,y,a),Ix(a,y,t);let x=o.get(t);return a&&t.mainComponentId!==null&&x&&(j(a.instanceOverrides,a.id,y.id,`sourceComponentId`,x),e.getNode(x)?.componentId!==y.componentId&&j(a.instanceOverrides,a.id,y.id,`componentId`,y.componentId)),y.childIds=t.children.map(e=>m(e,y.id,y.type===`INSTANCE`?y:a).id),y},h=m(n,t);return Vx(d),{root:h,nodes:d}}function Ix(e,t,{ownerAssignedProperties:n=[]}){if(e)for(let r of n)Object.hasOwn(t.componentPropertyAssignments,r)&&j(e.instanceOverrides,e.id,t.id,je(r),t.componentPropertyAssignments[r])}function Lx(e,t,n){return e.kind===`text`?typeof t==`object`&&!!t&&`characters`in t:e.kind!==`text-style`||!!n.textStyleId||u8(t)}function Rx(e,t,n,r){if(!Array.isArray(r))return;let i=!1;for(let[a,o]of r.entries()){if(!o.colorVar?.value?.alias)continue;let r=Ee(`${n}/${a}/color`);j(e.instanceOverrides,e.id,t.id,r,t.boundVariables[`${n}/${a}/color`]??null),i=!0}i&&j(e.instanceOverrides,e.id,t.id,`boundVariables`)}function zx(e,t,n){if(n.variableModeBySetMap)for(let r of jy(n).keys()){let n=Pe(r);j(e.instanceOverrides,e.id,t.id,n)}}function Bx(e,t,n){if(!Array.isArray(n))return;let r=!1,i=ry(n);for(let[a,o]of n.entries()){let n=i[a];if(n!==null)for(let i of x){if(!o[$y[i]]?.value?.alias)continue;let a=C(n,i);j(e.instanceOverrides,e.id,t.id,Ee(a),t.boundVariables[a]??null),r=!0}}r&&j(e.instanceOverrides,e.id,t.id,`boundVariables`)}function Vx(e){for(let[t,n]of e)if(n.type===`INSTANCE`)for(let r of t.propertyClaims){let i=j8(t,r.path),a=e.get(i);if(!a)throw Error(`Unmaterialized property claim target`);for(let e of Object.keys(N6)){if(!(e in r.properties))continue;let t=N6[e];if(Lx(t,r.properties[e],a)){for(let e of t.scene){let t=a[e];j(n.instanceOverrides,n.id,a.id,e,structuredClone(t))}t.kind===`paint`&&Rx(n,a,t.scene[0],r.properties[e]),e===`effects`&&Bx(n,a,r.properties[e])}}ob(n,a,r.properties),zx(n,a,r.properties)}}function Hx(e,t,n){if(e.mainComponentId===null){for(let r of e.children)Hx(r,t,n);return}let r=n.get(e.mainComponentId);if(!r)throw Error(`Missing component occurrence ${e.mainComponentId}`);let i=r.materialized.nodes,a=(e,r)=>{let o=i.get(r),s=new Map((o?t.getChildren(o.id):[]).map((e,t)=>[e.id,t])),c=new Map(r.children.map(e=>[e.sourceId,e])),l=e=>{let t=c.get(e.sourceId),n=t&&i.get(t);return n&&s.get(n.id)};e.children=e.children.filter(e=>l(e)!==void 0).toSorted((e,t)=>(l(e)??0)-(l(t)??0));for(let r of e.children){let e=c.get(r.sourceId);r.mainComponentId!==null||r.slotContentId||!e?Hx(r,t,n):a(r,e)}};a(e,r.occurrence)}function*Ux(e,t){let n=/* @__PURE__ */ new Map;for(let e of t.children){if(n.has(e.sourceId))throw Error(`Ambiguous source child ${e.sourceId}`);n.set(e.sourceId,e)}for(let t of e.children){let e=n.get(t.sourceId);if(!e)throw Error(`Missing source child ${t.sourceId}`);yield[t,e]}}function Wx(e,t){let n=/* @__PURE__ */ new Map,r=(e,i)=>{let a=t.materialized.nodes.get(i);if(a){n.set(e,a);for(let[t,n]of Ux(e,i))r(t,n)}};return r(e,t.occurrence),n}function Gx(e,t,n){let r=[],i=(e,n,a,o)=>{for(let[s,c]of Ux(e,n)){let e=t.nodes.get(s),n=o.get(c);if(!e||!n)throw Error(`Missing materialized correspondence for ${s.sourceId}`);r.push({owner:a,target:e,source:n}),s.slotContentId||s.mainComponentId===c.mainComponentId&&i(s,c,a,o)}};for(let r of T8(e)){if(r.mainComponentId===null)continue;let e=n.get(r.mainComponentId),a=t.nodes.get(r);if(!e||!a)throw Error(`Missing component ${r.mainComponentId}`);i(r,e.occurrence,a,e.materialized.nodes)}for(let{owner:e,target:t,source:n}of r)j(e.instanceOverrides,e.id,t.id,`sourceComponentId`,n.id),t.type===`INSTANCE`&&t.componentId!==n.componentId&&j(e.instanceOverrides,e.id,t.id,`componentId`,t.componentId)}function Kx(e,t){let n=/* @__PURE__ */ new Map,r=(e,t,o)=>{for(let[s,c]of Ux(e,t)){let e=o.get(c);if(!e)throw Error(`Unmaterialized source child ${c.sourceId}`);if(n.set(s,e.id),s.mainComponentId!==null)i(s);else if(s.slotContentId)for(let e of s.children)a(e);else r(s,c,o)}},i=e=>{if(e.mainComponentId===null)throw Error(`Expected instance occurrence`);let n=t.get(e.mainComponentId);if(!n)throw Error(`Missing component occurrence ${e.mainComponentId}`);r(e,n.occurrence,n.materialized.nodes)},a=e=>{if(e.mainComponentId!==null)i(e);else for(let t of e.children)a(t)};return a(e),n}function qx(e,t,n,r){let i=r??/* @__PURE__ */ new Map;if(!r)for(let t of e.getAllNodes())for(let e of t.componentPropertyDefinitions)i.set(e.id,e.type);for(let e of n){let n;e.componentPropertyDefinitions.forEach((r,a)=>{if(i.set(r.id,r.type),r.type!==`INSTANCE_SWAP`)return;let o=t.get(r.defaultValue);o&&(n??=[...e.componentPropertyDefinitions],n[a]={...r,defaultValue:o})}),n&&(e.componentPropertyDefinitions=n)}for(let e of n){let n;for(let r in e.componentPropertyAssignments){if(i.get(r)!==`INSTANCE_SWAP`)continue;let a=t.get(e.componentPropertyAssignments[r]);a&&(n??={...e.componentPropertyAssignments},n[r]=a)}n&&(e.componentPropertyAssignments=n)}}function Jx(e,t){for(let n of t){if(n.type!==`COMPONENT`||!n.parentId||n.variantPropSpecs.length===0)continue;let t=e.getNode(n.parentId);if(t?.type!==`COMPONENT_SET`)continue;let r=new Map(t.componentPropertyDefinitions.map(e=>[e.id,e.name])),i={};for(let e of n.variantPropSpecs)i[r.get(e.propDefId)??e.propDefId]=e.value;e.updateNode(n.id,{componentPropertyValues:i})}}function Yx(e,t,n){let r=/* @__PURE__ */ new Set,i=e=>{e&&r.add(K(e))},a=e=>{i(e.value?.guidValue),i(e.varValue?.value?.symbolIdValue?.guid)};return m6(e,(e,o)=>{i(u6(e)?.symbolID),i(o?.overriddenSymbolID);for(let i of e.componentPropDefs??[])if(i.type===`INSTANCE_SWAP`&&a({value:i.initialValue,varValue:i.varValue}),i.type===`INSTANCE_SWAP`||i.type===`SLOT`)for(let e of i.preferredValues?.instanceSwapValues??[]){if(!e.key)continue;let i=t?.({assetRef:{key:e.key,version:e.version}});if(i)r.add(i);else{if(!n)throw Error(`Unresolved preferred component ${e.key}`);n(e.key)}}for(let t of e.componentPropAssignments??[])a(t)}),r}function Xx(e){let t=/* @__PURE__ */ new Set;return m6(e,e=>{for(let n of e.componentPropAssignments??[]){let e=h6(n.varValue?.value);e&&t.add(K(e))}}),t}const Zx={validate:e=>e.is(0,`BM`),calculate:e=>({height:Math.abs(e.i32le(22)),width:e.u32le(18)})};function Qx(e,t){let n=e.u8(t);return n===0?256:n}function $x(e,t){let n=6+t*16;return{height:Qx(e,n+1),width:Qx(e,n)}}const e5={validate(e){let t=e.u16le(0),n=e.u16le(4);return t!==0||n===0?!1:e.u16le(2)===1},calculate(e){let t=e.u16le(4);if(6+t*16>e.byteLength)throw TypeError(`Invalid ICO`);let n=$x(e,0);if(t===1)return n;let r=[];for(let n=0;n<t;n+=1)r.push($x(e,n));return{width:n.width,height:n.height,images:r}}},t5={validate(e){let t=e.u16le(0),n=e.u16le(4);return t!==0||n===0?!1:e.u16le(2)===2},calculate:e=>e5.calculate(e)},n5={validate:e=>e.u32le(0)===542327876,calculate:e=>({height:e.u32le(12),width:e.u32le(16)})},r5={validate:e=>e.is(0,`GIF8`)&&(e.u8(4)===55||e.u8(4)===57)&&e.u8(5)===97,calculate:e=>({height:e.u16le(8),width:e.u16le(6)})},i5=e=>e.charCodeAt(0)<<24|e.charCodeAt(1)<<16|e.charCodeAt(2)<<8|e.charCodeAt(3);function a5(e,t,n){if(e.byteLength-t<8)return;let r=e.u32be(t);if(!(e.byteLength-t<r))return{offset:t,size:r,matches:e.u32be(t+4)===n}}function o5(e,t,n){let r=i5(t),i=n;for(;i<e.byteLength&&!(e.byteLength-i<4);){if(e.u32be(i)<8){i+=8;continue}let n=a5(e,i,r);if(!n)break;if(n.matches)return{name:t,offset:n.offset,size:n.size};i+=n.size}}const s5=new Map(Object.keys({avif:`avif`,mif1:`heif`,msf1:`heif`,heic:`heic`,heix:`heic`,hevc:`heic`,hevx:`heic`}).map(e=>[i5(e),e])),c5=(e,t)=>{let n=e??0;return t===void 0?[1,8,3,6][n]:t===0?[2,5,4,7][n]:[4,7,2,5][n]},l5=(e,t)=>{if(t)for(let n of e){let e=t.get(n);if(e!==void 0)return e}},u5=(e,t,n,r)=>{if(!t||!n)return;let i=o5(e,`pitm`,t.offset+12),a=o5(e,`ipma`,r.offset+r.size);if(!i||!a||a.offset+a.size>n.offset+n.size)return;let o=e.u8(i.offset+8)===0?e.u16be(i.offset+12):e.u32be(i.offset+12),s=e.u8(a.offset+11),c=e.u32be(a.offset+12),l=a.offset+16;for(let t=0;t<c&&l<e.byteLength;t++){if(l+2>e.byteLength)return;let t=s&1?e.u32be(l):e.u16be(l);if(l+=s&1?4:2,l+1>e.byteLength)return;let n=e.u8(l);l+=1;let r=[];for(let t=0;t<n&&l<e.byteLength;t++)if(s&1){if(l+2>e.byteLength)return;r.push(e.u16be(l)&32767),l+=2}else r.push(e.u8(l)&127),l+=1;if(t===o)return r}},d5=(e,t,n)=>{let r=[],i=t;for(;i+8<=n;){let t=e.u32be(i);if(t<8||i+t>n)break;e.is(i+4,`clap`)&&r.push({offset:i,size:t}),i+=t}return r},f5={validate(e){if(!e.is(4,`ftyp`))return!1;let t=o5(e,`ftyp`,0);return t?s5.has(e.u32be(t.offset+8)):!1},calculate(e){let t=o5(e,`meta`,0),n=t&&o5(e,`iprp`,t.offset+12),r=n&&o5(e,`ipco`,n.offset+8);if(!r)throw TypeError(`Invalid HEIF, no ipco box found`);let i=s5.get(e.u32be(8)),a=[],o=1,s=r.offset+8,c=r.offset+r.size,l=d5(e,s,c),u,d,f,p,m=1;for(;s+8<=c;){let t=e.u32be(s);if(t<8||s+t>c)break;if(e.is(s+4,`ispe`)){if(t<20)throw TypeError(`Invalid HEIF`);let n=e.u32be(s+12),r=e.u32be(s+16),i=n,c=l.find(e=>e.offset>=s);c&&c.size>=16&&(i=n-e.u32be(c.offset+12)),o=c5(u,d),a.push({height:r,width:i}),u=void 0,d=void 0}else if(e.is(s+4,`irot`)){let t=e.u8(s+8)&3;u=t,f||=/* @__PURE__ */ new Map,f.set(m,t)}else if(e.is(s+4,`imir`)){let t=e.u8(s+8)&1;d=t,p||=/* @__PURE__ */ new Map,p.set(m,t)}m++,s+=t}let h=u5(e,t,n,r);if(h){let e=l5(h,f),t=l5(h,p);(e!==void 0||t!==void 0)&&(o=c5(e,t))}if(a.length===0)throw TypeError(`Invalid HEIF, no sizes found`);return{width:a[0].width,height:a[0].height,orientation:o,type:i,...a.length>1?{images:a}:{}}}},p5=new Map(Object.entries({ICON:32,"ICN#":32,"icm#":16,icm4:16,icm8:16,ic04:16,ic05:32,"ics#":16,ics4:16,ics8:16,is32:16,s8mk:16,icp4:16,icl4:32,icl8:32,il32:32,l8mk:32,icp5:32,ic11:32,"ich#":48,ich4:48,ich8:48,ih32:48,h8mk:48,icp6:64,ic12:32,it32:128,t8mk:128,ic07:128,ic08:256,ic13:256,ic09:512,ic14:512,ic10:1024}).map(([e,t])=>[i5(e),{size:t,type:e}])),m5={validate:e=>e.is(0,`icns`),calculate(e){let t=e.u32be(4),n=8,r=[];for(;n<t&&n<e.byteLength;){let t=n+4;if(t+4>e.byteLength)throw TypeError(`Invalid ICNS`);let i=e.u32be(t);if(i<8)throw TypeError(`Invalid ICNS`);let a=p5.get(e.u32be(n));if(a===void 0)throw TypeError(`Invalid ICNS, unsupported icon type`);r.push({width:a.size,height:a.size,type:a.type}),n+=i}if(r.length===0)throw TypeError(`Invalid ICNS, no sizes found`);return{width:r[0].width,height:r[0].height,...r.length>1?{images:r}:{}}}},h5={validate:e=>e.u32be(0)===0xff4fff51,calculate:e=>({height:e.u32be(12),width:e.u32be(8)})},g5={validate(e){if(!e.is(4,`jP  `))return!1;let t=o5(e,`ftyp`,0);return t?e.is(t.offset+8,`jp2 `):!1},calculate(e){let t=o5(e,`jp2h`,0),n=t&&o5(e,`ihdr`,t.offset+8);if(n)return{height:e.u32be(n.offset+8),width:e.u32be(n.offset+12)};throw TypeError(`Unsupported JPEG 2000 format`)}},_5={ORIENTATION:274},v5={BYTE:1,ASCII:2,SHORT:3,LONG:4,RATIONAL:5},y5=(e,t=0,n=Object.values(_5))=>{let r=e.is(t,`II`);if(!r&&!e.is(t,`MM`)||t+8>e.byteLength)return;let i=e.getUint32(t+4,r);if(t+i+2>e.byteLength)return;let a=e.getUint16(t+i,r),o=t+i+2;if(o+a*12>e.byteLength)return;let s={};for(let t=0;t<a;t++){let i=o+t*12,a=e.getUint16(i,r);if(!n.includes(a))continue;let c=e.getUint16(i+2,r);(c===v5.SHORT||c===v5.LONG)&&e.getUint32(i+4,r)===1&&(s[a]=c===v5.SHORT?e.getUint16(i+8,r):e.getUint32(i+8,r))}return{byteOrder:r?`little-endian`:`big-endian`,tags:s}},b5=(e,t=0)=>y5(e,t)?.tags[_5.ORIENTATION],x5=new TextDecoder;var S5=class e extends DataView{static from(t){return new e(t.buffer,t.byteOffset,t.length)}bytes(){return new Uint8Array(this.buffer,this.byteOffset,this.byteLength)}utf8(e=0,t=this.byteLength){let n=Math.max(0,Math.min(e,this.byteLength)),r=Math.max(0,Math.min(t,this.byteLength)-n);return x5.decode(new DataView(this.buffer,this.byteOffset+n,r))}hex(e=0,t=this.byteLength){let n=``;for(let r=e;r<Math.min(t,this.byteLength);r++)n+=this.getUint8(r).toString(16).padStart(2,`0`);return n}is(e,t){if(e<0||e+t.length>this.byteLength)return!1;for(let n=0;n<t.length;n++)if(this.getUint8(e+n)!==t.charCodeAt(n))return!1;return!0}u8(e){return this.getUint8(e)}i16le(e){return this.getInt16(e,!0)}u16be(e){return this.getUint16(e,!1)}u16le(e){return this.getUint16(e,!0)}u24le(e){return this.getUint16(e,!0)+(this.getUint8(e+2)<<16)}i32le(e){return this.getInt32(e,!0)}u32be(e){return this.getUint32(e,!1)}u32le(e){return this.getUint32(e,!0)}u64be(e){return this.getBigUint64(e,!1)}u64le(e){return this.getBigUint64(e,!0)}};function C5(e,t,n){let r=new S5(e.buffer,e.byteOffset+t+2,n-2),i=r.u16be(6);if(i===19789||i===18761)return b5(r,6)}const w5={validate:e=>e.u16be(0)===65496,calculate(e){let t=4,n,r;for(;t<e.byteLength;){let i=e.u16be(t);if(t+i>e.byteLength)throw TypeError(`Invalid JPG, exceeded buffer limits`);if(t+i+9>e.byteLength)throw TypeError(`Invalid JPG, no size found`);if(e.u8(t+i)!==255)t+=1;else{if(e.is(t+2,`Exif`)&&(n=C5(e,t,i)),r=e.u8(t+i+1),r===192||r===193||r===194){let r=e.u16be(t+i+5),a=e.u16be(t+i+7);return n?{height:r,orientation:n,width:a}:{height:r,width:a}}t+=i+2}}throw TypeError(`Invalid JPG, no size found`)}};var T5=class{input;endianness;byteOffset=2;bitOffset=0;constructor(e,t){this.input=e,this.endianness=t}getBits(e=1){let t=0,n=0;for(;n<e;){if(this.byteOffset>=this.input.length)throw Error(`Reached end of input`);let r=this.input[this.byteOffset],i=8-this.bitOffset,a=Math.min(e-n,i);if(this.endianness===`little-endian`){let e=(1<<a)-1,i=r>>this.bitOffset&e;t|=i<<n}else{let e=(r&(1<<a)-1<<8-this.bitOffset-a)>>8-this.bitOffset-a;t=t<<a|e}n+=a,this.bitOffset+=a,this.bitOffset===8&&(this.byteOffset++,this.bitOffset=0)}return t}};function E5(e,t){if(t)return 8*(1+e.getBits(5));let n=[9,13,18,30][e.getBits(2)];return 1+e.getBits(n)}function D5(e,t,n,r){return t&&n===0?8*(1+e.getBits(5)):n===0?E5(e,!1):Math.floor(r*[1,1.2,4/3,1.5,16/9,5/4,2][n-1])}const O5={validate:e=>e.u8(0)===255&&e.u8(1)===10,calculate(e){let t=new T5(e.bytes(),`little-endian`),n=t.getBits(1)===1,r=E5(t,n);return{width:D5(t,n,t.getBits(3),r),height:r}}};function k5(e,t,n){return new Uint8Array(e.buffer.slice(e.byteOffset+t,e.byteOffset+n))}function A5(e){let t=o5(e,`jxlc`,0);return t?k5(e,t.offset+8,t.offset+t.size):j5(e)}function j5(e){let t,n=0,r=0;for(;r<e.byteLength;){let i=o5(e,`jxlp`,r);if(!i)break;if(i.size<12)throw TypeError(`Invalid JXL`);t??=/* @__PURE__ */ new Uint8Array(16);let a=Math.min(i.size-12,t.length-n);if(t.set(new Uint8Array(e.buffer,e.byteOffset+i.offset+12,a),n),n+=a,n===16)break;r=i.offset+i.size}if(t)return t.subarray(0,n)}const M5={validate(e){if(!e.is(4,`JXL `))return!1;let t=o5(e,`ftyp`,0);return t?e.is(t.offset+8,`jxl `):!1},calculate(e){let t=A5(e);if(t)return O5.calculate(S5.from(t));throw TypeError(`Invalid JXL`)}},N5={validate:e=>e.is(1,`KTX 11`)||e.is(1,`KTX 20`),calculate:e=>{let t=e.u8(5)===49?`ktx`:`ktx2`,n=t===`ktx`?36:20;return{height:e.u32le(n+4),width:e.u32le(n),type:t}}},P5=`IHDR`,F5=`CgBI`;function I5(e){let t=8;for(;t+8<e.byteLength;){let n=e.u32be(t);if(e.is(t+4,`eXIf`))return t+8;if(e.is(t+4,`IDAT`)||e.is(t+4,`IEND`))return;t+=12+n}}const L5={validate(e){if(e.is(1,`PNG\r

`)){if(!(e.is(12,F5)?e.is(28,P5):e.is(12,P5)))throw TypeError(`Invalid PNG`);return!0}return!1},calculate(e){if(e.is(12,F5))return{height:e.u32be(36),width:e.u32be(32)};let t=I5(e),n=t?b5(e,t):void 0;return{height:e.u32be(20),...n?{orientation:n}:{},width:e.u32be(16)}}},R5=new Map(Object.entries({P1:`pbm/ascii`,P2:`pgm/ascii`,P3:`ppm/ascii`,P4:`pbm`,P5:`pgm`,P6:`ppm`,P7:`pam`,PF:`pfm`}).map(([e,t])=>[e.charCodeAt(0)*256+e.charCodeAt(1),t])),z5=e=>e.byteLength<2?-1:e.u8(0)*256+e.u8(1),B5=e=>e===32||e===9||e===10||e===13,V5=e=>e===10||e===13,H5={default:e=>{let t=[],n=``,r=!1;for(let i=2;i<e.byteLength&&t.length<2;i++){let a=e.u8(i);r?r=!V5(a):a===35?r=!0:B5(a)?n&&=(t.push(n),``):n+=String.fromCharCode(a)}if(n&&t.length<2&&t.push(n),t.length<2)throw TypeError(`Invalid PNM`);return{width:Number.parseInt(t[0],10),height:Number.parseInt(t[1],10)}},pam:e=>{let t={},n=``,r=!1;for(let i=0;i<e.byteLength&&!(t.height&&t.width);i++){let a=e.u8(i);if(!V5(a))n.length<16?n+=String.fromCharCode(a):r=!0;else{if(n&&!r){let[e,r]=n.split(` `);e&&r&&(t[e.toLowerCase()]=Number.parseInt(r,10))}n=``,r=!1}}if(t.height&&t.width)return{height:t.height,width:t.width};throw TypeError(`Invalid PAM`)}},U5={validate:e=>R5.has(z5(e)),calculate(e){let t=R5.get(z5(e));return(t&&H5[t]||H5.default)(e)}},W5={validate:e=>e.is(0,`8BPS`),calculate:e=>({height:e.u32be(14),width:e.u32be(18)})},G5=/<svg\s([^>"']|"[^"]*"|'[^']*')*>/,K5={height:/\sheight=(['"])([^%]+?)\1/,root:G5,viewbox:/\sviewBox=(['"])(.+?)\1/i,width:/\swidth=(['"])([^%]+?)\1/},q5=2.54,J5={in:96,cm:96/q5,em:16,ex:8,m:96/q5*100,mm:96/q5/10,pc:96/72/12,pt:96/72,px:1},Y5=RegExp(`^([0-9.]+(?:e\\d+)?)(${Object.keys(J5).join(`|`)})?$`);function X5(e){let t=Y5.exec(e);if(!t)return;let n=Number(t[1])*(J5[t[2]]||1);return Number.isFinite(n)?Math.round(n):void 0}function Z5(e){let t=e.trim().split(/[\s,]+/);return{height:X5(t[3]),width:X5(t[2])}}function Q5(e){let t=e.match(K5.width),n=e.match(K5.height),r=e.match(K5.viewbox);return{height:n&&X5(n[2]),viewbox:r&&Z5(r[2]),width:t&&X5(t[2])}}function $5(e){return{height:e.height,width:e.width}}function e7(e,t){let n=t.width/t.height;return e.width?{height:Math.floor(e.width/n),width:e.width}:e.height?{height:e.height,width:Math.floor(e.height*n)}:{height:t.height,width:t.width}}const t7={validate:e=>G5.test(e.utf8(0,1e3)),calculate(e){let t=e.utf8().match(K5.root);if(t){let e=Q5(t[0]);if(e.width&&e.height)return $5(e);if(e.viewbox)return e7(e,e.viewbox)}throw TypeError(`Invalid SVG`)}},n7={validate(e){return e.u16le(0)===0&&e.u16le(4)===0},calculate(e){return{height:e.u16le(14),width:e.u16le(12)}}},r7={TAG:{WIDTH:256,HEIGHT:257,COMPRESSION:259,ORIENTATION:274},TYPE:{SHORT:3,LONG:4,LONG8:16},ENTRY_SIZE:{STANDARD:12,BIG:20},COUNT_SIZE:{STANDARD:2,BIG:8}};function i7(e,t,n,r){switch(t){case r7.TYPE.SHORT:return e.getUint16(n,r);case r7.TYPE.LONG:return e.getUint32(n,r);case r7.TYPE.LONG8:{let t=Number(e.getBigUint64(n,r));if(t>2**53-1)throw TypeError(`Invalid Tiff. Value too large`);return t}default:return 0}}function a7(e,t,{isBigEndian:n,isBigTiff:r}){let i={},a=r?r7.ENTRY_SIZE.BIG:r7.ENTRY_SIZE.STANDARD,o=r?12:8,s=!n;for(let n=t;n+a<e.byteLength;n+=a){let t=e.getUint16(n,s),a=e.getUint16(n+2,s),c=r?Number(e.getBigUint64(n+4,s)):e.getUint32(n+4,s);if(t===0)break;c===1&&(a===r7.TYPE.SHORT||a===r7.TYPE.LONG||r&&a===r7.TYPE.LONG8)&&(i[t]=i7(e,a,n+o,s))}return i}function o7(e){let t=e.is(0,`MM`);return{isBigEndian:t,isBigTiff:e.getUint16(2,!t)===43}}function s7(e,t){let n=!t,r=e.getUint16(4,n),i=e.getUint16(6,n);if(r!==8||i!==0)throw TypeError(`Invalid BigTIFF header`)}const c7=/* @__PURE__ */ new Set([0x49492a00,0x4d4d002a,0x49492b00,0x4d4d002b]),l7={validate:e=>c7.has(e.u32be(0)),calculate(e){let t=o7(e);t.isBigTiff&&s7(e,t.isBigEndian);let n=t.isBigTiff?r7.COUNT_SIZE.BIG:r7.COUNT_SIZE.STANDARD,r=!t.isBigEndian,i=a7(e,(t.isBigTiff?Number(e.getBigUint64(8,r)):e.getUint32(4,r))+n,t),a={height:i[r7.TAG.HEIGHT],width:i[r7.TAG.WIDTH],type:t.isBigTiff?`bigtiff`:`tiff`};if(i[r7.TAG.COMPRESSION]&&(a.compression=i[r7.TAG.COMPRESSION]),i[r7.TAG.ORIENTATION]&&(a.orientation=i[r7.TAG.ORIENTATION]),!a.width||!a.height)throw TypeError(`Invalid Tiff. Missing tags`);return a}};function u7(e){return{height:1+e.u24le(27),width:1+e.u24le(24)}}function d7(e){return{height:1+((e.u8(24)&15)<<10|e.u8(23)<<2|(e.u8(22)&192)>>6),width:1+((e.u8(22)&63)<<8|e.u8(21))}}function f7(e){return{height:e.i16le(28)&16383,width:e.i16le(26)&16383}}const p7=/* @__PURE__ */ new Map([[`bmp`,Zx],[`cur`,t5],[`dds`,n5],[`gif`,r5],[`heif`,f5],[`icns`,m5],[`ico`,e5],[`j2c`,h5],[`jp2`,g5],[`jpg`,w5],[`jxl`,M5],[`jxl-stream`,O5],[`ktx`,N5],[`png`,L5],[`pnm`,U5],[`psd`,W5],[`svg`,t7],[`tga`,n7],[`tiff`,l7],[`webp`,{validate(e){return e.is(0,`RIFF`)&&e.is(8,`WEBP`)&&e.is(12,`VP8`)},calculate(e){if(e.is(12,`VP8X`)){let t=e.u8(20),n=!(t&192),r=!(t&1);if(n&&r)return u7(e);throw TypeError(`Invalid WebP`)}if(e.is(12,`VP8 `)&&e.u8(20)!==47)return f7(e);let t=e.u8(23)!==157||e.u8(24)!==1||e.u8(25)!==42;if(e.is(12,`VP8L`)&&t)return d7(e);throw TypeError(`Invalid WebP`)}}]]),m7=Array.from(p7.keys()),h7=/* @__PURE__ */ new Map([[0,[`cur`,`heif`,`ico`,`jp2`,`jxl`,`tga`]],[56,[`psd`]],[60,[`svg`]],[66,[`bmp`]],[68,[`dds`]],[71,[`gif`]],[73,[`tiff`]],[77,[`tiff`]],[80,[`pnm`]],[82,[`webp`]],[105,[`icns`]],[137,[`png`]],[171,[`ktx`]],[255,[`j2c`,`jpg`,`jxl-stream`]]]);function g7(e){let t=e.byteLength>0?e.u8(0):-1,n=h7.get(t),r=t=>{try{return!!p7.get(t)?.validate(e)}catch(e){if(e instanceof RangeError)return!1;throw e}};return n?.find(r)||m7.find(r)}const _7={disabledTypes:[]};function v7(e){let t=S5.from(e),n=g7(t);if(n!==void 0){if(_7.disabledTypes.indexOf(n)>-1)throw TypeError(`disabled file type: ${n}`);let e;try{e=p7.get(n)?.calculate(t)}catch(e){throw e instanceof RangeError?TypeError(`Invalid ${n}, input is truncated`):e}if(e!==void 0){if(e.type=e.type??n,e.images&&e.images.length>1){let t=e.images.reduce((e,t)=>t.width*t.height>e.width*e.height?t:e,e.images[0]);e.width=t.width,e.height=t.height}return e}}throw TypeError(`unsupported file type: ${n}`)}const y7={png:`image/png`,jpg:`image/jpeg`,gif:`image/gif`,webp:`image/webp`,avif:`image/avif`};function b7(e){let t;try{t=v7(e)}catch{return null}let n=t.type===void 0?void 0:y7[t.type];return n?{type:n,width:t.width,height:t.height}:null}function x7(e){for(let t of e){if(t.pluginData&&t.pluginData.length>1){let e=/* @__PURE__ */ new Map;for(let n of t.pluginData)e.set(`${n.pluginID}\0${n.key}\0${n.value}`,n);e.size<t.pluginData.length&&(t.pluginData=[...e.values()])}if(t.pluginRelaunchData&&t.pluginRelaunchData.length>1){let e=/* @__PURE__ */ new Map;for(let n of t.pluginRelaunchData)e.set(`${n.pluginID}\0${n.command}\0${n.message}\0${n.isDeleted}`,n);e.size<t.pluginRelaunchData.length&&(t.pluginRelaunchData=[...e.values()])}}}function S7(e){let t=q0(e);if(!t)return null;let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=n.getUint32(8,!0),i=12,a=[];for(;i<e.length&&!(i+4>e.length);){let t=n.getUint32(i,!0);if(i+=4,i+t>e.length)throw Error(`Corrupted .fig file: chunk at offset ${i-4} declares length ${t} but only ${e.length-i} bytes remain`);a.push(e.slice(i,i+t)),i+=t}return a.length<2?null:{schemaDeflated:a[0],dataRaw:ov(a[1]),version:r,kind:t}}function C7(e){return typeof e==`object`&&!!e&&!Array.isArray(e)&&!(e instanceof Uint8Array)}function w7(e,t,n){let r=S7(e);if(!r)throw Error(`Invalid fig-kiwi container`);let i=g0(y0(new r0(L1(r.schemaDeflated))),n);if(t)try{let e=uv(i.schema,r.dataRaw);e.length>0&&t(e)}catch(e){console.warn(`Failed to scan FIG page manifest; continuing with full decode:`,e)}if(!i.decodeMessage)throw Error(`The fig-kiwi schema has no Message`);let a=i.decodeMessage(r.dataRaw),o=a.nodeChanges;if(!Array.isArray(o)||o.length===0)throw Error(`No nodes found in .fig file`);let s=o;return x7(s),{nodeChanges:s,blobs:(Array.isArray(a.blobs)?a.blobs:[]).map(e=>{let t=C7(e)?e.bytes:void 0;return t instanceof Uint8Array?t:new Uint8Array(Object.values(t??{}))}),figKiwiVersion:r.version,figSchemaDeflated:r.schemaDeflated,kind:r.kind}}function T7(e,t){let n=[],r=t.parentId?e.getNode(t.parentId):void 0;for(;r;)r.type===`INSTANCE`&&n.push(r),r=r.parentId?e.getNode(r.parentId):void 0;return t.type===`INSTANCE`&&n.unshift(t),n}function E7(e,t){let n=[];for(let r of T7(e,t)){let i=Re(r.instanceOverrides,r.id,t),a=i?e.getNode(i):void 0;a&&n.push(a)}return n}function D7(e,t){e.preserveSourceMetadataDuring(()=>{for(let n of t.nodes.values()){let t=T7(e,n),r=/* @__PURE__ */ new Set;for(let e of t){let t=e.id===n.id?e.instanceOverrides.self:e.instanceOverrides.descendants.get(n.id);for(let e of t?.keys()??[])r.add(e)}let i={};for(let t of E7(e,n))for(let e of ul)t.source.editedFields.includes(e)&&!r.has(e)&&Object.assign(i,{[e]:structuredClone(t[e])});Object.keys(i).length&&e.updateNode(n.id,i)}})}function O7(e,t){for(let n of t){let t=nu(e,n);t.effects&&e.updateNode(n.id,t)}}function k7(e,t,n,r=/* @__PURE__ */ new Map){let i=/* @__PURE__ */ new Map;for(let e of n)e.type===`INSTANCE`&&Ve(e.instanceOverrides,(t,n)=>{if(n!==`width`&&n!==`height`)return;let r=t||e.id,a=i.get(r)??/* @__PURE__ */ new Set;a.add(n),i.set(r,a)});for(let a of n){let n=Zy(a.boundVariables,r.get(a.id)??1,a.variableBindingScales);e.updateNode(a.id,{variableBindingScales:n});for(let r in a.boundVariables){if((r===`width`||r===`height`)&&t.has(a.id)||i.get(a.id)?.has(r))continue;let o=a.boundVariables[r],s=e.variables.get(o);if(!s)continue;let c=e.getNodeVariableModeId(a.id,s.collectionId),l=e.resolveVariable(o,c);if(typeof l!=`number`)continue;let u=Qy(r,r===`opacity`?l:l*(n[r]??1));u&&e.updateNode(a.id,u)}}}function A7(e,t){for(let n of t){Fs(e,n,{fills:n.fills,strokes:n.strokes});for(let t of Object.keys(n.boundVariables)){let r=b(t);r&&Es(e,n,r.list)&&Ms(e,n,t)}}}function j7(e,t){for(let n of t){if(n.boundVariables.visible){let{visible:t}=$l(e,n);t!==void 0&&e.updateNode(n.id,{visible:t})}if(n.type!==`TEXT`)continue;let t=n.boundVariables.text;if(!t)continue;let r=Da(e.resolveVariableForNode(n.id,t));r!==void 0&&r!==n.text&&e.updateNode(n.id,{text:r})}}function M7(e,t){let n=e.getNode(e.rootId);if(!n||!t)return;n.source.format=`fig`,n.pluginData=t.pluginData?.map(e=>({pluginId:e.pluginID,key:e.key,value:e.value}))??[],n.source.fig.rawNodeFields.strokeJoin=t.strokeJoin,n.source.fig.rawNodeFields.strokeWeight=t.strokeWeight;let r=c2(t,e_.enabledLibraries);for(let t of r??[])e.enabledLibraries.set(t.libraryId,t)}function N7(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function P7(e){let t=N7(e);for(let n=e.byteLength-22;n>=0;n--)if(t.getUint32(n,!0)===0x6054b50)return{size:t.getUint32(n+12,!0),offset:t.getUint32(n+16,!0)};return null}function F7(e){let t=N7(e),n=new TextDecoder,r=[];for(let i=0;i+46<=e.byteLength;){if(t.getUint32(i,!0)!==33639248)return null;let a=t.getUint16(i+28,!0),o=i+46+a+t.getUint16(i+30,!0)+t.getUint16(i+32,!0);if(o>e.byteLength)return null;let s=i+46;r.push({name:n.decode(e.subarray(s,s+a)),method:t.getUint16(i+10,!0),compressedSize:t.getUint32(i+20,!0),size:t.getUint32(i+24,!0),localOffset:t.getUint32(i+42,!0)}),i=o}return r}function I7(e,t){if(t.byteLength<30)return null;let n=N7(t);return n.getUint32(0,!0)===67324752?e.localOffset+30+n.getUint16(26,!0)+n.getUint16(28,!0):null}function L7(e){let t=Math.max(0,e.byteLength-65557),n=P7(e.subarray(t));return!n||n.offset+n.size>e.byteLength?null:F7(e.subarray(n.offset,n.offset+n.size))}function R7(e,t){let n=I7(t,e.subarray(t.localOffset,t.localOffset+30));if(n===null||n+t.compressedSize>e.byteLength)throw Error(`ZIP entry ${t.name} is not where the central directory places it`);return e.subarray(n,n+t.compressedSize)}function z7(e,t){let n=R7(e,t);if(t.method===0)return n;if(t.method===8)return L1(n,{out:new Uint8Array(t.size)});throw Error(`ZIP entry ${t.name} uses compression method ${t.method}`)}function B7(e){return b7(e)?.type===`image/png`}function*V7(e){let t=[],n=new Q1((e,n)=>{if(e)throw e;t.push(n)});for(let r of e){let e=r.deflate?new Z1(r.name):new X1(r.name);n.add(e);let i=0;do{let n=Math.min(i+1048576,r.data.byteLength);e.push(r.data.subarray(i,n),n===r.data.byteLength),yield*t.splice(0),i=n}while(i<r.data.byteLength)}n.end(),yield*t.splice(0)}function H7(e){return new ReadableStream({pull(t){let n=e.next();n.done?t.close():t.enqueue(n.value)},cancel(){e.return?.()}},{highWaterMark:0})}function U7(e){return H7(V7(e))}function W7(e){let t=e.toLowerCase();return t.endsWith(`.png`)||t.endsWith(`.jpg`)||t.endsWith(`.json`)}function G7(e){for(let t of[`canvas.fig`,`canvas`])if(e.some(([e])=>e===t))return t;let t=null;for(let[n,r]of e)W7(n)||t&&t.size>=r||(t={name:n,size:r});return t?.name??null}function K7(e){let t=G7(Object.entries(e).flatMap(([e,t])=>t?[[e,t.byteLength]]:[]));return t===null?null:e[t]??null}function q7(e){return e===`canvas.fig`||e===`canvas`}function J7(e,t,n){let r=av(e);if(!r)return null;let i=w7(e,t,n),a=r.slice(2).find(B7)??null;return{...i,images:[],thumbnailPNG:a,metaJSON:null}}function Y7(e,t,n){let r=new Uint8Array(e),i=J7(r,t,n);if(i)return i;let a=K7($1(r,{filter:({name:e})=>q7(e)})),o,s;if(a)s=w7(a,t,n),o=$1(r,{filter:({name:e})=>!q7(e)});else{if(o=$1(r),a=K7(o),!a)throw Error(`No canvas data found in .fig file. Entries: ${Object.keys(o).join(`, `)}`);s=w7(a,t,n)}let c=o[`meta.json`];return{...s,images:X7(o,`images/`),thumbnailPNG:o[`thumbnail.png`]??null,metaJSON:Object.hasOwn(o,`meta.json`)?new TextDecoder().decode(c):null}}function X7(e,t){return Object.entries(e).filter(([e])=>e.startsWith(t)&&e!==t).map(([e,n])=>[e.slice(t.length),n])}function Z7(e){let t=S7(e);if(!t)throw Error(`Invalid fig-kiwi container`);return{schemaDeflated:t.schemaDeflated,dataRaw:t.dataRaw,figKiwiVersion:t.version,kind:t.kind}}function Q7(e){let t=new Uint8Array(e),n=av(t);if(n){let e=n.slice(2).find(B7)??null;return{...Z7(t),images:[],videos:[],thumbnailPNG:e,metaJSON:null}}let r=L7(t);if(!r)throw Error(`Not a .fig file: neither a ZIP archive nor a fig-kiwi container`);let i=new Map(r.map(e=>[e.name,e])),a=e=>{let n=e===null?void 0:i.get(e);return n?z7(t,n):null},o=a(G7(r.map(e=>[e.name,e.size])));if(!o)throw Error(`No canvas data found in .fig file. Entries: ${r.map(e=>e.name).join(`, `)}`);let s=e=>r.filter(t=>t.name.startsWith(e)&&t.name!==e).map(n=>[n.name.slice(e.length),z7(t,n)]),c=a(`meta.json`);return{...Z7(o),images:s(`images/`),videos:s(`videos/`),thumbnailPNG:a(`thumbnail.png`),metaJSON:c?new TextDecoder().decode(c):null}}function $7(e){return[{name:`canvas.fig`,data:e.canvasFig},{name:`thumbnail.png`,data:e.thumbnailPNG},{name:`meta.json`,data:new TextEncoder().encode(e.metaJSON),deflate:!0},...(e.images??[]).map(e=>({name:e.name,data:e.data}))]}function e9(e){return U7($7(e))}const t9=/* @__PURE__ */ new Set([`VISIBLE`,`TEXT_DATA`,`OVERRIDDEN_SYMBOL_ID`,`SLOT_CONTENT_ID`]);function n9(e){for(let t of e.componentPropDefs??[]){let e=t.varValue?.value;!t.initialValue&&e&&(t.initialValue=e.symbolIdValue?.guid?{guidValue:structuredClone(e.symbolIdValue.guid)}:structuredClone(e))}}function r9(e){n9(e);let t=[];for(let n of e.parameterConsumptionMap?.entries??[]){let e=n.variableData?.value?.propRefValue?.defId;n.variableData?.dataType===`PROP_REF`&&e&&n.variableField&&t9.has(n.variableField)&&t.push({defID:structuredClone(e),componentPropNodeField:n.variableField})}t.length?e.componentPropRefs=t:Reflect.deleteProperty(e,`componentPropRefs`)}const i9=[`styleIdForFill`,`styleIdForStrokeFill`,`styleIdForText`,`styleIdForEffect`,`styleIdForGrid`];function a9(e){return e.vectorData?.styleOverrideTable??[]}function o9(e,t,n){let r=/* @__PURE__ */ new Set;return m6(e,e=>{for(let i of[e,...e.textData?.styleOverrideTable??[],...a9(e)])for(let e of i9){let a=i[e];if(!a)continue;let o=a.guid?K(a.guid):t(a);o&&n.has(o)&&r.add(o)}}),r}function s9(e,t,n){for(let r of d6(e))n(r,[...t,...r.guidPath?.guids??[]]);for(let r of e.derivedSymbolData??[])n(r,[...t,...r.guidPath?.guids??[]])}function c9(e){return(t,n,r)=>{let i=(t,i,a)=>{if(!t?.assetRef||t.guid)return;let o=e(t);o?t.guid=R_(o):r?.({sourceId:n,field:i,key:t.assetRef.key,path:structuredClone(a)})},a=(e,t)=>{r9(e);for(let n of Ry(e))Dy(n.variableData,e=>i(e,n.variableField??`unknown`,t));for(let[n,r]of[[`fillPaints`,e.fillPaints],[`strokePaints`,e.strokePaints]])for(let e of r??[])i(e.colorVar?.value?.alias,n,t);for(let n of e.effects??[])for(let e of e2(n))i(e,`effects`,t);let n=e.variableModeBySetMap;for(let e of n?.entries??[])i(e.variableSetID,`variableModeBySetMap`,t);for(let n of i9)i(e[n],n,t);for(let n of e.textData?.styleOverrideTable??[])a(n,t);for(let n of a9(e))a(n,t);s9(e,t,a)};a(t,[])}}function l9(e){let t=c9(lb(e));return(e,n)=>t(e,e.guid?K(e.guid):`unknown`,n)}function u9(e,t){let n=/* @__PURE__ */ new Map;for(let[r,i]of e.children){let a=i.flatMap(e=>{let t=Db(e);return e.type===`SYMBOL`&&t?[t]:[]}),o=e.sources.get(r);a.length>0&&o&&t(o)&&n.set(r,a)}return n}function d9(e){let t=t=>{let n=e.header(t);return{id:t,name:n?.name??``,specs:n?n3(n):[],layerId:e.isBuilt(t)?e.layerOf().get(t):void 0}},n=n=>{let r=e.sets().get(n)??[];return r.every(e.isBuilt)?[]:r.map(t)};return{ofSetLayer(t){let r=e.layerOf();for(let i of e.sets().keys())if(r.get(i)===t)return n(i);return[]},bySetLayer(){let t=e.layerOf();return[...e.sets().keys()].flatMap(e=>{let r=t.get(e),i=r?n(e):[];return r&&i.length>0?[[r,i]]:[]})}}}function f9(e,t,n,r=()=>!1,i=()=>!0){let a=n,o=/* @__PURE__ */ new Map,s=e=>{if(e.mainComponentId===null){e.properties.type===`SYMBOL`&&o.set(e.sourceId,e);for(let t of e.children)s(t)}};for(let t of e)s(t);let c=[],l=/* @__PURE__ */ new Set,u=/* @__PURE__ */ new Set,d=e=>{let t=/* @__PURE__ */ new Set,n=e;for(;n;){if(t.has(n))throw Error(`Cyclic source hierarchy at ${n}`);t.add(n);let e=a.get(n);if(!e)throw Error(`Missing source ancestor ${n}`);if(e.type===`CANVAS`)return n;n=kb(e)}throw Error(`Component ${e} has no source page`)},f=e=>{for(let t of T8(e))t.mainComponentId!==null&&p(t.mainComponentId),t.properties.type===`SYMBOL`&&i(t.sourceId)&&p(t.sourceId)},p=e=>{if(l.has(e))return;if(r(e)){l.add(e);return}if(u.has(e))throw Error(`Cyclic component dependency ${e}`);u.add(e);let n=a.get(e);if(!n?.parentIndex?.guid)throw Error(`Missing component parent ${e}`);let i=d(e),s=o.get(e)??t(e);for(let e of s.children)f(e);c.push({sourceId:e,parentSourceId:K(n.parentIndex.guid),pageSourceId:i,occurrence:s}),l.add(e),u.delete(e)};for(let t of e)f(t);return c}var p9=class{source;decode;constructor(e,t){this.source=e,this.decode=t}get size(){return this.source.size}get(e){let t=this.source.get(e);return t===void 0?void 0:this.decode(t)}has(e){return this.source.has(e)}keys(){return this.source.keys()}*values(){for(let e of this.source.values())yield this.decode(e)}*entries(){for(let[e,t]of this.source)yield[e,this.decode(t)]}forEach(e){for(let[t,n]of this.entries())e(n,t,this)}[Symbol.iterator](){return this.entries()}};function m9(e,t){if(t){for(let n of t)if(e.get(n)?.type!==`CANVAS`)throw Error(`Unknown page ${n}`)}}function h9(e,t,n,r){for(let i of t){let t=/* @__PURE__ */ new Set([i]),a=e.get(i),o=a?kb(a):void 0;for(;o!==void 0;){if(t.has(o))throw Error(`Cyclic source hierarchy at ${o}`);if(t.add(o),n.has(o))break;if(n.add(o),a=e.get(o),!a){r.add(o);break}o=kb(a)}}}function g9(e,t,n,r=e=>e,i=[]){let a=lb(e),{sources:o,children:s}=n,c=new Set(o.keys()),l=/* @__PURE__ */ new Set,u=/* @__PURE__ */ new Set,d=/* @__PURE__ */ new Set,f=/* @__PURE__ */ new Set,p=/* @__PURE__ */ new Set,m=/* @__PURE__ */ new Set,h=/* @__PURE__ */ new Set,g=/* @__PURE__ */ new Set;m9(o,t);let _=/* @__PURE__ */ new Set,v=e=>{let t=e,n=/* @__PURE__ */ new Set;for(;t&&t.type!==`CANVAS`;){let e=kb(t);if(e===void 0||n.has(e))return!1;n.add(e),t=o.get(e)}return t?.internalOnly===!0},y=e=>{let t=e.type===`SYMBOL`?kb(e):void 0;if(t===void 0||_.has(t))return[];_.add(t);let n=o.get(t);return!n||v(n)||!l3(r(n))?[]:(s.get(t)??[]).flatMap(e=>e.type===`SYMBOL`?Db(e)??[]:[])},b=e.filter(e=>e.type===`CANVAS`&&(t?t.has(Db(e)??``):e.internalOnly!==!0)).flatMap(e=>Db(e)??[]);for(Ur(b,i);b.length;){let e=b.pop();if(!e||l.has(e))continue;let t=o.get(e);if(!t){m.has(e)?p.add(e):h.has(e)?g.add(e):f.add(e);continue}l.add(e);let n=r(t),i=Yx(n,a,e=>d.add(e));for(let e of i)m.add(e);let u=Xx(n);for(let e of u)h.add(e);for(let t of s.get(e)??[]){let e=Db(t);e!==void 0&&b.push(e)}for(let e of[y(t),o9(n,a,c),i,u])for(let t of e)b.push(t)}return h9(o,l,u,f),{contentIds:l,ancestorIds:u,missingIds:f,missingComponentIds:p,missingSlotContentIds:g,externalPreferredKeys:d}}function _9(e,t){let n=e.componentPropDefs;n&&(e.componentPropDefs=n.map(e=>{if(!e.parentPropDefId)return e;let n=K(e.parentPropDefId);for(let r of t){let t=(r.componentPropDefs??[]).filter(e=>e.id&&K(e.id)===n);if(t.length>1)throw Error(`Ambiguous parent property ${n}`);if(t.length===1)return{...structuredClone(t[0]),...e}}throw Error(`Missing parent property ${n}`)}))}function v9(e){let t=/* @__PURE__ */ new Map;for(let n of e.componentPropDefs??[])n.id&&n.parentPropDefId&&t.set(K(n.id),K(n.parentPropDefId));return t}const y9=[`guid`,`parentIndex`,`type`,`phase`,`name`,`internalOnly`,`key`,`version`,`styleType`,`overrideKey`,`componentPropDefs`,`variantPropSpecs`];function b9(e,t){let n=Y7(e,void 0,{NodeChange:y9});return{figKiwiVersion:n.figKiwiVersion,figSchemaDeflated:n.figSchemaDeflated,kind:n.kind,reader:O9(T9(n.nodeChanges),t),blobs:n.blobs,images:n.images,records:n.nodeChanges}}function x9(e,t,n){F2(e,t,n),S9(e,t,n);for(let r of a9(t))F2(e,r,n);for(let r of d6(t))x9(e,r,n)}function S9(e,t,n){for(let r of t.textData?.styleOverrideTable??[])j2(e,r,n)}function C9(e){return e.type===`VARIABLE`||e.type===`VARIABLE_SET`}function w9(e){let t=u0(e);if(!t)throw Error(`Record header has no archive bytes to read it whole`);return x7([t]),t}function T9(e){let t=e.filter(Ob),n=jb(t),r=l9(t),i=O2(t),a=[],o=n8(e=>{let t=n.sources.get(e);return t&&kb(t)});for(let e of t){let t=w9(e);r(t,e=>a.push(e)),o.add(t)}let s={reaching:o.reaching(),slotAssigners:o.slotAssigners()},c=/* @__PURE__ */ new Map,l=new p9(n.sources,e=>e.styleType?f(e):e),u=/* @__PURE__ */ new Set,d=(e,t)=>{if(u.has(e))throw Error(`Cyclic component-property ancestry`);u.add(e);try{let a=w9(e);r(a);let o=[];for(let r=n.sources.get(kb(e)??``);r;r=n.sources.get(kb(r)??``))o.push(t(r));return _9(a,o),x9(l,a,i),a}finally{u.delete(e)}},f=e=>{let t=c.get(e);return t||(t=d(e,f),c.set(e,t)),t},p=bb(t,w9),m=k2(l,i);return{records:t,index:n,bindingDiagnostics:a,loopReferences:()=>s,scope:()=>{let e=/* @__PURE__ */ new Map,t=n=>{let r=c.get(n)??e.get(n);if(r)return r;let i=d(n,t);return e.set(n,i),i};return t},shared:f,interpreterIndex:(e=f)=>{let{sources:n,children:r}=jb(t.filter(e=>!C9(e))),i=/* @__PURE__ */ new WeakMap;return{variables:p,textStyle:m,sources:new p9(n,e),children:new p9(r,t=>{let n=i.get(t);return n||(n=t.map(e),i.set(t,n)),n})}},variables:p,textStyle:m}}function E9(e){let t=e.scope();return u9(e.index,e=>l3(e)||l3(t(e)))}function D9(e){let t,n,r,i=()=>(t??=wx({order:e.index,references:()=>e.loopReferences(),whole:()=>e.interpreterIndex(e.scope())}),t);return{records:e,get componentLoops(){return i()},droppedRecords:()=>t?.dropped()??/* @__PURE__ */ new Set,get sourceInterpreter(){let t=i();return n??=Cx({...e.interpreterIndex(),componentLoops:t}),n},get componentSetVariants(){return r??=E9(e),r}}}function O9(e,t,n=[]){let r=`sourceInterpreter`in e?e:D9(e),{records:i,index:a,bindingDiagnostics:o}=r.records,s=i,c=r.records.scope(),l=s.filter(C9),u=g9(s,t,a,c,n);if(u.missingIds.size)throw Error(`Missing reachable sources: ${[...u.missingIds].join(`, `)}`);let d=s.filter(e=>!C9(e)&&(e.type===`CANVAS`||e.guid&&(u.contentIds.has(K(e.guid))||u.ancestorIds.has(K(e.guid))))).map(c),f=r.sourceInterpreter,p=Cx({...jb(d),variables:r.records.variables,textStyle:r.records.textStyle,componentLoops:r.componentLoops}),m=s.filter(e=>e.type===`CANVAS`).toSorted(Ab).map(e=>{if(!e.guid)throw Error(`Page has no GUID`);return{id:K(e.guid),name:e.name??``,position:e.parentIndex?.position??null,internalOnly:e.internalOnly===!0}}),h=new Set(m.map(e=>e.id)),g;return{selectPages(e){return O9(r,e)},selectComponents(e){return O9(r,/* @__PURE__ */ new Set,e)},get componentSetVariants(){return r.componentSetVariants},droppedRecords:r.droppedRecords,recordHeader(e){return a.sources.get(e)},savedChildIds(e){return(a.children.get(e)??[]).flatMap(e=>Db(e)??[])},get sourceRecords(){return structuredClone(s.map(c))},get recordIds(){return g??=new Set(s.flatMap(e=>e.guid?[K(e.guid)]:[])),g},get documentRecord(){let e=s.find(e=>e.type===`DOCUMENT`);return structuredClone(e&&c(e))},dependencyClosure:u,pages:m,get resources(){return structuredClone(l.map(c))},bindingDiagnostics:o,propertyCopies(e){let t=a.sources.get(e);return t?v9(t):/* @__PURE__ */ new Map},readPage(e,t={}){if(!h.has(e))throw Error(`Unknown page ${e}`);let n=p.page(e,t);return n.children=n.children.filter(e=>e.properties.isSlotContent!==!0),n},planComponents(e,t={},n){return f9(e,e=>f.component(e,t),a.sources,n,e=>u.contentIds.has(e))},readComponent:f.component}}function k9(e,t,n){let r=e.get(t);r?r.push(n):e.set(t,[n])}function A9(e,t,n,r){let i=new Set(n),a=t.filter(e=>r.has(e));if(a.length===0)return[...i,...t.filter(e=>!i.has(e))];let o=t=>e.getNode(t)?.source.orderKey??null,s=new Set(a),c=a.flatMap(e=>{let t=o(e);return t===null?[]:[{id:e,key:t}]}).sort((e,t)=>cf(e.key,t.key)),l=/* @__PURE__ */ new Map,u=/* @__PURE__ */ new Map,d=[],f=[...i].filter(e=>!s.has(e));for(let e of f){let t=o(e);if(t===null||c.length===0){d.push(e);continue}let n=0,r=c.length;for(;n<r;){let e=n+r>>1;cf(c[e].key,t)<0?n=e+1:r=e}n===0?k9(l,c[0].id,e):k9(u,c[n-1].id,e)}let p=e=>e.sort((e,t)=>cf(o(e)??``,o(t)??``)),m=[];for(let e of a)Ur(m,p(l.get(e)??[])),m.push(e),Ur(m,p(u.get(e)??[]));Ur(m,d);for(let e of t)!s.has(e)&&!i.has(e)&&m.push(e);return m}function j9(e,t){return e.images?e:{...e,archiveImages:t}}function M9(e){let t=/* @__PURE__ */ new Map;for(let n of e.getAllNodes())for(let e of n.componentPropertyDefinitions)t.set(e.id,e.type);return t}function N9(e){let t;do t=`0:${e.nextImportedId++}`;while(e.recordIds.has(t));return t}function P9(e,t){let n=!0,r=e,i={nextImportedId:1,recordIds:t},a=new M_(()=>{if(!n)return s();let e=r??N9(i);return r=void 0,e});return n=!1,{graph:a,nextImportedId:i.nextImportedId}}function F9(e,t){let n=c2(e,e_.documentId);return n&&!t.has(n)?n:e.guid&&K(e.guid)}function I9(e,t){let n=e.documentRecord,{recordIds:r}=e,i=P9(n&&F9(n,r),r),{graph:a}=i,o={graph:a,nextImportedId:i.nextImportedId,recordIds:r,sources:/* @__PURE__ */ new Map,components:/* @__PURE__ */ new Map,componentIds:/* @__PURE__ */ new Map,savedSizeNodes:/* @__PURE__ */ new Set,propertyCopies:t=>e.propertyCopies(t)};M7(a,n);for(let[e,n]of t.images??[])a.images.set(e,n.slice());for(let[e,n]of t.archiveImages??[])a.images.set(e,n);a.applyImportedStateDuring(()=>Cb(a,e.resources,t.onUnsupportedResource,t.onUnsupportedVariableExpression),()=>N9(o));for(let e of a.getPages())a.deleteNode(e.id);return o}function L9(e,t){e.preserveSourceMetadataDuring(()=>{for(let[n,r]of t){let t=e.getNode(n);if(!t)continue;let i=new Set(E7(e,t).flatMap(e=>e.source.editedFields)),a={};t.width!==r.width&&!i.has(`width`)&&(a.width=r.width),t.height!==r.height&&!i.has(`height`)&&(a.height=r.height),Object.keys(a).length>0&&e.updateNode(n,a)}})}function R9(e,t,n,r,i={edited:!1}){for(let t of e.bindingDiagnostics){if(!n.onUnresolvedBinding)throw Error(`Unresolved binding ${t.sourceId}: ${t.field}`);n.onUnresolvedBinding(t)}let a=i.onProgress?{...n,onProgress:i.onProgress}:n,o=e.pages.map(t=>e.readPage(t.id,a)),s=r??I9(e,n),c=e.planComponents(o,a,e=>s.components.has(e));return s.graph.applyImportedStateDuring(()=>B9(o,c,t,s,i),()=>N9(s))}function z9(e,t){return e.children.flatMap(e=>e.properties.type===`SYMBOL`?[]:e.mainComponentId===null?z9(e,t):t.get(e)?.id??[])}function B9(e,t,n,r,{edited:i,onProgress:a}){let{graph:o,sources:s,components:c,savedSizeNodes:l,componentIds:u}=r,d=new Set(o.nodes.keys()),f=/* @__PURE__ */ new Map,p=/* @__PURE__ */ new Map,m=e=>{for(let[t,n]of e)t.derivedSize&&(l.add(n.id),p.set(n.id,{width:n.width,height:n.height})),t.layoutScale!==void 0&&f.set(n.id,t.layoutScale)},h=({sourceId:e})=>o.isEntityIdTaken(e)?void 0:e,g=[],_=(e,t)=>{if(e.mainComponentId!==null)return;let r=s.get(e.sourceId);if(r){for(let t of e.children)_(t,r);return}let{nodeType:i,...a}=J4(e.properties,n);if(i===`DOCUMENT`||i===`VARIABLE`)throw Error(`Unsupported scene type ${i}`);let c=h(e),l=c?o.createNodeWithId(c,i,t,a):o.createNode(i,t,a);s.set(e.sourceId,l.id),l.type===`COMPONENT`&&u.set(e.sourceId,l.id);let d=j6(l.type);d?.read(o,l,e.properties,n),d?.link&&g.push({node:l,record:e.properties});for(let t of e.children)_(t,l.id)};for(let t of e)_(t,o.rootId);let v=/* @__PURE__ */ new Set,y=e=>{i&&Hx(e.occurrence,o,c);let t=s.get(e.parentSourceId);if(!t)throw Error(`Unmaterialized component parent ${e.parentSourceId}`);let r=/* @__PURE__ */ new Map,a=[],l=e=>{let t=s.get(e.sourceId),n=t?o.getNode(t):void 0;n&&r.set(e,n);let i=n&&e.properties.type===`SYMBOL`?c.get(e.sourceId):void 0;i?a.push([e,i]):e.mainComponentId===null&&e.children.forEach(l)};l(e.occurrence);let d=Fx(o,t,e.occurrence,u,{blobs:n,sourceChildren:Kx(e.occurrence,c),existingNodes:r,recordId:h});if(m(d.nodes),i){D7(o,d);for(let t of z9(e.occurrence,d.nodes))v.add(t)}let f=new Map(d.nodes);for(let[e,t]of a)for(let[n,r]of Wx(e,t))f.set(n,r);let p={root:d.root,nodes:f};Gx(e.occurrence,p,c),c.set(e.sourceId,{occurrence:e.occurrence,materialized:p}),u.set(e.sourceId,p.root.id),s.set(e.sourceId,p.root.id)};for(let e of t)a?.(),c.has(e.sourceId)||y(e);let b=e=>{if(e.properties.type===`SYMBOL`)return;let t=s.get(e.sourceId);if(!t)throw Error(`Missing source container ${e.sourceId}`);let r=[];for(let l of e.children){if(i&&Hx(l,o,c),l.mainComponentId!==null&&!s.has(l.sourceId)){a?.();let e=Fx(o,t,l,u,{blobs:n,sourceChildren:Kx(l,c),recordId:h});m(e.nodes),Gx(l,e,c),i&&(D7(o,e),e.root.componentId&&v.add(e.root.id)),s.set(l.sourceId,e.root.id)}else l.mainComponentId===null&&l.properties.type!==`SYMBOL`&&b(l);let e=s.get(l.sourceId);if(!e)throw Error(`Missing assembled child ${l.sourceId}`);o.getNode(e)?.parentId===t&&r.push(e)}let l=o.getNode(t);l&&(l.childIds=A9(o,l.childIds,r,d))};for(let t of e)b(t);let x=new Map([...u].map(([e,t])=>[t,e]));l6(o,[...o.nodes.values()].filter(e=>!d.has(e.id)),e=>r.propertyCopies(x.get(e.id)??e.id));for(let e of v)o.syncInstance(e);v.size>0&&L9(o,p);let ee=e=>s.get(e);for(let{node:e,record:t}of g)j6(e.type)?.link?.(o,e,t,ee);for(let e of o.getAllNodes())d.has(e.id)||e.styleRuns.length===0||(e.styleRuns=el(e.styleRuns,{variable:e=>e,style:e=>e,node:e=>s.get(e)??e}));let S=[...o.nodes.values()].filter(e=>!d.has(e.id));return r.definitionTypes??=M9(o),qx(o,s,S,r.definitionTypes),o.preserveSourceMetadataDuring(()=>{Jx(o,S),k7(o,l,S,f),A7(o,S),O7(o,S),j7(o,S)}),r}const V9=/* @__PURE__ */ new Set([`VARIABLE`,`VARIABLE_SET`]);function H9(e){return e?K(e):void 0}function U9(e){return{id:H9(e.guid),parent:H9(e.parentIndex?.guid),type:e.type,parentIndex:e.parentIndex,value:e}}const W9=e=>!!e.type&&V9.has(e.type);function G9(e){return(e??[]).map(K).join(`/`)}function K9(e,t){let n=new Set(t.removed.map(G9)),r=e.filter(e=>!n.has(G9(e.guidPath?.guids))),i=new Map(r.map((e,t)=>[G9(e.guidPath?.guids),t]));for(let e of t.entries){let t=G9(e.path),n=i.get(t),a={...n===void 0?{guidPath:{guids:e.path}}:r[n],...structuredClone(e.set)};for(let t of e.unset)Reflect.deleteProperty(a,t);n===void 0?(i.set(t,r.length),r.push(a)):r[n]=a}return r}function q9(e,t){let n={...e,...structuredClone(t.set)};for(let e of t.unset)Reflect.deleteProperty(n,e);let r=u6(n);return t.symbolOverrides&&r&&(n.symbolData={...r,symbolOverrides:K9(r.symbolOverrides??[],t.symbolOverrides)}),t.derivedSymbolData&&(n.derivedSymbolData=K9(f6(n),t.derivedSymbolData)),n}function J9(e,t,n){let r=/* @__PURE__ */ new Map;for(let t of e){if(!t.id||!t.parent)continue;let e=r.get(t.parent)??[];e.push(t.id),r.set(t.parent,e)}let i=/* @__PURE__ */ new Set,a=t.map(K);for(let e=a.pop();e!==void 0;e=a.pop())if(!(i.has(e)||n.has(e))){i.add(e);for(let t of r.get(e)??[])a.push(t)}return i}function Y9(e,t){let n=[],r=/* @__PURE__ */ new Set,i=/* @__PURE__ */ new Map,a=n=>!!n&&!r.has(n)&&e.has(n)&&!t.has(n),o=e=>{if(a(e.parent)){i.set(e.parent,[...i.get(e.parent)??[],e]);return}if(n.push(e),!e.id)return;r.add(e.id);let t=i.get(e.id)??[];i.delete(e.id);for(let e of t)o(e)};return{emit:o,emitted:e=>r.has(e),finish(){for(let e of i.values())for(let t of e)n.push(t);return n}}}function X9(e,t){let n=/* @__PURE__ */ new Map;for(let r of e){let e=r.parentIndex?.position,i=W9(r)&&!(r.id&&t.has(r.id));r.parent&&e&&!i&&e>(n.get(r.parent)??``)&&n.set(r.parent,e)}return n}function Z9(e,t){let n=X9(e,t);for(let r of e){if(!W9(r)||r.value instanceof Uint8Array)continue;let e=r.value,i=r.id?t.get(r.id):void 0;if(i)e.parentIndex=structuredClone(i);else if(r.parent&&e.parentIndex){let t=ff(n.get(r.parent)??null,null);e.parentIndex={...e.parentIndex,position:t},n.set(r.parent,t)}}}function Q9(e,t,n,r){let i=new Map((t.fields??[]).map(e=>[K(e.guid),e])),a=[...i].flatMap(([e,t])=>`parentIndex`in t.set?[e]:[]),o=J9(e,t.removed,/* @__PURE__ */ new Set([...n.keys(),...a]));for(let t of e){if(!t.id||n.has(t.id)||o.has(t.id))continue;let e=i.get(t.id);e&&n.set(t.id,U9(q9(r(t.value),e)))}return o}function $9(e,t,n){let r=/* @__PURE__ */ new Map;for(let e of t.records){let t=U9(e);t.id&&r.set(t.id,t)}let i=Q9(e,t,r,n),a=new Set(e.flatMap(e=>e.id??[])),o=/* @__PURE__ */ new Map,s=Y9(r,a);for(let n of e){if(n.id&&i.has(n.id))continue;let e=n.id?r.get(n.id):void 0;t.replaceVariables&&W9(n)?(n.id&&o.set(n.id,n.parentIndex),e&&s.emit(e)):s.emit(e??n)}for(let e of r.values())e.id&&!s.emitted(e.id)&&!a.has(e.id)&&s.emit(e);let c=s.finish();return t.replaceVariables&&Z9(c,o),c}function eS(e,t,n,r){let{schema:i}=e,a={id:void 0,parent:void 0,type:void 0,parentIndex:void 0};for(let e=n.readVarUint();e!==0;e=n.readVarUint()){let o=t.byId[e];if(!o)throw Error(`Attempted to parse invalid message`);let s=o.isArray?``:o.name;if(s===`guid`)a.guid=i.read(o,n),a.id=H9(a.guid);else if(s===`parentIndex`){let e=i.read(o,n);a.parentIndex=e,a.parent=H9(e?.guid)}else s===`type`?a.type=o.definition?.names[n.readVarUint()]:s===`symbolData`&&r?a.symbolData=i.read(o,n):i.skip(o,n)}return a}function tS(e,t,n=!1){let{schema:r}=e,i=r.definition(`Message`).byId,a=new r0(t),o={parts:[],records:[],blobs:[],hasBlobs:!1};for(;;){let s=a.offset,c=a.readVarUint();if(c===0)break;let l=i[c];if(!l)throw Error(`Attempted to parse invalid message`);let u=l.name===`nodeChanges`&&l.isArray,d=l.name===`blobs`&&l.isArray;if(!u&&!d){r.skip(l,a),o.parts.push({kind:`bytes`,bytes:t.subarray(s,a.offset)});continue}let f=l.definition;if(!f)throw Error(`Kiwi ${l.name} holds no messages`);let p=f.name,m={...l,isArray:!1};for(let i=a.readVarUint();i>0;i--){let i=a.offset;if(u){let r=eS(e,f,a,n);o.records.push({...r,value:t.subarray(i,a.offset)})}else r.skip(m,a),o.blobs.push(t.subarray(i,a.offset))}o.hasBlobs||=d,o.parts.push({kind:u?`records`:`blobs`,fieldId:c,type:p})}if(o.records.length===0)throw Error(`No nodes found in .fig file`);return o}function nS(e){return g0(y0(new r0(L1(e))))}function rS(e){let t=Q7(e);return tS(nS(t.schemaDeflated),t.dataRaw,!0).records.map(e=>({guid:e.guid,parentIndex:e.parentIndex,type:e.type,symbolData:e.symbolData}))}function iS(e,t,n){let r=/* @__PURE__ */ new Set;for(let i=e.get(t);i;){let t=H9(i.guid);if(!t||r.has(t))return;if(r.add(t),i.type===n)return t;let a=H9(i.parentIndex?.guid);i=a?e.get(a):void 0}}function aS(e){let t=/* @__PURE__ */ new Map;for(let n of e){let e=H9(n.guid);e&&t.set(e,n)}return t}function oS(e,t){let n=aS(e),r=/* @__PURE__ */ new Map,i=(e,t)=>{if(!e)return;let n=r.get(e)??[];n.push(t),r.set(e,n)};for(let t of e){let e=H9(t.guid);if(e&&t.type===`INSTANCE`){i(H9(u6(t)?.symbolID),e);for(let n of d6(t))i(H9(n.overriddenSymbolID),e)}}let a=(e,t)=>iS(n,e,t),o=/* @__PURE__ */ new Set,s=/* @__PURE__ */ new Set,c=[...t];for(let e=c.pop();e!==void 0;e=c.pop())if(!s.has(e)){s.add(e);for(let t of r.get(e)??[]){let e=a(t,`CANVAS`);e&&o.add(e);let n=a(t,`SYMBOL`);n&&c.push(n)}}return[...o]}function sS(e,t){return oS(rS(e),t)}const cS=/* @__PURE__ */ new WeakMap;function lS(e,t){let n=cS.get(e);n||(n=aS(rS(e)),cS.set(e,n));let r=n;return t.map(e=>iS(r,e,`CANVAS`))}function uS(e){return`sessionID`in e&&`localID`in e&&typeof e.sessionID==`number`&&typeof e.localID==`number`}function dS(e){let t=0,n=e=>{if(e&&typeof e==`object`&&!ArrayBuffer.isView(e)){if(Array.isArray(e))for(let t of e)n(t);else{uS(e)&&(e.sessionID===0||e.sessionID===1)&&(t=Math.max(t,e.localID));for(let t of Object.values(e))n(t)}}};return n(e),t}function fS(e){return{recordIds:e.records.flatMap(e=>e.guid?[K(e.guid)]:[]),blobCount:e.blobCount,nextLocalId:dS(e.records)+1,imageHashes:[...e.imageHashes],documentId:H9(e.records.find(e=>e.type===`DOCUMENT`)?.guid)??null}}function pS(e){let t=new r0;return t.writeVarUint(e),t.toUint8Array().slice()}function mS(e,t,n){let r=new r0;return e.schema.encode(e.schema.definition(t),n,r),r.toUint8Array().slice()}function hS(e){let t=0;for(let n of e)t+=n.byteLength;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.byteLength;return n}function gS(e,t,n){let r=nS(e),{schema:i}=r,a=tS(r,t),o=a.parts.find(e=>e.kind===`records`),s=$9(a.records,n,e=>{if(o?.kind!==`records`)throw Error(`The archive has no records`);return i.decode(i.definition(o.type),new r0(e))}),c=e=>[...a.blobs,...n.blobs.map(t=>mS(r,e,{bytes:t}))],l=[],u=(e,t)=>{l.push(pS(e),pS(t.length));for(let e of t)l.push(e)};for(let e of a.parts)e.kind===`bytes`?l.push(e.bytes):e.kind===`blobs`?u(e.fieldId,c(e.type)):u(e.fieldId,s.map(t=>t.value instanceof Uint8Array?t.value:mS(r,e.type,t.value)));if(!a.hasBlobs&&n.blobs.length>0){let e=i.definition(`Message`).fields.find(e=>e.name===`blobs`);if(!e?.definition)throw Error(`The archive schema has no blobs`);u(e.id,c(e.definition.name))}return l.push(pS(0)),hS(l)}function _S(e,t,n,r){let i=Q7(e),a=gS(i.schemaDeflated,i.dataRaw,t),o=new Set(i.images.map(([e])=>e));return e9({canvasFig:sv(i.schemaDeflated,a,i.figKiwiVersion,r,n.kind??i.kind),thumbnailPNG:n.thumbnailPNG,metaJSON:n.metaJSON,images:[...i.images.map(([e,t])=>({name:`images/${e}`,data:t})),...i.videos.map(([e,t])=>({name:`videos/${e}`,data:t})),...n.images.filter(e=>!o.has(e.name.replace(/^images\//,``)))]})}function vS(e){let t=[],n=(r,i)=>{let a=e.materialized.nodes.get(r);if(!a&&i.length>0)return;if(!a)throw Error(`Missing checkpoint occurrence`);t.push({path:i,nodeId:a.id,mainComponentId:r.mainComponentId});let o=/* @__PURE__ */ new Set;for(let e of r.children){if(o.has(e.sourceId))throw Error(`Ambiguous checkpoint child ${e.sourceId}`);o.add(e.sourceId),n(e,[...i,e.sourceId])}};return n(e.occurrence,[]),{rootId:e.materialized.root.id,nodes:t}}function yS(e,t,n){let r=e.getNode(n.rootId);if(!r)throw Error(`Missing resumed component ${n.rootId}`);let i=/* @__PURE__ */ new Map,a=(t,n)=>{i.set(n.join(`/`),t);for(let r of e.getChildren(t.id)){let e=r.source.id;e&&a(r,[...n,e])}};a(r,[]);let o=/* @__PURE__ */ new Map;for(let r of n.nodes){let n=t;for(let e of r.path){let t=n.children.filter(t=>t.sourceId===e);if(t.length!==1)throw Error(`Invalid checkpoint source path ${e}`);n=t[0]}let a=e.getNode(r.nodeId)??i.get(r.path.join(`/`));if(a){if(o.has(n)||n.mainComponentId!==r.mainComponentId)throw Error(`Invalid checkpoint occurrence ${r.nodeId}`);o.set(n,a)}}let s=e=>{if(o.has(e))for(let t of e.children)s(t)};if(s(t),o.get(t)!==r)throw Error(`Invalid checkpoint root`);return{occurrence:t,materialized:{root:r,nodes:o}}}function bS(e,t,n){let{graph:r}=e,i=new Set(r.nodes.keys()),a=/* @__PURE__ */ new Map,o=/* @__PURE__ */ new Set([r.rootId,...r.getPages(!0).map(e=>e.id)]);for(let n of[...t.contentIds,...t.ancestorIds]){let t=e.sources.get(n);t&&o.add(t)}for(let e of o){let t=r.getNode(e);t&&a.set(t,structuredClone(t))}let s=new Map(e.sources),c=new Map(e.components),l=new Map(e.componentIds),u=new Set(e.savedSizeNodes),d=e.nextImportedId;r.withBufferedEvents(()=>{try{n()}catch(t){for(let[e,t]of r.nodes)i.has(e)||(t.componentId&&r.instanceIndex.get(t.componentId)?.delete(e),r.nodes.delete(e));for(let[e,t]of a)if(e.componentId&&r.instanceIndex.get(e.componentId)?.delete(e.id),Object.assign(e,t),e.type===`INSTANCE`&&e.componentId){let t=r.instanceIndex.get(e.componentId)??/* @__PURE__ */ new Set;t.add(e.id),r.instanceIndex.set(e.componentId,t)}e.sources=s,e.components=c,e.componentIds=l,e.savedSizeNodes=u,e.nextImportedId=d;for(let[e,t]of r.instanceIndex)t.size||r.instanceIndex.delete(e);throw r.clearAbsPosCache(),t}})}function xS(e,t,n){let r=new Map(n.map((e,t)=>[e,t])),i=new Set(t),a=new Set(e),o=e.filter(e=>i.has(e));for(let e of t){if(a.has(e))continue;let t=r.get(e)??1/0,n=o.findIndex(e=>(r.get(e)??-1)>t);o.splice(n===-1?o.length:n,0,e)}return o}function SS(e,t,n,r){let i=[...new Set(n)].flatMap(t=>{let n=e.graph.getNode(e.sources.get(t)??``);return n&&n.childIds.length>0?[{sourceId:t,layer:n,previous:[...n.childIds]}]:[]});r();for(let{sourceId:n,layer:r,previous:a}of i){let i=t.savedChildIds(n).flatMap(t=>e.sources.get(t)??[]);i.length>0&&(r.childIds=xS(a,r.childIds,i))}}function CS(e,t,n){let{graph:r,checkpoint:i}=e,a=/* @__PURE__ */ new Map;for(let[e,o]of i.components)a.set(e,yS(r,t.readComponent(e,n),o));return{graph:r,nextImportedId:i.nextImportedId??ES(r),recordIds:t.recordIds,components:a,sources:new Map(i.sources),componentIds:new Map(i.componentIds),savedSizeNodes:new Set(i.savedSizeNodeIds),propertyCopies:e=>t.propertyCopies(e)}}function wS(e,t={},n){let r=b9(e,/* @__PURE__ */ new Set),i=j9(t,r.images),a=n?CS(n,r.reader,i):R9(r.reader,r.blobs,i);a.graph.figKiwiVersion=r.figKiwiVersion,n||(a.graph.documentKind=r.kind),a.graph.figSchemaDeflated=r.figSchemaDeflated;let o=new Set(n?.checkpoint.loadedPageIds),s=TS(a.graph,n!==void 0),c,l=d9({sets:()=>r.reader.componentSetVariants,layerOf:()=>a.sources,isBuilt:e=>a.components.has(e),header:e=>r.reader.recordHeader(e)}),u=e=>e!==void 0&&!a.graph.getNode(e),d=({contentIds:e,ancestorIds:t})=>[...e].some(e=>u(a.componentIds.get(e)))||[...t].some(e=>u(a.sources.get(e)));return{checkpoint(){return structuredClone({nextImportedId:a.nextImportedId,sources:[...a.sources],componentIds:[...a.componentIds],savedSizeNodeIds:[...a.savedSizeNodes],loadedPageIds:[...o],components:[...a.components].map(([e,t])=>[e,vS(t)]),savedVariants:l.bySetLayer(),droppedRecordIds:_i([...n?.checkpoint.droppedRecordIds??[],...r.reader.droppedRecords()])})},savedVariants(e){return l.ofSetLayer(e)},layerOf(e){return a.sources.get(e)},loadComponents:(e,t=()=>void 0,n)=>{let o=e.filter(e=>!a.components.has(e));if(o.length===0)return!0;let c=r.reader.selectComponents(o);return!d(c.dependencyClosure)&&(bS(a,c.dependencyClosure,()=>{SS(a,c,c.dependencyClosure.ancestorIds,()=>R9(c,r.blobs,i,a,{edited:s.edited,onProgress:n})),t()}),!0)},graph:a.graph,graphPageId(e){return r.reader.pages.some(t=>t.id===e)?a.sources.get(e):void 0},pages:r.reader.pages,archiveRecordInfo(){return c??=fS({records:r.records,blobCount:r.blobs.length,imageHashes:r.images.map(([e])=>e)}),c},loadPage(e,t){if(o.has(e))return;let n=r.reader.selectPages(/* @__PURE__ */ new Set([e])),{contentIds:c,ancestorIds:l}=n.dependencyClosure,u=r.reader.pages.find(t=>t.id===e)?.internalOnly;if(u&&d(n.dependencyClosure))throw Error(`Page ${e} nests a component that was deleted after the file opened`);let f=u?[...c,...l]:[];bS(a,n.dependencyClosure,()=>SS(a,n,f,()=>{R9(n,r.blobs,i,a,{edited:s.edited,onProgress:t}),o.add(e)}))},get loadedPageIds(){return new Set(o)}}}function TS(e,t){let n=t;if(n)return{edited:n};let r=()=>!e.isApplyingImportedState&&!e.isApplyingDerivedLayout,i=()=>{r()&&(n=!0,a())},a=e.observeNodeChanges({before:i,created:i});return{get edited(){return n}}}function ES(e){let t=3,n=[...e.nodes.keys(),...e.variables.keys(),...e.variableCollections.keys(),...[...e.variableCollections.values()].flatMap(e=>e.modes.map(e=>e.modeId))];for(let e of n)/^0:\d+$/.test(e)&&(t=Math.max(t,Number(e.slice(2))+1));return t}function DS(e,t){return{original:()=>new Uint8Array(e.slice(0)),info:t,componentPages:t=>sS(e,t),recordPages:t=>lS(e,t).map(e=>e??null),patch:async(t,n)=>_S(e,t,n,await tv(n.compressionLevel))}}function OS(e,t){e.preserveSourceMetadataDuring(()=>{for(let n of t.nodes){let t=e.getNode(n.id);if(!t){e.createNodeWithId(n.id,n.type,n.parentId,n);continue}let r=Object.keys(t).filter(e=>!(e in n));e.restoreNodeProperties(n.id,n,r)}for(let n of t.removed){let t=e.getNode(n);if(!t)continue;let r=t.childIds.filter(t=>e.getNode(t)?.parentId===n);r.length!==t.childIds.length&&e.restoreNodeProperties(n,{childIds:r},[])}for(let n of t.removed)e.deleteNode(n);for(let[n,r]of t.variables)e.willChangeVariable(n),r?e.variables.set(n,r):e.variables.delete(n);for(let[n,r]of t.collections)e.willChangeCollection(n),r?e.variableCollections.set(n,r):e.variableCollections.delete(n);t.settings&&(e.documentColorSpace=t.settings.colorSpace,e.documentKind=t.settings.kind,e.enabledLibraries=new Map(t.settings.libraries))})}const kS=/* @__PURE__ */ new WeakMap;function AS(e,t){let n=kS.get(e);n||(n=new Set(e.map(e=>JSON.stringify(e))),kS.set(e,n));let r=JSON.stringify(t);n.has(r)||(n.add(r),e.push(t))}function jS(e){return{derivedBounds:!0,onUnresolvedProperty:t=>AS(e,{kind:`property`,diagnostic:t}),onUnresolvedAssignment:t=>AS(e,{kind:`assignment`,diagnostic:t}),onUnresolvedBinding:t=>AS(e,{kind:`binding`,diagnostic:t}),onUnsupportedVariableExpression:t=>AS(e,{kind:`variable-expression`,diagnostic:t}),onMissingComponent:t=>AS(e,{kind:`component`,diagnostic:t}),onCyclicComponent:t=>AS(e,{kind:`cycle`,diagnostic:t}),onMissingSlotContent:t=>AS(e,{kind:`slot-content`,diagnostic:t})}}function MS(e){let t=new Set(e.nodes.keys()),n=/* @__PURE__ */ new Map,r=/* @__PURE__ */ new Set,i=/* @__PURE__ */ new Set,a={createNode:e.createNode.bind(e),createNodeWithId:e.createNodeWithId.bind(e),updateNode:e.updateNode.bind(e),deleteNode:e.deleteNode.bind(e)};function o(t,i){if(!t||r.has(t))return;let a=e.getNode(t);if(!a)return;let o=n.get(t)??{};n.set(t,o);for(let e of i)e in o||Object.assign(o,{[e]:structuredClone(a[e])})}return e.createNode=(e,t,n)=>{o(t,[`childIds`]);let i=a.createNode(e,t,n);return r.add(i.id),i},e.createNodeWithId=(e,t,n,i)=>{o(n,[`childIds`]);let s=a.createNodeWithId(e,t,n,i);return r.add(s.id),s},e.updateNode=(t,n)=>{let r=e.getNode(t);if(r){let e=Object.keys(n).filter(e=>!N(r[e],n[e]));e.length>0&&e.push(`source`),`componentId`in n&&e.push(`componentId`),(`fills`in n||`strokes`in n)&&e.push(`boundVariables`),o(t,e)}a.updateNode(t,n)},e.deleteNode=s=>{let c=e.getNode(s);o(c?.parentId,[`childIds`]);let l=c?[s]:[];for(;l.length>0;){let a=l.pop();if(!a)continue;let o=e.getNode(a);if(o)for(let e of o.childIds)l.push(e);t.has(a)?i.add(a):(r.delete(a),n.delete(a))}a.deleteNode(s)},{before:n,created:r,deleted:i,stop(){e.createNode=a.createNode,e.createNodeWithId=a.createNodeWithId,e.updateNode=a.updateNode,e.deleteNode=a.deleteNode}}}function NS(e,t,n){let r=[];for(let[n,i]of t.before){let a=e.getNode(n);if(!a||t.deleted.has(n))continue;let o={};for(let e of Object.keys(i))N(i[e],a[e])||Object.assign(o,{[e]:a[e]});Object.keys(o).length>0&&r.push([n,o])}return{created:[...t.created].map(t=>e.getNode(t)).filter(e=>e!==void 0).map(e=>[e.id,e]),updated:r,deleted:[...t.deleted],populatedRootIds:[...n]}}function PS(e,t=`all`){let n=[],r=wS(e,jS(n)),i=r.pages.map(e=>({sourceId:e.id,name:e.name,position:e.position,internalOnly:e.internalOnly})),a=/* @__PURE__ */ new Map;for(let e of r.pages){let t=r.graphPageId(e.id);t&&a.set(t,e.id)}let o=()=>[...r.loadedPageIds].flatMap(e=>{let t=r.graphPageId(e);return t?[t]:[]});if(t===`all`)for(let e of i)e.internalOnly||r.loadPage(e.sourceId);else if(t===`first-page`){let e=i.find(e=>!e.internalOnly);e&&r.loadPage(e.sourceId)}let s=e=>{let t=MS(r.graph);try{let n=e();return{checkpoint:r.checkpoint(),populated:n,delta:NS(r.graph,t,o())}}finally{t.stop()}};return{session:r,diagnostics:n,checkpoint:()=>r.checkpoint(),graph:r.graph,pages:i,populate(e,t){let n=a.get(e);if(!n)throw Error(`Unknown graph page ${e}`);let i=!r.loadedPageIds.has(n);return s(()=>(r.loadPage(n,t),t?.(),i))},loadComponents(e,t){return s(()=>r.loadComponents(e,void 0,t))}}}let FS,IS,LS;const RS=1e3;function zS(e,t=[]){LS?.postMessage(e,t)}function BS(e){if(!FS)throw Error(`FIG session has no retained reader`);let{requestId:t}=e,n=performance.now(),r=()=>{let e=performance.now();e-n<1e3||(n=e,zS({type:`population-progress`,requestId:t}))},i=e.type===`populate`?FS.populate(e.pageId,r):FS.loadComponents(e.componentIds,r),{created:a,...o}=i.delta;for(let e=0;e<a.length;e+=RS)zS({type:`population-chunk`,requestId:t,created:a.slice(e,e+RS).map(([,e])=>e)});zS({type:`population-result`,requestId:t,baseRevision:e.baseRevision,populated:i.populated,checkpoint:i.checkpoint,delta:{...o,created:[]}})}async function VS(e){let{requestId:t}=e;try{if(!IS)throw Error(`FIG session has no original archive`);if(e.type===`original-archive`){let e=IS.original();LS?.postMessage({type:`original-archive-result`,requestId:t,bytes:e},[e.buffer])}else e.type===`archive-info`?zS({type:`archive-info-result`,requestId:t,info:IS.info()}):e.type===`component-pages`?zS({type:`component-pages-result`,requestId:t,pageIds:IS.componentPages(e.componentIds)}):e.type===`record-pages`?zS({type:`record-pages-result`,requestId:t,pageIds:IS.recordPages(e.recordIds)}):(F_(await IS.patch(e.patch,e.input),e.port),zS({type:`patch-archive-result`,requestId:t}))}catch(e){zS({type:`archive-error`,requestId:t,error:P_(e)})}}function HS(e){try{if(e.type===`original-archive`||e.type===`archive-info`||e.type===`component-pages`||e.type===`record-pages`||e.type===`patch-archive`){VS(e);return}if(e.type===`dispose`){FS=void 0,IS=void 0,zS({type:`disposed`}),LS?.close(),LS=void 0,self.close();return}if(e.type===`cancel`)return;if(e.type===`retire`){FS=void 0;return}if(e.type===`edits`){FS&&OS(FS.graph,e.edits);return}BS(e)}catch(t){zS({type:`population-error`,requestId:e.type===`populate`||e.type===`load-components`?e.requestId:void 0,error:P_(t)})}}self.onmessage=async e=>{let t=e.data;LS=t.port,LS.onmessage=e=>HS(e.data),LS.start();try{await nv();let e=PS(t.buffer,t.options?.populate),n=e.session.archiveRecordInfo();IS=DS(t.buffer,()=>n),zS({type:`page-manifest`,pages:e.pages});let r=t.options?.populate===`first-page`||t.options?.populate===`none`;FS=r?e:void 0;let i=r?t.buffer.slice(0):void 0;zS({type:`graph`,graph:N_(e.graph),checkpoint:e.checkpoint(),archiveInfo:n,archive:i},i?[i]:[])}catch(e){zS({type:`graph`,error:P_(e)})}};