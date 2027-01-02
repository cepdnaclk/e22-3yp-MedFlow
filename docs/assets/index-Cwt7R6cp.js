(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var lg={exports:{}},Gc={},cg={exports:{}},ct={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Po=Symbol.for("react.element"),z_=Symbol.for("react.portal"),H_=Symbol.for("react.fragment"),G_=Symbol.for("react.strict_mode"),V_=Symbol.for("react.profiler"),W_=Symbol.for("react.provider"),j_=Symbol.for("react.context"),X_=Symbol.for("react.forward_ref"),Y_=Symbol.for("react.suspense"),q_=Symbol.for("react.memo"),$_=Symbol.for("react.lazy"),Rp=Symbol.iterator;function K_(t){return t===null||typeof t!="object"?null:(t=Rp&&t[Rp]||t["@@iterator"],typeof t=="function"?t:null)}var ug={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},dg=Object.assign,hg={};function fa(t,e,n){this.props=t,this.context=e,this.refs=hg,this.updater=n||ug}fa.prototype.isReactComponent={};fa.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};fa.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function fg(){}fg.prototype=fa.prototype;function rf(t,e,n){this.props=t,this.context=e,this.refs=hg,this.updater=n||ug}var sf=rf.prototype=new fg;sf.constructor=rf;dg(sf,fa.prototype);sf.isPureReactComponent=!0;var Cp=Array.isArray,pg=Object.prototype.hasOwnProperty,af={current:null},mg={key:!0,ref:!0,__self:!0,__source:!0};function gg(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)pg.call(e,i)&&!mg.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Po,type:t,key:s,ref:a,props:r,_owner:af.current}}function Z_(t,e){return{$$typeof:Po,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function of(t){return typeof t=="object"&&t!==null&&t.$$typeof===Po}function J_(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Np=/\/+/g;function lu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?J_(""+t.key):e.toString(36)}function kl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Po:case z_:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+lu(a,0):i,Cp(r)?(n="",t!=null&&(n=t.replace(Np,"$&/")+"/"),kl(r,e,n,"",function(c){return c})):r!=null&&(of(r)&&(r=Z_(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Np,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Cp(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+lu(s,o);a+=kl(s,e,n,l,r)}else if(l=K_(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+lu(s,o++),a+=kl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Vo(t,e,n){if(t==null)return t;var i=[],r=0;return kl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Q_(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var yn={current:null},Ol={transition:null},ey={ReactCurrentDispatcher:yn,ReactCurrentBatchConfig:Ol,ReactCurrentOwner:af};function xg(){throw Error("act(...) is not supported in production builds of React.")}ct.Children={map:Vo,forEach:function(t,e,n){Vo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Vo(t,function(){e++}),e},toArray:function(t){return Vo(t,function(e){return e})||[]},only:function(t){if(!of(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ct.Component=fa;ct.Fragment=H_;ct.Profiler=V_;ct.PureComponent=rf;ct.StrictMode=G_;ct.Suspense=Y_;ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ey;ct.act=xg;ct.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=dg({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=af.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)pg.call(e,l)&&!mg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:Po,type:t.type,key:r,ref:s,props:i,_owner:a}};ct.createContext=function(t){return t={$$typeof:j_,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:W_,_context:t},t.Consumer=t};ct.createElement=gg;ct.createFactory=function(t){var e=gg.bind(null,t);return e.type=t,e};ct.createRef=function(){return{current:null}};ct.forwardRef=function(t){return{$$typeof:X_,render:t}};ct.isValidElement=of;ct.lazy=function(t){return{$$typeof:$_,_payload:{_status:-1,_result:t},_init:Q_}};ct.memo=function(t,e){return{$$typeof:q_,type:t,compare:e===void 0?null:e}};ct.startTransition=function(t){var e=Ol.transition;Ol.transition={};try{t()}finally{Ol.transition=e}};ct.unstable_act=xg;ct.useCallback=function(t,e){return yn.current.useCallback(t,e)};ct.useContext=function(t){return yn.current.useContext(t)};ct.useDebugValue=function(){};ct.useDeferredValue=function(t){return yn.current.useDeferredValue(t)};ct.useEffect=function(t,e){return yn.current.useEffect(t,e)};ct.useId=function(){return yn.current.useId()};ct.useImperativeHandle=function(t,e,n){return yn.current.useImperativeHandle(t,e,n)};ct.useInsertionEffect=function(t,e){return yn.current.useInsertionEffect(t,e)};ct.useLayoutEffect=function(t,e){return yn.current.useLayoutEffect(t,e)};ct.useMemo=function(t,e){return yn.current.useMemo(t,e)};ct.useReducer=function(t,e,n){return yn.current.useReducer(t,e,n)};ct.useRef=function(t){return yn.current.useRef(t)};ct.useState=function(t){return yn.current.useState(t)};ct.useSyncExternalStore=function(t,e,n){return yn.current.useSyncExternalStore(t,e,n)};ct.useTransition=function(){return yn.current.useTransition()};ct.version="18.3.1";cg.exports=ct;var ke=cg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ty=ke,ny=Symbol.for("react.element"),iy=Symbol.for("react.fragment"),ry=Object.prototype.hasOwnProperty,sy=ty.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,ay={key:!0,ref:!0,__self:!0,__source:!0};function vg(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)ry.call(e,i)&&!ay.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:ny,type:t,key:s,ref:a,props:r,_owner:sy.current}}Gc.Fragment=iy;Gc.jsx=vg;Gc.jsxs=vg;lg.exports=Gc;var d=lg.exports,_g={exports:{}},jn={},yg={exports:{}},Sg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(O,B){var V=O.length;O.push(B);e:for(;0<V;){var te=V-1>>>1,se=O[te];if(0<r(se,B))O[te]=B,O[V]=se,V=te;else break e}}function n(O){return O.length===0?null:O[0]}function i(O){if(O.length===0)return null;var B=O[0],V=O.pop();if(V!==B){O[0]=V;e:for(var te=0,se=O.length,Le=se>>>1;te<Le;){var q=2*(te+1)-1,ue=O[q],ge=q+1,Pe=O[ge];if(0>r(ue,V))ge<se&&0>r(Pe,ue)?(O[te]=Pe,O[ge]=V,te=ge):(O[te]=ue,O[q]=V,te=q);else if(ge<se&&0>r(Pe,V))O[te]=Pe,O[ge]=V,te=ge;else break e}}return B}function r(O,B){var V=O.sortIndex-B.sortIndex;return V!==0?V:O.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],c=[],h=1,p=null,u=3,m=!1,x=!1,S=!1,_=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(O){for(var B=n(c);B!==null;){if(B.callback===null)i(c);else if(B.startTime<=O)i(c),B.sortIndex=B.expirationTime,e(l,B);else break;B=n(c)}}function M(O){if(S=!1,y(O),!x)if(n(l)!==null)x=!0,$(A);else{var B=n(c);B!==null&&z(M,B.startTime-O)}}function A(O,B){x=!1,S&&(S=!1,f(E),E=-1),m=!0;var V=u;try{for(y(B),p=n(l);p!==null&&(!(p.expirationTime>B)||O&&!F());){var te=p.callback;if(typeof te=="function"){p.callback=null,u=p.priorityLevel;var se=te(p.expirationTime<=B);B=t.unstable_now(),typeof se=="function"?p.callback=se:p===n(l)&&i(l),y(B)}else i(l);p=n(l)}if(p!==null)var Le=!0;else{var q=n(c);q!==null&&z(M,q.startTime-B),Le=!1}return Le}finally{p=null,u=V,m=!1}}var T=!1,g=null,E=-1,P=5,C=-1;function F(){return!(t.unstable_now()-C<P)}function G(){if(g!==null){var O=t.unstable_now();C=O;var B=!0;try{B=g(!0,O)}finally{B?k():(T=!1,g=null)}}else T=!1}var k;if(typeof v=="function")k=function(){v(G)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,H=D.port2;D.port1.onmessage=G,k=function(){H.postMessage(null)}}else k=function(){_(G,0)};function $(O){g=O,T||(T=!0,k())}function z(O,B){E=_(function(){O(t.unstable_now())},B)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(O){O.callback=null},t.unstable_continueExecution=function(){x||m||(x=!0,$(A))},t.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<O?Math.floor(1e3/O):5},t.unstable_getCurrentPriorityLevel=function(){return u},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(O){switch(u){case 1:case 2:case 3:var B=3;break;default:B=u}var V=u;u=B;try{return O()}finally{u=V}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(O,B){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var V=u;u=O;try{return B()}finally{u=V}},t.unstable_scheduleCallback=function(O,B,V){var te=t.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?te+V:te):V=te,O){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=V+se,O={id:h++,callback:B,priorityLevel:O,startTime:V,expirationTime:se,sortIndex:-1},V>te?(O.sortIndex=V,e(c,O),n(l)===null&&O===n(c)&&(S?(f(E),E=-1):S=!0,z(M,V-te))):(O.sortIndex=se,e(l,O),x||m||(x=!0,$(A))),O},t.unstable_shouldYield=F,t.unstable_wrapCallback=function(O){var B=u;return function(){var V=u;u=B;try{return O.apply(this,arguments)}finally{u=V}}}})(Sg);yg.exports=Sg;var oy=yg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ly=ke,Wn=oy;function le(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Mg=new Set,ao={};function cs(t,e){ta(t,e),ta(t+"Capture",e)}function ta(t,e){for(ao[t]=e,t=0;t<e.length;t++)Mg.add(e[t])}var Qi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_d=Object.prototype.hasOwnProperty,cy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Pp={},Lp={};function uy(t){return _d.call(Lp,t)?!0:_d.call(Pp,t)?!1:cy.test(t)?Lp[t]=!0:(Pp[t]=!0,!1)}function dy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function hy(t,e,n,i){if(e===null||typeof e>"u"||dy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Sn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var cn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){cn[t]=new Sn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];cn[e]=new Sn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){cn[t]=new Sn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){cn[t]=new Sn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){cn[t]=new Sn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){cn[t]=new Sn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){cn[t]=new Sn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){cn[t]=new Sn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){cn[t]=new Sn(t,5,!1,t.toLowerCase(),null,!1,!1)});var lf=/[\-:]([a-z])/g;function cf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(lf,cf);cn[e]=new Sn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(lf,cf);cn[e]=new Sn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(lf,cf);cn[e]=new Sn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){cn[t]=new Sn(t,1,!1,t.toLowerCase(),null,!1,!1)});cn.xlinkHref=new Sn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){cn[t]=new Sn(t,1,!1,t.toLowerCase(),null,!0,!0)});function uf(t,e,n,i){var r=cn.hasOwnProperty(e)?cn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(hy(e,n,r,i)&&(n=null),i||r===null?uy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var rr=ly.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Wo=Symbol.for("react.element"),Ls=Symbol.for("react.portal"),Ds=Symbol.for("react.fragment"),df=Symbol.for("react.strict_mode"),yd=Symbol.for("react.profiler"),Eg=Symbol.for("react.provider"),wg=Symbol.for("react.context"),hf=Symbol.for("react.forward_ref"),Sd=Symbol.for("react.suspense"),Md=Symbol.for("react.suspense_list"),ff=Symbol.for("react.memo"),hr=Symbol.for("react.lazy"),bg=Symbol.for("react.offscreen"),Dp=Symbol.iterator;function Aa(t){return t===null||typeof t!="object"?null:(t=Dp&&t[Dp]||t["@@iterator"],typeof t=="function"?t:null)}var zt=Object.assign,cu;function Ha(t){if(cu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);cu=e&&e[1]||""}return`
`+cu+t}var uu=!1;function du(t,e){if(!t||uu)return"";uu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{uu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Ha(t):""}function fy(t){switch(t.tag){case 5:return Ha(t.type);case 16:return Ha("Lazy");case 13:return Ha("Suspense");case 19:return Ha("SuspenseList");case 0:case 2:case 15:return t=du(t.type,!1),t;case 11:return t=du(t.type.render,!1),t;case 1:return t=du(t.type,!0),t;default:return""}}function Ed(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ds:return"Fragment";case Ls:return"Portal";case yd:return"Profiler";case df:return"StrictMode";case Sd:return"Suspense";case Md:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case wg:return(t.displayName||"Context")+".Consumer";case Eg:return(t._context.displayName||"Context")+".Provider";case hf:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ff:return e=t.displayName||null,e!==null?e:Ed(t.type)||"Memo";case hr:e=t._payload,t=t._init;try{return Ed(t(e))}catch{}}return null}function py(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ed(e);case 8:return e===df?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Rr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Tg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function my(t){var e=Tg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function jo(t){t._valueTracker||(t._valueTracker=my(t))}function Ag(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Tg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function ac(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function wd(t,e){var n=e.checked;return zt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Ip(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Rr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Rg(t,e){e=e.checked,e!=null&&uf(t,"checked",e,!1)}function bd(t,e){Rg(t,e);var n=Rr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Td(t,e.type,n):e.hasOwnProperty("defaultValue")&&Td(t,e.type,Rr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Up(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Td(t,e,n){(e!=="number"||ac(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Ga=Array.isArray;function Xs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Rr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Ad(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(le(91));return zt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Fp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(le(92));if(Ga(n)){if(1<n.length)throw Error(le(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Rr(n)}}function Cg(t,e){var n=Rr(e.value),i=Rr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function kp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Ng(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Rd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Ng(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Xo,Pg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Xo=Xo||document.createElement("div"),Xo.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Xo.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function oo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var qa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},gy=["Webkit","ms","Moz","O"];Object.keys(qa).forEach(function(t){gy.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),qa[e]=qa[t]})});function Lg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||qa.hasOwnProperty(t)&&qa[t]?(""+e).trim():e+"px"}function Dg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Lg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var xy=zt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Cd(t,e){if(e){if(xy[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(le(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(le(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(le(61))}if(e.style!=null&&typeof e.style!="object")throw Error(le(62))}}function Nd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pd=null;function pf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ld=null,Ys=null,qs=null;function Op(t){if(t=Io(t)){if(typeof Ld!="function")throw Error(le(280));var e=t.stateNode;e&&(e=Yc(e),Ld(t.stateNode,t.type,e))}}function Ig(t){Ys?qs?qs.push(t):qs=[t]:Ys=t}function Ug(){if(Ys){var t=Ys,e=qs;if(qs=Ys=null,Op(t),e)for(t=0;t<e.length;t++)Op(e[t])}}function Fg(t,e){return t(e)}function kg(){}var hu=!1;function Og(t,e,n){if(hu)return t(e,n);hu=!0;try{return Fg(t,e,n)}finally{hu=!1,(Ys!==null||qs!==null)&&(kg(),Ug())}}function lo(t,e){var n=t.stateNode;if(n===null)return null;var i=Yc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(le(231,e,typeof n));return n}var Dd=!1;if(Qi)try{var Ra={};Object.defineProperty(Ra,"passive",{get:function(){Dd=!0}}),window.addEventListener("test",Ra,Ra),window.removeEventListener("test",Ra,Ra)}catch{Dd=!1}function vy(t,e,n,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(h){this.onError(h)}}var $a=!1,oc=null,lc=!1,Id=null,_y={onError:function(t){$a=!0,oc=t}};function yy(t,e,n,i,r,s,a,o,l){$a=!1,oc=null,vy.apply(_y,arguments)}function Sy(t,e,n,i,r,s,a,o,l){if(yy.apply(this,arguments),$a){if($a){var c=oc;$a=!1,oc=null}else throw Error(le(198));lc||(lc=!0,Id=c)}}function us(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Bg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Bp(t){if(us(t)!==t)throw Error(le(188))}function My(t){var e=t.alternate;if(!e){if(e=us(t),e===null)throw Error(le(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Bp(r),t;if(s===i)return Bp(r),e;s=s.sibling}throw Error(le(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(le(189))}}if(n.alternate!==i)throw Error(le(190))}if(n.tag!==3)throw Error(le(188));return n.stateNode.current===n?t:e}function zg(t){return t=My(t),t!==null?Hg(t):null}function Hg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Hg(t);if(e!==null)return e;t=t.sibling}return null}var Gg=Wn.unstable_scheduleCallback,zp=Wn.unstable_cancelCallback,Ey=Wn.unstable_shouldYield,wy=Wn.unstable_requestPaint,Xt=Wn.unstable_now,by=Wn.unstable_getCurrentPriorityLevel,mf=Wn.unstable_ImmediatePriority,Vg=Wn.unstable_UserBlockingPriority,cc=Wn.unstable_NormalPriority,Ty=Wn.unstable_LowPriority,Wg=Wn.unstable_IdlePriority,Vc=null,Ni=null;function Ay(t){if(Ni&&typeof Ni.onCommitFiberRoot=="function")try{Ni.onCommitFiberRoot(Vc,t,void 0,(t.current.flags&128)===128)}catch{}}var gi=Math.clz32?Math.clz32:Ny,Ry=Math.log,Cy=Math.LN2;function Ny(t){return t>>>=0,t===0?32:31-(Ry(t)/Cy|0)|0}var Yo=64,qo=4194304;function Va(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function uc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=Va(o):(s&=a,s!==0&&(i=Va(s)))}else a=n&~r,a!==0?i=Va(a):s!==0&&(i=Va(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-gi(e),r=1<<n,i|=t[n],e&=~r;return i}function Py(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ly(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-gi(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=Py(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function Ud(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function jg(){var t=Yo;return Yo<<=1,!(Yo&4194240)&&(Yo=64),t}function fu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Lo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-gi(e),t[e]=n}function Dy(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-gi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function gf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-gi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Et=0;function Xg(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Yg,xf,qg,$g,Kg,Fd=!1,$o=[],yr=null,Sr=null,Mr=null,co=new Map,uo=new Map,pr=[],Iy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Hp(t,e){switch(t){case"focusin":case"focusout":yr=null;break;case"dragenter":case"dragleave":Sr=null;break;case"mouseover":case"mouseout":Mr=null;break;case"pointerover":case"pointerout":co.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":uo.delete(e.pointerId)}}function Ca(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Io(e),e!==null&&xf(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function Uy(t,e,n,i,r){switch(e){case"focusin":return yr=Ca(yr,t,e,n,i,r),!0;case"dragenter":return Sr=Ca(Sr,t,e,n,i,r),!0;case"mouseover":return Mr=Ca(Mr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return co.set(s,Ca(co.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,uo.set(s,Ca(uo.get(s)||null,t,e,n,i,r)),!0}return!1}function Zg(t){var e=Yr(t.target);if(e!==null){var n=us(e);if(n!==null){if(e=n.tag,e===13){if(e=Bg(n),e!==null){t.blockedOn=e,Kg(t.priority,function(){qg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Bl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=kd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Pd=i,n.target.dispatchEvent(i),Pd=null}else return e=Io(n),e!==null&&xf(e),t.blockedOn=n,!1;e.shift()}return!0}function Gp(t,e,n){Bl(t)&&n.delete(e)}function Fy(){Fd=!1,yr!==null&&Bl(yr)&&(yr=null),Sr!==null&&Bl(Sr)&&(Sr=null),Mr!==null&&Bl(Mr)&&(Mr=null),co.forEach(Gp),uo.forEach(Gp)}function Na(t,e){t.blockedOn===e&&(t.blockedOn=null,Fd||(Fd=!0,Wn.unstable_scheduleCallback(Wn.unstable_NormalPriority,Fy)))}function ho(t){function e(r){return Na(r,t)}if(0<$o.length){Na($o[0],t);for(var n=1;n<$o.length;n++){var i=$o[n];i.blockedOn===t&&(i.blockedOn=null)}}for(yr!==null&&Na(yr,t),Sr!==null&&Na(Sr,t),Mr!==null&&Na(Mr,t),co.forEach(e),uo.forEach(e),n=0;n<pr.length;n++)i=pr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<pr.length&&(n=pr[0],n.blockedOn===null);)Zg(n),n.blockedOn===null&&pr.shift()}var $s=rr.ReactCurrentBatchConfig,dc=!0;function ky(t,e,n,i){var r=Et,s=$s.transition;$s.transition=null;try{Et=1,vf(t,e,n,i)}finally{Et=r,$s.transition=s}}function Oy(t,e,n,i){var r=Et,s=$s.transition;$s.transition=null;try{Et=4,vf(t,e,n,i)}finally{Et=r,$s.transition=s}}function vf(t,e,n,i){if(dc){var r=kd(t,e,n,i);if(r===null)Eu(t,e,i,hc,n),Hp(t,i);else if(Uy(r,t,e,n,i))i.stopPropagation();else if(Hp(t,i),e&4&&-1<Iy.indexOf(t)){for(;r!==null;){var s=Io(r);if(s!==null&&Yg(s),s=kd(t,e,n,i),s===null&&Eu(t,e,i,hc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Eu(t,e,i,null,n)}}var hc=null;function kd(t,e,n,i){if(hc=null,t=pf(i),t=Yr(t),t!==null)if(e=us(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Bg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return hc=t,null}function Jg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(by()){case mf:return 1;case Vg:return 4;case cc:case Ty:return 16;case Wg:return 536870912;default:return 16}default:return 16}}var vr=null,_f=null,zl=null;function Qg(){if(zl)return zl;var t,e=_f,n=e.length,i,r="value"in vr?vr.value:vr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return zl=r.slice(t,1<i?1-i:void 0)}function Hl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ko(){return!0}function Vp(){return!1}function Xn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ko:Vp,this.isPropagationStopped=Vp,this}return zt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ko)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ko)},persist:function(){},isPersistent:Ko}),e}var pa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yf=Xn(pa),Do=zt({},pa,{view:0,detail:0}),By=Xn(Do),pu,mu,Pa,Wc=zt({},Do,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Pa&&(Pa&&t.type==="mousemove"?(pu=t.screenX-Pa.screenX,mu=t.screenY-Pa.screenY):mu=pu=0,Pa=t),pu)},movementY:function(t){return"movementY"in t?t.movementY:mu}}),Wp=Xn(Wc),zy=zt({},Wc,{dataTransfer:0}),Hy=Xn(zy),Gy=zt({},Do,{relatedTarget:0}),gu=Xn(Gy),Vy=zt({},pa,{animationName:0,elapsedTime:0,pseudoElement:0}),Wy=Xn(Vy),jy=zt({},pa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Xy=Xn(jy),Yy=zt({},pa,{data:0}),jp=Xn(Yy),qy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$y={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ky={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Zy(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Ky[t])?!!e[t]:!1}function Sf(){return Zy}var Jy=zt({},Do,{key:function(t){if(t.key){var e=qy[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Hl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?$y[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sf,charCode:function(t){return t.type==="keypress"?Hl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Hl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Qy=Xn(Jy),eS=zt({},Wc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xp=Xn(eS),tS=zt({},Do,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sf}),nS=Xn(tS),iS=zt({},pa,{propertyName:0,elapsedTime:0,pseudoElement:0}),rS=Xn(iS),sS=zt({},Wc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),aS=Xn(sS),oS=[9,13,27,32],Mf=Qi&&"CompositionEvent"in window,Ka=null;Qi&&"documentMode"in document&&(Ka=document.documentMode);var lS=Qi&&"TextEvent"in window&&!Ka,ex=Qi&&(!Mf||Ka&&8<Ka&&11>=Ka),Yp=" ",qp=!1;function tx(t,e){switch(t){case"keyup":return oS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function nx(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Is=!1;function cS(t,e){switch(t){case"compositionend":return nx(e);case"keypress":return e.which!==32?null:(qp=!0,Yp);case"textInput":return t=e.data,t===Yp&&qp?null:t;default:return null}}function uS(t,e){if(Is)return t==="compositionend"||!Mf&&tx(t,e)?(t=Qg(),zl=_f=vr=null,Is=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ex&&e.locale!=="ko"?null:e.data;default:return null}}var dS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $p(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!dS[t.type]:e==="textarea"}function ix(t,e,n,i){Ig(i),e=fc(e,"onChange"),0<e.length&&(n=new yf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Za=null,fo=null;function hS(t){px(t,0)}function jc(t){var e=ks(t);if(Ag(e))return t}function fS(t,e){if(t==="change")return e}var rx=!1;if(Qi){var xu;if(Qi){var vu="oninput"in document;if(!vu){var Kp=document.createElement("div");Kp.setAttribute("oninput","return;"),vu=typeof Kp.oninput=="function"}xu=vu}else xu=!1;rx=xu&&(!document.documentMode||9<document.documentMode)}function Zp(){Za&&(Za.detachEvent("onpropertychange",sx),fo=Za=null)}function sx(t){if(t.propertyName==="value"&&jc(fo)){var e=[];ix(e,fo,t,pf(t)),Og(hS,e)}}function pS(t,e,n){t==="focusin"?(Zp(),Za=e,fo=n,Za.attachEvent("onpropertychange",sx)):t==="focusout"&&Zp()}function mS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return jc(fo)}function gS(t,e){if(t==="click")return jc(e)}function xS(t,e){if(t==="input"||t==="change")return jc(e)}function vS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var vi=typeof Object.is=="function"?Object.is:vS;function po(t,e){if(vi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!_d.call(e,r)||!vi(t[r],e[r]))return!1}return!0}function Jp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Qp(t,e){var n=Jp(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Jp(n)}}function ax(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?ax(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function ox(){for(var t=window,e=ac();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=ac(t.document)}return e}function Ef(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function _S(t){var e=ox(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&ax(n.ownerDocument.documentElement,n)){if(i!==null&&Ef(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Qp(n,s);var a=Qp(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var yS=Qi&&"documentMode"in document&&11>=document.documentMode,Us=null,Od=null,Ja=null,Bd=!1;function em(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Bd||Us==null||Us!==ac(i)||(i=Us,"selectionStart"in i&&Ef(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ja&&po(Ja,i)||(Ja=i,i=fc(Od,"onSelect"),0<i.length&&(e=new yf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Us)))}function Zo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Fs={animationend:Zo("Animation","AnimationEnd"),animationiteration:Zo("Animation","AnimationIteration"),animationstart:Zo("Animation","AnimationStart"),transitionend:Zo("Transition","TransitionEnd")},_u={},lx={};Qi&&(lx=document.createElement("div").style,"AnimationEvent"in window||(delete Fs.animationend.animation,delete Fs.animationiteration.animation,delete Fs.animationstart.animation),"TransitionEvent"in window||delete Fs.transitionend.transition);function Xc(t){if(_u[t])return _u[t];if(!Fs[t])return t;var e=Fs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in lx)return _u[t]=e[n];return t}var cx=Xc("animationend"),ux=Xc("animationiteration"),dx=Xc("animationstart"),hx=Xc("transitionend"),fx=new Map,tm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Dr(t,e){fx.set(t,e),cs(e,[t])}for(var yu=0;yu<tm.length;yu++){var Su=tm[yu],SS=Su.toLowerCase(),MS=Su[0].toUpperCase()+Su.slice(1);Dr(SS,"on"+MS)}Dr(cx,"onAnimationEnd");Dr(ux,"onAnimationIteration");Dr(dx,"onAnimationStart");Dr("dblclick","onDoubleClick");Dr("focusin","onFocus");Dr("focusout","onBlur");Dr(hx,"onTransitionEnd");ta("onMouseEnter",["mouseout","mouseover"]);ta("onMouseLeave",["mouseout","mouseover"]);ta("onPointerEnter",["pointerout","pointerover"]);ta("onPointerLeave",["pointerout","pointerover"]);cs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));cs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));cs("onBeforeInput",["compositionend","keypress","textInput","paste"]);cs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));cs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));cs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ES=new Set("cancel close invalid load scroll toggle".split(" ").concat(Wa));function nm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Sy(i,e,void 0,t),t.currentTarget=null}function px(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;nm(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;nm(r,o,c),s=l}}}if(lc)throw t=Id,lc=!1,Id=null,t}function Nt(t,e){var n=e[Wd];n===void 0&&(n=e[Wd]=new Set);var i=t+"__bubble";n.has(i)||(mx(e,t,2,!1),n.add(i))}function Mu(t,e,n){var i=0;e&&(i|=4),mx(n,t,i,e)}var Jo="_reactListening"+Math.random().toString(36).slice(2);function mo(t){if(!t[Jo]){t[Jo]=!0,Mg.forEach(function(n){n!=="selectionchange"&&(ES.has(n)||Mu(n,!1,t),Mu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Jo]||(e[Jo]=!0,Mu("selectionchange",!1,e))}}function mx(t,e,n,i){switch(Jg(e)){case 1:var r=ky;break;case 4:r=Oy;break;default:r=vf}n=r.bind(null,e,n,t),r=void 0,!Dd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Eu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Yr(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Og(function(){var c=s,h=pf(n),p=[];e:{var u=fx.get(t);if(u!==void 0){var m=yf,x=t;switch(t){case"keypress":if(Hl(n)===0)break e;case"keydown":case"keyup":m=Qy;break;case"focusin":x="focus",m=gu;break;case"focusout":x="blur",m=gu;break;case"beforeblur":case"afterblur":m=gu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Wp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=Hy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=nS;break;case cx:case ux:case dx:m=Wy;break;case hx:m=rS;break;case"scroll":m=By;break;case"wheel":m=aS;break;case"copy":case"cut":case"paste":m=Xy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Xp}var S=(e&4)!==0,_=!S&&t==="scroll",f=S?u!==null?u+"Capture":null:u;S=[];for(var v=c,y;v!==null;){y=v;var M=y.stateNode;if(y.tag===5&&M!==null&&(y=M,f!==null&&(M=lo(v,f),M!=null&&S.push(go(v,M,y)))),_)break;v=v.return}0<S.length&&(u=new m(u,x,null,n,h),p.push({event:u,listeners:S}))}}if(!(e&7)){e:{if(u=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",u&&n!==Pd&&(x=n.relatedTarget||n.fromElement)&&(Yr(x)||x[er]))break e;if((m||u)&&(u=h.window===h?h:(u=h.ownerDocument)?u.defaultView||u.parentWindow:window,m?(x=n.relatedTarget||n.toElement,m=c,x=x?Yr(x):null,x!==null&&(_=us(x),x!==_||x.tag!==5&&x.tag!==6)&&(x=null)):(m=null,x=c),m!==x)){if(S=Wp,M="onMouseLeave",f="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(S=Xp,M="onPointerLeave",f="onPointerEnter",v="pointer"),_=m==null?u:ks(m),y=x==null?u:ks(x),u=new S(M,v+"leave",m,n,h),u.target=_,u.relatedTarget=y,M=null,Yr(h)===c&&(S=new S(f,v+"enter",x,n,h),S.target=y,S.relatedTarget=_,M=S),_=M,m&&x)t:{for(S=m,f=x,v=0,y=S;y;y=vs(y))v++;for(y=0,M=f;M;M=vs(M))y++;for(;0<v-y;)S=vs(S),v--;for(;0<y-v;)f=vs(f),y--;for(;v--;){if(S===f||f!==null&&S===f.alternate)break t;S=vs(S),f=vs(f)}S=null}else S=null;m!==null&&im(p,u,m,S,!1),x!==null&&_!==null&&im(p,_,x,S,!0)}}e:{if(u=c?ks(c):window,m=u.nodeName&&u.nodeName.toLowerCase(),m==="select"||m==="input"&&u.type==="file")var A=fS;else if($p(u))if(rx)A=xS;else{A=mS;var T=pS}else(m=u.nodeName)&&m.toLowerCase()==="input"&&(u.type==="checkbox"||u.type==="radio")&&(A=gS);if(A&&(A=A(t,c))){ix(p,A,n,h);break e}T&&T(t,u,c),t==="focusout"&&(T=u._wrapperState)&&T.controlled&&u.type==="number"&&Td(u,"number",u.value)}switch(T=c?ks(c):window,t){case"focusin":($p(T)||T.contentEditable==="true")&&(Us=T,Od=c,Ja=null);break;case"focusout":Ja=Od=Us=null;break;case"mousedown":Bd=!0;break;case"contextmenu":case"mouseup":case"dragend":Bd=!1,em(p,n,h);break;case"selectionchange":if(yS)break;case"keydown":case"keyup":em(p,n,h)}var g;if(Mf)e:{switch(t){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Is?tx(t,n)&&(E="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(ex&&n.locale!=="ko"&&(Is||E!=="onCompositionStart"?E==="onCompositionEnd"&&Is&&(g=Qg()):(vr=h,_f="value"in vr?vr.value:vr.textContent,Is=!0)),T=fc(c,E),0<T.length&&(E=new jp(E,t,null,n,h),p.push({event:E,listeners:T}),g?E.data=g:(g=nx(n),g!==null&&(E.data=g)))),(g=lS?cS(t,n):uS(t,n))&&(c=fc(c,"onBeforeInput"),0<c.length&&(h=new jp("onBeforeInput","beforeinput",null,n,h),p.push({event:h,listeners:c}),h.data=g))}px(p,e)})}function go(t,e,n){return{instance:t,listener:e,currentTarget:n}}function fc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=lo(t,n),s!=null&&i.unshift(go(t,s,r)),s=lo(t,e),s!=null&&i.push(go(t,s,r))),t=t.return}return i}function vs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function im(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=lo(n,s),l!=null&&a.unshift(go(n,l,o))):r||(l=lo(n,s),l!=null&&a.push(go(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var wS=/\r\n?/g,bS=/\u0000|\uFFFD/g;function rm(t){return(typeof t=="string"?t:""+t).replace(wS,`
`).replace(bS,"")}function Qo(t,e,n){if(e=rm(e),rm(t)!==e&&n)throw Error(le(425))}function pc(){}var zd=null,Hd=null;function Gd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Vd=typeof setTimeout=="function"?setTimeout:void 0,TS=typeof clearTimeout=="function"?clearTimeout:void 0,sm=typeof Promise=="function"?Promise:void 0,AS=typeof queueMicrotask=="function"?queueMicrotask:typeof sm<"u"?function(t){return sm.resolve(null).then(t).catch(RS)}:Vd;function RS(t){setTimeout(function(){throw t})}function wu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ho(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ho(e)}function Er(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function am(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ma=Math.random().toString(36).slice(2),Ai="__reactFiber$"+ma,xo="__reactProps$"+ma,er="__reactContainer$"+ma,Wd="__reactEvents$"+ma,CS="__reactListeners$"+ma,NS="__reactHandles$"+ma;function Yr(t){var e=t[Ai];if(e)return e;for(var n=t.parentNode;n;){if(e=n[er]||n[Ai]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=am(t);t!==null;){if(n=t[Ai])return n;t=am(t)}return e}t=n,n=t.parentNode}return null}function Io(t){return t=t[Ai]||t[er],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ks(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(le(33))}function Yc(t){return t[xo]||null}var jd=[],Os=-1;function Ir(t){return{current:t}}function Lt(t){0>Os||(t.current=jd[Os],jd[Os]=null,Os--)}function At(t,e){Os++,jd[Os]=t.current,t.current=e}var Cr={},gn=Ir(Cr),Nn=Ir(!1),Qr=Cr;function na(t,e){var n=t.type.contextTypes;if(!n)return Cr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Pn(t){return t=t.childContextTypes,t!=null}function mc(){Lt(Nn),Lt(gn)}function om(t,e,n){if(gn.current!==Cr)throw Error(le(168));At(gn,e),At(Nn,n)}function gx(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(le(108,py(t)||"Unknown",r));return zt({},n,i)}function gc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Cr,Qr=gn.current,At(gn,t),At(Nn,Nn.current),!0}function lm(t,e,n){var i=t.stateNode;if(!i)throw Error(le(169));n?(t=gx(t,e,Qr),i.__reactInternalMemoizedMergedChildContext=t,Lt(Nn),Lt(gn),At(gn,t)):Lt(Nn),At(Nn,n)}var Wi=null,qc=!1,bu=!1;function xx(t){Wi===null?Wi=[t]:Wi.push(t)}function PS(t){qc=!0,xx(t)}function Ur(){if(!bu&&Wi!==null){bu=!0;var t=0,e=Et;try{var n=Wi;for(Et=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Wi=null,qc=!1}catch(r){throw Wi!==null&&(Wi=Wi.slice(t+1)),Gg(mf,Ur),r}finally{Et=e,bu=!1}}return null}var Bs=[],zs=0,xc=null,vc=0,$n=[],Kn=0,es=null,Yi=1,qi="";function jr(t,e){Bs[zs++]=vc,Bs[zs++]=xc,xc=t,vc=e}function vx(t,e,n){$n[Kn++]=Yi,$n[Kn++]=qi,$n[Kn++]=es,es=t;var i=Yi;t=qi;var r=32-gi(i)-1;i&=~(1<<r),n+=1;var s=32-gi(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,Yi=1<<32-gi(e)+r|n<<r|i,qi=s+t}else Yi=1<<s|n<<r|i,qi=t}function wf(t){t.return!==null&&(jr(t,1),vx(t,1,0))}function bf(t){for(;t===xc;)xc=Bs[--zs],Bs[zs]=null,vc=Bs[--zs],Bs[zs]=null;for(;t===es;)es=$n[--Kn],$n[Kn]=null,qi=$n[--Kn],$n[Kn]=null,Yi=$n[--Kn],$n[Kn]=null}var Vn=null,Gn=null,Dt=!1,hi=null;function _x(t,e){var n=Jn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function cm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Vn=t,Gn=Er(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Vn=t,Gn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=es!==null?{id:Yi,overflow:qi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Jn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Vn=t,Gn=null,!0):!1;default:return!1}}function Xd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Yd(t){if(Dt){var e=Gn;if(e){var n=e;if(!cm(t,e)){if(Xd(t))throw Error(le(418));e=Er(n.nextSibling);var i=Vn;e&&cm(t,e)?_x(i,n):(t.flags=t.flags&-4097|2,Dt=!1,Vn=t)}}else{if(Xd(t))throw Error(le(418));t.flags=t.flags&-4097|2,Dt=!1,Vn=t}}}function um(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Vn=t}function el(t){if(t!==Vn)return!1;if(!Dt)return um(t),Dt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Gd(t.type,t.memoizedProps)),e&&(e=Gn)){if(Xd(t))throw yx(),Error(le(418));for(;e;)_x(t,e),e=Er(e.nextSibling)}if(um(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(le(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Gn=Er(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Gn=null}}else Gn=Vn?Er(t.stateNode.nextSibling):null;return!0}function yx(){for(var t=Gn;t;)t=Er(t.nextSibling)}function ia(){Gn=Vn=null,Dt=!1}function Tf(t){hi===null?hi=[t]:hi.push(t)}var LS=rr.ReactCurrentBatchConfig;function La(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(le(309));var i=n.stateNode}if(!i)throw Error(le(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(le(284));if(!n._owner)throw Error(le(290,t))}return t}function tl(t,e){throw t=Object.prototype.toString.call(e),Error(le(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function dm(t){var e=t._init;return e(t._payload)}function Sx(t){function e(f,v){if(t){var y=f.deletions;y===null?(f.deletions=[v],f.flags|=16):y.push(v)}}function n(f,v){if(!t)return null;for(;v!==null;)e(f,v),v=v.sibling;return null}function i(f,v){for(f=new Map;v!==null;)v.key!==null?f.set(v.key,v):f.set(v.index,v),v=v.sibling;return f}function r(f,v){return f=Ar(f,v),f.index=0,f.sibling=null,f}function s(f,v,y){return f.index=y,t?(y=f.alternate,y!==null?(y=y.index,y<v?(f.flags|=2,v):y):(f.flags|=2,v)):(f.flags|=1048576,v)}function a(f){return t&&f.alternate===null&&(f.flags|=2),f}function o(f,v,y,M){return v===null||v.tag!==6?(v=Lu(y,f.mode,M),v.return=f,v):(v=r(v,y),v.return=f,v)}function l(f,v,y,M){var A=y.type;return A===Ds?h(f,v,y.props.children,M,y.key):v!==null&&(v.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===hr&&dm(A)===v.type)?(M=r(v,y.props),M.ref=La(f,v,y),M.return=f,M):(M=ql(y.type,y.key,y.props,null,f.mode,M),M.ref=La(f,v,y),M.return=f,M)}function c(f,v,y,M){return v===null||v.tag!==4||v.stateNode.containerInfo!==y.containerInfo||v.stateNode.implementation!==y.implementation?(v=Du(y,f.mode,M),v.return=f,v):(v=r(v,y.children||[]),v.return=f,v)}function h(f,v,y,M,A){return v===null||v.tag!==7?(v=Zr(y,f.mode,M,A),v.return=f,v):(v=r(v,y),v.return=f,v)}function p(f,v,y){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Lu(""+v,f.mode,y),v.return=f,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Wo:return y=ql(v.type,v.key,v.props,null,f.mode,y),y.ref=La(f,null,v),y.return=f,y;case Ls:return v=Du(v,f.mode,y),v.return=f,v;case hr:var M=v._init;return p(f,M(v._payload),y)}if(Ga(v)||Aa(v))return v=Zr(v,f.mode,y,null),v.return=f,v;tl(f,v)}return null}function u(f,v,y,M){var A=v!==null?v.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return A!==null?null:o(f,v,""+y,M);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Wo:return y.key===A?l(f,v,y,M):null;case Ls:return y.key===A?c(f,v,y,M):null;case hr:return A=y._init,u(f,v,A(y._payload),M)}if(Ga(y)||Aa(y))return A!==null?null:h(f,v,y,M,null);tl(f,y)}return null}function m(f,v,y,M,A){if(typeof M=="string"&&M!==""||typeof M=="number")return f=f.get(y)||null,o(v,f,""+M,A);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Wo:return f=f.get(M.key===null?y:M.key)||null,l(v,f,M,A);case Ls:return f=f.get(M.key===null?y:M.key)||null,c(v,f,M,A);case hr:var T=M._init;return m(f,v,y,T(M._payload),A)}if(Ga(M)||Aa(M))return f=f.get(y)||null,h(v,f,M,A,null);tl(v,M)}return null}function x(f,v,y,M){for(var A=null,T=null,g=v,E=v=0,P=null;g!==null&&E<y.length;E++){g.index>E?(P=g,g=null):P=g.sibling;var C=u(f,g,y[E],M);if(C===null){g===null&&(g=P);break}t&&g&&C.alternate===null&&e(f,g),v=s(C,v,E),T===null?A=C:T.sibling=C,T=C,g=P}if(E===y.length)return n(f,g),Dt&&jr(f,E),A;if(g===null){for(;E<y.length;E++)g=p(f,y[E],M),g!==null&&(v=s(g,v,E),T===null?A=g:T.sibling=g,T=g);return Dt&&jr(f,E),A}for(g=i(f,g);E<y.length;E++)P=m(g,f,E,y[E],M),P!==null&&(t&&P.alternate!==null&&g.delete(P.key===null?E:P.key),v=s(P,v,E),T===null?A=P:T.sibling=P,T=P);return t&&g.forEach(function(F){return e(f,F)}),Dt&&jr(f,E),A}function S(f,v,y,M){var A=Aa(y);if(typeof A!="function")throw Error(le(150));if(y=A.call(y),y==null)throw Error(le(151));for(var T=A=null,g=v,E=v=0,P=null,C=y.next();g!==null&&!C.done;E++,C=y.next()){g.index>E?(P=g,g=null):P=g.sibling;var F=u(f,g,C.value,M);if(F===null){g===null&&(g=P);break}t&&g&&F.alternate===null&&e(f,g),v=s(F,v,E),T===null?A=F:T.sibling=F,T=F,g=P}if(C.done)return n(f,g),Dt&&jr(f,E),A;if(g===null){for(;!C.done;E++,C=y.next())C=p(f,C.value,M),C!==null&&(v=s(C,v,E),T===null?A=C:T.sibling=C,T=C);return Dt&&jr(f,E),A}for(g=i(f,g);!C.done;E++,C=y.next())C=m(g,f,E,C.value,M),C!==null&&(t&&C.alternate!==null&&g.delete(C.key===null?E:C.key),v=s(C,v,E),T===null?A=C:T.sibling=C,T=C);return t&&g.forEach(function(G){return e(f,G)}),Dt&&jr(f,E),A}function _(f,v,y,M){if(typeof y=="object"&&y!==null&&y.type===Ds&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Wo:e:{for(var A=y.key,T=v;T!==null;){if(T.key===A){if(A=y.type,A===Ds){if(T.tag===7){n(f,T.sibling),v=r(T,y.props.children),v.return=f,f=v;break e}}else if(T.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===hr&&dm(A)===T.type){n(f,T.sibling),v=r(T,y.props),v.ref=La(f,T,y),v.return=f,f=v;break e}n(f,T);break}else e(f,T);T=T.sibling}y.type===Ds?(v=Zr(y.props.children,f.mode,M,y.key),v.return=f,f=v):(M=ql(y.type,y.key,y.props,null,f.mode,M),M.ref=La(f,v,y),M.return=f,f=M)}return a(f);case Ls:e:{for(T=y.key;v!==null;){if(v.key===T)if(v.tag===4&&v.stateNode.containerInfo===y.containerInfo&&v.stateNode.implementation===y.implementation){n(f,v.sibling),v=r(v,y.children||[]),v.return=f,f=v;break e}else{n(f,v);break}else e(f,v);v=v.sibling}v=Du(y,f.mode,M),v.return=f,f=v}return a(f);case hr:return T=y._init,_(f,v,T(y._payload),M)}if(Ga(y))return x(f,v,y,M);if(Aa(y))return S(f,v,y,M);tl(f,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,v!==null&&v.tag===6?(n(f,v.sibling),v=r(v,y),v.return=f,f=v):(n(f,v),v=Lu(y,f.mode,M),v.return=f,f=v),a(f)):n(f,v)}return _}var ra=Sx(!0),Mx=Sx(!1),_c=Ir(null),yc=null,Hs=null,Af=null;function Rf(){Af=Hs=yc=null}function Cf(t){var e=_c.current;Lt(_c),t._currentValue=e}function qd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Ks(t,e){yc=t,Af=Hs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Rn=!0),t.firstContext=null)}function ei(t){var e=t._currentValue;if(Af!==t)if(t={context:t,memoizedValue:e,next:null},Hs===null){if(yc===null)throw Error(le(308));Hs=t,yc.dependencies={lanes:0,firstContext:t}}else Hs=Hs.next=t;return e}var qr=null;function Nf(t){qr===null?qr=[t]:qr.push(t)}function Ex(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Nf(e)):(n.next=r.next,r.next=n),e.interleaved=n,tr(t,i)}function tr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var fr=!1;function Pf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function wx(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ki(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function wr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,mt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,tr(t,n)}return r=i.interleaved,r===null?(e.next=e,Nf(i)):(e.next=r.next,r.next=e),i.interleaved=e,tr(t,n)}function Gl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,gf(t,n)}}function hm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Sc(t,e,n,i){var r=t.updateQueue;fr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var h=t.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==a&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(s!==null){var p=r.baseState;a=0,h=c=l=null,o=s;do{var u=o.lane,m=o.eventTime;if((i&u)===u){h!==null&&(h=h.next={eventTime:m,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var x=t,S=o;switch(u=e,m=n,S.tag){case 1:if(x=S.payload,typeof x=="function"){p=x.call(m,p,u);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=S.payload,u=typeof x=="function"?x.call(m,p,u):x,u==null)break e;p=zt({},p,u);break e;case 2:fr=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,u=r.effects,u===null?r.effects=[o]:u.push(o))}else m={eventTime:m,lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=m,l=p):h=h.next=m,a|=u;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;u=o,o=u.next,u.next=null,r.lastBaseUpdate=u,r.shared.pending=null}}while(!0);if(h===null&&(l=p),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ns|=a,t.lanes=a,t.memoizedState=p}}function fm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(le(191,r));r.call(i)}}}var Uo={},Pi=Ir(Uo),vo=Ir(Uo),_o=Ir(Uo);function $r(t){if(t===Uo)throw Error(le(174));return t}function Lf(t,e){switch(At(_o,e),At(vo,t),At(Pi,Uo),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Rd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Rd(e,t)}Lt(Pi),At(Pi,e)}function sa(){Lt(Pi),Lt(vo),Lt(_o)}function bx(t){$r(_o.current);var e=$r(Pi.current),n=Rd(e,t.type);e!==n&&(At(vo,t),At(Pi,n))}function Df(t){vo.current===t&&(Lt(Pi),Lt(vo))}var kt=Ir(0);function Mc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Tu=[];function If(){for(var t=0;t<Tu.length;t++)Tu[t]._workInProgressVersionPrimary=null;Tu.length=0}var Vl=rr.ReactCurrentDispatcher,Au=rr.ReactCurrentBatchConfig,ts=0,Bt=null,Jt=null,sn=null,Ec=!1,Qa=!1,yo=0,DS=0;function un(){throw Error(le(321))}function Uf(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!vi(t[n],e[n]))return!1;return!0}function Ff(t,e,n,i,r,s){if(ts=s,Bt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Vl.current=t===null||t.memoizedState===null?kS:OS,t=n(i,r),Qa){s=0;do{if(Qa=!1,yo=0,25<=s)throw Error(le(301));s+=1,sn=Jt=null,e.updateQueue=null,Vl.current=BS,t=n(i,r)}while(Qa)}if(Vl.current=wc,e=Jt!==null&&Jt.next!==null,ts=0,sn=Jt=Bt=null,Ec=!1,e)throw Error(le(300));return t}function kf(){var t=yo!==0;return yo=0,t}function bi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Bt.memoizedState=sn=t:sn=sn.next=t,sn}function ti(){if(Jt===null){var t=Bt.alternate;t=t!==null?t.memoizedState:null}else t=Jt.next;var e=sn===null?Bt.memoizedState:sn.next;if(e!==null)sn=e,Jt=t;else{if(t===null)throw Error(le(310));Jt=t,t={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},sn===null?Bt.memoizedState=sn=t:sn=sn.next=t}return sn}function So(t,e){return typeof e=="function"?e(t):e}function Ru(t){var e=ti(),n=e.queue;if(n===null)throw Error(le(311));n.lastRenderedReducer=t;var i=Jt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var h=c.lane;if((ts&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var p={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=p,a=i):l=l.next=p,Bt.lanes|=h,ns|=h}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,vi(i,e.memoizedState)||(Rn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Bt.lanes|=s,ns|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Cu(t){var e=ti(),n=e.queue;if(n===null)throw Error(le(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);vi(s,e.memoizedState)||(Rn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Tx(){}function Ax(t,e){var n=Bt,i=ti(),r=e(),s=!vi(i.memoizedState,r);if(s&&(i.memoizedState=r,Rn=!0),i=i.queue,Of(Nx.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||sn!==null&&sn.memoizedState.tag&1){if(n.flags|=2048,Mo(9,Cx.bind(null,n,i,r,e),void 0,null),an===null)throw Error(le(349));ts&30||Rx(n,e,r)}return r}function Rx(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Cx(t,e,n,i){e.value=n,e.getSnapshot=i,Px(e)&&Lx(t)}function Nx(t,e,n){return n(function(){Px(e)&&Lx(t)})}function Px(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!vi(t,n)}catch{return!0}}function Lx(t){var e=tr(t,1);e!==null&&xi(e,t,1,-1)}function pm(t){var e=bi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:So,lastRenderedState:t},e.queue=t,t=t.dispatch=FS.bind(null,Bt,t),[e.memoizedState,t]}function Mo(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Dx(){return ti().memoizedState}function Wl(t,e,n,i){var r=bi();Bt.flags|=t,r.memoizedState=Mo(1|e,n,void 0,i===void 0?null:i)}function $c(t,e,n,i){var r=ti();i=i===void 0?null:i;var s=void 0;if(Jt!==null){var a=Jt.memoizedState;if(s=a.destroy,i!==null&&Uf(i,a.deps)){r.memoizedState=Mo(e,n,s,i);return}}Bt.flags|=t,r.memoizedState=Mo(1|e,n,s,i)}function mm(t,e){return Wl(8390656,8,t,e)}function Of(t,e){return $c(2048,8,t,e)}function Ix(t,e){return $c(4,2,t,e)}function Ux(t,e){return $c(4,4,t,e)}function Fx(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function kx(t,e,n){return n=n!=null?n.concat([t]):null,$c(4,4,Fx.bind(null,e,t),n)}function Bf(){}function Ox(t,e){var n=ti();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Uf(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Bx(t,e){var n=ti();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Uf(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function zx(t,e,n){return ts&21?(vi(n,e)||(n=jg(),Bt.lanes|=n,ns|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Rn=!0),t.memoizedState=n)}function IS(t,e){var n=Et;Et=n!==0&&4>n?n:4,t(!0);var i=Au.transition;Au.transition={};try{t(!1),e()}finally{Et=n,Au.transition=i}}function Hx(){return ti().memoizedState}function US(t,e,n){var i=Tr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Gx(t))Vx(e,n);else if(n=Ex(t,e,n,i),n!==null){var r=_n();xi(n,t,i,r),Wx(n,e,i)}}function FS(t,e,n){var i=Tr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Gx(t))Vx(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,vi(o,a)){var l=e.interleaved;l===null?(r.next=r,Nf(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Ex(t,e,r,i),n!==null&&(r=_n(),xi(n,t,i,r),Wx(n,e,i))}}function Gx(t){var e=t.alternate;return t===Bt||e!==null&&e===Bt}function Vx(t,e){Qa=Ec=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Wx(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,gf(t,n)}}var wc={readContext:ei,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useInsertionEffect:un,useLayoutEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useMutableSource:un,useSyncExternalStore:un,useId:un,unstable_isNewReconciler:!1},kS={readContext:ei,useCallback:function(t,e){return bi().memoizedState=[t,e===void 0?null:e],t},useContext:ei,useEffect:mm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Wl(4194308,4,Fx.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Wl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Wl(4,2,t,e)},useMemo:function(t,e){var n=bi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=bi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=US.bind(null,Bt,t),[i.memoizedState,t]},useRef:function(t){var e=bi();return t={current:t},e.memoizedState=t},useState:pm,useDebugValue:Bf,useDeferredValue:function(t){return bi().memoizedState=t},useTransition:function(){var t=pm(!1),e=t[0];return t=IS.bind(null,t[1]),bi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Bt,r=bi();if(Dt){if(n===void 0)throw Error(le(407));n=n()}else{if(n=e(),an===null)throw Error(le(349));ts&30||Rx(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,mm(Nx.bind(null,i,s,t),[t]),i.flags|=2048,Mo(9,Cx.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=bi(),e=an.identifierPrefix;if(Dt){var n=qi,i=Yi;n=(i&~(1<<32-gi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=yo++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=DS++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},OS={readContext:ei,useCallback:Ox,useContext:ei,useEffect:Of,useImperativeHandle:kx,useInsertionEffect:Ix,useLayoutEffect:Ux,useMemo:Bx,useReducer:Ru,useRef:Dx,useState:function(){return Ru(So)},useDebugValue:Bf,useDeferredValue:function(t){var e=ti();return zx(e,Jt.memoizedState,t)},useTransition:function(){var t=Ru(So)[0],e=ti().memoizedState;return[t,e]},useMutableSource:Tx,useSyncExternalStore:Ax,useId:Hx,unstable_isNewReconciler:!1},BS={readContext:ei,useCallback:Ox,useContext:ei,useEffect:Of,useImperativeHandle:kx,useInsertionEffect:Ix,useLayoutEffect:Ux,useMemo:Bx,useReducer:Cu,useRef:Dx,useState:function(){return Cu(So)},useDebugValue:Bf,useDeferredValue:function(t){var e=ti();return Jt===null?e.memoizedState=t:zx(e,Jt.memoizedState,t)},useTransition:function(){var t=Cu(So)[0],e=ti().memoizedState;return[t,e]},useMutableSource:Tx,useSyncExternalStore:Ax,useId:Hx,unstable_isNewReconciler:!1};function ui(t,e){if(t&&t.defaultProps){e=zt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function $d(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:zt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Kc={isMounted:function(t){return(t=t._reactInternals)?us(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=_n(),r=Tr(t),s=Ki(i,r);s.payload=e,n!=null&&(s.callback=n),e=wr(t,s,r),e!==null&&(xi(e,t,r,i),Gl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=_n(),r=Tr(t),s=Ki(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=wr(t,s,r),e!==null&&(xi(e,t,r,i),Gl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=_n(),i=Tr(t),r=Ki(n,i);r.tag=2,e!=null&&(r.callback=e),e=wr(t,r,i),e!==null&&(xi(e,t,i,n),Gl(e,t,i))}};function gm(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!po(n,i)||!po(r,s):!0}function jx(t,e,n){var i=!1,r=Cr,s=e.contextType;return typeof s=="object"&&s!==null?s=ei(s):(r=Pn(e)?Qr:gn.current,i=e.contextTypes,s=(i=i!=null)?na(t,r):Cr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Kc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function xm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Kc.enqueueReplaceState(e,e.state,null)}function Kd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Pf(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ei(s):(s=Pn(e)?Qr:gn.current,r.context=na(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&($d(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Kc.enqueueReplaceState(r,r.state,null),Sc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function aa(t,e){try{var n="",i=e;do n+=fy(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Nu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Zd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var zS=typeof WeakMap=="function"?WeakMap:Map;function Xx(t,e,n){n=Ki(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Tc||(Tc=!0,oh=i),Zd(t,e)},n}function Yx(t,e,n){n=Ki(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Zd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Zd(t,e),typeof i!="function"&&(br===null?br=new Set([this]):br.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function vm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new zS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=e1.bind(null,t,e,n),e.then(t,t))}function _m(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function ym(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Ki(-1,1),e.tag=2,wr(n,e,1))),n.lanes|=1),t)}var HS=rr.ReactCurrentOwner,Rn=!1;function vn(t,e,n,i){e.child=t===null?Mx(e,null,n,i):ra(e,t.child,n,i)}function Sm(t,e,n,i,r){n=n.render;var s=e.ref;return Ks(e,r),i=Ff(t,e,n,i,s,r),n=kf(),t!==null&&!Rn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,nr(t,e,r)):(Dt&&n&&wf(e),e.flags|=1,vn(t,e,i,r),e.child)}function Mm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Yf(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,qx(t,e,s,i,r)):(t=ql(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:po,n(a,i)&&t.ref===e.ref)return nr(t,e,r)}return e.flags|=1,t=Ar(s,i),t.ref=e.ref,t.return=e,e.child=t}function qx(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(po(s,i)&&t.ref===e.ref)if(Rn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Rn=!0);else return e.lanes=t.lanes,nr(t,e,r)}return Jd(t,e,n,i,r)}function $x(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},At(Vs,zn),zn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,At(Vs,zn),zn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,At(Vs,zn),zn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,At(Vs,zn),zn|=i;return vn(t,e,r,n),e.child}function Kx(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Jd(t,e,n,i,r){var s=Pn(n)?Qr:gn.current;return s=na(e,s),Ks(e,r),n=Ff(t,e,n,i,s,r),i=kf(),t!==null&&!Rn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,nr(t,e,r)):(Dt&&i&&wf(e),e.flags|=1,vn(t,e,n,r),e.child)}function Em(t,e,n,i,r){if(Pn(n)){var s=!0;gc(e)}else s=!1;if(Ks(e,r),e.stateNode===null)jl(t,e),jx(e,n,i),Kd(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=ei(c):(c=Pn(n)?Qr:gn.current,c=na(e,c));var h=n.getDerivedStateFromProps,p=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function";p||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&xm(e,a,i,c),fr=!1;var u=e.memoizedState;a.state=u,Sc(e,i,a,r),l=e.memoizedState,o!==i||u!==l||Nn.current||fr?(typeof h=="function"&&($d(e,n,h,i),l=e.memoizedState),(o=fr||gm(e,n,o,i,u,l,c))?(p||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,wx(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:ui(e.type,o),a.props=c,p=e.pendingProps,u=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=ei(l):(l=Pn(n)?Qr:gn.current,l=na(e,l));var m=n.getDerivedStateFromProps;(h=typeof m=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==p||u!==l)&&xm(e,a,i,l),fr=!1,u=e.memoizedState,a.state=u,Sc(e,i,a,r);var x=e.memoizedState;o!==p||u!==x||Nn.current||fr?(typeof m=="function"&&($d(e,n,m,i),x=e.memoizedState),(c=fr||gm(e,n,c,i,u,x,l)||!1)?(h||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,x,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,x,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=x),a.props=i,a.state=x,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return Qd(t,e,n,i,s,r)}function Qd(t,e,n,i,r,s){Kx(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&lm(e,n,!1),nr(t,e,s);i=e.stateNode,HS.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=ra(e,t.child,null,s),e.child=ra(e,null,o,s)):vn(t,e,o,s),e.memoizedState=i.state,r&&lm(e,n,!0),e.child}function Zx(t){var e=t.stateNode;e.pendingContext?om(t,e.pendingContext,e.pendingContext!==e.context):e.context&&om(t,e.context,!1),Lf(t,e.containerInfo)}function wm(t,e,n,i,r){return ia(),Tf(r),e.flags|=256,vn(t,e,n,i),e.child}var eh={dehydrated:null,treeContext:null,retryLane:0};function th(t){return{baseLanes:t,cachePool:null,transitions:null}}function Jx(t,e,n){var i=e.pendingProps,r=kt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),At(kt,r&1),t===null)return Yd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Qc(a,i,0,null),t=Zr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=th(n),e.memoizedState=eh,t):zf(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return GS(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Ar(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Ar(o,s):(s=Zr(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?th(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=eh,i}return s=t.child,t=s.sibling,i=Ar(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function zf(t,e){return e=Qc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function nl(t,e,n,i){return i!==null&&Tf(i),ra(e,t.child,null,n),t=zf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function GS(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=Nu(Error(le(422))),nl(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Qc({mode:"visible",children:i.children},r,0,null),s=Zr(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ra(e,t.child,null,a),e.child.memoizedState=th(a),e.memoizedState=eh,s);if(!(e.mode&1))return nl(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(le(419)),i=Nu(s,i,void 0),nl(t,e,a,i)}if(o=(a&t.childLanes)!==0,Rn||o){if(i=an,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,tr(t,r),xi(i,t,r,-1))}return Xf(),i=Nu(Error(le(421))),nl(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=t1.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Gn=Er(r.nextSibling),Vn=e,Dt=!0,hi=null,t!==null&&($n[Kn++]=Yi,$n[Kn++]=qi,$n[Kn++]=es,Yi=t.id,qi=t.overflow,es=e),e=zf(e,i.children),e.flags|=4096,e)}function bm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),qd(t.return,e,n)}function Pu(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Qx(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(vn(t,e,i.children,n),i=kt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&bm(t,n,e);else if(t.tag===19)bm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(At(kt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Mc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Pu(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Mc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Pu(e,!0,n,null,s);break;case"together":Pu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function jl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function nr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ns|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(le(153));if(e.child!==null){for(t=e.child,n=Ar(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ar(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function VS(t,e,n){switch(e.tag){case 3:Zx(e),ia();break;case 5:bx(e);break;case 1:Pn(e.type)&&gc(e);break;case 4:Lf(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;At(_c,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(At(kt,kt.current&1),e.flags|=128,null):n&e.child.childLanes?Jx(t,e,n):(At(kt,kt.current&1),t=nr(t,e,n),t!==null?t.sibling:null);At(kt,kt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Qx(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),At(kt,kt.current),i)break;return null;case 22:case 23:return e.lanes=0,$x(t,e,n)}return nr(t,e,n)}var ev,nh,tv,nv;ev=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};nh=function(){};tv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,$r(Pi.current);var s=null;switch(n){case"input":r=wd(t,r),i=wd(t,i),s=[];break;case"select":r=zt({},r,{value:void 0}),i=zt({},i,{value:void 0}),s=[];break;case"textarea":r=Ad(t,r),i=Ad(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=pc)}Cd(n,i);var a;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(ao.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(ao.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Nt("scroll",t),s||o===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};nv=function(t,e,n,i){n!==i&&(e.flags|=4)};function Da(t,e){if(!Dt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function dn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function WS(t,e,n){var i=e.pendingProps;switch(bf(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dn(e),null;case 1:return Pn(e.type)&&mc(),dn(e),null;case 3:return i=e.stateNode,sa(),Lt(Nn),Lt(gn),If(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(el(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,hi!==null&&(uh(hi),hi=null))),nh(t,e),dn(e),null;case 5:Df(e);var r=$r(_o.current);if(n=e.type,t!==null&&e.stateNode!=null)tv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(le(166));return dn(e),null}if(t=$r(Pi.current),el(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Ai]=e,i[xo]=s,t=(e.mode&1)!==0,n){case"dialog":Nt("cancel",i),Nt("close",i);break;case"iframe":case"object":case"embed":Nt("load",i);break;case"video":case"audio":for(r=0;r<Wa.length;r++)Nt(Wa[r],i);break;case"source":Nt("error",i);break;case"img":case"image":case"link":Nt("error",i),Nt("load",i);break;case"details":Nt("toggle",i);break;case"input":Ip(i,s),Nt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Nt("invalid",i);break;case"textarea":Fp(i,s),Nt("invalid",i)}Cd(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Qo(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Qo(i.textContent,o,t),r=["children",""+o]):ao.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Nt("scroll",i)}switch(n){case"input":jo(i),Up(i,s,!0);break;case"textarea":jo(i),kp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=pc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Ng(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Ai]=e,t[xo]=i,ev(t,e,!1,!1),e.stateNode=t;e:{switch(a=Nd(n,i),n){case"dialog":Nt("cancel",t),Nt("close",t),r=i;break;case"iframe":case"object":case"embed":Nt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Wa.length;r++)Nt(Wa[r],t);r=i;break;case"source":Nt("error",t),r=i;break;case"img":case"image":case"link":Nt("error",t),Nt("load",t),r=i;break;case"details":Nt("toggle",t),r=i;break;case"input":Ip(t,i),r=wd(t,i),Nt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=zt({},i,{value:void 0}),Nt("invalid",t);break;case"textarea":Fp(t,i),r=Ad(t,i),Nt("invalid",t);break;default:r=i}Cd(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Dg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Pg(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&oo(t,l):typeof l=="number"&&oo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ao.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Nt("scroll",t):l!=null&&uf(t,s,l,a))}switch(n){case"input":jo(t),Up(t,i,!1);break;case"textarea":jo(t),kp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Rr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Xs(t,!!i.multiple,s,!1):i.defaultValue!=null&&Xs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=pc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return dn(e),null;case 6:if(t&&e.stateNode!=null)nv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(le(166));if(n=$r(_o.current),$r(Pi.current),el(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ai]=e,(s=i.nodeValue!==n)&&(t=Vn,t!==null))switch(t.tag){case 3:Qo(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Qo(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ai]=e,e.stateNode=i}return dn(e),null;case 13:if(Lt(kt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Dt&&Gn!==null&&e.mode&1&&!(e.flags&128))yx(),ia(),e.flags|=98560,s=!1;else if(s=el(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(le(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(le(317));s[Ai]=e}else ia(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;dn(e),s=!1}else hi!==null&&(uh(hi),hi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||kt.current&1?Qt===0&&(Qt=3):Xf())),e.updateQueue!==null&&(e.flags|=4),dn(e),null);case 4:return sa(),nh(t,e),t===null&&mo(e.stateNode.containerInfo),dn(e),null;case 10:return Cf(e.type._context),dn(e),null;case 17:return Pn(e.type)&&mc(),dn(e),null;case 19:if(Lt(kt),s=e.memoizedState,s===null)return dn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Da(s,!1);else{if(Qt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Mc(t),a!==null){for(e.flags|=128,Da(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return At(kt,kt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Xt()>oa&&(e.flags|=128,i=!0,Da(s,!1),e.lanes=4194304)}else{if(!i)if(t=Mc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Da(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Dt)return dn(e),null}else 2*Xt()-s.renderingStartTime>oa&&n!==1073741824&&(e.flags|=128,i=!0,Da(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Xt(),e.sibling=null,n=kt.current,At(kt,i?n&1|2:n&1),e):(dn(e),null);case 22:case 23:return jf(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?zn&1073741824&&(dn(e),e.subtreeFlags&6&&(e.flags|=8192)):dn(e),null;case 24:return null;case 25:return null}throw Error(le(156,e.tag))}function jS(t,e){switch(bf(e),e.tag){case 1:return Pn(e.type)&&mc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return sa(),Lt(Nn),Lt(gn),If(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Df(e),null;case 13:if(Lt(kt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(le(340));ia()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Lt(kt),null;case 4:return sa(),null;case 10:return Cf(e.type._context),null;case 22:case 23:return jf(),null;case 24:return null;default:return null}}var il=!1,pn=!1,XS=typeof WeakSet=="function"?WeakSet:Set,Ne=null;function Gs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Gt(t,e,i)}else n.current=null}function ih(t,e,n){try{n()}catch(i){Gt(t,e,i)}}var Tm=!1;function YS(t,e){if(zd=dc,t=ox(),Ef(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,h=0,p=t,u=null;t:for(;;){for(var m;p!==n||r!==0&&p.nodeType!==3||(o=a+r),p!==s||i!==0&&p.nodeType!==3||(l=a+i),p.nodeType===3&&(a+=p.nodeValue.length),(m=p.firstChild)!==null;)u=p,p=m;for(;;){if(p===t)break t;if(u===n&&++c===r&&(o=a),u===s&&++h===i&&(l=a),(m=p.nextSibling)!==null)break;p=u,u=p.parentNode}p=m}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Hd={focusedElem:t,selectionRange:n},dc=!1,Ne=e;Ne!==null;)if(e=Ne,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ne=t;else for(;Ne!==null;){e=Ne;try{var x=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var S=x.memoizedProps,_=x.memoizedState,f=e.stateNode,v=f.getSnapshotBeforeUpdate(e.elementType===e.type?S:ui(e.type,S),_);f.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(le(163))}}catch(M){Gt(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Ne=t;break}Ne=e.return}return x=Tm,Tm=!1,x}function eo(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&ih(e,n,s)}r=r.next}while(r!==i)}}function Zc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function rh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function iv(t){var e=t.alternate;e!==null&&(t.alternate=null,iv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ai],delete e[xo],delete e[Wd],delete e[CS],delete e[NS])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function rv(t){return t.tag===5||t.tag===3||t.tag===4}function Am(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||rv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function sh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=pc));else if(i!==4&&(t=t.child,t!==null))for(sh(t,e,n),t=t.sibling;t!==null;)sh(t,e,n),t=t.sibling}function ah(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(ah(t,e,n),t=t.sibling;t!==null;)ah(t,e,n),t=t.sibling}var on=null,di=!1;function or(t,e,n){for(n=n.child;n!==null;)sv(t,e,n),n=n.sibling}function sv(t,e,n){if(Ni&&typeof Ni.onCommitFiberUnmount=="function")try{Ni.onCommitFiberUnmount(Vc,n)}catch{}switch(n.tag){case 5:pn||Gs(n,e);case 6:var i=on,r=di;on=null,or(t,e,n),on=i,di=r,on!==null&&(di?(t=on,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):on.removeChild(n.stateNode));break;case 18:on!==null&&(di?(t=on,n=n.stateNode,t.nodeType===8?wu(t.parentNode,n):t.nodeType===1&&wu(t,n),ho(t)):wu(on,n.stateNode));break;case 4:i=on,r=di,on=n.stateNode.containerInfo,di=!0,or(t,e,n),on=i,di=r;break;case 0:case 11:case 14:case 15:if(!pn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&ih(n,e,a),r=r.next}while(r!==i)}or(t,e,n);break;case 1:if(!pn&&(Gs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Gt(n,e,o)}or(t,e,n);break;case 21:or(t,e,n);break;case 22:n.mode&1?(pn=(i=pn)||n.memoizedState!==null,or(t,e,n),pn=i):or(t,e,n);break;default:or(t,e,n)}}function Rm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new XS),e.forEach(function(i){var r=n1.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function si(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:on=o.stateNode,di=!1;break e;case 3:on=o.stateNode.containerInfo,di=!0;break e;case 4:on=o.stateNode.containerInfo,di=!0;break e}o=o.return}if(on===null)throw Error(le(160));sv(s,a,r),on=null,di=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Gt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)av(e,t),e=e.sibling}function av(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(si(e,t),Si(t),i&4){try{eo(3,t,t.return),Zc(3,t)}catch(S){Gt(t,t.return,S)}try{eo(5,t,t.return)}catch(S){Gt(t,t.return,S)}}break;case 1:si(e,t),Si(t),i&512&&n!==null&&Gs(n,n.return);break;case 5:if(si(e,t),Si(t),i&512&&n!==null&&Gs(n,n.return),t.flags&32){var r=t.stateNode;try{oo(r,"")}catch(S){Gt(t,t.return,S)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Rg(r,s),Nd(o,a);var c=Nd(o,s);for(a=0;a<l.length;a+=2){var h=l[a],p=l[a+1];h==="style"?Dg(r,p):h==="dangerouslySetInnerHTML"?Pg(r,p):h==="children"?oo(r,p):uf(r,h,p,c)}switch(o){case"input":bd(r,s);break;case"textarea":Cg(r,s);break;case"select":var u=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?Xs(r,!!s.multiple,m,!1):u!==!!s.multiple&&(s.defaultValue!=null?Xs(r,!!s.multiple,s.defaultValue,!0):Xs(r,!!s.multiple,s.multiple?[]:"",!1))}r[xo]=s}catch(S){Gt(t,t.return,S)}}break;case 6:if(si(e,t),Si(t),i&4){if(t.stateNode===null)throw Error(le(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(S){Gt(t,t.return,S)}}break;case 3:if(si(e,t),Si(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ho(e.containerInfo)}catch(S){Gt(t,t.return,S)}break;case 4:si(e,t),Si(t);break;case 13:si(e,t),Si(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Vf=Xt())),i&4&&Rm(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(pn=(c=pn)||h,si(e,t),pn=c):si(e,t),Si(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!h&&t.mode&1)for(Ne=t,h=t.child;h!==null;){for(p=Ne=h;Ne!==null;){switch(u=Ne,m=u.child,u.tag){case 0:case 11:case 14:case 15:eo(4,u,u.return);break;case 1:Gs(u,u.return);var x=u.stateNode;if(typeof x.componentWillUnmount=="function"){i=u,n=u.return;try{e=i,x.props=e.memoizedProps,x.state=e.memoizedState,x.componentWillUnmount()}catch(S){Gt(i,n,S)}}break;case 5:Gs(u,u.return);break;case 22:if(u.memoizedState!==null){Nm(p);continue}}m!==null?(m.return=u,Ne=m):Nm(p)}h=h.sibling}e:for(h=null,p=t;;){if(p.tag===5){if(h===null){h=p;try{r=p.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=p.stateNode,l=p.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Lg("display",a))}catch(S){Gt(t,t.return,S)}}}else if(p.tag===6){if(h===null)try{p.stateNode.nodeValue=c?"":p.memoizedProps}catch(S){Gt(t,t.return,S)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;h===p&&(h=null),p=p.return}h===p&&(h=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:si(e,t),Si(t),i&4&&Rm(t);break;case 21:break;default:si(e,t),Si(t)}}function Si(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(rv(n)){var i=n;break e}n=n.return}throw Error(le(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(oo(r,""),i.flags&=-33);var s=Am(t);ah(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Am(t);sh(t,o,a);break;default:throw Error(le(161))}}catch(l){Gt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function qS(t,e,n){Ne=t,ov(t)}function ov(t,e,n){for(var i=(t.mode&1)!==0;Ne!==null;){var r=Ne,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||il;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||pn;o=il;var c=pn;if(il=a,(pn=l)&&!c)for(Ne=r;Ne!==null;)a=Ne,l=a.child,a.tag===22&&a.memoizedState!==null?Pm(r):l!==null?(l.return=a,Ne=l):Pm(r);for(;s!==null;)Ne=s,ov(s),s=s.sibling;Ne=r,il=o,pn=c}Cm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ne=s):Cm(t)}}function Cm(t){for(;Ne!==null;){var e=Ne;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:pn||Zc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!pn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:ui(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&fm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}fm(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var p=h.dehydrated;p!==null&&ho(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(le(163))}pn||e.flags&512&&rh(e)}catch(u){Gt(e,e.return,u)}}if(e===t){Ne=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ne=n;break}Ne=e.return}}function Nm(t){for(;Ne!==null;){var e=Ne;if(e===t){Ne=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ne=n;break}Ne=e.return}}function Pm(t){for(;Ne!==null;){var e=Ne;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Zc(4,e)}catch(l){Gt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Gt(e,r,l)}}var s=e.return;try{rh(e)}catch(l){Gt(e,s,l)}break;case 5:var a=e.return;try{rh(e)}catch(l){Gt(e,a,l)}}}catch(l){Gt(e,e.return,l)}if(e===t){Ne=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ne=o;break}Ne=e.return}}var $S=Math.ceil,bc=rr.ReactCurrentDispatcher,Hf=rr.ReactCurrentOwner,Qn=rr.ReactCurrentBatchConfig,mt=0,an=null,$t=null,ln=0,zn=0,Vs=Ir(0),Qt=0,Eo=null,ns=0,Jc=0,Gf=0,to=null,An=null,Vf=0,oa=1/0,Vi=null,Tc=!1,oh=null,br=null,rl=!1,_r=null,Ac=0,no=0,lh=null,Xl=-1,Yl=0;function _n(){return mt&6?Xt():Xl!==-1?Xl:Xl=Xt()}function Tr(t){return t.mode&1?mt&2&&ln!==0?ln&-ln:LS.transition!==null?(Yl===0&&(Yl=jg()),Yl):(t=Et,t!==0||(t=window.event,t=t===void 0?16:Jg(t.type)),t):1}function xi(t,e,n,i){if(50<no)throw no=0,lh=null,Error(le(185));Lo(t,n,i),(!(mt&2)||t!==an)&&(t===an&&(!(mt&2)&&(Jc|=n),Qt===4&&mr(t,ln)),Ln(t,i),n===1&&mt===0&&!(e.mode&1)&&(oa=Xt()+500,qc&&Ur()))}function Ln(t,e){var n=t.callbackNode;Ly(t,e);var i=uc(t,t===an?ln:0);if(i===0)n!==null&&zp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&zp(n),e===1)t.tag===0?PS(Lm.bind(null,t)):xx(Lm.bind(null,t)),AS(function(){!(mt&6)&&Ur()}),n=null;else{switch(Xg(i)){case 1:n=mf;break;case 4:n=Vg;break;case 16:n=cc;break;case 536870912:n=Wg;break;default:n=cc}n=mv(n,lv.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function lv(t,e){if(Xl=-1,Yl=0,mt&6)throw Error(le(327));var n=t.callbackNode;if(Zs()&&t.callbackNode!==n)return null;var i=uc(t,t===an?ln:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Rc(t,i);else{e=i;var r=mt;mt|=2;var s=uv();(an!==t||ln!==e)&&(Vi=null,oa=Xt()+500,Kr(t,e));do try{JS();break}catch(o){cv(t,o)}while(!0);Rf(),bc.current=s,mt=r,$t!==null?e=0:(an=null,ln=0,e=Qt)}if(e!==0){if(e===2&&(r=Ud(t),r!==0&&(i=r,e=ch(t,r))),e===1)throw n=Eo,Kr(t,0),mr(t,i),Ln(t,Xt()),n;if(e===6)mr(t,i);else{if(r=t.current.alternate,!(i&30)&&!KS(r)&&(e=Rc(t,i),e===2&&(s=Ud(t),s!==0&&(i=s,e=ch(t,s))),e===1))throw n=Eo,Kr(t,0),mr(t,i),Ln(t,Xt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(le(345));case 2:Xr(t,An,Vi);break;case 3:if(mr(t,i),(i&130023424)===i&&(e=Vf+500-Xt(),10<e)){if(uc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){_n(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Vd(Xr.bind(null,t,An,Vi),e);break}Xr(t,An,Vi);break;case 4:if(mr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-gi(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Xt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*$S(i/1960))-i,10<i){t.timeoutHandle=Vd(Xr.bind(null,t,An,Vi),i);break}Xr(t,An,Vi);break;case 5:Xr(t,An,Vi);break;default:throw Error(le(329))}}}return Ln(t,Xt()),t.callbackNode===n?lv.bind(null,t):null}function ch(t,e){var n=to;return t.current.memoizedState.isDehydrated&&(Kr(t,e).flags|=256),t=Rc(t,e),t!==2&&(e=An,An=n,e!==null&&uh(e)),t}function uh(t){An===null?An=t:An.push.apply(An,t)}function KS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!vi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function mr(t,e){for(e&=~Gf,e&=~Jc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-gi(e),i=1<<n;t[n]=-1,e&=~i}}function Lm(t){if(mt&6)throw Error(le(327));Zs();var e=uc(t,0);if(!(e&1))return Ln(t,Xt()),null;var n=Rc(t,e);if(t.tag!==0&&n===2){var i=Ud(t);i!==0&&(e=i,n=ch(t,i))}if(n===1)throw n=Eo,Kr(t,0),mr(t,e),Ln(t,Xt()),n;if(n===6)throw Error(le(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Xr(t,An,Vi),Ln(t,Xt()),null}function Wf(t,e){var n=mt;mt|=1;try{return t(e)}finally{mt=n,mt===0&&(oa=Xt()+500,qc&&Ur())}}function is(t){_r!==null&&_r.tag===0&&!(mt&6)&&Zs();var e=mt;mt|=1;var n=Qn.transition,i=Et;try{if(Qn.transition=null,Et=1,t)return t()}finally{Et=i,Qn.transition=n,mt=e,!(mt&6)&&Ur()}}function jf(){zn=Vs.current,Lt(Vs)}function Kr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,TS(n)),$t!==null)for(n=$t.return;n!==null;){var i=n;switch(bf(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&mc();break;case 3:sa(),Lt(Nn),Lt(gn),If();break;case 5:Df(i);break;case 4:sa();break;case 13:Lt(kt);break;case 19:Lt(kt);break;case 10:Cf(i.type._context);break;case 22:case 23:jf()}n=n.return}if(an=t,$t=t=Ar(t.current,null),ln=zn=e,Qt=0,Eo=null,Gf=Jc=ns=0,An=to=null,qr!==null){for(e=0;e<qr.length;e++)if(n=qr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}qr=null}return t}function cv(t,e){do{var n=$t;try{if(Rf(),Vl.current=wc,Ec){for(var i=Bt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Ec=!1}if(ts=0,sn=Jt=Bt=null,Qa=!1,yo=0,Hf.current=null,n===null||n.return===null){Qt=1,Eo=e,$t=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=ln,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=o,p=h.tag;if(!(h.mode&1)&&(p===0||p===11||p===15)){var u=h.alternate;u?(h.updateQueue=u.updateQueue,h.memoizedState=u.memoizedState,h.lanes=u.lanes):(h.updateQueue=null,h.memoizedState=null)}var m=_m(a);if(m!==null){m.flags&=-257,ym(m,a,o,s,e),m.mode&1&&vm(s,c,e),e=m,l=c;var x=e.updateQueue;if(x===null){var S=new Set;S.add(l),e.updateQueue=S}else x.add(l);break e}else{if(!(e&1)){vm(s,c,e),Xf();break e}l=Error(le(426))}}else if(Dt&&o.mode&1){var _=_m(a);if(_!==null){!(_.flags&65536)&&(_.flags|=256),ym(_,a,o,s,e),Tf(aa(l,o));break e}}s=l=aa(l,o),Qt!==4&&(Qt=2),to===null?to=[s]:to.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=Xx(s,l,e);hm(s,f);break e;case 1:o=l;var v=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(br===null||!br.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=Yx(s,o,e);hm(s,M);break e}}s=s.return}while(s!==null)}hv(n)}catch(A){e=A,$t===n&&n!==null&&($t=n=n.return);continue}break}while(!0)}function uv(){var t=bc.current;return bc.current=wc,t===null?wc:t}function Xf(){(Qt===0||Qt===3||Qt===2)&&(Qt=4),an===null||!(ns&268435455)&&!(Jc&268435455)||mr(an,ln)}function Rc(t,e){var n=mt;mt|=2;var i=uv();(an!==t||ln!==e)&&(Vi=null,Kr(t,e));do try{ZS();break}catch(r){cv(t,r)}while(!0);if(Rf(),mt=n,bc.current=i,$t!==null)throw Error(le(261));return an=null,ln=0,Qt}function ZS(){for(;$t!==null;)dv($t)}function JS(){for(;$t!==null&&!Ey();)dv($t)}function dv(t){var e=pv(t.alternate,t,zn);t.memoizedProps=t.pendingProps,e===null?hv(t):$t=e,Hf.current=null}function hv(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=jS(n,e),n!==null){n.flags&=32767,$t=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Qt=6,$t=null;return}}else if(n=WS(n,e,zn),n!==null){$t=n;return}if(e=e.sibling,e!==null){$t=e;return}$t=e=t}while(e!==null);Qt===0&&(Qt=5)}function Xr(t,e,n){var i=Et,r=Qn.transition;try{Qn.transition=null,Et=1,QS(t,e,n,i)}finally{Qn.transition=r,Et=i}return null}function QS(t,e,n,i){do Zs();while(_r!==null);if(mt&6)throw Error(le(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(le(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(Dy(t,s),t===an&&($t=an=null,ln=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||rl||(rl=!0,mv(cc,function(){return Zs(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Qn.transition,Qn.transition=null;var a=Et;Et=1;var o=mt;mt|=4,Hf.current=null,YS(t,n),av(n,t),_S(Hd),dc=!!zd,Hd=zd=null,t.current=n,qS(n),wy(),mt=o,Et=a,Qn.transition=s}else t.current=n;if(rl&&(rl=!1,_r=t,Ac=r),s=t.pendingLanes,s===0&&(br=null),Ay(n.stateNode),Ln(t,Xt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Tc)throw Tc=!1,t=oh,oh=null,t;return Ac&1&&t.tag!==0&&Zs(),s=t.pendingLanes,s&1?t===lh?no++:(no=0,lh=t):no=0,Ur(),null}function Zs(){if(_r!==null){var t=Xg(Ac),e=Qn.transition,n=Et;try{if(Qn.transition=null,Et=16>t?16:t,_r===null)var i=!1;else{if(t=_r,_r=null,Ac=0,mt&6)throw Error(le(331));var r=mt;for(mt|=4,Ne=t.current;Ne!==null;){var s=Ne,a=s.child;if(Ne.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Ne=c;Ne!==null;){var h=Ne;switch(h.tag){case 0:case 11:case 15:eo(8,h,s)}var p=h.child;if(p!==null)p.return=h,Ne=p;else for(;Ne!==null;){h=Ne;var u=h.sibling,m=h.return;if(iv(h),h===c){Ne=null;break}if(u!==null){u.return=m,Ne=u;break}Ne=m}}}var x=s.alternate;if(x!==null){var S=x.child;if(S!==null){x.child=null;do{var _=S.sibling;S.sibling=null,S=_}while(S!==null)}}Ne=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Ne=a;else e:for(;Ne!==null;){if(s=Ne,s.flags&2048)switch(s.tag){case 0:case 11:case 15:eo(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Ne=f;break e}Ne=s.return}}var v=t.current;for(Ne=v;Ne!==null;){a=Ne;var y=a.child;if(a.subtreeFlags&2064&&y!==null)y.return=a,Ne=y;else e:for(a=v;Ne!==null;){if(o=Ne,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Zc(9,o)}}catch(A){Gt(o,o.return,A)}if(o===a){Ne=null;break e}var M=o.sibling;if(M!==null){M.return=o.return,Ne=M;break e}Ne=o.return}}if(mt=r,Ur(),Ni&&typeof Ni.onPostCommitFiberRoot=="function")try{Ni.onPostCommitFiberRoot(Vc,t)}catch{}i=!0}return i}finally{Et=n,Qn.transition=e}}return!1}function Dm(t,e,n){e=aa(n,e),e=Xx(t,e,1),t=wr(t,e,1),e=_n(),t!==null&&(Lo(t,1,e),Ln(t,e))}function Gt(t,e,n){if(t.tag===3)Dm(t,t,n);else for(;e!==null;){if(e.tag===3){Dm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(br===null||!br.has(i))){t=aa(n,t),t=Yx(e,t,1),e=wr(e,t,1),t=_n(),e!==null&&(Lo(e,1,t),Ln(e,t));break}}e=e.return}}function e1(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=_n(),t.pingedLanes|=t.suspendedLanes&n,an===t&&(ln&n)===n&&(Qt===4||Qt===3&&(ln&130023424)===ln&&500>Xt()-Vf?Kr(t,0):Gf|=n),Ln(t,e)}function fv(t,e){e===0&&(t.mode&1?(e=qo,qo<<=1,!(qo&130023424)&&(qo=4194304)):e=1);var n=_n();t=tr(t,e),t!==null&&(Lo(t,e,n),Ln(t,n))}function t1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),fv(t,n)}function n1(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(le(314))}i!==null&&i.delete(e),fv(t,n)}var pv;pv=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Nn.current)Rn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Rn=!1,VS(t,e,n);Rn=!!(t.flags&131072)}else Rn=!1,Dt&&e.flags&1048576&&vx(e,vc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;jl(t,e),t=e.pendingProps;var r=na(e,gn.current);Ks(e,n),r=Ff(null,e,i,t,r,n);var s=kf();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Pn(i)?(s=!0,gc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Pf(e),r.updater=Kc,e.stateNode=r,r._reactInternals=e,Kd(e,i,t,n),e=Qd(null,e,i,!0,s,n)):(e.tag=0,Dt&&s&&wf(e),vn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(jl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=r1(i),t=ui(i,t),r){case 0:e=Jd(null,e,i,t,n);break e;case 1:e=Em(null,e,i,t,n);break e;case 11:e=Sm(null,e,i,t,n);break e;case 14:e=Mm(null,e,i,ui(i.type,t),n);break e}throw Error(le(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ui(i,r),Jd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ui(i,r),Em(t,e,i,r,n);case 3:e:{if(Zx(e),t===null)throw Error(le(387));i=e.pendingProps,s=e.memoizedState,r=s.element,wx(t,e),Sc(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=aa(Error(le(423)),e),e=wm(t,e,i,n,r);break e}else if(i!==r){r=aa(Error(le(424)),e),e=wm(t,e,i,n,r);break e}else for(Gn=Er(e.stateNode.containerInfo.firstChild),Vn=e,Dt=!0,hi=null,n=Mx(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ia(),i===r){e=nr(t,e,n);break e}vn(t,e,i,n)}e=e.child}return e;case 5:return bx(e),t===null&&Yd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Gd(i,r)?a=null:s!==null&&Gd(i,s)&&(e.flags|=32),Kx(t,e),vn(t,e,a,n),e.child;case 6:return t===null&&Yd(e),null;case 13:return Jx(t,e,n);case 4:return Lf(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ra(e,null,i,n):vn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ui(i,r),Sm(t,e,i,r,n);case 7:return vn(t,e,e.pendingProps,n),e.child;case 8:return vn(t,e,e.pendingProps.children,n),e.child;case 12:return vn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,At(_c,i._currentValue),i._currentValue=a,s!==null)if(vi(s.value,a)){if(s.children===r.children&&!Nn.current){e=nr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Ki(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),qd(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(le(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),qd(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}vn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ks(e,n),r=ei(r),i=i(r),e.flags|=1,vn(t,e,i,n),e.child;case 14:return i=e.type,r=ui(i,e.pendingProps),r=ui(i.type,r),Mm(t,e,i,r,n);case 15:return qx(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ui(i,r),jl(t,e),e.tag=1,Pn(i)?(t=!0,gc(e)):t=!1,Ks(e,n),jx(e,i,r),Kd(e,i,r,n),Qd(null,e,i,!0,t,n);case 19:return Qx(t,e,n);case 22:return $x(t,e,n)}throw Error(le(156,e.tag))};function mv(t,e){return Gg(t,e)}function i1(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(t,e,n,i){return new i1(t,e,n,i)}function Yf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function r1(t){if(typeof t=="function")return Yf(t)?1:0;if(t!=null){if(t=t.$$typeof,t===hf)return 11;if(t===ff)return 14}return 2}function Ar(t,e){var n=t.alternate;return n===null?(n=Jn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function ql(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")Yf(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Ds:return Zr(n.children,r,s,e);case df:a=8,r|=8;break;case yd:return t=Jn(12,n,e,r|2),t.elementType=yd,t.lanes=s,t;case Sd:return t=Jn(13,n,e,r),t.elementType=Sd,t.lanes=s,t;case Md:return t=Jn(19,n,e,r),t.elementType=Md,t.lanes=s,t;case bg:return Qc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Eg:a=10;break e;case wg:a=9;break e;case hf:a=11;break e;case ff:a=14;break e;case hr:a=16,i=null;break e}throw Error(le(130,t==null?t:typeof t,""))}return e=Jn(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Zr(t,e,n,i){return t=Jn(7,t,i,e),t.lanes=n,t}function Qc(t,e,n,i){return t=Jn(22,t,i,e),t.elementType=bg,t.lanes=n,t.stateNode={isHidden:!1},t}function Lu(t,e,n){return t=Jn(6,t,null,e),t.lanes=n,t}function Du(t,e,n){return e=Jn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function s1(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=fu(0),this.expirationTimes=fu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function qf(t,e,n,i,r,s,a,o,l){return t=new s1(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Jn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Pf(s),t}function a1(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ls,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function gv(t){if(!t)return Cr;t=t._reactInternals;e:{if(us(t)!==t||t.tag!==1)throw Error(le(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Pn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(le(171))}if(t.tag===1){var n=t.type;if(Pn(n))return gx(t,n,e)}return e}function xv(t,e,n,i,r,s,a,o,l){return t=qf(n,i,!0,t,r,s,a,o,l),t.context=gv(null),n=t.current,i=_n(),r=Tr(n),s=Ki(i,r),s.callback=e??null,wr(n,s,r),t.current.lanes=r,Lo(t,r,i),Ln(t,i),t}function eu(t,e,n,i){var r=e.current,s=_n(),a=Tr(r);return n=gv(n),e.context===null?e.context=n:e.pendingContext=n,e=Ki(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=wr(r,e,a),t!==null&&(xi(t,r,a,s),Gl(t,r,a)),a}function Cc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Im(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function $f(t,e){Im(t,e),(t=t.alternate)&&Im(t,e)}function o1(){return null}var vv=typeof reportError=="function"?reportError:function(t){console.error(t)};function Kf(t){this._internalRoot=t}tu.prototype.render=Kf.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(le(409));eu(t,e,null,null)};tu.prototype.unmount=Kf.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;is(function(){eu(null,t,null,null)}),e[er]=null}};function tu(t){this._internalRoot=t}tu.prototype.unstable_scheduleHydration=function(t){if(t){var e=$g();t={blockedOn:null,target:t,priority:e};for(var n=0;n<pr.length&&e!==0&&e<pr[n].priority;n++);pr.splice(n,0,t),n===0&&Zg(t)}};function Zf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function nu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Um(){}function l1(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Cc(a);s.call(c)}}var a=xv(e,i,t,0,null,!1,!1,"",Um);return t._reactRootContainer=a,t[er]=a.current,mo(t.nodeType===8?t.parentNode:t),is(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=Cc(l);o.call(c)}}var l=qf(t,0,!1,null,null,!1,!1,"",Um);return t._reactRootContainer=l,t[er]=l.current,mo(t.nodeType===8?t.parentNode:t),is(function(){eu(e,l,n,i)}),l}function iu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Cc(a);o.call(l)}}eu(e,a,t,r)}else a=l1(n,e,t,r,i);return Cc(a)}Yg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Va(e.pendingLanes);n!==0&&(gf(e,n|1),Ln(e,Xt()),!(mt&6)&&(oa=Xt()+500,Ur()))}break;case 13:is(function(){var i=tr(t,1);if(i!==null){var r=_n();xi(i,t,1,r)}}),$f(t,1)}};xf=function(t){if(t.tag===13){var e=tr(t,134217728);if(e!==null){var n=_n();xi(e,t,134217728,n)}$f(t,134217728)}};qg=function(t){if(t.tag===13){var e=Tr(t),n=tr(t,e);if(n!==null){var i=_n();xi(n,t,e,i)}$f(t,e)}};$g=function(){return Et};Kg=function(t,e){var n=Et;try{return Et=t,e()}finally{Et=n}};Ld=function(t,e,n){switch(e){case"input":if(bd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Yc(i);if(!r)throw Error(le(90));Ag(i),bd(i,r)}}}break;case"textarea":Cg(t,n);break;case"select":e=n.value,e!=null&&Xs(t,!!n.multiple,e,!1)}};Fg=Wf;kg=is;var c1={usingClientEntryPoint:!1,Events:[Io,ks,Yc,Ig,Ug,Wf]},Ia={findFiberByHostInstance:Yr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},u1={bundleType:Ia.bundleType,version:Ia.version,rendererPackageName:Ia.rendererPackageName,rendererConfig:Ia.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:rr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=zg(t),t===null?null:t.stateNode},findFiberByHostInstance:Ia.findFiberByHostInstance||o1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sl.isDisabled&&sl.supportsFiber)try{Vc=sl.inject(u1),Ni=sl}catch{}}jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=c1;jn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zf(e))throw Error(le(200));return a1(t,e,null,n)};jn.createRoot=function(t,e){if(!Zf(t))throw Error(le(299));var n=!1,i="",r=vv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=qf(t,1,!1,null,null,n,!1,i,r),t[er]=e.current,mo(t.nodeType===8?t.parentNode:t),new Kf(e)};jn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(le(188)):(t=Object.keys(t).join(","),Error(le(268,t)));return t=zg(e),t=t===null?null:t.stateNode,t};jn.flushSync=function(t){return is(t)};jn.hydrate=function(t,e,n){if(!nu(e))throw Error(le(200));return iu(null,t,e,!0,n)};jn.hydrateRoot=function(t,e,n){if(!Zf(t))throw Error(le(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=vv;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=xv(e,null,t,1,n??null,r,!1,s,a),t[er]=e.current,mo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new tu(e)};jn.render=function(t,e,n){if(!nu(e))throw Error(le(200));return iu(null,t,e,!1,n)};jn.unmountComponentAtNode=function(t){if(!nu(t))throw Error(le(40));return t._reactRootContainer?(is(function(){iu(null,null,t,!1,function(){t._reactRootContainer=null,t[er]=null})}),!0):!1};jn.unstable_batchedUpdates=Wf;jn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!nu(n))throw Error(le(200));if(t==null||t._reactInternals===void 0)throw Error(le(38));return iu(t,e,n,!1,i)};jn.version="18.3.1-next-f1338f8080-20240426";function _v(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_v)}catch(t){console.error(t)}}_v(),_g.exports=jn;var d1=_g.exports,yv,Fm=d1;yv=Fm.createRoot,Fm.hydrateRoot;/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h1=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Sv=(...t)=>t.filter((e,n,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var f1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p1=ke.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:r="",children:s,iconNode:a,...o},l)=>ke.createElement("svg",{ref:l,...f1,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:Sv("lucide",r),...o},[...a.map(([c,h])=>ke.createElement(c,h)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gt=(t,e)=>{const n=ke.forwardRef(({className:i,...r},s)=>ke.createElement(p1,{ref:s,iconNode:e,className:Sv(`lucide-${h1(t)}`,i),...r}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=gt("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m1=gt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=gt("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=gt("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v1=gt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $l=gt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=gt("CirclePlay",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polygon",{points:"10 8 16 12 10 16 10 8",key:"1cimsy"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=gt("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=gt("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=gt("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S1=gt("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M1=gt("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E1=gt("Github",[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=gt("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const km=gt("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bv=gt("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Om=gt("Linkedin",[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bm=gt("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b1=gt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T1=gt("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=gt("OctagonAlert",[["path",{d:"M12 16h.01",key:"1drbdi"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",key:"1fd625"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Av=gt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=gt("PenLine",[["path",{d:"M12 20h9",key:"t2du7b"}],["path",{d:"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",key:"1ykcvy"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jf=gt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=gt("Radio",[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rv=gt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=gt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=gt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=gt("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cv=gt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=gt("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D1=gt("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=gt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function I1(){const t=ke.useRef(null),e=ke.useRef(null);return ke.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let i=-9999,r=-9999;const s=f=>{i=f.clientX,r=f.clientY,e.current&&(e.current.style.transform=`translate3d(${f.clientX-220}px, ${f.clientY-220}px, 0)`)};window.addEventListener("mousemove",s,{passive:!0});const a=t.current;if(!a)return()=>window.removeEventListener("mousemove",s);const o=a.getContext("2d");if(!o)return()=>window.removeEventListener("mousemove",s);let l=0,c=a.width=window.innerWidth,h=a.height=window.innerHeight;const p=()=>{c=a.width=window.innerWidth,h=a.height=window.innerHeight};window.addEventListener("resize",p);const u=[{x:.15,y:.2,r:400,col:"6,182,212",a:.075,speed:35e-5,phase:0},{x:.85,y:.15,r:360,col:"56,189,248",a:.06,speed:28e-5,phase:2.1},{x:.5,y:.75,r:440,col:"16,185,129",a:.05,speed:22e-5,phase:4.2}],m=Math.min(48,Math.max(20,Math.floor(c/32))),x=Array.from({length:m},()=>({x:Math.random()*c,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.6+.8}));let S=0;const _=()=>{S+=1,o.clearRect(0,0,c,h);for(const f of u){const v=f.x*c+Math.sin(S*f.speed+f.phase)*95,y=f.y*h+Math.cos(S*f.speed*.9+f.phase)*65,M=o.createRadialGradient(v,y,0,v,y,f.r);M.addColorStop(0,`rgba(${f.col},${f.a})`),M.addColorStop(1,`rgba(${f.col},0)`),o.fillStyle=M,o.beginPath(),o.arc(v,y,f.r,0,Math.PI*2),o.fill()}for(let f=0;f<x.length;f++){const v=x[f];v.x+=v.vx,v.y+=v.vy,(v.x<0||v.x>c)&&(v.vx*=-1),(v.y<0||v.y>h)&&(v.vy*=-1),o.fillStyle="rgba(34, 211, 238, 0.32)",o.beginPath(),o.arc(v.x,v.y,v.r,0,Math.PI*2),o.fill();for(let T=f+1;T<x.length;T++){const g=x[T],E=v.x-g.x,P=v.y-g.y,C=Math.hypot(E,P);C<130&&(o.strokeStyle=`rgba(34, 211, 238, ${(1-C/130)*.12})`,o.lineWidth=.7,o.beginPath(),o.moveTo(v.x,v.y),o.lineTo(g.x,g.y),o.stroke())}const y=v.x-i,M=v.y-r,A=Math.hypot(y,M);A<160&&(o.strokeStyle=`rgba(56, 189, 248, ${(1-A/160)*.22})`,o.lineWidth=.9,o.beginPath(),o.moveTo(v.x,v.y),o.lineTo(i,r),o.stroke())}l=requestAnimationFrame(_)};return l=requestAnimationFrame(_),()=>{cancelAnimationFrame(l),window.removeEventListener("resize",p),window.removeEventListener("mousemove",s)}},[]),d.jsxs(d.Fragment,{children:[d.jsx("canvas",{ref:t,className:"pointer-events-none fixed inset-0 z-0 opacity-95","aria-hidden":"true"}),d.jsx("div",{ref:e,"aria-hidden":"true",className:"pointer-events-none fixed top-0 left-0 z-0 h-[440px] w-[440px] rounded-full bg-cyan-500/[0.055] blur-3xl transition-transform duration-300 ease-out hidden md:block"})]})}function Iu({end:t,decimals:e=0,durationMs:n=1100,suffix:i=""}){const[r,s]=ke.useState(0),a=ke.useRef(null),o=ke.useRef(!1);return ke.useEffect(()=>{const l=a.current;if(!l)return;const c=new IntersectionObserver(h=>{var p;if((p=h[0])!=null&&p.isIntersecting&&!o.current){o.current=!0;const u=performance.now(),m=x=>{const S=Math.min(1,(x-u)/n),_=1-Math.pow(1-S,3);s(t*_),S<1&&requestAnimationFrame(m)};requestAnimationFrame(m),c.disconnect()}},{threshold:.2});return c.observe(l),()=>c.disconnect()},[t,n]),d.jsxs("span",{ref:a,children:[r.toFixed(e),i]})}const Uu=[{id:"bd-5",label:"5 mL (BD Plastipak)",brand:"BD Plastipak",volumeMl:5,innerDiameterMm:12.5,innerAreaMm2:122.7},{id:"bd-10",label:"10 mL (BD Plastipak)",brand:"BD Plastipak",volumeMl:10,innerDiameterMm:15.9,innerAreaMm2:198.6},{id:"bd-20",label:"20 mL (BD Plastipak)",brand:"BD Plastipak",volumeMl:20,innerDiameterMm:20,innerAreaMm2:314.2},{id:"bd-50",label:"50 mL (BD Plastipak)",brand:"BD Plastipak",volumeMl:50,innerDiameterMm:28,innerAreaMm2:615.75},{id:"terumo-50",label:"50 mL (Terumo SS)",brand:"Terumo SS",volumeMl:50,innerDiameterMm:27.6,innerAreaMm2:598.3}],U1=[{problem:"High Cost of Commercial Pumps",solutions:["Cost-effective Smart Syringe Infusion Pump (~22,500 LKR BOM)"]},{problem:"Low User-Friendliness of Existing Systems",solutions:["Simple & Intuitive TFT + Touch UI","Automatic Syringe Size Detection (VL53L0X)","Drug Library with Dose Limits","Patient-Based Infusion History"]},{problem:"No Remote Visibility",solutions:["IoT-Based Remote Monitoring (Nurse Station & Mobile Dashboard)"]}],F1=[{color:"amber",steps:[{title:"VL53L0X Laser Distance",link:"mm"},{title:"Stroke & Volume Calculation",link:"Δx"},{title:"Displacement Verification Loop",link:"STEP / DIR"},{title:"Stepper Motor Driver Pulse",link:null}]},{color:"sky",steps:[{title:"HX711 Force Load Cell",link:"ADC"},{title:"Force Scaling & dF/dt Derivative",link:"dF/dt"},{title:"Dual Occlusion Safety Engine",link:"Graphics"},{title:"ILI9341 Bedside GUI Render",link:null}]},{color:"emerald",steps:[{title:"XPT2046 Touch Controller",link:"(X, Y)"},{title:"Touch Command Dispatcher",link:"Events"},{title:"Main Pump State Machine",link:"WS Data"},{title:"Asynchronous Web Server",link:null}]},{color:"rose",steps:[{title:"Syringe Barrel Profiles",link:"Config"},{title:"Audit Event Packager",link:"Logs"},{title:"LittleFS Flash Storage",link:"CSV / JSON"},{title:"Nurse Station & Mobile Clients",link:null}]}],k1=[{pillar:"Efficiency",accent:"cyan",points:["T8 Lead Screw (2 mm lead) for high mechanical precision","1/16 Microstepping (TMC2209) for smooth low-flow delivery","Hardware Timer ISRs for jitter-free STEP pulses","Lightweight ~1 Hz JSON telemetry payload"]},{pillar:"Dependability",accent:"emerald",points:["Pressure-based occlusion threshold (P = F / A) across syringe sizes","Dual-path alarms (local buzzer/LED + remote Web/Mobile dashboard)","Hardware NC home & end-of-travel endstops","FreeRTOS task watchdog timer (WDT) recovery"]},{pillar:"Security & Privacy",accent:"rose",points:["Read-only remote monitoring & confirmed Emergency Stop","WPA2 Wi-Fi network isolation","Offline-first safety: local control independent of Wi-Fi","Strict separation of simulated demo & real hardware telemetry"]}],O1=[{category:"Controller",part:"ESP32 / ESP32-S3 DevKit",role:"Dual-core 240 MHz, Wi-Fi/BT, FreeRTOS",power:"3.3 V / 5 V",source:"USB / LM2596"},{category:"Motor Driver",part:"TMC2209",role:"1/16 µstep, UART config, stall detect",power:"12 V VM + 3.3 V",source:"Battery + ESP32"},{category:"Stepper Motor",part:"NEMA 17",role:"T8 lead screw, 2 mm lead, 1600 steps/mm",power:"12 V, 0.3–0.8 A",source:"Battery branch A"},{category:"Force Sensor",part:"5 kg Load Cell + HX711",role:"24-bit ADC, ~10 Hz, GPIO CLK/DAT",power:"3.3 V, ~2 mA",source:"ESP32 3.3 V"},{category:"ToF Sensor",part:"VL53L0X",role:"I2C, up to 2 m, mm precision",power:"3.3 V, ~20 mA",source:"ESP32 3.3 V"},{category:"Display",part:'2.4" ILI9341 TFT + XPT2046',role:"SPI, 240×320, 5 Hz refresh + Touch",power:"3.3 V, 80–120 mA",source:"ESP32 3.3 V"},{category:"Endstops",part:"2× Micro Limit Switch",role:"GPIO interrupt, home + end-of-travel",power:"3.3 V logic",source:"ESP32 GPIO"},{category:"Power Reg.",part:"LM2596 Buck Converter",role:"12 V to 5.00 V regulated logic rail",power:"Input ≤ 40 V",source:"Battery branch B"},{category:"Battery",part:"12 V Li-ion / SLA",role:"2 A fuse + switch; R-divider for ADC",power:"12 V nominal",source:"Primary source"}],zm=[{fn:"Stepper STEP",gpio:"16",category:"Motion",notes:"Hardware timer step pulse output"},{fn:"Stepper DIR",gpio:"17",category:"Motion",notes:"HIGH = infuse/forward; LOW = retract"},{fn:"Stepper ENABLE",gpio:"18",category:"Motion",notes:"Active-low driver enable"},{fn:"Home Limit Switch",gpio:"6",category:"Safety",notes:"Carriage-retracted endstop (NC)"},{fn:"End Limit Switch",gpio:"7",category:"Safety",notes:"Fully-dispensed endstop (NC)"},{fn:"HX711 DOUT / SCK",gpio:"4 / 5",category:"Sensors",notes:"5 kg load-cell ADC data & clock"},{fn:"I2C SDA / SCL",gpio:"1 / 2",category:"Sensors",notes:"VL53L0X ToF syringe diameter sensor"},{fn:"TFT MOSI / SCK / MISO",gpio:"11 / 12 / 13",category:"HMI",notes:'ILI9341 2.4" SPI display (FSPI bus)'},{fn:"TFT CS / DC",gpio:"10 / 9",category:"HMI",notes:"Display chip select & data/command"},{fn:"WS2812 RGB LED",gpio:"48",category:"HMI",notes:"Addressable status indicator LED"}],B1=[{phase:"Phase 0: Setup",weeks:"Wk 1",start:1,span:2,color:"bg-cyan-500",desc:"Project initialization, repo & toolchain setup"},{phase:"Phase 1: Learn Parts",weeks:"Wk 2–5",start:2,span:4,color:"bg-teal-500",desc:"Hardware component validation & datasheet study"},{phase:"Phase 2: Mechanism",weeks:"Wk 4–8",start:4,span:5,color:"bg-slate-500",desc:"3D print, assemble drivetrain, load cell & cradle, enclosure"},{phase:"Phase 3: Firmware",weeks:"Wk 6–11",start:6,span:6,color:"bg-emerald-500",desc:"Motor speed, flow calc, UI, endstops, occlusion, alarm manager"},{phase:"Phase 4: Calibration",weeks:"Wk 10–14",start:10,span:5,color:"bg-blue-500",desc:"Weigh dispensed water, tune occlusion thresholds, fault tests"},{phase:"Phase 5: Monitoring App",weeks:"Wk 9–15",start:9,span:7,color:"bg-rose-500",desc:"Live dashboard (MQTT/FastAPI/TimescaleDB), offline alerts"},{phase:"Phase 6: Integration",weeks:"Wk 14–18",start:14,span:5,color:"bg-violet-500",desc:"Full integration, final testing, demo prep, final report"}],z1=[{step:1,title:"Power On & Self-Check",desc:"Verify rail voltages, sensor readiness (HX711, VL53L0X), and home endstop."},{step:2,title:"Syringe Auto-Detection",desc:"Mount syringe in V-cradle; VL53L0X measures outer diameter and suggests profile."},{step:3,title:"Normal Infusion Run",desc:"Start water infusion at target mL/hr; track live step-based volume and remote telemetry."},{step:4,title:"Occlusion Alarm",desc:"Clamp line to trigger pressure-scaled threshold; verify instant motor halt & dual-path alarms."},{step:5,title:"Low Battery Warning",desc:"Simulate supply drop (< 10.5 V warn, < 9.5 V safe-stop) with graduated LED/buzzer alerts."},{step:6,title:"Wi-Fi Disconnect Resilience",desc:"Drop AP mid-infusion; confirm uninterrupted local pumping and offline alarm integrity."}],H1=[{test:"Wi-Fi Disconnect",action:"Disable AP during active infusion",expected:"Local alarms unaffected; motor continues safely",status:"Fail-Safe"},{test:"HX711 Disconnect",action:"Unplug HX711 clock mid-infusion",expected:"Enters SENSOR_FAULT within 3 s; motor stops",status:"Critical Stop"},{test:"EOT Limit Switch",action:"Trigger end-of-travel microswitch",expected:"Immediate motor stop (< 1 ms via ISR)",status:"Hardware ISR"},{test:"Battery Undervolt",action:"Drop supply below 9.4 V",expected:"SAFE_STOP with audible buzzer and red LED",status:"Safe Stop"},{test:"VL53L0X Disconnect",action:"Unplug I2C during SETUP",expected:"Enters SENSOR_FAULT; infusion cannot start",status:"Interlock"},{test:"Watchdog Recovery",action:"Block sensor task past WDT timeout",expected:"ESP32 reboots cleanly into safe IDLE state",status:"WDT Reset"}],G1=[{id:1,item:"ESP32 38-pin Dev Board",qty:1,cost:1600,category:"Controller"},{id:2,item:"NEMA 17 Stepper Motor",qty:1,cost:2800,category:"Drive"},{id:3,item:"TMC2209 Driver Module",qty:1,cost:1800,category:"Drive"},{id:4,item:"T8 Lead Screw 200 mm + Brass Nut",qty:1,cost:1800,category:"Drive"},{id:5,item:"8 mm Guide Rods ×2 + LM8UU",qty:1,cost:1650,category:"Drive"},{id:6,item:"Flexible Coupler + 608ZZ Bearing",qty:1,cost:700,category:"Drive"},{id:7,item:"5 kg Load Cell + HX711 Module",qty:1,cost:850,category:"Sensor"},{id:8,item:"VL53L0X ToF Sensor Module",qty:1,cost:800,category:"Sensor"},{id:9,item:"Micro Limit Switch ×2",qty:2,cost:460,category:"Sensor"},{id:10,item:'2.4" ILI9341 TFT Display',qty:1,cost:3050,category:"Interface"},{id:11,item:"Push Buttons ×4",qty:4,cost:50,category:"Interface"},{id:12,item:"Buzzer (active) + LEDs R/Y/G",qty:1,cost:200,category:"Interface"},{id:13,item:"LM2596 Buck Converter Module",qty:1,cost:450,category:"Power"},{id:14,item:"12 V 2 A DC Power Adapter",qty:1,cost:1950,category:"Power"},{id:15,item:"Fuse Holder + 2 A Fuse",qty:1,cost:525,category:"Power"},{id:16,item:"Resistors 10 kΩ + 2.2 kΩ",qty:2,cost:30,category:"Power"},{id:17,item:"100 µF Capacitor",qty:1,cost:90,category:"Power"},{id:18,item:"Miscellaneous (wire, headers)",qty:1,cost:400,category:"Other"},{id:19,item:"PETG Filament (~300 g)",qty:1,cost:1900,category:"Enclosure"}],Hm=22500,V1=[{name:"Inuwara S.A.T.",eNumber:"E/22/154",email:"e22154@eng.pdn.ac.lk",initials:"SI",portfolio:"https://www.thecn.com/TI218",github:"https://github.com/tharu200304",linkedin:"https://www.linkedin.com/in/tharusha-inuwara-3b93b9345",photo:"images/team/e22154.jpg",photoPos:"object-[50%_22%]"},{name:"Kumara R.M.S.S.",eNumber:"E/22/203",email:"e22203@eng.pdn.ac.lk",initials:"SK",portfolio:"https://www.thecn.com/SK2527",github:"https://github.com/SajithK203",linkedin:"https://www.linkedin.com/in/sajith-kumara-108647404/",photo:"images/team/e22203.jpg",photoPos:"object-[50%_30%]"},{name:"Liyanage H.M.",eNumber:"E/22/211",email:"e22211@eng.pdn.ac.lk",initials:"HL",portfolio:"https://www.thecn.com/HL990",github:"https://github.com/Hareen-Liyanage",linkedin:"https://www.linkedin.com/in/hareen-liyanage/",photo:"images/team/e22211.jpg",photoPos:"object-[50%_20%]"},{name:"Panchani A.W.H.",eNumber:"E/22/269",email:"e22269@eng.pdn.ac.lk",initials:"HP",portfolio:"https://www.thecn.com/HW688",github:"https://github.com/Hasara-269",linkedin:"https://www.linkedin.com/in/hasara-weerawarna-964a99410",photo:"images/team/e22269.jpg",photoPos:"object-[50%_20%]"}],Fn={name:"Ms. Yasodha Vimukthi",email:"yasodhav@eng.pdn.ac.lk",role:"Project Supervisor · Dept. of Computer Engineering",profile:"https://people.ce.pdn.ac.lk/staff/academic/yasodha-vimukthi/",portfolio:"https://www.thecn.com/MV621",linkedin:"https://www.linkedin.com/in/yasodha-vimukthi",photo:"images/team/supervisor.jpg"},W1=[{gpio:4,side:"left",slot:0,subsystem:"Sensors",label:"HX711 DOUT"},{gpio:5,side:"left",slot:1,subsystem:"Sensors",label:"HX711 SCK"},{gpio:6,side:"left",slot:2,subsystem:"Safety",label:"HOME SW"},{gpio:7,side:"left",slot:3,subsystem:"Safety",label:"EOT SW"},{gpio:16,side:"left",slot:4,subsystem:"Motion",label:"STEP"},{gpio:17,side:"left",slot:5,subsystem:"Motion",label:"DIR"},{gpio:18,side:"left",slot:6,subsystem:"Motion",label:"ENABLE"},{gpio:1,side:"right",slot:0,subsystem:"Sensors",label:"I2C SDA"},{gpio:2,side:"right",slot:1,subsystem:"Sensors",label:"I2C SCL"},{gpio:9,side:"right",slot:2,subsystem:"HMI",label:"TFT DC"},{gpio:10,side:"right",slot:3,subsystem:"HMI",label:"TFT CS"},{gpio:11,side:"right",slot:4,subsystem:"HMI",label:"TFT MOSI"},{gpio:12,side:"right",slot:5,subsystem:"HMI",label:"TFT SCK"},{gpio:13,side:"right",slot:6,subsystem:"HMI",label:"TFT MISO"},{gpio:48,side:"right",slot:7,subsystem:"HMI",label:"WS2812 RGB"}],Gm={Motion:{stroke:"#22d3ee",fill:"#06b6d4",badge:"text-cyan-300 border-cyan-500/40 bg-cyan-500/10"},Safety:{stroke:"#fb7185",fill:"#f43f5e",badge:"text-rose-300 border-rose-500/40 bg-rose-500/10"},Sensors:{stroke:"#34d399",fill:"#10b981",badge:"text-emerald-300 border-emerald-500/40 bg-emerald-500/10"},HMI:{stroke:"#a78bfa",fill:"#8b5cf6",badge:"text-violet-300 border-violet-500/40 bg-violet-500/10"}};function j1(){const[t,e]=ke.useState("All"),[n,i]=ke.useState(null),r=a=>n?n===a.fn:t==="All"?!0:a.category===t,s=a=>{if(n){const o=zm.find(c=>c.fn===n);return o?o.gpio.split("/").map(c=>Number(c.trim())).includes(a.gpio):!1}return t==="All"?!0:a.subsystem===t};return d.jsxs("div",{className:"animate-tab-in grid gap-6 lg:grid-cols-12",children:[d.jsxs("div",{className:"lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 flex flex-col justify-between",children:[d.jsxs("div",{children:[d.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-4",children:[d.jsxs("div",{children:[d.jsx("div",{className:"font-mono text-[11px] uppercase tracking-wider text-cyan-400",children:"Interactive MCU View"}),d.jsx("h3",{className:"text-base font-bold text-white",children:"ESP32-S3-DevKitC-1"})]}),d.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300",children:[d.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"}),"240 MHz Dual-Core"]})]}),d.jsx("div",{className:"mb-4 flex flex-wrap gap-1.5",children:["All","Motion","Safety","Sensors","HMI"].map(a=>d.jsx("button",{onClick:()=>e(a),className:`rounded-lg px-2.5 py-1 font-mono text-[11px] transition ${t===a?"bg-cyan-500 text-slate-950 font-semibold":"border border-slate-700 bg-slate-950 text-slate-400 hover:text-white"}`,children:a},a))})]}),d.jsx("div",{className:"relative mx-auto w-full max-w-[360px]",children:d.jsxs("svg",{viewBox:"0 0 360 390",className:"w-full h-auto drop-shadow-[0_14px_30px_rgba(6,182,212,0.14)]",children:[d.jsxs("defs",{children:[d.jsxs("linearGradient",{id:"pcbGrad",x1:"0",y1:"0",x2:"1",y2:"1",children:[d.jsx("stop",{offset:"0%",stopColor:"#0f172a"}),d.jsx("stop",{offset:"100%",stopColor:"#020617"})]}),d.jsxs("linearGradient",{id:"shieldGrad",x1:"0",y1:"0",x2:"1",y2:"1",children:[d.jsx("stop",{offset:"0%",stopColor:"#334155"}),d.jsx("stop",{offset:"50%",stopColor:"#1e293b"}),d.jsx("stop",{offset:"100%",stopColor:"#0f172a"})]}),d.jsxs("filter",{id:"glow",x:"-40%",y:"-40%",width:"180%",height:"180%",children:[d.jsx("feGaussianBlur",{stdDeviation:"3",result:"blur"}),d.jsxs("feMerge",{children:[d.jsx("feMergeNode",{in:"blur"}),d.jsx("feMergeNode",{in:"SourceGraphic"})]})]})]}),d.jsx("rect",{x:"85",y:"18",width:"190",height:"354",rx:"14",fill:"url(#pcbGrad)",stroke:"#334155",strokeWidth:"2"}),[[100,34],[260,34],[100,356],[260,356]].map(([a,o],l)=>d.jsx("circle",{cx:a,cy:o,r:"5.5",fill:"#020617",stroke:"#eab308",strokeWidth:"1.5"},l)),d.jsx("rect",{x:"115",y:"36",width:"130",height:"106",rx:"6",fill:"url(#shieldGrad)",stroke:"#475569",strokeWidth:"1.5"}),d.jsx("path",{d:"M135 50 h90 v10 h-70 v10 h70",fill:"none",stroke:"#64748b",strokeWidth:"1.5",strokeLinecap:"round"}),d.jsx("text",{x:"180",y:"96",textAnchor:"middle",fill:"#cbd5e1",fontSize:"11",fontFamily:"monospace",fontWeight:"700",children:"ESP32-S3"}),d.jsx("text",{x:"180",y:"112",textAnchor:"middle",fill:"#64748b",fontSize:"8.5",fontFamily:"monospace",children:"WROOM-1 N16R8"}),d.jsx("rect",{x:"142",y:"123",width:"32",height:"5",rx:"2.5",fill:"#0ea5e9",opacity:"0.85",children:d.jsx("animate",{attributeName:"opacity",values:"0.35;1;0.35",dur:"1.4s",repeatCount:"indefinite"})}),d.jsx("rect",{x:"186",y:"123",width:"32",height:"5",rx:"2.5",fill:"#10b981",opacity:"0.85",children:d.jsx("animate",{attributeName:"opacity",values:"1;0.35;1",dur:"1.4s",repeatCount:"indefinite"})}),d.jsx("rect",{x:"122",y:"346",width:"34",height:"28",rx:"4",fill:"#475569",stroke:"#94a3b8",strokeWidth:"1"}),d.jsx("text",{x:"139",y:"363",textAnchor:"middle",fill:"#e2e8f0",fontSize:"7",fontFamily:"monospace",children:"USB"}),d.jsx("rect",{x:"204",y:"346",width:"34",height:"28",rx:"4",fill:"#475569",stroke:"#94a3b8",strokeWidth:"1"}),d.jsx("text",{x:"221",y:"363",textAnchor:"middle",fill:"#e2e8f0",fontSize:"7",fontFamily:"monospace",children:"UART"}),d.jsx("rect",{x:"118",y:"316",width:"20",height:"14",rx:"3",fill:"#1e293b",stroke:"#64748b"}),d.jsx("text",{x:"128",y:"309",textAnchor:"middle",fill:"#64748b",fontSize:"7",fontFamily:"monospace",children:"RST"}),d.jsx("rect",{x:"222",y:"316",width:"20",height:"14",rx:"3",fill:"#1e293b",stroke:"#64748b"}),d.jsx("text",{x:"232",y:"309",textAnchor:"middle",fill:"#64748b",fontSize:"7",fontFamily:"monospace",children:"BOOT"}),d.jsx("circle",{cx:"180",cy:"272",r:"9",fill:"#0f172a",stroke:"#475569",strokeWidth:"1.2"}),d.jsx("circle",{cx:"180",cy:"272",r:"5",filter:"url(#glow)",children:d.jsx("animate",{attributeName:"fill",values:"#22d3ee;#10b981;#a78bfa;#22d3ee",dur:"3.6s",repeatCount:"indefinite"})}),d.jsx("text",{x:"180",y:"293",textAnchor:"middle",fill:"#94a3b8",fontSize:"7.5",fontFamily:"monospace",children:"RGB (IO48)"}),W1.map(a=>{const o=s(a),l=Gm[a.subsystem],c=160+a.slot*21,h=a.side==="left",p=h?95:265,u=h?18:342,m=h?14:346;return d.jsxs("g",{className:"transition-opacity duration-300",opacity:o?1:.22,children:[d.jsx("line",{x1:p,y1:c,x2:u,y2:c,stroke:l.stroke,strokeWidth:o?"1.6":"1",className:o?"animate-flow-line":""}),o&&d.jsxs("circle",{r:"2.2",fill:l.stroke,filter:"url(#glow)",children:[d.jsx("animate",{attributeName:"cx",values:`${p};${u}`,dur:"1.6s",repeatCount:"indefinite"}),d.jsx("animate",{attributeName:"cy",values:`${c};${c}`,dur:"1.6s",repeatCount:"indefinite"})]}),d.jsx("rect",{x:p-5,y:c-5,width:"10",height:"10",rx:"2.5",fill:o?l.fill:"#1e293b",stroke:o?"#fff":"#475569",strokeWidth:"1"}),d.jsx("text",{x:m,y:c-4,textAnchor:h?"start":"end",fill:o?"#e2e8f0":"#64748b",fontSize:"8",fontFamily:"monospace",fontWeight:"600",children:a.label}),d.jsxs("text",{x:m,y:c+6,textAnchor:h?"start":"end",fill:l.stroke,fontSize:"7",fontFamily:"monospace",children:["IO",a.gpio]})]},`${a.side}-${a.gpio}`)})]})}),d.jsx("p",{className:"mt-2 text-center font-mono text-[11px] text-slate-500",children:"Hover any row in the table or select a subsystem to trace pins"})]}),d.jsx("div",{className:"lg:col-span-7 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40",children:d.jsx("div",{className:"overflow-x-auto",children:d.jsxs("table",{className:"w-full text-left text-sm",children:[d.jsx("thead",{className:"border-b border-slate-800 bg-slate-900/80 text-xs uppercase text-slate-400 font-mono",children:d.jsxs("tr",{children:[d.jsx("th",{className:"px-4 py-3.5",children:"Function"}),d.jsx("th",{className:"px-4 py-3.5",children:"ESP32-S3 GPIO"}),d.jsx("th",{className:"px-4 py-3.5",children:"Subsystem"}),d.jsx("th",{className:"px-4 py-3.5",children:"Notes"})]})}),d.jsx("tbody",{className:"divide-y divide-slate-800/70",children:zm.map(a=>{var c;const o=r(a),l=((c=Gm[a.category])==null?void 0:c.badge)??"border-slate-700 bg-slate-800 text-slate-300";return d.jsxs("tr",{onMouseEnter:()=>i(a.fn),onMouseLeave:()=>i(null),className:`cursor-pointer transition-all duration-200 ${o?"bg-slate-900/70 opacity-100":"opacity-35"} hover:bg-cyan-950/30`,children:[d.jsx("td",{className:"px-4 py-3 font-medium text-white",children:a.fn}),d.jsxs("td",{className:"px-4 py-3 font-mono text-cyan-300 whitespace-nowrap",children:["GPIO ",a.gpio]}),d.jsx("td",{className:"px-4 py-3",children:d.jsx("span",{className:`rounded-md border px-2 py-0.5 font-mono text-xs ${l}`,children:a.category})}),d.jsx("td",{className:"px-4 py-3 text-slate-400 text-xs",children:a.notes})]},a.fn)})})]})})})]})}function X1(){const[t,e]=ke.useState("bd-50"),[n,i]=ke.useState(25),[r,s]=ke.useState(!0),[a,o]=ke.useState(28),l=Uu.find(x=>x.id===t)??Uu[3],c=n*1e3/(3600*l.innerAreaMm2),h=c*1600,p=h>0?1e3/h:0,u=l.volumeMl/n,m=a/100*l.volumeMl;return ke.useEffect(()=>{if(!r)return;const x=setInterval(()=>{o(S=>S>=96?10:S+n/200*.8+.15)},120);return()=>clearInterval(x)},[r,n]),d.jsxs("div",{className:"rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-xl shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-cyan-950/30 backdrop-blur transition-colors",children:[d.jsxs("div",{className:"flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3",children:[d.jsxs("div",{className:"flex items-center gap-2",children:[d.jsx("span",{className:"inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse"}),d.jsx("span",{className:"font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300",children:"Interactive Kinematic Model"})]}),d.jsxs("button",{onClick:()=>s(x=>!x),className:"inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-cyan-500/50 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-cyan-300 transition",children:[r?d.jsx(Av,{className:"h-3.5 w-3.5"}):d.jsx(Jf,{className:"h-3.5 w-3.5"}),r?"Pause":"Simulate"]})]}),d.jsxs("div",{className:"my-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800/80 dark:bg-slate-950/70",children:[d.jsxs("div",{className:"mb-2 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-mono",children:[d.jsxs("span",{children:["SYRINGE: ",l.label]}),d.jsxs("span",{children:["INFUSED: ",m.toFixed(1)," / ",l.volumeMl," mL"]})]}),d.jsxs("div",{className:"relative h-10 w-full overflow-hidden rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900",children:[d.jsx("div",{className:"h-full bg-gradient-to-r from-cyan-500/35 to-sky-400/45 transition-all duration-150",style:{width:`${100-a}%`}}),d.jsx("div",{className:"absolute top-0 bottom-0 w-2 bg-cyan-500 dark:bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)] transition-all duration-150",style:{left:`calc(${100-a}% - 4px)`}}),d.jsx("div",{className:"pointer-events-none absolute inset-0 flex justify-between px-3 items-end pb-1",children:[0,25,50,75,100].map(x=>d.jsx("div",{className:"h-2 w-px bg-slate-400/80 dark:bg-slate-600/80"},x))})]}),d.jsxs("div",{className:"mt-2 flex items-center justify-between text-[11px] text-slate-500 font-mono",children:[d.jsx("span",{children:"HOME (0 mm)"}),d.jsx("span",{children:"1600 steps/mm · 1/16 µstep"}),d.jsx("span",{children:"EOT (~110 mm)"})]})]}),d.jsxs("div",{className:"space-y-4",children:[d.jsxs("div",{children:[d.jsx("label",{className:"mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400",children:"Syringe Profile (VL53L0X + Calliper Table)"}),d.jsx("select",{value:t,onChange:x=>e(x.target.value),className:"w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100",children:Uu.map(x=>d.jsxs("option",{value:x.id,children:[x.label," — Ø ",x.innerDiameterMm," mm (A = ",x.innerAreaMm2," mm²)"]},x.id))})]}),d.jsxs("div",{children:[d.jsxs("div",{className:"mb-1.5 flex items-center justify-between text-xs",children:[d.jsx("span",{className:"font-medium text-slate-600 dark:text-slate-400",children:"Target Flow Rate (Q)"}),d.jsxs("span",{className:"font-mono font-semibold text-cyan-700 dark:text-cyan-300",children:[n," mL/hr"]})]}),d.jsx("input",{type:"range",min:5,max:200,step:5,value:n,onChange:x=>i(Number(x.target.value)),className:"w-full accent-cyan-500 cursor-pointer"}),d.jsxs("div",{className:"flex justify-between text-[11px] font-mono text-slate-500",children:[d.jsx("span",{children:"5 mL/hr"}),d.jsx("span",{children:"100 mL/hr"}),d.jsx("span",{children:"200 mL/hr"})]})]})]}),d.jsxs("div",{className:"mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4",children:[d.jsxs("div",{className:"rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950/60",children:[d.jsxs("div",{className:"flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400",children:[d.jsx(Mv,{className:"h-3 w-3 text-cyan-600 dark:text-cyan-400"})," Velocity"]}),d.jsxs("div",{className:"mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100",children:[c.toFixed(4)," ",d.jsx("span",{className:"text-[10px] text-slate-500",children:"mm/s"})]})]}),d.jsxs("div",{className:"rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950/60",children:[d.jsxs("div",{className:"flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400",children:[d.jsx(S1,{className:"h-3 w-3 text-sky-600 dark:text-sky-400"})," Step Freq"]}),d.jsxs("div",{className:"mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100",children:[h.toFixed(1)," ",d.jsx("span",{className:"text-[10px] text-slate-500",children:"Hz"})]})]}),d.jsxs("div",{className:"rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950/60",children:[d.jsx("div",{className:"text-[11px] text-slate-500 dark:text-slate-400",children:"Step Period"}),d.jsxs("div",{className:"mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100",children:[p.toFixed(1)," ",d.jsx("span",{className:"text-[10px] text-slate-500",children:"ms"})]})]}),d.jsxs("div",{className:"rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950/60",children:[d.jsx("div",{className:"text-[11px] text-slate-500 dark:text-slate-400",children:"Full Run"}),d.jsxs("div",{className:"mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100",children:[u.toFixed(2)," ",d.jsx("span",{className:"text-[10px] text-slate-500",children:"hrs"})]})]})]}),d.jsxs("div",{className:"mt-3 flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-800 dark:text-amber-200/90",children:[d.jsx(Cv,{className:"h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"}),d.jsx("span",{children:"Educational water-only simulation — not for clinical use."})]})]})}function Pv({className:t="h-10 w-10"}){return d.jsxs("svg",{viewBox:"0 0 64 64",fill:"none",className:t,"aria-hidden":"true",children:[d.jsx("defs",{children:d.jsxs("linearGradient",{id:"mfLogoBg",x1:"6",y1:"6",x2:"58",y2:"58",gradientUnits:"userSpaceOnUse",children:[d.jsx("stop",{offset:"0%",stopColor:"#06d6d6"}),d.jsx("stop",{offset:"50%",stopColor:"#0284c7"}),d.jsx("stop",{offset:"100%",stopColor:"#10b981"})]})}),d.jsx("rect",{width:"64",height:"64",rx:"16",fill:"url(#mfLogoBg)"}),d.jsx("rect",{x:"1.5",y:"1.5",width:"61",height:"61",rx:"14.5",stroke:"#ffffff",strokeOpacity:"0.28",strokeWidth:"1.5"}),d.jsx("path",{d:"M17.5 31C8.5 36.5 6.5 47.5 16.5 52.5C24.5 56.5 36.5 54 44.5 48.5C35.5 52 24.5 52.5 18.5 48.8C12 44.8 12.2 36.5 17.5 31Z",fill:"#ffffff"}),d.jsx("path",{d:"M28.5 10.5C28.5 10.5 16.5 24.5 16.5 34.5C16.5 41.5 21.8 47 28.5 47C35.2 47 40.5 41.5 40.5 34.5C40.5 24.5 28.5 10.5 28.5 10.5Z",stroke:"#ffffff",strokeWidth:"2.6",strokeLinejoin:"round"}),d.jsx("path",{d:"M15 34.5H22.5L25.5 27.5L29 41L32.2 31.5L34.8 34.5H40",stroke:"#ffffff",strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round"}),d.jsxs("g",{transform:"translate(46 31) rotate(32)",children:[d.jsx("rect",{x:"-4",y:"-12",width:"8",height:"20",rx:"1.6",fill:"#0284c7",stroke:"#ffffff",strokeWidth:"2"}),d.jsx("line",{x1:"-1.5",y1:"-7",x2:"2",y2:"-7",stroke:"#ffffff",strokeWidth:"1.5",strokeLinecap:"round"}),d.jsx("line",{x1:"-1.5",y1:"-2.5",x2:"2",y2:"-2.5",stroke:"#ffffff",strokeWidth:"1.5",strokeLinecap:"round"}),d.jsx("line",{x1:"-1.5",y1:"2",x2:"2",y2:"2",stroke:"#ffffff",strokeWidth:"1.5",strokeLinecap:"round"}),d.jsx("line",{x1:"0",y1:"-12",x2:"0",y2:"-17",stroke:"#ffffff",strokeWidth:"2"}),d.jsx("line",{x1:"-4.5",y1:"-17",x2:"4.5",y2:"-17",stroke:"#ffffff",strokeWidth:"2.2",strokeLinecap:"round"}),d.jsx("line",{x1:"-6",y1:"-12",x2:"6",y2:"-12",stroke:"#ffffff",strokeWidth:"2",strokeLinecap:"round"}),d.jsx("path",{d:"M-2 8L0 15.5L2 8Z",fill:"#ffffff"})]})]})}function Y1(){return d.jsxs("div",{className:"flex items-center gap-3",children:[d.jsx(Pv,{className:"h-11 w-11 rounded-xl shadow-md shadow-cyan-500/25 transition-transform duration-300 group-hover:scale-105"}),d.jsxs("div",{className:"relative flex items-baseline pt-2",children:[d.jsxs("svg",{viewBox:"0 0 120 26",fill:"none",className:"pointer-events-none absolute -top-1.5 right-0 h-5 w-28","aria-hidden":"true",children:[d.jsx("path",{d:"M4 23C26 9 62 3 82 10C87 12 85 18 78 21C82 16 80 12 73 10C54 6 26 12 4 23Z",fill:"#22d3ee"}),d.jsx("path",{d:"M91 9.5C96.5 4.8 105.5 4.8 111 9.5",stroke:"#22d3ee",strokeWidth:"2.4",strokeLinecap:"round"}),d.jsx("path",{d:"M94.8 14C98.2 11 103.8 11 107.2 14",stroke:"#22d3ee",strokeWidth:"2.4",strokeLinecap:"round"}),d.jsx("circle",{cx:"101",cy:"18.2",r:"2.2",fill:"#22d3ee"})]}),d.jsx("span",{className:"text-2xl sm:text-[28px] font-extrabold tracking-tight leading-none text-slate-900 dark:text-white",children:"Med"}),d.jsx("span",{className:"text-2xl sm:text-[28px] font-extrabold tracking-tight leading-none text-cyan-500 dark:text-cyan-400",children:"Fl"}),d.jsx("span",{className:"relative inline-flex items-center justify-center mx-[1px] translate-y-[2px]",children:d.jsxs("svg",{viewBox:"0 0 26 26",fill:"none",className:"h-[22px] w-[22px] sm:h-[24px] sm:w-[24px]","aria-hidden":"true",children:[d.jsx("circle",{cx:"13",cy:"13",r:"9.5",stroke:"currentColor",strokeWidth:"4.2",className:"text-cyan-500 dark:text-cyan-400"}),d.jsx("path",{d:"M5 13H9.2L11.2 8.5L13.5 17.5L15.6 11.2L17.2 13H21",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:"text-cyan-500 dark:text-cyan-400"})]})}),d.jsx("span",{className:"text-2xl sm:text-[28px] font-extrabold tracking-tight leading-none text-cyan-500 dark:text-cyan-400",children:"w"})]})]})}const Fu={Battery:"12V","Motor Driver":"12V","Stepper Motor":"12V","Power Reg.":"5V",Controller:"5V","Force Sensor":"3.3V","ToF Sensor":"3.3V",Display:"3.3V",Endstops:"3.3V"},q1={"12V":{stroke:"#f59e0b",badge:"text-amber-300 border-amber-500/40 bg-amber-500/10"},"5V":{stroke:"#22d3ee",badge:"text-cyan-300 border-cyan-500/40 bg-cyan-500/10"},"3.3V":{stroke:"#10b981",badge:"text-emerald-300 border-emerald-500/40 bg-emerald-500/10"}};function $1(){const[t,e]=ke.useState("All"),[n,i]=ke.useState(null),r=a=>n?n===a:t==="All"?!0:Fu[a]===t,s=a=>n?Fu[n]===a:t==="All"?!0:t===a;return d.jsxs("div",{className:"animate-tab-in grid gap-6 lg:grid-cols-12",children:[d.jsxs("div",{className:"lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 flex flex-col justify-between",children:[d.jsxs("div",{children:[d.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-4",children:[d.jsxs("div",{children:[d.jsx("div",{className:"font-mono text-[11px] uppercase tracking-wider text-amber-400",children:"Live Power Topology"}),d.jsx("h3",{className:"text-base font-bold text-white",children:"Isolated Dual-Rail Path"})]}),d.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-300",children:[d.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse"}),"2A Fused · Common GND"]})]}),d.jsx("div",{className:"mb-4 flex flex-wrap gap-1.5",children:["All","12V","5V","3.3V"].map(a=>d.jsx("button",{onClick:()=>e(a),className:`rounded-lg px-2.5 py-1 font-mono text-[11px] transition ${t===a?"bg-cyan-500 text-slate-950 font-semibold":"border border-slate-700 bg-slate-950 text-slate-400 hover:text-white"}`,children:a==="All"?"All Rails":`${a} Rail`},a))})]}),d.jsx("div",{className:"relative mx-auto w-full max-w-[380px]",children:d.jsxs("svg",{viewBox:"0 0 380 390",className:"w-full h-auto",children:[d.jsx("defs",{children:d.jsxs("filter",{id:"pwGlow",x:"-40%",y:"-40%",width:"180%",height:"180%",children:[d.jsx("feGaussianBlur",{stdDeviation:"2.5",result:"blur"}),d.jsxs("feMerge",{children:[d.jsx("feMergeNode",{in:"blur"}),d.jsx("feMergeNode",{in:"SourceGraphic"})]})]})}),d.jsxs("g",{opacity:r("Battery")||t==="All"?1:.3,className:"transition-opacity duration-300",children:[d.jsx("rect",{x:"115",y:"12",width:"150",height:"44",rx:"10",fill:"#0f172a",stroke:"#f59e0b",strokeWidth:"1.6"}),d.jsx("text",{x:"190",y:"31",textAnchor:"middle",fill:"#fde68a",fontSize:"10.5",fontFamily:"monospace",fontWeight:"700",children:"12V Battery / Supply"}),d.jsx("text",{x:"190",y:"46",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontFamily:"monospace",children:"2A Fuse + Main Switch"})]}),d.jsxs("g",{opacity:s("12V")?1:.22,className:"transition-opacity duration-300",children:[d.jsx("path",{d:"M145 56 L145 86 L82 86 L82 112",fill:"none",stroke:"#f59e0b",strokeWidth:"1.8",className:"animate-flow-line"}),d.jsx("circle",{r:"2.6",fill:"#f59e0b",filter:"url(#pwGlow)",children:d.jsx("animateMotion",{dur:"1.8s",repeatCount:"indefinite",path:"M145 56 L145 86 L82 86 L82 112"})}),d.jsx("text",{x:"95",y:"79",fill:"#fbbf24",fontSize:"8",fontFamily:"monospace",children:"RAIL A: 12V"}),d.jsx("rect",{x:"18",y:"112",width:"128",height:"48",rx:"10",fill:"#0f172a",stroke:n==="Motor Driver"?"#fff":"#f59e0b",strokeWidth:n==="Motor Driver"?"2":"1.4"}),d.jsx("text",{x:"82",y:"133",textAnchor:"middle",fill:"#f8fafc",fontSize:"10",fontFamily:"monospace",fontWeight:"700",children:"TMC2209 Driver"}),d.jsx("text",{x:"82",y:"148",textAnchor:"middle",fill:"#94a3b8",fontSize:"7.5",fontFamily:"monospace",children:"VM 12V + 100µF Cap"}),d.jsx("line",{x1:"82",y1:"160",x2:"82",y2:"196",stroke:"#f59e0b",strokeWidth:"1.8",className:"animate-flow-line"}),d.jsxs("circle",{r:"2.5",fill:"#fbbf24",filter:"url(#pwGlow)",children:[d.jsx("animate",{attributeName:"cy",values:"160;196",dur:"1.2s",repeatCount:"indefinite"}),d.jsx("animate",{attributeName:"cx",values:"82;82",dur:"1.2s",repeatCount:"indefinite"})]}),d.jsx("rect",{x:"18",y:"196",width:"128",height:"48",rx:"10",fill:"#0f172a",stroke:n==="Stepper Motor"?"#fff":"#f59e0b",strokeWidth:n==="Stepper Motor"?"2":"1.4"}),d.jsx("text",{x:"82",y:"217",textAnchor:"middle",fill:"#f8fafc",fontSize:"10",fontFamily:"monospace",fontWeight:"700",children:"NEMA 17 Stepper"}),d.jsx("text",{x:"82",y:"232",textAnchor:"middle",fill:"#94a3b8",fontSize:"7.5",fontFamily:"monospace",children:"12V · 0.3–0.8A · T8"})]}),d.jsxs("g",{opacity:s("5V")?1:.22,className:"transition-opacity duration-300",children:[d.jsx("path",{d:"M235 56 L235 86 L296 86 L296 112",fill:"none",stroke:"#22d3ee",strokeWidth:"1.8",className:"animate-flow-line"}),d.jsx("circle",{r:"2.6",fill:"#22d3ee",filter:"url(#pwGlow)",children:d.jsx("animateMotion",{dur:"1.8s",repeatCount:"indefinite",path:"M235 56 L235 86 L296 86 L296 112"})}),d.jsx("text",{x:"236",y:"79",fill:"#22d3ee",fontSize:"8",fontFamily:"monospace",children:"RAIL B: 12V→5V"}),d.jsx("rect",{x:"232",y:"112",width:"130",height:"48",rx:"10",fill:"#0f172a",stroke:n==="Power Reg."?"#fff":"#22d3ee",strokeWidth:n==="Power Reg."?"2":"1.4"}),d.jsx("text",{x:"297",y:"133",textAnchor:"middle",fill:"#f8fafc",fontSize:"10",fontFamily:"monospace",fontWeight:"700",children:"LM2596 Buck"}),d.jsx("text",{x:"297",y:"148",textAnchor:"middle",fill:"#94a3b8",fontSize:"7.5",fontFamily:"monospace",children:"Regulated 5.00V Out"}),d.jsx("line",{x1:"297",y1:"160",x2:"297",y2:"196",stroke:"#22d3ee",strokeWidth:"1.8",className:"animate-flow-line"}),d.jsxs("circle",{r:"2.5",fill:"#22d3ee",filter:"url(#pwGlow)",children:[d.jsx("animate",{attributeName:"cy",values:"160;196",dur:"1.2s",repeatCount:"indefinite"}),d.jsx("animate",{attributeName:"cx",values:"297;297",dur:"1.2s",repeatCount:"indefinite"})]}),d.jsx("rect",{x:"232",y:"196",width:"130",height:"48",rx:"10",fill:"#0f172a",stroke:n==="Controller"?"#fff":"#22d3ee",strokeWidth:n==="Controller"?"2":"1.4"}),d.jsx("text",{x:"297",y:"217",textAnchor:"middle",fill:"#f8fafc",fontSize:"10",fontFamily:"monospace",fontWeight:"700",children:"ESP32 / S3 MCU"}),d.jsx("text",{x:"297",y:"232",textAnchor:"middle",fill:"#94a3b8",fontSize:"7.5",fontFamily:"monospace",children:"5V In → 3.3V LDO"})]}),d.jsxs("g",{opacity:s("3.3V")?1:.22,className:"transition-opacity duration-300",children:[d.jsx("path",{d:"M297 244 L297 272 L190 272",fill:"none",stroke:"#10b981",strokeWidth:"1.8",className:"animate-flow-line"}),d.jsx("circle",{r:"2.5",fill:"#10b981",filter:"url(#pwGlow)",children:d.jsx("animateMotion",{dur:"1.5s",repeatCount:"indefinite",path:"M297 244 L297 272 L190 272"})}),d.jsx("text",{x:"242",y:"266",fill:"#34d399",fontSize:"8",fontFamily:"monospace",children:"3.3V BUS"}),[{cat:"Force Sensor",label:"HX711 + Load Cell",sub:"3.3V · ~2 mA",x:18,y:292},{cat:"ToF Sensor",label:"VL53L0X ToF",sub:"3.3V · ~20 mA",x:198,y:292},{cat:"Display",label:'2.4" ILI9341 TFT',sub:"3.3V · 80–120 mA",x:18,y:340},{cat:"Endstops",label:"2× Limit Switches",sub:"3.3V GPIO Logic",x:198,y:340}].map(a=>d.jsxs("g",{children:[d.jsx("rect",{x:a.x,y:a.y,width:"164",height:"38",rx:"8",fill:"#0f172a",stroke:n===a.cat?"#fff":"#10b981",strokeWidth:n===a.cat?"2":"1.2"}),d.jsx("text",{x:a.x+82,y:a.y+16,textAnchor:"middle",fill:"#f8fafc",fontSize:"9",fontFamily:"monospace",fontWeight:"600",children:a.label}),d.jsx("text",{x:a.x+82,y:a.y+29,textAnchor:"middle",fill:"#6ee7b7",fontSize:"7.5",fontFamily:"monospace",children:a.sub})]},a.cat))]})]})}),d.jsx("p",{className:"mt-2 text-center font-mono text-[11px] text-slate-500",children:"Hover any row or select a voltage rail to trace power flow"})]}),d.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[d.jsx("div",{className:"overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40",children:d.jsx("div",{className:"overflow-x-auto",children:d.jsxs("table",{className:"w-full text-left text-sm",children:[d.jsx("thead",{className:"border-b border-slate-800 bg-slate-900/80 text-xs uppercase text-slate-400 font-mono",children:d.jsxs("tr",{children:[d.jsx("th",{className:"px-4 py-3.5",children:"Category"}),d.jsx("th",{className:"px-4 py-3.5",children:"Part"}),d.jsx("th",{className:"px-4 py-3.5",children:"Voltage / Current"}),d.jsx("th",{className:"px-4 py-3.5",children:"Powered From"})]})}),d.jsx("tbody",{className:"divide-y divide-slate-800/70",children:O1.map(a=>{const o=r(a.category),l=Fu[a.category]??"5V";return d.jsxs("tr",{onMouseEnter:()=>i(a.category),onMouseLeave:()=>i(null),className:`cursor-pointer transition-all duration-200 ${o?"bg-slate-900/70 opacity-100":"opacity-35"} hover:bg-cyan-950/30`,children:[d.jsx("td",{className:"px-4 py-3",children:d.jsx("span",{className:`rounded-md border px-2 py-0.5 font-mono text-xs ${q1[l].badge}`,children:a.category})}),d.jsxs("td",{className:"px-4 py-3",children:[d.jsx("div",{className:"font-medium text-white",children:a.part}),d.jsx("div",{className:"text-xs text-slate-400",children:a.role})]}),d.jsx("td",{className:"px-4 py-3 font-mono text-xs text-slate-300 whitespace-nowrap",children:a.power}),d.jsx("td",{className:"px-4 py-3 text-xs text-slate-400 whitespace-nowrap",children:a.source})]},a.category)})})]})})}),d.jsx("div",{className:"rounded-xl border border-cyan-500/30 bg-cyan-950/20 px-4 py-3 font-mono text-xs text-cyan-200",children:"Power Path: 12 V Bat (+) → Fuse 2 A → Switch → [Rail A: TMC2209 VM (+ 100 µF cap)] | [Rail B: LM2596 → 5.00 V → ESP32 → 3.3 V Sensors & TFT]"})]})]})}const K1=["CALIBRATING VL53L0X & HX711...","SYNCING DUAL-CORE ESP32-S3...","MEDFLOW TELEMETRY READY"];function Z1(){const[t,e]=ke.useState(0),[n,i]=ke.useState(0),[r,s]=ke.useState(!1),[a,o]=ke.useState(!1);return ke.useEffect(()=>{const l=performance.now(),c=1250;let h=0;const p=x=>{const S=Math.min(1,(x-l)/c),_=1-Math.pow(1-S,2.5),f=Math.round(_*100);e(f),f<40?i(0):f<82?i(1):i(2),S<1&&(h=requestAnimationFrame(p))};h=requestAnimationFrame(p);const u=setTimeout(()=>s(!0),1350),m=setTimeout(()=>o(!0),2050);return()=>{cancelAnimationFrame(h),clearTimeout(u),clearTimeout(m)}},[]),a?null:d.jsxs("div",{className:`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950 bg-grid-pattern overflow-hidden transition-all duration-700 ease-out ${r?"opacity-0 scale-105 pointer-events-none":"opacity-100 scale-100"}`,children:[d.jsx("div",{className:"pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-3xl animate-pulse"}),d.jsx("div",{className:"pointer-events-none absolute h-[260px] w-[260px] rounded-full bg-emerald-500/10 blur-2xl"}),d.jsxs("div",{className:"relative flex h-44 w-44 items-center justify-center",children:[d.jsx("div",{className:"absolute inset-4 rounded-full border border-cyan-400/40 animate-sonar"}),d.jsx("div",{className:"absolute inset-4 rounded-full border border-emerald-400/30 animate-sonar",style:{animationDelay:"0.6s"}}),d.jsx("div",{className:"absolute inset-0 rounded-full border border-dashed border-sky-400/30 animate-spin-reverse"}),d.jsx("div",{className:"absolute inset-3 rounded-full border-2 border-transparent border-t-cyan-400 border-r-emerald-400/60 animate-spin-slow",children:d.jsx("span",{className:"absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,1)]"})}),d.jsx("div",{className:"absolute inset-7 rounded-full border border-cyan-500/25 bg-slate-950/60 backdrop-blur-sm"}),d.jsx(Pv,{className:"relative z-10 h-20 w-20 rounded-2xl shadow-[0_0_45px_rgba(34,211,238,0.5)] animate-float"})]}),d.jsxs("svg",{viewBox:"0 0 260 36",fill:"none",className:"mt-5 h-9 w-64",children:[d.jsx("defs",{children:d.jsxs("linearGradient",{id:"preEcg",x1:"0",y1:"0",x2:"260",y2:"0",gradientUnits:"userSpaceOnUse",children:[d.jsx("stop",{offset:"0%",stopColor:"#06b6d4",stopOpacity:"0.2"}),d.jsx("stop",{offset:"50%",stopColor:"#22d3ee"}),d.jsx("stop",{offset:"100%",stopColor:"#10b981"})]})}),d.jsx("path",{d:"M4 20 H68 L80 20 L88 6 L98 32 L108 14 L116 20 H156 L166 20 L174 8 L184 30 L194 15 L202 20 H256",stroke:"url(#preEcg)",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",className:"animate-ecg-draw drop-shadow-[0_0_8px_rgba(34,211,238,0.75)]"})]}),d.jsxs("div",{className:"mt-3 flex flex-col items-center",children:[d.jsxs("div",{className:"text-xl font-extrabold tracking-tight text-white",children:["Med",d.jsx("span",{className:"text-cyan-400",children:"Flow"})]}),d.jsx("div",{className:"mt-1.5 font-mono text-[11px] tracking-[0.22em] text-cyan-300/90",children:K1[n]}),d.jsxs("div",{className:"mt-4 flex w-56 items-center gap-3",children:[d.jsx("div",{className:"h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800/90",children:d.jsx("div",{className:"h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 shadow-[0_0_12px_rgba(34,211,238,0.8)] transition-[width] duration-75",style:{width:`${t}%`}})}),d.jsxs("span",{className:"w-9 text-right font-mono text-[11px] font-semibold text-cyan-300",children:[t,"%"]})]})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qf="188",Js={ROTATE:0,DOLLY:1,PAN:2},Ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},J1=0,Vm=1,Q1=2,Kl=1,Lv=2,ja=3,rs=0,Dn=1,Ri=2,Qs=0,io=1,Wm=2,jm=3,Xm=4,eM=5,Ps=100,tM=101,nM=102,iM=103,rM=104,sM=200,aM=201,oM=202,lM=203,Dv=204,Iv=205,cM=206,uM=207,dM=208,hM=209,fM=210,pM=211,mM=212,gM=213,xM=214,dh=0,hh=1,fh=2,wo=3,ph=4,mh=5,gh=6,xh=7,Uv=0,vM=1,_M=2,Zi=0,Fv=1,kv=2,Ov=3,ep=4,Bv=5,zv=6,Hv=7,Gv=300,Nr=301,ss=302,Zl=303,Jl=304,vh=1e3,$i=1001,_h=1002,Vt=1003,ku=1004,Ym=1005,Cn=1006,yM=1007,la=1008,Hn=1009,Vv=1010,Wv=1011,bo=1012,tp=1013,Di=1014,fi=1015,Ii=1016,np=1017,ip=1018,ca=1020,jv=35902,Xv=35899,Yv=1021,qv=1022,Ci=1023,ir=1026,Xi=1027,$v=1028,rp=1029,as=1030,sp=1031,ap=1033,Ql=33776,ec=33777,tc=33778,nc=33779,yh=35840,Sh=35841,Mh=35842,Eh=35843,wh=36196,bh=37492,Th=37496,Ah=37488,Rh=37489,Nc=37490,Ch=37491,Nh=37808,Ph=37809,Lh=37810,Dh=37811,Ih=37812,Uh=37813,Fh=37814,kh=37815,Oh=37816,Bh=37817,zh=37818,Hh=37819,Gh=37820,Vh=37821,Wh=36492,jh=36494,Xh=36495,Yh=36283,qh=36284,Pc=36285,$h=36286,SM=3200,Kh=0,MM=1,gr="",qn="srgb",Lc="srgb-linear",Dc="linear",Mt="srgb",Ou=7680,EM=519,wM=512,bM=513,TM=514,Kv=515,AM=516,RM=517,Zv=518,Jv=519,CM=35044,qm="300 es",pi=2e3,To=2001;function NM(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ic(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function PM(){const t=Ic("canvas");return t.style.display="block",t}const $m={};function Km(...t){const e="THREE."+t.shift();console.log(e,...t)}function Qv(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Xe(...t){t=Qv(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function pt(...t){t=Qv(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function mi(...t){const e=t.join(" ");e in $m||($m[e]=!0,Xe(...t))}function LM(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const DM={[dh]:dh,[fh]:gh,[ph]:ph,[wo]:mh,[hh]:hh,[gh]:fh,[xh]:xh,[mh]:wo};class Fr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ic=Math.PI/180,Zh=180/Math.PI;function ga(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[t&255]+hn[t>>8&255]+hn[t>>16&255]+hn[t>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[n&63|128]+hn[n>>8&255]+"-"+hn[n>>16&255]+hn[n>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function st(t,e,n){return Math.max(e,Math.min(n,t))}function IM(t,e){return(t%e+e)%e}function Bu(t,e,n){return(1-n)*t+n*e}function Jh(t){return Math.pow(2,Math.floor(Math.log2(t)))}function op(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function UM(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=op(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function FM(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=op(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const kM={DEG2RAD:ic},Mp=class Mp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mp.prototype.isVector2=!0;let oe=Mp;class Pr{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],p=i[r+3],u=s[a+0],m=s[a+1],x=s[a+2],S=s[a+3];if(p!==S||l!==u||c!==m||h!==x){let _=l*u+c*m+h*x+p*S;_<0&&(u=-u,m=-m,x=-x,S=-S,_=-_);let f=1-o;if(_<.9995){const v=Math.acos(_),y=Math.sin(v);f=Math.sin(f*v)/y,o=Math.sin(o*v)/y,l=l*f+u*o,c=c*f+m*o,h=h*f+x*o,p=p*f+S*o}else{l=l*f+u*o,c=c*f+m*o,h=h*f+x*o,p=p*f+S*o;const v=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=v,c*=v,h*=v,p*=v}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],p=s[a],u=s[a+1],m=s[a+2],x=s[a+3];return e[n]=o*x+h*p+l*m-c*u,e[n+1]=l*x+h*u+c*p-o*m,e[n+2]=c*x+h*m+o*u-l*p,e[n+3]=h*x-o*p-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),p=o(s/2),u=l(i/2),m=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=u*h*p+c*m*x,this._y=c*m*p-u*h*x,this._z=c*h*x+u*m*p,this._w=c*h*p-u*m*x;break;case"YXZ":this._x=u*h*p+c*m*x,this._y=c*m*p-u*h*x,this._z=c*h*x-u*m*p,this._w=c*h*p+u*m*x;break;case"ZXY":this._x=u*h*p-c*m*x,this._y=c*m*p+u*h*x,this._z=c*h*x+u*m*p,this._w=c*h*p-u*m*x;break;case"ZYX":this._x=u*h*p-c*m*x,this._y=c*m*p+u*h*x,this._z=c*h*x-u*m*p,this._w=c*h*p+u*m*x;break;case"YZX":this._x=u*h*p+c*m*x,this._y=c*m*p+u*h*x,this._z=c*h*x-u*m*p,this._w=c*h*p-u*m*x;break;case"XZY":this._x=u*h*p-c*m*x,this._y=c*m*p-u*h*x,this._z=c*h*x+u*m*p,this._w=c*h*p+u*m*x;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],p=n[10],u=i+o+p;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(i>o&&i>p){const m=2*Math.sqrt(1+i-o-p);this._w=(h-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>p){const m=2*Math.sqrt(1+o-i-p);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+p-i-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ep=class Ep{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Zm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Zm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*n-s*r),p=2*(s*i-a*n);return this.x=n+l*c+a*p-o*h,this.y=i+l*h+o*c-s*p,this.z=r+l*p+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this.z=st(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this.z=st(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zu.copy(this).projectOnVector(e),this.sub(zu)}reflect(e){return this.sub(zu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ep.prototype.isVector3=!0;let U=Ep;const zu=new U,Zm=new Pr,wp=class wp{constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],u=i[2],m=i[5],x=i[8],S=r[0],_=r[3],f=r[6],v=r[1],y=r[4],M=r[7],A=r[2],T=r[5],g=r[8];return s[0]=a*S+o*v+l*A,s[3]=a*_+o*y+l*T,s[6]=a*f+o*M+l*g,s[1]=c*S+h*v+p*A,s[4]=c*_+h*y+p*T,s[7]=c*f+h*M+p*g,s[2]=u*S+m*v+x*A,s[5]=u*_+m*y+x*T,s[8]=u*f+m*M+x*g,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,u=o*l-h*s,m=c*s-a*l,x=n*p+i*u+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/x;return e[0]=p*S,e[1]=(r*c-h*i)*S,e[2]=(o*i-r*a)*S,e[3]=u*S,e[4]=(h*n-r*l)*S,e[5]=(r*s-o*n)*S,e[6]=m*S,e[7]=(i*l-c*n)*S,e[8]=(a*n-i*s)*S,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hu.makeScale(e,n)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hu.makeRotation(-e)),this}translate(e,n){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wp.prototype.isMatrix3=!0;let qe=wp;const Hu=new qe,Jm=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qm=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function OM(){const t={enabled:!0,workingColorSpace:Lc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Mt&&(r.r=Ji(r.r),r.g=Ji(r.g),r.b=Ji(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(r.r=ea(r.r),r.g=ea(r.g),r.b=ea(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===gr?Dc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Lc]:{primaries:e,whitePoint:i,transfer:Dc,toXYZ:Jm,fromXYZ:Qm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Jm,fromXYZ:Qm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),t}const ht=OM();function Ji(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ea(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let _s;class BM{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_s===void 0&&(_s=Ic("canvas")),_s.width=e.width,_s.height=e.height;const r=_s.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=_s}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ic("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ji(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ji(n[i]/255)*255):n[i]=Ji(n[i]);return{data:n,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zM=0;class lp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zM++}),this.uuid=ga(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Gu(r[a].image)):s.push(Gu(r[a]))}else s=Gu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Gu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?BM.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let HM=0;const Vu=new U;class mn extends Fr{constructor(e=mn.DEFAULT_IMAGE,n=mn.DEFAULT_MAPPING,i=$i,r=$i,s=Cn,a=la,o=Ci,l=Hn,c=mn.DEFAULT_ANISOTROPY,h=gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:HM++}),this.uuid=ga(),this.name="",this.source=new lp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vu).x}get height(){return this.source.getSize(Vu).y}get depth(){return this.source.getSize(Vu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Xe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Xe(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vh:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case _h:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vh:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case _h:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Gv;mn.DEFAULT_ANISOTROPY=1;const bp=class bp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const n=st(e.w,-1,1);this.w=2*Math.acos(n);const i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],m=l[5],x=l[9],S=l[2],_=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-S)<.01&&Math.abs(x-_)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+S)<.1&&Math.abs(x+_)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(c+1)/2,M=(m+1)/2,A=(f+1)/2,T=(h+u)/4,g=(p+S)/4,E=(x+_)/4;return y>M&&y>A?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=T/i,s=g/i):M>A?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=T/r,s=E/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=g/s,r=E/s),this.set(i,r,s,n),this}let v=Math.sqrt((_-x)*(_-x)+(p-S)*(p-S)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(_-x)/v,this.y=(p-S)/v,this.z=(u-h)/v,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this.z=st(this.z,e.z,n.z),this.w=st(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this.z=st(this.z,e,n),this.w=st(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bp.prototype.isVector4=!0;let Pt=bp;class GM extends Fr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Pt(0,0,e,n),this.scissorTest=!1,this.viewport=new Pt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new mn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new lp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends GM{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class e_ extends mn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class VM extends mn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Hc=class Hc{constructor(e,n,i,r,s,a,o,l,c,h,p,u,m,x,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,h,p,u,m,x,S,_)}set(e,n,i,r,s,a,o,l,c,h,p,u,m,x,S,_){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=u,f[3]=m,f[7]=x,f[11]=S,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/ys.setFromMatrixColumn(e,0).length(),s=1/ys.setFromMatrixColumn(e,1).length(),a=1/ys.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const u=a*h,m=a*p,x=o*h,S=o*p;n[0]=l*h,n[4]=-l*p,n[8]=c,n[1]=m+x*c,n[5]=u-S*c,n[9]=-o*l,n[2]=S-u*c,n[6]=x+m*c,n[10]=a*l}else if(e.order==="YXZ"){const u=l*h,m=l*p,x=c*h,S=c*p;n[0]=u+S*o,n[4]=x*o-m,n[8]=a*c,n[1]=a*p,n[5]=a*h,n[9]=-o,n[2]=m*o-x,n[6]=S+u*o,n[10]=a*l}else if(e.order==="ZXY"){const u=l*h,m=l*p,x=c*h,S=c*p;n[0]=u-S*o,n[4]=-a*p,n[8]=x+m*o,n[1]=m+x*o,n[5]=a*h,n[9]=S-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const u=a*h,m=a*p,x=o*h,S=o*p;n[0]=l*h,n[4]=x*c-m,n[8]=u*c+S,n[1]=l*p,n[5]=S*c+u,n[9]=m*c-x,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const u=a*l,m=a*c,x=o*l,S=o*c;n[0]=l*h,n[4]=S-u*p,n[8]=x*p+m,n[1]=p,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=m*p+x,n[10]=u-S*p}else if(e.order==="XZY"){const u=a*l,m=a*c,x=o*l,S=o*c;n[0]=l*h,n[4]=-p,n[8]=c*h,n[1]=u*p+S,n[5]=a*h,n[9]=m*p-x,n[2]=x*p-m,n[6]=o*h,n[10]=S*p+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(WM,e,jM)}lookAt(e,n,i){const r=this.elements;return kn.subVectors(e,n),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),lr.crossVectors(i,kn),lr.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),lr.crossVectors(i,kn)),lr.normalize(),al.crossVectors(kn,lr),r[0]=lr.x,r[4]=al.x,r[8]=kn.x,r[1]=lr.y,r[5]=al.y,r[9]=kn.y,r[2]=lr.z,r[6]=al.z,r[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],u=i[9],m=i[13],x=i[2],S=i[6],_=i[10],f=i[14],v=i[3],y=i[7],M=i[11],A=i[15],T=r[0],g=r[4],E=r[8],P=r[12],C=r[1],F=r[5],G=r[9],k=r[13],D=r[2],H=r[6],$=r[10],z=r[14],O=r[3],B=r[7],V=r[11],te=r[15];return s[0]=a*T+o*C+l*D+c*O,s[4]=a*g+o*F+l*H+c*B,s[8]=a*E+o*G+l*$+c*V,s[12]=a*P+o*k+l*z+c*te,s[1]=h*T+p*C+u*D+m*O,s[5]=h*g+p*F+u*H+m*B,s[9]=h*E+p*G+u*$+m*V,s[13]=h*P+p*k+u*z+m*te,s[2]=x*T+S*C+_*D+f*O,s[6]=x*g+S*F+_*H+f*B,s[10]=x*E+S*G+_*$+f*V,s[14]=x*P+S*k+_*z+f*te,s[3]=v*T+y*C+M*D+A*O,s[7]=v*g+y*F+M*H+A*B,s[11]=v*E+y*G+M*$+A*V,s[15]=v*P+y*k+M*z+A*te,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],m=e[14],x=e[3],S=e[7],_=e[11],f=e[15],v=l*m-c*u,y=o*m-c*p,M=o*u-l*p,A=a*m-c*h,T=a*u-l*h,g=a*p-o*h;return n*(S*v-_*y+f*M)-i*(x*v-_*A+f*T)+r*(x*y-S*A+f*g)-s*(x*M-S*T+_*g)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return n*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],m=e[11],x=e[12],S=e[13],_=e[14],f=e[15],v=n*o-i*a,y=n*l-r*a,M=n*c-s*a,A=i*l-r*o,T=i*c-s*o,g=r*c-s*l,E=h*S-p*x,P=h*_-u*x,C=h*f-m*x,F=p*_-u*S,G=p*f-m*S,k=u*f-m*_,D=v*k-y*G+M*F+A*C-T*P+g*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/D;return e[0]=(o*k-l*G+c*F)*H,e[1]=(r*G-i*k-s*F)*H,e[2]=(S*g-_*T+f*A)*H,e[3]=(u*T-p*g-m*A)*H,e[4]=(l*C-a*k-c*P)*H,e[5]=(n*k-r*C+s*P)*H,e[6]=(_*M-x*g-f*y)*H,e[7]=(h*g-u*M+m*y)*H,e[8]=(a*G-o*C+c*E)*H,e[9]=(i*C-n*G-s*E)*H,e[10]=(x*T-S*M+f*v)*H,e[11]=(p*M-h*T-m*v)*H,e[12]=(o*P-a*F-l*E)*H,e[13]=(n*F-i*P+r*E)*H,e[14]=(S*y-x*A-_*v)*H,e[15]=(h*A-p*y+u*v)*H,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,h=a+a,p=o+o,u=s*c,m=s*h,x=s*p,S=a*h,_=a*p,f=o*p,v=l*c,y=l*h,M=l*p,A=i.x,T=i.y,g=i.z;return r[0]=(1-(S+f))*A,r[1]=(m+M)*A,r[2]=(x-y)*A,r[3]=0,r[4]=(m-M)*T,r[5]=(1-(u+f))*T,r[6]=(_+v)*T,r[7]=0,r[8]=(x+y)*g,r[9]=(_-v)*g,r[10]=(1-(u+S))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=ys.set(r[0],r[1],r[2]).length();const o=ys.set(r[4],r[5],r[6]).length(),l=ys.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ai.copy(this);const c=1/a,h=1/o,p=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=p,ai.elements[9]*=p,ai.elements[10]*=p,n.setFromRotationMatrix(ai),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=pi,l=!1){const c=this.elements,h=2*s/(n-e),p=2*s/(i-r),u=(n+e)/(n-e),m=(i+r)/(i-r);let x,S;if(l)x=s/(a-s),S=a*s/(a-s);else if(o===pi)x=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===To)x=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=pi,l=!1){const c=this.elements,h=2/(n-e),p=2/(i-r),u=-(n+e)/(n-e),m=-(i+r)/(i-r);let x,S;if(l)x=1/(a-s),S=a/(a-s);else if(o===pi)x=-2/(a-s),S=-(a+s)/(a-s);else if(o===To)x=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Hc.prototype.isMatrix4=!0;let Rt=Hc;const ys=new U,ai=new Rt,WM=new U(0,0,0),jM=new U(1,1,1),lr=new U,al=new U,kn=new U,e0=new Rt,t0=new Pr;class Lr{constructor(e=0,n=0,i=0,r=Lr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],p=r[2],u=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return e0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(e0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return t0.setFromEuler(this),this.setFromQuaternion(t0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Lr.DEFAULT_ORDER="XYZ";class cp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let XM=0;const n0=new U,Ss=new Pr,Oi=new Rt,ol=new U,Ua=new U,YM=new U,qM=new Pr,i0=new U(1,0,0),r0=new U(0,1,0),s0=new U(0,0,1),a0={type:"added"},$M={type:"removed"},Ms={type:"childadded",child:null},Wu={type:"childremoved",child:null};let ju=!0,Xu=!0;class In extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:XM++}),this.uuid=ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const e=new U,n=new Lr,i=new Pr,r=new U(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Rt},normalMatrix:{value:new qe}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=ju,this.matrixWorldAutoUpdate=Xu,this.matrixWorldNeedsUpdate=!1,this.layers=new cp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ss.setFromAxisAngle(e,n),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,n){return Ss.setFromAxisAngle(e,n),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(i0,e)}rotateY(e){return this.rotateOnAxis(r0,e)}rotateZ(e){return this.rotateOnAxis(s0,e)}translateOnAxis(e,n){return n0.copy(e).applyQuaternion(this.quaternion),this.position.add(n0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(i0,e)}translateY(e){return this.translateOnAxis(r0,e)}translateZ(e){return this.translateOnAxis(s0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ol.copy(e):ol.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Ua,ol,this.up):Oi.lookAt(ol,Ua,this.up),this.quaternion.setFromRotationMatrix(Oi),r&&(Oi.extractRotation(r.matrixWorld),Ss.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(a0),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent($M),Wu.child=e,this.dispatchEvent(Wu),Wu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(a0),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,e,YM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,qM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ju}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ju=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xu=e}}In.DEFAULT_UP=new U(0,1,0);class rn extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const KM={type:"move"};class Yu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const S of e.hand.values()){const _=n.getJointPose(S,i),f=this._getHandJoint(c,S);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}const h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),m=.02,x=.005;c.inputState.pinching&&u>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(KM)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const t_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Br={h:0,s:0,l:0};function qu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Qe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ht.workingColorSpace){return this.r=e,this.g=n,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ht.workingColorSpace){if(e=IM(e,1),n=st(n,0,1),i=st(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=qu(a,s,e+1/3),this.g=qu(a,s,e),this.b=qu(a,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,n=qn){function i(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=qn){const i=t_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return ht.workingToColorSpace(fn.copy(this),e),Math.round(st(fn.r*255,0,255))*65536+Math.round(st(fn.g*255,0,255))*256+Math.round(st(fn.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ht.workingColorSpace){ht.workingToColorSpace(fn.copy(this),n);const i=fn.r,r=fn.g,s=fn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=ht.workingColorSpace){return ht.workingToColorSpace(fn.copy(this),n),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=qn){ht.workingToColorSpace(fn.copy(this),e);const n=fn.r,i=fn.g,r=fn.b;return e!==qn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+n,oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(oi),e.getHSL(Br),oi.s===0&&(oi.h=Br.h),Br.s===0&&(Br.h=oi.h);const i=Bu(oi.h,Br.h,n),r=Bu(oi.s,Br.s,n),s=Bu(oi.l,Br.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new Qe;Qe.NAMES=t_;class Uc{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=n,this.far=i}clone(){return new Uc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ZM extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Lr,this.environmentIntensity=1,this.environmentRotation=new Lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const li=new U,Bi=new U,$u=new U,zi=new U,Es=new U,ws=new U,o0=new U,Ku=new U,Zu=new U,Ju=new U,Qu=new Pt,ed=new Pt,td=new Pt;class xr{constructor(e=new U,n=new U,i=new U){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),li.subVectors(e,n),r.cross(li);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){li.subVectors(r,n),Bi.subVectors(i,n),$u.subVectors(e,n);const a=li.dot(li),o=li.dot(Bi),l=li.dot($u),c=Bi.dot(Bi),h=Bi.dot($u),p=a*c-o*o;if(p===0)return s.set(0,0,0),null;const u=1/p,m=(c*l-o*h)*u,x=(a*h-o*l)*u;return s.set(1-m-x,x,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Qu.setScalar(0),ed.setScalar(0),td.setScalar(0),Qu.fromBufferAttribute(e,n),ed.fromBufferAttribute(e,i),td.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Qu,s.x),a.addScaledVector(ed,s.y),a.addScaledVector(td,s.z),a}static isFrontFacing(e,n,i,r){return li.subVectors(i,n),Bi.subVectors(e,n),li.cross(Bi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),li.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return xr.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return xr.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return xr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Es.subVectors(r,i),ws.subVectors(s,i),Ku.subVectors(e,i);const l=Es.dot(Ku),c=ws.dot(Ku);if(l<=0&&c<=0)return n.copy(i);Zu.subVectors(e,r);const h=Es.dot(Zu),p=ws.dot(Zu);if(h>=0&&p<=h)return n.copy(r);const u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector(Es,a);Ju.subVectors(e,s);const m=Es.dot(Ju),x=ws.dot(Ju);if(x>=0&&m<=x)return n.copy(s);const S=m*c-l*x;if(S<=0&&c>=0&&x<=0)return o=c/(c-x),n.copy(i).addScaledVector(ws,o);const _=h*x-m*p;if(_<=0&&p-h>=0&&m-x>=0)return o0.subVectors(s,r),o=(p-h)/(p-h+(m-x)),n.copy(r).addScaledVector(o0,o);const f=1/(_+S+u);return a=S*f,o=u*f,n.copy(i).addScaledVector(Es,a).addScaledVector(ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Fo{constructor(e=new U(1/0,1/0,1/0),n=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ci.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ci.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ci.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(s,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ll.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ll.copy(i.boundingBox)),ll.applyMatrix4(e.matrixWorld),this.union(ll)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fa),cl.subVectors(this.max,Fa),bs.subVectors(e.a,Fa),Ts.subVectors(e.b,Fa),As.subVectors(e.c,Fa),!nd(JM,bs,Ts,As,cl)))return!1;cr.subVectors(Ts,bs),ur.subVectors(As,Ts),zr.subVectors(bs,As);let n=[0,-cr.z,cr.y,0,-ur.z,ur.y,0,-zr.z,zr.y,cr.z,0,-cr.x,ur.z,0,-ur.x,zr.z,0,-zr.x,-cr.y,cr.x,0,-ur.y,ur.x,0,-zr.y,zr.x,0];return nd(n,bs,Ts,As,cl)?(ul.crossVectors(cr,ur),n=[ul.x,ul.y,ul.z],nd(n,bs,Ts,As,cl)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hi=[new U,new U,new U,new U,new U,new U,new U,new U],ci=new U,ll=new Fo,bs=new U,Ts=new U,As=new U,cr=new U,ur=new U,zr=new U,Fa=new U,cl=new U,ul=new U,Hr=new U,JM=[1,0,0,0,1,0,0,0,1];function nd(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Hr.fromArray(t,s);const o=r.x*Math.abs(Hr.x)+r.y*Math.abs(Hr.y)+r.z*Math.abs(Hr.z),l=e.dot(Hr),c=n.dot(Hr),h=i.dot(Hr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Yt=new U,dl=new oe;let QM=0;class Jr extends Fr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:QM++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=CM,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=e!==void 0?op(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)dl.fromBufferAttribute(this,n),dl.applyMatrix3(e),this.setXY(n,dl.x,dl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix3(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix4(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyNormalMatrix(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.transformDirection(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):UM(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):FM(e,this.array)}}class n_ extends Jr{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class i_ extends Jr{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class yt extends Jr{constructor(e,n,i){super(new Float32Array(e),n,i)}}const eE=new Fo,ka=new U,id=new U;class ru{constructor(e=new U,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):eE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);const n=ka.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ka,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(id.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(id)),this.expandByPoint(ka.copy(e.center).sub(id))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let tE=0;const Yn=new Rt,rd=new In,Rs=new U,On=new Fo,Oa=new Fo,Mi=new U,hl=new U,fl=new U;class Mn extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tE++}),this.uuid=ga(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(NM(e)?i_:n_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,n,i){return Yn.makeTranslation(e,n,i),this.applyMatrix4(Yn),this}scale(e,n,i){return Yn.makeScale(e,n,i),this.applyMatrix4(Yn),this}lookAt(e){return rd.lookAt(e),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];On.setFromBufferAttribute(s),this.morphTargetsRelative?(hl.addVectors(this.boundingBox.min,On.min),fl.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(hl),this.boundingBox.expandByPoint(fl)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ru);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Oa.setFromBufferAttribute(o),this.morphTargetsRelative?(hl.addVectors(On.min,Oa.min),fl.addVectors(On.max,Oa.max),On.expandByPoint(hl),On.expandByPoint(fl)):(On.expandByPoint(Oa.min),On.expandByPoint(Oa.max))}On.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Mi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Mi));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mi.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(e,c),Mi.add(Rs)),r=Math.max(r,i.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Jr(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new U,l[P]=new U;const h=new U,p=new U,u=new U,m=new oe,x=new oe,S=new oe,_=new U,f=new U;function v(P,C,F){c[P]=c[C]=c[F]=1,h.fromBufferAttribute(i,P),p.fromBufferAttribute(i,C),u.fromBufferAttribute(i,F),m.fromBufferAttribute(s,P),x.fromBufferAttribute(s,C),S.fromBufferAttribute(s,F),p.sub(h),u.sub(h),x.sub(m),S.sub(m);const G=1/(x.x*S.y-S.x*x.y);isFinite(G)&&(_.copy(p).multiplyScalar(S.y).addScaledVector(u,-x.y).multiplyScalar(G),f.copy(u).multiplyScalar(x.x).addScaledVector(p,-S.x).multiplyScalar(G),o[P].add(_),o[C].add(_),o[F].add(_),l[P].add(f),l[C].add(f),l[F].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,C=y.length;P<C;++P){const F=y[P],G=F.start,k=F.count;for(let D=G,H=Math.min(e.count,G+k);D<H;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const M=new U,A=new U,T=new U,g=new U;function E(P){T.fromBufferAttribute(r,P),g.copy(T);const C=o[P];M.copy(C),M.sub(T.multiplyScalar(T.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),A.crossVectors(g,C);const G=A.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,G)}for(let P=0,C=i.count;P<C;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Jr(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);const r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,p=new U;if(e)for(let u=0,m=e.count;u<m;u+=3){const x=e.getX(u+0),S=e.getX(u+1),_=e.getX(u+2);r.fromBufferAttribute(n,x),s.fromBufferAttribute(n,S),a.fromBufferAttribute(n,_),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,_),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,m=n.count;u<m;u+=3)r.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Mi.fromBufferAttribute(e,n),Mi.normalize(),e.setXYZ(n,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h);let m=0,x=0;for(let S=0,_=l.length;S<_;S++){o.isInterleavedBufferAttribute?m=l[S]*o.data.stride+o.offset:m=l[S]*h;for(let f=0;f<h;f++)u[x++]=c[m++]}return new Jr(u,h,p)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Mn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,p=c.length;h<p;h++){const u=c[h],m=e(u,i);l.push(m)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){const m=c[p];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(n))}const s=e.morphAttributes;for(const c in s){const h=[],p=s[c];for(let u=0,m=p.length;u<m;u++)h.push(p[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sd=new U,nE=new U,iE=new qe;class ji{constructor(e=new U(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=sd.subVectors(i,n).cross(nE.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(sd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||iE.getNormalMatrix(e),r=this.coplanarPoint(sd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let rE=0;class xa extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rE++}),this.uuid=ga(),this.name="",this.type="Material",this.blending=io,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dv,this.blendDst=Iv,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=EM,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ou,this.stencilZFail=Ou,this.stencilZPass=Ou,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Xe(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Xe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ji().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Gi=new U,ad=new U,pl=new U,ml=new U;class su{constructor(e=new U,n=new U(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Gi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,n),Gi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){ad.copy(e).add(n).multiplyScalar(.5),pl.copy(n).sub(e).normalize(),ml.copy(this.origin).sub(ad);const s=e.distanceTo(n)*.5,a=-this.direction.dot(pl),o=ml.dot(this.direction),l=-ml.dot(pl),c=ml.lengthSq(),h=Math.abs(1-a*a);let p,u,m,x;if(h>0)if(p=a*l-o,u=a*o-l,x=s*h,p>=0)if(u>=-x)if(u<=x){const S=1/h;p*=S,u*=S,m=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=s,p=Math.max(0,-(a*u+o)),m=-p*p+u*(u+2*l)+c;else u=-s,p=Math.max(0,-(a*u+o)),m=-p*p+u*(u+2*l)+c;else u<=-x?(p=Math.max(0,-(-a*s+o)),u=p>0?-s:Math.min(Math.max(-s,-l),s),m=-p*p+u*(u+2*l)+c):u<=x?(p=0,u=Math.min(Math.max(-s,-l),s),m=u*(u+2*l)+c):(p=Math.max(0,-(a*s+o)),u=p>0?s:Math.min(Math.max(-s,-l),s),m=-p*p+u*(u+2*l)+c);else u=a>0?-s:s,p=Math.max(0,-(a*u+o)),m=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(ad).addScaledVector(pl,u),m}intersectSphere(e,n){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);const i=Gi.dot(this.direction),r=Gi.dot(Gi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,u=e.y-a.y,m=e.z-a.z,x=n.x-a.x,S=n.y-a.y,_=n.z-a.z,f=i.x-a.x,v=i.y-a.y,y=i.z-a.z,M=Math.abs(l),A=Math.abs(c),T=Math.abs(h);let g,E,P,C,F,G,k,D,H,$,z,O;if(M>=A&&M>=T?(P=l,G=p,H=x,O=f,l>=0?(g=c,E=h,C=u,F=m,k=S,D=_,$=v,z=y):(g=h,E=c,C=m,F=u,k=_,D=S,$=y,z=v)):A>=T?(P=c,G=u,H=S,O=v,c>=0?(g=h,E=l,C=m,F=p,k=_,D=x,$=y,z=f):(g=l,E=h,C=p,F=m,k=x,D=_,$=f,z=y)):(P=h,G=m,H=_,O=y,h>=0?(g=l,E=c,C=p,F=u,k=x,D=S,$=f,z=v):(g=c,E=l,C=u,F=p,k=S,D=x,$=v,z=f)),P===0)return null;const B=g/P,V=E/P,te=1/P,se=C-B*G,Le=F-V*G,q=k-B*H,ue=D-V*H,ge=$-B*O,Pe=z-V*O,Se=ge*ue-Pe*q,Oe=se*Pe-Le*ge,wt=q*Le-ue*se;if(r){if(Se<0||Oe<0||wt<0)return null}else if((Se<0||Oe<0||wt<0)&&(Se>0||Oe>0||wt>0))return null;const Ge=Se+Oe+wt;if(Ge===0)return null;const Ke=te*(Se*G+Oe*H+wt*O);return(Ge>0?Ke<0:Ke>0)?null:this.at(Ke/Ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rc extends xa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lr,this.combine=Uv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const l0=new Rt,Gr=new su,gl=new ru,c0=new U,xl=new U,vl=new U,_l=new U,u0=new U,d0=new U,h0=new U,yl=new oe,Sl=new oe,Ml=new oe,od=new Pt,El=new Pt,f0=new U,wl=new U;class We extends In{constructor(e=new Mn,n=new rc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){const r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,n);const l=this.morphTargetInfluences;if(a&&l){El.setScalar(0);for(let c=0,h=a.length;c<h;c++){const p=l[c];p!==0&&(od.fromBufferAttribute(a[c],n),o?El.addScaledVector(od,p):El.addScaledVector(od.sub(i),p))}i.add(El)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(s),Gr.copy(e.ray).recast(e.near),!(gl.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(gl,c0)===null||Gr.origin.distanceToSquared(c0)>(e.far-e.near)**2))&&(l0.copy(s).invert(),Gr.copy(e.ray).applyMatrix4(l0),!(i.boundingBox!==null&&Gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Gr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,u=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){const _=u[x],f=a[_.materialIndex],v=Math.max(_.start,m.start),y=Math.min(o.count,Math.min(_.start+_.count,m.start+m.count));for(let M=v,A=y;M<A;M+=3){const T=o.getX(M),g=o.getX(M+1),E=o.getX(M+2);r=bl(this,f,e,i,c,h,p,T,g,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const x=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let _=x,f=S;_<f;_+=3){const v=o.getX(_),y=o.getX(_+1),M=o.getX(_+2);r=bl(this,a,e,i,c,h,p,v,y,M),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){const _=u[x],f=a[_.materialIndex],v=Math.max(_.start,m.start),y=Math.min(l.count,Math.min(_.start+_.count,m.start+m.count));for(let M=v,A=y;M<A;M+=3){const T=M,g=M+1,E=M+2;r=bl(this,f,e,i,c,h,p,T,g,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const x=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let _=x,f=S;_<f;_+=3){const v=_,y=_+1,M=_+2;r=bl(this,a,e,i,c,h,p,v,y,M),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}}}function sE(t,e,n,i,r,s,a,o){let l;if(e.side===Dn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===rs,o),l===null)return null;wl.copy(o),wl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(wl);return c<n.near||c>n.far?null:{distance:c,point:wl.clone(),object:t}}function bl(t,e,n,i,r,s,a,o,l,c){t.getVertexAttribute("position",o,xl),t.getVertexAttribute("position",l,vl),t.getVertexAttribute("position",c,_l);const h=sE(t,e,n,i,xl,vl,_l,f0);if(h){const p=new U;xr.getBarycoord(f0,xl,vl,_l,p),r&&(t.getVertexAttribute("uv",o,yl),t.getVertexAttribute("uv",l,Sl),t.getVertexAttribute("uv",c,Ml),h.uv=new oe().addScaledVector(yl,p.x).addScaledVector(Sl,p.y).addScaledVector(Ml,p.z)),s&&(t.getVertexAttribute("uv1",o,yl),t.getVertexAttribute("uv1",l,Sl),t.getVertexAttribute("uv1",c,Ml),h.uv1=new oe().addScaledVector(yl,p.x).addScaledVector(Sl,p.y).addScaledVector(Ml,p.z)),a&&(t.getVertexAttribute("normal",o,u0),t.getVertexAttribute("normal",l,d0),t.getVertexAttribute("normal",c,h0),h.normal=new U().addScaledVector(u0,p.x).addScaledVector(d0,p.y).addScaledVector(h0,p.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new U,materialIndex:0};xr.getNormal(xl,vl,_l,u.normal),h.face=u,h.barycoord=p}return h}class aE extends mn{constructor(e=null,n=1,i=1,r,s,a,o,l,c=Vt,h=Vt,p,u){super(null,a,o,l,c,h,r,s,p,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vr=new ru,oE=new oe(.5,.5),Tl=new U;class Ao{constructor(e=new ji,n=new ji,i=new ji,r=new ji,s=new ji,a=new ji){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=pi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],p=s[5],u=s[6],m=s[7],x=s[8],S=s[9],_=s[10],f=s[11],v=s[12],y=s[13],M=s[14],A=s[15];if(r[0].setComponents(c-a,m-h,f-x,A-v).normalize(),r[1].setComponents(c+a,m+h,f+x,A+v).normalize(),r[2].setComponents(c+o,m+p,f+S,A+y).normalize(),r[3].setComponents(c-o,m-p,f-S,A-y).normalize(),i)r[4].setComponents(l,u,_,M).normalize(),r[5].setComponents(c-l,m-u,f-_,A-M).normalize();else if(r[4].setComponents(c-l,m-u,f-_,A-M).normalize(),n===pi)r[5].setComponents(c+l,m+u,f+_,A+M).normalize();else if(n===To)r[5].setComponents(l,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){Vr.center.set(0,0,0);const n=oE.distanceTo(e.center);return Vr.radius=.7071067811865476+n,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Tl.x=r.normal.x>0?e.max.x:e.min.x,Tl.y=r.normal.y>0?e.max.y:e.min.y,Tl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const p0=new Rt;class up{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];p0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ao),i[r].setFromProjectionMatrix(p0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Ao),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new up().copy(this)}}class r_ extends xa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fc=new U,kc=new U,m0=new Rt,Ba=new su,Al=new ru,ld=new U,g0=new U;class lE extends In{constructor(e=new Mn,n=new r_){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)Fc.fromBufferAttribute(n,r-1),kc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Fc.distanceTo(kc);e.setAttribute("lineDistance",new yt(i,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(r),Al.radius+=s,e.ray.intersectsSphere(Al)===!1)return;m0.copy(r).invert(),Ba.copy(e.ray).applyMatrix4(m0);const o=s/r.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const m=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let S=m,_=x-1;S<_;S+=c){const f=h.getX(S),v=h.getX(S+1),y=Rl(this,e,Ba,l,f,v,S);y&&n.push(y)}if(this.isLineLoop){const S=h.getX(x-1),_=h.getX(m),f=Rl(this,e,Ba,l,S,_,x-1);f&&n.push(f)}}else{const m=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let S=m,_=x-1;S<_;S+=c){const f=Rl(this,e,Ba,l,S,S+1,S);f&&n.push(f)}if(this.isLineLoop){const S=Rl(this,e,Ba,l,x-1,m,x-1);S&&n.push(S)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Rl(t,e,n,i,r,s,a){const o=t.geometry.attributes.position;if(Fc.fromBufferAttribute(o,r),kc.fromBufferAttribute(o,s),n.distanceSqToSegment(Fc,kc,ld,g0)>i)return;ld.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(ld);if(!(c<e.near||c>e.far))return{distance:c,point:g0.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}const x0=new U,v0=new U;class cE extends lE{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)x0.fromBufferAttribute(n,r),v0.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+x0.distanceTo(v0);e.setAttribute("lineDistance",new yt(i,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class s_ extends mn{constructor(e=[],n=Nr,i,r,s,a,o,l,c,h){super(e,n,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class a_ extends mn{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ua extends mn{constructor(e,n,i=Di,r,s,a,o=Vt,l=Vt,c,h=ir,p=1){if(h!==ir&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:p};super(u,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class o_ extends ua{constructor(e,n=Di,i=Nr,r,s,a=Vt,o=Vt,l,c=ir){const h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,n,i,r,s,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class l_ extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ft extends Mn{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],p=[];let u=0,m=0;x("z","y","x",-1,-1,i,n,e,a,s,0),x("z","y","x",1,-1,i,n,-e,a,s,1),x("x","z","y",1,1,e,i,n,r,a,2),x("x","z","y",1,-1,e,i,-n,r,a,3),x("x","y","z",1,-1,e,n,i,r,s,4),x("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(p,2));function x(S,_,f,v,y,M,A,T,g,E,P){const C=M/g,F=A/E,G=M/2,k=A/2,D=T/2,H=g+1,$=E+1;let z=0,O=0;const B=new U;for(let V=0;V<$;V++){const te=V*F-k;for(let se=0;se<H;se++){const Le=se*C-G;B[S]=Le*v,B[_]=te*y,B[f]=D,c.push(B.x,B.y,B.z),B[S]=0,B[_]=0,B[f]=T>0?1:-1,h.push(B.x,B.y,B.z),p.push(se/g),p.push(1-V/E),z+=1}}for(let V=0;V<E;V++)for(let te=0;te<g;te++){const se=u+te+H*V,Le=u+te+H*(V+1),q=u+(te+1)+H*(V+1),ue=u+(te+1)+H*V;l.push(se,Le,ue),l.push(Le,q,ue),O+=6}o.addGroup(m,O,P),m+=O,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class dp extends Mn{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],o=[],l=[],c=new U,h=new oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=n;p++,u+=3){const m=i+p/n*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=n;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ut extends Mn{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],p=[],u=[],m=[];let x=0;const S=[],_=i/2;let f=0;v(),a===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(m,2));function v(){const M=new U,A=new U;let T=0;const g=(n-e)/i;for(let E=0;E<=s;E++){const P=[],C=E/s,F=C*(n-e)+e;for(let G=0;G<=r;G++){const k=G/r,D=k*l+o,H=Math.sin(D),$=Math.cos(D);A.x=F*H,A.y=-C*i+_,A.z=F*$,p.push(A.x,A.y,A.z),M.set(H,g,$).normalize(),u.push(M.x,M.y,M.z),m.push(k,1-C),P.push(x++)}S.push(P)}for(let E=0;E<r;E++)for(let P=0;P<s;P++){const C=S[P][E],F=S[P+1][E],G=S[P+1][E+1],k=S[P][E+1];(e>0||P!==0)&&(h.push(C,F,k),T+=3),(n>0||P!==s-1)&&(h.push(F,G,k),T+=3)}c.addGroup(f,T,0),f+=T}function y(M){const A=x,T=new oe,g=new U;let E=0;const P=M===!0?e:n,C=M===!0?1:-1;for(let G=1;G<=r;G++)p.push(0,_*C,0),u.push(0,C,0),m.push(.5,.5),x++;const F=x;for(let G=0;G<=r;G++){const D=G/r*l+o,H=Math.cos(D),$=Math.sin(D);g.x=P*$,g.y=_*C,g.z=P*H,p.push(g.x,g.y,g.z),u.push(0,C,0),T.x=H*.5+.5,T.y=$*.5*C+.5,m.push(T.x,T.y),x++}for(let G=0;G<r;G++){const k=A+G,D=F+G;M===!0?h.push(D,D+1,k):h.push(D+1,D,k),E+=3}c.addGroup(f,E,M===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const h=i[r],u=i[r+1]-h,m=(a-h)/u;return(r+m)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new oe:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new U,r=[],s=[],a=[],o=new U,l=new Rt;for(let m=0;m<=e;m++){const x=m/e;r[m]=this.getTangentAt(x,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),p=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();const x=Math.acos(st(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,x))}a[m].crossVectors(r[m],s[m])}if(n===!0){let m=Math.acos(st(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],m*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class hp extends Ui{constructor(e=0,n=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new oe){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*p+this.aX,c=u*p+m*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class uE extends hp{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function fp(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,p){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+p)+(l-o)/p;u*=h,m*=h,r(a,o,u,m)},calc:function(s){const a=s*s,o=a*s;return t+e*s+n*a+i*o}}}const _0=new U,y0=new U,cd=new fp,ud=new fp,dd=new fp;class c_ extends Ui{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new U){const i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(y0.subVectors(r[0],r[1]).add(r[0]),c=y0);const p=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(_0.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=_0),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(p),m),S=Math.pow(p.distanceToSquared(u),m),_=Math.pow(u.distanceToSquared(h),m);S<1e-4&&(S=1),x<1e-4&&(x=S),_<1e-4&&(_=S),cd.initNonuniformCatmullRom(c.x,p.x,u.x,h.x,x,S,_),ud.initNonuniformCatmullRom(c.y,p.y,u.y,h.y,x,S,_),dd.initNonuniformCatmullRom(c.z,p.z,u.z,h.z,x,S,_)}else this.curveType==="catmullrom"&&(cd.initCatmullRom(c.x,p.x,u.x,h.x,this.tension),ud.initCatmullRom(c.y,p.y,u.y,h.y,this.tension),dd.initCatmullRom(c.z,p.z,u.z,h.z,this.tension));return i.set(cd.calc(l),ud.calc(l),dd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function S0(t,e,n,i,r){const s=(i-e)*.5,a=(r-n)*.5,o=t*t,l=t*o;return(2*n-2*i+s+a)*l+(-3*n+3*i-2*s-a)*o+s*t+n}function dE(t,e){const n=1-t;return n*n*e}function hE(t,e){return 2*(1-t)*t*e}function fE(t,e){return t*t*e}function ro(t,e,n,i){return dE(t,e)+hE(t,n)+fE(t,i)}function pE(t,e){const n=1-t;return n*n*n*e}function mE(t,e){const n=1-t;return 3*n*n*t*e}function gE(t,e){return 3*(1-t)*t*t*e}function xE(t,e){return t*t*t*e}function so(t,e,n,i,r){return pE(t,e)+mE(t,n)+gE(t,i)+xE(t,r)}class u_ extends Ui{constructor(e=new oe,n=new oe,i=new oe,r=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new oe){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(so(e,r.x,s.x,a.x,o.x),so(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vE extends Ui{constructor(e=new U,n=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new U){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(so(e,r.x,s.x,a.x,o.x),so(e,r.y,s.y,a.y,o.y),so(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class d_ extends Ui{constructor(e=new oe,n=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new oe){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new oe){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _E extends Ui{constructor(e=new U,n=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new U){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new U){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class h_ extends Ui{constructor(e=new oe,n=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new oe){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(ro(e,r.x,s.x,a.x),ro(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class f_ extends Ui{constructor(e=new U,n=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new U){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(ro(e,r.x,s.x,a.x),ro(e,r.y,s.y,a.y),ro(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class p_ extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new oe){const i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],p=r[a>r.length-3?r.length-1:a+2];return i.set(S0(o,l.x,c.x,h.x,p.x),S0(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new oe().fromArray(r))}return this}}var Oc=Object.freeze({__proto__:null,ArcCurve:uE,CatmullRomCurve3:c_,CubicBezierCurve:u_,CubicBezierCurve3:vE,EllipseCurve:hp,LineCurve:d_,LineCurve3:_E,QuadraticBezierCurve:h_,QuadraticBezierCurve3:f_,SplineCurve:p_});class yE extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oc[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(new Oc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class M0 extends yE{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new d_(this.currentPoint.clone(),new oe(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){const s=new h_(this.currentPoint.clone(),new oe(e,n),new oe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){const o=new u_(this.currentPoint.clone(),new oe(e,n),new oe(i,r),new oe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new p_(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,n+h,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){const c=new hp(e,n,i,r,s,a,o,l);if(this.curves.length>0){const p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class m_ extends M0{constructor(e){super(e),this.uuid=ga(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(new M0().fromJSON(r))}return this}}function SE(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=g_(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=TE(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let h=o,p=l;for(let u=n;u<r;u+=n){const m=t[u],x=t[u+1];m<o&&(o=m),x<l&&(l=x),m>h&&(h=m),x>p&&(p=x)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return Ro(s,a,n,o,l,c,0),a}function g_(t,e,n,i,r){let s;if(r===kE(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=E0(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=E0(a/i|0,t[a],t[a+1],s);return s&&da(s,s.next)&&(No(s),s=s.next),s}function os(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(da(n,n.next)||Ot(n.prev,n,n.next)===0)){if(No(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Ro(t,e,n,i,r,s,a){if(!t)return;!a&&s&&PE(t,i,r,s);let o=t;for(;t.prev!==t.next;){const l=t.prev,c=t.next;if(s?EE(t,i,r,s):ME(t)){e.push(l.i,t.i,c.i),No(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=wE(os(t),e),Ro(t,e,n,i,r,s,2)):a===2&&bE(t,e,n,i,r,s):Ro(os(t),e,n,i,r,s,1);break}}}function ME(t){const e=t.prev,n=t,i=t.next;if(Ot(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=Math.min(r,s,a),p=Math.min(o,l,c),u=Math.max(r,s,a),m=Math.max(o,l,c);let x=i.next;for(;x!==e;){if(x.x>=h&&x.x<=u&&x.y>=p&&x.y<=m&&Xa(r,o,s,l,a,c,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function EE(t,e,n,i){const r=t.prev,s=t,a=t.next;if(Ot(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,h=r.y,p=s.y,u=a.y,m=Math.min(o,l,c),x=Math.min(h,p,u),S=Math.max(o,l,c),_=Math.max(h,p,u),f=Qh(m,x,e,n,i),v=Qh(S,_,e,n,i);let y=t.prevZ,M=t.nextZ;for(;y&&y.z>=f&&M&&M.z<=v;){if(y.x>=m&&y.x<=S&&y.y>=x&&y.y<=_&&y!==r&&y!==a&&Xa(o,h,l,p,c,u,y.x,y.y)&&Ot(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=m&&M.x<=S&&M.y>=x&&M.y<=_&&M!==r&&M!==a&&Xa(o,h,l,p,c,u,M.x,M.y)&&Ot(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=f;){if(y.x>=m&&y.x<=S&&y.y>=x&&y.y<=_&&y!==r&&y!==a&&Xa(o,h,l,p,c,u,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=m&&M.x<=S&&M.y>=x&&M.y<=_&&M!==r&&M!==a&&Xa(o,h,l,p,c,u,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function wE(t,e){let n=t;do{const i=n.prev,r=n.next.next;!da(i,r)&&v_(i,n,n.next,r)&&Co(i,r)&&Co(r,i)&&(e.push(i.i,n.i,r.i),No(n),No(n.next),n=t=r),n=n.next}while(n!==t);return os(n)}function bE(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&IE(a,o)){let l=__(a,o);a=os(a,a.next),l=os(l,l.next),Ro(a,e,n,i,r,s,0),Ro(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function TE(t,e,n,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=g_(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(DE(c))}r.sort(AE);for(let s=0;s<r.length;s++)n=RE(r[s],n);return n}function AE(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function RE(t,e){const n=CE(t,e);if(!n)return e;const i=__(n,t);return os(i,i.next),os(n,n.next)}function CE(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,a;if(da(t,n))return n;do{if(da(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const p=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(p<=i&&p>s&&(s=p,a=n.x<n.next.x?n:n.next,p===i))return a}n=n.next}while(n!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&x_(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){const p=Math.abs(r-n.y)/(i-n.x);Co(n,t)&&(p<h||p===h&&(n.x>a.x||n.x===a.x&&NE(a,n)))&&(a=n,h=p)}n=n.next}while(n!==o);return a}function NE(t,e){return Ot(t.prev,t,e.prev)<0&&Ot(e.next,t,t.next)<0}function PE(t,e,n,i){let r=t;do r.z===0&&(r.z=Qh(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,LE(r)}function LE(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function Qh(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function DE(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function x_(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Xa(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&x_(t,e,n,i,r,s,a,o)}function IE(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!UE(t,e)&&(Co(t,e)&&Co(e,t)&&FE(t,e)&&(Ot(t.prev,t,e.prev)||Ot(t,e.prev,e))||da(t,e)&&Ot(t.prev,t,t.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function da(t,e){return t.x===e.x&&t.y===e.y}function v_(t,e,n,i){const r=Nl(Ot(t,e,n)),s=Nl(Ot(t,e,i)),a=Nl(Ot(n,i,t)),o=Nl(Ot(n,i,e));return!!(r!==s&&a!==o||r===0&&Cl(t,n,e)||s===0&&Cl(t,i,e)||a===0&&Cl(n,t,i)||o===0&&Cl(n,e,i))}function Cl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Nl(t){return t>0?1:t<0?-1:0}function UE(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&v_(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Co(t,e){return Ot(t.prev,t,t.next)<0?Ot(t,e,t.next)>=0&&Ot(t,t.prev,e)>=0:Ot(t,e,t.prev)<0||Ot(t,t.next,e)<0}function FE(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function __(t,e){const n=ef(t.i,t.x,t.y),i=ef(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function E0(t,e,n,i){const r=ef(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function No(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function ef(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kE(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}class OE{static triangulate(e,n,i=2){return SE(e,n,i)}}class js{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return js.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];w0(e),b0(i,e);let a=e.length;n.forEach(w0);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,b0(i,n[l]);const o=OE.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function w0(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function b0(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class pp extends Mn{constructor(e=new m_([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new yt(r,3)),this.setAttribute("uv",new yt(s,2)),this.computeVertexNormals();function a(o){const l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,p=n.depth!==void 0?n.depth:1;let u=n.bevelEnabled!==void 0?n.bevelEnabled:!0,m=n.bevelThickness!==void 0?n.bevelThickness:.2,x=n.bevelSize!==void 0?n.bevelSize:m-.1,S=n.bevelOffset!==void 0?n.bevelOffset:0,_=n.bevelSegments!==void 0?n.bevelSegments:3;const f=n.extrudePath,v=n.UVGenerator!==void 0?n.UVGenerator:BE;let y,M=!1,A,T,g,E;if(f){y=f.getSpacedPoints(h),M=!0,u=!1;const ee=f.isCatmullRomCurve3?f.closed:!1;A=f.computeFrenetFrames(h,ee),T=new U,g=new U,E=new U}u||(_=0,m=0,x=0,S=0);const P=o.extractPoints(c);let C=P.shape;const F=P.holes;!js.isClockWise(C)&&(C=C.reverse());for(let ee=0,fe=F.length;ee<fe;ee++){const ae=F[ee];js.isClockWise(ae)&&(F[ee]=ae.reverse())}function k(ee){const ae=10000000000000001e-36;let Te=ee[0];for(let ye=1;ye<=ee.length;ye++){const Ye=ye%ee.length,Ue=ee[Ye],tt=Ue.x-Te.x,ot=Ue.y-Te.y,dt=tt*tt+ot*ot,L=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(Te.x),Math.abs(Te.y)),Ht=ae*L*L;if(dt<=Ht){ee.splice(Ye,1),ye--;continue}Te=Ue}}k(C),F.forEach(k);const D=F.length,H=C;for(let ee=0;ee<D;ee++){const fe=F[ee];C=C.concat(fe)}function $(ee,fe,ae){return fe||pt("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(fe,ae)}const z=C.length;function O(ee,fe,ae){let Te,ye,Ye;const Ue=ee.x-fe.x,tt=ee.y-fe.y,ot=ae.x-ee.x,dt=ae.y-ee.y,L=Ue*Ue+tt*tt,Ht=Ue*dt-tt*ot;if(Math.abs(Ht)>Number.EPSILON){const nt=Math.sqrt(L),_t=Math.sqrt(ot*ot+dt*dt),he=fe.x-tt/nt,Tt=fe.y+Ue/nt,Be=ae.x-dt/_t,je=ae.y+ot/_t,R=((Be-he)*dt-(je-Tt)*ot)/(Ue*dt-tt*ot);Te=he+Ue*R-ee.x,ye=Tt+tt*R-ee.y;const w=Te*Te+ye*ye;if(w<=2)return new oe(Te,ye);Ye=Math.sqrt(w/2)}else{let nt=!1;Ue>Number.EPSILON?ot>Number.EPSILON&&(nt=!0):Ue<-Number.EPSILON?ot<-Number.EPSILON&&(nt=!0):Math.sign(tt)===Math.sign(dt)&&(nt=!0),nt?(Te=-tt,ye=Ue,Ye=Math.sqrt(L)):(Te=Ue,ye=tt,Ye=Math.sqrt(L/2))}return new oe(Te/Ye,ye/Ye)}const B=[];for(let ee=0,fe=H.length,ae=fe-1,Te=ee+1;ee<fe;ee++,ae++,Te++)ae===fe&&(ae=0),Te===fe&&(Te=0),B[ee]=O(H[ee],H[ae],H[Te]);const V=[];let te,se=B.concat();for(let ee=0,fe=D;ee<fe;ee++){const ae=F[ee];te=[];for(let Te=0,ye=ae.length,Ye=ye-1,Ue=Te+1;Te<ye;Te++,Ye++,Ue++)Ye===ye&&(Ye=0),Ue===ye&&(Ue=0),te[Te]=O(ae[Te],ae[Ye],ae[Ue]);V.push(te),se=se.concat(te)}let Le;if(_===0)Le=js.triangulateShape(H,F);else{const ee=[],fe=[];for(let ae=0;ae<_;ae++){const Te=ae/_,ye=m*Math.cos(Te*Math.PI/2),Ye=x*Math.sin(Te*Math.PI/2)+S;for(let Ue=0,tt=H.length;Ue<tt;Ue++){const ot=$(H[Ue],B[Ue],Ye);Oe(ot.x,ot.y,-ye),Te===0&&ee.push(ot)}for(let Ue=0,tt=D;Ue<tt;Ue++){const ot=F[Ue];te=V[Ue];const dt=[];for(let L=0,Ht=ot.length;L<Ht;L++){const nt=$(ot[L],te[L],Ye);Oe(nt.x,nt.y,-ye),Te===0&&dt.push(nt)}Te===0&&fe.push(dt)}}Le=js.triangulateShape(ee,fe)}const q=Le.length,ue=x+S;for(let ee=0;ee<z;ee++){const fe=u?$(C[ee],se[ee],ue):C[ee];M?(g.copy(A.normals[0]).multiplyScalar(fe.x),T.copy(A.binormals[0]).multiplyScalar(fe.y),E.copy(y[0]).add(g).add(T),Oe(E.x,E.y,E.z)):Oe(fe.x,fe.y,0)}for(let ee=1;ee<=h;ee++)for(let fe=0;fe<z;fe++){const ae=u?$(C[fe],se[fe],ue):C[fe];M?(g.copy(A.normals[ee]).multiplyScalar(ae.x),T.copy(A.binormals[ee]).multiplyScalar(ae.y),E.copy(y[ee]).add(g).add(T),Oe(E.x,E.y,E.z)):Oe(ae.x,ae.y,p/h*ee)}for(let ee=_-1;ee>=0;ee--){const fe=ee/_,ae=m*Math.cos(fe*Math.PI/2),Te=x*Math.sin(fe*Math.PI/2)+S;for(let ye=0,Ye=H.length;ye<Ye;ye++){const Ue=$(H[ye],B[ye],Te);Oe(Ue.x,Ue.y,p+ae)}for(let ye=0,Ye=F.length;ye<Ye;ye++){const Ue=F[ye];te=V[ye];for(let tt=0,ot=Ue.length;tt<ot;tt++){const dt=$(Ue[tt],te[tt],Te);M?Oe(dt.x,dt.y+y[h-1].y,y[h-1].x+ae):Oe(dt.x,dt.y,p+ae)}}}ge(),Pe();function ge(){const ee=r.length/3;if(u){let fe=0,ae=z*fe;for(let Te=0;Te<q;Te++){const ye=Le[Te];wt(ye[2]+ae,ye[1]+ae,ye[0]+ae)}fe=h+_*2,ae=z*fe;for(let Te=0;Te<q;Te++){const ye=Le[Te];wt(ye[0]+ae,ye[1]+ae,ye[2]+ae)}}else{for(let fe=0;fe<q;fe++){const ae=Le[fe];wt(ae[2],ae[1],ae[0])}for(let fe=0;fe<q;fe++){const ae=Le[fe];wt(ae[0]+z*h,ae[1]+z*h,ae[2]+z*h)}}i.addGroup(ee,r.length/3-ee,0)}function Pe(){const ee=r.length/3;let fe=0;Se(H,fe),fe+=H.length;for(let ae=0,Te=F.length;ae<Te;ae++){const ye=F[ae];Se(ye,fe),fe+=ye.length}i.addGroup(ee,r.length/3-ee,1)}function Se(ee,fe){let ae=ee.length;for(;--ae>=0;){const Te=ae;let ye=ae-1;ye<0&&(ye=ee.length-1);for(let Ye=0,Ue=h+_*2;Ye<Ue;Ye++){const tt=z*Ye,ot=z*(Ye+1),dt=fe+Te+tt,L=fe+ye+tt,Ht=fe+ye+ot,nt=fe+Te+ot;Ge(dt,L,Ht,nt)}}}function Oe(ee,fe,ae){l.push(ee),l.push(fe),l.push(ae)}function wt(ee,fe,ae){Ke(ee),Ke(fe),Ke(ae);const Te=r.length/3,ye=v.generateTopUV(i,r,Te-3,Te-2,Te-1);Ze(ye[0]),Ze(ye[1]),Ze(ye[2])}function Ge(ee,fe,ae,Te){Ke(ee),Ke(fe),Ke(Te),Ke(fe),Ke(ae),Ke(Te);const ye=r.length/3,Ye=v.generateSideWallUV(i,r,ye-6,ye-3,ye-2,ye-1);Ze(Ye[0]),Ze(Ye[1]),Ze(Ye[3]),Ze(Ye[1]),Ze(Ye[2]),Ze(Ye[3])}function Ke(ee){r.push(l[ee*3+0]),r.push(l[ee*3+1]),r.push(l[ee*3+2])}function Ze(ee){s.push(ee.x),s.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return zE(n,i,e)}static fromJSON(e,n){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=n[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Oc[r.type]().fromJSON(r)),new pp(i,e.options)}}const BE={generateTopUV:function(t,e,n,i,r){const s=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],h=e[r*3+1];return[new oe(s,a),new oe(o,l),new oe(c,h)]},generateSideWallUV:function(t,e,n,i,r,s){const a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],p=e[i*3+2],u=e[r*3],m=e[r*3+1],x=e[r*3+2],S=e[s*3],_=e[s*3+1],f=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new oe(a,1-l),new oe(c,1-p),new oe(u,1-x),new oe(S,1-f)]:[new oe(o,1-l),new oe(h,1-p),new oe(m,1-x),new oe(_,1-f)]}};function zE(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){const s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}class ko extends Mn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,p=e/o,u=n/l,m=[],x=[],S=[],_=[];for(let f=0;f<h;f++){const v=f*u-a;for(let y=0;y<c;y++){const M=y*p-s;x.push(M,-v,0),S.push(0,0,1),_.push(y/o),_.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){const y=v+c*f,M=v+c*(f+1),A=v+1+c*(f+1),T=v+1+c*f;m.push(y,M,T),m.push(M,A,T)}this.setIndex(m),this.setAttribute("position",new yt(x,3)),this.setAttribute("normal",new yt(S,3)),this.setAttribute("uv",new yt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.width,e.height,e.widthSegments,e.heightSegments)}}class mp extends Mn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],p=new U,u=new U,m=[],x=[],S=[],_=[];for(let f=0;f<=i;f++){const v=[],y=f/i,M=a+y*o,A=e*Math.cos(M),T=Math.sqrt(e*e-A*A);let g=0;f===0&&a===0?g=.5/n:f===i&&l===Math.PI&&(g=-.5/n);for(let E=0;E<=n;E++){const P=E/n,C=r+P*s;p.x=-T*Math.cos(C),p.y=A,p.z=T*Math.sin(C),x.push(p.x,p.y,p.z),u.copy(p).normalize(),S.push(u.x,u.y,u.z),_.push(P+g,1-y),v.push(c++)}h.push(v)}for(let f=0;f<i;f++)for(let v=0;v<n;v++){const y=h[f][v+1],M=h[f][v],A=h[f+1][v],T=h[f+1][v+1];(f!==0||a>0)&&m.push(y,M,T),(f!==i-1||l<Math.PI)&&m.push(M,A,T)}this.setIndex(m),this.setAttribute("position",new yt(x,3)),this.setAttribute("normal",new yt(S,3)),this.setAttribute("uv",new yt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gp extends Mn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],h=[],p=[],u=new U,m=new U,x=new U;for(let S=0;S<=i;S++){const _=a+S/i*o;for(let f=0;f<=r;f++){const v=f/r*s;m.x=(e+n*Math.cos(_))*Math.cos(v),m.y=(e+n*Math.cos(_))*Math.sin(v),m.z=n*Math.sin(_),c.push(m.x,m.y,m.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),x.subVectors(m,u).normalize(),h.push(x.x,x.y,x.z),p.push(f/r),p.push(S/i)}}for(let S=1;S<=i;S++)for(let _=1;_<=r;_++){const f=(r+1)*S+_-1,v=(r+1)*(S-1)+_-1,y=(r+1)*(S-1)+_,M=(r+1)*S+_;l.push(f,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gp(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class xp extends Mn{constructor(e=new f_(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(n,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,l=new U,c=new oe;let h=new U;const p=[],u=[],m=[],x=[];S(),this.setIndex(x),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(m,2));function S(){for(let y=0;y<n;y++)_(y);_(s===!1?n:0),v(),f()}function _(y){h=e.getPointAt(y/n,h);const M=a.normals[y],A=a.binormals[y];for(let T=0;T<=r;T++){const g=T/r*Math.PI*2,E=Math.sin(g),P=-Math.cos(g);l.x=P*M.x+E*A.x,l.y=P*M.y+E*A.y,l.z=P*M.z+E*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,p.push(o.x,o.y,o.z)}}function f(){for(let y=1;y<=n;y++)for(let M=1;M<=r;M++){const A=(r+1)*(y-1)+(M-1),T=(r+1)*y+(M-1),g=(r+1)*y+M,E=(r+1)*(y-1)+M;x.push(A,T,E),x.push(T,g,E)}}function v(){for(let y=0;y<=n;y++)for(let M=0;M<=r;M++)c.x=y/n,c.y=M/r,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new xp(new Oc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ha(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(T0(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(T0(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function xn(t){const e={};for(let n=0;n<t.length;n++){const i=ha(t[n]);for(const r in i)e[r]=i[r]}return e}function T0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function HE(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function y_(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const GE={clone:ha,merge:xn};var VE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,WE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ls extends xa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=VE,this.fragmentShader=WE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=HE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new oe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class jE extends ls{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qt extends xa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kh,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class A0 extends qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class XE extends xa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=SM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class YE extends xa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class vp extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class qE extends vp{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const hd=new Rt,R0=new U,C0=new U;class S_{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ao,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;R0.setFromMatrixPosition(e.matrixWorld),n.position.copy(R0),C0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(C0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){hd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(hd,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===To||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(hd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Pl=new U,Ll=new Pr,Ei=new U;class M_ extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pl,Ll,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){const r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(Pl,Ll,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,Ei.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const dr=new U,N0=new oe,P0=new oe;class Zn extends M_{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Zh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zh*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dr.x,dr.y).multiplyScalar(-e/dr.z),dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dr.x,dr.y).multiplyScalar(-e/dr.z)}getViewSize(e,n){return this.getViewBounds(e,N0,P0),n.subVectors(P0,N0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(ic*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class $E extends S_{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0}}class L0 extends vp{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new $E}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class E_ extends M_{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class KE extends S_{constructor(){super(new E_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ZE extends vp{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new KE}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Cs=-90,Ns=1;class _p extends In{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Zn(Cs,Ns,e,n);r.layers=this.layers,this.add(r);const s=new Zn(Cs,Ns,e,n);s.layers=this.layers,this.add(s);const a=new Zn(Cs,Ns,e,n);a.layers=this.layers,this.add(a);const o=new Zn(Cs,Ns,e,n);o.layers=this.layers,this.add(o);const l=new Zn(Cs,Ns,e,n);l.layers=this.layers,this.add(l);const c=new Zn(Cs,Ns,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===To)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(p,u,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class JE extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const D0=new Rt;class QE{constructor(e,n,i=0,r=1/0){this.ray=new su(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new cp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):pt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return D0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(D0),this}intersectObject(e,n=!0,i=[]){return tf(e,this,i,n),i.sort(I0),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)tf(e[r],this,i,n);return i.sort(I0),i}}function I0(t,e){return t.distance-e.distance}function tf(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const s=t.children;for(let a=0,o=s.length;a<o;a++)tf(s[a],e,n,!0)}}class ew{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Xe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}class U0{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(st(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class tw extends cE{constructor(e=10,n=10,i=4473924,r=8947848){i=new Qe(i),r=new Qe(r);const s=n/2,a=e/n,o=e/2,l=[],c=[];for(let u=0,m=0,x=-o;u<=n;u++,x+=a){l.push(-o,0,x,o,0,x),l.push(x,0,-o,x,0,o);const S=u===s?i:r;S.toArray(c,m),m+=3,S.toArray(c,m),m+=3,S.toArray(c,m),m+=3,S.toArray(c,m),m+=3}const h=new Mn;h.setAttribute("position",new yt(l,3)),h.setAttribute("color",new yt(c,3));const p=new r_({vertexColors:!0,toneMapped:!1});super(h,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class nw extends Fr{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function F0(t,e,n,i){const r=iw(i);switch(n){case Yv:return t*e;case $v:return t*e/r.components*r.byteLength;case rp:return t*e/r.components*r.byteLength;case as:return t*e*2/r.components*r.byteLength;case sp:return t*e*2/r.components*r.byteLength;case qv:return t*e*3/r.components*r.byteLength;case Ci:return t*e*4/r.components*r.byteLength;case ap:return t*e*4/r.components*r.byteLength;case Ql:case ec:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case tc:case nc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Sh:case Eh:return Math.max(t,16)*Math.max(e,8)/4;case yh:case Mh:return Math.max(t,8)*Math.max(e,8)/2;case wh:case bh:case Ah:case Rh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Th:case Nc:case Ch:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Nh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case kh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case zh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Hh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Gh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Vh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Wh:case jh:case Xh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Yh:case qh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Pc:case $h:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function iw(t){switch(t){case Hn:case Vv:return{byteLength:1,components:1};case bo:case Wv:case Ii:return{byteLength:2,components:1};case np:case ip:return{byteLength:2,components:4};case Di:case tp:case fi:return{byteLength:4,components:1};case jv:case Xv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qf}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function w_(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function rw(t){const e=new WeakMap;function n(l,c){const h=l.array,p=l.usage,u=h.byteLength,m=t.createBuffer();t.bindBuffer(c,m),t.bufferData(c,h,p),l.onUploadCallback();let x;if(h instanceof Float32Array)x=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=t.HALF_FLOAT;else if(h instanceof Uint16Array)x=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=t.SHORT;else if(h instanceof Uint32Array)x=t.UNSIGNED_INT;else if(h instanceof Int32Array)x=t.INT;else if(h instanceof Int8Array)x=t.BYTE;else if(h instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){const p=c.array,u=c.updateRanges;if(t.bindBuffer(h,l),u.length===0)t.bufferSubData(h,0,p);else{u.sort(r);let m=0;for(let x=1;x<u.length;x++){const S=u[m],_=u[x];_.start<=S.start+S.count+1?S.count=Math.max(S.count,_.start+_.count-S.start):(++m,u[m]=_)}u.length=m+1;for(let x=0,S=u.length;x<S;x++){const _=u[x];t.bufferSubData(h,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var sw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aw=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ow=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dw=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,hw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fw=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,pw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xw=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,vw=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_w=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,yw=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Sw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ew=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ww=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Aw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Rw=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Cw=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Nw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,kw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ow=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Bw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ww=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Xw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qw=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$w=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Kw=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Zw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,nb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ib=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ab=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ob=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ub=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,db=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,pb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Sb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Eb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ab=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Rb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Db=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ib=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ub=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ob=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Hb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Vb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Wb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Xb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,qb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$b=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,eT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,nT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,iT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,dT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,fT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,pT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_T=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ST=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ET=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,bT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,TT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,CT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,PT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,DT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,IT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,UT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,FT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:sw,alphahash_pars_fragment:aw,alphamap_fragment:ow,alphamap_pars_fragment:lw,alphatest_fragment:cw,alphatest_pars_fragment:uw,aomap_fragment:dw,aomap_pars_fragment:hw,batching_pars_vertex:fw,batching_vertex:pw,begin_vertex:mw,beginnormal_vertex:gw,bsdfs:xw,iridescence_fragment:vw,bumpmap_pars_fragment:_w,clipping_planes_fragment:yw,clipping_planes_pars_fragment:Sw,clipping_planes_pars_vertex:Mw,clipping_planes_vertex:Ew,color_fragment:ww,color_pars_fragment:bw,color_pars_vertex:Tw,color_vertex:Aw,common:Rw,defaultnormal_vertex:Cw,displacementmap_pars_vertex:Nw,displacementmap_vertex:Pw,emissivemap_fragment:Lw,emissivemap_pars_fragment:Dw,colorspace_fragment:Iw,colorspace_pars_fragment:Uw,envmap_fragment:Fw,envmap_common_pars_fragment:kw,envmap_pars_fragment:Ow,envmap_pars_vertex:Bw,envmap_physical_pars_fragment:Kw,envmap_vertex:zw,fog_vertex:Hw,fog_pars_vertex:Gw,fog_fragment:Vw,fog_pars_fragment:Ww,gradientmap_pars_fragment:jw,lightmap_pars_fragment:Xw,lights_lambert_fragment:Yw,lights_lambert_pars_fragment:qw,lights_pars_begin:$w,lights_toon_fragment:Zw,lights_toon_pars_fragment:Jw,lights_phong_fragment:Qw,lights_phong_pars_fragment:eb,lights_physical_fragment:tb,lights_physical_pars_fragment:nb,lights_fragment_begin:ib,lights_fragment_maps:rb,lights_fragment_end:sb,lightprobes_pars_fragment:ab,logdepthbuf_fragment:ob,logdepthbuf_pars_fragment:lb,logdepthbuf_pars_vertex:cb,logdepthbuf_vertex:ub,map_fragment:db,map_pars_fragment:hb,map_particle_fragment:fb,map_particle_pars_fragment:pb,metalnessmap_fragment:mb,metalnessmap_pars_fragment:gb,morphinstance_vertex:xb,morphcolor_vertex:vb,morphnormal_vertex:_b,morphtarget_pars_vertex:yb,morphtarget_vertex:Sb,normal_fragment_begin:Mb,normal_fragment_maps:Eb,normal_pars_fragment:wb,normal_pars_vertex:bb,normal_vertex:Tb,normalmap_pars_fragment:Ab,clearcoat_normal_fragment_begin:Rb,clearcoat_normal_fragment_maps:Cb,clearcoat_pars_fragment:Nb,iridescence_pars_fragment:Pb,opaque_fragment:Lb,packing:Db,premultiplied_alpha_fragment:Ib,project_vertex:Ub,dithering_fragment:Fb,dithering_pars_fragment:kb,roughnessmap_fragment:Ob,roughnessmap_pars_fragment:Bb,shadowmap_pars_fragment:zb,shadowmap_pars_vertex:Hb,shadowmap_vertex:Gb,shadowmask_pars_fragment:Vb,skinbase_vertex:Wb,skinning_pars_vertex:jb,skinning_vertex:Xb,skinnormal_vertex:Yb,specularmap_fragment:qb,specularmap_pars_fragment:$b,tonemapping_fragment:Kb,tonemapping_pars_fragment:Zb,transmission_fragment:Jb,transmission_pars_fragment:Qb,uv_pars_fragment:eT,uv_pars_vertex:tT,uv_vertex:nT,worldpos_vertex:iT,background_vert:rT,background_frag:sT,backgroundCube_vert:aT,backgroundCube_frag:oT,cube_vert:lT,cube_frag:cT,depth_vert:uT,depth_frag:dT,distance_vert:hT,distance_frag:fT,equirect_vert:pT,equirect_frag:mT,linedashed_vert:gT,linedashed_frag:xT,meshbasic_vert:vT,meshbasic_frag:_T,meshlambert_vert:yT,meshlambert_frag:ST,meshmatcap_vert:MT,meshmatcap_frag:ET,meshnormal_vert:wT,meshnormal_frag:bT,meshphong_vert:TT,meshphong_frag:AT,meshphysical_vert:RT,meshphysical_frag:CT,meshtoon_vert:NT,meshtoon_frag:PT,points_vert:LT,points_frag:DT,shadow_vert:IT,shadow_frag:UT,sprite_vert:FT,sprite_frag:kT};class yp extends Li{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new s_(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ft(5,5,5),s=new ls({name:"CubemapFromEquirect",uniforms:ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:Qs});s.uniforms.tEquirect.value=n;const a=new We(r,s),o=n.minFilter;return n.minFilter===la&&(n.minFilter=Cn),new _p(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}class b_{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new _p(1,10,null),this._boxMesh=new We(new Ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===Nr||e.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=k0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=k0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Bc(t,e,n){return new yp(t,{minFilter:la,generateMipmaps:e,type:Ii,colorSpace:Lc,depthBuffer:n})}function va(t,e,n){return new ls({name:t,uniforms:e,vertexShader:at.cube_vert,fragmentShader:n,side:Dn,blending:Qs,depthTest:!1,depthWrite:!1})}function k0(t){return va(t+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function O0(t){return va(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const OT=256,B0=256,BT=512;class zT{constructor(e){this._cubeMapGenerator=new b_(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){const r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Jh(6/s),16),OT),o=Math.min(2*a,B0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Bc(a,!1,!1),i.texture.minFilter=Cn);const p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=HT());const u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const n=e.image,r=e.mapping===Nr||e.mapping===ss?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max(Jh(r),B0),BT);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function HT(){return va("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const be={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Ti={basic:{uniforms:xn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:xn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:xn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:xn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:xn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Qe(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:xn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:xn([be.points,be.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:xn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:xn([be.common,be.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:xn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:xn([be.sprite,be.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:xn([be.common,be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:xn([be.lights,be.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Ti.physical={uniforms:xn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Dl={r:0,b:0,g:0},GT=new Rt,T_=new qe;T_.set(-1,0,0,0,1,0,0,0,1);function VT(t,e,n,i,r,s){const a=new Qe(0);let o=r===!0?0:1,l,c,h=null,p=0,u=null,m=new WeakMap,x=null;function S(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){const g=T.mapping;(g===Nr||g===ss||g===Zl||g===Jl)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=_(A):T=e.get(T)}return T}function _(A){const T=A.background;let g=m.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(A,g));const E=A.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==E){const P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;x===null&&(x=new zT(t)),g.renderTarget=x.fromTexture(T,E,g.renderTarget),g.texture!==T&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),T.addEventListener("dispose",g.onTextureDispose),g.texture=T),g.version=T.pmremVersion,g.blurriness=E}return g.renderTarget.texture}function f(A){let T=!1;const g=S(A);g===null?y(a,o):g&&g.isColor&&(y(g,1),T=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(A,T){const g=S(T);g&&g.isCubeTexture?(c===void 0&&(c=new We(new Ft(1,1,1),new ls({name:"BackgroundCubeMaterial",uniforms:ha(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(GT.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(T_),c.material.toneMapped=ht.getTransfer(g.colorSpace)!==Mt,(h!==g||p!==g.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,h=g,p=g.version,u=t.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new We(new ko(2,2),new ls({name:"BackgroundMaterial",uniforms:ha(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ht.getTransfer(g.colorSpace)!==Mt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||p!==g.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,h=g,p=g.version,u=t.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function y(A,T){A.getRGB(Dl,y_(t)),n.buffers.color.setClear(Dl.r,Dl.g,Dl.b,T,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(A,T=1){a.set(A),o=T,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,y(a,o)},render:f,addToRenderList:v,dispose:M}}function WT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,a=!1;function o(F,G,k,D,H){let $=!1;const z=p(F,D,k,G);s!==z&&(s=z,c(s.object)),$=m(F,D,k,H),$&&x(F,D,k,H),H!==null&&e.update(H,t.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(F,G,k,D),H!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return t.createVertexArray()}function c(F){return t.bindVertexArray(F)}function h(F){return t.deleteVertexArray(F)}function p(F,G,k,D){const H=D.wireframe===!0;let $=i[G.id];$===void 0&&($={},i[G.id]=$);const z=F.isInstancedMesh===!0?F.id:0;let O=$[z];O===void 0&&(O={},$[z]=O);let B=O[k.id];B===void 0&&(B={},O[k.id]=B);let V=B[H];return V===void 0&&(V=u(l()),B[H]=V),V}function u(F){const G=[],k=[],D=[];for(let H=0;H<n;H++)G[H]=0,k[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:k,attributeDivisors:D,object:F,attributes:{},index:null}}function m(F,G,k,D){const H=s.attributes,$=G.attributes;let z=0;const O=k.getAttributes();for(const B in O)if(O[B].location>=0){const te=H[B];let se=$[B];if(se===void 0&&(B==="instanceMatrix"&&F.instanceMatrix&&(se=F.instanceMatrix),B==="instanceColor"&&F.instanceColor&&(se=F.instanceColor)),te===void 0||te.attribute!==se||se&&te.data!==se.data)return!0;z++}return s.attributesNum!==z||s.index!==D}function x(F,G,k,D){const H={},$=G.attributes;let z=0;const O=k.getAttributes();for(const B in O)if(O[B].location>=0){let te=$[B];te===void 0&&(B==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),B==="instanceColor"&&F.instanceColor&&(te=F.instanceColor));const se={};se.attribute=te,te&&te.data&&(se.data=te.data),H[B]=se,z++}s.attributes=H,s.attributesNum=z,s.index=D}function S(){const F=s.newAttributes;for(let G=0,k=F.length;G<k;G++)F[G]=0}function _(F){f(F,0)}function f(F,G){const k=s.newAttributes,D=s.enabledAttributes,H=s.attributeDivisors;k[F]=1,D[F]===0&&(t.enableVertexAttribArray(F),D[F]=1),H[F]!==G&&(t.vertexAttribDivisor(F,G),H[F]=G)}function v(){const F=s.newAttributes,G=s.enabledAttributes;for(let k=0,D=G.length;k<D;k++)G[k]!==F[k]&&(t.disableVertexAttribArray(k),G[k]=0)}function y(F,G,k,D,H,$,z){z===!0?t.vertexAttribIPointer(F,G,k,H,$):t.vertexAttribPointer(F,G,k,D,H,$)}function M(F,G,k,D){S();const H=D.attributes,$=k.getAttributes(),z=G.defaultAttributeValues;for(const O in $){const B=$[O];if(B.location>=0){let V=H[O];if(V===void 0&&(O==="instanceMatrix"&&F.instanceMatrix&&(V=F.instanceMatrix),O==="instanceColor"&&F.instanceColor&&(V=F.instanceColor)),V!==void 0){const te=V.normalized,se=V.itemSize,Le=e.get(V);if(Le===void 0)continue;const q=Le.buffer,ue=Le.type,ge=Le.bytesPerElement,Pe=ue===t.INT||ue===t.UNSIGNED_INT||V.gpuType===tp;if(V.isInterleavedBufferAttribute){const Se=V.data,Oe=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,wt=V.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ge=0;Ge<B.locationSize;Ge++)f(B.location+Ge,Se.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ge=0;Ge<B.locationSize;Ge++)_(B.location+Ge);t.bindBuffer(t.ARRAY_BUFFER,q);for(let Ge=0;Ge<B.locationSize;Ge++)y(B.location+Ge,se/B.locationSize,ue,te,Oe*ge,(wt+se/B.locationSize*Ge)*ge,Pe)}else{if(V.isInstancedBufferAttribute){for(let Se=0;Se<B.locationSize;Se++)f(B.location+Se,V.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Se=0;Se<B.locationSize;Se++)_(B.location+Se);t.bindBuffer(t.ARRAY_BUFFER,q);for(let Se=0;Se<B.locationSize;Se++)y(B.location+Se,se/B.locationSize,ue,te,se*ge,se/B.locationSize*Se*ge,Pe)}}else if(z!==void 0){const te=z[O];if(te!==void 0)switch(te.length){case 2:t.vertexAttrib2fv(B.location,te);break;case 3:t.vertexAttrib3fv(B.location,te);break;case 4:t.vertexAttrib4fv(B.location,te);break;default:t.vertexAttrib1fv(B.location,te)}}}}v()}function A(){P();for(const F in i){const G=i[F];for(const k in G){const D=G[k];for(const H in D){const $=D[H];for(const z in $)h($[z].object),delete $[z];delete D[H]}}delete i[F]}}function T(F){if(i[F.id]===void 0)return;const G=i[F.id];for(const k in G){const D=G[k];for(const H in D){const $=D[H];for(const z in $)h($[z].object),delete $[z];delete D[H]}}delete i[F.id]}function g(F){for(const G in i){const k=i[G];for(const D in k){const H=k[D];if(H[F.id]===void 0)continue;const $=H[F.id];for(const z in $)h($[z].object),delete $[z];delete H[F.id]}}}function E(F){for(const G in i){const k=i[G],D=F.isInstancedMesh===!0?F.id:0,H=k[D];if(H!==void 0){for(const $ in H){const z=H[$];for(const O in z)h(z[O].object),delete z[O];delete H[$]}delete k[D],Object.keys(k).length===0&&delete i[G]}}}function P(){C(),a=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:_,disableUnusedAttributes:v}}function jT(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(t.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];n.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function XT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(g){return!(g!==Ci&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const E=g===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Hn&&g!==fi&&!E&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),T=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:A,samples:T}}function YT(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new ji,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){const m=p.length!==0||u||i!==0||r;return r=u,i=p.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,u){n=h(p,u,0)},this.setState=function(p,u,m){const x=p.clippingPlanes,S=p.clipIntersection,_=p.clipShadows,f=t.get(p);if(!r||x===null||x.length===0||s&&!_)s?h(null):c();else{const v=s?0:i,y=v*4;let M=f.clippingState||null;l.value=M,M=h(x,u,y,m);for(let A=0;A!==y;++A)M[A]=n[A];f.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,u,m,x){const S=p!==null?p.length:0;let _=null;if(S!==0){if(_=l.value,x!==!0||_===null){const f=m+S*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(_===null||_.length<f)&&(_=new Float32Array(f));for(let y=0,M=m;y!==S;++y,M+=4)a.copy(p[y]).applyMatrix4(v,o),a.normal.toArray(_,M),_[M+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,_}}const z0=256,qT=3,$T=20,A_=256,R_=16,KT=3,ZT=new U,JT=new Qe;class zc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new b_(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=ZT}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(JT));const _=new _p(i,r,h);return _.position.copy(o),_.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=x,e.background=S,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(z0,Jh(e))}_fromTexture(e,n){e.mapping===Nr||e.mapping===ss?this._setSize(e.image.length===0?z0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Bc(e,!1,!1),i=Math.log2(e)-qT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bc(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=QT(),this._integrationMaterial=e2());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/R_);for(let a=0;a<=i;a++){const o=zc.lodToRoughness(a,i);if(a>i-KT)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(A_*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=t2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function QT(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${A_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function e2(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:R_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t2(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$T}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function n2(t){let e=new WeakMap,n=new WeakMap,i=null;function r(u,m=!1){return u==null?null:m?a(u):s(u)}function s(u){if(u&&u.isTexture){const m=u.mapping;if(m===Zl||m===Jl)if(e.has(u)){const x=e.get(u).texture;return o(x,u.mapping)}else{const x=u.image;if(x&&x.height>0){const S=new yp(x.height);return S.fromEquirectangularTexture(t,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const m=u.mapping,x=m===Zl||m===Jl,S=m===Nr||m===ss;if(x||S){let _=n.get(u);const f=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new zc(t)),_=x?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),_.texture;if(_!==void 0)return _.texture;{const v=u.image;return x&&v&&v.height>0||S&&v&&l(v)?(i===null&&(i=new zc(t)),_=x?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),u.addEventListener("dispose",h),_.texture):null}}}return u}function o(u,m){return m===Zl?u.mapping=Nr:m===Jl&&(u.mapping=ss),u}function l(u){let m=0;const x=6;for(let S=0;S<x;S++)u[S]!==void 0&&m++;return m===x}function c(u){const m=u.target;m.removeEventListener("dispose",c);const x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function h(u){const m=u.target;m.removeEventListener("dispose",h);const x=n.get(m);x!==void 0&&(n.delete(m),x.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function i2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&mi("WebGLRenderer: "+i+" extension not supported."),r}}}function r2(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(x=>delete r[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const _ in x.attributes)e.remove(x.attributes[_]);x.removeEventListener("dispose",o),delete r[x.id],a.unregister(x);const S=s.get(x);S&&(e.remove(S),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function c(x,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),a.register(S,S.id,S),n.memory.geometries++),S}function h(x){const S=x.attributes;for(const _ in S)e.update(S[_],t.ARRAY_BUFFER)}function p(x){const S=x.index,_=x.attributes.position;let f=0;if(_===void 0)return;const v=S!==null?S.count:_.count-1,y=_.count>=65535?i_:n_,M=new y(Math.ceil(v/3)*6,1),A=M.array;if(S!==null){const g=S.array;f=S.version;for(let E=0,P=0;E<v;E+=3){const C=g[E+0],F=g[E+1],G=g[E+2];A[P++]=C,A[P++]=F,A[P++]=F,A[P++]=G,A[P++]=G,A[P++]=C}}else{f=_.version;for(let g=0,E=0;g<v;g+=3){const P=g+0,C=g+1,F=g+2;A[E++]=P,A[E++]=C,A[E++]=C,A[E++]=F,A[E++]=F,A[E++]=P}}M.version=f;const T=s.get(x);T&&e.remove(T),s.set(x,M)}function u(x){const S=s.get(x);if(S){const _=x.index;_!==null&&S.version<_.version&&p(x)}else p(x);return s.get(x)}function m(){for(const x in r){const S=r[x].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function s2(t,e,n){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,u){t.drawElements(i,u,s,p*a),n.update(u,i,1)}function c(p,u,m){m!==0&&(t.drawElementsInstanced(i,u,s,p*a,m),n.update(u,i,m))}function h(p,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,p,0,m);let S=0;for(let _=0;_<m;_++)S+=u[_];n.update(S,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function o2(t,e,n){const i=new WeakMap,r=new Pt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==p){let C=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var m=C;u!==void 0&&u.texture.dispose();const x=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;x===!0&&(M=1),S===!0&&(M=2),_===!0&&(M=3);let A=o.attributes.position.count*M,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const g=new Float32Array(A*T*4*p),E=new e_(g,A,T,p);E.type=fi,E.needsUpdate=!0;const P=M*4;for(let F=0;F<p;F++){const G=f[F],k=v[F],D=y[F],H=A*T*4*F;for(let $=0;$<G.count;$++){const z=$*P;x===!0&&(r.fromBufferAttribute(G,$),g[H+z+0]=r.x,g[H+z+1]=r.y,g[H+z+2]=r.z,g[H+z+3]=0),S===!0&&(r.fromBufferAttribute(k,$),g[H+z+4]=r.x,g[H+z+5]=r.y,g[H+z+6]=r.z,g[H+z+7]=0),_===!0&&(r.fromBufferAttribute(D,$),g[H+z+8]=r.x,g[H+z+9]=r.y,g[H+z+10]=r.z,g[H+z+11]=D.itemSize===4?r.w:1)}}u={count:p,texture:E,size:new oe(A,T)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let x=0;for(let _=0;_<c.length;_++)x+=c[_];const S=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(t,"morphTargetBaseInfluence",S),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function l2(t,e,n,i,r){let s=new WeakMap;function a(c){const h=r.render.frame,p=c.geometry,u=e.get(c,p);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const m=c.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return u}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}const c2={[Fv]:"LINEAR_TONE_MAPPING",[kv]:"REINHARD_TONE_MAPPING",[Ov]:"CINEON_TONE_MAPPING",[ep]:"ACES_FILMIC_TONE_MAPPING",[zv]:"AGX_TONE_MAPPING",[Hv]:"NEUTRAL_TONE_MAPPING",[Bv]:"CUSTOM_TONE_MAPPING"};function u2(t,e,n,i,r,s){const a=new Li(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Mn;h.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yt([0,2,0,0,2,0],2));const p=new jE({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new We(h,p),m=new E_(-1,1,1,-1,0,1);let x=null,S=null,_=!1,f,v=null,y=[],M=!1,A=performance.now();this.setSize=function(T,g){a.setSize(T,g),o!==null&&o.setSize(T,g),l!==null&&l.setSize(T,g);for(let E=0;E<y.length;E++){const P=y[E];P.setSize&&P.setSize(T,g)}},this.setEffects=function(T){y=T,M=y.length>0&&y[0].isRenderPass===!0;const g=a.width,E=a.height;y.length>0&&o===null&&(o=new Li(g,E,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new Li(g,E,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));const P=r===!0&&y.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new ua(g,E),s===!0&&(c.format=Xi,c.type=ca)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<y.length;C++){const F=y[C];F.setSize&&F.setSize(g,E),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(T,g){if(_||T.toneMapping===Zi&&y.length===0)return!1;if(v=g,g!==null){const E=g.width,P=g.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return M===!1&&T.setRenderTarget(a),f=T.toneMapping,T.toneMapping=Zi,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=f,_=!0;const g=performance.now(),E=(g-A)/1e3;A=g;let P=a,C=o;for(let F=0;F<y.length;F++){const G=y[F];G.enabled!==!1&&(G.render(T,C,P,E),G.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(x!==T.outputColorSpace||S!==T.toneMapping){x=T.outputColorSpace,S=T.toneMapping,p.defines={},ht.getTransfer(x)===Mt&&(p.defines.SRGB_TRANSFER="");const F=c2[S];F&&(p.defines[F]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(v),T.render(u,m),v=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}const C_=new mn,N_=new ua(1,1),P_=new o_(1),L_=new e_,D_=new VM,I_=new s_,H0=[],G0=[],V0=new Float32Array(16),W0=new Float32Array(9),j0=new Float32Array(4);function _a(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=H0[r];if(s===void 0&&(s=new Float32Array(r),H0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function en(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function tn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function au(t,e){let n=G0[e];n===void 0&&(n=new Int32Array(e),G0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function d2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function h2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;t.uniform2fv(this.addr,e),tn(n,e)}}function f2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(en(n,e))return;t.uniform3fv(this.addr,e),tn(n,e)}}function p2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;t.uniform4fv(this.addr,e),tn(n,e)}}function m2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(en(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),tn(n,e)}else{if(en(n,i))return;j0.set(i),t.uniformMatrix2fv(this.addr,!1,j0),tn(n,i)}}function g2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(en(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),tn(n,e)}else{if(en(n,i))return;W0.set(i),t.uniformMatrix3fv(this.addr,!1,W0),tn(n,i)}}function x2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(en(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),tn(n,e)}else{if(en(n,i))return;V0.set(i),t.uniformMatrix4fv(this.addr,!1,V0),tn(n,i)}}function v2(t,e){const n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function _2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;t.uniform2iv(this.addr,e),tn(n,e)}}function y2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(en(n,e))return;t.uniform3iv(this.addr,e),tn(n,e)}}function S2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;t.uniform4iv(this.addr,e),tn(n,e)}}function M2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function E2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;t.uniform2uiv(this.addr,e),tn(n,e)}}function w2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(en(n,e))return;t.uniform3uiv(this.addr,e),tn(n,e)}}function b2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;t.uniform4uiv(this.addr,e),tn(n,e)}}function ou(t){return t.version===0&&(t.compareFunction=Jv,t.needsUpdate=!0),t}function T2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=ou(N_):s=C_,n.setTexture2D(e||s,r)}function A2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||D_,r)}function R2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=ou(P_):s=I_,n.setTextureCube(e||s,r)}function C2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||L_,r)}function N2(t){switch(t){case 5126:return d2;case 35664:return h2;case 35665:return f2;case 35666:return p2;case 35674:return m2;case 35675:return g2;case 35676:return x2;case 5124:case 35670:return v2;case 35667:case 35671:return _2;case 35668:case 35672:return y2;case 35669:case 35673:return S2;case 5125:return M2;case 36294:return E2;case 36295:return w2;case 36296:return b2;case 35678:case 36198:case 36298:case 36306:case 35682:return T2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return R2;case 36289:case 36303:case 36311:case 36292:return C2}}function P2(t,e){t.uniform1fv(this.addr,e)}function L2(t,e){const n=_a(e,this.size,2);t.uniform2fv(this.addr,n)}function D2(t,e){const n=_a(e,this.size,3);t.uniform3fv(this.addr,n)}function I2(t,e){const n=_a(e,this.size,4);t.uniform4fv(this.addr,n)}function U2(t,e){const n=_a(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function F2(t,e){const n=_a(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function k2(t,e){const n=_a(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function O2(t,e){t.uniform1iv(this.addr,e)}function B2(t,e){t.uniform2iv(this.addr,e)}function z2(t,e){t.uniform3iv(this.addr,e)}function H2(t,e){t.uniform4iv(this.addr,e)}function G2(t,e){t.uniform1uiv(this.addr,e)}function V2(t,e){t.uniform2uiv(this.addr,e)}function W2(t,e){t.uniform3uiv(this.addr,e)}function j2(t,e){t.uniform4uiv(this.addr,e)}function X2(t,e,n){const i=this.cache,r=e.length,s=au(n,r);en(i,s)||(t.uniform1iv(this.addr,s),tn(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=ou(N_):a=C_;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function Y2(t,e,n){const i=this.cache,r=e.length,s=au(n,r);en(i,s)||(t.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||D_,s[a])}function q2(t,e,n){const i=this.cache,r=e.length,s=au(n,r);en(i,s)||(t.uniform1iv(this.addr,s),tn(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=ou(P_):a=I_;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function $2(t,e,n){const i=this.cache,r=e.length,s=au(n,r);en(i,s)||(t.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||L_,s[a])}function K2(t){switch(t){case 5126:return P2;case 35664:return L2;case 35665:return D2;case 35666:return I2;case 35674:return U2;case 35675:return F2;case 35676:return k2;case 5124:case 35670:return O2;case 35667:case 35671:return B2;case 35668:case 35672:return z2;case 35669:case 35673:return H2;case 5125:return G2;case 36294:return V2;case 36295:return W2;case 36296:return j2;case 35678:case 36198:case 36298:case 36306:case 35682:return X2;case 35679:case 36299:case 36307:return Y2;case 35680:case 36300:case 36308:case 36293:return q2;case 36289:case 36303:case 36311:case 36292:return $2}}class Z2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=N2(n.type)}}class J2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=K2(n.type)}}class Q2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const fd=/(\w+)(\])?(\[|\.)?/g;function X0(t,e){t.seq.push(e),t.map[e.id]=e}function eA(t,e,n){const i=t.name,r=i.length;for(fd.lastIndex=0;;){const s=fd.exec(i),a=fd.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){X0(n,c===void 0?new Z2(o,t,e):new J2(o,t,e));break}else{let p=n.map[o];p===void 0&&(p=new Q2(o),X0(n,p)),n=p}}}class sc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);eA(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function Y0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const tA=37297;let nA=0;function iA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const q0=new qe;function rA(t){ht._getMatrix(q0,ht.workingColorSpace,t);const e=`mat3( ${q0.elements.map(n=>n.toFixed(4))} )`;switch(ht.getTransfer(t)){case Dc:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function $0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+iA(t.getShaderSource(e),o)}else return s}function sA(t,e){const n=rA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const aA={[Fv]:"Linear",[kv]:"Reinhard",[Ov]:"Cineon",[ep]:"ACESFilmic",[zv]:"AgX",[Hv]:"Neutral",[Bv]:"Custom"};function oA(t,e){const n=aA[e];return n===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Il=new U;function lA(){ht.getLuminanceCoefficients(Il);const t=Il.x.toFixed(4),e=Il.y.toFixed(4),n=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function uA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function dA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Ya(t){return t!==""}function K0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Z0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hA=/^[ \t]*#include +<([\w\d./]+)>/gm;function nf(t){return t.replace(hA,fA)}function fA(t,e){const n=at[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nf(n)}const pA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J0(t){return t.replace(pA,mA)}function mA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Q0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const gA={[Kl]:"SHADOWMAP_TYPE_PCF",[ja]:"SHADOWMAP_TYPE_VSM"};function xA(t){return gA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const vA={[ss]:"ENVMAP_MODE_REFRACTION"};function _A(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":vA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const yA={[Uv]:"ENVMAP_BLENDING_MULTIPLY",[vM]:"ENVMAP_BLENDING_MIX",[_M]:"ENVMAP_BLENDING_ADD"};function SA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":yA[t.combine]||"ENVMAP_BLENDING_NONE"}function MA(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=xA(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_A(n),p=SA(n),u=cA(n),m=uA(s),x=r.createProgram();let S,_,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ya).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ya).join(`
`),_.length>0&&(_+=`
`)):(S=[Q0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),_=[Q0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Zi?"#define TONE_MAPPING":"",n.toneMapping!==Zi?at.tonemapping_pars_fragment:"",n.toneMapping!==Zi?oA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,sA("linearToOutputTexel",n.outputColorSpace),lA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ya).join(`
`)),a=nf(a),a=K0(a,n),a=Z0(a,n),o=nf(o),o=K0(o,n),o=Z0(o,n),a=J0(a),o=J0(o),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",n.glslVersion===qm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===qm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const v=f+S+a,y=f+_+o,M=Y0(r,r.VERTEX_SHADER,v),A=Y0(r,r.FRAGMENT_SHADER,y);r.attachShader(x,M),r.attachShader(x,A),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(C){if(t.debug.checkShaderErrors){const F=r.getProgramInfoLog(x)||"",G=r.getShaderInfoLog(M)||"",k=r.getShaderInfoLog(A)||"",D=F.trim(),H=G.trim(),$=k.trim();let z=!0,O=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,M,A);else{const B=$0(r,M,"vertex"),V=$0(r,A,"fragment");pt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+B+`
`+V)}else D!==""?Xe("WebGLProgram: Program Info Log:",D):(H===""||$==="")&&(O=!1);O&&(C.diagnostics={runnable:z,programLog:D,vertexShader:{log:H,prefix:S},fragmentShader:{log:$,prefix:_}})}r.deleteShader(M),r.deleteShader(A),g=new sc(r,x),E=dA(r,x)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(x,tA)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=nA++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=A,this}let EA=0;class wA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new bA(e),n.set(e,i)),i}}class bA{constructor(e){this.id=EA++,this.code=e,this.usedTimes=0}}function TA(t){return t===as||t===Nc||t===Pc}function AA(t,e,n,i,r,s){const a=new cp,o=new wA,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,E,P,C,F,G){const k=C.fog,D=F.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=e.get(g.envMap||H,$),O=u[g.type];let B=i.precision;g.precision!==null&&(B=i.getMaxPrecision(g.precision),B!==g.precision&&Xe("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));const V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,te=V!==void 0?V.length:0;let se=0;D.morphAttributes.position!==void 0&&(se=1),D.morphAttributes.normal!==void 0&&(se=2),D.morphAttributes.color!==void 0&&(se=3);let Le,q,ue,ge;if(O){const Ee=Ti[O];Le=Ee.vertexShader,q=Ee.fragmentShader}else{Le=g.vertexShader,q=g.fragmentShader;const Ee=o.getVertexShaderStage(g),Je=o.getFragmentShaderStage(g);o.update(g,Ee,Je),ue=Ee.id,ge=Je.id}const Pe=t.getRenderTarget(),Se=t.state.buffers.depth.getReversed(),Oe=F.isInstancedMesh===!0,wt=F.isBatchedMesh===!0,Ge=!!g.map,Ke=!!g.matcap,Ze=!!z,ee=Ze&&z.isPMREMTexture===!0,fe=!!g.aoMap,ae=!!g.lightMap,Te=!!g.bumpMap&&g.wireframe===!1,ye=!!g.normalMap,Ye=!!g.displacementMap,Ue=!!g.emissiveMap,tt=!!g.metalnessMap,ot=!!g.roughnessMap,dt=g.anisotropy>0,L=g.clearcoat>0,Ht=g.diffuseRoughness>0,nt=g.dispersion>0,_t=g.retroreflectivity>0,he=g.iridescence>0,Tt=g.sheen>0,Be=g.transmission>0,je=dt&&!!g.anisotropyMap,R=L&&!!g.clearcoatMap,w=L&&!!g.clearcoatNormalMap,W=L&&!!g.clearcoatRoughnessMap,ne=Ht&&!!g.diffuseRoughnessMap,Q=he&&!!g.iridescenceMap,de=he&&!!g.iridescenceThicknessMap,xe=Tt&&!!g.sheenColorMap,Z=Tt&&!!g.sheenRoughnessMap,J=!!g.specularMap,pe=!!g.specularColorMap,Re=!!g.specularIntensityMap,N=Be&&!!g.transmissionMap,K=Be&&!!g.thicknessMap,re=!!g.gradientMap,ce=!!g.alphaMap,ve=g.alphaTest>0,Me=!!g.alphaHash,Ve=!!g.extensions;let ie=Zi;g.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ie=t.toneMapping);const $e=ee?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ie={shaderID:O,shaderType:g.type,shaderName:g.name,vertexShader:Le,fragmentShader:q,defines:g.defines,customVertexShaderID:ue,customFragmentShaderID:ge,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:wt,batchingColor:wt&&F._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&F.instanceColor!==null,instancingMorph:Oe&&F.morphTexture!==null,outputColorSpace:Pe===null?t.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ge,matcap:Ke,envMap:Ze,envMapMode:Ze&&z.mapping,envMapPMREM:ee,envMapMaxLod:ee?$e.length-1:null,envMapSize:ee?$e[0].width:null,aoMap:fe,lightMap:ae,bumpMap:Te,normalMap:ye,displacementMap:Ye,emissiveMap:Ue,normalMapObjectSpace:ye&&g.normalMapType===MM,normalMapTangentSpace:ye&&g.normalMapType===Kh,packedNormalMap:ye&&g.normalMapType===Kh&&TA(g.normalMap.format),metalnessMap:tt,roughnessMap:ot,anisotropy:dt,anisotropyMap:je,clearcoat:L,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:Ht,diffuseRoughnessMap:ne,dispersion:nt,retroreflection:_t,iridescence:he,iridescenceMap:Q,iridescenceThicknessMap:de,sheen:Tt,sheenColorMap:xe,sheenRoughnessMap:Z,specularMap:J,specularColorMap:pe,specularIntensityMap:Re,transmission:Be,transmissionMap:N,thicknessMap:K,gradientMap:re,opaque:g.transparent===!1&&g.blending===io&&g.alphaToCoverage===!1,alphaMap:ce,alphaTest:ve,alphaHash:Me,combine:g.combine,mapUv:Ge&&m(g.map.channel),aoMapUv:fe&&m(g.aoMap.channel),lightMapUv:ae&&m(g.lightMap.channel),bumpMapUv:Te&&m(g.bumpMap.channel),normalMapUv:ye&&m(g.normalMap.channel),displacementMapUv:Ye&&m(g.displacementMap.channel),emissiveMapUv:Ue&&m(g.emissiveMap.channel),metalnessMapUv:tt&&m(g.metalnessMap.channel),roughnessMapUv:ot&&m(g.roughnessMap.channel),anisotropyMapUv:je&&m(g.anisotropyMap.channel),clearcoatMapUv:R&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:de&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(g.sheenRoughnessMap.channel),specularMapUv:J&&m(g.specularMap.channel),specularColorMapUv:pe&&m(g.specularColorMap.channel),specularIntensityMapUv:Re&&m(g.specularIntensityMap.channel),transmissionMapUv:N&&m(g.transmissionMap.channel),thicknessMapUv:K&&m(g.thicknessMap.channel),alphaMapUv:ce&&m(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ye||dt),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(Ge||ce),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&ye===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Se,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:se,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ge&&g.map.isVideoTexture===!0&&ht.getTransfer(g.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ue&&g.emissiveMap.isVideoTexture===!0&&ht.getTransfer(g.emissiveMap.colorSpace)===Mt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ri,flipSided:g.side===Dn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ve&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&g.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function S(g){const E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(const P in g.defines)E.push(P),E.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(_(E,g),f(E,g)),E.push(g.customProgramCacheKey),E.join()}function _(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function f(g,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){const E=u[g.type];let P;if(E){const C=Ti[E];P=GE.clone(C.uniforms)}else P=g.uniforms;return P}function y(g,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new MA(t,E,g,r),c.push(P),h.set(E,P)),P}function M(g){if(--g.usedTimes===0){const E=c.indexOf(g);c[E]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:T}}function RA(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function CA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function eg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function tg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,x,S,_,f){let v=t[e];return v===void 0?(v={id:u.id,object:u,geometry:m,material:x,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:_,group:f},t[e]=v):(v.id=u.id,v.object=u,v.geometry=m,v.material=x,v.materialVariant=a(u),v.groupOrder=S,v.renderOrder=u.renderOrder,v.z=_,v.group=f),e++,v}function l(u,m,x,S,_,f,v){v.reversedDepth===!0&&(_=-_);const y=o(u,m,x,S,_,f);x.transmission>0?i.push(y):x.transparent===!0?r.push(y):n.push(y)}function c(u,m,x,S,_,f){const v=o(u,m,x,S,_,f);x.transmission>0?i.unshift(v):x.transparent===!0?r.unshift(v):n.unshift(v)}function h(u,m){n.length>1&&n.sort(u||CA),i.length>1&&i.sort(m||eg),r.length>1&&r.sort(m||eg)}function p(){for(let u=e,m=t.length;u<m;u++){const x=t[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:p,sort:h}}function NA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new tg,t.set(i,[a])):r>=s.length?(a=new tg,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function PA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new U,color:new Qe};break;case"SpotLight":n={position:new U,direction:new U,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":n={color:new Qe,position:new U,halfWidth:new U,halfHeight:new U};break}return t[e.id]=n,n}}}function LA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let DA=0;function IA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function UA(t){const e=new PA,n=LA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new U,s=new Rt,a=new Rt;function o(c){let h=0,p=0,u=0,m=0,x=0,S=0,_=0,f=0,v=0,y=0,M=0,A=0,T=0,g=0,E=0,P=0;c.sort(IA);for(let F=0,G=c.length;F<G;F++){const k=c[F],D=k.color,H=k.intensity,$=k.distance;let z=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===as?z=k.shadow.map.texture:z=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=D.r*H,p+=D.g*H,u+=D.b*H;else if(k.isSunLight){const O=e.get(k);if(O.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const B=k.shadow,V=n.get(k);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[x]=V,i.sunShadowMap[x]=z;const te=B.getViewportCount();for(let se=0;se<te;se++)i.sunShadowMatrix[S+se]=B.getMatrix(se),i.sunShadowCascade[S+se]=B._cascadeData[se];S+=te,x++}i.sun[m]=O,m++}else if(k.isDirectionalLight){const O=e.get(k);if(O.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const B=k.shadow,V=n.get(k);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,i.directionalShadow[_]=V,i.directionalShadowMap[_]=z,i.directionalShadowMatrix[_]=k.shadow.matrix,A++}i.directional[_]=O,_++}else if(k.isSpotLight){const O=e.get(k);O.position.setFromMatrixPosition(k.matrixWorld),O.color.copy(D).multiplyScalar(H),O.distance=$,O.coneCos=Math.cos(k.angle),O.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),O.decay=k.decay,i.spot[v]=O;const B=k.shadow;if(k.map&&(i.spotLightMap[E]=k.map,E++,B.updateMatrices(k),k.castShadow&&P++),i.spotLightMatrix[v]=B.matrix,k.castShadow){const V=n.get(k);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=z,g++}v++}else if(k.isRectAreaLight){const O=e.get(k);O.color.copy(D).multiplyScalar(H),O.halfWidth.set(k.width*.5,0,0),O.halfHeight.set(0,k.height*.5,0),i.rectArea[y]=O,y++}else if(k.isPointLight){const O=e.get(k);if(O.color.copy(k.color).multiplyScalar(k.intensity),O.distance=k.distance,O.decay=k.decay,k.castShadow){const B=k.shadow,V=n.get(k);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,V.shadowCameraNear=B.camera.near,V.shadowCameraFar=B.camera.far,i.pointShadow[f]=V,i.pointShadowMap[f]=z,i.pointShadowMatrix[f]=k.shadow.matrix,T++}i.point[f]=O,f++}else if(k.isHemisphereLight){const O=e.get(k);O.skyColor.copy(k.color).multiplyScalar(H),O.groundColor.copy(k.groundColor).multiplyScalar(H),i.hemi[M]=O,M++}}y>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=u;const C=i.hash;(C.sunLength!==m||C.directionalLength!==_||C.pointLength!==f||C.spotLength!==v||C.rectAreaLength!==y||C.hemiLength!==M||C.numSunShadows!==x||C.numDirectionalShadows!==A||C.numPointShadows!==T||C.numSpotShadows!==g||C.numSpotMaps!==E)&&(i.sun.length=m,i.directional.length=_,i.spot.length=v,i.rectArea.length=y,i.point.length=f,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,C.sunLength=m,C.directionalLength=_,C.pointLength=f,C.spotLength=v,C.rectAreaLength=y,C.hemiLength=M,C.numSunShadows=x,C.numDirectionalShadows=A,C.numPointShadows=T,C.numSpotShadows=g,C.numSpotMaps=E,i.version=DA++)}function l(c,h){let p=0,u=0,m=0,x=0,S=0,_=0;const f=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const M=c[v];if(M.isSunLight){const A=i.sun[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(f),p++}else if(M.isDirectionalLight){const A=i.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(f),u++}else if(M.isSpotLight){const A=i.spot[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(f),x++}else if(M.isRectAreaLight){const A=i.rectArea[S];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),a.identity(),s.copy(M.matrixWorld),s.premultiply(f),a.extractRotation(s),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),S++}else if(M.isPointLight){const A=i.point[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),m++}else if(M.isHemisphereLight){const A=i.hemi[_];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:i}}function ng(t){const e=new UA(t),n=[],i=[],r=[];function s(p){h.camera=p,n.length=0,i.length=0,r.length=0}function a(p){p.isLightProbeGrid?r.push(p):n.push(p)}function o(p){i.push(p)}function l(){e.setup(n),r.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(n,p)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function FA(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new ng(t),e.set(r,[o])):s>=a.length?(o=new ng(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const kA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,BA=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],zA=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ig=new Rt,za=new U,pd=new U;function HA(t,e,n){let i=new Ao;const r=new oe,s=new oe,a=new Pt,o=new XE,l=new YE,c={},h=n.maxTextureSize,p={[rs]:Dn,[Dn]:rs,[Ri]:Ri},u=new ls({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:kA,fragmentShader:OA}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const x=new Mn;x.setAttribute("position",new Jr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new We(x,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let f=this.type;this.render=function(T,g,E){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;this.type===Lv&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kl);const P=t.getRenderTarget(),C=t.getActiveCubeFace(),F=t.getActiveMipmapLevel(),G=t.state;G.setBlending(Qs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const k=f!==this.type;k&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=T.length;D<H;D++){const $=T[D],z=$.shadow;if(z===void 0){Xe("WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const O=z.getFrameExtents();r.multiply(O),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/O.x),r.x=s.x*O.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/O.y),r.y=s.y*O.y,z.mapSize.y=s.y));const B=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=B,z.map===null||k===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ja){if($.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Li(r.x,r.y,{format:as,type:Ii,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),z.map.texture.name=$.name+".shadowMap",z.map.depthTexture=new ua(r.x,r.y,fi),z.map.depthTexture.name=$.name+".shadowMapDepth",z.map.depthTexture.format=ir,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Vt,z.map.depthTexture.magFilter=Vt}else $.isPointLight?(z.map=new yp(r.x),z.map.depthTexture=new o_(r.x,Di)):(z.map=new Li(r.x,r.y),z.map.depthTexture=new ua(r.x,r.y,Di)),z.map.depthTexture.name=$.name+".shadowMap",z.map.depthTexture.format=ir,this.type===Kl?(z.map.depthTexture.compareFunction=B?Zv:Kv,z.map.depthTexture.minFilter=Cn,z.map.depthTexture.magFilter=Cn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Vt,z.map.depthTexture.magFilter=Vt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const V=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();$.isPointLight!==!0&&z.updateMatrices($,E);const te=z.camera.layers.mask&4294967294?z.camera.layers:E.layers;for(let se=0;se<V;se++){const Le=z.getCamera(se);if($.isPointLight){const q=z.camera,ue=z.matrix,ge=$.distance||q.far;ge!==q.far&&(q.far=ge,q.updateProjectionMatrix()),za.setFromMatrixPosition($.matrixWorld),q.position.copy(za),pd.copy(q.position),pd.add(BA[se]),q.up.copy(zA[se]),q.lookAt(pd),q.updateMatrixWorld(),ue.makeTranslation(-za.x,-za.y,-za.z),ig.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ig,q.coordinateSystem,q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,se),t.clear();else{se===0&&(t.setRenderTarget(z.map),t.clear());const q=z.getViewport(se);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),G.viewport(a)}i=z.getFrustum(se),M(g,E,Le,$,te,this.type)}z.isPointLightShadow!==!0&&this.type===ja&&v(z,E),z.needsUpdate=!1}f=this.type,_.needsUpdate=!1,t.setRenderTarget(P,C,F)};function v(T,g){const E=e.update(S);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new Li(r.x,r.y,{format:as,type:Ii}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(g,null,E,u,S,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(g,null,E,m,S,null)}function y(T,g,E,P){let C=null;const F=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)C=F;else if(C=E.isPointLight===!0?l:o,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const G=C.uuid,k=g.uuid;let D=c[G];D===void 0&&(D={},c[G]=D);let H=D[k];H===void 0&&(H=C.clone(),D[k]=H,g.addEventListener("dispose",A)),C=H}if(C.visible=g.visible,C.wireframe=g.wireframe,P===ja?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:p[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const G=t.properties.get(C);G.light=E}return C}function M(T,g,E,P,C,F){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===ja)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const D=e.update(T),H=T.material;if(Array.isArray(H)){const $=D.groups;for(let z=0,O=$.length;z<O;z++){const B=$[z],V=H[B.materialIndex];if(V&&V.visible){const te=y(T,V,P,F);T.onBeforeShadow(t,T,g,E,D,te,B),t.renderBufferDirect(E,null,D,te,T,B),T.onAfterShadow(t,T,g,E,D,te,B)}}}else if(H.visible){const $=y(T,H,P,F);T.onBeforeShadow(t,T,g,E,D,$,null),t.renderBufferDirect(E,null,D,$,T,null),T.onAfterShadow(t,T,g,E,D,$,null)}}const k=T.children;for(let D=0,H=k.length;D<H;D++)M(k[D],g,E,P,C,F)}function A(T){T.target.removeEventListener("dispose",A);for(const E in c){const P=c[E],C=T.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function GA(t,e){function n(){let N=!1;const K=new Pt;let re=null;const ce=new Pt(0,0,0,0);return{setMask:function(ve){re!==ve&&!N&&(t.colorMask(ve,ve,ve,ve),re=ve)},setLocked:function(ve){N=ve},setClear:function(ve,Me,Ve,ie,$e){$e===!0&&(ve*=ie,Me*=ie,Ve*=ie),K.set(ve,Me,Ve,ie),ce.equals(K)===!1&&(t.clearColor(ve,Me,Ve,ie),ce.copy(K))},reset:function(){N=!1,re=null,ce.set(-1,0,0,0)}}}function i(){let N=!1,K=!1,re=null,ce=null,ve=null;return{setReversed:function(Me){if(K!==Me){const Ve=e.get("EXT_clip_control");Me?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),K=Me;const ie=ve;ve=null,this.setClear(ie)}},getReversed:function(){return K},setTest:function(Me){Me?Se(t.DEPTH_TEST):Oe(t.DEPTH_TEST)},setMask:function(Me){re!==Me&&!N&&(t.depthMask(Me),re=Me)},setFunc:function(Me){if(K&&(Me=DM[Me]),ce!==Me){switch(Me){case dh:t.depthFunc(t.NEVER);break;case hh:t.depthFunc(t.ALWAYS);break;case fh:t.depthFunc(t.LESS);break;case wo:t.depthFunc(t.LEQUAL);break;case ph:t.depthFunc(t.EQUAL);break;case mh:t.depthFunc(t.GEQUAL);break;case gh:t.depthFunc(t.GREATER);break;case xh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ce=Me}},setLocked:function(Me){N=Me},setClear:function(Me){ve!==Me&&(ve=Me,K&&(Me=1-Me),t.clearDepth(Me))},reset:function(){N=!1,re=null,ce=null,ve=null,K=!1}}}function r(){let N=!1,K=null,re=null,ce=null,ve=null,Me=null,Ve=null,ie=null,$e=null;return{setTest:function(Ie){N||(Ie?Se(t.STENCIL_TEST):Oe(t.STENCIL_TEST))},setMask:function(Ie){K!==Ie&&!N&&(t.stencilMask(Ie),K=Ie)},setFunc:function(Ie,Ee,Je){(re!==Ie||ce!==Ee||ve!==Je)&&(t.stencilFunc(Ie,Ee,Je),re=Ie,ce=Ee,ve=Je)},setOp:function(Ie,Ee,Je){(Me!==Ie||Ve!==Ee||ie!==Je)&&(t.stencilOp(Ie,Ee,Je),Me=Ie,Ve=Ee,ie=Je)},setLocked:function(Ie){N=Ie},setClear:function(Ie){$e!==Ie&&(t.clearStencil(Ie),$e=Ie)},reset:function(){N=!1,K=null,re=null,ce=null,ve=null,Me=null,Ve=null,ie=null,$e=null}}}const s=new n,a=new i,o=new r;let l={};const c=new WeakMap;let h={},p={},u={},m=new WeakMap,x=[],S=null,_=!1,f=null,v=null,y=null,M=null,A=null,T=null,g=null,E=new Qe(0,0,0),P=0,C=!1,F=null,G=null,k=null,D=null,H=null;const $=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,O=0;const B=t.getParameter(t.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=O>=2);let V=null,te={};const se=t.getParameter(t.SCISSOR_BOX),Le=t.getParameter(t.VIEWPORT),q=new Pt().fromArray(se),ue=new Pt().fromArray(Le);function ge(N,K,re,ce){const ve=new Uint8Array(4),Me=t.createTexture();t.bindTexture(N,Me),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ve=0;Ve<re;Ve++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(K,0,t.RGBA,1,1,ce,0,t.RGBA,t.UNSIGNED_BYTE,ve):t.texImage2D(K+Ve,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ve);return Me}const Pe={};Pe[t.TEXTURE_2D]=ge(t.TEXTURE_2D,t.TEXTURE_2D,1),Pe[t.TEXTURE_CUBE_MAP]=ge(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[t.TEXTURE_2D_ARRAY]=ge(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Pe[t.TEXTURE_3D]=ge(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(t.DEPTH_TEST),a.setFunc(wo),ye(!1),Ye(Vm),Se(t.CULL_FACE),ae(Qs);function Se(N){h[N]!==!0&&(t.enable(N),h[N]=!0)}function Oe(N){h[N]!==!1&&(t.disable(N),h[N]=!1)}function wt(N,K){return N===t.FRAMEBUFFER?u[t.DRAW_FRAMEBUFFER]===K&&u[t.READ_FRAMEBUFFER]===K?!1:(t.bindFramebuffer(t.FRAMEBUFFER,K),u[t.DRAW_FRAMEBUFFER]=K,u[t.READ_FRAMEBUFFER]=K,!0):u[N]===K?!1:(t.bindFramebuffer(N,K),u[N]=K,!0)}function Ge(N){return N===t.FRAMEBUFFER&&(N=t.DRAW_FRAMEBUFFER),u[N]||null}function Ke(N,K){let re=x,ce=!1;if(N){re=m.get(K),re===void 0&&(re=[],m.set(K,re));const ve=N.textures;if(re.length!==ve.length||re[0]!==t.COLOR_ATTACHMENT0){for(let Me=0,Ve=ve.length;Me<Ve;Me++)re[Me]=t.COLOR_ATTACHMENT0+Me;re.length=ve.length,ce=!0}}else re[0]!==t.BACK&&(re[0]=t.BACK,ce=!0);ce&&t.drawBuffers(re)}function Ze(N){return S!==N?(t.useProgram(N),S=N,!0):!1}const ee={[Ps]:t.FUNC_ADD,[tM]:t.FUNC_SUBTRACT,[nM]:t.FUNC_REVERSE_SUBTRACT};ee[iM]=t.MIN,ee[rM]=t.MAX;const fe={[sM]:t.ZERO,[aM]:t.ONE,[oM]:t.SRC_COLOR,[Dv]:t.SRC_ALPHA,[fM]:t.SRC_ALPHA_SATURATE,[dM]:t.DST_COLOR,[cM]:t.DST_ALPHA,[lM]:t.ONE_MINUS_SRC_COLOR,[Iv]:t.ONE_MINUS_SRC_ALPHA,[hM]:t.ONE_MINUS_DST_COLOR,[uM]:t.ONE_MINUS_DST_ALPHA,[pM]:t.CONSTANT_COLOR,[mM]:t.ONE_MINUS_CONSTANT_COLOR,[gM]:t.CONSTANT_ALPHA,[xM]:t.ONE_MINUS_CONSTANT_ALPHA};function ae(N,K,re,ce,ve,Me,Ve,ie,$e,Ie){if(N===Qs){_===!0&&(Oe(t.BLEND),_=!1);return}if(_===!1&&(Se(t.BLEND),_=!0),N!==eM){if(N!==f||Ie!==C){if((v!==Ps||A!==Ps)&&(t.blendEquation(t.FUNC_ADD),v=Ps,A=Ps),Ie)switch(N){case io:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Wm:t.blendFunc(t.ONE,t.ONE);break;case jm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Xm:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:pt("WebGLState: Invalid blending: ",N);break}else switch(N){case io:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Wm:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case jm:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xm:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",N);break}y=null,M=null,T=null,g=null,E.set(0,0,0),P=0,f=N,C=Ie}return}ve=ve||K,Me=Me||re,Ve=Ve||ce,(K!==v||ve!==A)&&(t.blendEquationSeparate(ee[K],ee[ve]),v=K,A=ve),(re!==y||ce!==M||Me!==T||Ve!==g)&&(t.blendFuncSeparate(fe[re],fe[ce],fe[Me],fe[Ve]),y=re,M=ce,T=Me,g=Ve),(ie.equals(E)===!1||$e!==P)&&(t.blendColor(ie.r,ie.g,ie.b,$e),E.copy(ie),P=$e),f=N,C=!1}function Te(N,K){N.side===Ri?Oe(t.CULL_FACE):Se(t.CULL_FACE);let re=N.side===Dn;K&&(re=!re),ye(re),N.blending===io&&N.transparent===!1?ae(Qs):ae(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const ce=N.stencilWrite;o.setTest(ce),ce&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),tt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Se(t.SAMPLE_ALPHA_TO_COVERAGE):Oe(t.SAMPLE_ALPHA_TO_COVERAGE)}function ye(N){F!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),F=N)}function Ye(N){N!==J1?(Se(t.CULL_FACE),N!==G&&(N===Vm?t.cullFace(t.BACK):N===Q1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Oe(t.CULL_FACE),G=N}function Ue(N){N!==k&&(z&&t.lineWidth(N),k=N)}function tt(N,K,re){N?(Se(t.POLYGON_OFFSET_FILL),(D!==K||H!==re)&&(D=K,H=re,a.getReversed()&&(K=-K,re=-re),t.polygonOffset(K,re))):Oe(t.POLYGON_OFFSET_FILL)}function ot(N){N?Se(t.SCISSOR_TEST):Oe(t.SCISSOR_TEST)}function dt(N){N===void 0&&(N=t.TEXTURE0+$-1),V!==N&&(t.activeTexture(N),V=N)}function L(N,K,re){re===void 0&&(V===null?re=t.TEXTURE0+$-1:re=V);let ce=te[re];ce===void 0&&(ce={type:void 0,texture:void 0},te[re]=ce),(ce.type!==N||ce.texture!==K)&&(V!==re&&(t.activeTexture(re),V=re),t.bindTexture(N,K||Pe[N]),ce.type=N,ce.texture=K)}function Ht(){const N=te[V];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function nt(){try{t.compressedTexImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function _t(){try{t.compressedTexImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function he(){try{t.texSubImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function Tt(){try{t.texSubImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function Be(){try{t.compressedTexSubImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function je(){try{t.compressedTexSubImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function R(){try{t.texStorage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function w(){try{t.texStorage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function W(){try{t.texImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function ne(){try{t.texImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function Q(N){return p[N]!==void 0?p[N]:t.getParameter(N)}function de(N,K){p[N]!==K&&(t.pixelStorei(N,K),p[N]=K)}function xe(N){q.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function Z(N){ue.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),ue.copy(N))}function J(N,K){let re=c.get(K);re===void 0&&(re=new WeakMap,c.set(K,re));let ce=re.get(N);ce===void 0&&(ce=t.getUniformBlockIndex(K,N.name),t.uniformBlockBinding(K,ce,ce),re.set(N,ce))}function pe(N,K,re){const ve=c.get(K).get(N);l[ve]!==re&&(t.bindBufferBase(t.UNIFORM_BUFFER,ve,re),l[ve]=re)}function Re(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},p={},V=null,te={},u={},l={},m=new WeakMap,x=[],S=null,_=!1,f=null,v=null,y=null,M=null,A=null,T=null,g=null,E=new Qe(0,0,0),P=0,C=!1,F=null,G=null,k=null,D=null,H=null,q.set(0,0,t.canvas.width,t.canvas.height),ue.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Se,disable:Oe,bindFramebuffer:wt,getBoundFramebuffer:Ge,drawBuffers:Ke,useProgram:Ze,setBlending:ae,setMaterial:Te,setFlipSided:ye,setCullFace:Ye,setLineWidth:Ue,setPolygonOffset:tt,setScissorTest:ot,activeTexture:dt,bindTexture:L,unbindTexture:Ht,compressedTexImage2D:nt,compressedTexImage3D:_t,texImage2D:W,texImage3D:ne,pixelStorei:de,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:pe,texStorage2D:R,texStorage3D:w,texSubImage2D:he,texSubImage3D:Tt,compressedTexSubImage2D:Be,compressedTexSubImage3D:je,scissor:xe,viewport:Z,reset:Re}}function VA(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,p=new Set;let u;const m=new WeakMap,x=new Set,S=new FinalizationRegistry(R=>x.delete(R));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,w){return _?new OffscreenCanvas(R,w):Ic("canvas")}function v(R,w,W){let ne=1;const Q=je(R);if((Q.width>W||Q.height>W)&&(ne=W/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const de=Math.floor(ne*Q.width),xe=Math.floor(ne*Q.height);u===void 0&&(u=f(de,xe));const Z=w?f(de,xe):u;return Z.width=de,Z.height=xe,Z.getContext("2d").drawImage(R,0,0,de,xe),Xe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+de+"x"+xe+")."),Z}else return"data"in R&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function y(R){return R.type===fi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){t.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function T(R,w,W,ne,Q,de=!1){if(R!==null){if(t[R]!==void 0)return t[R];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xe;ne&&(xe=e.get("EXT_texture_norm16"),xe||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=w;if(w===t.RED&&(W===t.FLOAT&&(Z=t.R32F),W===t.HALF_FLOAT&&(Z=t.R16F),W===t.UNSIGNED_BYTE&&(Z=t.R8),W===t.UNSIGNED_SHORT&&xe&&(Z=xe.R16_EXT),W===t.SHORT&&xe&&(Z=xe.R16_SNORM_EXT)),w===t.RED_INTEGER&&(W===t.UNSIGNED_BYTE&&(Z=t.R8UI),W===t.UNSIGNED_SHORT&&(Z=t.R16UI),W===t.UNSIGNED_INT&&(Z=t.R32UI),W===t.BYTE&&(Z=t.R8I),W===t.SHORT&&(Z=t.R16I),W===t.INT&&(Z=t.R32I)),w===t.RG&&(W===t.FLOAT&&(Z=t.RG32F),W===t.HALF_FLOAT&&(Z=t.RG16F),W===t.UNSIGNED_BYTE&&(Z=t.RG8),W===t.UNSIGNED_SHORT&&xe&&(Z=xe.RG16_EXT),W===t.SHORT&&xe&&(Z=xe.RG16_SNORM_EXT)),w===t.RG_INTEGER&&(W===t.UNSIGNED_BYTE&&(Z=t.RG8UI),W===t.UNSIGNED_SHORT&&(Z=t.RG16UI),W===t.UNSIGNED_INT&&(Z=t.RG32UI),W===t.BYTE&&(Z=t.RG8I),W===t.SHORT&&(Z=t.RG16I),W===t.INT&&(Z=t.RG32I)),w===t.RGB_INTEGER&&(W===t.UNSIGNED_BYTE&&(Z=t.RGB8UI),W===t.UNSIGNED_SHORT&&(Z=t.RGB16UI),W===t.UNSIGNED_INT&&(Z=t.RGB32UI),W===t.BYTE&&(Z=t.RGB8I),W===t.SHORT&&(Z=t.RGB16I),W===t.INT&&(Z=t.RGB32I)),w===t.RGBA_INTEGER&&(W===t.UNSIGNED_BYTE&&(Z=t.RGBA8UI),W===t.UNSIGNED_SHORT&&(Z=t.RGBA16UI),W===t.UNSIGNED_INT&&(Z=t.RGBA32UI),W===t.BYTE&&(Z=t.RGBA8I),W===t.SHORT&&(Z=t.RGBA16I),W===t.INT&&(Z=t.RGBA32I)),w===t.RGB&&(W===t.UNSIGNED_SHORT&&xe&&(Z=xe.RGB16_EXT),W===t.SHORT&&xe&&(Z=xe.RGB16_SNORM_EXT),W===t.UNSIGNED_INT_5_9_9_9_REV&&(Z=t.RGB9_E5),W===t.UNSIGNED_INT_10F_11F_11F_REV&&(Z=t.R11F_G11F_B10F)),w===t.RGBA){const J=de?Dc:ht.getTransfer(Q);W===t.FLOAT&&(Z=t.RGBA32F),W===t.HALF_FLOAT&&(Z=t.RGBA16F),W===t.UNSIGNED_BYTE&&(Z=J===Mt?t.SRGB8_ALPHA8:t.RGBA8),W===t.UNSIGNED_SHORT&&xe&&(Z=xe.RGBA16_EXT),W===t.SHORT&&xe&&(Z=xe.RGBA16_SNORM_EXT),W===t.UNSIGNED_SHORT_4_4_4_4&&(Z=t.RGBA4),W===t.UNSIGNED_SHORT_5_5_5_1&&(Z=t.RGB5_A1)}return(Z===t.R16F||Z===t.R32F||Z===t.RG16F||Z===t.RG32F||Z===t.RGBA16F||Z===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function g(R,w){let W;return R?w===null||w===Di||w===ca?W=t.DEPTH24_STENCIL8:w===fi?W=t.DEPTH32F_STENCIL8:w===bo&&(W=t.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Di||w===ca?W=t.DEPTH_COMPONENT24:w===fi?W=t.DEPTH_COMPONENT32F:w===bo&&(W=t.DEPTH_COMPONENT16),W}function E(R,w){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==Vt&&R.minFilter!==Cn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function P(R){const w=new WeakRef(R);i.get(R).__ref=w,x.add(w),S.register(R,w,w)}function C(R){const w=i.get(R).__ref;w!==void 0&&(x.delete(w),S.unregister(w))}function F(R){k(R.target)}function G(R){D(R.target)}function k(R){R.removeEventListener("dispose",F),C(R),$(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&p.delete(R)}function D(R){R.removeEventListener("dispose",G),C(R),O(R)}function H(){for(const R of x){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):k(w))}x.clear(),p.clear()}function $(R){const w=i.get(R);if(w.__webglInit===void 0)return;const W=R.source,ne=m.get(W);if(ne){const Q=ne[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(R),Object.keys(ne).length===0&&m.delete(W)}i.remove(R)}function z(R){const w=i.get(R);t.deleteTexture(w.__webglTexture);const W=R.source,ne=m.get(W);delete ne[w.__cacheKey],a.memory.textures--}function O(R){const w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const W=R.depthTexture;if(W&&W.renderTarget===R&&k(W),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let de=0;de<w.__webglFramebuffer[Q].length;de++)t.deleteFramebuffer(w.__webglFramebuffer[Q][de]);else t.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)t.deleteFramebuffer(w.__webglFramebuffer[Q]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ne=R.textures;for(let Q=0,de=ne.length;Q<de;Q++){const xe=i.get(ne[Q]);xe.__webglTexture&&(t.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(ne[Q])}i.remove(R)}let B=0;function V(){B=0}function te(){return B}function se(R){B=R}function Le(){const R=B;return R>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,R}function q(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ue(R,w){const W=i.get(R);if(R.isVideoTexture&&Tt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const ne=R.image;if(ne===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(W,R,w);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,W.__webglTexture,t.TEXTURE0+w)}function ge(R,w){const W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ae(W,R,w);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,W.__webglTexture,t.TEXTURE0+w)}function Pe(R,w){const W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ae(W,R,w);return}n.bindTexture(t.TEXTURE_3D,W.__webglTexture,t.TEXTURE0+w)}function Se(R,w){const W=i.get(R);if(R.version>0&&W.__version!==R.version){Te(W,R,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,W.__webglTexture,t.TEXTURE0+w)}const Oe={[vh]:t.REPEAT,[$i]:t.CLAMP_TO_EDGE,[_h]:t.MIRRORED_REPEAT},wt={[Vt]:t.NEAREST,[ku]:t.NEAREST_MIPMAP_NEAREST,[Ym]:t.NEAREST_MIPMAP_LINEAR,[Cn]:t.LINEAR,[yM]:t.LINEAR_MIPMAP_NEAREST,[la]:t.LINEAR_MIPMAP_LINEAR},Ge={[wM]:t.NEVER,[Jv]:t.ALWAYS,[bM]:t.LESS,[Kv]:t.LEQUAL,[TM]:t.EQUAL,[Zv]:t.GEQUAL,[AM]:t.GREATER,[RM]:t.NOTEQUAL};function Ke(R,w){let W=w.magFilter,ne=w.minFilter;if(w.type===fi&&w.format!==ir&&w.format!==Xi&&e.has("OES_texture_float_linear")===!1&&((W!==Vt||ne!==Vt&&ne!==ku)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Vt,ne=ne!==Vt&&ne!==Cn&&w.mipmaps.length>0?ku:Vt),t.texParameteri(R,t.TEXTURE_WRAP_S,Oe[w.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,Oe[w.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,Oe[w.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,wt[W]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,wt[ne]),w.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,Ge[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Vt||w.minFilter!==Ym&&w.minFilter!==la||w.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ze(R,w){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",F),P(w));const ne=w.source;let Q=m.get(ne);Q===void 0&&(Q={},m.set(ne,Q));const de=q(w);if(de!==R.__cacheKey){Q[de]===void 0&&(Q[de]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,W=!0),Q[de].usedTimes++;const xe=Q[R.__cacheKey];xe!==void 0&&(Q[R.__cacheKey].usedTimes--,xe.usedTimes===0&&z(w)),R.__cacheKey=de,R.__webglTexture=Q[de].texture}return W}function ee(R,w,W){return Math.floor(Math.floor(R/W)/w)}function fe(R,w,W,ne){const de=R.updateRanges;if(de.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,w.width,w.height,W,ne,w.data);else{de.sort((Re,N)=>Re.start-N.start);let xe=0;for(let Re=1;Re<de.length;Re++){const N=de[xe],K=de[Re],re=N.start+N.count,ce=ee(K.start,w.width,4),ve=ee(N.start,w.width,4);K.start<=re+1&&ce===ve&&ee(K.start+K.count-1,w.width,4)===ce?N.count=Math.max(N.count,K.start+K.count-N.start):(++xe,de[xe]=K)}de.length=xe+1;const Z=n.getParameter(t.UNPACK_ROW_LENGTH),J=n.getParameter(t.UNPACK_SKIP_PIXELS),pe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,w.width);for(let Re=0,N=de.length;Re<N;Re++){const K=de[Re],re=Math.floor(K.start/4),ce=Math.ceil(K.count/4),ve=re%w.width,Me=Math.floor(re/w.width),Ve=ce,ie=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(t.UNPACK_SKIP_ROWS,Me),n.texSubImage2D(t.TEXTURE_2D,0,ve,Me,Ve,ie,W,ne,w.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Z),n.pixelStorei(t.UNPACK_SKIP_PIXELS,J),n.pixelStorei(t.UNPACK_SKIP_ROWS,pe)}}function ae(R,w,W){let ne=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=t.TEXTURE_3D);const Q=Ze(R,w),de=w.source;n.bindTexture(ne,R.__webglTexture,t.TEXTURE0+W);const xe=i.get(de);if(de.version!==xe.__version||Q===!0){if(n.activeTexture(t.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ie=ht.getPrimaries(ht.workingColorSpace),$e=w.colorSpace===gr?null:ht.getPrimaries(w.colorSpace),Ie=w.colorSpace===gr||ie===$e?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment);let J=v(w.image,!1,r.maxTextureSize);J=Be(w,J);const pe=s.convert(w.format,w.colorSpace),Re=s.convert(w.type);let N=T(w.internalFormat,pe,Re,w.normalized,w.colorSpace,w.isVideoTexture);Ke(ne,w);let K;const re=w.mipmaps,ce=w.isVideoTexture!==!0,ve=xe.__version===void 0||Q===!0,Me=de.dataReady,Ve=E(w,J);if(w.isDepthTexture)N=g(w.format===Xi,w.type),ve&&(ce?n.texStorage2D(t.TEXTURE_2D,1,N,J.width,J.height):n.texImage2D(t.TEXTURE_2D,0,N,J.width,J.height,0,pe,Re,null));else if(w.isDataTexture)if(re.length>0){ce&&ve&&n.texStorage2D(t.TEXTURE_2D,Ve,N,re[0].width,re[0].height);for(let ie=0,$e=re.length;ie<$e;ie++)K=re[ie],ce?Me&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,K.width,K.height,pe,Re,K.data):n.texImage2D(t.TEXTURE_2D,ie,N,K.width,K.height,0,pe,Re,K.data);w.generateMipmaps=!1}else ce?(ve&&n.texStorage2D(t.TEXTURE_2D,Ve,N,J.width,J.height),Me&&fe(w,J,pe,Re)):n.texImage2D(t.TEXTURE_2D,0,N,J.width,J.height,0,pe,Re,J.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ce&&ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ve,N,re[0].width,re[0].height,J.depth);for(let ie=0,$e=re.length;ie<$e;ie++)if(K=re[ie],w.format!==Ci)if(pe!==null)if(ce){if(Me)if(w.layerUpdates.size>0){const Ie=F0(K.width,K.height,w.format,w.type);for(const Ee of w.layerUpdates){const Je=K.data.subarray(Ee*Ie/K.data.BYTES_PER_ELEMENT,(Ee+1)*Ie/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,Ee,K.width,K.height,1,pe,Je)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,K.width,K.height,J.depth,pe,K.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ie,N,K.width,K.height,J.depth,0,K.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Me&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,K.width,K.height,J.depth,pe,Re,K.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ie,N,K.width,K.height,J.depth,0,pe,Re,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ce&&ve&&n.texStorage2D(t.TEXTURE_2D,Ve,N,re[0].width,re[0].height);for(let ie=0,$e=re.length;ie<$e;ie++)K=re[ie],w.format!==Ci?pe!==null?ce?Me&&n.compressedTexSubImage2D(t.TEXTURE_2D,ie,0,0,K.width,K.height,pe,K.data):n.compressedTexImage2D(t.TEXTURE_2D,ie,N,K.width,K.height,0,K.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Me&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,K.width,K.height,pe,Re,K.data):n.texImage2D(t.TEXTURE_2D,ie,N,K.width,K.height,0,pe,Re,K.data)}else if(w.isDataArrayTexture)if(ce){if(ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ve,N,J.width,J.height,J.depth),Me)if(w.layerUpdates.size>0){const ie=F0(J.width,J.height,w.format,w.type);for(const $e of w.layerUpdates){const Ie=J.data.subarray($e*ie/J.data.BYTES_PER_ELEMENT,($e+1)*ie/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,$e,J.width,J.height,1,pe,Re,Ie)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pe,Re,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,N,J.width,J.height,J.depth,0,pe,Re,J.data);else if(w.isData3DTexture)ce?(ve&&n.texStorage3D(t.TEXTURE_3D,Ve,N,J.width,J.height,J.depth),Me&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pe,Re,J.data)):n.texImage3D(t.TEXTURE_3D,0,N,J.width,J.height,J.depth,0,pe,Re,J.data);else if(w.isFramebufferTexture){if(ve)if(ce)n.texStorage2D(t.TEXTURE_2D,Ve,N,J.width,J.height);else{let ie=J.width,$e=J.height;for(let Ie=0;Ie<Ve;Ie++)n.texImage2D(t.TEXTURE_2D,Ie,N,ie,$e,0,pe,Re,null),ie>>=1,$e>>=1}}else if(w.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){const ie=t.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ie){ie.appendChild(J),p.add(w),ie.onpaint=Je=>{const It=Je.changedElements;for(const En of p)It.includes(En.image)&&(En.needsUpdate=!0)},ie.requestPaint();return}let $e;try{$e=ie.getElementImageDefaultSize(J)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;ie.requestPaint();return}const Ie=Math.ceil($e.width),Ee=Math.ceil($e.height);if(Ie===0||Ee===0)return;(ve||R.__width!==Ie||R.__height!==Ee)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Ie,Ee,0,t.RGBA,t.UNSIGNED_BYTE,null),R.__width=Ie,R.__height=Ee),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,J,{width:Ie,height:Ee}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(re.length>0){if(ce&&ve){const ie=je(re[0]);n.texStorage2D(t.TEXTURE_2D,Ve,N,ie.width,ie.height)}for(let ie=0,$e=re.length;ie<$e;ie++)K=re[ie],ce?Me&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,pe,Re,K):n.texImage2D(t.TEXTURE_2D,ie,N,pe,Re,K);w.generateMipmaps=!1}else if(ce){if(ve){const ie=je(J);n.texStorage2D(t.TEXTURE_2D,Ve,N,ie.width,ie.height)}Me&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,pe,Re,J)}else n.texImage2D(t.TEXTURE_2D,0,N,pe,Re,J);y(w)&&w.mipmapsAutoUpdate===!0&&M(ne),xe.__version=de.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Te(R,w,W){if(w.image.length!==6)return;const ne=Ze(R,w),Q=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+W);const de=i.get(Q);if(Q.version!==de.__version||ne===!0){n.activeTexture(t.TEXTURE0+W);const xe=ht.getPrimaries(ht.workingColorSpace),Z=w.colorSpace===gr?null:ht.getPrimaries(w.colorSpace),J=w.colorSpace===gr||xe===Z?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const pe=w.isCompressedTexture||w.image[0].isCompressedTexture,Re=w.image[0]&&w.image[0].isDataTexture,N=[];for(let Ee=0;Ee<6;Ee++)!pe&&!Re?N[Ee]=v(w.image[Ee],!0,r.maxCubemapSize):N[Ee]=Re?w.image[Ee].image:w.image[Ee],N[Ee]=Be(w,N[Ee]);const K=N[0],re=s.convert(w.format,w.colorSpace),ce=s.convert(w.type);let ve=T(w.internalFormat,re,ce,w.normalized,w.colorSpace);const Me=w.isVideoTexture!==!0,Ve=de.__version===void 0||ne===!0,ie=Q.dataReady;let $e=E(w,K);Ke(t.TEXTURE_CUBE_MAP,w);let Ie;if(w.isDepthTexture){if(ve=g(w.format===Xi,w.type),Ve)if(Me)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ve,K.width,K.height);else for(let Ee=0;Ee<6;Ee++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,K.width,K.height,0,re,ce,null)}else if(pe){Me&&Ve&&n.texStorage2D(t.TEXTURE_CUBE_MAP,$e,ve,K.width,K.height);for(let Ee=0;Ee<6;Ee++){Ie=N[Ee].mipmaps;for(let Je=0;Je<Ie.length;Je++){const It=Ie[Je];w.format!==Ci?re!==null?Me?ie&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je,0,0,It.width,It.height,re,It.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je,ve,It.width,It.height,0,It.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je,0,0,It.width,It.height,re,ce,It.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je,ve,It.width,It.height,0,re,ce,It.data)}}}else{if(Ie=w.mipmaps,Me&&Ve){Ie.length>0&&$e++;const Ee=je(N[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,$e,ve,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Re){Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,N[Ee].width,N[Ee].height,re,ce,N[Ee].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,N[Ee].width,N[Ee].height,0,re,ce,N[Ee].data);for(let Je=0;Je<Ie.length;Je++){const En=Ie[Je].image[Ee].image;Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je+1,0,0,En.width,En.height,re,ce,En.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je+1,ve,En.width,En.height,0,re,ce,En.data)}}else{Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,re,ce,N[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,re,ce,N[Ee]);for(let Je=0;Je<Ie.length;Je++){const It=Ie[Je];Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je+1,0,0,re,ce,It.image[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Je+1,ve,re,ce,It.image[Ee])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),de.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ye(R,w,W,ne,Q,de){const xe=s.convert(W.format,W.colorSpace),Z=s.convert(W.type),J=T(W.internalFormat,xe,Z,W.normalized,W.colorSpace),pe=i.get(w),Re=i.get(W);if(Re.__renderTarget=w,!pe.__hasExternalTextures){const N=Math.max(1,w.width>>de),K=Math.max(1,w.height>>de);Q===t.TEXTURE_3D||Q===t.TEXTURE_2D_ARRAY?n.texImage3D(Q,de,J,N,K,w.depth,0,xe,Z,null):n.texImage2D(Q,de,J,N,K,0,xe,Z,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),he(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ne,Q,Re.__webglTexture,0,_t(w)):(Q===t.TEXTURE_2D||Q>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ne,Q,Re.__webglTexture,de),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ye(R,w,W){if(t.bindRenderbuffer(t.RENDERBUFFER,R),w.depthBuffer){const ne=w.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,de=g(w.stencilBuffer,Q),xe=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;he(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(w),de,w.width,w.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(w),de,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,de,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,xe,t.RENDERBUFFER,R)}else{const ne=w.textures;for(let Q=0;Q<ne.length;Q++){const de=ne[Q],xe=s.convert(de.format,de.colorSpace),Z=s.convert(de.type),J=T(de.internalFormat,xe,Z,de.normalized,de.colorSpace);he(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(w),J,w.width,w.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(w),J,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,J,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ue(R,w,W){const ne=w.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(w.depthTexture);Q.__renderTarget=w;const de=ne?w.depthTexture.image[0]:w.depthTexture.image;(!Q.__webglTexture||de.width!==w.width||de.height!==w.height)&&(de.width=w.width,de.height=w.height,w.depthTexture.needsUpdate=!0),ne?Se(w.depthTexture,0):ue(w.depthTexture,0);const xe=Q.__webglTexture,Z=_t(w),J=ne?t.TEXTURE_CUBE_MAP_POSITIVE_X+W:t.TEXTURE_2D,pe=w.depthTexture.format===Xi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(w.depthTexture.format===ir)he(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,J,xe,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,pe,J,xe,0);else if(w.depthTexture.format===Xi)he(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,J,xe,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,pe,J,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(R){const w=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const ne=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ne){const Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=ne}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let ne=0;ne<6;ne++)Ue(w.__webglFramebuffer[ne],R,ne);else R.texture.mipmaps.length>0?Ue(w.__webglFramebuffer[0],R,0):Ue(w.__webglFramebuffer,R,0);else if(W){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]===void 0)w.__webglDepthbuffer[ne]=t.createRenderbuffer(),Ye(w.__webglDepthbuffer[ne],R,!1);else{const Q=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer[ne];t.bindRenderbuffer(t.RENDERBUFFER,de),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,de)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),Ye(w.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,de),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,de)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ot(R,w,W){const ne=i.get(R);w!==void 0&&ye(ne.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),W!==void 0&&tt(R)}function dt(R){const w=R.texture,W=i.get(R),ne=i.get(w);R.addEventListener("dispose",G),P(R);const Q=R.textures,de=R.isWebGLCubeRenderTarget===!0,xe=Q.length>1;if(xe||(ne.__webglTexture===void 0&&(ne.__webglTexture=t.createTexture()),ne.__version=w.version,a.memory.textures++),de){W.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0){W.__webglFramebuffer[Z]=[];for(let J=0;J<w.mipmaps.length;J++)W.__webglFramebuffer[Z][J]=t.createFramebuffer()}else W.__webglFramebuffer[Z]=t.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let Z=0;Z<w.mipmaps.length;Z++)W.__webglFramebuffer[Z]=t.createFramebuffer()}else W.__webglFramebuffer=t.createFramebuffer();if(xe)for(let Z=0,J=Q.length;Z<J;Z++){const pe=i.get(Q[Z]);pe.__webglTexture===void 0&&(pe.__webglTexture=t.createTexture(),a.memory.textures++)}if(R.samples>0&&he(R)===!1){W.__webglMultisampledFramebuffer=t.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){const J=Q[Z];W.__webglColorRenderbuffer[Z]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,W.__webglColorRenderbuffer[Z]);const pe=s.convert(J.format,J.colorSpace),Re=s.convert(J.type),N=T(J.internalFormat,pe,Re,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),K=_t(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,K,N,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Z,t.RENDERBUFFER,W.__webglColorRenderbuffer[Z])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=t.createRenderbuffer(),Ye(W.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(de){n.bindTexture(t.TEXTURE_CUBE_MAP,ne.__webglTexture),Ke(t.TEXTURE_CUBE_MAP,w);for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)ye(W.__webglFramebuffer[Z][J],R,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ye(W.__webglFramebuffer[Z],R,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(w)?M(t.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}else if(xe){for(let Z=0,J=Q.length;Z<J;Z++){const pe=Q[Z],Re=i.get(pe);let N=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(N,Re.__webglTexture),Ke(N,pe),ye(W.__webglFramebuffer,R,pe,t.COLOR_ATTACHMENT0+Z,N,0),y(pe)&&M(N)}n.unbindTexture()}else{let Z=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Z,ne.__webglTexture),Ke(Z,w),w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)ye(W.__webglFramebuffer[J],R,w,t.COLOR_ATTACHMENT0,Z,J);else ye(W.__webglFramebuffer,R,w,t.COLOR_ATTACHMENT0,Z,0);y(w)?M(Z):w.mipmaps.length>0&&t.texParameteri(Z,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&tt(R)}function L(R){const w=R.textures;for(let W=0,ne=w.length;W<ne;W++){const Q=w[W];if(y(Q)&&Q.mipmapsAutoUpdate===!0){const de=A(R),xe=i.get(Q).__webglTexture;n.bindTexture(de,xe),M(de),n.unbindTexture()}}}const Ht=[];function nt(R){if(R.samples>0){if(he(R)===!1){const w=R.textures,W=R.width,ne=R.height;let Q=t.COLOR_BUFFER_BIT;const de=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xe=i.get(R),Z=w.length>1;if(Z)for(let pe=0;pe<w.length;pe++)n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let pe=0;pe<w.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=t.STENCIL_BUFFER_BIT)),Z){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);const Re=i.get(w[pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Re,0)}t.blitFramebuffer(0,0,W,ne,0,0,W,ne,Q,t.NEAREST),l===!0&&(Ht.length=0,Ht.push(t.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ht.push(de),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ht))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Z)for(let pe=0;pe<w.length;pe++){n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);const Re=i.get(w[pe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,Re,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const w=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function _t(R){return Math.min(r.maxSamples,R.samples)}function he(R){const w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Tt(R){const w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Be(R,w){const W=R.colorSpace,ne=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Lc&&W!==gr&&(ht.getTransfer(W)===Mt?(ne!==Ci||Q!==Hn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",W)),w}function je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=V,this.getTextureUnits=te,this.setTextureUnits=se,this.setTexture2D=ue,this.setTexture2DArray=ge,this.setTexture3D=Pe,this.setTextureCube=Se,this.rebindTextures=ot,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=he,this.dispose=H}function WA(t,e){function n(i,r=gr){let s;const a=ht.getTransfer(r);if(i===Hn)return t.UNSIGNED_BYTE;if(i===np)return t.UNSIGNED_SHORT_4_4_4_4;if(i===ip)return t.UNSIGNED_SHORT_5_5_5_1;if(i===jv)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Xv)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vv)return t.BYTE;if(i===Wv)return t.SHORT;if(i===bo)return t.UNSIGNED_SHORT;if(i===tp)return t.INT;if(i===Di)return t.UNSIGNED_INT;if(i===fi)return t.FLOAT;if(i===Ii)return t.HALF_FLOAT;if(i===Yv)return t.ALPHA;if(i===qv)return t.RGB;if(i===Ci)return t.RGBA;if(i===ir)return t.DEPTH_COMPONENT;if(i===Xi)return t.DEPTH_STENCIL;if(i===$v)return t.RED;if(i===rp)return t.RED_INTEGER;if(i===as)return t.RG;if(i===sp)return t.RG_INTEGER;if(i===ap)return t.RGBA_INTEGER;if(i===Ql||i===ec||i===tc||i===nc)if(a===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ql)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ql)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ec)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===nc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yh||i===Sh||i===Mh||i===Eh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===yh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wh||i===bh||i===Th||i===Ah||i===Rh||i===Nc||i===Ch)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===wh||i===bh)return a===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Th)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ah)return s.COMPRESSED_R11_EAC;if(i===Rh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Nc)return s.COMPRESSED_RG11_EAC;if(i===Ch)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Nh||i===Ph||i===Lh||i===Dh||i===Ih||i===Uh||i===Fh||i===kh||i===Oh||i===Bh||i===zh||i===Hh||i===Gh||i===Vh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Nh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ph)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ih)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wh||i===jh||i===Xh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Wh)return a===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yh||i===qh||i===Pc||i===$h)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Yh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===qh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$h)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ca?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const jA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class YA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new l_(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ls({vertexShader:jA,fragmentShader:XA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new We(new ko(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qA extends Fr{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,m=null,x=null;const S=typeof XRWebGLBinding<"u",_=new YA,f={},v=n.getContextAttributes();let y=null,M=null;const A=[],T=[],g=new oe;let E=null,P=null;const C=new Zn;C.viewport=new Pt;const F=new Zn;F.viewport=new Pt;const G=[C,F],k=new JE;let D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ue=A[q];return ue===void 0&&(ue=new Yu,A[q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(q){let ue=A[q];return ue===void 0&&(ue=new Yu,A[q]=ue),ue.getGripSpace()},this.getHand=function(q){let ue=A[q];return ue===void 0&&(ue=new Yu,A[q]=ue),ue.getHandSpace()};function $(q){const ue=T.indexOf(q.inputSource);if(ue===-1)return;const ge=A[ue];ge!==void 0&&(ge.update(q.inputSource,q.frame,c||a),ge.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",O);for(let q=0;q<A.length;q++){const ue=T[q];ue!==null&&(T[q]=null,A[q].disconnect(ue))}D=null,H=null,_.reset();for(const q in f)delete f[q];if(e.setRenderTarget(y),m=null,u=null,p=null,r=null,M=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(g.width,g.height,!1),P!==null){const q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",z),r.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await n.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Pe=null,Se=null;v.depth&&(Se=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ge=v.stencil?Xi:ir,Pe=v.stencil?ca:Di);const Oe={colorFormat:n.RGBA8,depthFormat:Se,scaleFactor:s};p=this.getBinding(),u=p.createProjectionLayer(Oe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Li(u.textureWidth,u.textureHeight,{format:Ci,type:Hn,depthTexture:new ua(u.textureWidth,u.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ge={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,ge),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Li(m.framebufferWidth,m.framebufferHeight,{format:Ci,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Le.setContext(r),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(q){for(let ue=0;ue<q.removed.length;ue++){const ge=q.removed[ue],Pe=T.indexOf(ge);Pe>=0&&(T[Pe]=null,A[Pe].disconnect(ge))}for(let ue=0;ue<q.added.length;ue++){const ge=q.added[ue];let Pe=T.indexOf(ge);if(Pe===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=T.length){T.push(ge),Pe=Oe;break}else if(T[Oe]===null){T[Oe]=ge,Pe=Oe;break}if(Pe===-1)break}const Se=A[Pe];Se&&Se.connect(ge)}}function B(q,ue){ue===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ue.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ue=q.near,ge=q.far;_.texture!==null&&(_.depthNear>0&&(ue=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),k.near=F.near=C.near=ue,k.far=F.far=C.far=ge,(D!==k.near||H!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),D=k.near,H=k.far),k.layers.mask=q.layers.mask|6,C.layers.mask=k.layers.mask&-5,F.layers.mask=k.layers.mask&-3;const Pe=q.parent,Se=k.cameras;B(k,Pe);for(let Oe=0;Oe<Se.length;Oe++)B(Se[Oe],Pe);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),V(q,k,Pe)};function V(q,ue,ge){ge===null?q.matrix.copy(ue.matrixWorld):(q.matrix.copy(ge.matrixWorld),q.matrix.invert(),q.matrix.multiply(ue.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ue.projectionMatrix),q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Zh*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(k)},this.getCameraTexture=function(q){return f[q]};let te=null;function se(q,ue){if(h=ue.getViewerPose(c||a),x=ue,h!==null){const ge=h.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let Pe=!1;ge.length!==k.cameras.length&&(k.cameras.length=0,Pe=!0);for(let Ge=0;Ge<ge.length;Ge++){const Ke=ge[Ge];let Ze=null;if(m!==null)Ze=m.getViewport(Ke);else{const fe=p.getViewSubImage(u,Ke);Ze=fe.viewport,Ge===0&&(e.setRenderTargetTextures(M,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(M))}let ee=G[Ge];ee===void 0&&(ee=new Zn,ee.layers.enable(Ge),ee.viewport=new Pt,G[Ge]=ee),ee.matrix.fromArray(Ke.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ke.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Ge===0&&(k.matrix.copy(ee.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Pe===!0&&k.cameras.push(ee)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){p=i.getBinding();const Ge=p.getDepthInformation(ge[0]);Ge&&Ge.isValid&&Ge.texture&&_.init(Ge,r.renderState)}if(Se&&Se.includes("camera-access")&&S){e.state.unbindTexture(),p=i.getBinding();for(let Ge=0;Ge<ge.length;Ge++){const Ke=ge[Ge].camera;if(Ke){let Ze=f[Ke];Ze||(Ze=new l_,f[Ke]=Ze);const ee=p.getCameraImage(Ke);Ze.sourceTexture=ee}}}}for(let ge=0;ge<A.length;ge++){const Pe=T[ge],Se=A[ge];Pe!==null&&Se!==void 0&&Se.update(Pe,ue,c||a)}te&&te(q,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),x=null}const Le=new w_;Le.setAnimationLoop(se),this.setAnimationLoop=function(q){te=q},this.dispose=function(){}}}const $A=new Rt,U_=new qe;U_.set(-1,0,0,0,1,0,0,0,1);function KA(t,e){function n(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,y_(t)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function r(_,f,v,y,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(_,f):f.isMeshLambertMaterial?(s(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(_,f),p(_,f)):f.isMeshPhongMaterial?(s(_,f),h(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(_,f),u(_,f),f.isMeshPhysicalMaterial&&m(_,f,M)):f.isMeshMatcapMaterial?(s(_,f),x(_,f)):f.isMeshDepthMaterial?s(_,f):f.isMeshDistanceMaterial?(s(_,f),S(_,f)):f.isMeshNormalMaterial?s(_,f):f.isLineBasicMaterial?(a(_,f),f.isLineDashedMaterial&&o(_,f)):f.isPointsMaterial?l(_,f,v,y):f.isSpriteMaterial?c(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,n(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,n(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===Dn&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,n(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===Dn&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,n(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,n(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);const v=e.get(f),y=v.envMap,M=v.envMapRotation;y&&(_.envMap.value=y,_.envMapRotation.value.setFromMatrix4($A.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(U_),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,_.aoMapTransform))}function a(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,n(f.map,_.mapTransform))}function o(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function l(_,f,v,y){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*v,_.scale.value=y*.5,f.map&&(_.map.value=f.map,n(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function c(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,n(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function h(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function p(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function u(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function m(_,f,v){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Dn&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,f){f.matcap&&(_.matcap.value=f.matcap)}function S(_,f){const v=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ZA(t,e,n,i){let r={},s={};function a(v,y){const M=y.program;i.uniformBlockBinding(v,M,r[v.id])}function o(v,y){let M=r[v.id];M===void 0&&(x(v),M=l(v),r[v.id]=M,v.addEventListener("dispose",_));const A=y.program;i.updateUBOMapping(v,A);const T=e.render.frame;s[v.id]!==T&&(c(v),s[v.id]=T)}function l(v){const y=t.createBuffer(),M=v.__size,A=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,M,A),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function c(v){const y=r[v.id],M=v.uniforms,A=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let T=0,g=M.length;T<g;T++){const E=M[T];if(Array.isArray(E))for(let P=0,C=E.length;P<C;P++)h(E[P],T,P,A);else h(E,T,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(v,y,M,A){if(u(v,y,M,A)===!0){const T=v.__offset,g=v.value;if(Array.isArray(g)){let E=0;for(let P=0;P<g.length;P++){const C=g[P],F=S(C,!0);p(C,v.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,v.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,T,v.__data)}}function p(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function u(v,y,M,A){const T=v.value,g=y+"_"+M;if(Array.isArray(T)){A[g]===void 0&&(A[g]=[]);const E=A[g];let P=!1;for(let C=0;C<T.length;C++)m(T[C],E,C)===!0&&(P=!0);return P}return m(T,A,g)}function m(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{const A=y[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function x(v){const y=v.uniforms;let M=0;const A=16;for(let g=0,E=y.length;g<E;g++){const P=Array.isArray(y[g])?y[g]:[y[g]];for(let C=0,F=P.length;C<F;C++){const G=P[C],k=Array.isArray(G.value)?G.value:[G.value],D=Array.isArray(y[g])||Array.isArray(G.value);let H=M;for(let z=0,O=k.length;z<O;z++){const B=k[z],V=S(B,D),te=M%A,se=te%V.boundary,Le=te+se;M+=se,Le!==0&&A-Le<V.storage&&(M+=A-Le),z===0&&(H=M),M+=V.storage}const $=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new $((M-H)/Float32Array.BYTES_PER_ELEMENT),G.__offset=H}}const T=M%A;return T>0&&(M+=A-T),v.__size=M,v.__cache={},this}function S(v,y){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(v){const y=v.target;y.removeEventListener("dispose",_),t.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(const v in r)t.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:f}}const JA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wi=null;function QA(){return wi===null&&(wi=new aE(JA,16,16,as,Ii),wi.name="DFG_LUT",wi.minFilter=Cn,wi.magFilter=Cn,wi.wrapS=$i,wi.wrapT=$i,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}class e3{constructor(e={}){const{canvas:n=PM(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Hn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;const S=m,_=new Set([ap,sp,rp]),f=new Set([Hn,Di,bo,ca,np,ip]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,T=null;const g=[],E=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let F=!1,G=null,k=null,D=null,H=null;this._outputColorSpace=qn;let $=0,z=0,O=null,B=-1,V=null;const te=new Pt,se=new Pt;let Le=null;const q=new Qe(0);let ue=0,ge=n.width,Pe=n.height,Se=1,Oe=null,wt=null;const Ge=new Pt(0,0,ge,Pe),Ke=new Pt(0,0,ge,Pe);let Ze=!1;const ee=new Ao,fe=new up;let ae=!1,Te=!1;const ye=new Rt,Ye=new U,Ue=new Pt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function dt(){return O===null?Se:1}let L=i;function Ht(b,I){return n.getContext(b,I)}let nt,_t,he,Tt,Be,je,R,w,W,ne,Q,de,xe,Z,J,pe,Re,N,K,re,ce,ve,Me;try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Qf}`),n.addEventListener("webglcontextlost",$e,!1),n.addEventListener("webglcontextrestored",Ie,!1),n.addEventListener("webglcontextcreationerror",Ee,!1),L===null){const I="webgl2";if(L=Ht(I,b),L===null)throw Ht(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(b){throw n.removeEventListener("webglcontextlost",$e,!1),n.removeEventListener("webglcontextrestored",Ie,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),pt("WebGLRenderer: "+b.message),b}function Ve(){nt=new i2(L),nt.init(),ce=new WA(L,nt),_t=new XT(L,nt,e,ce),he=new GA(L,nt),_t.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),k=L.createFramebuffer(),D=L.createFramebuffer(),H=L.createFramebuffer(),Tt=new a2(L),Be=new RA,je=new VA(L,nt,he,Be,_t,ce,Tt),R=new n2(C),w=new rw(L),ve=new WT(L,w),W=new r2(L,w,Tt,ve),ne=new l2(L,W,w,ve,Tt),N=new o2(L,_t,je),J=new YT(Be),Q=new AA(C,R,nt,_t,ve,J),de=new KA(C,Be),xe=new NA,Z=new FA(nt),Re=new VT(C,R,he,ne,x,l),pe=new HA(C,ne,_t),Me=new ZA(L,Tt,_t,he),K=new jT(L,nt,Tt),re=new s2(L,nt,Tt),Tt.programs=Q.programs,C.capabilities=_t,C.extensions=nt,C.properties=Be,C.renderLists=xe,C.shadowMap=pe,C.state=he,C.info=Tt}S!==Hn&&(P=new u2(S,n.width,n.height,o,r,s));const ie=new qA(C,L);this.xr=ie,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const b=nt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=nt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(b){b===void 0||b===Se||(Se=b,this.setSize(ge,Pe,!1))},this.getSize=function(b){return b.set(ge,Pe)},this.setSize=function(b,I,Y=!0){if(ie.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=b,Pe=I,n.width=Math.floor(b*Se),n.height=Math.floor(I*Se),Y===!0&&(n.style.width=b+"px",n.style.height=I+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(ge*Se,Pe*Se).floor()},this.setDrawingBufferSize=function(b,I,Y){ge=b,Pe=I,Se=Y,n.width=Math.floor(b*Y),n.height=Math.floor(I*Y),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,b,I)},this.setEffects=function(b){if(S===Hn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let I=0;I<b.length;I++)if(b[I].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(te)},this.getViewport=function(b){return b.copy(Ge)},this.setViewport=function(b,I,Y,j){b.isVector4?Ge.set(b.x,b.y,b.z,b.w):Ge.set(b,I,Y,j),he.viewport(te.copy(Ge).multiplyScalar(dt()).round())},this.getScissor=function(b){return b.copy(Ke)},this.setScissor=function(b,I,Y,j){b.isVector4?Ke.set(b.x,b.y,b.z,b.w):Ke.set(b,I,Y,j),he.scissor(se.copy(Ke).multiplyScalar(dt()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(b){he.setScissorTest(Ze=b)},this.setOpaqueSort=function(b){Oe=b},this.setTransparentSort=function(b){wt=b},this.getClearColor=function(b){return b.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(b=!0,I=!0,Y=!0){let j=0;if(b){let X=!1;if(O!==null){const me=O.texture.format;X=_.has(me)}if(X){const me=O.texture.type,Ae=f.has(me),_e=Re.getClearColor(),we=Re.getClearAlpha(),ze=_e.r,Fe=_e.g,lt=_e.b;Ae?(v[0]=ze,v[1]=Fe,v[2]=lt,v[3]=we,L.clearBufferuiv(L.COLOR,0,v)):(y[0]=ze,y[1]=Fe,y[2]=lt,y[3]=we,L.clearBufferiv(L.COLOR,0,y))}else j|=L.COLOR_BUFFER_BIT}I&&(j|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),G=b},this.dispose=function(){n.removeEventListener("webglcontextlost",$e,!1),n.removeEventListener("webglcontextrestored",Ie,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),P!==null&&P.dispose(),Re.dispose(),xe.dispose(),Z.dispose(),je.dispose(),Be.dispose(),R.dispose(),ne.dispose(),W.dispose(),ve.dispose(),Me.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",fs),ie.removeEventListener("sessionend",ps),Fi.stop()};function $e(b){b.preventDefault(),Km("WebGLRenderer: Context Lost."),F=!0}function Ie(){Km("WebGLRenderer: Context Restored."),F=!1;const b=Tt.autoReset,I=pe.enabled,Y=pe.autoUpdate,j=pe.needsUpdate,X=pe.type;Ve(),Tt.autoReset=b,pe.enabled=I,pe.autoUpdate=Y,pe.needsUpdate=j,pe.type=X}function Ee(b){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Je(b){const I=b.target;I.removeEventListener("dispose",Je),It(I)}function It(b){En(b),Be.remove(b)}function En(b){const I=Be.get(b).programs;I!==void 0&&(I.forEach(function(Y){Q.releaseProgram(Y)}),(b.isShaderMaterial||b.isNodeMaterial)&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,Y,j,X,me){I===null&&(I=tt);const Ae=X.isMesh&&X.matrixWorld.determinantAffine()<0,_e=Bo(b,I,Y,j,X);he.setMaterial(j,Ae);let we=Y.index,ze=1;if(j.wireframe===!0){if(we=W.getWireframeAttribute(Y),we===void 0)return;ze=2}const Fe=Y.drawRange,lt=Y.attributes.position;let De=Fe.start*ze,et=(Fe.start+Fe.count)*ze;me!==null&&(De=Math.max(De,me.start*ze),et=Math.min(et,(me.start+me.count)*ze)),we!==null?(De=Math.max(De,0),et=Math.min(et,we.count)):lt!=null&&(De=Math.max(De,0),et=Math.min(et,lt.count));const Ct=et-De;if(Ct<0||Ct===1/0)return;ve.setup(X,j,_e,Y,we);let St,xt=K;if(we!==null&&(St=w.get(we),xt=re,xt.setIndex(St)),X.isMesh)j.wireframe===!0?(he.setLineWidth(j.wireframeLinewidth*dt()),xt.setMode(L.LINES)):xt.setMode(L.TRIANGLES);else if(X.isLine){let Wt=j.linewidth;Wt===void 0&&(Wt=1),he.setLineWidth(Wt*dt()),X.isLineSegments?xt.setMode(L.LINES):X.isLineLoop?xt.setMode(L.LINE_LOOP):xt.setMode(L.LINE_STRIP)}else X.isPoints?xt.setMode(L.POINTS):X.isSprite&&xt.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))xt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Wt=X._multiDrawStarts,Ce=X._multiDrawCounts,nn=X._multiDrawCount,ft=we?w.get(we).bytesPerElement:1,_i=Be.get(j).currentProgram.getUniforms();for(let Kt=0;Kt<nn;Kt++)_i.setValue(L,"_gl_DrawID",Kt),xt.render(Wt[Kt]/ft,Ce[Kt])}else if(X.isInstancedMesh)xt.renderInstances(De,Ct,X.count);else if(Y.isInstancedBufferGeometry){const Wt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ce=Math.min(Y.instanceCount,Wt);xt.renderInstances(De,Ct,Ce)}else xt.render(De,Ct)};function ds(b,I,Y,j){G!==null&&b.isNodeMaterial&&G.setObject(j,b),ae===!0&&J.setState(b,Y,!1),b.transparent===!0&&b.side===Ri&&b.forceSinglePass===!1?(b.side=Dn,b.needsUpdate=!0,ki(b,I,j),b.side=rs,b.needsUpdate=!0,ki(b,I,j),b.side=Ri):ki(b,I,j)}this.compile=function(b,I,Y=null){Y===null&&(Y=b),G!==null&&G.renderStart(b,I,Y),T=Z.get(Y),T.init(I),E.push(T),Y.traverseVisible(function(X){X.isLight&&X.layers.test(I.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),b!==Y&&b.traverseVisible(function(X){X.isLight&&X.layers.test(I.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),G!==null&&G.updateLights(T.state.lightsArray),Te=this.localClippingEnabled,ae=J.init(this.clippingPlanes,Te),ae===!0&&J.setGlobalState(this.clippingPlanes,I),G!==null&&pe.render(T.state.shadowsArray,Y,I);const j=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const me=X.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){const _e=me[Ae];ds(_e,Y,I,X),j.add(_e)}else ds(me,Y,I,X),j.add(me)}),T=E.pop(),G!==null&&G.renderEnd(),j},this.compileAsync=function(b,I,Y=null){const j=this.compile(b,I,Y);return new Promise(X=>{function me(){if(j.forEach(function(Ae){const we=Be.get(Ae).currentProgram;(we===void 0||we.isReady())&&j.delete(Ae)}),j.size===0){X(b);return}setTimeout(me,10)}nt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let hs=null;function ya(b){hs&&hs(b)}function fs(){Fi.stop()}function ps(){Fi.start()}const Fi=new w_;Fi.setAnimationLoop(ya),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(b){hs=b,ie.setAnimationLoop(b),b===null?Fi.stop():Fi.start()},ie.addEventListener("sessionstart",fs),ie.addEventListener("sessionend",ps),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;G!==null&&G.renderStart(b,I);const Y=ie.enabled===!0&&ie.isPresenting===!0,j=P!==null&&(O===null||Y)&&P.begin(C,O);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(I),I=ie.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,I,O),T=Z.get(b,E.length),T.init(I),T.state.textureUnits=je.getTextureUnits(),E.push(T),ye.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?fe.setFromArrayCamera(I):ee.setFromProjectionMatrix(ye,pi,I.reversedDepth),Te=this.localClippingEnabled,ae=J.init(this.clippingPlanes,Te),A=xe.get(b,g.length),A.init(),g.push(A),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const Ae=C.xr.getDepthSensingMesh();Ae!==null&&Sa(Ae,I,-1/0,C.sortObjects)}Sa(b,I,0,C.sortObjects),A.finish(),G!==null&&G.updateLights(T.state.lightsArray),C.sortObjects===!0&&A.sort(Oe,wt),ot=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ot&&Re.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),ae===!0&&J.beginShadows();const X=T.state.shadowsArray;if(pe.render(X,b,I),ae===!0&&J.endShadows(),(j&&P.hasRenderPass())===!1){const Ae=A.opaque,_e=A.transmissive;if(T.setupLights(),I.isArrayCamera){const we=I.cameras;if(_e.length>0)for(let ze=0,Fe=we.length;ze<Fe;ze++){const lt=we[ze];kr(Ae,_e,b,lt)}ot&&Re.render(b);for(let ze=0,Fe=we.length;ze<Fe;ze++){const lt=we[ze];sr(A,b,lt,lt.viewport)}}else _e.length>0&&kr(Ae,_e,b,I),ot&&Re.render(b),sr(A,b,I)}O!==null&&z===0&&(je.updateMultisampleRenderTarget(O),je.updateRenderTargetMipmap(O)),j&&P.end(C),b.isScene===!0&&b.onAfterRender(C,b,I),ve.resetDefaultState(),B=-1,V=null,E.pop(),E.length>0?(T=E[E.length-1],je.setTextureUnits(T.state.textureUnits),ae===!0&&J.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,G!==null&&G.renderEnd()};function Sa(b,I,Y,j){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){const Ae=I.isArrayCamera?fe:ee;if(!b.frustumCulled||b.intersectsFrustum(Ae)){j&&Ue.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ye);const _e=ne.update(b),we=b.material;we.visible&&A.push(b,_e,we,Y,Ue.z,null,I)}}else if(b.isMesh||b.isLine||b.isPoints){const Ae=I.isArrayCamera?fe:ee;if(!b.frustumCulled||b.intersectsFrustum(Ae)){const _e=ne.update(b),we=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ue.copy(b.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ue.copy(_e.boundingSphere.center)),Ue.applyMatrix4(b.matrixWorld).applyMatrix4(ye)),Array.isArray(we)){const ze=_e.groups;for(let Fe=0,lt=ze.length;Fe<lt;Fe++){const De=ze[Fe],et=we[De.materialIndex];et&&et.visible&&A.push(b,_e,et,Y,Ue.z,De,I)}}else we.visible&&A.push(b,_e,we,Y,Ue.z,null,I)}}}const me=b.children;for(let Ae=0,_e=me.length;Ae<_e;Ae++)Sa(me[Ae],I,Y,j)}function sr(b,I,Y,j){const{opaque:X,transmissive:me,transparent:Ae}=b;T.setupLightsView(Y),ae===!0&&J.setGlobalState(C.clippingPlanes,Y),j&&he.viewport(te.copy(j)),X.length>0&&ar(X,I,Y),me.length>0&&ar(me,I,Y),Ae.length>0&&ar(Ae,I,Y),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function kr(b,I,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[j.id]===void 0){const De=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[j.id]=new Li(1,1,{generateMipmaps:!0,type:De?Ii:Hn,minFilter:la,samples:Math.max(4,_t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}const me=T.state.transmissionRenderTarget[j.id],Ae=j.viewport||te;me.setSize(Ae.z*C.transmissionResolutionScale,Ae.w*C.transmissionResolutionScale);const _e=C.getRenderTarget(),we=C.getActiveCubeFace(),ze=C.getActiveMipmapLevel();C.setRenderTarget(me),C.getClearColor(q),ue=C.getClearAlpha(),ue<1&&C.setClearColor(16777215,.5),C.clear(),ot&&Re.render(Y);const Fe=C.toneMapping;C.toneMapping=Zi;const lt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),T.setupLightsView(j),ae===!0&&J.setGlobalState(C.clippingPlanes,j),ar(b,Y,j),je.updateMultisampleRenderTarget(me),je.updateRenderTargetMipmap(me),nt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let et=0,Ct=I.length;et<Ct;et++){const St=I[et],{object:xt,geometry:Wt,material:Ce,group:nn}=St;if(Ce.side===Ri&&xt.layers.test(j.layers)){const ft=Ce.side;Ce.side=Dn,Ce.needsUpdate=!0,ms(xt,Y,j,Wt,Ce,nn),Ce.side=ft,Ce.needsUpdate=!0,De=!0}}De===!0&&(je.updateMultisampleRenderTarget(me),je.updateRenderTargetMipmap(me))}C.setRenderTarget(_e,we,ze),C.setClearColor(q,ue),lt!==void 0&&(j.viewport=lt),C.toneMapping=Fe}function ar(b,I,Y){const j=I.isScene===!0?I.overrideMaterial:null;for(let X=0,me=b.length;X<me;X++){const Ae=b[X],{object:_e,geometry:we,group:ze}=Ae;let Fe=Ae.material;Fe.allowOverride===!0&&j!==null&&(Fe=j),_e.layers.test(Y.layers)&&ms(_e,I,Y,we,Fe,ze)}}function ms(b,I,Y,j,X,me){G!==null&&X.isNodeMaterial&&G.setObject(b,X),b.onBeforeRender(C,I,Y,j,X,me),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(C,I,Y,j,b,me),X.transparent===!0&&X.side===Ri&&X.forceSinglePass===!1?(X.side=Dn,X.needsUpdate=!0,C.renderBufferDirect(Y,I,j,X,b,me),X.side=rs,X.needsUpdate=!0,C.renderBufferDirect(Y,I,j,X,b,me),X.side=Ri):C.renderBufferDirect(Y,I,j,X,b,me),b.onAfterRender(C,I,Y,j,X,me)}function gs(b){let I=0;for(const Y of b)Y.texture!==null&&I++;return I}function ki(b,I,Y){I.isScene!==!0&&(I=tt);const j=Be.get(b),X=T.state.lights,me=T.state.shadowsArray,Ae=X.state.version,_e=Q.getParameters(b,X.state,me,I,Y,T.state.lightProbeGridArray),we=Q.getProgramCacheKey(_e);let ze=j.programs;j.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,j.fog=I.fog;const Fe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;j.envMap=R.get(b.envMap||j.environment,Fe),j.envMapRotation=j.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,ze===void 0&&(b.addEventListener("dispose",Je),ze=new Map,j.programs=ze,j.programVariants=new Map);let lt=ze.get(we);if(lt!==void 0){if(j.currentProgram===lt&&j.lightsStateVersion===Ae)return Ea(b,_e),lt}else _e.uniforms=Q.getUniforms(b),G!==null&&b.isNodeMaterial&&G.build(b,Y,_e),b.onBeforeCompile(_e,C),lt=Q.acquireProgram(_e,we),ze.set(we,lt),j.uniforms=_e.uniforms;const De=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(De.clippingPlanes=J.uniform),Ea(b,_e),j.needsLights=Ho(b),j.lightsStateVersion=Ae,j.needsLights&&(De.ambientLightColor.value=X.state.ambient,De.sunLights.value=X.state.sun,De.sunLightShadows.value=X.state.sunShadow,De.directionalLights.value=X.state.directional,De.directionalLightShadows.value=X.state.directionalShadow,De.spotLights.value=X.state.spot,De.spotLightShadows.value=X.state.spotShadow,De.rectAreaLights.value=X.state.rectArea,De.ltc_1.value=X.state.rectAreaLTC1,De.ltc_2.value=X.state.rectAreaLTC2,De.pointLights.value=X.state.point,De.pointLightShadows.value=X.state.pointShadow,De.hemisphereLights.value=X.state.hemi,De.sunShadowMatrix.value=X.state.sunShadowMatrix,De.sunShadowCascade.value=X.state.sunShadowCascade,De.directionalShadowMatrix.value=X.state.directionalShadowMatrix,De.spotLightMatrix.value=X.state.spotLightMatrix,De.spotLightMap.value=X.state.spotLightMap,De.pointShadowMatrix.value=X.state.pointShadowMatrix),j.numLightProbeGrids=gs(T.state.lightProbeGridArray),j.currentProgram=lt,j.uniformsList=null,lt}function Oo(b,I,Y,j,X){const me=Be.get(b),Ae=me.currentProgram.id+","+j+","+X;let _e=me.programVariants.get(Ae);return _e===void 0?(_e=ki(b,I,Y),me.programVariants.set(Ae,_e)):(me.currentProgram=_e,me.uniformsList=null,me.outputColorSpace=j,me.toneMapping=X),_e}function Ma(b){if(b.uniformsList===null){const I=b.currentProgram.getUniforms();b.uniformsList=sc.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function Ea(b,I){const Y=Be.get(b);Y.outputColorSpace=I.outputColorSpace,Y.batching=I.batching,Y.batchingColor=I.batchingColor,Y.instancing=I.instancing,Y.instancingColor=I.instancingColor,Y.instancingMorph=I.instancingMorph,Y.skinning=I.skinning,Y.morphTargets=I.morphTargets,Y.morphNormals=I.morphNormals,Y.morphColors=I.morphColors,Y.morphTargetsCount=I.morphTargetsCount,Y.numClippingPlanes=I.numClippingPlanes,Y.numIntersection=I.numClipIntersection,Y.vertexAlphas=I.vertexAlphas,Y.vertexTangents=I.vertexTangents,Y.toneMapping=I.toneMapping}function Bo(b,I,Y,j,X){I.isScene!==!0&&(I=tt),je.resetTextureUnits();const me=I.fog,Ae=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?I.environment:null,_e=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ht.workingColorSpace,we=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,ze=R.get(j.envMap||Ae,we),Fe=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,lt=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),De=!!Y.morphAttributes.position,et=!!Y.morphAttributes.normal,Ct=!!Y.morphAttributes.color;let St=Zi;j.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(St=C.toneMapping);const xt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Wt=xt!==void 0?xt.length:0,Ce=Be.get(j),nn=T.state.lights;if(ae===!0&&(Te===!0||b!==V)){const bt=b===V&&j.id===B;J.setState(j,b,bt)}let ft=!1,_i=!1;j.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==nn.state.version||X.isBatchedMesh&&Ce.batching===!1||!X.isBatchedMesh&&Ce.batching===!0||X.isBatchedMesh&&Ce.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ce.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ce.instancing===!1||!X.isInstancedMesh&&Ce.instancing===!0||X.isSkinnedMesh&&Ce.skinning===!1||!X.isSkinnedMesh&&Ce.skinning===!0||X.isInstancedMesh&&Ce.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ce.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ce.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ce.instancingMorph===!1&&X.morphTexture!==null||Ce.envMap!==ze||j.fog===!0&&Ce.fog!==me||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==J.numPlanes||Ce.numIntersection!==J.numIntersection)||Ce.vertexAlphas!==Fe||Ce.vertexTangents!==lt||Ce.morphTargets!==De||Ce.morphNormals!==et||Ce.morphColors!==Ct||Ce.morphTargetsCount!==Wt||Ce.numLightProbeGrids!==gs(T.state.lightProbeGridArray)?ft=!0:(Ce.outputColorSpace!==_e||Ce.toneMapping!==St)&&(_i=!0):(ft=!0,Ce.__version=j.version);let Kt=Ce.currentProgram;(ft===!0||_i===!0)&&(Kt=_i===!0?Oo(j,I,X,_e,St):ki(j,I,X),G&&j.isNodeMaterial&&G.onUpdateProgram(j,Kt,Ce));let ni=!1,ii=!1,ri=!1;const ut=Kt.getUniforms(),jt=Ce.uniforms;if(he.useProgram(Kt.program)&&(ni=!0,ii=!0,ri=!0),j.id!==B&&(B=j.id,ii=!0),ni||V!==b){he.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ut.setValue(L,"projectionMatrix",b.projectionMatrix),ut.setValue(L,"viewMatrix",b.matrixWorldInverse);const He=ut.map.cameraPosition;He!==void 0&&He.setValue(L,Ye.setFromMatrixPosition(b.matrixWorld)),_t.logarithmicDepthBuffer&&ut.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ut.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),V!==b&&(V=b,ii=!0,ri=!0)}if(Ce.needsLights&&(nn.state.sunShadowMap.length>0&&ut.setValue(L,"sunShadowMap",nn.state.sunShadowMap,je),nn.state.directionalShadowMap.length>0&&ut.setValue(L,"directionalShadowMap",nn.state.directionalShadowMap,je),nn.state.spotShadowMap.length>0&&ut.setValue(L,"spotShadowMap",nn.state.spotShadowMap,je),nn.state.pointShadowMap.length>0&&ut.setValue(L,"pointShadowMap",nn.state.pointShadowMap,je)),X.isSkinnedMesh){ut.setOptional(L,X,"bindMatrix"),ut.setOptional(L,X,"bindMatrixInverse");const bt=X.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),ut.setValue(L,"boneTexture",bt.boneTexture,je))}X.isBatchedMesh&&(ut.setOptional(L,X,"batchingTexture"),ut.setValue(L,"batchingTexture",X._matricesTexture,je),ut.setOptional(L,X,"batchingIdTexture"),ut.setValue(L,"batchingIdTexture",X._indirectTexture,je),ut.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&ut.setValue(L,"batchingColorTexture",X._colorsTexture,je));const wn=Y.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&N.update(X,Y,Kt),(ii||Ce.receiveShadow!==X.receiveShadow)&&(Ce.receiveShadow=X.receiveShadow,ut.setValue(L,"receiveShadow",X.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&I.environment!==null&&(jt.envMapIntensity.value=I.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=QA()),ii){if(ut.setValue(L,"toneMappingExposure",C.toneMappingExposure),Ce.needsLights&&zo(jt,ri),me&&j.fog===!0&&de.refreshFogUniforms(jt,me),de.refreshMaterialUniforms(jt,j,Se,Pe,T.state.transmissionRenderTarget[b.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const bt=M;let He=0;for(const it of T.state.lightProbeGridArray)it.texture!==null&&(bt.textures[He]=it.texture,bt.min[He]=it.boundingBox.min,bt.max[He]=it.boundingBox.max,bt.resolution[He]=it.resolution,bt.intensity[He]=it.intensity,He++);for(const it in bt)bt[it].length=He;jt.probesSH.value=bt.textures,jt.probesMin.value=bt.min,jt.probesMax.value=bt.max,jt.probesResolution.value=bt.resolution,jt.probesIntensity.value=bt.intensity}sc.upload(L,Ma(Ce),jt,je)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(sc.upload(L,Ma(Ce),jt,je),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ut.setValue(L,"center",X.center),ut.setValue(L,"modelViewMatrix",X.modelViewMatrix),ut.setValue(L,"normalMatrix",X.normalMatrix),ut.setValue(L,"modelMatrix",X.matrixWorld),j.uniformsGroups!==void 0){const bt=j.uniformsGroups;for(let He=0,it=bt.length;He<it;He++){const rt=bt[He];Me.update(rt,Kt),Me.bind(rt,Kt)}}return Kt}function zo(b,I){b.ambientLightColor.needsUpdate=I,b.sunLights.needsUpdate=I,b.sunLightShadows.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function Ho(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(b,I,Y){const j=Be.get(b);j.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Be.get(b.texture).__webglTexture=I,Be.get(b.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Y,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,I){const Y=Be.get(b);Y.__webglFramebuffer=I,Y.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,Y=0){O=b,$=I,z=Y;let j=null,X=!1,me=!1;if(b){const _e=Be.get(b);if(_e.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(L.FRAMEBUFFER,_e.__webglFramebuffer),te.copy(b.viewport),se.copy(b.scissor),Le=b.scissorTest,he.viewport(te),he.scissor(se),he.setScissorTest(Le),B=-1;return}else if(_e.__webglFramebuffer===void 0)je.setupRenderTarget(b);else if(_e.__hasExternalTextures)je.rebindTextures(b,Be.get(b.texture).__webglTexture,Be.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Fe=b.depthTexture;if(_e.__boundDepthTexture!==Fe){if(Fe!==null&&Be.has(Fe)&&(b.width!==Fe.image.width||b.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(b)}}const we=b.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(me=!0);const ze=Be.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ze[I])?j=ze[I][Y]:j=ze[I],X=!0):b.samples>0&&je.useMultisampledRTT(b)===!1?j=Be.get(b).__webglMultisampledFramebuffer:Array.isArray(ze)?j=ze[Y]:j=ze,te.copy(b.viewport),se.copy(b.scissor),Le=b.scissorTest}else te.copy(Ge).multiplyScalar(Se).round(),se.copy(Ke).multiplyScalar(Se).round(),Le=Ze;if(Y!==0&&(j=k),he.bindFramebuffer(L.FRAMEBUFFER,j)&&he.drawBuffers(b,j),he.viewport(te),he.scissor(se),he.setScissorTest(Le),X){const _e=Be.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,_e.__webglTexture,Y)}else if(me){const _e=I;for(let we=0;we<b.textures.length;we++){const ze=Be.get(b.textures[we]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+we,ze.__webglTexture,Y,_e)}}else if(b!==null&&Y!==0){const _e=Be.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_e.__webglTexture,Y)}B=-1};function wa(b){const I=Be.get(b);return(I.__readFormat!==b.format||I.__readType!==b.type)&&(I.__readFormat=b.format,I.__readType=b.type,I.__formatReadable=_t.textureFormatReadable(b.format),I.__typeReadable=_t.textureTypeReadable(b.type)),I}this.readRenderTargetPixels=function(b,I,Y,j,X,me,Ae,_e=0){if(!(b&&b.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(we=we[Ae]),Array.isArray(we)&&(we=we[0]),we){const ze=he.getBoundFramebuffer(L.READ_FRAMEBUFFER);he.bindFramebuffer(L.READ_FRAMEBUFFER,we);try{const Fe=b.textures[_e],lt=Fe.format,De=Fe.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_e);const et=wa(Fe);if(et.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-j&&Y>=0&&Y<=b.height-X&&L.readPixels(I,Y,j,X,ce.convert(lt),ce.convert(De),me)}finally{he.bindFramebuffer(L.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(b,I,Y,j,X,me,Ae,_e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(we=we[Ae]),Array.isArray(we)&&(we=we[0]),we)if(I>=0&&I<=b.width-j&&Y>=0&&Y<=b.height-X){const ze=he.getBoundFramebuffer(L.READ_FRAMEBUFFER);he.bindFramebuffer(L.READ_FRAMEBUFFER,we);const Fe=b.textures[_e],lt=Fe.format,De=Fe.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_e);const et=wa(Fe);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ct=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ct),L.bufferData(L.PIXEL_PACK_BUFFER,me.byteLength,L.STREAM_READ),L.readPixels(I,Y,j,X,ce.convert(lt),ce.convert(De),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(L.READ_FRAMEBUFFER,ze);const St=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await LM(L,St,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ct),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,me),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ct),L.deleteSync(St),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,I=null,Y=0){const j=Math.pow(2,-Y),X=Math.floor(b.image.width*j),me=Math.floor(b.image.height*j),Ae=I!==null?I.x:0,_e=I!==null?I.y:0;je.setTexture2D(b,0),he.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,Ae,_e,X,me),he.unbindTexture()},this.copyTextureToTexture=function(b,I,Y=null,j=null,X=0,me=0){let Ae,_e,we,ze,Fe,lt,De,et,Ct;const St=b.isCompressedTexture?b.mipmaps[me]:b.image;if(Y!==null)Ae=Y.max.x-Y.min.x,_e=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,ze=Y.min.x,Fe=Y.min.y,lt=Y.isBox3?Y.min.z:0;else{const ut=Math.pow(2,-X);Ae=Math.floor(b.width*ut),_e=Math.floor(b.height*ut),b.isDataArrayTexture?we=St.depth:b.isData3DTexture?we=Math.floor(St.depth*ut):we=1,ze=0,Fe=0,lt=0}j!==null?(De=j.x,et=j.y,Ct=j.z):(De=0,et=0,Ct=0);const xt=ce.convert(I.format),Wt=ce.convert(I.type);let Ce;I.isData3DTexture?(je.setTexture3D(I,0),Ce=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(je.setTexture2DArray(I,0),Ce=L.TEXTURE_2D_ARRAY):(je.setTexture2D(I,0),Ce=L.TEXTURE_2D),he.activeTexture(L.TEXTURE0),he.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),he.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),he.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);const nn=he.getParameter(L.UNPACK_ROW_LENGTH),ft=he.getParameter(L.UNPACK_IMAGE_HEIGHT),_i=he.getParameter(L.UNPACK_SKIP_PIXELS),Kt=he.getParameter(L.UNPACK_SKIP_ROWS),ni=he.getParameter(L.UNPACK_SKIP_IMAGES);he.pixelStorei(L.UNPACK_ROW_LENGTH,St.width),he.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St.height),he.pixelStorei(L.UNPACK_SKIP_PIXELS,ze),he.pixelStorei(L.UNPACK_SKIP_ROWS,Fe),he.pixelStorei(L.UNPACK_SKIP_IMAGES,lt);const ii=b.isDataArrayTexture||b.isData3DTexture,ri=I.isDataArrayTexture||I.isData3DTexture;if(b.isDepthTexture){const ut=Be.get(b),jt=Be.get(I),wn=Be.get(ut.__renderTarget),bt=Be.get(jt.__renderTarget);he.bindFramebuffer(L.READ_FRAMEBUFFER,wn.__webglFramebuffer),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let He=0;He<we;He++)ii&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.get(b).__webglTexture,X,lt+He),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.get(I).__webglTexture,me,Ct+He)),L.blitFramebuffer(ze,Fe,ze+Ae,Fe+_e,De,et,De+Ae,et+_e,L.DEPTH_BUFFER_BIT,L.NEAREST);he.bindFramebuffer(L.READ_FRAMEBUFFER,null),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||Be.has(b)){const ut=Be.get(b),jt=Be.get(I);he.bindFramebuffer(L.READ_FRAMEBUFFER,D),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let wn=0;wn<we;wn++)ii?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.__webglTexture,X,lt+wn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ut.__webglTexture,X),ri?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,jt.__webglTexture,me,Ct+wn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,jt.__webglTexture,me),X!==0?L.blitFramebuffer(ze,Fe,ze+Ae,Fe+_e,De,et,De+Ae,et+_e,L.COLOR_BUFFER_BIT,L.NEAREST):ri?L.copyTexSubImage3D(Ce,me,De,et,Ct+wn,ze,Fe,Ae,_e):L.copyTexSubImage2D(Ce,me,De,et,ze,Fe,Ae,_e);he.bindFramebuffer(L.READ_FRAMEBUFFER,null),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ri?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Ce,me,De,et,Ct,Ae,_e,we,xt,Wt,St.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(Ce,me,De,et,Ct,St.width,St.height,we,xt,St.data):L.texSubImage3D(Ce,me,De,et,Ct,Ae,_e,we,xt,Wt,St):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,me,De,et,Ae,_e,xt,Wt,St.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,me,De,et,St.width,St.height,xt,St.data):L.texSubImage2D(L.TEXTURE_2D,me,De,et,Ae,_e,xt,Wt,St);he.pixelStorei(L.UNPACK_ROW_LENGTH,nn),he.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft),he.pixelStorei(L.UNPACK_SKIP_PIXELS,_i),he.pixelStorei(L.UNPACK_SKIP_ROWS,Kt),he.pixelStorei(L.UNPACK_SKIP_IMAGES,ni),me===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(Ce),he.unbindTexture()},this.initRenderTarget=function(b){Be.get(b).__webglFramebuffer===void 0&&je.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?je.setTextureCube(b,0):b.isData3DTexture?je.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?je.setTexture2DArray(b,0):je.setTexture2D(b,0),he.unbindTexture()},this.resetState=function(){$=0,z=0,O=null,he.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),n.unpackColorSpace=ht._getUnpackColorSpace()}}const rg={type:"change"},Sp={type:"start"},F_={type:"end"},Ul=new su,sg=new ji,t3=Math.cos(70*kM.DEG2RAD),Zt=new U,Tn=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},md=1e-6;class n3 extends nw{constructor(e,n=null){super(e,n),this.state=vt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Js.ROTATE,MIDDLE:Js.DOLLY,RIGHT:Js.PAN},this.touches={ONE:Ws.ROTATE,TWO:Ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Pr,this._lastTargetPosition=new U,this._quat=new Pr().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new U0,this._sphericalDelta=new U0,this._scale=1,this._panOffset=new U,this._rotateStart=new oe,this._rotateEnd=new oe,this._rotateDelta=new oe,this._panStart=new oe,this._panEnd=new oe,this._panDelta=new oe,this._dollyStart=new oe,this._dollyEnd=new oe,this._dollyDelta=new oe,this._dollyDirection=new U,this._mouse=new oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=r3.bind(this),this._onPointerDown=i3.bind(this),this._onPointerUp=s3.bind(this),this._onContextMenu=h3.bind(this),this._onMouseWheel=l3.bind(this),this._onKeyDown=c3.bind(this),this._onTouchStart=u3.bind(this),this._onTouchMove=d3.bind(this),this._onMouseDown=a3.bind(this),this._onMouseMove=o3.bind(this),this._interceptControlDown=f3.bind(this),this._interceptControlUp=p3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=vt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(rg),this.update(),this.state=vt.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;Zt.copy(n).sub(this.target),Zt.applyQuaternion(this._quat),this._spherical.setFromVector3(Zt),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Tn:i>Math.PI&&(i-=Tn),r<-Math.PI?r+=Tn:r>Math.PI&&(r-=Tn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Zt.setFromSpherical(this._spherical),Zt.applyQuaternion(this._quatInverse),n.copy(this.target).add(Zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Zt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ul.origin.copy(this.object.position),Ul.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ul.direction))<t3?this.object.lookAt(this.target):(sg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ul.intersectPlane(sg,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>md||8*(1-this._lastQuaternion.dot(this.object.quaternion))>md||this._lastTargetPosition.distanceToSquared(this.target)>md?(this.dispatchEvent(rg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Tn/60*this.autoRotateSpeed*e:Tn/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Zt.setFromMatrixColumn(n,0),Zt.multiplyScalar(-e),this._panOffset.add(Zt)}_panUp(e,n){this.screenSpacePanning===!0?Zt.setFromMatrixColumn(n,1):(Zt.setFromMatrixColumn(n,0),Zt.crossVectors(this.object.up,Zt)),Zt.multiplyScalar(e),this._panOffset.add(Zt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Zt.copy(r).sub(this.target);let s=Zt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new oe,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function i3(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function r3(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function s3(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(F_),this.state=vt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function a3(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=vt.DOLLY;break;case Js.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=vt.ROTATE}break;case Js.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(Sp)}function o3(t){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function l3(t){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(t.preventDefault(),this.dispatchEvent(Sp),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(F_))}function c3(t){this.enabled!==!1&&this._handleKeyDown(t)}function u3(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Ws.ROTATE:if(this.enableRotate===!1){this.state=vt.NONE;break}this._handleTouchStartRotate(t),this.state=vt.TOUCH_ROTATE;break;case Ws.PAN:if(this.enablePan===!1){this.state=vt.NONE;break}this._handleTouchStartPan(t),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case Ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=vt.TOUCH_DOLLY_PAN;break;case Ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(Sp)}function d3(t){switch(this._trackPointer(t),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=vt.NONE}}function h3(t){this.enabled!==!1&&t.preventDefault()}function f3(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function p3(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Wr=[{id:"enclosure",defaultName:"Two-Tier PETG Enclosure",subsystem:"Mechanics",spec:"Beveled 3D-printed clinical housing isolating the 12 V drive rail from the ESP32-S3 logic compartment.",explodeOffset:[0,-.85,0],camPos:[6.2,4.1,6.8],camTarget:[0,.3,0]},{id:"motor",defaultName:"NEMA 17 Stepper + Jaw Coupler",subsystem:"Actuation",spec:"1.7 A bipolar NEMA 17 driven by TMC2209 (1/16 µstep StealthChop) with elastomer-spider flexible coupler.",explodeOffset:[-1.2,.25,0],camPos:[-4.6,2.5,3.6],camTarget:[-2,.85,-.2]},{id:"drivetrain",defaultName:"T8 Lead Screw & 8 mm Guide Rods",subsystem:"Actuation",spec:"200 mm T8 trapezoidal screw (2 mm lead, 1600 steps/mm) with dual chrome 8 mm guide rods & SK8 end blocks.",explodeOffset:[0,.45,-.8],camPos:[.5,3.2,-4.6],camTarget:[.3,.75,-.25]},{id:"carriage",defaultName:"LM8UU Carriage + 5 kg Load Cell",subsystem:"Safety",spec:"Dual-bearing carriage carrying the aluminum strain-gauge load cell + HX711 for pressure-scaled occlusion detection.",explodeOffset:[-.25,1,0],camPos:[-1.8,2.9,3.8],camTarget:[-.3,1,0]},{id:"syringe",defaultName:"50 mL Graduated Syringe & V-Cradle",subsystem:"Fluidics",spec:"Transparent polycarbonate syringe (water-only test) with dual-ring plunger, Luer-lock IV line, and V-cradle clamp.",explodeOffset:[.45,1.35,.45],camPos:[4.2,2.6,4.2],camTarget:[1.15,1.1,.18]},{id:"tof",defaultName:"VL53L0X ToF Sensor Bridge",subsystem:"Sensors",spec:"Overhead I2C laser rangefinder scanning syringe outer diameter to suggest the calibrated inner-area profile.",explodeOffset:[.25,2,0],camPos:[3.2,3.4,3.6],camTarget:[1.05,1.65,.15]},{id:"display",defaultName:'2.4" ILI9341 TFT + Tactile Controls',subsystem:"HMI",spec:"240×320 SPI color touch UI, 4 physical buttons (Start/Pause/Bolus/Rate), piezo buzzer, and R/Y/G status LEDs.",explodeOffset:[0,.05,1.25],camPos:[-.6,2.1,4.8],camTarget:[-.5,.35,1.25]},{id:"endstops",defaultName:"Home & EOT Micro Limit Switches",subsystem:"Safety",spec:"Normally-closed hardware endstops wired to Core 1 interrupts for < 1 ms emergency motor halt.",explodeOffset:[0,.3,-1.15],camPos:[.4,2.6,-4.4],camTarget:[.3,.55,-.7]}],m3=[{label:"Overview",pos:[5.6,3.8,6.2],target:[.1,.55,.1]},{label:"Front UI",pos:[-.4,2,5.2],target:[-.4,.35,1.1]},{label:"Drive Train",pos:[-4.4,2.7,3.8],target:[-1.1,.85,-.2]},{label:"Syringe & ToF",pos:[4.2,2.8,4],target:[1.1,1.15,.15]}],gd="medflow_3d_part_names_v1";function g3(t,e,n){const i=new m_,r=-t/2,s=-e/2;return i.moveTo(r+n,s),i.lineTo(r+t-n,s),i.quadraticCurveTo(r+t,s,r+t,s+n),i.lineTo(r+t,s+e-n),i.quadraticCurveTo(r+t,s+e,r+t-n,s+e),i.lineTo(r+n,s+e),i.quadraticCurveTo(r,s+e,r,s+e-n),i.lineTo(r,s+n),i.quadraticCurveTo(r,s,r+n,s),i}function x3(){const t=document.createElement("canvas");t.width=512,t.height=128;const e=t.getContext("2d");if(e){e.clearRect(0,0,512,128),e.strokeStyle="rgba(226, 232, 240, 0.85)",e.fillStyle="rgba(226, 232, 240, 0.9)",e.font="bold 16px monospace";for(let i=0;i<=50;i+=2){const r=40+i/50*432,s=i%10===0;e.lineWidth=s?2.5:1.2,e.beginPath(),e.moveTo(r,38),e.lineTo(r,s?70:54),e.stroke(),s&&e.fillText(`${50-i}`,r-9,92)}}const n=new a_(t);return n.needsUpdate=!0,n}function ag(t,e,n,i,r){t.fillStyle=i?"#2a0610":"#020617",t.fillRect(0,0,320,210),t.strokeStyle=i?"#f43f5e":r?"#06b6d4":"#f59e0b",t.lineWidth=5,t.strokeRect(4,4,312,202),t.fillStyle=i?"#be123c":"#0f172a",t.fillRect(8,8,304,34),t.fillStyle="#f8fafc",t.font="bold 15px monospace";const s=i?"ALARM: OCCLUSION!":r?"MEDFLOW · RUNNING":"MEDFLOW · PAUSED";t.fillText(s,18,30),t.fillStyle=i?"#fda4af":"#22d3ee",t.font="bold 42px monospace",t.fillText(`${e.toFixed(1)}`,18,92),t.fillStyle="#94a3b8",t.font="bold 16px monospace",t.fillText("mL/hr",160,92),t.fillStyle="#e2e8f0",t.font="14px monospace",t.fillText(`INFUSED: ${n.toFixed(1)} / 50.0 mL`,18,128);const a=i?28.4:4.2+e/200*2.1;t.fillStyle=i?"#fb7185":"#34d399",t.fillText(`FORCE: ${a.toFixed(1)} N   BAT: 12.1 V`,18,152);const o=Math.min(1,n/50);t.fillStyle="#1e293b",t.fillRect(18,172,284,16),t.fillStyle=i?"#f43f5e":"#06b6d4",t.fillRect(18,172,Math.max(8,284*o),16)}function v3({theme:t="dark"}){const e=ke.useRef(null),[n,i]=ke.useState("carriage"),[r,s]=ke.useState(null),[a,o]=ke.useState(!0),[l,c]=ke.useState(!1),[h,p]=ke.useState(!0),[u,m]=ke.useState(!1),[x,S]=ke.useState(!1),[_,f]=ke.useState(35),[v,y]=ke.useState(null),[M,A]=ke.useState(""),[T,g]=ke.useState(()=>{try{const D=localStorage.getItem(gd);if(D)return JSON.parse(D)}catch{}return Object.fromEntries(Wr.map(D=>[D.id,D.defaultName]))}),E=ke.useRef({selectedId:n,isInfusing:a,isExploded:l,autoRotate:h,occlusion:u,flowRate:_,theme:t,refillTick:0,desiredCamPos:null,desiredTarget:null});ke.useEffect(()=>{E.current.selectedId=n,E.current.isInfusing=a,E.current.isExploded=l,E.current.autoRotate=h,E.current.occlusion=u,E.current.flowRate=_,E.current.theme=t},[n,a,l,h,u,_,t]),ke.useEffect(()=>{if(!u||x)return;const D=window.AudioContext||window.webkitAudioContext;if(!D)return;const H=new D;H.state==="suspended"&&H.resume().catch(()=>{});const $=()=>{const O=H.currentTime;[{freq:523.25,offset:0,dur:.14},{freq:659.25,offset:.18,dur:.14},{freq:783.99,offset:.36,dur:.18},{freq:783.99,offset:.72,dur:.14},{freq:1046.5,offset:.9,dur:.22}].forEach(({freq:V,offset:te,dur:se})=>{const Le=O+te,q=H.createOscillator(),ue=H.createOscillator(),ge=H.createGain();q.type="sine",q.frequency.setValueAtTime(V,Le),ue.type="triangle",ue.frequency.setValueAtTime(V*2,Le);const Pe=H.createGain();Pe.gain.setValueAtTime(.18,Le),ge.gain.setValueAtTime(1e-4,Le),ge.gain.linearRampToValueAtTime(.14,Le+.02),ge.gain.exponentialRampToValueAtTime(1e-4,Le+se),q.connect(ge),ue.connect(Pe),Pe.connect(ge),ge.connect(H.destination),q.start(Le),ue.start(Le),q.stop(Le+se+.02),ue.stop(Le+se+.02)})};$();const z=window.setInterval($,2200);return()=>{window.clearInterval(z),H.close().catch(()=>{})}},[u,x]);const P=(D,H)=>{p(!1),E.current.desiredCamPos=new U(...D),E.current.desiredTarget=new U(...H)},C=D=>{i(D.id),P(D.camPos,D.camTarget)},F=D=>{const H=M.trim();if(!H){y(null);return}const $={...T,[D]:H};g($);try{localStorage.setItem(gd,JSON.stringify($))}catch{}y(null)},G=()=>{const D=Object.fromEntries(Wr.map(H=>[H.id,H.defaultName]));g(D);try{localStorage.removeItem(gd)}catch{}};ke.useEffect(()=>{const D=e.current;if(!D)return;const H=D.clientWidth||680,$=D.clientHeight||440,z=new ZM;z.background=new Qe("#020617"),z.fog=new Uc("#020617",12,24);const O=new Zn(38,H/$,.1,100);O.position.set(5.6,3.8,6.2);const B=new e3({antialias:!0,powerPreference:"high-performance"});B.setSize(H,$),B.setPixelRatio(Math.min(window.devicePixelRatio,2)),B.shadowMap.enabled=!0,B.shadowMap.type=Lv,B.toneMapping=ep,B.toneMappingExposure=1.15,D.innerHTML="",D.appendChild(B.domElement);const V=new n3(O,B.domElement);V.enableDamping=!0,V.dampingFactor=.06,V.minDistance=3,V.maxDistance=13.5,V.maxPolarAngle=Math.PI/2+.12,V.target.set(.1,.55,.1);const te=()=>{E.current.desiredCamPos=null,E.current.desiredTarget=null};V.addEventListener("start",te),z.add(new qE("#e0f2fe","#0f172a",.9));const se=new ZE("#ffffff",1.65);se.position.set(6,10,7),se.castShadow=!0,se.shadow.mapSize.set(1024,1024),z.add(se);const Le=new L0("#22d3ee",2.8,18);Le.position.set(-5.5,4.5,-4.5),z.add(Le);const q=new L0("#38bdf8",1.5,16);q.position.set(5,2.5,5),z.add(q);const ue=new qt({color:"#060d1f",roughness:.85,metalness:.1}),ge=new We(new dp(10,48),ue);ge.rotation.x=-Math.PI/2,ge.position.y=-.82,ge.receiveShadow=!0,z.add(ge);const Pe=new tw(12,24,"#0ea5e9","#1e293b");Pe.position.y=-.81,z.add(Pe);const Se=new rn;z.add(Se);const Oe={},wt={},Ge={},Ke=[],Ze=(He,it,rt)=>{it.traverse(bn=>{bn.isMesh&&(bn.userData.partId=He,bn.castShadow=!0,bn.receiveShadow=!0,Ke.push(bn))}),Oe[He]=it,wt[He]=it.position.clone(),Ge[He]=rt,Se.add(it)},ee=new rn,fe=new qt({color:"#1e293b",roughness:.42,metalness:.25}),ae=new qt({color:"#0f172a",roughness:.55,metalness:.35}),Te=new qt({color:"#020617",roughness:.9}),ye=g3(5.9,2.6,.25),Ye=new pp(ye,{depth:.85,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:3});Ye.rotateX(Math.PI/2);const Ue=new We(Ye,fe);Ue.position.set(0,.18,0);const tt=new We(new Ft(5.5,.14,2.2),ae);tt.position.set(0,.28,0);for(const[He,it]of[[-2.5,-1],[2.5,-1],[-2.5,1],[2.5,1]]){const rt=new We(new Ut(.18,.2,.12,16),Te);rt.position.set(He,-.75,it),ee.add(rt)}for(let He=0;He<5;He++){const it=new We(new Ft(.04,.32,.14),Te);it.position.set(-3.04,-.25,-.6+He*.3),ee.add(it)}ee.add(Ue,tt),Ze("enclosure",ee,[fe,ae]);const ot=new rn,dt=new qt({color:"#111827",roughness:.45,metalness:.6}),L=new qt({color:"#94a3b8",roughness:.28,metalness:.85}),Ht=new qt({color:"#ef4444",roughness:.5}),nt=new We(new Ft(.76,.96,.96),dt);nt.position.set(-2.25,.84,-.25);const _t=new We(new Ft(.14,.98,.98),L);_t.position.set(-2.68,.84,-.25);const he=new We(new Ft(.14,.98,.98),L);he.position.set(-1.82,.84,-.25);const Tt=new rn;Tt.position.set(-1.52,.84,-.25);const Be=new We(new Ut(.2,.2,.18,24),L);Be.rotation.z=Math.PI/2,Be.position.x=-.14;const je=new We(new Ut(.205,.205,.1,24),Ht);je.rotation.z=Math.PI/2;const R=new We(new Ut(.2,.2,.18,24),L);R.rotation.z=Math.PI/2,R.position.x=.14,Tt.add(Be,je,R),ot.add(nt,_t,he,Tt),Ze("motor",ot,[dt,L]);const w=new rn,W=new qt({color:"#cbd5e1",roughness:.15,metalness:.95}),ne=new rn;ne.position.set(.45,.84,-.25);const Q=new We(new Ut(.085,.085,3.65,18),W);Q.rotation.z=Math.PI/2,ne.add(Q);for(let He=-16;He<=16;He+=2){const it=new We(new gp(.09,.014,6,14),L);it.rotation.y=Math.PI/2,it.position.x=He*.105,ne.add(it)}const de=new We(new Ut(.06,.06,3.65,16),W);de.rotation.z=Math.PI/2,de.position.set(.45,.56,-.62);const xe=new We(new Ut(.06,.06,3.65,16),W);xe.rotation.z=Math.PI/2,xe.position.set(.45,.56,.12);const Z=new We(new Ft(.24,.82,1.08),L);Z.position.set(2.32,.74,-.25),w.add(ne,de,xe,Z),Ze("drivetrain",w,[W,L]);const J=new rn,pe=new qt({color:"#0284c7",roughness:.32,metalness:.35}),Re=new qt({color:"#eab308",roughness:.3,metalness:.85}),N=new qt({color:"#e2e8f0",roughness:.25,metalness:.8}),K=new rn;K.position.set(-.9,.84,-.25);const re=new We(new Ft(.46,.82,1.12),pe),ce=new We(new Ut(.15,.15,.54,18),Re);ce.rotation.z=Math.PI/2;const ve=new We(new Ut(.11,.11,.52,16),L);ve.rotation.z=Math.PI/2,ve.position.set(0,-.28,-.37);const Me=new We(new Ut(.11,.11,.52,16),L);Me.rotation.z=Math.PI/2,Me.position.set(0,-.28,.37);const Ve=new We(new Ft(.18,.62,.38),N);Ve.position.set(.32,.22,.42);const ie=new We(new Ft(.2,.18,.24),new qt({color:"#f8fafc",roughness:.7}));ie.position.set(.32,.22,.42),K.add(re,ce,ve,Me,Ve,ie),J.add(K),Ze("carriage",J,[pe,Re,N]);const $e=new rn,Ie=new qt({color:"#0ea5e9",roughness:.4,metalness:.25}),Ee=new A0({color:"#f1f5f9",transparent:!0,opacity:.32,roughness:.08,metalness:.05,clearcoat:1}),Je=new qt({color:"#22d3ee",emissive:"#0891b2",emissiveIntensity:.35,transparent:!0,opacity:.78,roughness:.15}),It=new We(new Ft(1.75,.38,.84),Ie);It.position.set(1.08,.54,.18);const En=new We(new Ft(.16,.72,.92),ae);En.position.set(.08,.72,.18);const ds=new We(new Ut(.33,.33,2.05,32),Ee);ds.rotation.z=Math.PI/2,ds.position.set(1.08,1.08,.18);const hs=x3(),ya=new We(new Ut(.335,.335,1.95,32,1,!0),new rc({map:hs,transparent:!0,side:Ri}));ya.rotation.z=Math.PI/2,ya.position.set(1.08,1.08,.18);const fs=new We(new Ut(.44,.44,.08,28),Ee);fs.rotation.z=Math.PI/2,fs.position.set(.06,1.08,.18);const ps=new We(new Ut(.06,.11,.36,18),Ee);ps.rotation.z=Math.PI/2,ps.position.set(2.26,1.08,.18);const Fi=new c_([new U(2.42,1.08,.18),new U(2.85,1.02,.25),new U(3.15,.55,.52),new U(3.35,-.35,.65)]),Sa=new We(new xp(Fi,28,.042,12,!1),new A0({color:"#bae6fd",transparent:!0,opacity:.6,roughness:.15})),sr=new We(new Ut(.285,.285,1.65,28),Je);sr.rotation.z=Math.PI/2,sr.position.set(1.22,1.08,.18);const kr=new rn;kr.position.set(.35,1.08,.18);const ar=new We(new Ut(.295,.295,.09,24),Te);ar.rotation.z=Math.PI/2,ar.position.x=.05;const ms=new We(new Ut(.295,.295,.09,24),Te);ms.rotation.z=Math.PI/2,ms.position.x=-.07;const gs=new We(new Ut(.065,.065,1.08,14),N);gs.rotation.z=Math.PI/2,gs.position.x=-.62;const ki=new We(new Ut(.26,.26,.06,20),N);ki.rotation.z=Math.PI/2,ki.position.x=-1.16,kr.add(ar,ms,gs,ki),$e.add(It,En,ds,ya,fs,ps,Sa,sr,kr),Ze("syringe",$e,[Ie,Je]);const Oo=new rn,Ma=new qt({color:"#059669",roughness:.35,metalness:.35}),Ea=new We(new Ft(.42,.16,1.32),ae);Ea.position.set(1.08,1.78,.18);const Bo=new We(new Ft(.32,.06,.44),Ma);Bo.position.set(1.08,1.68,.18);const zo=new We(new Ft(.18,1.48,.18),ae);zo.position.set(1.08,1.04,-.45);const Ho=new We(new Ft(.18,1.48,.18),ae);Ho.position.set(1.08,1.04,.81);const wa=new rc({color:"#22d3ee",transparent:!0,opacity:.42,depthWrite:!1}),b=new We(new Ut(.02,.12,.34,18),wa);b.position.set(1.08,1.5,.18),Oo.add(Ea,Bo,zo,Ho,b),Ze("tof",Oo,[Ma]);const I=new rn,Y=new qt({color:"#0f172a",roughness:.35,metalness:.45}),j=document.createElement("canvas");j.width=320,j.height=210;const X=j.getContext("2d"),me=new a_(j);X&&ag(X,35,12.5,!1,!0),me.needsUpdate=!0;const Ae=new rn;Ae.position.set(-.45,.15,1.38),Ae.rotation.x=-.32;const _e=new We(new Ft(2.45,1.15,.14),Y),we=new We(new ko(1.62,1.02),new rc({map:me}));we.position.set(-.34,0,.08),["#10b981","#f59e0b","#0ea5e9","#64748b"].forEach((He,it)=>{const rt=new We(new Ut(.09,.1,.09,16),new qt({color:He,roughness:.35}));rt.rotation.x=Math.PI/2,rt.position.set(.76+it%2*.28,.12-Math.floor(it/2)*.32,.09),Ae.add(rt)});const Fe=new qt({color:"#10b981",emissive:"#10b981",emissiveIntensity:1.8}),lt=new We(new mp(.075,16,16),Fe);lt.position.set(.9,.42,.09),Ae.add(_e,we,lt),I.add(Ae),Ze("display",I,[Y]);const De=new rn,et=new qt({color:"#f43f5e",roughness:.4,metalness:.3}),Ct=new We(new Ft(.24,.24,.18),et);Ct.position.set(-1.3,.46,-.78);const St=new We(new Ft(.24,.24,.18),et);St.position.set(1.88,.46,-.78),De.add(Ct,St),Ze("endstops",De,[et]);const xt=new QE,Wt=new oe;let Ce={x:0,y:0};const nn=He=>{const it=B.domElement.getBoundingClientRect();Wt.x=(He.clientX-it.left)/it.width*2-1,Wt.y=-((He.clientY-it.top)/it.height)*2+1},ft=He=>{var bn,Or,xs;nn(He),xt.setFromCamera(Wt,O);const rt=(xs=(Or=(bn=xt.intersectObjects(Ke,!1)[0])==null?void 0:bn.object)==null?void 0:Or.userData)==null?void 0:xs.partId;s(rt??null),B.domElement.style.cursor=rt?"pointer":"grab"},_i=He=>{Ce={x:He.clientX,y:He.clientY}},Kt=He=>{var Or,xs,ba;if(Math.hypot(He.clientX-Ce.x,He.clientY-Ce.y)>6)return;nn(He),xt.setFromCamera(Wt,O);const bn=(ba=(xs=(Or=xt.intersectObjects(Ke,!1)[0])==null?void 0:Or.object)==null?void 0:xs.userData)==null?void 0:ba.partId;if(bn){const Ta=Wr.find(Un=>Un.id===bn);Ta&&C(Ta)}};B.domElement.addEventListener("pointermove",ft),B.domElement.addEventListener("pointerdown",_i),B.domElement.addEventListener("pointerup",Kt);let ni=.22,ii=0,ri=0,ut=0;const jt=new ew,wn=()=>{ut=requestAnimationFrame(wn);const He=Math.min(jt.getDelta(),.05),it=jt.getElapsedTime(),rt=E.current,bn=rt.theme==="light"?"#eef4fb":"#020617",Or=rt.theme==="light"?"#e2e8f0":"#060d1f";if(z.background.set(bn),z.fog instanceof Uc&&z.fog.color.set(bn),ue.color.set(Or),rt.refillTick!==ii&&(ni=.05,ii=rt.refillTick),rt.desiredCamPos&&rt.desiredTarget&&(O.position.lerp(rt.desiredCamPos,.07),V.target.lerp(rt.desiredTarget,.07),O.position.distanceTo(rt.desiredCamPos)<.05&&(rt.desiredCamPos=null,rt.desiredTarget=null)),V.autoRotate=rt.autoRotate,V.autoRotateSpeed=.9,V.update(),rt.isInfusing&&!rt.occlusion){const Un=.02+rt.flowRate/200*.24;ni=(ni+He*Un)%1;const yi=He*(1.5+rt.flowRate/200*9);Tt.rotation.x+=yi,ne.rotation.x+=yi}const ba=ni*1.18;K.position.x=-.9+ba,kr.position.x=.35+ba;const Ta=Math.max(.1,1-ni*.74);if(sr.scale.y=Ta,sr.position.x=2.04-1.65*Ta/2,rt.occlusion){const Un=Math.sin(it*12)>0;Fe.color.set("#f43f5e"),Fe.emissive.set("#f43f5e"),Fe.emissiveIntensity=Un?2.8:.25}else rt.isInfusing?(Fe.color.set("#10b981"),Fe.emissive.set("#10b981"),Fe.emissiveIntensity=1.6):(Fe.color.set("#f59e0b"),Fe.emissive.set("#f59e0b"),Fe.emissiveIntensity=1.3);ri+=He,X&&ri>.16&&(ri=0,ag(X,rt.flowRate,ni*50,rt.occlusion,rt.isInfusing),me.needsUpdate=!0),wa.opacity=.26+Math.sin(it*5.5)*.2;for(const Un of Wr){const yi=Oe[Un.id],Go=wt[Un.id];if(!yi||!Go)continue;const k_=Go.x+(rt.isExploded?Un.explodeOffset[0]:0),O_=Go.y+(rt.isExploded?Un.explodeOffset[1]:0),B_=Go.z+(rt.isExploded?Un.explodeOffset[2]:0);yi.position.x+=(k_-yi.position.x)*.1,yi.position.y+=(O_-yi.position.y)*.1,yi.position.z+=(B_-yi.position.z)*.1;const Tp=rt.selectedId===Un.id;for(const Ap of Ge[Un.id]??[])Ap.emissive=new Qe(Tp?"#0891b2":"#000000"),Ap.emissiveIntensity=Tp?.5+Math.sin(it*4)*.18:0}B.render(z,O)};wn();const bt=()=>{if(!D)return;const He=D.clientWidth||680,it=D.clientHeight||440;O.aspect=He/it,O.updateProjectionMatrix(),B.setSize(He,it)};return window.addEventListener("resize",bt),()=>{cancelAnimationFrame(ut),window.removeEventListener("resize",bt),V.removeEventListener("start",te),B.domElement.removeEventListener("pointermove",ft),B.domElement.removeEventListener("pointerdown",_i),B.domElement.removeEventListener("pointerup",Kt),V.dispose(),hs.dispose(),me.dispose(),B.dispose()}},[]);const k=Wr.find(D=>D.id===n)??Wr[0];return d.jsxs("div",{className:"animate-tab-in grid gap-6 lg:grid-cols-12",children:[d.jsxs("div",{className:"lg:col-span-7 flex flex-col rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60 overflow-hidden transition-colors",children:[d.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-transparent px-4 py-3",children:[d.jsxs("div",{className:"flex items-center gap-2",children:[d.jsx("span",{className:`inline-flex h-2 w-2 rounded-full ${u?"bg-rose-500 animate-ping":a?"bg-emerald-500 dark:bg-emerald-400 animate-pulse":"bg-amber-400"}`}),d.jsx("span",{className:"font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300",children:"Interactive 3D Pump Prototype"})]}),d.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[d.jsxs("button",{onClick:()=>{u&&m(!1),o(D=>!D)},className:"inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-700 hover:border-cyan-500/50 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:text-cyan-300 transition",children:[a&&!u?d.jsx(Av,{className:"h-3 w-3"}):d.jsx(Jf,{className:"h-3 w-3"}),a&&!u?"Pause":"Infuse"]}),d.jsxs("button",{onClick:()=>m(D=>!D),className:`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${u?"border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-200":"border-slate-300 bg-slate-100 text-slate-700 hover:border-rose-500/50 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:text-rose-300"}`,children:[d.jsx(Tv,{className:"h-3 w-3"}),u?"Clear Alarm":"Test Occlusion"]}),d.jsx("button",{onClick:()=>S(D=>!D),title:x?"Unmute alarm buzzer":"Mute alarm buzzer","aria-label":x?"Unmute alarm buzzer":"Mute alarm buzzer",className:`inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-mono text-[11px] transition ${x?"border-slate-300 bg-slate-100 text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-500":"border-slate-300 bg-slate-100 text-slate-700 hover:border-cyan-500/50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:text-cyan-300"}`,children:x?d.jsx(D1,{className:"h-3.5 w-3.5"}):d.jsx(L1,{className:"h-3.5 w-3.5"})}),d.jsxs("button",{onClick:()=>c(D=>!D),className:`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${l?"border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-200":"border-slate-300 bg-slate-100 text-slate-700 hover:border-cyan-500/50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"}`,children:[d.jsx(bv,{className:"h-3 w-3"}),l?"Assemble":"Explode"]}),d.jsxs("button",{onClick:()=>p(D=>!D),className:`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${h?"border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300":"border-slate-300 bg-slate-100 text-slate-700 hover:border-cyan-500/50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"}`,children:[d.jsx(N1,{className:"h-3 w-3"}),"Orbit"]})]})]}),d.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 dark:border-slate-800/80 dark:bg-slate-950/60 px-4 py-2 text-[11px]",children:[d.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[d.jsx(x1,{className:"h-3.5 w-3.5 text-slate-500"}),m3.map(D=>d.jsx("button",{onClick:()=>P(D.pos,D.target),className:"rounded-md border border-slate-300 bg-white px-2 py-0.5 font-mono text-slate-700 hover:border-cyan-500/50 hover:text-cyan-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition",children:D.label},D.label))]}),d.jsxs("div",{className:"flex items-center gap-2",children:[d.jsx("span",{className:"font-mono text-slate-500 dark:text-slate-400",children:"Rate:"}),d.jsx("input",{type:"range",min:5,max:200,step:5,value:_,onChange:D=>f(Number(D.target.value)),className:"w-24 accent-cyan-500 cursor-pointer"}),d.jsxs("span",{className:"w-16 font-mono font-semibold text-cyan-700 dark:text-cyan-300",children:[_," mL/hr"]})]})]}),d.jsxs("div",{className:"relative h-[380px] sm:h-[440px] w-full",children:[d.jsx("div",{ref:e,className:"h-full w-full"}),r&&d.jsxs("div",{className:"pointer-events-none absolute top-3 left-3 rounded-lg border border-cyan-500/40 bg-white/90 dark:bg-slate-950/85 px-3 py-1.5 font-mono text-xs text-cyan-800 dark:text-cyan-200 backdrop-blur shadow-sm",children:["Click to inspect: ",d.jsx("strong",{children:T[r]})]})]}),d.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/80 px-4 py-2.5 font-mono text-[11px] text-slate-500 dark:text-slate-400",children:[d.jsx("span",{children:"Click any 3D part to zoom & inspect · Drag to orbit · Scroll to zoom"}),d.jsx("button",{onClick:()=>{E.current.refillTick+=1},className:"text-cyan-700 dark:text-cyan-300 hover:underline font-semibold",children:"Refill Syringe ↺"})]})]}),d.jsxs("div",{className:"lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50 p-5 transition-colors",children:[d.jsxs("div",{children:[d.jsxs("div",{className:"flex items-center justify-between gap-2 mb-3",children:[d.jsxs("div",{children:[d.jsx("div",{className:"font-mono text-[11px] uppercase tracking-wider text-cyan-700 dark:text-cyan-400",children:"Assembly Components"}),d.jsx("h3",{className:"text-base font-bold text-slate-900 dark:text-white",children:"Click to Focus · Rename Parts"})]}),d.jsxs("button",{onClick:G,title:"Reset part names to defaults",className:"inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-600 hover:border-cyan-500/50 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400 dark:hover:text-cyan-300 transition",children:[d.jsx(Rv,{className:"h-3 w-3"}),"Reset Names"]})]}),d.jsx("div",{className:"space-y-2 max-h-[330px] overflow-y-auto pr-1",children:Wr.map(D=>{const H=n===D.id,$=v===D.id,z=T[D.id]??D.defaultName;return d.jsx("div",{onClick:()=>!$&&C(D),className:`rounded-xl border px-3.5 py-2.5 transition cursor-pointer ${H?"border-cyan-500/60 bg-cyan-500/10":"border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-slate-700"}`,children:d.jsx("div",{className:"flex items-center justify-between gap-2",children:$?d.jsxs("div",{className:"flex flex-1 items-center gap-1.5",onClick:O=>O.stopPropagation(),children:[d.jsx("input",{type:"text",value:M,onChange:O=>A(O.target.value),onKeyDown:O=>{O.key==="Enter"&&F(D.id),O.key==="Escape"&&y(null)},autoFocus:!0,className:"w-full rounded-md border border-cyan-500 bg-white dark:bg-slate-900 px-2 py-1 text-xs text-slate-900 dark:text-white focus:outline-none"}),d.jsx("button",{onClick:()=>F(D.id),className:"rounded-md bg-cyan-500 p-1 text-white dark:text-slate-950 hover:bg-cyan-400","aria-label":"Save part name",children:d.jsx(v1,{className:"h-3.5 w-3.5"})}),d.jsx("button",{onClick:()=>y(null),className:"rounded-md bg-slate-200 dark:bg-slate-800 p-1 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700","aria-label":"Cancel rename",children:d.jsx(Nv,{className:"h-3.5 w-3.5"})})]}):d.jsxs(d.Fragment,{children:[d.jsxs("div",{className:"min-w-0",children:[d.jsx("div",{className:"truncate text-xs font-semibold text-slate-900 dark:text-white",children:z}),d.jsx("div",{className:"font-mono text-[10px] text-cyan-700 dark:text-cyan-400",children:D.subsystem})]}),d.jsx("button",{onClick:O=>{O.stopPropagation(),y(D.id),A(z)},title:"Rename this part",className:"shrink-0 rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-500 hover:border-cyan-500/50 hover:text-cyan-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-cyan-300 transition",children:d.jsx(A1,{className:"h-3.5 w-3.5"})})]})})},D.id)})})]}),d.jsxs("div",{className:"mt-4 rounded-xl border border-cyan-500/30 bg-white dark:bg-slate-950/80 p-3.5",children:[d.jsxs("div",{className:"flex items-center justify-between",children:[d.jsx("span",{className:"font-mono text-[11px] uppercase tracking-wider text-cyan-700 dark:text-cyan-400",children:k.subsystem}),d.jsx("span",{className:"font-mono text-[10px] text-slate-500",children:"Camera Focused"})]}),d.jsx("div",{className:"mt-1 text-sm font-bold text-slate-900 dark:text-white",children:T[k.id]}),d.jsx("p",{className:"mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400",children:k.spec})]})]})]})}function Bn({children:t,direction:e="up",delay:n=0,className:i=""}){const r=ke.useRef(null),[s,a]=ke.useState(!1);ke.useEffect(()=>{const l=r.current;if(!l)return;const c=new IntersectionObserver(h=>{for(const p of h)a(p.isIntersecting)},{threshold:.08,rootMargin:"0px 0px -20px 0px"});return c.observe(l),()=>c.disconnect()},[]);const o=e==="left"?"translate-y-6 md:translate-y-0 md:-translate-x-8":e==="right"?"translate-y-6 md:translate-y-0 md:translate-x-8":"translate-y-7";return d.jsx("div",{ref:r,style:{transitionDelay:`${n}ms`},className:`transition-all duration-700 ease-out ${s?"opacity-100 translate-x-0 translate-y-0":`opacity-0 ${o}`} ${i}`,children:t})}const _3={firmware:{title:"PlatformIO & FreeRTOS (ESP32-S3)",subtitle:"Core 1 Real-Time Motion · Core 0 Wi-Fi/MQTT",color:"text-cyan-300 border-cyan-500/40 bg-cyan-500/10",items:["FastAccelStepper HW timer ISR (1600 steps/mm)","HX711 load-cell polling + dF/dt occlusion check","VL53L0X ToF syringe outer-diameter detection","ILI9341 TFT + XPT2046 touch + LittleFS audit logs"]},backend:{title:"Mosquitto + FastAPI + TimescaleDB",subtitle:"Docker Compose Telemetry & Patient APIs",color:"text-sky-300 border-sky-500/40 bg-sky-500/10",items:["Eclipse Mosquitto MQTT broker (TCP :1883 / WS :9001)","PostgreSQL 16 + TimescaleDB telemetry hypertable","Alembic schema migrations on container startup","REST + WebSocket endpoints for live ward telemetry & alerts"]},frontend:{title:"React + TypeScript + Tailwind Dashboard",subtitle:"Ward Fleet Overview & Infusion Sessions",color:"text-indigo-300 border-indigo-500/40 bg-indigo-500/10",items:["Basic / Advanced telemetry modes with live charts","Event Log with warning & critical alarm filters","Patient-linked Infusion Sessions & history search","Confirmed Emergency Stop + labeled synthetic demo mode"]}};function y3(){const[t,e]=ke.useState("firmware"),n=_3[t];return d.jsxs("div",{className:"animate-tab-in grid gap-6 lg:grid-cols-12",children:[d.jsxs("div",{className:"lg:col-span-6 rounded-2xl border border-slate-800 bg-slate-900/50 p-5",children:[d.jsxs("div",{className:"mb-3 flex items-center justify-between",children:[d.jsxs("div",{children:[d.jsx("div",{className:"font-mono text-[11px] uppercase tracking-wider text-cyan-400",children:"End-to-End Telemetry Pipeline"}),d.jsx("h3",{className:"text-base font-bold text-white",children:"Click a Layer to Inspect"})]}),d.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300",children:[d.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"}),"~1 Hz JSON Stream"]})]}),d.jsxs("svg",{viewBox:"0 0 380 260",className:"w-full h-auto",children:[d.jsx("defs",{children:d.jsxs("filter",{id:"swGlow",x:"-30%",y:"-30%",width:"160%",height:"160%",children:[d.jsx("feGaussianBlur",{stdDeviation:"2.5",result:"blur"}),d.jsxs("feMerge",{children:[d.jsx("feMergeNode",{in:"blur"}),d.jsx("feMergeNode",{in:"SourceGraphic"})]})]})}),d.jsx("line",{x1:"190",y1:"68",x2:"190",y2:"96",stroke:"#22d3ee",strokeWidth:"1.8",className:"animate-flow-line"}),d.jsxs("circle",{r:"2.6",fill:"#22d3ee",filter:"url(#swGlow)",children:[d.jsx("animate",{attributeName:"cx",values:"190;190",dur:"1.1s",repeatCount:"indefinite"}),d.jsx("animate",{attributeName:"cy",values:"68;96",dur:"1.1s",repeatCount:"indefinite"})]}),d.jsx("text",{x:"202",y:"86",fill:"#22d3ee",fontSize:"8",fontFamily:"monospace",children:"MQTT :1883"}),d.jsx("line",{x1:"190",y1:"156",x2:"190",y2:"184",stroke:"#818cf8",strokeWidth:"1.8",className:"animate-flow-line"}),d.jsxs("circle",{r:"2.6",fill:"#818cf8",filter:"url(#swGlow)",children:[d.jsx("animate",{attributeName:"cx",values:"190;190",dur:"1.1s",repeatCount:"indefinite"}),d.jsx("animate",{attributeName:"cy",values:"156;184",dur:"1.1s",repeatCount:"indefinite"})]}),d.jsx("text",{x:"202",y:"174",fill:"#a5b4fc",fontSize:"8",fontFamily:"monospace",children:"REST / WS :9001"}),d.jsxs("g",{onClick:()=>e("firmware"),className:"cursor-pointer",children:[d.jsx("rect",{x:"36",y:"14",width:"308",height:"54",rx:"12",fill:t==="firmware"?"#083344":"#0f172a",stroke:t==="firmware"?"#ffffff":"#06b6d4",strokeWidth:t==="firmware"?"2":"1.4"}),d.jsx("text",{x:"190",y:"37",textAnchor:"middle",fill:"#f8fafc",fontSize:"11",fontFamily:"monospace",fontWeight:"700",children:"1. Edge Firmware (PlatformIO · FreeRTOS)"}),d.jsx("text",{x:"190",y:"53",textAnchor:"middle",fill:"#67e8f9",fontSize:"8.5",fontFamily:"monospace",children:"ESP32-S3 · FastAccelStepper · HX711 · VL53L0X"})]}),d.jsxs("g",{onClick:()=>e("backend"),className:"cursor-pointer",children:[d.jsx("rect",{x:"36",y:"96",width:"308",height:"60",rx:"12",fill:t==="backend"?"#0c4a6e":"#0f172a",stroke:t==="backend"?"#ffffff":"#38bdf8",strokeWidth:t==="backend"?"2":"1.4"}),d.jsx("text",{x:"190",y:"121",textAnchor:"middle",fill:"#f8fafc",fontSize:"11",fontFamily:"monospace",fontWeight:"700",children:"2. Docker Backend (FastAPI + TimescaleDB)"}),d.jsx("text",{x:"190",y:"138",textAnchor:"middle",fill:"#7dd3fc",fontSize:"8.5",fontFamily:"monospace",children:"Mosquitto · PostgreSQL 16 · Alembic · WebSocket"})]}),d.jsxs("g",{onClick:()=>e("frontend"),className:"cursor-pointer",children:[d.jsx("rect",{x:"36",y:"184",width:"308",height:"58",rx:"12",fill:t==="frontend"?"#1e1b4b":"#0f172a",stroke:t==="frontend"?"#ffffff":"#818cf8",strokeWidth:t==="frontend"?"2":"1.4"}),d.jsx("text",{x:"190",y:"209",textAnchor:"middle",fill:"#f8fafc",fontSize:"11",fontFamily:"monospace",fontWeight:"700",children:"3. Web Dashboard (React + TypeScript)"}),d.jsx("text",{x:"190",y:"226",textAnchor:"middle",fill:"#c7d2fe",fontSize:"8.5",fontFamily:"monospace",children:"Basic/Advanced Views · Event Log · Sessions"})]})]})]}),d.jsx("div",{className:"lg:col-span-6 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col justify-between",children:d.jsxs("div",{children:[d.jsx("div",{className:"flex gap-2 mb-5",children:[["firmware","Firmware",Ev],["backend","Backend",wv],["frontend","Frontend",bv]].map(([i,r,s])=>d.jsxs("button",{onClick:()=>e(i),className:`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${t===i?"bg-cyan-500 text-slate-950 font-semibold":"border border-slate-700 bg-slate-950 text-slate-400 hover:text-white"}`,children:[d.jsx(s,{className:"h-3.5 w-3.5"}),r]},i))}),d.jsx("div",{className:`inline-block rounded-lg border px-2.5 py-1 font-mono text-xs ${n.color}`,children:n.subtitle}),d.jsx("h3",{className:"mt-3 text-xl font-bold text-white",children:n.title}),d.jsx("ul",{className:"mt-4 space-y-2.5 text-sm text-slate-300",children:n.items.map(i=>d.jsxs("li",{className:"flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-slate-950/60 px-3.5 py-2.5",children:[d.jsx("span",{className:"mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"}),d.jsx("span",{children:i})]},i))})]})})]})}const xd={IDLE:{id:"IDLE",group:"op",motor:"DISABLED",alarm:"NONE (Green Ready)",desc:"System booted and waiting for syringe insertion via VL53L0X ToF sensor.",next:[{label:"Syringe Detected (VL53L0X)",target:"SETUP"}]},SETUP:{id:"SETUP",group:"op",motor:"HOLDING",alarm:"NONE",desc:"Operator confirms detected syringe profile and sets target flow rate (mL/hr).",next:[{label:"Press START",target:"RUNNING"},{label:"Unplug VL53L0X",target:"SENSOR_FAULT"},{label:"Cancel",target:"IDLE"}]},RUNNING:{id:"RUNNING",group:"op",motor:"STEPPING (HW Timer ISR)",alarm:"NONE (Green Active)",desc:"Core 1 drives stepper at calculated f_step while monitoring HX711 force & battery ADC.",next:[{label:"Press PAUSE",target:"PAUSED"},{label:"Press BOLUS",target:"BOLUS"},{label:"Clamp Line (P > P_alarm)",target:"OCCLUSION"},{label:"Steps >= Full Travel",target:"SYRINGE_EMPTY"},{label:"Trigger EOT Switch",target:"END_OF_TRAVEL"},{label:"V_bat < 9.5 V",target:"LOW_BATTERY"}]},PAUSED:{id:"PAUSED",group:"op",motor:"STOPPED",alarm:"HOLD (Yellow)",desc:"Infusion temporarily paused by operator; occlusion and battery monitors stay active.",next:[{label:"Press RESUME",target:"RUNNING"},{label:"Cancel to IDLE",target:"IDLE"}]},BOLUS:{id:"BOLUS",group:"op",motor:"RAPID STEPPING",alarm:"BOLUS ACTIVE",desc:"Delivers a short rapid burst at elevated rate, then automatically returns to RUNNING.",next:[{label:"Bolus Complete",target:"RUNNING"},{label:"Clamp Line",target:"OCCLUSION"}]},OCCLUSION:{id:"OCCLUSION",group:"fault",motor:"EMERGENCY STOP",alarm:"CRITICAL (Buzzer + Red LED + Web Alert)",desc:"Force / Area exceeded P_alarm_threshold. Stepper halted immediately and logged to LittleFS.",next:[{label:"Acknowledge & Clear",target:"IDLE"}]},SYRINGE_EMPTY:{id:"SYRINGE_EMPTY",group:"fault",motor:"STOPPED",alarm:"WARNING / COMPLETE",desc:"Cumulative step count reached full-travel syringe volume.",next:[{label:"Acknowledge",target:"IDLE"}]},END_OF_TRAVEL:{id:"END_OF_TRAVEL",group:"fault",motor:"ISR HARD STOP (< 1 ms)",alarm:"CRITICAL (Buzzer + Red LED)",desc:"Hardware NC limit switch triggered; ISR halts motor independently of firmware state.",next:[{label:"Acknowledge",target:"IDLE"}]},LOW_BATTERY:{id:"LOW_BATTERY",group:"fault",motor:"SAFE_STOP",alarm:"CRITICAL (< 9.5 V)",desc:"Battery ADC dropped below safe operating threshold; motor halted cleanly.",next:[{label:"Recharge & Acknowledge",target:"IDLE"}]},SENSOR_FAULT:{id:"SENSOR_FAULT",group:"fault",motor:"SAFE_STOP",alarm:"CRITICAL (Buzzer + Red LED)",desc:"HX711 or VL53L0X failed to respond within timeout; infusion blocked.",next:[{label:"Restore Sensor & Reset",target:"IDLE"}]}},Fl={IDLE:{x:18,y:24,w:84},SETUP:{x:136,y:24,w:88},RUNNING:{x:258,y:24,w:102},PAUSED:{x:136,y:106,w:92},BOLUS:{x:266,y:106,w:90},OCCLUSION:{x:18,y:204,w:104},SYRINGE_EMPTY:{x:138,y:204,w:112},END_OF_TRAVEL:{x:264,y:204,w:112},LOW_BATTERY:{x:64,y:278,w:112},SENSOR_FAULT:{x:208,y:278,w:116}},S3=[["IDLE","SETUP"],["SETUP","RUNNING"],["RUNNING","PAUSED"],["PAUSED","RUNNING"],["RUNNING","BOLUS"],["BOLUS","RUNNING"],["RUNNING","OCCLUSION"],["RUNNING","SYRINGE_EMPTY"],["RUNNING","END_OF_TRAVEL"],["RUNNING","LOW_BATTERY"],["SETUP","SENSOR_FAULT"]];function M3(){const[t,e]=ke.useState("RUNNING"),n=xd[t];return d.jsxs("div",{className:"animate-tab-in grid gap-6 lg:grid-cols-12",children:[d.jsxs("div",{className:"lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/50 p-5",children:[d.jsxs("div",{className:"mb-3 flex flex-wrap items-center justify-between gap-2",children:[d.jsxs("div",{children:[d.jsx("div",{className:"font-mono text-[11px] uppercase tracking-wider text-cyan-400",children:"Interactive State Simulator"}),d.jsx("h3",{className:"text-base font-bold text-white",children:"Firmware State Transitions"})]}),d.jsxs("button",{onClick:()=>e("IDLE"),className:"inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300 transition",children:[d.jsx(Rv,{className:"h-3 w-3"}),"Reset to IDLE"]})]}),d.jsxs("svg",{viewBox:"0 0 390 335",className:"w-full h-auto",children:[d.jsx("defs",{children:d.jsxs("filter",{id:"smGlow",x:"-30%",y:"-30%",width:"160%",height:"160%",children:[d.jsx("feGaussianBlur",{stdDeviation:"2.5",result:"blur"}),d.jsxs("feMerge",{children:[d.jsx("feMergeNode",{in:"blur"}),d.jsx("feMergeNode",{in:"SourceGraphic"})]})]})}),S3.map(([i,r],s)=>{const a=Fl[i],o=Fl[r],l=a.x+a.w/2,c=a.y+18,h=o.x+o.w/2,p=o.y+18,u=t===i||t===r,x=xd[r].group==="fault"?"#fb7185":"#22d3ee";return d.jsxs("g",{opacity:u?.9:.18,className:"transition-opacity duration-300",children:[d.jsx("line",{x1:l,y1:c,x2:h,y2:p,stroke:x,strokeWidth:u?"1.6":"1",className:u?"animate-flow-line":""}),t===i&&d.jsxs("circle",{r:"2.5",fill:x,filter:"url(#smGlow)",children:[d.jsx("animate",{attributeName:"cx",values:`${l};${h}`,dur:"1.4s",repeatCount:"indefinite"}),d.jsx("animate",{attributeName:"cy",values:`${c};${p}`,dur:"1.4s",repeatCount:"indefinite"})]})]},s)}),d.jsx("rect",{x:"8",y:"178",width:"374",height:"148",rx:"12",fill:"rgba(244,63,94,0.03)",stroke:"rgba(244,63,94,0.2)",strokeDasharray:"4 4"}),d.jsx("text",{x:"20",y:"194",fill:"#fb7185",fontSize:"8",fontFamily:"monospace",fontWeight:"700",children:"FAULT & ALARM STATES (SAFE HALT)"}),Object.keys(Fl).map(i=>{const r=Fl[i],s=xd[i],a=t===i,o=s.group==="fault",l=a?"#ffffff":o?"#f43f5e":"#06b6d4",c=a?o?"#4c0519":"#083344":"#0f172a";return d.jsxs("g",{onClick:()=>e(i),className:"cursor-pointer transition-transform duration-200",children:[d.jsx("rect",{x:r.x,y:r.y,width:r.w,height:"36",rx:"9",fill:c,stroke:l,strokeWidth:a?"2":"1.2",filter:a?"url(#smGlow)":void 0}),d.jsx("text",{x:r.x+r.w/2,y:r.y+21,textAnchor:"middle",fill:a?"#ffffff":o?"#fda4af":"#a5f3fc",fontSize:"8.5",fontFamily:"monospace",fontWeight:"700",children:i})]},i)})]})]}),d.jsxs("div",{className:"lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col justify-between",children:[d.jsxs("div",{children:[d.jsxs("div",{className:"flex items-center justify-between",children:[d.jsxs("span",{className:`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs font-bold ${n.group==="fault"?"border-rose-500/40 bg-rose-500/15 text-rose-300":"border-cyan-500/40 bg-cyan-500/15 text-cyan-300"}`,children:[n.group==="fault"?d.jsx(Tv,{className:"h-3.5 w-3.5"}):d.jsx($l,{className:"h-3.5 w-3.5"}),n.id]}),d.jsx("span",{className:"font-mono text-[11px] text-slate-500",children:"Click any node"})]}),d.jsx("p",{className:"mt-4 text-sm leading-relaxed text-slate-300",children:n.desc}),d.jsxs("div",{className:"mt-5 space-y-2.5 rounded-xl border border-slate-800 bg-slate-950/70 p-4 font-mono text-xs",children:[d.jsxs("div",{className:"flex justify-between gap-2",children:[d.jsx("span",{className:"text-slate-500",children:"MOTOR:"}),d.jsx("span",{className:n.group==="fault"?"text-rose-300 font-semibold":"text-emerald-300 font-semibold",children:n.motor})]}),d.jsxs("div",{className:"flex justify-between gap-2",children:[d.jsx("span",{className:"text-slate-500",children:"ALARM:"}),d.jsx("span",{className:"text-slate-200 text-right",children:n.alarm})]})]})]}),d.jsxs("div",{className:"mt-6",children:[d.jsx("div",{className:"mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-400",children:"Trigger Transition"}),d.jsx("div",{className:"flex flex-wrap gap-2",children:n.next.map(i=>d.jsxs("button",{onClick:()=>e(i.target),className:"inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-500/50 hover:text-cyan-300 transition",children:[d.jsx(Jf,{className:"h-3 w-3 text-cyan-400"}),i.label," → ",d.jsx("span",{className:"font-mono text-cyan-300",children:i.target})]},i.label))})]})]})]})}const E3=["1. Flow Accuracy (±5% gravimetric)","2. Occlusion Alarm (P = F/A & dF/dt)","3. Alarm Outputs (TFT, Buzzer, LED, Remote)","4. Fail-Safe Behaviour (Endstops & WDT)","5. Syringe Detection (VL53L0X Auto-Profile)","6. Remote Monitoring (Ward & Mobile ~1 Hz)"],og="https://github.com/cepdnaclk/e22-3yp-MedFlow",vd=[{id:"top",label:"Overview"},{id:"platform",label:"Platform"},{id:"how-it-works",label:"How it works"},{id:"prototype",label:"Prototype"},{id:"team",label:"Team"}],w3=[{step:"01",title:"Mount & Auto-Detect",desc:"Place any 5–50 mL syringe in the V-cradle. The VL53L0X ToF laser measures outer diameter and suggests the calibrated profile."},{step:"02",title:"Configure & Infuse",desc:"Confirm the syringe profile and flow rate (5–200 mL/hr). Core 1 drives the NEMA 17 + TMC2209 at 1600 steps/mm via hardware timer ISRs."},{step:"03",title:"Continuous Safety Guard",desc:"The 5 kg load cell + HX711 monitors pressure (P = F/A) and dF/dt while NC endstops and task watchdogs protect offline."},{step:"04",title:"Live Ward Telemetry",desc:"Core 0 streams ~1 Hz JSON over MQTT to FastAPI + TimescaleDB, powering the nurse station and mobile dashboards."}];function b3(){const[t,e]=ke.useState("model3d"),[n,i]=ke.useState("top"),[r,s]=ke.useState(0),[a,o]=ke.useState(!1),[l,c]=ke.useState(!1),[h,p]=ke.useState("dark");return ke.useEffect(()=>{"scrollRestoration"in window.history&&(window.history.scrollRestoration="manual"),window.location.hash&&window.history.replaceState(null,"",window.location.pathname+window.location.search),window.scrollTo(0,0)},[]),ke.useEffect(()=>{const u=document.documentElement;h==="dark"?u.classList.add("dark"):u.classList.remove("dark")},[h]),ke.useEffect(()=>{const u=()=>{const x=document.documentElement.scrollHeight-window.innerHeight;s(x>0?Math.min(100,window.scrollY/x*100):0),o(window.scrollY>400);let S="top";for(const _ of vd){const f=document.getElementById(_.id);f&&window.scrollY>=f.offsetTop-160&&(S=_.id)}i(S)};return window.addEventListener("scroll",u,{passive:!0}),u(),()=>window.removeEventListener("scroll",u)},[]),d.jsxs("div",{className:"relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300",children:[d.jsx(Z1,{}),h==="dark"&&d.jsx(I1,{}),d.jsx("div",{className:"fixed top-0 left-0 right-0 z-[60] h-0.5 bg-slate-200 dark:bg-slate-900",children:d.jsx("div",{className:"h-full bg-gradient-to-r from-cyan-500 via-sky-400 to-emerald-400 transition-[width] duration-75",style:{width:`${r}%`}})}),d.jsxs("header",{className:"sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 dark:border-slate-800/80 dark:bg-slate-950/80 backdrop-blur-md",children:[d.jsxs("div",{className:"mx-auto flex max-w-[1360px] items-center justify-between px-4 py-3.5 sm:px-6",children:[d.jsx("a",{href:"#top",className:"group",children:d.jsx(Y1,{})}),d.jsx("nav",{className:"hidden items-center gap-7 text-sm md:flex",children:vd.map(u=>d.jsxs("a",{href:`#${u.id}`,className:`relative py-1 transition-colors ${n===u.id?"text-cyan-600 dark:text-cyan-300 font-semibold":"text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-300"}`,children:[u.label,n===u.id&&d.jsx("span",{className:"absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-cyan-500 dark:bg-cyan-400"})]},u.id))}),d.jsxs("div",{className:"flex items-center gap-2",children:[d.jsxs("button",{onClick:()=>p(u=>u==="dark"?"light":"dark"),"aria-label":"Toggle theme",title:h==="dark"?"Switch to light theme":"Switch to dark theme",className:"inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-cyan-500/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition",children:[h==="dark"?d.jsx(P1,{className:"h-3.5 w-3.5"}):d.jsx(T1,{className:"h-3.5 w-3.5"}),d.jsx("span",{className:"hidden sm:inline",children:h==="dark"?"Light":"Dark"})]}),d.jsxs("a",{href:og,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-cyan-600 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition",children:[d.jsx(M1,{className:"h-3.5 w-3.5"}),"GitHub"]}),d.jsx("button",{onClick:()=>c(u=>!u),"aria-label":"Toggle navigation menu",className:"inline-flex items-center justify-center rounded-lg border border-slate-300 bg-slate-100 p-1.5 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 md:hidden",children:l?d.jsx(Nv,{className:"h-5 w-5"}):d.jsx(b1,{className:"h-5 w-5"})})]})]}),l&&d.jsx("div",{className:"border-t border-slate-200 bg-white/95 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/95 md:hidden",children:d.jsx("div",{className:"grid grid-cols-2 gap-2",children:vd.map(u=>d.jsx("a",{href:`#${u.id}`,onClick:()=>c(!1),className:`rounded-lg px-3 py-2 text-sm transition ${n===u.id?"bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 font-medium":"text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"}`,children:u.label},u.id))})})]}),d.jsx("section",{id:"top",className:"relative z-10 overflow-hidden border-b border-slate-200 dark:border-slate-900 bg-grid-pattern",children:d.jsxs("div",{className:"relative mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:py-24",children:[d.jsxs("div",{className:"grid items-center gap-10 lg:grid-cols-12",children:[d.jsxs(Bn,{direction:"left",className:"lg:col-span-5 space-y-6",children:[d.jsxs("div",{className:"inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs font-medium text-cyan-700 dark:text-cyan-300",children:[d.jsx("span",{className:"h-2 w-2 rounded-full bg-cyan-500 animate-pulse"}),"SMART SYRINGE INFUSION SYSTEM · CO3060"]}),d.jsxs("h1",{className:"text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.08]",children:["Precision infusion.",d.jsx("br",{}),d.jsx("span",{className:"bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-500 bg-clip-text text-transparent",children:"Connected care."})]}),d.jsx("p",{className:"text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg max-w-xl",children:"A low-cost, dual-core ESP32-S3 syringe infusion pump prototype combining deterministic flow control, pressure-scaled occlusion protection, and live ward telemetry."}),d.jsxs("div",{className:"flex flex-wrap items-center gap-4 pt-1",children:[d.jsxs("a",{href:"#prototype",className:"animate-shimmer inline-flex items-center gap-2 rounded-xl bg-cyan-600 dark:bg-cyan-500 px-5 py-3 text-sm font-semibold text-white dark:text-slate-950 shadow-lg shadow-cyan-500/20 hover:bg-cyan-500 dark:hover:bg-cyan-400 hover:-translate-y-0.5 transition-all",children:["Explore the prototype",d.jsx(m1,{className:"h-4 w-4"})]}),d.jsxs("a",{href:"#how-it-works",className:"inline-flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-300 transition",children:[d.jsx(_1,{className:"h-5 w-5 text-cyan-500"}),"See how it works"]})]}),d.jsxs("div",{className:"grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800/80 pt-6",children:[d.jsxs("div",{children:[d.jsx("div",{className:"font-mono text-xl font-bold text-slate-900 dark:text-cyan-300",children:d.jsx(Iu,{end:1600})}),d.jsx("div",{className:"text-xs text-slate-500 dark:text-slate-400",children:"steps/mm drive"})]}),d.jsxs("div",{children:[d.jsxs("div",{className:"font-mono text-xl font-bold text-slate-900 dark:text-cyan-300",children:["5–",d.jsx(Iu,{end:200})]}),d.jsx("div",{className:"text-xs text-slate-500 dark:text-slate-400",children:"mL/hr flow range"})]}),d.jsxs("div",{children:[d.jsx("div",{className:"font-mono text-xl font-bold text-slate-900 dark:text-cyan-300",children:d.jsx(Iu,{end:22.5,decimals:1,suffix:"k"})}),d.jsx("div",{className:"text-xs text-slate-500 dark:text-slate-400",children:"LKR est. BOM"})]})]})]}),d.jsx(Bn,{direction:"right",delay:120,className:"lg:col-span-7",children:d.jsxs("div",{className:"animate-float group relative overflow-hidden rounded-3xl border border-cyan-400/35 bg-slate-900 shadow-[0_20px_70px_-15px_rgba(6,182,212,0.35)]",children:[d.jsx("img",{src:"/e22-3yp-MedFlow/images/medflow-hero.jpg",alt:"MedFlow Smart Syringe Infusion Pump with Remote Monitoring",className:"w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"}),d.jsx("div",{className:"pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/20"})]})})]}),d.jsx(Bn,{delay:180,children:d.jsxs("div",{className:"mt-12 flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/5 dark:bg-rose-950/20 px-4 py-3.5 text-xs sm:text-sm text-rose-700 dark:text-rose-200",children:[d.jsx(Cv,{className:"mt-0.5 h-4 w-4 shrink-0 text-rose-500 dark:text-rose-400"}),d.jsxs("span",{children:[d.jsx("strong",{children:"Educational Water-Only Prototype:"})," Built for CO3060 at the University of Peradeniya and tested exclusively with water. Not a certified medical device."]})]})}),d.jsx(Bn,{delay:220,children:d.jsx("div",{className:"mt-8",children:d.jsx(X1,{})})})]})}),d.jsxs("section",{id:"platform",className:"relative z-10 mx-auto max-w-[1360px] px-4 py-20 sm:px-6",children:[d.jsx(Bn,{children:d.jsxs("div",{className:"mb-12 max-w-2xl",children:[d.jsx("div",{className:"font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400",children:"Platform"}),d.jsx("h2",{className:"mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl",children:"One bedside unit. Full ward visibility."}),d.jsx("p",{className:"mt-3 text-slate-600 dark:text-slate-400",children:"MedFlow replaces opaque, expensive syringe pumps with an open, safety-isolated hardware unit connected to a real-time monitoring platform."})]})}),d.jsx("div",{className:"grid gap-5 sm:grid-cols-2 lg:grid-cols-4",children:[{icon:Mv,title:"Deterministic Actuation",desc:"NEMA 17 + TMC2209 (1/16 µstep) on a 2 mm-lead T8 screw driven by hardware timer ISRs."},{icon:C1,title:"Dual-Path Safety",desc:"Pressure-scaled occlusion (P = F/A & dF/dt), NC hardware endstops, local buzzer/LED, and WDT."},{icon:R1,title:"Edge-to-Cloud IoT",desc:"Non-blocking Core 0 streams MQTT telemetry to FastAPI + PostgreSQL 16 / TimescaleDB."},{icon:wv,title:"Nurse & Mobile UI",desc:"Basic/Advanced telemetry views, warning/critical Event Log, patient infusion history, and live ward alerts."}].map((u,m)=>d.jsx(Bn,{delay:m*70,children:d.jsxs("div",{className:"h-full rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/50 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10",children:[d.jsx("div",{className:"mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",children:d.jsx(u.icon,{className:"h-5 w-5"})}),d.jsx("h3",{className:"text-base font-semibold text-slate-900 dark:text-white",children:u.title}),d.jsx("p",{className:"mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400",children:u.desc})]})},u.title))}),d.jsx(Bn,{delay:140,children:d.jsx("div",{className:"mt-8 grid gap-4 md:grid-cols-3",children:U1.map(u=>d.jsxs("div",{className:"rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-slate-800 dark:bg-slate-900/40",children:[d.jsx("div",{className:"text-xs font-mono uppercase tracking-wider text-rose-500 dark:text-rose-400",children:"Challenge"}),d.jsx("div",{className:"mt-1 text-sm font-semibold text-slate-900 dark:text-white",children:u.problem}),d.jsx("div",{className:"mt-3 space-y-1.5",children:u.solutions.map(m=>d.jsxs("div",{className:"flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300",children:[d.jsx($l,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-500"}),d.jsx("span",{children:m})]},m))})]},u.problem))})})]}),d.jsx("section",{id:"how-it-works",className:"relative z-10 border-y border-slate-200 bg-slate-100/70 dark:border-slate-900 dark:bg-slate-900/30",children:d.jsxs("div",{className:"mx-auto max-w-[1360px] px-4 py-20 sm:px-6",children:[d.jsx(Bn,{children:d.jsxs("div",{className:"mb-12 max-w-2xl",children:[d.jsx("div",{className:"font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400",children:"How It Works"}),d.jsx("h2",{className:"mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl",children:"Four steps from syringe mount to live telemetry."})]})}),d.jsx("div",{className:"grid gap-5 sm:grid-cols-2 lg:grid-cols-4",children:w3.map((u,m)=>d.jsx(Bn,{delay:m*80,children:d.jsxs("div",{className:"h-full rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40",children:[d.jsx("div",{className:"font-mono text-xs font-bold text-cyan-600 dark:text-cyan-400",children:u.step}),d.jsx("h3",{className:"mt-2 text-base font-bold text-slate-900 dark:text-white",children:u.title}),d.jsx("p",{className:"mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400",children:u.desc})]})},u.step))})]})}),d.jsxs("section",{id:"prototype",className:"relative z-10 mx-auto max-w-[1360px] px-4 py-20 sm:px-6",children:[d.jsx(Bn,{children:d.jsxs("div",{className:"mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between",children:[d.jsxs("div",{className:"max-w-xl",children:[d.jsx("div",{className:"font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400",children:"Prototype"}),d.jsx("h2",{className:"mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl",children:"Interactive Engineering Explorer"}),d.jsx("p",{className:"mt-2 text-sm text-slate-600 dark:text-slate-400",children:"Inspect hardware pinouts, isolated power rails, firmware state transitions, software architecture, validation tests, and budget in one place."})]}),d.jsx("div",{className:"inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900",children:[["model3d","3D Prototype"],["pinout","ESP32-S3 Pinout"],["architecture","Architecture & Flow"],["infrastructure","Power & Infra"],["firmware","State Machine"],["platform","Software Stack"],["testing","Testing & Demo"],["roadmap","Timeline & Budget"]].map(([u,m])=>d.jsx("button",{onClick:()=>e(u),className:`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${t===u?"bg-cyan-600 dark:bg-cyan-500 text-white dark:text-slate-950 font-semibold shadow-sm":"text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,children:m},u))})]})}),d.jsxs("div",{className:`rounded-3xl border p-4 sm:p-6 shadow-xl transition-colors ${t==="model3d"?"border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100":"border-slate-800 bg-slate-950 text-slate-100"}`,children:[t==="model3d"&&d.jsx(v3,{theme:h}),t==="architecture"&&d.jsxs("div",{className:"animate-tab-in space-y-6",children:[d.jsx("div",{className:"grid gap-4 sm:grid-cols-2 lg:grid-cols-4",children:[{tier:"TIER 1 · EDGE UNITS",title:"Bedside Patient Units",border:"border-sky-500/30",accent:"text-sky-400",desc:"Smart Pump Node 1, Node 2, and scalable hospital beds with ESP32 + Dual Sensor Suite over local Wi-Fi."},{tier:"TIER 2A · HARDWARE",title:"Physical Subsystems",border:"border-emerald-500/30",accent:"text-emerald-400",desc:"VL53L0X + HX711 + XPT2046 Touch → 240 MHz Dual-Core ESP32 → NEMA 17 Stepper + ILI9341 LCD."},{tier:"TIER 2B · FIRMWARE",title:"Embedded Services",border:"border-violet-500/30",accent:"text-violet-400",desc:"LittleFS audit logs & calibration, Pump State Machine, Predictive Occlusion (dF/dt), Auto-Syringe Profiling, Async Web Server."},{tier:"TIER 3 · USER ACCESS",title:"Remote Monitoring",border:"border-amber-500/30",accent:"text-amber-400",desc:"Local Bedside Touch UI (XPT2046), Nurse Station Multicard Ward Overview, and Handheld Mobile Dashboard."}].map(u=>d.jsxs("div",{className:`rounded-xl border ${u.border} bg-slate-900/60 p-4`,children:[d.jsx("div",{className:`font-mono text-[11px] ${u.accent}`,children:u.tier}),d.jsx("h3",{className:"mt-1 text-sm font-bold text-white",children:u.title}),d.jsx("p",{className:"mt-1.5 text-xs leading-relaxed text-slate-400",children:u.desc})]},u.tier))}),d.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-900/40 p-4",children:[d.jsxs("div",{className:"mb-3 flex flex-wrap items-center justify-between gap-2",children:[d.jsx("h3",{className:"text-sm font-bold text-white",children:"Data & Control Flow Pipelines"}),d.jsxs("div",{className:"flex items-center gap-3 font-mono text-[11px]",children:[d.jsx("span",{className:"text-cyan-300",children:"──▶ Data Stream"}),d.jsx("span",{className:"text-amber-300",children:"╌╌▶ Control Signals"})]})]}),d.jsx("div",{className:"space-y-2.5",children:F1.map((u,m)=>d.jsx("div",{className:"grid grid-cols-1 gap-2 sm:grid-cols-4",children:u.steps.map(x=>d.jsxs("div",{className:"flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs",children:[d.jsx("span",{className:"font-medium text-slate-200",children:x.title}),x.link&&d.jsxs("span",{className:"ml-2 shrink-0 rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300",children:[x.link," →"]})]},x.title))},m))})]}),d.jsx("div",{className:"grid gap-4 md:grid-cols-3",children:k1.map(u=>d.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-900/50 p-4",children:[d.jsx("div",{className:"font-mono text-xs uppercase tracking-wider text-cyan-400",children:u.pillar}),d.jsx("ul",{className:"mt-3 space-y-2 text-xs text-slate-300",children:u.points.map(m=>d.jsxs("li",{className:"flex items-start gap-2",children:[d.jsx($l,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400"}),d.jsx("span",{children:m})]},m))})]},u.pillar))})]},"architecture"),t==="pinout"&&d.jsx(j1,{}),t==="infrastructure"&&d.jsx($1,{}),t==="firmware"&&d.jsx(M3,{}),t==="platform"&&d.jsx(y3,{}),t==="testing"&&d.jsxs("div",{className:"animate-tab-in space-y-6",children:[d.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-900/40 p-4",children:[d.jsx("div",{className:"mb-2.5 font-mono text-[11px] uppercase tracking-wider text-cyan-400",children:"Testing & Success Criteria"}),d.jsx("div",{className:"flex flex-wrap gap-2",children:E3.map(u=>d.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-200",children:[d.jsx($l,{className:"h-3.5 w-3.5 text-cyan-400"}),u]},u))})]}),d.jsx("div",{className:"grid gap-3 sm:grid-cols-2 lg:grid-cols-3",children:z1.map(u=>d.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-900/60 p-4",children:[d.jsxs("div",{className:"flex items-center gap-2",children:[d.jsx("span",{className:"flex h-6 w-6 items-center justify-center rounded-md bg-cyan-500/15 font-mono text-xs font-bold text-cyan-300",children:u.step}),d.jsx("h3",{className:"text-sm font-semibold text-white",children:u.title})]}),d.jsx("p",{className:"mt-2 text-xs text-slate-400",children:u.desc})]},u.step))}),d.jsx("div",{className:"overflow-hidden rounded-xl border border-slate-800 bg-slate-900/40",children:d.jsx("div",{className:"overflow-x-auto",children:d.jsxs("table",{className:"w-full text-left text-xs sm:text-sm",children:[d.jsx("thead",{className:"border-b border-slate-800 bg-slate-900/80 font-mono text-xs uppercase text-slate-400",children:d.jsxs("tr",{children:[d.jsx("th",{className:"px-4 py-3",children:"Fault Test"}),d.jsx("th",{className:"px-4 py-3",children:"Action"}),d.jsx("th",{className:"px-4 py-3",children:"Expected Outcome"}),d.jsx("th",{className:"px-4 py-3",children:"Class"})]})}),d.jsx("tbody",{className:"divide-y divide-slate-800/70",children:H1.map(u=>d.jsxs("tr",{className:"hover:bg-slate-900/60",children:[d.jsx("td",{className:"px-4 py-3 font-medium text-white",children:u.test}),d.jsx("td",{className:"px-4 py-3 text-slate-400",children:u.action}),d.jsx("td",{className:"px-4 py-3 text-slate-300",children:u.expected}),d.jsx("td",{className:"px-4 py-3",children:d.jsx("span",{className:"rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-300",children:u.status})})]},u.test))})]})})})]},"testing"),t==="roadmap"&&d.jsxs("div",{className:"animate-tab-in grid gap-6 lg:grid-cols-12",children:[d.jsxs("div",{className:"lg:col-span-7 space-y-3 rounded-xl border border-slate-800 bg-slate-900/50 p-5",children:[d.jsxs("div",{className:"flex items-center justify-between mb-2",children:[d.jsx("h3",{className:"text-sm font-bold text-white",children:"18-Week Development Plan"}),d.jsx("span",{className:"font-mono text-[11px] text-cyan-400",children:"6 Phases"})]}),B1.map(u=>{const m=(u.start-1)/18*100,x=u.span/18*100;return d.jsxs("div",{className:"space-y-1",children:[d.jsxs("div",{className:"flex justify-between text-xs",children:[d.jsx("span",{className:"font-medium text-slate-200",children:u.phase}),d.jsx("span",{className:"font-mono text-[11px] text-cyan-400",children:u.weeks})]}),d.jsx("div",{className:"relative h-6 w-full rounded-md bg-slate-950 border border-slate-800 overflow-hidden",children:d.jsx("div",{className:`animate-shimmer absolute top-0.5 bottom-0.5 rounded ${u.color} opacity-85 flex items-center px-2 text-[10px] font-medium text-white truncate`,style:{left:`${m}%`,width:`${x}%`},title:u.desc,children:u.desc})})]},u.phase)})]}),d.jsxs("div",{className:"lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/50 p-5",children:[d.jsxs("div",{children:[d.jsxs("div",{className:"flex items-center justify-between mb-3",children:[d.jsx("h3",{className:"text-sm font-bold text-white",children:"Bill of Materials"}),d.jsxs("span",{className:"rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-300",children:["Est. ",Hm.toLocaleString()," LKR"]})]}),d.jsx("div",{className:"max-h-72 overflow-y-auto divide-y divide-slate-800/70 pr-1 text-xs",children:G1.map(u=>d.jsxs("div",{className:"flex items-center justify-between py-2",children:[d.jsx("span",{className:"text-slate-300",children:u.item}),d.jsxs("span",{className:"font-mono text-cyan-300",children:[u.cost.toLocaleString()," LKR"]})]},u.id))})]}),d.jsxs("div",{className:"mt-3 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono",children:[d.jsx("span",{className:"text-slate-400",children:"TOTAL ESTIMATE (ALL PARTS)"}),d.jsxs("span",{className:"text-cyan-300 font-bold",children:[Hm.toLocaleString()," LKR"]})]})]})]},"roadmap")]})]}),d.jsx("section",{id:"team",className:"relative z-10 border-t border-slate-200 bg-slate-100/70 dark:border-slate-900 dark:bg-slate-900/30",children:d.jsxs("div",{className:"mx-auto max-w-[1360px] px-4 py-20 sm:px-6",children:[d.jsx(Bn,{children:d.jsxs("div",{className:"mb-10 max-w-2xl",children:[d.jsx("div",{className:"font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400",children:"Team"}),d.jsx("h2",{className:"mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl",children:"Contributors & Supervision"})]})}),d.jsx("div",{className:"grid gap-6 sm:grid-cols-2 lg:grid-cols-4",children:V1.map((u,m)=>d.jsx(Bn,{delay:m*70,children:d.jsxs("div",{className:"group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10",children:[d.jsx("div",{className:"aspect-square w-full overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900",children:d.jsx("img",{src:`/e22-3yp-MedFlow/${u.photo}`,alt:u.name,className:`h-full w-full object-cover ${u.photoPos} transition-transform duration-500 group-hover:scale-105`})}),d.jsxs("div",{className:"p-5",children:[d.jsx("h3",{className:"text-lg font-semibold text-slate-900 dark:text-white",children:u.name}),d.jsxs("div",{className:"mt-4 flex items-center gap-2.5",children:[d.jsx("a",{href:`mailto:${u.email}`,title:u.email,"aria-label":`Email ${u.name}`,className:"inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5",children:d.jsx(Bm,{className:"h-4 w-4"})}),d.jsx("a",{href:u.portfolio,target:"_blank",rel:"noreferrer",title:"CN ePortfolio","aria-label":`${u.name} CN ePortfolio`,className:"inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5",children:d.jsx(km,{className:"h-4 w-4"})}),d.jsx("a",{href:u.github,target:"_blank",rel:"noreferrer",title:"GitHub Profile","aria-label":`${u.name} GitHub Profile`,className:"inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5",children:d.jsx(E1,{className:"h-4 w-4"})}),d.jsx("a",{href:u.linkedin,target:"_blank",rel:"noreferrer",title:"LinkedIn Profile","aria-label":`${u.name} LinkedIn Profile`,className:"inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5",children:d.jsx(Om,{className:"h-4 w-4"})})]})]})]})},u.eNumber))}),d.jsx(Bn,{delay:140,children:d.jsxs("div",{className:"group mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 transition-all duration-300 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10 flex flex-col sm:flex-row sm:items-center",children:[d.jsx("div",{className:"aspect-square w-full sm:h-52 sm:w-52 shrink-0 overflow-hidden border-b sm:border-b-0 sm:border-r border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900",children:d.jsx("img",{src:`/e22-3yp-MedFlow/${Fn.photo}`,alt:Fn.name,className:"h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"})}),d.jsxs("div",{className:"p-6",children:[d.jsx("div",{className:"font-mono text-xs uppercase tracking-wider text-cyan-600 dark:text-cyan-400",children:Fn.role}),d.jsx("div",{className:"mt-1 text-2xl font-semibold text-slate-900 dark:text-white",children:Fn.name}),d.jsxs("div",{className:"mt-4 flex items-center gap-2.5",children:[d.jsx("a",{href:`mailto:${Fn.email}`,title:Fn.email,"aria-label":`Email ${Fn.name}`,className:"inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5",children:d.jsx(Bm,{className:"h-4 w-4"})}),d.jsx("a",{href:Fn.portfolio,target:"_blank",rel:"noreferrer",title:"CN ePortfolio","aria-label":`${Fn.name} CN ePortfolio`,className:"inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5",children:d.jsx(km,{className:"h-4 w-4"})}),d.jsx("a",{href:Fn.profile,target:"_blank",rel:"noreferrer",title:"Department Staff Profile","aria-label":`${Fn.name} Department Staff Profile`,className:"inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5",children:d.jsx(w1,{className:"h-4 w-4"})}),d.jsx("a",{href:Fn.linkedin,target:"_blank",rel:"noreferrer",title:"LinkedIn Profile","aria-label":`${Fn.name} LinkedIn Profile`,className:"inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5",children:d.jsx(Om,{className:"h-4 w-4"})})]})]})]})})]})}),d.jsx("footer",{id:"contact",className:"relative z-10 border-t border-slate-200 bg-white dark:border-slate-900 dark:bg-slate-950 py-12 text-xs text-slate-500",children:d.jsx("div",{className:"mx-auto max-w-[1360px] px-4 sm:px-6",children:d.jsxs("div",{className:"flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center",children:[d.jsxs("div",{children:[d.jsx("div",{className:"text-sm font-bold text-slate-900 dark:text-slate-200",children:"MedFlow · CO3060 (2026)"}),d.jsx("p",{className:"mt-1 text-slate-500 dark:text-slate-400",children:"Department of Computer Engineering, University of Peradeniya, Sri Lanka"})]}),d.jsxs("div",{className:"flex flex-wrap items-center gap-5",children:[d.jsxs("a",{href:og,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1 hover:text-cyan-600 dark:hover:text-cyan-300 transition",children:[d.jsx(Ev,{className:"h-3.5 w-3.5"})," GitHub Repository ",d.jsx(y1,{className:"h-3 w-3 opacity-60"})]}),d.jsx("a",{href:"http://www.ce.pdn.ac.lk/",target:"_blank",rel:"noreferrer",className:"hover:text-cyan-600 dark:hover:text-cyan-300 transition",children:"Dept. of Computer Engineering"}),d.jsx("a",{href:"https://eng.pdn.ac.lk/",target:"_blank",rel:"noreferrer",className:"hover:text-cyan-600 dark:hover:text-cyan-300 transition",children:"University of Peradeniya"})]})]})})}),d.jsx("button",{onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),"aria-label":"Scroll to top",className:`fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/40 bg-white/90 dark:bg-slate-900/90 text-cyan-600 dark:text-cyan-300 shadow-lg backdrop-blur transition-all duration-300 hover:bg-cyan-500 hover:text-white dark:hover:text-slate-950 ${a?"opacity-100 translate-y-0":"opacity-0 translate-y-4 pointer-events-none"}`,children:d.jsx(g1,{className:"h-5 w-5"})})]})}yv(document.getElementById("root")).render(d.jsx(ke.StrictMode,{children:d.jsx(b3,{})}));
