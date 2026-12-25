const lu=(function(){const n=typeof document<"u"&&document.createElement("link").relList;return n&&n.supports&&n.supports("modulepreload")?"modulepreload":"preload"})(),hu=function(n,e){return new URL(n,e).href},dl={},cu=function(n,e,t){let i=Promise.resolve();if(e&&e.length>0){let r=function(h){return Promise.all(h.map(c=>Promise.resolve(c).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");i=r(e.map(h=>{if(h=hu(h,t),h in dl)return;dl[h]=!0;const c=h.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(t)for(let p=a.length-1;p>=0;p--){const m=a[p];if(m.href===h&&(!c||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const d=document.createElement("link");if(d.rel=c?"stylesheet":lu,c||(d.as="script"),d.crossOrigin="",d.href=h,l&&d.setAttribute("nonce",l),document.head.appendChild(d),c)return new Promise((p,m)=>{d.addEventListener("load",p),d.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return i.then(r=>{for(const a of r||[])a.status==="rejected"&&s(a.reason);return n().catch(s)})},Kn="187",uu=0,pl=1,du=2,jr=1,pu=2,fr=3,Gi=0,Kt=1,si=2,Ds=0,mr=1,fl=2,ml=3,Zn=4,fu=5,Ns=100,mu=101,gu=102,vu=103,_u=104,xu=200,Mu=201,yu=202,Su=203,gl=204,vl=205,wu=206,bu=207,Tu=208,Eu=209,Au=210,Ru=211,Cu=212,Pu=213,Lu=214,Jn=0,Qn=1,$n=2,gr=3,ea=4,ta=5,ia=6,sa=7,_l=0,Iu=1,Du=2,Li=0,xl=1,Ml=2,yl=3,Sl=4,wl=5,bl=6,Tl=7,El="attached",Nu="detached",Al=300,Us=301,vr=302,ra=303,na=304,Ms=1e3,kt=1001,qr=1002,vt=1003,Rl=1004,_r=1005,$e=1006,Xr=1007,di=1008,Zt=1009,Cl=1010,Pl=1011,xr=1012,aa=1013,Ii=1014,pi=1015,Wt=1016,oa=1017,la=1018,Fs=1020,Ll=35902,Il=35899,Dl=1021,Nl=1022,Jt=1023,ss=1026,rs=1027,ha=1028,ca=1029,ys=1030,ua=1031,da=1033,Yr=33776,Kr=33777,Zr=33778,Jr=33779,pa=35840,fa=35841,ma=35842,ga=35843,va=36196,_a=37492,xa=37496,Ma=37488,ya=37489,Qr=37490,Sa=37491,wa=37808,ba=37809,Ta=37810,Ea=37811,Aa=37812,Ra=37813,Ca=37814,Pa=37815,La=37816,Ia=37817,Da=37818,Na=37819,Ua=37820,Fa=37821,Oa=36492,za=36494,ka=36495,Ba=36283,Ga=36284,$r=36285,Va=36286,Mr=2300,yr=2301,Ha=2302,Ul=2303,Fl=2400,Ol=2401,zl=2402,Uu=2500,Fu=0,kl=1,Wa=2,Ou=3200,ja=0,zu=1,fi="",At="srgb",Qt="srgb-linear",en="linear",et="srgb",qa=7680,ku=519,Bu=512,Gu=513,Vu=514,Bl=515,Hu=516,Wu=517,Gl=518,Vl=519,Hl=35044,Wl="300 es",Mi=2e3,Sr=2001;function ju(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qu(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xu(){const n=wr("canvas");return n.style.display="block",n}const jl={};function tn(...n){const e="THREE."+n.shift();console.log(e,...n)}function ql(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function be(...n){n=ql(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Fe(...n){n=ql(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Os(...n){const e=n.join(" ");e in jl||(jl[e]=!0,be(...n))}function Yu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Ku={[Jn]:Jn,[$n]:ia,[ea]:ea,[gr]:ta,[Qn]:Qn,[ia]:$n,[sa]:sa,[ta]:gr};class Ss{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xl=1234567;const br=Math.PI/180,zs=180/Math.PI;function Di(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function Xa(n,e){return(n%e+e)%e}function Zu(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ju(n,e,t){return n!==e?(t-n)/(e-n):0}function Tr(n,e,t){return(1-t)*n+t*e}function Qu(n,e,t,i){return Tr(n,e,1-Math.exp(-t*i))}function $u(n,e=1){return e-Math.abs(Xa(n,e*2)-e)}function ed(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function td(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function id(n,e){return n+Math.floor(Math.random()*(e-n+1))}function sd(n,e){return n+Math.random()*(e-n)}function rd(n){return n*(.5-Math.random())}function nd(n){n!==void 0&&(Xl=n);let e=Xl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ad(n){return n*br}function od(n){return n*zs}function ld(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function hd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Yl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cd(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+i)/2),c=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*c,l*u,l*d,o*h);break;case"YZY":n.set(l*d,o*c,l*u,o*h);break;case"ZXZ":n.set(l*u,l*d,o*c,o*h);break;case"XZX":n.set(o*c,l*m,l*p,o*h);break;case"YXY":n.set(l*p,o*c,l*m,o*h);break;case"ZYZ":n.set(l*m,l*p,o*c,o*h);break;default:be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sn(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ya(n,e){if(e.constructor===Float32Array)return n;const t=sn(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ka(n,e){if(e.constructor===Float32Array)return n;const t=sn(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const ud={DEG2RAD:br,RAD2DEG:zs,generateUUID:Di,clamp:je,euclideanModulo:Xa,mapLinear:Zu,inverseLerp:Ju,lerp:Tr,damp:Qu,pingpong:$u,smoothstep:ed,smootherstep:td,randInt:id,randFloat:sd,randFloatSpread:rd,seededRandom:nd,degToRad:ad,radToDeg:od,isPowerOfTwo:ld,ceilPowerOfTwo:hd,floorPowerOfTwo:Yl,setQuaternionFromProperEuler:cd,normalize:Ka,denormalize:Ya};class Ie{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ni{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||l!==d||h!==p||c!==m){let g=l*d+h*p+c*m+u*_;g<0&&(d=-d,p=-p,m=-m,_=-_,g=-g);let f=1-o;if(g<.9995){const x=Math.acos(g),S=Math.sin(x);f=Math.sin(f*x)/S,o=Math.sin(o*x)/S,l=l*f+d*o,h=h*f+p*o,c=c*f+m*o,u=u*f+_*o}else{l=l*f+d*o,h=h*f+p*o,c=c*f+m*o,u=u*f+_*o;const x=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=x,h*=x,c*=x,u*=x}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+c*u+l*p-h*d,e[t+1]=l*m+c*d+h*u-o*p,e[t+2]=h*m+c*p+o*d-l*u,e[t+3]=c*m-o*u-l*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*p*m,this._y=h*p*u-d*c*m,this._z=h*c*m+d*p*u,this._w=h*c*u-d*p*m;break;case"YXZ":this._x=d*c*u+h*p*m,this._y=h*p*u-d*c*m,this._z=h*c*m-d*p*u,this._w=h*c*u+d*p*m;break;case"ZXY":this._x=d*c*u-h*p*m,this._y=h*p*u+d*c*m,this._z=h*c*m+d*p*u,this._w=h*c*u-d*p*m;break;case"ZYX":this._x=d*c*u-h*p*m,this._y=h*p*u+d*c*m,this._z=h*c*m-d*p*u,this._w=h*c*u+d*p*m;break;case"YZX":this._x=d*c*u+h*p*m,this._y=h*p*u+d*c*m,this._z=h*c*m-d*p*u,this._w=h*c*u-d*p*m;break;case"XZY":this._x=d*c*u-h*p*m,this._y=h*p*u-d*c*m,this._z=h*c*m+d*p*u,this._w=h*c*u+d*p*m;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],u=t[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(c-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-s*o,this._w=a*c-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,t=Math.sin(t*h)/c,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),c=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*h+a*u-o*c,this.y=i+l*c+o*h-r*u,this.z=s+l*u+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Za=new z,Kl=new Ni;class ze{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h)}set(e,t,i,s,r,a,o,l,h){const c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],p=i[5],m=i[8],_=s[0],g=s[3],f=s[6],x=s[1],S=s[4],M=s[7],E=s[2],T=s[5],v=s[8];return r[0]=a*_+o*x+l*E,r[3]=a*g+o*S+l*T,r[6]=a*f+o*M+l*v,r[1]=h*_+c*x+u*E,r[4]=h*g+c*S+u*T,r[7]=h*f+c*M+u*v,r[2]=d*_+p*x+m*E,r[5]=d*g+p*S+m*T,r[8]=d*f+p*M+m*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*r*c+i*o*l+s*r*h-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=c*a-o*h,d=o*l-c*r,p=h*r-a*l,m=t*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=u*_,e[1]=(s*h-c*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(c*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*l-h*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return Os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ja.makeScale(e,t)),this}rotate(e){return Os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ja.makeRotation(-e)),this}translate(e,t){return Os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ja=new ze,Zl=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dd(){const n={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===et&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===et&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?en:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qt]:{primaries:e,whitePoint:i,transfer:en,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:i,transfer:et,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),n}const qe=dd();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Bs;class pd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bs===void 0&&(Bs=wr("canvas")),Bs.width=e.width,Bs.height=e.height;const s=Bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Bs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vi(t[i]/255)*255):t[i]=Vi(t[i]);return{data:t,width:e.width,height:e.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fd=0;class Qa{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($a(s[a].image)):r.push($a(s[a]))}else r=$a(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function $a(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}let md=0;const eo=new z;class wt extends Ss{constructor(e=wt.DEFAULT_IMAGE,t=wt.DEFAULT_MAPPING,i=kt,s=kt,r=$e,a=di,o=Jt,l=Zt,h=wt.DEFAULT_ANISOTROPY,c=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Di(),this.name="",this.source=new Qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eo).x}get height(){return this.source.getSize(eo).y}get depth(){return this.source.getSize(eo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Al)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case kt:e.x=e.x<0?0:1;break;case qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case kt:e.y=e.y<0?0:1;break;case qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}wt.DEFAULT_IMAGE=null,wt.DEFAULT_MAPPING=Al,wt.DEFAULT_ANISOTROPY=1;class Ge{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const a=e.elements,o=a[0],l=a[4],h=a[8],c=a[1],u=a[5],d=a[9],p=a[2],m=a[6],_=a[10];if(Math.abs(l-c)<.01&&Math.abs(h-p)<.01&&Math.abs(d-m)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+p)<.1&&Math.abs(d+m)<.1&&Math.abs(o+u+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const f=(o+1)/2,x=(u+1)/2,S=(_+1)/2,M=(l+c)/4,E=(h+p)/4,T=(d+m)/4;return f>x&&f>S?f<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(f),s=M/i,r=E/i):x>S?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=M/s,r=T/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=E/r,s=T/r),this.set(i,s,r,t),this}let g=Math.sqrt((m-d)*(m-d)+(h-p)*(h-p)+(c-l)*(c-l));return Math.abs(g)<.001&&(g=1),this.x=(m-d)/g,this.y=(h-p)/g,this.z=(c-l)/g,this.w=Math.acos((o+u+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gd extends Ss{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ge(0,0,e,t),this.scissorTest=!1,this.viewport=new Ge(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jt extends gd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ql extends wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vd extends wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class De{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,h,c,u,d,p,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h,c,u,d,p,m,_,g)}set(e,t,i,s,r,a,o,l,h,c,u,d,p,m,_,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),a=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*c,p=a*u,m=o*c,_=o*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=p+m*h,t[5]=d-_*h,t[9]=-o*l,t[2]=_-d*h,t[6]=m+p*h,t[10]=a*l}else if(e.order==="YXZ"){const d=l*c,p=l*u,m=h*c,_=h*u;t[0]=d+_*o,t[4]=m*o-p,t[8]=a*h,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=p*o-m,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*c,p=l*u,m=h*c,_=h*u;t[0]=d-_*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*c,t[9]=_-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*c,p=a*u,m=o*c,_=o*u;t[0]=l*c,t[4]=m*h-p,t[8]=d*h+_,t[1]=l*u,t[5]=_*h+d,t[9]=p*h-m,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*h,m=o*l,_=o*h;t[0]=l*c,t[4]=_-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=p*u+m,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*l,p=a*h,m=o*l,_=o*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=d*u+_,t[5]=a*c,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*c,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_d,e,xd)}lookAt(e,t,i){const s=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),ns.crossVectors(i,ri),ns.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),ns.crossVectors(i,ri)),ns.normalize(),rn.crossVectors(ri,ns),s[0]=ns.x,s[4]=rn.x,s[8]=ri.x,s[1]=ns.y,s[5]=rn.y,s[9]=ri.y,s[2]=ns.z,s[6]=rn.z,s[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],p=i[13],m=i[2],_=i[6],g=i[10],f=i[14],x=i[3],S=i[7],M=i[11],E=i[15],T=s[0],v=s[4],b=s[8],P=s[12],C=s[1],D=s[5],U=s[9],k=s[13],L=s[2],W=s[6],Y=s[10],R=s[14],j=s[3],V=s[7],K=s[11],ie=s[15];return r[0]=a*T+o*C+l*L+h*j,r[4]=a*v+o*D+l*W+h*V,r[8]=a*b+o*U+l*Y+h*K,r[12]=a*P+o*k+l*R+h*ie,r[1]=c*T+u*C+d*L+p*j,r[5]=c*v+u*D+d*W+p*V,r[9]=c*b+u*U+d*Y+p*K,r[13]=c*P+u*k+d*R+p*ie,r[2]=m*T+_*C+g*L+f*j,r[6]=m*v+_*D+g*W+f*V,r[10]=m*b+_*U+g*Y+f*K,r[14]=m*P+_*k+g*R+f*ie,r[3]=x*T+S*C+M*L+E*j,r[7]=x*v+S*D+M*W+E*V,r[11]=x*b+S*U+M*Y+E*K,r[15]=x*P+S*k+M*R+E*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],u=e[6],d=e[10],p=e[14],m=e[3],_=e[7],g=e[11],f=e[15],x=l*p-h*d,S=o*p-h*u,M=o*d-l*u,E=a*p-h*c,T=a*d-l*c,v=a*u-o*c;return t*(_*x-g*S+f*M)-i*(m*x-g*E+f*T)+s*(m*S-_*E+f*v)-r*(m*M-_*T+g*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],c=e[10];return t*(a*c-o*h)-i*(r*c-o*l)+s*(r*h-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=e[9],d=e[10],p=e[11],m=e[12],_=e[13],g=e[14],f=e[15],x=t*o-i*a,S=t*l-s*a,M=t*h-r*a,E=i*l-s*o,T=i*h-r*o,v=s*h-r*l,b=c*_-u*m,P=c*g-d*m,C=c*f-p*m,D=u*g-d*_,U=u*f-p*_,k=d*f-p*g,L=x*k-S*U+M*D+E*C-T*P+v*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/L;return e[0]=(o*k-l*U+h*D)*W,e[1]=(s*U-i*k-r*D)*W,e[2]=(_*v-g*T+f*E)*W,e[3]=(d*T-u*v-p*E)*W,e[4]=(l*C-a*k-h*P)*W,e[5]=(t*k-s*C+r*P)*W,e[6]=(g*M-m*v-f*S)*W,e[7]=(c*v-d*M+p*S)*W,e[8]=(a*U-o*C+h*b)*W,e[9]=(i*C-t*U-r*b)*W,e[10]=(m*T-_*M+f*x)*W,e[11]=(u*M-c*T-p*x)*W,e[12]=(o*P-a*D-l*b)*W,e[13]=(t*D-i*P+s*b)*W,e[14]=(_*S-m*E-g*x)*W,e[15]=(c*E-u*S+d*x)*W,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+i,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,u=o+o,d=r*h,p=r*c,m=r*u,_=a*c,g=a*u,f=o*u,x=l*h,S=l*c,M=l*u,E=i.x,T=i.y,v=i.z;return s[0]=(1-(_+f))*E,s[1]=(p+M)*E,s[2]=(m-S)*E,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(d+f))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(m+S)*v,s[9]=(g-x)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Gs.set(s[0],s[1],s[2]).length();const o=Gs.set(s[4],s[5],s[6]).length(),l=Gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yi.copy(this);const h=1/a,c=1/o,u=1/l;return yi.elements[0]*=h,yi.elements[1]*=h,yi.elements[2]*=h,yi.elements[4]*=c,yi.elements[5]*=c,yi.elements[6]*=c,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,t.setFromRotationMatrix(yi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Mi,l=!1){const h=this.elements,c=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s);let m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Mi)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Sr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Mi,l=!1){const h=this.elements,c=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s);let m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Mi)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Sr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=m,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Gs=new z,yi=new De,_d=new z(0,0,0),xd=new z(1,1,1),ns=new z,rn=new z,ri=new z,$l=new De,eh=new Ni;class ms{constructor(e=0,t=0,i=0,s=ms.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-je(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $l.makeRotationFromQuaternion(e),this.setFromRotationMatrix($l,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eh.setFromEuler(this),this.setFromQuaternion(eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ms.DEFAULT_ORDER="XYZ";class th{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Md=0;const ih=new z,Vs=new Ni,Hi=new De,nn=new z,Er=new z,yd=new z,Sd=new Ni,sh=new z(1,0,0),rh=new z(0,1,0),nh=new z(0,0,1),ah={type:"added"},wd={type:"removed"},Hs={type:"childadded",child:null},to={type:"childremoved",child:null};class ft extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ft.DEFAULT_UP.clone();const e=new z,t=new ms,i=new Ni,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new ze}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new th,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(sh,e)}rotateY(e){return this.rotateOnAxis(rh,e)}rotateZ(e){return this.rotateOnAxis(nh,e)}translateOnAxis(e,t){return ih.copy(e).applyQuaternion(this.quaternion),this.position.add(ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sh,e)}translateY(e){return this.translateOnAxis(rh,e)}translateZ(e){return this.translateOnAxis(nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nn.copy(e):nn.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Er,nn,this.up):Hi.lookAt(nn,Er,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Hi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ah),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wd),to.child=e,this.dispatchEvent(to),to.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ah),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,yd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Sd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ft.DEFAULT_UP=new z(0,1,0),ft.DEFAULT_MATRIX_AUTO_UPDATE=!0,ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ni extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bd={type:"move"};class io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),f=this._getHandJoint(h,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,m=.005;h.inputState.pinching&&d>p+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=p-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ni;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},an={h:0,s:0,l:0};function so(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ne{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=qe.workingColorSpace){if(e=Xa(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=so(a,r,e+1/3),this.g=so(a,r,e),this.b=so(a,r,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=At){function i(r){r!==void 0&&parseFloat(r)<1&&be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){const i=oh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return qe.workingToColorSpace(Gt.copy(this),e),Math.round(je(Gt.r*255,0,255))*65536+Math.round(je(Gt.g*255,0,255))*256+Math.round(je(Gt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Gt.copy(this),t);const i=Gt.r,s=Gt.g,r=Gt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=At){qe.workingToColorSpace(Gt.copy(this),e);const t=Gt.r,i=Gt.g,s=Gt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(an);const i=Tr(as.h,an.h,t),s=Tr(as.s,an.s,t),r=Tr(as.l,an.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new Ne;Ne.NAMES=oh;class on extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Si=new z,Wi=new z,ro=new z,ji=new z,Ws=new z,js=new z,lh=new z,no=new z,ao=new z,oo=new z,lo=new Ge,ho=new Ge,co=new Ge;class Ci{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Si.subVectors(e,t),s.cross(Si);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Si.subVectors(s,t),Wi.subVectors(i,t),ro.subVectors(e,t);const a=Si.dot(Si),o=Si.dot(Wi),l=Si.dot(ro),h=Wi.dot(Wi),c=Wi.dot(ro),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(h*l-o*c)*d,m=(a*c-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return lo.setScalar(0),ho.setScalar(0),co.setScalar(0),lo.fromBufferAttribute(e,t),ho.fromBufferAttribute(e,i),co.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lo,r.x),a.addScaledVector(ho,r.y),a.addScaledVector(co,r.z),a}static isFrontFacing(e,t,i,s){return Si.subVectors(i,t),Wi.subVectors(e,t),Si.cross(Wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),Si.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Ci.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Ws.subVectors(s,i),js.subVectors(r,i),no.subVectors(e,i);const l=Ws.dot(no),h=js.dot(no);if(l<=0&&h<=0)return t.copy(i);ao.subVectors(e,s);const c=Ws.dot(ao),u=js.dot(ao);if(c>=0&&u<=c)return t.copy(s);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),t.copy(i).addScaledVector(Ws,a);oo.subVectors(e,r);const p=Ws.dot(oo),m=js.dot(oo);if(m>=0&&p<=m)return t.copy(r);const _=p*h-l*m;if(_<=0&&h>=0&&m<=0)return o=h/(h-m),t.copy(i).addScaledVector(js,o);const g=c*m-p*u;if(g<=0&&u-c>=0&&p-m>=0)return lh.subVectors(r,s),o=(u-c)/(u-c+(p-m)),t.copy(s).addScaledVector(lh,o);const f=1/(g+_+d);return a=_*f,o=d*f,t.copy(i).addScaledVector(Ws,a).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class qi{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ln.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ln.copy(i.boundingBox)),ln.applyMatrix4(e.matrixWorld),this.union(ln)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),hn.subVectors(this.max,Ar),qs.subVectors(e.a,Ar),Xs.subVectors(e.b,Ar),Ys.subVectors(e.c,Ar),os.subVectors(Xs,qs),ls.subVectors(Ys,Xs),ws.subVectors(qs,Ys);let t=[0,-os.z,os.y,0,-ls.z,ls.y,0,-ws.z,ws.y,os.z,0,-os.x,ls.z,0,-ls.x,ws.z,0,-ws.x,-os.y,os.x,0,-ls.y,ls.x,0,-ws.y,ws.x,0];return!uo(t,qs,Xs,Ys,hn)||(t=[1,0,0,0,1,0,0,0,1],!uo(t,qs,Xs,Ys,hn))?!1:(cn.crossVectors(os,ls),t=[cn.x,cn.y,cn.z],uo(t,qs,Xs,Ys,hn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Xi=[new z,new z,new z,new z,new z,new z,new z,new z],wi=new z,ln=new qi,qs=new z,Xs=new z,Ys=new z,os=new z,ls=new z,ws=new z,Ar=new z,hn=new z,cn=new z,bs=new z;function uo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){bs.fromArray(n,r);const o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=e.dot(bs),h=t.dot(bs),c=i.dot(bs);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Yi=Td();function Td(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const h=l-127;h<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):h<-14?(i[l]=1024>>-h-14,i[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1):h<=15?(i[l]=h+15<<10,i[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13):h<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,r[l]=h|c}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Ed(n){Math.abs(n)>65504&&be("DataUtils.toHalfFloat(): Value out of range."),n=je(n,-65504,65504),Yi.floatView[0]=n;const e=Yi.uint32View[0],t=e>>23&511;return Yi.baseTable[t]+((e&8388607)>>Yi.shiftTable[t])}function Ad(n){const e=n>>10;return Yi.uint32View[0]=Yi.mantissaTable[Yi.offsetTable[e]+(n&1023)]+Yi.exponentTable[e],Yi.floatView[0]}class hh{static toHalfFloat(e){return Ed(e)}static fromHalfFloat(e){return Ad(e)}}const yt=new z,un=new Ie;let Rd=0;class rt extends Ss{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hl,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=e!==void 0?sn(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXY(t,un.x,un.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ya(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ka(e,this.array)}}class ch extends rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class uh extends rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class St extends rt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Cd=new qi,Rr=new z,po=new z;class ai{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Cd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);const t=Rr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Rr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(po)),this.expandByPoint(Rr.copy(e.center).sub(po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Pd=0;const mi=new De,fo=new ft,Ks=new z,oi=new qi,Cr=new qi,Nt=new z;class xt extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ju(e)?uh:ch)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,i){return mi.makeTranslation(e,t,i),this.applyMatrix4(mi),this}scale(e,t,i){return mi.makeScale(e,t,i),this.applyMatrix4(mi),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(oi.min,Cr.min),oi.expandByPoint(Nt),Nt.addVectors(oi.max,Cr.max),oi.expandByPoint(Nt)):(oi.expandByPoint(Cr.min),oi.expandByPoint(Cr.max))}oi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Nt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Nt.fromBufferAttribute(o,h),l&&(Ks.fromBufferAttribute(e,h),Nt.add(Ks)),s=Math.max(s,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new rt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],h=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new z,l[P]=new z;const c=new z,u=new z,d=new z,p=new Ie,m=new Ie,_=new Ie,g=new z,f=new z;function x(P,C,D){h[P]=h[C]=h[D]=1,c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,D),p.fromBufferAttribute(r,P),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,D),u.sub(c),d.sub(c),m.sub(p),_.sub(p);const U=1/(m.x*_.y-_.x*m.y);isFinite(U)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(U),f.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(U),o[P].add(g),o[C].add(g),o[D].add(g),l[P].add(f),l[C].add(f),l[D].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,C=S.length;P<C;++P){const D=S[P],U=D.start,k=D.count;for(let L=U,W=U+k;L<W;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new z,E=new z,T=new z,v=new z;function b(P){T.fromBufferAttribute(s,P),v.copy(T);const C=o[P];M.copy(C),M.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(v,C);const D=E.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,D)}for(let P=0,C=i.count;P<C;++P)h[P]&&b(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new z,r=new z,a=new z,o=new z,l=new z,h=new z,c=new z,u=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){const m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,g),o.add(c),l.add(c),h.add(c),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){const h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c);let p=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*c;for(let f=0;f<c;f++)d[m++]=h[p++]}return new rt(d,c,u)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],h=e(l,i);t.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){const d=h[c],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const h=i[l];e.data.attributes[l]=h.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const p=h[u];c.push(p.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(t))}const r=e.morphAttributes;for(const h in r){const c=[],u=r[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,c=a.length;h<c;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ld{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hl,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=dh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=dh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function dh(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Di()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const qt=new z;class Yo{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?sn(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){tn("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Yo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tn("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ya(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ka(e,this.data.array)}}const mo=new z,Id=new z,Dd=new ze;class hs{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=mo.subVectors(i,t).cross(Id.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(mo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Dd.getNormalMatrix(e),s=this.coplanarPoint(mo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Nd=0;class Ui extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=mr,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=vl,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){be(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new hs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ie().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ki=new z,go=new z,dn=new z,pn=new z;class fn{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){go.copy(e).add(t).multiplyScalar(.5),dn.copy(t).sub(e).normalize(),pn.copy(this.origin).sub(go);const r=e.distanceTo(t)*.5,a=-this.direction.dot(dn),o=pn.dot(this.direction),l=-pn.dot(dn),h=pn.lengthSq(),c=Math.abs(1-a*a);let u,d,p,m;if(c>0)if(u=a*l-o,d=a*o-l,m=r*c,u>=0)if(d>=-m)if(d<=m){const _=1/c;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(go).addScaledVector(dn,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);const i=Ki.dot(this.direction),s=Ki.dot(Ki)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),c>=0?(r=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,u=e.x-a.x,d=e.y-a.y,p=e.z-a.z,m=t.x-a.x,_=t.y-a.y,g=t.z-a.z,f=i.x-a.x,x=i.y-a.y,S=i.z-a.z,M=Math.abs(l),E=Math.abs(h),T=Math.abs(c);let v,b,P,C,D,U,k,L,W,Y,R,j;if(M>=E&&M>=T?(P=l,U=u,W=m,j=f,l>=0?(v=h,b=c,C=d,D=p,k=_,L=g,Y=x,R=S):(v=c,b=h,C=p,D=d,k=g,L=_,Y=S,R=x)):E>=T?(P=h,U=d,W=_,j=x,h>=0?(v=c,b=l,C=p,D=u,k=g,L=m,Y=S,R=f):(v=l,b=c,C=u,D=p,k=m,L=g,Y=f,R=S)):(P=c,U=p,W=g,j=S,c>=0?(v=l,b=h,C=u,D=d,k=m,L=_,Y=f,R=x):(v=h,b=l,C=d,D=u,k=_,L=m,Y=x,R=f)),P===0)return null;const V=v/P,K=b/P,ie=1/P,Ee=C-V*U,Ue=D-K*U,J=k-V*W,oe=L-K*W,ye=Y-V*j,Re=R-K*j,me=ye*oe-Re*J,_e=Ee*Re-Ue*ye,Qe=J*Ue-oe*Ee;if(s){if(me<0||_e<0||Qe<0)return null}else if((me<0||_e<0||Qe<0)&&(me>0||_e>0||Qe>0))return null;const ke=me+_e+Qe;if(ke===0)return null;const He=ie*(me*U+_e*W+Qe*j);return(ke>0?He<0:He>0)?null:this.at(He/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ts extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ph=new De,Es=new fn,mn=new ai,fh=new z,gn=new z,vn=new z,_n=new z,vo=new z,xn=new z,mh=new z,Mn=new z;class _t extends ft{constructor(e=new xt,t=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){xn.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],u=r[l];c!==0&&(vo.fromBufferAttribute(u,e),a?xn.addScaledVector(vo,c):xn.addScaledVector(vo.sub(t),c))}t.add(xn)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mn.copy(i.boundingSphere),mn.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(mn.containsPoint(Es.origin)===!1&&(Es.intersectSphere(mn,fh)===null||Es.origin.distanceToSquared(fh)>(e.far-e.near)**2))&&(ph.copy(r).invert(),Es.copy(e.ray).applyMatrix4(ph),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],f=a[g.materialIndex],x=Math.max(g.start,p.start),S=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=x,E=S;M<E;M+=3){const T=o.getX(M),v=o.getX(M+1),b=o.getX(M+2);s=yn(this,f,e,i,h,c,u,T,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){const x=o.getX(g),S=o.getX(g+1),M=o.getX(g+2);s=yn(this,a,e,i,h,c,u,x,S,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],f=a[g.materialIndex],x=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=x,E=S;M<E;M+=3){const T=M,v=M+1,b=M+2;s=yn(this,f,e,i,h,c,u,T,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){const x=g,S=g+1,M=g+2;s=yn(this,a,e,i,h,c,u,x,S,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Ud(n,e,t,i,s,r,a,o){let l;if(e.side===Kt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Gi,o),l===null)return null;Mn.copy(o),Mn.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Mn);return h<t.near||h>t.far?null:{distance:h,point:Mn.clone(),object:n}}function yn(n,e,t,i,s,r,a,o,l,h){n.getVertexPosition(o,gn),n.getVertexPosition(l,vn),n.getVertexPosition(h,_n);const c=Ud(n,e,t,i,gn,vn,_n,mh);if(c){const u=new z;Ci.getBarycoord(mh,gn,vn,_n,u),s&&(c.uv=Ci.getInterpolatedAttribute(s,o,l,h,u,new Ie)),r&&(c.uv1=Ci.getInterpolatedAttribute(r,o,l,h,u,new Ie)),a&&(c.normal=Ci.getInterpolatedAttribute(a,o,l,h,u,new z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new z,materialIndex:0};Ci.getNormal(gn,vn,_n,d.normal),c.face=d,c.barycoord=u}return c}const Pr=new Ge,gh=new Ge,vh=new Ge,Fd=new Ge,_h=new De,Sn=new z,_o=new ai,xh=new De,xo=new fn;class Od extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=El,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Sn),this.boundingBox.expandByPoint(Sn)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ai),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Sn),this.boundingSphere.expandByPoint(Sn)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(s),e.ray.intersectsSphere(_o)!==!1&&(xh.copy(s).invert(),xo.copy(e.ray).applyMatrix4(xh),!(this.boundingBox!==null&&xo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ge,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===El?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nu?this.bindMatrixInverse.copy(this.bindMatrix).invert():be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;gh.fromBufferAttribute(s.attributes.skinIndex,e),vh.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Pr.copy(t),t.set(0,0,0,0)):(Pr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Pr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=vh.getComponent(r);if(a!==0){const o=gh.getComponent(r);_h.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Fd.copy(Pr).applyMatrix4(_h),a)}}return t.isVector4&&(t.w=Pr.w),t.applyMatrix4(this.bindMatrixInverse)}}class Mh extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}}class As extends wt{constructor(e=null,t=1,i=1,s,r,a,o,l,h=vt,c=vt,u,d){super(null,a,o,l,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const yh=new De,zd=new De;class Ko{constructor(e=[],t=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new De;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:zd;yh.multiplyMatrices(o,t[r]),yh.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ko(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new As(t,e,e,Jt,pi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const r=e.bones[i];let a=t[r];a===void 0&&(be("Skeleton: No bone found with UUID:",r),a=new Mh),this.bones.push(a),this.boneInverses.push(new De().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=i[s];e.boneInverses.push(o.toArray())}return e}}class Zs extends rt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Js=new De,Sh=new De,wn=[],wh=new qi,kd=new De,Lr=new _t,Ir=new ai;class Mo extends _t{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,kd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),wh.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(wh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),Ir.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(i),e.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),Sh.multiplyMatrices(i,Js),Lr.matrixWorld=Sh,Lr.raycast(e,wn);for(let a=0,o=wn.length;a<o;a++){const l=wn[a];l.instanceId=r,l.object=this,t.push(l)}wn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new As(new Float32Array(s*this.count),s,this.count,ha,pi));const r=this.morphTexture.source.data.data;let a=0;for(let h=0;h<i.length;h++)a+=i[h];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Rs=new ai,Bd=new Ie(.5,.5),bn=new z;class Qs{constructor(e=new hs,t=new hs,i=new hs,s=new hs,r=new hs,a=new hs){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],u=r[5],d=r[6],p=r[7],m=r[8],_=r[9],g=r[10],f=r[11],x=r[12],S=r[13],M=r[14],E=r[15];if(s[0].setComponents(h-a,p-c,f-m,E-x).normalize(),s[1].setComponents(h+a,p+c,f+m,E+x).normalize(),s[2].setComponents(h+o,p+u,f+_,E+S).normalize(),s[3].setComponents(h-o,p-u,f-_,E-S).normalize(),i)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(h-l,p-d,f-g,E-M).normalize();else if(s[4].setComponents(h-l,p-d,f-g,E-M).normalize(),t===Mi)s[5].setComponents(h+l,p+d,f+g,E+M).normalize();else if(t===Sr)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);const t=Bd.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(bn.x=s.normal.x>0?e.max.x:e.min.x,bn.y=s.normal.y>0?e.max.y:e.min.y,bn.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bn)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const bh=new De;class Zo{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];bh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qs),i[s].setFromProjectionMatrix(bh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Zo().copy(this)}}class Th extends Ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Tn=new z,En=new z,Eh=new De,Dr=new fn,An=new ai,yo=new z,Ah=new z;class So extends ft{constructor(e=new xt,t=new Th){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Tn.fromBufferAttribute(t,s-1),En.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Tn.distanceTo(En);e.setAttribute("lineDistance",new St(i,1))}else be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),An.copy(i.boundingSphere),An.applyMatrix4(s),An.radius+=r,e.ray.intersectsSphere(An)===!1)return;Eh.copy(s).invert(),Dr.copy(e.ray).applyMatrix4(Eh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,_=p-1;m<_;m+=h){const g=c.getX(m),f=c.getX(m+1),x=Rn(this,e,Dr,l,g,f,m);x&&t.push(x)}if(this.isLineLoop){const m=c.getX(p-1),_=c.getX(d),g=Rn(this,e,Dr,l,m,_,p-1);g&&t.push(g)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,_=p-1;m<_;m+=h){const g=Rn(this,e,Dr,l,m,m+1,m);g&&t.push(g)}if(this.isLineLoop){const m=Rn(this,e,Dr,l,p-1,d,p-1);m&&t.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Rn(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(Tn.fromBufferAttribute(o,s),En.fromBufferAttribute(o,r),t.distanceSqToSegment(Tn,En,yo,Ah)>i)return;yo.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(yo);if(!(l<e.near||l>e.far))return{distance:l,point:Ah.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Rh=new z,Ch=new z;class Gd extends So{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Rh.fromBufferAttribute(t,s),Ch.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Rh.distanceTo(Ch);e.setAttribute("lineDistance",new St(i,1))}else be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vd extends So{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ph extends Ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Lh=new De,wo=new fn,Cn=new ai,Pn=new z;class Ih extends ft{constructor(e=new xt,t=new Ph){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cn.copy(i.boundingSphere),Cn.applyMatrix4(s),Cn.radius+=r,e.ray.intersectsSphere(Cn)===!1)return;Lh.copy(s).invert(),wo.copy(e.ray).applyMatrix4(Lh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,c=i.attributes.position;if(h!==null){const u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=u,m=d;p<m;p++){const _=h.getX(p);Pn.fromBufferAttribute(c,_),Dh(Pn,_,l,s,e,t,this)}}else{const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,m=d;p<m;p++)Pn.fromBufferAttribute(c,p),Dh(Pn,p,l,s,e,t,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Dh(n,e,t,i,s,r,a){const o=wo.distanceSqToPoint(n);if(o<t){const l=new z;wo.closestPointToPoint(n,l),l.applyMatrix4(i);const h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Nh extends wt{constructor(e=[],t=Us,i,s,r,a,o,l,h,c){super(e,t,i,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hd extends wt{constructor(e,t,i,s,r,a,o,l,h){super(e,t,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cs extends wt{constructor(e,t,i=Ii,s,r,a,o=vt,l=vt,h,c=ss,u=1){if(c!==ss&&c!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Uh extends Cs{constructor(e,t=Ii,i=Us,s,r,a=vt,o=vt,l,h=ss){const c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,i,s,r,a,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Fh extends wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class dr extends xt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],u=[];let d=0,p=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(u,2));function m(_,g,f,x,S,M,E,T,v,b,P){const C=M/v,D=E/b,U=M/2,k=E/2,L=T/2,W=v+1,Y=b+1;let R=0,j=0;const V=new z;for(let K=0;K<Y;K++){const ie=K*D-k;for(let Ee=0;Ee<W;Ee++){const Ue=Ee*C-U;V[_]=Ue*x,V[g]=ie*S,V[f]=L,h.push(V.x,V.y,V.z),V[_]=0,V[g]=0,V[f]=T>0?1:-1,c.push(V.x,V.y,V.z),u.push(Ee/v),u.push(1-K/b),R+=1}}for(let K=0;K<b;K++)for(let ie=0;ie<v;ie++){const Ee=d+ie+W*K,Ue=d+ie+W*(K+1),J=d+(ie+1)+W*(K+1),oe=d+(ie+1)+W*K;l.push(Ee,Ue,oe),l.push(Ue,J,oe),j+=6}o.addGroup(p,j,P),p+=j,d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Jo extends xt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;s=Math.floor(s),r=Math.floor(r);const c=[],u=[],d=[],p=[];let m=0;const _=[],g=i/2;let f=0;x(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(p,2));function x(){const M=new z,E=new z;let T=0;const v=(t-e)/i;for(let b=0;b<=r;b++){const P=[],C=b/r,D=C*(t-e)+e;for(let U=0;U<=s;U++){const k=U/s,L=k*l+o,W=Math.sin(L),Y=Math.cos(L);E.x=D*W,E.y=-C*i+g,E.z=D*Y,u.push(E.x,E.y,E.z),M.set(W,v,Y).normalize(),d.push(M.x,M.y,M.z),p.push(k,1-C),P.push(m++)}_.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){const C=_[P][b],D=_[P+1][b],U=_[P+1][b+1],k=_[P][b+1];(e>0||P!==0)&&(c.push(C,D,k),T+=3),(t>0||P!==r-1)&&(c.push(D,U,k),T+=3)}h.addGroup(f,T,0),f+=T}function S(M){const E=m,T=new Ie,v=new z;let b=0;const P=M===!0?e:t,C=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*C,0),d.push(0,C,0),p.push(.5,.5),m++;const D=m;for(let U=0;U<=s;U++){const k=U/s*l+o,L=Math.cos(k),W=Math.sin(k);v.x=P*W,v.y=g*C,v.z=P*L,u.push(v.x,v.y,v.z),d.push(0,C,0),T.x=L*.5+.5,T.y=W*.5*C+.5,p.push(T.x,T.y),m++}for(let U=0;U<s;U++){const k=E+U,L=D+U;M===!0?c.push(L,L+1,k):c.push(L+1,L,k),b+=3}h.addGroup(f,b,M===!0?1:2),f+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ts extends xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),h=o+1,c=l+1,u=e/o,d=t/l,p=[],m=[],_=[],g=[];for(let f=0;f<c;f++){const x=f*d-a;for(let S=0;S<h;S++){const M=S*u-r;m.push(M,-x,0),_.push(0,0,1),g.push(S/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){const S=x+h*f,M=x+h*(f+1),E=x+1+h*(f+1),T=x+1+h*f;p.push(S,M,T),p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.width,e.height,e.widthSegments,e.heightSegments)}}class Qo extends xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let h=0;const c=[],u=new z,d=new z,p=[],m=[],_=[],g=[];for(let f=0;f<=i;f++){const x=[],S=f/i,M=a+S*o,E=e*Math.cos(M),T=Math.sqrt(e*e-E*E);let v=0;f===0&&a===0?v=.5/t:f===i&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){const P=b/t,C=s+P*r;u.x=-T*Math.cos(C),u.y=E,u.z=T*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(P+v,1-S),x.push(h++)}c.push(x)}for(let f=0;f<i;f++)for(let x=0;x<t;x++){const S=c[f][x+1],M=c[f][x],E=c[f+1][x],T=c[f+1][x+1];(f!==0||a>0)&&p.push(S,M,T),(f!==i-1||l<Math.PI)&&p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $o extends xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],h=[],c=[],u=[],d=new z,p=new z,m=new z;for(let _=0;_<=i;_++){const g=a+_/i*o;for(let f=0;f<=s;f++){const x=f/s*r;p.x=(e+t*Math.cos(g))*Math.cos(x),p.y=(e+t*Math.cos(g))*Math.sin(x),p.z=t*Math.sin(g),h.push(p.x,p.y,p.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),m.subVectors(p,d).normalize(),c.push(m.x,m.y,m.z),u.push(f/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=s;g++){const f=(s+1)*_+g-1,x=(s+1)*(_-1)+g-1,S=(s+1)*(_-1)+g,M=(s+1)*_+g;l.push(f,x,M),l.push(x,S,M)}this.setIndex(l),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $o(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function $s(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Oh(s))s.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Oh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Xt(n){const e={};for(let t=0;t<n.length;t++){const i=$s(n[t]);for(const s in i)e[s]=i[s]}return e}function Oh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const jd={clone:$s,merge:Xt};var qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rt extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=Wd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new De().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Yd extends Rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bo extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bi extends bo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Kd extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zd extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function cs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Nr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Jd(n){function e(s,r){return n[s]-n[r]}const t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function kh(n,e,t){const i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function Qd(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}class er{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{s:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break s;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class $d extends er{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fl,endingEnd:Fl}}intervalChanged_(e,t,i){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ol:r=e,o=2*t-i;break;case zl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ol:a=e,l=2*i-t;break;case zl:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}const h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(s-t),_=m*m,g=_*m,f=-d*g+2*d*_-d*m,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,S=(-1-p)*g+(1.5+p)*_+.5*m,M=p*g-p*_;for(let E=0;E!==o;++E)r[E]=f*a[c+E]+x*a[h+E]+S*a[l+E]+M*a[u+E];return r}}class ep extends er{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(i-t)/(s-t),u=1-c;for(let d=0;d!==o;++d)r[d]=a[h+d]*u+a[l+d]*c;return r}}class tp extends er{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class ip extends er{interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this.inTangents,u=this.outTangents;if(!c||!u){const m=(i-t)/(s-t),_=1-m;for(let g=0;g!==o;++g)r[g]=a[h+g]*_+a[l+g]*m;return r}const d=o*2,p=e-1;for(let m=0;m!==o;++m){const _=a[h+m],g=a[l+m],f=p*d+m*2,x=u[f],S=u[f+1],M=e*d+m*2,E=c[M],T=c[M+1],v=rp(i,t,x,E,s);r[m]=Bh(v,_,S,T,g)}return r}}function Bh(n,e,t,i,s){const r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function sp(n,e,t,i,s){const r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function rp(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){const o=Bh(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;const l=sp(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Ti{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Nr(e.settings)&&(i.settings={inTangents:cs(e.settings.inTangents,Array),outTangents:cs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $d(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new ip(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case yr:t=this.InterpolantFactoryMethodLinear;break;case Ha:t=this.InterpolantFactoryMethodSmooth;break;case Ul:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return be("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return yr;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return Ul}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Nr(this.settings)&&(Gh(this.settings.inTangents,e),Gh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Nr(this.settings)&&(Vh(this.settings.inTangents,e),Vh(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,s=i.length;let r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,r=i.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Fe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&qu(s))for(let o=0,l=s.length;o!==l;++o){const h=s[o];if(isNaN(h)){Fe("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ha,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(s)l=!0;else{const u=o*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){const _=t[u+m];if(_!==t[d+m]||_!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Nr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Gh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Vh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ti.prototype.ValueTypeName="",Ti.prototype.TimeBufferType=Float32Array,Ti.prototype.ValueBufferType=Float32Array,Ti.prototype.DefaultInterpolation=yr;class tr extends Ti{constructor(e,t,i){super(e,t,i)}}tr.prototype.ValueTypeName="bool",tr.prototype.ValueBufferType=Array,tr.prototype.DefaultInterpolation=Mr,tr.prototype.InterpolantFactoryMethodLinear=void 0,tr.prototype.InterpolantFactoryMethodSmooth=void 0;class Hh extends Ti{constructor(e,t,i,s){super(e,t,i,s)}}Hh.prototype.ValueTypeName="color";class Ur extends Ti{constructor(e,t,i,s){super(e,t,i,s)}}Ur.prototype.ValueTypeName="number";class np extends er{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t);let h=e*o;for(let c=h+o;h!==c;h+=4)Ni.slerpFlat(r,0,a,h-o,a,h,l);return r}}class Fr extends Ti{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new np(this.times,this.values,this.getValueSize(),e)}}Fr.prototype.ValueTypeName="quaternion",Fr.prototype.InterpolantFactoryMethodSmooth=void 0;class ir extends Ti{constructor(e,t,i){super(e,t,i)}}ir.prototype.ValueTypeName="string",ir.prototype.ValueBufferType=Array,ir.prototype.DefaultInterpolation=Mr,ir.prototype.InterpolantFactoryMethodLinear=void 0,ir.prototype.InterpolantFactoryMethodSmooth=void 0;class Ln extends Ti{constructor(e,t,i,s){super(e,t,i,s)}}Ln.prototype.ValueTypeName="vector";class ap{constructor(e="",t=-1,i=[],s=Uu){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(lp(i[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Ti.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],h=[];l.push((o+r-1)%r,o,(o+1)%r),h.push(0,1,0);const c=Jd(l);l=kh(l,1,c),h=kh(h,1,c),!s&&l[0]===0&&(l.push(r),h.push(h[0])),a.push(new Ur(".morphTargetInfluences["+t[o].name+"]",l,h).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const h=e[o],c=h.name.match(r);if(c&&c.length>1){const u=c[1];let d=s[u];d||(s[u]=d=[]),d.push(h)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function op(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ur;case"vector":case"vector2":case"vector3":case"vector4":return Ln;case"color":return Hh;case"quaternion":return Fr;case"bool":case"boolean":return tr;case"string":return ir}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function lp(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=op(n.type);if(n.times===void 0){const i=[],s=[];Qd(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Nr(n.settings)&&(t.settings={inTangents:cs(n.settings.inTangents,Float32Array),outTangents:cs(n.settings.outTangents,Float32Array)}),t}const Zi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Wh(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Wh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Wh(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class hp{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){const u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){const p=h[u],m=h[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const cp=new hp;class sr{constructor(e){this.manager=e!==void 0?e:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}sr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ji={};class up extends Error{constructor(e,t){super(e),this.response=t}}class jh extends sr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Zi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ji[e]!==void 0){Ji[e].push({onLoad:t,onProgress:i,onError:s});return}Ji[e]=[],Ji[e].push({onLoad:t,onProgress:i,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const c=Ji[e],u=h.body.getReader(),d=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),p=d?parseInt(d):0,m=p!==0;let _=0;const g=new ReadableStream({start(f){x();function x(){u.read().then(({done:S,value:M})=>{if(S)f.close();else{_+=M.byteLength;const E=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:p});for(let T=0,v=c.length;T<v;T++){const b=c[T];b.onProgress&&b.onProgress(E)}f.enqueue(M),x()}},S=>{f.error(S)})}}});return new Response(g)}else throw new up(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return h.json();default:if(o==="")return h.text();{const c=/charset="?([^;"\s]*)"?/i.exec(o),u=c&&c[1]?c[1].toLowerCase():void 0,d=new TextDecoder(u);return h.arrayBuffer().then(p=>d.decode(p))}}}).then(h=>{Zi.add(`file:${e}`,h);const c=Ji[e];delete Ji[e];for(let u=0,d=c.length;u<d;u++){const p=c[u];p.onLoad&&p.onLoad(h)}}).catch(h=>{const c=Ji[e];if(c===void 0)throw this.manager.itemError(e),h;delete Ji[e];for(let u=0,d=c.length;u<d;u++){const p=c[u];p.onError&&p.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const rr=new WeakMap;class dp extends sr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Zi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=rr.get(a);u===void 0&&(u=[],rr.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=wr("img");function l(){c(),t&&t(this);const u=rr.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onLoad&&p.onLoad(this)}rr.delete(this),r.manager.itemEnd(e)}function h(u){c(),s&&s(u),Zi.remove(`image:${e}`);const d=rr.get(this)||[];for(let p=0;p<d.length;p++){const m=d[p];m.onError&&m.onError(u)}rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class pp extends sr{constructor(e){super(e)}load(e,t,i,s){const r=new wt,a=new dp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class To extends ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Eo=new De,qh=new z,Xh=new z;class Ao{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;qh.setFromMatrixPosition(e.matrixWorld),t.position.copy(qh),Xh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Eo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===Sr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(Eo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const In=new z,Dn=new Ni,Fi=new z;class Yh extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(In,Dn,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(In,Dn,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(In,Dn,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(In,Dn,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const us=new z,Kh=new Ie,Zh=new Ie;class $t extends Yh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Kh,Zh),t.subVectors(Zh,Kh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(br*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class fp extends Ao{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=zs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class mp extends To{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new fp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class gp extends Ao{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}}class vp extends To{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Nn extends Yh{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _p extends Ao{constructor(){super(new Nn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xp extends To{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new _p}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Or{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Ro=new WeakMap;class Mp extends sr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Zi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(h=>{Ro.has(a)===!0?(s&&s(Ro.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(h),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(h){return Zi.add(`image-bitmap:${e}`,h),t&&t(h),r.manager.itemEnd(e),h}).catch(function(h){s&&s(h),Ro.set(l,h),Zi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Zi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const nr=-90,ar=1;class Co extends ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $t(nr,ar,e,t);s.layers=this.layers,this.add(s);const r=new $t(nr,ar,e,t);r.layers=this.layers,this.add(r);const a=new $t(nr,ar,e,t);a.layers=this.layers,this.add(a);const o=new $t(nr,ar,e,t);o.layers=this.layers,this.add(o);const l=new $t(nr,ar,e,t);l.layers=this.layers,this.add(l);const h=new $t(nr,ar,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const h of t)this.remove(h);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class yp extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Po="\\[\\]\\.:\\/",Sp=new RegExp("["+Po+"]","g"),Lo="[^"+Po+"]",wp="[^"+Po.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",Lo),Tp=/(WCOD+)?/.source.replace("WCOD",wp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lo),Ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lo),Rp=new RegExp("^"+bp+Tp+Ep+Ap+"$"),Cp=["material","materials","bones","map"];class Pp{constructor(e,t,i){const s=i||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class it{constructor(e,t,i){this.path=t,this.parsedPath=i||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new it.Composite(e,t,i):new it(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sp,"")}static parseTrackName(e){const t=Rp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);Cp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=it.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){be("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}const a=e[s];if(a===void 0){const h=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=Pp,it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray],it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Jh(n,e,t,i){const s=Lp(i);switch(t){case Dl:return n*e;case ha:return n*e/s.components*s.byteLength;case ca:return n*e/s.components*s.byteLength;case ys:return n*e*2/s.components*s.byteLength;case ua:return n*e*2/s.components*s.byteLength;case Nl:return n*e*3/s.components*s.byteLength;case Jt:return n*e*4/s.components*s.byteLength;case da:return n*e*4/s.components*s.byteLength;case Yr:case Kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fa:case ga:return Math.max(n,16)*Math.max(e,8)/4;case pa:case ma:return Math.max(n,8)*Math.max(e,8)/2;case va:case _a:case Ma:case ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xa:case Qr:case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ba:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case La:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Da:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Na:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fa:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Oa:case za:case ka:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ba:case Ga:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $r:case Va:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lp(n){switch(n){case Zt:case Cl:return{byteLength:1,components:1};case xr:case Pl:case Wt:return{byteLength:2,components:1};case oa:case la:return{byteLength:2,components:4};case Ii:case aa:case pi:return{byteLength:4,components:1};case Ll:case Il:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kn}})),typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kn);function Qh(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ip(n){const e=new WeakMap;function t(o,l){const h=o.array,c=o.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,h){const c=l.array,u=l.updateRanges;if(n.bindBuffer(h,o),u.length===0)n.bufferSubData(h,0,c);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){const m=u[d],_=u[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){const _=u[p];n.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Np=`#ifdef USE_ALPHAHASH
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
#endif`,Up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gp=`#ifdef USE_BATCHING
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
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,Xp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sf=`#define PI 3.141592653589793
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
} // validated`,rf=`vec3 transformedNormal = objectNormal;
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
#endif`,nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Tf=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pf=`PhysicalMaterial material;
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
#endif`,Lf=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,If=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Df=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Of=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hf=`#if defined( USE_POINTS_UV )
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
#endif`,Wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`#ifdef USE_MORPHTARGETS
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
#endif`,Zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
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
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_m=`float getShadowMask() {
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
}`,xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Vm=`#define DISTANCE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`uniform float scale;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,Zm=`#define LAMBERT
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
}`,Jm=`#define MATCAP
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
}`,Qm=`#define MATCAP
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
}`,$m=`#define NORMAL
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
}`,e0=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,i0=`#define PHONG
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
}`,s0=`#define STANDARD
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
}`,r0=`#define STANDARD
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
}`,n0=`#define TOON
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
}`,a0=`#define TOON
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
}`,o0=`uniform float size;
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
}`,l0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,u0=`uniform float rotation;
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
}`,d0=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Dp,alphahash_pars_fragment:Np,alphamap_fragment:Up,alphamap_pars_fragment:Fp,alphatest_fragment:Op,alphatest_pars_fragment:zp,aomap_fragment:kp,aomap_pars_fragment:Bp,batching_pars_vertex:Gp,batching_vertex:Vp,begin_vertex:Hp,beginnormal_vertex:Wp,bsdfs:jp,iridescence_fragment:qp,bumpmap_pars_fragment:Xp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:Jp,color_fragment:Qp,color_pars_fragment:$p,color_pars_vertex:ef,color_vertex:tf,common:sf,defaultnormal_vertex:rf,displacementmap_pars_vertex:nf,displacementmap_vertex:af,emissivemap_fragment:of,emissivemap_pars_fragment:lf,colorspace_fragment:hf,colorspace_pars_fragment:cf,envmap_fragment:uf,envmap_common_pars_fragment:df,envmap_pars_fragment:pf,envmap_pars_vertex:ff,envmap_physical_pars_fragment:Tf,envmap_vertex:mf,fog_vertex:gf,fog_pars_vertex:vf,fog_fragment:_f,fog_pars_fragment:xf,gradientmap_pars_fragment:Mf,lightmap_pars_fragment:yf,lights_lambert_fragment:Sf,lights_lambert_pars_fragment:wf,lights_pars_begin:bf,lights_toon_fragment:Ef,lights_toon_pars_fragment:Af,lights_phong_fragment:Rf,lights_phong_pars_fragment:Cf,lights_physical_fragment:Pf,lights_physical_pars_fragment:Lf,lights_fragment_begin:If,lights_fragment_maps:Df,lights_fragment_end:Nf,lightprobes_pars_fragment:Uf,logdepthbuf_fragment:Ff,logdepthbuf_pars_fragment:Of,logdepthbuf_pars_vertex:zf,logdepthbuf_vertex:kf,map_fragment:Bf,map_pars_fragment:Gf,map_particle_fragment:Vf,map_particle_pars_fragment:Hf,metalnessmap_fragment:Wf,metalnessmap_pars_fragment:jf,morphinstance_vertex:qf,morphcolor_vertex:Xf,morphnormal_vertex:Yf,morphtarget_pars_vertex:Kf,morphtarget_vertex:Zf,normal_fragment_begin:Jf,normal_fragment_maps:Qf,normal_pars_fragment:$f,normal_pars_vertex:em,normal_vertex:tm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:nm,iridescence_pars_fragment:am,opaque_fragment:om,packing:lm,premultiplied_alpha_fragment:hm,project_vertex:cm,dithering_fragment:um,dithering_pars_fragment:dm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:mm,shadowmap_pars_vertex:gm,shadowmap_vertex:vm,shadowmask_pars_fragment:_m,skinbase_vertex:xm,skinning_pars_vertex:Mm,skinning_vertex:ym,skinnormal_vertex:Sm,specularmap_fragment:wm,specularmap_pars_fragment:bm,tonemapping_fragment:Tm,tonemapping_pars_fragment:Em,transmission_fragment:Am,transmission_pars_fragment:Rm,uv_pars_fragment:Cm,uv_pars_vertex:Pm,uv_vertex:Lm,worldpos_vertex:Im,background_vert:Dm,background_frag:Nm,backgroundCube_vert:Um,backgroundCube_frag:Fm,cube_vert:Om,cube_frag:zm,depth_vert:km,depth_frag:Bm,distance_vert:Gm,distance_frag:Vm,equirect_vert:Hm,equirect_frag:Wm,linedashed_vert:jm,linedashed_frag:qm,meshbasic_vert:Xm,meshbasic_frag:Ym,meshlambert_vert:Km,meshlambert_frag:Zm,meshmatcap_vert:Jm,meshmatcap_frag:Qm,meshnormal_vert:$m,meshnormal_frag:e0,meshphong_vert:t0,meshphong_frag:i0,meshphysical_vert:s0,meshphysical_frag:r0,meshtoon_vert:n0,meshtoon_frag:a0,points_vert:o0,points_frag:l0,shadow_vert:h0,shadow_frag:c0,sprite_vert:u0,sprite_frag:d0},ge={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Oi={basic:{uniforms:Xt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Xt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Xt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Xt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Xt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Xt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Xt([ge.points,ge.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Xt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Xt([ge.common,ge.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Xt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Xt([ge.sprite,ge.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:Xt([ge.common,ge.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:Xt([ge.lights,ge.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Oi.physical={uniforms:Xt([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const Un={r:0,b:0,g:0},p0=new De,$h=new ze;$h.set(-1,0,0,0,1,0,0,0,1);function f0(n,e,t,i,s,r){const a=new Ne(0);let o=s===!0?0:1,l,h,c=null,u=0,d=null;function p(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){const M=x.backgroundBlurriness>0;S=e.get(S,M)}return S}function m(x){let S=!1;const M=p(x);M===null?g(a,o):M&&M.isColor&&(g(M,1),S=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,S){const M=p(S);M&&M.isCubeTexture?(h===void 0&&(h=new _t(new dr(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:$s(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply($h),h.material.toneMapped=qe.getTransfer(M.colorSpace)!==et,(c!==M||u!==M.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,c=M,u=M.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new _t(new ts(2,2),new Rt({name:"BackgroundMaterial",uniforms:$s(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=qe.getTransfer(M.colorSpace)!==et,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||u!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=M,u=M.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,S){x.getRGB(Un,zh(n)),t.buffers.color.setClear(Un.r,Un.g,Un.b,S,r)}function f(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:m,addToRenderList:_,dispose:f}}function m0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(D,U,k,L,W){let Y=!1;const R=u(D,L,k,U);r!==R&&(r=R,h(r.object)),Y=p(D,L,k,W),Y&&m(D,L,k,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(D,U,k,L),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function h(D){return n.bindVertexArray(D)}function c(D){return n.deleteVertexArray(D)}function u(D,U,k,L){const W=L.wireframe===!0;let Y=i[U.id];Y===void 0&&(Y={},i[U.id]=Y);const R=D.isInstancedMesh===!0?D.id:0;let j=Y[R];j===void 0&&(j={},Y[R]=j);let V=j[k.id];V===void 0&&(V={},j[k.id]=V);let K=V[W];return K===void 0&&(K=d(l()),V[W]=K),K}function d(D){const U=[],k=[],L=[];for(let W=0;W<t;W++)U[W]=0,k[W]=0,L[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:L,object:D,attributes:{},index:null}}function p(D,U,k,L){const W=r.attributes,Y=U.attributes;let R=0;const j=k.getAttributes();for(const V in j)if(j[V].location>=0){const K=W[V];let ie=Y[V];if(ie===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor)),K===void 0||K.attribute!==ie||ie&&K.data!==ie.data)return!0;R++}return r.attributesNum!==R||r.index!==L}function m(D,U,k,L){const W={},Y=U.attributes;let R=0;const j=k.getAttributes();for(const V in j)if(j[V].location>=0){let K=Y[V];K===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(K=D.instanceColor));const ie={};ie.attribute=K,K&&K.data&&(ie.data=K.data),W[V]=ie,R++}r.attributes=W,r.attributesNum=R,r.index=L}function _(){const D=r.newAttributes;for(let U=0,k=D.length;U<k;U++)D[U]=0}function g(D){f(D,0)}function f(D,U){const k=r.newAttributes,L=r.enabledAttributes,W=r.attributeDivisors;k[D]=1,L[D]===0&&(n.enableVertexAttribArray(D),L[D]=1),W[D]!==U&&(n.vertexAttribDivisor(D,U),W[D]=U)}function x(){const D=r.newAttributes,U=r.enabledAttributes;for(let k=0,L=U.length;k<L;k++)U[k]!==D[k]&&(n.disableVertexAttribArray(k),U[k]=0)}function S(D,U,k,L,W,Y,R){R===!0?n.vertexAttribIPointer(D,U,k,W,Y):n.vertexAttribPointer(D,U,k,L,W,Y)}function M(D,U,k,L){_();const W=L.attributes,Y=k.getAttributes(),R=U.defaultAttributeValues;for(const j in Y){const V=Y[j];if(V.location>=0){let K=W[j];if(K===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){const ie=K.normalized,Ee=K.itemSize,Ue=e.get(K);if(Ue===void 0)continue;const J=Ue.buffer,oe=Ue.type,ye=Ue.bytesPerElement,Re=oe===n.INT||oe===n.UNSIGNED_INT||K.gpuType===aa;if(K.isInterleavedBufferAttribute){const me=K.data,_e=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Qe=K.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let ke=0;ke<V.locationSize;ke++)f(V.location+ke,me.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ke=0;ke<V.locationSize;ke++)g(V.location+ke);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ke=0;ke<V.locationSize;ke++)S(V.location+ke,Ee/V.locationSize,oe,ie,_e*ye,(Qe+Ee/V.locationSize*ke)*ye,Re)}else{if(K.isInstancedBufferAttribute){for(let me=0;me<V.locationSize;me++)f(V.location+me,K.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let me=0;me<V.locationSize;me++)g(V.location+me);n.bindBuffer(n.ARRAY_BUFFER,J);for(let me=0;me<V.locationSize;me++)S(V.location+me,Ee/V.locationSize,oe,ie,Ee*ye,Ee/V.locationSize*me*ye,Re)}}else if(R!==void 0){const ie=R[j];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(V.location,ie);break;case 3:n.vertexAttrib3fv(V.location,ie);break;case 4:n.vertexAttrib4fv(V.location,ie);break;default:n.vertexAttrib1fv(V.location,ie)}}}}x()}function E(){P();for(const D in i){const U=i[D];for(const k in U){const L=U[k];for(const W in L){const Y=L[W];for(const R in Y)c(Y[R].object),delete Y[R];delete L[W]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;const U=i[D.id];for(const k in U){const L=U[k];for(const W in L){const Y=L[W];for(const R in Y)c(Y[R].object),delete Y[R];delete L[W]}}delete i[D.id]}function v(D){for(const U in i){const k=i[U];for(const L in k){const W=k[L];if(W[D.id]===void 0)continue;const Y=W[D.id];for(const R in Y)c(Y[R].object),delete Y[R];delete W[D.id]}}}function b(D){for(const U in i){const k=i[U],L=D.isInstancedMesh===!0?D.id:0,W=k[L];if(W!==void 0){for(const Y in W){const R=W[Y];for(const j in R)c(R[j].object),delete R[j];delete W[Y]}delete k[L],Object.keys(k).length===0&&delete i[U]}}}function P(){C(),a=!0,r!==s&&(r=s,h(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function g0(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,c){c!==0&&(n.drawArraysInstanced(i,l,h,c),t.update(h,i,c))}function o(l,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let u=0;for(let d=0;d<c;d++)u+=h[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function v0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Jt&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const b=v===Wt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Zt&&v!==pi&&!b&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const c=l(h);c!==h&&(be("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,maxSamples:E,samples:T}}function _0(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new hs,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,p){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,f=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?c(null):h();else{const x=r?0:i,S=x*4;let M=f.clippingState||null;l.value=M,M=c(m,d,S,p);for(let E=0;E!==S;++E)M[E]=t[E];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(u,d,p,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const f=p+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,M=p;S!==_;++S,M+=4)a.copy(u[S]).applyMatrix4(x,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}class Io extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Nh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dr(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Ds});r.uniforms.tEquirect.value=t;const a=new _t(s,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=$e),new Co(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const ec=256,x0=3,M0=20,tc=256,ic=16,y0=3,S0=new z,w0=new Ne;class qn{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Co(1,10,null),this._boxMesh=new _t(new dr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=S0}=r,l=this._renderer;this._setSize(a);const h=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(w0));const g=new Co(i,s,c);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,e.background=_,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ec,Yl(e))}_fromTexture(e,t){e.mapping===Us||e.mapping===vr?this._setSize(e.image.length===0?ec:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=sc(e,!1,!1),i=Math.log2(e)-x0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Us||e.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=nc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b0(),this._integrationMaterial=T0());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ic);for(let a=0;a<=i;a++){const o=qn.lodToRoughness(a,i);if(a>i-y0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(tc*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E0());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function sc(n,e,t){return new Io(n,{minFilter:di,generateMipmaps:e,type:Wt,colorSpace:Qt,depthBuffer:t})}function zr(n,e,t){return new Rt({name:n,uniforms:e,vertexShader:Be.cube_vert,fragmentShader:t,side:Kt,blending:Ds,depthTest:!1,depthWrite:!1})}function b0(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tc}u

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
	`)}function T0(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ic}},`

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
	`)}function E0(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M0}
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
	`)}function rc(){return zr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nc(){return zr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function A0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===ra||p===na)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new Io(m.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",h),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,m=p===ra||p===na,_=p===Us||p===vr;if(m||_){let g=t.get(d);const f=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new qn(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const x=d.image;return m&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new qn(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function o(d,p){return p===ra?d.mapping=Us:p===na&&(d.mapping=vr),d}function l(d){let p=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&p++;return p===m}function h(d){const p=d.target;p.removeEventListener("dispose",h);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function R0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Os("WebGLRenderer: "+i+" extension not supported."),s}}}function C0(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const _=r.get(m);_&&(e.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function h(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function c(m){const _=m.attributes;for(const g in _)e.update(_[g],n.ARRAY_BUFFER)}function u(m){const _=m.index,g=m.attributes.position;let f=0;if(g===void 0)return;const x=_!==null?_.array.length:g.array.length/3-1,S=g.count>=65535?uh:ch,M=new S(Math.ceil(x/3)*6,1),E=M.array;if(_!==null){const v=_.array;f=_.version;for(let b=0,P=0;b<x;b+=3){const C=v[b+0],D=v[b+1],U=v[b+2];E[P++]=C,E[P++]=D,E[P++]=D,E[P++]=U,E[P++]=U,E[P++]=C}}else{f=g.version;for(let v=0,b=0;v<x;v+=3){const P=v+0,C=v+1,D=v+2;E[b++]=P,E[b++]=C,E[b++]=C,E[b++]=D,E[b++]=D,E[b++]=P}}M.version=f;const T=r.get(m);T&&e.remove(T),r.set(m,M)}function d(m){const _=r.get(m);if(_){const g=m.index;g!==null&&_.version<g.version&&u(m)}else u(m);return r.get(m)}function p(){for(const m in s){const _=s[m].deref();_!==void 0&&l(_)}}return{get:h,update:c,getWireframeAttribute:d,dispose:p}}function P0(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function h(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*a,p),t.update(d,i,p))}function c(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_];t.update(m,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function L0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function I0(n,e,t){const i=new WeakMap,s=new Ge;function r(a,o,l){const h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let p=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let M=0;m===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let E=o.attributes.position.count*M,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const v=new Float32Array(E*T*4*u),b=new Ql(v,E,T,u);b.type=pi,b.needsUpdate=!0;const P=M*4;for(let C=0;C<u;C++){const D=f[C],U=x[C],k=S[C],L=E*T*4*C;for(let W=0;W<D.count;W++){const Y=W*P;m===!0&&(s.fromBufferAttribute(D,W),v[L+Y+0]=s.x,v[L+Y+1]=s.y,v[L+Y+2]=s.z,v[L+Y+3]=0),_===!0&&(s.fromBufferAttribute(U,W),v[L+Y+4]=s.x,v[L+Y+5]=s.y,v[L+Y+6]=s.z,v[L+Y+7]=0),g===!0&&(s.fromBufferAttribute(k,W),v[L+Y+8]=s.x,v[L+Y+9]=s.y,v[L+Y+10]=s.z,v[L+Y+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new Ie(E,T)},i.set(o,d),o.addEventListener("dispose",p)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];const m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function D0(n,e,t,i,s){let r=new WeakMap;function a(h){const c=s.render.frame,u=h.geometry,d=e.get(h,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){const p=h.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return d}function o(){r=new WeakMap}function l(h){const c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}const N0={[xl]:"LINEAR_TONE_MAPPING",[Ml]:"REINHARD_TONE_MAPPING",[yl]:"CINEON_TONE_MAPPING",[Sl]:"ACES_FILMIC_TONE_MAPPING",[bl]:"AGX_TONE_MAPPING",[Tl]:"NEUTRAL_TONE_MAPPING",[wl]:"CUSTOM_TONE_MAPPING"};function U0(n,e,t,i,s,r){const a=new jt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,h=null;const c=new xt;c.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new St([0,2,0,0,2,0],2));const u=new Yd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new _t(c,u),p=new Nn(-1,1,1,-1,0,1);let m=null,_=null,g=!1,f,x=null,S=[],M=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let v=0;v<S.length;v++){const b=S[v];b.setSize&&b.setSize(E,T)}},this.setEffects=function(E){S=E,M=S.length>0&&S[0].isRenderPass===!0;const T=a.width,v=a.height;S.length>0&&o===null&&(o=new jt(T,v,{type:Wt,depthBuffer:!1,stencilBuffer:!1}),l=new jt(T,v,{type:Wt,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&S.some(P=>P.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&h===null&&(h=new Cs(T,v),r===!0&&(h.format=rs,h.type=Fs)),a.dispose(),a.depthTexture=b?h:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let P=0;P<S.length;P++){const C=S[P];C.setSize&&C.setSize(T,v),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(E,T){if(g||E.toneMapping===Li&&S.length===0)return!1;if(x=T,T!==null){const v=T.width,b=T.height;(a.width!==v||a.height!==b)&&this.setSize(v,b)}return M===!1&&E.setRenderTarget(a),f=E.toneMapping,E.toneMapping=Li,!0},this.hasRenderPass=function(){return M},this.end=function(E,T){E.toneMapping=f,g=!0;let v=a,b=o;for(let P=0;P<S.length;P++){const C=S[P];C.enabled!==!1&&(C.render(E,b,v,T),C.needsSwap!==!1&&(v=b,b=b===o?l:o))}if(m!==E.outputColorSpace||_!==E.toneMapping){m=E.outputColorSpace,_=E.toneMapping,u.defines={},qe.getTransfer(m)===et&&(u.defines.SRGB_TRANSFER="");const P=N0[_];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(x),E.render(d,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}const ac=new wt,oc=new Cs(1,1),lc=new Uh(1),hc=new Ql,cc=new vd,uc=new Nh,dc=[],pc=[],fc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function or(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=dc[s];if(r===void 0&&(r=new Float32Array(s),dc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ct(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fn(n,e){let t=pc[e];t===void 0&&(t=new Int32Array(e),pc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function F0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function O0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2fv(this.addr,e),Pt(t,e)}}function z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;n.uniform3fv(this.addr,e),Pt(t,e)}}function k0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4fv(this.addr,e),Pt(t,e)}}function B0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;gc.set(i),n.uniformMatrix2fv(this.addr,!1,gc),Pt(t,i)}}function G0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;mc.set(i),n.uniformMatrix3fv(this.addr,!1,mc),Pt(t,i)}}function V0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;fc.set(i),n.uniformMatrix4fv(this.addr,!1,fc),Pt(t,i)}}function H0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function W0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2iv(this.addr,e),Pt(t,e)}}function j0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3iv(this.addr,e),Pt(t,e)}}function q0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4iv(this.addr,e),Pt(t,e)}}function X0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Y0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2uiv(this.addr,e),Pt(t,e)}}function K0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3uiv(this.addr,e),Pt(t,e)}}function Z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4uiv(this.addr,e),Pt(t,e)}}function On(n){return n.version===0&&(n.compareFunction=Vl,n.needsUpdate=!0),n}function J0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=On(oc):r=ac,t.setTexture2D(e||r,s)}function Q0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cc,s)}function $0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=On(lc):r=uc,t.setTextureCube(e||r,s)}function eg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hc,s)}function tg(n){switch(n){case 5126:return F0;case 35664:return O0;case 35665:return z0;case 35666:return k0;case 35674:return B0;case 35675:return G0;case 35676:return V0;case 5124:case 35670:return H0;case 35667:case 35671:return W0;case 35668:case 35672:return j0;case 35669:case 35673:return q0;case 5125:return X0;case 36294:return Y0;case 36295:return K0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return eg}}function ig(n,e){n.uniform1fv(this.addr,e)}function sg(n,e){const t=or(e,this.size,2);n.uniform2fv(this.addr,t)}function rg(n,e){const t=or(e,this.size,3);n.uniform3fv(this.addr,t)}function ng(n,e){const t=or(e,this.size,4);n.uniform4fv(this.addr,t)}function ag(n,e){const t=or(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function og(n,e){const t=or(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function lg(n,e){const t=or(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hg(n,e){n.uniform1iv(this.addr,e)}function cg(n,e){n.uniform2iv(this.addr,e)}function ug(n,e){n.uniform3iv(this.addr,e)}function dg(n,e){n.uniform4iv(this.addr,e)}function pg(n,e){n.uniform1uiv(this.addr,e)}function fg(n,e){n.uniform2uiv(this.addr,e)}function mg(n,e){n.uniform3uiv(this.addr,e)}function gg(n,e){n.uniform4uiv(this.addr,e)}function vg(n,e,t){const i=this.cache,s=e.length,r=Fn(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=On(oc):a=ac;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function _g(n,e,t){const i=this.cache,s=e.length,r=Fn(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cc,r[a])}function xg(n,e,t){const i=this.cache,s=e.length,r=Fn(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=On(lc):a=uc;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Mg(n,e,t){const i=this.cache,s=e.length,r=Fn(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hc,r[a])}function yg(n){switch(n){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ng;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return hg;case 35667:case 35671:return cg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return pg;case 36294:return fg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return Mg}}class Sg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tg(t.type)}}class wg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yg(t.type)}}class bg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function vc(n,e){n.seq.push(e),n.map[e.id]=e}function Tg(n,e,t){const i=n.name,s=i.length;for(Do.lastIndex=0;;){const r=Do.exec(i),a=Do.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){vc(t,h===void 0?new Sg(o,n,e):new wg(o,n,e));break}else{let c=t.map[o];c===void 0&&(c=new bg(o),vc(t,c)),t=c}}}class zn{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Tg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function _c(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Eg=37297;let Ag=0;function Rg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const xc=new ze;function Cg(n){qe._getMatrix(xc,qe.workingColorSpace,n);const e=`mat3( ${xc.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(n)){case en:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Mc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Rg(n.getShaderSource(e),a)}else return s}function Pg(n,e){const t=Cg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Lg={[xl]:"Linear",[Ml]:"Reinhard",[yl]:"Cineon",[Sl]:"ACESFilmic",[bl]:"AgX",[Tl]:"Neutral",[wl]:"Custom"};function Ig(n,e){const t=Lg[e];return t===void 0?(be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const kn=new z;function Dg(){qe.getLuminanceCoefficients(kn);const n=kn.x.toFixed(4),e=kn.y.toFixed(4),t=kn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function Ug(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function kr(n){return n!==""}function yc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Og=/^[ \t]*#include +<([\w\d./]+)>/gm;function No(n){return n.replace(Og,zg)}function zg(n,e){const t=Be[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return No(t)}const kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wc(n){return n.replace(kg,Bg)}function Bg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Gg={[jr]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function Vg(n){return Gg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Hg={[vr]:"ENVMAP_MODE_REFRACTION"};function Wg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Hg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const jg={[_l]:"ENVMAP_BLENDING_MULTIPLY",[Iu]:"ENVMAP_BLENDING_MIX",[Du]:"ENVMAP_BLENDING_ADD"};function qg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":jg[n.combine]||"ENVMAP_BLENDING_NONE"}function Xg(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Vg(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Wg(t),u=qg(t),d=Ng(t),p=Ug(r),m=s.createProgram();let _,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(kr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(kr).join(`
`),g.length>0&&(g+=`
`)):(_=[bc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),g=[bc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Be.tonemapping_pars_fragment:"",t.toneMapping!==Li?Ig("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,Pg("linearToOutputTexel",t.outputColorSpace),Dg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),a=No(a),a=yc(a,t),a=Sc(a,t),o=No(o),o=yc(o,t),o=Sc(o,t),a=wc(a),o=wc(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=f+_+a,S=f+g+o,M=_c(s,s.VERTEX_SHADER,x),E=_c(s,s.FRAGMENT_SHADER,S);s.attachShader(m,M),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(C){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(E)||"",L=D.trim(),W=U.trim(),Y=k.trim();let R=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,E);else{const V=Mc(s,M,"vertex"),K=Mc(s,E,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+V+`
`+K)}else L!==""?be("WebGLProgram: Program Info Log:",L):(W===""||Y==="")&&(j=!1);j&&(C.diagnostics={runnable:R,programLog:L,vertexShader:{log:W,prefix:_},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(M),s.deleteShader(E),v=new zn(s,m),b=Fg(s,m)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,Eg)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ag++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}let Yg=0;class Kg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Zg(e),t.set(e,i)),i}}class Zg{constructor(e){this.id=Yg++,this.code=e,this.usedTimes=0}}function Jg(n){return n===ys||n===Qr||n===$r}function Qg(n,e,t,i,s,r){const a=new th,o=new Kg,l=new Set,h=[],c=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,P,C,D,U){const k=C.fog,L=D.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,R=e.get(v.envMap||W,Y),j=d[v.type];let V=i.precision;v.precision!==null&&(V=i.getMaxPrecision(v.precision),V!==v.precision&&be("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));const K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ie=K!==void 0?K.length:0;let Ee=0;L.morphAttributes.position!==void 0&&(Ee=1),L.morphAttributes.normal!==void 0&&(Ee=2),L.morphAttributes.color!==void 0&&(Ee=3);let Ue,J,oe,ye;if(j){const xe=Oi[j];Ue=xe.vertexShader,J=xe.fragmentShader}else{Ue=v.vertexShader,J=v.fragmentShader;const xe=o.getVertexShaderStage(v),ot=o.getFragmentShaderStage(v);o.update(v,xe,ot),oe=xe.id,ye=ot.id}const Re=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),_e=D.isInstancedMesh===!0,Qe=D.isBatchedMesh===!0,ke=!!v.map,He=!!v.matcap,bt=!!R,Ft=bt&&R.isPMREMTexture===!0,ii=!!v.aoMap,Tt=!!v.lightMap,Yt=!!v.bumpMap&&v.wireframe===!1,dt=!!v.normalMap,Pi=!!v.displacementMap,Dt=!!v.emissiveMap,li=!!v.metalnessMap,hi=!!v.roughnessMap,ci=v.anisotropy>0,F=v.clearcoat>0,ui=v.diffuseRoughness>0,ht=v.dispersion>0,ct=v.retroreflectivity>0,le=v.iridescence>0,Et=v.sheen>0,Pe=v.transmission>0,Oe=ci&&!!v.anisotropyMap,A=F&&!!v.clearcoatMap,y=F&&!!v.clearcoatNormalMap,H=F&&!!v.clearcoatRoughnessMap,se=ui&&!!v.diffuseRoughnessMap,Z=le&&!!v.iridescenceMap,pe=le&&!!v.iridescenceThicknessMap,he=Et&&!!v.sheenColorMap,O=Et&&!!v.sheenRoughnessMap,$=!!v.specularMap,ve=!!v.specularColorMap,I=!!v.specularIntensityMap,X=Pe&&!!v.transmissionMap,te=Pe&&!!v.thicknessMap,ne=!!v.gradientMap,ce=!!v.alphaMap,ae=v.alphaTest>0,Ae=!!v.alphaHash,ue=!!v.extensions;let we=Li;v.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(we=n.toneMapping);const Le=Ft?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,Xe={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:Ue,fragmentShader:J,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:Qe,batchingColor:Qe&&D._colorsTexture!==null,instancing:_e,instancingColor:_e&&D.instanceColor!==null,instancingMorph:_e&&D.morphTexture!==null,outputColorSpace:Re===null?n.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ke,matcap:He,envMap:bt,envMapMode:bt&&R.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?Le.length-1:null,envMapSize:Ft?Le[0].width:null,aoMap:ii,lightMap:Tt,bumpMap:Yt,normalMap:dt,displacementMap:Pi,emissiveMap:Dt,normalMapObjectSpace:dt&&v.normalMapType===zu,normalMapTangentSpace:dt&&v.normalMapType===ja,packedNormalMap:dt&&v.normalMapType===ja&&Jg(v.normalMap.format),metalnessMap:li,roughnessMap:hi,anisotropy:ci,anisotropyMap:Oe,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:ui,diffuseRoughnessMap:se,dispersion:ht,retroreflection:ct,iridescence:le,iridescenceMap:Z,iridescenceThicknessMap:pe,sheen:Et,sheenColorMap:he,sheenRoughnessMap:O,specularMap:$,specularColorMap:ve,specularIntensityMap:I,transmission:Pe,transmissionMap:X,thicknessMap:te,gradientMap:ne,opaque:v.transparent===!1&&v.blending===mr&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:ae,alphaHash:Ae,combine:v.combine,mapUv:ke&&p(v.map.channel),aoMapUv:ii&&p(v.aoMap.channel),lightMapUv:Tt&&p(v.lightMap.channel),bumpMapUv:Yt&&p(v.bumpMap.channel),normalMapUv:dt&&p(v.normalMap.channel),displacementMapUv:Pi&&p(v.displacementMap.channel),emissiveMapUv:Dt&&p(v.emissiveMap.channel),metalnessMapUv:li&&p(v.metalnessMap.channel),roughnessMapUv:hi&&p(v.roughnessMap.channel),anisotropyMapUv:Oe&&p(v.anisotropyMap.channel),clearcoatMapUv:A&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:O&&p(v.sheenRoughnessMap.channel),specularMapUv:$&&p(v.specularMap.channel),specularColorMapUv:ve&&p(v.specularColorMap.channel),specularIntensityMapUv:I&&p(v.specularIntensityMap.channel),transmissionMapUv:X&&p(v.transmissionMap.channel),thicknessMapUv:te&&p(v.thicknessMap.channel),alphaMapUv:ce&&p(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(dt||ci),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(ke||ce),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&dt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ee,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:ke&&v.map.isVideoTexture===!0&&qe.getTransfer(v.map.colorSpace)===et,decodeVideoTextureEmissive:Dt&&v.emissiveMap.isVideoTexture===!0&&qe.getTransfer(v.emissiveMap.colorSpace)===et,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===si,flipSided:v.side===Kt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ue&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&v.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function _(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)b.push(P),b.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(g(b,v),f(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function f(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){const b=d[v.type];let P;if(b){const C=Oi[b];P=jd.clone(C.uniforms)}else P=v.uniforms;return P}function S(v,b){let P=c.get(b);return P!==void 0?++P.usedTimes:(P=new Xg(n,b,v,s),h.push(P),c.set(b,P)),P}function M(v){if(--v.usedTimes===0){const b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),c.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:T}}function $g(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?n.z-e.z:n.id-e.id}function Tc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ec(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,_,g,f){let x=n[e];return x===void 0?(x={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:f},n[e]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=m,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=g,x.group=f),e++,x}function l(d,p,m,_,g,f,x){x.reversedDepth===!0&&(g=-g);const S=o(d,p,m,_,g,f);m.transmission>0?i.push(S):m.transparent===!0?s.push(S):t.push(S)}function h(d,p,m,_,g,f){const x=o(d,p,m,_,g,f);m.transmission>0?i.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function c(d,p){t.length>1&&t.sort(d||ev),i.length>1&&i.sort(p||Tc),s.length>1&&s.sort(p||Tc)}function u(){for(let d=e,p=n.length;d<p;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:u,sort:c}}function tv(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Ec,n.set(i,[a])):s>=r.length?(a=new Ec,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function iv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ne};break;case"SpotLight":t={position:new z,direction:new z,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function sv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let rv=0;function nv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function av(n){const e=new iv,t=sv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new z);const s=new z,r=new De,a=new De;function o(h){let c=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let p=0,m=0,_=0,g=0,f=0,x=0,S=0,M=0,E=0,T=0,v=0,b=0,P=0,C=0;h.sort(nv);for(let U=0,k=h.length;U<k;U++){const L=h[U],W=L.color,Y=L.intensity,R=L.distance;let j=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ys?j=L.shadow.map.texture:j=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=W.r*Y,u+=W.g*Y,d+=W.b*Y;else if(L.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(L.sh.coefficients[V],Y);C++}else if(L.isSunLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,ie=t.get(L);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[m]=ie,i.sunShadowMap[m]=j;const Ee=K.getViewportCount();for(let Ue=0;Ue<Ee;Ue++)i.sunShadowMatrix[_+Ue]=K.getMatrix(Ue),i.sunShadowCascade[_+Ue]=K._cascadeData[Ue];_+=Ee,m++}i.sun[p]=V,p++}else if(L.isDirectionalLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,ie=t.get(L);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,i.directionalShadow[g]=ie,i.directionalShadowMap[g]=j,i.directionalShadowMatrix[g]=L.shadow.matrix,E++}i.directional[g]=V,g++}else if(L.isSpotLight){const V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(W).multiplyScalar(Y),V.distance=R,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,i.spot[x]=V;const K=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,K.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[x]=K.matrix,L.castShadow){const ie=t.get(L);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,i.spotShadow[x]=ie,i.spotShadowMap[x]=j,v++}x++}else if(L.isRectAreaLight){const V=e.get(L);V.color.copy(W).multiplyScalar(Y),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=V,S++}else if(L.isPointLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){const K=L.shadow,ie=t.get(L);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,ie.shadowCameraNear=K.camera.near,ie.shadowCameraFar=K.camera.far,i.pointShadow[f]=ie,i.pointShadowMap[f]=j,i.pointShadowMatrix[f]=L.shadow.matrix,T++}i.point[f]=V,f++}else if(L.isHemisphereLight){const V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(Y),V.groundColor.copy(L.groundColor).multiplyScalar(Y),i.hemi[M]=V,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;const D=i.hash;(D.sunLength!==p||D.directionalLength!==g||D.pointLength!==f||D.spotLength!==x||D.rectAreaLength!==S||D.hemiLength!==M||D.numSunShadows!==m||D.numDirectionalShadows!==E||D.numPointShadows!==T||D.numSpotShadows!==v||D.numSpotMaps!==b||D.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=g,i.spot.length=x,i.rectArea.length=S,i.point.length=f,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,D.sunLength=p,D.directionalLength=g,D.pointLength=f,D.spotLength=x,D.rectAreaLength=S,D.hemiLength=M,D.numSunShadows=m,D.numDirectionalShadows=E,D.numPointShadows=T,D.numSpotShadows=v,D.numSpotMaps=b,D.numLightProbes=C,i.version=rv++)}function l(h,c){let u=0,d=0,p=0,m=0,_=0,g=0;const f=c.matrixWorldInverse;for(let x=0,S=h.length;x<S;x++){const M=h[x];if(M.isSunLight){const E=i.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),u++}else if(M.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),d++}else if(M.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),m++}else if(M.isRectAreaLight){const E=i.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){const E=i.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:i}}function Ac(n){const e=new av(n),t=[],i=[],s=[];function r(u){c.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function ov(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ac(n),e.set(s,[o])):r>=a.length?(o=new Ac(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cv=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],uv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Rc=new De,Br=new z,Uo=new z;function dv(n,e,t){let i=new Qs;const s=new Ie,r=new Ie,a=new Ge,o=new Kd,l=new Zd,h={},c=t.maxTextureSize,u={[Gi]:Kt,[Kt]:Gi,[si]:si},d=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:lv,fragmentShader:hv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new xt;m.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new _t(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let f=this.type;this.render=function(T,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===pu&&(be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jr);const P=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ds),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const k=f!==this.type;k&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(W=>W.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,W=T.length;L<W;L++){const Y=T[L],R=Y.shadow;if(R===void 0){be("WebGLShadowMap:",Y,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);const j=R.getFrameExtents();s.multiply(j),r.copy(R.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/j.x),s.x=r.x*j.x,R.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/j.y),s.y=r.y*j.y,R.mapSize.y=r.y));const V=n.state.buffers.depth.getReversed();if(R.camera._reversedDepth=V,R.map===null||k===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===fr){if(Y.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new jt(s.x,s.y,{format:ys,type:Wt,minFilter:$e,magFilter:$e,generateMipmaps:!1}),R.map.texture.name=Y.name+".shadowMap",R.map.depthTexture=new Cs(s.x,s.y,pi),R.map.depthTexture.name=Y.name+".shadowMapDepth",R.map.depthTexture.format=ss,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=vt,R.map.depthTexture.magFilter=vt}else Y.isPointLight?(R.map=new Io(s.x),R.map.depthTexture=new Uh(s.x,Ii)):(R.map=new jt(s.x,s.y),R.map.depthTexture=new Cs(s.x,s.y,Ii)),R.map.depthTexture.name=Y.name+".shadowMap",R.map.depthTexture.format=ss,this.type===jr?(R.map.depthTexture.compareFunction=V?Gl:Bl,R.map.depthTexture.minFilter=$e,R.map.depthTexture.magFilter=$e):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=vt,R.map.depthTexture.magFilter=vt);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);const K=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();Y.isPointLight!==!0&&R.updateMatrices(Y,b);const ie=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:b.layers;for(let Ee=0;Ee<K;Ee++){const Ue=R.getCamera(Ee);if(Y.isPointLight){const J=R.camera,oe=R.matrix,ye=Y.distance||J.far;ye!==J.far&&(J.far=ye,J.updateProjectionMatrix()),Br.setFromMatrixPosition(Y.matrixWorld),J.position.copy(Br),Uo.copy(J.position),Uo.add(cv[Ee]),J.up.copy(uv[Ee]),J.lookAt(Uo),J.updateMatrixWorld(),oe.makeTranslation(-Br.x,-Br.y,-Br.z),Rc.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),R._frustum.setFromProjectionMatrix(Rc,J.coordinateSystem,J.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)n.setRenderTarget(R.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(R.map),n.clear());const J=R.getViewport(Ee);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(a)}i=R.getFrustum(Ee),M(v,b,Ue,Y,ie,this.type)}R.isPointLightShadow!==!0&&this.type===fr&&x(R,b),R.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(P,C,D)};function x(T,v){const b=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new jt(s.x,s.y,{format:ys,type:Wt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(v,null,b,d,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(v,null,b,p,_,null)}function S(T,v,b,P){let C=null;const D=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const U=C.uuid,k=v.uuid;let L=h[U];L===void 0&&(L={},h[U]=L);let W=L[k];W===void 0&&(W=C.clone(),L[k]=W,v.addEventListener("dispose",E)),C=W}if(C.visible=v.visible,C.wireframe=v.wireframe,P===fr?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:u[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const U=n.properties.get(C);U.light=b}return C}function M(T,v,b,P,C,D){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===fr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const k=e.update(T),L=T.material;if(Array.isArray(L)){const W=k.groups;for(let Y=0,R=W.length;Y<R;Y++){const j=W[Y],V=L[j.materialIndex];if(V&&V.visible){const K=S(T,V,P,D);T.onBeforeShadow(n,T,v,b,k,K,j),n.renderBufferDirect(b,null,k,K,T,j),T.onAfterShadow(n,T,v,b,k,K,j)}}}else if(L.visible){const W=S(T,L,P,D);T.onBeforeShadow(n,T,v,b,k,W,null),n.renderBufferDirect(b,null,k,W,T,null),T.onAfterShadow(n,T,v,b,k,W,null)}}const U=T.children;for(let k=0,L=U.length;k<L;k++)M(U[k],v,b,P,C,D)}function E(T){T.target.removeEventListener("dispose",E);for(const v in h){const b=h[v],P=T.target.uuid;P in b&&(b[P].dispose(),delete b[P])}}}function pv(n,e){function t(){let I=!1;const X=new Ge;let te=null;const ne=new Ge(0,0,0,0);return{setMask:function(ce){te!==ce&&!I&&(n.colorMask(ce,ce,ce,ce),te=ce)},setLocked:function(ce){I=ce},setClear:function(ce,ae,Ae,ue,we){we===!0&&(ce*=ue,ae*=ue,Ae*=ue),X.set(ce,ae,Ae,ue),ne.equals(X)===!1&&(n.clearColor(ce,ae,Ae,ue),ne.copy(X))},reset:function(){I=!1,te=null,ne.set(-1,0,0,0)}}}function i(){let I=!1,X=!1,te=null,ne=null,ce=null;return{setReversed:function(ae){if(X!==ae){const Ae=e.get("EXT_clip_control");ae?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),X=ae;const ue=ce;ce=null,this.setClear(ue)}},getReversed:function(){return X},setTest:function(ae){ae?me(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(ae){te!==ae&&!I&&(n.depthMask(ae),te=ae)},setFunc:function(ae){if(X&&(ae=Ku[ae]),ne!==ae){switch(ae){case Jn:n.depthFunc(n.NEVER);break;case Qn:n.depthFunc(n.ALWAYS);break;case $n:n.depthFunc(n.LESS);break;case gr:n.depthFunc(n.LEQUAL);break;case ea:n.depthFunc(n.EQUAL);break;case ta:n.depthFunc(n.GEQUAL);break;case ia:n.depthFunc(n.GREATER);break;case sa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ne=ae}},setLocked:function(ae){I=ae},setClear:function(ae){ce!==ae&&(ce=ae,X&&(ae=1-ae),n.clearDepth(ae))},reset:function(){I=!1,te=null,ne=null,ce=null,X=!1}}}function s(){let I=!1,X=null,te=null,ne=null,ce=null,ae=null,Ae=null,ue=null,we=null;return{setTest:function(Le){I||(Le?me(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(Le){X!==Le&&!I&&(n.stencilMask(Le),X=Le)},setFunc:function(Le,Xe,xe){(te!==Le||ne!==Xe||ce!==xe)&&(n.stencilFunc(Le,Xe,xe),te=Le,ne=Xe,ce=xe)},setOp:function(Le,Xe,xe){(ae!==Le||Ae!==Xe||ue!==xe)&&(n.stencilOp(Le,Xe,xe),ae=Le,Ae=Xe,ue=xe)},setLocked:function(Le){I=Le},setClear:function(Le){we!==Le&&(n.clearStencil(Le),we=Le)},reset:function(){I=!1,X=null,te=null,ne=null,ce=null,ae=null,Ae=null,ue=null,we=null}}}const r=new t,a=new i,o=new s;let l={};const h=new WeakMap;let c={},u={},d={},p=new WeakMap,m=[],_=null,g=!1,f=null,x=null,S=null,M=null,E=null,T=null,v=null,b=new Ne(0,0,0),P=0,C=!1,D=null,U=null,k=null,L=null,W=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let R=!1,j=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),R=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),R=j>=2);let K=null,ie={};const Ee=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),J=new Ge().fromArray(Ee),oe=new Ge().fromArray(Ue);function ye(I,X,te,ne){const ce=new Uint8Array(4),ae=n.createTexture();n.bindTexture(I,ae),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<te;Ae++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,ne,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(X+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return ae}const Re={};Re[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(n.DEPTH_TEST),a.setFunc(gr),Yt(!1),dt(pl),me(n.CULL_FACE),ii(Ds);function me(I){c[I]!==!0&&(n.enable(I),c[I]=!0)}function _e(I){c[I]!==!1&&(n.disable(I),c[I]=!1)}function Qe(I,X){return d[I]!==X?(n.bindFramebuffer(I,X),d[I]=X,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=X),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=X),!0):!1}function ke(I,X){let te=m,ne=!1;if(I){te=p.get(X),te===void 0&&(te=[],p.set(X,te));const ce=I.textures;if(te.length!==ce.length||te[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Ae=ce.length;ae<Ae;ae++)te[ae]=n.COLOR_ATTACHMENT0+ae;te.length=ce.length,ne=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ne=!0);ne&&n.drawBuffers(te)}function He(I){return _!==I?(n.useProgram(I),_=I,!0):!1}const bt={[Ns]:n.FUNC_ADD,[mu]:n.FUNC_SUBTRACT,[gu]:n.FUNC_REVERSE_SUBTRACT};bt[vu]=n.MIN,bt[_u]=n.MAX;const Ft={[xu]:n.ZERO,[Mu]:n.ONE,[yu]:n.SRC_COLOR,[gl]:n.SRC_ALPHA,[Au]:n.SRC_ALPHA_SATURATE,[Tu]:n.DST_COLOR,[wu]:n.DST_ALPHA,[Su]:n.ONE_MINUS_SRC_COLOR,[vl]:n.ONE_MINUS_SRC_ALPHA,[Eu]:n.ONE_MINUS_DST_COLOR,[bu]:n.ONE_MINUS_DST_ALPHA,[Ru]:n.CONSTANT_COLOR,[Cu]:n.ONE_MINUS_CONSTANT_COLOR,[Pu]:n.CONSTANT_ALPHA,[Lu]:n.ONE_MINUS_CONSTANT_ALPHA};function ii(I,X,te,ne,ce,ae,Ae,ue,we,Le){if(I===Ds){g===!0&&(_e(n.BLEND),g=!1);return}if(g===!1&&(me(n.BLEND),g=!0),I!==fu){if(I!==f||Le!==C){if((x!==Ns||E!==Ns)&&(n.blendEquation(n.FUNC_ADD),x=Ns,E=Ns),Le)switch(I){case mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fl:n.blendFunc(n.ONE,n.ONE);break;case ml:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zn:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Fe("WebGLState: Invalid blending: ",I);break}else switch(I){case mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ml:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zn:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",I);break}S=null,M=null,T=null,v=null,b.set(0,0,0),P=0,f=I,C=Le}return}ce=ce||X,ae=ae||te,Ae=Ae||ne,(X!==x||ce!==E)&&(n.blendEquationSeparate(bt[X],bt[ce]),x=X,E=ce),(te!==S||ne!==M||ae!==T||Ae!==v)&&(n.blendFuncSeparate(Ft[te],Ft[ne],Ft[ae],Ft[Ae]),S=te,M=ne,T=ae,v=Ae),(ue.equals(b)===!1||we!==P)&&(n.blendColor(ue.r,ue.g,ue.b,we),b.copy(ue),P=we),f=I,C=!1}function Tt(I,X){I.side===si?_e(n.CULL_FACE):me(n.CULL_FACE);let te=I.side===Kt;X&&(te=!te),Yt(te),I.blending===mr&&I.transparent===!1?ii(Ds):ii(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const ne=I.stencilWrite;o.setTest(ne),ne&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Dt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(I){D!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),D=I)}function dt(I){I!==uu?(me(n.CULL_FACE),I!==U&&(I===pl?n.cullFace(n.BACK):I===du?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),U=I}function Pi(I){I!==k&&(R&&n.lineWidth(I),k=I)}function Dt(I,X,te){I?(me(n.POLYGON_OFFSET_FILL),(L!==X||W!==te)&&(L=X,W=te,a.getReversed()&&(X=-X,te=-te),n.polygonOffset(X,te))):_e(n.POLYGON_OFFSET_FILL)}function li(I){I?me(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function hi(I){I===void 0&&(I=n.TEXTURE0+Y-1),K!==I&&(n.activeTexture(I),K=I)}function ci(I,X,te){te===void 0&&(K===null?te=n.TEXTURE0+Y-1:te=K);let ne=ie[te];ne===void 0&&(ne={type:void 0,texture:void 0},ie[te]=ne),(ne.type!==I||ne.texture!==X)&&(K!==te&&(n.activeTexture(te),K=te),n.bindTexture(I,X||Re[I]),ne.type=I,ne.texture=X)}function F(){const I=ie[K];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ui(){try{n.compressedTexImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function ht(){try{n.compressedTexImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function ct(){try{n.texSubImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function le(){try{n.texSubImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Et(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Oe(){try{n.texStorage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function A(){try{n.texStorage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function y(){try{n.texImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function H(){try{n.texImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function se(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function Z(I,X){u[I]!==X&&(n.pixelStorei(I,X),u[I]=X)}function pe(I){J.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function he(I){oe.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),oe.copy(I))}function O(I,X){let te=h.get(X);te===void 0&&(te=new WeakMap,h.set(X,te));let ne=te.get(I);ne===void 0&&(ne=n.getUniformBlockIndex(X,I.name),n.uniformBlockBinding(X,ne,ne),te.set(I,ne))}function $(I,X,te){const ne=h.get(X).get(I);l[ne]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,ne,te),l[ne]=te)}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},u={},K=null,ie={},d={},l={},p=new WeakMap,m=[],_=null,g=!1,f=null,x=null,S=null,M=null,E=null,T=null,v=null,b=new Ne(0,0,0),P=0,C=!1,D=null,U=null,k=null,L=null,W=null,J.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:_e,bindFramebuffer:Qe,drawBuffers:ke,useProgram:He,setBlending:ii,setMaterial:Tt,setFlipSided:Yt,setCullFace:dt,setLineWidth:Pi,setPolygonOffset:Dt,setScissorTest:li,activeTexture:hi,bindTexture:ci,unbindTexture:F,compressedTexImage2D:ui,compressedTexImage3D:ht,texImage2D:y,texImage3D:H,pixelStorei:Z,getParameter:se,updateUBOMapping:O,uniformBlockBinding:$,texStorage2D:Oe,texStorage3D:A,texSubImage2D:ct,texSubImage3D:le,compressedTexSubImage2D:Et,compressedTexSubImage3D:Pe,scissor:pe,viewport:he,reset:ve}}function fv(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ie,c=new WeakMap,u=new Set;let d;const p=new WeakMap,m=new Set,_=new FinalizationRegistry(A=>m.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,y){return g?new OffscreenCanvas(A,y):wr("canvas")}function x(A,y,H){let se=1;const Z=Oe(A);if((Z.width>H||Z.height>H)&&(se=H/Math.max(Z.width,Z.height)),se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const pe=Math.floor(se*Z.width),he=Math.floor(se*Z.height);d===void 0&&(d=f(pe,he));const O=y?f(pe,he):d;return O.width=pe,O.height=he,O.getContext("2d").drawImage(A,0,0,pe,he),be("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+pe+"x"+he+")."),O}else return"data"in A&&be("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),A;return A}function S(A){return A.generateMipmaps}function M(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,y,H,se,Z,pe=!1){if(A!==null){if(n[A]!==void 0)return n[A];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let he;se&&(he=e.get("EXT_texture_norm16"),he||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=y;if(y===n.RED&&(H===n.FLOAT&&(O=n.R32F),H===n.HALF_FLOAT&&(O=n.R16F),H===n.UNSIGNED_BYTE&&(O=n.R8),H===n.UNSIGNED_SHORT&&he&&(O=he.R16_EXT),H===n.SHORT&&he&&(O=he.R16_SNORM_EXT)),y===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(O=n.R8UI),H===n.UNSIGNED_SHORT&&(O=n.R16UI),H===n.UNSIGNED_INT&&(O=n.R32UI),H===n.BYTE&&(O=n.R8I),H===n.SHORT&&(O=n.R16I),H===n.INT&&(O=n.R32I)),y===n.RG&&(H===n.FLOAT&&(O=n.RG32F),H===n.HALF_FLOAT&&(O=n.RG16F),H===n.UNSIGNED_BYTE&&(O=n.RG8),H===n.UNSIGNED_SHORT&&he&&(O=he.RG16_EXT),H===n.SHORT&&he&&(O=he.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(O=n.RG8UI),H===n.UNSIGNED_SHORT&&(O=n.RG16UI),H===n.UNSIGNED_INT&&(O=n.RG32UI),H===n.BYTE&&(O=n.RG8I),H===n.SHORT&&(O=n.RG16I),H===n.INT&&(O=n.RG32I)),y===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(O=n.RGB8UI),H===n.UNSIGNED_SHORT&&(O=n.RGB16UI),H===n.UNSIGNED_INT&&(O=n.RGB32UI),H===n.BYTE&&(O=n.RGB8I),H===n.SHORT&&(O=n.RGB16I),H===n.INT&&(O=n.RGB32I)),y===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(O=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(O=n.RGBA16UI),H===n.UNSIGNED_INT&&(O=n.RGBA32UI),H===n.BYTE&&(O=n.RGBA8I),H===n.SHORT&&(O=n.RGBA16I),H===n.INT&&(O=n.RGBA32I)),y===n.RGB&&(H===n.UNSIGNED_SHORT&&he&&(O=he.RGB16_EXT),H===n.SHORT&&he&&(O=he.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(O=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(O=n.R11F_G11F_B10F)),y===n.RGBA){const $=pe?en:qe.getTransfer(Z);H===n.FLOAT&&(O=n.RGBA32F),H===n.HALF_FLOAT&&(O=n.RGBA16F),H===n.UNSIGNED_BYTE&&(O=$===et?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&he&&(O=he.RGBA16_EXT),H===n.SHORT&&he&&(O=he.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return(O===n.R16F||O===n.R32F||O===n.RG16F||O===n.RG32F||O===n.RGBA16F||O===n.RGBA32F)&&e.get("EXT_color_buffer_float"),O}function v(A,y){let H;return A?y===null||y===Ii||y===Fs?H=n.DEPTH24_STENCIL8:y===pi?H=n.DEPTH32F_STENCIL8:y===xr&&(H=n.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ii||y===Fs?H=n.DEPTH_COMPONENT24:y===pi?H=n.DEPTH_COMPONENT32F:y===xr&&(H=n.DEPTH_COMPONENT16),H}function b(A,y){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==vt&&A.minFilter!==$e?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function P(A){const y=new WeakRef(A);i.get(A).__ref=y,m.add(y),_.register(A,y,y)}function C(A){const y=i.get(A).__ref;y!==void 0&&(m.delete(y),_.unregister(y))}function D(A){k(A.target)}function U(A){L(A.target)}function k(A){A.removeEventListener("dispose",D),C(A),Y(A),A.isVideoTexture&&c.delete(A),A.isHTMLTexture&&u.delete(A)}function L(A){A.removeEventListener("dispose",U),C(A),j(A)}function W(){for(const A of m){const y=A.deref();y!==void 0&&(y.isRenderTarget===!0?L(y):k(y))}m.clear(),u.clear()}function Y(A){const y=i.get(A);if(y.__webglInit===void 0)return;const H=A.source,se=p.get(H);if(se){const Z=se[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&R(A),Object.keys(se).length===0&&p.delete(H)}i.remove(A)}function R(A){const y=i.get(A);n.deleteTexture(y.__webglTexture);const H=A.source,se=p.get(H);delete se[y.__cacheKey],a.memory.textures--}function j(A){const y=i.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();const H=A.depthTexture;if(H&&H.renderTarget===A&&k(H),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let pe=0;pe<y.__webglFramebuffer[Z].length;pe++)n.deleteFramebuffer(y.__webglFramebuffer[Z][pe]);else n.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)n.deleteFramebuffer(y.__webglFramebuffer[Z]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const se=A.textures;for(let Z=0,pe=se.length;Z<pe;Z++){const he=i.get(se[Z]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(se[Z])}i.remove(A)}let V=0;function K(){V=0}function ie(){return V}function Ee(A){V=A}function Ue(){const A=V;return A>=s.maxTextures&&be("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,A}function J(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function oe(A,y){const H=i.get(A);if(A.isVideoTexture&&Et(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){const se=A.image;if(se===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(H,A,y);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+y)}function ye(A,y){const H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){Tt(H,A,y);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+y)}function Re(A,y){const H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){Tt(H,A,y);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+y)}function me(A,y){const H=i.get(A);if(A.version>0&&H.__version!==A.version){Yt(H,A,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+y)}const _e={[Ms]:n.REPEAT,[kt]:n.CLAMP_TO_EDGE,[qr]:n.MIRRORED_REPEAT},Qe={[vt]:n.NEAREST,[Rl]:n.NEAREST_MIPMAP_NEAREST,[_r]:n.NEAREST_MIPMAP_LINEAR,[$e]:n.LINEAR,[Xr]:n.LINEAR_MIPMAP_NEAREST,[di]:n.LINEAR_MIPMAP_LINEAR},ke={[Bu]:n.NEVER,[Vl]:n.ALWAYS,[Gu]:n.LESS,[Bl]:n.LEQUAL,[Vu]:n.EQUAL,[Gl]:n.GEQUAL,[Hu]:n.GREATER,[Wu]:n.NOTEQUAL};function He(A,y){if(y.type===pi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===$e||y.magFilter===Xr||y.magFilter===_r||y.magFilter===di||y.minFilter===$e||y.minFilter===Xr||y.minFilter===_r||y.minFilter===di)&&be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,_e[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,_e[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,_e[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Qe[y.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Qe[y.minFilter]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ke[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===vt||y.minFilter!==_r&&y.minFilter!==di||y.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function bt(A,y){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",D),P(y));const se=y.source;let Z=p.get(se);Z===void 0&&(Z={},p.set(se,Z));const pe=J(y);if(pe!==A.__cacheKey){Z[pe]===void 0&&(Z[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Z[pe].usedTimes++;const he=Z[A.__cacheKey];he!==void 0&&(Z[A.__cacheKey].usedTimes--,he.usedTimes===0&&R(y)),A.__cacheKey=pe,A.__webglTexture=Z[pe].texture}return H}function Ft(A,y,H){return Math.floor(Math.floor(A/H)/y)}function ii(A,y,H,se){const Z=A.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,H,se,y.data);else{Z.sort((ve,I)=>ve.start-I.start);let pe=0;for(let ve=1;ve<Z.length;ve++){const I=Z[pe],X=Z[ve],te=I.start+I.count,ne=Ft(X.start,y.width,4),ce=Ft(I.start,y.width,4);X.start<=te+1&&ne===ce&&Ft(X.start+X.count-1,y.width,4)===ne?I.count=Math.max(I.count,X.start+X.count-I.start):(++pe,Z[pe]=X)}Z.length=pe+1;const he=t.getParameter(n.UNPACK_ROW_LENGTH),O=t.getParameter(n.UNPACK_SKIP_PIXELS),$=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ve=0,I=Z.length;ve<I;ve++){const X=Z[ve],te=Math.floor(X.start/4),ne=Math.ceil(X.count/4),ce=te%y.width,ae=Math.floor(te/y.width),Ae=ne;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,ae),t.texSubImage2D(n.TEXTURE_2D,0,ce,ae,Ae,1,H,se,y.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,he),t.pixelStorei(n.UNPACK_SKIP_PIXELS,O),t.pixelStorei(n.UNPACK_SKIP_ROWS,$)}}function Tt(A,y,H){let se=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(se=n.TEXTURE_3D);const Z=bt(A,y),pe=y.source;t.bindTexture(se,A.__webglTexture,n.TEXTURE0+H);const he=i.get(pe);if(pe.version!==he.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+H),!(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)){const ue=qe.getPrimaries(qe.workingColorSpace),we=y.colorSpace===fi?null:qe.getPrimaries(y.colorSpace),Le=y.colorSpace===fi||ue===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let O=x(y.image,!1,s.maxTextureSize);O=Pe(y,O);const $=r.convert(y.format,y.colorSpace),ve=r.convert(y.type);let I=T(y.internalFormat,$,ve,y.normalized,y.colorSpace,y.isVideoTexture);He(se,y);let X;const te=y.mipmaps,ne=y.isVideoTexture!==!0,ce=he.__version===void 0||Z===!0,ae=pe.dataReady,Ae=b(y,O);if(y.isDepthTexture)I=v(y.format===rs,y.type),ce&&(ne?t.texStorage2D(n.TEXTURE_2D,1,I,O.width,O.height):t.texImage2D(n.TEXTURE_2D,0,I,O.width,O.height,0,$,ve,null));else if(y.isDataTexture)if(te.length>0){ne&&ce&&t.texStorage2D(n.TEXTURE_2D,Ae,I,te[0].width,te[0].height);for(let ue=0,we=te.length;ue<we;ue++)X=te[ue],ne?ae&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,X.width,X.height,$,ve,X.data):t.texImage2D(n.TEXTURE_2D,ue,I,X.width,X.height,0,$,ve,X.data);y.generateMipmaps=!1}else ne?(ce&&t.texStorage2D(n.TEXTURE_2D,Ae,I,O.width,O.height),ae&&ii(y,O,$,ve)):t.texImage2D(n.TEXTURE_2D,0,I,O.width,O.height,0,$,ve,O.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ne&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,I,te[0].width,te[0].height,O.depth);for(let ue=0,we=te.length;ue<we;ue++)if(X=te[ue],y.format!==Jt)if($!==null)if(ne){if(ae)if(y.layerUpdates.size>0){const Le=Jh(X.width,X.height,y.format,y.type);for(const Xe of y.layerUpdates){const xe=X.data.subarray(Xe*Le/X.data.BYTES_PER_ELEMENT,(Xe+1)*Le/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Xe,X.width,X.height,1,$,xe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,X.width,X.height,O.depth,$,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,I,X.width,X.height,O.depth,0,X.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,X.width,X.height,O.depth,$,ve,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,I,X.width,X.height,O.depth,0,$,ve,X.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ne&&ce&&t.texStorage2D(n.TEXTURE_2D,Ae,I,te[0].width,te[0].height);for(let ue=0,we=te.length;ue<we;ue++)X=te[ue],y.format!==Jt?$!==null?ne?ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,X.width,X.height,$,X.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,I,X.width,X.height,0,X.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?ae&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,X.width,X.height,$,ve,X.data):t.texImage2D(n.TEXTURE_2D,ue,I,X.width,X.height,0,$,ve,X.data)}else if(y.isDataArrayTexture)if(ne){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,I,O.width,O.height,O.depth),ae)if(y.layerUpdates.size>0){const ue=Jh(O.width,O.height,y.format,y.type);for(const we of y.layerUpdates){const Le=O.data.subarray(we*ue/O.data.BYTES_PER_ELEMENT,(we+1)*ue/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,O.width,O.height,1,$,ve,Le)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,$,ve,O.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,O.width,O.height,O.depth,0,$,ve,O.data);else if(y.isData3DTexture)ne?(ce&&t.texStorage3D(n.TEXTURE_3D,Ae,I,O.width,O.height,O.depth),ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,$,ve,O.data)):t.texImage3D(n.TEXTURE_3D,0,I,O.width,O.height,O.depth,0,$,ve,O.data);else if(y.isFramebufferTexture){if(ce)if(ne)t.texStorage2D(n.TEXTURE_2D,Ae,I,O.width,O.height);else{let ue=O.width,we=O.height;for(let Le=0;Le<Ae;Le++)t.texImage2D(n.TEXTURE_2D,Le,I,ue,we,0,$,ve,null),ue>>=1,we>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){const ue=n.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),O.parentNode!==ue){ue.appendChild(O),u.add(y),ue.onpaint=we=>{const Le=we.changedElements;for(const Xe of u)Le.includes(Xe.image)&&(Xe.needsUpdate=!0)},ue.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,O);else{const we=n.RGBA,Le=n.RGBA,Xe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,we,Le,Xe,O)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(ne&&ce){const ue=Oe(te[0]);t.texStorage2D(n.TEXTURE_2D,Ae,I,ue.width,ue.height)}for(let ue=0,we=te.length;ue<we;ue++)X=te[ue],ne?ae&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,$,ve,X):t.texImage2D(n.TEXTURE_2D,ue,I,$,ve,X);y.generateMipmaps=!1}else if(ne){if(ce){const ue=Oe(O);t.texStorage2D(n.TEXTURE_2D,Ae,I,ue.width,ue.height)}ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,$,ve,O)}else t.texImage2D(n.TEXTURE_2D,0,I,$,ve,O);S(y)&&y.mipmapsAutoUpdate===!0&&M(se),he.__version=pe.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Yt(A,y,H){if(y.image.length!==6)return;const se=bt(A,y),Z=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+H);const pe=i.get(Z);if(Z.version!==pe.__version||se===!0){t.activeTexture(n.TEXTURE0+H);const he=qe.getPrimaries(qe.workingColorSpace),O=y.colorSpace===fi?null:qe.getPrimaries(y.colorSpace),$=y.colorSpace===fi||he===O?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const ve=y.isCompressedTexture||y.image[0].isCompressedTexture,I=y.image[0]&&y.image[0].isDataTexture,X=[];for(let xe=0;xe<6;xe++)!ve&&!I?X[xe]=x(y.image[xe],!0,s.maxCubemapSize):X[xe]=I?y.image[xe].image:y.image[xe],X[xe]=Pe(y,X[xe]);const te=X[0],ne=r.convert(y.format,y.colorSpace),ce=r.convert(y.type);let ae=T(y.internalFormat,ne,ce,y.normalized,y.colorSpace);const Ae=y.isVideoTexture!==!0,ue=pe.__version===void 0||se===!0,we=Z.dataReady;let Le=b(y,te);He(n.TEXTURE_CUBE_MAP,y);let Xe;if(y.isDepthTexture){if(ae=v(y.format===rs,y.type),ue)if(Ae)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ae,te.width,te.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ae,te.width,te.height,0,ne,ce,null)}else if(ve){Ae&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,ae,te.width,te.height);for(let xe=0;xe<6;xe++){Xe=X[xe].mipmaps;for(let ot=0;ot<Xe.length;ot++){const ut=Xe[ot];y.format!==Jt?ne!==null?Ae?we&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,0,0,ut.width,ut.height,ne,ut.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,ae,ut.width,ut.height,0,ut.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,0,0,ut.width,ut.height,ne,ce,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,ae,ut.width,ut.height,0,ne,ce,ut.data)}}}else{if(Xe=y.mipmaps,Ae&&ue){Xe.length>0&&Le++;const xe=Oe(X[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,ae,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(I){Ae?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,X[xe].width,X[xe].height,ne,ce,X[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ae,X[xe].width,X[xe].height,0,ne,ce,X[xe].data);for(let ot=0;ot<Xe.length;ot++){const ut=Xe[ot].image[xe].image;Ae?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,0,0,ut.width,ut.height,ne,ce,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,ae,ut.width,ut.height,0,ne,ce,ut.data)}}else{Ae?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ne,ce,X[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ae,ne,ce,X[xe]);for(let ot=0;ot<Xe.length;ot++){const ut=Xe[ot];Ae?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,0,0,ne,ce,ut.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,ae,ne,ce,ut.image[xe])}}}S(y)&&y.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),pe.__version=Z.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function dt(A,y,H,se,Z,pe){const he=r.convert(H.format,H.colorSpace),O=r.convert(H.type),$=T(H.internalFormat,he,O,H.normalized,H.colorSpace),ve=i.get(y),I=i.get(H);if(I.__renderTarget=y,!ve.__hasExternalTextures){const X=Math.max(1,y.width>>pe),te=Math.max(1,y.height>>pe);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,pe,$,X,te,y.depth,0,he,O,null):t.texImage2D(Z,pe,$,X,te,0,he,O,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),le(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,Z,I.__webglTexture,0,ct(y)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,Z,I.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pi(A,y,H){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){const se=y.depthTexture,Z=se&&se.isDepthTexture?se.type:null,pe=v(y.stencilBuffer,Z),he=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(y),pe,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(y),pe,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,pe,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,A)}else{const se=y.textures;for(let Z=0;Z<se.length;Z++){const pe=se[Z],he=r.convert(pe.format,pe.colorSpace),O=r.convert(pe.type),$=T(pe.internalFormat,he,O,pe.normalized,pe.colorSpace);le(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(y),$,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(y),$,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,$,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(A,y,H){const se=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=i.get(y.depthTexture);Z.__renderTarget=y;const pe=se?y.depthTexture.image[0]:y.depthTexture.image;(!Z.__webglTexture||pe.width!==y.width||pe.height!==y.height)&&(pe.width=y.width,pe.height=y.height,y.depthTexture.needsUpdate=!0),se?me(y.depthTexture,0):oe(y.depthTexture,0);const he=Z.__webglTexture,O=ct(y),$=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,ve=y.depthTexture.format===rs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===ss)le(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,$,he,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,ve,$,he,0);else if(y.depthTexture.format===rs)le(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,$,he,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,ve,$,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function li(A){const y=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const se=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),se){const Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,se.removeEventListener("dispose",Z)};se.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=se}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let se=0;se<6;se++)Dt(y.__webglFramebuffer[se],A,se);else A.texture.mipmaps.length>0?Dt(y.__webglFramebuffer[0],A,0):Dt(y.__webglFramebuffer,A,0);else if(H){y.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[se]),y.__webglDepthbuffer[se]===void 0)y.__webglDepthbuffer[se]=n.createRenderbuffer(),Pi(y.__webglDepthbuffer[se],A,!1);else{const Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=y.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,pe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Pi(y.__webglDepthbuffer,A,!1);else{const se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Z)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function hi(A,y,H){const se=i.get(A);y!==void 0&&dt(se.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&li(A)}function ci(A){const y=A.texture,H=i.get(A),se=i.get(y);A.addEventListener("dispose",U),P(A);const Z=A.textures,pe=A.isWebGLCubeRenderTarget===!0,he=Z.length>1;if(he||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=y.version,a.memory.textures++),pe){H.__webglFramebuffer=[];for(let O=0;O<6;O++)if(y.mipmaps.length>0){H.__webglFramebuffer[O]=[];for(let $=0;$<y.mipmaps.length;$++)H.__webglFramebuffer[O][$]=n.createFramebuffer()}else H.__webglFramebuffer[O]=n.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let O=0;O<y.mipmaps.length;O++)H.__webglFramebuffer[O]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(he)for(let O=0,$=Z.length;O<$;O++){const ve=i.get(Z[O]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&le(A)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let O=0;O<Z.length;O++){const $=Z[O];H.__webglColorRenderbuffer[O]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[O]);const ve=r.convert($.format,$.colorSpace),I=r.convert($.type),X=T($.internalFormat,ve,I,$.normalized,$.colorSpace,A.isXRRenderTarget===!0),te=ct(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,X,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,H.__webglColorRenderbuffer[O])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Pi(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),He(n.TEXTURE_CUBE_MAP,y);for(let O=0;O<6;O++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)dt(H.__webglFramebuffer[O][$],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,$);else dt(H.__webglFramebuffer[O],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);S(y)?M(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(he){for(let O=0,$=Z.length;O<$;O++){const ve=Z[O],I=i.get(ve);let X=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(X=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,I.__webglTexture),He(X,ve),dt(H.__webglFramebuffer,A,ve,n.COLOR_ATTACHMENT0+O,X,0),S(ve)&&M(X)}t.unbindTexture()}else{let O=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(O=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,se.__webglTexture),He(O,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)dt(H.__webglFramebuffer[$],A,y,n.COLOR_ATTACHMENT0,O,$);else dt(H.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,O,0);S(y)?M(O):y.mipmaps.length>0&&n.texParameteri(O,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&li(A)}function F(A){const y=A.textures;for(let H=0,se=y.length;H<se;H++){const Z=y[H];if(S(Z)&&Z.mipmapsAutoUpdate===!0){const pe=E(A),he=i.get(Z).__webglTexture;t.bindTexture(pe,he),M(pe),t.unbindTexture()}}}const ui=[];function ht(A){if(A.samples>0){if(le(A)===!1){const y=A.textures,H=A.width,se=A.height;let Z=n.COLOR_BUFFER_BIT;const pe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(A),O=y.length>1;if(O)for(let $=0;$<y.length;$++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let $=0;$<y.length;$++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),O){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[$]);const ve=i.get(y[$]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ve,0)}n.blitFramebuffer(0,0,H,se,0,0,H,se,Z,n.NEAREST),l===!0&&(ui.length=0,ui.push(n.COLOR_ATTACHMENT0+$),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ui.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ui))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),O)for(let $=0;$<y.length;$++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,he.__webglColorRenderbuffer[$]);const ve=i.get(y[$]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ct(A){return Math.min(s.maxSamples,A.samples)}function le(A){const y=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Et(A){const y=a.render.frame;c.get(A)!==y&&(c.set(A,y),A.update())}function Pe(A,y){const H=A.colorSpace,se=A.format,Z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Qt&&H!==fi&&(qe.getTransfer(H)===et?(se!==Jt||Z!==Zt)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",H)),y}function Oe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=Ue,this.resetTextureUnits=K,this.getTextureUnits=ie,this.setTextureUnits=Ee,this.setTexture2D=oe,this.setTexture2DArray=ye,this.setTexture3D=Re,this.setTextureCube=me,this.rebindTextures=hi,this.setupRenderTarget=ci,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=li,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=le,this.dispose=W}function mv(n,e){function t(i,s=fi){let r;const a=qe.getTransfer(s);if(i===Zt)return n.UNSIGNED_BYTE;if(i===oa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===la)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ll)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Il)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cl)return n.BYTE;if(i===Pl)return n.SHORT;if(i===xr)return n.UNSIGNED_SHORT;if(i===aa)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Wt)return n.HALF_FLOAT;if(i===Dl)return n.ALPHA;if(i===Nl)return n.RGB;if(i===Jt)return n.RGBA;if(i===ss)return n.DEPTH_COMPONENT;if(i===rs)return n.DEPTH_STENCIL;if(i===ha)return n.RED;if(i===ca)return n.RED_INTEGER;if(i===ys)return n.RG;if(i===ua)return n.RG_INTEGER;if(i===da)return n.RGBA_INTEGER;if(i===Yr||i===Kr||i===Zr||i===Jr)if(a===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pa||i===fa||i===ma||i===ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===va||i===_a||i===xa||i===Ma||i===ya||i===Qr||i===Sa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===va||i===_a)return a===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ma)return r.COMPRESSED_R11_EAC;if(i===ya)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qr)return r.COMPRESSED_RG11_EAC;if(i===Sa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wa||i===ba||i===Ta||i===Ea||i===Aa||i===Ra||i===Ca||i===Pa||i===La||i===Ia||i===Da||i===Na||i===Ua||i===Fa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ba)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ta)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ea)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Aa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ra)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ca)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===La)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ia)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Da)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Na)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ua)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oa||i===za||i===ka)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Oa)return a===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ba||i===Ga||i===$r||i===Va)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ba)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Va)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`;class _v{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Fh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Rt({vertexShader:gv,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new ts(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xv extends Ss{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,p=null,m=null;const _=typeof XRWebGLBinding<"u",g=new _v,f={},x=t.getContextAttributes();let S=null,M=null;const E=[],T=[],v=new Ie;let b=null,P=null;const C=new $t;C.viewport=new Ge;const D=new $t;D.viewport=new Ge;const U=[C,D],k=new yp;let L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let oe=E[J];return oe===void 0&&(oe=new io,E[J]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(J){let oe=E[J];return oe===void 0&&(oe=new io,E[J]=oe),oe.getGripSpace()},this.getHand=function(J){let oe=E[J];return oe===void 0&&(oe=new io,E[J]=oe),oe.getHandSpace()};function Y(J){const oe=T.indexOf(J.inputSource);if(oe===-1)return;const ye=E[oe];ye!==void 0&&(ye.update(J.inputSource,J.frame,h||a),ye.dispatchEvent({type:J.type,data:J.inputSource}))}function R(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",j);for(let J=0;J<E.length;J++){const oe=T[J];oe!==null&&(T[J]=null,E[J].disconnect(oe))}L=null,W=null,g.reset();for(const J in f)delete f[J];if(e.setRenderTarget(S),p=null,d=null,u=null,s=null,M=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),P!==null){const J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",R),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ye=null,Re=null;x.depth&&(Re=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?rs:ss,ye=x.stencil?Fs:Ii);const me={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(me),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new jt(d.textureWidth,d.textureHeight,{format:Jt,type:Zt,depthTexture:new Cs(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new jt(p.framebufferWidth,p.framebufferHeight,{format:Jt,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(J){for(let oe=0;oe<J.removed.length;oe++){const ye=J.removed[oe],Re=T.indexOf(ye);Re>=0&&(T[Re]=null,E[Re].disconnect(ye))}for(let oe=0;oe<J.added.length;oe++){const ye=J.added[oe];let Re=T.indexOf(ye);if(Re===-1){for(let _e=0;_e<E.length;_e++)if(_e>=T.length){T.push(ye),Re=_e;break}else if(T[_e]===null){T[_e]=ye,Re=_e;break}if(Re===-1)break}const me=E[Re];me&&me.connect(ye)}}function V(J,oe){oe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(oe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let oe=J.near,ye=J.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),k.near=D.near=C.near=oe,k.far=D.far=C.far=ye,(L!==k.near||W!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,W=k.far),k.layers.mask=J.layers.mask|6,C.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;const Re=J.parent,me=k.cameras;V(k,Re);for(let _e=0;_e<me.length;_e++)V(me[_e],Re);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),K(J,k,Re)};function K(J,oe,ye){ye===null?J.matrix.copy(oe.matrixWorld):(J.matrix.copy(ye.matrixWorld),J.matrix.invert(),J.matrix.multiply(oe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=zs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(J){return f[J]};let ie=null;function Ee(J,oe){if(c=oe.getViewerPose(h||a),m=oe,c!==null){const ye=c.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Re=!1;ye.length!==k.cameras.length&&(k.cameras.length=0,Re=!0);for(let _e=0;_e<ye.length;_e++){const Qe=ye[_e];let ke=null;if(p!==null)ke=p.getViewport(Qe);else{const bt=u.getViewSubImage(d,Qe);ke=bt.viewport,_e===0&&(e.setRenderTargetTextures(M,bt.colorTexture,bt.depthStencilTexture),e.setRenderTarget(M))}let He=U[_e];He===void 0&&(He=new $t,He.layers.enable(_e),He.viewport=new Ge,U[_e]=He),He.matrix.fromArray(Qe.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Qe.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(ke.x,ke.y,ke.width,ke.height),_e===0&&(k.matrix.copy(He.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Re===!0&&k.cameras.push(He)}const me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const _e=u.getDepthInformation(ye[0]);_e&&_e.isValid&&_e.texture&&g.init(_e,s.renderState)}if(me&&me.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let _e=0;_e<ye.length;_e++){const Qe=ye[_e].camera;if(Qe){let ke=f[Qe];ke||(ke=new Fh,f[Qe]=ke);const He=u.getCameraImage(Qe);ke.sourceTexture=He}}}}for(let ye=0;ye<E.length;ye++){const Re=T[ye],me=E[ye];Re!==null&&me!==void 0&&me.update(Re,oe,h||a)}ie&&ie(J,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),m=null}const Ue=new Qh;Ue.setAnimationLoop(Ee),this.setAnimationLoop=function(J){ie=J},this.dispose=function(){}}}const Mv=new De,Cc=new ze;Cc.set(-1,0,0,0,1,0,0,0,1);function yv(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,zh(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,x,S,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),c(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,M)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),_(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,x,S):f.isSpriteMaterial?h(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Kt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Kt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const x=e.get(f),S=x.envMap,M=x.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cc),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,x,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*x,g.scale.value=S*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,x){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Kt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){const x=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sv(n,e,t,i){let s={},r={};function a(x,S){const M=S.program;i.uniformBlockBinding(x,M,s[x.id])}function o(x,S){let M=s[x.id];M===void 0&&(m(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",g));const E=S.program;i.updateUBOMapping(x,E);const T=e.render.frame;r[x.id]!==T&&(h(x),r[x.id]=T)}function l(x){const S=n.createBuffer(),M=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function h(x){const S=s[x.id],M=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,v=M.length;T<v;T++){const b=M[T];if(Array.isArray(b))for(let P=0,C=b.length;P<C;P++)c(b[P],T,P,E);else c(b,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(x,S,M,E){if(d(x,S,M,E)===!0){const T=x.__offset,v=x.value;if(Array.isArray(v)){let b=0;for(let P=0;P<v.length;P++){const C=v[P],D=_(C,!0);u(C,x.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,x.__data)}}function u(x,S,M){typeof x=="number"||typeof x=="boolean"?S[M]=x:x.isMatrix3?(S[M]=x.elements[0],S[M+1]=x.elements[1],S[M+2]=x.elements[2],S[M+3]=0,S[M+4]=x.elements[3],S[M+5]=x.elements[4],S[M+6]=x.elements[5],S[M+7]=0,S[M+8]=x.elements[6],S[M+9]=x.elements[7],S[M+10]=x.elements[8],S[M+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-M),M):x.toArray(S,M)}function d(x,S,M,E){const T=x.value,v=S+"_"+M;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);const b=E[v];let P=!1;for(let C=0;C<T.length;C++)p(T[C],b,C)===!0&&(P=!0);return P}return p(T,E,v)}function p(x,S,M){if(S[M]===void 0)return typeof x=="number"||typeof x=="boolean"?S[M]=x:ArrayBuffer.isView(x)?S[M]=x.slice():S[M]=x.clone(),!0;{const E=S[M];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return S[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function m(x){const S=x.uniforms;let M=0;const E=16;for(let v=0,b=S.length;v<b;v++){const P=Array.isArray(S[v])?S[v]:[S[v]];for(let C=0,D=P.length;C<D;C++){const U=P[C],k=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(S[v])||Array.isArray(U.value);let W=M;for(let R=0,j=k.length;R<j;R++){const V=k[R],K=_(V,L),ie=M%E,Ee=ie%K.boundary,Ue=ie+Ee;M+=Ee,Ue!==0&&E-Ue<K.storage&&(M+=E-Ue),R===0&&(W=M),M+=K.storage}const Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((M-W)/Float32Array.BYTES_PER_ELEMENT),U.__offset=W}}const T=M%E;return T>0&&(M+=E-T),x.__size=M,x.__cache={},this}function _(x,S){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):be("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){const S=x.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(const x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:f}}const wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zi=null;function bv(){return zi===null&&(zi=new As(wv,16,16,ys,Wt),zi.name="DFG_LUT",zi.minFilter=$e,zi.magFilter=$e,zi.wrapS=kt,zi.wrapT=kt,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}class Tv{constructor(e={}){const{canvas:t=Xu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Zt}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=p,g=new Set([da,ua,ca]),f=new Set([Zt,Ii,xr,Fs,oa,la]),x=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const v=[],b=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let D=!1,U=null,k=null,L=null,W=null;this._outputColorSpace=At;let Y=0,R=0,j=null,V=-1,K=null;const ie=new Ge,Ee=new Ge;let Ue=null;const J=new Ne(0);let oe=0,ye=t.width,Re=t.height,me=1,_e=null,Qe=null;const ke=new Ge(0,0,ye,Re),He=new Ge(0,0,ye,Re);let bt=!1;const Ft=new Qs,ii=new Zo;let Tt=!1,Yt=!1;const dt=new De,Pi=new z,Dt=new Ge,li={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let hi=!1;function ci(){return j===null?me:1}let F=i;function ui(w,N){return t.getContext(w,N)}let ht,ct,le,Et,Pe,Oe,A,y,H,se,Z,pe,he,O,$,ve,I,X,te,ne,ce,ae,Ae;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Kn}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),F===null){const N="webgl2";if(F=ui(N,w),F===null)throw ui(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(w){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Fe("WebGLRenderer: "+w.message),w}function ue(){ht=new R0(F),ht.init(),ce=new mv(F,ht),ct=new v0(F,ht,e,ce),le=new pv(F,ht),ct.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),k=F.createFramebuffer(),L=F.createFramebuffer(),W=F.createFramebuffer(),Et=new L0(F),Pe=new $g,Oe=new fv(F,ht,le,Pe,ct,ce,Et),A=new A0(C),y=new Ip(F),ae=new m0(F,y),H=new C0(F,y,Et,ae),se=new D0(F,H,y,ae,Et),X=new I0(F,ct,Oe),$=new _0(Pe),Z=new Qg(C,A,ht,ct,ae,$),pe=new yv(C,Pe),he=new tv,O=new ov(ht),I=new f0(C,A,le,se,m,l),ve=new dv(C,se,ct),Ae=new Sv(F,Et,ct,le),te=new g0(F,ht,Et),ne=new P0(F,ht,Et),Et.programs=Z.programs,C.capabilities=ct,C.extensions=ht,C.properties=Pe,C.renderLists=he,C.shadowMap=ve,C.state=le,C.info=Et}_!==Zt&&(P=new U0(_,t.width,t.height,o,s,r));const we=new xv(C,F);this.xr=we,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(w){w!==void 0&&(me=w,this.setSize(ye,Re,!1))},this.getSize=function(w){return w.set(ye,Re)},this.setSize=function(w,N,q=!0){if(we.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=w,Re=N,t.width=Math.floor(w*me),t.height=Math.floor(N*me),q===!0&&(t.style.width=w+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(ye*me,Re*me).floor()},this.setDrawingBufferSize=function(w,N,q){ye=w,Re=N,me=q,t.width=Math.floor(w*q),t.height=Math.floor(N*q),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(_===Zt){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ie)},this.getViewport=function(w){return w.copy(ke)},this.setViewport=function(w,N,q,G){w.isVector4?ke.set(w.x,w.y,w.z,w.w):ke.set(w,N,q,G),le.viewport(ie.copy(ke).multiplyScalar(ci()).round())},this.getScissor=function(w){return w.copy(He)},this.setScissor=function(w,N,q,G){w.isVector4?He.set(w.x,w.y,w.z,w.w):He.set(w,N,q,G),le.scissor(Ee.copy(He).multiplyScalar(ci()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(w){le.setScissorTest(bt=w)},this.setOpaqueSort=function(w){_e=w},this.setTransparentSort=function(w){Qe=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,q=!0){let G=0;if(w){let B=!1;if(j!==null){const re=j.texture.format;B=g.has(re)}if(B){const re=j.texture.type,fe=f.has(re),de=I.getClearColor(),Me=I.getClearAlpha(),Ce=de.r,We=de.g,Ye=de.b;fe?(x[0]=Ce,x[1]=We,x[2]=Ye,x[3]=Me,F.clearBufferuiv(F.COLOR,0,x)):(S[0]=Ce,S[1]=We,S[2]=Ye,S[3]=Me,F.clearBufferiv(F.COLOR,0,S))}else G|=F.COLOR_BUFFER_BIT}N&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),I.dispose(),he.dispose(),O.dispose(),Oe.dispose(),Pe.dispose(),A.dispose(),se.dispose(),H.dispose(),ae.dispose(),Ae.dispose(),Z.dispose(),we.dispose(),we.removeEventListener("sessionstart",il),we.removeEventListener("sessionend",sl),gs.stop()};function Le(w){w.preventDefault(),tn("WebGLRenderer: Context Lost."),D=!0}function Xe(){tn("WebGLRenderer: Context Restored."),D=!1;const w=Et.autoReset,N=ve.enabled,q=ve.autoUpdate,G=ve.needsUpdate,B=ve.type;ue(),Et.autoReset=w,ve.enabled=N,ve.autoUpdate=q,ve.needsUpdate=G,ve.type=B}function xe(w){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ot(w){const N=w.target;N.removeEventListener("dispose",ot),ut(N)}function ut(w){iu(w),Pe.remove(w)}function iu(w){const N=Pe.get(w).programs;N!==void 0&&(N.forEach(function(q){Z.releaseProgram(q)}),w.isShaderMaterial&&Z.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,q,G,B,re){N===null&&(N=li);const fe=B.isMesh&&B.matrixWorld.determinantAffine()<0,de=nu(w,N,q,G,B);le.setMaterial(G,fe);let Me=q.index,Ce=1;if(G.wireframe===!0){if(Me=H.getWireframeAttribute(q),Me===void 0)return;Ce=2}const We=q.drawRange,Ye=q.attributes.position;let Se=We.start*Ce,Ze=(We.start+We.count)*Ce;re!==null&&(Se=Math.max(Se,re.start*Ce),Ze=Math.min(Ze,(re.start+re.count)*Ce)),Me!==null?(Se=Math.max(Se,0),Ze=Math.min(Ze,Me.count)):Ye!=null&&(Se=Math.max(Se,0),Ze=Math.min(Ze,Ye.count));const Mt=Ze-Se;if(Mt<0||Mt===1/0)return;ae.setup(B,G,de,q,Me);let st,at=te;if(Me!==null&&(st=y.get(Me),at=ne,at.setIndex(st)),B.isMesh)G.wireframe===!0?(le.setLineWidth(G.wireframeLinewidth*ci()),at.setMode(F.LINES)):at.setMode(F.TRIANGLES);else if(B.isLine){let mt=G.linewidth;mt===void 0&&(mt=1),le.setLineWidth(mt*ci()),B.isLineSegments?at.setMode(F.LINES):B.isLineLoop?at.setMode(F.LINE_LOOP):at.setMode(F.LINE_STRIP)}else B.isPoints?at.setMode(F.POINTS):B.isSprite&&at.setMode(F.TRIANGLES);if(B.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))at.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const mt=B._multiDrawStarts,Te=B._multiDrawCounts,Vt=B._multiDrawCount,vs=Me?y.get(Me).bytesPerElement:1,_s=Pe.get(G).currentProgram.getUniforms();for(let zt=0;zt<Vt;zt++)_s.setValue(F,"_gl_DrawID",zt),at.render(mt[zt]/vs,Te[zt])}else if(B.isInstancedMesh)at.renderInstances(Se,Mt,B.count);else if(q.isInstancedBufferGeometry){const mt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Te=Math.min(q.instanceCount,mt);at.renderInstances(Se,Mt,Te)}else at.render(Se,Mt)};function tl(w,N,q,G){U!==null&&w.isNodeMaterial&&U.setObject(G,w),Tt===!0&&$.setState(w,q,!1),w.transparent===!0&&w.side===si&&w.forceSinglePass===!1?(w.side=Kt,w.needsUpdate=!0,pr(w,N,G),w.side=Gi,w.needsUpdate=!0,pr(w,N,G),w.side=si):pr(w,N,G)}this.compile=function(w,N,q=null){q===null&&(q=w),U!==null&&U.renderStart(w,N,q),T=O.get(q),T.init(N),b.push(T),q.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),w!==q&&w.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Yt=this.localClippingEnabled,Tt=$.init(this.clippingPlanes,Yt),Tt===!0&&$.setGlobalState(this.clippingPlanes,N),U!==null&&ve.render(T.state.shadowsArray,q,N);const G=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const re=B.material;if(re)if(Array.isArray(re))for(let fe=0;fe<re.length;fe++){const de=re[fe];tl(de,q,N,B),G.add(de)}else tl(re,q,N,B),G.add(re)}),T=b.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(w,N,q=null){const G=this.compile(w,N,q);return new Promise(B=>{function re(){if(G.forEach(function(fe){const de=Pe.get(fe).currentProgram;(de===void 0||de.isReady())&&G.delete(fe)}),G.size===0){B(w);return}setTimeout(re,10)}ht.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Xn=null;function su(w){Xn&&Xn(w)}function il(){gs.stop()}function sl(){gs.start()}const gs=new Qh;gs.setAnimationLoop(su),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(w){Xn=w,we.setAnimationLoop(w),w===null?gs.stop():gs.start()},we.addEventListener("sessionstart",il),we.addEventListener("sessionend",sl),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(w,N);const q=we.enabled===!0&&we.isPresenting===!0,G=P!==null&&(j===null||q)&&P.begin(C,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(N),N=we.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,N,j),T=O.get(w,b.length),T.init(N),T.state.textureUnits=Oe.getTextureUnits(),b.push(T),dt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ii.setFromArrayCamera(N):Ft.setFromProjectionMatrix(dt,Mi,N.reversedDepth),Yt=this.localClippingEnabled,Tt=$.init(this.clippingPlanes,Yt),E=he.get(w,v.length),E.init(),v.push(E),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){const re=C.xr.getDepthSensingMesh();re!==null&&Yn(re,N,-1/0,C.sortObjects)}Yn(w,N,0,C.sortObjects),E.finish(),U!==null&&U.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(_e,Qe),hi=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,hi&&I.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&$.beginShadows();const B=T.state.shadowsArray;if(ve.render(B,w,N),Tt===!0&&$.endShadows(),(G&&P.hasRenderPass())===!1){const re=E.opaque,fe=E.transmissive;if(T.setupLights(),N.isArrayCamera){const de=N.cameras;if(fe.length>0)for(let Me=0,Ce=de.length;Me<Ce;Me++){const We=de[Me];nl(re,fe,w,We)}hi&&I.render(w);for(let Me=0,Ce=de.length;Me<Ce;Me++){const We=de[Me];rl(E,w,We,We.viewport)}}else fe.length>0&&nl(re,fe,w,N),hi&&I.render(w),rl(E,w,N)}j!==null&&R===0&&(Oe.updateMultisampleRenderTarget(j),Oe.updateRenderTargetMipmap(j)),G&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,N),ae.resetDefaultState(),V=-1,K=null,b.pop(),b.length>0?(T=b[b.length-1],Oe.setTextureUnits(T.state.textureUnits),Tt===!0&&$.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,U!==null&&U.renderEnd()};function Yn(w,N,q,G){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){const re=N.isArrayCamera?ii:Ft;if(!w.frustumCulled||w.intersectsFrustum(re)){G&&Dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(dt);const fe=se.update(w),de=w.material;de.visible&&E.push(w,fe,de,q,Dt.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){const re=N.isArrayCamera?ii:Ft;if(!w.frustumCulled||w.intersectsFrustum(re)){const fe=se.update(w),de=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Dt.copy(w.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Dt.copy(fe.boundingSphere.center)),Dt.applyMatrix4(w.matrixWorld).applyMatrix4(dt)),Array.isArray(de)){const Me=fe.groups;for(let Ce=0,We=Me.length;Ce<We;Ce++){const Ye=Me[Ce],Se=de[Ye.materialIndex];Se&&Se.visible&&E.push(w,fe,Se,q,Dt.z,Ye,N)}}else de.visible&&E.push(w,fe,de,q,Dt.z,null,N)}}}const B=w.children;for(let re=0,fe=B.length;re<fe;re++)Yn(B[re],N,q,G)}function rl(w,N,q,G){const{opaque:B,transmissive:re,transparent:fe}=w;T.setupLightsView(q),Tt===!0&&$.setGlobalState(C.clippingPlanes,q),G&&le.viewport(ie.copy(G)),B.length>0&&Hr(B,N,q),re.length>0&&Hr(re,N,q),fe.length>0&&Hr(fe,N,q),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function nl(w,N,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){const Ye=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new jt(1,1,{generateMipmaps:!0,type:Ye?Wt:Zt,minFilter:di,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}const B=T.state.transmissionRenderTarget[G.id],re=G.viewport||ie;B.setSize(re.z*C.transmissionResolutionScale,re.w*C.transmissionResolutionScale);const fe=C.getRenderTarget(),de=C.getActiveCubeFace(),Me=C.getActiveMipmapLevel();C.setRenderTarget(B),C.getClearColor(J),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),hi&&I.render(q);const Ce=C.toneMapping;C.toneMapping=Li;const We=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),Tt===!0&&$.setGlobalState(C.clippingPlanes,G),Hr(w,q,G),Oe.updateMultisampleRenderTarget(B),Oe.updateRenderTargetMipmap(B),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Se=0,Ze=N.length;Se<Ze;Se++){const Mt=N[Se],{object:st,geometry:at,material:mt,group:Te}=Mt;if(mt.side===si&&st.layers.test(G.layers)){const Vt=mt.side;mt.side=Kt,mt.needsUpdate=!0,al(st,q,G,at,mt,Te),mt.side=Vt,mt.needsUpdate=!0,Ye=!0}}Ye===!0&&(Oe.updateMultisampleRenderTarget(B),Oe.updateRenderTargetMipmap(B))}C.setRenderTarget(fe,de,Me),C.setClearColor(J,oe),We!==void 0&&(G.viewport=We),C.toneMapping=Ce}function Hr(w,N,q){const G=N.isScene===!0?N.overrideMaterial:null;for(let B=0,re=w.length;B<re;B++){const fe=w[B],{object:de,geometry:Me,group:Ce}=fe;let We=fe.material;We.allowOverride===!0&&G!==null&&(We=G),de.layers.test(q.layers)&&al(de,N,q,Me,We,Ce)}}function al(w,N,q,G,B,re){U!==null&&B.isNodeMaterial&&U.setObject(w,B),w.onBeforeRender(C,N,q,G,B,re),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(C,N,q,G,w,re),B.transparent===!0&&B.side===si&&B.forceSinglePass===!1?(B.side=Kt,B.needsUpdate=!0,C.renderBufferDirect(q,N,G,B,w,re),B.side=Gi,B.needsUpdate=!0,C.renderBufferDirect(q,N,G,B,w,re),B.side=si):C.renderBufferDirect(q,N,G,B,w,re),w.onAfterRender(C,N,q,G,B,re)}function ol(w){let N=0;for(const q of w)q.texture!==null&&N++;return N}function pr(w,N,q){N.isScene!==!0&&(N=li);const G=Pe.get(w),B=T.state.lights,re=T.state.shadowsArray,fe=B.state.version,de=Z.getParameters(w,B.state,re,N,q,T.state.lightProbeGridArray),Me=Z.getProgramCacheKey(de);let Ce=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;const We=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=A.get(w.envMap||G.environment,We),G.envMapRotation=G.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ce===void 0&&(w.addEventListener("dispose",ot),Ce=new Map,G.programs=Ce,G.programVariants=new Map);let Ye=Ce.get(Me);if(Ye!==void 0){if(G.currentProgram===Ye&&G.lightsStateVersion===fe)return hl(w,de),Ye}else de.uniforms=Z.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,q,de),w.onBeforeCompile(de,C),Ye=Z.acquireProgram(de,Me),Ce.set(Me,Ye),G.uniforms=de.uniforms;const Se=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Se.clippingPlanes=$.uniform),hl(w,de),G.needsLights=ou(w),G.lightsStateVersion=fe,G.needsLights&&(Se.ambientLightColor.value=B.state.ambient,Se.lightProbe.value=B.state.probe,Se.sunLights.value=B.state.sun,Se.sunLightShadows.value=B.state.sunShadow,Se.directionalLights.value=B.state.directional,Se.directionalLightShadows.value=B.state.directionalShadow,Se.spotLights.value=B.state.spot,Se.spotLightShadows.value=B.state.spotShadow,Se.rectAreaLights.value=B.state.rectArea,Se.ltc_1.value=B.state.rectAreaLTC1,Se.ltc_2.value=B.state.rectAreaLTC2,Se.pointLights.value=B.state.point,Se.pointLightShadows.value=B.state.pointShadow,Se.hemisphereLights.value=B.state.hemi,Se.sunShadowMatrix.value=B.state.sunShadowMatrix,Se.sunShadowCascade.value=B.state.sunShadowCascade,Se.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Se.spotLightMatrix.value=B.state.spotLightMatrix,Se.spotLightMap.value=B.state.spotLightMap,Se.pointShadowMatrix.value=B.state.pointShadowMatrix),G.numLightProbeGrids=ol(T.state.lightProbeGridArray),G.currentProgram=Ye,G.uniformsList=null,Ye}function ru(w,N,q,G,B){const re=Pe.get(w),fe=re.currentProgram.id+","+G+","+B;let de=re.programVariants.get(fe);return de===void 0?(de=pr(w,N,q),re.programVariants.set(fe,de)):(re.currentProgram=de,re.uniformsList=null,re.outputColorSpace=G,re.toneMapping=B),de}function ll(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=zn.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function hl(w,N){const q=Pe.get(w);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function nu(w,N,q,G,B){N.isScene!==!0&&(N=li),Oe.resetTextureUnits();const re=N.fog,fe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,de=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:qe.workingColorSpace,Me=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ce=A.get(G.envMap||fe,Me),We=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ye=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Se=!!q.morphAttributes.position,Ze=!!q.morphAttributes.normal,Mt=!!q.morphAttributes.color;let st=Li;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=C.toneMapping);const at=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,mt=at!==void 0?at.length:0,Te=Pe.get(G),Vt=T.state.lights;if(Tt===!0&&(Yt===!0||w!==K)){const lt=w===K&&G.id===V;$.setState(G,w,lt)}let vs=!1,_s=!1;G.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Vt.state.version||B.isBatchedMesh&&Te.batching===!1||!B.isBatchedMesh&&Te.batching===!0||B.isBatchedMesh&&Te.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Te.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Te.instancing===!1||!B.isInstancedMesh&&Te.instancing===!0||B.isSkinnedMesh&&Te.skinning===!1||!B.isSkinnedMesh&&Te.skinning===!0||B.isInstancedMesh&&Te.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Te.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Te.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Te.instancingMorph===!1&&B.morphTexture!==null||Te.envMap!==Ce||G.fog===!0&&Te.fog!==re||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==$.numPlanes||Te.numIntersection!==$.numIntersection)||Te.vertexAlphas!==We||Te.vertexTangents!==Ye||Te.morphTargets!==Se||Te.morphNormals!==Ze||Te.morphColors!==Mt||Te.morphTargetsCount!==mt||Te.numLightProbeGrids!==ol(T.state.lightProbeGridArray)?vs=!0:(Te.outputColorSpace!==de||Te.toneMapping!==st)&&(_s=!0):(vs=!0,Te.__version=G.version);let zt=Te.currentProgram;(vs===!0||_s===!0)&&(zt=_s===!0?ru(G,N,B,de,st):pr(G,N,B),U&&G.isNodeMaterial&&U.onUpdateProgram(G,zt,Te));let Wr=!1,is=!1,xs=!1;const Ke=zt.getUniforms(),Ot=Te.uniforms;if(le.useProgram(zt.program)&&(Wr=!0,is=!0,xs=!0),G.id!==V&&(V=G.id,is=!0),Wr||K!==w){le.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ke.setValue(F,"projectionMatrix",w.projectionMatrix),Ke.setValue(F,"viewMatrix",w.matrixWorldInverse);const lt=Ke.map.cameraPosition;lt!==void 0&&lt.setValue(F,Pi.setFromMatrixPosition(w.matrixWorld)),ct.logarithmicDepthBuffer&&Ke.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ke.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,is=!0,xs=!0)}if(Te.needsLights&&(Vt.state.sunShadowMap.length>0&&Ke.setValue(F,"sunShadowMap",Vt.state.sunShadowMap,Oe),Vt.state.directionalShadowMap.length>0&&Ke.setValue(F,"directionalShadowMap",Vt.state.directionalShadowMap,Oe),Vt.state.spotShadowMap.length>0&&Ke.setValue(F,"spotShadowMap",Vt.state.spotShadowMap,Oe),Vt.state.pointShadowMap.length>0&&Ke.setValue(F,"pointShadowMap",Vt.state.pointShadowMap,Oe)),B.isSkinnedMesh){Ke.setOptional(F,B,"bindMatrix"),Ke.setOptional(F,B,"bindMatrixInverse");const lt=B.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),Ke.setValue(F,"boneTexture",lt.boneTexture,Oe))}B.isBatchedMesh&&(Ke.setOptional(F,B,"batchingTexture"),Ke.setValue(F,"batchingTexture",B._matricesTexture,Oe),Ke.setOptional(F,B,"batchingIdTexture"),Ke.setValue(F,"batchingIdTexture",B._indirectTexture,Oe),Ke.setOptional(F,B,"batchingColorTexture"),B._colorsTexture!==null&&Ke.setValue(F,"batchingColorTexture",B._colorsTexture,Oe));const xi=q.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&X.update(B,q,zt),(is||Te.receiveShadow!==B.receiveShadow)&&(Te.receiveShadow=B.receiveShadow,Ke.setValue(F,"receiveShadow",B.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Ot.envMapIntensity.value=N.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=bv()),is){if(Ke.setValue(F,"toneMappingExposure",C.toneMappingExposure),Te.needsLights&&au(Ot,xs),re&&G.fog===!0&&pe.refreshFogUniforms(Ot,re),pe.refreshMaterialUniforms(Ot,G,me,Re,T.state.transmissionRenderTarget[w.id]),Te.needsLights&&Te.numLightProbeGrids>0){const lt=M;let Ht=0;for(const Bi of T.state.lightProbeGridArray)Bi.texture!==null&&(lt.textures[Ht]=Bi.texture,lt.min[Ht]=Bi.boundingBox.min,lt.max[Ht]=Bi.boundingBox.max,lt.resolution[Ht]=Bi.resolution,Ht++);for(const Bi in lt)lt[Bi].length=Ht;Ot.probesSH.value=lt.textures,Ot.probesMin.value=lt.min,Ot.probesMax.value=lt.max,Ot.probesResolution.value=lt.resolution}zn.upload(F,ll(Te),Ot,Oe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(zn.upload(F,ll(Te),Ot,Oe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ke.setValue(F,"center",B.center),Ke.setValue(F,"modelViewMatrix",B.modelViewMatrix),Ke.setValue(F,"normalMatrix",B.normalMatrix),Ke.setValue(F,"modelMatrix",B.matrixWorld),G.uniformsGroups!==void 0){const lt=G.uniformsGroups;for(let Ht=0,Bi=lt.length;Ht<Bi;Ht++){const ul=lt[Ht];Ae.update(ul,zt),Ae.bind(ul,zt)}}return zt}function au(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function ou(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,N,q){const G=Pe.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Pe.get(w.texture).__webglTexture=N,Pe.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){const q=Pe.get(w);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,q=0){j=w,Y=N,R=q;let G=null,B=!1,re=!1;if(w){const fe=Pe.get(w);if(fe.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(F.FRAMEBUFFER,fe.__webglFramebuffer),ie.copy(w.viewport),Ee.copy(w.scissor),Ue=w.scissorTest,le.viewport(ie),le.scissor(Ee),le.setScissorTest(Ue),V=-1;return}else if(fe.__webglFramebuffer===void 0)Oe.setupRenderTarget(w);else if(fe.__hasExternalTextures)Oe.rebindTextures(w,Pe.get(w.texture).__webglTexture,Pe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ce=w.depthTexture;if(fe.__boundDepthTexture!==Ce){if(Ce!==null&&Pe.has(Ce)&&(w.width!==Ce.image.width||w.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(w)}}const de=w.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(re=!0);const Me=Pe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Me[N])?G=Me[N][q]:G=Me[N],B=!0):w.samples>0&&Oe.useMultisampledRTT(w)===!1?G=Pe.get(w).__webglMultisampledFramebuffer:Array.isArray(Me)?G=Me[q]:G=Me,ie.copy(w.viewport),Ee.copy(w.scissor),Ue=w.scissorTest}else ie.copy(ke).multiplyScalar(me).floor(),Ee.copy(He).multiplyScalar(me).floor(),Ue=bt;if(q!==0&&(G=k),le.bindFramebuffer(F.FRAMEBUFFER,G)&&le.drawBuffers(w,G),le.viewport(ie),le.scissor(Ee),le.setScissorTest(Ue),B){const fe=Pe.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,fe.__webglTexture,q)}else if(re){const fe=N;for(let de=0;de<w.textures.length;de++){const Me=Pe.get(w.textures[de]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+de,Me.__webglTexture,q,fe)}}else if(w!==null&&q!==0){const fe=Pe.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fe.__webglTexture,q)}V=-1};function cl(w){const N=Pe.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=ct.textureFormatReadable(w.format),N.__typeReadable=ct.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,q,G,B,re,fe,de=0){if(!(w&&w.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe],Array.isArray(Me)&&(Me=Me[0])),Me){le.bindFramebuffer(F.FRAMEBUFFER,Me);try{const Ce=w.textures[de],We=Ce.format,Ye=Ce.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);const Se=cl(Ce);if(Se.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-G&&q>=0&&q<=w.height-B&&F.readPixels(N,q,G,B,ce.convert(We),ce.convert(Ye),re)}finally{const Ce=j!==null?Pe.get(j).__webglFramebuffer:null;le.bindFramebuffer(F.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(w,N,q,G,B,re,fe,de=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe],Array.isArray(Me)&&(Me=Me[0])),Me)if(N>=0&&N<=w.width-G&&q>=0&&q<=w.height-B){le.bindFramebuffer(F.FRAMEBUFFER,Me);const Ce=w.textures[de],We=Ce.format,Ye=Ce.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);const Se=cl(Ce);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ze),F.bufferData(F.PIXEL_PACK_BUFFER,re.byteLength,F.STREAM_READ),F.readPixels(N,q,G,B,ce.convert(We),ce.convert(Ye),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Mt=j!==null?Pe.get(j).__webglFramebuffer:null;le.bindFramebuffer(F.FRAMEBUFFER,Mt);const st=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Yu(F,st,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ze),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,re),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ze),F.deleteSync(st),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,q=0){const G=Math.pow(2,-q),B=Math.floor(w.image.width*G),re=Math.floor(w.image.height*G),fe=N!==null?N.x:0,de=N!==null?N.y:0;Oe.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,fe,de,B,re),le.unbindTexture()},this.copyTextureToTexture=function(w,N,q=null,G=null,B=0,re=0){let fe,de,Me,Ce,We,Ye,Se,Ze,Mt;const st=w.isCompressedTexture?w.mipmaps[re]:w.image;if(q!==null)fe=q.max.x-q.min.x,de=q.max.y-q.min.y,Me=q.isBox3?q.max.z-q.min.z:1,Ce=q.min.x,We=q.min.y,Ye=q.isBox3?q.min.z:0;else{const Ke=Math.pow(2,-B);fe=Math.floor(st.width*Ke),de=Math.floor(st.height*Ke),w.isDataArrayTexture?Me=st.depth:w.isData3DTexture?Me=Math.floor(st.depth*Ke):Me=1,Ce=0,We=0,Ye=0}G!==null?(Se=G.x,Ze=G.y,Mt=G.z):(Se=0,Ze=0,Mt=0);const at=ce.convert(N.format),mt=ce.convert(N.type);let Te;N.isData3DTexture?(Oe.setTexture3D(N,0),Te=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Oe.setTexture2DArray(N,0),Te=F.TEXTURE_2D_ARRAY):(Oe.setTexture2D(N,0),Te=F.TEXTURE_2D),le.activeTexture(F.TEXTURE0),le.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),le.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),le.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);const Vt=le.getParameter(F.UNPACK_ROW_LENGTH),vs=le.getParameter(F.UNPACK_IMAGE_HEIGHT),_s=le.getParameter(F.UNPACK_SKIP_PIXELS),zt=le.getParameter(F.UNPACK_SKIP_ROWS),Wr=le.getParameter(F.UNPACK_SKIP_IMAGES);le.pixelStorei(F.UNPACK_ROW_LENGTH,st.width),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,st.height),le.pixelStorei(F.UNPACK_SKIP_PIXELS,Ce),le.pixelStorei(F.UNPACK_SKIP_ROWS,We),le.pixelStorei(F.UNPACK_SKIP_IMAGES,Ye);const is=w.isDataArrayTexture||w.isData3DTexture,xs=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const Ke=Pe.get(w),Ot=Pe.get(N),xi=Pe.get(Ke.__renderTarget),lt=Pe.get(Ot.__renderTarget);le.bindFramebuffer(F.READ_FRAMEBUFFER,xi.__webglFramebuffer),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let Ht=0;Ht<Me;Ht++)is&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.get(w).__webglTexture,B,Ye+Ht),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.get(N).__webglTexture,re,Mt+Ht)),F.blitFramebuffer(Ce,We,Ce+fe,We+de,Se,Ze,Se+fe,Ze+de,F.DEPTH_BUFFER_BIT,F.NEAREST);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||Pe.has(w)){const Ke=Pe.get(w),Ot=Pe.get(N);le.bindFramebuffer(F.READ_FRAMEBUFFER,L),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let xi=0;xi<Me;xi++)is?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.__webglTexture,B,Ye+xi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ke.__webglTexture,B),xs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ot.__webglTexture,re,Mt+xi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ot.__webglTexture,re),B!==0?F.blitFramebuffer(Ce,We,Ce+fe,We+de,Se,Ze,Se+fe,Ze+de,F.COLOR_BUFFER_BIT,F.NEAREST):xs?F.copyTexSubImage3D(Te,re,Se,Ze,Mt+xi,Ce,We,fe,de):F.copyTexSubImage2D(Te,re,Se,Ze,Ce,We,fe,de);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else xs?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Te,re,Se,Ze,Mt,fe,de,Me,at,mt,st.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Te,re,Se,Ze,Mt,fe,de,Me,at,st.data):F.texSubImage3D(Te,re,Se,Ze,Mt,fe,de,Me,at,mt,st):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,re,Se,Ze,fe,de,at,mt,st.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,re,Se,Ze,st.width,st.height,at,st.data):F.texSubImage2D(F.TEXTURE_2D,re,Se,Ze,fe,de,at,mt,st);le.pixelStorei(F.UNPACK_ROW_LENGTH,Vt),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vs),le.pixelStorei(F.UNPACK_SKIP_PIXELS,_s),le.pixelStorei(F.UNPACK_SKIP_ROWS,zt),le.pixelStorei(F.UNPACK_SKIP_IMAGES,Wr),re===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Te),le.unbindTexture()},this.initRenderTarget=function(w){Pe.get(w).__webglFramebuffer===void 0&&Oe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Oe.setTextureCube(w,0):w.isData3DTexture?Oe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Oe.setTexture2DArray(w,0):Oe.setTexture2D(w,0),le.unbindTexture()},this.resetState=function(){Y=0,R=0,j=null,le.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}const ee=1.2192,Lt=2.6,Ps=.118,Ev=2.083,Pc=.34,It=12,Je=22,Qi=0,Ut=1,gi=2,lr=3;class Av{seed;ovE=new Map;ovS=new Set;ep=new Map;ovDyn=new Set;ovDead=new Set;ov;constructor(e){this.ov=e,this.seed=e.seed|0,this.setOverrides(e)}setOverrides(e){this.ov=e,this.ovE.clear(),this.ovS.clear(),this.ep.clear(),this.ovDyn.clear(),this.ovDead.clear();for(const[t,i]of e.dyn||[])this.ovDyn.add(t+","+i);for(const[t,i]of e.dead||[])this.ovDead.add(t+","+i);for(const[t,i,s,r]of e.edges)this.ovE.set(t+","+i+","+s,r);for(const[t,i]of e.solid)this.ovS.add(t+","+i);for(const[t,i,s]of e.epochs)this.ep.set(t+","+i,s)}h(e,t,i){let s=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(i+this.seed|0,1274126177);return s=Math.imul(s^s>>>13,1274126177),s^=s>>>16,s=Math.imul(s,2246822519),s^=s>>>13,(s>>>0)/4294967296}he(e,t,i){const s=this.ep.size&&this.ep.get(Math.floor(e/It)+","+Math.floor(t/It))||0;return this.h(e,t,i+s*7919)}noise(e,t,i,s){const r=e/i,a=t/i,o=Math.floor(r),l=Math.floor(a);let h=r-o,c=a-l;h=h*h*(3-2*h),c=c*c*(3-2*c);const u=this.h(o,l,s),d=this.h(o+1,l,s),p=this.h(o,l+1,s),m=this.h(o+1,l+1,s);return u+(d-u)*h+(p-u)*c+(u-d-p+m)*h*c}busy(e,t){return this.noise(e,t,17,11)*.7+this.noise(e,t,7,12)*.3}feat(e,t){const i=this.he(e*Je+3,t*Je+3,40);if(i<.34){const s=5+Math.floor(this.he(e*Je+3,t*Je+3,41)*8),r=4+Math.floor(this.he(e*Je+3,t*Je+3,42)*7),a=e*Je+2+Math.floor(this.he(e*Je+3,t*Je+3,43)*(Je-s-3)),o=t*Je+2+Math.floor(this.he(e*Je+3,t*Je+3,44)*(Je-r-3));return{kind:1,x:a,z:o,w:s,d:r}}if(i<.62){const s=this.he(e*Je+3,t*Je+3,45)<.5?0:1,r=this.he(e*Je+3,t*Je+3,46)<.6?1:2,a=10+Math.floor(this.he(e*Je+3,t*Je+3,47)*9),o=s?r:a,l=s?a:r,h=e*Je+1+Math.floor(this.he(e*Je+3,t*Je+3,48)*(Je-o-2)),c=t*Je+1+Math.floor(this.he(e*Je+3,t*Je+3,49)*(Je-l-2));return{kind:2,x:h,z:c,w:o,d:l}}return null}fc=new Map;featAt(e,t){const i=Math.floor(e/Je),s=Math.floor(t/Je),r=i+","+s;let a=this.fc.get(r);return a===void 0&&(a=this.feat(i,s),this.fc.set(r,a),this.fc.size>400&&this.fc.clear()),a}edge(e,t,i){if(this.ovE.size){const o=this.ovE.get(e+","+t+","+i);if(o!==void 0)return o}for(const o of i===0?[this.featAt(e,t),this.featAt(e,t-1)]:[this.featAt(e,t),this.featAt(e-1,t)]){if(!o)continue;const l=o.x+o.w,h=o.z+o.d;if(i===0){if(e<o.x||e>=l||t<o.z||t>h)continue;return t>o.z&&t<h?Qi:this.boundary(o,e,t,0)}else{if(t<o.z||t>=h||e<o.x||e>l)continue;return e>o.x&&e<l?Qi:this.boundary(o,e,t,1)}}const s=this.busy(e,t),r=s<.36?.085:s<.66?.27:.43,a=s<.36?5:s<.66?4:3;for(let o=0;o<a;o++){const l=i===0?e-o:e,h=i===0?t:t-o;if(this.he(l,h,1)>=r||(this.he(l,h,2)<.5?0:1)!==i)continue;const c=1+Math.floor(this.he(l,h,3)*a);if(!(c<=o)){if(c>=3&&o===c>>1){const u=this.he(l,h,4);if(u<.3)return gi;if(u<.5)return Qi}return Ut}}return Qi}boundary(e,t,i,s){const r=this.he(t*3+s,i*3+1,50);return e.kind===1?r<.11?Qi:r<.24?gi:Ut:(e.w>e.d?s===1:s===0)?r<.75?Qi:gi:r<.09?Qi:r<.26?gi:Ut}solid(e,t){return this.ovS.size>0&&this.ovS.has(e+","+t)}column(e,t){const i=this.featAt(e,t);return i&&i.kind===1&&e>i.x&&e<i.x+i.w&&t>i.z&&t<i.z+i.d?i.w>=7&&i.d>=6&&(e-i.x)%3===0&&(t-i.z)%3===0:i&&e>=i.x&&e<=i.x+i.w&&t>=i.z&&t<=i.z+i.d?!1:this.busy(e,t)<.36&&(e%4+4)%4===0&&(t%4+4)%4===0&&this.he(e,t,60)<.8}fixture(e,t){if(this.solid(e,t))return null;const i=Math.floor(e/9),s=Math.floor(t/9),r=this.h(i,s,70)<.55?2:3,a=this.h(i,s,71)<.5?2:3,o=Math.floor(this.h(i,s,72)*r),l=Math.floor(this.h(i,s,73)*a);if((e%r+r)%r!==o||(t%a+a)%a!==l)return null;const h=this.h(i,s,74),c=h<.1?.62:h<.3?.22:.07,u=this.he(e,t,75);let d=u<c?1:u<c+.008?2:0;this.ovDyn.size&&this.ovDyn.has(e+","+t)?d=2:this.ovDead.size&&this.ovDead.has(e+","+t)&&(d=1);const p=(.74+.36*this.he(e,t,76))*(r*a>6?1.18:1),m=this.he(e,t,77),_=[1+.06*m,1,.77-.15*m];return{i:e,j:t,x:(e+.5)*ee,z:(t+.5)*ee,state:d,power:p,tint:_,voice:Math.floor(this.he(e,t,78)*6),id:e*73856093^t*19349663}}diffuser(e,t){return!this.fixture(e,t)&&this.h(e,t,80)<.012&&!this.solid(e,t)}sprinkler(e,t){return(e%3+3)%3===1&&(t%3+3)%3===1}region(e,t,i,s){const r=new Uint8Array((i+1)*(s+1)),a=new Uint8Array((i+1)*(s+1)),o=new Uint8Array((i+1)*(s+1)),l=new Uint8Array(i*s),h=[];for(let c=0;c<=s;c++)for(let u=0;u<=i;u++){const d=c*(i+1)+u;if(u<i&&(r[d]=this.edge(e+u,t+c,0)),c<s&&(a[d]=this.edge(e+u,t+c,1)),o[d]=this.column(e+u,t+c)?1:0,u<i&&c<s)if(this.solid(e+u,t+c))l[c*i+u]=1;else{const p=this.fixture(e+u,t+c);p&&h.push(p)}}for(let c=0;c<=s;c++)for(let u=0;u<=i;u++){const d=c*(i+1)+u;if(!o[d])continue;const p=u<i?r[d]:0,m=u>0?r[d-1]:0,_=c<s?a[d]:0,g=c>0?a[d-(i+1)]:0;(p>=gi||m>=gi||_>=gi||g>=gi)&&(o[d]=0)}return{i0:e,j0:t,w:i,h:s,ex:r,ez:a,col:o,fix:h,solid:l}}}const $i=(n,e,t)=>e<n.i0||t<n.j0||e>=n.i0+n.w||t>n.j0+n.h?0:n.ex[(t-n.j0)*(n.w+1)+(e-n.i0)],es=(n,e,t)=>e<n.i0||t<n.j0||e>n.i0+n.w||t>=n.j0+n.h?0:n.ez[(t-n.j0)*(n.w+1)+(e-n.i0)],Lc=(n,e,t)=>e<n.i0||t<n.j0||e>n.i0+n.w||t>n.j0+n.h?0:n.col[(t-n.j0)*(n.w+1)+(e-n.i0)];function ei(n,e,t,i,s,r,a,o=!1){let l=Math.floor(e/ee),h=Math.floor(i/ee);const c=Math.floor(s/ee),u=Math.floor(a/ee),d=s-e,p=a-i,m=r-t,_=d>0?1:-1,g=p>0?1:-1;let f=d!==0?((l+(_>0?1:0))*ee-e)/d:1/0,x=p!==0?((h+(g>0?1:0))*ee-i)/p:1/0;const S=d!==0?ee/Math.abs(d):1/0,M=p!==0?ee/Math.abs(p):1/0;let E=0,T=0;const v=(b,P)=>{for(let C=0;C<2;C++)for(let D=0;D<2;D++){if(!Lc(n,b+C,P+D))continue;const U=(b+C)*ee,k=(P+D)*ee,L=Pc/2;let W=0,Y=1;if(Math.abs(d)<1e-9){if(e<U-L||e>U+L)continue}else{let R=(U-L-e)/d,j=(U+L-e)/d;if(R>j){const V=R;R=j,j=V}W=Math.max(W,R),Y=Math.min(Y,j)}if(Math.abs(p)<1e-9){if(i<k-L||i>k+L)continue}else{let R=(k-L-i)/p,j=(k+L-i)/p;if(R>j){const V=R;R=j,j=V}W=Math.max(W,R),Y=Math.min(Y,j)}if(W<Y&&Y>.002&&W<.998)return!0}return!1};for(;T++<200;){if(v(l,h)){if(!o)return 1;E+=2}if(l===c&&h===u)break;let b,P;if(f<x?(P=f,b=es(n,_>0?l+1:l,h),l+=_,f+=S):(P=x,b=$i(n,l,g>0?h+1:h),h+=g,x+=M),P>1)break;if(b===Ut||b===lr||b===gi&&t+m*P>Ev){if(!o)return 1;E++}}return E}const Ei=16;function Rv(){return{uL:{value:Array.from({length:Ei},()=>new Ge(0,-100,0,0))},uLC:{value:Array.from({length:Ei},()=>new z(1,1,1))},uTime:{value:0},uSmooth:{value:null},uFog:{value:new Ge(.0043,.0036,.0018,0)},uFlat:{value:0},uSink:{value:new Ge(0,0,0,0)}}}const Gr=`
#define NL ${Ei}
#define PI 3.14159265
uniform sampler2D uLm, uLm2; uniform float uFlick; uniform vec4 uFlick2; uniform vec3 uFlickCol;
uniform vec4 uL[NL]; uniform vec3 uLC[NL]; uniform float uTime; uniform sampler2D uSmooth; uniform vec4 uFog; uniform float uFlat;
varying vec3 vP; varying vec3 vN; varying vec2 vLm;
/* for checking the lighting against a path tracer: every surface one flat colour, the one the light bake assumed */
#define FLAT(rho) if (uFlat > 0.5) { gl_FragColor = vec4(rho * irr() / PI, 1.0); return; }
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 hash22(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
vec3 sm(vec2 p){ return texture2D(uSmooth, p).rgb; }
vec3 irr(){ vec4 t = texture2D(uLm, vLm), t2 = texture2D(uLm2, vLm); return max(t.rgb, 0.0) + (max(t.a, 0.0) * uFlick + dot(max(t2, 0.0), uFlick2)) * uFlickCol; }
/* the fixtures near the camera. returns rgb = specular radiance, a = how much the bumped normal changes the diffuse */
vec4 nearLights(vec3 P, vec3 Ng, vec3 N, vec3 V, float rough, float f0, vec3 E){
  float dg = 0.0, dn = 0.0; vec3 sp = vec3(0.0); float nv = max(dot(N, V), 0.02);
  for (int i = 0; i < NL; i++) {
    vec3 Lv = uL[i].xyz - P; if (uL[i].w == 0.0 || Lv.y <= 0.0 || dot(Lv.xz, Lv.xz) >= 64.0) continue;   /* too far off, or behind the ceiling: adds nothing */
    float d2 = max(dot(Lv, Lv), 0.06); float d = sqrt(d2); vec3 L = Lv / d;
    float ce = max(L.y, 0.0);
    float w = uL[i].w * ce * smoothstep(0.015, 0.16, ce) / d2 * (1.0 - smoothstep(6.0, 8.0, length(Lv.xz)));
    float a = max(dot(Ng, L), 0.0), b = max(dot(N, L), 0.0); dg += w * a; dn += w * b; if (w * b <= 0.0) continue;
    /* ggx, with the lens treated as a sphere of its size: it widens the lobe so the highlight is a soft panel, not a point */
    float al = clamp(rough * rough + 0.28 / d, 0.02, 1.0), al0 = max(rough * rough, 0.02);
    vec3 Hh = normalize(L + V); float nh = max(dot(N, Hh), 0.0);
    float dd = nh * nh * (al * al - 1.0) + 1.0; float D = al * al / (PI * dd * dd) * (al0 * al0) / (al * al) * (al / al0);
    float k = al * 0.5; float G = 1.0 / ((b * (1.0 - k) + k) * (nv * (1.0 - k) + k) * 4.0);
    float F = f0 + (1.0 - f0) * pow(1.0 - max(dot(Hh, V), 0.0), 5.0);
    sp += uLC[i] * (w * 0.3025 * b * D * G * F);
  }
  /* how much of the direct light the lightmap says really arrives here: stands in for shadows */
  float lum = dot(E, vec3(0.3, 0.6, 0.1)); float expect = dg * 0.3025;
  float vis = clamp(lum / max(expect, 1e-4), 0.0, 1.0);
  float bump = clamp((dn + 0.6 * dg + 0.004) / (1.6 * dg + 0.004), 0.55, 1.6);
  return vec4(sp * vis, bump);
}
vec3 fogged(vec3 c){ float d = length(vP - cameraPosition); return mix(c, uFog.rgb, smoothstep(uFog.w * 0.72, uFog.w, d)); }
`,Cv=`
attribute vec2 lm; varying vec3 vP; varying vec3 vN; varying vec2 vLm;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = normal; vLm = lm; gl_Position = projectionMatrix * viewMatrix * w; }
`,Pv=Gr+`
uniform sampler2D uA, uN, uO; uniform vec4 uSink;
void main(){
  FLAT(vec3(0.258, 0.203, 0.131))
  { vec3 fq = vP - cameraPosition; if (dot(fq, fq) >= uFog.w * uFog.w) { gl_FragColor = vec4(uFog.rgb, 1.0); return; } }
  vec3 V = normalize(cameraPosition - vP); vec3 E = irr();
  vec2 uv = vP.xz / 0.3048;
  /* the floor stops applying (noclip0.ts): under your feet the pile swirls and runs like something poured, and darkens into nothing */
  float sinkK = 0.0;
  if (uSink.w > 0.0) { vec2 d = vP.xz - uSink.xy; float r = length(d); r += (sm(vP.xz * 0.35 + uTime * 0.02).r - 0.5) * 0.35 * uSink.w; sinkK = uSink.w * (1.0 - smoothstep(0.05 + uSink.z * 0.42 * uSink.w * uSink.w, uSink.z, r));
    float a = sinkK * (3.2 + 2.0 * sin(uTime * 2.3 + r * 9.0)); float ca = cos(a), sa = sin(a); vec2 dr = vec2(ca * d.x - sa * d.y, sa * d.x + ca * d.y) * (1.0 - 0.45 * sinkK);
    uv = (uSink.xy + dr) / 0.3048 + vec2(sin(r * 31.0 - uTime * 9.0), cos(r * 27.0 - uTime * 7.0)) * 0.05 * sinkK; }
  /* near your feet the pile has depth: look along the view ray until it meets a tuft */
  { float dn = length(cameraPosition - vP); if (dn < 3.6 && V.y > 0.12) { vec2 st = -V.xz / V.y * (0.0075 / 0.3048) / 7.0; float hgt = 1.0, fade = 1.0 - smoothstep(2.2, 3.6, dn); vec2 du = vec2(0.0); for (int i = 0; i < 7; i++) { hgt -= 1.0 / 7.0; if (textureLod(uO, uv + du, 0.0).b > hgt) break; du += st; } uv += du * fade; } }
  /* two copies of the tile, one shifted, mixed by a slow noise sharpened by the pile height: no repeat to find */
  vec2 uv2 = uv * 0.97 + vec2(0.37, 0.61);
  vec3 o1 = texture2D(uO, uv).rgb, o2 = texture2D(uO, uv2).rgb;
  float m = sm(vP.xz * 0.11).r; m = smoothstep(0.35, 0.65, m + (o2.b - o1.b) * 0.25);
  vec3 alb = mix(texture2D(uA, uv).rgb, texture2D(uA, uv2).rgb, m) * 0.86; vec3 orh = mix(o1, o2, m);
  vec3 nt = mix(texture2D(uN, uv).rgb, texture2D(uN, uv2).rgb, m) * 2.0 - 1.0;
  /* thirty years of feet: soiled lanes, clean edges, the odd stain, and patches that never dried */
  vec3 s1 = sm(vP.xz * 0.021), s2 = sm(vP.xz * 0.083 + 0.3), s3 = sm(vP.xz * 0.37);
  float soil = s1.b * 0.6 + s2.g * 0.4; alb *= mix(1.10, 0.74, smoothstep(0.25, 0.8, soil)); alb = mix(alb, vec3(dot(alb, vec3(0.33))) * vec3(1.0, 0.93, 0.80), 0.18 * soil);
  float damp = smoothstep(0.60, 0.70, s1.r * 0.72 + s2.b * 0.28 + (orh.b - 0.5) * 0.05);
  float rim = smoothstep(0.55, 0.61, s1.r * 0.72 + s2.b * 0.28) * (1.0 - damp);
  alb *= mix(1.0, 0.56, damp) * (1.0 - 0.16 * rim);
  float spot = smoothstep(0.80, 0.86, s3.g * 0.7 + s2.r * 0.3); alb *= 1.0 - 0.38 * spot;
  /* it came on rolls twelve feet wide. the seams have opened a hair, and here and there it has let go of the glue and buckled into a long low ripple */
  float rl = abs(fract(vP.x / 3.6576 + 0.31) - 0.5) * 3.6576, rs = 1.8288 - rl; float seam = 1.0 - smoothstep(0.0015, 0.0055, rs + (o1.b - 0.5) * 0.003); alb *= 1.0 - 0.42 * seam; alb *= 1.0 - 0.08 * (1.0 - smoothstep(0.0, 0.05, rs));
  float bk = smoothstep(0.60, 0.78, s1.g), bw = vP.z * 0.8 + (s2.r - 0.5) * 2.2; float bx = (fract(bw / 1.7) - 0.5) * 1.7; float rip = -bx * exp(-bx * bx * 95.0) * 7.5 * bk;
  float rough = mix(orh.g, 0.50, damp * 0.8);
  vec3 N = normalize(vec3(nt.x, nt.z * mix(1.0, 2.2, damp), nt.y + rip)); alb *= 1.0 - 0.10 * smoothstep(0.0, 0.25, abs(rip));
  vec4 nl = nearLights(vP, vec3(0.0, 1.0, 0.0), N, V, rough, mix(0.035, 0.05, damp), E);
  float ao = mix(1.0, orh.r, 0.85);
  vec3 c = alb * E * (ao * nl.a / PI);
  /* pile catches light at a glancing angle: the far carpet always looks paler than the carpet at your feet */
  float nv = max(dot(vec3(0.0, 1.0, 0.0), V), 0.0); c += alb * E * (0.14 / PI) * pow(1.0 - nv, 3.0) * (1.0 - 0.7 * damp);
  c += nl.rgb * mix(0.25, 1.0, damp) * ao;
  /* the lip catches a little light as it stretches, then there's nothing under it */
  c *= 1.0 + 0.35 * uSink.w * sinkK * (1.0 - sinkK) * 4.0 * step(0.5, uSink.w); c *= 1.0 - 0.985 * sinkK * sinkK;
  gl_FragColor = vec4(fogged(c), 1.0);
}`,Lv=Gr+`
uniform sampler2D uA, uN, uO;
void main(){
  FLAT(vec3(0.62, 0.50, 0.215))
  { vec3 fq = vP - cameraPosition; if (dot(fq, fq) >= uFog.w * uFog.w) { gl_FragColor = vec4(uFog.rgb, 1.0); return; } }
  vec3 Ng = normalize(vN); vec3 V = normalize(cameraPosition - vP); vec3 E = irr();
  if (abs(Ng.y) > 0.5) {      /* the underside of a header: painted board, no paper */
    vec3 a = vec3(0.60, 0.53, 0.35) * (0.9 + 0.2 * sm(vP.xz * 0.9).g);
    gl_FragColor = vec4(fogged(a * E / PI), 1.0); return;
  }
  vec3 Tn = vec3(-Ng.z, 0.0, Ng.x); float along = dot(vP, Tn) + dot(vP, Ng) * 3.7;
  /* hung in drops 20.5 in wide. each drop is a few mm out of register with the next, and the butt joint shows */
  float drop = along / 0.5207; float di = floor(drop), df = fract(drop);
  float reg = (hash12(vec2(di, Ng.x * 7.0 + Ng.z * 13.0)) - 0.5) * 0.022;
  vec2 uv = vec2(along, vP.y + reg) / 0.6096;
  vec3 alb = texture2D(uA, uv).rgb, orh = texture2D(uO, uv).rgb; vec3 nt = texture2D(uN, uv).rgb * 2.0 - 1.0;
  /* thirty years of light have taken most of the difference between the three inks */
  alb = mix(textureLod(uA, uv, 7.0).rgb, alb, 0.62); nt.xy *= 0.55;
  float seamD = min(df, 1.0 - df) * 0.5207;
  float seam = 1.0 - smoothstep(0.0006, 0.0022, seamD);
  float lift = step(0.93, hash12(vec2(di, 4.0))) * smoothstep(0.012, 0.0, seamD); if (lift > 0.0) lift *= smoothstep(0.3, 0.9, sm(vec2(di * 0.37, vP.y * 0.4)).r);
  alb *= 1.0 - 0.30 * seam; nt.x += (df < 0.5 ? 1.0 : -1.0) * (seam * 0.25 + lift * 0.5);
  /* age. the paper has yellowed unevenly, browner toward the ceiling where warm air sat, grubby near the floor */
  vec3 s1 = sm(vec2(along, vP.y) * 0.045 + Ng.xz * 0.37), s2 = sm(vec2(along, vP.y) * 0.21 + 0.5);
  float yel = s1.r * 0.7 + s2.g * 0.3; alb *= mix(vec3(1.06, 1.05, 1.02), vec3(0.90, 0.83, 0.62), smoothstep(0.3, 0.85, yel) * 0.75);
  alb *= mix(1.0, 0.86, smoothstep(1.9, 2.6, vP.y) * (0.5 + 0.5 * s2.b));
  alb *= mix(0.80, 1.0, smoothstep(0.08, 0.5, vP.y + (s2.r - 0.5) * 0.2));
  /* water. where the ceiling leaked the paper has a tide mark and brown runs under it */
  float leak = smoothstep(0.74, 0.80, sm(vec2(along * 0.031, Ng.x * 3.1 + Ng.z * 1.7 + floor(vP.z * 0.02) * 0.1)).b);
  float run = 0.0; if (leak > 0.0) run = smoothstep(0.52, 0.7, sm(vec2(along * 1.9, vP.y * 0.07)).g) * smoothstep(0.9, 2.6, vP.y + (s2.g - 0.5) * 0.8);
  float wet = leak * run; alb *= mix(vec3(1.0), vec3(0.66, 0.55, 0.36), wet * 0.85);
  /* the paste has failed in places: the paper has gone a little slack on the wall, only just enough to catch the light, and where one has torn there's grey board behind it */
  { vec2 q = vec2(along * 0.31, vP.y * 0.13) + Ng.xz * 0.7; float bl = smoothstep(0.70, 0.95, sm(q).g); if (bl > 0.0) { vec2 e = vec2(0.02, 0.0); vec2 w = vec2(along * 0.34, vP.y * 0.09) + Ng.zx; float h0 = sm(w).r, hx = sm(w + e.xy).r, hy = sm(w + e.yx).r; nt.xy += vec2(h0 - hx, h0 - hy) * 0.32 * bl; }
    float tn = sm(vec2(along * 0.115, vP.y * 0.17) + Ng.xz * 1.9).b * 0.8; tn += tn > 0.72 ? sm(vec2(along, vP.y) * 0.9).r * 0.2 : 0.0; float tear = smoothstep(0.945, 0.957, tn); float lip = smoothstep(0.930, 0.945, tn) * (1.0 - tear);
    alb = mix(alb, vec3(0.52, 0.45, 0.30) * (0.8 + 0.4 * s2.r), tear); alb *= 1.0 + 0.22 * lip; nt.xy *= 1.0 - 0.7 * tear; orh.g = mix(orh.g, 0.92, tear); }
  /* hands, on the way round a corner */
  if (abs(vP.y - 1.18) < 0.32) { float hd = smoothstep(0.70, 0.86, sm(vec2(along * 0.23, 0.4) + Ng.xz).g) * smoothstep(0.32, 0.0, abs(vP.y - 1.18)) * (0.5 + 0.5 * sm(vec2(along, vP.y) * 1.7).b); alb *= mix(vec3(1.0), vec3(0.80, 0.77, 0.70), hd * 0.7); orh.g = mix(orh.g, 0.42, hd * 0.6); }
  /* scuffs at trolley height */
  float scuff = smoothstep(0.25, 0.1, abs(vP.y - 0.82)); if (scuff > 0.0) scuff *= smoothstep(0.83, 0.9, sm(vec2(along * 0.5, vP.y * 6.0 + 0.2)).r); alb *= 1.0 - 0.25 * scuff;
  vec3 N = normalize(Tn * nt.x + vec3(0.0, 1.0, 0.0) * nt.y + Ng * nt.z);
  float rough = clamp(orh.g + 0.08 * wet + 0.1 * scuff, 0.2, 1.0);
  vec4 nl = nearLights(vP, Ng, N, V, rough, 0.04, E);
  vec3 c = alb * E * (mix(1.0, orh.r, 0.7) * nl.a / PI) + nl.rgb;
  gl_FragColor = vec4(fogged(c), 1.0);
}`,Iv=Gr+`
uniform sampler2D uA, uN, uO;
void main(){
  FLAT(vec3(0.68, 0.63, 0.50))
  { vec3 fq = vP - cameraPosition; if (dot(fq, fq) >= uFog.w * uFog.w) { gl_FragColor = vec4(uFog.rgb, 1.0); return; } }
  vec3 E = irr();
  vec2 g = (vP.xz - 0.3048) / 0.6096; vec2 cell = floor(g), f = fract(g);
  vec2 h = hash22(cell + 0.5);
  /* four different tiles, some turned end for end */
  float v = floor(h.x * 4.0); vec2 q = vec2(mod(v, 2.0), floor(v / 2.0));
  if (h.y > 0.5) f = 1.0 - f;
  vec2 uv = (q + 0.012 + f * 0.976) * 0.5;
  vec3 alb = texture2D(uA, uv).rgb, orh = texture2D(uO, uv).rgb;
  /* replaced at different times: most have gone cream, a few are newer and whiter */
  float h2 = hash12(cell * 1.7 + 3.1);
  alb *= 0.965 + 0.07 * h2; alb *= h2 > 0.93 ? vec3(1.05, 1.06, 1.10) : h2 < 0.12 ? vec3(0.94, 0.90, 0.78) : vec3(1.0);
  /* a leak above: a brown ring with a paler middle */
  float h3 = hash12(cell * 0.73 + 9.2);
  if (h3 < 0.045) { vec2 c = 0.25 + 0.5 * hash22(cell + 7.7); float r = 0.16 + 0.22 * hash12(cell + 2.2);
    float d = length(f - c) + (sm(f * 0.9 + h).r - 0.5) * 0.16; float ring = smoothstep(r, r - 0.03, d) * smoothstep(r - 0.12, r - 0.02, d); float fill = smoothstep(r, r - 0.05, d);
    alb *= mix(vec3(1.0), vec3(0.58, 0.44, 0.24), ring * 0.8 + fill * 0.28); }
  /* mineral fibre drinks. each tile has sagged by its own few millimetres, so the light rolls across it, and one edge has dropped off the tee */
  { vec2 k = f - 0.5; float sag = (0.3 + 0.7 * hash12(cell + 4.4)) * (h2 < 0.35 ? 1.0 : 0.35); vec2 tl = (hash22(cell + 11.0) - 0.5) * 0.10; alb *= 1.0 - sag * 0.10 * (0.5 - dot(k, k) * 2.0) + dot(k, tl) * 0.9; vec3 nt = texture2D(uN, uv).rgb * 2.0 - 1.0; alb *= 1.0 + nt.x * 0.10 + nt.y * 0.06;
    float gap = step(0.90, hash12(cell + 6.1)); vec2 sd = hash22(cell + 2.7); float eg = sd.x < 0.5 ? (sd.y < 0.5 ? f.x : 1.0 - f.x) : (sd.y < 0.5 ? f.y : 1.0 - f.y); alb *= 1.0 - gap * 0.75 * (1.0 - smoothstep(0.006, 0.030, eg)); }
  /* dust drawn in along the grid by the air handling */
  float edge = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)); alb *= 0.90 + 0.10 * smoothstep(0.02, 0.10, edge);
  vec3 c = alb * E * (mix(1.0, orh.r, 0.9) / PI);
  gl_FragColor = vec4(fogged(c), 1.0);
}`,Dv=Gr+`
void main(){
  FLAT(vec3(0.68, 0.63, 0.50))
  { vec3 fq = vP - cameraPosition; if (dot(fq, fq) >= uFog.w * uFog.w) { gl_FragColor = vec4(uFog.rgb, 1.0); return; } }
  vec3 E = irr();
  vec3 a = vec3(0.80, 0.795, 0.76) * (0.92 + 0.12 * hash12(floor(vP.xz / 0.6096))) * (0.9 + 0.2 * sm(vP.xz * 0.6).r);
  gl_FragColor = vec4(fogged(a * E / PI), 1.0);
}`,Nv=Gr+`
void main(){
  FLAT(vec3(0.62, 0.50, 0.215))
  { vec3 fq = vP - cameraPosition; if (dot(fq, fq) >= uFog.w * uFog.w) { gl_FragColor = vec4(uFog.rgb, 1.0); return; } }
  vec3 Ng = normalize(vN); vec3 V = normalize(cameraPosition - vP); vec3 E = irr();
  vec3 a = vec3(0.40, 0.325, 0.185) * (0.85 + 0.3 * sm(vP.xz * 0.8 + vP.y).g);
  a *= 0.8 + 0.2 * smoothstep(0.0, 0.03, vP.y);         /* fluff and dirt where it meets the carpet */
  vec4 nl = nearLights(vP, Ng, Ng, V, 0.42, 0.045, E);
  gl_FragColor = vec4(fogged(a * E / PI + nl.rgb * 0.6), 1.0);
}`,Uv=`
attribute vec4 aFix;      /* state, power, flicker phase, - */
attribute vec3 aTint; attribute vec3 aAmb;
varying vec2 vUv; varying vec4 vFix; varying vec3 vTint; varying vec3 vAmb; varying vec3 vP;
void main(){ vUv = uv; vFix = aFix; vTint = aTint; vAmb = aAmb; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Fv=`
uniform float uTime; uniform float uFlickVal; uniform vec4 uFlick2; uniform vec4 uFog;
varying vec2 vUv; varying vec4 vFix; varying vec3 vTint; varying vec3 vAmb; varying vec3 vP;
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main(){
  vec3 V = normalize(cameraPosition - vP);
  /* two U-bent tubes behind a prismatic acrylic lens: four soft bright bands, darker toward the frame */
  float bands = 0.0; for (int i = 0; i < 4; i++) { float c = 0.2 + 0.2 * float(i); bands += exp(-pow((vUv.x - c) / 0.07, 2.0)); }
  float ends = smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y) * 0.25 + 0.75;
  float edge = smoothstep(0.0, 0.03, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));
  /* each little prism throws its light a slightly different way: the lens glitters as you move under it */
  vec2 pc = floor(vUv * 114.0); float pr = hash12(pc + floor(V.xz * 9.0 + pc * 0.37));
  float pat = (0.80 + 0.26 * bands) * ends * (0.55 + 0.45 * edge) * (0.90 + 0.2 * pr);
  /* the acrylic has gone yellow toward the ends, and thirty years of flies got in and never got out */
  { float hf = hash12(floor(vP.xz / 0.61) + 3.7); vec2 q = vUv - vec2(0.5); q += 0.02 * vec2(hash12(floor(vUv * 26.0) + hf), hash12(floor(vUv * 26.0) + hf + 5.0)); vec2 g = floor(vUv * vec2(15.0, 26.0)), fl = fract(vUv * vec2(15.0, 26.0)) - 0.5; float dens = smoothstep(0.55, 0.05, abs(vUv.y - (hf < 0.5 ? 0.12 : 0.88))) * 0.5 + 0.03; float bug = step(1.0 - dens * 0.32 * step(0.35, hf), hash12(g + hf * 91.0)); vec2 bo = (vec2(hash12(g + 1.3), hash12(g + 7.9)) - 0.5) * 0.5; float ba = hash12(g + 4.4) * 6.283; vec2 bd = fl - bo; bd = vec2(cos(ba) * bd.x - sin(ba) * bd.y, sin(ba) * bd.x + cos(ba) * bd.y); pat *= 1.0 - 0.62 * bug * (1.0 - smoothstep(0.05, 0.13, length(bd * vec2(1.0, 2.1)))); pat *= 1.0 - 0.10 * smoothstep(0.32, 0.5, abs(q.y)); }
  /* lambertian-ish, a little brighter straight on */
  float nv = max(V.y * -1.0, 0.0); pat *= 0.82 + 0.18 * nv;
  /* a separately-lit fixture reads its own slot (vFix.z): the same number its light on the walls and its hum read */
  float fv = vFix.z < 0.5 ? uFlickVal : vFix.z < 1.5 ? uFlick2.x : vFix.z < 2.5 ? uFlick2.y : vFix.z < 3.5 ? uFlick2.z : uFlick2.w;
  float on = vFix.x < 0.5 ? 1.0 : vFix.x < 1.5 ? 0.0 : fv;
  vec3 lit = vTint * vFix.y * pat * on;
  /* a dead one is a grey panel showing the room back at itself, and the tubes' ends have blackened */
  vec3 dead = vec3(0.60, 0.58, 0.50) * vAmb / 3.14159 * (0.62 + 0.08 * bands) * (0.6 + 0.4 * edge) + vec3(0.00030, 0.00026, 0.00014);
  vec3 c = lit + dead * (1.0 - on * 0.9);
  float d = length(vP - cameraPosition); c = mix(c, uFog.rgb + lit * 0.5, smoothstep(uFog.w * 0.72, uFog.w, d));
  gl_FragColor = vec4(c, 1.0);
}`,Ov=`
#ifdef USE_INSTANCING
attribute vec3 aAmb; attribute vec4 aFix; attribute vec3 aTint;
#endif
uniform vec3 uAmb;
varying vec3 vP; varying vec3 vN; varying vec3 vAmb; varying float vAo; varying vec3 vGlow;
void main(){
  mat4 m = modelMatrix;
  #ifdef USE_INSTANCING
  m = m * instanceMatrix; vAmb = aAmb;
  /* the frame of a lit fixture catches its own lens */
  float on = aFix.x < 0.5 ? 1.0 : 0.0; vGlow = aTint * aFix.y * on * smoothstep(-0.003, 0.008, position.y) * 0.05;
  #else
  vAmb = uAmb; vGlow = vec3(0.0);
  #endif
  vec4 w = m * vec4(position, 1.0); vP = w.xyz; vN = normalize(mat3(m) * normal);
  #ifdef USE_COLOR
  vAo = color.r;
  #else
  vAo = 1.0;
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,zv=`
#define NL ${Ei}
#define PI 3.14159265
uniform vec3 uCol; uniform float uRough; uniform float uF0; uniform float uMetal; uniform vec4 uL[NL]; uniform vec3 uLC[NL]; uniform vec4 uFog;
varying vec3 vP; varying vec3 vN; varying vec3 vAmb; varying float vAo; varying vec3 vGlow;
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition - vP); float nv = max(dot(N, V), 0.02);
  vec3 dif = vec3(0.0), sp = vec3(0.0);
  for (int i = 0; i < NL; i++) {
    vec3 Lv = uL[i].xyz - vP; if (uL[i].w == 0.0 || Lv.y <= 0.0 || dot(Lv.xz, Lv.xz) >= 64.0) continue;
    float d2 = max(dot(Lv, Lv), 0.06); float d = sqrt(d2); vec3 L = Lv / d; float ce = max(L.y, 0.0);
    float w = uL[i].w * ce * smoothstep(0.015, 0.16, ce) / d2 * 0.3025 * (1.0 - smoothstep(6.0, 8.0, length(Lv.xz)));
    float b = max(dot(N, L), 0.0); if (w * b <= 0.0) continue; dif += uLC[i] * w * b;
    float al = clamp(uRough * uRough + 0.28 / d, 0.02, 1.0); vec3 Hh = normalize(L + V); float nh = max(dot(N, Hh), 0.0);
    float dd = nh * nh * (al * al - 1.0) + 1.0; float D = al * al / (PI * dd * dd) * max(uRough * uRough, 0.02) / al; float k = al * 0.5;
    float G = 1.0 / ((b * (1.0 - k) + k) * (nv * (1.0 - k) + k) * 4.0); float F = uF0 + (1.0 - uF0) * pow(1.0 - max(dot(Hh, V), 0.0), 5.0);
    sp += uLC[i] * (w * b * D * G * F);
  }
  /* the baked ambient is the truth about how bright it is here; the live lights only give it a direction */
  float lum = dot(vAmb, vec3(0.3, 0.6, 0.1)), dl = dot(dif, vec3(0.3, 0.6, 0.1));
  vec3 E = vAmb * (0.55 + 0.45 * clamp(dl / max(lum, 1e-4), 0.0, 1.6));
  float vis = clamp(lum / max(dl, 1e-4), 0.0, 1.0);
  vec3 c = uCol * (1.0 - uMetal) * E * vAo / PI + sp * vis * mix(vec3(1.0), uCol, uMetal) * vAo + vGlow + uCol * uMetal * vAmb * 0.25 * vAo / PI;
  float d = length(vP - cameraPosition); c = mix(c, uFog.rgb, smoothstep(uFog.w * 0.72, uFog.w, d));
  gl_FragColor = vec4(c, 1.0);
}`,Fo={paint_white:{col:[.8,.79,.74],rough:.5,f0:.04,metal:0},steel:{col:[.62,.62,.63],rough:.32,f0:.6,metal:1},door_paint:{col:[.5,.46,.36],rough:.45,f0:.045,metal:0},plastic_ivory:{col:[.74,.69,.55],rough:.35,f0:.045,metal:0},dark:{col:[.02,.02,.02],rough:.6,f0:.03,metal:0},brass:{col:[.72,.55,.25],rough:.4,f0:.7,metal:1},fridge_white:{col:[.8,.79,.73],rough:.28,f0:.05,metal:0},figure:{col:[.011,.011,.012],rough:.92,f0:.02,metal:0},rubber:{col:[.04,.04,.04],rough:.8,f0:.03,metal:0}};class kv{constructor(e){this.shared=e}shared;tex={};base(e,t,i=Cv){const s=this.shared;return new Rt({vertexShader:i,fragmentShader:t,uniforms:{uLm:{value:null},uLm2:{value:null},uFlick:{value:1},uFlick2:{value:new Ge(1,1,1,1)},uFlickCol:{value:new z(1.03,1,.7)},uL:s.uL,uLC:s.uLC,uTime:s.uTime,uSmooth:s.uSmooth,uFog:s.uFog,uFlat:s.uFlat,uSink:s.uSink,...e}})}maps(e){return{uA:{value:this.tex[e+"_a"]},uN:{value:this.tex[e+"_n"]},uO:{value:this.tex[e+"_o"]}}}protos;lens;props=new Map;propsInst=new Map;build(){this.protos={floor:this.base(this.maps("carpet"),Pv),ceil:this.base(this.maps("tile"),Iv),wall:this.base(this.maps("wall"),Lv),base:this.base({},Nv),trim:this.base({},Dv)},this.protos.ceil.side=Gi,this.lens=new Rt({side:si,vertexShader:Uv,fragmentShader:Fv,uniforms:{uTime:this.shared.uTime,uFlickVal:{value:1},uFlick2:{value:new Ge(1,1,1,1)},uFog:this.shared.uFog}})}forChunk(e,t){const i={};for(const[s,r]of Object.entries(this.protos)){const a=r.clone();a.uniforms.uLm.value=e,a.uniforms.uLm2.value=t;const o=this.shared;a.uniforms.uL=o.uL,a.uniforms.uLC=o.uLC,a.uniforms.uTime=o.uTime,a.uniforms.uSmooth=o.uSmooth,a.uniforms.uFog=o.uFog,a.uniforms.uFlat=o.uFlat,a.uniforms.uSink=o.uSink;for(const l of["uA","uN","uO"])r.uniforms[l]&&(a.uniforms[l]=r.uniforms[l]);i[s]=a}return i}prop(e,t,i=!0){const s=t?this.propsInst:this.props;let r=s.get(e+i);if(!r){const a=Fo[e]||Fo.paint_white,o=this.shared;r=new Rt({vertexShader:Ov,fragmentShader:zv,vertexColors:i,uniforms:{uCol:{value:new z(...a.col)},uRough:{value:a.rough},uF0:{value:a.f0},uMetal:{value:a.metal},uAmb:{value:new z(.1,.1,.08)},uL:o.uL,uLC:o.uLC,uFog:o.uFog}}),s.set(e+i,r)}return r}dispose(){for(const e of Object.values(this.protos))e.dispose();this.lens.dispose();for(const e of this.props.values())e.dispose();for(const e of this.propsInst.values())e.dispose();for(const e of Object.values(this.tex))e.dispose()}}const Bv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Gv=`
varying vec2 vUv; uniform sampler2D uScene, uPrev; uniform float uDt, uInit, uLod, uTarget;
void main(){
  float s = 0.0, ws = 0.0; vec3 cs = vec3(0.0);
  for (int y = 0; y < 5; y++) for (int x = 0; x < 6; x++) {
    vec2 p = (vec2(float(x), float(y)) + 0.5) / vec2(6.0, 5.0); vec3 c = textureLod(uScene, p, uLod).rgb;
    float l = dot(c, vec3(0.299, 0.587, 0.114)); float w = 1.0 - 0.6 * length(p - vec2(0.5, 0.45));
    /* centre-weighted average, part linear part log: a lamp in shot pulls the exposure down, but not all the way */
    s += w * (0.5 * log(l + 1e-4) + 0.5 * log(min(l, 0.25) + 1e-4)); ws += w; cs += w * min(c, vec3(0.25)); }
  float L = exp(s / ws);
  float want = clamp(uTarget / L, 3.0, 280.0);
  float prev = texture2D(uPrev, vec2(0.5)).r;
  float rate = want < prev ? 2.6 : 1.3;                       /* closes faster than it opens */
  float e = mix(prev, want, 1.0 - exp(-uDt * rate)); if (uInit > 0.5 || prev <= 0.0) e = want;
  /* auto white balance: how warm the picture is (log red over blue), followed slowly, over several seconds, and held when it's
     too dark to judge. the lens pass uses as much of it as the level asks (level 0: none, its yellow is the point) */
  float tw = clamp(log(max(cs.r, 1e-6) / max(cs.b, 1e-6)), -0.5, 0.9), tp = texture2D(uPrev, vec2(0.5)).a;
  float t = mix(tp, tw, (1.0 - exp(-uDt * 0.32)) * (1.0 - smoothstep(110.0, 250.0, e))); if (uInit > 0.5 || prev <= 0.0) t = tw;
  /* past about 60x the iris is wide open and the rest is gain */
  gl_FragColor = vec4(e, clamp(log2(max(e / 60.0, 1.0)) / 3.0, 0.0, 1.0), L, t);
}`,Vv=`
varying vec2 vUv; uniform sampler2D uScene, uExp;
void main(){ float e = texture2D(uExp, vec2(0.5)).r; vec3 c = vec3(0.0);
  for (int i = 0; i < 4; i++) { vec2 o = (vec2(float(i - (i / 2) * 2), float(i / 2)) - 0.5) / vec2(480.0, 360.0); c += textureLod(uScene, vUv + o, 1.0).rgb; }
  c = max(c * 0.25 * e - 0.92, 0.0); gl_FragColor = vec4(min(c, vec3(24.0)), 1.0); }`,Hv=`
varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uDir;
void main(){ vec3 c = texture2D(uTex, vUv).rgb * 0.227;
  c += (texture2D(uTex, vUv + uDir * 1.385).rgb + texture2D(uTex, vUv - uDir * 1.385).rgb) * 0.316;
  c += (texture2D(uTex, vUv + uDir * 3.231).rgb + texture2D(uTex, vUv - uDir * 3.231).rgb) * 0.070; gl_FragColor = vec4(c, 1.0); }`,Wv=`
varying vec2 vUv; uniform sampler2D uTex;
void main(){ vec3 c = vec3(0.0); for (int i = 0; i < 30; i++) c += texture2D(uTex, vec2(vUv.x, (float(i) + 0.5) / 30.0)).rgb; gl_FragColor = vec4(c / 30.0, 1.0); }`,jv=`
varying vec2 vUv; uniform sampler2D uScene, uExp, uBloom, uSmear;
uniform float uFocus, uSkew, uZoom; uniform vec2 uMove; uniform vec3 uWB; uniform float uAspect, uAwb, uHalf;   /* uHalf: which field this is. -1: the whole picture */
vec2 distort(vec2 uv, float k){ vec2 d = uv - 0.5; d.x *= uAspect; float r2 = dot(d, d); d *= (1.0 + k * r2) / (1.0 + k * 0.39); d.x /= uAspect; return d + 0.5; }
void main(){
  vec4 ex = texture2D(uExp, vec2(0.5)); float e = ex.r;
  vec2 uv = vUv; if (uHalf > -0.5) uv.y = (floor(vUv.y * 240.0) * 2.0 + uHalf + 0.5) / 480.0; uv.x += (uv.y - 0.5) * uSkew;
  vec2 d = uv - 0.5; d.x *= uAspect; float r2 = dot(d, d);
  float kb = mix(0.105, 0.02, uZoom);                             /* widest at the wide end, like every zoom of the era */
  /* soft everywhere, softer in the corners, softer still while it hunts */
  float rad = (0.30 + 1.1 * r2 + 3.2 * uFocus) / 720.0;
  vec2 gu = distort(uv, kb), gx = dFdx(gu), gy = dFdy(gu) * (uHalf > -0.5 ? 0.5 : 1.0);   /* half as many lines: say how big a line really is, or it reads a blurrier copy */
  vec3 c = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float t = (float(i) + 0.5) / 6.0 - 0.5; float a = float(i) * 2.399 + 0.7; vec2 o = uMove * t + vec2(cos(a), sin(a) * 1.333) * rad * sqrt((float(i) + 0.5) / 6.0);
    /* red and blue come to a focus a little outside and inside green */
    c.r += textureGrad(uScene, distort(uv + o, kb * 1.018) + (uv - 0.5) * 0.0016, gx, gy).r;
    c.g += textureGrad(uScene, distort(uv + o, kb), gx, gy).g;
    c.b += textureGrad(uScene, distort(uv + o, kb * 0.982) - (uv - 0.5) * 0.0016, gx, gy).b;
  }
  c /= 6.0;
  vec2 uvd = gu;
  c = c * e + texture2D(uBloom, uvd).rgb * 0.085 + texture2D(uSmear, vec2(uvd.x, 0.5)).rgb * vec3(0.016, 0.017, 0.020);
  c *= 1.0 - 0.42 * r2 * (1.0 + 0.6 * r2);                        /* the corners get less light */
  float awb = ex.a * uAwb; c *= uWB * vec3(exp(-0.5 * awb), 1.0, exp(0.5 * awb));
  /* the sensor and the video amp: a knee above 80%, a hard clip, then gamma */
  c = mix(c, 0.8 + (c - 0.8) * 0.28, step(0.8, c)); c = clamp(c, 0.0, 1.0);
  float l = dot(c, vec3(0.299, 0.587, 0.114)); c = mix(vec3(l), c, 1.04);
  c = pow(c, vec3(0.47));
  gl_FragColor = vec4(c, 1.0);
}`,qv=`
varying vec2 vUv; uniform sampler2D uSig, uPrev, uNoise, uExp;
uniform float uField, uFrame, uGlitch, uTrack; uniform vec2 uRes;
uniform vec4 uFxA;   /* signal gone to black, signal gone to snow, colour gain, colour phase */
uniform vec4 uFxB;   /* vertical slip (fraction of a frame), flagging at the top, colour bleed, video level */
uniform vec4 uBand;  /* a crease in the tape: where it is (0 bottom .. 1 top), how tall, how bad */
uniform vec4 uTear;  /* a strip that has slipped sideways: bottom, height, pixels */
uniform float uHalf; uniform float uDrop; /* extra dropouts */
vec3 yiq(vec3 c){ return vec3(dot(c, vec3(0.299, 0.587, 0.114)), dot(c, vec3(0.596, -0.274, -0.322)), dot(c, vec3(0.211, -0.523, 0.312))); }
vec3 rgb(vec3 c){ return vec3(c.x + 0.956 * c.y + 0.621 * c.z, c.x - 0.272 * c.y - 0.647 * c.z, c.x - 1.106 * c.y + 1.703 * c.z); }
float h1(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
vec4 nz(vec2 p){ return texture2D(uNoise, p); }
void main(){
  vec2 tv = vUv; if (uHalf > 0.5) tv.y = (floor(vUv.y * uRes.y * 0.5) * 2.0 + uField + 0.5) / uRes.y;   /* one field: which line of the whole picture this is */
  float row = floor(tv.y * uRes.y); float line = row;
  vec3 prev = texture2D(uPrev, tv).rgb;
  /* this field only writes its own lines */
  if (mod(row + uField, 2.0) > 0.5) { gl_FragColor = vec4(mix(prev, vec3(0.03), uFxA.x), 1.0); return; }      /* the deck mutes both fields when the signal goes */
  float gain = texture2D(uExp, vec2(0.5)).g;
  float px = 1.0 / uRes.x; float fr = uFrame;
  /* timebase: every line starts a little early or late. worse near the head switch at the bottom, and during a tracking slip */
  float jit = (h1(line * 0.731 + fr * 1.37) - 0.5) * 0.55 + sin(line * 0.021 + fr * 0.17) * 0.25;
  float fromBottom = tv.y * uRes.y;                               /* rows up from the bottom edge */
  float hs = smoothstep(9.0, 3.0, fromBottom);
  jit += hs * (14.0 + 18.0 * h1(fr * 0.37 + line)) ;
  float band = smoothstep(0.06, 0.0, abs(tv.y - uTrack)) * uGlitch;
  jit += band * (h1(line * 3.1 + fr) - 0.3) * 46.0;
  /* things going wrong with the tape (src/events.ts decides when). each is a real fault:
     flagging: tape tension is off, so the top of the picture leans over. a tear: a strip of lines lands late.
     a crease: a fold in the tape passes the heads, and for those lines there's almost no signal.
     vertical slip: the deck loses vertical sync and the picture drops with the blanking bar across it. */
  float fy = tv.y;
  jit += pow(smoothstep(0.76, 1.0, fy), 1.4) * uFxB.y * (64.0 + 14.0 * sin(fr * 0.9 + line * 0.07));
  jit += step(uTear.x, fy) * step(fy, uTear.x + uTear.y) * uTear.z * (0.8 + 0.4 * h1(line * 0.37 + floor(fr * 0.5)));
  float cb = uBand.z * smoothstep(uBand.y, 0.0, abs(fy - uBand.x));
  jit += cb * (sin(line * 0.9 + fr * 2.1) * 26.0 + (h1(line * 7.7 + fr) - 0.5) * 60.0);
  float vy = fy + uFxB.x; float blank = clamp(step(1.0, vy) + step(vy, 0.0) + smoothstep(0.012, 0.0, abs(fract(vy + 0.5) - 0.5)) * step(0.0005, abs(uFxB.x)), 0.0, 1.0); vy = fract(vy);
  vec2 uv = vec2(tv.x + jit * px, uHalf > 0.5 ? vUv.y : vy);
  /* luma: detail above about 3 MHz is gone, and the edge enhancer rings */
  float y0 = yiq(texture2D(uSig, uv).rgb).x;
  float y1 = yiq(texture2D(uSig, uv + vec2(px * 1.0, 0.0)).rgb).x + yiq(texture2D(uSig, uv - vec2(px * 1.0, 0.0)).rgb).x;
  float y2 = yiq(texture2D(uSig, uv + vec2(px * 2.3, 0.0)).rgb).x + yiq(texture2D(uSig, uv - vec2(px * 2.3, 0.0)).rgb).x;
  float Y = y0 * 0.40 + y1 * 0.24 + y2 * 0.06; Y += (Y - (y0 * 0.2 + y1 * 0.2 + y2 * 0.2)) * 0.55;
  /* chroma: a tenth of the bandwidth, late, and averaged with the line before */
  vec2 C = vec2(0.0); float ws = 0.0;
  for (int i = -4; i <= 4; i++) { float w = 1.0 - abs(float(i)) / 5.0; float cx = (float(i) * 2.6 * (1.0 + 2.5 * uFxB.z) - 2.2 - 7.0 * uFxB.z) * px; vec3 q = yiq(texture2D(uSig, uv + vec2(cx, 0.0)).rgb); vec3 q2 = yiq(texture2D(uSig, uv + vec2(cx, 2.0 / uRes.y)).rgb); C += w * (q.yz * 0.62 + q2.yz * 0.38); ws += w; }
  C /= ws; C *= uFxA.z * (1.0 - 0.85 * cb); { float cs = cos(uFxA.w), sn = sin(uFxA.w); C = vec2(C.x * cs - C.y * sn, C.x * sn + C.y * cs); }
  Y *= uFxB.w;
  /* noise. luma: fine, a little streaky along the line. chroma: big soft blotches that crawl */
  vec2 np = vec2(tv.x * 2.9 + h1(fr) * 7.0, line / 256.0 + h1(fr + 3.0) * 5.0);
  float ny = (nz(np).r + nz(np * vec2(0.5, 1.0) + 0.31).g - 1.0);
  Y += ny * (0.020 + 0.060 * gain) * (0.6 + 0.8 * (1.0 - Y));
  vec2 cp = vec2(tv.x * 0.21 + h1(fr * 1.7) * 3.0, line / 256.0 * 0.5 + h1(fr * 0.9) * 9.0);
  C += (nz(cp).ba - 0.5) * (0.030 + 0.075 * gain);
  /* a dropout: oxide missing from the tape. the deck fills it from the line above, not quite well enough */
  float dl = h1(line * 1.913 + floor(fr * 0.5) * 7.77);
  if (dl > 0.99996 - 0.03 * band - uDrop - 0.3 * cb) { float x0 = h1(dl * 91.7), len = 0.04 + 0.2 * h1(dl * 13.1); float k = smoothstep(x0, x0 + 0.004, tv.x) * smoothstep(x0 + len, x0 + len * 0.7, tv.x); Y = mix(Y, 0.92, k * 0.75); C *= 1.0 - k; }
  /* the head switch: the last lines are noise from the other head */
  Y = mix(Y, nz(vec2(tv.x * 0.7 + fr * 0.13, line * 0.37)).r * 0.75 + 0.1, hs * 0.55);
  Y = mix(Y, nz(vec2(tv.x * 1.3 + fr * 0.31, line * 0.11)).g, band * 0.5); C *= 1.0 - 0.7 * band;
  /* no signal: snow where the heads read nothing, black where the deck mutes the picture */
  float sn = clamp(uFxA.y + 0.8 * cb, 0.0, 1.0); float snow = nz(vec2(tv.x * 1.7 + h1(fr * 1.3) * 9.0, line * 0.43 + h1(fr) * 3.0)).r; snow = snow * snow * 1.2;
  Y = mix(Y, snow, sn); C *= 1.0 - sn;
  float bk = clamp(uFxA.x + blank, 0.0, 1.0); Y = mix(Y, 0.03 + 0.03 * nz(vec2(tv.x * 3.1 + fr * 0.7, line * 0.21)).g, bk); C *= 1.0 - bk;
  vec3 c = clamp(rgb(vec3(Y, C)), 0.0, 1.0);
  /* the tube-era trick still in these decks: a little of the last frame's same line is left in */
  c = mix(c, prev, 0.14);
  gl_FragColor = vec4(c, 1.0);
}`,Xv=`
varying vec2 vUv; uniform sampler2D uTex, uPrev; uniform float uField;
void main(){ gl_FragColor = vec4(mod(floor(vUv.y * 480.0) + uField, 2.0) > 0.5 ? texture2D(uPrev, vUv).rgb : texture2D(uTex, vec2(vUv.x, (floor(vUv.y * 240.0) + 0.5) / 240.0)).rgb, 1.0); }`,Yv=`
varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uRes; uniform vec4 uRect; uniform float uFrame;
float h1(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec2 uv = (vUv - uRect.xy) / uRect.zw;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  /* overscan: the capture trims the ragged left edge and most of the head switch */
  uv = uv * vec2(0.972, 0.972) + vec2(0.016, 0.022);
  float ly = 1.0 / uRes.y;
  vec3 c = texture2D(uTex, uv).rgb * 0.5 + (texture2D(uTex, uv + vec2(0.0, ly)).rgb + texture2D(uTex, uv - vec2(0.0, ly)).rgb) * 0.25;
  /* somebody digitised this once: faint blocking in the flat dark areas */
  vec2 blk = floor(uv * uRes / 8.0); float l = dot(c, vec3(0.3, 0.6, 0.1));
  c += (h1(blk + floor(uFrame / 6.0)) - 0.5) * 0.010 * smoothstep(0.35, 0.05, l);
  gl_FragColor = vec4(c, 1.0);
}`,Kv=`
varying vec2 vUv; uniform sampler2D uScene, uExp; uniform vec4 uRect;
void main(){ vec2 uv = (vUv - uRect.xy) / uRect.zw; if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  vec3 c = texture2D(uScene, uv).rgb * texture2D(uExp, vec2(0.5)).r; c = mix(c, 0.8 + (c - 0.8) * 0.28, step(0.8, c)); gl_FragColor = vec4(pow(clamp(c, 0.0, 1.0), vec3(0.47)), 1.0); }`,Zv=`
varying vec2 vUv; uniform sampler2D uD; uniform mat4 uIP, uP; uniform vec2 uT;
vec3 pos(vec2 uv){ vec4 p = uIP * vec4(uv * 2.0 - 1.0, texture2D(uD, uv).r * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
void main(){ float d0 = texture2D(uD, vUv).r; vec3 p = pos(vUv); if (d0 > 0.99999 || -p.z > 40.0) { gl_FragColor = vec4(1.0, min(1.0, -p.z / 80.0), 0.0, 1.0); return; }
  vec3 a = pos(vUv + vec2(uT.x, 0.0)) - p, b = p - pos(vUv - vec2(uT.x, 0.0)), c = pos(vUv + vec2(0.0, uT.y)) - p, d = p - pos(vUv - vec2(0.0, uT.y));
  vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(d.z) ? c : d));
  float an = 6.2832 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))), R = 0.42, o = 0.0, o2 = 0.0; float r1 = min(R * uP[1][1] * 0.5 / -p.z, 0.30);
  for (int i = 0; i < 16; i++) { float t = (float(i) + 0.5) / 16.0, q = an + float(i) * 2.39996; t *= t; vec3 s = pos(vUv + vec2(cos(q) * uP[0][0] / uP[1][1], sin(q)) * r1 * t) - p; float l = length(s); o += max(0.0, dot(n, s) / max(l, 1e-3) - 0.06) * (1.0 - smoothstep(R * 0.4, R * 1.4, l)); }
  gl_FragColor = vec4(clamp(1.0 - o / 16.0 * 2.1, 0.0, 1.0), min(1.0, -p.z / 80.0), 0.0, 1.0); }`,Jv=`
varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uT;
void main(){ vec2 c = texture2D(uTex, vUv).rg; float s = c.r, w = 1.0; for (int i = -3; i <= 3; i++) { if (i == 0) continue; vec2 q = texture2D(uTex, vUv + uT * float(i)).rg; float k = exp(-abs(q.g - c.g) * 260.0 / (1.0 + c.g * 30.0)) * (1.0 - abs(float(i)) * 0.2); s += q.r * k; w += k; } gl_FragColor = vec4(s / w, c.g, 0.0, 1.0); }`,Qv=`
#define NL 16
varying vec2 vUv; uniform sampler2D uD; uniform mat4 uIVP; uniform vec3 uCam; uniform vec4 uL[NL]; uniform vec3 uLC[NL]; uniform vec4 uAir;
void main(){ vec4 q = uIVP * vec4(vUv * 2.0 - 1.0, texture2D(uD, vUv).r * 2.0 - 1.0, 1.0); vec3 v = q.xyz / q.w - uCam; float D = min(length(v), 40.0); v = normalize(v); vec3 s = vec3(0.0);
  for (int i = 0; i < NL; i++) { float pw = abs(uL[i].w); if (pw <= 0.0) continue; vec3 o = uL[i].xyz - uCam; float b = dot(o, v), h = sqrt(max(dot(o, o) - b * b, 0.02)); h = max(h, 0.16);
    /* closest point of the ray to the lamp, kept inside the part you can see: how much the lamp shines that way (they throw light down) */
    vec3 c = v * clamp(b, 0.0, D) - o; float dn = -c.y / max(length(c), 0.05), e = uL[i].w < 0.0 ? 0.6 : smoothstep(-0.15, 0.75, dn);
    float far = 1.0 - smoothstep(6.0, 11.0, length(c)); s += uLC[i] * (pw * uAir.y * e * far * (atan((D - b) / h) + atan(b / h)) / h); }
  gl_FragColor = vec4(s * uAir.x / 12.566, 1.0); }`,$v=`
varying vec2 vUv; uniform sampler2D uTex, uA, uS; uniform vec4 uAir;
void main(){ vec3 c = texture2D(uTex, vUv).rgb; float a = texture2D(uA, vUv).r; vec3 s = texture2D(uS, vUv).rgb; float l = dot(c, vec3(0.3, 0.6, 0.1)); if (!(l >= 0.0 && l < 6e4)) { c = vec3(0.0); l = 0.0; }   /* one bad pixel in a blue moon: don't let the exposure meter eat it */
  gl_FragColor = vec4(c * mix(1.0, a, uAir.z * (1.0 - smoothstep(0.12, 0.5, l))) + s, 1.0); }`,e_=`
#define NL 16
uniform vec4 uL[NL]; uniform vec3 uLC[NL]; uniform float uTime, uPx, uGain; varying vec3 vC; varying float vA; attribute vec4 seed;
void main(){ vec3 B = vec3(5.0, 2.6, 5.0); vec3 p = seed.xyz * B + vec3(sin(uTime * 0.21 + seed.w * 40.0) * 0.25 + uTime * 0.013, -uTime * 0.02 * (0.4 + seed.w) + sin(uTime * 0.37 + seed.w * 90.0) * 0.07, cos(uTime * 0.17 + seed.w * 60.0) * 0.25);
  vec3 c = vec3(cameraPosition.x, 1.3, cameraPosition.z); p = mod(p - c + B * 0.5, B) - B * 0.5 + c; vC = vec3(0.0);
  for (int i = 0; i < NL; i++) { vec3 d = uL[i].xyz - p; float d2 = max(dot(d, d), 0.3); vC += uLC[i] * abs(uL[i].w) / d2 * (1.0 - smoothstep(4.0, 7.0, sqrt(d2))); }
  vec4 v = viewMatrix * vec4(p, 1.0); float z = -v.z; vA = smoothstep(0.25, 0.7, z) * (1.0 - smoothstep(1.8, 2.5, z)) * (0.35 + 0.65 * seed.w * seed.w); vC *= uGain; gl_PointSize = clamp(uPx * (0.0016 + 0.0022 * seed.w) / z, 1.0, 5.0); gl_Position = projectionMatrix * v; }`,t_=`
varying vec3 vC; varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float k = smoothstep(0.5, 0.1, length(d)); gl_FragColor = vec4(vC * vA * k, 1.0); }`,Ic=(n,e,t=260)=>{const i=new xt,s=new Float32Array(t*4);let r=7;for(let l=0;l<s.length;l++)s[l]=(r=r*16807%2147483647)/2147483647;i.setAttribute("position",new rt(new Float32Array(t*3),3)),i.setAttribute("seed",new rt(s,4));const a=new Rt({vertexShader:e_,fragmentShader:t_,transparent:!0,depthWrite:!1,blending:2,uniforms:{uL:e.uL,uLC:e.uLC,uTime:e.uTime,uPx:{value:1500},uGain:{value:.01}}}),o=new Ih(i,a);return o.frustumCulled=!1,o.renderOrder=9,n.add(o),o},Dc={make(n,e){const t=n.SW,i=n.SH,s=Wt,r=(c,u)=>new jt(c,u,{type:s,depthBuffer:!1,minFilter:$e,magFilter:$e});n.comp=new jt(t,i,{type:s,depthBuffer:!1,generateMipmaps:!0,minFilter:di,magFilter:$e}),n.airR=[r(t>>1,i>>1),r(t>>1,i>>1),r(t>>2,i>>2)];const a=Array.from({length:16},()=>new Ge(0,-100,0,0)),o=Array.from({length:16},()=>new z(1,1,1));n.air={L:a,C:o,uAir:new Ge(0,0,0,0),ip:new De,ivp:new De,cam:new z};const l=n.air,h={value:n.scene.depthTexture};Object.assign(n.m,{aAo:e(Zv,{uD:h,uIP:{value:l.ip},uP:{value:new De},uT:{value:new Ie(1/t,1/i)}}),aBl:e(Jv,{uTex:{value:null},uT:{value:new Ie}}),aSc:e(Qv,{uD:h,uIVP:{value:l.ivp},uCam:{value:l.cam},uL:{value:a},uLC:{value:o},uAir:{value:l.uAir}}),aMx:e($v,{uTex:{value:n.scene.texture},uA:{value:n.airR[0].texture},uS:{value:n.airR[2].texture},uAir:{value:l.uAir}})})},run(n,e,t,i){const s=n.air,r=n.m;s.uAir.set(i[0],i[1],i[2],0),s.ip.copy(e.projectionMatrixInverse),s.ivp.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),s.cam.setFromMatrixPosition(e.matrixWorld),r.aAo.uniforms.uP.value.copy(e.projectionMatrix);for(let h=0;h<16;h++){const c=t.uL.value[h],u=t.uLC.value[h];c?(s.L[h].copy(c),s.C[h].copy(u)):s.L[h].set(0,-100,0,0)}const[a,o,l]=n.airR;n.pass(r.aAo,a),r.aBl.uniforms.uTex.value=a.texture,r.aBl.uniforms.uT.value.set(2/n.SW,0),n.pass(r.aBl,o),r.aBl.uniforms.uTex.value=o.texture,r.aBl.uniforms.uT.value.set(0,2/n.SH),n.pass(r.aBl,a),n.pass(r.aSc,l),n.pass(r.aMx,n.comp)}};class Nc{constructor(e,t,i){this.r=e,i<1&&(this.SW=720,this.SH=540);const s=Wt;this.scene=new jt(this.SW,this.SH,{type:s,samples:i>=1?4:0,depthBuffer:!0,minFilter:$e,magFilter:$e,depthTexture:new Cs(this.SW,this.SH)});const r=(o,l,h=Zt,c=$e)=>new jt(o,l,{type:h,depthBuffer:!1,minFilter:c,magFilter:c,wrapS:kt,wrapT:kt});this.sig=r(this.W,this.H),this.sigH=r(this.W,this.H/2),this.outH=r(this.W,this.H/2),this.out=[r(this.W,this.H),r(this.W,this.H)],this.exp=[r(1,1,s,vt),r(1,1,s,vt)],this.bright=r(240,180,s),this.blurA=r(240,180,s),this.smear=r(240,1,s);const a=(o,l)=>new Rt({vertexShader:Bv,fragmentShader:o,uniforms:l,depthTest:!1,depthWrite:!1});Dc.make(this,a),this.m.meter=a(Gv,{uScene:{value:this.comp.texture},uPrev:{value:null},uDt:{value:.016},uInit:{value:1},uLod:{value:Math.log2(this.SW/30)},uTarget:{value:this.target}}),this.m.bright=a(Vv,{uScene:{value:this.comp.texture},uExp:{value:null}}),this.m.blur=a(Hv,{uTex:{value:null},uDir:{value:new Ie}}),this.m.smear=a(Wv,{uTex:{value:null}}),this.m.lens=a(jv,{uScene:{value:this.comp.texture},uExp:{value:null},uBloom:{value:this.bright.texture},uSmear:{value:this.smear.texture},uFocus:{value:0},uSkew:{value:0},uZoom:{value:0},uMove:{value:new Ie},uWB:{value:new z(1,1,1)},uAspect:{value:4/3},uAwb:{value:0},uHalf:{value:-1}}),this.m.tape=a(qv,{uSig:{value:this.sig.texture},uPrev:{value:null},uNoise:{value:t},uExp:{value:null},uField:{value:0},uFrame:{value:0},uGlitch:{value:0},uTrack:{value:.5},uFxA:{value:new Ge(0,0,1,0)},uFxB:{value:new Ge(0,0,0,1)},uBand:{value:new Ge(0,.05,0,0)},uTear:{value:new Ge(0,0,0,0)},uDrop:{value:0},uHalf:{value:0},uRes:{value:new Ie(this.W,this.H)}}),this.m.weave=a(Xv,{uTex:{value:this.outH.texture},uPrev:{value:null},uField:{value:0}}),this.m.show=a(Yv,{uTex:{value:null},uRes:{value:new Ie(this.W,this.H)},uRect:{value:this.rect},uFrame:{value:0}}),this.m.raw=a(Kv,{uScene:{value:this.comp.texture},uExp:{value:null},uRect:{value:this.rect}}),this.quad=new _t(new ts(2,2),this.m.show),this.quad.frustumCulled=!1,this.qs.add(this.quad)}r;SW=960;SH=720;W=720;H=480;scene;sig;out;exp;bright;blurA;smear;quad;cam=new Nn(-1,1,1,-1,0,1);qs=new on;m={};frame=0;flip=0;first=!0;rect=new Ge(0,0,1,1);raw=!1;target=.25;awb=0;fx={black:0,snow:0,chroma:1,hue:0,vshift:0,flag:0,bleed:0,level:1,bandY:0,bandH:.05,band:0,tearY:0,tearH:0,tear:0,drop:0,glitch:0,track:.5,freeze:!1};clearFx(){const e=this.fx;e.black=e.snow=e.hue=e.vshift=e.flag=e.bleed=e.band=e.tear=e.tearH=e.drop=e.glitch=0,e.chroma=e.level=1,e.freeze=!1}layout(e,t){const i=e/t,s=4/3;if(i>s){const r=s/i;this.rect.set((1-r)/2,0,r,1)}else{const r=i/s;this.rect.set(0,(1-r)/2,1,r)}}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.qs,this.cam)}render(e,t,i){const s=this.r,r=this.m;s.setRenderTarget(this.scene),s.render(e,t),Dc.run(this,t,this.airSh,this.airK);const a=this.exp[this.flip],o=this.exp[1-this.flip];if(r.meter.uniforms.uPrev.value=a.texture,r.meter.uniforms.uDt.value=i.dt,r.meter.uniforms.uTarget.value=this.target,r.meter.uniforms.uInit.value=this.first?1:0,this.pass(r.meter,o),this.raw){r.raw.uniforms.uExp.value=o.texture,this.pass(r.raw,null),this.flip=1-this.flip,this.frame++,this.first=!1;return}r.bright.uniforms.uExp.value=o.texture,this.pass(r.bright,this.bright),r.smear.uniforms.uTex.value=this.bright.texture,this.pass(r.smear,this.smear),r.blur.uniforms.uTex.value=this.bright.texture,r.blur.uniforms.uDir.value.set(1/240,0),this.pass(r.blur,this.blurA),r.blur.uniforms.uTex.value=this.blurA.texture,r.blur.uniforms.uDir.value.set(0,1/180),this.pass(r.blur,this.bright);const l=this.fx;if(l.freeze&&!this.first){r.show.uniforms.uTex.value=this.out[this.flip].texture,r.show.uniforms.uFrame.value=this.frame,this.pass(r.show,null),this.frame++;return}const h=!this.first&&l.vshift===0&&l.black===0,c=r.lens.uniforms;c.uExp.value=o.texture,c.uFocus.value=i.focus,c.uSkew.value=i.skew,c.uZoom.value=i.zoom,c.uMove.value.set(i.move[0],i.move[1]),c.uWB.value.set(i.wb[0],i.wb[1],i.wb[2]),c.uAwb.value=this.awb,c.uHalf.value=h?this.frame&1:-1,this.pass(r.lens,h?this.sigH:this.sig);const u=this.out[this.flip],d=this.out[1-this.flip],p=r.tape.uniforms;p.uPrev.value=u.texture,p.uExp.value=o.texture,p.uField.value=this.frame&1,p.uFrame.value=this.frame,p.uGlitch.value=Math.max(i.glitch,l.glitch),p.uTrack.value=l.glitch>i.glitch?l.track:i.track,p.uFxA.value.set(l.black,l.snow,l.chroma,l.hue),p.uFxB.value.set(l.vshift,l.flag,l.bleed,l.level),p.uBand.value.set(l.bandY,l.bandH,l.band,0),p.uTear.value.set(l.tearY,l.tearH,l.tear,0),p.uDrop.value=l.drop,p.uHalf.value=h?1:0,p.uSig.value=(h?this.sigH:this.sig).texture,this.pass(r.tape,h?this.outH:d),h&&(r.weave.uniforms.uPrev.value=u.texture,r.weave.uniforms.uField.value=p.uField.value,this.pass(r.weave,d)),this.first&&(p.uPrev.value=d.texture,p.uField.value=1,this.pass(r.tape,u),p.uPrev.value=u.texture,p.uField.value=0,this.pass(r.tape,d)),r.show.uniforms.uTex.value=d.texture,r.show.uniforms.uFrame.value=this.frame,this.pass(r.show,null),this.flip=1-this.flip,this.frame++,this.first=!1}reset(){this.first=!0}readScene(e,t,i,s){const r=new Uint16Array(i*s*4),a=[0,0,0];this.r.readRenderTargetPixels(this.scene,e,t,i,s,r);for(let o=0;o<i*s;o++)for(let l=0;l<3;l++)a[l]+=hh.fromHalfFloat(r[o*4+l])/(i*s);return a}meter(){const e=new Uint16Array(4);return this.r.readRenderTargetPixels(this.exp[this.flip],0,0,1,1,e),[0,1,2].map(t=>hh.fromHalfFloat(e[t]))}dispose(){for(const e of[this.scene,this.comp,...this.airR,this.sigH,this.outH,this.sig,...this.out,...this.exp,this.bright,this.blurA,this.smear])e.dispose();for(const e in this.m)this.m[e].dispose();this.quad.geometry.dispose()}}const ti=(n,e,t)=>Math.max(e,Math.min(t,n)),Bn=.12,i_=new Set;function Ls(n,e){const t=Math.floor(n),i=n-t,s=i*i*(3-2*i),r=a=>{const o=Math.sin((a+e*57.3)*127.1)*43758.5453;return(o-Math.floor(o))*2-1};return r(t)*(1-s)+r(t+1)*s}const Oo=(n,e)=>Ls(n,e)*.55+Ls(n*2.1,e+1)*.28+Ls(n*4.3,e+2)*.17;class s_{x=0;z=0;vx=0;vz=0;yawT=0;pitchT=0;yaw=0;pitch=0;roll=0;wy=0;wp=0;zoom=0;zoomT=0;zoomV=0;step=0;foot=1;speed=0;moving=!1;idle=0;turnAcc=0;bobY=0;kick=0;kickV=0;fInv=1/3;fVel=0;fDelay=0;focus=0;focusNear=0;t=0;glitch=0;glitchAt=40+Math.random()*70;track=.5;wbT=Math.random()*100;keys=new Set;look=[0,0];stick=[0,0];extra=[];lock=!1;fallY=0;plan=null;onStep=()=>{};onZoom=()=>{};EYE=1.5;hfov(){return(58-38*this.zoom)*Math.PI/180}ray(e,t,i,s=30){if(this.plan)return this.plan.ray(this.x,this.z,t,i,s);let r=Math.floor(this.x/ee),a=Math.floor(this.z/ee);const o=t>0?1:-1,l=i>0?1:-1;let h=t!==0?((r+(o>0?1:0))*ee-this.x)/t:1/0,c=i!==0?((a+(l>0?1:0))*ee-this.z)/i:1/0;const u=t!==0?ee/Math.abs(t):1/0,d=i!==0?ee/Math.abs(i):1/0;for(let p=0;p<80;p++){let m,_;if(h<c?(m=h,_=es(e,o>0?r+1:r,a),r+=o,h+=u):(m=c,_=$i(e,r,l>0?a+1:a),a+=l,c+=d),m>s)return s;if(_===Ut||_===lr)return m}return s}collide(e){if(this.plan){this.plan.collide(this);return}const t=.27,i=Math.floor(this.x/ee),s=Math.floor(this.z/ee),r=[],a=Ps/2+.012;for(let o=s-1;o<=s+2;o++)for(let l=i-1;l<=i+2;l++){const h=$i(e,l,o),c=es(e,l,o);h===Ut&&r.push({x0:l*ee,z0:o*ee-a,x1:(l+1)*ee,z1:o*ee+a}),c===Ut&&r.push({x0:l*ee-a,z0:o*ee,x1:l*ee+a,z1:(o+1)*ee}),h===lr&&(r.push({x0:l*ee,z0:o*ee-a,x1:l*ee+Bn,z1:o*ee+a}),r.push({x0:(l+1)*ee-Bn,z0:o*ee-a,x1:(l+1)*ee,z1:o*ee+a})),c===lr&&(r.push({x0:l*ee-a,z0:o*ee,x1:l*ee+a,z1:o*ee+Bn}),r.push({x0:l*ee-a,z0:(o+1)*ee-Bn,x1:l*ee+a,z1:(o+1)*ee}));const u=Lc(e,l,o)?Pc/2+.012:h||c||$i(e,l-1,o)||es(e,l,o-1)?a:0;u&&r.push({x0:l*ee-u,z0:o*ee-u,x1:l*ee+u,z1:o*ee+u})}for(const o of this.extra)r.push(o);for(let o=0;o<3;o++)for(const l of r){const h=ti(this.x,l.x0,l.x1),c=ti(this.z,l.z0,l.z1);let u=this.x-h,d=this.z-c;const p=u*u+d*d;if(p>=t*t)continue;if(p<1e-9){const g=this.x-l.x0,f=l.x1-this.x,x=this.z-l.z0,S=l.z1-this.z,M=Math.min(g,f,x,S);M===g?this.x=l.x0-t:M===f?this.x=l.x1+t:M===x?this.z=l.z0-t:this.z=l.z1+t;continue}const m=Math.sqrt(p);u/=m,d/=m,this.x=h+u*t,this.z=c+d*t;const _=this.vx*u+this.vz*d;_<0&&(this.vx-=_*u,this.vz-=_*d)}}update(e,t,i){this.t+=e;const s=this.t,r=.0021*(this.hfov()/1.012);this.lock&&(this.look[0]=this.look[1]=0),this.yawT-=this.look[0]*r,this.pitchT=ti(this.pitchT-this.look[1]*r,-1.25,1.25),this.look[0]=this.look[1]=0;const a=this.lock?i_:this.keys,o=this.lock?[0,0]:this.stick;let l=(a.has("KeyD")||a.has("ArrowRight")?1:0)-(a.has("KeyA")||a.has("ArrowLeft")?1:0)+o[0],h=(a.has("KeyW")||a.has("ArrowUp")?1:0)-(a.has("KeyS")||a.has("ArrowDown")?1:0)+o[1];const c=Math.hypot(l,h);c>1&&(l/=c,h/=c);const u=(a.has("ShiftLeft")||a.has("ShiftRight")||c>1.3?2.25:1.28)*(h<-.1?.72:1)*(1-.25*this.zoom),d=Math.sin(this.yaw),p=Math.cos(this.yaw),m=(-d*h+p*l*.85)*u,_=(-p*h-d*l*.85)*u,g=c>.05?4.6:6.5,f=m-this.vx,x=_-this.vz,S=Math.hypot(f,x),M=g*e;S>M?(this.vx+=f/S*M,this.vz+=x/S*M):(this.vx=m,this.vz=_),this.x+=this.vx*e,this.z+=this.vz*e,this.collide(t);const E=Math.hypot(this.vx,this.vz);this.speed=E;const T=ti(E/1.28,0,1.8),v=.62+.16*ti(E/2.25,0,1),b=this.moving;this.moving=E>.28,this.moving?(this.idle=0,this.step+=E*e/v,this.step>=1&&(this.step-=1,this.foot=-this.foot,this.onStep(this.foot,E,0),this.kickV-=.055*(.6+.5*T))):(this.idle+=e,b&&(this.foot=-this.foot,this.onStep(this.foot,.6,1),this.kickV-=.03,this.step=.5)),this.turnAcc+=Math.abs(this.wy)*e,!this.moving&&this.turnAcc>.85&&(this.turnAcc=0,this.foot=-this.foot,this.onStep(this.foot,.45,1)),this.moving&&(this.turnAcc=0);const P=this.step*Math.PI*2,C=this.moving?1:Math.max(0,1-this.idle*4),D=-Math.abs(Math.sin(P*.5))*.034*T*C+.017*T*C;this.bobY+=(D-this.bobY)*Math.min(1,e*18);const U=Math.sin(P*.5+(this.foot>0?0:Math.PI))*.016*T*C,k=2*Math.PI*2.3,L=.72,W=k*k*(this.yawT-this.yaw)-2*L*k*this.wy,Y=k*k*(this.pitchT-this.pitch)-2*L*k*this.wp;this.wy+=W*e,this.wp+=Y*e,this.yaw+=this.wy*e,this.pitch+=this.wp*e,this.kickV+=(-260*this.kick-17*this.kickV)*e,this.kick+=this.kickV*e;const R=(.0042+.0105*T+.004*ti(Math.abs(this.wy)+Math.abs(this.wp),0,2))*(1+.5*this.zoom),j=Math.sin(s*1.55)*.0022*(1-ti(T,0,1)),V=Oo(s*.9,1)*R+Ls(s*7.3,2)*R*.1+U*.25,K=Oo(s*.8,5)*R*.85+Ls(s*8.1,6)*R*.09+j+this.kick+Math.sin(P)*.004*T*C,ie=Oo(s*.6,9)*R*1.2+U*.55-this.wy*.012+this.vx*0;this.roll+=(ie-this.roll)*Math.min(1,e*9);const Ee=(a.has("KeyE")||a.has("Equal")?1:0)-(a.has("KeyQ")||a.has("Minus")?1:0);Ee&&(this.zoomT=ti(this.zoomT+Ee*e*.42,0,1));const Ue=ti((this.zoomT-this.zoom)*7,-.42,.42);this.zoomV+=(Ue-this.zoomV)*Math.min(1,e*10),this.zoom=ti(this.zoom+this.zoomV*e,0,1),this.onZoom(Math.abs(this.zoomV)/.42);const J=Math.max(.25,this.ray(t,-Math.sin(this.yaw)*Math.cos(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch),30)/Math.max(.35,Math.cos(this.pitch))),oe=1/(this.focusNear>0?this.focusNear:this.pitch<-.25?Math.min(J,this.EYE/Math.sin(-this.pitch)):this.pitch>.3?Math.min(J,((this.plan?this.plan.ceil(this.x,this.z):Lt)-this.EYE)/Math.sin(this.pitch)):J),ye=oe-this.fInv;Math.abs(ye)>.12*(1-.6*this.zoom)?this.fDelay+=e:this.fDelay=Math.max(0,this.fDelay-e*2),this.fDelay>.22?(this.fVel+=(7.5*7.5*ye-2*.42*7.5*this.fVel)*e,this.fInv+=this.fVel*e,Math.abs(ye)<.02&&Math.abs(this.fVel)<.05&&(this.fDelay=0)):this.fVel*=Math.exp(-e*6),this.focus=ti(Math.abs(oe-this.fInv)*(.42+2.4*this.zoom),0,1),s>this.glitchAt&&(this.glitch=1,this.glitchAt=s+45+Math.random()*110,this.track=.15+Math.random()*.2),this.glitch=Math.max(0,this.glitch-e*2.6),this.track+=e*.5,this.wbT+=e;const Re=this.hfov(),me=2*Math.atan(Math.tan(Re/2)*.75);i.px=this.x+Math.cos(this.yaw)*U,i.py=this.EYE+this.bobY+Math.sin(s*1.55)*.004+this.fallY,i.pz=this.z-Math.sin(this.yaw)*U,i.yaw=this.yaw+V,i.pitch=this.pitch+K,i.roll=this.roll,i.fov=me*180/Math.PI;const _e=i.cam;_e.dt=e,_e.focus=this.focus,_e.skew=ti(this.wy*.0035,-.012,.012),_e.zoom=this.zoom,_e.move[0]=ti(this.wy*e*.5/Re,-.03,.03),_e.move[1]=ti(-this.wp*e*.5/me,-.03,.03),_e.wb[0]=.965+.02*Ls(this.wbT*.07,3),_e.wb[1]=1,_e.wb[2]=.87+.05*Ls(this.wbT*.05,4),_e.glitch=this.glitch,_e.track=this.track}}const Gn=12,r_=-1,n_=-9,a_=-6,tt=(n,e)=>n+Math.random()*(e-n),vi=n=>Math.pow(10,n/20);class el{constructor(e){this.man=e}man;buf=new Map;ctx;live=!1;bus;rev=[];revIn;voices=[];bed;vent=[];hvac;zoomG;doorV=null;fridgeV=null;flickG=null;lastStep=-1;lastWet=-1;nextEvent=6;nextHandle=4;t=0;farTone=150+Math.random()*240;revW=[0,0,1,0];upd=0;master;fxGain;fxLp;tapeIn;humMul=1;hvacMul=1;revMul=1;revBias=[0,0,0,0];detune=0;mods=new Map;debug={voices:0,bed:0,room:[0,0,0,0],occl:0};asleep=!1;sleepWorld(){if(!this.live||this.asleep)return;this.asleep=!0;const e=this.ctx.currentTime;for(const t of[...this.voices,...this.vent,...this.doorV?[this.doorV]:[],...this.fridgeV?[this.fridgeV]:[]]){t.g.gain.cancelScheduledValues(e),t.g.gain.setTargetAtTime(0,e,.05);const i=t.src;if(i)try{i.stop(e+.5)}catch{}t.src=null,t.fix=null,this.unbuzz(t,e)}this.bed.gain.setTargetAtTime(0,e,.05),this.hvac.gain.setTargetAtTime(0,e,.05);for(const t of this.rev)t.g.gain.setTargetAtTime(0,e,.1);setTimeout(()=>{for(const t of this.rev)try{this.revIn.disconnect(t.conv)}catch{}},800)}static async load(e){const t=await(await fetch(e+"manifest.json")).json(),i=new el(t),s=window.OfflineAudioContext||window.webkitOfflineAudioContext,r=new s(2,2,32e3),a=new Map;for(const o of Object.values(t))a.has(o.file)||a.set(o.file,fetch(e+o.file).then(l=>l.arrayBuffer()).then(l=>r.decodeAudioData(l)));return await Promise.all(Object.entries(t).map(async([o,l])=>{const h=await a.get(l.file);if(l.at===void 0){i.buf.set(o,h);return}const c=h.sampleRate,u=Math.max(0,Math.floor((l.at-.02)*c)),d=Math.min(h.length,Math.ceil((l.at+l.len+.02)*c)),p=r.createBuffer(h.numberOfChannels,d-u,c);for(let m=0;m<h.numberOfChannels;m++)p.getChannelData(m).set(h.getChannelData(m).subarray(u,d));i.buf.set(o,p)})),i}loop(e,t,i=1){const s=this.buf.get(e),r=this.man[e],a=this.ctx.createBufferSource();a.buffer=s,a.loop=!0,a.playbackRate.value=i;const o=r.loop?.1:0,l=r.loop?r.loop/r.sr:s.duration;return a.loopStart=o,a.loopEnd=o+l,a.connect(t),a.start(0,o+Math.random()*l*.9),a}voice(e=60,t=1.25,i=1.3){const s=this.ctx,r=s.createGain();r.gain.value=0;const a=s.createBiquadFilter();a.type="lowpass",a.frequency.value=12e3,a.Q.value=.5;const o=s.createPanner();o.panningModel="HRTF",o.distanceModel="inverse",o.refDistance=i,o.rolloffFactor=t,o.maxDistance=e;const l=s.createGain();return l.gain.value=.3,r.connect(a),a.connect(o),o.connect(this.bus),o.connect(l),l.connect(this.revIn),{src:null,g:r,lp:a,pan:o,send:l,id:0,fix:null,level:0,rate0:1,bz:null,bzG:null}}start(e,t=e.destination){this.ctx=e,this.voices=[],this.vent=[],this.rev=[];const i=e,s=i.currentTime,r=this.master=i.createGain();r.gain.setValueAtTime(1e-4,s),r.gain.exponentialRampToValueAtTime(vi(n_),s+.035),r.connect(t);const a=i.createDynamicsCompressor();a.threshold.value=-3,a.knee.value=4,a.ratio.value=20,a.attack.value=.002,a.release.value=.12,a.connect(r);const o=i.createDelay(.05);o.delayTime.value=.006,o.connect(a);const l=i.createOscillator();l.frequency.value=.55;const h=i.createGain();h.gain.value=22e-5,l.connect(h),h.connect(o.delayTime),l.start();const c=i.createOscillator();c.frequency.value=6.3;const u=i.createGain();u.gain.value=3e-5,c.connect(u),u.connect(o.delayTime),c.start();const d=this.fxGain=i.createGain();d.gain.value=1,d.connect(o);const p=this.fxLp=i.createBiquadFilter();p.type="lowpass",p.frequency.value=16e3,p.Q.value=.5,p.connect(d),this.tapeIn=o;const m=i.createGain();m.gain.value=vi(r_),m.connect(p);const _=i.createDynamicsCompressor();_.threshold.value=-40,_.knee.value=18,_.ratio.value=2,_.attack.value=.03,_.release.value=1,_.connect(m);const g=i.createBiquadFilter();g.type="lowpass",g.frequency.value=9500,g.Q.value=.6;const f=i.createBiquadFilter();f.type="lowpass",f.frequency.value=11e3,f.Q.value=.7,g.connect(f),f.connect(_);const x=i.createBiquadFilter();x.type="peaking",x.frequency.value=3300,x.Q.value=.9,x.gain.value=3.5,x.connect(g);const S=i.createBiquadFilter();S.type="highpass",S.frequency.value=75,S.Q.value=.6,S.connect(x);const M=i.createChannelSplitter(2),E=i.createChannelMerger(2),T=(C,D,U)=>{const k=i.createGain();k.gain.value=U,M.connect(k,C),k.connect(E,0,D)};T(0,0,.7),T(1,0,.3),T(0,1,.3),T(1,1,.7),E.connect(S),this.bus=i.createGain(),this.bus.gain.value=1,this.bus.channelCount=2,this.bus.channelCountMode="explicit",this.bus.connect(M);const v=i.createGain();v.gain.value=vi(a_),v.connect(p),this.loop("hiss",v);const b=i.createGain();b.gain.value=vi(-8),b.connect(S),this.loop("transport",b),this.zoomG=i.createGain(),this.zoomG.gain.value=0,this.zoomG.connect(S),this.loop("zoom",this.zoomG),this.revIn=i.createGain(),this.revIn.gain.value=1;for(const C of["ir_corridor","ir_small","ir_medium","ir_hall"]){const D=i.createConvolver();D.normalize=!1,D.buffer=this.atRate(this.buf.get(C));const U=i.createGain();U.gain.value=0,this.revIn.connect(D),D.connect(U),U.connect(this.bus),this.rev.push({conv:D,g:U})}for(let C=0;C<Gn;C++)this.voices.push(this.voice());this.bed=i.createGain(),this.bed.gain.value=0;const P=i.createBiquadFilter();P.type="lowpass",P.frequency.value=2400,this.bed.connect(P),P.connect(this.bus),this.loop("bed_hum",this.bed),this.hvac=i.createGain(),this.hvac.gain.value=vi(-7),this.hvac.connect(this.bus),this.loop("hvac",this.hvac);for(let C=0;C<2;C++){const D=this.voice(25,1.6,.9);D.src=this.loop("vent",D.g,tt(.96,1.04)),this.vent.push(D)}this.setListener(0,1.5,0,0,0,-1,0,1,0),this.live=!0}atRate(e){const t=this.ctx.sampleRate;if(Math.abs(e.sampleRate-t)<1)return e;const i=e.sampleRate/t,s=Math.floor(e.length/i),r=this.ctx.createBuffer(e.numberOfChannels,s,t);for(let a=0;a<e.numberOfChannels;a++){const o=e.getChannelData(a),l=r.getChannelData(a),h=o.length-1;for(let c=0;c<s;c++){const u=c*i,d=Math.floor(u),p=u-d,m=o[Math.max(0,d-1)],_=o[d],g=o[Math.min(h,d+1)],f=o[Math.min(h,d+2)];l[c]=(_+.5*p*(g-m+p*(2*m-5*_+4*g-f+p*(3*(_-g)+f-m))))*i}}return r}setListener(e,t,i,s,r,a,o,l,h){const c=this.ctx.listener,u=this.ctx.currentTime;c.positionX?(c.positionX.setTargetAtTime(e,u,.02),c.positionY.setTargetAtTime(t,u,.02),c.positionZ.setTargetAtTime(i,u,.02),c.forwardX.setTargetAtTime(s,u,.02),c.forwardY.setTargetAtTime(r,u,.02),c.forwardZ.setTargetAtTime(a,u,.02),c.upX.setTargetAtTime(o,u,.02),c.upY.setTargetAtTime(l,u,.02),c.upZ.setTargetAtTime(h,u,.02)):(c.setPosition(e,t,i),c.setOrientation(s,r,a,o,l,h))}place(e,t,i,s){const r=e.pan,a=this.ctx.currentTime;r.positionX?(r.positionX.setValueAtTime(t,a),r.positionY.setValueAtTime(i,a),r.positionZ.setValueAtTime(s,a)):r.setPosition(t,i,s)}shot(e,t,i,s,r,a=1,o=.3,l=14e3,h=1.5,c=1){const u=this.buf.get(e);if(!u)return;const d=this.ctx,p=d.createBufferSource();p.buffer=u,p.playbackRate.value=a;const m=d.createGain();m.gain.value=r;const _=d.createBiquadFilter();_.type="lowpass",_.frequency.value=l,_.Q.value=.5;const g=d.createPanner();g.panningModel="HRTF",g.distanceModel="inverse",g.refDistance=h,g.rolloffFactor=c,g.maxDistance=80,g.positionX?(g.positionX.value=t,g.positionY.value=i,g.positionZ.value=s):g.setPosition(t,i,s);const f=d.createGain();f.gain.value=o,p.connect(m),m.connect(_),_.connect(g),g.connect(this.bus),g.connect(f),f.connect(this.revIn),p.start(),p.onended=()=>{try{p.disconnect(),m.disconnect(),_.disconnect(),g.disconnect(),f.disconnect()}catch{}}}unbuzz(e,t){if(!e.bz)return;const i=e.bz,s=e.bzG;e.bz=null,e.bzG=null,s.gain.setTargetAtTime(0,t,.05),i.stop(t+.4),i.onended=()=>{try{i.disconnect(),s.disconnect()}catch{}}}recDrop(e,t=0){if(!this.live)return;const i=this.fxGain.gain,s=this.ctx.currentTime;i.cancelScheduledValues(s),i.setTargetAtTime(t,s,.004),i.setTargetAtTime(1,s+e,.02)}recLevel(e,t){if(!this.live)return;const i=this.fxGain.gain,s=this.ctx.currentTime;i.cancelScheduledValues(s),i.setTargetAtTime(e,s,t*.25),i.setTargetAtTime(1,s+t,t*.4)}recMuffle(e,t=900){if(!this.live)return;const i=this.fxLp.frequency,s=this.ctx.currentTime;i.cancelScheduledValues(s),i.setTargetAtTime(t,s,.03),i.setTargetAtTime(16e3,s+e,.12)}tapeStatic(e,t){const i=this.buf.get(e);if(!i||!this.live)return;const s=this.ctx,r=s.createBufferSource(),a=s.createGain();r.buffer=i,a.gain.value=t,r.connect(a),a.connect(this.tapeIn),r.start(),r.onended=()=>{try{r.disconnect(),a.disconnect()}catch{}}}lx=0;lz=0;fwx=0;fwz=-1;step(e,t,i,s=0){if(!this.live)return;let r;const a=i?6:14;do r=Math.floor(Math.random()*a);while(r===this.lastStep);this.lastStep=r;const o=-this.fwz,l=this.fwx,h=this.lx+o*e*.11+this.fwx*.1,c=this.lz+l*e*.11+this.fwz*.1,u=i?.55:.62+.42*Math.min(1.6,t/1.28)*tt(.85,1.12);if(this.shot((i?"scuff":"step")+r,h,.02,c,u*1.5,tt(.94,1.06)*(1+.04*Math.min(1,t/2.25)),.55,9e3),s>.02){let d;do d=Math.floor(Math.random()*8);while(d===this.lastWet);this.lastWet=d,this.shot("wet"+d,h,.02,c,u*(.5+2.6*s)*tt(.8,1.2),tt(.9,1.1)*(1-.06*s),.4,5200+1500*(1-s))}Math.random()<.6&&this.shot("cloth"+Math.floor(Math.random()*8),this.lx+o*e*.2,1.1,this.lz+l*e*.2,tt(.5,1)*(.5+.5*Math.min(1.5,t/1.28)),tt(.9,1.1),.1)}handle(e){this.live&&this.shot("handle"+Math.floor(Math.random()*8),this.lx+this.fwx*.15,1.45,this.lz+this.fwz*.15,.9*e,tt(.9,1.1),.02,3e3)}zoomMotor(e){this.live&&this.zoomG.gain.setTargetAtTime(e>.02?vi(-15)*Math.min(1,e*2):0,this.ctx.currentTime,.03)}doorSound(e,t,i,s=1){this.shot(e,t,1.1,i,s,tt(.95,1.05),.4)}update(e,t,i,s,r,a,o,l,h,c,u,d){const p=this.ctx,m=p.currentTime;this.t+=e,this.lx=i,this.lz=r;const _=Math.hypot(a,l)||1;if(this.fwx=a/_,this.fwz=l/_,!this.asleep){if(this.setListener(i,s,r,a,o,l,h,c,u),this.upd-=e,this.upd<=0){this.upd=.09;const g=d.lit.map(R=>({f:R,d:(R.x-i)**2+(R.z-r)**2})).sort((R,j)=>R.d-j.d),f=d.pin||[],x=f.length?g.filter(R=>f.includes(R.f.id)&&R.d<900).slice(0,5):[],S=x.length?[...x,...g.filter(R=>!x.includes(R))].slice(0,Gn):g.slice(0,Gn),M=x.length?g.filter(R=>!S.includes(R)):g.slice(Gn),E=new Set(S.map(R=>R.f.id));for(const R of this.voices)if(R.fix&&!E.has(R.fix.id)){R.g.gain.setTargetAtTime(0,m,.12);const j=R.src;R.src=null,R.fix=null,j&&j.stop(m+.6),this.unbuzz(R,m)}const T=new Set(this.voices.filter(R=>R.fix).map(R=>R.fix.id));for(const R of S){if(T.has(R.f.id))continue;const j=this.voices.find(Ee=>!Ee.fix);if(!j)break;const V=R.f,K=(V.id>>>0)%1e3/1e3;j.fix=V,this.place(j,V.x,Lt-.05,V.z);const ie=V.state===2?"hum_bad":"hum_"+"abcdef"[V.voice%6];j.level=vi(-3+7*K+(V.voice===4?2:0))*(.7+.3*V.power),j.rate0=1+(K-.5)*.0012,j.src=this.loop(ie,j.g,j.rate0),j.g.gain.setValueAtTime(0,m)}let v=0,b=0;for(const R of this.voices){if(!R.fix)continue;b++;const j=ei(t,i,s,r,R.fix.x,Lt-.1,R.fix.z,!0);v+=j;const V=d.flick(R.fix.id),K=this.mods.get(R.fix.id),ie=V<.02?0:.1+.9*V,Ee=V<.999||!!K;R.g.gain.setTargetAtTime(R.level*Math.pow(.5,j)*ie*this.humMul*(K?K.gain:1),m,Ee?.015:.18),R.src&&R.src.playbackRate.setTargetAtTime(R.rate0*(1+this.detune)*(K?K.rate:1),m,.25),K&&K.buzz>.01?(R.bz||(R.bzG=p.createGain(),R.bzG.gain.value=0,R.bzG.connect(R.lp),R.bz=this.loop("hum_bad",R.bzG,tt(.97,1.03))),R.bzG.gain.setTargetAtTime(R.level*Math.pow(.5,j)*K.buzz*(.25+.75*V),m,.02)):R.bz&&this.unbuzz(R,m),R.lp.frequency.setTargetAtTime(j===0?12e3:Math.max(500,2600/j),m,.2),R.send.gain.setTargetAtTime(.28+.2*Math.min(2,j),m,.3)}let P=0;for(const R of M)P+=1/(1+R.d/60);const C=vi(-13)*Math.max(.3,Math.min(1.5,.3+P/80));this.bed.gain.setTargetAtTime(C*this.humMul,m,1.2),this.hvac.gain.setTargetAtTime(vi(-7)*this.hvacMul,m,1.6);const D=[];for(let R=0;R<d.vents.length;R+=2)D.push([d.vents[R],d.vents[R+1],(d.vents[R]-i)**2+(d.vents[R+1]-r)**2]);D.sort((R,j)=>R[2]-j[2]),this.vent.forEach((R,j)=>{const V=D[j];if(V&&V[2]<400){this.place(R,V[0],Lt-.05,V[1]);const K=ei(t,i,s,r,V[0],Lt-.1,V[1],!0);R.g.gain.setTargetAtTime(vi(-4)*Math.pow(.5,K),m,.4),R.lp.frequency.setTargetAtTime(K?1800:9e3,m,.3)}else R.g.gain.setTargetAtTime(0,m,.4)});const U=[];for(let R=0;R<16;R++){const j=R/16*Math.PI*2;U.push(this.probe(t,i,r,Math.cos(j),Math.sin(j)))}let k=99,L=0;for(let R=0;R<8;R++){const j=U[R]+U[R+8];j<k&&(k=j),L=Math.max(L,j)}const W=U.reduce((R,j)=>R+j,0)/16,Y=k<2.7&&L>7||!1?[1,0,0,0]:W<2.6?[0,1,0,0]:W<6.5?[0,.25,1,0]:[0,0,.4,1];for(let R=0;R<4;R++)this.revW[R]+=(Math.max(0,Y[R]+this.revBias[R])-this.revW[R])*.12,this.rev[R].g.gain.setTargetAtTime(this.revW[R]*.8*this.revMul,m,.25);if(this.debug.voices=b,this.debug.bed=C,this.debug.room=this.revW.slice(),this.debug.occl=v,d.door){this.doorV||(this.doorV=this.voice(14,2.2,.7),this.doorV.src=this.loop("outside",this.doorV.g),this.doorV.lp.frequency.value=1500),this.place(this.doorV,d.door[0],1,d.door[1]);const R=ei(t,i,s,r,d.door[0],1,d.door[1],!0);this.doorV.g.gain.setTargetAtTime(vi(2)*Math.pow(.45,R),m,.3)}else this.doorV&&this.doorV.g.gain.setTargetAtTime(0,m,.2);if(d.fridge){this.fridgeV||(this.fridgeV=this.voice(30,1.4,1),this.fridgeV.src=this.loop("fridge",this.fridgeV.g)),this.place(this.fridgeV,d.fridge[0],.5,d.fridge[1]);const R=ei(t,i,s,r,d.fridge[0],.8,d.fridge[1],!0);this.fridgeV.g.gain.setTargetAtTime(vi(0)*Math.pow(.5,R),m,.3),this.fridgeV.lp.frequency.setTargetAtTime(R?1200:1e4,m,.3)}else this.fridgeV&&this.fridgeV.g.gain.setTargetAtTime(0,m,.2)}if(this.nextEvent-=e,this.nextEvent<=0){this.nextEvent=tt(11,34);const g=Math.random(),f=Math.random()*Math.PI*2,x=tt(7,26),S=i+Math.cos(f)*x,M=r+Math.sin(f)*x,E=Math.min(1,x/26),T=5e3-3800*E;g<.42?this.shot("tick"+Math.floor(Math.random()*6),S,Lt+.4,M,tt(1.2,2.4),tt(.9,1.12),.6,T):g<.58?this.shot("tile"+Math.floor(Math.random()*4),i+Math.cos(f)*tt(2,8),Lt,r+Math.sin(f)*tt(2,8),tt(.8,1.6),tt(.9,1.1),.4,7e3):g<.74?this.shot("creak"+Math.floor(Math.random()*5),S,Lt+.5,M,tt(1,2),tt(.85,1.1),.7,T):g<.88?this.shot("far"+Math.floor(Math.random()*5),i+Math.cos(f)*40,1,r+Math.sin(f)*40,tt(3,6),tt(.9,1.05),.8,900):this.shot("pipe"+Math.floor(Math.random()*3),S,Lt+.6,M,tt(1.2,2.2),tt(.92,1.05),.7,T)}if(this.farTone-=e,this.farTone<=0){this.farTone=tt(260,520);const g=Math.random()*Math.PI*2;this.shot("far_tone",i+Math.cos(g)*55,1.2,r+Math.sin(g)*55,4,tt(.92,1.04),1.2,700)}this.nextHandle-=e*(1+3*d.shake),this.nextHandle<=0&&(this.nextHandle=tt(5,16),this.handle(tt(.5,1))),d.idle>14&&Math.random()<e*.05&&this.shot("breath"+Math.floor(Math.random()*3),i+this.fwx*-.1,1.55,r+this.fwz*-.1,1,tt(.95,1.05),.05,6e3)}}probe(e,t,i,s,r){let a=.3;const o=18;for(let l=.6;l<=o;l+=.6){if(ei(e,t,1.4,i,t+s*l,1.4,i+r*l))return a;a=l}return o}stop(){if(this.live=!1,!this.ctx)return;try{this.master.gain.setTargetAtTime(0,this.ctx.currentTime,.01)}catch{}const e=this.ctx;e.close&&setTimeout(()=>e.close().catch(()=>{}),60)}}function o_(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new xt;l.morphTargetsRelative=o;let h=0;for(let c=0;c<n.length;++c){const u=n[c];let d=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,m,c),h+=m}}if(t){let c=0;const u=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+c);c+=n[d].attributes.position.count}l.setIndex(u)}for(const c in r){const u=Uc(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(const c in a){const u=a[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){const p=[];for(let _=0;_<a[c].length;++_)p.push(a[c][_][d]);const m=Uc(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function Uc(n){let e,t,i,s=-1,r=0;for(let h=0;h<n.length;++h){const c=n[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}const a=new e(r),o=new rt(a,t,i);let l=0;for(let h=0;h<n.length;++h){const c=n[h];if(c.isInterleavedBufferAttribute){const u=l/t;for(let d=0,p=c.count;d<p;d++)for(let m=0;m<t;m++){const _=c.getComponent(d,m);o.setComponent(d+u,m,_)}}else a.set(c.array,l);l+=c.count*t}return s!==void 0&&(o.gpuType=s),o}function Fc(n,e){if(e===Fu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Wa||e===kl){let t=n.getIndex();if(t===null){const r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,s=[];if(e===Wa)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function l_(n){const e=new Map,t=new Map,i=n.clone();return Oc(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Oc(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Oc(n.children[i],e.children[i],t)}class zc extends sr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new p_(t)}),this.register(function(t){return new f_(t)}),this.register(function(t){return new m_(t)}),this.register(function(t){return new b_(t)}),this.register(function(t){return new T_(t)}),this.register(function(t){return new E_(t)}),this.register(function(t){return new v_(t)}),this.register(function(t){return new __(t)}),this.register(function(t){return new x_(t)}),this.register(function(t){return new M_(t)}),this.register(function(t){return new d_(t)}),this.register(function(t){return new y_(t)}),this.register(function(t){return new g_(t)}),this.register(function(t){return new w_(t)}),this.register(function(t){return new S_(t)}),this.register(function(t){return new c_(t)}),this.register(function(t){return new kc(t,Ve.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new kc(t,Ve.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new A_(t)})}load(e,t,i,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const h=Or.extractUrlBase(e);a=Or.resolveURL(h,this.path)}else a=Or.extractUrlBase(e);this.manager.itemStart(e);const o=function(h){s?s(h):console.error(h),r.manager.itemError(e),r.manager.itemEnd(e)},l=new jh(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(h){try{r.parse(h,a,function(c){t(c),r.manager.itemEnd(e)},o)}catch(c){o(c)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Bc){try{a[Ve.KHR_BINARY_GLTF]=new R_(e)}catch(c){s&&s(c);return}r=JSON.parse(a[Ve.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new G_(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const u=this.pluginCallbacks[c](h);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let c=0;c<r.extensionsUsed.length;++c){const u=r.extensionsUsed[c],d=r.extensionsRequired||[];switch(u){case Ve.KHR_MATERIALS_UNLIT:a[u]=new u_;break;case Ve.KHR_DRACO_MESH_COMPRESSION:a[u]=new C_(r,this.dracoLoader);break;case Ve.KHR_TEXTURE_TRANSFORM:a[u]=new P_;break;case Ve.KHR_MESH_QUANTIZATION:a[u]=new L_;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}h.setExtensions(a),h.setPlugins(o),h.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}}function h_(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function pt(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ve={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class c_{constructor(e){this.parser=e,this.name=Ve.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let o;const l=new Ne(16777215);a.color!==void 0&&l.setRGB(a.color[0],a.color[1],a.color[2],Qt);const h=a.range!==void 0?a.range:0;switch(a.type){case"directional":o=new xp(l),o.target.position.set(0,0,-1),o.add(o.target);break;case"point":o=new vp(l),o.distance=h;break;case"spot":o=new mp(l),o.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return o.position.set(0,0,0),ki(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||"light_"+e),s=Promise.resolve(o),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],r=(s.extensions&&s.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(a){return i._getNodeRef(t.cache,r,a)})}}class u_{constructor(){this.name=Ve.KHR_MATERIALS_UNLIT}getMaterialType(){return Ts}extendParams(e,t,i){const s=[];e.color=new Ne(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(s)}}class d_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=pt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class p_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return pt(this.parser,e,this.name)!==null?bi:null}extendMaterialParams(e,t){const i=pt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ie(r,r)}return Promise.all(s)}}class f_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return pt(this.parser,e,this.name)!==null?bi:null}extendMaterialParams(e,t){const i=pt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}}class m_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DISPERSION}getMaterialType(e){return pt(this.parser,e,this.name)!==null?bi:null}extendMaterialParams(e,t){const i=pt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class g_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return pt(this.parser,e,this.name)!==null?bi:null}extendMaterialParams(e,t){const i=pt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}}class v_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SHEEN}getMaterialType(e){return pt(this.parser,e,this.name)!==null?bi:null}extendMaterialParams(e,t){const i=pt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Qt)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,At)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}}class __{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return pt(this.parser,e,this.name)!==null?bi:null}extendMaterialParams(e,t){const i=pt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}}class x_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_VOLUME}getMaterialType(e){return pt(this.parser,e,this.name)!==null?bi:null}extendMaterialParams(e,t){const i=pt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(r[0],r[1],r[2],Qt),Promise.all(s)}}class M_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IOR}getMaterialType(e){return pt(this.parser,e,this.name)!==null?bi:null}extendMaterialParams(e,t){const i=pt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class y_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SPECULAR}getMaterialType(e){return pt(this.parser,e,this.name)!==null?bi:null}extendMaterialParams(e,t){const i=pt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(r[0],r[1],r[2],Qt),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,At)),Promise.all(s)}}class S_{constructor(e){this.parser=e,this.name=Ve.EXT_MATERIALS_BUMP}getMaterialType(e){return pt(this.parser,e,this.name)!==null?bi:null}extendMaterialParams(e,t){const i=pt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}}class w_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return pt(this.parser,e,this.name)!==null?bi:null}extendMaterialParams(e,t){const i=pt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}}class b_{constructor(e){this.parser=e,this.name=Ve.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class T_{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=i.textureLoader;if(o.uri){const h=i.options.manager.getHandler(o.uri);h!==null&&(l=h)}return i.loadTextureImage(e,a.source,l)}}class E_{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=i.textureLoader;if(o.uri){const h=i.options.manager.getHandler(o.uri);h!==null&&(l=h)}return i.loadTextureImage(e,a.source,l)}}class kc{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,h=s.byteLength||0,c=s.count,u=s.byteStride,d=new Uint8Array(o,l,h);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(c,u,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(c*u);return a.decodeGltfBuffer(new Uint8Array(p),c,u,d,s.mode,s.filter),p})})}else return null}}class A_{constructor(e){this.name=Ve.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const l of s.primitives)if(l.mode!==_i.TRIANGLES&&l.mode!==_i.TRIANGLE_STRIP&&l.mode!==_i.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=i.extensions[this.name].attributes,a=[],o={};for(const l in r)a.push(this.parser.getDependency("accessor",r[l]).then(h=>(o[l]=h,o[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),c=h.isGroup?h.children:[h],u=l[0].count,d=[];for(const p of c){const m=new De,_=new z,g=new Ni,f=new z(1,1,1),x=new Mo(p.geometry,p.material,u);for(let M=0;M<u;M++)o.TRANSLATION&&_.fromBufferAttribute(o.TRANSLATION,M),o.ROTATION&&g.fromBufferAttribute(o.ROTATION,M),o.SCALE&&f.fromBufferAttribute(o.SCALE,M),x.setMatrixAt(M,m.compose(_,g,f));let S=null;for(const M in o)if(M==="_COLOR_0"){const E=o[M];x.instanceColor=new Zs(E.array,E.itemSize,E.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(S===null){const T=x.geometry;S=new xt,S.name=T.name;for(const v in T.attributes)S.setAttribute(v,T.attributes[v]);for(const v in T.morphAttributes)S.morphAttributes[v]=T.morphAttributes[v];T.index!==null&&S.setIndex(T.index),S.morphTargetsRelative=T.morphTargetsRelative;for(const v of T.groups)S.addGroup(v.start,v.count,v.materialIndex);T.boundingBox!==null&&(S.boundingBox=T.boundingBox.clone()),T.boundingSphere!==null&&(S.boundingSphere=T.boundingSphere.clone()),S.drawRange.start=T.drawRange.start,S.drawRange.count=T.drawRange.count,S.userData=Object.assign({},T.userData),x.geometry=S}const E=o[M];S.setAttribute(M,new Zs(E.array,E.itemSize,E.normalized))}ft.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Bc="glTF",Vr=12,Gc={JSON:1313821514,BIN:5130562};class R_{constructor(e){this.name=Ve.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Vr),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bc)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Vr,r=new DataView(e,Vr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Gc.JSON){const h=new Uint8Array(e,Vr+a,o);this.content=i.decode(h)}else if(l===Gc.BIN){const h=Vr+a;this.body=e.slice(h,h+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class C_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ve.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},h={};for(const c in a){const u=ko[c]||c.toLowerCase();o[u]=a[c]}for(const c in e.attributes){const u=ko[c]||c.toLowerCase();if(a[c]!==void 0){const d=i.accessors[e.attributes[c]],p=hr[d.componentType];h[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(c){return new Promise(function(u,d){s.decodeDracoFile(c,function(p){for(const m in p.attributes){const _=p.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}u(p)},o,h,Qt,d)})})}}class P_{constructor(){this.name=Ve.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class L_{constructor(){this.name=Ve.KHR_MESH_QUANTIZATION}}class Vc extends er{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,h=o*3,c=s-t,u=(i-t)/c,d=u*u,p=d*u,m=e*h,_=m-h,g=-2*p+3*d,f=p-d,x=1-g,S=f-d+u;for(let M=0;M!==o;M++){const E=a[_+M+o],T=a[_+M+l]*c,v=a[m+M+o],b=a[m+M]*c;r[M]=x*E+S*T+g*v+f*b}return r}}const I_=new Ni;class D_ extends Vc{interpolate_(e,t,i,s){const r=super.interpolate_(e,t,i,s);return I_.fromArray(r).normalize().toArray(r),r}}const _i={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hc={9728:vt,9729:$e,9984:Rl,9985:Xr,9986:_r,9987:di},Wc={33071:kt,33648:qr,10497:Ms},zo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ko={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},N_={CUBICSPLINE:void 0,LINEAR:yr,STEP:Mr},Bo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function U_(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new bo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gi})),n.DefaultMaterial}function Is(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ki(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function F_(n,e,t){let i=!1,s=!1,r=!1;for(let h=0,c=e.length;h<c;h++){const u=e[h];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);const a=[],o=[],l=[];for(let h=0,c=e.length;h<c;h++){const u=e[h];if(i){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(d)}if(s){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(h){const c=h[0],u=h[1],d=h[2];return i&&(n.morphAttributes.position=c),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function O_(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function z_(n){let e;const t=n.extensions&&n.extensions[Ve.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Go(t.attributes):e=n.indices+":"+Go(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Go(n.targets[i]);return e}function Go(n){let e="";const t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Vo(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function k_(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const B_=new De;class G_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new h_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new pp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Mp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jh(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Is(r,o,s),ki(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[h,c]of a.children.entries())r(c,o.children[h])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ve.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){i.load(Or.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=zo[s.type],o=hr[s.componentType],l=s.normalized===!0,h=new o(s.count*a);return Promise.resolve(new rt(h,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=zo[s.type],h=hr[s.componentType],c=h.BYTES_PER_ELEMENT,u=c*l,d=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let _,g;if(p&&p!==u){const f=Math.floor(d/p),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count;let S=t.cache.get(x);S||(_=new h(o,f*p,s.count*p/c),S=new Ld(_,p/c),t.cache.add(x,S)),g=new Yo(S,l,d%p/c,m)}else o===null?_=new h(s.count*l):_=new h(o,d,s.count*l),g=new rt(_,l,m);if(s.sparse!==void 0){const f=zo.SCALAR,x=hr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,E=new x(a[1],S,s.sparse.count*f),T=new h(a[2],M,s.sparse.count*l);o!==null&&(g=new rt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,b=E.length;v<b;v++){const P=E[v];if(g.setX(P,T[v*l]),l>=2&&g.setY(P,T[v*l+1]),l>=3&&g.setZ(P,T[v*l+2]),l>=4&&g.setW(P,T[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,r=t.images[s];let a=this.textureLoader;if(r.uri){const o=i.manager.getHandler(r.uri);o!==null&&(a=o)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const h=this.loadImageSource(t,i).then(function(c){c.flipY=!1,c.name=a.name||o.name||"",c.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(c.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return c.magFilter=Hc[u.magFilter]||$e,c.minFilter=Hc[u.minFilter]||di,c.wrapS=Wc[u.wrapS]||Ms,c.wrapT=Wc[u.wrapT]||Ms,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==vt&&c.minFilter!==$e,s.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[l]=h,h}loadImageSource(e,t){const i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",h=!1,c;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(p,m){t.parse(d,p,m)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){h=!0;const p=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");c=Promise.resolve(l).then(function(d){return new Promise(function(p,m){let _=p;t.isImageBitmapLoader===!0&&(_=function(g){const f=new wt(g);f.needsUpdate=!0,p(f)}),t.load(Or.resolveURL(d,r.path),_,void 0,m)})})}const u=c.then(function(d){return h===!0&&o.revokeObjectURL(l),ki(d,a),d.userData.mimeType=a.mimeType||k_(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){const r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Ve.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[Ve.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[Ve.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Ph,Ui.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Th,Ui.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return bo}loadMaterial(e){const t=this,i=this.json,s=this.extensions,r=i.materials[e];let a;const o={},l=r.extensions||{},h=[];if(l[Ve.KHR_MATERIALS_UNLIT]){const u=s[Ve.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),h.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new Ne(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Qt),o.opacity=d[3]}u.baseColorTexture!==void 0&&h.push(t.assignTexture(o,"map",u.baseColorTexture,At)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),h.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=si);const c=r.alphaMode||Bo.OPAQUE;if(c===Bo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,c===Bo.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ts&&(h.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ie(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ts&&(h.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ts){const u=r.emissiveFactor;o.emissive=new Ne().setRGB(u[0],u[1],u[2],Qt)}return r.emissiveTexture!==void 0&&a!==Ts&&h.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,At)),Promise.all(h).then(function(){const u=new a(o);return r.name&&(u.name=r.name),ki(u,r),t.associations.set(u,{materials:e}),r.extensions&&Is(s,u,r),u})}createUniqueName(e){const t=it.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[Ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return jc(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const h=e[o],c=z_(h),u=s[c];if(u)a.push(u.promise);else{let d;h.extensions&&h.extensions[Ve.KHR_DRACO_MESH_COMPRESSION]?d=r(h):d=jc(new xt,h,t),h.mode===_i.TRIANGLE_STRIP?d=d.then(p=>Fc(p,kl)):h.mode===_i.TRIANGLE_FAN&&(d=d.then(p=>Fc(p,Wa))),s[c]={primitive:h,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,h=a.length;l<h;l++){const c=a[l].material===void 0?U_(this.cache):this.getDependency("material",a[l].material);o.push(c)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const h=l.slice(0,l.length-1),c=l[l.length-1],u=[];for(let p=0,m=c.length;p<m;p++){const _=c[p],g=a[p];let f;const x=h[p];if(g.mode===_i.TRIANGLES||g.mode===_i.TRIANGLE_STRIP||g.mode===_i.TRIANGLE_FAN||g.mode===void 0){const S=r.isSkinnedMesh===!0,M=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),f=S&&M?new Od(_,x):new _t(_,x),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(g.mode===_i.LINES)f=new Gd(_,x);else if(g.mode===_i.LINE_STRIP)f=new So(_,x);else if(g.mode===_i.LINE_LOOP)f=new Vd(_,x);else if(g.mode===_i.POINTS)f=new Ih(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(f.geometry.morphAttributes).length>0&&O_(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),ki(f,r),g.extensions&&Is(s,f,g),t.assignFinalMaterial(f),u.push(f)}for(let p=0,m=u.length;p<m;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&Is(s,u[0],r),u[0];const d=new ni;r.extensions&&Is(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,m=u.length;p<m;p++)d.add(u[p]);return d})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new $t(ud.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Nn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ki(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let h=0,c=a.length;h<c;h++){const u=a[h];if(u){o.push(u);const d=new De;r!==null&&d.fromArray(r.array,h*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Ko(o,l)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],h=[],c=[];for(let u=0,d=s.channels.length;u<d;u++){const p=s.channels[u],m=s.samplers[p.sampler],_=p.target,g=_.node,f=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",x)),h.push(m),c.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(h),Promise.all(c)]).then(function(u){const d=u[0],p=u[1],m=u[2],_=u[3],g=u[4],f=[];for(let S=0,M=d.length;S<M;S++){const E=d[S],T=p[S],v=m[S],b=_[S],P=g[S];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const C=i._createAnimationTracks(E,T,v,b,P);if(C)for(let D=0;D<C.length;D++)f.push(C[D])}const x=new ap(r,void 0,f);return ki(x,s),x})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){const a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,h=s.weights.length;l<h;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let h=0,c=o.length;h<c;h++)a.push(i.getDependency("node",o[h]));const l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(h){const c=h[0],u=h[1],d=h[2];d!==null&&c.traverse(function(p){p.isSkinnedMesh&&p.bind(d,B_)});for(let p=0,m=u.length;p<m;p++)c.add(u[p]);if(c.userData.pivot!==void 0&&u.length>0){const p=c.userData.pivot,m=u[0];c.pivot=new z().fromArray(p),c.position.x-=p[0],c.position.y-=p[1],c.position.z-=p[2],m.position.set(0,0,0),delete c.userData.pivot}return c})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(h){return s._getNodeRef(s.cameraCache,r.camera,h)})),s._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){o.push(h)}),this.nodeCache[e]=Promise.all(o).then(function(h){let c;if(r.isBone===!0?c=new Mh:h.length>1?c=new ni:h.length===1?c=h[0]:c=new ft,c!==h[0])for(let u=0,d=h.length;u<d;u++)c.add(h[u]);if(r.name&&(c.userData.name=r.name,c.name=a),ki(c,r),r.extensions&&Is(i,c,r),r.matrix!==void 0){const u=new De;u.fromArray(r.matrix),c.applyMatrix4(u)}else r.translation!==void 0&&c.position.fromArray(r.translation),r.rotation!==void 0&&c.quaternion.fromArray(r.rotation),r.scale!==void 0&&c.scale.fromArray(r.scale);if(!s.associations.has(c))s.associations.set(c,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(c);s.associations.set(c,{...u})}return s.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,r=new ni;i.name&&(r.name=s.createUniqueName(i.name)),ki(r,i),i.extensions&&Is(t,r,i);const a=i.nodes||[],o=[];for(let l=0,h=a.length;l<h;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let c=0,u=l.length;c<u;c++){const d=l[c];d.parent!==null?r.add(l_(d)):r.add(d)}const h=c=>{const u=new Map;for(const[d,p]of s.associations)(d instanceof Ui||d instanceof wt)&&u.set(d,p);return c.traverse(d=>{const p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=h(r),r})}_createAnimationTracks(e,t,i,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function h(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}ds[r.path]===ds.weights?(h(e),e.isGroup&&e.children.forEach(h)):l.push(o);let c;switch(ds[r.path]){case ds.weights:c=Ur;break;case ds.rotation:c=Fr;break;case ds.translation:case ds.scale:c=Ln;break;default:i.itemSize===1?c=Ur:c=Ln;break}const u=s.interpolation!==void 0?N_[s.interpolation]:yr,d=this._getArrayFromAccessor(i);for(let p=0,m=l.length;p<m;p++){const _=new c(l[p]+"."+ds[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Vo(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(t){const i=this instanceof Fr?D_:Vc;return new i(this.times,this.values,this.getValueSize()/3,t)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function V_(n,e,t){const i=e.attributes,s=new qi;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,h=o.max;if(l!==void 0&&h!==void 0){if(s.set(new z(l[0],l[1],l[2]),new z(h[0],h[1],h[2])),o.normalized){const c=Vo(hr[o.componentType]);s.min.multiplyScalar(c),s.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new z,l=new z;for(let h=0,c=r.length;h<c;h++){const u=r[h];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),d.normalized){const _=Vo(hr[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;const a=new ai;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function jc(n,e,t){const i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(const a in i){const o=ko[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){const a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return qe.workingColorSpace!==Qt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`),ki(n,e),V_(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?F_(n,e.targets,t):n})}const H_=[["wall_a.jpg",!0,!0],["wall_n.jpg",!1,!0],["wall_o.jpg",!1,!0],["tile_a.jpg",!0,!1],["tile_n.jpg",!1,!1],["tile_o.jpg",!1,!1],["carpet_a.jpg",!0,!0],["carpet_n.jpg",!1,!0],["carpet_o.jpg",!1,!0],["noise.png",!1,!0],["smooth.png",!1,!0]],qc=new WeakMap;async function W_(n,e){const t={};return await Promise.all(H_.map(async([i,s,r])=>{const a=await(await fetch(n+"tex/"+i)).blob(),o=await createImageBitmap(a,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),l=new wt(o);l.flipY=!1,l.premultiplyAlpha=!1,l.colorSpace=s?At:fi,l.wrapS=l.wrapT=r?Ms:kt;const h=i.split(".")[0];if(h==="noise"?(l.minFilter=$e,l.magFilter=$e,l.generateMipmaps=!1):(l.minFilter=di,l.magFilter=$e,l.generateMipmaps=!0,l.anisotropy=h==="smooth"?1:e),h==="smooth")try{const c=document.createElement("canvas");c.width=o.width,c.height=o.height;const u=c.getContext("2d",{willReadFrequently:!0});u.drawImage(o,0,0),qc.set(l,{w:o.width,h:o.height,d:u.getImageData(0,0,o.width,o.height).data})}catch{}l.needsUpdate=!0,t[h]=l})),t}function Ho(n,e){const t=n.geometry,i=new xt,s=new De().multiplyMatrices(e,n.matrixWorld),r=t.attributes.position.clone();r.applyMatrix4(s),i.setAttribute("position",r);const a=t.attributes.normal.clone();a.applyNormalMatrix(new ze().getNormalMatrix(s)),i.setAttribute("normal",a),t.attributes.uv&&i.setAttribute("uv",t.attributes.uv.clone());const o=t.attributes.color;if(o){const l=new Float32Array(o.count*3);for(let h=0;h<o.count;h++)l[h*3]=o.getX(h),l[h*3+1]=o.getY(h),l[h*3+2]=o.getZ(h);i.setAttribute("color",new rt(l,3))}return t.index&&i.setIndex(t.index.clone()),{geo:i,mat:n.material.name||"paint_white",color:!!o}}function Wo(n){const e=new Map;for(const i of n)(e.get(i.mat)||(e.set(i.mat,[]),e.get(i.mat))).push(i);const t=[];for(const[i,s]of e){const r=s.every(f=>f.color);let a=0,o=0;for(const f of s)a+=f.geo.attributes.position.count,o+=f.geo.index?f.geo.index.count:f.geo.attributes.position.count;const l=new Float32Array(a*3),h=new Float32Array(a*3),c=new Float32Array(a*3),u=new Float32Array(a*2),d=new Uint32Array(o);let p=0,m=0,_=!0;for(const f of s){const x=f.geo,S=x.attributes.position.count;if(l.set(x.attributes.position.array,p*3),h.set(x.attributes.normal.array,p*3),r&&c.set(x.attributes.color.array,p*3),x.attributes.uv?u.set(x.attributes.uv.array,p*2):_=!1,x.index)for(let M=0;M<x.index.count;M++)d[m++]=x.index.getX(M)+p;else for(let M=0;M<S;M++)d[m++]=M+p;p+=S,x.dispose()}const g=new xt;g.setAttribute("position",new rt(l,3)),g.setAttribute("normal",new rt(h,3)),r&&g.setAttribute("color",new rt(c,3)),_&&g.setAttribute("uv",new rt(u,2)),g.setIndex(new rt(d,1)),g.computeBoundingSphere(),t.push({geo:g,mat:i,color:r})}return t}async function j_(n){const e=new zc,t=new De,i=async d=>{const p=await e.parseAsync(await(await fetch(n+"models/"+d+".glb")).arrayBuffer(),"");return p.scene.updateMatrixWorld(!0),p.scene},s=["troffer","outlet","diffuser","sprinkler","fridge","figure"],r=await Promise.all([...s.map(i),i("door")]),a={};s.forEach((d,p)=>{const m=[];r[p].traverse(_=>{_.isMesh&&m.push(Ho(_,t))}),a[d]=Wo(m)});const o=r[s.length],l=o.getObjectByName("slab"),h=new De().copy(l.matrixWorld).invert(),c=[],u=[];return o.traverse(d=>{if(!d.isMesh)return;let p=d,m=!1;for(;p;)p===l&&(m=!0),p=p.parent;m?u.push(Ho(d,h)):c.push(Ho(d,t))}),{parts:a,doorFixed:Wo(c),doorLeaf:Wo(u),hinge:new z().setFromMatrixPosition(l.matrixWorld)}}let Xc=null;const Yc=(n,e)=>{Xc||=new Rt({vertexShader:"void main(){ gl_Position = projectionMatrix * viewMatrix * (modelMatrix * vec4(position, 1.0)); }",fragmentShader:"void main(){ gl_FragColor = vec4(0.0); }",colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2});const t=new _t(n,Xc);t.matrixAutoUpdate=!1,t.renderOrder=-5,t.userData.ghost=!0,e.add(t)},gt=It*ee,cr=new De;class q_{constructor(e,t,i,s,r){this.scene=e,this.mats=t,this.models=i,this.ov=s;for(let a=0;a<r;a++){const o=new Worker(new URL(""+new URL("bake-Bln5YyVj.js",import.meta.url).href,import.meta.url),{type:"module"}),l={w:o,busy:null};this.workers.push(l),o.onmessage=h=>{const c=l.busy;l.busy=null,this.dead||(this.result(c,h.data),this.pump())},o.onerror=h=>{this.errors.push(String(h.message)),l.busy=null}}}scene;mats;models;ov;map=new Map;lit=[];vents=[];R=3;times=[];baked=0;errors=[];onReady=()=>{};gate=null;zero=(()=>{const e=new As(new Uint8Array(4),1,1);return e.needsUpdate=!0,e})();workers=[];queue=[];jobId=1;px=0;pz=0;pcx=1e9;pcz=1e9;dead=!1;get(e,t){const i=e+","+t;let s=this.map.get(i);return s||(s={cx:e,cz:t,key:i,ready:!1,job:0,queued:!1,t0:0,group:null,lm:null,lm2:null,mats:null,lens:null,fixtures:[],vents:[],flickFix:null,flickV:1,doorAmb:null,fridgeAmb:null,tris:0,small:[],fk:[],held:null},this.map.set(i,s),this.request(s)),s}request(e){e.job=this.jobId++,e.queued||(e.queued=!0,this.queue.push(e))}invalidate(e,t,i,s){for(const r of this.map.values()){const a=r.cx*It-8,o=r.cz*It-8;i<a||s<o||e>a+It+16||t>o+It+16||this.request(r)}this.pump()}update(e,t){this.px=e,this.pz=t;const i=Math.floor(e/gt),s=Math.floor(t/gt),r=this.R;if(i!==this.pcx||s!==this.pcz){this.pcx=i,this.pcz=s;for(const a of this.map.values()){const o=Math.max(Math.abs(a.cx-i),Math.abs(a.cz-s))<=1;for(const l of a.small)l.visible=o}}for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++)this.get(i+o,s+a);for(const a of[...this.map.values()])Math.max(Math.abs(a.cx-i),Math.abs(a.cz-s))>r+1?this.drop(a):a.held&&(!this.gate||this.gate(a))&&this.swap(a,a.held);this.pump()}pump(){if(!this.queue.length)return;const e=t=>((t.cx+.5)*gt-this.px)**2+((t.cz+.5)*gt-this.pz)**2;for(const t of this.workers){if(t.busy||!this.queue.length)continue;let i=0,s=1/0;for(let a=0;a<this.queue.length;a++){const o=e(this.queue[a]);o<s&&(s=o,i=a)}const r=this.queue.splice(i,1)[0];r.queued=!1,this.map.has(r.key)&&(t.busy=r,r.t0=performance.now(),t.w.postMessage({id:r.job,cx:r.cx,cz:r.cz,ov:this.ov}))}}result(e,t){if(!(!e||this.map.get(e.key)!==e)){if(t.error){this.errors.push(t.error),console.warn("[level0] bake failed",e.key,t.error);return}if(this.times.push(performance.now()-e.t0),this.baked++,t.id===e.job){if(e.group&&this.gate&&!this.gate(e)){e.held=t;return}this.swap(e,t)}}}swap(e,t){e.held=null,this.unbuild(e),this.build(e,t),e.ready=!0,this.relist(),this.onReady(e)}build(e,t){const i=new As(t.lm,t.lw,t.lh,Jt,Wt);i.minFilter=i.magFilter=$e,i.wrapS=i.wrapT=kt,i.generateMipmaps=!1,i.colorSpace=fi,i.needsUpdate=!0;let s=null;t.lm2&&(s=new As(t.lm2,t.lw,t.lh,Jt,Wt),s.minFilter=s.magFilter=$e,s.wrapS=s.wrapT=kt,s.generateMipmaps=!1,s.colorSpace=fi,s.needsUpdate=!0);const r=new Map;for(let f=0;f<t.fk.length;f+=2)r.set(t.fk[f]*73856093^t.fk[f+1]*19349663,Math.min(4,f/2));const a=this.mats.forChunk(i,s||this.zero),o=new ni;o.matrixAutoUpdate=!1;let l=0;for(const f of["floor","ceil","wall","base","trim"]){const x=t.g[f];if(!x.idx.length)continue;const S=new xt;S.setAttribute("position",new rt(x.pos,3)),S.setAttribute("normal",new rt(x.nrm,3)),S.setAttribute("lm",new rt(x.uv,2)),S.setIndex(new rt(x.idx,1)),S.boundingSphere=new ai(new z((e.cx+.5)*gt,Lt/2,(e.cz+.5)*gt),gt*.75);const M=new _t(S,a[f]);M.matrixAutoUpdate=!1,o.add(M),f==="wall"&&Yc(S,o),l+=x.idx.length/3}const h=t.fx.length/12;e.fixtures=[],e.flickFix=null;const c=new Float32Array(h*4),u=new Float32Array(h*3),d=new Float32Array(h*3);for(let f=0;f<h;f++){const x=f*12,S=t.fx[x],M=t.fx[x+1],E=Math.floor(S/ee),T=Math.floor(M/ee),v={i:E,j:T,x:S,z:M,state:t.fx[x+2],power:t.fx[x+3],tint:[t.fx[x+4],t.fx[x+5],t.fx[x+6]],voice:t.fx[x+7],id:E*73856093^T*19349663};e.fixtures.push(v),v.state===2&&(e.flickFix=v),c.set([v.state,v.power,r.get(v.id)||0,0],f*4),u.set(v.tint,f*3),d.set([t.fx[x+8],t.fx[x+9],t.fx[x+10]],f*3)}const p=this.mats.lens.clone();if(p.uniforms.uTime=this.mats.shared.uTime,p.uniforms.uFog=this.mats.shared.uFog,e.flickFix)for(const f of Object.values(a))f.uniforms.uFlickCol.value.set(e.flickFix.tint[0],e.flickFix.tint[1],e.flickFix.tint[2]);const m=new ai(new z((e.cx+.5)*gt,Lt/2,(e.cz+.5)*gt),gt*.75);e.small=[];const _=(f,x,S,M,E=!1)=>{if(x)for(const T of f){const v=T.geo.clone();for(const[P,[C,D]]of Object.entries(M))v.setAttribute(P,new Zs(C,D));const b=new Mo(v,T.mat==="lens"?p:this.mats.prop(T.mat,!0,T.color),x);b.boundingSphere=m,b.matrixAutoUpdate=!1,E&&(e.small.push(b),b.visible=Math.max(Math.abs(e.cx-this.pcx),Math.abs(e.cz-this.pcz))<=1);for(let P=0;P<x;P++)S(P),b.setMatrixAt(P,cr);b.instanceMatrix.needsUpdate=!0,o.add(b),l+=x*(v.index?v.index.count/3:0)}};_(this.models.parts.troffer,h,f=>cr.makeTranslation(t.fx[f*12],Lt,t.fx[f*12+1]),{aFix:[c,4],aTint:[u,3],aAmb:[d,3]});const g=(f,x,S)=>{const M=f.length/x,E=new Float32Array(M*3);for(let T=0;T<M;T++)E[T*3]=f[T*x+S],E[T*3+1]=f[T*x+S+1],E[T*3+2]=f[T*x+S+2];return E};_(this.models.parts.outlet,t.ol.length/7,f=>{cr.makeRotationY(t.ol[f*7+3]),cr.setPosition(t.ol[f*7],t.ol[f*7+1],t.ol[f*7+2])},{aAmb:[g(t.ol,7,4),3]},!0),_(this.models.parts.diffuser,t.df.length/5,f=>cr.makeTranslation(t.df[f*5],Lt,t.df[f*5+1]),{aAmb:[g(t.df,5,2),3]}),_(this.models.parts.sprinkler,t.sp.length/5,f=>cr.makeTranslation(t.sp[f*5],Lt,t.sp[f*5+1]),{aAmb:[g(t.sp,5,2),3]},!0),e.vents=[];for(let f=0;f<t.df.length;f+=5)e.vents.push(t.df[f],t.df[f+1]);e.fk=[];for(let f=0;f<t.fk.length;f+=2)e.fk.push(t.fk[f]*73856093^t.fk[f+1]*19349663);e.group=o,e.lm=i,e.lm2=s,e.mats=a,e.lens=p,e.doorAmb=t.doorAmb,e.fridgeAmb=t.fridgeAmb,e.tris=l,this.scene.add(o)}unbuild(e){if(e.group){this.scene.remove(e.group);for(const t of e.group.children){const i=t;i.geometry.dispose(),i.isInstancedMesh&&i.dispose()}for(const t of Object.values(e.mats))t.dispose();e.lens.dispose(),e.lm.dispose(),e.lm2&&e.lm2.dispose(),e.lm2=null,e.group=null,e.mats=null,e.lens=null,e.lm=null,e.small=[]}}drop(e){e.held=null,this.unbuild(e),this.map.delete(e.key);const t=this.queue.indexOf(e);t>=0&&this.queue.splice(t,1),e.queued=!1,e.ready&&this.relist(),e.ready=!1}relist(){this.lit=[],this.vents=[];for(const e of this.map.values())if(e.ready){for(const t of e.fixtures)t.state!==1&&this.lit.push(t);for(const t of e.vents)this.vents.push(t)}}readyAround(e,t,i){const s=Math.floor(e/gt),r=Math.floor(t/gt);for(let a=-i;a<=i;a++)for(let o=-i;o<=i;o++){const l=this.map.get(s+o+","+(r+a));if(!l||!l.ready)return!1}return!0}viewDist(e,t){const i=Math.floor(e/gt),s=Math.floor(t/gt),r=this.R+1;let a=1/0;for(let o=-r;o<=r;o++)for(let l=-r;l<=r;l++){const h=this.map.get(i+l+","+(s+o));if(h&&h.ready)continue;const c=(i+l)*gt,u=(s+o)*gt;a=Math.min(a,Math.hypot(Math.max(c-e,0,e-c-gt),Math.max(u-t,0,t-u-gt)))}return a}pending(){let e=this.queue.length;for(const t of this.workers)t.busy&&e++;return e}dispose(){this.zero.dispose(),this.dead=!0;for(const e of this.workers)e.w.terminate();this.workers=[];for(const e of[...this.map.values()])this.drop(e);this.queue=[]}}const Kc=n=>()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Zc=n=>n===Qi||n===gi;class ps{constructor(e,t,i,s,r,a=!1){this.W=e,this.R=s,this.block=r;const o=this.n=2*s+1;this.i0=t-s,this.j0=i-s,this.dist=new Int16Array(o*o).fill(-1),this.q=new Int32Array(o*o),this.dist[s*o+s]=0,this.q[this.qt++]=s*o+s,a||this.run(1/0)}W;R;block;n;i0;j0;dist;count=0;done=!1;q;qh=0;qt=0;run(e){const t=this.n,i=this.dist,s=this.q,r=this.W,a=this.block,o=(l,h,c,u)=>{if(l<0||h<0||l>=t||h>=t||!Zc(c))return;const d=h*t+l;if(i[d]>=0)return;const p=this.i0+l,m=this.j0+h;r.solid(p,m)||a&&a(p,m)||(i[d]=u,s[this.qt++]=d)};for(;this.qh<this.qt&&e-- >0;){const l=s[this.qh++],h=l%t,c=(l-h)/t,u=this.i0+h,d=this.j0+c,p=i[l]+1;this.count++,o(h+1,c,r.edge(u+1,d,1),p),o(h-1,c,r.edge(u,d,1),p),o(h,c+1,r.edge(u,d+1,0),p),o(h,c-1,r.edge(u,d,0),p)}return this.done=this.qh>=this.qt}at(e,t){const i=e-this.i0,s=t-this.j0;return i<0||s<0||i>=this.n||s>=this.n?-1:this.dist[s*this.n+i]}}const Jc=[[1,0,1,0,1,-1],[-1,0,0,0,1,1],[0,1,0,1,0,-1],[0,-1,0,0,0,1]];function X_(n,e,t,i,s=!1){const r=[];for(let a=2;a<e.n-2;a++)for(let o=2;o<e.n-2;o++){const l=e.dist[a*e.n+o];if(l<t||l>i)continue;const h=e.i0+o,c=e.j0+a;for(const[u,d,p,m,_,g]of Jc){const f=n.edge(h+p,c+m,_);if(s?f===lr:f!==Ut)continue;const x=h+u,S=c+d;if(n.fixture(x,S)||n.diffuser(x,S)||n.solid(x,S)||n.column(x,S)||n.column(x+1,S)||n.column(x,S+1)||n.column(x+1,S+1))continue;const M=_===1?n.edge(u>0?h:h+1,c,1):n.edge(h,d>0?c:c+1,0);!Zc(M)||e.at(h-u,c-d)<0||r.push({i:h+p,j:c+m,dir:_,side:g,ai:h,aj:c,bi:x,bj:S,d:l})}}return r}function Y_(n){const e=[[n.bi,n.bj,0,Ut],[n.bi,n.bj+1,0,Ut],[n.bi,n.bj,1,Ut],[n.bi+1,n.bj,1,Ut]];for(const t of e)t[0]===n.i&&t[1]===n.j&&t[2]===n.dir&&(t[3]=lr);return e}const Qc=n=>n.dir===0?[(n.i+.5)*ee,n.j*ee,0,n.side]:[n.i*ee,(n.j+.5)*ee,n.side,0];function K_(n,e,t,i){const s=[];for(let r=2;r<e.n-2;r++)for(let a=2;a<e.n-2;a++){const o=e.dist[r*e.n+a];if(o<t||o>i)continue;const l=e.i0+a,h=e.j0+r;if(n.column(l,h)||n.column(l+1,h)||n.column(l,h+1)||n.column(l+1,h+1))continue;const c=[];let u=0;for(const[d,p,m,_,g]of Jc){const f=n.edge(l+m,h+_,g);f===Ut?(c.push([d,p]),u++):f!==Qi&&(u+=9)}u===1&&s.push({i:l,j:h,wx:c[0][0],wz:c[0][1],d:o})}return s}function Vn(n,e,t,i,s,r,a=!1,o,l=!1){const h=X_(n,t,s,r,a),c=t.i0+t.R,u=t.j0+t.R,d=l?Math.min(t.R,r+8):t.R,p=e.fridge;for(let g=h.length-1;g>0;g--){const f=Math.floor(i()*(g+1)),x=h[g];h[g]=h[f],h[f]=x}const m=e.door,_=[];if(m){const g=m.dir===1&&m.side>0?m.i-1:m.i,f=m.dir===0&&m.side>0?m.j-1:m.j;_.push([g,f,0],[g,f+1,0],[g,f,1],[g+1,f,1])}for(const g of h.slice(0,40)){if(o&&o(g)||e.edges.some(S=>!_.some(M=>M[0]===S[0]&&M[1]===S[1]&&M[2]===S[2])&&Math.abs(S[0]-g.bi)<3&&Math.abs(S[1]-g.bj)<3)||p&&Math.max(Math.abs(p.i-g.bi),Math.abs(p.j-g.bj))<4||Math.max(Math.abs(g.bi-c),Math.abs(g.bj-u))<2)continue;const f={...e,edges:[...e.edges.filter(S=>!_.some(M=>M[0]===S[0]&&M[1]===S[1]&&M[2]===S[2])),...Y_(g)],solid:[[g.bi,g.bj]],door:{i:g.i,j:g.j,dir:g.dir,side:g.side}};n.setOverrides(f);const x=new ps(n,c,u,d,p?(S,M)=>S===p.i&&M===p.j:void 0);if(x.at(g.ai,g.aj)>=0&&(l||x.count>t.count*.7))return{ov:f,spot:g};n.setOverrides(e)}return null}function Z_(n){const e=Kc(n^1374496523);let t={seed:n,edges:[],solid:[],epochs:[],door:null,fridge:null,dyn:[],dead:[]};const i=new Av(t);let s=0,r=0,a,o=0;for(let m=0;m<60&&(o++,s=Math.floor((e()-.5)*60),r=Math.floor((e()-.5)*60),!(!(i.column(s,r)||i.column(s+1,r)||i.column(s,r+1)||i.column(s+1,r+1))&&(a=new ps(i,s,r,64),a.count>3500)));m++);const l=(s+.5)*ee+(e()-.5)*.3,h=(r+.5)*ee+(e()-.5)*.3,c=Vn(i,t,a,e,24,42)||Vn(i,t,a,e,12,58)||Vn(i,t,a,e,5,63,!0);let u=null;c&&(t=c.ov,u=c.spot);const d=K_(i,a,22,60);let p=null;for(let m=d.length-1;m>0;m--){const _=Math.floor(e()*(m+1)),g=d[m];d[m]=d[_],d[_]=g}for(const m of d.slice(0,40)){if(u&&Math.max(Math.abs(m.i-u.ai),Math.abs(m.j-u.aj))<14)continue;const _=new ps(i,s,r,64,(g,f)=>g===m.i&&f===m.j);if(!(u&&_.at(u.ai,u.aj)<0)){t.fridge={i:m.i,j:m.j},p=m;break}}return i.setOverrides(t),{world:i,ov:t,si:s,sj:r,x:l,z:h,spot:u,fspot:p,flood:a,tries:o}}const J_="varying vec3 vL; void main(){ vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",Q_=`varying vec3 vL; uniform float uZ;
void main(){ vec3 q = (vL - vec3(0.12, 1.02, uZ)) * vec3(1.0, 1.25, 1.5); float g = exp(-dot(q, q) * 4.2);
  gl_FragColor = vec4(vec3(0.000010, 0.000014, 0.000022) + vec3(0.34, 0.56, 1.0) * 0.0011 * g, 1.0); }`,jo="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",qo=`varying vec2 vUv; uniform vec2 uSize, uFoot; uniform float uK;
void main(){ vec2 p = (vUv - 0.5) * uSize; vec2 d = max(abs(p) - uFoot, 0.0); float r = length(d);
  float a = uK * pow(1.0 - smoothstep(0.0, 0.34, r), 2.2); a = max(a, step(r, 0.0001) * 0.9 * step(0.5, uK)); gl_FragColor = vec4(0.0, 0.0, 0.0, a); }`;function Xo(n,e,t){const i=new ni;for(const s of n){const r=e.prop(s.mat,!1,s.color).clone(),a=e.shared;r.uniforms.uL=a.uL,r.uniforms.uLC=a.uLC,r.uniforms.uFog=a.uFog,t.push(r);const o=new _t(s.geo,r);o.frustumCulled=!1,i.add(o)}return i}class $_{group=new ni;slab;angle=.21;vel=0;target=.21;x=0;z=0;nx=0;nz=1;ax=1;az=0;placed=!1;box={x0:0,z0:0,x1:0,z1:0};stale=[];own=[];voidMat;voidGeo;opened=!1;constructor(e,t){this.group.add(Xo(e.doorFixed,t,this.own)),this.slab=Xo(e.doorLeaf,t,this.own),this.slab.position.copy(e.hinge),this.group.add(this.slab);const i=.016,s=-ee/2+Ps/2+i,r=ee/2-Ps/2-i,a=Ps/2+.002,o=ee-Ps/2-i,l=i,h=Lt-i,c=[[s,l,o],[r,l,o],[r,h,o],[s,h,o],[s,l,a],[s,h,a],[r,l,a],[r,h,a]],u=[[0,1,2,3],[4,0,3,5],[1,6,7,2],[4,6,1,0],[5,3,2,7]],d=[],p=[];for(const _ of u){const g=d.length/3;for(const f of _)d.push(...c[f]);p.push(g,g+1,g+2,g,g+2,g+3)}this.voidGeo=new xt,this.voidGeo.setAttribute("position",new rt(new Float32Array(d),3)),this.voidGeo.setIndex(p),this.voidMat=new Rt({vertexShader:J_,fragmentShader:Q_,side:si,uniforms:{uZ:{value:o}}});const m=new _t(this.voidGeo,this.voidMat);m.frustumCulled=!1,this.group.add(m),this.group.visible=!1}place(e){const[t,i,s,r]=Qc(e);this.x=t,this.z=i,this.nx=s,this.nz=r,this.ax=e.dir===0?1:0,this.az=e.dir===0?0:1,this.group.position.set(t,0,i),this.group.rotation.y=Math.atan2(-s,-r),this.group.visible=!0,this.placed=!0,this.angle=this.target=.21,this.vel=0,this.opened=!1,this.slab.rotation.y=-this.angle;const a=.914/2,o=Ps/2+.02;this.stale.push(this.box),this.box=e.dir===0?{x0:t-a,x1:t+a,z0:i-o,z1:i+o}:{x0:t-o,x1:t+o,z0:i-a,z1:i+a}}setAmb(e){for(const t of this.own)t.uniforms.uAmb.value.set(e[0],e[1],e[2])}placeAt(e,t,i,s,r,a){this.x=e,this.z=t,this.nx=i,this.nz=s,this.ax=r===0?1:0,this.az=r===0?0:1,this.group.position.set(e,0,t),this.group.rotation.y=Math.atan2(-i,-s),this.group.visible=!0,this.placed=!0,this.angle=this.target=.21,this.vel=0,this.opened=!1,this.slab.rotation.y=-this.angle;const o=.914/2,l=a/2+.02;this.stale.push(this.box),this.box=r===0?{x0:e-o,x1:e+o,z0:t-l,z1:t+l}:{x0:e-l,x1:e+l,z0:t-o,z1:t+o}}useLights(e){for(const t of this.own)t.uniforms.uL=e.uL,t.uniforms.uLC=e.uLC,t.uniforms.uFog=e.uFog}update(e,t,i,s){if(!this.placed)return 0;for(const d of this.stale){const p=s.indexOf(d);p>=0&&s.splice(p,1)}this.stale.length=0;const r=(t-this.x)*this.nx+(i-this.z)*this.nz,a=Math.abs((t-this.x)*this.ax+(i-this.z)*this.az);let o=0;const l=r>-.3&&r<1.75&&a<1.3,h=this.target;this.target=l?1.52:r>3.2||a>3?.21:this.target,this.target>1&&h<1&&(o=1);const c=this.target>this.angle?9:3.2;this.vel+=((this.target-this.angle)*c-this.vel*5.2)*e,this.angle=Math.min(1.56,Math.max(0,this.angle+this.vel*e)),this.slab.rotation.y=-this.angle;const u=s.indexOf(this.box);return this.angle<1.05?u<0&&s.push(this.box):u>=0&&s.splice(u,1),this.angle>1.05&&(this.opened=!0),r<-.16&&r>-1.2&&a<.5&&(o=2),o}dispose(){for(const e of this.own)e.dispose();this.voidMat.dispose(),this.voidGeo.dispose()}}class ex{group=new ni;x=0;z=0;placed=!1;box={x0:0,z0:0,x1:0,z1:0};own=[];sm=[];sg;constructor(e,t){this.group.add(Xo(e.parts.fridge,t,this.own)),this.sg=new ts(1,1);const i=(a,o,l,h,c)=>{const u=new Rt({vertexShader:jo,fragmentShader:qo,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uSize:{value:new Ie(a,o)},uFoot:{value:new Ie(l,h)},uK:{value:c}}});this.sm.push(u);const d=new _t(this.sg,u);return d.scale.set(a,o,1),d.renderOrder=2,d},s=i(1.5,1.5,.37,.33,.62);s.rotation.x=-Math.PI/2,s.position.set(0,.004,.02),this.group.add(s);const r=i(1.5,2.3,.36,.84,.36);r.position.set(0,.86,-.398),this.group.add(r),this.group.visible=!1}place(e){const t=ee/2-Ps/2-.05-.35;this.x=(e.i+.5)*ee+e.wx*t,this.z=(e.j+.5)*ee+e.wz*t,this.group.position.set(this.x,0,this.z),this.group.rotation.y=Math.atan2(-e.wx,-e.wz);const i=e.wx?.36:.39,s=e.wz?.36:.39;this.box={x0:this.x-i,x1:this.x+i,z0:this.z-s,z1:this.z+s},this.group.visible=!0,this.placed=!0}setAmb(e){for(const t of this.own)t.uniforms.uAmb.value.set(e[0],e[1],e[2])}dispose(){for(const e of this.own)e.dispose();for(const e of this.sm)e.dispose();this.sg.dispose()}}const Q=(n,e)=>n+Math.random()*(e-n),nt=n=>n[Math.floor(Math.random()*n.length)],tx=n=>{for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return n},Ai=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Hn=n=>{const e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},Wn=It*ee,ix="attribute vec3 color; varying vec3 vP; varying vec3 vN; varying float vAo; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vAo = color.r; gl_Position = projectionMatrix * viewMatrix * w; }",sx=`uniform vec3 uAmb; uniform vec4 uFog; uniform float uK; varying vec3 vP; varying vec3 vN; varying float vAo;
void main(){ vec3 V = normalize(cameraPosition - vP); float nv = abs(dot(normalize(vN), V)); float a = smoothstep(0.04, 0.42, nv) * uK;
  vec3 c = uAmb * 0.028 * vAo / 3.14159; float d = length(vP - cameraPosition); c = mix(c, uFog.rgb, smoothstep(uFog.w * 0.72, uFog.w, d)); a *= 1.0 - smoothstep(uFog.w * 0.8, uFog.w, d);
  gl_FragColor = vec4(c, a); }`;class rx{group=new ni;mat;sh;sg=new ts(1,1);x=0;z=0;up=!1;constructor(e){const t=e.models.parts.figure[0];this.mat=new Rt({vertexShader:ix,fragmentShader:sx,transparent:!0,depthWrite:!0,uniforms:{uAmb:{value:new z(.05,.05,.04)},uFog:e.mats.shared.uFog,uK:{value:.94}}});const i=new _t(t.geo,this.mat);i.frustumCulled=!1,i.renderOrder=3,this.group.add(i),this.sh=new Rt({vertexShader:jo,fragmentShader:qo,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uSize:{value:new Ie(1,.9)},uFoot:{value:new Ie(.1,.06)},uK:{value:.42}}});const s=new _t(this.sg,this.sh);s.scale.set(1,.9,1),s.rotation.x=-Math.PI/2,s.position.y=.004,s.renderOrder=2,this.group.add(s),this.group.visible=!1,e.scene.add(this.group)}show(e,t,i,s){this.x=e,this.z=t,this.group.position.set(e,0,t),this.group.rotation.y=i,this.mat.uniforms.uAmb.value.set(s,s*.9,s*.62),this.group.visible=!0,this.up=!0}hide(){this.group.visible=!1,this.up=!1}dispose(e){e.scene.remove(this.group),this.mat.dispose(),this.sh.dispose(),this.sg.dispose()}}class $c{constructor(e){this.h=e,this.activity=Math.random()<.2?Q(.12,.3):Math.min(2,Math.max(.55,Math.exp((Math.random()+Math.random()+Math.random()-1.5)*.75))),this.next=Q(38,95)/Math.sqrt(this.activity);const t=(i,s,r,a,o,l)=>this.defs.push({name:i,cat:s,tier:r,w:a,cool:o,make:l});t("tape_streaks","tape",0,14,8,()=>this.tStreaks()),t("tape_tracking","tape",0,9,20,()=>this.tTracking()),t("tape_chroma","tape",0,7,25,()=>this.tChroma()),t("tape_level","tape",0,5,30,()=>this.tLevel()),t("tape_dropout","tape",1,7,30,()=>this.tDropout()),t("tape_flagging","tape",1,5,40,()=>this.tFlag()),t("tape_vsync","tape",1,4,45,()=>this.tVsync()),t("tape_crease","tape",1,3,70,()=>this.tCrease()),t("tape_freeze","tape",1,2.5,60,()=>this.tFreeze()),t("tape_skip","tape",2,2,150,()=>this.tSkip()),t("audio_dropout","audio",0,5,30,()=>this.aDrop()),t("audio_static","audio",1,3,45,()=>this.aStatic()),t("audio_muffle","audio",0,4,40,()=>this.aMuffle()),t("audio_level","audio",0,5,30,()=>this.aLevel()),t("focus_hunt","cam",0,4,50,()=>this.cFocus()),t("light_flicker","light",0,10,25,()=>this.lFlicker()),t("light_dim","light",0,5,30,()=>this.lDim()),t("light_hum","light",1,4,60,()=>this.lHum()),t("light_fail","light",1,4,60,()=>this.lFail()),t("light_group","light",1,2.5,120,()=>this.lGroup()),t("light_off","light",2,2.5,180,()=>this.lOff()),t("light_wake","light",2,1,240,()=>this.lWake()),t("sound_mechanical","sound",1,6,60,()=>this.sMech()),t("sound_faint","sound",1,5,60,()=>this.sFaint()),t("sound_wall","sound",1,4,70,()=>this.sWall()),t("hum_quiet","room",1,2.5,120,()=>this.rQuiet()),t("room_tone","room",1,3,120,()=>this.rTone()),t("air_stops","room",2,1.2,300,()=>this.rAir()),t("figure","figure",2,9,150,()=>this.fStand(!1)),t("figure_far","figure",2,3,240,()=>this.fStand(!0)),t("figure_crossing","figure",3,1,400,()=>this.fCross()),t("shadow_wrong","figure",3,1.2,300,()=>this.fShadow()),t("heavy_steps","steps",2,7,200,()=>this.hSteps()),t("plan_change","plan",3,1,400,()=>this.pChange()),this.figure(),this.makeDecal()}h;log=[];live=[];enabled=!0;activity;defs=[];last=new Map;next;fig=null;lastFig=[1e9,1e9];decal=null;queued=[];dynAge=new Map;sweep=[];wantFig=-1;wantFar=!1;wantTry=0;fN=1;names(){return this.defs.map(e=>e.name)}busy(e){return this.live.some(t=>t.def.cat===e)}start(e,t){if(this.busy(e.cat))return!1;const i=e.make();return i?(this.live.push({def:e,run:i,t:0}),this.last.set(e.name,this.h.t),this.log.push({t:+this.h.t.toFixed(2),name:e.name,note:t}),this.log.length>400&&this.log.shift(),!0):!1}force(e){const t=this.defs.find(i=>i.name===e);return!!t&&this.start(t,"forced")}update(e){const t=this.h,i=t.t;t.post.clearFx();for(let a=this.live.length-1;a>=0;a--){const o=this.live[a];o.t+=e;let l=!1;try{l=o.run.step(e,o.t)}catch(h){console.warn("[level0] event",o.def.name,h)}if(!l){try{o.run.end&&o.run.end()}catch{}this.live.splice(a,1)}}for(let a=this.sweep.length-1;a>=0;a--)i>=this.sweep[a].at&&t.chunks.pending()===0&&(t.lightCtl.delete(this.sweep[a].id),this.sweep.splice(a,1));for(let a=this.queued.length-1;a>=0;a--)if(i>=this.queued[a].at){const o=this.queued.splice(a,1)[0],l=this.defs.find(h=>h.name===o.name);l&&this.start(l,"with another")}if(this.wantFig>i&&i>this.wantTry&&this.enabled){this.wantTry=i+.5;const a=this.defs.find(o=>o.name===(this.wantFar?"figure_far":"figure"));!this.busy("figure")&&!this.live.some(o=>o.def.tier>=2)&&(this.fN=.35,this.start(a,"waited"))&&(this.wantFig=-1),this.fN=1}if(!this.enabled||i<this.next)return;const s=this.defs.filter(a=>!this.busy(a.cat)&&i-(this.last.get(a.name)??-1e9)>a.cool&&!(a.tier>=2&&this.live.some(o=>o.def.tier>=2)));let r=!1;for(let a=0;a<5&&s.length&&!r;a++){let o=Math.random()*s.reduce((c,u)=>c+u.w,0),l=0;for(;l<s.length-1&&(o-=s[l].w)>0;)l++;const h=s.splice(l,1)[0];if(r=this.start(h),!r&&(h.name==="figure"||h.name==="figure_far")&&(this.wantFig=i+Q(25,80),this.wantFar=h.name==="figure_far"),r&&Math.random()<.035){const c=this.defs.filter(u=>u.cat!==h.cat&&u.tier<=2&&!this.busy(u.cat));c.length&&this.queued.push({at:i+Q(.3,4),name:nt(c).name})}}this.next=i+(r?Math.max(16,-Math.log(1-Math.random())*62/this.activity)+(Math.random()<.15?Q(60,170):0):Q(5,11))}dispose(){for(const t of this.live)try{t.run.end&&t.run.end()}catch{}this.live=[],this.queued=[],this.sweep=[],this.h.post.clearFx(),this.h.lightCtl.clear();const e=this.h.audio;e.humMul=e.hvacMul=e.revMul=1,e.detune=0,e.revBias=[0,0,0,0],e.mods.clear(),this.fig&&(this.fig.dispose(this.h),this.fig=null),this.decal&&(this.h.scene.remove(this.decal),this.decal.material.dispose(),this.decal.geometry.dispose(),this.decal=null)}ang(e,t,i){const s=this.h.view();return tx(Math.atan2(-(e-s.x),-(t-s.z))-i)}los(e,t,i,s=this.h.region){const r=this.h.view();return!ei(s,r.x,r.y,r.z,e,t,i)}timed(e,t,i){return{step:(s,r)=>(t(Math.min(1,r/e),r,s),r<e),end:i}}wall(e,t,i,s,r){const a=this.h.region;let o=Math.floor(e/ee),l=Math.floor(t/ee);const h=i>0?1:-1,c=s>0?1:-1;let u=i!==0?((o+(h>0?1:0))*ee-e)/i:1/0,d=s!==0?((l+(c>0?1:0))*ee-t)/s:1/0;const p=i!==0?ee/Math.abs(i):1/0,m=s!==0?ee/Math.abs(s):1/0;for(let _=0;_<60;_++)if(u<d){const g=es(a,h>0?o+1:o,l),f=u;if(o+=h,u+=p,f>r)return null;if(g===Ut)return{t:f,nx:-h,nz:0}}else{const g=$i(a,o,c>0?l+1:l),f=d;if(l+=c,d+=m,f>r)return null;if(g===Ut)return{t:f,nx:0,nz:-c}}return null}open(e,t,i=.34){const s=this.h.region,r=Math.floor(e/ee),a=Math.floor(t/ee),o=e-r*ee,l=t-a*ee;if(this.h.world.solid(r,a)||es(s,r,a)&&o<i||es(s,r+1,a)&&ee-o<i||$i(s,r,a)&&l<i||$i(s,r,a+1)&&ee-l<i)return!1;for(let h=0;h<2;h++)for(let c=0;c<2;c++)if(($i(s,r+h,a+c)||$i(s,r+h-1,a+c)||es(s,r+h,a+c)||es(s,r+h,a+c-1))&&Math.hypot(o-h*ee,l-c*ee)<i+.1)return!1;return!0}nearLit=null;lastTry=null;lightAt(e,t){let i=0;for(const s of this.nearLit||this.h.chunks.lit){const r=(s.x-e)**2+(s.z-t)**2;r<60&&(i+=s.power*.3025*1.2/Math.pow(r+1.44,1.5)*(this.h.lightCtl.get(s.id)??1))}return i}fixtures(e,t,i,s=!1,r=!0){const a=this.h,o=a.view(),l=o.hfov/2,h=[];for(const c of a.chunks.map.values())if(c.ready)for(const u of c.fixtures){if(s?u.state!==1:u.state!==0)continue;const d=Math.hypot(u.x-o.x,u.z-o.z);if(d<e||d>t||a.lightCtl.has(u.id))continue;const p=Math.abs(this.ang(u.x,u.z,o.yaw));(i?p>l*.95:p>2.2)||r&&!this.los(u.x,Lt-.05,u.z)||this.clear(u)&&h.push(u)}return h}clear(e){for(const t of this.h.chunks.map.values()){const i=t.cx*Wn-8.4,s=t.cz*Wn-8.4;if(!(e.x<i||e.z<s||e.x>i+Wn+16.8||e.z>s+Wn+16.8)&&(t.fk.length>=5&&!t.fk.includes(e.id)||t.held))return!1}return!0}arm(e){const t=this.h,i=t.ov;i.dyn=i.dyn||[];let s=1e9,r=1e9,a=-1e9,o=-1e9,l=!1;for(const h of e){s=Math.min(s,h.i),r=Math.min(r,h.j),a=Math.max(a,h.i),o=Math.max(o,h.j);const c=h.i+","+h.j;this.dynAge.set(c,t.t),t.everDyn.add(h.id),!i.dyn.some(u=>u[0]===h.i&&u[1]===h.j)&&h.state!==2&&(i.dyn.push([h.i,h.j]),l=!0)}return l&&(t.applyOv(),t.chunks.invalidate(s,r,a,o)),()=>{if(t.chunks.pending()>0)return!1;for(const h of e){const c=t.chunks.map.get(Math.floor(h.i/It)+","+Math.floor(h.j/It));if(!c||!c.ready||c.held||!c.fk.includes(h.id))return!1}return!0}}lit(e,t,i,s,r=1){const a=this.h;for(const c of e)a.lightCtl.set(c.id,r);const o=this.arm(e);let l=-1,h=0;return{step:(c,u)=>{if(l<0){if(h+=c,h>14)return!1;if(!o())return!0;l=u}const d=u-l;return i(Math.min(1,d/t),d),d<t},end:()=>{for(const c of e)a.audio.mods.delete(c.id);if(s)s();else for(const c of e)a.lightCtl.delete(c.id);this.release(e)}}}release(e){const t=this.h,i=t.ov.dyn||[];let s=1e9,r=1e9,a=-1e9,o=-1e9,l=!1;for(const h of e){const c=i.findIndex(u=>u[0]===h.i&&u[1]===h.j);c<0||(i.splice(c,1),l=!0,s=Math.min(s,h.i),r=Math.min(r,h.j),a=Math.max(a,h.i),o=Math.max(o,h.j))}l&&(t.applyOv(),t.chunks.invalidate(s,r,a,o))}stutter(e,t,i=.12){const s=Math.floor(e*5),r=Hn(s*3.77+t),a=Hn(s*9.1+t+4);return r<.45?i+(.5-i)*a:r<.62?.75:1}tStreaks(){const e=Q(.07,.3),t=Q(.004,.03),i=Math.random()<.3;return this.timed(e,s=>{const r=this.h.post.fx;r.drop=t,i&&(r.chroma=Math.min(r.chroma,.35))})}tTracking(){const e=Math.random()<.7?Q(.04,.2):Q(.75,.95),t=Q(.3,1.6),i=Q(-.12,.12),s=Q(.35,1),r=Math.random()<.4?Q(-14,14):0;return this.timed(t,(a,o)=>{const l=this.h.post.fx,h=Math.sin(Math.PI*a)**.6;l.glitch=s*h,l.track=e+i*o,r&&(l.tearY=e+i*o-.05,l.tearH=.09,l.tear=r*h)})}tChroma(){const e=Q(.25,1.3),t=Math.random()<.4?0:Q(.15,.55),i=Q(-.5,.5),s=Q(.2,1),r=Math.random()*99;return this.timed(e,(a,o)=>{const l=this.h.post.fx,h=Math.sin(Math.PI*a)**.5;l.chroma=1-(1-t)*h*(.7+.3*Hn(Math.floor(o*12)+r)),l.hue=i*h*Math.sin(o*9+r),l.bleed=s*h})}tLevel(){const e=Q(.3,1.3),t=nt([-1,1])*Q(.12,.3),i=Math.random()*99;return this.timed(e,(s,r)=>{this.h.post.fx.level=1+t*Math.sin(Math.PI*s)*(.6+.4*Math.sin(r*17+i))})}tDropout(){const e=this.h,t=Q(.05,.22),i=nt(["black","black","snow","part"]),s=Q(.25,.7),r=Q(.1,.7),a=Q(.12,.4),o=Math.random()<.6?Q(.01,.05)*nt([-1,1]):0,l=Q(-.25,.3);return Math.random()<.7&&e.audio.recDrop(t+Q(0,.08),Math.random()<.5?0:.15),this.timed(t+s,(h,c)=>{const u=e.post.fx;if(c<t)i==="black"?u.black=1:i==="snow"?(u.snow=.92,u.chroma=0):(u.bandY=r+a/2,u.bandH=a/2,u.band=1,u.chroma=.2);else{const d=1-(c-t)/s;u.vshift=o*d*d*Math.cos((c-t)*30),u.level=1+l*d*d,u.chroma=1-.6*d*d,u.drop=.004*d}})}tFlag(){const e=Q(.5,2.6),t=Q(.25,1)*nt([-1,1]),i=Math.random()*9;return this.timed(e,(s,r)=>{this.h.post.fx.flag=t*Math.sin(Math.PI*s)**.7*(.75+.25*Math.sin(r*6+i))})}tVsync(){const e=Q(.12,.5),t=Q(.02,.16)*nt([-1,1]),i=Math.random()<.25;return this.timed(e,(s,r)=>{const a=this.h.post.fx;a.vshift=i?t*4*s:t*(1-s)*(1-s),a.drop=.003})}tCrease(){const e=Math.random()<.5?1:Math.floor(Q(2,4)),t=Q(.45,1),i=Q(.15,.6),s=Q(.03,.09),r=Q(.55,1),a=nt([-1,1]);return Math.random()<.4&&this.h.audio.recMuffle(e*(t+i),Q(700,1800)),this.timed(e*(t+i),(o,l)=>{const h=this.h.post.fx,c=l%(t+i);if(c<t){const u=c/t;h.bandY=a>0?1.1-1.2*u:-.1+1.2*u,h.bandH=s,h.band=r}})}tFreeze(){const e=Q(.05,.14),t=.12;return this.timed(e+t,(i,s)=>{const r=this.h.post.fx;s<e?r.freeze=!0:(r.glitch=.8*(1-(s-e)/t),r.track=.5,r.drop=.01)})}tSkip(){const e=this.h,t=Q(.08,.2);let i=!1;return e.audio.recDrop(t,0),this.timed(t+.3,(s,r)=>{const a=e.post.fx;if(r<t){if(a.black=1,!i&&r>t*.5){i=!0;const o=e.rig,l=Q(.02,.05)*nt([-1,1]),h=Q(.1,.24),c=Math.hypot(o.vx,o.vz),u=c>.3?o.vx/c:-Math.sin(o.yaw),d=c>.3?o.vz/c:-Math.cos(o.yaw);this.open(o.x+u*h,o.z+d*h,.36)&&this.open(o.x+u*h*.5,o.z+d*h*.5,.36)&&(o.x+=u*h,o.z+=d*h),o.yaw+=l,o.yawT+=l,o.pitch+=Q(-.015,.015)}}else{const o=1-(r-t)/.3;a.vshift=.03*o*o*Math.cos(r*40),a.chroma=1-.7*o,a.level=1+.2*o}})}aDrop(){return this.h.audio.recDrop(Q(.07,.35),Math.random()<.6?0:Q(.1,.3)),this.timed(.5,()=>{})}aStatic(){return this.h.audio.tapeStatic("static"+Math.floor(Math.random()*3),Q(3.5,5.5)),Math.random()<.35&&this.queued.push({at:this.h.t,name:"tape_streaks"}),this.timed(.5,()=>{})}aMuffle(){const e=Q(.4,1.6);return this.h.audio.recMuffle(e,Q(600,1500)),this.timed(e+.4,()=>{})}aLevel(){const e=Q(.5,2);return this.h.audio.recLevel(Math.random()<.5?Q(.45,.75):Q(1.25,1.6),e),this.timed(e+.8,()=>{})}cFocus(){const e=this.h.rig,t=Q(.7,1.5),i=Math.random()<.5?1/.45:1/30;let s=!1;return this.timed(t,r=>{!s&&r<.3?(e.fInv+=(i-e.fInv)*.1,e.fDelay=.23):s=!0})}lFlicker(){const e=nt(this.fixtures(4,20,Math.random()<.8));if(!e)return null;const t=Q(.7,3.2),i=Math.random()*99,s=Q(.08,.4),r=Q(.5,1.3);return this.lit([e],t+.6,(a,o)=>{const l=o<t?this.stutter(o,i,s):.8+.2*Math.min(1,(o-t)/.6);this.h.lightCtl.set(e.id,l),this.h.audio.mods.set(e.id,{gain:1.15,rate:1+.004*Math.sin(o*7),buzz:o<t?r:r*(1-(o-t)/.6)})})}lDim(){const e=nt(this.fixtures(4,20,Math.random()<.7));if(!e)return null;const t=Q(3,11),i=Q(.35,.72),s=Q(.985,.996),r=Math.random()*9;return this.lit([e],t,(a,o)=>{const l=Ai(0,.5,o)*(1-Ai(t-1.2,t,o));this.h.lightCtl.set(e.id,1-(1-i)*l*(.93+.07*Math.sin(o*2.3+r))),this.h.audio.mods.set(e.id,{gain:1+.35*l,rate:1-(1-s)*l,buzz:.35*l})})}lHum(){const e=nt(this.fixtures(1.5,9,!1));if(!e)return null;const t=Q(18,55),i=nt([Q(.955,.985),Q(1.012,1.04)]),s=Q(1.5,2.2),r=this.h.audio;return{step:(a,o)=>{const l=Ai(0,4,o)*(1-Ai(t-5,t,o));return r.mods.set(e.id,{gain:1+(s-1)*l,rate:1+(i-1)*l,buzz:.25*l}),o<t},end:()=>{r.mods.delete(e.id)}}}lFail(){const e=nt(this.fixtures(5,22,Math.random()<.75));if(!e)return null;const t=Q(4,24),i=Math.random()*99,s=Q(.2,.9),r=Q(.6,1.8);return this.lit([e],s+t+r,(a,o)=>{const l=o<s?this.stutter(o,i,.2):o<s+t?0:o<s+t+r?this.stutter(o,i+5,.05):1;this.h.lightCtl.set(e.id,l),this.h.audio.mods.set(e.id,{gain:1,rate:1,buzz:o>s+t?.9:.4})})}lGroup(){const e=nt(this.fixtures(3,22,!1)),t=this.fixtures(2,26,!1,!1,!1);if(!e)return null;this.h.view();const i=nt([1,0]),s=t.filter(h=>i?Math.abs(h.z-e.z)<1.3:Math.abs(h.x-e.x)<1.3).sort((h,c)=>i?h.x-c.x:h.z-c.z).slice(0,6);if(s.length<3)return null;Math.random()<.5&&s.reverse();const r=Q(.12,.3),a=Q(.35,.9),o=Math.random()*99,l=Q(.1,.45);return this.lit(s,r*s.length+a+.3,(h,c)=>{s.forEach((u,d)=>{const p=c-d*r,m=p>0&&p<a;this.h.lightCtl.set(u.id,m?this.stutter(p,o+d,l):1),m?this.h.audio.mods.set(u.id,{gain:1.2,rate:.995,buzz:.8}):this.h.audio.mods.delete(u.id)})})}lOff(){const e=nt(this.fixtures(10,30,!0));if(!e)return null;const t=this.h;return this.lit([e],1.2,(i,s)=>{t.lightCtl.set(e.id,s<.25?Hn(Math.floor(s*5)+e.id)<.5?.5:1:0)},()=>{t.lightCtl.set(e.id,0),t.ov.dead=t.ov.dead||[],t.ov.dead.push([e.i,e.j]),t.ov.dead.length>40&&t.ov.dead.shift(),this.sweep.push({id:e.id,at:t.t+8})})}lWake(){const e=nt(this.fixtures(6,24,!0,!0));if(!e)return null;const t=Q(.25,1.6),i=Math.random()*99,s=this.h;return this.lit([e],t+.4,(r,a)=>{s.lightCtl.set(e.id,a<t?.35+.65*this.stutter(a,i,.3):0)},()=>{s.lightCtl.set(e.id,0),this.sweep.push({id:e.id,at:s.t+8})},0)}around(e,t,i){const s=this.h.view(),r=s.yaw+(i?Math.PI+Q(-1.1,1.1):Q(0,Math.PI*2)),a=Q(e,t),o=s.x-Math.sin(r)*a,l=s.z-Math.cos(r)*a;return[o,l,ei(this.h.region,s.x,1.5,s.z,o,1.5,l,!0)]}sMech(){const[e,t,i]=this.around(16,32,!1);return this.h.audio.shot("mech"+Math.floor(Math.random()*4),e,Q(.5,2.4),t,Q(9,15),Q(.9,1.08),1,Math.max(420,1800/(1+i*.5)),3,1),this.timed(4,()=>{})}sFaint(){const[e,t]=this.around(14,28,Math.random()<.7);return this.h.audio.shot("faint"+Math.floor(Math.random()*4),e,Q(.8,2.2),t,Q(6,9),Q(.88,1.1),1.2,Q(900,2200),3,1),this.timed(6,()=>{})}sWall(){const e=this.h.view();let t=null;for(let r=0;r<12;r++){const a=e.yaw+Math.PI/2*nt([-1,1])+Q(-.7,.7)+(Math.random()<.3?Math.PI/2:0),o=this.wall(e.x,e.z,-Math.sin(a),-Math.cos(a),3.4);o&&(!t||o.t<t.t)&&(t={...o,a})}if(!t)return null;const i=e.x-Math.sin(t.a)*(t.t+.7),s=e.z-Math.cos(t.a)*(t.t+.7);return this.h.audio.shot("wall"+Math.floor(Math.random()*3),i,Q(.6,1.6),s,Q(1.8,2.8),Q(.9,1.08),.25,Q(380,620),1.2,1),Math.random()<.4&&(this.h.rig.kickV-=.004),this.timed(2,()=>{})}rQuiet(){const e=this.h.audio,t=Q(7,22),i=Q(.06,.22);return{step:(s,r)=>(e.humMul=1-(1-i)*Ai(0,2.2,r)*(1-Ai(t,t+7,r)),r<t+7),end:()=>{e.humMul=1}}}rTone(){const e=this.h.audio,t=Q(20,55),i=nt([0,1,2]),s=Q(-.006,-.002);return{step:(r,a)=>{const o=Ai(0,5,a)*(1-Ai(t-6,t,a));return e.revMul=1+(i===0?1.3:i===1?-.7:.6)*o,e.revBias=i===0?[0,0,0,.9*o]:i===1?[0,.5*o,0,0]:[.7*o,0,0,0],e.detune=s*o,a<t},end:()=>{e.revMul=1,e.revBias=[0,0,0,0],e.detune=0}}}rAir(){const e=this.h.audio,t=Q(35,110),[i,s]=this.around(25,40,!1);e.shot("mech3",i,2.4,s,8,.9,1,900,3,1);let r=!1;return{step:(a,o)=>(e.hvacMul=o<t?1-Ai(.4,6,o):Ai(t,t+9,o),o>t&&!r&&(r=!0,e.shot("mech0",i,2.4,s,7,.85,1,800,3,1)),o<t+9),end:()=>{e.hvacMul=1}}}figure(){return this.fig||(this.fig=new rx(this.h))}fStand(e){const t=this.h,i=t.view(),s=i.hfov/2;this.nearLit=t.chunks.lit.filter(r=>(r.x-i.x)**2+(r.z-i.z)**2<3600);try{return this.fStand2(e,t,i,s)}finally{this.nearLit=null}}fStand2(e,t,i,s){let r=null,a=t.region;e&&(a=t.world.region(Math.floor(i.x/ee)-34,Math.floor(i.z/ee)-34,68,68));let o=1e9,l=0;for(let g=0;g<(e?160:260)*this.fN;g++){const f=e?nt([-1,1])*Q(.14,.5)*s:nt([-1,1])*Q(.55,.9)*s,x=-Math.sin(i.yaw+f),S=-Math.cos(i.yaw+f),M=this.wall(i.x,i.z,x,S,40),E=M?M.t-.45:40,T=e?21:7.5,v=Math.min(e?35:23,E);if(v<T)continue;const b=Q(T,v),P=i.x+x*b,C=i.z+S*b;if(!this.open(P,C,.3)||Math.hypot(P-this.lastFig[0],C-this.lastFig[1])<12)continue;const D=!ei(a,i.x,i.y,i.z,P,2.3,C),U=!ei(a,i.x,i.y,i.z,P,1.4,C);if(!D&&!U)continue;const k=-S,L=x,W=(ei(a,i.x,i.y,i.z,P+k*.22,1.4,C+L*.22)?1:0)+(ei(a,i.x,i.y,i.z,P-k*.22,1.4,C-L*.22)?1:0)+(D&&U?0:1);if(W>=2)continue;const Y=this.wall(P,C,x,S,30),R=Y?this.lightAt(P+x*Math.max(0,Y.t-.15),C+S*Math.max(0,Y.t-.15))*(Y.t<1.2?1.25:1):.02,j=this.lightAt(P,C),V=R*10+j*4-W*.9+Math.random()*.15;V<o&&(o=V,r=[P,C,j,R],l=W)}if(this.lastTry=r?{bg:+r[3].toFixed(3),lit:+r[2].toFixed(3),hid:l}:null,r&&(l>=1?r[3]>(e?.34:.3):r[3]>(e?.24:.17)||r[2]>.16)&&(r=null),!r)return null;const[h,c,u]=r,d=this.figure();d.show(h,c,Math.atan2(i.x-h,i.z-c)+Q(-.25,.25),Math.max(.004,u*.8)),this.lastFig=[h,c];const p=e?Q(1.4,4.5):Q(14,40);let m=Math.abs(this.ang(h,c,i.yaw)),_=0;return{step:(g,f)=>{const x=t.view(),S=x.hfov/2,M=Math.abs(this.ang(h,c,x.yaw)),E=Math.abs(this.ang(h,c,t.rig.yawT)),T=Math.hypot(h-x.x,c-x.z),v=(M-m)/Math.max(g,.001);m=M;const b=M<S*1.05&&this.los(h,1.9,c,e?a:t.region);if(b&&(_+=g),e?M<S*.1||E<S*.08||t.rig.zoom>.2||T<15:M<S*.44||E<S*.44||v<-1.1&&M<S*1||T<6.5||t.rig.zoomT>t.rig.zoom+.02&&M<S*.9)return!1;if(f>p){if(b){const P=t.post.fx;P.drop=.03,P.glitch=Math.max(P.glitch,.7),P.track=.5+.3*Math.sin(f*40)}return!1}return!0},end:()=>{d.hide(),this.log.push({t:+t.t.toFixed(2),name:e?"figure_far:gone":"figure:gone",note:"in view "+_.toFixed(2)+" s"})}}}fCross(){const e=this.h,t=e.view(),i=t.hfov/2;for(let s=0;s<220;s++){const r=nt([-1,1])*Q(.35,.95)*i,a=Q(12,25),o=t.x-Math.sin(t.yaw+r)*a,l=t.z-Math.cos(t.yaw+r)*a,h=nt([-1,1]),c=Math.cos(t.yaw+r)*h,u=-Math.sin(t.yaw+r)*h,d=Q(1.3,2.8);if(!this.los(o,1.6,l)||this.los(o-c*d,1.6,l-u*d)||this.los(o+c*d,1.6,l+u*d))continue;let p=!0;for(let x=-4;x<=4&&p;x++)p=this.open(o+c*d*x/4,l+u*d*x/4,.2);if(!p)continue;const m=this.figure(),_=Q(2.6,3.6),g=2*d/_,f=this.lightAt(o,l);return{step:(x,S)=>{const M=-d+_*S,E=e.view();return m.show(o+c*M,l+u*M,Math.atan2(c,u),Math.max(.004,f*.8)),m.group.position.y=.012*Math.sin(S*9),S<g&&Math.abs(this.ang(o+c*M,l+u*M,E.yaw))>E.hfov/2*.22},end:()=>{m.hide(),m.group.position.y=0}}}return null}fShadow(){const e=this.h,t=e.view(),i=t.hfov/2;for(let s=0;s<24;s++){const r=nt([-1,1])*Q(.55,.92)*i,a=-Math.sin(t.yaw+r),o=-Math.cos(t.yaw+r),l=this.wall(t.x,t.z,a,o,14);if(!l||l.t<3.5)continue;const h=t.x+a*l.t+l.nx*.064,c=t.z+o*l.t+l.nz*.064,u=-l.nz,d=l.nx;if(this.lightAt(h,c)<.012)continue;this.makeDecal();const p=this.decal,m=p.material.uniforms.uK,_=Q(.12,.3)*nt([-1,1]),g=Q(3,8);p.rotation.y=Math.atan2(l.nx,l.nz),p.visible=!0;let f=-1;return{step:(x,S)=>{const M=_*S,E=h+u*M,T=c+d*M,v=e.view(),b=Math.abs(this.ang(E,T,v.yaw));return p.position.set(E,1.25,T),p.rotation.z=.05*Math.sin(S*.9),f<0&&(b<v.hfov/2*.42||S>g)&&(f=S),m.value=f<0?.34*Ai(0,1.2,S):.34*Math.max(0,1-(S-f)/.12),f<0||S-f<.12},end:()=>{p.visible=!1,m.value=0}}}return null}prime(e){const t=this.figure();this.makeDecal();const i=this.decal,s=this.h.rig;e?(t.group.position.set(s.x,-40,s.z),i.position.set(s.x,-40,s.z)):(t.group.position.set(0,0,0),i.position.set(0,0,0)),t.group.visible=e,i.visible=e}makeDecal(){if(this.decal)return;const e=new Rt({vertexShader:jo,fragmentShader:qo,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{uSize:{value:new Ie(1.5,3.2)},uFoot:{value:new Ie(.11,.95)},uK:{value:0}}});this.decal=new _t(new ts(1.5,3.2),e),this.decal.renderOrder=2,this.decal.frustumCulled=!1,this.decal.visible=!1,this.h.scene.add(this.decal)}hSteps(){const e=this.h,t=e.view(),i=e.audio;if(!i.live)return null;const s=t.yaw+Math.PI+Q(-.75,.75),r=nt(["pair","approach","approach","approach","fade"]);let a=Q(26,34),o=0,l=0,h=0;const c=Math.floor(r==="pair"?Q(1,3):r==="fade"?Q(3,6):Q(4,10)),u=Q(2,3),d={a:s};let p=-1;return{step:(m,_)=>{const g=e.view(),f=g.x-Math.sin(d.a)*a,x=g.z-Math.cos(d.a)*a;if(o>0&&Math.abs(this.ang(f,x,g.yaw))<.62){if(h+=m,h>.25)return this.log.push({t:+e.t.toFixed(2),name:"heavy_steps:looked",note:o+" steps, "+a.toFixed(0)+" m"}),!1}else h=0;if(l-=m,l>0)return!0;if(o>=c||a<7.5)return!1;let S;do S=Math.floor(Math.random()*6);while(S===p);p=S;const M=ei(e.region,g.x,1.5,g.z,f,1.5,x,!0),E=1-Math.min(1,(a-7)/27);return i.shot("heavy"+S,f,.1,x,Q(2.8,3.6)*(r==="fade"?Math.max(.35,1-o*.2):1),Q(.93,1.05),1.1,(260+1500*E*E)/(1+.35*Math.min(4,M)),4,1),a<15&&(Math.random()<.7&&i.shot("tile"+Math.floor(Math.random()*4),g.x+Q(-2,2),Lt,g.z+Q(-2,2),.35*E,Q(.9,1.1),.3,6e3),e.rig.kickV-=.004*E),o++,r!=="pair"&&r!=="fade"?a-=u*Q(.85,1.2):r==="fade"&&(a+=Q(0,1.5)),d.a+=Q(-.06,.06),l=Q(1.7,2.7)*(r==="approach"?1-.25*E:1),!0}}}pChange(){const e=this.h,t=e.view(),i=e.world,s=Math.floor(t.x/ee),r=Math.floor(t.z/ee),a=e.doorCell(),o=e.ov.fridge;for(let l=0;l<60;l++){const h=s+Math.floor(Q(-20,20)),c=r+Math.floor(Q(-20,20)),u=nt([0,1]),d=u?h*ee:(h+.5)*ee,p=u?(c+.5)*ee:c*ee,m=Math.hypot(d-t.x,p-t.z);if(m<11||m>26||(d-t.x)*t.fx+(p-t.z)*t.fz>-.25*m)continue;const _=i.edge(h,c,u);if(_!==Ut&&_!==gi||this.seesEdge(h,c,u)||a&&Math.abs(a[0]-h)+Math.abs(a[1]-c)<5||o&&Math.abs(o.i-h)+Math.abs(o.j-c)<4||i.column(h,c)||i.column(h+(u?0:1),c+(u?1:0))||e.ov.edges.some(S=>Math.abs(S[0]-h)<3&&Math.abs(S[1]-c)<3))continue;const g=_===Ut?gi:Ut,f=new ps(i,s,r,30).count;if(e.ov.edges.push([h,c,u,g]),i.setOverrides(e.ov),new ps(i,s,r,30).count<f*.97){e.ov.edges.pop(),i.setOverrides(e.ov);continue}const x=S=>{const M=S.cx*It-8,E=S.cz*It-8;return h<M||c<E||h>M+It+16||c>E+It+16?!0:!this.seesEdge(h,c,u)};return e.chunks.gate=x,e.applyOv(!0),e.chunks.invalidate(h,c,h+(u?0:1),c+(u?1:0)),e.checkSoon(),this.log.push({t:+e.t.toFixed(2),name:"plan_change:edge",note:[h,c,u,_,g].join(",")}),{step:(S,M)=>M<60&&(e.chunks.pending()>0||[...e.chunks.map.values()].some(E=>E.held)),end:()=>{e.chunks.gate===x&&(e.chunks.gate=null)}}}return null}seesEdge(e,t,i){const s=this.h.view();for(const r of[.1,.5,.9])for(const a of[-.25,.25]){const o=i?e*ee+a:(e+r)*ee,l=i?(t+r)*ee:t*ee+a;if(Math.hypot(o-s.x,l-s.z)<44&&!ei(this.h.region,s.x,s.y,s.z,o,1.2,l))return!0}return!1}}const fs={odds:5,gap:[15,30],settle:18,first:9,near:6},ur=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};class nx{constructor(e){this.h=e}h;state="idle";rolls=0;walked=0;t=0;lastRoll=-9;log=[];seq=0;vy=0;switched=!1;landT=-1;sx=0;sz=0;next=fs.first+Math.random()*14;soft=-1;softs=0;odds=fs.odds;force(){this.state==="idle"&&this.win("forced")}eligible(){const e=this.h,t=e.rig;return t.speed<.5||t.lock||e.events&&e.events.live.some(i=>i.def.tier>=2)||e.door&&e.door.placed&&(e.door.x-t.x)**2+(e.door.z-t.z)**2<fs.near*fs.near?!1:t.ray(e.region,-Math.sin(t.yaw),-Math.cos(t.yaw),3)>1.2}give(e){const t=this.h,i=t.rig,s=t.audio,r=this.soft+=e,a=Math.sin(Math.min(1,r/1.1)*Math.PI);if(this.state!=="idle"||r>=1.1){this.soft=-1,this.state==="idle"&&(t.shared.uSink.value.set(0,0,0,0),i.fallY=0);return}t.shared.uSink.value.set(this.sx,this.sz,.28+.3*a,.34*a),i.fallY=-.035*a*a,r-e<=0&&(i.kickV-=.12,s.live&&s.shot("wet"+Math.floor(Math.random()*8),i.x,.02,i.z,.9,.55,.3,1500))}win(e){this.state="fetching",this.log.push({t:this.h.t,what:"roll came up ("+e+")"}),this.h.loadL1().then(()=>{this.state==="fetching"&&(this.state="armed",this.log.push({t:this.h.t,what:"level 1 ready"}))}).catch(t=>{this.state="idle",this.walked=0,this.log.push({t:this.h.t,what:"level 1 failed: "+t})})}update(e,t){const i=this.h,s=i.rig;if(this.t+=e,this.soft>=0&&this.give(e),this.state==="idle"){if(i.t<fs.settle||(this.walked+=t,this.walked<this.next||!this.eligible()))return;this.walked=0,this.next=fs.gap[0]+Math.random()*(fs.gap[1]-fs.gap[0]),this.lastRoll=i.t,this.rolls++,Math.random()*this.odds<1?this.win("weak spot "+this.rolls):(this.soft=0,this.softs++,this.sx=s.x,this.sz=s.z,this.log.push({t:i.t,what:"weak spot "+this.rolls+" held"}));return}if(this.state==="armed"){const h=i.events&&i.events.live.some(c=>c.def.tier>=2);s.speed>.7&&!h&&s.ray(i.region,-Math.sin(s.yaw),-Math.cos(s.yaw),3)>1.2&&(this.state="falling",this.seq=0,this.vy=0,this.switched=!1,this.landT=-1,this.sx=s.x,this.sz=s.z,this.log.push({t:i.t,what:"the floor gives"}));return}if(this.state!=="falling")return;this.seq+=e;const r=this.seq,a=i.audio,o=i.shared.uSink.value;if(!this.switched){if(o.set(this.sx,this.sz,.4+2.3*ur(0,.95,r),ur(0,.55,r)),r<.95&&s.pitchT>-.96&&(s.pitchT+=(-.98-s.pitchT)*Math.min(1,e*8)),r>.25&&(s.lock=!0),r<.95?(s.fallY=-.06*ur(.1,.55,r)-.3*ur(.55,.95,r)*ur(.55,.95,r),r>.55&&r-e<=.55&&(s.kickV-=.5,s.roll+=.06)):(r-e<.95&&(this.vy=-1.2),this.vy-=9.8*e*.8,s.fallY+=this.vy*e,s.pitchT-=e*.25),a.live&&(r-e<=.02&&(a.shot("wet"+Math.floor(Math.random()*8),s.x,.02,s.z,2.6,.62,.5,2600),a.shot("wet"+Math.floor(Math.random()*8),s.x+.2,.02,s.z,1.8,.5,.5,1800)),r>.55&&r-e<=.55&&(a.shot("wet"+Math.floor(Math.random()*8),s.x,0,s.z,3.4,.42,.4,1400),a.shot("cloth"+Math.floor(Math.random()*8),s.x,1,s.z,1.6,.8,.1)),r>.95&&r-e<=.95&&(a.shot("l1_slip",s.x,.3,s.z,2,1,.2,9e3),a.shot("handle"+Math.floor(Math.random()*8),s.x,1.4,s.z,1.4,.9,.05))),i.voidView=1.5+s.fallY<.03,i.voidView&&r>1.2&&a.live&&!this.windOn&&(this.windOn=!0,a.shot("l1_fall",s.x,1.5,s.z,2.4,1,0,6e3)),r>2&&i.l1){const h=i.l1.world.landing();i.switchL1({x:h.x,z:h.z,yaw:h.yaw}),this.switched=!0,this.vy=-4.6,s.fallY=3.62-s.EYE,s.pitch=s.pitchT=-.35,s.wp=-.4,i.voidView=!1,o.set(0,0,0,0),this.log.push({t:i.t,what:"level 1"})}return}if(this.landT<0){if(this.vy-=9.8*e,s.fallY+=this.vy*e,s.EYE+s.fallY<=.72){s.fallY=.72-s.EYE,this.landT=r,this.vy=0,s.kickV-=2.4,s.roll+=.16*(Math.random()<.5?-1:1),s.wp-=1.4,s.wy+=(Math.random()-.5)*1.6,s.glitch=1;const h=i.post.fx;h.glitch=1,h.track=.2,h.drop=.05,a.live&&(a.shot("l1_land",s.x,.05,s.z,3.2,1,.5,12e3),a.shot("cloth"+Math.floor(Math.random()*8),s.x,.6,s.z,2.2,.85,.2),a.shot("handle"+Math.floor(Math.random()*8),s.x,.9,s.z,2.6,.8,.1),a.recDrop(.09,.15)),this.log.push({t:i.t,what:"landed"})}return}const l=r-this.landT;if(l<.35){const h=i.post.fx;h.glitch=Math.max(h.glitch,1-l*2.5),h.track=.2+l}s.fallY=(.72-s.EYE)*(1-ur(.7,2.2,l)),l>.6&&l<2&&(s.pitchT+=(-.06-s.pitchT)*Math.min(1,e*2.2)),l>1.6&&(s.lock=!1),l>2.3&&(s.fallY=0,s.lock=!1,this.state="done",this.log.push({t:i.t,what:"up"}))}}const eu=It*ee,Ri=22,jn=n=>{const e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},ax=(n,e)=>{const t=Math.floor(n),i=n-t,s=i*i*(3-2*i);return(jn(t+e*57.3)*2-1)*(1-s)+(jn(t+1+e*57.3)*2-1)*s};function ox(n,e){const t=(n>>>0)%997,i=ax(e*.31,t),s=Math.floor(e*5+t),r=jn(s*7.13+t),a=jn(s*3.7+t+9);return i>.2?r<.07?.45:1:i>-.35?r<.4?.3+.4*a:1:r<.14?.85:.22}class tu{constructor(e,t){this.seed=e,this.quality=t;const i=this.canvas=document.createElement("canvas");i.width=16,i.height=12,this.renderer=new Tv({canvas:i,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});const s=this.renderer.getContext();if(!this.renderer.capabilities.isWebGL2||!s.getExtension("EXT_color_buffer_float"))throw this.renderer.dispose(),new Error("level0: this GPU cannot do half-float render targets");this.renderer.outputColorSpace=Qt,this.renderer.toneMapping=Li,this.renderer.setPixelRatio(1),this.renderer.info.autoReset=!1,this.scene.background=new Ne(this.shared.uFog.value.x,this.shared.uFog.value.y,this.shared.uFog.value.z),this.scene.matrixWorldAutoUpdate=!0,this.camera.rotation.order="YXZ",this.rng=Kc(e^1374496523)}seed;quality;ready=!1;active=!1;disposed=!1;manual=!1;canvas;renderer;scene=new on;camera=new $t(45,4/3,.05,70);shared=Rv();mats=new kv(this.shared);post;chunks;world;ov;rig=new s_;audio;models;door;fridge;t=0;frames=0;metres=0;moved=0;fridgeFound=!1;spot=null;region;events;lightCtl=new Map;flSm=new Map;everDyn=new Set;damp=null;stats={load:0,bake:0,warm:0,frame:0,worst:0};rci=1e9;rcj=1e9;regionDirty=!0;raf=0;last=0;acc=0;lastFrame=0;out={px:0,py:0,pz:0,yaw:0,pitch:0,roll:0,fov:45,cam:{dt:1/60,focus:0,skew:0,zoom:0,move:[0,0],wb:[1,1,1],glitch:0,track:.5}};rng;un=[];onExit;leaving=!1;lsel=[];lseld=new Float64Array(Ei);fl=new Map;checkT=14;pcx=1e9;pcz=1e9;seen=new Map;fwd=new z;up=new z;lx=0;lz=0;touches=new Map;interact=0;base="";async load(e){this.base=e;const t=performance.now(),[i,s,r]=await Promise.all([W_(e,Math.min(8,this.renderer.capabilities.getMaxAnisotropy())),j_(e),el.load(e+"audio/")]);if(this.disposed)throw new Error("level0: disposed while loading");this.mats.tex=i,this.shared.uSmooth.value=i.smooth,this.mats.build(),this.post=new Nc(this.renderer,i.noise,this.quality),this.models=s,this.audio=r,this.door=new $_(s,this.mats),this.fridge=new ex(s,this.mats),this.scene.add(this.door.group,this.fridge.group),this.stats.load=performance.now()-t,this.plan();const a=Math.max(1,Math.min(4,(navigator.hardwareConcurrency||4)-1));this.chunks=new q_(this.scene,this.mats,s,this.ov,a),this.chunks.onReady=h=>{h.doorAmb&&this.door.setAmb(h.doorAmb),h.fridgeAmb&&this.fridge.setAmb(h.fridgeAmb)},this.chunks.update(this.rig.x,this.rig.z);const o=performance.now();await new Promise((h,c)=>{const u=setInterval(()=>{this.disposed?(clearInterval(u),c(new Error("level0: disposed while baking"))):this.chunks.readyAround(this.rig.x,this.rig.z,2)&&(clearInterval(u),h())},40)}),this.stats.bake=performance.now()-o;const l=performance.now();if(await new Promise(h=>{const c=()=>h();"requestIdleCallback"in window?window.requestIdleCallback(c,{timeout:400}):setTimeout(c,0)}),this.disposed)throw new Error("level0: disposed while warming");this.damp=qc.get(i.smooth)||null,this.events=new $c(this);try{await this.renderer.compileAsync(this.scene,this.camera)}catch{}this.shared.uFog.value.w=Math.max(20,Math.min(41,this.chunks.viewDist(this.rig.x,this.rig.z)-1.5)),this.events.prime(!0);for(let h=0;h<3;h++)this.frame(1/60,!0);this.events.prime(!1),this.rig.pitch=-.42,this.rig.roll=.05,this.rig.wp=.4,this.stats.warm=performance.now()-l,this.ready=!0}plan(){const e=Z_(this.seed);this.world=e.world,this.ov=e.ov,this.spot=e.spot,this.rig.x=e.x,this.rig.z=e.z,e.spot?this.door.place(e.spot):console.warn("[level0] no place for a door"),e.fspot&&this.fridge.place(e.fspot);const t=this.rng;this.refreshRegion();let i=0,s=0;for(let r=0;r<24;r++){const a=r/24*Math.PI*2,o=this.rig.ray(this.region,-Math.sin(a),-Math.cos(a),40)+t()*2;o>i&&(i=o,s=a)}this.rig.yaw=this.rig.yawT=s+(t()-.5)*.5}placeDoor(e,t,i,s=!1,r,a=!1){const o=Vn(this.world,this.ov,e,this.rng,t,i,s,r,a);return o?(this.ov=o.ov,this.spot=o.spot,this.door.place(o.spot),this.chunks&&(this.chunks.ov=o.ov),this.regionDirty=!0,!0):!1}sees(e,t){const i=e-this.rig.x,s=t-this.rig.z;return i*i+s*s>2116?!1:!ei(this.region,this.rig.x,1.5,this.rig.z,e,1.2,t)}seesSpot(e){const[t,i,s,r]=Qc(e),a=e.dir===0?.4:0,o=e.dir===0?0:.4;return this.sees(t+s*.4,i+r*.4)||this.sees(t+s*.4+a,i+r*.4+o)||this.sees(t+s*.4-a,i+r*.4-o)}pf=null;checkExit(e=!1){if(!this.pf){const o=this.ov.fridge;this.pf=new ps(this.world,Math.floor(this.rig.x/ee),Math.floor(this.rig.z/ee),56,o?(l,h)=>l===o.i&&h===o.j:void 0,!0)}if(!this.pf.run(e?1/0:500))return;const t=this.pf,i=this.spot;this.pf=null;const s=i?t.at(i.ai,i.aj):-1;if(!(s<0||this.t>240&&s>30||this.t>420&&s>18)||i&&this.seesSpot(i))return;const r=this.t>420?8:this.t>240?12:16;this.placeDoor(t,r,r+10,!1,o=>this.seesSpot(o),!0)||this.placeDoor(t,6,40,!1,o=>this.seesSpot(o),!0)||s<0&&this.placeDoor(t,4,50,!0,o=>this.seesSpot(o),!0);const a=this.spot;a!==i&&(this.moved++,i&&this.chunks.invalidate(i.bi-9,i.bj-9,i.bi+9,i.bj+9),a&&this.chunks.invalidate(a.bi-9,a.bj-9,a.bi+9,a.bj+9))}view(){const e=this.out;return{x:e.px,y:e.py,z:e.pz,yaw:e.yaw,pitch:e.pitch,hfov:this.rig.hfov(),fx:-Math.sin(e.yaw),fz:-Math.cos(e.yaw)}}applyOv(e=!1){this.world.setOverrides(this.ov),this.chunks&&(this.chunks.ov=this.ov),e&&(this.regionDirty=!0)}checkSoon(){this.checkT=Math.min(this.checkT,1)}doorCell(){return this.spot?[this.spot.bi,this.spot.bj]:null}wetAt(e,t){const i=this.damp;if(!i)return .25;const s=(o,l,h)=>{o=(o-Math.floor(o))*i.w-.5,l=(l-Math.floor(l))*i.h-.5;const c=Math.floor(o),u=Math.floor(l),d=o-c,p=l-u,m=(_,g)=>i.d[((g%i.h+i.h)%i.h*i.w+(_%i.w+i.w)%i.w)*4+h]/255;return(m(c,u)*(1-d)+m(c+1,u)*d)*(1-p)+(m(c,u+1)*(1-d)+m(c+1,u+1)*d)*p},r=s(e*.021,t*.021,0)*.72+s(e*.083+.3,t*.083+.3,2)*.28,a=Math.min(1,Math.max(0,(r-.57)/.13));return .08+.92*a*a*(3-2*a)}refreshRegion(){const e=Math.floor(this.rig.x/ee),t=Math.floor(this.rig.z/ee);this.rci=e,this.rcj=t,this.regionDirty=!1,this.regionGen++,this.rwWant=0,this.region=this.world.region(e-Ri,t-Ri,2*Ri,2*Ri)}rw=null;rwId=0;rwWant=0;regionGen=0;requestRegion(e,t){if(!this.rw){try{this.rw=new Worker(new URL(""+new URL("bake-Bln5YyVj.js",import.meta.url).href,import.meta.url),{type:"module"})}catch{this.rw=null;return}this.rw.onmessage=i=>{const s=i.data;s.id===this.rwWant&&(this.rwWant=0,!(!s.region||s.gen!==this.regionGen||this.regionDirty||this.l1on)&&(this.region=s.region,this.rci=s.region.i0+Ri,this.rcj=s.region.j0+Ri))},this.rw.onerror=()=>{this.rw&&this.rw.terminate(),this.rw=null,this.rwWant=0}}this.rwWant=++this.rwId,this.rw.postMessage({kind:"region",id:this.rwWant,gen:this.regionGen,ov:this.ov,i0:e-Ri,j0:t-Ri,w:2*Ri,h:2*Ri})}stopRegionWorker(){this.rw&&(this.rw.terminate(),this.rw=null),this.rwWant=0}l1=null;l1on=!1;l1p=null;noclip=new nx(this);voidView=!1;voidScene=new on;loadL1(){return this.l1p||(this.l1p=cu(()=>import("./chunk-DlHoQweO.js"),[],import.meta.url).then(async e=>{const t=new e.Level1(this,this.seed);if(await t.prepare(),this.disposed)throw t.dispose(),new Error("level0: disposed");return this.l1=t,t})),this.l1p}switchL1(e={}){return!this.l1||this.l1on?!1:(this.events&&this.events.dispose(),this.stopRegionWorker(),this.audio&&this.audio.live&&this.audio.sleepWorld(),this.chunks&&this.chunks.dispose(),this.door.group.visible=!1,this.fridge.group.visible=!1,this.door.placed=!1,this.fridge.placed=!1,this.rig.extra=[],this.l1on=!0,this.l1.enter(e),!0)}norender=!1;tinkT=-9;frame(e,t=!1){if(this.l1on&&this.l1){const E=performance.now();this.t+=e,this.frames++,this.renderer.info.reset(),this.l1.frame(e,t);const T=performance.now()-E;this.stats.frame+=(T-this.stats.frame)*.05,this.frames>30&&T>this.stats.worst&&(this.stats.worst=T);return}const i=performance.now(),s=this.rig,r=this.out;this.t+=e,this.renderer.info.reset(),this.frames++;const a=this.t,o=Math.floor(s.x/ee),l=Math.floor(s.z/ee);{const E=Math.max(Math.abs(o-this.rci),Math.abs(l-this.rcj));this.regionDirty||E>Ri-5?this.refreshRegion():E>6&&!this.rwWant&&this.requestRegion(o,l)}const h=s.x,c=s.z;s.update(e,this.region,r);const u=Math.hypot(s.x-h,s.z-c);if(this.metres+=u,!t&&(this.noclip.update(e,u),this.l1on))return;const d=this.camera;d.position.set(r.px,r.py,r.pz),d.rotation.set(r.pitch,r.yaw,r.roll),Math.abs(d.fov-r.fov)>.001&&(d.fov=r.fov,d.updateProjectionMatrix()),d.updateMatrixWorld(),d.getWorldDirection(this.fwd),this.up.set(0,1,0).applyQuaternion(d.quaternion),this.frames%12===1&&this.chunks.update(s.x,s.z);const p=Math.max(20,Math.min(41,this.chunks.viewDist(s.x,s.z)-1.5)),m=this.shared.uFog.value;if(m.w+=(p-m.w)*Math.min(1,e*(p<m.w?5:.6)),this.frames%6===2){for(const E of this.chunks.map.values())if(E.group){const T=Math.max(E.cx*gt-s.x,s.x-(E.cx+1)*gt,0),v=Math.max(E.cz*gt-s.z,s.z-(E.cz+1)*gt,0),b=m.w<40.6||T*T+v*v<(m.w+.6)*(m.w+.6);for(const P of E.group.children)P.isInstancedMesh||P.visible===b||(P.visible=b)}}const _=Math.floor(s.x/eu),g=Math.floor(s.z/eu);(_!==this.pcx||g!==this.pcz)&&(this.pcx=_,this.pcz=g,this.shift()),!t&&this.events&&this.events.update(e),this.fl.clear();for(const E of this.chunks.map.values()){if(!E.ready||!E.fk.length)continue;for(const D of E.fk){if(this.fl.has(D))continue;const U=this.lightCtl.get(D),k=U!==void 0?U:this.everDyn.has(D)?1:ox(D,a),L=this.flSm.get(D)??k,W=L+(k-L)*Math.min(1,e*22);this.flSm.set(D,W),this.fl.set(D,W)}const T=E.flickFix,v=E.flickV,b=E.fk,P=D=>D<b.length?this.fl.get(b[D]):1;E.flickV=T?this.fl.get(T.id):1;const C=P(0);for(const D of Object.values(E.mats))D.uniforms.uFlick.value=C,D.uniforms.uFlick2.value.set(P(1),P(2),P(3),P(4));E.lens.uniforms.uFlickVal.value=C,E.lens.uniforms.uFlick2.value.set(P(1),P(2),P(3),P(4)),T&&!t&&v<.5&&E.flickV>=.5&&this.audio.live&&a-this.tinkT>2.2&&Math.random()<.5&&(T.x-s.x)**2+(T.z-s.z)**2<150&&(this.tinkT=a,this.audio.shot("tink"+Math.floor(Math.random()*6),T.x,Lt,T.z,.45,.9+Math.random()*.2,.3,9e3))}if(this.flSm.size>this.fl.size+8)for(const E of[...this.flSm.keys()])this.fl.has(E)||this.flSm.delete(E);(this.frames%5===1||this.lsel.length===0)&&this.pickLights(r.px+this.fwd.x*2.2,r.pz+this.fwd.z*2.2);const f=this.shared.uL.value,x=this.shared.uLC.value;for(let E=0;E<Ei;E++){const T=this.lsel[E];T?(f[E].set(T.x,Lt+.008,T.z,T.power*(this.fl.get(T.id)??1)),x[E].set(T.tint[0],T.tint[1],T.tint[2])):f[E].set(0,-100,0,0)}this.shared.uTime.value=a;const S=this.door.update(e,s.x,s.z,s.extra);S===1&&!t&&this.audio.live&&this.audio.doorSound("door_creak",this.door.x,this.door.z,1.3),S===2&&this.active&&(this.leaving=!0),this.fridge.placed&&(s.extra.indexOf(this.fridge.box)<0&&s.extra.push(this.fridge.box),!this.fridgeFound&&(this.fridge.x-s.x)**2+(this.fridge.z-s.z)**2<6.2&&this.sees(this.fridge.x,this.fridge.z)&&(this.fridgeFound=!0)),t||(this.checkT-=e,this.pf?this.checkExit():this.checkT<=0&&(this.checkT=15,this.checkExit())),this.audio.live&&!t&&this.audio.update(e,this.region,r.px,r.py,r.pz,this.fwd.x,this.fwd.y,this.fwd.z,this.up.x,this.up.y,this.up.z,{lit:this.chunks.lit,vents:this.chunks.vents,door:this.door.placed?[this.door.x-this.door.nx*.5,this.door.z-this.door.nz*.5]:null,fridge:this.fridge.placed?[this.fridge.x,this.fridge.z]:null,flick:E=>this.fl.get(E)??1,pin:this.lightCtl.size||this.audio.mods.size?[...this.lightCtl.keys(),...this.audio.mods.keys()]:void 0,shake:Math.min(1.5,Math.abs(s.wy)+Math.abs(s.wp))*.5+Math.min(1,s.speed/1.3)*.5,idle:s.idle}),this.norender||(this.post.airSh=this.shared,this.post.airK=this.voidView?[0,0,0]:[.0042,.3025,1],this.motes||(this.motes=Ic(this.scene,this.shared)),this.post.render(this.voidView?this.voidScene:this.scene,d,r.cam));const M=performance.now()-i;this.stats.frame+=(M-this.stats.frame)*.05,this.frames>30&&M>this.stats.worst&&(this.stats.worst=M)}pickLights(e,t){const i=this.lsel,s=this.lseld;let r=0;i.length=0;for(const a of this.chunks.lit){const o=(a.x-e)**2+(a.z-t)**2;if(r===Ei&&o>=s[Ei-1])continue;let l=r<Ei?r++:Ei-1;for(;l>0&&s[l-1]>o;)s[l]=s[l-1],i[l]=i[l-1],l--;s[l]=o,i[l]=a}}shift(){let e=!1;const t=this.spot,i=this.ov.fridge;for(const[s,[r,a]]of this.seen){if(Math.max(Math.abs(r-this.pcx),Math.abs(a-this.pcz))<6||(this.seen.delete(s),Math.random()>.35)||t&&Math.max(Math.abs(Math.floor(t.bi/It)-r),Math.abs(Math.floor(t.bj/It)-a))<=1||i&&Math.max(Math.abs(Math.floor(i.i/It)-r),Math.abs(Math.floor(i.j/It)-a))<=1)continue;const o=this.ov.epochs.find(l=>l[0]===r&&l[1]===a);o?o[2]++:this.ov.epochs.push([r,a,1]),e=!0}for(let s=-1;s<=1;s++)for(let r=-1;r<=1;r++)this.seen.set(this.pcx+r+","+(this.pcz+s),[this.pcx+r,this.pcz+s]);e&&(this.world.setOverrides(this.ov),this.checkT=Math.min(this.checkT,1))}enter(e={}){if(!this.ready||this.active||this.disposed)return!1;this.onExit=e.onExit,this.active=!0;const t=this.canvas,i=this.rig;t.setAttribute("aria-hidden","true"),t.tabIndex=-1,t.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;z-index:2147483647;background:#000;cursor:none;touch-action:none;outline:none;user-select:none;-webkit-user-select:none;display:block;margin:0;padding:0;border:0",(document.body||document.documentElement).appendChild(t),this.resize();try{const c=window.AudioContext||window.webkitAudioContext,u=new c({latencyHint:"interactive"});this.audio.start(u),u.state!=="running"&&u.resume().catch(()=>{}),this.l1on&&this.audio.sleepWorld(),i.onStep=(d,p,m)=>{this.l1on&&this.l1&&this.l1.audio1?this.l1.audio1.step(d,p,m):this.audio.step(d,p,m,this.wetAt(i.x,i.z))},i.onZoom=d=>this.audio.zoomMotor(d)}catch(c){console.warn("[level0] no sound",c)}const s=(c,u,d,p={capture:!0,passive:!1})=>{c.addEventListener(u,d,p),this.un.push(()=>c.removeEventListener(u,d,p))},r=(c,u=!0)=>{c.stopImmediatePropagation(),u&&c.cancelable&&c.preventDefault()},a=c=>c.ctrlKey||c.metaKey||c.altKey||/^F\d+$/.test(c.code),o=()=>{if(document.pointerLockElement!==t&&t.requestPointerLock)try{const c=t.requestPointerLock();c&&c.catch&&c.catch(()=>{})}catch{}};s(window,"keydown",c=>{r(c,!a(c)),a(c)||(i.keys.add(c.code),c.code==="KeyF"&&!c.repeat&&this.interact++),l()}),s(window,"keyup",c=>{r(c,!a(c)),i.keys.delete(c.code)}),s(window,"keypress",c=>r(c,!a(c))),s(window,"blur",()=>i.keys.clear()),s(window,"mousemove",c=>{r(c,!1),(document.pointerLockElement===t||c.buttons)&&(i.look[0]+=c.movementX||0,i.look[1]+=c.movementY||0)});const l=()=>{const c=this.audio.ctx;this.audio.live&&c&&c.state==="suspended"&&!document.hidden&&c.resume().catch(()=>{})};s(window,"mousedown",c=>{r(c),document.pointerLockElement===t&&c.button===0&&this.interact++,o(),l()});for(const c of["mouseup","click","dblclick","auxclick","contextmenu","gesturestart","dragstart","selectstart","pointerdown","pointerup","pointermove","pointercancel"])s(window,c,u=>r(u,!c.startsWith("pointer")));s(window,"wheel",c=>{r(c),i.zoomT=Math.max(0,Math.min(1,i.zoomT-c.deltaY*7e-4))}),s(window,"touchstart",c=>{r(c);for(const u of Array.from(c.changedTouches))this.touches.set(u.identifier,{side:u.clientX<innerWidth/2?0:1,x0:u.clientX,y0:u.clientY,x:u.clientX,y:u.clientY,t0:performance.now()})}),s(window,"touchmove",c=>{r(c);for(const u of Array.from(c.changedTouches)){const d=this.touches.get(u.identifier);if(d&&(d.side&&(i.look[0]+=(u.clientX-d.x)*2.2,i.look[1]+=(u.clientY-d.y)*2.2),d.x=u.clientX,d.y=u.clientY,!d.side)){const p=(d.x-d.x0)/55,m=-(d.y-d.y0)/55,_=Math.hypot(p,m),g=Math.min(1.5,_);i.stick[0]=_>.15?p/_*g:0,i.stick[1]=_>.15?m/_*g:0}}});const h=c=>{r(c),l();for(const u of Array.from(c.changedTouches)){const d=this.touches.get(u.identifier);d&&!d.side&&(i.stick[0]=i.stick[1]=0),d&&d.side&&c.type==="touchend"&&Math.hypot(d.x-d.x0,d.y-d.y0)<14&&performance.now()-d.t0<300&&this.interact++,this.touches.delete(u.identifier)}};return s(window,"touchend",h),s(window,"touchcancel",h),s(window,"resize",()=>this.resize(),{capture:!1,passive:!0}),s(document,"visibilitychange",()=>{const c=this.audio.ctx;document.hidden?(cancelAnimationFrame(this.raf),i.keys.clear(),c&&c.suspend&&c.suspend().catch(()=>{})):this.active&&!this.manual&&(c&&c.resume&&c.resume().catch(()=>{}),this.last=this.lastFrame=performance.now(),this.acc=0,this.raf=requestAnimationFrame(this.tick))},{capture:!1,passive:!0}),o(),this.frame(1/60),this.last=this.lastFrame=performance.now(),this.acc=0,this.manual||(this.raf=requestAnimationFrame(this.tick)),!0}resize(){const e=Math.max(1,innerWidth),t=Math.max(1,innerHeight),i=Math.min(2,devicePixelRatio||1);this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1),this.post.layout(e,t)}ease(e){if(this.quality<1||this.frames<24||(this.slowT=e>.0255?(this.slowT||0)+e:Math.max(0,(this.slowT||0)-e*2),this.slowT<2.4))return;const t=this.post,i=this.post=new Nc(this.renderer,this.mats.tex.noise,this.quality=0);i.fx=t.fx,i.target=t.target,i.awb=t.awb,i.raw=t.raw,i.frame=t.frame,t.dispose(),i.layout(innerWidth,innerHeight),console.info("level 0: small picture, for speed")}tick=e=>{if(!this.active||this.manual||(this.raf=requestAnimationFrame(this.tick),this.acc+=e-this.last,this.last=e,this.acc<13.6))return;this.acc=Math.max(-3,Math.min(20,this.acc-1e3/60));const t=Math.min(.05,Math.max(.004,(e-this.lastFrame)/1e3)),i=Math.min(.5,(e-this.lastFrame)/1e3);this.lastFrame=e,this.frame(t),this.ease(i),this.leaving&&this.leave()};leave(){const e={seed:this.seed,seconds:this.t,metres:this.metres,fridge:this.fridgeFound,level:this.l1on?1:0},t=this.onExit;this.dispose(),t&&t(e)}dispose(){if(!this.disposed){this.disposed=!0,this.active=!1,this.ready=!1,cancelAnimationFrame(this.raf);for(const e of this.un)e();this.un=[];try{document.pointerLockElement===this.canvas&&document.exitPointerLock()}catch{}if(this.audio&&this.audio.stop(),this.events&&this.events.dispose(),this.stopRegionWorker(),this.chunks&&this.chunks.dispose(),this.door&&this.door.dispose(),this.fridge&&this.fridge.dispose(),this.models)for(const e of[...Object.values(this.models.parts),this.models.doorFixed,this.models.doorLeaf])for(const t of e)t.geo.dispose();this.l1&&this.l1.dispose(),this.post&&this.post.dispose(),this.mats.protos&&this.mats.dispose(),this.scene.clear(),this.renderer.dispose();try{this.renderer.forceContextLoss()}catch{}this.canvas.remove(),this.canvas.width=this.canvas.height=1}}debug={step:(e,t=1/60)=>{for(let i=0;i<e&&!this.disposed;i++)if(this.frame(t),this.leaving){this.leave();break}this.disposed||this.renderer.getContext().finish()},level1:async(e={})=>(await this.loadL1(),this.switchL1(e),this.l1?this.l1.debugInfo():null),info1:()=>this.l1?this.l1.debugInfo():null,noclip:()=>(this.noclip.force(),this.noclip.state),event1:e=>this.l1&&this.l1.dir?this.l1.dir.force(e):!1,noclipInfo:()=>({state:this.noclip.state,rolls:this.noclip.rolls,softs:this.noclip.softs,next:this.noclip.next,walked:this.noclip.walked,log:this.noclip.log.slice()}),teleport1:(e,t,i,s=0)=>{const r=this.rig;r.x=e,r.z=t,r.vx=r.vz=0,i!==void 0&&(r.yaw=r.yawT=i,r.wy=0),r.pitch=r.pitchT=s,r.wp=0,this.l1&&(this.l1.regionDirty=!0,this.l1.chunks.update(e,t))},teleport:(e,t,i,s=0)=>{const r=this.rig;r.x=e,r.z=t,r.vx=r.vz=0,i!==void 0&&(r.yaw=r.yawT=i,r.wy=0),r.pitch=r.pitchT=s,r.wp=0,this.regionDirty=!0,this.chunks.update(e,t)},info:()=>({seed:this.seed,t:this.t,x:this.rig.x,z:this.rig.z,yaw:this.rig.yaw,chunks:this.chunks.map.size,ready:[...this.chunks.map.values()].filter(e=>e.ready).length,pending:this.chunks.pending(),bake:this.chunks.times.slice(),errors:this.chunks.errors.slice(),door:this.spot?{x:this.door.x,z:this.door.z,nx:this.door.nx,nz:this.door.nz,angle:this.door.angle,d:this.spot.d}:null,fridge:this.fridge.placed?{x:this.fridge.x,z:this.fridge.z,fx:Math.sin(this.fridge.group.rotation.y),fz:Math.cos(this.fridge.group.rotation.y)}:null,moved:this.moved,events:this.events?{activity:this.events.activity,live:this.events.live.map(e=>e.def.name),log:this.events.log.slice(-40)}:null,lit:this.chunks.lit.length,fog:this.shared.uFog.value.w,stats:{...this.stats},audio:this.audio.live?{...this.audio.debug,state:this.audio.ctx.state}:null,gl:{...this.renderer.info.memory,calls:this.renderer.info.render.calls,tris:this.renderer.info.render.triangles}}),path:(e=56)=>{const t=new ps(this.world,Math.floor(this.rig.x/ee),Math.floor(this.rig.z/ee),e);return this.spot?t.at(this.spot.ai,this.spot.aj):-1},flood:(e=56)=>new ps(this.world,Math.floor(this.rig.x/ee),Math.floor(this.rig.z/ee),e),check:()=>this.checkExit(!0),sim:(e,t=1/60)=>{this.norender=!0;for(let i=0;i<e&&!this.disposed&&!this.leaving;i++)this.frame(t);this.norender=!1,this.leaving&&this.leave()},meter:()=>this.post.meter(),readScene:(e,t,i,s)=>this.post.readScene(e,t,i,s),exportPlan:(e=12)=>{const t=Math.floor(this.rig.x/ee),i=Math.floor(this.rig.z/ee),s=this.world.region(t-e,i-e,2*e,2*e);return{i0:s.i0,j0:s.j0,w:s.w,h:s.h,ex:Array.from(s.ex),ez:Array.from(s.ez),col:Array.from(s.col),fix:s.fix,cam:{x:this.out.px,y:this.out.py,z:this.out.pz,yaw:this.out.yaw,pitch:this.out.pitch,vfov:this.camera.fov}}}}}async function lx(n={}){const e=n.base||new URL(".",import.meta.url).href,t=n.seed??crypto.getRandomValues(new Uint32Array(1))[0]|0,i=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,s=new tu(t,n.quality??(i?0:1));try{await s.load(e),n.level===1&&(await s.loadL1(),s.switchL1())}catch(r){throw s.dispose(),r}return s}export{dr as B,Hd as C,si as D,Qs as F,ni as G,Wt as H,Zs as I,$e as L,_t as M,Ei as N,Fo as P,Ni as Q,Jt as R,Rt as S,$o as T,Ge as V,jt as W,z as a,Ic as airMotes,Ie as b,fi as c,At as d,ts as e,xt as f,rt as g,Yc as ghost,Jo as h,Qo as i,As as j,kt as k,ai as l,o_ as m,Mo as n,De as o,$c as p,Ts as q,Zn as r,zc as s,on as t,Ne as u,tu as v,lx as w};
