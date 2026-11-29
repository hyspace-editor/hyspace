import{i as e,t}from"./rolldown-runtime-9C0vUP4u.js";import{$ as n,$t as r,Bt as i,Cr as a,Ei as o,Er as s,F as c,Ft as l,H as u,Hn as d,K as f,Or as p,Q as m,Qt as h,Rt as g,Sn as _,Sr as v,Tr as y,U as b,Un as x,Vn as S,W as C,Wn as w,X as T,Xt as E,Yt as D,_n as O,_r as ee,ai as te,br as k,ca as A,da as j,et as M,gr as N,gt as P,ht as F,i as I,ii as L,it as ne,la as R,lt as z,mt as B,o as re,ot as ie,qt as ae,rn as oe,s as se,sa as ce,st as le,ta as ue,ua as de,ut as V,wr as fe,x as pe,xn as me,y as he,yn as ge,yr as _e}from"./manager-Bda2ExUE.js";import{t as ve}from"./preload-helper-DUTjbZNf.js";import{$t as ye,An as be,Bt as xe,Fn as Se,Hn as Ce,I as we,Kn as Te,Nn as Ee,Un as De,Vn as Oe,Vt as ke,Wn as Ae,Xt as je,Yn as Me,_ as Ne,_n as Pe,_r as Fe,ar as Ie,cr as Le,dn as Re,fn as ze,hn as Be,hr as Ve,jt as He,mn as Ue,mr as We,on as Ge,or as Ke,pr as qe,qn as Je,rr as Ye,sn as Xe,tr as H,un as Ze,vr as Qe,xt as $e,yn as et}from"./layout-DSeJAPRQ.js";import{Cn as tt,E as nt,En as rt,Et as it,F as at,L as ot,Q as st,Sn as ct,Tn as lt,_ as ut,_n as dt,_t as ft,bn as pt,c as mt,d as ht,dn as gt,f as _t,gn as vt,gt as yt,hn as bt,ht as xt,it as St,m as Ct,nt as wt,ot as Tt,p as Et,rt as Dt,tn as Ot,tt as kt,v as At,vn as jt,xn as Mt,yn as Nt}from"./prepare-C-YkcbsV.js";import{A as Pt,B as Ft,C as It,E as U,I as Lt,L as Rt,N as W,O as zt,S as G,T as Bt,_ as Vt,a as Ht,b as K,c as Ut,d as Wt,f as Gt,g as Kt,h as qt,i as Jt,k as Yt,m as Xt,n as Zt,o as Qt,p as $t,r as en,t as tn,v as nn,w as rn,x as q,y as an,z as on}from"./dist-BWXeM3YC.js";function sn(e,t){if(!Number.isInteger(t)||t<=0)throw Error(`Size must be an integer greater than zero.`);let n=Math.ceil(e.length/t),r=Array(n);for(let i=0;i<n;i++){let n=i*t,a=n+t;r[i]=e.slice(n,a)}return r}function cn(e,t){let n={};for(let r=0;r<e.length;r++){let i=t(e[r],r,e);n[i]=(n[i]??0)+1}return n}function ln(e,t,n){return n==null?Math.min(e,t):Math.min(Math.max(e,t),n)}function un(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n];return t}function dn(e){let t={},n=Object.keys(e);for(let r=0;r<n.length;r++){let i=n[r],a=e[i];t[a]=i}return t}function fn(e,t){let n={},r=Object.keys(e);for(let i=0;i<r.length;i++){let a=r[i],o=e[a];n[t(o,a,e)]=o}return n}function pn(e,t){let n={},r=Object.keys(e);for(let i=0;i<r.length;i++){let a=r[i],o=a,s=e[o];t(s,a)&&(n[o]=s)}return n}var mn=[`DECIMAL`,`LOWER_ALPHA`,`LOWER_ROMAN`];function hn(e){return mn[(Math.max(1,e)-1)%mn.length]}function gn(e){let t=``;for(let n=e;n>0;n=Math.floor((n-1)/26))t=String.fromCharCode(97+(n-1)%26)+t;return t}var _n=[[1e3,`m`],[900,`cm`],[500,`d`],[400,`cd`],[100,`c`],[90,`xc`],[50,`l`],[40,`xl`],[10,`x`],[9,`ix`],[5,`v`],[4,`iv`],[1,`i`]];function vn(e){let t=e,n=``;for(let[e,r]of _n)for(;t>=e;t-=e)n+=r;return n}function yn(e,t){return t===`LOWER_ALPHA`?gn(e):t===`LOWER_ROMAN`?vn(e):String(e)}function bn(e,t){if(!t.some(e=>e.listType!==`NONE`))return[];let n=[],r=[],i=-1;for(let[a,o]of qe(e).entries()){let e=Le(t,a);if(e.listType===`NONE`){r.length=0,i=-1;continue}let s=Math.max(1,e.indentation);r.length=Math.min(r.length,s);let c=r[s-1],l=c?.listType===e.listType,u=l?c.count+1:1;r[s-1]={listType:e.listType,count:u};let d=r.slice(0,s-1).some(e=>e!==void 0);(i===-1||!l&&!d)&&(i=a);let f=e.listType===`UNORDERED`?`•`:`${yn(u,hn(s))}.`;n.push({...o,paragraph:a,listType:e.listType,level:s,ordinal:u,marker:f,startsList:!l,groupStart:i})}return n}function xn(e){let t=0;for(let n of e)n.listType===`ORDERED`&&n.level===1&&(t=Math.max(t,n.ordinal));return t===0?0:String(t).length}function Sn(e,t){let n=e.height-t;return e.textAlignVertical===`CENTER`?n/2:e.textAlignVertical===`BOTTOM`?n:0}function Cn(e){if(e.type!==`TEXT`||!e.derivedTextHeight)return{minY:0,maxY:e.height};let t=Sn(e,e.derivedTextHeight);return{minY:Math.min(0,t),maxY:Math.max(e.height,t+e.derivedTextHeight)}}var wn=[`button`,`textField`,`textarea`,`numberField`,`toggle`,`switch`,`checkbox`,`radio`,`radioGroup`,`toggleGroup`,`slider`,`progress`,`tabs`,`tab`,`collapsible`,`accordion`],Tn=[`rest`,`hover`,`pressed`,`focus`,`disabled`,`invalid`],En={id:`disabled`,type:`boolean`,required:!1},Dn={id:`invalid`,type:`boolean`,required:!1},On={values:[{id:`value`,type:`text`,required:!0},{id:`filled`,type:`boolean`,required:!1},En,Dn],parts:[]},kn={button:{values:[En],parts:[]},textField:On,textarea:On,numberField:{values:[{id:`value`,type:`number`,required:!1},{id:`text`,type:`text`,required:!0},En,Dn],parts:[{id:`increment`,required:!1},{id:`decrement`,required:!1}]},toggle:{values:[{id:`value`,type:`boolean`,required:!0},En],parts:[]},switch:{values:[{id:`value`,type:`boolean`,required:!0},En,Dn],parts:[{id:`thumb`,required:!1}]},checkbox:{values:[{id:`value`,type:`boolean`,required:!0},En,Dn],parts:[{id:`indicator`,required:!1}]},radio:{values:[{id:`value`,type:`boolean`,required:!0},En,Dn],parts:[{id:`indicator`,required:!1}]},radioGroup:{values:[En,Dn],parts:[{id:`items`,required:!0,items:!0,children:`item`}]},toggleGroup:{values:[En],parts:[{id:`items`,required:!0,items:!0,children:`item`}]},slider:{values:[{id:`value`,type:`number`,required:!1},En],parts:[{id:`track`,required:!0},{id:`range`,required:!1},{id:`thumb`,required:!0}]},tabs:{values:[{id:`value`,type:`choice`,required:!1}],parts:[{id:`list`,required:!0,items:!0,children:`trigger`},{id:`panels`,required:!1,children:`content`}]},tab:{values:[{id:`value`,type:`boolean`,required:!0},{id:`disabled`,type:`boolean`,required:!1}],parts:[]},progress:{values:[{id:`value`,type:`number`,required:!1}],parts:[{id:`track`,required:!0},{id:`indicator`,required:!0}]},collapsible:{values:[{id:`open`,type:`boolean`,required:!1},En],parts:[{id:`trigger`,required:!0},{id:`content`,required:!0}]},accordion:{values:[En],parts:[{id:`items`,required:!0,items:!0,children:`item`}]}};function An(e){return kn[e].values.some(e=>e.id===`invalid`)}function jn(e){return Tn.filter(t=>t!==`invalid`||An(e))}var Mn=q({propertyId:W(),on:G(W()),off:G(W())});function Nn(e){return e.max>e.min&&e.step>0}var Pn=U(q({min:U(K(),Qt()),max:U(K(),Qt()),step:U(K(),Qt()),default:U(K(),Qt())}),en(e=>Nn(e),`A number value needs max above min and a positive step`)),Fn={rest:G(W()),hover:G(W()),pressed:G(W()),focus:G(W()),disabled:G(W()),invalid:G(W())},In=q({propertyId:W(),...Fn}),Ln=q({kind:Bt(wn),booleans:zt(W(),Mn),texts:G(zt(W(),q({propertyId:W()})),{}),numbers:zt(W(),Pn),parts:zt(W(),W()),states:G(In)});function Rn(e){if(e.states?.invalid===void 0||An(e.kind))return e;let{invalid:t,...n}=e.states;return{...e,states:n}}var zn=U(Ln,Lt(Rn));q({kind:Bt(wn),values:G(zt(W(),on([W(),q({property:W(),on:G(W()),off:G(W())})]))),numbers:G(zt(W(),q({min:G(K()),max:G(K()),step:G(K()),default:G(K())}))),parts:G(zt(W(),W())),states:G(on([W(),q({property:W(),...Fn})]))});var Bn=`open-pencil`;function Vn(e,t,n){let r=U(W(),rn(),n);return{key:e,role:t,decode(e){let t=Pt(r,e);return t.success?t.output:void 0},encode:e=>JSON.stringify(e)}}function Hn(e,t,n){let r=Bt(n);return{key:e,role:t,decode(e){let t=Pt(r,e);return t.success?t.output:void 0},encode:e=>e}}function Un(e,t){return e.pluginId===`open-pencil`&&e.key===t.key}function Wn(e,t){return e?.some(e=>Un(e,t))??!1}function Gn(e,t){return t.decode(e?.find(e=>Un(e,t))?.value)}function Kn(e,t){return(e??[]).flatMap(e=>{if(!Un(e,t))return[];let n=t.decode(e.value);return n===void 0?[]:[n]})}function qn(e,t){return{pluginId:Bn,key:e.key,value:e.encode(t)}}function Jn(e,t){return e.filter(e=>!t.some(t=>Un(e,t)))}function Yn(e,t,n){return Xn(e,t,n===void 0?[]:[n])}function Xn(e,t,n){return[...Jn(e,[t]),...n.map(e=>qn(t,e))]}var Zn=Ht(G(q({r:K(),g:K(),b:K(),a:K()})),void 0),Qn={author:Ht(W(),``),authorColor:Zn,agent:Ht(G(W()),void 0),text:Ht(W(),``),createdAt:Ht(W(),``),deleted:G(Zt())},$n=q({id:W(),...Qn}),er=q({id:W(),pageId:W(),pageName:G(W()),nodeId:G(an(W())),nodeName:G(an(W())),offsetX:G(K()),offsetY:G(K()),x:Ht(K(),0),y:Ht(K(),0),...Qn,updatedAt:Ht(W(),``),resolved:Ht(Zt(),!1),resolvedAt:G(an(W())),replies:Ht(tn($n),[])}),tr=U(tn(Ft()),Lt(e=>e.flatMap(e=>{let t=Pt(er,e);if(!t.success)return[];let n=t.output;return[{...n,updatedAt:n.updatedAt||n.createdAt}]}))),nr=[`png`,`jpg`,`webp`,`svg`,`pdf`,`pptx`,`drawio`];function rr(e){return nr.some(t=>t===e)}var ir={suffix:``,contentsOnly:!0,useAbsoluteBounds:!1,colorProfile:`DOCUMENT`,svgOutlineText:!0,svgIdAttribute:!1,svgSimplifyStroke:!0};function ar({scale:e,format:t,size:n,...r}){let i=rt(r,(e,t)=>e===void 0||e===ir[t]);return n?{scale:e,format:t,size:n,...i}:{scale:e,format:t,...i}}var or=.01,sr=1024;function cr(e){return Math.min(sr,Math.max(or,e))}var lr=[`fast`,`smaller`,`smallest`],ur=`fast`,dr=/^[a-z0-9]+(?:-[a-z0-9]+)*:[a-z0-9]+(?:[-_.][a-z0-9]+)*$/,fr=zt(W(),on([K(),W()])),pr=q({name:U(W(),Yt(dr)),glyph:G(W()),options:G(fr)}),mr=U(tn(Bt([`fill`,`stroke`])),Kt(1)),hr=q({type:U(W(),nn(),Xt(100)),id:G(W()),props:G(zt(W(),Ft())),children:G(tn(Wt(()=>hr)))}),gr=q({components:U(tn(hr),Kt(1)),structureVersion:G(K())}),_r=q({image:U(W(),nn()),preset:gr,frame:G(q({width:U(K(),Qt(),Vt(0)),height:U(K(),Qt(),Vt(0)),preset:U(W(),nn())}))}),vr=q({r:U(K(),Vt(0),qt(1)),g:U(K(),Vt(0),qt(1)),b:U(K(),Vt(0),qt(1)),a:U(K(),Vt(0),qt(1))}),yr=q({id:U(W(),nn()),name:U(W(),Rt(),nn(),Xt(100)),color:vr}),br=U(q({preset:G(W()),states:U(tn(yr),Kt(1))}),en(({states:e})=>new Set(e.map(e=>e.id)).size===e.length,`Status ids must be unique`)),xr=U(W(),nn()),Sr=[`fontFamily`,`fontSize`,`fontStyle`,`fontWeight`,`letterSpacing`,`lineHeight`,`paragraphSpacing`,`paragraphIndent`],Cr=[`add`,`subtract`,`multiply`,`divide`,`negate`,`equal`,`notEqual`,`less`,`lessOrEqual`,`greater`,`greaterOrEqual`,`and`,`or`,`not`,`text`,`truthy`,`if`],wr=[`ALL_SCOPES`,`TEXT_CONTENT`,`CORNER_RADIUS`,`WIDTH_HEIGHT`,`GAP`,`ALL_FILLS`,`FRAME_FILL`,`SHAPE_FILL`,`TEXT_FILL`,`STROKE`,`STROKE_FLOAT`,`EFFECT_FLOAT`,`EFFECT_COLOR`,`OPACITY`,`FONT_STYLE`,`FONT_FAMILY`,`FONT_SIZE`,`LINE_HEIGHT`,`LETTER_SPACING`,`PARAGRAPH_SPACING`,`PARAGRAPH_INDENT`,`FONT_VARIATIONS`,`TRANSFORM`],Tr=[`WEB`,`ANDROID`,`iOS`],Er=[`none`,`px`,`rem`,`%`,`ms`,`s`,`deg`],Dr=/^[A-Za-z_][\w-]*$/;function Or(e){return e.length<=100&&Dr.test(e)}var kr=[`AUTO`,`LTR`,`RTL`],Ar=U(q({x:K(),y:K(),width:K(),height:K()}),en(({x:e,y:t,width:n,height:r})=>Number.isFinite(e+t+n+r)&&n>0&&r>0)),jr=U(Jt(e=>typeof e==`object`&&!!e&&!Array.isArray(e)),Lt(e=>Object.fromEntries(Object.entries(e).filter(e=>typeof e[1]==`string`)))),Mr=tn(U(q({scale:U(K(),Qt()),format:Jt(rr),suffix:G(W()),size:G(q({type:Bt([`WIDTH`,`HEIGHT`]),value:U(K(),Qt())})),contentsOnly:G(Zt()),useAbsoluteBounds:G(Zt()),colorProfile:G(Bt([`DOCUMENT`,`SRGB`,`DISPLAY_P3_V4`])),svgOutlineText:G(Zt()),svgIdAttribute:G(Zt()),svgSimplifyStroke:G(Zt())}),Lt(e=>({...e,scale:cr(e.scale)})))),Nr=U(q({identity:q({libraryId:W(),assetKey:W(),revisionId:W()}),sourceNodeId:G(Ft()),readOnly:G(Ft())}),Lt(({identity:e,sourceNodeId:t,readOnly:n})=>({identity:e,sourceNodeId:typeof t==`string`?t:null,readOnly:n===!0}))),Pr=q({libraryId:W(),revisionId:W(),enabled:G(Ft())}),Fr=U(tn(Ft()),Lt(e=>e.flatMap(e=>{let t=Pt(Pr,e);if(!t.success)return[];let{libraryId:n,revisionId:r,enabled:i}=t.output;return[{libraryId:n,revisionId:r,enabled:i===!0}]}))),Ir=U(W(),Rt(),nn(),Xt(1e3)),Lr=q({unit:G(Bt(Er)),expressions:G(zt(W(),q({css:Ir,resolved:G(U(K(),Qt()))})))}),Rr=q({version:Gt(1),kind:Bt([`fill`,`stroke`]),index:K(),color:q({h:K(),c:K(),l:K(),a:Ht(G(K()),void 0)})}),zr=q({libraryId:W(),revisionId:W(),name:W(),catalogSource:G(W())}),Br={textDirection:Hn(`textDirection`,`format`,kr),layoutDirection:Hn(`layoutDirection`,`format`,kr),nodeType:Hn(`nodeType`,`format`,[`COMPONENT_SET`]),boundVariables:Vn(`boundVariables`,`format`,jr),exportSettings:Vn(`exportSettings`,`format`,Mr),textPathBox:Vn(`textPathBox`,`format`,Ar),librarySource:Vn(`librarySource`,`bookkeeping`,Nr),libraryLayer:Vn(`libraryLayer`,`bookkeeping`,U(W(),nn(),Xt(1024))),documentId:Vn(`documentId`,`bookkeeping`,U(W(),nn(),Xt(64))),enabledLibraries:Vn(`enabledLibraries`,`bookkeeping`,Fr),sourceLibraryPublication:Vn(`sourceLibraryPublication`,`bookkeeping`,zr),comments:Vn(`comments`,`bookkeeping`,tr),statuses:Vn(`statuses`,`bookkeeping`,br),figCompression:Hn(`figCompression`,`bookkeeping`,lr),status:Vn(`status`,`format`,xr),token:Vn(`token`,`format`,Lr),modeConditions:Vn(`modeConditions`,`format`,zt(W(),Ir)),modeAttribute:Vn(`modeAttribute`,`format`,U(W(),Rt(),Xt(100),Yt(Dr))),libraryModes:Vn(`libraryModes`,`format`,zt(W(),W())),okhcl:Vn(`okhcl`,`content`,Rr),behaviour:Vn(`behaviour`,`content`,zn),icon:Vn(`icon`,`content`,pr),iconTint:Vn(`iconTint`,`content`,mr),shader:Vn(`shader`,`content`,_r)};Object.values(Br).filter(e=>e.role!==`content`);function Vr(e,t){return e.y-t.y||e.x-t.x||e.name.localeCompare(t.name)}function Hr(e,t){return e.y<=t.y+t.height&&t.y<=e.y+e.height?e.x<t.x||e.x===t.x&&e.y<t.y:e.y<t.y}function Ur(e,t){let n;for(let r of e.getChildren(t.id))r.type===`COMPONENT`&&(!n||Hr(r,n))&&(n=r);return n}function Wr(e,t,n){return Ur(e,t)?.componentPropertyValues[n.name]||n.defaultValue}function Gr(e,t,n){let r=e.getChildren(t.id).map(e=>e.type===`COMPONENT`?e.componentPropertyValues[n.name]:``);return k(ee([...n.variantOptions??[],...r]))}function Kr(e,t,n){if(n.type!==`VARIANT`)return n;let r={...n,variantOptions:Gr(e,t,n)};return{...r,defaultValue:Wr(e,t,r)}}function qr(e,t){return e.id===t?.nodeId?{...e,rotation:t.angle}:e}function Jr(e,t){return De(qr(e,t),{x:0,y:0})}function Yr(e){return H.multiply(H.translated(e.panX,e.panY),H.scaled(e.zoom,e.zoom))}function Xr(e,t){let n=e=>qr(e,t),r={rootId:e.rootId,getNode(t){let r=e.getNode(t);return r?n(r):void 0}},i=new Map,a=e=>{let t=i.get(e.id);if(t)return t;let a=Je(n(e),r);return i.set(e.id,a),a},o=(e,t)=>H.multiply(Yr(t),a(e));function s(e,t){let n=H.invert(a(e));return n?H.mapPoint(n,t):null}function c(e,t,n){let r=H.invert(o(e,n));return r?H.mapPoint(r,t):null}function l(e){let t=n(e),i=1,a=1;for(;t;)t.flipX&&(i*=-1),t.flipY&&(a*=-1),t=t.parentId?r.getNode(t.parentId):void 0;return{x:i,y:a}}return{node:n,reflections:l,worldMatrix:a,screenMatrix:o,toLocal:s,screenToLocal:c,localMatrix:e=>De(n(e)),toWorld:(e,t)=>H.mapPoint(a(e),t),toScreen:(e,t,n)=>H.mapPoint(o(e,n),t),bounds:e=>Ce(n(e),r),boundsInParent:(e,t)=>Oe([n(e)],t,r),handles:(e,t)=>Te(n(e),r,t),direction(e,t){let n=a(e);return{x:n[0]*t.x+n[1]*t.y,y:n[3]*t.x+n[4]*t.y}},unreflectedWorldMatrix(e){let t=[...a(e)],{x:n,y:r}=l(e),i=H.mapPoint(t,{x:n<0?e.width:0,y:r<0?e.height:0});return t[0]*=n,t[3]*=n,t[1]*=r,t[4]*=r,t[2]=i.x,t[5]=i.y,t},rotationOrigin(e){return H.mapPoint(a(e),Ae(n(e)))},rotationDirection(e){let t=a(e);return t[0]*t[4]-t[1]*t[3]<0?-1:1},rotation(e){let t=a(e);return Math.atan2(t[3],t[0])*180/Math.PI}}}function Zr(e){return e===`GRADIENT_LINEAR`||e===`GRADIENT_RADIAL`||e===`GRADIENT_ANGULAR`||e===`GRADIENT_DIAMOND`}var Qr={m00:1,m01:0,m02:0,m10:0,m11:1,m12:0};function $r(e){return[[e.m00,e.m01,e.m02],[e.m10,e.m11,e.m12]]}function ei(e){return Object.keys(Qr).every(t=>e[t]===Qr[t])}function ti(e){let t=e.m00*e.m11-e.m01*e.m10;if(Math.abs(t)<1e-12)return Qr;let n=e.m11/t,r=-e.m01/t,i=-e.m10/t,a=e.m00/t;return{m00:n,m01:r,m02:-(n*e.m02+r*e.m12),m10:i,m11:a,m12:-(i*e.m02+a*e.m12)}}function ni(e,t){return{x:e.m00*t.x+e.m01*t.y+e.m02,y:e.m10*t.x+e.m11*t.y+e.m12}}function ri(e,t){return ni(ti(e),t)}function ii(e,t,n){return ti({m00:t.x-e.x,m01:n.x,m02:e.x-n.x/2,m10:t.y-e.y,m11:n.y,m12:e.y-n.y/2})}function ai(e,t,n=1,r=1,i=r/n){let a={x:t.x-e.x,y:t.y-e.y};return ii(e,t,{x:-a.y*r*i/n,y:a.x*n*i/r})}function oi(e,t,n){let r={x:2*(t.x-e.x),y:2*(t.y-e.y)},i={x:2*(n.x-e.x),y:2*(n.y-e.y)};return ti({m00:r.x,m01:i.x,m02:e.x-(r.x+i.x)/2,m10:r.y,m11:i.y,m12:e.y-(r.y+i.y)/2})}function si(e,t){let[n,r,i,a,o,s]=H.multiply(H.fromAffine(e),[t.width,0,t.x,0,t.height,t.y,0,0,1]);return{m00:n,m01:r,m02:i,m10:a,m11:o,m12:s}}var ci={sessionID:0xffffffff,localID:0xffffffff};function li(e){return e.sessionID===ci.sessionID&&e.localID===ci.localID}function J(e){return`${e.sessionID}:${e.localID}`}function ui(e){let t=e.match(/^(?:VariableID:|VariableCollectionId:)?(\d+):(\d+)$/);if(t)return{sessionID:Number.parseInt(t[1],10),localID:Number.parseInt(t[2],10)};let[n,r]=e.split(`:`);return{sessionID:Number.parseInt(n,10),localID:Number.parseInt(r,10)}}var di=1e6,fi=1e3,pi=1e3,mi=1e3;function hi(e,t=di){return Number.isFinite(e)?Math.min(t,Math.max(0,e)):0}var gi=1e4,_i=0x7fffffff;function vi(e){return e===null||e===1/0||(e??0)>=0x7fffffff}function yi(e){let t=e.count===void 0?e.numSections:e.count;return vi(t)?_i:t??1}var bi=Object.freeze({r:1,g:0,b:0,a:.1});function xi(e){return e.pattern===`GRID`||e.pattern===`ROWS`||e.pattern===`COLUMNS`?e.pattern:e.axis===`Y`?`ROWS`:`COLUMNS`}function Si(e){return e.alignment??e.type??`STRETCH`}function Ci(e){return e.type!==void 0||e.alignment!==void 0}function wi(e){return{...e.color??bi}}var Ti=xi,Ei=Si;function Di(e,t){let n=yi(t);if(n===0x7fffffff){let n=t.sectionSize??0;if(Ei(t)===`STRETCH`||n<=0)return 0;let r=t.gutterSize??0,i=Ei(t)===`CENTER`?0:t.offset??0;return Math.min(gi,Math.max(0,Math.floor((e-i+r)/(n+r))))}return Number.isFinite(n)?Math.min(gi,Math.max(0,Math.floor(n))):0}function Oi(e,t,n){let r=t.sectionSize??0;if(Ei(t)!==`STRETCH`)return r;let i=t.gutterSize??0;return(e-(t.offset??0)*2-Math.max(0,n-1)*i)/n}function ki(e,t,n,r){let i=t.gutterSize??0,a=t.offset??0,o=r*n+Math.max(0,r-1)*i;return Ei(t)===`CENTER`?(e-o)/2+a:Ei(t)===`MAX`?e-o-a:a}function Ai(e,t){if(t.visible===!1||Ti(t)===`GRID`)return[];let n=Ti(t)===`ROWS`?`y`:`x`,r=n===`x`?e.width:e.height,i=Di(r,t),a=Oi(r,t,i);if(i<=0||a<=0)return[];let o=ki(r,t,a,i),s=a+(t.gutterSize??0);return Array.from({length:i},(e,t)=>{let r=o+t*s;return{axis:n,start:r,end:r+a}})}function ji(e,t){if(t.visible===!1)return[];let n=Ti(t),r=[];if(n===`GRID`){let n=t.sectionSize??0;if(n<=0)return r;for(let i=0,a=t.offset??0;a<=e.width&&i<1e4;i++,a+=n)r.push({axis:`x`,position:a});for(let i=0,a=t.offset??0;a<=e.height&&i<1e4;i++,a+=n)r.push({axis:`y`,position:a});return r}let i=Ai(e,t);for(let e of i)r.push({axis:e.axis,position:e.start},{axis:e.axis,position:e.end});return r}var Mi=`SQUARE.ELLIPSE.DIAMOND.TRIANGLE_UP.TRIANGLE_DOWN.ROUNDED_RECTANGLE.PARALLELOGRAM_RIGHT.PARALLELOGRAM_LEFT.ENG_DATABASE.ENG_QUEUE.ENG_FILE.ENG_FOLDER.TRAPEZOID.PREDEFINED_PROCESS.SHIELD.DOCUMENT_SINGLE.DOCUMENT_MULTIPLE.MANUAL_INPUT.HEXAGON.CHEVRON.PENTAGON.OCTAGON.STAR.PLUS.ARROW_LEFT.ARROW_RIGHT.SUMMING_JUNCTION.OR.SPEECH_BUBBLE.INTERNAL_STORAGE`.split(`.`),Ni=new Set(Mi);function Pi(e){return typeof e==`string`&&Ni.has(e)}function Fi(e){let t={};for(let n of e.split(`,`).map(e=>e.trim())){let e=n.indexOf(`=`);e!==-1&&(t[n.slice(0,e).trim()]=n.slice(e+1).trim())}return t}function Ii(e){return Object.entries(e).map(([e,t])=>`${e}=${t}`).join(`, `)}var Y=Uint8Array,Li=Uint16Array,Ri=Int32Array,zi=new Y([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Bi=new Y([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Vi=new Y([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Hi=function(e,t){for(var n=new Li(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new Ri(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},Ui=Hi(zi,2),Wi=Ui.b,Gi=Ui.r;Wi[28]=258,Gi[258]=28;for(var Ki=Hi(Bi,0),qi=Ki.b,Ji=Ki.r,Yi=new Li(32768),Xi=0;Xi<32768;++Xi){var Zi=(Xi&43690)>>1|(Xi&21845)<<1;Zi=(Zi&52428)>>2|(Zi&13107)<<2,Zi=(Zi&61680)>>4|(Zi&3855)<<4,Yi[Xi]=((Zi&65280)>>8|(Zi&255)<<8)>>1}for(var Qi=(function(e,t,n){for(var r=e.length,i=0,a=new Li(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new Li(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new Li(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[Yi[d]>>c]=l}else for(s=new Li(r),i=0;i<r;++i)e[i]&&(s[i]=Yi[o[e[i]-1]++]>>15-e[i]);return s}),$i=new Y(288),Xi=0;Xi<144;++Xi)$i[Xi]=8;for(var Xi=144;Xi<256;++Xi)$i[Xi]=9;for(var Xi=256;Xi<280;++Xi)$i[Xi]=7;for(var Xi=280;Xi<288;++Xi)$i[Xi]=8;for(var ea=new Y(32),Xi=0;Xi<32;++Xi)ea[Xi]=5;var ta=Qi($i,9,0),na=Qi($i,9,1),ra=Qi(ea,5,0),ia=Qi(ea,5,1),aa=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},oa=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},sa=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},ca=function(e){return(e+7)/8|0},la=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new Y(e.subarray(t,n))},ua=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],X=function(e,t,n){var r=Error(t||ua[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,X),!n)throw r;return r},da=function(e,t,n,r){var i=e.length,a=r?r.length:0;if(!i||t.f&&!t.l)return n||new Y(0);var o=!n,s=o||t.i!=2,c=t.i;o&&(n=new Y(i*3));var l=function(e){var t=n.length;if(e>t){var r=new Y(Math.max(t*2,e));r.set(n),n=r}},u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n,_=i*8;do{if(!p){u=oa(e,d,1);var v=oa(e,d+1,3);if(d+=3,!v){var y=ca(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&X(0);break}s&&l(f+b),n.set(e.subarray(y,x),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=na,m=ia,h=9,g=5;else if(v==2){var S=oa(e,d,31)+257,C=oa(e,d+10,15)+4,w=S+oa(e,d+5,31)+1;d+=14;for(var T=new Y(w),E=new Y(19),D=0;D<C;++D)E[Vi[D]]=oa(e,d+D*3,7);d+=C*3;for(var O=aa(E),ee=(1<<O)-1,te=Qi(E,O,1),D=0;D<w;){var k=te[oa(e,d,ee)];d+=k&15;var y=k>>4;if(y<16)T[D++]=y;else{var A=0,j=0;for(y==16?(j=3+oa(e,d,3),d+=2,A=T[D-1]):y==17?(j=3+oa(e,d,7),d+=3):y==18&&(j=11+oa(e,d,127),d+=7);j--;)T[D++]=A}}var M=T.subarray(0,S),N=T.subarray(S);h=aa(M),g=aa(N),p=Qi(M,h,1),m=Qi(N,g,1)}else X(1);if(d>_){c&&X(0);break}}s&&l(f+131072);for(var P=(1<<h)-1,F=(1<<g)-1,I=d;;I=d){var A=p[sa(e,d)&P],L=A>>4;if(d+=A&15,d>_){c&&X(0);break}if(A||X(2),L<256)n[f++]=L;else if(L==256){I=d,p=null;break}else{var ne=L-254;if(L>264){var D=L-257,R=zi[D];ne=oa(e,d,(1<<R)-1)+Wi[D],d+=R}var z=m[sa(e,d)&F],B=z>>4;z||X(3),d+=z&15;var N=qi[B];if(B>3){var R=Bi[B];N+=sa(e,d)&(1<<R)-1,d+=R}if(d>_){c&&X(0);break}s&&l(f+131072);var re=f+ne;if(f<N){var ie=a-N,ae=Math.min(N,re);for(ie+f<0&&X(3);f<ae;++f)n[f]=r[ie+f]}for(;f<re;++f)n[f]=n[f-N]}}t.l=p,t.p=I,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u);return f!=n.length&&o?la(n,0,f):n.subarray(0,f)},fa=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},pa=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},ma=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(!i)return{t:xa,l:0};if(i==1){var o=new Y(n[0].s+1);return o[n[0].s]=1,{t:o,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var s=n[0],c=n[1],l=0,u=1,d=2;for(n[0]={s:-1,f:s.f+c.f,l:s,r:c};u!=i-1;)s=n[n[l].f<n[d].f?l++:d++],c=n[l!=u&&n[l].f<n[d].f?l++:d++],n[u++]={s:-1,f:s.f+c.f,l:s,r:c};for(var f=a[0].s,r=1;r<i;++r)a[r].s>f&&(f=a[r].s);var p=new Li(f+1),m=ha(n[u-1],p,0);if(m>t){var r=0,h=0,g=m-t,_=1<<g;for(a.sort(function(e,t){return p[t.s]-p[e.s]||e.f-t.f});r<i;++r){var v=a[r].s;if(p[v]>t)h+=_-(1<<m-p[v]),p[v]=t;else break}for(h>>=g;h>0;){var y=a[r].s;p[y]<t?h-=1<<t-p[y]++-1:++r}for(;r>=0&&h;--r){var b=a[r].s;p[b]==t&&(--p[b],++h)}m=t}return{t:new Y(p),l:m}},ha=function(e,t,n){return e.s==-1?Math.max(ha(e.l,t,n+1),ha(e.r,t,n+1)):t[e.s]=n},ga=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new Li(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},_a=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},va=function(e,t,n){var r=n.length,i=ca(t+2);e[i]=r&255,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},ya=function(e,t,n,r,i,a,o,s,c,l,u){fa(t,u++,n),++i[256];for(var d=ma(i,15),f=d.t,p=d.l,m=ma(a,15),h=m.t,g=m.l,_=ga(f),v=_.c,y=_.n,b=ga(h),x=b.c,S=b.n,C=new Li(19),w=0;w<v.length;++w)++C[v[w]&31];for(var w=0;w<x.length;++w)++C[x[w]&31];for(var T=ma(C,7),E=T.t,D=T.l,O=19;O>4&&!E[Vi[O-1]];--O);var ee=l+5<<3,te=_a(i,$i)+_a(a,ea)+o,k=_a(i,f)+_a(a,h)+o+14+3*O+_a(C,E)+2*C[16]+3*C[17]+7*C[18];if(c>=0&&ee<=te&&ee<=k)return va(t,u,e.subarray(c,c+l));var A,j,M,N;if(fa(t,u,1+(k<te)),u+=2,k<te){A=Qi(f,p,0),j=f,M=Qi(h,g,0),N=h;var P=Qi(E,D,0);fa(t,u,y-257),fa(t,u+5,S-1),fa(t,u+10,O-4),u+=14;for(var w=0;w<O;++w)fa(t,u+3*w,E[Vi[w]]);u+=3*O;for(var F=[v,x],I=0;I<2;++I)for(var L=F[I],w=0;w<L.length;++w){var ne=L[w]&31;fa(t,u,P[ne]),u+=E[ne],ne>15&&(fa(t,u,L[w]>>5&127),u+=L[w]>>12)}}else A=ta,j=$i,M=ra,N=ea;for(var w=0;w<s;++w){var R=r[w];if(R>255){var ne=R>>18&31;pa(t,u,A[ne+257]),u+=j[ne+257],ne>7&&(fa(t,u,R>>23&31),u+=zi[ne]);var z=R&31;pa(t,u,M[z]),u+=N[z],z>3&&(pa(t,u,R>>5&8191),u+=Bi[z])}else pa(t,u,A[R]),u+=j[R]}return pa(t,u,A[256]),u+j[256]},ba=new Ri([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),xa=new Y(0),Sa=function(e,t,n,r,i,a){var o=a.z||e.length,s=new Y(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7;if(t){u&&(c[0]=a.r>>3);for(var d=ba[t-1],f=d>>13,p=d&8191,m=(1<<n)-1,h=a.p||new Li(32768),g=a.h||new Li(m+1),_=Math.ceil(n/3),v=2*_,y=function(t){return(e[t]^e[t+1]<<_^e[t+2]<<v)&m},b=new Ri(25e3),x=new Li(288),S=new Li(32),C=0,w=0,T=a.i||0,E=0,D=a.w||0,O=0;T+2<o;++T){var ee=y(T),te=T&32767,k=g[ee];if(h[te]=k,g[ee]=te,D<=T){var A=o-T;if((C>7e3||E>24576)&&(A>423||!l)){u=ya(e,c,0,b,x,S,w,E,O,T-O,u),E=C=w=0,O=T;for(var j=0;j<286;++j)x[j]=0;for(var j=0;j<30;++j)S[j]=0}var M=2,N=0,P=p,F=te-k&32767;if(A>2&&ee==y(T-F))for(var I=Math.min(f,A)-1,L=Math.min(32767,T),ne=Math.min(258,A);F<=L&&--P&&te!=k;){if(e[T+M]==e[T+M-F]){for(var R=0;R<ne&&e[T+R]==e[T+R-F];++R);if(R>M){if(M=R,N=F,R>I)break;for(var z=Math.min(F,R-2),B=0,j=0;j<z;++j){var re=T-F+j&32767,ie=re-h[re]&32767;ie>B&&(B=ie,k=re)}}}te=k,k=h[te],F+=te-k&32767}if(N){b[E++]=268435456|Gi[M]<<18|Ji[N];var ae=Gi[M]&31,oe=Ji[N]&31;w+=zi[ae]+Bi[oe],++x[257+ae],++S[oe],D=T+M,++C}else b[E++]=e[T],++x[e[T]]}}for(T=Math.max(T,D);T<o;++T)b[E++]=e[T],++x[e[T]];u=ya(e,c,l,b,x,S,w,E,O,T-O,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=g,a.p=h,a.i=T,a.w=D)}else{for(var T=a.w||0;T<o+l;T+=65535){var se=T+65535;se>=o&&(c[u/8|0]=l,se=o),u=va(c,u+1,e.subarray(T,se))}a.i=o}return la(s,0,r+ca(u)+i)},Ca=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),wa=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=Ca[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},Ta=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new Y(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return Sa(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},Ea=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},Da=function(e,t){return e[t]|e[t+1]<<8},Oa=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},ka=function(e,t){return Oa(e,t)+Oa(e,t+4)*4294967296},Aa=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},ja=function(){function e(e,t){if(typeof e==`function`&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new Y(98304),this.o.dictionary){var n=this.o.dictionary.subarray(-32768);this.b.set(n,32768-n.length),this.s.i=32768-n.length}}return e.prototype.p=function(e,t){this.ondata(Ta(e,this.o,0,0,this.s),t)},e.prototype.push=function(e,t){this.ondata||X(5),this.s.l&&X(4);var n=e.length+this.s.z;if(n>this.b.length){if(n>2*this.b.length-32768){var r=new Y(n&-32768);r.set(this.b.subarray(0,this.s.z)),this.b=r}var i=this.b.length-this.s.z;this.b.set(e.subarray(0,i),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(i),32768),this.s.z=e.length-i+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2),t&&(this.s=this.o={},this.b=xa)},e.prototype.flush=function(e){if(this.ondata||X(5),this.s.l&&X(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,e){var t=new Y(6);t[0]=this.s.r>>3;var n=va(t,this.s.r,xa);this.s.r=0,this.ondata(t.subarray(0,n>>3),!1)}},e}();function Ma(e,t){return Ta(e,t||{},0,0)}function Na(e,t){return da(e,{i:2},t&&t.out,t&&t.dictionary)}var Pa=typeof TextEncoder<`u`&&new TextEncoder,Fa=typeof TextDecoder<`u`&&new TextDecoder;try{Fa.decode(xa,{stream:!0})}catch{}var Ia=function(e){for(var t=``,n=0;;){var r=e[n++],i=(r>127)+(r>223)+(r>239);if(n+i>e.length)return{s:t,r:la(e,n-1)};i?i==3?(r=((r&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|r>>10,56320|r&1023)):i&1?t+=String.fromCharCode((r&31)<<6|e[n++]&63):t+=String.fromCharCode((r&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(r)}};function La(e,t){if(t){for(var n=new Y(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(Pa)return Pa.encode(e);for(var i=e.length,a=new Y(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new Y(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+(l&0xffc00)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return la(a,0,o)}function Ra(e,t){if(t){for(var n=``,r=0;r<e.length;r+=16384)n+=String.fromCharCode.apply(null,e.subarray(r,r+16384));return n}if(Fa)return Fa.decode(e);var i=Ia(e),a=i.s,n=i.r;return n.length&&X(8),a}var za=function(e){return e==1?3:e<6?2:+(e==9)},Ba=function(e,t){return t+30+Da(e,t+26)+Da(e,t+28)},Va=function(e,t,n){var r=Da(e,t+28),i=Da(e,t+30),a=Ra(e.subarray(t+46,t+46+r),!(Da(e,t+8)&2048)),o=t+46+r,s=Ha(e,o,i,n,Oa(e,t+20),Oa(e,t+24),Oa(e,t+42)),c=s[0],l=s[1],u=s[2];return[Da(e,t+10),c,l,a,o+i+Da(e,t+32),u]},Ha=function(e,t,n,r,i,a,o){var s=i==0xffffffff,c=a==0xffffffff,l=o==0xffffffff,u=t+n,d=s+c+l;if(r&&d){for(;t+4<u;t+=4+Da(e,t+2))if(Da(e,t)==1)return[s?ka(e,t+4+8*c):i,c?ka(e,t+4):a,l?ka(e,t+4+8*(c+s)):o,1];r<2&&X(13)}return[i,a,o,0]},Ua=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;r>65535&&X(9),t+=r+4}return t},Wa=function(e,t,n,r,i,a,o,s){var c=r.length,l=n.extra,u=s&&s.length,d=Ua(l);Aa(e,t,o==null?67324752:33639248),t+=4,o!=null&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression&255,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&X(10),Aa(e,t,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,a!=-1&&(Aa(e,t,n.crc),Aa(e,t+4,a<0?-a-2:a),Aa(e,t+8,n.size)),Aa(e,t+12,c),Aa(e,t+14,d),t+=16,o!=null&&(Aa(e,t,u),Aa(e,t+6,n.attrs),Aa(e,t+10,o),t+=14),e.set(r,t),t+=c,d)for(var m in l){var h=l[m],g=h.length;Aa(e,t,+m),Aa(e,t+2,g),e.set(h,t+4),t+=4+g}return u&&(e.set(s,t),t+=u),t},Ga=function(e,t,n,r,i){Aa(e,t,0x6054b50),Aa(e,t+8,n),Aa(e,t+10,n),Aa(e,t+12,r),Aa(e,t+16,i)},Ka=function(){function e(e){this.filename=e,this.c=wa(),this.size=0,this.compression=0}return e.prototype.process=function(e,t){this.ondata(null,e,t)},e.prototype.push=function(e,t){this.ondata||X(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},e}(),qa=function(){function e(e,t){var n=this;t||={},Ka.call(this,e),this.d=new ja(t,function(e,t){n.ondata(null,e,t)}),this.compression=8,this.flag=za(t.level)}return e.prototype.process=function(e,t){try{this.d.push(e,t)}catch(e){this.ondata(e,null,t)}},e.prototype.push=function(e,t){Ka.prototype.push.call(this,e,t)},e}(),Ja=function(){function e(e){this.ondata=e,this.u=[],this.d=1}return e.prototype.add=function(e){var t=this;if(this.ondata||X(5),this.d&2)this.ondata(X(4+(this.d&1)*8,0,1),null,!1);else{var n=La(e.filename),r=n.length,i=e.comment,a=i&&La(i),o=r!=e.filename.length||a&&i.length!=a.length,s=r+Ua(e.extra)+30;r>65535&&this.ondata(X(11,0,1),null,!1);var c=new Y(s);Wa(c,0,e,n,o,-1);var l=[c],u=function(){for(var e=0,n=l;e<n.length;e++){var r=n[e];t.ondata(null,r,!1)}l=[]},d=this.d;this.d=0;var f=this.u.length,p=Ea(e,{f:n,u:o,o:a,t:function(){e.terminate&&e.terminate()},r:function(){if(u(),d){var e=t.u[f+1];e?e.r():t.d=1}d=1}}),m=0;e.ondata=function(n,r,i){if(n)t.ondata(n,r,i),t.terminate();else if(m+=r.length,l.push(r),i){var a=new Y(16);Aa(a,0,0x8074b50),Aa(a,4,e.crc),Aa(a,8,m),Aa(a,12,e.size),l.push(a),p.c=m,p.b=s+m+16,p.crc=e.crc,p.size=e.size,d&&p.r(),d=1}else d&&u()},this.u.push(p)}},e.prototype.end=function(){var e=this;this.d&2?this.ondata(X(4+(this.d&1)*8,0,1),null,!0):(this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3)},e.prototype.e=function(){for(var e=0,t=0,n=0,r=0,i=this.u;r<i.length;r++){var a=i[r];n+=46+a.f.length+Ua(a.extra)+(a.o?a.o.length:0)}for(var o=new Y(n+22),s=0,c=this.u;s<c.length;s++){var a=c[s];Wa(o,e,a,a.f,a.u,-a.c-2,t,a.o),e+=46+a.f.length+Ua(a.extra)+(a.o?a.o.length:0),t+=a.b}Ga(o,e,this.u.length,n,t),this.ondata(null,o,!0),this.d=2},e.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++)t[e].t();this.d=2},e}();function Ya(e,t){for(var n={},r=e.length-22;Oa(e,r)!=0x6054b50;--r)(!r||e.length-r>65558)&&X(13);var i=Da(e,r+8);if(!i)return{};var a=Oa(e,r+16),o=Oa(e,r-20)==0x7064b50;if(o){var s=Oa(e,r-12);o=Oa(e,s)==0x6064b50,o&&(i=Oa(e,s+32),a=Oa(e,s+48))}for(var c=t&&t.filter,l=0;l<i;++l){var u=Va(e,a,o),d=u[0],f=u[1],p=u[2],m=u[3],h=u[4],g=Ba(e,u[5]);a=h,(!c||c({name:m,size:f,originalSize:p,compression:d}))&&(d?d==8?n[m]=Na(e.subarray(g,g+f),{out:new Y(p)}):X(14,`unknown compression type `+d):n[m]=la(e,g,g+f))}return n}var Xa=new Int32Array(1),Za=new Float32Array(Xa.buffer),Qa=new TextDecoder,$a=class{_data;_index;length;constructor(e){if(e&&!(e instanceof Uint8Array))throw Error(`Must initialize a ByteBuffer with a Uint8Array`);this._data=e||new Uint8Array(256),this._index=0,this.length=e?e.length:0}get offset(){return this._index}set offset(e){this._index=e}get bytes(){return this._data}toUint8Array(){return this._data.subarray(0,this.length)}readByte(){return this._data[this._index++]}readByteArray(){let e=this.readVarUint(),t=this._index;return this._index=t+e,this._data.slice(t,t+e)}skipByteArray(){let e=this.readVarUint();this._index+=e}readVarFloat(){let e=this._index,t=this._data,n=t[e];if(n===0)return this._index=e+1,0;let r=n|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24;return this._index=e+4,r=r<<23|r>>>9,Xa[0]=r,Za[0]}readVarUint(){let e=this._data,t=this._index,n=e[t++],r=n&127;return n<128||(n=e[t++],r|=(n&127)<<7,n<128)||(n=e[t++],r|=(n&127)<<14,n<128)||(n=e[t++],r|=(n&127)<<21,n<128)?(this._index=t,r):(n=e[t++],r|=(n&127)<<28,this._index=t,r>>>0)}readVarInt(){let e=this.readVarUint()|0;return e&1?~(e>>>1):e>>>1}readVarUint64(){let e=BigInt(0),t=BigInt(0),n=BigInt(7),r=this.readByte();for(;r&128&&t<56;)e|=BigInt(r&127)<<t,t+=n,r=this.readByte();return e|=BigInt(r)<<t,e}readVarInt64(){let e=this.readVarUint64(),t=BigInt(1),n=e&t;return e>>=t,n?~e:e}readString(){let e=this._index,t=this.findStringTerminator(e);return this._index=t+1,Qa.decode(this._data.subarray(e,t))}skipString(){this._index=this.findStringTerminator(this._index)+1}findStringTerminator(e){let t=this._data,n=e;for(;n<t.length&&t[n]!==0;)n++;if(n>=t.length)throw Error(`Unterminated string in Kiwi message`);return n}_growBy(e){if(this.length+e>this._data.length){let t=new Uint8Array(this.length+e<<1);t.set(this._data),this._data=t}this.length+=e}writeByte(e){let t=this.length;this._growBy(1),this._data[t]=e}writeByteArray(e){if(!(e instanceof Uint8Array)&&!Array.isArray(e))throw TypeError(`Expected byte array`);this.writeVarUint(e.length);let t=this.length;this._growBy(e.length),this._data.set(e,t)}writeVarFloat(e){let t=this.length;Za[0]=e;let n=Xa[0];if(n=n>>>23|n<<9,!(n&255)){this.writeByte(0);return}this._growBy(4);let r=this._data;r[t]=n,r[t+1]=n>>8,r[t+2]=n>>16,r[t+3]=n>>24}writeVarUint(e){if(e<0||e>0xffffffff)throw Error(`Outside uint range: `+e);do{let t=e&127;e>>>=7,this.writeByte(e?t|128:t)}while(e)}writeVarInt(e){if(e<-0x80000000||e>0x7fffffff)throw Error(`Outside int range: `+e);this.writeVarUint((e<<1^e>>31)>>>0)}writeVarUint64(e){if(typeof e==`string`)e=BigInt(e);else if(typeof e!=`bigint`)throw Error(`Expected bigint but got ${typeof e}: ${String(e)}`);if(e<0||e>BigInt(`0xFFFFFFFFFFFFFFFF`))throw Error(`Outside uint64 range: `+e);let t=BigInt(127),n=BigInt(7);for(let r=0;e>t&&r<8;r++)this.writeByte(Number(e&t)|128),e>>=n;this.writeByte(Number(e))}writeVarInt64(e){if(typeof e==`string`)e=BigInt(e);else if(typeof e!=`bigint`)throw Error(`Expected bigint but got ${typeof e}: ${String(e)}`);if(e<-BigInt(`0x8000000000000000`)||e>BigInt(`0x7FFFFFFFFFFFFFFF`))throw Error(`Outside int64 range: `+e);let t=BigInt(1);this.writeVarUint64(e<0?~(e<<t):e<<t)}writeString(e){let t;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);if(n+1===e.length||r<55296||r>=56320)t=r;else{let i=e.charCodeAt(++n);t=(r<<10)+i+-56613888}if(t===0)throw Error(`Cannot encode a string containing the null character`);t<128?this.writeByte(t):(t<2048?this.writeByte(t>>6&31|192):(t<65536?this.writeByte(t>>12&15|224):(this.writeByte(t>>18&7|240),this.writeByte(t>>12&63|128)),this.writeByte(t>>6&63|128)),this.writeByte(t&63|128))}this.writeByte(0)}};function eo(e){return JSON.stringify(e)}function to(e,t,n){var r=Error(e);throw r.line=t,r.column=n,r}var Z={BOOL:0,BYTE:1,INT:2,UINT:3,FLOAT:4,STRING:5,INT64:6,UINT64:7,ENUM:8,STRUCT:9,MESSAGE:10},no=new Map([[`bool`,Z.BOOL],[`byte`,Z.BYTE],[`int`,Z.INT],[`uint`,Z.UINT],[`float`,Z.FLOAT],[`string`,Z.STRING],[`int64`,Z.INT64],[`uint64`,Z.UINT64]]),ro={ENUM:Z.ENUM,STRUCT:Z.STRUCT,MESSAGE:Z.MESSAGE},io=Symbol(`header bytes`),ao=Symbol(`header start`),oo=Symbol(`header whole decoder`);function so(e){let t=Reflect.get(e,io),n=Reflect.get(e,ao),r=Reflect.get(e,oo);if(!(t instanceof Uint8Array)||typeof n!=`number`||typeof r!=`function`)return;let i=new $a(t);return i.offset=n,r(i)}function co(e,t,n){Reflect.defineProperty(e,t,{value:n,enumerable:!1})}function lo(){throw Error(`Attempted to parse invalid message`)}function uo(e,t){let n=new Map;for(let t of e.definitions)n.set(t.name,t);let r=new Map,i=e.definitions.map(e=>{let n=[],i=[],a=[],o=new Map;if(e.kind===`ENUM`)for(let t of e.fields)a[t.value]=t.name,o.set(t.name,t.value);let s=t?.[e.name],c={name:e.name,kind:e.kind,fields:n,byId:i,names:a,values:o,header:e.kind===`MESSAGE`&&s!==void 0};return r.set(e.name,c),c});return e.definitions.forEach((e,a)=>{if(e.kind===`ENUM`)return;let o=i[a],s=o.fields,c=o.byId,l=t?.[e.name];for(let t of e.fields){let e=fo(t,l,n,r);s.push(e),c[t.value]=e}}),i}function fo(e,t,n,r){let i=e.type;i===null&&to(`Invalid type null for field `+eo(e.name),e.line,e.column);let a=no.get(i),o=a===void 0?n.get(i):void 0;return a===void 0&&!o&&to(`Invalid type `+eo(i)+` for field `+eo(e.name),e.line,e.column),{name:e.name,id:e.value,isArray:e.isArray,isDeprecated:e.isDeprecated,type:a??ro[o.kind],definition:o?r.get(o.name)??null:null,kept:t===void 0||t.includes(e.name)}}function po(e,t){let n=uo(e,t),r=new Map(n.map(e=>[e.name,e])),i=0,a=new WeakMap,o=e=>{let t=r.get(e);return t||to(`Invalid type `+eo(e),0,0),t},s=(e,t)=>{switch(e.type){case Z.BOOL:return!!t.readByte();case Z.BYTE:return t.readByte();case Z.INT:return t.readVarInt();case Z.UINT:return t.readVarUint();case Z.FLOAT:return t.readVarFloat();case Z.STRING:return t.readString();case Z.INT64:return t.readVarInt64();case Z.UINT64:return t.readVarUint64();case Z.ENUM:return e.definition.names[t.readVarUint()];default:return f(e.definition,t)}},c=(e,t)=>{if(!e.isArray)return s(e,t);if(e.type===Z.BYTE)return t.readByteArray();let n=t.readVarUint(),r=Array.from({length:n});for(let i=0;i<n;i++)r[i]=s(e,t);return r},l=(e,t)=>{switch(e.type){case Z.BOOL:case Z.BYTE:t.readByte();return;case Z.INT:case Z.UINT:case Z.ENUM:t.readVarUint();return;case Z.FLOAT:t.readVarFloat();return;case Z.STRING:t.skipString();return;case Z.INT64:case Z.UINT64:t.readVarUint64();return;case Z.STRUCT:for(let n of e.definition.fields)u(n,t);return;default:{let n=e.definition.byId;for(let e=t.readVarUint();e!==0;e=t.readVarUint())u(n[e]??lo(),t)}}},u=(e,t)=>{if(!e.isArray)l(e,t);else if(e.type===Z.BYTE)t.skipByteArray();else for(let n=t.readVarUint();n>0;n--)l(e,t)},d=(e,t,n)=>{e.isDeprecated?u(e,t):n[e.name]=c(e,t)},f=(e,t)=>{let n={};if(e.kind===`STRUCT`){for(let r of e.fields)d(r,t,n);return n}let r=e.header&&i===0;r&&(co(n,io,t.bytes),co(n,ao,t.offset),co(n,oo,p(e)));let a=e.byId;for(let e=t.readVarUint();e!==0;e=t.readVarUint()){let i=a[e]??lo();r&&!i.kept?u(i,t):d(i,t,n)}return n},p=e=>{let t=a.get(e);return t||(t=t=>{i++;try{return f(e,t)}finally{i--}},a.set(e,t)),t},m=(e,t,n)=>{switch(e.type){case Z.BOOL:case Z.BYTE:n.writeByte(t);return;case Z.INT:n.writeVarInt(t);return;case Z.UINT:n.writeVarUint(t);return;case Z.FLOAT:n.writeVarFloat(t);return;case Z.STRING:n.writeString(t);return;case Z.INT64:n.writeVarInt64(t);return;case Z.UINT64:n.writeVarUint64(t);return;case Z.ENUM:{let r=e.definition,i=r.values.get(t);if(i===void 0)throw Error(`Invalid value `+JSON.stringify(t)+` for enum `+eo(r.name));n.writeVarUint(i);return}default:g(e.definition,t,n)}},h=(e,t,n)=>{if(!e.isArray){m(e,t,n);return}if(e.type===Z.BYTE){n.writeByteArray(t);return}let r=t;n.writeVarUint(r.length);for(let t of r)m(e,t,n)},g=(e,t,n)=>{let r=e.kind===`MESSAGE`;for(let i of e.fields){if(i.isDeprecated)continue;let e=t[i.name];if(e!=null)r&&n.writeVarUint(i.id),h(i,e,n);else if(!r)throw Error(`Missing required field `+eo(i.name))}r&&n.writeVarUint(0)};return{definitions:n,definition:o,read:c,skip:u,write:h,decode:f,encode:g}}function mo(e,t){let n=po(e,t),r={ByteBuffer:$a,schema:n};for(let e of n.definitions)if(e.kind===`ENUM`){let t={};for(let[n,r]of e.values)t[n]=r,t[r]=n;r[e.name]=t}else r[`decode`+e.name]=t=>n.decode(e,t instanceof r.ByteBuffer?t:new r.ByteBuffer(t)),r[`encode`+e.name]=(t,i)=>{let a=i??new r.ByteBuffer;return n.encode(e,t,a),i?void 0:a.toUint8Array()};return r}var ho=[`bool`,`byte`,`int`,`uint`,`float`,`string`,`int64`,`uint64`],go=[`ENUM`,`STRUCT`,`MESSAGE`];function _o(e){let t=e instanceof $a?e:new $a(e),n=t.readVarUint(),r=[];for(let e=0;e<n;e++){let e=t.readString(),n=t.readByte(),i=t.readVarUint(),a=[];for(let e=0;e<i;e++){let e=t.readString(),r=t.readVarInt(),i=!!(t.readByte()&1),o=t.readVarUint();a.push({name:e,line:0,column:0,type:go[n]===`ENUM`?null:r,isArray:i,isDeprecated:!1,value:o})}r.push({name:e,line:0,column:0,kind:go[n],fields:a})}for(let e=0;e<n;e++){let t=r[e].fields;for(let e=0;e<t.length;e++){let n=t[e],i=n.type;if(i!==null&&i<0){if(~i>=ho.length)throw Error(`Invalid type `+i);n.type=ho[~i]}else{if(i!==null&&i>=r.length)throw Error(`Invalid type `+i);n.type=i===null?null:r[i].name}}}return{package:null,definitions:r}}function vo(e){let t=new $a,n=e.definitions,r={};t.writeVarUint(n.length);for(let e=0;e<n.length;e++)r[n[e].name]=e;for(let e=0;e<n.length;e++){let i=n[e];t.writeString(i.name),t.writeByte(go.indexOf(i.kind)),t.writeVarUint(i.fields.length);for(let e=0;e<i.fields.length;e++){let n=i.fields[e],a=ho.indexOf(n.type);t.writeString(n.name),t.writeVarInt(a===-1?r[n.type]:~a),t.writeByte(+!!n.isArray),t.writeVarUint(n.value)}}return t.toUint8Array()}var yo=[`bool`,`byte`,`float`,`int`,`int64`,`string`,`uint`,`uint64`],bo=[`ByteBuffer`,`package`],xo=/((?:-|\b)\d+\b|[=;{}]|\[\]|\[deprecated\]|\b[A-Za-z_][A-Za-z0-9_]*\b|\/\/.*|\s+)/g,So=/^[A-Za-z_][A-Za-z0-9_]*$/,Co=/^\/\/.*|\s+$/,wo=/^=$/,To=/^$/,Eo=/^;$/,Do=/^-?\d+$/,Oo=/^\{$/,ko=/^\}$/,Ao=/^\[\]$/,jo=/^enum$/,Mo=/^struct$/,No=/^message$/,Po=/^package$/,Fo=/^\[deprecated\]$/;function Io(e){let t=e.split(xo),n=[],r=0,i=0;for(let e=0;e<t.length;e++){let a=t[e];e&1?Co.test(a)||n.push({text:a,line:i+1,column:r+1}):a!==``&&to(`Syntax error `+eo(a),i+1,r+1);let o=a.split(`
`);o.length>1&&(r=0),i+=o.length-1,r+=o[o.length-1].length}return n.push({text:``,line:i,column:r}),n}function Lo(e){function t(){return e[s]}function n(e){return e.test(t().text)?(s++,!0):!1}function r(e,r){if(!n(e)){let e=t();to(`Expected `+r+` but found `+eo(e.text),e.line,e.column)}}function i(){let e=t();to(`Unexpected token `+eo(e.text),e.line,e.column)}let a=[],o=null,s=0;for(n(Po)&&(o=t().text,r(So,`identifier`),r(Eo,`";"`));s<e.length&&!n(To);){let e=[],o;n(jo)?o=`ENUM`:n(Mo)?o=`STRUCT`:n(No)?o=`MESSAGE`:i();let s=t();for(r(So,`identifier`),r(Oo,`"{"`);!n(ko);){let i=null,a=!1,s=!1;o!==`ENUM`&&(i=t().text,r(So,`identifier`),a=n(Ao));let c=t();r(So,`identifier`);let l=null;o!==`STRUCT`&&(r(wo,`"="`),l=t(),r(Do,`integer`),(l.text|0)+``!==l.text&&to(`Invalid integer `+eo(l.text),l.line,l.column));let u=t();n(Fo)&&(o!==`MESSAGE`&&to(`Cannot deprecate this field`,u.line,u.column),s=!0),r(Eo,`";"`),e.push({name:c.text,line:c.line,column:c.column,type:i,isArray:a,isDeprecated:s,value:l===null?e.length+1:l.text|0})}a.push({name:s.text,line:s.line,column:s.column,kind:o,fields:e})}return{package:o,definitions:a}}function Ro(e){let t=yo.slice(),n={};for(let r=0;r<e.definitions.length;r++){let i=e.definitions[r];t.includes(i.name)&&to(`The type `+eo(i.name)+` is defined twice`,i.line,i.column),bo.includes(i.name)&&to(`The type name `+eo(i.name)+` is reserved`,i.line,i.column),t.push(i.name),n[i.name]=i}for(let n=0;n<e.definitions.length;n++){let r=e.definitions[n],i=r.fields;if(r.kind===`ENUM`||i.length===0)continue;for(let e=0;e<i.length;e++){let n=i[e];t.includes(n.type)||to(`The type `+eo(n.type)+` is not defined for field `+eo(n.name),n.line,n.column)}let a=[];for(let e=0;e<i.length;e++){let t=i[e];a.includes(t.value)&&to(`The id for field `+eo(t.name)+` is used twice`,t.line,t.column),t.value<=0&&to(`The id for field `+eo(t.name)+` must be positive`,t.line,t.column),a.push(t.value)}}let r={},i=e=>{let t=n[e];if(t&&t.kind===`STRUCT`&&(r[e]===1&&to(`Recursive nesting of `+eo(e)+` is not allowed`,t.line,t.column),r[e]!==2&&t)){r[e]=1;let n=t.fields;for(let e=0;e<n.length;e++){let t=n[e];t.isArray||i(t.type)}r[e]=2}return!0};for(let t=0;t<e.definitions.length;t++)i(e.definitions[t].name)}function zo(e){let t=Lo(Io(e));return Ro(t),t}function Bo(e){for(let t of e.definitions)Vo(t),t.kind===`ENUM`&&Ho(t)}function Vo(e){let t=new Set;for(let n of e.fields)t.has(n.name)&&to(`The field ${eo(n.name)} is defined twice in ${eo(e.name)}`,n.line,n.column),t.add(n.name)}function Ho(e){let t=new Set;for(let n of e.fields)t.has(n.value)&&to(`The enum value ${n.value} is used twice in ${eo(e.name)}`,n.line,n.column),t.add(n.value)}var Uo=zo(`enum MessageType {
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
`);Bo(Uo),new Uint8Array([40,181,47,253]);function Wo(e){return e.length>=4&&e[0]===40&&e[1]===181&&e[2]===47&&e[3]===253}var Go={design:`fig-kiwi`,board:`fig-jam.`};function Ko(e){let t=new TextDecoder().decode(e.slice(0,8));return t===Go.design?`design`:t===Go.board?`board`:null}function qo(){return globalThis.Bun?.zstdCompressSync}function Jo(){return globalThis.Bun?.zstdDecompressSync}var Yo=e=>qo()?.(e)??Ma(e),Xo,Zo;function Qo(){return Zo??=ve(async()=>{let{Zstd:e}=await import(`./dist-utvLKm_2.js`);return{Zstd:e}},[],import.meta.url).then(({Zstd:e})=>e.load()).then(e=>Xo=e).catch(e=>{throw Zo=void 0,e}),Zo}async function $o(e=3){let t=await Qo();return n=>t.compress(n,e)}async function es(e=3){let t=qo();return t?n=>t(n,{level:e}):$o(e)}async function ts(){return Jo()||await Qo(),as}function ns(e){try{return Na(e)}catch{throw Error(`Failed to decompress fig-kiwi data`)}}function rs(e){let t=Jo();if(t){let n=t(e);return new Uint8Array(n.buffer,n.byteOffset,n.byteLength)}if(!Xo)throw Error(`Zstd is not loaded: await loadFigDataDecompressor() before reading`);return Xo.decompress(e)}function is(e){if(!Ko(e))return null;let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=12,r=[];for(;n<e.length;){let i=t.getUint32(n,!0);n+=4,r.push(e.slice(n,n+i)),n+=i}return r.length>=2?r:null}function as(e){return Wo(e)?rs(e):ns(e)}async function os(e){return(await ts())(e)}function ss(e,t,n=101,r=Yo,i=`design`){let a=r(t),o=16+e.length+4+a.length,s=new Uint8Array(o),c=new DataView(s.buffer);s.set(new TextEncoder().encode(Go[i]),0),c.setUint32(8,n,!0);let l=12;return c.setUint32(l,e.length,!0),l+=4,s.set(e,l),l+=e.length,c.setUint32(l,a.length,!0),l+=4,s.set(a,l),s}var cs=null;async function ls(){cs||=(await ts(),mo(Uo))}function us(){if(!cs)throw Error(`Codec not initialized`);return cs}function ds(){return vo(Uo)}function fs(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name===`Uint8Array`&&`BYTES_PER_ELEMENT`in e&&e.BYTES_PER_ELEMENT===1}var ps=e=>e?`"${e}" `:``;function ms(e,t=``){if(typeof e!=`number`)throw TypeError(ps(t)+`expected number, got `+typeof e);if(!Number.isSafeInteger(e)||e<0)throw RangeError(ps(t)+`expected integer >= 0, got `+e);return e}function hs(e,t,n=``){if(fs(e)&&(t===void 0||e.length===t))return e;t!==void 0&&ms(t,`length`);let r=fs(e),i=t===void 0?``:` of length ${t}`,a=r?`length=${e.length}`:`type=${typeof e}`,o=ps(n)+`expected Uint8Array`+i+`, got `+a;throw r?RangeError(o):TypeError(o)}var gs=(e,t)=>{if(typeof e!=`object`||!e||Array.isArray(e))throw TypeError((t===`object`?``:`"${t}" `)+`expected object, got type=`+typeof e)},_s=(e,t)=>{gs(e,t);let n=Object.getPrototypeOf(e);if(n!==Object.prototype&&n!==null)throw TypeError(`"${t}" expected plain object`);if(Object.hasOwn(e,`__proto__`))throw TypeError(`"${t}.__proto__" is not allowed`)};function vs(e,t=!0){if(e.destroyed)throw Error(`hash was destroyed`);if(t&&e.finished)throw Error(`digest() was already called`)}function ys(e,t){hs(e,void 0,`output`);let n=t.outputLen;if(!(e.length>=n))throw RangeError(`"output" expected length >= `+n)}function bs(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function xs(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function Ss(e,t){return e<<t|e>>>32-t>>>0}var Cs=typeof Uint8Array.from([]).toHex==`function`&&typeof Uint8Array.fromHex==`function`,ws=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,`0`));function Ts(e){if(hs(e),Cs)return e.toHex();let t=``;for(let n=0;n<e.length;n++)t+=ws[e[n]];return t}function Es(e){return e>=48&&e<=57?e-48:e>=65&&e<=70?e-55:e>=97&&e<=102?e-87:void 0}function Ds(e){if(typeof e!=`string`)throw TypeError(`hex string expected, got `+typeof e);if(Cs)try{return Uint8Array.fromHex(e)}catch(e){throw e instanceof SyntaxError?RangeError(e.message):e}let t=e.length,n=t/2;if(t%2)throw RangeError(`hex string expected, got unpadded hex of length `+t);let r=new Uint8Array(n);for(let t=0,i=0;t<n;t++,i+=2){let n=Es(e.charCodeAt(i)),a=Es(e.charCodeAt(i+1));if(n===void 0||a===void 0){let t=e[i]+e[i+1];throw RangeError(`hex string expected, got non-hex character "`+t+`" at index `+i)}r[t]=n*16+a}return r}function Os(e){if(typeof e!=`string`)throw TypeError(`string expected`);let t=new TextEncoder().encode(e);try{return new Uint8Array(t)}finally{bs(t)}}function ks(e,t,n=`opts`){return _s(e,`defaults`),t!==void 0&&_s(t,n),Object.assign(Object.create(null),e,t)}function As(e,t={}){if(typeof e!=`function`)throw TypeError(`"hashCons" expected function, got type=`+typeof e);t=ks({},t,`info`);let n=(t,n)=>e(n).update(t).digest(),r=e(void 0);return n.outputLen=r.outputLen,n.blockLen=r.blockLen,n.canXOF=r.canXOF,n.create=t=>e(t),Object.assign(n,t),Object.freeze(n)}var js=new Set([`SECTION`,`FRAME`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`]),Ms=new Set([`CANVAS`,`SECTION`]);function Ns(e,t){let n=t.parentId?e.getNode(t.parentId):void 0;return js.has(t.type)&&n!==void 0&&Ms.has(n.type)}function Ps(e,t){let n=[];return e.closest(t.id,t=>t.type===`CANVAS`||t.id===e.rootId||(n.push(t),!1)),n.reverse()}function Fs(e,t){return Ps(e,t).find(t=>t.status!==null&&Ns(e,t))}function Is(e,t){if(!js.has(t.type))return`type`;if(!Ns(e,t))return`parent`;let n=Fs(e,t);return n&&n.id!==t.id?`ancestor`:`ok`}function Ls(e,t){return t.status&&Fs(e,t)?.id===t.id?t.status:null}var{statuses:Rs}=Br,zs={READY_FOR_DEV:`ready-for-dev`,COMPLETED:`completed`},Bs={id:zs.READY_FOR_DEV,name:`Ready for dev`,color:nt(`#14ae5c`)},Vs={id:zs.COMPLETED,name:`Completed`,color:nt(`#8a8a8a`)},Hs={handoff:{preset:`handoff`,states:[Bs,Vs]},simple:{preset:`simple`,states:[{id:`draft`,name:`Draft`,color:nt(`#b3b3b3`)},{id:`in-progress`,name:`In progress`,color:nt(`#0d99ff`)},{...Vs,name:`Done`,color:nt(`#14ae5c`)}]},review:{preset:`review`,states:[{id:`draft`,name:`Draft`,color:nt(`#b3b3b3`)},{id:`in-review`,name:`In review`,color:nt(`#9747ff`)},{id:`changes-requested`,name:`Changes requested`,color:nt(`#f24822`)},{id:`approved`,name:`Approved`,color:nt(`#0d99ff`)},Bs,{...Vs,name:`Shipped`}]}};function Us(e){return Gn(e.getNode(e.rootId)?.pluginData,Rs)??Hs.handoff}function Ws(e,t){return e.states.find(e=>e.id===t)??Hs.handoff.states.find(e=>e.id===t)}function Gs(e){return e===zs.READY_FOR_DEV?`READY_FOR_DEV`:e===zs.COMPLETED?`COMPLETED`:null}var Ks=new WeakMap;function qs(e){let t=e.getNode(e.rootId)?.pluginData,n=Ks.get(e);if(n&&n.entries===t)return n.workflow;let r=Us(e);return Ks.set(e,{entries:t,workflow:r}),r}function Js(e,t){let n=Ls(e,t);return n===null?null:Ws(qs(e),n)??null}function Ys(e){switch(e){case`FRAME`:return`FRAME`;case`RECTANGLE`:return`RECTANGLE`;case`ROUNDED_RECTANGLE`:return`ROUNDED_RECTANGLE`;case`ELLIPSE`:return`ELLIPSE`;case`TEXT`:return`TEXT`;case`LINE`:return`LINE`;case`STAR`:return`STAR`;case`POLYGON`:return`REGULAR_POLYGON`;case`VECTOR`:return`VECTOR`;case`BOOLEAN_OPERATION`:return`BOOLEAN_OPERATION`;case`GROUP`:return`FRAME`;case`SECTION`:return`SECTION`;case`COMPONENT`:return`SYMBOL`;case`COMPONENT_SET`:return`FRAME`;case`INSTANCE`:return`INSTANCE`;case`CONNECTOR`:return`CONNECTOR`;case`SHAPE_WITH_TEXT`:return`SHAPE_WITH_TEXT`;case`STICKY`:return`STICKY`;default:return`RECTANGLE`}}function Xs(e){let[t,n,r,i,a,o]=De(e);return{m00:t,m01:n,m02:r,m10:i,m11:a,m12:o}}function Zs(e){if(!e||typeof e!=`object`)return!1;let t=e;return Number.isFinite(t.sessionID)&&Number.isFinite(t.localID)}function Qs(e,t){return e?`fig-guide:${e.sessionID}:${e.localID}`:`guide:${t}`}function $s(e){if(!Array.isArray(e))return[];let t=[];for(let[n,r]of e.entries()){if(!r||typeof r!=`object`)continue;let e=r;if(typeof e.offset!=`number`||!Number.isFinite(e.offset))continue;let i=Zs(e.guid)?e.guid:void 0;e.axis===`X`?t.push({id:Qs(i,n),axis:`x`,position:e.offset,...i?{figGuid:i}:{}}):e.axis===`Y`&&t.push({id:Qs(i,n),axis:`y`,position:e.offset,...i?{figGuid:i}:{}})}return t}function ec(e){return e.map(e=>({axis:e.axis===`x`?`X`:`Y`,offset:e.position,...e.figGuid?{guid:e.figGuid}:{}}))}function tc(e,t){let n=e.baselines??[];if(e.logicalIndexToCharacterOffsetMap?.length!==t.length+1||n.length!==1)return!1;let r=n[0].position.y;return(e.glyphs??[]).every(e=>(e.rotation??0)===0&&e.position.y===r)}function nc(e){if(!e.emojiCodePoints?.length)return{};let t={emojiCodePoints:[...e.emojiCodePoints]};return e.emojiImageSet===`NOTO`&&(t.emojiImageSet=`NOTO`),t}function rc(e,t,n){if(!e||tc(e,n))return[];let r=[],i=e.truncationStartIndex??-1,a=e.glyphs??[];for(let e of i>=0?a.slice(0,i):a){let n=e.commandsBlob===void 0?void 0:t[e.commandsBlob];if(!n)return[];let i=e.advance*e.fontSize;r.push({commandsBlob:n,x:e.position.x,y:e.position.y,fontSize:e.fontSize,firstCharacter:e.firstCharacter,rotation:e.rotation,advance:Number.isFinite(i)?i:void 0,...nc(e)})}return r}var ic=new Set((Uo.definitions.find(e=>e.name===`OpenTypeFeature`)?.fields??[]).map(e=>e.name)),ac=[[`fontVariantCommonLigatures`,`LIGA`],[`fontVariantContextualLigatures`,`CALT`],[`fontVariantDiscretionaryLigatures`,`DLIG`],[`fontVariantHistoricalLigatures`,`HLIG`],[`fontVariantOrdinal`,`ORDN`],[`fontVariantSlashedZero`,`ZERO`]],oc=[[`fontVariantNumericFigure`,{LINING:`LNUM`,OLDSTYLE:`ONUM`}],[`fontVariantNumericSpacing`,{PROPORTIONAL:`PNUM`,TABULAR:`TNUM`}],[`fontVariantNumericFraction`,{DIAGONAL:`FRAC`,STACKED:`AFRC`}],[`fontVariantCaps`,{SMALL:`SMCP`,PETITE:`PCAP`,ALL_SMALL:[`SMCP`,`C2SC`],ALL_PETITE:[`PCAP`,`C2PC`],UNICASE:`UNIC`,TITLING:`TITL`}]],sc=Object.fromEntries(ac.map(([e,t])=>[t,e])),cc={LNUM:{field:`fontVariantNumericFigure`,value:`LINING`},ONUM:{field:`fontVariantNumericFigure`,value:`OLDSTYLE`},PNUM:{field:`fontVariantNumericSpacing`,value:`PROPORTIONAL`},TNUM:{field:`fontVariantNumericSpacing`,value:`TABULAR`},FRAC:{field:`fontVariantNumericFraction`,value:`DIAGONAL`},AFRC:{field:`fontVariantNumericFraction`,value:`STACKED`},SMCP:{field:`fontVariantCaps`,value:`SMALL`},PCAP:{field:`fontVariantCaps`,value:`PETITE`},C2SC:{field:`fontVariantCaps`,value:`ALL_SMALL`},C2PC:{field:`fontVariantCaps`,value:`ALL_PETITE`},UNIC:{field:`fontVariantCaps`,value:`UNICASE`},TITL:{field:`fontVariantCaps`,value:`TITLING`}};function lc(e,t,n){let r=t.toUpperCase();e.some(e=>e.tag===r)||e.push({tag:r,enabled:n})}function uc(e){let t=[];for(let[n,r]of ac){let i=e[n];i!==void 0&&lc(t,r,i)}for(let[n,r]of oc){let i=r[String(e[n])];if(Array.isArray(i))for(let e of i)lc(t,e,!0);else i&&lc(t,i,!0)}for(let n of e.toggledOnOTFeatures??[])lc(t,n,!0);for(let n of e.toggledOffOTFeatures??[])lc(t,n,!1);return t}function dc(e,t,n,r,i,a){let o=sc[t];if(o){e[o]=n;return}let s=cc[t];s?n?(e[s.field]=s.value,a.delete(s.field)):e[s.field]===void 0&&a.set(s.field,`NORMAL`):ic.has(t)&&(n?r.push(t):i.push(t))}function fc(e,t){let n=[],r=[],i=new Map;for(let a of t)dc(e,a.tag.toUpperCase(),a.enabled,n,r,i);for(let t of i.keys())e[t]=`NORMAL`;n.length>0&&(e.toggledOnOTFeatures=n),r.length>0&&(e.toggledOffOTFeatures=r)}function pc(e){return String.fromCharCode(e>>24&255,e>>16&255,e>>8&255,e&255)}function mc(e){if(e.length===4)return(e.charCodeAt(0)<<24|e.charCodeAt(1)<<16|e.charCodeAt(2)<<8|e.charCodeAt(3))>>>0}function hc(e){let t=[];for(let n of e.fontVariations??[]){if(typeof n.value!=`number`)continue;let e=typeof n.axisTag==`number`?pc(n.axisTag):n.axisName||``;e&&t.push({axis:e,value:n.value})}return t}var gc={exposure:`exposure`,contrast:`contrast`,saturation:`vibrance`,temperature:`temperature`,tint:`tint`,highlights:`highlights`,shadows:`shadows`},_c=dn(gc),vc=.3;function yc(e,t){if(!t)return;let n=pn(x(e,e=>t[e]),Boolean);return lt(n)?void 0:n}function bc(e){return{r:e.r,g:e.g,b:e.b,a:`a`in e?e.a:1}}function xc(e,t){t.imageHash&&(e.image={hash:Ds(t.imageHash)}),t.videoHash&&(e.video={hash:Ds(t.videoHash)}),t.imageScaleMode&&(e.imageScaleMode=t.imageScaleMode===`CROP`?`STRETCH`:t.imageScaleMode),t.imageTransform&&(e.transform=t.imageTransform),t.imageRotation&&(e.rotation=t.imageRotation);let n=yc(_c,t.filters);n?.contrast&&(n.contrast*=vc),n&&(e.paintFilter=n)}function Sc(e){let t={type:e.type,color:bc(e.color),opacity:e.opacity,visible:e.visible,blendMode:e.blendMode??`NORMAL`};return e.gradientStops&&(t.stops=e.gradientStops.map(e=>({color:bc(e.color),position:e.position}))),e.gradientTransform&&(t.transform=e.gradientTransform),xc(t,e),e.sourceNodeId&&(t.sourceNodeId=ui(e.sourceNodeId)),e.scale&&(t.scale=e.scale),e.spacing&&(t.spacing=e.spacing),e.patternSpacing&&(t.patternSpacing=e.patternSpacing),e.patternTileType&&(t.patternTileType=e.patternTileType),e.verticalAlignment&&(t.verticalAlignment=e.verticalAlignment),e.horizontalAlignment&&(t.horizontalAlignment=e.horizontalAlignment),e.noiseType&&(t.noiseType=e.noiseType),e.density!==void 0&&(t.density=e.density),e.noiseSize&&(t.noiseSize=e.noiseSize),e.customEffectId&&(t.customEffectId={guid:ui(e.customEffectId)}),t}function Cc(e){return e?{r:e.r??0,g:e.g??0,b:e.b??0,a:e.a??1}:{...ue}}function wc(e){return Ts(e instanceof Uint8Array?e:Uint8Array.from(Object.values(e)))}function Tc(e){let t=e?.hash;if(t!==void 0)return typeof t==`string`?t:wc(t)}function Ec(e){if(e)return{m00:e.m00,m01:e.m01,m02:e.m02,m10:e.m10,m11:e.m11,m12:e.m12}}function Dc(e){e.colorVar?.value?.alias}function Oc(e){let t=Dc(e);return t?{color:{...t,a:e.color?.a??1},opacity:e.opacity??t.a}:{color:Cc(e.color),opacity:e.opacity??1}}function kc(e){let{color:t,opacity:n}=Oc(e);return{type:e.type,color:t,opacity:n,visible:e.visible??!0,blendMode:e.blendMode??`NORMAL`}}function Ac(e,t){t.type.startsWith(`GRADIENT`)&&t.stops&&(e.gradientStops=t.stops.map(e=>({color:Cc(e.color),position:e.position})),t.transform&&(e.gradientTransform=Ec(t.transform)))}function jc(e,t){if(t.type!==`IMAGE`&&t.type!==`VIDEO`)return;let n=Tc(t.image);n&&(e.imageHash=n);let r=t.type===`VIDEO`?Tc(t.video):void 0;r&&(e.videoHash=r),e.imageScaleMode=t.imageScaleMode===`STRETCH`?`CROP`:t.imageScaleMode??`FILL`,t.transform&&e.imageScaleMode===`CROP`&&(e.imageTransform=Ec(t.transform)),t.rotation&&(e.imageRotation=t.rotation);let i=yc(gc,t.paintFilter);i?.contrast&&(i.contrast/=vc),i&&(e.filters=i)}function Mc(e,t){t.sourceNodeId&&(e.sourceNodeId=J(t.sourceNodeId)),t.scale&&(e.scale=t.scale),t.spacing&&(e.spacing=t.spacing),t.patternSpacing&&(e.patternSpacing=t.patternSpacing),t.patternTileType&&(e.patternTileType=t.patternTileType),t.verticalAlignment&&(e.verticalAlignment=t.verticalAlignment),t.horizontalAlignment&&(e.horizontalAlignment=t.horizontalAlignment),t.noiseType&&(e.noiseType=t.noiseType),t.density!==void 0&&(e.density=t.density),t.noiseSize&&(e.noiseSize=t.noiseSize),t.customEffectId?.guid&&(e.customEffectId=J(t.customEffectId.guid))}function Nc(e){let t=kc(e);return Ac(t,e),jc(t,e),Mc(t,e),t}function Pc(e){return e?e.map(Nc):[]}function Fc(e){return e===`INSIDE`||e===`OUTSIDE`?e:`CENTER`}function Ic(e,t,n,r,i,a){if(!e)return[];let o=Fc(n);return e.map(e=>({...Nc(e),weight:t??1,align:o,cap:r??`NONE`,join:i??`MITER`,dashPattern:a??[]}))}var Lc={DROP_SHADOW:`DROP_SHADOW`,INNER_SHADOW:`INNER_SHADOW`,LAYER_BLUR:`LAYER_BLUR`,BACKGROUND_BLUR:`BACKGROUND_BLUR`,FOREGROUND_BLUR:`FOREGROUND_BLUR`,GLASS:`GLASS`,NOISE:`NOISE`,GRAIN:`TEXTURE`};function Rc(e){return Lc[e]??null}function zc(e){let t=0;return e.map(e=>Rc(e.type)?t++:null)}function Bc(e){return e?e.flatMap(e=>{let t=Rc(e.type);if(!t)return[];let n={type:t,color:Cc(e.color),offset:e.offset??{x:0,y:0},radius:e.radius??0,spread:e.spread??0,visible:e.visible??!0,blendMode:e.blendMode??`NORMAL`,showShadowBehindNode:e.showShadowBehindNode??!0};return e.type===`GLASS`&&(n.glass=Jc(e)),e.type===`NOISE`&&(n.noise=Vc(e)),e.type===`GRAIN`&&(n.texture=Hc(e)),e.blurOpType===`PROGRESSIVE`&&Kc(e.type)&&(n.progressive=qc(e)),[n]}):[]}function Vc(e){let t={noiseType:e.noiseType??R.noiseType,noiseSize:Gc(e.noiseSize,R.noiseSize),density:Wc(e.density,R.density,0,1)};return t.noiseType===`DUOTONE`&&(t.secondaryColor=Cc(e.secondaryColor??e.color)),t.noiseType===`MULTITONE`&&(t.opacity=Wc(e.opacity,1,0,1)),e.seed!==void 0&&Number.isFinite(e.seed)&&(t.seed=e.seed),t}function Hc(e){let t={noiseSize:Gc(e.noiseSize,de.noiseSize),clipToShape:e.clipToShape??de.clipToShape};return e.seed!==void 0&&Number.isFinite(e.seed)&&(t.seed=e.seed),t}var Uc=100;function Wc(e,t,n,r){return e!==void 0&&Number.isFinite(e)?ln(e,n,r):t}function Gc(e,t){return{x:Wc(e?.x,t.x,0,Uc),y:Wc(e?.y,t.y,0,Uc)}}function Kc(e){return e===`FOREGROUND_BLUR`||e===`LAYER_BLUR`||e===`BACKGROUND_BLUR`}function qc(e){return{startRadius:e.startRadius??0,startOffset:{...e.startOffset??{x:.5,y:0}},endOffset:{...e.endOffset??{x:.5,y:1}}}}function Jc(e){return{refraction:e.refractionIntensity??A.refraction,depth:e.refractionRadius??A.depth,lightAngle:e.specularAngle??A.lightAngle,lightIntensity:e.specularIntensity??A.lightIntensity,dispersion:e.chromaticAberration??A.dispersion}}function Yc(e,t,n){return t===0&&n===0?e:b(e,1,0,0,1,t,n)}function Xc(e,t,r){let i=[...e.fillGeometry??[],...e.strokeGeometry??[]],a=i.length>0?n(i):null,o=a?.x??0,s=a?.y??0,c=a?a.x+a.width:t,l=a?a.y+a.height:r;for(let t of e.derivedTextGlyphs??[]){let e=t.fontSize||0;o=Math.min(o,t.x-e*.25),s=Math.min(s,t.y-e),c=Math.max(c,t.x+e),l=Math.max(l,t.y+e*.35)}return{left:Math.max(0,-o+ +(o<0)),top:Math.max(0,-s+ +(s<0)),right:Math.max(0,c-t+ +(c>t)),bottom:Math.max(0,l-r+ +(l>r))}}function Zc(e,t,n){e.strokeGeometry&&e.strokeGeometry.length>0&&(e.strokeGeometry=Yc(e.strokeGeometry,t,n)),e.fillGeometry&&e.fillGeometry.length>0&&(e.fillGeometry=Yc(e.fillGeometry,t,n)),e.derivedTextGlyphs?.length&&(e.derivedTextGlyphs=e.derivedTextGlyphs.map(e=>({...e,x:e.x+t,y:e.y+n})))}function Qc(e,t){if(e.nodeType!==`TEXT`||!t)return;e.textPathData=t;let n=e.width??0,r=e.height??0;e.textPathBox={x:0,y:0,width:n,height:r};let i=Xc(e,n,r);if(i.left===0&&i.top===0&&i.right===0&&i.bottom===0)return;let a=i.left,o=i.top;e.x=(e.x??0)-a,e.y=(e.y??0)-o,e.width=n+i.left+i.right,e.height=r+i.top+i.bottom,(a!==0||o!==0)&&(e.textPathBox={x:a,y:o,width:n,height:r},Zc(e,a,o))}var $c=new Set([`width`,`height`]),el=new Set([`x`,`y`,`rotation`,`flipX`,`flipY`]),Q=[`textData`,`derivedTextData`,`textUserLayoutVersion`,`textExplicitLayoutVersion`],tl=[`strokeGeometry`,`vectorData`],nl={fillStyleId:[`styleIdForFill`],strokeStyleId:[`styleIdForStrokeFill`],textStyleId:[`styleIdForText`],effectStyleId:[`styleIdForEffect`],gridStyleId:[`styleIdForGrid`],fills:[`fillPaints`,`backgroundPaints`,`backgroundColor`],strokes:[`strokePaints`],effects:[`effects`],blendMode:[`blendMode`],layoutGrids:[`layoutGrids`],guides:[`guides`],exportSettings:[`exportSettings`],status:[`sectionStatusInfo`],cornerRadius:[`cornerRadius`],independentCorners:[`rectangleCornerRadiiIndependent`],topLeftRadius:[`rectangleTopLeftCornerRadius`,`rectangleCornerRadiiIndependent`],topRightRadius:[`rectangleTopRightCornerRadius`,`rectangleCornerRadiiIndependent`],bottomLeftRadius:[`rectangleBottomLeftCornerRadius`,`rectangleCornerRadiiIndependent`],bottomRightRadius:[`rectangleBottomRightCornerRadius`,`rectangleCornerRadiiIndependent`],cornerSmoothing:[`cornerSmoothing`],borderTopWeight:[`borderTopWeight`,...tl],borderRightWeight:[`borderRightWeight`,...tl],borderBottomWeight:[`borderBottomWeight`,...tl],borderLeftWeight:[`borderLeftWeight`,...tl],independentStrokeWeights:[`borderStrokeWeightsIndependent`,`borderTopWeight`,`borderRightWeight`,`borderBottomWeight`,`borderLeftWeight`,...tl],strokeWeight:[`strokeWeight`,...tl],strokeAlign:[`strokeAlign`,...tl],strokeJoin:[`strokeJoin`,...tl],strokeMiterLimit:[`miterLimit`,...tl],strokeCap:[...tl],dashPattern:[...tl],text:[...Q],styleRuns:[...Q],fontSize:[`fontSize`,...Q],fontFamily:[`fontName`,`fontVersion`,...Q],fontWeight:[`semanticWeight`,...Q],italic:[`semanticItalic`,...Q],fontStyle:[`fontName`,`fontVersion`,...Q],textAlignHorizontal:[`textAlignHorizontal`,...Q],textAlignVertical:[`textAlignVertical`,...Q],lineHeight:[`lineHeight`,...Q],letterSpacing:[`letterSpacing`,`textTracking`,...Q],textAutoResize:[`textAutoResize`,...Q],textDecorationStyle:[`textDecorationStyle`,...Q],textDecorationThickness:[`textDecorationThickness`,...Q],textDecorationFills:[`textDecorationFillPaints`,...Q],textUnderlineOffset:[`textUnderlineOffset`,...Q],leadingTrim:[`leadingTrim`,...Q],maxLines:[`maxLines`,...Q],textParagraphs:[...Q],listSpacing:[`listSpacing`,...Q],paragraphSpacing:[`paragraphSpacing`,...Q],paragraphIndent:[`paragraphIndent`,...Q],hangingList:[`hangingList`,...Q],fontVariations:[`fontVariations`,...Q],opticalSizeFromFontSize:[`detachOpticalSizeFromFontSize`,...Q],fontFeatures:[`fontVariantCommonLigatures`,`fontVariantContextualLigatures`,`toggledOnOTFeatures`,`toggledOffOTFeatures`,...Q],minWidth:[`minSize`],minHeight:[`minSize`],maxWidth:[`maxSize`],maxHeight:[`maxSize`],vectorNetwork:[`vectorData`,`fillGeometry`,`strokeGeometry`],fillGeometry:[`fillGeometry`,`vectorData`],strokeGeometry:[`strokeGeometry`,`vectorData`],isMask:[`mask`],maskType:[`maskType`],maskIsOutline:[`maskIsOutline`],componentPropertyDefinitions:[`componentPropDefs`,`stateGroupPropertyValueOrders`],componentPropertyReferences:[`componentPropRefs`],componentPropertyAssignments:[`componentPropAssignments`],componentPropertyValues:[`variantPropSpecs`],variantPropSpecs:[`variantPropSpecs`]},rl=new Set;function il(e=[]){return e.length===0?rl:new Set(e.flatMap(e=>nl[e]??[]))}function al(e){let t=il(e.source.editedFields??[]);return t.size===0?e.source.fig.rawNodeFields:Object.fromEntries(Object.entries(e.source.fig.rawNodeFields).filter(([e])=>!t.has(e)))}function ol(e){let t=e.source.editedFields??[];return{...e.source.fig,rawNodeFields:al(e),rawSize:t.some(e=>$c.has(e))?null:e.source.fig.rawSize,rawTransform:t.some(e=>el.has(e))?null:e.source.fig.rawTransform}}function sl(e,t){if(!il(e.source.editedFields??[]).has(t))return e.source.fig.rawNodeFields[t]}function cl(e){return Object.getPrototypeOf(e)===Object.prototype}function ll(e){if(typeof e!=`object`||!e)return e;if(Array.isArray(e))return e.map(e=>ll(e));if(!cl(e))return structuredClone(e);let t={};for(let n of Object.keys(e))t[n]=ll(e[n]);return t}function ul(e){return ll(e)}var dl=64;function fl(e,t=0){if(t>dl)throw Error(`Variable expression exceeds maximum depth`);let n=e?.value;if(e?.dataType===`EXPRESSION`&&!n?.expressionValue)throw Error(`Missing variable expression value`);if(!n)return;if(n.alias)return{multiplier:1,reference:n.alias};if(typeof n.floatValue==`number`&&Number.isFinite(n.floatValue))return{multiplier:n.floatValue};let r=n.expressionValue;if(r){if(r.expressionFunction===`STRINGIFY`||r.expressionFunction===`IS_TRUTHY`)return pl(r);if(r.expressionFunction!==`MULTIPLY`||!r.expressionArguments?.length)throw Error(`Unsupported variable expression ${r.expressionFunction}`);return ml(r.expressionArguments,t)}}function pl(e){let t=e.expressionArguments??[],n=t.length===1?t[0].value?.alias:void 0,r=e.expressionFunction;if(!n)throw Error(`Variable expression ${r} must wrap one alias`);return{multiplier:1,reference:n}}function ml(e,t){let n={multiplier:1};for(let r of e){let e=fl(r,t+1);if(!e||n.reference&&e.reference)throw Error(`Variable expression is not a constant multiplied by one alias`);n.multiplier*=e.multiplier,e.reference&&(n.reference=e.reference)}if(!Number.isFinite(n.multiplier))throw Error(`Variable expression has a non-finite multiplier`);return n}function hl(e,t,n=0){if(n>dl)throw Error(`Variable expression exceeds maximum depth`);e?.value?.alias&&t(e.value.alias);for(let r of e?.value?.expressionValue?.expressionArguments??[])hl(r,t,n+1)}var gl={};function _l(e){return e.variableModeBySetMap?.entries??[]}function vl(e){let t=e.variableSetID?.guid;return t?J(t):void 0}function yl(e){let t=new Map;for(let n of _l(e)){let e=vl(n);e&&t.set(e,n.variableModeID?J(n.variableModeID):void 0)}return t}function bl(e,t){return`variableModeBySetMap`in t?Sl(e,t,`clear`):gl}function xl(e,t){return!(`variableModeBySetMap`in t)||!(`variableModeBySetMap`in e)?gl:Sl(e,t,`keep`)}function Sl(e,t,n){let r=[],i=new Map;for(let a of[..._l(e),..._l(t)]){let e=vl(a);e?a.variableModeID||n===`keep`?i.set(e,a):i.delete(e):r.push(a)}let a=[...i.values(),...r];return{variableModeBySetMap:{entries:structuredClone(a)}}}var Cl={cornerRadius:`CORNER_RADIUS`,topLeftRadius:`RECTANGLE_TOP_LEFT_CORNER_RADIUS`,topRightRadius:`RECTANGLE_TOP_RIGHT_CORNER_RADIUS`,bottomLeftRadius:`RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS`,bottomRightRadius:`RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS`,strokeWeight:`STROKE_WEIGHT`,borderTopWeight:`BORDER_TOP_WEIGHT`,borderBottomWeight:`BORDER_BOTTOM_WEIGHT`,borderLeftWeight:`BORDER_LEFT_WEIGHT`,borderRightWeight:`BORDER_RIGHT_WEIGHT`,itemSpacing:`STACK_SPACING`,paddingLeft:`STACK_PADDING_LEFT`,paddingTop:`STACK_PADDING_TOP`,paddingRight:`STACK_PADDING_RIGHT`,paddingBottom:`STACK_PADDING_BOTTOM`,counterAxisSpacing:`STACK_COUNTER_SPACING`,gridRowGap:`GRID_ROW_GAP`,gridColumnGap:`GRID_COLUMN_GAP`,text:`TEXT_DATA`,visible:`VISIBLE`,opacity:`OPACITY`,width:`WIDTH`,height:`HEIGHT`,minWidth:`MIN_WIDTH`,maxWidth:`MAX_WIDTH`,minHeight:`MIN_HEIGHT`,maxHeight:`MAX_HEIGHT`,x:`X_POSITION`,y:`Y_POSITION`,rotation:`ROTATION`,fontSize:`FONT_SIZE`,letterSpacing:`LETTER_SPACING`,lineHeight:`LINE_HEIGHT`,fontFamily:`FONT_FAMILY`},wl=Object.fromEntries(Object.entries(Cl).map(([e,t])=>[t,e])),Tl=.01;function El(e){return e===`ALIAS`||e===`EXPRESSION`}function Dl(e){let t=e.parameterConsumptionMap,n=new Map,r=[];for(let i of[...e.variableConsumptionMap?.entries??[],...t?.entries??[]])i.variableField?n.set(i.variableField,i):r.push(i);return[...r,...n.values()]}function Ol(e,t){let n=Dl(t);if(n.length===0)return{};let r=[];for(let t of[...Dl(e),...n]){let e=t.variableField?r.findIndex(e=>e.variableField===t.variableField):-1;e<0?r.push(ul(t)):r[e]=ul(t)}return{parameterConsumptionMap:{entries:r}}}function kl(e,t){return{...Ol(e,t),...bl(e,t)}}function Al(e,t,n,r,i=1,a=!1){let o=Cl[e];if(o)return Il(o,t,n,r,i,a)}var jl={fontFamily:`FONT_FAMILY`,fontStyle:`FONT_STYLE`,fontSize:`FONT_SIZE`,letterSpacing:`LETTER_SPACING`,lineHeight:`LINE_HEIGHT`,paragraphSpacing:`PARAGRAPH_SPACING`,paragraphIndent:`PARAGRAPH_INDENT`},Ml=dn(jl);function Nl(e,t,n){return Object.entries(e).flatMap(([e,r])=>{let i=jl[e];return!i||!r||!t.variables.has(r)?[]:[Il(i,r,t,n)]})}function Pl(e){let t={};for(let n of Dl(e)){let e=n.variableField&&Ml[n.variableField],r=e?fl(n.variableData)?.reference?.guid:void 0;e&&r&&(t[e]=J(r))}return t}function Fl(e,t,n){let r=e.variables.get(t);return r?.key?{assetRef:{key:r.key,...r.version?{version:r.version}:{}}}:{guid:n?.get(t)??ui(t)}}function Il(e,t,n,r,i=1,a=!1){if(!t)return{variableField:e};let o=n.variables.get(t);if(!o)throw Error(`Missing bound variable ${t}`);if(!Number.isFinite(i))throw Error(`Non-finite variable binding multiplier`);let s={dataType:`ALIAS`,resolvedDataType:o.type,value:{alias:Fl(n,t,r)}},c;return e===`VISIBLE`?c=`IS_TRUTHY`:e===`TEXT_DATA`&&o.type!==`STRING`&&(c=`STRINGIFY`),c?{variableField:e,variableData:{dataType:`EXPRESSION`,resolvedDataType:c===`IS_TRUTHY`?`BOOLEAN`:`STRING`,value:{expressionValue:{expressionFunction:c,expressionArguments:[s]}}}}:o.type!==`FLOAT`||!a&&i===1?{variableField:e,variableData:s}:{variableField:e,variableData:{dataType:`EXPRESSION`,resolvedDataType:`FLOAT`,value:{expressionValue:{expressionFunction:`MULTIPLY`,expressionArguments:[{dataType:`FLOAT`,resolvedDataType:`FLOAT`,value:{floatValue:i}},s]}}}}}function Ll(e,t){return e===`opacity`?Tl:e===`rotation`?1:t}function Rl(e,t,n,r,i){let a=Ll(e,n.componentScale),o=t.variableBindingScales[e]===void 0?1:t.variableBindingScales[e]/a;return Al(e,t.boundVariables[e],r,i,o)}function zl(e,t,n){let r=new Set(Object.keys(e.boundVariables));for(let t of Dl(al(e))){if(!El(t.variableData?.dataType))continue;let e=t.variableField&&wl[t.variableField];e&&r.add(e)}return[...r].flatMap(r=>{let i=(e.variableBindingScales[r]??1)/(r===`opacity`?Tl:1),a=Al(r,e.boundVariables[r],t,n,i,e.type===`INSTANCE`&&e.componentScale!==1);return a?[a]:[]})}function Bl(e){let t=e.variableField?wl[e.variableField]:void 0;if(!t)return;let n=fl(e.variableData);if(e.variableData?.value?.expressionValue&&!n?.reference)throw Error(`Variable expression must contain one alias`);let r=n?.reference?.guid;return r?{field:t,variableId:J(r),multiplier:n.multiplier}:void 0}function Vl(e){let t={};for(let n of Dl(e)){let e=Bl(n);e&&ct(e.field)&&(t[e.field]=e.multiplier*(e.field===`opacity`?Tl:1))}return t}function Hl(e=1){return e===1?{}:Object.fromEntries(Object.entries(Ul(Cl,e)).filter(([,e])=>e!==1))}function Ul(e,t,n={}){let r={};for(let i of Object.keys(e))ct(i)&&(r[i]=n[i]??Ll(i,t));return r}function Wl(e,t){return e===`opacity`?{opacity:Math.max(0,Math.min(1,t*Tl))}:ct(e)?{[e]:st(e,t)}:void 0}var Gl={color:`colorVar`,radius:`radiusVar`,spread:`spreadVar`,offsetX:`xVar`,offsetY:`yVar`};function Kl(e){return dt.flatMap(t=>{let n=e[Gl[t]]?.value?.alias;return n?[n]:[]})}function ql(e){let t={},n=zc(e);return e.forEach((e,r)=>{let i=n[r],a=Rc(e.type);if(i!==null&&a)for(let n of jt(a)){let r=e[Gl[n]]?.value?.alias?.guid;r&&(t[Nt(i,n)]=J(r))}}),t}function Jl(e,t,n,r){let i=d(e,Object.values(Gl));for(let e of dt){let a=n[Nt(t,e)];a&&(i[Gl[e]]={dataType:`ALIAS`,resolvedDataType:Mt(e),value:{alias:r(a)}})}return i}var{boundVariables:Yl,exportSettings:Xl,libraryLayer:Zl,librarySource:Ql,textPathBox:$l}=Br,eu={PNG:`png`,JPEG:`jpg`,SVG:`svg`,PDF:`pdf`};function tu(e,t){return t.decode(e.pluginData?.find(e=>e.pluginID===`open-pencil`&&e.key===t.key)?.value)}function nu(e){e.exportSettings.length!==0&&(Wn(e.pluginData,Xl)||!Array.isArray(sl(e,`exportSettings`)))&&(e.pluginData=Yn(e.pluginData,Xl,e.exportSettings))}function ru(e,t){e.textPathBox&&(e.pluginData=Yn(e.pluginData,$l,t?void 0:e.textPathBox))}function iu(e){return tu(e,$l)??null}function au(e){let t=tu(e,Yl)??{},n=t=>{if(pt(t))return e.effects!==void 0;let n=tt(t)?.list;return n===`fills`?e.fillPaints!==void 0:n===`strokes`&&e.strokePaints!==void 0};t=Object.fromEntries(Object.entries(t).filter(([e])=>!n(e)));for(let n of Dl(e)){let e=Bl(n);if(e)t[e.field]=e.variableId;else if(n.variableField&&!El(n.variableData?.dataType)){let e=wl[n.variableField];e&&(t=d(t,[e]))}}return e.fillPaints?.forEach((e,n)=>{let r=e.colorVar?.value?.alias?.guid;r&&(t[`fills/${n}/color`]=J(r))}),e.strokePaints?.forEach((e,n)=>{let r=e.colorVar?.value?.alias?.guid;r&&(t[`strokes/${n}/color`]=J(r))}),e.effects&&Object.assign(t,ql(e.effects)),t}function ou(e){return typeof e==`string`?eu[e]??null:e===0?`png`:e===1?`jpg`:e===2?`svg`:e===3?`pdf`:null}function su(e){return tu(e,Xl)||(e.exportSettings??[]).flatMap(e=>{let t=Pt(fu,e);if(!t.success)return[];let n=ou(t.output.imageType);return n?[pu(t.output,n)]:[]})}function cu(e,t){let n=typeof t==`number`?e[t]:t;return e.find(e=>e===n)}var lu=[`CONTENT_SCALE`,`CONTENT_WIDTH`,`CONTENT_HEIGHT`],uu=[`DOCUMENT`,`SRGB`,`DISPLAY_P3_V4`],du=[`IF_NEEDED`,`ALWAYS`],fu=$t({imageType:Ft(),suffix:G(W()),constraint:G($t({type:Ft(),value:G(U(K(),Qt()))})),contentsOnly:G(Zt()),useAbsoluteBounds:G(Zt()),colorProfile:G(Ft()),svgOutlineText:G(Zt()),svgIDMode:G(Ft()),svgForceStrokeMasks:G(Zt())});function pu(e,t){let n=cu(lu,e.constraint?.type)??`CONTENT_SCALE`,r=e.constraint?.value,i=cu(du,e.svgIDMode),a=n!==`CONTENT_SCALE`&&r!==void 0;return ar({scale:n===`CONTENT_SCALE`&&r!==void 0?cr(r):1,format:t,size:a?{type:n===`CONTENT_WIDTH`?`WIDTH`:`HEIGHT`,value:r}:void 0,suffix:e.suffix,contentsOnly:e.contentsOnly,useAbsoluteBounds:e.useAbsoluteBounds,colorProfile:cu(uu,e.colorProfile),svgOutlineText:e.svgOutlineText,svgIdAttribute:i===void 0?void 0:i===`ALWAYS`,svgSimplifyStroke:e.svgForceStrokeMasks===void 0?void 0:!e.svgForceStrokeMasks})}function mu(e){return(e.pluginData??[]).map(e=>({pluginId:e.pluginID,key:e.key,value:e.value}))}function hu(e){return tu(e,Ql)??null}function gu(e){return tu(e,Zl)??null}function _u(e){e.pluginData=Yn(e.pluginData,Ql,e.librarySource??void 0),e.pluginData=Yn(e.pluginData,Zl,e.libraryLayerId??void 0)}function vu(e){return(e.pluginRelaunchData??[]).map(e=>({pluginId:e.pluginID,command:e.command,message:e.message,isDeleted:e.isDeleted}))}function yu(e){return e.map(e=>({pluginID:e.pluginId,key:e.key,value:e.value}))}function bu(e){return e.map(e=>({pluginID:e.pluginId,command:e.command,message:e.message,isDeleted:e.isDeleted}))}var xu={READY_FOR_DEV:`BUILD`,COMPLETED:`COMPLETED`},Su=q({status:Ht(Bt([`NONE`,`BUILD`,`COMPLETED`]),`NONE`)});function Cu(e){let t=Pt(Su,e.sectionStatusInfo),n=t.success?t.output.status:`NONE`;return n===`BUILD`?`READY_FOR_DEV`:n===`COMPLETED`?`COMPLETED`:null}function wu(e){let t=Cu(e),n=tu(e,Br.status)??null;return n!==null&&Gs(n)===t?n:t?zs[t]:null}function Tu(e,t){if(e.pluginData=Yn(e.pluginData,Br.status,e.status??void 0),sl(e,`sectionStatusInfo`)!==void 0)return;let n=e.status?Gs(e.status):null;n&&(t.sectionStatusInfo={status:xu[n]})}var Eu=[`fontSize`,`fontName`,`lineHeight`,`letterSpacing`,`textDecoration`,`textCase`,`paragraphSpacing`,`paragraphIndent`,`listSpacing`,`leadingTrim`];function Du(e,t,n){if(t?.guid)return e.get(J(t.guid));if(!t?.assetRef||!n)return;let{key:r,version:i}=t.assetRef,a=(i?n.get(`${r}@${i}`):void 0)??n.get(r);return a?e.get(a):void 0}function Ou(e){let t=new Map;for(let n of e)if(n.guid&&typeof n.key==`string`){let e=J(n.guid);t.set(n.key,e),typeof n.version==`string`&&t.set(`${n.key}@${n.version}`,e)}return t}function ku(e,t){return n=>{let r=Du(e,n,t);return r?.type===`TEXT`&&r.styleType===`TEXT`?r:void 0}}function Au(e){let t={textDecoration:e.textDecoration};for(let n of Eu)e[n]!==void 0&&Object.assign(t,{[n]:e[n]});return t}function ju(e,t,n){let r=Du(e,t.styleIdForFill,n);r?.styleType===`FILL`&&r.fillPaints&&(t.fillPaints=r.fillPaints)}function Mu(e,t,n){let r=Du(e,t.styleIdForStrokeFill,n);r?.styleType===`FILL`&&r.fillPaints&&(t.strokePaints=r.fillPaints)}function Nu(e,t,n){let r=Du(e,t.styleIdForEffect,n);r?.styleType===`EFFECT`&&r.effects&&(t.effects=r.effects);let i=Du(e,t.styleIdForGrid,n);i?.styleType===`GRID`&&i.layoutGrids&&(t.layoutGrids=i.layoutGrids)}function Pu(e,t,n){let r=Du(e,t.styleIdForText,n);r?.type===`TEXT`&&r.styleType===`TEXT`&&Object.assign(t,Au(r))}function Fu(e,t,n){ju(e,t,n),Mu(e,t,n),Nu(e,t,n),Pu(e,t,n)}function Iu(e){if(!e||typeof e!=`object`||!(`guid`in e))return null;let t=e.guid;return!t||typeof t!=`object`||li(t)?null:J(t)}var Lu=(e,t,n)=>s(t,n),Ru={Inter:{ExtraLight:`Extra Light`,"ExtraLight Italic":`Extra Light Italic`,SemiBold:`Semi Bold`,"SemiBold Italic":`Semi Bold Italic`,ExtraBold:`Extra Bold`,"ExtraBold Italic":`Extra Bold Italic`}};function zu(e,t,n){let r=t.fontFamily??e.fontFamily,i=he(e,t)??n(r,t.fontWeight??e.fontWeight,t.italic??e.italic);return Ru[fe(r)]?.[i]??i}function Bu(e,t){let n=e.derivedTextData?.fontMetaData?.find(({key:e})=>e.family===t.family&&e.style===t.style);if(n?.fontWeight!==void 0)return{fontWeight:n.fontWeight,italic:n.fontStyle===`ITALIC`};let{weight:r,italic:i}=y(t.style);return{fontWeight:r,italic:i}}function Vu(e){switch(e){case`UNDERLINE`:return`UNDERLINE`;case`STRIKETHROUGH`:return`STRIKETHROUGH`;default:return`NONE`}}var Hu={value:100,units:`PERCENT`};function Uu(e){return e?.units===Hu.units&&e.value===Hu.value}function Wu(e){return!e||Uu(e)?null:e.units===`PIXELS`?_(e.value):e.units===`PERCENT`?me(e.value):e.units===`RAW`?me(e.value*100):null}function Gu(e){return e?e.units===`PIXELS`?_(e.value):me(e.value):O}function Ku(e){return e?e.unit===`PIXELS`?{value:e.value,units:`PIXELS`}:{value:e.value/100,units:`RAW`}:{...Hu}}function qu(e){return{value:e.value,units:e.unit}}var Ju=new Set([`ORIGINAL`,`UPPER`,`LOWER`,`TITLE`]);function Yu(e){if(!e||typeof e!=`object`)return;let t=e;if(typeof t.url==`string`&&t.url!==``)return{type:`URL`,value:t.url};if(t.guid&&!li(t.guid))return{type:`NODE`,value:J(t.guid)}}function Xu(e,t,n){Ju.has(t.textCase)&&(e.textCase=t.textCase);let r=Yu(t.hyperlink);r&&(e.hyperlink=r);for(let[r,i]of[[`textStyleId`,`styleIdForText`],[`fillStyleId`,`styleIdForFill`]]){if(t[i]===void 0)continue;let a=Iu(t[i]);a!==Iu(n[i])&&(e[r]=a)}let i=Pl(t);lt(i)||(e.boundVariables=i)}function Zu(e,t){let n=t.textDecoration;if(n&&(e.textDecoration=Vu(n)),t.textDecorationStyle&&(e.textDecorationStyle=t.textDecorationStyle),t.textDecorationThickness&&(e.textDecorationThickness=t.textDecorationThickness.value??null),t.textDecorationSkipInk!==void 0&&(e.textDecorationSkipInk=t.textDecorationSkipInk),t.textUnderlineOffset&&(e.textUnderlineOffset=t.textUnderlineOffset.value??null),t.textDecorationFillPaints){let n=Pc(t.textDecorationFillPaints);n.length>0&&(e.textDecorationFills=n)}}function Qu(e,t){let n={};if(e.fontName){n.fontFamily=e.fontName.family;let r=Bu(t,e.fontName);n.fontWeight=r.fontWeight,n.italic=r.italic,n.fontStyle=e.fontName.style||null}e.fontSize!==void 0&&(n.fontSize=e.fontSize);let r=hc(e);r.length>0&&(n.fontVariations=r),e.detachOpticalSizeFromFontSize!==void 0&&(n.opticalSizeFromFontSize=!e.detachOpticalSizeFromFontSize);let i=uc(e);if(i.length>0&&(n.fontFeatures=i),e.letterSpacing&&(n.letterSpacing=Gu(e.letterSpacing)),e.lineHeight&&(n.lineHeight=Wu(e.lineHeight)),Zu(n,e),e.fillPaints){let t=Pc(e.fillPaints);t.length>0&&(n.fills=t)}return Xu(n,e,t),n}function $u(e,t){let n=new Map;for(let r of e){let e=r.styleID;if(e===void 0||e===0)continue;let i=Qu(r,t);Object.keys(i).length>0&&n.set(e,i)}return n}function ed(e,t){let n=[],r=e[0],i=0;for(let a=1;a<=e.length;a++)if(a===e.length||e[a]!==r){let o=t.get(r);o&&n.push({start:i,length:a-i,style:o}),a<e.length&&(r=e[a],i=a)}return n}function td(e,t,n,r){for(let e of n.values())e.hyperlink??=r;return n.set(0,{hyperlink:r}),Array.from({length:t},(t,n)=>e[n]??0)}function nd(e){let t=e.textData,n=Yu(e.hyperlink),r=t?.characters.length??0,i=$u(t?.styleOverrideTable??[],e),a=n?td(t?.characterStyleIDs??[],r,i,n):t?.characterStyleIDs??[];return a.length===0||i.size===0?[]:ed(a,i)}var rd={NONE:`PLAIN`,ORDERED:`ORDERED_LIST`,UNORDERED:`UNORDERED_LIST`};function id(e){return e.lineType===`ORDERED_LIST`?`ORDERED`:e.lineType===`UNORDERED_LIST`?`UNORDERED`:`NONE`}function ad(e,t=[]){if(!e)return[];let n=new Map(t.map(e=>[e.styleID,e])),r=e.map(e=>{let t={listType:id(e),indentation:e.indentationLevel??0};t.listType!==`NONE`&&(t=Ve(t,t.indentation));let r=e.styleId?n.get(e.styleId):void 0;for(let e of Ye){let n=r?.[e];n!==void 0&&(t=Fe(t,e,n))}return t});return We(r,r.length)}function od(e,t=1){let n=new Set(bn(e.text,e.textParagraphs).filter(e=>e.startsList).map(e=>e.paragraph)),r=[],i=new Map,a=e=>{let n={};for(let t of Ye){let r=e[t];r!==void 0&&(n[t]=r)}if(lt(n))return 0;let a=JSON.stringify(n),o=i.get(a);return o===void 0&&(o=t+r.length,i.set(a,o),r.push({styleID:o,...n})),o};return{lines:qe(e.text).map((t,r)=>{let i=Le(e.textParagraphs,r);return{lineType:rd[i.listType],styleId:a(i),indentationLevel:i.indentation,sourceDirectionality:`AUTO`,listStartOffset:0,isFirstLineOfList:n.has(r)}}),overrides:r}}function sd(e,t){return ld(e,t).network}function cd(e){if(!e?.fillPaints)return{};let t=Pc(e.fillPaints),n=Iu(e.styleIdForFill);return n?{fills:t,fillStyleId:n}:{fills:t}}function ld(e,t){let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=0,i=n.getUint32(r,!0);r+=4;let a=n.getUint32(r,!0);r+=4;let o=n.getUint32(r,!0);r+=4;let s=new Map;for(let e of t??[])s.set(e.styleID,e);let c=[];for(let e=0;e<i;e++){let e=n.getUint32(r,!0);r+=4;let t=n.getFloat32(r,!0);r+=4;let i=n.getFloat32(r,!0);r+=4;let a=s.get(e),o={x:t,y:i,handleMirroring:a?.handleMirroring??`NONE`};a?.strokeCap&&(o.strokeCap=a.strokeCap),a?.strokeJoin&&(o.strokeJoin=a.strokeJoin),a?.cornerRadius!==void 0&&(o.cornerRadius=a.cornerRadius),c.push(o)}let l=[],u=[];for(let e=0;e<a;e++){u.push(n.getUint32(r,!0)),r+=4;let e=n.getUint32(r,!0);r+=4;let t=n.getFloat32(r,!0);r+=4;let i=n.getFloat32(r,!0);r+=4;let a=n.getUint32(r,!0);r+=4;let o=n.getFloat32(r,!0);r+=4;let s=n.getFloat32(r,!0);r+=4,l.push({start:e,end:a,tangentStart:{x:t,y:i},tangentEnd:{x:o,y:s}})}let d=[];for(let e=0;e<o;e++){let e=n.getUint32(r,!0),t=(e&1)==1?`NONZERO`:`EVENODD`,i=s.get(e>>>1);r+=4;let a=n.getUint32(r,!0);r+=4;let o=[];for(let e=0;e<a;e++){let e=n.getUint32(r,!0);r+=4;let t=[];for(let i=0;i<e;i++)t.push(n.getUint32(r,!0)),r+=4;o.push(t)}d.push({windingRule:t,loops:o,...cd(i)})}return{network:{vertices:c,segments:l,regions:d},segmentStyles:u}}function ud(e){return[e.handleMirroring??`NONE`,e.strokeCap??``,e.strokeJoin??``,e.cornerRadius??``].join(`|`)}function dd(e,t){let n=new Map,r=[],i=1;for(let t of e.vertices){let e=t.handleMirroring??`NONE`;if(e===`NONE`&&!t.strokeCap&&!t.strokeJoin&&t.cornerRadius===void 0)continue;let a=ud(t);if(n.has(a))continue;n.set(a,i);let o={styleID:i};e!==`NONE`&&(o.handleMirroring=e),t.strokeCap&&(o.strokeCap=t.strokeCap),t.strokeJoin&&(o.strokeJoin=t.strokeJoin),t.cornerRadius!==void 0&&(o.cornerRadius=t.cornerRadius),r.push(o),i++}return{table:r,styleToId:n,regionStyleIds:e.regions.map(e=>{if(!e.fills)return 0;let n={styleID:i,fillPaints:e.fills.map(Sc)};return e.fillStyleId&&t&&(n.styleIdForFill=t(e.fillStyleId)),r.push(n),i++})}}function fd(e,t,n){let r=0;for(let t of e.regions){r+=8;for(let e of t.loops)r+=4+e.length*4}let i=new ArrayBuffer(12+e.vertices.length*12+e.segments.length*28+r),a=new DataView(i),o=0;a.setUint32(o,e.vertices.length,!0),o+=4,a.setUint32(o,e.segments.length,!0),o+=4,a.setUint32(o,e.regions.length,!0),o+=4;for(let n of e.vertices)a.setUint32(o,t?.get(ud(n))??0,!0),o+=4,a.setFloat32(o,n.x,!0),o+=4,a.setFloat32(o,n.y,!0),o+=4;for(let t of e.segments)a.setUint32(o,0,!0),o+=4,a.setUint32(o,t.start,!0),o+=4,a.setFloat32(o,t.tangentStart.x,!0),o+=4,a.setFloat32(o,t.tangentStart.y,!0),o+=4,a.setUint32(o,t.end,!0),o+=4,a.setFloat32(o,t.tangentEnd.x,!0),o+=4,a.setFloat32(o,t.tangentEnd.y,!0),o+=4;for(let[t,r]of e.regions.entries()){let e=n?.[t]??0;a.setUint32(o,e<<1|(r.windingRule===`EVENODD`?0:1),!0),o+=4,a.setUint32(o,r.loops.length,!0),o+=4;for(let e of r.loops){a.setUint32(o,e.length,!0),o+=4;for(let t of e)a.setUint32(o,t,!0),o+=4}}return new Uint8Array(i)}var pd=33554431;function md(e){let{segmentStyles:t}=ld(e),n=t.findIndex(e=>(e&pd)===pd);return Math.max(n,0)}function hd(e){return e===`EVENODD`?`ODD`:`NONZERO`}function gd(e){return e===`ODD`||e===`EVENODD`?`EVENODD`:`NONZERO`}function _d(e,t){let n=t?.regions??[];return e.length===n.length?e.map((e,t)=>({...e,windingRule:n[t].windingRule})):e.length===1&&n.length>0&&n.every(e=>e.windingRule===n[0].windingRule)?[{...e[0],windingRule:n[0].windingRule}]:e}function vd(e,t){let n=e.vectorData;if(n?.vectorNetworkBlob===void 0)return null;let r=n.vectorNetworkBlob;if(r<0||r>=t.length)return null;try{let i=sd(t[r],n.styleOverrideTable),a=n.normalizedSize,o=e.size?.x??0,s=e.size?.y??0,c=a&&a.x>0&&o>0?o/a.x:1,l=a&&a.y>0&&s>0?s/a.y:1;if(c!==1||l!==1){for(let e of i.vertices)e.x*=c,e.y*=l;for(let e of i.segments)e.tangentStart={x:e.tangentStart.x*c,y:e.tangentStart.y*l},e.tangentEnd={x:e.tangentEnd.x*c,y:e.tangentEnd.y*l}}return i}catch{return null}}function yd(e,t){if(!e||e.length===0)return[];let n=[];for(let r of e){if(r.commandsBlob===void 0||r.commandsBlob<0||r.commandsBlob>=t.length)continue;let e=t[r.commandsBlob];e.length!==0&&n.push({windingRule:gd(r.windingRule),commandsBlob:e})}return n}function bd(e){let t={},n=e.variableModeBySetMap;for(let e of n?.entries??[]){let n=e.variableSetID?.guid,r=e.variableModeID;n&&r&&(t[J(n)]=J(r))}return t}var xd={DOCUMENT:`DOCUMENT`,VARIABLE:`VARIABLE`,CANVAS:`CANVAS`,FRAME:`FRAME`,RECTANGLE:`RECTANGLE`,ROUNDED_RECTANGLE:`ROUNDED_RECTANGLE`,ELLIPSE:`ELLIPSE`,TEXT:`TEXT`,LINE:`LINE`,STAR:`STAR`,REGULAR_POLYGON:`POLYGON`,VECTOR:`VECTOR`,BOOLEAN_OPERATION:`BOOLEAN_OPERATION`,GROUP:`GROUP`,SECTION:`SECTION`,COMPONENT:`COMPONENT`,COMPONENT_SET:`COMPONENT_SET`,INSTANCE:`INSTANCE`,SYMBOL:`COMPONENT`,CONNECTOR:`CONNECTOR`,SHAPE_WITH_TEXT:`SHAPE_WITH_TEXT`,STICKY:`STICKY`,TEXT_PATH:`TEXT`};function Sd(e){return e?xd[e]??`RECTANGLE`:`RECTANGLE`}function Cd(e){if(e.type!==`BOOLEAN_OPERATION`)return;let t=e.booleanOperation;switch(t){case`SUBTRACT`:case`INTERSECT`:return t;case`EXCLUDE`:case`XOR`:return`EXCLUDE`;default:return`UNION`}}function wd(e){switch(e){case`HORIZONTAL`:return`HORIZONTAL`;case`VERTICAL`:return`VERTICAL`;default:return`NONE`}}function Td(e){switch(e){case`RESIZE_TO_FIT`:case`RESIZE_TO_FIT_WITH_IMPLICIT_SIZE`:return`HUG`;default:return`FIXED`}}function Ed(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`SPACE_BETWEEN`:case`SPACE_EVENLY`:return`SPACE_BETWEEN`;default:return`MIN`}}function Dd(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`BASELINE`:return`BASELINE`;default:return`MIN`}}function Od(e){switch(e){case`MIN`:return`MIN`;case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`BASELINE`:return`BASELINE`;default:return`AUTO`}}function kd(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`SCALE`:return`SCALE`;default:return`MIN`}}function Ad(e){return e?{startingAngle:e.startingAngle??0,endingAngle:e.endingAngle??2*Math.PI,innerRadius:e.innerRadius??0}:null}function jd(e){let t=e.size?.x??100,n=e.size?.y??100,r=e.transform?.m02??0,i=e.transform?.m12??0,a=0,o=!1,s=Sd(e.type);if(e.transform&&s!==`DOCUMENT`&&s!==`VARIABLE`){let c=e.transform;c.m00*c.m11-c.m01*c.m10<0&&(o=!0),a=Math.atan2(c.m10,o?c.m11:c.m00)*(180/Math.PI);let l=De({type:s,x:0,y:0,width:t,height:n,rotation:a,flipX:o,flipY:!1});r=c.m02-l[2],i=c.m12-l[5]}return{x:r,y:i,width:t,height:n,rotation:a,flipX:o,flipY:!1}}function Md(e){return{cornerRadius:e.cornerRadius??0,topLeftRadius:e.rectangleTopLeftCornerRadius??e.cornerRadius??0,topRightRadius:e.rectangleTopRightCornerRadius??e.cornerRadius??0,bottomRightRadius:e.rectangleBottomRightCornerRadius??e.cornerRadius??0,bottomLeftRadius:e.rectangleBottomLeftCornerRadius??e.cornerRadius??0,independentCorners:e.rectangleCornerRadiiIndependent??!1,cornerSmoothing:e.cornerSmoothing??0}}function Nd(e){let t={};return e.count!==void 0&&(t.pointCount=ln(e.count,Ot.min,Ot.max)),e.starInnerScale!==void 0&&Number.isFinite(e.starInnerScale)&&(t.starInnerRadius=ln(e.starInnerScale,0,1)),t}function Pd(e){if(!e.lineHeight||Uu(e.lineHeight))return null;let t=e.derivedTextData?.baselines?.[0];return e.lineHeight.units===`PIXELS`&&t!==void 0&&Number.isFinite(t.lineHeight)&&t.lineHeight<e.lineHeight.value&&!Fd(e,t.firstCharacter,t.endCharacter)?_(t.lineHeight):Wu(e.lineHeight)}function Fd(e,t,n){let r=new Set((e.textData?.styleOverrideTable??[]).filter(e=>e.lineHeight).map(e=>e.styleID));return(e.textData?.characterStyleIDs??[]).slice(t,n).some(e=>e!==0&&r.has(e))}function Id(e){return{textDecoration:Vu(e.textDecoration),textDecorationStyle:e.textDecorationStyle??`SOLID`,textDecorationThickness:e.textDecorationThickness?.value??null,textDecorationFills:Pc(e.textDecorationFillPaints),textDecorationSkipInk:e.textDecorationSkipInk??!0,textUnderlineOffset:e.textUnderlineOffset?.value??null}}function Ld(e){return{textParagraphs:ad(e.textData?.lines,e.textData?.styleOverrideTable),listSpacing:e.listSpacing??0,paragraphSpacing:e.paragraphSpacing??0,paragraphIndent:e.paragraphIndent??0,hangingList:e.hangingList??!1}}function Rd(e){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:0}function zd(e){return e.type===`SHAPE_WITH_TEXT`?{shapeWithTextType:Pi(e.shapeWithTextType)?e.shapeWithTextType:`SQUARE`,shapeUserHeight:Rd(e.shapeUserHeight),shapeTruncates:e.shapeTruncates===!0}:{}}function Bd(e,t){let n=e.fontName?Bu(e,e.fontName):{fontWeight:400,italic:!1};return{text:e.textData?.characters??``,fontSize:e.fontSize??14,fontFamily:e.fontName?.family??`Inter`,fontWeight:n.fontWeight,italic:n.italic,fontStyle:e.fontName?.style||null,textAlignHorizontal:e.textAlignHorizontal??`LEFT`,textAlignVertical:e.textAlignVertical??`TOP`,textAutoResize:e.textAutoResize??`NONE`,textCase:e.textCase??`ORIGINAL`,...Id(e),leadingTrim:e.leadingTrim??`NONE`,lineHeight:Pd(e),letterSpacing:Gu(e.letterSpacing),maxLines:e.maxLines??null,...Ld(e),styleRuns:nd(e),fontVariations:hc(e),opticalSizeFromFontSize:e.detachOpticalSizeFromFontSize!==!0,fontFeatures:uc(e),textTruncation:e.textTruncation===`ENDING`?`ENDING`:`DISABLED`,textDirection:tu(e,Br.textDirection)??`AUTO`,...Vd(e,t)}}function Vd(e,t){let n=e.derivedTextData?.layoutSize;return{derivedLayout:n?{width:n.x,height:n.y}:null,derivedTextHeight:Hd(e)?null:Ud(e),derivedTextGlyphs:rc(e.derivedTextData,t,e.textData?.characters??``)}}function Hd(e){return e.textAutoResize===`HEIGHT`||e.textAutoResize===`WIDTH_AND_HEIGHT`}function Ud(e){let t=e.derivedTextData?.baselines??[];if(t.length===0)return null;let n=t.map(e=>e.lineY??e.position.y-e.lineAscent),r=t.map((e,t)=>n[t]+e.lineHeight);return re(r)-se(n)}function Wd(e){let t=e.stackPadding??0;return{paddingTop:e.stackVerticalPadding??t,paddingBottom:e.stackPaddingBottom??t,paddingLeft:e.stackHorizontalPadding??t,paddingRight:e.stackPaddingRight??t}}function Gd(e,t,n,r){let i=n===`HUG`||r===`HUG`,a=(e.fillPaints?.some(e=>e.visible!==!1)??!1)||(e.strokePaints?.some(e=>e.visible!==!1)??!1);if(t===`NONE`||!i||!a)return;let{x:o,y:s,width:c,height:l}=jd(e);return{x:o,y:s,width:c,height:l}}function Kd(e,t){let n=e?.value?.[t];return typeof n==`number`&&Number.isFinite(n)&&n>0?n:null}function qd(e,t){let n=e?.value?.[t];return typeof n==`number`&&Number.isFinite(n)&&n>=0?n:null}function Jd(e){let t=e.targetAspectRatio?.value;return!t||!Number.isFinite(t.x)||!Number.isFinite(t.y)?null:{x:t.x,y:t.y}}function Yd(e){let t=wd(e.stackMode),n=e.stackPrimarySizing===void 0&&(t===`HORIZONTAL`||t===`VERTICAL`)?`HUG`:Td(e.stackPrimarySizing),r=Td(e.stackCounterSizing),i=Gd(e,t,n,r);return{layoutMode:t,itemSpacing:e.stackSpacing??0,...Wd(e),primaryAxisSizing:n,counterAxisSizing:r,primaryAxisAlign:Ed(e.stackPrimaryAlignItems??e.stackJustify),counterAxisAlign:Dd(e.stackCounterAlignItems??e.stackCounterAlign),layoutWrap:e.stackWrap===`WRAP`?`WRAP`:`NO_WRAP`,counterAxisSpacing:Number.isNaN(e.stackCounterSpacing)?null:e.stackCounterSpacing??0,layoutPositioning:e.stackPositioning===`ABSOLUTE`?`ABSOLUTE`:`AUTO`,layoutGrow:e.stackChildPrimaryGrow??0,layoutAlignSelf:Od(e.stackChildAlignSelf),counterAxisAlignContent:e.stackCounterAlignContent===`SPACE_BETWEEN`?`SPACE_BETWEEN`:`AUTO`,itemReverseZIndex:e.stackReverseZIndex??!1,strokesIncludedInLayout:e.strokesIncludedInLayout??!1,layoutDirection:tu(e,Br.layoutDirection)??`AUTO`,...i?{derivedLayout:i}:{}}}function Xd(e){return e.strokeCap??`NONE`}function Zd(e,t){return e.strokeJoin??t?.vertices.find(e=>e.strokeJoin)?.strokeJoin??`MITER`}function Qd(e){return e===`FILL`||e===`TEXT`||e===`EFFECT`||e===`GRID`?e:null}function $d(e){return Array.isArray(e)?structuredClone(e).filter(Ci).map(e=>({...e,color:e.color??{...ce}})):[]}function ef(e,t){if(e.type!==`TEXT_PATH`)return null;let n=e.vectorData,r=n?.vectorNetworkBlob,i=n?.normalizedSize;if(typeof r!=`number`||!i||i.x<=0||i.y<=0)return null;let a=t[r],o=e.textPathStart;try{return{network:sd(a,n.styleOverrideTable),normalizedSize:{x:i.x,y:i.y},tValue:o?.tValue??0,forward:o?.forward??!0,startSegment:md(a)}}catch{return null}}function tf(e,t){let n=vd(e,t),r=Xd(e),i=Zd(e,n);return{vectorNetwork:n,fillGeometry:_d(yd(e.fillGeometry,t),n),strokeGeometry:yd(e.strokeGeometry,t),arcData:Ad(e.arcData),strokeCap:r,strokeJoin:i,dashPattern:e.dashPattern??[],borderTopWeight:e.borderTopWeight??0,borderRightWeight:e.borderRightWeight??0,borderBottomWeight:e.borderBottomWeight??0,borderLeftWeight:e.borderLeftWeight??0,independentStrokeWeights:e.borderStrokeWeightsIndependent??!1,strokeMiterLimit:e.miterLimit??4}}function nf(e){let t=Sd(e.type);return t===`FRAME`&&xf(e)||tu(e,Br.nodeType)===`COMPONENT_SET`?`COMPONENT_SET`:t===`FRAME`&&e.resizeToFit===!0&&(e.stackMode===void 0||e.stackMode===`NONE`)?`GROUP`:t}var rf=new Set([`stackCounterSpacing`]);function af(e){let t=(e,t)=>typeof e==`number`&&!Number.isFinite(e)&&!(Number.isNaN(e)&&rf.has(t));return Object.entries(e).some(([e,n])=>t(n,e))?rt(e,t):e}function of(e,t,n=`source`){let r=af(e),i=nf(r),a=tf(r,t),o=ef(r,t),s={nodeType:i,name:r.name??i,source:n===`source`?wf(r,t):Cf(r),...jd(r),opacity:r.opacity??1,visible:r.visible??!0,locked:r.locked??!1,internalOnly:r.internalOnly===!0||Qd(r.styleType)!==null,blendMode:r.blendMode??`PASS_THROUGH`,booleanOperation:Cd(r),fills:Pc(r.fillPaints),strokes:Ic(r.strokePaints,r.strokeWeight,r.strokeAlign,a.strokeCap,a.strokeJoin,r.dashPattern??[]),strokeWeight:r.strokeWeight??1,strokeAlign:Fc(r.strokeAlign),effects:Bc(r.effects),layoutGrids:$d(r.layoutGrids),guides:$s(r.guides),fillStyleId:Iu(r.styleIdForFill),strokeStyleId:Iu(r.styleIdForStrokeFill),textStyleId:Iu(r.styleIdForText),effectStyleId:Iu(r.styleIdForEffect),gridStyleId:Iu(r.styleIdForGrid),sharedStyleType:Qd(r.styleType),...Md(r),...Nd(r),...Bd(r,t),...zd(r),horizontalConstraint:kd(r.horizontalConstraint),verticalConstraint:kd(r.verticalConstraint),...Yd(r),...a,minWidth:Kd(r.minSize,`x`),maxWidth:qd(r.maxSize,`x`),minHeight:Kd(r.minSize,`y`),maxHeight:qd(r.maxSize,`y`),targetAspectRatio:Jd(r),isMask:r.mask??!1,maskType:r.maskType===`OUTLINE`?`VECTOR`:r.maskType??`ALPHA`,maskIsOutline:r.maskIsOutline??!1,expanded:!0,autoRename:r.autoRename??!0,boundVariables:au(r),variableAssignmentScales:Hl(),variableBindingScales:Vl(r),variableModes:bd(r),exportSettings:su(r),status:wu(r),pluginData:mu(r),librarySource:hu(r),libraryLayerId:gu(r),pluginRelaunchData:vu(r),clipsContent:r.frameMaskDisabled===!1&&r.resizeToFit!==!0,componentId:kf(r),componentPropertyDefinitions:i===`INSTANCE`?[]:uf(r),componentPropertyReferences:df(r),componentPropertyAssignments:pf(r),componentPropertyValues:hf(r),...bf(r)};Qc(s,o);let c=iu(r);return c&&s.textPathBox&&(s.textPathBox={x:c.x+s.textPathBox.x,y:c.y+s.textPathBox.y,width:c.width,height:c.height}),s}var sf={VARIANT:`VARIANT`,TEXT:`TEXT`,BOOL:`BOOLEAN`,BOOLEAN:`BOOLEAN`,INSTANCE_SWAP:`INSTANCE_SWAP`,SLOT:`SLOT`};function cf(e){if(!e||typeof e!=`object`)return``;let t=e;return typeof t.boolValue==`boolean`?String(t.boolValue):typeof t.textValue==`string`?t.textValue:t.textValue&&typeof t.textValue==`object`?t.textValue.characters??``:t.guidValue?J(t.guidValue):``}function lf(e){let t={allowPreferredValuesOnly:e.allowPreferredValuesOnly??!1,displayEmptyByDefault:e.displayByDefault??!1,stretchChildOnInsert:e.stretchChildOnInsert??!1};return e.minChildren!==void 0&&(t.minChildren=e.minChildren),e.maxChildren!==void 0&&(t.maxChildren=e.maxChildren),t}function uf(e){let t=e.componentPropDefs;if(!t?.length)return[];let n=[];for(let r of t){if(!r.id||!r.name)continue;let t=sf[r.type??``]??`VARIANT`,i=e.stateGroupPropertyValueOrders?.find(e=>e.property===r.name)?.values,a={id:J(r.id),name:r.name,type:t,defaultValue:cf(r.initialValue),variantOptions:t===`VARIANT`?r.preferredValues?.stringValues??i:void 0,preferredValues:t===`INSTANCE_SWAP`||t===`SLOT`?r.preferredValues?.instanceSwapValues?.map(e=>e.key).filter(e=>e!==void 0):void 0};r.description&&(a.description=r.description),t===`SLOT`&&r.slotPropConfig&&(a.slotSettings=lf(r.slotPropConfig)),n.push(a)}return n}function df(e){let t=e.componentPropRefs;if(!t?.length)return[];let n={0:`VISIBLE`,1:`TEXT`,2:`INSTANCE_SWAP`,4:`SLOT_CONTENT`,VISIBLE:`VISIBLE`,TEXT_DATA:`TEXT`,OVERRIDDEN_SYMBOL_ID:`INSTANCE_SWAP`,SLOT_CONTENT_ID:`SLOT_CONTENT`};return t.flatMap(e=>{let t=n[String(e.componentPropNodeField)];return e.defID&&t&&!e.isDeleted?[{propertyId:J(e.defID),field:t}]:[]})}function ff(e){if(e.value&&(e.value.boolValue!==void 0||e.value.textValue!==void 0||e.value.guidValue!==void 0))return cf(e.value);let t=e.varValue?.value;return t?.symbolIdValue?.guid?J(t.symbolIdValue.guid):t?.boolValue===void 0?t?.textValue===void 0?t?.textDataValue?.characters??``:t.textValue:String(t.boolValue)}function pf(e){let t=e.componentPropAssignments;return t?.length?Object.fromEntries(t.flatMap(e=>e.defID?[[J(e.defID),ff(e)]]:[])):{}}function mf(e){let t=e.variantPropSpecs;return t?.length?t.filter(e=>!!e.propDefId).map(e=>({propDefId:J(e.propDefId),value:e.value??``})):[]}function hf(e){let t=mf(e),n=new Map(uf(e).map(e=>[e.id,e.name]));if(t.length>0&&n.size>0){let e={};for(let r of t)e[n.get(r.propDefId)??r.propDefId]=r.value;return e}let r=e.name;return r?.includes(`=`)?Fi(r):{}}function gf(e){if(!e||typeof e!=`object`)return null;let t=e;if(typeof t.sessionID!=`number`||typeof t.localID!=`number`)return null;let n={sessionID:t.sessionID,localID:t.localID};return li(n)?null:J(n)}function _f(e){return typeof e==`string`?e:null}function vf(e){return typeof e==`string`?e:``}function yf(e){return typeof e==`boolean`&&e}function bf(e){let t=e.symbolLinks??[];return{componentKey:_f(e.componentKey),sourceLibraryKey:_f(e.sourceLibraryKey),publishId:gf(e.publishID),overrideKey:gf(e.overrideKey),sharedSymbolVersion:_f(e.sharedSymbolVersion),publishedVersion:_f(e.publishedVersion),isPublishable:yf(e.isPublishable),isSymbolPublishable:yf(e.isSymbolPublishable),isExposedInstance:yf(e.propsAreBubbled),symbolDescription:vf(e.symbolDescription),symbolLinks:t.filter(e=>typeof e.uri==`string`).map(e=>({uri:e.uri,displayName:e.displayName,displayText:e.displayText})),variantPropSpecs:mf(e)}}function xf(e){return Sd(e.type)===`COMPONENT_SET`||!!e.componentPropDefs?.some(e=>e.type===`VARIANT`)||tu(e,Br.nodeType)===`COMPONENT_SET`}function Sf(e){return{stackMode:e.stackMode,stackSpacing:e.stackSpacing,stackPadding:e.stackPadding,stackPaddingRight:e.stackPaddingRight,stackPaddingBottom:e.stackPaddingBottom,stackCounterAlign:e.stackCounterAlign,stackJustify:e.stackJustify,stackCounterAlignItems:e.stackCounterAlignItems,stackPrimaryAlignItems:e.stackPrimaryAlignItems,stackPrimarySizing:e.stackPrimarySizing,stackCounterSizing:e.stackCounterSizing,stackVerticalPadding:e.stackVerticalPadding,stackHorizontalPadding:e.stackHorizontalPadding,stackWrap:e.stackWrap,stackPositioning:e.stackPositioning,stackChildPrimaryGrow:e.stackChildPrimaryGrow,stackChildAlignSelf:e.stackChildAlignSelf,stackCounterSpacing:e.stackCounterSpacing,bordersTakeSpace:e.bordersTakeSpace,stackReverseZIndex:e.stackReverseZIndex}}function Cf(e){let t=i();return t.fig.layout=Sf(e),t}function wf(e,t){return{format:`fig`,id:e.guid?J(e.guid):null,orderKey:e.parentIndex?.position??null,editedFields:[],fig:{...Df(e,t),...Of(e,t),layout:Sf(e)}}}function Tf(e,t){if(e instanceof Uint8Array)return e;if(Array.isArray(e))return e.map(e=>Tf(e,t));if(!e||typeof e!=`object`)return e;let n={};for(let[r,i]of Object.entries(e))if((r===`commandsBlob`||r===`vectorNetworkBlob`)&&typeof i==`number`){let e=t[i];n[r]=e==null?i:{__openPencilFigmaBlob:e instanceof Uint8Array?e:new Uint8Array(Object.values(e))}}else n[r]=Tf(i,t);return n}var Ef=`styleIdForFill.styleIdForStrokeFill.styleIdForText.styleIdForEffect.styleIdForGrid.styleType.componentPropAssignments.backgroundPaints.layoutGrids.exportSettings.componentPropDefs.componentPropRefs.variantPropSpecs.stateGroupPropertyValueOrders.isStateGroup.version.sourceLibraryKey.userFacingVersion.description.key.sortPosition.detachedSymbolId.documentColorProfile.variableConsumptionMap.variableModeBySetMap.parameterConsumptionMap.editInfo.backgroundColor.blendMode.pageType.isPageDivider.guides.handoffStatusMap.annotationCategories.miterLimit.mask.maskType.maskIsOutline.strokeWeight.strokeJoin.borderStrokeWeightsIndependent.borderTopWeight.borderRightWeight.borderBottomWeight.borderLeftWeight.minSize.maxSize.gridRows.gridColumns.gridRowAnchor.gridColumnAnchor.gridColumnsSizing.gridRowsSizing.gridChildVerticalAlign.gridChildHorizontalAlign.textAutoResize.textAlignHorizontal.textAlignVertical.textData.lineHeight.fontName.fontSize.letterSpacing.textTracking.fontVersion.emojiImageSet.textUserLayoutVersion.textExplicitLayoutVersion.fontVariations.detachOpticalSizeFromFontSize.fontVariantCommonLigatures.fontVariantContextualLigatures.toggledOnOTFeatures.toggledOffOTFeatures.leadingTrim.textDecorationFillPaints.textUnderlineOffset.textDecorationThickness.textDecorationStyle.semanticWeight.semanticItalic.maxLines.textPathStart.derivedTextData.fillPaints.strokePaints.effects.sectionStatusInfo.prototypeStartNodeID.prototypeInteractions.transitionInfo.codeSyntax.lockMode.slideThemeMap.isSoftDeleted.brushType.scatterStrokeSettings.vectorOperationVersion.vectorData.fillGeometry.strokeGeometry`.split(`.`);function Df(e,t){let n={};for(let r of Ef){let i=e[r];i!==void 0&&(n[r]=Tf(i,t))}return{rawSize:e.size?{...e.size}:null,rawTransform:e.transform?{...e.transform}:null,rawNodeFields:n}}function Of(e,t){let n=e.symbolData;return{symbolOverrides:Tf(n?.symbolOverrides??[],t),componentPropAssignments:Tf(e.componentPropAssignments??[],t),derivedSymbolData:Tf(e.derivedSymbolData??[],t),derivedSymbolDataLayoutVersion:typeof e.derivedSymbolDataLayoutVersion==`number`?e.derivedSymbolDataLayoutVersion:null,uniformScaleFactor:typeof n?.uniformScaleFactor==`number`?n.uniformScaleFactor:null}}function kf(e){let t=e.symbolData;return t?.symbolID?J(t.symbolID):null}var Af=0,jf=1,Mf=2,Nf=4;function Pf(e){switch(e){case`M`:case`L`:return 1+2*Float32Array.BYTES_PER_ELEMENT;case`C`:case`Q`:return 1+6*Float32Array.BYTES_PER_ELEMENT;case`Z`:return 1;default:return 0}}function Ff(e,t=1){let n=e.reduce((e,t)=>e+Pf(t.type),0),r=new Uint8Array(n),i=new DataView(r.buffer),a=0,o=e=>{i.setFloat32(a,(e??0)/t,!0),a+=Float32Array.BYTES_PER_ELEMENT},s=e=>e===void 0?void 0:-e,c=0,l=0;for(let t of e)switch(t.type){case`M`:r[a++]=jf,o(t.x),o(s(t.y)),c=t.x??0,l=t.y??0;break;case`L`:r[a++]=Mf,o(t.x),o(s(t.y)),c=t.x??0,l=t.y??0;break;case`C`:r[a++]=Nf,o(t.x1),o(s(t.y1)),o(t.x2),o(s(t.y2)),o(t.x),o(s(t.y)),c=t.x??0,l=t.y??0;break;case`Q`:{let e=t.x1??0,n=t.y1??0,i=t.x??0,u=t.y??0;r[a++]=Nf,o(c+2/3*(e-c)),o(s(l+2/3*(n-l))),o(i+2/3*(e-i)),o(s(u+2/3*(n-u))),o(i),o(s(u)),c=i,l=u;break}case`Z`:r[a++]=Af}return r}function If(e,t,n,r){if(t===1&&n===1)return e;let i=Math.cos(r),a=Math.sin(r),o=t*i*i+n*a*a,s=(n-t)*a*i,c=t*a*a+n*i*i;return u(e,o,s,s,c)}function Lf(e){let t=mc(e.axis);return t===void 0?{axisName:e.axis,value:e.value}:{axisTag:t,axisName:e.axis,value:e.value}}function Rf(e,t,n){t.textDecoration&&(e.textDecoration=t.textDecoration),t.textDecorationStyle&&(e.textDecorationStyle=t.textDecorationStyle),t.textDecorationThickness!=null&&(e.textDecorationThickness={value:t.textDecorationThickness,units:`PIXELS`}),t.textDecorationSkipInk!==void 0&&(e.textDecorationSkipInk=t.textDecorationSkipInk),t.textUnderlineOffset!=null&&(e.textUnderlineOffset={value:t.textUnderlineOffset,units:`PIXELS`}),t.textDecorationFills&&t.textDecorationFills.length>0&&(e.textDecorationFillPaints=t.textDecorationFills.map(n))}function zf(e,t,n,r,i){let a={styleID:e};return a.fontName={family:fe(t.fontFamily??n.fontFamily),style:zu(n,t,i),postscript:``},t.fontSize!==void 0&&(a.fontSize=t.fontSize),t.fontVariations&&t.fontVariations.length>0&&(a.fontVariations=t.fontVariations.map(Lf)),t.opticalSizeFromFontSize!==void 0&&(a.detachOpticalSizeFromFontSize=!t.opticalSizeFromFontSize),t.fontFeatures&&t.fontFeatures.length>0&&fc(a,t.fontFeatures),t.letterSpacing!==void 0&&(a.letterSpacing=qu(t.letterSpacing)),t.lineHeight!==void 0&&(a.lineHeight=Ku(t.lineHeight)),Rf(a,t,r),t.textCase&&(a.textCase=t.textCase),t.fills&&t.fills.length>0&&(a.fillPaints=t.fills.map(r)),a}function Bf(e){let t=Array.from({length:e.text.length}).fill(0),n=new Map,r=1;for(let i of e.styleRuns){let e=JSON.stringify(i.style),a=n.get(e);a||(a={id:r++,style:i.style},n.set(e,a));for(let e=i.start;e<i.start+i.length&&e<t.length;e++)t[e]=a.id}return{charIds:t,styleMap:n}}function Vf(e){return[...Bf(e).styleMap.values()]}function Hf(e){return Bf(e).charIds}function Uf(e,t,n=Lu){let{charIds:r,styleMap:i}=Bf(e),a=[...i.values()].map(({id:r,style:i})=>zf(r,i,e,t,n)),o=od(e,i.size+1),s=[...a,...o.overrides],c={characters:e.text,lines:o.lines};return e.styleRuns.length>0&&(c.characterStyleIDs=r),s.length>0&&(c.styleOverrideTable=s),c}function Wf(e){return{layoutSize:{x:e.node.width,y:e.node.height},baselines:e.baselines,glyphs:e.glyphs,...e.decorations?{decorations:e.decorations}:{},fontMetaData:e.fontMetaData,logicalIndexToCharacterOffsetMap:e.logicalIndexToCharacterOffsetMap,derivedLines:[{directionality:`LTR`}],truncationStartIndex:-1,truncatedHeight:-1}}var Gf=[{type:`Z`}];function Kf(e,t){let n=Ts(t),r=e.glyphBlobMap.get(n);if(r!==void 0)return r;let i=e.blobs.push(t)-1;return e.glyphBlobMap.set(n,i),i}function qf(e,t,n){let r=[],i=new Set,o=o=>{let s=fe(o.fontFamily??e.fontFamily),c=o.fontWeight??e.fontWeight,l=o.italic??e.italic,u=zu(e,o,n);i.has(`${s}|${u}`)||(i.add(`${s}|${u}`),r.push({key:{family:s,style:u,postscript:``},fontLineHeight:1.2,fontDigest:t.get(`${s}|${a({fontWeight:c,italic:l,fontStyle:he(e,o)})}`),fontStyle:l?`ITALIC`:`NORMAL`,fontWeight:c}))};o({});for(let t of e.styleRuns)o(t.style);return r}function Jf(e,t){return e.glyphs.map(e=>({commandsBlob:e.commands?Kf(t,Ff(e.commands.length>0?e.commands:Gf,e.fontSize)):void 0,position:{x:e.x,y:e.y},fontSize:e.fontSize,firstCharacter:e.firstCharacter,advance:e.fontSize>0?e.advance/e.fontSize:0,rotation:0,...nc(e)}))}function Yf(e){return e.some(({glyph:e})=>(e.rotation??0)!==0)?[e]:Object.values(_e(e,({glyph:e})=>String(e.y))).sort((e,t)=>e[0].glyph.y-t[0].glyph.y)}function Xf(e,t){let n=Ie(e)||t.some(e=>e.firstCharacter!==void 0);return t.map((e,t)=>e.firstCharacter??(n?void 0:t))}function Zf(e,t,n){let r=t.flatMap(({character:e})=>e===void 0?[]:[e]);return r.length>0?se(r):n===void 0?0:qe(e.text)[Ke(e.text,n)+1]?.start??e.text.length}function Qf(e,t){let n=ge(e.lineHeight,e.fontSize)??Math.ceil(e.fontSize*1.2),r=Array.from({length:e.text.length},()=>0),i=Xf(e,t),a=Yf(t.map((e,t)=>({glyph:e,character:i[t]}))),o=[],s;for(let t of a){o.push(Zf(e,t,s));for(let{character:e}of t)e!==void 0&&(s=Math.max(s??0,e));t.every(({character:e})=>e===void 0)&&(s=o.at(-1))}return{baselines:a.map((t,i)=>{let a=t.filter(({character:e})=>e!==void 0),s=a.length?se(a.map(({glyph:e})=>e.x)):re(t.map(({glyph:e})=>e.x+(e.advance??0)));for(let{glyph:e,character:t}of a)t!==void 0&&t<r.length&&(r[t]=e.x-s);return{firstCharacter:o[i],endCharacter:o[i+1]??e.text.length,position:{x:s,y:t[0].glyph.y},width:e.width,lineY:i*n,lineHeight:n,lineAscent:Math.max(n-e.fontSize*.2,0)}}),logicalIndexToCharacterOffsetMap:r}}function $f(e,t){return e.fontSize<=0?0:e.advance===void 0?t?Math.max(t.x-e.x,0)/e.fontSize:0:e.advance*(e.scaleX??1)/e.fontSize}function ep(e,t,n){let r=Xf(e,t);return t.map((e,i)=>{let a=t[i+1],o=i+1<t.length&&a.y===e.y&&(a.rotation??0)===(e.rotation??0);return{commandsBlob:Kf(n,If(e.commandsBlob,e.scaleX??1,e.scaleY??1,e.rotation??0)),position:{x:e.x,y:e.y},fontSize:e.fontSize,firstCharacter:r[i],advance:$f(e,o?a:void 0),rotation:e.rotation??0,...nc(e)}})}function tp(e,t,n){let r=n.textDecorations(e,t);if(r.length===0)return;let i=Hf(e),a=_e(r,e=>String(i[e.firstCharacter]??0));return Object.entries(a).map(([e,t])=>({rects:t.map(({x:e,y:t,width:n,height:r})=>({x:e,y:t,w:n,h:r})),styleID:Number(e)}))}function np(e,t){try{return t.shapeText(e)}catch(t){return console.warn(`Writing "${e.name}" without glyphs; text shaping failed:`,t),null}}function rp(e,t){let n=qf(e,t.digestMap,t.fontStyleName??Lu),r=e.derivedTextGlyphs??[];if(r.length>0)return Wf({node:e,glyphs:ep(e,r,t),decorations:e.textPathData?void 0:tp(e,r,t),fontMetaData:n,...Qf(e,r)});let i=e.textPathData?null:np(e,t);return Wf({node:e,glyphs:i?Jf(i,t):[],decorations:i?tp(e,i.glyphs,t):void 0,fontMetaData:n,baselines:i?.baselines??[],logicalIndexToCharacterOffsetMap:i?.logicalIndexToCharacterOffsetMap??[]})}function ip(e){let t=new Map;for(let n of e.getAllNodes()){if(n.sharedStyleType===null||!n.source.id)continue;let e=al(n);typeof e.key==`string`&&t.set(n.source.id,{assetRef:{key:e.key,...typeof e.version==`string`?{version:e.version}:{}}})}return t}function ap(e,t){e.styleNodeIds||=new Map([...pe(e.graph)].map(([e,t])=>[e,t.id]));let n=e.styleNodeIds.get(t);return(n?e.nodeIdToGuid?.get(n):void 0)??e.nodeIdToGuid?.get(t)??ui(t)}function op(e,t){return e.styleReferences??=ip(e.graph),e.styleReferences.get(t)??{guid:ap(e,t)}}var sp=0x7fffffff;function cp(e,{wholeParts:t=!1}={}){if(!/^\d+:\d+$/.test(e))return null;let n=ui(e);if(li(n))return null;let r=t?ci.sessionID:sp;return n.sessionID<=r&&n.localID<=r?n:null}function lp(e,t){let n=new Set,r=t;for(;!n.has(r);){n.add(r);let t=e.graph.getNode(r);if(t?.type!==`INSTANCE`||!t.componentId)return r;r=t.componentId}return t}function up(e,t,n){let r=e.graph.getNode(t);if(!r)return;let i=e.nodeIdToGuid?.get(t);if(i)return i;let a=!r.source.id||!e.recordOwners||e.recordOwners.get(r.source.id)===t,o=r.source.id&&a?cp(r.source.id):null;if(o&&e.assignedGuidValues){let r=`${o.sessionID}:${o.localID}`;if(e.assignedGuidValues.has(r)){let r={sessionID:1,localID:n.value++};return e.nodeIdToGuid?.set(t,r),e.assignedGuidValues.add(`${r.sessionID}:${r.localID}`),r}}let s=o??{sessionID:1,localID:n.value++};return e.nodeIdToGuid?.set(t,s),e.assignedGuidValues?.add(`${s.sessionID}:${s.localID}`),s}function dp(e,t,n){let r=e.propertyIdToGuid.get(t);if(r)return r;let i=cp(t);if(i)return i;let a={sessionID:1,localID:n.value++};return e.propertyIdToGuid.set(t,a),e.assignedGuidValues?.add(`${a.sessionID}:${a.localID}`),a}function fp(e,t,n){let r=e.graph.getNode(t);for(;r?.parentId;){if(r.parentId===n)return!0;r=e.graph.getNode(r.parentId)}return!1}function pp(e,t,n,r){let i=t.boundVariables[r];if(!i){if(!n.colorVar)return n;let{colorVar:e,...t}=n;return t}return{...n,colorVar:{dataType:`ALIAS`,resolvedDataType:`COLOR`,value:{alias:Fl(e.graph,i,e.varIdToGuid)}}}}function mp(e,t){return t.fills.map((n,r)=>pp(e,t,e.fillToKiwiPaint(n),`fills/${r}/color`))}function hp(e,t){return t.strokes.map((n,r)=>pp(e,t,e.fillToKiwiPaint(n),`strokes/${r}/color`))}function gp(e,t,n,r=!1){let i=t=>Fl(e.graph,t,e.varIdToGuid),a=zc(n);return n.map((n,o)=>{let s=a[o];if(s===null)return n;let c=Jl(n,s,t.boundVariables,i),l=t.effects.at(s);for(let i of dt){let a=Gl[i],o=n[a]?.value?.alias;r&&!c[a]&&o?.assetRef&&!o.guid&&(c[a]=n[a]),l&&t.boundVariables[Nt(s,i)]&&(i===`color`?c.color=e.safeColor(l.color):i===`radius`?c.radius=l.radius:i===`spread`?c.spread=l.spread:c.offset={...l.offset})}return c})}function _p(e,t){return gp(e,t,t.effects.map(t=>({type:vp[t.type],color:e.safeColor(t.color),offset:t.offset,radius:t.radius,spread:t.spread,visible:t.visible,blendMode:t.blendMode??`NORMAL`,showShadowBehindNode:t.showShadowBehindNode,...yp(t)})))}var vp={DROP_SHADOW:`DROP_SHADOW`,INNER_SHADOW:`INNER_SHADOW`,LAYER_BLUR:`FOREGROUND_BLUR`,BACKGROUND_BLUR:`BACKGROUND_BLUR`,FOREGROUND_BLUR:`FOREGROUND_BLUR`,GLASS:`GLASS`,NOISE:`NOISE`,TEXTURE:`GRAIN`};function yp(e){return e.type===`GLASS`?bp(e.glass??A):e.type===`NOISE`?xp(e.noise??R,e.color):e.type===`TEXTURE`?Sp(e.texture??de):e.progressive?{blurOpType:`PROGRESSIVE`,startRadius:e.progressive.startRadius,startOffset:{...e.progressive.startOffset},endOffset:{...e.progressive.endOffset}}:{}}function bp(e){return{refractionRadius:e.depth,specularAngle:e.lightAngle,specularIntensity:e.lightIntensity,bevelSize:1,chromaticAberration:e.dispersion,refractionIntensity:e.refraction}}function xp(e,t){let n={noiseType:e.noiseType,noiseSize:{...e.noiseSize},density:e.density};return e.noiseType===`DUOTONE`&&(n.secondaryColor={...e.secondaryColor??t}),e.noiseType===`MULTITONE`&&(n.opacity=e.opacity??1),e.seed!==void 0&&(n.seed=e.seed),n}function Sp(e){let t={noiseSize:{...e.noiseSize},clipToShape:e.clipToShape};return e.seed!==void 0&&(t.seed=e.seed),t}function Cp(e,t){return n=>{let r=e.graph.getNode(n);return(r?.overrideKey?cp(r.overrideKey):null)??up(e,n,t)}}function wp(e,t,n){let r=t=>e.nodeIdToGuid?.get(t)??ui(t),i=n.hyperlink;i&&(t.hyperlink=i.type===`URL`?{url:i.value}:{guid:r(i.value)}),n.textStyleId!==void 0&&(t.styleIdForText=n.textStyleId?op(e,n.textStyleId):{guid:{...ci}}),n.fillStyleId!==void 0&&(t.styleIdForFill=n.fillStyleId?op(e,n.fillStyleId):{guid:{...ci}});let a=Nl(n.boundVariables??{},e.graph,e.varIdToGuid);a.length>0&&(t.parameterConsumptionMap={entries:a})}function Tp(e,t,n){let r=n.styleOverrideTable;if(!r)return;let i=new Map(Vf(t).map(({id:e,style:t})=>[e,t]));for(let t of r){let n=i.get(t.styleID);n&&wp(e,t,n)}}function Ep(e,t,n){e.serializeTextProps(t,n,e.graph,e.fontDigestMap,e.blobs,e.glyphBlobMap),n.textData&&Tp(e,t,n.textData)}var Dp=4e7;function Op(e){return{guids:[{sessionID:Dp,localID:e}]}}function kp(e){let t=e.guidPath?.guids;if(t?.length===1&&t[0].sessionID===4e7)return t[0].localID}function Ap(e){let t=new Map;for(let n of e?.overrides??[]){let e=kp(n);e!==void 0&&t.set(e,n)}return t}function jp(e){return Ap(e.nodeGenerationData)}function Mp(e){return Ap(e.derivedImmutableFrameData)}function Np(e,t,n){let{guidPath:r,...i}=ul(t??{}),a={...i,type:e};return n?.size&&(a.size=ul(n.size)),n?.transform&&(a.transform=ul(n.transform)),n?.vectorData&&(a.vectorData=ul(n.vectorData)),n?.derivedTextData&&(a.derivedTextData=ul(n.derivedTextData)),a}function Pp(e){return{size:{x:e.width,y:e.height},transform:{m00:1,m01:0,m02:e.x,m10:0,m11:1,m12:e.y}}}function Fp(e,t,n){let r={};Ep(e,n,r);let{derivedTextData:i,...a}=r,o={...a,guidPath:Op(t),visible:n.visible,fillPaints:mp(e,n)},s={guidPath:Op(t),...Pp(n)};return i&&(s.derivedTextData=i),{entry:o,derived:s}}function Ip(e,t){return e.text===``||(t.derivedTextData?.glyphs?.length??0)>0}var Lp={line:0,label:1,labelBackground:2},Rp=[`guid`,`parentIndex`,`phase`,`type`,`name`,`visible`,`opacity`,`blendMode`,`locked`,`size`,`transform`,`autoRename`,`frameMaskDisabled`,`exportSettings`,`pluginData`,`pluginRelaunchData`];function zp(e,t){return Array.isArray(e)?e.map(({position:e,axis:n})=>({position:{x:(e?.x??0)-t.x,y:(e?.y??0)-t.y},direction:n?.x?`HORIZONTAL`:`VERTICAL`})):[]}function Bp(e,t){let n=zp(e,t),r=n.at(0),i=n.at(1);return r&&i?[r.position,i.position]:null}function Vp(e,t){return e.map(({position:e,direction:n})=>({position:{x:e.x+t.x,y:e.y+t.y},axis:n===`HORIZONTAL`?{x:1,y:0}:{x:0,y:1}}))}var Hp=new Set([`MIDDLE_TO_START`,`MIDDLE_TO_END`]),Up=new Set([`NONE`,`ABOVE`,`BELOW`]);function Wp(e){if(!e||typeof e!=`object`)return null;let{section:t,offset:n,offAxisOffset:r}=e;return!t||!Hp.has(t)||typeof n!=`number`?null:{section:t,offset:n,offAxis:r&&Up.has(r)?r:`NONE`}}var Gp=new Set([`NONE`,`AUTO`,`AUTO_HORIZONTAL`,`TOP`,`RIGHT`,`BOTTOM`,`LEFT`,`CENTER`,`EDGE`,`ABSOLUTE`]),Kp=new Set([`NONE`,`ROUND`,`SQUARE`,`ARROW_LINES`,`ARROW_EQUILATERAL`,`TRIANGLE_FILLED`,`DIAMOND_FILLED`,`CIRCLE_FILLED`]),qp=new Set([`ELBOWED`,`STRAIGHT`,`CURVED`]);function Jp(e){return e&&Gp.has(e)?e:`NONE`}function Yp(e,t){return typeof e==`string`&&Kp.has(e)?e:t}function Xp(e){let t=e??{},n=t.endpointNodeID;return{sourceId:n&&!li(n)?J(n):null,magnet:Jp(t.magnet),position:{x:t.position?.x??0,y:t.position?.y??0}}}function Zp(e,t,n){let r=e.sourceId===null?null:n(e.sourceId)??null;return r||e.sourceId===null?{nodeId:r,magnet:e.magnet,position:e.position}:{nodeId:null,magnet:`NONE`,position:t??e.position}}function Qp(e,t,n,r){let i=Ee(e,t);e.updateNode(t.id,{connectorStart:Zp(Xp(n.connectorStart),i?.start,r),connectorEnd:Zp(Xp(n.connectorEnd),i?.end,r)})}function $p(e,t,n,r){let{nodeType:i,name:a,...o}=of(Np(e,t,n),r,`occurrence`);return o}function em(e,t,n,r){let i=jp(n),a=Mp(n),{line:o,label:s,labelBackground:c}=Lp,l=n.connectorLineStyle;e.updateNode(t.id,{fills:[],strokes:[],connectorLineType:typeof l==`string`&&qp.has(l)?l:`ELBOWED`,connectorStartCap:Yp(n.connectorStartCap,`ROUND`),connectorEndCap:Yp(n.connectorEndCap,`ARROW_LINES`),connectorControlPoints:zp(n.connectorControlPoints,t),connectorCurveHandles:Bp(n.connectorBezierControlPoints,t),connectorLabelPosition:Wp(n.connectorTextMidpoint)});let u=i.get(s)?.textData?.characters??``,d=$p(`RECTANGLE`,i.get(c),a.get(c),r),f=$p(`TEXT`,i.get(s),a.get(s),r);be(e,t,{line:$p(`VECTOR`,i.get(o),a.get(o),r),labelBackground:{...d,visible:u!==``},label:{...f,x:(f.x??0)+(d.x??0),y:(f.y??0)+(d.y??0),visible:u!==``}})}function tm(e,t,n){let r=t?.nodeId?e.nodeIdToGuid?.get(t.nodeId):void 0;return t&&(r||!t.nodeId)?{endpointNodeID:r??{...ci},position:{...t.position},magnet:t.magnet}:{endpointNodeID:{...ci},position:{...n??{x:0,y:0}},magnet:`NONE`}}function nm(e,t,n){let r=new Map(e.flatMap(e=>e.guid?[[J(e.guid),e]]:[]));for(let[e,i]of n){let a=t.getNode(e),o=r.get(J(i));if(a?.type===`CONNECTOR`&&o?.type===`CONNECTOR`)for(let[e,t]of[[`connectorStart`,a.connectorStart],[`connectorEnd`,a.connectorEnd]]){let i=t?.nodeId?n.get(t.nodeId):void 0;t&&i&&r.has(J(i))&&(o[e]={endpointNodeID:{...i},position:{...t.position},magnet:t.magnet})}}}function rm(e,t,n){let r=Qe(n,Rp),i=Se(e.graph,t);if(!i)return r;let a=Ee(e.graph,t);if(r.connectorStart=tm(e,t.connectorStart,a?.start),r.connectorEnd=tm(e,t.connectorEnd,a?.end),r.connectorLineStyle=t.connectorLineType,r.connectorStartCap=t.connectorStartCap,r.connectorEndCap=t.connectorEndCap,t.connectorControlPoints.length>0&&(r.connectorControlPoints=Vp(t.connectorControlPoints,t)),t.connectorCurveHandles&&(r.connectorBezierControlPoints=Vp(t.connectorCurveHandles.map(e=>({position:e,direction:`HORIZONTAL`})),t)),t.connectorLabelPosition){let{section:e,offset:n,offAxis:i}=t.connectorLabelPosition;r.connectorTextMidpoint={section:e,offset:n,offAxisOffset:i}}r.connectorType=`MANUAL`,r.connectorVersion=1;let{line:o,label:s,labelBackground:c}=i,l={guidPath:Op(Lp.line),strokePaints:hp(e,o),strokeWeight:o.strokes[0]?.weight??o.strokeWeight,strokeCap:`ROUND`,cornerRadius:o.cornerRadius,dashPattern:[...o.dashPattern]},{entry:u,derived:d}=Fp(e,Lp.label,s);r.nodeGenerationData={overrides:[l,u,{guidPath:Op(Lp.labelBackground),visible:c.visible,fillPaints:mp(e,c),cornerRadius:c.cornerRadius}],useFineGrainedSyncing:!1,diffOnlyRemovals:[]};let f={};return e.serializeGeometry(o,f,e.blobs,t=>op(e,t)),d.transform={m00:1,m01:0,m02:s.x-c.x,m10:0,m11:1,m12:s.y-c.y},f.vectorData&&Ip(s,d)&&(r.derivedImmutableFrameData={overrides:[{guidPath:Op(Lp.line),...Pp(o),vectorData:f.vectorData},d,{guidPath:Op(Lp.labelBackground),...Pp(c)}],version:1}),r}var im={read:em,link:Qp,write:rm};function am(e,t){if(t.type!==`COMPONENT`||!t.parentId)return;let n=e.getNode(t.parentId);return n?.type===`COMPONENT_SET`?n:void 0}function om(e,t){let n=e.closest(t.id,n=>n===t?!!am(e,n):n.type===`INSTANCE`||!!am(e,n));return n?.type===`INSTANCE`?sm(e,n):n}function sm(e,t){if(t.type!==`INSTANCE`)return;let n=vt(e,t);return n&&am(e,n)?n:void 0}function cm(e,t){let n=[...t].map(([t,n])=>({id:ui(t),parentPropDefId:ui(n),keptBy:e.id}));e.source={...e.source,fig:{...e.source.fig,rawNodeFields:{...e.source.fig.rawNodeFields,componentPropDefs:n}}}}function lm(e,t,n){let r=new Map,i=t=>{let i=r.get(t.id);if(!i){let a=am(e,t),o=new Set(a?.componentPropertyDefinitions.map(e=>e.id));i=new Map([...n(t)].filter(([,e])=>o.has(e))),r.set(t.id,i)}return i};for(let n of t){let t=am(e,n)?i(n):void 0;if(t?.size&&(n.componentPropertyDefinitions=n.componentPropertyDefinitions.filter(e=>!t.has(e.id)),cm(n,t)),n.componentPropertyReferences.length>0){let t=om(e,n),r=t?i(t):void 0;r?.size&&(n.componentPropertyReferences=n.componentPropertyReferences.map(e=>{let t=r.get(e.propertyId);return t?{...e,propertyId:t}:e}))}let r=sm(e,n),a=r?i(r):void 0;a?.size&&(n.componentPropertyAssignments=Object.fromEntries(Object.entries(n.componentPropertyAssignments).map(([e,t])=>[a.get(e)??e,t])))}}function um(e,t,n,r){if(n.id===t.id&&t.componentId){let e=r(t.componentId);return e?[e]:void 0}let i=[],a=n.parentId?e.getNode(n.parentId):void 0;for(;a&&a.id!==t.id;)a.type===`INSTANCE`&&i.unshift(a),a=a.parentId?e.getNode(a.parentId):void 0;if(!a)return;let o=[],s=t;for(let t of[...i,n]){let n=fm(e,dm(s,t));if(!n)return;let i=r(n);if(!i)return;o.push(i),s=t}return o}function dm(e,t){return ae(e.instanceOverrides,e.id,t)??null}function fm(e,t){let n=new Set,r=t?e.getNode(t):void 0;for(;r;){let t=r.parentId?bt(e,r.parentId):void 0;if(!t)return r.id;if(n.has(r.id))return;n.add(r.id);let i=dm(t,r);r=i?e.getNode(i):void 0}}function pm(e,t,n,r,i){let a=e=>e.map(e=>`${e.sessionID}:${e.localID}`).join(`/`),o=new Map,s=[];for(let e of r){if(!e.guidPath?.guids?.length){s.push(e);continue}let t=a(e.guidPath.guids);o.set(t,{...o.get(t),...e})}let c=new Set,l=r=>{for(let s of e.getChildren(r.id)){let r=um(e,t,s,n);if(!r)throw Error(`Missing instance geometry address for ${s.id} under ${t.id}`);let u=a(r);if(c.has(u))throw Error(`Ambiguous instance geometry address ${u} under ${t.id}`);c.add(u),o.set(u,{...o.get(u),guidPath:{guids:r},...i(s)}),yt(e,s)||l(s)}};return l(t),[...s,...o.values()]}var mm=new WeakMap;function hm(e,t){let n=mm.get(e.propertyCopyGuids);n||(n=new Map,mm.set(e.propertyCopyGuids,n));let r=n.get(t.id);if(!r){let i=e.graph.getChildren(t.id).flatMap(e=>e.type===`COMPONENT`?e.componentPropertyDefinitions.filter(e=>e.type!==`VARIANT`):[]);r=N([...t.componentPropertyDefinitions,...i],e=>e.id),n.set(t.id,r)}return r}function gm(e,t,n){return hm(e,t).some(e=>e.id===n&&e.type!==`VARIANT`)}function _m(e,t,n,r){let i=e.propertyCopyGuids,a=`${t.id}\0${n}`,o=i.get(a);if(o)return o;let s=J(dp(e,n,r)),c=al(t).componentPropDefs,l=(Array.isArray(c)?c:[]).find(e=>e.id&&e.parentPropDefId&&e.keptBy===t.id&&J(e.parentPropDefId)===s)?.id,u=l??{sessionID:1,localID:r.value++};return l||e.assignedGuidValues?.add(`${u.sessionID}:${u.localID}`),i.set(a,u),u}function vm(e){let t=[];for(let n of e.getAllNodes()){if(!am(e,n))continue;let r=al(n).componentPropDefs;for(let e of Array.isArray(r)?r:[])e.id&&e.parentPropDefId&&t.push(J(e.id))}return t}function ym(e,t,n){let r=am(e.graph,t);return r?hm(e,r).flatMap(r=>r.type===`VARIANT`?[]:[{id:_m(e,t,r.id,n),parentPropDefId:dp(e,r.id,n)}]):null}function bm(e,t,n,r){let i=t&&am(e.graph,t);return t&&i&&gm(e,i,n)?_m(e,t,n,r):dp(e,n,r)}function xm(e,t,n,r){return bm(e,om(e.graph,t),n,r)}function Sm(e,t,n,r){return bm(e,sm(e.graph,t),n,r)}function Cm(e){return e.symbolData}function wm(e){return Cm(e)?.symbolOverrides??[]}function Tm(e){return e.derivedSymbolData??[]}function Em(e){return Cm(e)?.uniformScaleFactor??1}function Dm(e,t,n){t(e,n);for(let n of wm(e))Dm(n,t,n)}var Om=ci;function km(e){let t=e?.slotContentIdValue?.guid;if(t)return li(t)?void 0:t}function Am(e){return{value:{slotContentIdValue:{guid:e}},dataType:`SLOT_CONTENT_ID`,resolvedDataType:`SLOT_CONTENT_ID`}}function jm(e){let t={varValue:Am({...Om})},n=e.slotSettings;if(!n)return t;let r={stretchChildOnInsert:n.stretchChildOnInsert,displayByDefault:n.displayEmptyByDefault,allowPreferredValuesOnly:n.allowPreferredValuesOnly};return n.minChildren!==void 0&&(r.minChildren=n.minChildren),n.maxChildren!==void 0&&(r.maxChildren=n.maxChildren),t.slotPropConfig=r,t}function Mm(e,t,n){let r=t=>{for(let i of e.graph.getChildren(t.id)){if(ft(i)===n&&yt(e.graph,i))return i;if(i.type===`INSTANCE`)continue;let t=r(i);if(t)return t}};return r(t)}function Nm(e,t,n,r,i){let a=e.slotContentRecords,o=Mm(e,t,n);if(!a||!o)return null;let s=e.sceneNodeToKiwi(o,{...Om},0,i,e),c=s.at(0);return c?.guid?(Pm(c),I(a,s),{defID:r,varValue:Am(c.guid)}):null}function Pm(e){e.isSlotContent=!0,Reflect.deleteProperty(e,`componentPropRefs`);let t=e.parameterConsumptionMap?.entries?.filter(e=>e.variableField!==`SLOT_CONTENT_ID`);t?.length?e.parameterConsumptionMap={entries:t}:Reflect.deleteProperty(e,`parameterConsumptionMap`)}function Fm(e,t,n,r){let i=n;for(let n of e)n.isSlotContent===!0&&(n.parentIndex={guid:t,position:r(i++)})}function Im(e,t,n,r){if(e===`BOOLEAN`)return{boolValue:t===`true`};if(e===`INSTANCE_SWAP`){let e=n.graph.getNode(t),i=e?up(n,e.id,r):cp(t);return i?{guidValue:i}:{textValue:{characters:t}}}return{textValue:{characters:t}}}function Lm(e,t,n,r){let i=Im(e,t,n,r);return e===`BOOLEAN`?{value:{boolValue:t===`true`},dataType:`BOOLEAN`,resolvedDataType:`BOOLEAN`}:e===`INSTANCE_SWAP`&&`guidValue`in i?{value:{symbolIdValue:{guid:i.guidValue}},dataType:`SYMBOL_ID`,resolvedDataType:`SYMBOL_ID`}:{value:{textValue:t},dataType:`STRING`,resolvedDataType:`STRING`}}function Rm(e,t,n,r,i){let a=e.componentPropertyDefinitionsById.get(n);if(!a)return null;let o=Sm(e,t,n,i);return a.type===`SLOT`?Nm(e,t,n,o,i):{defID:o,value:Im(a.type,r,e,i),varValue:Lm(a.type,r,e,i)}}var zm={background:0,label:1},Bm=[`guid`,`parentIndex`,`phase`,`type`,`name`,`visible`,`opacity`,`blendMode`,`locked`,`size`,`transform`,`autoRename`,`frameMaskDisabled`,`exportSettings`,`pluginData`,`pluginRelaunchData`],Vm=[`textAutoResize`,`textTruncation`,`maxLines`],Hm=[`fillPaints`,`strokePaints`,`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`dashPattern`,`effects`,`styleIdForFill`,`styleIdForStrokeFill`,`styleIdForEffect`];function Um(e,t){if(!e)return{};let{guidPath:n,...r}=ul(e),i=of({...r,type:`RECTANGLE`},t,`occurrence`);return Qe(i,[`fills`,`strokes`,`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`dashPattern`,`cornerRadius`,`effects`,`fillStyleId`,`strokeStyleId`,`effectStyleId`])}function Wm(e,t,n){if(!e)return{};let{nodeType:r,name:i,...a}=of(Np(`TEXT`,e,t),n,`occurrence`);return{...a,...Ue}}function Gm(e,t,n,r){let{background:i,label:a}=zm,o=jp(n);e.updateNode(t.id,{...Um(o.get(i),r),shapeUserHeight:t.shapeUserHeight>0?t.shapeUserHeight:t.height,...Pe(t.shapeWithTextType,t.width,t.height)});let s=Mp(n).get(a);Be(e,t,Wm(o.get(a),s,r))}function Km(e,t,n){let r=et(e.graph,t);if(!r)return n;let i=Qe(n,Bm);i.shapeWithTextType=t.shapeWithTextType,t.shapeUserHeight>0&&(i.shapeUserHeight=t.shapeUserHeight),t.shapeTruncates&&(i.shapeTruncates=!0);let a=zm,o={guidPath:Op(a.background),...Qe(n,Hm),cornerRadius:t.cornerRadius},s=Fp(e,a.label,r);return i.nodeGenerationData={overrides:[o,d(s.entry,Vm)],useFineGrainedSyncing:!1,diffOnlyRemovals:[]},Ip(r,s.derived)&&(i.derivedImmutableFrameData={overrides:[{guidPath:Op(a.background),...Pp({...t,x:0,y:0})},s.derived],version:1}),i}var qm={read:Gm,write:Km},Jm={background:0,body:1,author:2},Ym=[`guid`,`parentIndex`,`phase`,`type`,`name`,`visible`,`opacity`,`blendMode`,`locked`,`size`,`transform`,`effects`,`autoRename`,`frameMaskDisabled`,`exportSettings`,`pluginData`,`pluginRelaunchData`];function Xm(e,t,n){let{nodeType:r,name:i,...a}=of(Np(`TEXT`,e,t),n,`occurrence`);return{...a,...Ge}}function Zm(e,t,n,r){let i=jp(n),a=Mp(n),{background:o,body:s,author:c}=Jm,l=Xm(i.get(s),a.get(s),r),u=Xm(i.get(c),a.get(c),r),d=i.has(c)?Re({fontSize:u.fontSize??0}):1;e.updateNode(t.id,{fills:Pc(i.get(o)?.fillPaints),...Ze(d)}),Xe(e,t,{scale:d},{body:l,author:u})}function Qm(e,t,n){let r=ze(e.graph,t);if(!r)return n;let i=Qe(n,Ym),a=mp(e,t),o=[{guidPath:Op(Jm.background),fillPaints:a,cornerRadius:0}],s=[{guidPath:Op(Jm.background),...Pp({...t,x:0,y:0})}],c=!0;for(let[t,n]of[[Jm.body,r.body],[Jm.author,r.author]]){let r=Fp(e,t,n);o.push(r.entry),s.push(r.derived),c&&=Ip(n,r.derived)}return i.nodeGenerationData={overrides:o,useFineGrainedSyncing:!1,diffOnlyRemovals:[]},c&&(i.derivedImmutableFrameData={overrides:s,version:1}),i}var $m={SHAPE_WITH_TEXT:qm,STICKY:{read:Zm,write:Qm},CONNECTOR:im};function eh(e){return $m[e]}function th(e,t){return(je(t)?.complete(e.graph,t)??!1)&&eh(t.type)!==void 0}function nh(e,t,n){return th(e,t)?eh(t.type)?.write(e,t,n)??null:null}function rh(e,t){let n=e.getNode(t);if(!n)return;let r=n.parentId?e.getNode(n.parentId):void 0;return r?.type===`COMPONENT_SET`?r.name:n.name}function ih(e,t,n,r){if(!t.componentId)return;let i=r.findIndex(({guidPath:e})=>S(e?.guids,n));(i!==-1&&`name`in r[i]||t.name!==rh(e,t.componentId))&&(i===-1?r.push({guidPath:{guids:n},name:t.name}):r[i]={...r[i],name:t.name})}var ah={guid:{...ci}},oh={name:{scene:[`name`],kind:`scalar`},opacity:{scene:[`opacity`],kind:`scalar`},fontSize:{scene:[`fontSize`],kind:`scalar`,length:!0},visible:{scene:[`visible`],kind:`visible`},variableModeBySetMap:{scene:[`variableModes`],kind:`variable-modes`},textData:{scene:[`text`,`styleRuns`,`textParagraphs`],kind:`text`},styleIdForText:{scene:[`textStyleId`],kind:`text-style`},fillPaints:{scene:[`fills`],kind:`paint`},strokePaints:{scene:[`strokes`],kind:`paint`},size:{scene:[`width`,`height`],kind:`size`,length:!0},stackSpacing:{scene:[`itemSpacing`],kind:`layout-distance`,length:!0},stackCounterSpacing:{scene:[`counterAxisSpacing`],kind:`layout-distance`,length:!0},stackHorizontalPadding:{scene:[`paddingLeft`],kind:`layout-distance`,length:!0},stackVerticalPadding:{scene:[`paddingTop`],kind:`layout-distance`,length:!0},stackPaddingRight:{scene:[`paddingRight`],kind:`layout-distance`,length:!0},stackPaddingBottom:{scene:[`paddingBottom`],kind:`layout-distance`,length:!0},textAutoResize:{scene:[`textAutoResize`],kind:`layout-mode`},stackChildPrimaryGrow:{scene:[`layoutGrow`],kind:`layout-mode`},stackPrimarySizing:{scene:[`primaryAxisSizing`],kind:`layout-mode`},stackCounterSizing:{scene:[`counterAxisSizing`],kind:`layout-mode`},stackChildAlignSelf:{scene:[`layoutAlignSelf`],kind:`layout-mode`},cornerRadius:{scene:[`cornerRadius`],kind:`node`,length:!0,absent:0},rectangleTopLeftCornerRadius:{scene:[`topLeftRadius`],kind:`node`,length:!0,absent:0},rectangleTopRightCornerRadius:{scene:[`topRightRadius`],kind:`node`,length:!0,absent:0},rectangleBottomRightCornerRadius:{scene:[`bottomRightRadius`],kind:`node`,length:!0,absent:0},rectangleBottomLeftCornerRadius:{scene:[`bottomLeftRadius`],kind:`node`,length:!0,absent:0},rectangleCornerRadiiIndependent:{scene:[`independentCorners`],kind:`node`,absent:!1},cornerSmoothing:{scene:[`cornerSmoothing`],kind:`node`,absent:0},strokeWeight:{scene:[`strokeWeight`],kind:`node`,length:!0},strokeAlign:{scene:[`strokeAlign`],kind:`node`,absent:`CENTER`},borderTopWeight:{scene:[`borderTopWeight`],kind:`node`,length:!0},borderRightWeight:{scene:[`borderRightWeight`],kind:`node`,length:!0},borderBottomWeight:{scene:[`borderBottomWeight`],kind:`node`,length:!0},borderLeftWeight:{scene:[`borderLeftWeight`],kind:`node`,length:!0},borderStrokeWeightsIndependent:{scene:[`independentStrokeWeights`],kind:`node`,absent:!1},strokeCap:{scene:[`strokeCap`],kind:`node`,absent:`NONE`},strokeJoin:{scene:[`strokeJoin`],kind:`node`,absent:`MITER`},miterLimit:{scene:[`strokeMiterLimit`],kind:`node`},dashPattern:{scene:[`dashPattern`],kind:`node`,length:!0,absent:[]},blendMode:{scene:[`blendMode`],kind:`node`,absent:`PASS_THROUGH`},effects:{scene:[`effects`],kind:`node`,absent:[]},locked:{scene:[`locked`],kind:`node`,absent:!1},layoutGrids:{scene:[`layoutGrids`],kind:`node`,absent:[]},styleIdForFill:{scene:[`fillStyleId`],kind:`node`,absent:ah},styleIdForStrokeFill:{scene:[`strokeStyleId`],kind:`node`,absent:ah},styleIdForEffect:{scene:[`effectStyleId`],kind:`node`,absent:ah},stackPrimaryAlignItems:{scene:[`primaryAxisAlign`],kind:`node`},stackCounterAlignItems:{scene:[`counterAxisAlign`],kind:`node`},stackPositioning:{scene:[`layoutPositioning`],kind:`node`},fontName:{scene:[`fontFamily`,`fontWeight`,`italic`,`fontStyle`],kind:`node`},fontVariations:{scene:[`fontVariations`],kind:`node`,absent:[]},detachOpticalSizeFromFontSize:{scene:[`opticalSizeFromFontSize`],kind:`node`,absent:!1},lineHeight:{scene:[`lineHeight`],kind:`node`,absent:{value:100,units:`PERCENT`}},letterSpacing:{scene:[`letterSpacing`],kind:`node`},paragraphSpacing:{scene:[`paragraphSpacing`],kind:`node`,length:!0,absent:0},textCase:{scene:[`textCase`],kind:`node`,absent:`ORIGINAL`},textDecoration:{scene:[`textDecoration`],kind:`node`,absent:`NONE`},textAlignHorizontal:{scene:[`textAlignHorizontal`],kind:`node`},textAlignVertical:{scene:[`textAlignVertical`],kind:`node`},textTruncation:{scene:[`textTruncation`],kind:`node`,absent:`DISABLED`},maxLines:{scene:[`maxLines`],kind:`node`}},sh=Object.entries(oh),ch=new Map(Object.entries(_e(sh.flatMap(([e,t])=>t.scene.map(n=>({scene:n,raw:e,field:t}))),e=>e.scene)).map(([e,t])=>[e,t.map(({raw:e,field:t})=>({raw:e,field:t}))]));function lh(e){return sh.flatMap(([t,n])=>n.kind===e?[t]:[])}lh(`scalar`);var uh=Object.fromEntries(lh(`layout-distance`).map(e=>[oh[e].scene[0],e])),dh=[`componentKey`,`sourceLibraryKey`,`publishID`,`publishedVersion`,`sharedSymbolVersion`,`isSymbolPublishable`,`variantPropSpecs`,`componentPropDefs`,`overrideKey`],fh=[`stackChildAlignSelf`,`stackChildPrimaryGrow`,`stackPositioning`,`horizontalConstraint`,`verticalConstraint`],ph=[...dh,...fh],mh=new Set([`id`,`parentId`,`childIds`,`source`,`componentId`,`overrideKey`,`instanceOverrides`]);function hh(e){return Object.fromEntries(Object.entries(e).filter(([,e])=>e===void 0||!gh(e,1)))}function gh(e,t){return typeof e==`number`&&typeof t==`number`?Math.abs(e-t)<=1e-9*Math.max(1,Math.abs(e),Math.abs(t)):Array.isArray(e)&&Array.isArray(t)?e.length===t.length&&e.every((e,n)=>gh(e,t[n])):w(e)&&w(t)?[...new Set([...Object.keys(e),...Object.keys(t)])].every(n=>gh(e[n],t[n])):S(e,t)}function _h(e,t){if(t===1)return e;let n=e=>Object.fromEntries(Object.entries(e).map(([e,n])=>[e,n&&n/t]));return{...e,...Tt(e,1/t,!0),variableBindingScales:n(e.variableBindingScales),variableAssignmentScales:n(e.variableAssignmentScales),componentScale:e.componentScale/t}}function vh(e,t,n,r,i){let a=_h(t,r),o={...a,variableBindingScales:hh(a.variableBindingScales),variableAssignmentScales:hh(a.variableAssignmentScales),componentPropertyReferences:a.componentPropertyReferences.map(e=>e.propertyId===i?.from?{...e,propertyId:i.to}:e)},s={...n,variableBindingScales:hh(n.variableBindingScales),variableAssignmentScales:hh(n.variableAssignmentScales)},c=new Set([...Object.keys(o),...Object.keys(s)]);for(let e of c)if(!mh.has(e)&&!gh(o[e],s[e]))return!1;if(t.type===`INSTANCE`&&t.componentId!==n.id&&t.componentId!==n.componentId)return!1;let l=e.getChildren(t.id),u=e.getChildren(n.id);return l.length===u.length&&l.every((t,n)=>vh(e,t,u[n],r))}function yh(e,t){return new Map(xt(e,t).flatMap(e=>{let t=ft(e);return t?[[t,e]]:[]}))}function bh(e,t,n){let r=n.parentId&&bt(e,n.parentId)||t,i=ae(r.instanceOverrides,r.id,n);return i?e.getNode(i):void 0}function xh(e,t,n,r){let i=e.graph,a=e.componentPropertyDefinitionsById.get(r)?.name,o=t?.type===`INSTANCE`&&a!==void 0?[...yh(i,t)].find(([t])=>{let n=e.componentPropertyDefinitionsById.get(t);return n?.type===`SLOT`&&n.name===a}):void 0;if(!o)return!0;let[s,c]=o;return!vh(i,n,c,n.componentScale/c.componentScale,{from:r,to:s})}function Sh(e,t,n,r){let i=bh(e.graph,t,n),a=yh(e.graph,n);return k(Object.entries(n.componentPropertyAssignments).map(([t,o])=>{let s=e.componentPropertyDefinitionsById.get(t);if(!s)return null;if(s.type===`SLOT`){let n=a.get(t);if(!n||!xh(e,i,n,t))return null}else if(o===(i?.type===`INSTANCE`?i.componentPropertyAssignments[t]??s.defaultValue:s.defaultValue))return null;return Rm(e,n,t,o,r)}))}function Ch(e,t,n){if(t.layoutMode!==`HORIZONTAL`&&t.layoutMode!==`VERTICAL`)return!1;let r=t.layoutMode===`HORIZONTAL`?`VERTICAL`:`HORIZONTAL`,i=n===`stackPrimarySizing`?t.layoutMode:r;return He(e,t,i)===`FILL`}function wh(e,t){let n={...wt(e,t),...St(e,t),...Dt(e,t),...kt(e,t)};return Object.keys(n).length>0?{...t,...n}:t}function Th(e,t){e.resolvedNodes??=new WeakMap;let n=e.resolvedNodes.get(t);return n||(n=wh(e.graph,t),e.resolvedNodes.set(t,n)),n}function Eh(e,t,n){let r=e.varIdToGuid?.get(t)??cp(t);if(!r)return[];if(n===void 0)return[{variableSetID:{guid:r}}];let i=e.modeIdToGuid?.get(n)??cp(n);return i?[{variableSetID:{guid:r},variableModeID:i}]:[]}function Dh(e,t){let n=e.instanceOverrides;return(t.id===e.id?n.self:n.descendants.get(t.id))??new Map}function Oh(e){return e.type!==`INSTANCE`||Dh(e,e).has(`variableModes`)}function kh(e,t,n){if(!Oh(t))return;let r=Object.entries(t.variableModes).flatMap(([t,n])=>Eh(e,t,n));(r.length>0||t.type===`INSTANCE`)&&(n.variableModeBySetMap={entries:r})}function Ah(e,t){let n=e.instanceOverrides,r=E(n,e.id,t.id,`sourceComponentId`);return typeof r==`string`?r:void 0}function jh(e,t){let n=t.parentId?e.getNode(t.parentId):void 0;for(;n;){let r=n.type===`INSTANCE`?Ah(n,t):void 0;if(r!==void 0)return r;n=n.parentId?e.getNode(n.parentId):void 0}}function Mh(e,t,n){let r=Ah(t,n)??jh(e,n)??n.componentId;return r?e.getNode(r):void 0}function Nh(e,t,n,r){let i=r.variableModes,a=Mh(e.graph,t,r)?.variableModes??{},o=[...Dh(n,r).keys()].flatMap(e=>oe(e)??[]),s=[...Object.keys(i),...Object.keys(a)].filter(e=>i[e]!==a[e]);return{entries:[...new Set([...o,...s])].flatMap(t=>Eh(e,t,i[t]))}}function Ph(e,t){let n=e.componentScale;if(!Number.isFinite(n)||n<=0)throw Error(`Invalid instance uniform scale`);return{x:t.width/n,y:t.height/n}}function Fh(e,t,n,r){if(!n||t.type!==`INSTANCE`||!t.componentId)return;let i=up(e,t.componentId,r);return i?{guidPath:{guids:n},overriddenSymbolID:i}:void 0}function Ih(e,t,n,r,i){let a=t.type===`INSTANCE`&&Object.hasOwn(t.componentPropertyAssignments,n)?Rm(e,t,n,t.componentPropertyAssignments[n],i):null;return a?{guidPath:{guids:r},componentPropAssignments:[a]}:void 0}function Lh(e,t,n,r){if(typeof t==`string`||typeof t==`number`){if(e===`stackPrimarySizing`||e===`stackCounterSizing`){let i=t===`HUG`&&!Ch(n,r,e);return{[e]:i?`RESIZE_TO_FIT_WITH_IMPLICIT_SIZE`:`FIXED`}}return{[e]:t}}}function Rh(e,t,n){if(typeof t!=`number`)return;let r=n.componentScale;if(!Number.isFinite(r)||r<=0)throw Error(`Invalid instance uniform scale`);return{[e]:t/r}}function zh(e,t){let n=ch.get(e);if(!n)return;let r=k(n.map(({raw:n,field:r})=>Vh(n,r,e,t)));return r.length>0?Object.assign({},...r):void 0}function Bh(e,t,n){let r=t.componentScale;if(!Number.isFinite(r)||r<=0)throw Error(`Invalid instance uniform scale`);return e(r===1?n:{...n,...Tt(n,1/r,!1)})}function Vh(e,t,n,{context:r,instance:i,owner:a,target:o,value:s,nodeFields:c}){switch(t.kind){case`node`:{let n=c(),r=e in n?n[e]:t.absent;return r===void 0?void 0:{[e]:r}}case`scalar`:return{[e]:o[n]};case`visible`:return{visible:o.visible};case`text`:{let e=n===`text`&&typeof s==`string`?s:o.text;return{textData:{...c().textData,characters:e}}}case`text-style`:return{styleIdForText:o.textStyleId?op(r,o.textStyleId):structuredClone(ah)};case`paint`:return e===`fillPaints`?{fillPaints:mp(r,o)}:{strokePaints:hp(r,o)};case`size`:return{size:Ph(i,o)};case`layout-distance`:return Rh(e,o[n],i);case`layout-mode`:return Lh(e,o[n],r.graph,o);case`variable-modes`:{let e=Nh(r,i,a,o);return e.entries.length>0?{variableModeBySetMap:e}:void 0}default:return}}function Hh(e,t,n){let r=tt(n);if(r?.list===`fills`)return{fillPaints:mp(e,t)};if(r?.list===`strokes`)return{strokePaints:hp(e,t)}}function Uh({context:e,instance:t,target:n},r){let i=Hh(e,n,r);if(i)return i;let a=Rl(r,n,t,e.graph,e.varIdToGuid);return a?{parameterConsumptionMap:{entries:[a]}}:void 0}function Wh(e,t,n,i){let a=Th(e.context,e.target),o=()=>{let t=e.records.get(a.id);return t||(t=Bh(e.writeNodeFields,e.instance,a),e.records.set(a.id,t)),t},s={...e,target:a,nodeFields:o};if(t===`componentId`)return Fh(s.context,s.target,n,i);let c=h(t);if(c!==void 0)return Ih(s.context,s.target,c,n,i);let l=r(t),u=l===null?zh(t,s):Uh(s,l);return u&&{guidPath:{guids:n},...u}}function Gh(e,t,n,r){let i=[],a=Cp(e,n),o=new Map,s=new Map,c=n=>{let r=e.graph.getNode(n);if(!r||r.id!==t.id&&!fp(e,n,t.id))return;let i=um(e.graph,t,r,a);return i?{target:r,path:i}:void 0},l=(e,t)=>{let n=t||e.id;o.has(n)||o.set(n,c(n));let r=o.get(n);return r&&{target:r.target,path:[...r.path]}},u=a=>{if(a.type===`INSTANCE`&&D(a.instanceOverrides,(o,c,u)=>{let d=l(a,o);if(!d)return;let f=Wh({context:e,instance:t,owner:a,target:d.target,value:u,records:s,writeNodeFields:r},c,d.path,n);f&&i.push(f)}),a.type===`INSTANCE`&&a.id!==t.id){let r=l(a,a.id),o=r?Sh(e,t,a,n):[];r&&o.length>0&&i.push({guidPath:{guids:r.path},componentPropAssignments:o})}if(!yt(e.graph,a))for(let t of e.graph.getChildren(a.id))u(t)};return u(t),i}function Kh(e){let t=e.guidPath?.guids;return t?.length?t.map(({sessionID:e,localID:t})=>`${e}:${t}`).join(`/`):null}function qh(e){let t=typeof e==`object`&&e&&`defID`in e?e.defID:void 0;return JSON.stringify(t??e)}function Jh(e,t){let n=e.componentPropAssignments,r=t.componentPropAssignments;if(!Array.isArray(n)||!Array.isArray(r))return{};let i=new Map;for(let e of[...n,...r])i.set(qh(e),e);return{componentPropAssignments:[...i.values()]}}function Yh(e,t){let n=new Map;e.forEach((e,t)=>{let r=Kh(e);r&&n.set(r,t)});for(let r of t){let t=Kh(r),i=t?n.get(t)??-1:-1;i<0?(t&&n.set(t,e.length),e.push(r)):e[i]={...e[i],...r,...Ol(e[i],r),...xl(e[i],r),...Jh(e[i],r)}}}var Xh=new WeakMap;function Zh(e,t,n){let r=e.orderKeys?.get(t.id);if(r)return r;let i=t.parentId;if(!i)return e.fractionalPosition(n);let a=e.graph.getNode(i);if(!a||a.type===`CANVAS`)return e.fractionalPosition(n);let o=Xh.get(e);o||(o=new Map,Xh.set(e,o));let s=o.get(i);if(!s){let t=e.graph.getChildren(i).filter(e=>!e.internalOnly),n=ot(t.map(e=>e.source.orderKey));s={keyById:new Map(t.map((e,t)=>[e.id,n[t]]))},o.set(i,s)}return s.keyById.get(t.id)??e.fractionalPosition(n)}function Qh(e){return e===`EXCLUDE`?`XOR`:e??`UNION`}function $h(e){return e===`BOOLEAN`?`BOOL`:e}var eg=new Set([`variableConsumptionMap`,`parameterConsumptionMap`]),tg=new Set([`colorVar`,`opacityVar`]),ng=new Set([`BOOLEAN`,`FLOAT`,`STRING`,`ALIAS`,`COLOR`,`SYMBOL_ID`,`TEXT_DATA`,`PROP_REF`]);function rg(e){return!!e&&typeof e==`object`&&!Array.isArray(e)&&`entries`in e}function ig(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function ag(e){if(!ig(e))return!1;let t=e,n=t.variableData?.dataType;return typeof n==`string`&&ng.has(n)||!!t.variableData?.value?.propRefValue}function og(e){if(!ig(e))return!1;let t=e;return t.variableData?.dataType===`PROP_REF`||!!t.variableData?.value?.propRefValue}function sg(e,t,n,r){if(!rg(e))return;let i=e.entries?.filter(r)??[];if(i.length!==0)return{entries:i.map(e=>ug(e,t,n))}}function cg(e,t,n){let r=e.__openPencilFigmaBlob,i=r instanceof Uint8Array?r:new Uint8Array(Object.values(r??{})),a=Ts(i),o=n.blobIndexByHex?.get(a);if(o!==void 0)return o;let s=t.length;return t.push(i),n.blobIndexByHex?.set(a,s),s}function lg(e,t){return e===`stackCounterAlignItems`&&t===`STRETCH`?`MIN`:(e===`stackJustify`||e===`stackPrimaryAlignItems`||e===`stackCounterAlign`||e===`stackCounterAlignItems`)&&t===`SPACE_EVENLY`?`SPACE_BETWEEN`:t}function ug(e,t,n={}){if(e instanceof Uint8Array)return e;if(Array.isArray(e))return e.map(e=>ug(e,t,n));if(!e||typeof e!=`object`)return e;if(`__openPencilFigmaBlob`in e)return cg(e,t,n);let r={};for(let[i,a]of Object.entries(e))if(!tg.has(i)||n.includePaintVariables){if(eg.has(i)){let e=sg(a,t,n,n.includeVariableMaps?ag:og);e!==void 0&&(r[i]=e)}else r[i]=lg(i,ug(a,t,n))}return r}var dg=new Set([`pageType`,`derivedSymbolData`,`derivedSymbolDataLayoutVersion`,`sourceLibraryKey`,`minSize`,`maxSize`,`variableConsumptionMap`,`parameterConsumptionMap`]);function fg(e){return e.type!==`TEXT`||e.textPathData===null||(e.derivedTextGlyphs?.length??0)===0||e.textPathBox===null||e.strokeGeometry.length!==0?!1:e.strokes.length>0}function pg(e){return e.type===`TEXT`&&e.textPathData!==null&&ol(e).rawTransform===null&&(e.derivedTextGlyphs?.length??0)>0}function mg(e,t){let n=al(t);return am(e.graph,t)&&`componentPropDefs`in n&&(n={...n},delete n.componentPropDefs),(fg(t)||pg(t))&&(n={...n},delete n.strokeGeometry,delete n.derivedTextData),n}function hg(e,t,n){let r=ug(mg(e,t),e.blobs,{blobIndexByHex:e.blobIndexByHex,includePaintVariables:!0,includeVariableMaps:!0});for(let i of Object.keys(r))if(!dg.has(String(i))){if((i===`fillPaints`||i===`strokePaints`)&&t.source.id){let a=r[i],o=i===`fillPaints`?t.fills:t.strokes;n[i]=a?.map((n,r)=>{let a=`${i===`fillPaints`?`fills`:`strokes`}/${r}/color`,s=pp(e,t,n,a),c=t.boundVariables[a]?o[r]:void 0;return c?{...s,color:e.safeColor(c.color),opacity:c.opacity}:s})}else i===`effects`&&t.source.id&&r.effects?n.effects=gp(e,t,r.effects,!0):i===`derivedTextData`&&t.source.id?n.derivedTextData=r.derivedTextData:i===`textDecorationFillPaints`&&t.source.id?n.textDecorationFillPaints=r.textDecorationFillPaints:i in n||(n[i]=r[i])}}function gg(e,t,n,r){if(t.type!==`INSTANCE`||!t.componentId)return;let i=up(e,lp(e,t.componentId),r);if(i){let a={symbolID:i},o=[];t.source.fig.symbolOverrides.length>0&&I(o,ug(t.source.fig.symbolOverrides,e.blobs,{blobIndexByHex:e.blobIndexByHex,includePaintVariables:!0,includeVariableMaps:!0})),Yh(o,Gh(e,t,r,t=>Kg(e,t)));let s=um(e.graph,t,t,Cp(e,r));if(s&&ih(e.graph,t,s,o),o.length>0&&(a.symbolOverrides=o),!Number.isFinite(t.componentScale)||t.componentScale<=0)throw Error(`Invalid instance uniform scale`);(t.componentScale!==1||t.source.fig.uniformScaleFactor!=null)&&(a.uniformScaleFactor=t.componentScale),n.symbolData=a}t.source.fig.componentPropAssignments.length>0&&!t.source.editedFields.includes(`componentPropertyAssignments`)&&(n.componentPropAssignments=ug(t.source.fig.componentPropAssignments,e.blobs,{blobIndexByHex:e.blobIndexByHex,includePaintVariables:!0,includeVariableMaps:!0}));let a=ug(t.source.fig.derivedSymbolData,e.blobs,{blobIndexByHex:e.blobIndexByHex,includePaintVariables:!0,includeVariableMaps:!0});n.derivedSymbolData=pm(e.graph,t,Cp(e,r),a,t=>({size:Ag(t),transform:jg(e,t)})),t.source.fig.derivedSymbolDataLayoutVersion!=null&&(n.derivedSymbolDataLayoutVersion=t.source.fig.derivedSymbolDataLayoutVersion)}function _g(e,t){if((e.type===`INSTANCE_SWAP`||e.type===`SLOT`)&&e.preferredValues?.length)return{instanceSwapValues:e.preferredValues.map(e=>{let n=t.graph.getNode(e);return{type:`COMPONENT`,key:n?.componentKey||n?.sourceLibraryKey||e}})};if(e.type===`VARIANT`&&e.variantOptions?.length)return{stringValues:[...e.variantOptions]}}function vg(e){return e===`TEXT`?`TEXT_DATA`:e===`INSTANCE_SWAP`?`OVERRIDDEN_SYMBOL_ID`:e===`SLOT_CONTENT`?`SLOT_CONTENT_ID`:`VISIBLE`}function yg(e){let t=new Map;for(let n of e.getAllNodes())for(let e of n.componentPropertyDefinitions)t.has(e.id)||t.set(e.id,e);return t}function bg(e,t,n,r=!1){return n&&!(t in al(e))&&!r}function xg(e){let t=e.parameterConsumptionMap?.entries??[],n=new Set(t.map(e=>e.variableField)),r=e.variableConsumptionMap?.entries??[];r.length&&(e.parameterConsumptionMap={entries:[...r.filter(e=>!n.has(e.variableField)),...t]})}function Sg(e,t,n){n.isStateGroup=!0;let r=t.componentPropertyDefinitions.flatMap(n=>n.type===`VARIANT`?[{property:n.name,values:Gr(e.graph,t,n)}]:[]);bg(t,`stateGroupPropertyValueOrders`,r.length>0)&&(n.stateGroupPropertyValueOrders=r)}function Cg(e,t){let n=t.parentId?e.graph.getNode(t.parentId):void 0;if(t.type!==`COMPONENT`||n?.type!==`COMPONENT_SET`)return t.variantPropSpecs;let r=n.componentPropertyDefinitions.flatMap(e=>e.type===`VARIANT`&&Object.hasOwn(t.componentPropertyValues,e.name)?[{propDefId:e.id,value:t.componentPropertyValues[e.name]}]:[]),i=t.variantPropSpecs;return i.length===r.length&&r.every(e=>i.some(t=>t.propDefId===e.propDefId&&t.value===e.value))?i:r}function wg(e,t){if(!t.length)return;let n=e.parameterConsumptionMap,r=new Set(t.map(e=>e.componentPropNodeField)),i=(n?.entries??[]).filter(e=>!r.has(e.variableField??``)),a={VISIBLE:`BOOLEAN`,TEXT_DATA:`STRING`,OVERRIDDEN_SYMBOL_ID:`SYMBOL_ID`,SLOT_CONTENT_ID:`SLOT_CONTENT_ID`};for(let e of t)i.push({variableField:e.componentPropNodeField,variableData:{value:{propRefValue:{defId:e.defID}},dataType:`PROP_REF`,resolvedDataType:a[e.componentPropNodeField]}});e.parameterConsumptionMap={entries:i}}function Tg(e,t,n,r){let i=ym(e,t,r),a=i&&am(e.graph,t);if(i&&a&&Eg(e,a,n)){i.length>0&&(n.componentPropDefs=i);return}if(i&&a){n.componentPropDefs=hm(e,a).filter(e=>e.type!==`VARIANT`).map((t,n)=>Dg(e,t,i[n]?.id,r));return}let o=t.type===`COMPONENT_SET`?hm(e,t):t.componentPropertyDefinitions,s=o.map(t=>Dg(e,t,void 0,r));(o.length>t.componentPropertyDefinitions.length||bg(t,`componentPropDefs`,s.length>0))&&(n.componentPropDefs=s)}function Eg(e,t,n){let r=e.nodeIdToGuid?.get(t.id),i=n.parentIndex?.guid;return!!r&&!!i&&r.sessionID===i.sessionID&&r.localID===i.localID}function Dg(e,t,n,r){let i={id:n??dp(e,t.id,r),name:t.name,type:$h(t.type),preferredValues:_g(t,e)};return t.type===`SLOT`?Object.assign(i,jm(t)):(i.initialValue=Im(t.type,t.defaultValue,e,r),i.varValue=Lm(t.type,t.defaultValue,e,r)),t.description&&(i.description=t.description),i}function Og(e,t,n,r){t.componentKey&&(n.componentKey=t.componentKey),t.sourceLibraryKey&&(n.sourceLibraryKey=t.sourceLibraryKey);let i=t.publishId?cp(t.publishId):null,a=t.overrideKey?cp(t.overrideKey):null;i&&(n.publishID=i),a&&(n.overrideKey=a),t.sharedSymbolVersion&&(n.sharedSymbolVersion=t.sharedSymbolVersion),t.publishedVersion&&(n.publishedVersion=t.publishedVersion),(t.type===`COMPONENT_SET`||t.isPublishable)&&(n.isPublishable=t.isPublishable),(t.type===`COMPONENT`||t.isSymbolPublishable)&&(n.isSymbolPublishable=t.isSymbolPublishable),t.isExposedInstance&&(n.propsAreBubbled=!0),t.symbolDescription&&(n.symbolDescription=t.symbolDescription),t.symbolLinks.length>0&&(n.symbolLinks=structuredClone(t.symbolLinks)),Tg(e,t,n,r);let o=t.componentPropertyReferences.map(n=>({defID:xm(e,t,n.propertyId,r),componentPropNodeField:vg(n.field)})),s=o.filter(e=>e.componentPropNodeField!==`SLOT_CONTENT_ID`);bg(t,`componentPropRefs`,s.length>0)&&(n.componentPropRefs=s),wg(n,o);let c=k(Object.entries(t.componentPropertyAssignments).map(([n,i])=>Rm(e,t,n,i,r)));bg(t,`componentPropAssignments`,c.length>0,!!n.componentPropAssignments)&&(n.componentPropAssignments=c);let l=Cg(e,t).map(t=>({propDefId:dp(e,t.propDefId,r),value:t.value}));bg(t,`variantPropSpecs`,l.length>0)&&(n.variantPropSpecs=l)}function kg(e){let t=ol(e);return!!t.rawSize&&!!t.rawTransform}function Ag(e){let{rawSize:t}=ol(e);return t&&kg(e)?{...t}:{x:e.width,y:e.height}}function jg(e,t){let n=ol(t).rawTransform;return n?{...n}:e.computeExportTransform(t)}function Mg(e){let t=al(e);return`fillGeometry`in t||`strokeGeometry`in t}function Ng(e){return`vectorData`in al(e)}var Pg=new Set([`DROP_SHADOW`,`INNER_SHADOW`,`LAYER_BLUR`,`BACKGROUND_BLUR`,`FOREGROUND_BLUR`,`GLASS`,`NOISE`,`GRAIN`]);function Fg(e){let t=al(e).effects;return Array.isArray(t)&&t.some(e=>e&&typeof e==`object`&&`type`in e&&!Pg.has(String(e.type)))}function Ig(e,t,n){let r=t.source.fig.rawNodeFields.effects;if(!Array.isArray(r))return n;let i=ug({effects:r},e.blobs,{blobIndexByHex:e.blobIndexByHex,includePaintVariables:!0}).effects;if(!i)return n;let a=zc(i);if(!a.includes(null))return n;let o=[],s=0;return i.forEach((e,t)=>{a[t]===null?o.push(e):s<n.length&&o.push(n[s++])}),o.concat(n.slice(s))}function Lg(e){return!Mg(e)&&!Ng(e)?e:{...e,fillGeometry:Mg(e)?[]:e.fillGeometry,strokeGeometry:Mg(e)?[]:e.strokeGeometry,vectorNetwork:Ng(e)?null:e.vectorNetwork}}function Rg(e){let t=xi(e);return{type:Si(e),axis:t===`ROWS`?`Y`:`X`,visible:e.visible??!0,numSections:yi(e),offset:e.offset??0,sectionSize:e.sectionSize??(e.pattern===`GRID`?10:0),gutterSize:e.gutterSize??0,color:wi(e),pattern:t===`GRID`?`GRID`:`STRIPES`}}function zg(e,t,n){let r=t=>op(e,t);t.fillStyleId&&(n.styleIdForFill=r(t.fillStyleId)),t.strokeStyleId&&(n.styleIdForStrokeFill=r(t.strokeStyleId)),t.textStyleId&&(n.styleIdForText=r(t.textStyleId)),t.effectStyleId&&(n.styleIdForEffect=r(t.effectStyleId)),t.gridStyleId&&(n.styleIdForGrid=r(t.gridStyleId)),t.layoutGrids.length>0&&(n.layoutGrids=t.layoutGrids.map(Rg)),t.guides.length>0&&(n.guides=ec(t.guides))}function Bg(e){return e.strokes.length===0?e.dashPattern:e.strokes[0].dashPattern??[]}function Vg(e,t,n){if(t.independentStrokeWeights&&(n.borderStrokeWeightsIndependent=!0,n.borderTopWeight=t.borderTopWeight,n.borderRightWeight=t.borderRightWeight,n.borderBottomWeight=t.borderBottomWeight,n.borderLeftWeight=t.borderLeftWeight),t.fills.length>0&&(n.fillPaints=mp(e,t)),e.serializeCornerRadii(t,n),(t.type===`POLYGON`||t.type===`STAR`)&&(n.count=t.pointCount),t.type===`STAR`&&(n.starInnerScale=t.starInnerRadius),!Fg(t)){let r=Ig(e,t,t.effects.length>0?_p(e,t):[]);r.length>0&&(n.effects=r)}t.type===`TEXT`&&Ep(e,t,n),t.type!==`VECTOR`&&(n.frameMaskDisabled=!t.clipsContent),zg(e,t,n),t.horizontalConstraint!==`MIN`&&(n.horizontalConstraint=t.horizontalConstraint),t.verticalConstraint!==`MIN`&&(n.verticalConstraint=t.verticalConstraint),t.strokeCap!==`NONE`&&(n.strokeCap=t.strokeCap);let r=al(t);n.strokeJoin=t.strokeJoin,(t.strokeMiterLimit!==4||`miterLimit`in r)&&(n.miterLimit=t.strokeMiterLimit);let i=Bg(t);(i.length>0||`dashPattern`in r)&&(n.dashPattern=i),t.arcData&&(n.arcData={startingAngle:t.arcData.startingAngle,endingAngle:t.arcData.endingAngle,innerRadius:t.arcData.innerRadius}),t.autoRename||(n.autoRename=!1)}function Hg(e,t){return e.textPathData!==null&&e.type===`TEXT`&&(e.derivedTextGlyphs?.length??0)>0?`TEXT_PATH`:ye(e)&&!th(t,e)?`FRAME`:t.mapToFigmaType(e.type)}function Ug(e,t){let n=Th(e,t);return{...n,pluginData:e.pluginDataOverrides?.get(t.id)??n.pluginData}}function Wg(e,t){return e.type===`INSTANCE`||th(t,e)||t.writeChildren===!1?[]:t.graph.getChildren(e.id).filter(e=>!e.internalOnly&&e.sharedStyleType===null)}function Gg(e,t){if(e.strokes.length>0)t.strokeWeight=e.strokes[0].weight,t.strokeAlign=e.strokes[0].align;else{let n=al(e);(e.strokeWeight!==1||`strokeWeight`in n)&&(t.strokeWeight=e.strokeWeight),(e.strokeAlign!==`CENTER`||`strokeAlign`in n)&&(t.strokeAlign=e.strokeAlign)}e.locked&&(t.locked=!0)}function Kg(e,t){let n=Ug(e,t),r={};return n.blendMode!==`PASS_THROUGH`&&(r.blendMode=n.blendMode),Gg(n,r),Vg({...e,fontDigestMap:void 0},n,r),e.serializeLayoutProps(n,r),kh(e,n,r),r}function qg(e,t,n,r,i){let a=Ug(i,e),o=up(i,a.id,r)??{sessionID:1,localID:r.value++},s=hp(i,a),c=Hg(a,i),l={guid:o,parentIndex:{guid:t,position:Zh(i,a,n)},type:c,name:a.name,visible:a.visible,opacity:a.opacity,phase:`CREATED`,size:Ag(a),transform:jg(i,a)};a.sharedStyleType&&(l.styleType=a.sharedStyleType),a.blendMode!==`PASS_THROUGH`&&(l.blendMode=a.blendMode),a.type===`GROUP`&&(l.resizeToFit=!0),Gg(a,l),Vg(i,a,l),Og(i,a,l,r),gg(i,a,l,r),a.type===`COMPONENT_SET`&&(a.pluginData=Yn(a.pluginData,Br.nodeType,a.type),Sg(i,a,l)),l.type===`CANVAS`&&(l.pageType=`DESIGN`),a.type===`BOOLEAN_OPERATION`&&(l.booleanOperation=Qh(a.booleanOperation)),s.length>0&&(l.strokePaints=s),i.serializeLayoutProps(a,l),i.serializeGeometry(Lg(a),l,i.blobs,e=>op(i,e)),i.serializeVariableBindings(a,l,i.graph,i.varIdToGuid),xg(l),hg(i,a,l),kh(i,a,l),nu(a),_u(a),Tu(a,l),ru(a,kg(a));let u=yu(a.pluginData);u.length>0&&(l.pluginData=u),a.pluginRelaunchData.length>0&&(l.pluginRelaunchData=bu(a.pluginRelaunchData));let d=[nh(i,a,l)??l],f=Wg(a,i);for(let e=0;e<f.length;e++)for(let t of i.sceneNodeToKiwi(f[e],o,e,r,i))d.push(t);return d}var Jg={shapeText:()=>null,textDecorations:()=>[],fontStyleName:Lu};function Yg(e,t){let n=e.topLeftRadius>0||e.topRightRadius>0||e.bottomLeftRadius>0||e.bottomRightRadius>0;if(e.cornerRadius>0&&(t.cornerRadius=e.cornerRadius),n||e.independentCorners){let n=e.source.id?al(e)?.rectangleCornerRadiiIndependent:void 0;t.rectangleCornerRadiiIndependent=typeof n==`boolean`?n:e.independentCorners,t.rectangleTopLeftCornerRadius=e.topLeftRadius,t.rectangleTopRightCornerRadius=e.topRightRadius,t.rectangleBottomLeftCornerRadius=e.bottomLeftRadius,t.rectangleBottomRightCornerRadius=e.bottomRightRadius}(e.cornerSmoothing>0||`cornerSmoothing`in al(e))&&(t.cornerSmoothing=e.cornerSmoothing)}function Xg(e,t){e.paragraphSpacing!==0&&(t.paragraphSpacing=e.paragraphSpacing),e.paragraphIndent!==0&&(t.paragraphIndent=e.paragraphIndent),e.listSpacing!==0&&(t.listSpacing=e.listSpacing),e.hangingList&&(t.hangingList=!0)}function Zg(e,t,n,r,i,a,o){e.pluginData=Yn(e.pluginData,Br.textDirection,e.textDirection),t.fontSize=e.fontSize,t.fontName={family:fe(e.fontFamily),style:zu(e,{},o.fontStyleName),postscript:``},t.textData=Uf(e,Sc,o.fontStyleName),e.fontVariations.length>0&&(t.fontVariations=e.fontVariations.map(Lf)),e.opticalSizeFromFontSize||(t.detachOpticalSizeFromFontSize=!0);let s=e.textAutoResize,c=al(e);(!e.source.id||s!==`NONE`||`textAutoResize`in c)&&(t.textAutoResize=s),t.textAlignHorizontal=e.textAlignHorizontal,t.textAlignVertical=e.textAlignVertical,t.textUserLayoutVersion=4,t.textExplicitLayoutVersion=1,t.textBidiVersion=1,t.textDecorationSkipInk=e.textDecorationSkipInk,t.fontVariantCommonLigatures=!0,t.fontVariantContextualLigatures=!0,fc(t,e.fontFeatures),t.fontVersion=``,`emojiImageSet`in c||(t.emojiImageSet=`APPLE`),e.textCase!==`ORIGINAL`&&(t.textCase=e.textCase),e.textTruncation===`ENDING`&&(t.textTruncation=`ENDING`),e.maxLines!=null&&(t.maxLines=e.maxLines),Xg(e,t),r&&(t.derivedTextData=rp(e,{digestMap:r,blobs:i,glyphBlobMap:a??new Map,shapeText:e=>o.shapeText(e),textDecorations:(e,t)=>o.textDecorations(e,t),fontStyleName:o.fontStyleName})),e.leadingTrim!==`NONE`&&(t.leadingTrim=e.leadingTrim),t.lineHeight=Ku(e.lineHeight),t.letterSpacing=qu(e.letterSpacing),e.textDecoration!==`NONE`&&(t.textDecoration=e.textDecoration===`UNDERLINE`?`UNDERLINE`:`STRIKETHROUGH`),e.textDecorationStyle!==`SOLID`&&(t.textDecorationStyle=e.textDecorationStyle),e.textDecorationThickness!=null&&(t.textDecorationThickness={value:e.textDecorationThickness,units:`PIXELS`}),e.textUnderlineOffset!=null&&(t.textUnderlineOffset={value:e.textUnderlineOffset,units:`PIXELS`}),e.textDecorationFills.length>0&&(t.textDecorationFillPaints=e.textDecorationFills.map(Sc))}function Qg(e){return e===`HORIZONTAL`||e===`VERTICAL`||e===`NONE`?e:void 0}function $g(e){return e===`FIXED`||e===`RESIZE_TO_FIT`||e===`RESIZE_TO_FIT_WITH_IMPLICIT_SIZE`?e:void 0}function e_(e){return e===`SPACE_EVENLY`?`SPACE_BETWEEN`:e}function t_(e){return e===`SPACE_EVENLY`?`SPACE_BETWEEN`:e}function n_(e){let t=t_(e);return t===`STRETCH`?`MIN`:t}function r_(e,t,n){if(!e.parentId||e.layoutAlignSelf!==`AUTO`||e.layoutPositioning===`ABSOLUTE`)return;let r=n.getNode(e.parentId);r?.counterAxisAlign===`STRETCH`&&(r.layoutMode===`HORIZONTAL`||r.layoutMode===`VERTICAL`)&&(t.stackChildAlignSelf=`STRETCH`)}function i_(e,t,n,r){return e===void 0?r===(t??n??r)?void 0:r:e}function a_(e){return e.counterAxisSpacing??NaN}function o_(e,t){e.targetAspectRatio&&(t.targetAspectRatio={value:{...e.targetAspectRatio}}),(e.minWidth!=null||e.minHeight!=null)&&(t.minSize={value:{x:e.minWidth??0,y:e.minHeight??0}}),(e.maxWidth!=null||e.maxHeight!=null)&&(t.maxSize={value:{x:e.maxWidth??1/0,y:e.maxHeight??1/0}})}function s_(e){return e===`HUG`?`RESIZE_TO_FIT_WITH_IMPLICIT_SIZE`:`FIXED`}var c_=new Set([`layoutMode`,`primaryAxisSizing`,`counterAxisSizing`,`layoutGrow`,`layoutAlignSelf`,`layoutPositioning`]);function l_(e,t,n){(!e.source.fig.layout||e.source.editedFields.some(e=>c_.has(e)))&&(Ch(n,e,`stackPrimarySizing`)&&(t.stackPrimarySizing=`FIXED`),Ch(n,e,`stackCounterSizing`)&&(t.stackCounterSizing=`FIXED`))}function u_(e,t){let n={layoutMode:{stackMode:Qg(e.layoutMode)},itemSpacing:{stackSpacing:e.itemSpacing},paddingLeft:{stackHorizontalPadding:e.paddingLeft},paddingRight:{stackPaddingRight:e.paddingRight},paddingTop:{stackVerticalPadding:e.paddingTop},paddingBottom:{stackPaddingBottom:e.paddingBottom},primaryAxisSizing:{stackPrimarySizing:s_(e.primaryAxisSizing)},counterAxisSizing:{stackCounterSizing:s_(e.counterAxisSizing)},primaryAxisAlign:{stackPrimaryAlignItems:e_(e.primaryAxisAlign)},counterAxisAlign:{stackCounterAlignItems:n_(e.counterAxisAlign)},layoutGrow:{stackChildPrimaryGrow:e.layoutGrow},layoutAlignSelf:{stackChildAlignSelf:e.layoutAlignSelf},layoutPositioning:{stackPositioning:e.layoutPositioning},layoutWrap:{stackWrap:e.layoutWrap},counterAxisSpacing:{stackCounterSpacing:a_(e)},strokesIncludedInLayout:{bordersTakeSpace:e.strokesIncludedInLayout},itemReverseZIndex:{stackReverseZIndex:e.itemReverseZIndex}};for(let r of e.source.editedFields)r in n&&Object.assign(t,n[r]);e.source.editedFields.includes(`layoutDirection`)&&d_(e)}function d_(e){e.pluginData=Yn(e.pluginData,Br.layoutDirection,e.layoutDirection)}function f_(e,t,n){e.source.id||d_(e),o_(e,t);let r=e.source.fig.layout;if(r){t.stackMode=Qg(r.stackMode),t.stackSpacing=r.stackSpacing,t.stackPadding=r.stackPadding,t.stackPaddingRight=i_(r.stackPaddingRight,r.stackHorizontalPadding,r.stackPadding,e.paddingRight),t.stackPaddingBottom=i_(r.stackPaddingBottom,r.stackVerticalPadding,r.stackPadding,e.paddingBottom),t.stackCounterAlign=t_(r.stackCounterAlign),t.stackJustify=e_(r.stackJustify),t.stackCounterAlignItems=n_(r.stackCounterAlignItems),t.stackPrimaryAlignItems=e_(r.stackPrimaryAlignItems);let i=$g(r.stackPrimarySizing);i&&(t.stackPrimarySizing=i);let a=$g(r.stackCounterSizing);a&&(t.stackCounterSizing=a),t.stackVerticalPadding=r.stackVerticalPadding,t.stackHorizontalPadding=r.stackHorizontalPadding,t.stackWrap=r.stackWrap,t.stackPositioning=r.stackPositioning,t.stackChildPrimaryGrow=r.stackChildPrimaryGrow,t.stackChildAlignSelf=r.stackChildAlignSelf,t.stackCounterSpacing=r.stackCounterSpacing,t.bordersTakeSpace=r.bordersTakeSpace,r.stackReverseZIndex&&(t.stackReverseZIndex=!0),r_(e,t,n),u_(e,t),l_(e,t,n)}else e.layoutMode!==`NONE`&&e.layoutMode!==`GRID`&&(t.stackMode=e.layoutMode,t.stackSpacing=e.itemSpacing,t.stackVerticalPadding=e.paddingTop,t.stackHorizontalPadding=e.paddingLeft,t.stackPaddingBottom=e.paddingBottom,t.stackPaddingRight=e.paddingRight,t.stackPrimarySizing=s_(e.primaryAxisSizing),t.stackCounterSizing=s_(e.counterAxisSizing),t.stackPrimaryAlignItems=e_(e.primaryAxisAlign),t.stackCounterAlignItems=n_(e.counterAxisAlign),e.layoutWrap===`WRAP`&&(t.stackWrap=`WRAP`),(e.counterAxisSpacing===null||e.counterAxisSpacing>0)&&(t.stackCounterSpacing=a_(e)),t.bordersTakeSpace=e.strokesIncludedInLayout),e.itemReverseZIndex&&(t.stackReverseZIndex=!0),e.layoutPositioning===`ABSOLUTE`&&(t.stackPositioning=`ABSOLUTE`),e.layoutGrow>0&&(t.stackChildPrimaryGrow=e.layoutGrow),e.layoutAlignSelf===`AUTO`?r_(e,t,n):t.stackChildAlignSelf=e.layoutAlignSelf,l_(e,t,n)}function p_(e,t,n,r){e.isMask&&(t.mask=!0,t.maskType=e.maskType===`VECTOR`?`OUTLINE`:e.maskType,e.maskIsOutline&&(t.maskIsOutline=!0));let i=e.type===`VECTOR`?e.vectorNetwork:null,{table:a,styleToId:o,regionStyleIds:s}=i?dd(i,r):{table:[],styleToId:void 0,regionStyleIds:[]},c={};if(i){let t=n.length;n.push(fd(i,o,s)),c.vectorNetworkBlob=t,c.normalizedSize={x:e.width,y:e.height}}if(e.fillGeometry.length>0){let r=e.fillGeometry.length===s.length;t.fillGeometry=e.fillGeometry.map((e,t)=>{let i=n.length;n.push(e.commandsBlob);let a=r?s[t]:0;return{windingRule:hd(e.windingRule),commandsBlob:i,...a?{styleID:a}:{}}})}a.length>0&&(c.styleOverrideTable=a),Object.keys(c).length>0&&(t.vectorData=c),e.strokeGeometry.length>0&&(t.strokeGeometry=e.strokeGeometry.map(e=>{let t=n.length;return n.push(e.commandsBlob),{windingRule:hd(e.windingRule),commandsBlob:t}}))}function m_(e,t,n,r){let i=zl(e,n,r),a={};for(let[t,i]of Object.entries(e.boundVariables))n.variables.get(i)&&(a[t]=J(r?.get(i)??ui(i)));if(e.pluginData=Yn(e.pluginData,Br.boundVariables,Object.keys(a).length>0?a:void 0),i.length>0){t.variableConsumptionMap={entries:i};let n=Ol(al(e),{parameterConsumptionMap:{entries:i}}),r=t.parameterConsumptionMap;Object.assign(t,r?Ol(n,{parameterConsumptionMap:r}):n)}}function h_(e,t,n,r,i,a,o={}){let{nodeIdToGuid:s,fontDigestMap:c,varIdToGuid:l,glyphBlobMap:u=new Map,blobIndexByHex:d,assignedGuidValues:f,runtime:p=Jg,componentPropertyDefinitionsById:m=yg(i),modeIdToGuid:h,propertyIdToGuid:g=new Map,propertyCopyGuids:_=new Map,slotContentRecords:v,pluginDataOverrides:y,recordOwners:b,orderKeys:x,writeChildren:S}=o;return qg(e,t,n,r,{graph:i,blobs:a,blobIndexByHex:d,nodeIdToGuid:s,assignedGuidValues:f,fontDigestMap:c,glyphBlobMap:u,varIdToGuid:l,modeIdToGuid:h,componentPropertyDefinitionsById:m,propertyIdToGuid:g,propertyCopyGuids:_,slotContentRecords:v,pluginDataOverrides:y,recordOwners:b,orderKeys:x,writeChildren:S,fractionalPosition:at,mapToFigmaType:Ys,fillToKiwiPaint:Sc,safeColor:bc,computeExportTransform:Xs,serializeCornerRadii:Yg,serializeTextProps:(e,t,n,r,i,a)=>Zg(e,t,n,r,i,a,p),serializeLayoutProps:(e,t)=>f_(e,t,i),serializeGeometry:p_,serializeVariableBindings:m_,sceneNodeToKiwi:qg})}var g_={m00:1,m01:0,m02:0,m10:0,m11:1,m12:0};function __(e,t=`display-p3`){return{guid:e,type:`DOCUMENT`,name:`Document`,visible:!0,opacity:1,phase:`CREATED`,transform:{...g_},strokeWeight:1,strokeAlign:`CENTER`,strokeJoin:`MITER`,documentColorProfile:t===`display-p3`?`DISPLAY_P3`:`SRGB`}}function v_(e,t,n,r,i){return{guid:e,parentIndex:{guid:t,position:n},type:`CANVAS`,name:r,visible:!0,opacity:1,phase:`CREATED`,transform:{...g_},strokeWeight:1,strokeAlign:`CENTER`,strokeJoin:`MITER`,pageType:`DESIGN`,...i}}var y_={add:`ADDITION`,subtract:`SUBTRACTION`,multiply:`MULTIPLY`,divide:`DIVIDE`,negate:`NEGATE`,equal:`EQUALS`,notEqual:`NOT_EQUAL`,less:`LESS_THAN`,lessOrEqual:`LESS_THAN_OR_EQUAL`,greater:`GREATER_THAN`,greaterOrEqual:`GREATER_THAN_OR_EQUAL`,and:`AND`,or:`OR`,not:`NOT`,text:`STRINGIFY`,truthy:`IS_TRUTHY`,if:`TERNARY`},b_=dn(y_);function x_(e){return y_[e]}function S_(e){return e===void 0?void 0:b_[e]}var{token:C_,modeConditions:w_,modeAttribute:T_,libraryModes:E_}=Br;function D_(e){return Jn(e,[C_,w_,T_,E_])}function O_(e){return lt(e)?void 0:e}function k_(e,t){return t!==void 0&&Math.fround(e)===Math.fround(t)}function A_(e,t){let n=tu(e,C_)??{},r=Object.entries(n.expressions??{}).filter(([e,n])=>{if(!Object.hasOwn(t,e))return!1;let r=t[e];return typeof r!=`number`||k_(r,n.resolved)});return{unit:n.unit,expressions:O_(Object.fromEntries(r))}}function j_(e){return tu(e,w_)??{}}function M_(e){return tu(e,T_)}function N_(e){return e.modeAttribute?qn(T_,e.modeAttribute):void 0}function P_(e){return tu(e,E_)??{}}function F_(e,t){let n=e.modes.flatMap(e=>e.libraryModeId?[[t(e.modeId),e.libraryModeId]]:[]);return n.length>0?qn(E_,Object.fromEntries(n)):void 0}function I_(e,t){let n={unit:e.unit,expressions:O_(fn(e.expressions??{},(e,n)=>t(n)))};if(n.unit||n.expressions)return qn(C_,n)}function L_(e,t){let n=e.modes.flatMap(e=>e.condition?[[t(e.modeId),e.condition]]:[]);return n.length>0?qn(w_,Object.fromEntries(n)):void 0}var R_=e=>wr.includes(e),z_=e=>Tr.includes(e);function B_(e){let t=(e.codeSyntax?.entries??[]).flatMap(({platform:e,value:t})=>z_(e)&&t?[[e,t]]:[]);return t.length>0?Object.fromEntries(t):void 0}function V_(e){let t=e.variableScopes?.filter(R_),n=D_(mu(e)),r={description:e.description??e.symbolDescription??``,hiddenFromPublishing:e.isPublishable===!1,scopes:t?.length?t:void 0,codeSyntax:B_(e),pluginData:n.length>0?n:void 0};return typeof e.key==`string`&&(r.key=e.key),typeof e.version==`string`&&(r.version=e.version),r}function H_(e,t){let n=Object.entries(e.codeSyntax??{}).flatMap(([e,t])=>t?[{platform:e,value:t}]:[]),r=I_(e,t),i={isPublishable:!e.hiddenFromPublishing,variableScopes:e.scopes?.length?e.scopes:[`ALL_SCOPES`],pluginData:W_([...D_(e.pluginData??[]),...r?[r]:[]])};return e.description&&(i.description=e.description,i.symbolDescription=e.description),n.length>0&&(i.codeSyntax={entries:n}),i}function U_(e,t){let n=L_(e,t),r=N_(e),i=F_(e,t);return W_([...D_(e.pluginData??[]),...n?[n]:[],...r?[r]:[],...i?[i]:[]])}function W_(e){return e?.length?yu(e):void 0}var G_=$t({sessionID:U(K(),Ut(),Vt(0)),localID:U(K(),Ut(),Vt(0))}),K_=$t({guid:G(G_),assetRef:G($t({key:W(),version:G(W())}))}),q_=Wt(()=>$t({dataType:G(W()),resolvedDataType:G(W()),value:G($t({alias:G(K_),mapValue:G($t({values:G(tn($t({key:G(W()),guidKey:G(G_),value:G(q_)})))})),colorArrayValue:G($t({colors:G(tn(q_))})),fontStyleValue:G($t({asString:G(q_),asFloat:G(q_),asVariations:G(q_)})),boolValue:G(Zt()),floatValue:G(K()),textValue:G(W()),colorValue:G($t({r:K(),g:K(),b:K(),a:K()})),expressionValue:G($t({expressionFunction:W(),expressionArguments:G(tn(q_))}))}))}));function J_(e,t,n=e=>e){let r=0,i=0,a=e=>{let o=e.value;if(!o)return;o.alias&&=t(o.alias,r++)??o.alias;let s=[...o.expressionValue?.expressionArguments??[],...o.colorArrayValue?.colors??[],o.fontStyleValue?.asString,o.fontStyleValue?.asFloat,o.fontStyleValue?.asVariations];for(let e of o.mapValue?.values??[])e.guidKey&&=n(e.guidKey,i++),s.push(e.value);for(let e of s)e&&a(e)};a(e)}function Y_(e){let t=It(q_,structuredClone(e));if(t.dataType!==`EXPRESSION`||!t.value?.expressionValue)throw Error(`Invalid unsupported variable expression`);return t}var X_=e=>e/2**32|0,Z_=e=>e>>>0;function Q_(e,t,n,r){let i=X_(n),a=Z_(n);e.setUint32(t,r?a:i,r),e.setUint32(t+4,r?i:a,r)}function $_(e,t,n){return e&t^~e&n}function e1(e,t,n){return e&t^e&n^t&n}var t1=class{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,t,n,r){this.blockLen=e,this.outputLen=t,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(e),this.view=xs(this.buffer)}update(e){vs(this),hs(e);let{view:t,buffer:n,blockLen:r}=this,i=e.length,a=!1;for(let o=0;o<i;){let s=Math.min(r-this.pos,i-o);if(s===r){let t=xs(e);for(;r<=i-o;o+=r)this.process(t,o);a=!0}else n.set(o===0&&s===i?e:e.subarray(o,o+s),this.pos),this.pos+=s,o+=s,this.pos===r&&(this.process(t,0),this.pos=0,a=!0)}return this.length+=e.length,a&&this.roundClean(),this}digestInto(e){vs(this),ys(e,this),this.finished=!0;let{buffer:t,view:n,blockLen:r,isLE:i}=this,{pos:a}=this;t[a++]=128,t.fill(0,a),this.padOffset>r-a&&(this.process(n,0),t.fill(0)),Q_(n,r-8,this.length*8,i),this.process(n,0),this.roundClean();let o=e===t?n:xs(e),s=this.outputLen,c=s/4,l=this.get();if(s%4||c>l.length)throw Error(`invalid outputLen`);for(let e=0;e<c;e++)o.setUint32(4*e,l[e],i)}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let n=e.slice(0,t);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:t,length:n,finished:r,destroyed:i,pos:a}=this;return e.destroyed=i,e.finished=r,e.length=n,e.pos=a,a&&e.buffer.set(t),e}clone(){return this._cloneInto()}},n1=Uint32Array.from([0x67452301,0xefcdab89,0x98badcfe,271733878,0xc3d2e1f0]),r1=new Uint32Array(80),i1=class extends t1{A=n1[0]|0;B=n1[1]|0;C=n1[2]|0;D=n1[3]|0;E=n1[4]|0;constructor(){super(64,20,8,!1)}get(){let{A:e,B:t,C:n,D:r,E:i}=this;return[e,t,n,r,i]}set(e,t,n,r,i){this.A=e|0,this.B=t|0,this.C=n|0,this.D=r|0,this.E=i|0}_cloneInto(e){return(e||=new this.constructor).set(...this.get()),this._cloneIntoMeta(e)}process(e,t){for(let n=0;n<16;n++,t+=4)r1[n]=e.getUint32(t,!1);for(let e=16;e<80;e++)r1[e]=Ss(r1[e-3]^r1[e-8]^r1[e-14]^r1[e-16],1);let{A:n,B:r,C:i,D:a,E:o}=this;for(let e=0;e<80;e++){let t,s;e<20?(t=$_(r,i,a),s=0x5a827999):e<40?(t=r^i^a,s=0x6ed9eba1):e<60?(t=e1(r,i,a),s=0x8f1bbcdc):(t=r^i^a,s=0xca62c1d6);let c=Ss(n,5)+t+o+s+r1[e]|0;o=a,a=i,i=Ss(r,30),r=n,n=c}n=n+this.A|0,r=r+this.B|0,i=i+this.C|0,a=a+this.D|0,o=o+this.E|0,this.set(n,r,i,a,o)}roundClean(){bs(r1)}destroy(){this.destroyed=!0,this.set(0,0,0,0,0),bs(this.buffer)}},a1=As(()=>new i1),o1={validate:e=>e.is(0,`BM`),calculate:e=>({height:Math.abs(e.i32le(22)),width:e.u32le(18)})},s1=1,c1=6,l1=16;function u1(e,t){let n=e.u8(t);return n===0?256:n}function d1(e,t){let n=c1+t*l1;return{height:u1(e,n+1),width:u1(e,n)}}var f1={validate(e){let t=e.u16le(0),n=e.u16le(4);return t!==0||n===0?!1:e.u16le(2)===s1},calculate(e){let t=e.u16le(4);if(c1+t*l1>e.byteLength)throw TypeError(`Invalid ICO`);let n=d1(e,0);if(t===1)return n;let r=[];for(let n=0;n<t;n+=1)r.push(d1(e,n));return{width:n.width,height:n.height,images:r}}},p1=2,m1={validate(e){let t=e.u16le(0),n=e.u16le(4);return t!==0||n===0?!1:e.u16le(2)===p1},calculate:e=>f1.calculate(e)},h1={validate:e=>e.u32le(0)===542327876,calculate:e=>({height:e.u32le(12),width:e.u32le(16)})},g1={validate:e=>e.is(0,`GIF8`)&&(e.u8(4)===55||e.u8(4)===57)&&e.u8(5)===97,calculate:e=>({height:e.u16le(8),width:e.u16le(6)})},_1=8,v1=e=>e.charCodeAt(0)<<24|e.charCodeAt(1)<<16|e.charCodeAt(2)<<8|e.charCodeAt(3);function y1(e,t,n){if(e.byteLength-t<_1)return;let r=e.u32be(t);if(!(e.byteLength-t<r))return{offset:t,size:r,matches:e.u32be(t+4)===n}}function b1(e,t,n){let r=v1(t),i=n;for(;i<e.byteLength&&!(e.byteLength-i<4);){if(e.u32be(i)<_1){i+=_1;continue}let n=y1(e,i,r);if(!n)break;if(n.matches)return{name:t,offset:n.offset,size:n.size};i+=n.size}}var x1=new Map(Object.keys({avif:`avif`,mif1:`heif`,msf1:`heif`,heic:`heic`,heix:`heic`,hevc:`heic`,hevx:`heic`}).map(e=>[v1(e),e])),S1=(e,t)=>{let n=e??0;return t===void 0?[1,8,3,6][n]:t===0?[2,5,4,7][n]:[4,7,2,5][n]},C1=(e,t)=>{if(t)for(let n of e){let e=t.get(n);if(e!==void 0)return e}},w1=(e,t,n,r)=>{if(!t||!n)return;let i=b1(e,`pitm`,t.offset+12),a=b1(e,`ipma`,r.offset+r.size);if(!i||!a||a.offset+a.size>n.offset+n.size)return;let o=e.u8(i.offset+8)===0?e.u16be(i.offset+12):e.u32be(i.offset+12),s=e.u8(a.offset+11),c=e.u32be(a.offset+12),l=a.offset+16;for(let t=0;t<c&&l<e.byteLength;t++){if(l+2>e.byteLength)return;let t=s&1?e.u32be(l):e.u16be(l);if(l+=s&1?4:2,l+1>e.byteLength)return;let n=e.u8(l);l+=1;let r=[];for(let t=0;t<n&&l<e.byteLength;t++)if(s&1){if(l+2>e.byteLength)return;r.push(e.u16be(l)&32767),l+=2}else r.push(e.u8(l)&127),l+=1;if(t===o)return r}},T1=(e,t,n)=>{let r=[],i=t;for(;i+8<=n;){let t=e.u32be(i);if(t<8||i+t>n)break;e.is(i+4,`clap`)&&r.push({offset:i,size:t}),i+=t}return r},E1={validate(e){if(!e.is(4,`ftyp`))return!1;let t=b1(e,`ftyp`,0);return t?x1.has(e.u32be(t.offset+8)):!1},calculate(e){let t=b1(e,`meta`,0),n=t&&b1(e,`iprp`,t.offset+12),r=n&&b1(e,`ipco`,n.offset+8);if(!r)throw TypeError(`Invalid HEIF, no ipco box found`);let i=x1.get(e.u32be(8)),a=[],o=1,s=r.offset+8,c=r.offset+r.size,l=T1(e,s,c),u,d,f,p,m=1;for(;s+8<=c;){let t=e.u32be(s);if(t<8||s+t>c)break;if(e.is(s+4,`ispe`)){if(t<20)throw TypeError(`Invalid HEIF`);let n=e.u32be(s+12),r=e.u32be(s+16),i=n,c=l.find(e=>e.offset>=s);c&&c.size>=16&&(i=n-e.u32be(c.offset+12)),o=S1(u,d),a.push({height:r,width:i}),u=void 0,d=void 0}else if(e.is(s+4,`irot`)){let t=e.u8(s+8)&3;u=t,f||=new Map,f.set(m,t)}else if(e.is(s+4,`imir`)){let t=e.u8(s+8)&1;d=t,p||=new Map,p.set(m,t)}m++,s+=t}let h=w1(e,t,n,r);if(h){let e=C1(h,f),t=C1(h,p);(e!==void 0||t!==void 0)&&(o=S1(e,t))}if(a.length===0)throw TypeError(`Invalid HEIF, no sizes found`);return{width:a[0].width,height:a[0].height,orientation:o,type:i,...a.length>1?{images:a}:{}}}},D1=8,O1=4,k1=4,A1=new Map(Object.entries({ICON:32,"ICN#":32,"icm#":16,icm4:16,icm8:16,ic04:16,ic05:32,"ics#":16,ics4:16,ics8:16,is32:16,s8mk:16,icp4:16,icl4:32,icl8:32,il32:32,l8mk:32,icp5:32,ic11:32,"ich#":48,ich4:48,ich8:48,ih32:48,h8mk:48,icp6:64,ic12:32,it32:128,t8mk:128,ic07:128,ic08:256,ic13:256,ic09:512,ic14:512,ic10:1024}).map(([e,t])=>[v1(e),{size:t,type:e}])),j1={validate:e=>e.is(0,`icns`),calculate(e){let t=e.u32be(O1),n=D1,r=[];for(;n<t&&n<e.byteLength;){let t=n+k1;if(t+4>e.byteLength)throw TypeError(`Invalid ICNS`);let i=e.u32be(t);if(i<8)throw TypeError(`Invalid ICNS`);let a=A1.get(e.u32be(n));if(a===void 0)throw TypeError(`Invalid ICNS, unsupported icon type`);r.push({width:a.size,height:a.size,type:a.type}),n+=i}if(r.length===0)throw TypeError(`Invalid ICNS, no sizes found`);return{width:r[0].width,height:r[0].height,...r.length>1?{images:r}:{}}}},M1={validate:e=>e.u32be(0)===0xff4fff51,calculate:e=>({height:e.u32be(12),width:e.u32be(8)})},N1={validate(e){if(!e.is(4,`jP  `))return!1;let t=b1(e,`ftyp`,0);return t?e.is(t.offset+8,`jp2 `):!1},calculate(e){let t=b1(e,`jp2h`,0),n=t&&b1(e,`ihdr`,t.offset+8);if(n)return{height:e.u32be(n.offset+8),width:e.u32be(n.offset+12)};throw TypeError(`Unsupported JPEG 2000 format`)}},P1={ORIENTATION:274},F1={BYTE:1,ASCII:2,SHORT:3,LONG:4,RATIONAL:5},I1=(e,t=0,n=Object.values(P1))=>{let r=e.is(t,`II`);if(!r&&!e.is(t,`MM`)||t+8>e.byteLength)return;let i=e.getUint32(t+4,r);if(t+i+2>e.byteLength)return;let a=e.getUint16(t+i,r),o=t+i+2;if(o+a*12>e.byteLength)return;let s={};for(let t=0;t<a;t++){let i=o+t*12,a=e.getUint16(i,r);if(!n.includes(a))continue;let c=e.getUint16(i+2,r);(c===F1.SHORT||c===F1.LONG)&&e.getUint32(i+4,r)===1&&(s[a]=c===F1.SHORT?e.getUint16(i+8,r):e.getUint32(i+8,r))}return{byteOrder:r?`little-endian`:`big-endian`,tags:s}},L1=(e,t=0)=>I1(e,t)?.tags[P1.ORIENTATION],R1=new TextDecoder,z1=class e extends DataView{static from(t){return new e(t.buffer,t.byteOffset,t.length)}bytes(){return new Uint8Array(this.buffer,this.byteOffset,this.byteLength)}utf8(e=0,t=this.byteLength){let n=Math.max(0,Math.min(e,this.byteLength)),r=Math.max(0,Math.min(t,this.byteLength)-n);return R1.decode(new DataView(this.buffer,this.byteOffset+n,r))}hex(e=0,t=this.byteLength){let n=``;for(let r=e;r<Math.min(t,this.byteLength);r++)n+=this.getUint8(r).toString(16).padStart(2,`0`);return n}is(e,t){if(e<0||e+t.length>this.byteLength)return!1;for(let n=0;n<t.length;n++)if(this.getUint8(e+n)!==t.charCodeAt(n))return!1;return!0}u8(e){return this.getUint8(e)}i16le(e){return this.getInt16(e,!0)}u16be(e){return this.getUint16(e,!1)}u16le(e){return this.getUint16(e,!0)}u24le(e){return this.getUint16(e,!0)+(this.getUint8(e+2)<<16)}i32le(e){return this.getInt32(e,!0)}u32be(e){return this.getUint32(e,!1)}u32le(e){return this.getUint32(e,!0)}u64be(e){return this.getBigUint64(e,!1)}u64le(e){return this.getBigUint64(e,!0)}},B1=`Exif`,V1=2,H1=6,U1=19789,W1=18761;function G1(e,t,n){let r=new z1(e.buffer,e.byteOffset+t+V1,n-V1),i=r.u16be(H1);if(i===U1||i===W1)return L1(r,H1)}var K1={validate:e=>e.u16be(0)===65496,calculate(e){let t=4,n,r;for(;t<e.byteLength;){let i=e.u16be(t);if(t+i>e.byteLength)throw TypeError(`Invalid JPG, exceeded buffer limits`);if(t+i+9>e.byteLength)throw TypeError(`Invalid JPG, no size found`);if(e.u8(t+i)!==255)t+=1;else{if(e.is(t+2,B1)&&(n=G1(e,t,i)),r=e.u8(t+i+1),r===192||r===193||r===194){let r=e.u16be(t+i+5),a=e.u16be(t+i+7);return n?{height:r,orientation:n,width:a}:{height:r,width:a}}t+=i+2}}throw TypeError(`Invalid JPG, no size found`)}},q1=class{input;endianness;byteOffset=2;bitOffset=0;constructor(e,t){this.input=e,this.endianness=t}getBits(e=1){let t=0,n=0;for(;n<e;){if(this.byteOffset>=this.input.length)throw Error(`Reached end of input`);let r=this.input[this.byteOffset],i=8-this.bitOffset,a=Math.min(e-n,i);if(this.endianness===`little-endian`){let e=(1<<a)-1,i=r>>this.bitOffset&e;t|=i<<n}else{let e=(r&(1<<a)-1<<8-this.bitOffset-a)>>8-this.bitOffset-a;t=t<<a|e}n+=a,this.bitOffset+=a,this.bitOffset===8&&(this.byteOffset++,this.bitOffset=0)}return t}};function J1(e,t){if(t)return 8*(1+e.getBits(5));let n=[9,13,18,30][e.getBits(2)];return 1+e.getBits(n)}function Y1(e,t,n,r){return t&&n===0?8*(1+e.getBits(5)):n===0?J1(e,!1):Math.floor(r*[1,1.2,4/3,1.5,16/9,5/4,2][n-1])}var X1={validate:e=>e.u8(0)===255&&e.u8(1)===10,calculate(e){let t=new q1(e.bytes(),`little-endian`),n=t.getBits(1)===1,r=J1(t,n);return{width:Y1(t,n,t.getBits(3),r),height:r}}};function Z1(e,t,n){return new Uint8Array(e.buffer.slice(e.byteOffset+t,e.byteOffset+n))}function Q1(e){let t=b1(e,`jxlc`,0);return t?Z1(e,t.offset+8,t.offset+t.size):e0(e)}var $1=16;function e0(e){let t,n=0,r=0;for(;r<e.byteLength;){let i=b1(e,`jxlp`,r);if(!i)break;if(i.size<12)throw TypeError(`Invalid JXL`);t??=new Uint8Array($1);let a=Math.min(i.size-12,t.length-n);if(t.set(new Uint8Array(e.buffer,e.byteOffset+i.offset+12,a),n),n+=a,n===$1)break;r=i.offset+i.size}if(t)return t.subarray(0,n)}var t0={validate(e){if(!e.is(4,`JXL `))return!1;let t=b1(e,`ftyp`,0);return t?e.is(t.offset+8,`jxl `):!1},calculate(e){let t=Q1(e);if(t)return X1.calculate(z1.from(t));throw TypeError(`Invalid JXL`)}},n0={validate:e=>e.is(1,`KTX 11`)||e.is(1,`KTX 20`),calculate:e=>{let t=e.u8(5)===49?`ktx`:`ktx2`,n=t===`ktx`?36:20;return{height:e.u32le(n+4),width:e.u32le(n),type:t}}},r0=`PNG\r

`,i0=`IHDR`,a0=`eXIf`,o0=`CgBI`;function s0(e){let t=8;for(;t+8<e.byteLength;){let n=e.u32be(t);if(e.is(t+4,a0))return t+8;if(e.is(t+4,`IDAT`)||e.is(t+4,`IEND`))return;t+=12+n}}var c0={validate(e){if(e.is(1,r0)){if(!(e.is(12,o0)?e.is(28,i0):e.is(12,i0)))throw TypeError(`Invalid PNG`);return!0}return!1},calculate(e){if(e.is(12,o0))return{height:e.u32be(36),width:e.u32be(32)};let t=s0(e),n=t?L1(e,t):void 0;return{height:e.u32be(20),...n?{orientation:n}:{},width:e.u32be(16)}}},l0=new Map(Object.entries({P1:`pbm/ascii`,P2:`pgm/ascii`,P3:`ppm/ascii`,P4:`pbm`,P5:`pgm`,P6:`ppm`,P7:`pam`,PF:`pfm`}).map(([e,t])=>[e.charCodeAt(0)*256+e.charCodeAt(1),t])),u0=e=>e.byteLength<2?-1:e.u8(0)*256+e.u8(1),d0=16,f0=e=>e===32||e===9||e===10||e===13,p0=e=>e===10||e===13,m0={default:e=>{let t=[],n=``,r=!1;for(let i=2;i<e.byteLength&&t.length<2;i++){let a=e.u8(i);r?r=!p0(a):a===35?r=!0:f0(a)?n&&=(t.push(n),``):n+=String.fromCharCode(a)}if(n&&t.length<2&&t.push(n),t.length<2)throw TypeError(`Invalid PNM`);return{width:Number.parseInt(t[0],10),height:Number.parseInt(t[1],10)}},pam:e=>{let t={},n=``,r=!1;for(let i=0;i<e.byteLength&&!(t.height&&t.width);i++){let a=e.u8(i);if(!p0(a))n.length<d0?n+=String.fromCharCode(a):r=!0;else{if(n&&!r){let[e,r]=n.split(` `);e&&r&&(t[e.toLowerCase()]=Number.parseInt(r,10))}n=``,r=!1}}if(t.height&&t.width)return{height:t.height,width:t.width};throw TypeError(`Invalid PAM`)}},h0={validate:e=>l0.has(u0(e)),calculate(e){let t=l0.get(u0(e));return(t&&m0[t]||m0.default)(e)}},g0={validate:e=>e.is(0,`8BPS`),calculate:e=>({height:e.u32be(14),width:e.u32be(18)})},_0=/<svg\s([^>"']|"[^"]*"|'[^']*')*>/,v0={height:/\sheight=(['"])([^%]+?)\1/,root:_0,viewbox:/\sviewBox=(['"])(.+?)\1/i,width:/\swidth=(['"])([^%]+?)\1/},y0=2.54,b0={in:96,cm:96/y0,em:16,ex:8,m:96/y0*100,mm:96/y0/10,pc:96/72/12,pt:96/72,px:1},x0=RegExp(`^([0-9.]+(?:e\\d+)?)(${Object.keys(b0).join(`|`)})?$`);function S0(e){let t=x0.exec(e);if(!t)return;let n=Number(t[1])*(b0[t[2]]||1);return Number.isFinite(n)?Math.round(n):void 0}function C0(e){let t=e.trim().split(/[\s,]+/);return{height:S0(t[3]),width:S0(t[2])}}function w0(e){let t=e.match(v0.width),n=e.match(v0.height),r=e.match(v0.viewbox);return{height:n&&S0(n[2]),viewbox:r&&C0(r[2]),width:t&&S0(t[2])}}function T0(e){return{height:e.height,width:e.width}}function E0(e,t){let n=t.width/t.height;return e.width?{height:Math.floor(e.width/n),width:e.width}:e.height?{height:e.height,width:Math.floor(e.height*n)}:{height:t.height,width:t.width}}var D0={validate:e=>_0.test(e.utf8(0,1e3)),calculate(e){let t=e.utf8().match(v0.root);if(t){let e=w0(t[0]);if(e.width&&e.height)return T0(e);if(e.viewbox)return E0(e,e.viewbox)}throw TypeError(`Invalid SVG`)}},O0={validate(e){return e.u16le(0)===0&&e.u16le(4)===0},calculate(e){return{height:e.u16le(14),width:e.u16le(12)}}},k0={TAG:{WIDTH:256,HEIGHT:257,COMPRESSION:259,ORIENTATION:274},TYPE:{SHORT:3,LONG:4,LONG8:16},ENTRY_SIZE:{STANDARD:12,BIG:20},COUNT_SIZE:{STANDARD:2,BIG:8}};function A0(e,t,n,r){switch(t){case k0.TYPE.SHORT:return e.getUint16(n,r);case k0.TYPE.LONG:return e.getUint32(n,r);case k0.TYPE.LONG8:{let t=Number(e.getBigUint64(n,r));if(t>2**53-1)throw TypeError(`Invalid Tiff. Value too large`);return t}default:return 0}}function j0(e,t,{isBigEndian:n,isBigTiff:r}){let i={},a=r?k0.ENTRY_SIZE.BIG:k0.ENTRY_SIZE.STANDARD,o=r?12:8,s=!n;for(let n=t;n+a<e.byteLength;n+=a){let t=e.getUint16(n,s),a=e.getUint16(n+2,s),c=r?Number(e.getBigUint64(n+4,s)):e.getUint32(n+4,s);if(t===0)break;c===1&&(a===k0.TYPE.SHORT||a===k0.TYPE.LONG||r&&a===k0.TYPE.LONG8)&&(i[t]=A0(e,a,n+o,s))}return i}function M0(e){let t=e.is(0,`MM`);return{isBigEndian:t,isBigTiff:e.getUint16(2,!t)===43}}function N0(e,t){let n=!t,r=e.getUint16(4,n),i=e.getUint16(6,n);if(r!==8||i!==0)throw TypeError(`Invalid BigTIFF header`)}var P0=new Set([0x49492a00,0x4d4d002a,0x49492b00,0x4d4d002b]),F0={validate:e=>P0.has(e.u32be(0)),calculate(e){let t=M0(e);t.isBigTiff&&N0(e,t.isBigEndian);let n=t.isBigTiff?k0.COUNT_SIZE.BIG:k0.COUNT_SIZE.STANDARD,r=!t.isBigEndian,i=j0(e,(t.isBigTiff?Number(e.getBigUint64(8,r)):e.getUint32(4,r))+n,t),a={height:i[k0.TAG.HEIGHT],width:i[k0.TAG.WIDTH],type:t.isBigTiff?`bigtiff`:`tiff`};if(i[k0.TAG.COMPRESSION]&&(a.compression=i[k0.TAG.COMPRESSION]),i[k0.TAG.ORIENTATION]&&(a.orientation=i[k0.TAG.ORIENTATION]),!a.width||!a.height)throw TypeError(`Invalid Tiff. Missing tags`);return a}};function I0(e){return{height:1+e.u24le(27),width:1+e.u24le(24)}}function L0(e){return{height:1+((e.u8(24)&15)<<10|e.u8(23)<<2|(e.u8(22)&192)>>6),width:1+((e.u8(22)&63)<<8|e.u8(21))}}function R0(e){return{height:e.i16le(28)&16383,width:e.i16le(26)&16383}}var z0=new Map([[`bmp`,o1],[`cur`,m1],[`dds`,h1],[`gif`,g1],[`heif`,E1],[`icns`,j1],[`ico`,f1],[`j2c`,M1],[`jp2`,N1],[`jpg`,K1],[`jxl`,t0],[`jxl-stream`,X1],[`ktx`,n0],[`png`,c0],[`pnm`,h0],[`psd`,g0],[`svg`,D0],[`tga`,O0],[`tiff`,F0],[`webp`,{validate(e){return e.is(0,`RIFF`)&&e.is(8,`WEBP`)&&e.is(12,`VP8`)},calculate(e){if(e.is(12,`VP8X`)){let t=e.u8(20),n=!(t&192),r=!(t&1);if(n&&r)return I0(e);throw TypeError(`Invalid WebP`)}if(e.is(12,`VP8 `)&&e.u8(20)!==47)return R0(e);let t=e.u8(23)!==157||e.u8(24)!==1||e.u8(25)!==42;if(e.is(12,`VP8L`)&&t)return L0(e);throw TypeError(`Invalid WebP`)}}]]),B0=Array.from(z0.keys()),V0=new Map([[0,[`cur`,`heif`,`ico`,`jp2`,`jxl`,`tga`]],[56,[`psd`]],[60,[`svg`]],[66,[`bmp`]],[68,[`dds`]],[71,[`gif`]],[73,[`tiff`]],[77,[`tiff`]],[80,[`pnm`]],[82,[`webp`]],[105,[`icns`]],[137,[`png`]],[171,[`ktx`]],[255,[`j2c`,`jpg`,`jxl-stream`]]]);function H0(e){let t=e.byteLength>0?e.u8(0):-1,n=V0.get(t),r=t=>{try{return!!z0.get(t)?.validate(e)}catch(e){if(e instanceof RangeError)return!1;throw e}};return n?.find(r)||B0.find(r)}var U0={disabledTypes:[]};function W0(e){let t=z1.from(e),n=H0(t);if(n!==void 0){if(U0.disabledTypes.indexOf(n)>-1)throw TypeError(`disabled file type: ${n}`);let e;try{e=z0.get(n)?.calculate(t)}catch(e){throw e instanceof RangeError?TypeError(`Invalid ${n}, input is truncated`):e}if(e!==void 0){if(e.type=e.type??n,e.images&&e.images.length>1){let t=e.images.reduce((e,t)=>t.width*t.height>e.width*e.height?t:e,e.images[0]);e.width=t.width,e.height=t.height}return e}}throw TypeError(`unsupported file type: ${n}`)}var G0=typeof TextDecoder==`function`?new TextDecoder(`utf-8`,{ignoreBOM:!0}):void 0,K0=typeof TextEncoder==`function`?new TextEncoder:void 0,q0=Array.prototype.slice.call(`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=`),J0=(e=>{let t={};return e.forEach((e,n)=>t[e]=n),t})(q0),Y0=String.fromCharCode.bind(String),X0=e=>e.replace(/=/g,``).replace(/[+\/]/g,e=>e==`+`?`-`:`_`),Z0=e=>e.replace(/[^A-Za-z0-9\+\/]/g,``),Q0=typeof btoa==`function`?e=>btoa(e):e=>{let t,n,r,i,a=``,o=e.length%3;for(let o=0;o<e.length;){if((n=e.charCodeAt(o++))>255||(r=e.charCodeAt(o++))>255||(i=e.charCodeAt(o++))>255)throw TypeError(`invalid character found`);t=n<<16|r<<8|i,a+=q0[t>>18&63]+q0[t>>12&63]+q0[t>>6&63]+q0[t&63]}return o?a.slice(0,o-3)+`===`.substring(o):a},$0=typeof Uint8Array.prototype.toBase64==`function`?Function.prototype.call.bind(Uint8Array.prototype.toBase64):e=>{let t=4096,n=[];for(let r=0,i=e.length;r<i;r+=t)n.push(Y0.apply(null,e.subarray(r,r+t)));return Q0(n.join(``))},ev=(e,t=!1)=>t?X0($0(e)):$0(e),tv=e=>{if(e.length<2){var t=e.charCodeAt(0);return t<128?e:t<2048?Y0(192|t>>>6)+Y0(128|t&63):Y0(224|t>>>12&15)+Y0(128|t>>>6&63)+Y0(128|t&63)}var t=65536+(e.charCodeAt(0)-55296)*1024+(e.charCodeAt(1)-56320);return Y0(240|t>>>18&7)+Y0(128|t>>>12&63)+Y0(128|t>>>6&63)+Y0(128|t&63)},nv=/[\uD800-\uDBFF][\uDC00-\uDFFF]|[^\x00-\x7F]/g,rv=e=>e.replace(nv,tv),iv=K0?e=>$0(K0.encode(e)):e=>Q0(rv(e)),av=(e,t=!1)=>t?X0(iv(e)):iv(e),ov=/[\xC0-\xDF][\x80-\xBF]|[\xE0-\xEF][\x80-\xBF]{2}|[\xF0-\xF7][\x80-\xBF]{3}/g,sv=e=>{switch(e.length){case 4:var t=((7&e.charCodeAt(0))<<18|(63&e.charCodeAt(1))<<12|(63&e.charCodeAt(2))<<6|63&e.charCodeAt(3))-65536;return Y0((t>>>10)+55296)+Y0((t&1023)+56320);case 3:return Y0((15&e.charCodeAt(0))<<12|(63&e.charCodeAt(1))<<6|63&e.charCodeAt(2));default:return Y0((31&e.charCodeAt(0))<<6|63&e.charCodeAt(1))}},cv=e=>e.replace(ov,sv),lv=typeof atob==`function`?e=>atob(e):e=>{e=e.replace(/\s+/g,``);let t=e.slice(-2)===`==`?2:+(e.slice(-1)===`=`),n=e.length-t,r=n&3;if(r===1||t&&t+r!==4||/[^A-Za-z\d+\/]/.test(e.slice(0,n)))throw TypeError(`malformed base64.`);e+=`==`.slice(2-(e.length&3));let i,a,o,s=[];for(let t=0;t<e.length;)i=J0[e.charAt(t++)]<<18|J0[e.charAt(t++)]<<12|(a=J0[e.charAt(t++)])<<6|(o=J0[e.charAt(t++)]),a===64?s.push(Y0(i>>16&255)):o===64?s.push(Y0(i>>16&255,i>>8&255)):s.push(Y0(i>>16&255,i>>8&255,i&255));return s.join(``)},uv=typeof Uint8Array.fromBase64==`function`?e=>Uint8Array.fromBase64(e):e=>{let t=lv(e),n=t.length,r=new Uint8Array(n);for(let e=0;e<n;e++)r[e]=t.charCodeAt(e);return r},dv=e=>uv(pv(e)),fv=G0?e=>G0.decode(uv(e)):e=>cv(lv(e)),pv=e=>Z0(e.replace(/[-_]/g,e=>e==`-`?`+`:`/`)),mv=e=>fv(pv(e)),hv=e=>{if(typeof e!=`string`)return!1;let t=e.replace(/\s+/g,``).replace(/={0,2}$/,``);return t.length%4==1?!1:!/[^\s0-9a-zA-Z\+/]/.test(t)||!/[^\s0-9a-zA-Z\-_]/.test(t)},gv=new WeakMap;function _v(e){let t=gv.get(e);if(t)return t;let n=Ts(a1(e));return gv.set(e,n),n}var vv={png:`image/png`,jpg:`image/jpeg`,gif:`image/gif`,webp:`image/webp`,avif:`image/avif`},yv=new Set([`image/png`,`image/jpeg`,`image/webp`,`image/gif`,`image/avif`]);function bv(e){return e.type===`image/svg+xml`||e.type===``&&e.name.toLowerCase().endsWith(`.svg`)}function xv(e){let t;try{t=W0(e)}catch{return null}let n=t.type===void 0?void 0:vv[t.type];return n?{type:n,width:t.width,height:t.height}:null}function Sv(e){return xv(e)?.type??`image/png`}function Cv(e){let t=/^\s*data:([^,]*),(.*?)\s*$/is.exec(e);if(!t)return null;let[,n=``,r=``]=t,i=n.split(`;`).map(e=>e.trim()),a=i.length>1&&i.at(-1)?.toLowerCase()===`base64`,o=i[0]?.toLowerCase()||`text/plain`,s;try{s=decodeURIComponent(r.replace(/%(?![\da-f]{2})/gi,`%25`))}catch{return null}if(!a)return{mimeType:o,bytes:new TextEncoder().encode(s)};let c=s.replace(/\s+/g,``);return c.replace(/={1,2}$/,``).length%4==1||!hv(c)?null:{mimeType:o,bytes:dv(c)}}function wv(e){return`data:${Sv(e)};base64,${ev(e)}`}function Tv(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function Ev(e){let t=xv(e);return t&&{width:t.width,height:t.height}}function Dv(e,t,n,r,i={width:n,height:r}){let a=e.imageScaleMode??`FILL`;if(a===`CROP`&&e.imageTransform){let i=e.imageTransform,a=H.invert(H.fromAffine(i));if(a)return H.multiply(H.scaled(t.width,t.height),a,H.scaled(1/n,1/r))}let o=(e.imageRotation??0)*Math.PI/180,s=Math.abs(Math.cos(o)),c=Math.abs(Math.sin(o)),l=i.width*s+i.height*c,u=i.width*c+i.height*s,d=H.multiply(H.translated(l/2,u/2),H.rotated(o),H.translated(-i.width/2,-i.height/2),H.scaled(i.width/n,i.height/r));if(a===`TILE`){let t=e.scale&&e.scale>0?e.scale:1;return H.multiply(H.scaled(t,t),d)}let f=(a===`FIT`?Math.min:Math.max)(t.width/l,t.height/u);return H.multiply(H.translated((t.width-l*f)/2,(t.height-u*f)/2),H.scaled(f,f),d)}function Ov(e){return e.type===`IMAGE`||e.type===`VIDEO`?e.imageHash:void 0}function kv(e){return[...e].flatMap(e=>Ov(e)??[])}function Av(e,t,n){for(let r of n){let n=e.get(r);n&&!t.has(r)&&t.set(r,new Uint8Array(n))}}function jv(e){if(!e||typeof e!=`object`)return!1;let t=e;return typeof t.r==`number`&&typeof t.g==`number`&&typeof t.b==`number`&&typeof t.a==`number`}function Mv(e){let t=e.source.fig.rawNodeFields.backgroundColor;return[{type:`SOLID`,color:jv(t)?structuredClone(t):{...te},opacity:1,visible:!0,blendMode:`NORMAL`}]}function Nv(e){let t=e.source.fig.rawNodeFields.backgroundPaints,n=Array.isArray(t)?Pc(t):Mv(e);return Object.freeze(c(n))}function Pv(e){let t=e&&Nv(e).find(e=>e.visible&&e.type===`SOLID`);return t?{...t.color,a:t.color.a*t.opacity}:{...te}}function Fv(e){let{backgroundPaints:t,backgroundColor:n}=e.source.fig.rawNodeFields;return t!==void 0||n!==void 0}function Iv(e,t,n=`light`){Lv(e,t,[{type:`SOLID`,color:{...o[n]},opacity:1,visible:!0,blendMode:`NORMAL`}])}function Lv(e,t,n){if(t.type!==`CANVAS`)throw Error(`backgrounds is only supported on pages`);if(n.length>1||n.some(e=>e.type!==`SOLID`))throw Error(`Page backgrounds currently support at most one solid paint`);let r=structuredClone(t.source.fig.rawNodeFields);r.backgroundPaints=n.map(e=>Sc(e)),n[0]&&(r.backgroundColor=structuredClone(n[0].color)),e.updateNode(t.id,{source:{...structuredClone(t.source),fig:{...structuredClone(t.source.fig),rawNodeFields:r}}})}function Rv(e,t,n,r,i){let a=1-i,o=a*e.x+i*t.x,s=a*e.y+i*t.y,c=a*t.x+i*n.x,l=a*t.y+i*n.y,u=a*n.x+i*r.x,d=a*n.y+i*r.y,f=a*o+i*c,p=a*s+i*l,m=a*c+i*u,h=a*l+i*d,g=a*f+i*m,_=a*p+i*h;return{left:{p0:{x:e.x,y:e.y},cp1:{x:o,y:s},cp2:{x:f,y:p},p3:{x:g,y:_}},right:{p0:{x:g,y:_},cp1:{x:m,y:h},cp2:{x:u,y:d},p3:{x:r.x,y:r.y}}}}function zv(e,t){let n=e.segments[t],r=e.vertices[n.start],i=e.vertices[n.end];return{p0:{x:r.x,y:r.y},cp1:{x:r.x+n.tangentStart.x,y:r.y+n.tangentStart.y},cp2:{x:i.x+n.tangentEnd.x,y:i.y+n.tangentEnd.y},p3:{x:i.x,y:i.y}}}function Bv(e){return e.tangentStart.x===0&&e.tangentStart.y===0&&e.tangentEnd.x===0&&e.tangentEnd.y===0}function Vv(e,t,n,r){let i=-e+3*t-3*n+r,a=2*(e-2*t+n),o=-e+t,s=[],c=1e-12;if(Math.abs(i)<c){if(Math.abs(a)>c){let e=-o/a;e>0&&e<1&&s.push(e)}}else{let e=a*a-4*i*o;if(e>=0){let t=Math.sqrt(e),n=(-a+t)/(2*i),r=(-a-t)/(2*i);n>0&&n<1&&s.push(n),r>0&&r<1&&Math.abs(r-n)>c&&s.push(r)}}return s}function Hv(e){let{vertices:t,segments:n}=e;if(t.length===0)return{x:0,y:0,width:0,height:0};let r=1/0,i=1/0,a=-1/0,o=-1/0,s=(e,t)=>{e<r&&(r=e),t<i&&(i=t),e>a&&(a=e),t>o&&(o=t)};for(let e of t)s(e.x,e.y);for(let t=0;t<n.length;t++){let{p0:n,cp1:r,cp2:i,p3:a}=zv(e,t);for(let e of Vv(n.x,r.x,i.x,a.x)){let t=l(n,r,i,a,e);s(t.x,t.y)}for(let e of Vv(n.y,r.y,i.y,a.y)){let t=l(n,r,i,a,e);s(t.x,t.y)}}return{x:r,y:i,width:a-r,height:o-i}}function Uv(e,t,n,r,i,a,o=64){let s=0,c=1/0;for(let u=0;u<=o;u++){let d=u/o,f=l(n,r,i,a,d),p=f.x-e,m=f.y-t,h=p*p+m*m;h<c&&(c=h,s=d)}let u=Math.max(0,s-1/o),d=Math.min(1,s+1/o);for(let o=0;o<5;o++){let o=(d-u)/4,f=u,p=1/0;for(let s=0;s<=4;s++){let c=u+o*s,d=l(n,r,i,a,c),m=d.x-e,h=d.y-t,g=m*m+h*h;g<p&&(p=g,f=c)}s=f,c=p,u=Math.max(0,s-o),d=Math.min(1,s+o)}let f=l(n,r,i,a,s);return{t:s,x:f.x,y:f.y,distance:Math.sqrt(c)}}function Wv(e,t,n,r){let i=r.x-n.x,a=r.y-n.y,o=i*i+a*a,s;s=o<1e-12?0:Math.max(0,Math.min(1,((e-n.x)*i+(t-n.y)*a)/o));let c=n.x+s*i,l=n.y+s*a,u=c-e,d=l-t;return{t:s,x:c,y:l,distance:Math.hypot(u,d)}}function Gv(e,t,n,r){let i=null;for(let a=0;a<n.segments.length;a++){let o=n.segments[a],s;if(Bv(o))s=Wv(e,t,n.vertices[o.start],n.vertices[o.end]);else{let{p0:r,cp1:i,cp2:o,p3:c}=zv(n,a);s=Uv(e,t,r,i,o,c)}s.distance<=r&&(!i||s.distance<i.distance)&&(i={...s,segmentIndex:a})}return i}var Kv={butt:`NONE`,round:`ROUND`,square:`SQUARE`},qv={miter:`MITER`,round:`ROUND`,bevel:`BEVEL`};function Jv(e,t,n,r){return{type:`SOLID`,color:e,weight:t,opacity:1,visible:!0,align:`CENTER`,cap:Kv[n]??`NONE`,join:qv[r]??`MITER`}}function Yv(e){return{strokeCap:e.cap??`NONE`,strokeJoin:e.join??`MITER`}}var Xv=t((e=>{function t(e,t){return t===void 0&&(t=Object),t&&typeof t.getOwnPropertyDescriptors==`function`&&(e=t.create(null,t.getOwnPropertyDescriptors(e))),t&&typeof t.freeze==`function`?t.freeze(e):e}function n(e,t){return Object.prototype.hasOwnProperty.call(e,t)}var r=t({allowfullscreen:!0,async:!0,autofocus:!0,autoplay:!0,checked:!0,controls:!0,default:!0,defer:!0,disabled:!0,formnovalidate:!0,hidden:!0,ismap:!0,itemscope:!0,loop:!0,multiple:!0,muted:!0,nomodule:!0,novalidate:!0,open:!0,playsinline:!0,readonly:!0,required:!0,reversed:!0,selected:!0}),i=t({area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0}),a=t({script:!1,style:!1,textarea:!0,title:!0});function o(e){return e===s.HTML}var s=t({HTML:`text/html`,XML_APPLICATION:`application/xml`,XML_TEXT:`text/xml`,XML_XHTML_APPLICATION:`application/xhtml+xml`,XML_SVG_IMAGE:`image/svg+xml`}),c=Object.keys(s).map(function(e){return s[e]}),l=t({HTML:`http://www.w3.org/1999/xhtml`,SVG:`http://www.w3.org/2000/svg`,XML:`http://www.w3.org/XML/1998/namespace`,XMLNS:`http://www.w3.org/2000/xmlns/`});e.assign=function(e,t){if(typeof e!=`object`||!e)throw TypeError(`target is not an object`);for(var r in t)n(t,r)&&(e[r]=t[r]);return e},e.find=function(e,t,r){if(r===void 0&&(r=Array.prototype),e&&typeof r.find==`function`)return r.find.call(e,t);for(var i=0;i<e.length;i++)if(n(e,i)){var a=e[i];if(t.call(void 0,a,i,e))return a}},e.freeze=t,e.HTML_BOOLEAN_ATTRIBUTES=r,e.HTML_RAW_TEXT_ELEMENTS=a,e.HTML_VOID_ELEMENTS=i,e.hasDefaultHTMLNamespace=function(e){return o(e)||e===s.XML_XHTML_APPLICATION},e.hasOwn=n,e.isHTMLBooleanAttribute=function(e){return n(r,e.toLowerCase())},e.isHTMLRawTextElement=function(e){var t=e.toLowerCase();return n(a,t)&&!a[t]},e.isHTMLEscapableRawTextElement=function(e){var t=e.toLowerCase();return n(a,t)&&a[t]},e.isHTMLMimeType=o,e.isHTMLVoidElement=function(e){return n(i,e.toLowerCase())},e.isValidMimeType=function(e){return c.indexOf(e)>-1},e.MIME_TYPE=s,e.NAMESPACE=l})),Zv=t((e=>{var t=Xv();function n(e,t){e.prototype=Object.create(Error.prototype,{constructor:{value:e},name:{value:e.name,enumerable:!0,writable:t}})}var r=t.freeze({Error:`Error`,IndexSizeError:`IndexSizeError`,DomstringSizeError:`DomstringSizeError`,HierarchyRequestError:`HierarchyRequestError`,WrongDocumentError:`WrongDocumentError`,InvalidCharacterError:`InvalidCharacterError`,NoDataAllowedError:`NoDataAllowedError`,NoModificationAllowedError:`NoModificationAllowedError`,NotFoundError:`NotFoundError`,NotSupportedError:`NotSupportedError`,InUseAttributeError:`InUseAttributeError`,InvalidStateError:`InvalidStateError`,SyntaxError:`SyntaxError`,InvalidModificationError:`InvalidModificationError`,NamespaceError:`NamespaceError`,InvalidAccessError:`InvalidAccessError`,ValidationError:`ValidationError`,TypeMismatchError:`TypeMismatchError`,SecurityError:`SecurityError`,NetworkError:`NetworkError`,AbortError:`AbortError`,URLMismatchError:`URLMismatchError`,QuotaExceededError:`QuotaExceededError`,TimeoutError:`TimeoutError`,InvalidNodeTypeError:`InvalidNodeTypeError`,DataCloneError:`DataCloneError`,EncodingError:`EncodingError`,NotReadableError:`NotReadableError`,UnknownError:`UnknownError`,ConstraintError:`ConstraintError`,DataError:`DataError`,TransactionInactiveError:`TransactionInactiveError`,ReadOnlyError:`ReadOnlyError`,VersionError:`VersionError`,OperationError:`OperationError`,NotAllowedError:`NotAllowedError`,OptOutError:`OptOutError`}),i=Object.keys(r);function a(e){return typeof e==`number`&&e>=1&&e<=25}function o(e){return typeof e==`string`&&e.substring(e.length-r.Error.length)===r.Error}function s(e,t){a(e)?(this.name=i[e],this.message=t||``):(this.message=e,this.name=o(t)?t:r.Error),Error.captureStackTrace&&Error.captureStackTrace(this,s)}n(s,!0),Object.defineProperties(s.prototype,{code:{enumerable:!0,get:function(){var e=i.indexOf(this.name);return a(e)?e:0}}});for(var c={INDEX_SIZE_ERR:1,DOMSTRING_SIZE_ERR:2,HIERARCHY_REQUEST_ERR:3,WRONG_DOCUMENT_ERR:4,INVALID_CHARACTER_ERR:5,NO_DATA_ALLOWED_ERR:6,NO_MODIFICATION_ALLOWED_ERR:7,NOT_FOUND_ERR:8,NOT_SUPPORTED_ERR:9,INUSE_ATTRIBUTE_ERR:10,INVALID_STATE_ERR:11,SYNTAX_ERR:12,INVALID_MODIFICATION_ERR:13,NAMESPACE_ERR:14,INVALID_ACCESS_ERR:15,VALIDATION_ERR:16,TYPE_MISMATCH_ERR:17,SECURITY_ERR:18,NETWORK_ERR:19,ABORT_ERR:20,URL_MISMATCH_ERR:21,QUOTA_EXCEEDED_ERR:22,TIMEOUT_ERR:23,INVALID_NODE_TYPE_ERR:24,DATA_CLONE_ERR:25},l=Object.entries(c),u=0;u<l.length;u++){var d=l[u][0];s[d]=l[u][1]}function f(e,t,n){this.message=e,this.locator=t,this.cause=n,Error.captureStackTrace&&Error.captureStackTrace(this,f)}n(f),e.DOMException=s,e.DOMExceptionName=r,e.ExceptionCode=c,e.ParseError=f})),Qv=t((e=>{function t(e){try{typeof e!=`function`&&(e=RegExp);var t=new e(`𝌆`,`u`).exec(`𝌆`);return!!t&&t[0].length===2}catch{}return!1}var n=t();function r(e){if(e.source[0]!==`[`)throw Error(e+` can not be used with chars`);return e.source.slice(1,e.source.lastIndexOf(`]`))}function i(e,t){if(e.source[0]!==`[`)throw Error(`/`+e.source+`/ can not be used with chars_without`);if(!t||typeof t!=`string`)throw Error(JSON.stringify(t)+` is not a valid search`);if(e.source.indexOf(t)===-1)throw Error(`"`+t+`" is not is /`+e.source+`/`);if(t===`-`&&e.source.indexOf(t)!==1)throw Error(`"`+t+`" is not at the first postion of /`+e.source+`/`);return new RegExp(e.source.replace(t,``),n?`u`:``)}function a(e){var t=this;return new RegExp(Array.prototype.slice.call(arguments).map(function(e){var n=typeof e==`string`;if(n&&t===void 0&&e===`|`)throw Error("use regg instead of reg to wrap expressions with `|`!");return n?e:e.source}).join(``),n?`u`:``)}function o(e){if(arguments.length===0)throw Error(`no parameters provided`);return a.apply(o,[`(?:`].concat(Array.prototype.slice.call(arguments),[`)`]))}var s=`\uFFFD`,c=/[-\x09\x0A\x0D\x20-\x2C\x2E-\uD7FF\uE000-\uFFFD]/;n&&(c=a(`[`,r(c),`\\u{10000}-\\u{10FFFF}`,`]`));var l=RegExp(`[^`+r(c)+`]`,n?`u`:``),u=/[\x20\x09\x0D\x0A]/,d=r(u),f=a(u,`+`),p=a(u,`*`),m=/[:_a-zA-Z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/;n&&(m=a(`[`,r(m),`\\u{10000}-\\u{10FFFF}`,`]`));var h=a(`[`,r(m),r(/[-.0-9\xB7]/),r(/[\u0300-\u036F\u203F-\u2040]/),`]`),g=a(m,h,`*`),_=a(`^`,g,`$`),v=a(h,`+`),y=o(a(`&`,g,`;`),`|`,o(/&#[0-9]+;|&#x[0-9a-fA-F]+;/)),b=a(`%`,g,`;`),x=o(a(`"`,o(/[^%&"]/,`|`,b,`|`,y),`*`,`"`),`|`,a(`'`,o(/[^%&']/,`|`,b,`|`,y),`*`,`'`)),S=o(`"`,o(/[^<&"]/,`|`,y),`*`,`"`,`|`,`'`,o(/[^<&']/,`|`,y),`*`,`'`),C=a(i(m,`:`),i(h,`:`),`*`),w=a(`^`,C,`$`),T=a(C,o(`:`,C),`?`),E=a(`^`,T,`$`),D=a(`(`,T,`)`),O=o(/"[^"]*"|'[^']*'/),ee=a(/^<\?/,`(`,g,`)`,o(f,`(?!`,u,`)(`,c,`*?)`),`?`,/\?>/),te=/[\x20\x0D\x0Aa-zA-Z0-9-'()+,./:=?;!*#@$_%]/,k=o(`"`,te,`*"`,`|`,`'`,i(te,`'`),`*'`),A=`<!--`,j=`-->`,M=a(A,o(i(c,`-`),`|`,a(`-`,i(c,`-`))),`*`,j),N=`#PCDATA`,P=o(`EMPTY`,`|`,`ANY`,`|`,o(a(/\(/,p,N,o(p,/\|/,p,T),`*`,p,/\)\*/),`|`,a(/\(/,p,N,p,/\)/)),`|`,a(/\([^>]+\)/,/[?*+]?/)),F=a(`<!ELEMENT`,f,o(T,`|`,b),f,o(P,`|`,b),p,`>`),I=a(`<!ATTLIST`,f,g,o(f,g,f,o(/CDATA|ID|IDREF|IDREFS|ENTITY|ENTITIES|NMTOKEN|NMTOKENS/,`|`,o(a(`NOTATION`,f,/\(/,p,g,o(p,/\|/,p,g),`*`,p,/\)/),`|`,a(/\(/,p,v,o(p,/\|/,p,v),`*`,p,/\)/))),f,o(/#REQUIRED|#IMPLIED/,`|`,o(o(`#FIXED`,f),`?`,S))),`*`,p,`>`),L=`about:legacy-compat`,ne=o(`"`+L+`"`,`|`,`'`+L+`'`),R=`SYSTEM`,z=`PUBLIC`,B=o(o(R,f,O),`|`,o(z,f,k,f,O)),re=a(`^`,o(o(R,f,`(?<SystemLiteralOnly>`,O,`)`),`|`,o(z,f,`(?<PubidLiteral>`,k,`)`,f,`(?<SystemLiteral>`,O,`)`))),ie=a(`^`,k,`$`),ae=a(`^`,O,`$`),oe=o(x,`|`,o(B,o(f,`NDATA`,f,g),`?`)),se=`<!ENTITY`,ce=o(a(se,f,g,f,oe,p,`>`),`|`,a(se,f,`%`,f,g,f,o(x,`|`,B),p,`>`)),le=a(`<!NOTATION`,f,g,f,o(B,`|`,a(z,f,k)),p,`>`),ue=a(p,`=`,p),de=/1[.]\d+/,V=a(f,`version`,ue,o(`'`,de,`'`,`|`,`"`,de,`"`)),fe=/[A-Za-z][-A-Za-z0-9._]*/,pe=a(/^<\?xml/,V,o(f,`encoding`,ue,o(`"`,fe,`"`,`|`,`'`,fe,`'`)),`?`,o(f,`standalone`,ue,o(`'`,o(`yes`,`|`,`no`),`'`,`|`,`"`,o(`yes`,`|`,`no`),`"`)),`?`,p,/\?>/),me=`<!DOCTYPE`,he=`<![CDATA[`,ge=`]]>`,_e=a(/<!\[CDATA\[/,a(c,`*?`,/\]\]>/));e.chars=r,e.chars_without=i,e.detectUnicodeSupport=t,e.reg=a,e.regg=o,e.ABOUT_LEGACY_COMPAT=L,e.ABOUT_LEGACY_COMPAT_SystemLiteral=ne,e.AttlistDecl=I,e.CDATA_START=he,e.CDATA_END=ge,e.CDSect=_e,e.Char=c,e.Comment=M,e.COMMENT_START=A,e.COMMENT_END=j,e.DOCTYPE_DECL_START=me,e.elementdecl=F,e.EntityDecl=ce,e.EntityValue=x,e.ExternalID=B,e.ExternalID_match=re,e.Name=g,e.Name_exact=_,e.NCName_exact=w,e.NotationDecl=le,e.Reference=y,e.PEReference=b,e.PI=ee,e.PUBLIC=z,e.PubidLiteral=k,e.PubidLiteral_match=ie,e.QName=T,e.QName_exact=E,e.QName_group=D,e.S=f,e.SChar_s=d,e.S_OPT=p,e.SYSTEM=R,e.SystemLiteral=O,e.SystemLiteral_match=ae,e.InvalidChar=l,e.UNICODE_REPLACEMENT_CHARACTER=s,e.UNICODE_SUPPORT=n,e.XMLDecl=pe})),$v=t((e=>{var t=Xv(),n=t.find,r=t.hasDefaultHTMLNamespace,i=t.hasOwn,a=t.isHTMLMimeType,o=t.isHTMLRawTextElement,s=t.isHTMLVoidElement,c=t.MIME_TYPE,l=t.NAMESPACE,u=Symbol(),d=Zv(),f=d.DOMException,p=d.DOMExceptionName,m=Qv();function h(e){if(e!==u)throw TypeError(`Illegal constructor`)}function g(e){return e!==``}function _(e){return e?e.split(/[\t\n\f\r ]+/).filter(g):[]}function v(e,t){return i(e,t)||(e[t]=!0),e}function y(e){if(!e)return[];var t=_(e);return Object.keys(t.reduce(v,{}))}function b(e){return function(t){return e&&e.indexOf(t)!==-1}}function x(e){if(!m.QName_exact.test(e))throw new f(f.INVALID_CHARACTER_ERR,`invalid character in qualified name "`+e+`"`)}function S(e,n){x(n),e||=null;var r=null,i=n;if(n.indexOf(`:`)>=0){var a=n.split(`:`);r=a[0],i=a[1]}if(r!==null&&e===null)throw new f(f.NAMESPACE_ERR,`prefix is non-null and namespace is null`);if(r===`xml`&&e!==t.NAMESPACE.XML)throw new f(f.NAMESPACE_ERR,`prefix is "xml" and namespace is not the XML namespace`);if((r===`xmlns`||n===`xmlns`)&&e!==t.NAMESPACE.XMLNS)throw new f(f.NAMESPACE_ERR,`either qualifiedName or prefix is "xmlns" and namespace is not the XMLNS namespace`);if(e===t.NAMESPACE.XMLNS&&r!==`xmlns`&&n!==`xmlns`)throw new f(f.NAMESPACE_ERR,`namespace is the XMLNS namespace and neither qualifiedName nor prefix is "xmlns"`);return[e,r,i]}function C(e,t){for(var n in e)i(e,n)&&(t[n]=e[n])}function w(e,t){var n=e.prototype;if(!(n instanceof t)){function r(){}r.prototype=t.prototype,r=new r,C(n,r),e.prototype=n=r}n.constructor!=e&&(typeof e!=`function`&&console.error(`unknown Class:`+e),n.constructor=e)}var T={},E=T.ELEMENT_NODE=1,D=T.ATTRIBUTE_NODE=2,O=T.TEXT_NODE=3,ee=T.CDATA_SECTION_NODE=4,te=T.ENTITY_REFERENCE_NODE=5,k=T.ENTITY_NODE=6,A=T.PROCESSING_INSTRUCTION_NODE=7,j=T.COMMENT_NODE=8,M=T.DOCUMENT_NODE=9,N=T.DOCUMENT_TYPE_NODE=10,P=T.DOCUMENT_FRAGMENT_NODE=11,F=T.NOTATION_NODE=12,I=t.freeze({DOCUMENT_POSITION_DISCONNECTED:1,DOCUMENT_POSITION_PRECEDING:2,DOCUMENT_POSITION_FOLLOWING:4,DOCUMENT_POSITION_CONTAINS:8,DOCUMENT_POSITION_CONTAINED_BY:16,DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:32});function L(e,t){if(t.length<e.length)return L(t,e);var n=null;for(var r in e){if(e[r]!==t[r])return n;n=e[r]}return n}function ne(e){return e.guid||=Math.random(),e.guid}function R(){}R.prototype={length:0,item:function(e){return e>=0&&e<this.length?this[e]:null},toString:function(e){for(var t=typeof e==`function`?{requireWellFormed:!1,splitCDATASections:!0,nodeFilter:e}:e?{requireWellFormed:!!e.requireWellFormed,splitCDATASections:e.splitCDATASections!==!1,nodeFilter:e.nodeFilter||null}:{requireWellFormed:!1,splitCDATASections:!0,nodeFilter:null},n=[],r=0;r<this.length;r++)qe(this[r],n,null,t);return n.join(``)},filter:function(e){return Array.prototype.filter.call(this,e)},indexOf:function(e){return Array.prototype.indexOf.call(this,e)}},R.prototype[Symbol.iterator]=function(){var e=this,t=0;return{next:function(){return t<e.length?{value:e[t++],done:!1}:{done:!0}},return:function(){return{done:!0}}}};function z(e,t){this._node=e,this._refresh=t,B(this)}function B(e){var t=e._node._inc||e._node.ownerDocument._inc;if(e._inc!==t){var n=e._refresh(e._node);if(Xe(e,`length`,n.length),!e.$$length||n.length<e.$$length)for(var r=n.length;r in e;r++)i(e,r)&&delete e[r];C(n,e),e._inc=t}}z.prototype.item=function(e){return B(this),this[e]||null},w(z,R);function re(){this._nsIndex=Object.create(null),this._noNsIndex=Object.create(null)}function ie(e,t){for(var n=0;n<e.length;){if(e[n]===t)return n;n++}}function ae(e,t,n){if(!t)return e._noNsIndex;var r=e._nsIndex[t];return!r&&n&&(r=e._nsIndex[t]=Object.create(null)),r}function oe(e,t,n){var r=ae(e,t,!1);return r&&r[n]||null}function se(e,t){ae(e,t.namespaceURI,!0)[t.localName]=t}function ce(e,t){var n=ae(e,t.namespaceURI,!1);n&&delete n[t.localName]}function le(e,t,n,r){if(r?t[ie(t,r)]=n:(t[t.length]=n,t.length++),se(t,n),e){n.ownerElement=e;var i=e.ownerDocument;i&&(r&&_e(i,e,r),ge(i,e,n))}}function ue(e,t,n){var r=ie(t,n);if(r>=0){for(var i=t.length-1;r<=i;)t[r]=t[++r];if(t.length=i,ce(t,n),e){var a=e.ownerDocument;a&&_e(a,e,n),n.ownerElement=null}}}re.prototype={length:0,item:R.prototype.item,getNamedItem:function(e){this._ownerElement&&this._ownerElement._isInHTMLDocumentAndNamespace()&&(e=e.toLowerCase());for(var t=0;t<this.length;){var n=this[t];if(n.nodeName===e)return n;t++}return null},setNamedItem:function(e){var t=e.ownerElement;if(t&&t!==this._ownerElement)throw new f(f.INUSE_ATTRIBUTE_ERR);var n=oe(this,e.namespaceURI,e.localName);return n===e?e:(le(this._ownerElement,this,e,n),n)},setNamedItemNS:function(e){return this.setNamedItem(e)},removeNamedItem:function(e){var t=this.getNamedItem(e);if(!t)throw new f(f.NOT_FOUND_ERR,e);return ue(this._ownerElement,this,t),t},removeNamedItemNS:function(e,t){var n=this.getNamedItemNS(e,t);if(!n)throw new f(f.NOT_FOUND_ERR,e?e+` : `+t:t);return ue(this._ownerElement,this,n),n},getNamedItemNS:function(e,t){e||=null;for(var n=0;n<this.length;){var r=this[n];if(r.localName===t&&r.namespaceURI===e)return r;n++}return null}},re.prototype[Symbol.iterator]=function(){var e=this,t=0;return{next:function(){return t<e.length?{value:e[t++],done:!1}:{done:!0}},return:function(){return{done:!0}}}};function de(){}de.prototype={hasFeature:function(e,t){return!0},createDocument:function(e,t,n){var r=c.XML_APPLICATION;e===l.HTML?r=c.XML_XHTML_APPLICATION:e===l.SVG&&(r=c.XML_SVG_IMAGE);var i=new he(u,{contentType:r});if(i.implementation=this,i.childNodes=new R,i.doctype=n||null,n&&i.appendChild(n),t){var a=i.createElementNS(e,t);i.appendChild(a)}return i},createDocumentType:function(e,t,n,r){x(e);var i=new Le(u);return i.name=e,i.nodeName=e,i.publicId=t||``,i.systemId=n||``,i.internalSubset=r||``,i.childNodes=new R,i},createHTMLDocument:function(e){var t=new he(u,{contentType:c.HTML});if(t.implementation=this,t.childNodes=new R,e!==!1){t.doctype=this.createDocumentType(`html`),t.doctype.ownerDocument=t,t.appendChild(t.doctype);var n=t.createElement(`html`);t.appendChild(n);var r=t.createElement(`head`);if(n.appendChild(r),typeof e==`string`){var i=t.createElement(`title`);i.appendChild(t.createTextNode(e)),r.appendChild(i)}n.appendChild(t.createElement(`body`))}return t}};function V(e){h(e)}V.prototype={firstChild:null,lastChild:null,previousSibling:null,nextSibling:null,parentNode:null,get parentElement(){return this.parentNode&&this.parentNode.nodeType===this.ELEMENT_NODE?this.parentNode:null},childNodes:null,ownerDocument:null,nodeValue:null,namespaceURI:null,prefix:null,localName:null,baseURI:`about:blank`,get isConnected(){var e=this.getRootNode();return e&&e.nodeType===e.DOCUMENT_NODE},contains:function(e){if(!e)return!1;var t=e;do{if(this===t)return!0;t=t.parentNode}while(t);return!1},getRootNode:function(e){var t=this;do{if(!t.parentNode)return t;t=t.parentNode}while(t)},isEqualNode:function(e){if(!e)return!1;for(var t=[{node:this,other:e}];t.length>0;){var n=t.pop(),r=n.node,i=n.other;if(r.nodeType!==i.nodeType)return!1;switch(r.nodeType){case r.DOCUMENT_TYPE_NODE:if(r.name!==i.name||r.publicId!==i.publicId||r.systemId!==i.systemId)return!1;break;case r.ELEMENT_NODE:if(r.namespaceURI!==i.namespaceURI||r.prefix!==i.prefix||r.localName!==i.localName||r.attributes.length!==i.attributes.length)return!1;for(var a=0;a<r.attributes.length;a++){var o=r.attributes.item(a),s=i.getAttributeNodeNS(o.namespaceURI,o.localName);if(!s)return!1;t.push({node:o,other:s})}break;case r.ATTRIBUTE_NODE:if(r.namespaceURI!==i.namespaceURI||r.localName!==i.localName||r.value!==i.value)return!1;break;case r.PROCESSING_INSTRUCTION_NODE:if(r.target!==i.target||r.data!==i.data)return!1;break;case r.TEXT_NODE:case r.CDATA_SECTION_NODE:case r.COMMENT_NODE:if(r.data!==i.data)return!1}if(r.childNodes.length!==i.childNodes.length)return!1;for(var a=r.childNodes.length-1;a>=0;a--)t.push({node:r.childNodes[a],other:i.childNodes[a]})}return!0},isSameNode:function(e){return this===e},insertBefore:function(e,t){return Ae(this,e,t)},replaceChild:function(e,t){Ae(this,e,t,ke),t&&this.removeChild(t)},removeChild:function(e){return ye(this,e)},appendChild:function(e){return this.insertBefore(e,null)},hasChildNodes:function(){return this.firstChild!=null},cloneNode:function(e){return Ye(this.ownerDocument||this,this,e)},normalize:function(){me(this,null,{enter:function(e){for(var t=e.firstChild;t;){var n=t.nextSibling;if(n!==null&&n.nodeType===O&&t.nodeType===O){for(var r=[],i=n;i!==null&&i.nodeType===O;)r.push(i.data),i=i.nextSibling;for(var a=t.nextSibling;a!==i;){var o=a.nextSibling;a.parentNode=null,a.previousSibling=null,a.nextSibling=null,a=o}t.nextSibling=i,i===null?e.lastChild=t:i.previousSibling=t,t.appendData(r.join(``)),ve(e.ownerDocument,e),t=i}else t=n}return!0}})},isSupported:function(e,t){return this.ownerDocument.implementation.hasFeature(e,t)},lookupPrefix:function(e){for(var t=this;t;){var n=t._nsMap;if(n){for(var r in n)if(i(n,r)&&n[r]===e)return r}t=t.nodeType==D?t.ownerDocument:t.parentNode}return null},lookupNamespaceURI:function(e){for(var t=this;t;){var n=t._nsMap;if(n&&i(n,e))return n[e];t=t.nodeType==D?t.ownerDocument:t.parentNode}return null},isDefaultNamespace:function(e){return this.lookupPrefix(e)==null},compareDocumentPosition:function(e){if(this===e)return 0;var t=e,n=this,r=null,i=null;if(t instanceof Me&&(r=t,t=r.ownerElement),n instanceof Me&&(i=n,n=i.ownerElement,r&&t&&n===t))for(var a=0,o;o=n.attributes[a];a++){if(o===r)return I.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC+I.DOCUMENT_POSITION_PRECEDING;if(o===i)return I.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC+I.DOCUMENT_POSITION_FOLLOWING}if(!t||!n||n.ownerDocument!==t.ownerDocument)return I.DOCUMENT_POSITION_DISCONNECTED+I.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC+(ne(n.ownerDocument)>ne(t.ownerDocument)?I.DOCUMENT_POSITION_FOLLOWING:I.DOCUMENT_POSITION_PRECEDING);if(i&&t===n)return I.DOCUMENT_POSITION_CONTAINS+I.DOCUMENT_POSITION_PRECEDING;if(r&&t===n)return I.DOCUMENT_POSITION_CONTAINED_BY+I.DOCUMENT_POSITION_FOLLOWING;for(var s=[],c=t.parentNode;c;){if(!i&&c===n)return I.DOCUMENT_POSITION_CONTAINED_BY+I.DOCUMENT_POSITION_FOLLOWING;s.push(c),c=c.parentNode}s.reverse();for(var l=[],u=n.parentNode;u;){if(!r&&u===t)return I.DOCUMENT_POSITION_CONTAINS+I.DOCUMENT_POSITION_PRECEDING;l.push(u),u=u.parentNode}l.reverse();var d=L(s,l);for(var f in d.childNodes){var p=d.childNodes[f];if(p===n)return I.DOCUMENT_POSITION_FOLLOWING;if(p===t)return I.DOCUMENT_POSITION_PRECEDING;if(l.indexOf(p)>=0)return I.DOCUMENT_POSITION_FOLLOWING;if(s.indexOf(p)>=0)return I.DOCUMENT_POSITION_PRECEDING}return 0}};function fe(e){return e==`<`&&`&lt;`||e==`>`&&`&gt;`||e==`&`&&`&amp;`||e==`"`&&`&quot;`||`&#`+e.charCodeAt()+`;`}C(T,V),C(T,V.prototype),C(I,V),C(I,V.prototype);function pe(e,t){me(e,null,{enter:function(e){return!t(e)||me.STOP}})}function me(e,t,n){for(var r=[{node:e,context:t,phase:me.ENTER}];r.length>0;){var i=r.pop();if(i.phase===me.ENTER){var a=n.enter(i.node,i.context);if(a===me.STOP)return me.STOP;if(r.push({node:i.node,context:a,phase:me.EXIT}),a==null)continue;for(var o=i.node.lastChild;o;)r.push({node:o,context:a,phase:me.ENTER}),o=o.previousSibling}else n.exit&&n.exit(i.node,i.context)}}me.STOP=Symbol(`walkDOM.STOP`),me.ENTER=0,me.EXIT=1;function he(e,t){h(e);var n=t||{};this.ownerDocument=this,this.contentType=n.contentType||c.XML_APPLICATION,this.type=a(this.contentType)?`html`:`xml`}function ge(e,t,n){e&&e._inc++,n.namespaceURI===l.XMLNS&&(t._nsMap[n.prefix?n.localName:``]=n.value)}function _e(e,t,n,r){e&&e._inc++,n.namespaceURI===l.XMLNS&&delete t._nsMap[n.prefix?n.localName:``]}function ve(e,t,n){if(e&&e._inc){e._inc++;var r=t.childNodes;if(n&&!n.nextSibling)r[r.length++]=n;else{for(var i=t.firstChild,a=0;i;)r[a++]=i,i=i.nextSibling;r.length=a,delete r[r.length]}}}function ye(e,t){if(e!==t.parentNode)throw new f(f.NOT_FOUND_ERR,`child's parent is not parent`);var n=t.previousSibling,r=t.nextSibling;return n?n.nextSibling=r:e.firstChild=r,r?r.previousSibling=n:e.lastChild=n,ve(e.ownerDocument,e),t.parentNode=null,t.previousSibling=null,t.nextSibling=null,t}function be(e){return e&&(e.nodeType===V.DOCUMENT_NODE||e.nodeType===V.DOCUMENT_FRAGMENT_NODE||e.nodeType===V.ELEMENT_NODE)}function xe(e){return e&&(e.nodeType===V.CDATA_SECTION_NODE||e.nodeType===V.COMMENT_NODE||e.nodeType===V.DOCUMENT_FRAGMENT_NODE||e.nodeType===V.DOCUMENT_TYPE_NODE||e.nodeType===V.ELEMENT_NODE||e.nodeType===V.PROCESSING_INSTRUCTION_NODE||e.nodeType===V.TEXT_NODE)}function Se(e){return e&&e.nodeType===V.DOCUMENT_TYPE_NODE}function Ce(e){return e&&e.nodeType===V.ELEMENT_NODE}function we(e){return e&&e.nodeType===V.TEXT_NODE}function Te(e,t){var r=e.childNodes||[];if(n(r,Ce)||Se(t))return!1;var i=n(r,Se);return!(t&&i&&r.indexOf(i)>r.indexOf(t))}function Ee(e,t){var r=e.childNodes||[];function i(e){return Ce(e)&&e!==t}if(n(r,i))return!1;var a=n(r,Se);return!(t&&a&&r.indexOf(a)>r.indexOf(t))}function De(e,t,n){if(!be(e))throw new f(f.HIERARCHY_REQUEST_ERR,`Unexpected parent node type `+e.nodeType);if(n&&n.parentNode!==e)throw new f(f.NOT_FOUND_ERR,`child not in parent`);if(!xe(t)||Se(t)&&e.nodeType!==V.DOCUMENT_NODE)throw new f(f.HIERARCHY_REQUEST_ERR,`Unexpected node type `+t.nodeType+` for parent node type `+e.nodeType)}function Oe(e,t,r){var i=e.childNodes||[],a=t.childNodes||[];if(t.nodeType===V.DOCUMENT_FRAGMENT_NODE){var o=a.filter(Ce);if(o.length>1||n(a,we))throw new f(f.HIERARCHY_REQUEST_ERR,`More than one element or text in fragment`);if(o.length===1&&!Te(e,r))throw new f(f.HIERARCHY_REQUEST_ERR,`Element in fragment can not be inserted before doctype`)}if(Ce(t)&&!Te(e,r))throw new f(f.HIERARCHY_REQUEST_ERR,`Only one element can be added and only after doctype`);if(Se(t)){if(n(i,Se))throw new f(f.HIERARCHY_REQUEST_ERR,`Only one doctype is allowed`);var s=n(i,Ce);if(r&&i.indexOf(s)<i.indexOf(r))throw new f(f.HIERARCHY_REQUEST_ERR,`Doctype can only be inserted before an element`);if(!r&&s)throw new f(f.HIERARCHY_REQUEST_ERR,`Doctype can not be appended since element is present`)}}function ke(e,t,r){var i=e.childNodes||[],a=t.childNodes||[];if(t.nodeType===V.DOCUMENT_FRAGMENT_NODE){var o=a.filter(Ce);if(o.length>1||n(a,we))throw new f(f.HIERARCHY_REQUEST_ERR,`More than one element or text in fragment`);if(o.length===1&&!Ee(e,r))throw new f(f.HIERARCHY_REQUEST_ERR,`Element in fragment can not be inserted before doctype`)}if(Ce(t)&&!Ee(e,r))throw new f(f.HIERARCHY_REQUEST_ERR,`Only one element can be added and only after doctype`);if(Se(t)){function e(e){return Se(e)&&e!==r}if(n(i,e))throw new f(f.HIERARCHY_REQUEST_ERR,`Only one doctype is allowed`);var s=n(i,Ce);if(r&&i.indexOf(s)<i.indexOf(r))throw new f(f.HIERARCHY_REQUEST_ERR,`Doctype can only be inserted before an element`)}}function Ae(e,t,n,r){De(e,t,n),e.nodeType===V.DOCUMENT_NODE&&(r||Oe)(e,t,n);var i=t.parentNode;if(i&&i.removeChild(t),t.nodeType===P){var a=t.firstChild;if(a==null)return t;var o=t.lastChild}else a=o=t;var s=n?n.previousSibling:e.lastChild;a.previousSibling=s,o.nextSibling=n,s?s.nextSibling=a:e.firstChild=a,n==null?e.lastChild=o:n.previousSibling=o;do a.parentNode=e;while(a!==o&&(a=a.nextSibling));return ve(e.ownerDocument||e,e,t),t.nodeType==P&&(t.firstChild=t.lastChild=null),t}he.prototype={implementation:null,nodeName:`#document`,nodeType:M,doctype:null,documentElement:null,_inc:1,insertBefore:function(e,t){if(e.nodeType===P){for(var n=e.firstChild;n;){var r=n.nextSibling;this.insertBefore(n,t),n=r}return e}return Ae(this,e,t),e.ownerDocument=this,this.documentElement===null&&e.nodeType===E&&(this.documentElement=e),e},removeChild:function(e){var t=ye(this,e);return t===this.documentElement&&(this.documentElement=null),t},replaceChild:function(e,t){Ae(this,e,t,ke),e.ownerDocument=this,t&&this.removeChild(t),Ce(e)&&(this.documentElement=e)},importNode:function(e,t){return Je(this,e,t)},getElementById:function(e){var t=null;return pe(this.documentElement,function(n){if(n.nodeType==E&&n.getAttribute(`id`)==e)return t=n,!0}),t},createElement:function(e){var t=new je(u);t.ownerDocument=this,this.type===`html`&&(e=e.toLowerCase()),r(this.contentType)&&(t.namespaceURI=l.HTML),t.nodeName=e,t.tagName=e,t.localName=e,t.childNodes=new R;var n=t.attributes=new re;return n._ownerElement=t,t},createDocumentFragment:function(){var e=new Ve(u);return e.ownerDocument=this,e.childNodes=new R,e},createTextNode:function(e){var t=new Pe(u);return t.ownerDocument=this,t.childNodes=new R,t.appendData(e),t},createComment:function(e){var t=new Fe(u);return t.ownerDocument=this,t.childNodes=new R,t.appendData(e),t},createCDATASection:function(e){if(e.indexOf(`]]>`)!==-1)throw new f(f.INVALID_CHARACTER_ERR,`data contains "]]>"`);var t=new Ie(u);return t.ownerDocument=this,t.childNodes=new R,t.appendData(e),t},createProcessingInstruction:function(e,t){var n=new He(u);return n.ownerDocument=this,n.childNodes=new R,n.nodeName=n.target=e,n.nodeValue=n.data=t,n},createAttribute:function(e){if(!m.QName_exact.test(e))throw new f(f.INVALID_CHARACTER_ERR,`invalid character in name "`+e+`"`);return this.type===`html`&&(e=e.toLowerCase()),this._createAttribute(e)},_createAttribute:function(e){var t=new Me(u);return t.ownerDocument=this,t.childNodes=new R,t.name=e,t.nodeName=e,t.localName=e,t.specified=!0,t},createEntityReference:function(e){if(!m.Name_exact.test(e))throw new f(f.INVALID_CHARACTER_ERR,`not a valid xml name "`+e+`"`);if(this.type===`html`)throw new f(`document is an html document`,p.NotSupportedError);var t=new Be(u);return t.ownerDocument=this,t.childNodes=new R,t.nodeName=e,t},createElementNS:function(e,t){var n=S(e,t),r=new je(u),i=r.attributes=new re;return r.childNodes=new R,r.ownerDocument=this,r.nodeName=t,r.tagName=t,r.namespaceURI=n[0],r.prefix=n[1],r.localName=n[2],i._ownerElement=r,r},createAttributeNS:function(e,t){var n=S(e,t),r=new Me(u);return r.ownerDocument=this,r.childNodes=new R,r.nodeName=t,r.name=t,r.specified=!0,r.namespaceURI=n[0],r.prefix=n[1],r.localName=n[2],r}},w(he,V);function je(e){h(e),this._nsMap=Object.create(null)}je.prototype={nodeType:E,attributes:null,getQualifiedName:function(){return this.prefix?this.prefix+`:`+this.localName:this.localName},_isInHTMLDocumentAndNamespace:function(){return this.ownerDocument.type===`html`&&this.namespaceURI===l.HTML},hasAttributes:function(){return!!(this.attributes&&this.attributes.length)},hasAttribute:function(e){return!!this.getAttributeNode(e)},getAttribute:function(e){var t=this.getAttributeNode(e);return t?t.value:null},getAttributeNode:function(e){return this._isInHTMLDocumentAndNamespace()&&(e=e.toLowerCase()),this.attributes.getNamedItem(e)},setAttribute:function(e,t){this._isInHTMLDocumentAndNamespace()&&(e=e.toLowerCase());var n=this.getAttributeNode(e);n?n.value=n.nodeValue=``+t:(n=this.ownerDocument._createAttribute(e),n.value=n.nodeValue=``+t,this.setAttributeNode(n))},removeAttribute:function(e){var t=this.getAttributeNode(e);t&&this.removeAttributeNode(t)},setAttributeNode:function(e){return this.attributes.setNamedItem(e)},setAttributeNodeNS:function(e){return this.attributes.setNamedItemNS(e)},removeAttributeNode:function(e){return this.attributes.removeNamedItem(e.nodeName)},removeAttributeNS:function(e,t){var n=this.getAttributeNodeNS(e,t);n&&this.removeAttributeNode(n)},hasAttributeNS:function(e,t){return this.getAttributeNodeNS(e,t)!=null},getAttributeNS:function(e,t){var n=this.getAttributeNodeNS(e,t);return n?n.value:null},setAttributeNS:function(e,t,n){var r=S(e,t)[2],i=this.getAttributeNodeNS(e,r);i?i.value=i.nodeValue=``+n:(i=this.ownerDocument.createAttributeNS(e,t),i.value=i.nodeValue=``+n,this.setAttributeNode(i))},getAttributeNodeNS:function(e,t){return this.attributes.getNamedItemNS(e,t)},getElementsByClassName:function(e){var t=y(e);return new z(this,function(n){var r=[];return t.length>0&&pe(n,function(i){if(i!==n&&i.nodeType===E){var a=i.getAttribute(`class`);if(a){var o=e===a;if(!o){var s=y(a);o=t.every(b(s))}o&&r.push(i)}}}),r})},getElementsByTagName:function(e){var t=(this.nodeType===M?this:this.ownerDocument).type===`html`,n=e.toLowerCase();return new z(this,function(r){var i=[];return pe(r,function(a){a!==r&&a.nodeType===E&&(e===`*`||a.getQualifiedName()===(t&&a.namespaceURI===l.HTML?n:e))&&i.push(a)}),i})},getElementsByTagNameNS:function(e,t){return new z(this,function(n){var r=[];return pe(n,function(i){i===n||i.nodeType!==E||e!==`*`&&i.namespaceURI!==e||t!==`*`&&i.localName!=t||r.push(i)}),r})}},he.prototype.getElementsByClassName=je.prototype.getElementsByClassName,he.prototype.getElementsByTagName=je.prototype.getElementsByTagName,he.prototype.getElementsByTagNameNS=je.prototype.getElementsByTagNameNS,w(je,V);function Me(e){h(e),this.namespaceURI=null,this.prefix=null,this.ownerElement=null}Me.prototype.nodeType=D,w(Me,V);function Ne(e){h(e)}Ne.prototype={data:``,substringData:function(e,t){return this.data.substring(e,e+t)},appendData:function(e){e=this.data+e,this.nodeValue=this.data=e,this.length=e.length},insertData:function(e,t){this.replaceData(e,0,t)},deleteData:function(e,t){this.replaceData(e,t,``)},replaceData:function(e,t,n){var r=this.data.substring(0,e),i=this.data.substring(e+t);n=r+n+i,this.nodeValue=this.data=n,this.length=n.length}},w(Ne,V);function Pe(e){h(e)}Pe.prototype={nodeName:`#text`,nodeType:O,splitText:function(e){var t=this.data,n=t.substring(e);t=t.substring(0,e),this.data=this.nodeValue=t,this.length=t.length;var r=this.ownerDocument.createTextNode(n);return this.parentNode&&this.parentNode.insertBefore(r,this.nextSibling),r}},w(Pe,Ne);function Fe(e){h(e)}Fe.prototype={nodeName:`#comment`,nodeType:j},w(Fe,Ne);function Ie(e){h(e)}Ie.prototype={nodeName:`#cdata-section`,nodeType:ee},w(Ie,Pe);function Le(e){h(e)}Le.prototype.nodeType=N,w(Le,V);function Re(e){h(e)}Re.prototype.nodeType=F,w(Re,V);function ze(e){h(e)}ze.prototype.nodeType=k,w(ze,V);function Be(e){h(e)}Be.prototype.nodeType=te,w(Be,V);function Ve(e){h(e)}Ve.prototype.nodeName=`#document-fragment`,Ve.prototype.nodeType=P,w(Ve,V);function He(e){h(e)}He.prototype.nodeType=A,w(He,Ne);function Ue(){}Ue.prototype.serializeToString=function(e,t){return We.call(e,t)},V.prototype.toString=We;function We(e){var t=typeof e==`function`?{requireWellFormed:!1,splitCDATASections:!0,nodeFilter:e}:e==null?{requireWellFormed:!1,splitCDATASections:!0,nodeFilter:null}:{requireWellFormed:!!e.requireWellFormed,splitCDATASections:e.splitCDATASections!==!1,nodeFilter:e.nodeFilter||null},n=[],r=this.nodeType===M&&this.documentElement||this,i=r.prefix,a=r.namespaceURI;if(a&&i==null){var i=r.lookupPrefix(a);if(i==null)var o=[{namespace:a,prefix:null}]}return qe(this,n,o,t),n.join(``)}function Ge(e,t,n){var r=e.prefix||``,i=e.namespaceURI;if(!i||r===`xml`&&i===l.XML||i===l.XMLNS)return!1;for(var a=n.length;a--;){var o=n[a];if(o.prefix===r)return o.namespace!==i}return!0}function Ke(e,t,n,r){if(r&&!m.QName_exact.test(t))throw new f(`The attribute name "`+t+`" is not a valid XML QName`,p.InvalidStateError);e.push(` `,t,`="`,n.replace(/[<>&"\t\n\r]/g,fe),`"`)}function qe(e,t,n,r){n||=[];var i=r.nodeFilter,a=r.requireWellFormed,c=r.splitCDATASections,u=(e.nodeType===M?e:e.ownerDocument).type===`html`;me(e,{ns:n},{enter:function(e,n){var d=n.ns;if(i){if(e=i(e),e){if(typeof e==`string`)return t.push(e),null}else return null}switch(e.nodeType){case E:var h=e.attributes,g=h.length,_=e.tagName,v=_;if(!u&&!e.prefix&&e.namespaceURI){for(var y,b=0;b<h.length;b++)if(h.item(b).name===`xmlns`){y=h.item(b).value;break}if(!y)for(var x=d.length-1;x>=0;x--){var S=d[x];if(S.prefix===``&&S.namespace===e.namespaceURI){y=S.namespace;break}}if(y!==e.namespaceURI)for(var x=d.length-1;x>=0;x--){var S=d[x];if(S.namespace===e.namespaceURI){S.prefix&&(v=S.prefix+`:`+_);break}}}if(a&&!m.QName_exact.test(v))throw new f(`The element name "`+v+`" is not a valid XML QName`,p.InvalidStateError);t.push(`<`,v);for(var C=d.slice(),w=0;w<g;w++){var T=h.item(w);T.prefix==`xmlns`?C.push({prefix:T.localName,namespace:T.value}):T.nodeName==`xmlns`&&C.push({prefix:``,namespace:T.value})}for(var w=0;w<g;w++){var T=h.item(w);if(Ge(T,u,C)){var k=T.prefix||``,F=T.namespaceURI;Ke(t,k?`xmlns:`+k:`xmlns`,F,a),C.push({prefix:k,namespace:F})}var I=i?i(T):T;I&&(typeof I==`string`?t.push(I):Ke(t,I.name,I.value,a))}if(_===v&&Ge(e,u,C)){var L=e.prefix||``,F=e.namespaceURI;Ke(t,L?`xmlns:`+L:`xmlns`,F,a),C.push({prefix:L,namespace:F})}var ne=!e.firstChild;if(ne&&(u||e.namespaceURI===l.HTML)&&(ne=s(_)),ne)return t.push(`/>`),null;if(t.push(`>`),u&&o(_)){for(var R=e.firstChild;R;)R.data?t.push(R.data):qe(R,t,C.slice(),r),R=R.nextSibling;return t.push(`</`,v,`>`),null}return{ns:C,tag:v};case M:case P:if(a&&e.nodeType===M&&e.documentElement==null)throw new f(`The Document has no documentElement`,p.InvalidStateError);return{ns:d};case D:return Ke(t,e.name,e.value,a),null;case O:if(a&&m.InvalidChar.test(e.data))throw new f(`The Text node data contains characters outside the XML Char production`,p.InvalidStateError);return t.push(e.data.replace(/[<&>]/g,fe)),null;case ee:if(a&&e.data.indexOf(`]]>`)!==-1)throw new f(`The CDATASection data contains "]]>"`,p.InvalidStateError);return c?t.push(m.CDATA_START,e.data.replace(/]]>/g,`]]]]><![CDATA[>`),m.CDATA_END):t.push(m.CDATA_START,e.data,m.CDATA_END),null;case j:if(a){if(m.InvalidChar.test(e.data))throw new f(`The comment node data contains characters outside the XML Char production`,p.InvalidStateError);if(e.data.indexOf(`--`)!==-1||e.data[e.data.length-1]===`-`)throw new f(`The comment node data contains "--" or ends with "-"`,p.InvalidStateError)}return t.push(m.COMMENT_START,e.data,m.COMMENT_END),null;case N:var z=e.publicId,B=e.systemId;if(a){if(!m.Name_exact.test(e.name))throw new f(`The doctype name "`+e.name+`" is not a valid XML Name`,p.InvalidStateError);if(z&&!m.PubidLiteral_match.test(z))throw new f(`DocumentType publicId is not a valid PubidLiteral`,p.InvalidStateError);if(B&&B!==`.`&&!m.SystemLiteral_match.test(B))throw new f(`DocumentType systemId is not a valid SystemLiteral`,p.InvalidStateError);if(e.internalSubset&&e.internalSubset.indexOf(`]>`)!==-1)throw new f(`DocumentType internalSubset contains "]>"`,p.InvalidStateError)}return t.push(m.DOCTYPE_DECL_START,` `,e.name),z?(t.push(` `,m.PUBLIC,` `,z),B&&B!==`.`&&t.push(` `,B)):B&&B!==`.`&&t.push(` `,m.SYSTEM,` `,B),e.internalSubset&&t.push(` [`,e.internalSubset,`]`),t.push(`>`),null;case A:if(a){if(!m.NCName_exact.test(e.target)||e.target.toLowerCase()===`xml`)throw new f(`The processing instruction target "`+e.target+`" is not a valid XML NCName or is reserved`,p.InvalidStateError);if(m.InvalidChar.test(e.data))throw new f(`The ProcessingInstruction data contains characters outside the XML Char production`,p.InvalidStateError);if(e.data.indexOf(`?>`)!==-1)throw new f(`The ProcessingInstruction data contains "?>"`,p.InvalidStateError)}return t.push(`<?`,e.target,` `,e.data,`?>`),null;case te:if(a&&!m.Name_exact.test(e.nodeName))throw new f(`The entity reference name "`+e.nodeName+`" is not a valid XML Name`,p.InvalidStateError);return t.push(`&`,e.nodeName,`;`),null;default:return t.push(`??`,e.nodeName),null}},exit:function(e,n){n&&n.tag&&t.push(`</`,n.tag,`>`)}})}function Je(e,t,n){var r;return me(t,null,{enter:function(t,i){var a=t.cloneNode(!1);return a.ownerDocument=e,a.parentNode=null,i===null?r=a:i.appendChild(a),t.nodeType===D||n?a:null}}),r}function Ye(e,t,n){var r;return me(t,null,{enter:function(t,a){var o=new t.constructor(u);for(var s in t)if(i(t,s)){var c=t[s];typeof c!=`object`&&c!=o[s]&&(o[s]=c)}t.childNodes&&(o.childNodes=new R),o.ownerDocument=e;var l=n;switch(o.nodeType){case E:var d=t.attributes,f=o.attributes=new re,p=d.length;f._ownerElement=o;for(var m=0;m<p;m++)o.setAttributeNode(Ye(e,d.item(m),!0));break;case D:l=!0}return a===null?r=o:a.appendChild(o),l?o:null}}),r}function Xe(e,t,n){e[t]=n}function H(e){for(var t=[],n=e.firstChild;n;)n.nodeType===E&&t.push(n),n=n.nextSibling;return t}try{Object.defineProperty&&(Object.defineProperty(z.prototype,"length",{get:function(){return B(this),this.$$length}}),Object.defineProperty(V.prototype,"textContent",{get:function(){if(this.nodeType===E||this.nodeType===P){var e=[];return me(this,null,{enter:function(t){if(t.nodeType===E||t.nodeType===P)return!0;if(t.nodeType===A||t.nodeType===j)return null;e.push(t.nodeValue)}}),e.join(``)}return this.nodeValue},set:function(e){switch(this.nodeType){case E:case P:for(;this.firstChild;)this.removeChild(this.firstChild);(e||String(e))&&this.appendChild(this.ownerDocument.createTextNode(e));break;default:this.data=e,this.value=e,this.nodeValue=e}}}),Object.defineProperty(Ne.prototype,"data",{get:function(){return this._data==null?``:this._data},set:function(e){this._data=e,this.length=typeof e==`string`?e.length:0}}),Object.defineProperty(Ne.prototype,"nodeValue",{get:function(){return this.data},set:function(e){this.data=e},enumerable:!0,configurable:!0}),Object.defineProperty(je.prototype,"children",{get:function(){return new z(this,H)}}),Object.defineProperty(he.prototype,"children",{get:function(){return new z(this,H)}}),Object.defineProperty(Ve.prototype,"children",{get:function(){return new z(this,H)}}),Xe=function(e,t,n){e[`$$`+t]=n})}catch{}e._updateLiveList=B,e.Attr=Me,e.CDATASection=Ie,e.CharacterData=Ne,e.Comment=Fe,e.Document=he,e.DocumentFragment=Ve,e.DocumentType=Le,e.DOMImplementation=de,e.Element=je,e.Entity=ze,e.EntityReference=Be,e.LiveNodeList=z,e.NamedNodeMap=re,e.Node=V,e.NodeList=R,e.Notation=Re,e.Text=Pe,e.ProcessingInstruction=He,e.walkDOM=me,e.XMLSerializer=Ue})),ey=t((e=>{var t=Xv().freeze;e.XML_ENTITIES=t({amp:`&`,apos:`'`,gt:`>`,lt:`<`,quot:`"`}),e.HTML_ENTITIES=t({Aacute:`Á`,aacute:`á`,Abreve:`Ă`,abreve:`ă`,ac:`∾`,acd:`∿`,acE:`∾̳`,Acirc:`Â`,acirc:`â`,acute:`´`,Acy:`А`,acy:`а`,AElig:`Æ`,aelig:`æ`,af:`⁡`,Afr:`𝔄`,afr:`𝔞`,Agrave:`À`,agrave:`à`,alefsym:`ℵ`,aleph:`ℵ`,Alpha:`Α`,alpha:`α`,Amacr:`Ā`,amacr:`ā`,amalg:`⨿`,AMP:`&`,amp:`&`,And:`⩓`,and:`∧`,andand:`⩕`,andd:`⩜`,andslope:`⩘`,andv:`⩚`,ang:`∠`,ange:`⦤`,angle:`∠`,angmsd:`∡`,angmsdaa:`⦨`,angmsdab:`⦩`,angmsdac:`⦪`,angmsdad:`⦫`,angmsdae:`⦬`,angmsdaf:`⦭`,angmsdag:`⦮`,angmsdah:`⦯`,angrt:`∟`,angrtvb:`⊾`,angrtvbd:`⦝`,angsph:`∢`,angst:`Å`,angzarr:`⍼`,Aogon:`Ą`,aogon:`ą`,Aopf:`𝔸`,aopf:`𝕒`,ap:`≈`,apacir:`⩯`,apE:`⩰`,ape:`≊`,apid:`≋`,apos:`'`,ApplyFunction:`⁡`,approx:`≈`,approxeq:`≊`,Aring:`Å`,aring:`å`,Ascr:`𝒜`,ascr:`𝒶`,Assign:`≔`,ast:`*`,asymp:`≈`,asympeq:`≍`,Atilde:`Ã`,atilde:`ã`,Auml:`Ä`,auml:`ä`,awconint:`∳`,awint:`⨑`,backcong:`≌`,backepsilon:`϶`,backprime:`‵`,backsim:`∽`,backsimeq:`⋍`,Backslash:`∖`,Barv:`⫧`,barvee:`⊽`,Barwed:`⌆`,barwed:`⌅`,barwedge:`⌅`,bbrk:`⎵`,bbrktbrk:`⎶`,bcong:`≌`,Bcy:`Б`,bcy:`б`,bdquo:`„`,becaus:`∵`,Because:`∵`,because:`∵`,bemptyv:`⦰`,bepsi:`϶`,bernou:`ℬ`,Bernoullis:`ℬ`,Beta:`Β`,beta:`β`,beth:`ℶ`,between:`≬`,Bfr:`𝔅`,bfr:`𝔟`,bigcap:`⋂`,bigcirc:`◯`,bigcup:`⋃`,bigodot:`⨀`,bigoplus:`⨁`,bigotimes:`⨂`,bigsqcup:`⨆`,bigstar:`★`,bigtriangledown:`▽`,bigtriangleup:`△`,biguplus:`⨄`,bigvee:`⋁`,bigwedge:`⋀`,bkarow:`⤍`,blacklozenge:`⧫`,blacksquare:`▪`,blacktriangle:`▴`,blacktriangledown:`▾`,blacktriangleleft:`◂`,blacktriangleright:`▸`,blank:`␣`,blk12:`▒`,blk14:`░`,blk34:`▓`,block:`█`,bne:`=⃥`,bnequiv:`≡⃥`,bNot:`⫭`,bnot:`⌐`,Bopf:`𝔹`,bopf:`𝕓`,bot:`⊥`,bottom:`⊥`,bowtie:`⋈`,boxbox:`⧉`,boxDL:`╗`,boxDl:`╖`,boxdL:`╕`,boxdl:`┐`,boxDR:`╔`,boxDr:`╓`,boxdR:`╒`,boxdr:`┌`,boxH:`═`,boxh:`─`,boxHD:`╦`,boxHd:`╤`,boxhD:`╥`,boxhd:`┬`,boxHU:`╩`,boxHu:`╧`,boxhU:`╨`,boxhu:`┴`,boxminus:`⊟`,boxplus:`⊞`,boxtimes:`⊠`,boxUL:`╝`,boxUl:`╜`,boxuL:`╛`,boxul:`┘`,boxUR:`╚`,boxUr:`╙`,boxuR:`╘`,boxur:`└`,boxV:`║`,boxv:`│`,boxVH:`╬`,boxVh:`╫`,boxvH:`╪`,boxvh:`┼`,boxVL:`╣`,boxVl:`╢`,boxvL:`╡`,boxvl:`┤`,boxVR:`╠`,boxVr:`╟`,boxvR:`╞`,boxvr:`├`,bprime:`‵`,Breve:`˘`,breve:`˘`,brvbar:`¦`,Bscr:`ℬ`,bscr:`𝒷`,bsemi:`⁏`,bsim:`∽`,bsime:`⋍`,bsol:`\\`,bsolb:`⧅`,bsolhsub:`⟈`,bull:`•`,bullet:`•`,bump:`≎`,bumpE:`⪮`,bumpe:`≏`,Bumpeq:`≎`,bumpeq:`≏`,Cacute:`Ć`,cacute:`ć`,Cap:`⋒`,cap:`∩`,capand:`⩄`,capbrcup:`⩉`,capcap:`⩋`,capcup:`⩇`,capdot:`⩀`,CapitalDifferentialD:`ⅅ`,caps:`∩︀`,caret:`⁁`,caron:`ˇ`,Cayleys:`ℭ`,ccaps:`⩍`,Ccaron:`Č`,ccaron:`č`,Ccedil:`Ç`,ccedil:`ç`,Ccirc:`Ĉ`,ccirc:`ĉ`,Cconint:`∰`,ccups:`⩌`,ccupssm:`⩐`,Cdot:`Ċ`,cdot:`ċ`,cedil:`¸`,Cedilla:`¸`,cemptyv:`⦲`,cent:`¢`,CenterDot:`·`,centerdot:`·`,Cfr:`ℭ`,cfr:`𝔠`,CHcy:`Ч`,chcy:`ч`,check:`✓`,checkmark:`✓`,Chi:`Χ`,chi:`χ`,cir:`○`,circ:`ˆ`,circeq:`≗`,circlearrowleft:`↺`,circlearrowright:`↻`,circledast:`⊛`,circledcirc:`⊚`,circleddash:`⊝`,CircleDot:`⊙`,circledR:`®`,circledS:`Ⓢ`,CircleMinus:`⊖`,CirclePlus:`⊕`,CircleTimes:`⊗`,cirE:`⧃`,cire:`≗`,cirfnint:`⨐`,cirmid:`⫯`,cirscir:`⧂`,ClockwiseContourIntegral:`∲`,CloseCurlyDoubleQuote:`”`,CloseCurlyQuote:`’`,clubs:`♣`,clubsuit:`♣`,Colon:`∷`,colon:`:`,Colone:`⩴`,colone:`≔`,coloneq:`≔`,comma:`,`,commat:`@`,comp:`∁`,compfn:`∘`,complement:`∁`,complexes:`ℂ`,cong:`≅`,congdot:`⩭`,Congruent:`≡`,Conint:`∯`,conint:`∮`,ContourIntegral:`∮`,Copf:`ℂ`,copf:`𝕔`,coprod:`∐`,Coproduct:`∐`,COPY:`©`,copy:`©`,copysr:`℗`,CounterClockwiseContourIntegral:`∳`,crarr:`↵`,Cross:`⨯`,cross:`✗`,Cscr:`𝒞`,cscr:`𝒸`,csub:`⫏`,csube:`⫑`,csup:`⫐`,csupe:`⫒`,ctdot:`⋯`,cudarrl:`⤸`,cudarrr:`⤵`,cuepr:`⋞`,cuesc:`⋟`,cularr:`↶`,cularrp:`⤽`,Cup:`⋓`,cup:`∪`,cupbrcap:`⩈`,CupCap:`≍`,cupcap:`⩆`,cupcup:`⩊`,cupdot:`⊍`,cupor:`⩅`,cups:`∪︀`,curarr:`↷`,curarrm:`⤼`,curlyeqprec:`⋞`,curlyeqsucc:`⋟`,curlyvee:`⋎`,curlywedge:`⋏`,curren:`¤`,curvearrowleft:`↶`,curvearrowright:`↷`,cuvee:`⋎`,cuwed:`⋏`,cwconint:`∲`,cwint:`∱`,cylcty:`⌭`,Dagger:`‡`,dagger:`†`,daleth:`ℸ`,Darr:`↡`,dArr:`⇓`,darr:`↓`,dash:`‐`,Dashv:`⫤`,dashv:`⊣`,dbkarow:`⤏`,dblac:`˝`,Dcaron:`Ď`,dcaron:`ď`,Dcy:`Д`,dcy:`д`,DD:`ⅅ`,dd:`ⅆ`,ddagger:`‡`,ddarr:`⇊`,DDotrahd:`⤑`,ddotseq:`⩷`,deg:`°`,Del:`∇`,Delta:`Δ`,delta:`δ`,demptyv:`⦱`,dfisht:`⥿`,Dfr:`𝔇`,dfr:`𝔡`,dHar:`⥥`,dharl:`⇃`,dharr:`⇂`,DiacriticalAcute:`´`,DiacriticalDot:`˙`,DiacriticalDoubleAcute:`˝`,DiacriticalGrave:"`",DiacriticalTilde:`˜`,diam:`⋄`,Diamond:`⋄`,diamond:`⋄`,diamondsuit:`♦`,diams:`♦`,die:`¨`,DifferentialD:`ⅆ`,digamma:`ϝ`,disin:`⋲`,div:`÷`,divide:`÷`,divideontimes:`⋇`,divonx:`⋇`,DJcy:`Ђ`,djcy:`ђ`,dlcorn:`⌞`,dlcrop:`⌍`,dollar:`$`,Dopf:`𝔻`,dopf:`𝕕`,Dot:`¨`,dot:`˙`,DotDot:`⃜`,doteq:`≐`,doteqdot:`≑`,DotEqual:`≐`,dotminus:`∸`,dotplus:`∔`,dotsquare:`⊡`,doublebarwedge:`⌆`,DoubleContourIntegral:`∯`,DoubleDot:`¨`,DoubleDownArrow:`⇓`,DoubleLeftArrow:`⇐`,DoubleLeftRightArrow:`⇔`,DoubleLeftTee:`⫤`,DoubleLongLeftArrow:`⟸`,DoubleLongLeftRightArrow:`⟺`,DoubleLongRightArrow:`⟹`,DoubleRightArrow:`⇒`,DoubleRightTee:`⊨`,DoubleUpArrow:`⇑`,DoubleUpDownArrow:`⇕`,DoubleVerticalBar:`∥`,DownArrow:`↓`,Downarrow:`⇓`,downarrow:`↓`,DownArrowBar:`⤓`,DownArrowUpArrow:`⇵`,DownBreve:`̑`,downdownarrows:`⇊`,downharpoonleft:`⇃`,downharpoonright:`⇂`,DownLeftRightVector:`⥐`,DownLeftTeeVector:`⥞`,DownLeftVector:`↽`,DownLeftVectorBar:`⥖`,DownRightTeeVector:`⥟`,DownRightVector:`⇁`,DownRightVectorBar:`⥗`,DownTee:`⊤`,DownTeeArrow:`↧`,drbkarow:`⤐`,drcorn:`⌟`,drcrop:`⌌`,Dscr:`𝒟`,dscr:`𝒹`,DScy:`Ѕ`,dscy:`ѕ`,dsol:`⧶`,Dstrok:`Đ`,dstrok:`đ`,dtdot:`⋱`,dtri:`▿`,dtrif:`▾`,duarr:`⇵`,duhar:`⥯`,dwangle:`⦦`,DZcy:`Џ`,dzcy:`џ`,dzigrarr:`⟿`,Eacute:`É`,eacute:`é`,easter:`⩮`,Ecaron:`Ě`,ecaron:`ě`,ecir:`≖`,Ecirc:`Ê`,ecirc:`ê`,ecolon:`≕`,Ecy:`Э`,ecy:`э`,eDDot:`⩷`,Edot:`Ė`,eDot:`≑`,edot:`ė`,ee:`ⅇ`,efDot:`≒`,Efr:`𝔈`,efr:`𝔢`,eg:`⪚`,Egrave:`È`,egrave:`è`,egs:`⪖`,egsdot:`⪘`,el:`⪙`,Element:`∈`,elinters:`⏧`,ell:`ℓ`,els:`⪕`,elsdot:`⪗`,Emacr:`Ē`,emacr:`ē`,empty:`∅`,emptyset:`∅`,EmptySmallSquare:`◻`,emptyv:`∅`,EmptyVerySmallSquare:`▫`,emsp:` `,emsp13:` `,emsp14:` `,ENG:`Ŋ`,eng:`ŋ`,ensp:` `,Eogon:`Ę`,eogon:`ę`,Eopf:`𝔼`,eopf:`𝕖`,epar:`⋕`,eparsl:`⧣`,eplus:`⩱`,epsi:`ε`,Epsilon:`Ε`,epsilon:`ε`,epsiv:`ϵ`,eqcirc:`≖`,eqcolon:`≕`,eqsim:`≂`,eqslantgtr:`⪖`,eqslantless:`⪕`,Equal:`⩵`,equals:`=`,EqualTilde:`≂`,equest:`≟`,Equilibrium:`⇌`,equiv:`≡`,equivDD:`⩸`,eqvparsl:`⧥`,erarr:`⥱`,erDot:`≓`,Escr:`ℰ`,escr:`ℯ`,esdot:`≐`,Esim:`⩳`,esim:`≂`,Eta:`Η`,eta:`η`,ETH:`Ð`,eth:`ð`,Euml:`Ë`,euml:`ë`,euro:`€`,excl:`!`,exist:`∃`,Exists:`∃`,expectation:`ℰ`,ExponentialE:`ⅇ`,exponentiale:`ⅇ`,fallingdotseq:`≒`,Fcy:`Ф`,fcy:`ф`,female:`♀`,ffilig:`ﬃ`,fflig:`ﬀ`,ffllig:`ﬄ`,Ffr:`𝔉`,ffr:`𝔣`,filig:`ﬁ`,FilledSmallSquare:`◼`,FilledVerySmallSquare:`▪`,fjlig:`fj`,flat:`♭`,fllig:`ﬂ`,fltns:`▱`,fnof:`ƒ`,Fopf:`𝔽`,fopf:`𝕗`,ForAll:`∀`,forall:`∀`,fork:`⋔`,forkv:`⫙`,Fouriertrf:`ℱ`,fpartint:`⨍`,frac12:`½`,frac13:`⅓`,frac14:`¼`,frac15:`⅕`,frac16:`⅙`,frac18:`⅛`,frac23:`⅔`,frac25:`⅖`,frac34:`¾`,frac35:`⅗`,frac38:`⅜`,frac45:`⅘`,frac56:`⅚`,frac58:`⅝`,frac78:`⅞`,frasl:`⁄`,frown:`⌢`,Fscr:`ℱ`,fscr:`𝒻`,gacute:`ǵ`,Gamma:`Γ`,gamma:`γ`,Gammad:`Ϝ`,gammad:`ϝ`,gap:`⪆`,Gbreve:`Ğ`,gbreve:`ğ`,Gcedil:`Ģ`,Gcirc:`Ĝ`,gcirc:`ĝ`,Gcy:`Г`,gcy:`г`,Gdot:`Ġ`,gdot:`ġ`,gE:`≧`,ge:`≥`,gEl:`⪌`,gel:`⋛`,geq:`≥`,geqq:`≧`,geqslant:`⩾`,ges:`⩾`,gescc:`⪩`,gesdot:`⪀`,gesdoto:`⪂`,gesdotol:`⪄`,gesl:`⋛︀`,gesles:`⪔`,Gfr:`𝔊`,gfr:`𝔤`,Gg:`⋙`,gg:`≫`,ggg:`⋙`,gimel:`ℷ`,GJcy:`Ѓ`,gjcy:`ѓ`,gl:`≷`,gla:`⪥`,glE:`⪒`,glj:`⪤`,gnap:`⪊`,gnapprox:`⪊`,gnE:`≩`,gne:`⪈`,gneq:`⪈`,gneqq:`≩`,gnsim:`⋧`,Gopf:`𝔾`,gopf:`𝕘`,grave:"`",GreaterEqual:`≥`,GreaterEqualLess:`⋛`,GreaterFullEqual:`≧`,GreaterGreater:`⪢`,GreaterLess:`≷`,GreaterSlantEqual:`⩾`,GreaterTilde:`≳`,Gscr:`𝒢`,gscr:`ℊ`,gsim:`≳`,gsime:`⪎`,gsiml:`⪐`,Gt:`≫`,GT:`>`,gt:`>`,gtcc:`⪧`,gtcir:`⩺`,gtdot:`⋗`,gtlPar:`⦕`,gtquest:`⩼`,gtrapprox:`⪆`,gtrarr:`⥸`,gtrdot:`⋗`,gtreqless:`⋛`,gtreqqless:`⪌`,gtrless:`≷`,gtrsim:`≳`,gvertneqq:`≩︀`,gvnE:`≩︀`,Hacek:`ˇ`,hairsp:` `,half:`½`,hamilt:`ℋ`,HARDcy:`Ъ`,hardcy:`ъ`,hArr:`⇔`,harr:`↔`,harrcir:`⥈`,harrw:`↭`,Hat:`^`,hbar:`ℏ`,Hcirc:`Ĥ`,hcirc:`ĥ`,hearts:`♥`,heartsuit:`♥`,hellip:`…`,hercon:`⊹`,Hfr:`ℌ`,hfr:`𝔥`,HilbertSpace:`ℋ`,hksearow:`⤥`,hkswarow:`⤦`,hoarr:`⇿`,homtht:`∻`,hookleftarrow:`↩`,hookrightarrow:`↪`,Hopf:`ℍ`,hopf:`𝕙`,horbar:`―`,HorizontalLine:`─`,Hscr:`ℋ`,hscr:`𝒽`,hslash:`ℏ`,Hstrok:`Ħ`,hstrok:`ħ`,HumpDownHump:`≎`,HumpEqual:`≏`,hybull:`⁃`,hyphen:`‐`,Iacute:`Í`,iacute:`í`,ic:`⁣`,Icirc:`Î`,icirc:`î`,Icy:`И`,icy:`и`,Idot:`İ`,IEcy:`Е`,iecy:`е`,iexcl:`¡`,iff:`⇔`,Ifr:`ℑ`,ifr:`𝔦`,Igrave:`Ì`,igrave:`ì`,ii:`ⅈ`,iiiint:`⨌`,iiint:`∭`,iinfin:`⧜`,iiota:`℩`,IJlig:`Ĳ`,ijlig:`ĳ`,Im:`ℑ`,Imacr:`Ī`,imacr:`ī`,image:`ℑ`,ImaginaryI:`ⅈ`,imagline:`ℐ`,imagpart:`ℑ`,imath:`ı`,imof:`⊷`,imped:`Ƶ`,Implies:`⇒`,in:`∈`,incare:`℅`,infin:`∞`,infintie:`⧝`,inodot:`ı`,Int:`∬`,int:`∫`,intcal:`⊺`,integers:`ℤ`,Integral:`∫`,intercal:`⊺`,Intersection:`⋂`,intlarhk:`⨗`,intprod:`⨼`,InvisibleComma:`⁣`,InvisibleTimes:`⁢`,IOcy:`Ё`,iocy:`ё`,Iogon:`Į`,iogon:`į`,Iopf:`𝕀`,iopf:`𝕚`,Iota:`Ι`,iota:`ι`,iprod:`⨼`,iquest:`¿`,Iscr:`ℐ`,iscr:`𝒾`,isin:`∈`,isindot:`⋵`,isinE:`⋹`,isins:`⋴`,isinsv:`⋳`,isinv:`∈`,it:`⁢`,Itilde:`Ĩ`,itilde:`ĩ`,Iukcy:`І`,iukcy:`і`,Iuml:`Ï`,iuml:`ï`,Jcirc:`Ĵ`,jcirc:`ĵ`,Jcy:`Й`,jcy:`й`,Jfr:`𝔍`,jfr:`𝔧`,jmath:`ȷ`,Jopf:`𝕁`,jopf:`𝕛`,Jscr:`𝒥`,jscr:`𝒿`,Jsercy:`Ј`,jsercy:`ј`,Jukcy:`Є`,jukcy:`є`,Kappa:`Κ`,kappa:`κ`,kappav:`ϰ`,Kcedil:`Ķ`,kcedil:`ķ`,Kcy:`К`,kcy:`к`,Kfr:`𝔎`,kfr:`𝔨`,kgreen:`ĸ`,KHcy:`Х`,khcy:`х`,KJcy:`Ќ`,kjcy:`ќ`,Kopf:`𝕂`,kopf:`𝕜`,Kscr:`𝒦`,kscr:`𝓀`,lAarr:`⇚`,Lacute:`Ĺ`,lacute:`ĺ`,laemptyv:`⦴`,lagran:`ℒ`,Lambda:`Λ`,lambda:`λ`,Lang:`⟪`,lang:`⟨`,langd:`⦑`,langle:`⟨`,lap:`⪅`,Laplacetrf:`ℒ`,laquo:`«`,Larr:`↞`,lArr:`⇐`,larr:`←`,larrb:`⇤`,larrbfs:`⤟`,larrfs:`⤝`,larrhk:`↩`,larrlp:`↫`,larrpl:`⤹`,larrsim:`⥳`,larrtl:`↢`,lat:`⪫`,lAtail:`⤛`,latail:`⤙`,late:`⪭`,lates:`⪭︀`,lBarr:`⤎`,lbarr:`⤌`,lbbrk:`❲`,lbrace:`{`,lbrack:`[`,lbrke:`⦋`,lbrksld:`⦏`,lbrkslu:`⦍`,Lcaron:`Ľ`,lcaron:`ľ`,Lcedil:`Ļ`,lcedil:`ļ`,lceil:`⌈`,lcub:`{`,Lcy:`Л`,lcy:`л`,ldca:`⤶`,ldquo:`“`,ldquor:`„`,ldrdhar:`⥧`,ldrushar:`⥋`,ldsh:`↲`,lE:`≦`,le:`≤`,LeftAngleBracket:`⟨`,LeftArrow:`←`,Leftarrow:`⇐`,leftarrow:`←`,LeftArrowBar:`⇤`,LeftArrowRightArrow:`⇆`,leftarrowtail:`↢`,LeftCeiling:`⌈`,LeftDoubleBracket:`⟦`,LeftDownTeeVector:`⥡`,LeftDownVector:`⇃`,LeftDownVectorBar:`⥙`,LeftFloor:`⌊`,leftharpoondown:`↽`,leftharpoonup:`↼`,leftleftarrows:`⇇`,LeftRightArrow:`↔`,Leftrightarrow:`⇔`,leftrightarrow:`↔`,leftrightarrows:`⇆`,leftrightharpoons:`⇋`,leftrightsquigarrow:`↭`,LeftRightVector:`⥎`,LeftTee:`⊣`,LeftTeeArrow:`↤`,LeftTeeVector:`⥚`,leftthreetimes:`⋋`,LeftTriangle:`⊲`,LeftTriangleBar:`⧏`,LeftTriangleEqual:`⊴`,LeftUpDownVector:`⥑`,LeftUpTeeVector:`⥠`,LeftUpVector:`↿`,LeftUpVectorBar:`⥘`,LeftVector:`↼`,LeftVectorBar:`⥒`,lEg:`⪋`,leg:`⋚`,leq:`≤`,leqq:`≦`,leqslant:`⩽`,les:`⩽`,lescc:`⪨`,lesdot:`⩿`,lesdoto:`⪁`,lesdotor:`⪃`,lesg:`⋚︀`,lesges:`⪓`,lessapprox:`⪅`,lessdot:`⋖`,lesseqgtr:`⋚`,lesseqqgtr:`⪋`,LessEqualGreater:`⋚`,LessFullEqual:`≦`,LessGreater:`≶`,lessgtr:`≶`,LessLess:`⪡`,lesssim:`≲`,LessSlantEqual:`⩽`,LessTilde:`≲`,lfisht:`⥼`,lfloor:`⌊`,Lfr:`𝔏`,lfr:`𝔩`,lg:`≶`,lgE:`⪑`,lHar:`⥢`,lhard:`↽`,lharu:`↼`,lharul:`⥪`,lhblk:`▄`,LJcy:`Љ`,ljcy:`љ`,Ll:`⋘`,ll:`≪`,llarr:`⇇`,llcorner:`⌞`,Lleftarrow:`⇚`,llhard:`⥫`,lltri:`◺`,Lmidot:`Ŀ`,lmidot:`ŀ`,lmoust:`⎰`,lmoustache:`⎰`,lnap:`⪉`,lnapprox:`⪉`,lnE:`≨`,lne:`⪇`,lneq:`⪇`,lneqq:`≨`,lnsim:`⋦`,loang:`⟬`,loarr:`⇽`,lobrk:`⟦`,LongLeftArrow:`⟵`,Longleftarrow:`⟸`,longleftarrow:`⟵`,LongLeftRightArrow:`⟷`,Longleftrightarrow:`⟺`,longleftrightarrow:`⟷`,longmapsto:`⟼`,LongRightArrow:`⟶`,Longrightarrow:`⟹`,longrightarrow:`⟶`,looparrowleft:`↫`,looparrowright:`↬`,lopar:`⦅`,Lopf:`𝕃`,lopf:`𝕝`,loplus:`⨭`,lotimes:`⨴`,lowast:`∗`,lowbar:`_`,LowerLeftArrow:`↙`,LowerRightArrow:`↘`,loz:`◊`,lozenge:`◊`,lozf:`⧫`,lpar:`(`,lparlt:`⦓`,lrarr:`⇆`,lrcorner:`⌟`,lrhar:`⇋`,lrhard:`⥭`,lrm:`‎`,lrtri:`⊿`,lsaquo:`‹`,Lscr:`ℒ`,lscr:`𝓁`,Lsh:`↰`,lsh:`↰`,lsim:`≲`,lsime:`⪍`,lsimg:`⪏`,lsqb:`[`,lsquo:`‘`,lsquor:`‚`,Lstrok:`Ł`,lstrok:`ł`,Lt:`≪`,LT:`<`,lt:`<`,ltcc:`⪦`,ltcir:`⩹`,ltdot:`⋖`,lthree:`⋋`,ltimes:`⋉`,ltlarr:`⥶`,ltquest:`⩻`,ltri:`◃`,ltrie:`⊴`,ltrif:`◂`,ltrPar:`⦖`,lurdshar:`⥊`,luruhar:`⥦`,lvertneqq:`≨︀`,lvnE:`≨︀`,macr:`¯`,male:`♂`,malt:`✠`,maltese:`✠`,Map:`⤅`,map:`↦`,mapsto:`↦`,mapstodown:`↧`,mapstoleft:`↤`,mapstoup:`↥`,marker:`▮`,mcomma:`⨩`,Mcy:`М`,mcy:`м`,mdash:`—`,mDDot:`∺`,measuredangle:`∡`,MediumSpace:` `,Mellintrf:`ℳ`,Mfr:`𝔐`,mfr:`𝔪`,mho:`℧`,micro:`µ`,mid:`∣`,midast:`*`,midcir:`⫰`,middot:`·`,minus:`−`,minusb:`⊟`,minusd:`∸`,minusdu:`⨪`,MinusPlus:`∓`,mlcp:`⫛`,mldr:`…`,mnplus:`∓`,models:`⊧`,Mopf:`𝕄`,mopf:`𝕞`,mp:`∓`,Mscr:`ℳ`,mscr:`𝓂`,mstpos:`∾`,Mu:`Μ`,mu:`μ`,multimap:`⊸`,mumap:`⊸`,nabla:`∇`,Nacute:`Ń`,nacute:`ń`,nang:`∠⃒`,nap:`≉`,napE:`⩰̸`,napid:`≋̸`,napos:`ŉ`,napprox:`≉`,natur:`♮`,natural:`♮`,naturals:`ℕ`,nbsp:`\xA0`,nbump:`≎̸`,nbumpe:`≏̸`,ncap:`⩃`,Ncaron:`Ň`,ncaron:`ň`,Ncedil:`Ņ`,ncedil:`ņ`,ncong:`≇`,ncongdot:`⩭̸`,ncup:`⩂`,Ncy:`Н`,ncy:`н`,ndash:`–`,ne:`≠`,nearhk:`⤤`,neArr:`⇗`,nearr:`↗`,nearrow:`↗`,nedot:`≐̸`,NegativeMediumSpace:`​`,NegativeThickSpace:`​`,NegativeThinSpace:`​`,NegativeVeryThinSpace:`​`,nequiv:`≢`,nesear:`⤨`,nesim:`≂̸`,NestedGreaterGreater:`≫`,NestedLessLess:`≪`,NewLine:`
`,nexist:`∄`,nexists:`∄`,Nfr:`𝔑`,nfr:`𝔫`,ngE:`≧̸`,nge:`≱`,ngeq:`≱`,ngeqq:`≧̸`,ngeqslant:`⩾̸`,nges:`⩾̸`,nGg:`⋙̸`,ngsim:`≵`,nGt:`≫⃒`,ngt:`≯`,ngtr:`≯`,nGtv:`≫̸`,nhArr:`⇎`,nharr:`↮`,nhpar:`⫲`,ni:`∋`,nis:`⋼`,nisd:`⋺`,niv:`∋`,NJcy:`Њ`,njcy:`њ`,nlArr:`⇍`,nlarr:`↚`,nldr:`‥`,nlE:`≦̸`,nle:`≰`,nLeftarrow:`⇍`,nleftarrow:`↚`,nLeftrightarrow:`⇎`,nleftrightarrow:`↮`,nleq:`≰`,nleqq:`≦̸`,nleqslant:`⩽̸`,nles:`⩽̸`,nless:`≮`,nLl:`⋘̸`,nlsim:`≴`,nLt:`≪⃒`,nlt:`≮`,nltri:`⋪`,nltrie:`⋬`,nLtv:`≪̸`,nmid:`∤`,NoBreak:`⁠`,NonBreakingSpace:`\xA0`,Nopf:`ℕ`,nopf:`𝕟`,Not:`⫬`,not:`¬`,NotCongruent:`≢`,NotCupCap:`≭`,NotDoubleVerticalBar:`∦`,NotElement:`∉`,NotEqual:`≠`,NotEqualTilde:`≂̸`,NotExists:`∄`,NotGreater:`≯`,NotGreaterEqual:`≱`,NotGreaterFullEqual:`≧̸`,NotGreaterGreater:`≫̸`,NotGreaterLess:`≹`,NotGreaterSlantEqual:`⩾̸`,NotGreaterTilde:`≵`,NotHumpDownHump:`≎̸`,NotHumpEqual:`≏̸`,notin:`∉`,notindot:`⋵̸`,notinE:`⋹̸`,notinva:`∉`,notinvb:`⋷`,notinvc:`⋶`,NotLeftTriangle:`⋪`,NotLeftTriangleBar:`⧏̸`,NotLeftTriangleEqual:`⋬`,NotLess:`≮`,NotLessEqual:`≰`,NotLessGreater:`≸`,NotLessLess:`≪̸`,NotLessSlantEqual:`⩽̸`,NotLessTilde:`≴`,NotNestedGreaterGreater:`⪢̸`,NotNestedLessLess:`⪡̸`,notni:`∌`,notniva:`∌`,notnivb:`⋾`,notnivc:`⋽`,NotPrecedes:`⊀`,NotPrecedesEqual:`⪯̸`,NotPrecedesSlantEqual:`⋠`,NotReverseElement:`∌`,NotRightTriangle:`⋫`,NotRightTriangleBar:`⧐̸`,NotRightTriangleEqual:`⋭`,NotSquareSubset:`⊏̸`,NotSquareSubsetEqual:`⋢`,NotSquareSuperset:`⊐̸`,NotSquareSupersetEqual:`⋣`,NotSubset:`⊂⃒`,NotSubsetEqual:`⊈`,NotSucceeds:`⊁`,NotSucceedsEqual:`⪰̸`,NotSucceedsSlantEqual:`⋡`,NotSucceedsTilde:`≿̸`,NotSuperset:`⊃⃒`,NotSupersetEqual:`⊉`,NotTilde:`≁`,NotTildeEqual:`≄`,NotTildeFullEqual:`≇`,NotTildeTilde:`≉`,NotVerticalBar:`∤`,npar:`∦`,nparallel:`∦`,nparsl:`⫽⃥`,npart:`∂̸`,npolint:`⨔`,npr:`⊀`,nprcue:`⋠`,npre:`⪯̸`,nprec:`⊀`,npreceq:`⪯̸`,nrArr:`⇏`,nrarr:`↛`,nrarrc:`⤳̸`,nrarrw:`↝̸`,nRightarrow:`⇏`,nrightarrow:`↛`,nrtri:`⋫`,nrtrie:`⋭`,nsc:`⊁`,nsccue:`⋡`,nsce:`⪰̸`,Nscr:`𝒩`,nscr:`𝓃`,nshortmid:`∤`,nshortparallel:`∦`,nsim:`≁`,nsime:`≄`,nsimeq:`≄`,nsmid:`∤`,nspar:`∦`,nsqsube:`⋢`,nsqsupe:`⋣`,nsub:`⊄`,nsubE:`⫅̸`,nsube:`⊈`,nsubset:`⊂⃒`,nsubseteq:`⊈`,nsubseteqq:`⫅̸`,nsucc:`⊁`,nsucceq:`⪰̸`,nsup:`⊅`,nsupE:`⫆̸`,nsupe:`⊉`,nsupset:`⊃⃒`,nsupseteq:`⊉`,nsupseteqq:`⫆̸`,ntgl:`≹`,Ntilde:`Ñ`,ntilde:`ñ`,ntlg:`≸`,ntriangleleft:`⋪`,ntrianglelefteq:`⋬`,ntriangleright:`⋫`,ntrianglerighteq:`⋭`,Nu:`Ν`,nu:`ν`,num:`#`,numero:`№`,numsp:` `,nvap:`≍⃒`,nVDash:`⊯`,nVdash:`⊮`,nvDash:`⊭`,nvdash:`⊬`,nvge:`≥⃒`,nvgt:`>⃒`,nvHarr:`⤄`,nvinfin:`⧞`,nvlArr:`⤂`,nvle:`≤⃒`,nvlt:`<⃒`,nvltrie:`⊴⃒`,nvrArr:`⤃`,nvrtrie:`⊵⃒`,nvsim:`∼⃒`,nwarhk:`⤣`,nwArr:`⇖`,nwarr:`↖`,nwarrow:`↖`,nwnear:`⤧`,Oacute:`Ó`,oacute:`ó`,oast:`⊛`,ocir:`⊚`,Ocirc:`Ô`,ocirc:`ô`,Ocy:`О`,ocy:`о`,odash:`⊝`,Odblac:`Ő`,odblac:`ő`,odiv:`⨸`,odot:`⊙`,odsold:`⦼`,OElig:`Œ`,oelig:`œ`,ofcir:`⦿`,Ofr:`𝔒`,ofr:`𝔬`,ogon:`˛`,Ograve:`Ò`,ograve:`ò`,ogt:`⧁`,ohbar:`⦵`,ohm:`Ω`,oint:`∮`,olarr:`↺`,olcir:`⦾`,olcross:`⦻`,oline:`‾`,olt:`⧀`,Omacr:`Ō`,omacr:`ō`,Omega:`Ω`,omega:`ω`,Omicron:`Ο`,omicron:`ο`,omid:`⦶`,ominus:`⊖`,Oopf:`𝕆`,oopf:`𝕠`,opar:`⦷`,OpenCurlyDoubleQuote:`“`,OpenCurlyQuote:`‘`,operp:`⦹`,oplus:`⊕`,Or:`⩔`,or:`∨`,orarr:`↻`,ord:`⩝`,order:`ℴ`,orderof:`ℴ`,ordf:`ª`,ordm:`º`,origof:`⊶`,oror:`⩖`,orslope:`⩗`,orv:`⩛`,oS:`Ⓢ`,Oscr:`𝒪`,oscr:`ℴ`,Oslash:`Ø`,oslash:`ø`,osol:`⊘`,Otilde:`Õ`,otilde:`õ`,Otimes:`⨷`,otimes:`⊗`,otimesas:`⨶`,Ouml:`Ö`,ouml:`ö`,ovbar:`⌽`,OverBar:`‾`,OverBrace:`⏞`,OverBracket:`⎴`,OverParenthesis:`⏜`,par:`∥`,para:`¶`,parallel:`∥`,parsim:`⫳`,parsl:`⫽`,part:`∂`,PartialD:`∂`,Pcy:`П`,pcy:`п`,percnt:`%`,period:`.`,permil:`‰`,perp:`⊥`,pertenk:`‱`,Pfr:`𝔓`,pfr:`𝔭`,Phi:`Φ`,phi:`φ`,phiv:`ϕ`,phmmat:`ℳ`,phone:`☎`,Pi:`Π`,pi:`π`,pitchfork:`⋔`,piv:`ϖ`,planck:`ℏ`,planckh:`ℎ`,plankv:`ℏ`,plus:`+`,plusacir:`⨣`,plusb:`⊞`,pluscir:`⨢`,plusdo:`∔`,plusdu:`⨥`,pluse:`⩲`,PlusMinus:`±`,plusmn:`±`,plussim:`⨦`,plustwo:`⨧`,pm:`±`,Poincareplane:`ℌ`,pointint:`⨕`,Popf:`ℙ`,popf:`𝕡`,pound:`£`,Pr:`⪻`,pr:`≺`,prap:`⪷`,prcue:`≼`,prE:`⪳`,pre:`⪯`,prec:`≺`,precapprox:`⪷`,preccurlyeq:`≼`,Precedes:`≺`,PrecedesEqual:`⪯`,PrecedesSlantEqual:`≼`,PrecedesTilde:`≾`,preceq:`⪯`,precnapprox:`⪹`,precneqq:`⪵`,precnsim:`⋨`,precsim:`≾`,Prime:`″`,prime:`′`,primes:`ℙ`,prnap:`⪹`,prnE:`⪵`,prnsim:`⋨`,prod:`∏`,Product:`∏`,profalar:`⌮`,profline:`⌒`,profsurf:`⌓`,prop:`∝`,Proportion:`∷`,Proportional:`∝`,propto:`∝`,prsim:`≾`,prurel:`⊰`,Pscr:`𝒫`,pscr:`𝓅`,Psi:`Ψ`,psi:`ψ`,puncsp:` `,Qfr:`𝔔`,qfr:`𝔮`,qint:`⨌`,Qopf:`ℚ`,qopf:`𝕢`,qprime:`⁗`,Qscr:`𝒬`,qscr:`𝓆`,quaternions:`ℍ`,quatint:`⨖`,quest:`?`,questeq:`≟`,QUOT:`"`,quot:`"`,rAarr:`⇛`,race:`∽̱`,Racute:`Ŕ`,racute:`ŕ`,radic:`√`,raemptyv:`⦳`,Rang:`⟫`,rang:`⟩`,rangd:`⦒`,range:`⦥`,rangle:`⟩`,raquo:`»`,Rarr:`↠`,rArr:`⇒`,rarr:`→`,rarrap:`⥵`,rarrb:`⇥`,rarrbfs:`⤠`,rarrc:`⤳`,rarrfs:`⤞`,rarrhk:`↪`,rarrlp:`↬`,rarrpl:`⥅`,rarrsim:`⥴`,Rarrtl:`⤖`,rarrtl:`↣`,rarrw:`↝`,rAtail:`⤜`,ratail:`⤚`,ratio:`∶`,rationals:`ℚ`,RBarr:`⤐`,rBarr:`⤏`,rbarr:`⤍`,rbbrk:`❳`,rbrace:`}`,rbrack:`]`,rbrke:`⦌`,rbrksld:`⦎`,rbrkslu:`⦐`,Rcaron:`Ř`,rcaron:`ř`,Rcedil:`Ŗ`,rcedil:`ŗ`,rceil:`⌉`,rcub:`}`,Rcy:`Р`,rcy:`р`,rdca:`⤷`,rdldhar:`⥩`,rdquo:`”`,rdquor:`”`,rdsh:`↳`,Re:`ℜ`,real:`ℜ`,realine:`ℛ`,realpart:`ℜ`,reals:`ℝ`,rect:`▭`,REG:`®`,reg:`®`,ReverseElement:`∋`,ReverseEquilibrium:`⇋`,ReverseUpEquilibrium:`⥯`,rfisht:`⥽`,rfloor:`⌋`,Rfr:`ℜ`,rfr:`𝔯`,rHar:`⥤`,rhard:`⇁`,rharu:`⇀`,rharul:`⥬`,Rho:`Ρ`,rho:`ρ`,rhov:`ϱ`,RightAngleBracket:`⟩`,RightArrow:`→`,Rightarrow:`⇒`,rightarrow:`→`,RightArrowBar:`⇥`,RightArrowLeftArrow:`⇄`,rightarrowtail:`↣`,RightCeiling:`⌉`,RightDoubleBracket:`⟧`,RightDownTeeVector:`⥝`,RightDownVector:`⇂`,RightDownVectorBar:`⥕`,RightFloor:`⌋`,rightharpoondown:`⇁`,rightharpoonup:`⇀`,rightleftarrows:`⇄`,rightleftharpoons:`⇌`,rightrightarrows:`⇉`,rightsquigarrow:`↝`,RightTee:`⊢`,RightTeeArrow:`↦`,RightTeeVector:`⥛`,rightthreetimes:`⋌`,RightTriangle:`⊳`,RightTriangleBar:`⧐`,RightTriangleEqual:`⊵`,RightUpDownVector:`⥏`,RightUpTeeVector:`⥜`,RightUpVector:`↾`,RightUpVectorBar:`⥔`,RightVector:`⇀`,RightVectorBar:`⥓`,ring:`˚`,risingdotseq:`≓`,rlarr:`⇄`,rlhar:`⇌`,rlm:`‏`,rmoust:`⎱`,rmoustache:`⎱`,rnmid:`⫮`,roang:`⟭`,roarr:`⇾`,robrk:`⟧`,ropar:`⦆`,Ropf:`ℝ`,ropf:`𝕣`,roplus:`⨮`,rotimes:`⨵`,RoundImplies:`⥰`,rpar:`)`,rpargt:`⦔`,rppolint:`⨒`,rrarr:`⇉`,Rrightarrow:`⇛`,rsaquo:`›`,Rscr:`ℛ`,rscr:`𝓇`,Rsh:`↱`,rsh:`↱`,rsqb:`]`,rsquo:`’`,rsquor:`’`,rthree:`⋌`,rtimes:`⋊`,rtri:`▹`,rtrie:`⊵`,rtrif:`▸`,rtriltri:`⧎`,RuleDelayed:`⧴`,ruluhar:`⥨`,rx:`℞`,Sacute:`Ś`,sacute:`ś`,sbquo:`‚`,Sc:`⪼`,sc:`≻`,scap:`⪸`,Scaron:`Š`,scaron:`š`,sccue:`≽`,scE:`⪴`,sce:`⪰`,Scedil:`Ş`,scedil:`ş`,Scirc:`Ŝ`,scirc:`ŝ`,scnap:`⪺`,scnE:`⪶`,scnsim:`⋩`,scpolint:`⨓`,scsim:`≿`,Scy:`С`,scy:`с`,sdot:`⋅`,sdotb:`⊡`,sdote:`⩦`,searhk:`⤥`,seArr:`⇘`,searr:`↘`,searrow:`↘`,sect:`§`,semi:`;`,seswar:`⤩`,setminus:`∖`,setmn:`∖`,sext:`✶`,Sfr:`𝔖`,sfr:`𝔰`,sfrown:`⌢`,sharp:`♯`,SHCHcy:`Щ`,shchcy:`щ`,SHcy:`Ш`,shcy:`ш`,ShortDownArrow:`↓`,ShortLeftArrow:`←`,shortmid:`∣`,shortparallel:`∥`,ShortRightArrow:`→`,ShortUpArrow:`↑`,shy:`­`,Sigma:`Σ`,sigma:`σ`,sigmaf:`ς`,sigmav:`ς`,sim:`∼`,simdot:`⩪`,sime:`≃`,simeq:`≃`,simg:`⪞`,simgE:`⪠`,siml:`⪝`,simlE:`⪟`,simne:`≆`,simplus:`⨤`,simrarr:`⥲`,slarr:`←`,SmallCircle:`∘`,smallsetminus:`∖`,smashp:`⨳`,smeparsl:`⧤`,smid:`∣`,smile:`⌣`,smt:`⪪`,smte:`⪬`,smtes:`⪬︀`,SOFTcy:`Ь`,softcy:`ь`,sol:`/`,solb:`⧄`,solbar:`⌿`,Sopf:`𝕊`,sopf:`𝕤`,spades:`♠`,spadesuit:`♠`,spar:`∥`,sqcap:`⊓`,sqcaps:`⊓︀`,sqcup:`⊔`,sqcups:`⊔︀`,Sqrt:`√`,sqsub:`⊏`,sqsube:`⊑`,sqsubset:`⊏`,sqsubseteq:`⊑`,sqsup:`⊐`,sqsupe:`⊒`,sqsupset:`⊐`,sqsupseteq:`⊒`,squ:`□`,Square:`□`,square:`□`,SquareIntersection:`⊓`,SquareSubset:`⊏`,SquareSubsetEqual:`⊑`,SquareSuperset:`⊐`,SquareSupersetEqual:`⊒`,SquareUnion:`⊔`,squarf:`▪`,squf:`▪`,srarr:`→`,Sscr:`𝒮`,sscr:`𝓈`,ssetmn:`∖`,ssmile:`⌣`,sstarf:`⋆`,Star:`⋆`,star:`☆`,starf:`★`,straightepsilon:`ϵ`,straightphi:`ϕ`,strns:`¯`,Sub:`⋐`,sub:`⊂`,subdot:`⪽`,subE:`⫅`,sube:`⊆`,subedot:`⫃`,submult:`⫁`,subnE:`⫋`,subne:`⊊`,subplus:`⪿`,subrarr:`⥹`,Subset:`⋐`,subset:`⊂`,subseteq:`⊆`,subseteqq:`⫅`,SubsetEqual:`⊆`,subsetneq:`⊊`,subsetneqq:`⫋`,subsim:`⫇`,subsub:`⫕`,subsup:`⫓`,succ:`≻`,succapprox:`⪸`,succcurlyeq:`≽`,Succeeds:`≻`,SucceedsEqual:`⪰`,SucceedsSlantEqual:`≽`,SucceedsTilde:`≿`,succeq:`⪰`,succnapprox:`⪺`,succneqq:`⪶`,succnsim:`⋩`,succsim:`≿`,SuchThat:`∋`,Sum:`∑`,sum:`∑`,sung:`♪`,Sup:`⋑`,sup:`⊃`,sup1:`¹`,sup2:`²`,sup3:`³`,supdot:`⪾`,supdsub:`⫘`,supE:`⫆`,supe:`⊇`,supedot:`⫄`,Superset:`⊃`,SupersetEqual:`⊇`,suphsol:`⟉`,suphsub:`⫗`,suplarr:`⥻`,supmult:`⫂`,supnE:`⫌`,supne:`⊋`,supplus:`⫀`,Supset:`⋑`,supset:`⊃`,supseteq:`⊇`,supseteqq:`⫆`,supsetneq:`⊋`,supsetneqq:`⫌`,supsim:`⫈`,supsub:`⫔`,supsup:`⫖`,swarhk:`⤦`,swArr:`⇙`,swarr:`↙`,swarrow:`↙`,swnwar:`⤪`,szlig:`ß`,Tab:`	`,target:`⌖`,Tau:`Τ`,tau:`τ`,tbrk:`⎴`,Tcaron:`Ť`,tcaron:`ť`,Tcedil:`Ţ`,tcedil:`ţ`,Tcy:`Т`,tcy:`т`,tdot:`⃛`,telrec:`⌕`,Tfr:`𝔗`,tfr:`𝔱`,there4:`∴`,Therefore:`∴`,therefore:`∴`,Theta:`Θ`,theta:`θ`,thetasym:`ϑ`,thetav:`ϑ`,thickapprox:`≈`,thicksim:`∼`,ThickSpace:`  `,thinsp:` `,ThinSpace:` `,thkap:`≈`,thksim:`∼`,THORN:`Þ`,thorn:`þ`,Tilde:`∼`,tilde:`˜`,TildeEqual:`≃`,TildeFullEqual:`≅`,TildeTilde:`≈`,times:`×`,timesb:`⊠`,timesbar:`⨱`,timesd:`⨰`,tint:`∭`,toea:`⤨`,top:`⊤`,topbot:`⌶`,topcir:`⫱`,Topf:`𝕋`,topf:`𝕥`,topfork:`⫚`,tosa:`⤩`,tprime:`‴`,TRADE:`™`,trade:`™`,triangle:`▵`,triangledown:`▿`,triangleleft:`◃`,trianglelefteq:`⊴`,triangleq:`≜`,triangleright:`▹`,trianglerighteq:`⊵`,tridot:`◬`,trie:`≜`,triminus:`⨺`,TripleDot:`⃛`,triplus:`⨹`,trisb:`⧍`,tritime:`⨻`,trpezium:`⏢`,Tscr:`𝒯`,tscr:`𝓉`,TScy:`Ц`,tscy:`ц`,TSHcy:`Ћ`,tshcy:`ћ`,Tstrok:`Ŧ`,tstrok:`ŧ`,twixt:`≬`,twoheadleftarrow:`↞`,twoheadrightarrow:`↠`,Uacute:`Ú`,uacute:`ú`,Uarr:`↟`,uArr:`⇑`,uarr:`↑`,Uarrocir:`⥉`,Ubrcy:`Ў`,ubrcy:`ў`,Ubreve:`Ŭ`,ubreve:`ŭ`,Ucirc:`Û`,ucirc:`û`,Ucy:`У`,ucy:`у`,udarr:`⇅`,Udblac:`Ű`,udblac:`ű`,udhar:`⥮`,ufisht:`⥾`,Ufr:`𝔘`,ufr:`𝔲`,Ugrave:`Ù`,ugrave:`ù`,uHar:`⥣`,uharl:`↿`,uharr:`↾`,uhblk:`▀`,ulcorn:`⌜`,ulcorner:`⌜`,ulcrop:`⌏`,ultri:`◸`,Umacr:`Ū`,umacr:`ū`,uml:`¨`,UnderBar:`_`,UnderBrace:`⏟`,UnderBracket:`⎵`,UnderParenthesis:`⏝`,Union:`⋃`,UnionPlus:`⊎`,Uogon:`Ų`,uogon:`ų`,Uopf:`𝕌`,uopf:`𝕦`,UpArrow:`↑`,Uparrow:`⇑`,uparrow:`↑`,UpArrowBar:`⤒`,UpArrowDownArrow:`⇅`,UpDownArrow:`↕`,Updownarrow:`⇕`,updownarrow:`↕`,UpEquilibrium:`⥮`,upharpoonleft:`↿`,upharpoonright:`↾`,uplus:`⊎`,UpperLeftArrow:`↖`,UpperRightArrow:`↗`,Upsi:`ϒ`,upsi:`υ`,upsih:`ϒ`,Upsilon:`Υ`,upsilon:`υ`,UpTee:`⊥`,UpTeeArrow:`↥`,upuparrows:`⇈`,urcorn:`⌝`,urcorner:`⌝`,urcrop:`⌎`,Uring:`Ů`,uring:`ů`,urtri:`◹`,Uscr:`𝒰`,uscr:`𝓊`,utdot:`⋰`,Utilde:`Ũ`,utilde:`ũ`,utri:`▵`,utrif:`▴`,uuarr:`⇈`,Uuml:`Ü`,uuml:`ü`,uwangle:`⦧`,vangrt:`⦜`,varepsilon:`ϵ`,varkappa:`ϰ`,varnothing:`∅`,varphi:`ϕ`,varpi:`ϖ`,varpropto:`∝`,vArr:`⇕`,varr:`↕`,varrho:`ϱ`,varsigma:`ς`,varsubsetneq:`⊊︀`,varsubsetneqq:`⫋︀`,varsupsetneq:`⊋︀`,varsupsetneqq:`⫌︀`,vartheta:`ϑ`,vartriangleleft:`⊲`,vartriangleright:`⊳`,Vbar:`⫫`,vBar:`⫨`,vBarv:`⫩`,Vcy:`В`,vcy:`в`,VDash:`⊫`,Vdash:`⊩`,vDash:`⊨`,vdash:`⊢`,Vdashl:`⫦`,Vee:`⋁`,vee:`∨`,veebar:`⊻`,veeeq:`≚`,vellip:`⋮`,Verbar:`‖`,verbar:`|`,Vert:`‖`,vert:`|`,VerticalBar:`∣`,VerticalLine:`|`,VerticalSeparator:`❘`,VerticalTilde:`≀`,VeryThinSpace:` `,Vfr:`𝔙`,vfr:`𝔳`,vltri:`⊲`,vnsub:`⊂⃒`,vnsup:`⊃⃒`,Vopf:`𝕍`,vopf:`𝕧`,vprop:`∝`,vrtri:`⊳`,Vscr:`𝒱`,vscr:`𝓋`,vsubnE:`⫋︀`,vsubne:`⊊︀`,vsupnE:`⫌︀`,vsupne:`⊋︀`,Vvdash:`⊪`,vzigzag:`⦚`,Wcirc:`Ŵ`,wcirc:`ŵ`,wedbar:`⩟`,Wedge:`⋀`,wedge:`∧`,wedgeq:`≙`,weierp:`℘`,Wfr:`𝔚`,wfr:`𝔴`,Wopf:`𝕎`,wopf:`𝕨`,wp:`℘`,wr:`≀`,wreath:`≀`,Wscr:`𝒲`,wscr:`𝓌`,xcap:`⋂`,xcirc:`◯`,xcup:`⋃`,xdtri:`▽`,Xfr:`𝔛`,xfr:`𝔵`,xhArr:`⟺`,xharr:`⟷`,Xi:`Ξ`,xi:`ξ`,xlArr:`⟸`,xlarr:`⟵`,xmap:`⟼`,xnis:`⋻`,xodot:`⨀`,Xopf:`𝕏`,xopf:`𝕩`,xoplus:`⨁`,xotime:`⨂`,xrArr:`⟹`,xrarr:`⟶`,Xscr:`𝒳`,xscr:`𝓍`,xsqcup:`⨆`,xuplus:`⨄`,xutri:`△`,xvee:`⋁`,xwedge:`⋀`,Yacute:`Ý`,yacute:`ý`,YAcy:`Я`,yacy:`я`,Ycirc:`Ŷ`,ycirc:`ŷ`,Ycy:`Ы`,ycy:`ы`,yen:`¥`,Yfr:`𝔜`,yfr:`𝔶`,YIcy:`Ї`,yicy:`ї`,Yopf:`𝕐`,yopf:`𝕪`,Yscr:`𝒴`,yscr:`𝓎`,YUcy:`Ю`,yucy:`ю`,Yuml:`Ÿ`,yuml:`ÿ`,Zacute:`Ź`,zacute:`ź`,Zcaron:`Ž`,zcaron:`ž`,Zcy:`З`,zcy:`з`,Zdot:`Ż`,zdot:`ż`,zeetrf:`ℨ`,ZeroWidthSpace:`​`,Zeta:`Ζ`,zeta:`ζ`,Zfr:`ℨ`,zfr:`𝔷`,ZHcy:`Ж`,zhcy:`ж`,zigrarr:`⇝`,Zopf:`ℤ`,zopf:`𝕫`,Zscr:`𝒵`,zscr:`𝓏`,zwj:`‍`,zwnj:`‌`}),e.entityMap=e.HTML_ENTITIES})),ty=t((e=>{var t=Xv(),n=Qv(),r=Zv(),i=t.isHTMLEscapableRawTextElement,a=t.isHTMLMimeType,o=t.isHTMLRawTextElement,s=t.hasOwn,c=t.NAMESPACE,l=r.ParseError,u=r.DOMException,d=0,f=1,p=2,m=3,h=4,g=5,_=6,v=7;function y(){}y.prototype={parse:function(e,t,n){var r=this.domBuilder;r.startDocument(),E(t,t=Object.create(null)),x(e,t,n,r,this.errorHandler),r.endDocument()}};var b=/&#?\w+;?/g;function x(e,r,i,o,c){var d=a(o.mimeType);e.indexOf(n.UNICODE_REPLACEMENT_CHARACTER)>=0&&c.warning(`Unicode replacement character detected, source encoding issues?`);function f(e){if(e>65535){e-=65536;var t=55296+(e>>10),n=56320+(e&1023);return String.fromCharCode(t,n)}return String.fromCharCode(e)}function p(e){var t=e[e.length-1]===`;`?e:e+`;`;if(!d&&t!==e)return c.error(`EntityRef: expecting ;`),e;var r=n.Reference.exec(t);if(!r||r[0].length!==t.length)return c.error(`entity not matching Reference production: `+e),e;var a=t.slice(1,-1);return s(i,a)?i[a]:a.charAt(0)===`#`?f(parseInt(a.substring(1).replace(`x`,`0x`))):(c.error(`entity not found:`+e),e)}function m(t){if(t>D){var n=e.substring(D,t).replace(b,p);v&&y(D),o.characters(n,0,t-D),D=t}}var h=0,g=0,_=/\r\n?|\n|$/g,v=o.locator;function y(t,n){for(;t>=g&&(n=_.exec(e));)h=g,g=n.index+n[0].length,v.lineNumber++;v.columnNumber=t-h+1}for(var x=[{currentNSMap:r}],E=[],D=0;;){try{var O=e.indexOf(`<`,D);if(O<0){if(!d&&E.length>0)return c.fatalError(`unclosed xml tag(s): `+E.join(`, `));if(!e.substring(D).match(/^\s*$/)){var A=o.doc,j=A.createTextNode(e.substring(D));if(A.documentElement)return c.error(`Extra content at the end of the document`);A.appendChild(j),o.currentElement=j}return}if(O>D){var M=e.substring(D,O);!d&&E.length===0&&(M=M.replace(new RegExp(n.S_OPT.source,`g`),``),M&&c.error(`Unexpected content outside root element: '`+M+`'`)),m(O)}switch(e.charAt(O+1)){case`/`:var N=e.indexOf(`>`,O+2),P=e.substring(O+2,N>0?N:void 0);if(!P)return c.fatalError(`end tag name missing`);var F=n.reg(`^`,n.QName_group,n.S_OPT,`$`),I=N>0&&F.exec(P);if(!I){var L=N>0&&n.reg(`^`,n.QName_group).exec(P);if(d&&L)c.warning(`end tag name contains invalid trailing characters: "`+P+`"`),I=L;else if(L&&new RegExp(F.source,F.flags+`m`).test(P))c.error(`end tag name is followed by a line break and trailing content: "`+P+`"`),I=L;else return c.fatalError(`end tag name contains invalid characters: "`+P+`"`)}if(!o.currentElement&&!o.doc.documentElement)return;var ne=E[E.length-1]||o.currentElement.tagName||o.doc.documentElement.tagName||``;if(ne!==I[1]){var R=I[1].toLowerCase();if(!d||ne.toLowerCase()!==R)return c.fatalError(`Opening and ending tag mismatch: "`+ne+`" != "`+P+`"`)}var z=x.pop();E.pop();var B=z.localNSMap;if(o.endElement(z.uri,z.localName,ne),B)for(var re in B)s(B,re)&&o.endPrefixMapping(re);N++;break;case`?`:v&&y(O),N=te(e,O,o,c);break;case`!`:v&&y(O),N=ee(e,O,o,c,d);break;default:v&&y(O);var ie=new k,ae=x[x.length-1].currentNSMap,N=C(e,O,ie,ae,p,c,d),oe=ie.length;if(ie.closed||(d&&t.isHTMLVoidElement(ie.tagName)?ie.closed=!0:E.push(ie.tagName)),v&&oe){for(var se=S(v,{}),ce=0;ce<oe;ce++){var le=ie[ce];y(le.offset),le.locator=S(v,{})}o.locator=se,w(ie,o,ae)&&x.push(ie),o.locator=v}else w(ie,o,ae)&&x.push(ie);d&&!ie.closed?N=T(e,N,ie.tagName,p,o):N++}}catch(e){if(e instanceof l)throw e;if(e instanceof u)return c.fatalError(`Error constructing the DOM: `+e.name+`: `+e.message,e);c.error(`element parse error: `+e),N=-1}N>D?D=N:m(Math.max(O,D)+1)}}function S(e,t){return t.lineNumber=e.lineNumber,t.columnNumber=e.columnNumber,t}function C(e,t,n,r,i,a,o){function c(e,t,r){if(s(n.attributeNames,e))return a.fatalError(`Attribute `+e+` redefined`);if(!o&&t.indexOf(`<`)>=0)return a.fatalError(`Unescaped '<' not allowed in attributes values`);n.addValue(e,t.replace(/[\t\n\r]/g,` `).replace(b,i),r)}for(var l,u,y=++t,x=d;;){var S=e.charAt(y);if(x===d&&S===`<`)throw Error(`unexpected < in tag name: `+e.slice(t,y));switch(S){case`=`:if(x===f)l=e.slice(t,y),x=m;else if(x===p)x=m;else throw Error(`attribute equal must after attrName`);break;case`'`:case`"`:if(x===m||x===f){if(x===f&&(a.warning(`attribute value must after "="`),l=e.slice(t,y)),t=y+1,y=e.indexOf(S,t),y>0)u=e.slice(t,y),c(l,u,t-1),x=g;else throw Error(`attribute value no end '`+S+`' match`)}else if(x==h)u=e.slice(t,y),c(l,u,t),a.warning(`attribute "`+l+`" missed start quot(`+S+`)!!`),t=y+1,x=g;else throw Error(`attribute value must after "="`);break;case`/`:switch(x){case d:n.setTagName(e.slice(t,y));case g:case _:case v:x=v,n.closed=!0;case h:case f:break;case p:n.closed=!0;break;default:throw Error(`attribute invalid close char('/')`)}break;case``:return a.error(`unexpected end of input`),x==d&&n.setTagName(e.slice(t,y)),y;case`>`:switch(x){case d:n.setTagName(e.slice(t,y));case g:case _:case v:break;case h:case f:u=e.slice(t,y),u.slice(-1)===`/`&&(n.closed=!0,u=u.slice(0,-1));case p:x===p&&(u=l),x==h?(a.warning(`attribute "`+u+`" missed quot(")!`),c(l,u,t)):(o||a.warning(`attribute "`+u+`" missed value!! "`+u+`" instead!!`),c(u,u,t));break;case m:if(!o)return a.fatalError(`AttValue: ' or " expected`)}return y;case``:S=` `;default:if(S<=` `)switch(x){case d:n.setTagName(e.slice(t,y)),x=_;break;case f:l=e.slice(t,y),x=p;break;case h:var u=e.slice(t,y);a.warning(`attribute "`+u+`" missed quot(")!!`),c(l,u,t);case g:x=_}else switch(x){case p:o||a.warning(`attribute "`+l+`" missed value!! "`+l+`" instead2!!`),c(l,l,t),t=y,x=f;break;case g:a.warning(`attribute space is required"`+l+`"!!`);case _:x=f,t=y;break;case m:x=h,t=y;break;case v:throw Error(`elements closed character '/' and '>' must be connected to`)}}y++}}function w(e,t,n){for(var r=e.tagName,i=null,a=e.length;a--;){var o=e[a],l=o.qName,u=o.value,d=l.indexOf(`:`);if(d>0)var f=o.prefix=l.slice(0,d),p=l.slice(d+1),m=f===`xmlns`&&p;else p=l,f=null,m=l===`xmlns`&&``;o.localName=p,m!==!1&&(i??(i=Object.create(null),n=Object.create(n)),n[m]=i[m]=u,o.uri=c.XMLNS,t.startPrefixMapping(m,u))}for(var a=e.length;a--;)o=e[a],o.prefix&&(o.prefix===`xml`&&(o.uri=c.XML),o.prefix!==`xmlns`&&(o.uri=n[o.prefix]));var d=r.indexOf(`:`);d>0?(f=e.prefix=r.slice(0,d),p=e.localName=r.slice(d+1)):(f=null,p=e.localName=r);var h=e.uri=n[f||``];if(t.startElement(h,p,r,e),e.closed){if(t.endElement(h,p,r),i)for(f in i)s(i,f)&&t.endPrefixMapping(f)}else return e.currentNSMap=n,e.localNSMap=i,!0}function T(e,t,n,r,a){var s=i(n);if(s||o(n)){var c=RegExp(`</`+n.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)+`>`,`ig`);c.lastIndex=t;var l=c.exec(e),u=l?l.index:-1;if(u<0)return t+1;var d=e.substring(t+1,u);return s&&(d=d.replace(b,r)),a.characters(d,0,d.length),u}return t+1}function E(e,t){for(var n in e)s(e,n)&&(t[n]=e[n])}function D(e,t){var r=t;function i(t){return t||=0,e.charAt(r+t)}function a(e){e||=1,r+=e}function o(){for(var t=0;r<e.length;){var n=i();if(n!==` `&&n!==`
`&&n!==`	`&&n!==`\r`)return t;t++,a()}return-1}function s(){return e.substring(r)}function c(t){return e.substring(r,r+t.length)===t}function l(t){return e.substring(r,r+t.length).toUpperCase()===t.toUpperCase()}function u(e){var t=n.reg(`^`,e).exec(s());return t?(a(t[0].length),t[0]):null}return{char:i,getIndex:function(){return r},getMatch:u,getSource:function(){return e},skip:a,skipBlanks:o,substringFromIndex:s,substringStartsWith:c,substringStartsWithCaseInsensitive:l}}function O(e,t){function r(e,t){var r=n.PI.exec(e.substringFromIndex());return r?r[1].toLowerCase()===`xml`?t.fatalError(`xml declaration is only allowed at the start of the document, but found at position `+e.getIndex()):(e.skip(r[0].length),r[0]):t.fatalError(`processing instruction is not well-formed at position `+e.getIndex())}var i=e.getSource();if(e.char()===`[`){e.skip(1);for(var a=e.getIndex();e.getIndex()<i.length;){if(e.skipBlanks(),e.char()===`]`){var o=i.substring(a,e.getIndex());return e.skip(1),o}var s=null;if(e.char()===`<`&&e.char(1)===`!`)switch(e.char(2)){case`E`:e.char(3)===`L`?s=e.getMatch(n.elementdecl):e.char(3)===`N`&&(s=e.getMatch(n.EntityDecl));break;case`A`:s=e.getMatch(n.AttlistDecl);break;case`N`:s=e.getMatch(n.NotationDecl);break;case`-`:s=e.getMatch(n.Comment)}else if(e.char()===`<`&&e.char(1)===`?`)s=r(e,t);else if(e.char()===`%`)s=e.getMatch(n.PEReference);else return t.fatalError(`Error detected in Markup declaration`);if(!s)return t.fatalError(`Error in internal subset at position `+e.getIndex())}return t.fatalError(`doctype internal subset is not well-formed, missing ]`)}}function ee(e,t,r,i,a){var o=D(e,t);switch(a?o.char(2).toUpperCase():o.char(2)){case`-`:var s=o.getMatch(n.Comment);return s?(r.comment(s,n.COMMENT_START.length,s.length-n.COMMENT_START.length-n.COMMENT_END.length),o.getIndex()):i.fatalError(`comment is not well-formed at position `+o.getIndex());case`[`:var c=o.getMatch(n.CDSect);return c?!a&&!r.currentElement?i.fatalError(`CDATA outside of element`):(r.startCDATA(),r.characters(c,n.CDATA_START.length,c.length-n.CDATA_START.length-n.CDATA_END.length),r.endCDATA(),o.getIndex()):i.fatalError(`Invalid CDATA starting at position `+t);case`D`:if(r.doc&&r.doc.documentElement)return i.fatalError(`Doctype not allowed inside or after documentElement at position `+o.getIndex());if(a?!o.substringStartsWithCaseInsensitive(n.DOCTYPE_DECL_START):!o.substringStartsWith(n.DOCTYPE_DECL_START))return i.fatalError(`Expected `+n.DOCTYPE_DECL_START+` at position `+o.getIndex());if(o.skip(n.DOCTYPE_DECL_START.length),o.skipBlanks()<1)return i.fatalError(`Expected whitespace after `+n.DOCTYPE_DECL_START+` at position `+o.getIndex());var l={name:void 0,publicId:void 0,systemId:void 0,internalSubset:void 0};if(l.name=o.getMatch(n.Name),!l.name)return i.fatalError(`doctype name missing or contains unexpected characters at position `+o.getIndex());if(a&&l.name.toLowerCase()!==`html`&&i.warning(`Unexpected DOCTYPE in HTML document at position `+o.getIndex()),o.skipBlanks(),o.substringStartsWith(n.PUBLIC)||o.substringStartsWith(n.SYSTEM)){var u=n.ExternalID_match.exec(o.substringFromIndex());if(!u)return i.fatalError(`doctype external id is not well-formed at position `+o.getIndex());u.groups.SystemLiteralOnly===void 0?(l.systemId=u.groups.SystemLiteral,l.publicId=u.groups.PubidLiteral):l.systemId=u.groups.SystemLiteralOnly,o.skip(u[0].length)}else if(a&&o.substringStartsWithCaseInsensitive(n.SYSTEM)){if(o.skip(n.SYSTEM.length),o.skipBlanks()<1)return i.fatalError(`Expected whitespace after `+n.SYSTEM+` at position `+o.getIndex());if(l.systemId=o.getMatch(n.ABOUT_LEGACY_COMPAT_SystemLiteral),!l.systemId)return i.fatalError(`Expected `+n.ABOUT_LEGACY_COMPAT+` in single or double quotes after `+n.SYSTEM+` at position `+o.getIndex())}return a&&l.systemId&&!n.ABOUT_LEGACY_COMPAT_SystemLiteral.test(l.systemId)&&i.warning(`Unexpected doctype.systemId in HTML document at position `+o.getIndex()),a||(o.skipBlanks(),l.internalSubset=O(o,i)),o.skipBlanks(),o.char()===`>`?(o.skip(1),r.startDTD(l.name,l.publicId,l.systemId,l.internalSubset),r.endDTD(),o.getIndex()):i.fatalError(`doctype not terminated with > at position `+o.getIndex());default:return i.fatalError(`Not well-formed XML starting with "<!" at position `+t)}}function te(e,t,r,i){var a=e.substring(t).match(n.PI);if(!a)return i.fatalError(`Invalid processing instruction starting at position `+t);if(a[1].toLowerCase()===`xml`){if(t>0)return i.fatalError(`processing instruction at position `+t+` is an xml declaration which is only at the start of the document`);if(!n.XMLDecl.test(e.substring(t)))return i.fatalError(`xml declaration is not well-formed`)}return r.processingInstruction(a[1],a[2]),t+a[0].length}function k(){this.attributeNames=Object.create(null)}k.prototype={setTagName:function(e){if(!n.QName_exact.test(e))throw Error(`invalid tagName:`+e);this.tagName=e},addValue:function(e,t,r){if(!n.QName_exact.test(e))throw Error(`invalid attribute:`+e);this.attributeNames[e]=this.length,this[this.length++]={qName:e,value:t,offset:r}},length:0,getLocalName:function(e){return this[e].localName},getLocator:function(e){return this[e].locator},getQName:function(e){return this[e].qName},getURI:function(e){return this[e].uri},getValue:function(e){return this[e].value}},e.XMLReader=y,e.parseUtils=D,e.parseDoctypeCommentOrCData=ee})),ny=t((e=>{var t=Xv(),n=$v(),r=Zv(),i=ey(),a=ty(),o=n.DOMImplementation,s=t.hasDefaultHTMLNamespace,c=t.isHTMLMimeType,l=t.isValidMimeType,u=t.MIME_TYPE,d=t.NAMESPACE,f=r.ParseError,p=a.XMLReader;function m(e){return e.replace(/\r[\n\u0085]/g,`
`).replace(/[\r\u0085\u2028\u2029]/g,`
`)}function h(e){if(e||={},e.locator===void 0&&(e.locator=!0),this.assign=e.assign||t.assign,this.domHandler=e.domHandler||g,this.onError=e.onError||e.errorHandler,e.errorHandler&&typeof e.errorHandler!=`function`)throw TypeError(`errorHandler object is no longer supported, switch to onError!`);e.errorHandler&&e.errorHandler(`warning`,"The `errorHandler` option has been deprecated, use `onError` instead!",this),this.normalizeLineEndings=e.normalizeLineEndings||m,this.locator=!!e.locator,this.xmlns=this.assign(Object.create(null),e.xmlns)}h.prototype.parseFromString=function(e,n){if(!l(n))throw TypeError(`DOMParser.parseFromString: the provided mimeType "`+n+`" is not valid.`);var r=this.assign(Object.create(null),this.xmlns),a=i.XML_ENTITIES,o=r[``]||null;s(n)?(a=i.HTML_ENTITIES,o=d.HTML):n===u.XML_SVG_IMAGE&&(o=d.SVG),r[``]=o,r.xml=r.xml||d.XML;var c=new this.domHandler({mimeType:n,defaultNamespace:o,onError:this.onError}),f=this.locator?{}:void 0;this.locator&&c.setDocumentLocator(f);var m=new p;return m.errorHandler=c,m.domBuilder=c,!t.isHTMLMimeType(n)&&typeof e!=`string`&&m.errorHandler.fatalError(`source is not a string`),m.parse(this.normalizeLineEndings(String(e)),r,a),c.doc.documentElement||m.errorHandler.fatalError(`missing root element`),c.doc};function g(e){var t=e||{};this.mimeType=t.mimeType||u.XML_APPLICATION,this.defaultNamespace=t.defaultNamespace||null,this.cdata=!1,this.currentElement=void 0,this.doc=void 0,this.locator=void 0,this.onError=t.onError}function _(e,t){t.lineNumber=e.lineNumber,t.columnNumber=e.columnNumber}g.prototype={startDocument:function(){var e=new o;this.doc=c(this.mimeType)?e.createHTMLDocument(!1):e.createDocument(this.defaultNamespace,``)},startElement:function(e,t,n,r){var i=this.doc,a=i.createElementNS(e,n||t),o=r.length;b(this,a),this.currentElement=a,this.locator&&_(this.locator,a);for(var s=0;s<o;s++){var e=r.getURI(s),c=r.getValue(s),n=r.getQName(s),l=i.createAttributeNS(e,n);this.locator&&_(r.getLocator(s),l),l.value=l.nodeValue=c,a.setAttributeNode(l)}},endElement:function(e,t,n){this.currentElement=this.currentElement.parentNode},startPrefixMapping:function(e,t){},endPrefixMapping:function(e){},processingInstruction:function(e,t){var n=this.doc.createProcessingInstruction(e,t);this.locator&&_(this.locator,n),b(this,n)},ignorableWhitespace:function(e,t,n){},characters:function(e,t,n){if(e=y.apply(this,arguments),e){if(this.cdata)var r=this.doc.createCDATASection(e);else var r=this.doc.createTextNode(e);this.currentElement?this.currentElement.appendChild(r):/^\s*$/.test(e)&&this.doc.appendChild(r),this.locator&&_(this.locator,r)}},skippedEntity:function(e){},endDocument:function(){this.doc.normalize()},setDocumentLocator:function(e){e&&(e.lineNumber=0),this.locator=e},comment:function(e,t,n){e=y.apply(this,arguments);var r=this.doc.createComment(e);this.locator&&_(this.locator,r),b(this,r)},startCDATA:function(){this.cdata=!0},endCDATA:function(){this.cdata=!1},startDTD:function(e,t,n,r){var i=this.doc.implementation;if(i&&i.createDocumentType){var a=i.createDocumentType(e,t,n,r);this.locator&&_(this.locator,a),b(this,a),this.doc.doctype=a}},reportError:function(e,t){if(typeof this.onError==`function`)try{this.onError(e,t,this)}catch(n){throw new f(`Reporting `+e+` "`+t+`" caused `+n,this.locator)}else console.error(`[xmldom `+e+`]	`+t,v(this.locator))},warning:function(e){this.reportError(`warning`,e)},error:function(e){this.reportError(`error`,e)},fatalError:function(e,t){throw this.reportError(`fatalError`,e),new f(e,this.locator,t)}};function v(e){if(e)return`
@#[line:`+e.lineNumber+`,col:`+e.columnNumber+`]`}function y(e,t,n){return typeof e==`string`?e.substr(t,n):e.length>=t+n||t?new java.lang.String(e,t,n)+``:e}`endDTD,startEntity,endEntity,attributeDecl,elementDecl,externalEntityDecl,internalEntityDecl,resolveEntity,getExternalSubset,notationDecl,unparsedEntityDecl`.replace(/\w+/g,function(e){g.prototype[e]=function(){return null}});function b(e,t){e.currentElement?e.currentElement.appendChild(t):e.doc.appendChild(t)}e.__DOMHandler=g,e.DOMParser=h,e.normalizeLineEndings=m,e.onErrorStopParsing=function(e){if(e===`error`)throw`onErrorStopParsing`},e.onWarningStopParsing=function(){throw`onWarningStopParsing`}})),ry=t((e=>{var t=Xv();e.assign=t.assign,e.hasDefaultHTMLNamespace=t.hasDefaultHTMLNamespace,e.isHTMLMimeType=t.isHTMLMimeType,e.isValidMimeType=t.isValidMimeType,e.MIME_TYPE=t.MIME_TYPE,e.NAMESPACE=t.NAMESPACE;var n=Zv();e.DOMException=n.DOMException,e.DOMExceptionName=n.DOMExceptionName,e.ExceptionCode=n.ExceptionCode,e.ParseError=n.ParseError;var r=$v();e.Attr=r.Attr,e.CDATASection=r.CDATASection,e.CharacterData=r.CharacterData,e.Comment=r.Comment,e.Document=r.Document,e.DocumentFragment=r.DocumentFragment,e.DocumentType=r.DocumentType,e.DOMImplementation=r.DOMImplementation,e.Element=r.Element,e.Entity=r.Entity,e.EntityReference=r.EntityReference,e.LiveNodeList=r.LiveNodeList,e.NamedNodeMap=r.NamedNodeMap,e.Node=r.Node,e.NodeList=r.NodeList,e.Notation=r.Notation,e.ProcessingInstruction=r.ProcessingInstruction,e.Text=r.Text,e.XMLSerializer=r.XMLSerializer;var i=ny();e.DOMParser=i.DOMParser,e.normalizeLineEndings=i.normalizeLineEndings,e.onErrorStopParsing=i.onErrorStopParsing,e.onWarningStopParsing=i.onWarningStopParsing})),iy=ry(),ay=`http://www.w3.org/2000/svg`,oy=`http://www.w3.org/1999/xlink`;function sy(e){let t=e.startsWith(`﻿`)?e.slice(1):e;try{return new iy.DOMParser({onError:(e,t)=>{if(e!==`warning`)throw Error(t)}}).parseFromString(t,`image/svg+xml`)}catch{return null}}function cy(e){let t=sy(e);return t?.documentElement?.localName===`svg`?t:null}var ly=/^\s*(?:<\?xml[^>]*\?>\s*)?(?:<!DOCTYPE[^>[]*(?:\[[^\]]*\])?\s*>)?/i;function uy(e){return sy(`<svg xmlns="${ay}" xmlns:xlink="${oy}">${e.replace(ly,``)}</svg>`)}var dy=t(((e,t)=>{var n={a:7,c:6,h:1,l:2,m:2,r:4,q:4,s:4,t:2,v:1,z:0},r=[5760,6158,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288,65279];function i(e){return e===10||e===13||e===8232||e===8233||e===32||e===9||e===11||e===12||e===160||e>=5760&&r.indexOf(e)>=0}function a(e){switch(e|32){case 109:case 122:case 108:case 104:case 118:case 99:case 115:case 113:case 116:case 97:case 114:return!0}return!1}function o(e){return(e|32)==97}function s(e){return e>=48&&e<=57}function c(e){return e>=48&&e<=57||e===43||e===45||e===46}function l(e){this.index=0,this.path=e,this.max=e.length,this.result=[],this.param=0,this.err=``,this.segmentStart=0,this.data=[]}function u(e){for(;e.index<e.max&&i(e.path.charCodeAt(e.index));)e.index++}function d(e){var t=e.path.charCodeAt(e.index);t===48?(e.param=0,e.index++):t===49?(e.param=1,e.index++):e.err=`SvgPath: arc flag can be 0 or 1 only (at pos `+e.index+`)`}function f(e){var t=e.index,n=t,r=e.max,i=!1,a=!1,o=!1,c=!1,l;if(n>=r)e.err=`SvgPath: missed param (at pos `+n+`)`;else if(l=e.path.charCodeAt(n),(l===43||l===45)&&(n++,l=n<r?e.path.charCodeAt(n):0),!s(l)&&l!==46)e.err="SvgPath: param should start with 0..9 or `.` (at pos "+n+`)`;else{if(l!==46){if(i=l===48,n++,l=n<r?e.path.charCodeAt(n):0,i&&n<r&&l&&s(l)){e.err="SvgPath: numbers started with `0` such as `09` are illegal (at pos "+t+`)`;return}for(;n<r&&s(e.path.charCodeAt(n));)n++,a=!0;l=n<r?e.path.charCodeAt(n):0}if(l===46){for(c=!0,n++;s(e.path.charCodeAt(n));)n++,o=!0;l=n<r?e.path.charCodeAt(n):0}if(l===101||l===69){if(c&&!a&&!o){e.err=`SvgPath: invalid float exponent (at pos `+n+`)`;return}if(n++,l=n<r?e.path.charCodeAt(n):0,(l===43||l===45)&&n++,n<r&&s(e.path.charCodeAt(n)))for(;n<r&&s(e.path.charCodeAt(n));)n++;else{e.err=`SvgPath: invalid float exponent (at pos `+n+`)`;return}}e.index=n,e.param=parseFloat(e.path.slice(t,n))+0}}function p(e){var t=e.path[e.segmentStart],r=t.toLowerCase(),i=e.data;if(r===`m`&&i.length>2&&(e.result.push([t,i[0],i[1]]),i=i.slice(2),r=`l`,t=t===`m`?`l`:`L`),r===`r`)e.result.push([t].concat(i));else for(;i.length>=n[r]&&(e.result.push([t].concat(i.splice(0,n[r]))),n[r]););}function m(e){var t=e.max,r,i,s,l,m;if(e.segmentStart=e.index,r=e.path.charCodeAt(e.index),i=o(r),!a(r))e.err=`SvgPath: bad command `+e.path[e.index]+` (at pos `+e.index+`)`;else if(l=n[e.path[e.index].toLowerCase()],e.index++,u(e),e.data=[],!l)p(e);else{for(s=!1;;){for(m=l;m>0;m--){if(i&&(m===3||m===4)?d(e):f(e),e.err.length){p(e);return}e.data.push(e.param),u(e),s=!1,e.index<t&&e.path.charCodeAt(e.index)===44&&(e.index++,u(e),s=!0)}if(!s&&(e.index>=e.max||!c(e.path.charCodeAt(e.index))))break}p(e)}}t.exports=function(e){var t=new l(e),n=t.max;for(u(t);t.index<n&&!t.err.length;)m(t);return t.result.length&&(`mM`.indexOf(t.result[0][0])<0?(t.err="SvgPath: string should start with `M` or `m`",t.result=[]):t.result[0][0]=`M`),{err:t.err,segments:t.result}}})),fy=t(((e,t)=>{function n(e,t){return[e[0]*t[0]+e[2]*t[1],e[1]*t[0]+e[3]*t[1],e[0]*t[2]+e[2]*t[3],e[1]*t[2]+e[3]*t[3],e[0]*t[4]+e[2]*t[5]+e[4],e[1]*t[4]+e[3]*t[5]+e[5]]}function r(){if(!(this instanceof r))return new r;this.queue=[],this.cache=null}r.prototype.matrix=function(e){return e[0]===1&&e[1]===0&&e[2]===0&&e[3]===1&&e[4]===0&&e[5]===0||(this.cache=null,this.queue.push(e)),this},r.prototype.translate=function(e,t){return(e!==0||t!==0)&&(this.cache=null,this.queue.push([1,0,0,1,e,t])),this},r.prototype.scale=function(e,t){return(e!==1||t!==1)&&(this.cache=null,this.queue.push([e,0,0,t,0,0])),this},r.prototype.rotate=function(e,t,n){var r,i,a;return e!==0&&(this.translate(t,n),r=e*Math.PI/180,i=Math.cos(r),a=Math.sin(r),this.queue.push([i,a,-a,i,0,0]),this.cache=null,this.translate(-t,-n)),this},r.prototype.skewX=function(e){return e!==0&&(this.cache=null,this.queue.push([1,0,Math.tan(e*Math.PI/180),1,0,0])),this},r.prototype.skewY=function(e){return e!==0&&(this.cache=null,this.queue.push([1,Math.tan(e*Math.PI/180),0,1,0,0])),this},r.prototype.toArray=function(){if(this.cache)return this.cache;if(!this.queue.length)return this.cache=[1,0,0,1,0,0],this.cache;if(this.cache=this.queue[0],this.queue.length===1)return this.cache;for(var e=1;e<this.queue.length;e++)this.cache=n(this.cache,this.queue[e]);return this.cache},r.prototype.calc=function(e,t,n){var r;return this.queue.length?(this.cache||=this.toArray(),r=this.cache,[e*r[0]+t*r[2]+(n?0:r[4]),e*r[1]+t*r[3]+(n?0:r[5])]):[e,t]},t.exports=r})),py=t(((e,t)=>{var n=fy(),r={matrix:!0,scale:!0,rotate:!0,translate:!0,skewX:!0,skewY:!0},i=/\s*(matrix|translate|scale|rotate|skewX|skewY)\s*\(\s*(.+?)\s*\)[\s,]*/,a=/[\s,]+/;t.exports=function(e){var t=new n,o,s;return e.split(i).forEach(function(e){if(e.length){if(r[e]!==void 0)o=e;else switch(s=e.split(a).map(function(e){return+e||0}),o){case`matrix`:s.length===6&&t.matrix(s);return;case`scale`:s.length===1?t.scale(s[0],s[0]):s.length===2&&t.scale(s[0],s[1]);return;case`rotate`:s.length===1?t.rotate(s[0],0,0):s.length===3&&t.rotate(s[0],s[1],s[2]);return;case`translate`:s.length===1?t.translate(s[0],0):s.length===2&&t.translate(s[0],s[1]);return;case`skewX`:s.length===1&&t.skewX(s[0]);return;case`skewY`:s.length===1&&t.skewY(s[0]);return}}}),t}})),my=t(((e,t)=>{var n=Math.PI*2;function r(e,t,n,r){var i=e*r-t*n<0?-1:1,a=e*n+t*r;return a>1&&(a=1),a<-1&&(a=-1),i*Math.acos(a)}function i(e,t,i,a,o,s,c,l,u,d){var f=d*(e-i)/2+u*(t-a)/2,p=-u*(e-i)/2+d*(t-a)/2,m=c*c,h=l*l,g=f*f,_=p*p,v=m*h-m*_-h*g;v<0&&(v=0),v/=m*_+h*g,v=Math.sqrt(v)*(o===s?-1:1);var y=v*c/l*p,b=v*-l/c*f,x=d*y-u*b+(e+i)/2,S=u*y+d*b+(t+a)/2,C=(f-y)/c,w=(p-b)/l,T=(-f-y)/c,E=(-p-b)/l,D=r(1,0,C,w),O=r(C,w,T,E);return s===0&&O>0&&(O-=n),s===1&&O<0&&(O+=n),[x,S,D,O]}function a(e,t){var n=4/3*Math.tan(t/4),r=Math.cos(e),i=Math.sin(e),a=Math.cos(e+t),o=Math.sin(e+t);return[r,i,r-i*n,i+r*n,a+o*n,o-a*n,a,o]}t.exports=function(e,t,r,o,s,c,l,u,d){var f=Math.sin(d*n/360),p=Math.cos(d*n/360),m=p*(e-r)/2+f*(t-o)/2,h=-f*(e-r)/2+p*(t-o)/2;if(m===0&&h===0||l===0||u===0)return[];l=Math.abs(l),u=Math.abs(u);var g=m*m/(l*l)+h*h/(u*u);g>1&&(l*=Math.sqrt(g),u*=Math.sqrt(g));var _=i(e,t,r,o,s,c,l,u,f,p),v=[],y=_[2],b=_[3],x=Math.max(Math.ceil(Math.abs(b)/(n/4)),1);b/=x;for(var S=0;S<x;S++)v.push(a(y,b)),y+=b;return v.map(function(e){for(var t=0;t<e.length;t+=2){var n=e[t+0],r=e[t+1];n*=l,r*=u;var i=p*n-f*r,a=f*n+p*r;e[t+0]=i+_[0],e[t+1]=a+_[1]}return e})}})),hy=t(((e,t)=>{var n=1e-10,r=Math.PI/180;function i(e,t,n){if(!(this instanceof i))return new i(e,t,n);this.rx=e,this.ry=t,this.ax=n}i.prototype.transform=function(e){var t=Math.cos(this.ax*r),i=Math.sin(this.ax*r),a=[this.rx*(e[0]*t+e[2]*i),this.rx*(e[1]*t+e[3]*i),this.ry*(-e[0]*i+e[2]*t),this.ry*(-e[1]*i+e[3]*t)],o=a[0]*a[0]+a[2]*a[2],s=a[1]*a[1]+a[3]*a[3],c=((a[0]-a[3])*(a[0]-a[3])+(a[2]+a[1])*(a[2]+a[1]))*((a[0]+a[3])*(a[0]+a[3])+(a[2]-a[1])*(a[2]-a[1])),l=(o+s)/2;if(c<n*l)return this.rx=this.ry=Math.sqrt(l),this.ax=0,this;var u=a[0]*a[1]+a[2]*a[3];c=Math.sqrt(c);var d=l+c/2,f=l-c/2;return this.ax=Math.abs(u)<n&&Math.abs(d-s)<n?90:Math.atan(Math.abs(u)>Math.abs(d-s)?(d-o)/u:u/(d-s))*180/Math.PI,this.ax>=0?(this.rx=Math.sqrt(d),this.ry=Math.sqrt(f)):(this.ax+=90,this.rx=Math.sqrt(f),this.ry=Math.sqrt(d)),this},i.prototype.isDegenerate=function(){return this.rx<n*this.ry||this.ry<n*this.rx},t.exports=i})),gy=t(((e,t)=>{var n=dy(),r=py(),i=fy(),a=my(),o=hy();function s(e){if(!(this instanceof s))return new s(e);var t=n(e);this.segments=t.segments,this.err=t.err,this.__stack=[]}s.from=function(e){if(typeof e==`string`)return new s(e);if(e instanceof s){var t=new s(``);return t.err=e.err,t.segments=e.segments.map(function(e){return e.slice()}),t.__stack=e.__stack.map(function(e){return i().matrix(e.toArray())}),t}throw Error(`SvgPath.from: invalid param type `+e)},s.prototype.__matrix=function(e){var t=this,n;e.queue.length&&this.iterate(function(r,i,a,s){var c,l,u,d;switch(r[0]){case`v`:c=e.calc(0,r[1],!0),l=c[0]===0?[`v`,c[1]]:[`l`,c[0],c[1]];break;case`V`:c=e.calc(a,r[1],!1),l=c[0]===e.calc(a,s,!1)[0]?[`V`,c[1]]:[`L`,c[0],c[1]];break;case`h`:c=e.calc(r[1],0,!0),l=c[1]===0?[`h`,c[0]]:[`l`,c[0],c[1]];break;case`H`:c=e.calc(r[1],s,!1),l=c[1]===e.calc(a,s,!1)[1]?[`H`,c[0]]:[`L`,c[0],c[1]];break;case`a`:case`A`:var f=e.toArray(),p=o(r[1],r[2],r[3]).transform(f);if(f[0]*f[3]-f[1]*f[2]<0&&(r[5]=r[5]?`0`:`1`),c=e.calc(r[6],r[7],r[0]===`a`),r[0]===`A`&&r[6]===a&&r[7]===s||r[0]===`a`&&r[6]===0&&r[7]===0){l=[r[0]===`a`?`l`:`L`,c[0],c[1]];break}l=p.isDegenerate()?[r[0]===`a`?`l`:`L`,c[0],c[1]]:[r[0],p.rx,p.ry,p.ax,r[4],r[5],c[0],c[1]];break;case`m`:d=i>0,c=e.calc(r[1],r[2],d),l=[`m`,c[0],c[1]];break;default:for(u=r[0],l=[u],d=u.toLowerCase()===u,n=1;n<r.length;n+=2)c=e.calc(r[n],r[n+1],d),l.push(c[0],c[1])}t.segments[i]=l},!0)},s.prototype.__evaluateStack=function(){var e,t;if(this.__stack.length){if(this.__stack.length===1)this.__matrix(this.__stack[0]),this.__stack=[];else{for(e=i(),t=this.__stack.length;--t>=0;)e.matrix(this.__stack[t].toArray());this.__matrix(e),this.__stack=[]}}},s.prototype.toString=function(){var e=``,t=``,n=!1;this.__evaluateStack();for(var r=0,i=this.segments.length;r<i;r++){var a=this.segments[r],o=a[0];o!==t||o===`m`||o===`M`?(o===`m`&&t===`z`&&(e+=` `),e+=o,n=!1):n=!0;for(var s=1;s<a.length;s++){var c=a[s];s===1?n&&c>=0&&(e+=` `):c>=0&&(e+=` `),e+=c}t=o}return e},s.prototype.translate=function(e,t){return this.__stack.push(i().translate(e,t||0)),this},s.prototype.scale=function(e,t){return this.__stack.push(i().scale(e,!t&&t!==0?e:t)),this},s.prototype.rotate=function(e,t,n){return this.__stack.push(i().rotate(e,t||0,n||0)),this},s.prototype.skewX=function(e){return this.__stack.push(i().skewX(e)),this},s.prototype.skewY=function(e){return this.__stack.push(i().skewY(e)),this},s.prototype.matrix=function(e){return this.__stack.push(i().matrix(e)),this},s.prototype.transform=function(e){return e.trim()&&this.__stack.push(r(e)),this},s.prototype.round=function(e){var t=0,n=0,r=0,i=0,a;return e||=0,this.__evaluateStack(),this.segments.forEach(function(o){var s=o[0].toLowerCase()===o[0];switch(o[0]){case`H`:case`h`:s&&(o[1]+=r),r=o[1]-o[1].toFixed(e),o[1]=+o[1].toFixed(e);return;case`V`:case`v`:s&&(o[1]+=i),i=o[1]-o[1].toFixed(e),o[1]=+o[1].toFixed(e);return;case`Z`:case`z`:r=t,i=n;return;case`M`:case`m`:s&&(o[1]+=r,o[2]+=i),r=o[1]-o[1].toFixed(e),i=o[2]-o[2].toFixed(e),t=r,n=i,o[1]=+o[1].toFixed(e),o[2]=+o[2].toFixed(e);return;case`A`:case`a`:s&&(o[6]+=r,o[7]+=i),r=o[6]-o[6].toFixed(e),i=o[7]-o[7].toFixed(e),o[1]=+o[1].toFixed(e),o[2]=+o[2].toFixed(e),o[3]=+o[3].toFixed(e+2),o[6]=+o[6].toFixed(e),o[7]=+o[7].toFixed(e);return;default:a=o.length,s&&(o[a-2]+=r,o[a-1]+=i),r=o[a-2]-o[a-2].toFixed(e),i=o[a-1]-o[a-1].toFixed(e),o.forEach(function(t,n){n&&(o[n]=+o[n].toFixed(e))});return}}),this},s.prototype.iterate=function(e,t){var n=this.segments,r={},i=!1,a=0,o=0,s=0,c=0,l,u,d;if(t||this.__evaluateStack(),n.forEach(function(t,n){var l=e(t,n,a,o);Array.isArray(l)&&(r[n]=l,i=!0);var u=t[0]===t[0].toLowerCase();switch(t[0]){case`m`:case`M`:a=t[1]+(u?a:0),o=t[2]+(u?o:0),s=a,c=o;return;case`h`:case`H`:a=t[1]+(u?a:0);return;case`v`:case`V`:o=t[1]+(u?o:0);return;case`z`:case`Z`:a=s,o=c;return;default:a=t[t.length-2]+(u?a:0),o=t[t.length-1]+(u?o:0)}}),!i)return this;for(d=[],l=0;l<n.length;l++)if(r[l]!==void 0)for(u=0;u<r[l].length;u++)d.push(r[l][u]);else d.push(n[l]);return this.segments=d,this},s.prototype.abs=function(){return this.iterate(function(e,t,n,r){var i=e[0],a=i.toUpperCase(),o;if(i!==a)switch(e[0]=a,i){case`v`:e[1]+=r;return;case`a`:e[6]+=n,e[7]+=r;return;default:for(o=1;o<e.length;o++)e[o]+=o%2?n:r}},!0),this},s.prototype.rel=function(){return this.iterate(function(e,t,n,r){var i=e[0],a=i.toLowerCase(),o;if(i!==a&&(t!==0||i!==`M`))switch(e[0]=a,i){case`V`:e[1]-=r;return;case`A`:e[6]-=n,e[7]-=r;return;default:for(o=1;o<e.length;o++)e[o]-=o%2?n:r}},!0),this},s.prototype.unarc=function(){return this.iterate(function(e,t,n,r){var i,o,s,c=[],l=e[0];return l!==`A`&&l!==`a`?null:(l===`a`?(o=n+e[6],s=r+e[7]):(o=e[6],s=e[7]),i=a(n,r,o,s,e[4],e[5],e[1],e[2],e[3]),i.length===0?[[e[0]===`a`?`l`:`L`,e[6],e[7]]]:(i.forEach(function(e){c.push([`C`,e[2],e[3],e[4],e[5],e[6],e[7]])}),c))}),this},s.prototype.unshort=function(){var e=this.segments,t,n,r,i,a;return this.iterate(function(o,s,c,l){var u=o[0],d=u.toUpperCase(),f;s&&(d===`T`?(f=u===`t`,r=e[s-1],r[0]===`Q`?(t=r[1]-c,n=r[2]-l):r[0]===`q`?(t=r[1]-r[3],n=r[2]-r[4]):(t=0,n=0),i=-t,a=-n,f||(i+=c,a+=l),e[s]=[f?`q`:`Q`,i,a,o[1],o[2]]):d===`S`&&(f=u===`s`,r=e[s-1],r[0]===`C`?(t=r[3]-c,n=r[4]-l):r[0]===`c`?(t=r[3]-r[5],n=r[4]-r[6]):(t=0,n=0),i=-t,a=-n,f||(i+=c,a+=l),e[s]=[f?`c`:`C`,i,a,o[1],o[2],o[3],o[4]]))}),this},t.exports=s})),_y=e(t(((e,t)=>{t.exports=gy()}))(),1);function vy(e){let t=cy(e)?.documentElement;return{preserveAspectRatio:t?.getAttribute(`preserveAspectRatio`)??null,transform:t?.getAttribute(`transform`)??null}}function yy(e,t,n){let r=n===`x`?e.slice(0,4):e.slice(4);return r.endsWith(`Mid`)?t/2:r.endsWith(`Max`)?t:0}function by(e,t){let n=e?.trim();if(!n||n===`none`)return null;let r=t.width/2,i=t.height/2;return`translate(${r} ${i}) ${n} translate(${-r} ${-i})`}function xy(e,t,n={}){let r=t.width/e.width,i=t.height/e.height,a=by(n.transform,t),o=k((n.preserveAspectRatio??``).trim().split(/\s+/));if(o.includes(`none`))return{space:e,scaleX:r,scaleY:i,offsetX:0,offsetY:0,transform:a};let s=o.find(e=>e.startsWith(`x`))??`xMidYMid`,c=o.includes(`slice`)?Math.max(r,i):Math.min(r,i),l=t.width-e.width*c,u=t.height-e.height*c;return{space:e,scaleX:c,scaleY:c,offsetX:yy(s,l,`x`),offsetY:yy(s,u,`y`),transform:a}}function Sy(e,t){let n=e.translate(-t.space.x,-t.space.y).scale(t.scaleX,t.scaleY).translate(t.offsetX,t.offsetY);return t.transform?n.transform(t.transform):n}function Cy(e,t,n){let r=(0,_y.default)(e);return t&&t!==`none`&&(r=r.transform(t)),Sy(r,n)}function wy(e,t){return Cy(e,null,t).toString()}function Ty(e,t){let n=[];if(Cy(`M0 0L1 0M0 0L0 1`,e,t).abs().iterate(e=>{(e[0]===`M`||e[0]===`L`)&&n.push({x:e[1],y:e[2]})}),n.length<4)return 1;let[r,i,a,o]=n;return Math.min(Math.hypot(i.x-r.x,i.y-r.y),Math.hypot(o.x-a.x,o.y-a.y))}function Ey(e,t,n){if(!n)return{x:e,y:t};let r={x:e,y:t};return(0,_y.default)(`M${e} ${t}`).transform(n).abs().iterate(e=>{e[0]===`M`&&(r={x:e[1],y:e[2]})}),r}function Dy(e,t,n,r,i){let a=(0,_y.default)(`M${e} ${t}`);r&&(a=a.transform(r)),n&&(a=a.transform(n));let o=[];return Sy(a,i).abs().iterate(e=>{o.length===0&&e[0]===`M`&&o.push({x:e[1],y:e[2]})}),o[0]??{x:e,y:t}}function Oy(e,t){if(!t||t===`none`)return e;try{return(0,_y.default)(e).transform(t).toString()}catch(n){return console.warn(`Ignoring unsupported SVG transform:`,t,n),e}}function ky(e,t){if(e==null)return t;let n=e.trim();if(n.endsWith(`%`))return Number.parseFloat(n)/100;let r=Number.parseFloat(n);return Number.isFinite(r)?r:t}function Ay(e){let t=[],n=Array.from(e.getElementsByTagName(`stop`));for(let[e,r]of n.entries()){let n=ky(r.getAttribute(`offset`),e===0?0:1),i=nt(r.getAttribute(`stop-color`)??`#000000`),a=r.getAttribute(`stop-opacity`);if(a!=null){let e=Number.parseFloat(a);Number.isFinite(e)&&(i.a=e)}t.push({offset:Math.min(1,Math.max(0,n)),color:i})}return t.sort((e,t)=>e.offset-t.offset)}function jy(e){let t=(e.getAttribute(`href`)??e.getAttribute(`xlink:href`))?.trim();return Et(t)}function My(e){let t=new Map,n=typeof e==`string`?cy(e):e;if(!n)return t;let r=new Map;for(let e of[`linear`,`radial`])for(let t of Array.from(n.getElementsByTagName(`${e}Gradient`))){let n=t.getAttribute(`id`);n&&!r.has(n)&&r.set(n,{kind:e,element:t})}for(let[e,{kind:n,element:i}]of r){let a=[i];for(let e=jy(i);e;){let t=r.get(e)?.element;if(!t||a.includes(t))break;a.push(t),e=jy(t)}let o=e=>a.find(t=>t.getAttribute(e)!==null)?.getAttribute(e)??null,s=a.find(e=>e.getElementsByTagName(`stop`).length>0),c=o(`gradientUnits`)===`userSpaceOnUse`?`userSpaceOnUse`:`objectBoundingBox`;t.set(e,{kind:n,units:c,transform:o(`gradientTransform`),stops:s?Ay(s):[],x1:ky(o(`x1`),0),y1:ky(o(`y1`),0),x2:ky(o(`x2`),+(c===`objectBoundingBox`)),y2:ky(o(`y2`),0),cx:ky(o(`cx`),.5),cy:ky(o(`cy`),.5),r:ky(o(`r`),.5)})}return t}function Ny(e){return ht(e??void 0).at(0)??null}function Py(e){return e.map(e=>({color:e.color,position:e.offset}))}function Fy(e,t,n,r,i){let a=Ny(e);if(!a)return null;let o=t.get(a);if(!o||o.stops.length===0||i.width<=0||i.height<=0)return null;let s=(e,t)=>{let a;if(o.units===`objectBoundingBox`){let n=Ey(e,t,o.transform);a={x:i.x+n.x*i.width,y:i.y+n.y*i.height}}else a=Dy(e,t,n,o.transform,r);return{x:(a.x-i.x)/i.width,y:(a.y-i.y)/i.height}},c=o.stops[0].color,l=Py(o.stops);if(o.kind===`radial`)return{type:`GRADIENT_RADIAL`,color:c,opacity:1,visible:!0,gradientStops:l,gradientTransform:oi(s(o.cx,o.cy),s(o.cx+o.r,o.cy),s(o.cx,o.cy+o.r))};let u=s(o.x1,o.y1),d=s(o.x2,o.y2),f=s(o.x1-(o.y2-o.y1),o.y1+(o.x2-o.x1));return{type:`GRADIENT_LINEAR`,color:c,opacity:1,visible:!0,gradientStops:l,gradientTransform:ii(u,d,{x:f.x-u.x,y:f.y-u.y})}}var Iy={color:``,fill:``,stroke:`none`,strokeWidth:`1`,strokeCap:`butt`,strokeJoin:`miter`,fillRule:`nonzero`,fillOpacity:`1`,strokeOpacity:`1`,fontFamily:``,fontSize:``,fontWeight:`normal`,fontStyle:`normal`,textAnchor:`start`,letterSpacing:`normal`,textDecoration:`none`,visibility:`visible`,display:`inline`};function Ly(e){return e.nodeType===e.ELEMENT_NODE}function Ry(e){let t=new Map;for(let n of(e.getAttribute(`style`)??``).split(`;`)){let e=n.indexOf(`:`);if(e<=0)continue;let r=n.slice(0,e).trim(),i=n.slice(e+1).trim();r&&i&&t.set(r,i)}return t}function zy(e,t,n,r){return t.get(n)??(e.hasAttribute(n)?e.getAttribute(n)??r:r)}function By(e,t){let n=Ry(e),r=(t,r)=>zy(e,n,t,r),i=r(`color`,t.color).trim();return{color:Wy(i)||i.toLowerCase()===`inherit`?t.color:i,fill:r(`fill`,t.fill),stroke:r(`stroke`,t.stroke),strokeWidth:r(`stroke-width`,t.strokeWidth),strokeCap:r(`stroke-linecap`,t.strokeCap),strokeJoin:r(`stroke-linejoin`,t.strokeJoin),fillRule:r(`fill-rule`,t.fillRule),fillOpacity:r(`fill-opacity`,t.fillOpacity),strokeOpacity:r(`stroke-opacity`,t.strokeOpacity),fontFamily:r(`font-family`,t.fontFamily),fontSize:r(`font-size`,t.fontSize),fontWeight:r(`font-weight`,t.fontWeight),fontStyle:r(`font-style`,t.fontStyle),textAnchor:r(`text-anchor`,t.textAnchor),letterSpacing:r(`letter-spacing`,t.letterSpacing),textDecoration:r(`text-decoration`,t.textDecoration),visibility:r(`visibility`,t.visibility).trim()===`visible`?`visible`:`hidden`,display:r(`display`,t.display).trim()===`none`?`none`:`inline`}}function Vy(e){return e.visibility===`visible`&&e.display!==`none`}function Hy(e){if(!e)return 1;let t=Number.parseFloat(e);if(!Number.isFinite(t))return 1;let n=e.trim().endsWith(`%`)?t/100:t;return Math.min(1,Math.max(0,n))}function $(e,t,n=0){let r=e.getAttribute(t);if(r===null)return n;let i=Number.parseFloat(r);return Number.isFinite(i)?i:n}var Uy=`currentColor`;function Wy(e){return e.trim().toLowerCase()===Uy.toLowerCase()}function Gy(e,t=``){if(e===null)return null;let n=e.trim();return n===``?Uy:n.toLowerCase()===`none`?null:Wy(n)?t||Uy:e}function Ky(e,t){let n=t.getAttribute(`transform`);return e&&n?`${e} ${n}`:n??e}function qy(e,t,n,r,i){return{key:e.nextKey++,kind:n,name:r.referenced?null:t.getAttribute(`id`)||null,opacity:Hy(Ry(t).get(`opacity`)??t.getAttribute(`opacity`)),visible:Vy(r.presentation),clip:i}}var Jy=12,Yy=new Set([`serif`,`sans-serif`,`monospace`,`cursive`,`fantasy`,`system-ui`,`ui-sans-serif`,`ui-serif`,`ui-monospace`]),Xy=[`x`,`y`,`dy`];function Zy(e){for(let t of e.split(`,`)){let e=t.trim().replace(/^['"]|['"]$/g,``);if(e&&!Yy.has(e.toLowerCase()))return e}return null}function Qy(e){let t=e.trim().toLowerCase();if(t===`bold`||t===`bolder`)return 700;if(t===`lighter`)return 300;let n=Number.parseFloat(t);return Number.isFinite(n)?n:400}function $y(e){let t=e.toLowerCase();return t.includes(`underline`)?`UNDERLINE`:t.includes(`line-through`)?`STRIKETHROUGH`:`NONE`}function e2(e,t){let n=Number.parseFloat(t.fontSize),r=Number.parseFloat(t.letterSpacing);return{text:e,fill:Gy(t.fill,t.color),fillOpacity:Hy(t.fillOpacity),fontFamily:Zy(t.fontFamily),fontSize:Number.isFinite(n)&&n>0?n:Jy,fontWeight:Qy(t.fontWeight),italic:/italic|oblique/i.test(t.fontStyle),letterSpacing:Number.isFinite(r)?r:0,textDecoration:$y(t.textDecoration)}}function t2(e){let t=e.textAnchor.trim();return t===`middle`||t===`end`?t:`start`}function n2(e){let t=!0,n=e.runs.map(e=>{let n=e.text.replace(/\s+/g,` `);return t&&(n=n.replace(/^ /,``)),n&&(t=n.endsWith(` `)),{...e,text:n}}),r=n.findLastIndex(e=>e.text);return r!==-1&&(n[r]={...n[r],text:n[r].text.replace(/ $/,``)}),{...e,runs:n.filter(e=>e.text)}}function r2(e,t){let n=[],r={x:$(e,`x`),y:$(e,`y`),anchor:t2(t.presentation),runs:[]},i=(e,t)=>{for(let a of Array.from(e.childNodes)){if(a.nodeType===a.TEXT_NODE||a.nodeType===a.CDATA_SECTION_NODE){r.runs.push(e2(a.nodeValue??``,t));continue}if(!Ly(a)||(a.localName||a.tagName)!==`tspan`)continue;let e=By(a,t);Xy.some(e=>a.hasAttribute(e))&&(n.push(r),r={x:a.hasAttribute(`x`)?$(a,`x`):r.x+$(a,`dx`),y:a.hasAttribute(`y`)?$(a,`y`):r.y+$(a,`dy`),anchor:t2(e),runs:[]}),i(a,e)}};return i(e,t.presentation),n.push(r),n.map(n2).filter(e=>e.runs.length>0)}function i2(e,t,n){let r=r2(e,t);return r.length===0?null:{pieces:r,transform:t.transform,clipPaths:t.clipPaths.length>0?t.clipPaths:void 0,pathIndex:n}}var a2=1e-6;function o2(e,t=`NONZERO`,n={}){let r=s2(e,t,{includeOpenRegions:n.includeOpenRegions??!1,strictCommands:!1});return r.ok?r.network:{vertices:[],segments:[],regions:[]}}function s2(e,t,n){let r=[],i=[],a=[],o=null,s=0,c=0,l=new Map,u=[];function d(e,t){let n=`${e},${t}`,i=l.get(n);if(i!==void 0)return i;let a=r.length;return r.push({x:e,y:t}),l.set(n,a),a}function f(e,t,n,r,a,s,c,l){let f=d(e,t),p=d(n,r);u[f]=(u[f]??0)+1,u[p]=(u[p]??0)+1;let m=i.length;i.push({start:f,end:p,tangentStart:{x:a-e,y:s-t},tangentEnd:{x:c-n,y:l-r}}),o&&o.segmentIndices.push(m)}function p(e,t,n,r){f(e,t,n,r,e,t,n,r)}function m(e,t,n,r,i,a,o,s){f(e,t,o,s,n,r,i,a)}function h(e){let t=e.segmentIndices.at(-1);if(t===void 0)return;let n=i[t];if(n.end===e.startVertexIndex)return;let a=n.end;if(n.end=e.startVertexIndex,u[e.startVertexIndex]+=1,--u[a],u[a]>0||a!==r.length-1)return;let o=r[a];r.pop(),u.pop(),l.delete(`${o.x},${o.y}`)}let g=(0,_y.default)(e),_=`err`in g&&typeof g.err==`string`?g.err:null;if(_)return{ok:!1,error:_};if(n.strictCommands){let e=new Set;g.iterate(t=>{[`M`,`L`,`Q`,`C`,`Z`].includes(t[0])||e.add(t[0])});let t=e.values().next().value;if(t!==void 0)return{ok:!1,error:`Unsupported path command ${t}`}}g.abs().unshort().unarc().iterate(e=>{let t=e[0];if(t===`M`)s=e[1],c=e[2],o={startVertexIndex:d(s,c),segmentIndices:[],closed:!1},a.push(o);else if(t===`L`)p(s,c,e[1],e[2]),s=e[1],c=e[2];else if(t===`H`)p(s,c,e[1],c),s=e[1];else if(t===`V`)p(s,c,s,e[1]),c=e[1];else if(t===`C`)m(s,c,e[1],e[2],e[3],e[4],e[5],e[6]),s=e[5],c=e[6];else if(t===`Q`){let t=e[1],n=e[2],r=e[3],i=e[4],a=s+2/3*(t-s),o=c+2/3*(n-c),l=r+2/3*(t-r),u=i+2/3*(n-i);m(s,c,a,o,l,u,r,i),s=r,c=i}else if((t===`Z`||t===`z`)&&o){let e=r[o.startVertexIndex];Math.abs(s-e.x)<=a2&&Math.abs(c-e.y)<=a2?h(o):p(s,c,e.x,e.y),o.closed=!0,s=e.x,c=e.y}});let v=[],y=a.filter(e=>t!==`NONE`&&e.segmentIndices.length>0&&(e.closed||n.includeOpenRegions));return y.length>0&&t!==`NONE`&&v.push({windingRule:t,loops:y.map(e=>e.segmentIndices)}),{ok:!0,network:{vertices:r,segments:i,regions:v}}}function c2(e){if(!e)return null;let t=e.trim().split(/[\s,]+/).map(Number);if(t.length!==4||t.some(e=>!Number.isFinite(e)))return null;let[n=0,r=0,i=0,a=0]=t;return i<=0||a<=0?null:{x:n,y:r,width:i,height:a}}var l2=new Set([`path`,`circle`,`ellipse`,`rect`,`line`,`polygon`,`polyline`]),u2=new Set([`defs`,`clipPath`,`mask`,`symbol`]);function d2(e){let t=$(e,`cx`),n=$(e,`cy`),r=$(e,`r`);return r>0?`M${t-r},${n}A${r},${r},0,1,0,${t+r},${n}A${r},${r},0,1,0,${t-r},${n}Z`:null}function f2(e){let t=$(e,`cx`),n=$(e,`cy`),r=$(e,`rx`),i=$(e,`ry`);return r>0&&i>0?`M${t-r},${n}A${r},${i},0,1,0,${t+r},${n}A${r},${i},0,1,0,${t-r},${n}Z`:null}function p2(e){let t=$(e,`x`),n=$(e,`y`),r=$(e,`width`),i=$(e,`height`);if(r<=0||i<=0)return null;let a=Math.min($(e,`rx`),r/2),o=Math.min($(e,`ry`,a),i/2);if(a>0||o>0){let e=a||o,s=o||a;return`M${t+e},${n}H${t+r-e}A${e},${s},0,0,1,${t+r},${n+s}V${n+i-s}A${e},${s},0,0,1,${t+r-e},${n+i}H${t+e}A${e},${s},0,0,1,${t},${n+i-s}V${n+s}A${e},${s},0,0,1,${t+e},${n}Z`}return`M${t},${n}H${t+r}V${n+i}H${t}Z`}function m2(e,t){let n=e.getAttribute(`points`);if(!n)return null;let r=n.trim().split(/[\s,]+/).map(Number);if(r.length<4||r.length%2!=0)return null;let i=`M${r[0]},${r[1]}`;for(let e=2;e<r.length;e+=2)i+=`L${r[e]},${r[e+1]}`;return t?`${i}Z`:i}function h2(e,t){switch(e){case`circle`:return d2(t);case`ellipse`:return f2(t);case`rect`:return p2(t);case`line`:return`M${$(t,`x1`)},${$(t,`y1`)}L${$(t,`x2`)},${$(t,`y2`)}`;case`polygon`:return m2(t,!0);case`polyline`:return m2(t,!1);default:return null}}function g2(e,t,n,r,i){let a=e===`path`?t.getAttribute(`d`):h2(e,t);if(!a)return;let{presentation:o}=n,s=Number.parseFloat(o.strokeWidth);i.push({d:a,fill:Gy(o.fill,o.color),stroke:Gy(o.stroke,o.color),strokeWidth:Number.isFinite(s)?s:1,strokeCap:o.strokeCap,strokeJoin:o.strokeJoin,fillRule:o.fillRule===`evenodd`?`EVENODD`:`NONZERO`,fillOpacity:Hy(o.fillOpacity),strokeOpacity:Hy(o.strokeOpacity),transform:n.transform,clipPaths:n.clipPaths.length>0?n.clipPaths:void 0,elements:[...n.elements,r]})}function _2(e,t,n){let r=mt(e?.getAttribute(t)?.trim()??``);return r?r.unit===`%`?n===void 0?null:r.number/100*n:r.unit===``||r.unit===`px`?r.number:null:null}function v2(e,t,n){if((t.localName||t.tagName)!==`symbol`)return``;let r=c2(t.getAttribute(`viewBox`));if(!r)return``;let i=n.viewport,a=c2(i?.getAttribute(`viewBox`)??null),o=a?.width??_2(i,`width`),s=a?.height??_2(i,`height`),c=_2(e,`width`,o??void 0)??o,l=_2(e,`height`,s??void 0)??s;if(!c||!l)return``;let u=Math.min(c/r.width,l/r.height);return`translate(${(c-r.width*u)/2-r.x*u} ${(l-r.height*u)/2-r.y*u}) scale(${u})`}function y2(e,t,n,r){let i=$(e,`x`),a=$(e,`y`),o=e.getAttribute(`href`)??e.getAttribute(`xlink:href`),s=Et(o),c=s?n.elementsById.get(s):null,l=i!==0||a!==0?`translate(${i} ${a})`:``,u=[t.transform,l,c?v2(e,c,n):``],d=k(u).join(` `)||null;c&&!t.useStack.has(c)&&x2(c,{...t,transform:d,useStack:new Set([...t.useStack,c]),referenced:!0},n,r)}function b2(e,t,n){let[r]=ht(e??void 0),i=r?n.elementsById.get(r):null;if(!i||(i.localName||i.tagName)!==`clipPath`)return null;let a=i.getAttribute(`clipPathUnits`)===`objectBoundingBox`?`objectBoundingBox`:`userSpaceOnUse`,o=[];return x2(i,{presentation:{...Iy,fill:`#000000`},transform:a===`objectBoundingBox`?null:t,clipPaths:[],elements:[],useStack:new Set([i]),referenced:!0},n,o),{id:r,paths:o.map(e=>({d:e.d,fillRule:e.fillRule,transform:e.transform,visible:E2(e)})),units:a,visible:Vy(By(i,Iy))}}function x2(e,t,n,r){let i=e.localName||e.tagName;if(u2.has(i)&&!t.referenced)return;let a=e===n.viewport?t.transform:Ky(t.transform,e),o=b2(e.getAttribute(`clip-path`),a,n),s=o?[...t.clipPaths,o]:t.clipPaths,c=o?s.length-1:null,l={...t,presentation:By(e,t.presentation),transform:a,clipPaths:s};if(i===`text`){let t=i2(e,l,r.length);if(t){let r=qy(n,e,`shape`,l,c);n.texts.push({...t,elements:[...l.elements,r]})}return}if(l2.has(i)){g2(i,e,l,qy(n,e,`shape`,l,c),r);return}let u=qy(n,e,`group`,l,c),d=i===`g`||c!==null||u.opacity!==1&&e!==n.root?{...l,elements:[...l.elements,u]}:l;if(i===`use`)y2(e,d,n,r);else for(let t of Array.from(e.childNodes))Ly(t)&&x2(t,d,n,r)}var S2={paths:[],texts:[],gradients:new Map};function C2(e){let t=Array.from(e.childNodes).filter(Ly);if(t.length!==1)return null;let[n]=t;return(n.localName||n.tagName)===`svg`?n:null}function w2(e){let t=new Map;for(let n of Array.from(e.getElementsByTagName(`*`))){let e=n.getAttribute(`id`);e&&t.set(e,n)}let n=[],r={root:e,viewport:C2(e),elementsById:t,nextKey:0,texts:[]};return x2(e,{presentation:Iy,transform:null,clipPaths:[],elements:[],useStack:new Set,referenced:!1},r,n),{paths:n,texts:r.texts,gradients:My(e)}}function T2(e){let t=uy(e)?.documentElement;return t?w2(t):S2}function E2(e){return e.elements.every(e=>e.visible)}function D2(e,t){return e.rotation===0&&t.width>0&&t.height>0&&(t.x>0||t.y>0||t.width<e.width-.5||t.height<e.height-.5)}function O2(e,t){let n=D2(e,t),r=n?t.x:0,i=n?t.y:0;return{x:e.x+r,y:e.y+i,width:n?t.width:e.width,height:n?t.height:e.height,offsetX:r,offsetY:i}}function k2(e,t,n){return t===0&&n===0?e:{vertices:e.vertices.map(e=>({...e,x:e.x-t,y:e.y-n})),segments:e.segments,regions:e.regions}}function A2(e){if(e.vertices.length===0)return null;let t=Hv(e);return{bounds:t,network:{vertices:e.vertices.map(e=>({...e,x:e.x-t.x,y:e.y-t.y})),segments:e.segments,regions:e.regions}}}function j2(e,t,n,r){let i=A2(n);return i?e.createNode(`VECTOR`,t,{x:i.bounds.x,y:i.bounds.y,width:i.bounds.width,height:i.bounds.height,vectorNetwork:i.network,...r}):null}function M2(e){let t=e.strokes.at(0);return{fillGeometry:[],fills:e.fills,strokes:e.strokes,...t?Yv(t):{}}}function N2(e,t,n,r){for(let[i,a]of n.paths.filter(E2).entries())j2(e,t,k2(a.vectorNetwork,r.offsetX,r.offsetY),{name:`path ${i+1}`,...M2(a)})}function P2(e){return cy(e)?.documentElement??null}function F2(e){return c2(P2(e)?.getAttribute(`viewBox`)??null)}function I2(e,t){let n=e?.getAttribute(t);if(!n)return null;let r=Number.parseFloat(n);return Number.isFinite(r)&&r>0?r:null}function L2(e,t={width:24,height:24}){let n=P2(e),r=c2(n?.getAttribute(`viewBox`)??null),i=I2(n,`width`),a=I2(n,`height`);return i&&a?{width:i,height:a}:r?{width:r.width,height:r.height}:t}function R2(e){return P2(e)?.getAttribute(`id`)||null}function z2(e){return/^\s*(?:<\?xml[^>]*>\s*)?(?:<!--[\s\S]*?-->\s*)*(?:<!DOCTYPE[^>]*>\s*)?<svg[\s>]/i.test(e)?(P2(e)?.localName??``)===`svg`:!1}function B2(e){let t=F2(e);if(t&&t.width>0&&t.height>0)return t;let n=L2(e);return{x:0,y:0,width:n.width,height:n.height}}function V2(e){let t=e.map(e=>Hv(e.vectorNetwork)).filter(e=>e.width>0&&e.height>0);return T(t)}var H2=`currentColor`;function U2(e,t){return nt(e===H2?t:e)}function W2(e){let t=_t(e).length>0?Ct(e):e;return t===`none`?void 0:t}function G2(e,t,n,r){let i=[],a=[],o=[];if(e.fill){let n=r(e.fill),o=n?void 0:W2(e.fill),s=n??(o&&{type:`SOLID`,color:U2(o,t),opacity:1,visible:!0});s&&a.push({...s,opacity:e.fillOpacity}),o===H2&&i.push(`fill`)}let s=e.stroke?r(e.stroke):null,c=e.stroke?W2(e.stroke):void 0;if(e.stroke&&(s||c)){let r=Jv(U2(c??e.stroke,t),e.strokeWidth*n,e.strokeCap,e.strokeJoin);o.push({...r,...s,opacity:e.strokeOpacity}),!s&&c===H2&&i.push(`stroke`)}return{fills:a,strokes:o,tint:i}}function K2({paths:e,texts:t,gradients:n},r,i=`#000000`){let a=[],o=new WeakMap;for(let t of e){let e=t.transform??null,s=o2(Cy(Oy(t.d,e),null,r).abs().unshort().unarc().round(2).toString(),t.fillRule,{includeOpenRegions:t.fill!==null&&t.stroke===null}),c=Hv(s),l=G2(t,i,Ty(e,r),t=>n.size>0?Fy(t,n,e,r,c):null),u=t.clipPaths&&J2(t.clipPaths,r,c,o);a.push({vectorNetwork:s,...l,clips:u,elements:t.elements})}return{paths:a,texts:t.map(e=>({pieces:e.pieces.map(e=>({...e,runs:e.runs.map(e=>({...e,fills:Z2(e,i)}))})),matrix:X2(e.transform,r),clips:e.clipPaths&&J2(e.clipPaths,r,null,o),elements:e.elements,pathIndex:e.pathIndex})),contentBounds:V2(a.filter(E2))}}function q2(e,t,n){let r=T2(e);if(r.paths.length===0&&r.texts.length===0)return null;let i=B2(e);if(i.width<=0||i.height<=0)return null;let a=vy(e);return K2(r,xy(i,t,n?.preserveAspectRatio?a:{...a,preserveAspectRatio:`none`}),n?.defaultColor)}function J2(e,t,n,r){let i=e.some(({units:e})=>e===`objectBoundingBox`),a=i?void 0:r.get(e);if(a)return a;let o=e.map(e=>({id:e.id,visible:e.visible,shapes:e.units===`objectBoundingBox`&&!n?[]:e.paths.map(r=>({network:Y2(r,e.units,t,n),visible:r.visible}))}));return i||r.set(e,o),o}function Y2(e,t,n,r){let i=Oy(e.d,e.transform??null);return t===`objectBoundingBox`&&r?(i=(0,_y.default)(i).scale(r.width,r.height).translate(r.x,r.y).toString(),o2(i,e.fillRule,{includeOpenRegions:!0})):o2(wy(i,n),e.fillRule,{includeOpenRegions:!0})}function X2(e,t){let n=[];(0,_y.default)(wy(Oy(`M0 0M1 0M0 1`,e),t)).abs().iterate(e=>{e[0]===`M`&&n.push({x:e[1],y:e[2]})});let[r={x:0,y:0},i={x:1,y:0},a={x:0,y:1}]=n;return[i.x-r.x,a.x-r.x,r.x,i.y-r.y,a.y-r.y,r.y,0,0,1]}function Z2(e,t){return[{type:`SOLID`,color:e.fill===null||e.fill===`currentColor`?nt(t):nt(e.fill),opacity:e.fillOpacity,visible:!0}]}var Q2=24,$2=class{top;bottom;left=1/0;right=-1/0;x=0;y=0;constructor(e,t){this.top=e,this.bottom=t}moveTo(e,t){this.x=e,this.y=t}lineTo(e,t){let{x:n,y:r,top:i,bottom:a}=this;r>=i&&r<=a&&this.include(n),t>=i&&t<=a&&this.include(e);for(let o of[i,a])(r-o)*(t-o)<0&&this.include(n+(o-r)/(t-r)*(e-n));this.x=e,this.y=t}quadTo(e,t,n,r){let{x:i,y:a}=this;this.cubicTo(i+2/3*(e-i),a+2/3*(t-a),n+2/3*(e-n),r+2/3*(t-r),n,r)}cubicTo(e,t,n,r,i,a){let o={x:this.x,y:this.y},s={x:e,y:t},c={x:n,y:r},u={x:i,y:a};for(let e=1;e<=Q2;e++){let t=l(o,s,c,u,e/Q2);this.lineTo(t.x,t.y)}}span(){return this.left<=this.right?[this.left,this.right]:null}include(e){this.left=Math.min(this.left,e),this.right=Math.max(this.right,e)}};function e4(e,t,n,r,i){let a=new $2(r,i),o=0,s=0;for(let r of e){let e=t+(r.x??0),i=n+(r.y??0);r.type===`M`?(a.moveTo(e,i),o=e,s=i):r.type===`L`?a.lineTo(e,i):r.type===`Q`?a.quadTo(t+(r.x1??0),n+(r.y1??0),e,i):r.type===`C`?a.cubicTo(t+(r.x1??0),n+(r.y1??0),t+(r.x2??0),n+(r.y2??0),e,i):r.type===`Z`&&a.lineTo(o,s)}return a.span()}function t4(e,t,n,r){let i=new $2(n,r),a=t.fontSize*(t.scaleX??1),o=t.fontSize*(t.scaleY??1),s=[],c=0,l=0;return ne(e,(e,n)=>{s.length=0;for(let e=0;e<n.length;e+=2)s.push(t.x+n[e]*a,t.y-n[e+1]*o);e===C.CLOSE?i.lineTo(c,l):e===C.MOVE?(i.moveTo(s[0],s[1]),c=s[0],l=s[1]):e===C.LINE?i.lineTo(s[0],s[1]):e===C.QUAD?i.quadTo(s[0],s[1],s[2],s[3]):i.cubicTo(s[0],s[1],s[2],s[3],s[4],s[5])}),i.span()}var n4=[];function r4(e){return n4.push(e),()=>{let t=n4.lastIndexOf(e);t!==-1&&n4.splice(t,1)}}function i4(e){if(e.type===`TEXT`)return n4.at(-1)?.(e)}var a4=new Set([`FRAME`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`,`SECTION`]);function o4(e,t){let n=H.mapPoints(e,[t.minX,t.minY,t.maxX,t.minY,t.maxX,t.maxY,t.minX,t.maxY]),r=[n[0],n[2],n[4],n[6]],i=[n[1],n[3],n[5],n[7]];return{minX:se(r),minY:se(i),maxX:re(r),maxY:re(i)}}function s4(e,t){return{minX:e.minX-t,minY:e.minY-t,maxX:e.maxX+t,maxY:e.maxY+t}}function c4(e,[t,n,r,i]){return{minX:e.minX-i,minY:e.minY-t,maxX:e.maxX+n,maxY:e.maxY+r}}function l4(e){if(e.type===`GROUP`)return!1;let t=e.fills.some(gt)||e.strokes.some(gt);return e.type===`TEXT`?e.text.length>0&&(t||we(e.text)):e.type===`VECTOR`&&!e.vectorNetwork?.vertices.length&&e.fillGeometry.length===0&&e.strokeGeometry.length===0?!1:t||e.fillGeometry.length>0||e.strokeGeometry.length>0}function u4(e){let t=i4(e);if(t!==void 0)return t;let n=Cn(e);return{minX:0,minY:n.minY,maxX:e.width,maxY:n.maxY+B(e)}}function d4(e,t){if(t===`figma`&&!l4(e))return null;let r=u4(e);if(!r)return null;let i=z(e.strokes,e.strokeCap,e.vectorNetwork,e),a=m(e)?c4(r,V(e)):s4(r,i),o=e.strokes.some(e=>e.visible&&e.align!==`INSIDE`),s=n([...e.fillGeometry,...o?e.strokeGeometry:[]]);if(!s)return a;let c={minX:s.x,minY:s.y,maxX:s.x+s.width,maxY:s.y+s.height};return F(a,f4(e,c,i,t))??a}function f4(e,t,n,r){return r===`drawn`&&e.strokeGeometry.length===0?s4(t,n):t}function p4(e,t,n){let r=o4([t[0],t[1],0,t[3],t[4],0,0,0,1],n);return{minX:e.minX+r.minX,minY:e.minY+r.minY,maxX:e.maxX+r.maxX,maxY:e.maxY+r.maxY}}function m4(e,t,n,r){return p4(e,t,{minX:n.x-r,minY:n.y-r,maxX:n.x+r,maxY:n.y+r})}function h4(e,t,n,r){if(r===`drawn`)return _4(e,t,n);let i=t;for(let r of e.effects)if(r.visible){if(r.type===`DROP_SHADOW`){let a=r.radius+le(e,r),o=m4(t,n,r.offset,a);i=F(i,o)??i}else if(r.type===`LAYER_BLUR`||r.type===`FOREGROUND_BLUR`){let e=P(r);i=p4(i,n,{minX:-e,minY:-e,maxX:e,maxY:e})}}let a=g4(e);return a>0?p4(i,n,{minX:-a,minY:-a,maxX:a,maxY:a}):i}function g4(e){let t=0;for(let n of e.effects)n.visible&&n.type===`TEXTURE`&&n.texture?.clipToShape===!1&&(t=Math.max(t,n.radius));return t}function _4(e,t,n){let r=y4(e)+g4(e);return p4(v4(e,t,n),n,{minX:-r,minY:-r,maxX:r,maxY:r})}function v4(e,t,n){let r=t;for(let i of e.effects)if(i.visible&&i.type===`DROP_SHADOW`){let a=ie(i.radius,i.color.a)+le(e,i);r=F(r,m4(t,n,i.offset,a))??r}return r}function y4(e){let t=0;for(let n of e.effects)n.visible&&(n.type===`LAYER_BLUR`||n.type===`FOREGROUND_BLUR`)&&(t=Math.max(t,f(P(n))));return t}function b4(e,t){let n=d4(e,`drawn`);return n&&(t?v4(e,n,H.identity()):n)}function x4(e,t){let n=d4(e,t);return n&&h4(e,n,H.identity(),t)}function S4(e,t){return e.visible&&(t===`drawn`||e.opacity>0)}var C4={minX:0,minY:0,maxX:0,maxY:0};function w4(e,t,n,r){let i=h4(e,C4,n,r);return{minX:t.minX-i.maxX,minY:t.minY-i.maxY,maxX:t.maxX-i.minX,maxY:t.maxY-i.minY}}function T4(e,t){return e&&t?M(e,t):e}function E4(e,t){return t!==`drawn`&&e.effects.some(e=>e.visible)}function D4(e,t){return t===`drawn`||!e.masks||!e.extent?e.masks:M(e.masks,e.extent)}function O4(e,t,n,r,i){let a=k(t.childIds.map(t=>e.getNode(t))),o=e=>H.multiply(n,De(qr(e,i.preview))),s=t=>A4(e,t,o(t),r,i),c=(e,t,n)=>{let r=n;for(let n=e;n<t;n++){let e=a[n];S4(e,i.reach)&&(r=F(r,s(e)))}return r},l=null,u=0;for(let t of ke(a,xe)){l=c(u,t.start,l),u=t.end;let n={masks:null,extent:null};for(let c of a.slice(t.start,t.maskedStart)){let t=s(c);n.masks=F(n.masks,t),n.extent=F(n.extent,E4(c,i.reach)?k4(e,{...c,effects:[]},o(c),r,i):t)}n.extent=c(t.maskedStart,t.end,n.extent),l=F(l,D4(n,i.reach))}return c(u,a.length,l)}function k4(e,t,n,r,i){let{reach:a}=i,o=d4(t,a),s=o&&o4(n,o);if(!(a===`drawn`&&g(t))){let o=g(t)?o4(n,{minX:0,minY:0,maxX:t.width,maxY:t.height}):null,c=r&&t.effects.length>0?w4(t,r,n,a):r,l=o&&c?M(o,c):o??c;(!o||l)&&(s=F(s,O4(e,t,n,l,i)))}return T4(M4(t,s&&h4(t,s,n,a),n,a),r)}function A4(e,t,n,r,i){return i.measured&&i.reach===`drawn`&&!r?j4(e,t,n,i.measured,i):k4(e,t,n,r,i)}function j4(e,t,n,r,i){let a=r.get(t);return a===void 0&&(a=k4(e,t,H.identity(),null,i),r.set(t,a)),a&&o4(n,a)}function M4(e,t,n,r){if(r===`drawn`||!a4.has(e.type))return t;let i=o4(n,{minX:0,minY:0,maxX:e.width,maxY:e.height});return F(t,i)}function N4(e,t,n,r){return k4(e,t,n,null,r)}function P4(e,t){let n;for(let r=t;;){if(!S4(r,`figma`))return null;let t=r.parentId?e.getNode(r.parentId):void 0;if(!t)return n;if(g(t)){let r=o4(Je(t,e),{minX:0,minY:0,maxX:t.width,maxY:t.height});if(n=n?M(n,r):r,!n)return null}r=t}}function F4(e,t){let n=P4(e,t);if(n===null)return null;let r=k4(e,t,Je(t,e),n??null,{reach:`figma`});return r&&r.maxX>r.minX&&r.maxY>r.minY?r:null}var I4=Object.freeze({left:0,top:0,width:16,height:16}),L4=Object.freeze({rotate:0,vFlip:!1,hFlip:!1}),R4=Object.freeze({...I4,...L4}),z4=Object.freeze({...R4,body:``,hidden:!1}),B4=Object.freeze({width:null,height:null}),V4=Object.freeze({...B4,...L4});function H4(e,t){let n={};!e.hFlip!=!t.hFlip&&(n.hFlip=!0),!e.vFlip!=!t.vFlip&&(n.vFlip=!0);let r=((e.rotate||0)+(t.rotate||0))%4;return r&&(n.rotate=r),n}function U4(e,t){let n=H4(e,t);for(let r in z4)r in L4?r in e&&!(r in n)&&(n[r]=L4[r]):r in t?n[r]=t[r]:r in e&&(n[r]=e[r]);return n}function W4(e,t){let n=e.icons,r=e.aliases||Object.create(null),i=Object.create(null);function a(e){if(n[e])return i[e]=[];if(!(e in i)){i[e]=null;let t=r[e]&&r[e].parent,n=t&&a(t);n&&(i[e]=[t].concat(n))}return i[e]}return(t||Object.keys(n).concat(Object.keys(r))).forEach(a),i}function G4(e,t,n){let r=e.icons,i=e.aliases||Object.create(null),a={};function o(e){a=U4(r[e]||i[e],a)}return o(t),n.forEach(o),U4(e,a)}function K4(e,t){if(e.icons[t])return G4(e,t,[]);let n=W4(e,[t])[t];return n?G4(e,t,n):null}var q4=/(-?[0-9.]*[0-9]+[0-9.]*)/g,J4=/^-?[0-9.]*[0-9]+[0-9.]*$/g;function Y4(e,t,n){if(t===1)return e;if(n||=100,typeof e==`number`)return Math.ceil(e*t*n)/n;if(typeof e!=`string`)return e;let r=e.split(q4);if(r===null||!r.length)return e;let i=[],a=r.shift(),o=J4.test(a);for(;;){if(o){let e=parseFloat(a);isNaN(e)?i.push(a):i.push(Math.ceil(e*t*n)/n)}else i.push(a);if(a=r.shift(),a===void 0)return i.join(``);o=!o}}function X4(e,t=`defs`){let n=``,r=e.indexOf(`<`+t);for(;r>=0;){let i=e.indexOf(`>`,r),a=e.indexOf(`</`+t);if(i===-1||a===-1)break;let o=e.indexOf(`>`,a);if(o===-1)break;n+=e.slice(i+1,a).trim(),e=e.slice(0,r).trim()+e.slice(o+1)}return{defs:n,content:e}}function Z4(e,t){return e?`<defs>`+e+`</defs>`+t:t}function Q4(e,t,n){let r=X4(e);return Z4(r.defs,t+r.content+n)}var $4=e=>e===`unset`||e===`undefined`||e===`none`;function e3(e,t){let n={...R4,...e},r={...V4,...t},i={left:n.left,top:n.top,width:n.width,height:n.height},a=n.body;[n,r].forEach(e=>{let t=[],n=e.hFlip,r=e.vFlip,o=e.rotate;n?r?o+=2:(t.push(`translate(`+(i.width+i.left).toString()+` `+(0-i.top).toString()+`)`),t.push(`scale(-1 1)`),i.top=i.left=0):r&&(t.push(`translate(`+(0-i.left).toString()+` `+(i.height+i.top).toString()+`)`),t.push(`scale(1 -1)`),i.top=i.left=0);let s;switch(o<0&&(o-=Math.floor(o/4)*4),o%=4,o){case 1:s=i.height/2+i.top,t.unshift(`rotate(90 `+s.toString()+` `+s.toString()+`)`);break;case 2:t.unshift(`rotate(180 `+(i.width/2+i.left).toString()+` `+(i.height/2+i.top).toString()+`)`);break;case 3:s=i.width/2+i.left,t.unshift(`rotate(-90 `+s.toString()+` `+s.toString()+`)`)}o%2==1&&(i.left!==i.top&&(s=i.left,i.left=i.top,i.top=s),i.width!==i.height&&(s=i.width,i.width=i.height,i.height=s)),t.length&&(a=Q4(a,`<g transform="`+t.join(` `)+`">`,`</g>`))});let o=r.width,s=r.height,c=i.width,l=i.height,u,d;o===null?(d=s===null?`1em`:s===`auto`?l:s,u=Y4(d,c/l)):(u=o===`auto`?c:o,d=s===null?Y4(u,l/c):s===`auto`?l:s);let f={},p=(e,t)=>{$4(t)||(f[e]=t.toString())};p(`width`,u),p(`height`,d);let m=[i.left,i.top,c,l];return f.viewBox=m.join(` `),{attributes:f,viewBox:m,body:a}}function t3(e,t){let n=e.indexOf(`xlink:`)===-1?``:` xmlns:xlink="http://www.w3.org/1999/xlink"`;for(let e in t)n+=` `+e+`="`+t[e]+`"`;return`<svg xmlns="http://www.w3.org/2000/svg"`+n+`>`+e+`</svg>`}function n3(e,t,n,r={}){let i=xy(t,n,r);return K2({...e,texts:[]},i).paths.filter(E2).map(({vectorNetwork:e,fills:t,strokes:n,tint:r})=>({vectorNetwork:e,fills:t,strokes:n,tint:r}))}function r3(e,t=1){return{vectorNetwork:e,fills:[{type:`SOLID`,color:ue,opacity:t,visible:!0}],strokes:[],tint:[`fill`]}}function i3(e,t,n,r){let i=e3(e),[a,o,s,c]=i.viewBox;return{prefix:t,name:n,width:r,height:r,paths:n3(T2(i.body),{x:a,y:o,width:s,height:c},{width:r,height:r})}}var a3=q({name:W(),total:K(),category:G(W()),license:G(q({title:W()})),palette:G(Zt()),hidden:G(Zt())}),o3=U(W(),rn(),zt(W(),a3)),s3=U(W(),rn(),q({uncategorized:G(tn(W())),categories:G(zt(W(),tn(W()))),hidden:G(tn(W()))})),c3={left:G(K()),top:G(K()),width:G(K()),height:G(K()),rotate:G(K()),hFlip:G(Zt()),vFlip:G(Zt())},l3=U(W(),rn(),q({prefix:W(),left:G(K()),top:G(K()),width:G(K()),height:G(K()),icons:zt(W(),q({body:W(),...c3})),aliases:G(zt(W(),q({parent:W(),...c3})))})),u3=/"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/,d3=/"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/,f3=/^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;function p3(e,t){if(e===`__proto__`||e===`constructor`&&t&&typeof t==`object`&&`prototype`in t)m3(e);else return t}function m3(e){console.warn(`[destr] Dropping "${e}" key to prevent prototype pollution.`)}function h3(e,t={}){if(typeof e!=`string`)return e;if(e[0]===`"`&&e[e.length-1]===`"`&&e.indexOf(`\\`)===-1)return e.slice(1,-1);let n=e.trim();if(n.length<=9)switch(n.toLowerCase()){case`true`:return!0;case`false`:return!1;case`undefined`:return;case`null`:return null;case`nan`:return NaN;case`infinity`:return 1/0;case`-infinity`:return-1/0}if(!f3.test(e)){if(t.strict)throw SyntaxError(`[destr] Invalid JSON`);return e}try{if(u3.test(e)||d3.test(e)){if(t.strict)throw Error(`[destr] Possible prototype pollution`);return JSON.parse(e,p3)}return JSON.parse(e)}catch(n){if(t.strict)throw n;return e}}var g3=class extends Error{constructor(e,t){super(e,t),this.name=`FetchError`,t?.cause&&!this.cause&&(this.cause=t.cause)}};function _3(e){let t=e.error?.message||e.error?.toString()||``,n=e.request?.method||e.options?.method||`GET`,r=e.request?.url||String(e.request)||`/`,i=new g3(`[${n}] ${JSON.stringify(r)}: ${e.response?`${e.response.status} ${e.response.statusText}`:`<no response>`}${t?` ${t}`:``}`,e.error?{cause:e.error}:void 0);for(let t of[`request`,`options`,`response`])Object.defineProperty(i,t,{get(){return e[t]}});for(let[t,n]of[[`data`,`_data`],[`status`,`status`],[`statusCode`,`status`],[`statusText`,`statusText`],[`statusMessage`,`statusText`]])Object.defineProperty(i,t,{get(){return e.response&&e.response[n]}});return i}var v3=new Set(Object.freeze([`PATCH`,`POST`,`PUT`,`DELETE`]));function y3(e=`GET`){return v3.has(e.toUpperCase())}function b3(e){if(e===void 0)return!1;let t=typeof e;return t===`string`||t===`number`||t===`boolean`||t===null?!0:t===`object`?Array.isArray(e)?!0:e.buffer||e instanceof FormData||e instanceof URLSearchParams?!1:e.constructor&&e.constructor.name===`Object`||typeof e.toJSON==`function`:!1}var x3=new Set([`image/svg`,`application/xml`,`application/xhtml`,`application/html`]),S3=/^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;function C3(e=``){if(!e)return`json`;let t=e.split(`;`).shift()||``;return S3.test(t)?`json`:t===`text/event-stream`?`stream`:x3.has(t)||t.startsWith(`text/`)?`text`:`blob`}function w3(e,t,n,r){let i=T3(t?.headers??e?.headers,n?.headers,r),a;return(n?.query||n?.params||t?.params||t?.query)&&(a={...n?.params,...n?.query,...t?.params,...t?.query}),{...n,...t,query:a,params:a,headers:i}}function T3(e,t,n){if(!t)return new n(e);let r=new n(t);if(e)for(let[t,i]of Symbol.iterator in e||Array.isArray(e)?e:new n(e))r.set(t,i);return r}async function E3(e,t){if(t){if(Array.isArray(t))for(let n of t)await n(e);else await t(e)}}var D3=new Set([408,409,425,429,500,502,503,504]),O3=new Set([101,204,205,304]);function k3(e={}){let{fetch:t=globalThis.fetch,Headers:n=globalThis.Headers,AbortController:r=globalThis.AbortController}=e;async function i(e){let t=e.error&&e.error.name===`AbortError`&&!e.options.timeout||!1;if(e.options.retry!==!1&&!t){let t;t=typeof e.options.retry==`number`?e.options.retry:+!y3(e.options.method);let n=e.response&&e.response.status||500;if(t>0&&(Array.isArray(e.options.retryStatusCodes)?e.options.retryStatusCodes.includes(n):D3.has(n))){let n=typeof e.options.retryDelay==`function`?e.options.retryDelay(e):e.options.retryDelay||0;return n>0&&await new Promise(e=>setTimeout(e,n)),a(e.request,{...e.options,retry:t-1})}}let n=_3(e);throw Error.captureStackTrace&&Error.captureStackTrace(n,a),n}let a=async function(a,o={}){let s={request:a,options:w3(a,o,e.defaults,n),response:void 0,error:void 0};if(s.options.method&&(s.options.method=s.options.method.toUpperCase()),s.options.onRequest&&(await E3(s,s.options.onRequest),s.options.headers instanceof n||(s.options.headers=new n(s.options.headers||{}))),typeof s.request==`string`&&(s.options.baseURL&&(s.request=ut(s.request,s.options.baseURL)),s.options.query&&(s.request=At(s.request,s.options.query),delete s.options.query),`query`in s.options&&delete s.options.query,`params`in s.options&&delete s.options.params),s.options.body&&y3(s.options.method)){if(b3(s.options.body)){let e=s.options.headers.get(`content-type`);typeof s.options.body!=`string`&&(s.options.body=e===`application/x-www-form-urlencoded`?new URLSearchParams(s.options.body).toString():JSON.stringify(s.options.body)),e||s.options.headers.set(`content-type`,`application/json`),s.options.headers.has(`accept`)||s.options.headers.set(`accept`,`application/json`)}else(`pipeTo`in s.options.body&&typeof s.options.body.pipeTo==`function`||typeof s.options.body.pipe==`function`)&&(`duplex`in s.options||(s.options.duplex=`half`))}let c;if(!s.options.signal&&s.options.timeout){let e=new r;c=setTimeout(()=>{let t=Error(`[TimeoutError]: The operation was aborted due to timeout`);t.name=`TimeoutError`,t.code=23,e.abort(t)},s.options.timeout),s.options.signal=e.signal}try{s.response=await t(s.request,s.options)}catch(e){return s.error=e,s.options.onRequestError&&await E3(s,s.options.onRequestError),await i(s)}finally{c&&clearTimeout(c)}if((s.response.body||s.response._bodyInit)&&!O3.has(s.response.status)&&s.options.method!==`HEAD`){let e=(s.options.parseResponse?`json`:s.options.responseType)||C3(s.response.headers.get(`content-type`)||``);switch(e){case`json`:{let e=await s.response.text(),t=s.options.parseResponse||h3;s.response._data=t(e);break}case`stream`:s.response._data=s.response.body||s.response._bodyInit;break;default:s.response._data=await s.response[e]()}}return s.options.onResponse&&await E3(s,s.options.onResponse),!s.options.ignoreResponseError&&s.response.status>=400&&s.response.status<600?(s.options.onResponseError&&await E3(s,s.options.onResponseError),await i(s)):s.response},o=async function(e,t){return(await a(e,t))._data};return o.raw=a,o.native=(...e)=>t(...e),o.create=(t={},n={})=>k3({...e,...n,defaults:{...e.defaults,...n.defaults,...t}}),o}var A3=`https://api.iconify.design`,j3=p.request;function M3(e=globalThis.fetch,t=A3){let n=k3({fetch:e}).create({baseURL:t,retry:0,timeout:j3});async function r(e,t){let r=await n.raw(e,{ignoreResponseError:!0,responseType:`text`,query:t});if(!r.ok)throw Error(`Iconify API error: ${r.status} for ${e}`);return r._data??``}return{async fetchCollection(e,t){let n=Pt(l3,await r(`/${e}.json`,{icons:t.join(`,`)}));if(!n.success)throw Error(`Iconify API returned unexpected icons for "${e}"`);return n.output},async collections(){let e=Pt(o3,await r(`/collections`));if(!e.success)throw Error(`Iconify API returned an unexpected set list`);return Object.entries(e.output).filter(([,e])=>!e.hidden).map(([e,t])=>({prefix:e,name:t.name,total:t.total,category:t.category??null,license:t.license?.title??null,multicolor:t.palette===!0}))},async collectionIcons(e){let t=Pt(s3,await r(`/collection`,{prefix:e}));if(!t.success)throw Error(`Iconify API returned an unexpected list for "${e}"`);let{uncategorized:n=[],categories:i={}}=t.output;return ee([...n,...Object.values(i).flat()]).map(t=>`${e}:${t}`)},async search(e,t){let r=await n.raw(`/search`,{ignoreResponseError:!0,query:{query:e,limit:t?.limit,prefix:t?.prefix}});if(!r.ok)throw Error(`Iconify search error: ${r.status}`);let i=r._data,a=t?.limit??5;return{icons:i?.icons.slice(0,a)??[],total:i?.total??0,collections:i?.collections??{}}}}}function N3(e){let t=e.indexOf(`:`);return t<=0||t===e.length-1?null:{prefix:e.slice(0,t),iconName:e.slice(t+1)}}var P3=100;function F3(e=M3()){let t=new Map,n=new Map,r=null,i=new Map;function a(e,t){return e.catch(t),e}let o=new Set,s=new Map;async function c(n,r){let i=await e.fetchCollection(n,r);for(let e of r){let r=K4(i,e),a=`${n}:${e}`;r?t.set(a,r):o.add(a)}}function l(e){let n=new Set,r=new Map;for(let i of e){if(t.has(i)||o.has(i))continue;let e=s.get(i);if(e){n.add(e);continue}let a=N3(i);if(!a)throw Error(`Invalid icon name "${i}". Use prefix:name format (e.g. lucide:heart, mdi:home)`);r.set(a.prefix,[...r.get(a.prefix)??[],a.iconName])}for(let[e,t]of r)for(let r of sn(t,P3)){let t=c(e,r),i=r.map(t=>`${e}:${t}`);for(let e of i)s.set(e,t);let a=()=>{for(let e of i)s.get(e)===t&&s.delete(e)};t.then(a,a),n.add(t)}return[...n]}return{search:(t,n)=>e.search(t,n),async icons(e,r){await Promise.all(l(e));let i=new Map;for(let a of e){let e=t.get(a),o=N3(a);if(!e||!o)continue;let s=`${a}@${r}`,c=n.get(s)??i3(e,o.prefix,o.iconName,r);n.set(s,c),i.set(a,c)}return i},collections(){return r??=a(e.collections(),()=>{r=null}),r},browse(t){let n=i.get(t);if(n)return n;let r=a(e.collectionIcons(t),()=>i.delete(t));return i.set(t,r),r},async previews(e){let n=(await Promise.allSettled(l(e))).find(e=>e.status===`rejected`),r=new Map;for(let n of e){let e=t.get(n);if(!e)continue;let{attributes:i,body:a}=e3(e);r.set(n,t3(a,i))}if(n&&r.size===0)throw n.reason;return r}}}function I3(e,t,n){let r=e.getNode(t);if(!r)return;let i=(r.width-n)/2,a=(r.height-n)/2;if(i!==0||a!==0)for(let n of e.getChildren(t))e.updateNode(n.id,{x:n.x+i,y:n.y+a})}function L3(e){return Gn(e.pluginData,Br.icon)??null}function R3(e,t){return Yn(e.pluginData,Br.icon,t??void 0)}function z3(e){return e.options===void 0}function B3(e){return e.slice(e.indexOf(`:`)+1)}function V3(e,t){return e===B3(t)||e===`Icon / ${t}`}function H3(e){return Gn(e.pluginData,Br.iconTint)??[]}function U3(e,t){return Yn(e.pluginData,Br.iconTint,t.length>0?[...t]:void 0)}var W3=1e3,G3=e=>Math.round(e*W3)/W3;function K3(e){if(!e)return null;let t=Math.fround,n=e.vertices.map(e=>t(e.x)),r=e.vertices.map(e=>t(e.y)),i=se(n),a=se(r),o=1/(re(n)-i||1),s=1/(re(r)-a||1);return{vertices:e.vertices.map(e=>[G3((t(e.x)-i)*o),G3((t(e.y)-a)*s),e.strokeCap??null,e.strokeJoin??null]),segments:e.segments.map(e=>[e.start,e.end,G3(t(e.tangentStart.x)*o),G3(t(e.tangentStart.y)*s),G3(t(e.tangentEnd.x)*o),G3(t(e.tangentEnd.y)*s)]),regions:e.regions}}var q3={blendMode:`NORMAL`};function J3(e){if(typeof e==`number`)return G3(Math.fround(e));if(Array.isArray(e))return e.map(J3);if(typeof e!=`object`||!e)return e;let t=Object.entries(e).filter(([e,t])=>t!==void 0&&q3[e]!==t&&!(Array.isArray(t)&&t.length===0)).sort(([e],[t])=>e.localeCompare(t));return Object.fromEntries(t.map(([e,t])=>[e,J3(t)]))}function Y3(e,t){let{color:n,...r}=`weight`in e?d(e,[`weight`]):e;return J3(t?r:{...r,color:n})}function X3(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(16).padStart(8,`0`)}function Z3(e,t){let n=e.getChildren(t.id).map(e=>{let t=H3(e);return{type:e.type,shape:K3(e.vectorNetwork),fills:e.fills.map(e=>Y3(e,t.includes(`fill`))),strokes:e.strokes.map(e=>Y3(e,t.includes(`stroke`))),ends:[e.strokeCap,e.strokeJoin],rotation:G3(e.rotation),opacity:G3(e.opacity),visible:e.visible}});return X3(JSON.stringify(n))}function Q3(e,t){let n=L3(t)?.glyph;return n!==void 0&&Z3(e,t)!==n}function $3(e,t,n,r){let i=e=>n.tint.includes(e),a=j2(e,t,n.vectorNetwork,{name:`path`,horizontalConstraint:`SCALE`,verticalConstraint:`SCALE`,...M2({fills:i(`fill`)?n.fills.map(e=>({...e,color:r})):n.fills,strokes:i(`stroke`)?n.strokes.map(e=>({...e,color:r})):n.strokes})});a&&n.tint.length>0&&e.updateNode(a.id,{pluginData:U3(a,n.tint)})}function e6(e,t,n,{size:r,color:i,overrides:a,identity:o=!0}){let s=`${n.prefix}:${n.name}`,c=e.createNode(`FRAME`,t,{name:o?B3(s):n.name,width:r,height:r,fills:[],...a});for(let t of n.paths)$3(e,c.id,t,i);return o&&r6(e,c.id,s,n.options),e.getNode(c.id)??c}function t6(e,t){let n=t/Math.max(e.width,e.height);return n===1?e.paths:e.paths.map(e=>({...e,vectorNetwork:it(H.scaled(n,n),e.vectorNetwork),strokes:e.strokes.map(e=>({...e,weight:e.weight*n}))}))}function n6(e,t,n,r,i,{identity:a=!0}={}){for(let a of t6(n,r))$3(e,t,a,i);a&&r6(e,t,`${n.prefix}:${n.name}`,n.options)}function r6(e,t,n,r){let i=e.getNode(t);if(!i)return;let a=Z3(e,i),o=r?{name:n,glyph:a,options:r}:{name:n,glyph:a};e.updateNode(t,{pluginData:R3(i,o)})}function i6(e,t){let n=e.getNode(t);if(n&&L3(n)){e.updateNode(t,{pluginData:R3(n,null)});for(let n of e.getChildren(t))H3(n).length>0&&e.updateNode(n.id,{pluginData:U3(n,[])})}}function a6(e,t){for(let n of e.getChildren(t.id)){let e=H3(n);if(e.includes(`fill`)&&n.fills[0])return n.fills[0].color;if(e.includes(`stroke`)&&n.strokes[0])return n.strokes[0].color}return null}function o6(e,t,n){for(let r of e.getChildren(t)){let t=H3(r);t.includes(`fill`)&&e.updateNode(r.id,{fills:r.fills.map(e=>({...e,color:n}))}),t.includes(`stroke`)&&e.updateNode(r.id,{strokes:r.strokes.map(e=>({...e,color:n}))})}}function s6(e,t,n){let r=e.getNode(t);if(!r||!L3(r))return;let i=a6(e,r)??ue;for(let n of e.getChildren(t))e.deleteNode(n.id);let a=`${n.prefix}:${n.name}`,o=L3(r);e.updateNode(t,{name:o&&V3(r.name,o.name)?B3(a):r.name});let s=Math.min(r.width,r.height);for(let r of t6(n,s))$3(e,t,r,i);I3(e,t,s),r6(e,t,a,n.options)}var c6={start:`LEFT`,middle:`CENTER`,end:`RIGHT`},l6={start:0,middle:.5,end:1};function u6(e,t){return{fontFamily:e.fontFamily??`Inter`,fontSize:e.fontSize*t,fontWeight:e.fontWeight,italic:e.italic,letterSpacing:_(e.letterSpacing*t),textDecoration:e.textDecoration,fills:e.fills}}function d6(e,t){let n=u6(e[0],t),r=[],i=0;for(let a of e){let e=u6(a,t),o=Object.fromEntries(Object.entries(e).filter(([e,t])=>!S(t,n[e])));Object.keys(o).length>0&&r.push({start:i,length:a.text.length,style:o}),i+=a.text.length}return r}function f6(e,t,n,r,i){let a=Math.hypot(r[0],r[3])||1,o=n.runs.map(e=>e.text).join(``),s=e.createNode(`TEXT`,t,{name:o,...i,...u6(n.runs[0],a),text:o,styleRuns:d6(n.runs,a),textAlignHorizontal:c6[n.anchor],textAutoResize:`WIDTH_AND_HEIGHT`,lineHeight:null,width:0}),c=Ne(s),l=c.width/a*l6[n.anchor],u=H.multiply(r,H.translated(n.x-l,n.y-n.runs[0].fontSize),H.scaled(1/a,1/a)),d={...s,width:c.width,height:c.height},f=Me(d,u,H.identity());return e.updateNode(s.id,{width:c.width,height:c.height,...f}),s}function p6(e,t,n,r,i){if(n.pieces.length===1){f6(e,t,n.pieces[0],n.matrix,{...r.name?{name:r.name}:{},opacity:r.opacity,visible:r.visible});return}let a=i(t,{name:r.name??`Group`,opacity:r.opacity,visible:r.visible});for(let t of n.pieces)f6(e,a,t,n.matrix,{})}function m6(e){let t=new Map;for(let n of e.texts.flatMap(e=>e.pieces.flatMap(e=>e.runs))){let e=n.fontFamily??`Inter`,r=v(n.fontWeight,n.italic),i=`${e}\u0000${r}`,a=t.get(i)??{family:e,style:r,characters:``};t.set(i,{...a,characters:a.characters+n.text})}return[...t.values()]}function h6(e,t={}){if(!cy(e))return null;let n=L2(e,{width:0,height:0}).width>0,{width:r,height:i}=L2(e),a=q2(e,{width:r,height:i},{defaultColor:t.defaultColor,preserveAspectRatio:!0})??{paths:[],texts:[],contentBounds:{x:0,y:0,width:0,height:0}};return{width:r,height:i,name:R2(e),sized:n,...a}}function g6(e,t,n){return e.createNode(`GROUP`,t,{x:0,y:0,...n}).id}function _6(e,t,n,r){let i=g6(e,t,{name:`Clip path group`}),a=g6(e,i,{name:n.id,isMask:!0,maskType:`VECTOR`,visible:n.visible});for(let t of n.shapes)j2(e,a,t.network,{name:`Vector`,visible:t.visible,fills:[{type:`SOLID`,color:L,opacity:1,visible:!0}]});return r.add(a),i}function v6(e,t){let n=t.clip===null?null:e?.[t.clip];return n&&n.shapes.length>0?n:null}function y6(e,t,n){let r=t=>({elements:t.elements,clips:t.clips,create:(r,i)=>{j2(e,r,t.vectorNetwork,{name:i.name??`Vector`,opacity:i.opacity,visible:i.visible,...M2(t)})&&n.add(r)}}),i=t=>({elements:t.elements,clips:t.clips,create:(r,i)=>{p6(e,r,t,i,(t,r)=>{let i=g6(e,t,r);return n.add(i),i}),n.add(r)}}),a=_e(t.texts,e=>e.pathIndex),o=e=>(a[e]??[]).map(i);return[...t.paths.flatMap((e,t)=>[...o(t),r(e)]),...o(t.paths.length)]}function b6(e,t,n){let r=[],i=new Set;for(let a of y6(e,n,i)){let n=a.elements.slice(0,-1),o=a.elements.at(-1);if(!o)continue;let s=0;for(;s<r.length&&s<n.length&&r[s].key===n[s].key;)s++;r.length=s;let c=r.at(-1)?.parentId??t;for(let t of n.slice(s)){let n=v6(a.clips,t);n&&(c=_6(e,c,n,i)),c=g6(e,c,{name:t.name??`Group`,opacity:t.opacity,visible:t.visible}),r.push({key:t.key,parentId:c})}let l=v6(a.clips,o);a.create(l?_6(e,c,l,i):c,o)}$e(e,[...i])}function x6(e,t,n,r={}){let i={x:r.x??0,y:r.y??0},a=n.sized?e.createNode(`FRAME`,t,{name:r.name??n.name??`Frame`,...i,width:n.width,height:n.height,fills:[{type:`SOLID`,color:j,opacity:1,visible:!0}],clipsContent:!0}):e.createNode(`GROUP`,t,{name:r.name??n.name??`Group`,...i});try{b6(e,a.id,n);let t=e.getNode(a.id);return t&&(r.keepEmpty||e.getChildren(a.id).length>0)?t:(t&&e.deleteNode(a.id),null)}catch(t){throw e.deleteNode(a.id),t}}function S6(e,t,n,r={}){let i=h6(n,r);return i?x6(e,t,i,r):null}function C6(e){return e===34?`&quot;`:e===38?`&amp;`:e===39?`&apos;`:e===60?`&lt;`:e===62?`&gt;`:`&nbsp;`}function w6(e,t){if(e.lastIndex=0,!e.test(t))return t;let n=``,r=0;do{let i=e.lastIndex-1;r!==i&&(n+=t.substring(r,i));let a=t.charCodeAt(i);n+=C6(a),r=i+1}while(e.test(t));return n+t.substring(r)}var T6=/["&'<>]/g;function E6(e){return w6(T6,e)}var D6=/["&\u{A0}]/gu;function O6(e){return w6(D6,e)}var k6=/[&<>\u{A0}]/gu;function A6(e){return w6(k6,e)}export{yv as $,Si as $n,un as $r,cp as $t,e4 as A,ss as An,Gr as Ar,U_ as At,Ry as B,es as Bn,Kn as Br,Dm as Bt,F4 as C,qs as Cn,Xr as Cr,wl as Ct,o4 as D,Ds as Dn,Vr as Dr,km as Dt,x4 as E,Ts as En,Yr as Er,Ou as Et,N2 as F,os as Fn,gr as Fr,mu as Ft,Bv as G,Ka as Gn,jn as Gr,v_ as Gt,cy as H,is as Hn,Xn as Hr,eh as Ht,O2 as I,Ko as In,dr as Ir,mf as It,Rv as J,Ya as Jn,yn as Jr,Ol as Jt,Gv as K,Ma as Kn,Cn as Kr,__ as Kt,T2 as L,us as Ln,ur as Lr,x_ as Lt,z2 as M,_o as Mn,Sr as Mr,Tm as Mt,L2 as N,so as Nn,Cr as Nr,Kl as Nt,N4 as O,Os as On,Ur as Or,kl as Ot,F2 as P,as as Pn,Or as Pr,Ff as Pt,Lv as Q,Ci as Qn,dn as Qr,Ul as Qt,o2 as R,ds as Rn,Bn as Rr,Ku as Rt,r3 as S,D_ as Sn,ai as Sr,ph as St,b4 as T,Is as Tn,qr as Tr,Fu as Tt,ry as U,Ja as Un,Yn as Ur,xf as Ut,vy as V,ts as Vn,Gn as Vr,S_ as Vt,Hv as W,qa as Wn,Jn as Wr,fl as Wt,Fv as X,Fi as Xn,xn as Xr,of as Xt,Pv as Y,Ii as Yn,bn as Yr,zc as Yt,Iv as Z,Mi as Zn,pn as Zr,Hl as Zt,L3 as _,Fl as _n,si as _r,Gl as _t,x6 as a,tu as an,pi as ar,xv as at,N3 as b,yl as bn,Zr as br,oh as bt,i6 as c,nm as cn,hi as cr,bv as ct,o6 as d,vm as dn,li as dr,mv as dt,ln as ei,Fm as en,wi as er,_v as et,s6 as f,h_ as fn,ui as fr,av as ft,V3 as g,Y_ as gn,ri as gr,a1 as gt,z3 as h,Em as hn,oi as hr,dv as ht,S6 as i,j_ as in,Ai as ir,Dv as it,t4 as j,mo as jn,Br as jr,ku as jt,r4 as k,$a as kn,Kr as kr,ul as kt,n6 as l,Wl as ln,ci as lr,Cv as lt,B3 as m,wm as mn,ni as mr,hv as mt,A6 as n,P_ as nn,xi as nr,Ov as nt,h6 as o,V_ as on,mi as or,kv as ot,Q3 as p,Cm as pn,Qr as pr,ev as pt,zv as q,Na as qn,Sn as qr,J_ as qt,E6 as r,M_ as rn,ji as rr,wv as rt,m6 as s,A_ as sn,fi as sr,Ev as st,O6 as t,cn as ti,sl as tn,yi as tr,Av as tt,e6 as u,bc as un,J as ur,Tv as ut,H3 as v,Dl as vn,$r as vr,Jg as vt,y4 as w,Js as wn,Jr as wr,ju as wt,n3 as x,hl as xn,ei as xr,Eu as xt,F3 as y,H_ as yn,ti as yr,uh as yt,c2 as z,ls as zn,Un as zr,lm as zt};