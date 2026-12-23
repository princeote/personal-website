var Elevenlight=(()=>{var vh=Object.defineProperty;var e1=Object.getOwnPropertyDescriptor;var n1=Object.getOwnPropertyNames;var i1=Object.prototype.hasOwnProperty;var s1=(s,t)=>{for(var e in t)vh(s,e,{get:t[e],enumerable:!0})},r1=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of n1(t))!i1.call(s,i)&&i!==e&&vh(s,i,{get:()=>t[i],enumerable:!(n=e1(t,i))||n.enumerable});return s};var o1=s=>r1(vh({},"__esModule",{value:!0}),s);var H3={};s1(H3,{City:()=>Pf,TIMES:()=>mh,showNecklace:()=>Gm});var Ld=0,au=1,Dd=2;var na=1,Nd=2,Zr=3,Us=0,On=1,Be=2,rr=0,$r=1,Mn=2,lu=3,cu=4,$l=5;var or=100,Ud=101,Fd=102,Od=103,zd=104,kd=200,ia=201,Bd=202,Gd=203,hu=204,uu=205,Vd=206,Hd=207,Wd=208,qd=209,Xd=210,Yd=211,Zd=212,$d=213,Kd=214,dl=0,pl=1,ml=2,Ur=3,gl=4,xl=5,vl=6,yl=7,fu=0,Jd=1,jd=2,$i=0,du=1,pu=2,mu=3,sa=4,gu=5,xu=6,vu=7,Zh="attached",Qd="detached",yu=300,gs=301,Fs=302,ar=303,ra=304,us=1e3,Hi=1001,_l=1002,hn=1003,Kl=1004;var _u=1005;var He=1006,tp=1007;var Ki=1008;var qn=1009,bu=1010,Su=1011,Kr=1012,Jl=1013,fi=1014,ti=1015,Di=1016,jl=1017,Ql=1018,lr=1020,wu=35902,oa=35899,Mu=1021,aa=1022,ei=1023,qi=1026,Ji=1027,tc=1028,ec=1029,Os=1030,nc=1031;var ic=1033,la=33776,ca=33777,ha=33778,ua=33779,sc=35840,rc=35841,oc=35842,ac=35843,lc=36196,cc=37492,hc=37496,uc=37488,fc=37489,fa=37490,dc=37491,pc=37808,mc=37809,gc=37810,xc=37811,vc=37812,yc=37813,_c=37814,bc=37815,Sc=37816,wc=37817,Mc=37818,Tc=37819,Ac=37820,Ec=37821,Cc=36492,Rc=36494,Ic=36495,Pc=36283,Lc=36284,da=36285,Dc=36286;var Ao=2300,bl=2301,ul=2302,$h=2303,Kh=2400,Jh=2401,jh=2402;var ep=3200;var Nc=0,np=1,Ni="",yn="srgb",Eo="srgb-linear",Co="linear",Ge="srgb";var fl=7680,Tu=7681;var Au=517;var ip=519,sp=512,rp=513,op=514,pa=515,ap=516,lp=517,Eu=518,Cu=519,cp=35044;var Ru="300 es",yi=2e3,Fr=2001;function a1(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var l1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(l1.Float16Array=Float16Array);function c1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ro(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hp(){let s=Ro("canvas");return s.style.display="block",s}var Hf={},Or=null;function Iu(...s){let t="THREE."+s.shift();Or?Or("log",t,...s):console.log(t,...s)}function up(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function se(...s){s=up(s);let t="THREE."+s.shift();if(Or)Or("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function oe(...s){s=up(s);let t="THREE."+s.shift();if(Or)Or("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Wi(...s){let t=s.join(" ");t in Hf||(Hf[t]=!0,se(...s))}function fp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var dp={[dl]:dl,[ml]:vl,[gl]:gl,[Ur]:xl,[pl]:pl,[vl]:ml,[yl]:yl,[xl]:Ur},Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yh=Math.PI/180,Sl=180/Math.PI;function cr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[s&255]+Gn[s>>8&255]+Gn[s>>16&255]+Gn[s>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function Me(s,t,e){return Math.max(t,Math.min(e,s))}function h1(s,t){return(s%t+t)%t}function _h(s,t,e){return(1-e)*s+e*t}function Uc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Pu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function u1(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Pu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function f1(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Pu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ou=class Ou{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ou.prototype.isVector2=!0;var gt=Ou,jn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,l){let a=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],m=r[o+3];if(u!==m||a!==d||c!==f||h!==p){let g=a*d+c*f+h*p+u*m;g<0&&(d=-d,f=-f,p=-p,m=-m,g=-g);let x=1-l;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);x=Math.sin(x*_)/b,l=Math.sin(l*_)/b,a=a*x+d*l,c=c*x+f*l,h=h*x+p*l,u=u*x+m*l}else{a=a*x+d*l,c=c*x+f*l,h=h*x+p*l,u=u*x+m*l;let _=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=_,c*=_,h*=_,u*=_}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let l=n[i],a=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=l*p+h*u+a*f-c*d,t[e+1]=a*p+h*d+c*u-l*f,t[e+2]=c*p+h*f+l*d-a*u,t[e+3]=h*p-l*u-a*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(i/2),u=l(r/2),d=a(n/2),f=a(i/2),p=a(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],d=n+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-a)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>l&&n>u){let f=2*Math.sqrt(1+n-l-u);this._w=(h-a)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(l>u){let f=2*Math.sqrt(1+l-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(a+h)/f}else{let f=2*Math.sqrt(1+u-n-l);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(a+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+i*c-r*a,this._y=i*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-i*l,this._w=o*h-n*l-i*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,i=-i,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zu=class zu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*i-l*n),h=2*(l*e-r*i),u=2*(r*n-o*e);return this.x=e+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=i+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=i*a-r*l,this.y=r*o-n*a,this.z=n*l-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bh.copy(this).projectOnVector(t),this.sub(bh)}reflect(t){return this.sub(bh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zu.prototype.isVector3=!0;var V=zu,bh=new V,Wf=new jn,ku=class ku{constructor(t,e,n,i,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,l,a,c)}set(t,e,n,i,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=i[0],g=i[3],x=i[6],_=i[1],b=i[4],w=i[7],y=i[2],S=i[5],v=i[8];return r[0]=o*m+l*_+a*y,r[3]=o*g+l*b+a*S,r[6]=o*x+l*w+a*v,r[1]=c*m+h*_+u*y,r[4]=c*g+h*b+u*S,r[7]=c*x+h*w+u*v,r[2]=d*m+f*_+p*y,r[5]=d*g+f*b+p*S,r[8]=d*x+f*w+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+i*r*c-i*o*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,d=l*a-h*r,f=c*r-o*a,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(i*c-h*n)*m,t[2]=(l*n-i*o)*m,t[3]=d*m,t[4]=(h*e-i*a)*m,t[5]=(i*r-l*e)*m,t[6]=f*m,t[7]=(n*a-c*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-i*c,i*a,-i*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(t,e)),this}rotate(t){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-t)),this}translate(t,e){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ku.prototype.isMatrix3=!0;var de=ku,Sh=new de,qf=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xf=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d1(){let s={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ge&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ge&&(i.r=Nr(i.r),i.g=Nr(i.g),i.b=Nr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ni?Co:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Eo]:{primaries:t,whitePoint:n,transfer:Co,toXYZ:qf,fromXYZ:Xf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:qf,fromXYZ:Xf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),s}var Le=d1();function hs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Nr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _r,wl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_r===void 0&&(_r=Ro("canvas")),_r.width=t.width,_r.height=t.height;let i=_r.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=_r}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hs(e[n]/255)*255):e[n]=hs(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},p1=0,zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,l=i.length;o<l;o++)i[o].isDataTexture?r.push(wh(i[o].image)):r.push(wh(i[o]))}else r=wh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function wh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?wl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var m1=0,Mh=new V,Nn=class s extends Xi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Hi,i=Hi,r=He,o=Ki,l=ei,a=qn,c=s.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=cr(),this.name="",this.source=new zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=yu;Nn.DEFAULT_ANISOTROPY=1;var Bu=class Bu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,a=t.elements,c=a[0],h=a[4],u=a[8],d=a[1],f=a[5],p=a[9],m=a[2],g=a[6],x=a[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,w=(f+1)/2,y=(x+1)/2,S=(h+d)/4,v=(u+m)/4,M=(p+g)/4;return b>w&&b>y?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=S/n,r=v/n):w>y?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=S/i,r=M/i):y<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),n=v/r,i=M/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-m)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bu.prototype.isVector4=!0;var be=Bu,Ml=class extends Xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new zr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Io=class extends Nn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends Nn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Zl=class Zl{constructor(t,e,n,i,r,o,l,a,c,h,u,d,f,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,l,a,c,h,u,d,f,p,m,g)}set(t,e,n,i,r,o,l,a,c,h,u,d,f,p,m,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=l,x[13]=a,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/br.setFromMatrixColumn(t,0).length(),r=1/br.setFromMatrixColumn(t,1).length(),o=1/br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=l*h,m=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=f+p*c,e[5]=d-m*c,e[9]=-l*a,e[2]=m-d*c,e[6]=p+f*c,e[10]=o*a}else if(t.order==="YXZ"){let d=a*h,f=a*u,p=c*h,m=c*u;e[0]=d+m*l,e[4]=p*l-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=f*l-p,e[6]=m+d*l,e[10]=o*a}else if(t.order==="ZXY"){let d=a*h,f=a*u,p=c*h,m=c*u;e[0]=d-m*l,e[4]=-o*u,e[8]=p+f*l,e[1]=f+p*l,e[5]=o*h,e[9]=m-d*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=l*h,m=l*u;e[0]=a*h,e[4]=p*c-f,e[8]=d*c+m,e[1]=a*u,e[5]=m*c+d,e[9]=f*c-p,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let d=o*a,f=o*c,p=l*a,m=l*c;e[0]=a*h,e[4]=m-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-m*u}else if(t.order==="XZY"){let d=o*a,f=o*c,p=l*a,m=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=d*u+m,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=l*h,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(g1,t,x1)}lookAt(t,e,n){let i=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Ts.crossVectors(n,ri),Ts.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Ts.crossVectors(n,ri)),Ts.normalize(),Na.crossVectors(ri,Ts),i[0]=Ts.x,i[4]=Na.x,i[8]=ri.x,i[1]=Ts.y,i[5]=Na.y,i[9]=ri.y,i[2]=Ts.z,i[6]=Na.z,i[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],g=n[10],x=n[14],_=n[3],b=n[7],w=n[11],y=n[15],S=i[0],v=i[4],M=i[8],T=i[12],A=i[1],E=i[5],R=i[9],C=i[13],I=i[2],D=i[6],U=i[10],z=i[14],Y=i[3],B=i[7],q=i[11],Q=i[15];return r[0]=o*S+l*A+a*I+c*Y,r[4]=o*v+l*E+a*D+c*B,r[8]=o*M+l*R+a*U+c*q,r[12]=o*T+l*C+a*z+c*Q,r[1]=h*S+u*A+d*I+f*Y,r[5]=h*v+u*E+d*D+f*B,r[9]=h*M+u*R+d*U+f*q,r[13]=h*T+u*C+d*z+f*Q,r[2]=p*S+m*A+g*I+x*Y,r[6]=p*v+m*E+g*D+x*B,r[10]=p*M+m*R+g*U+x*q,r[14]=p*T+m*C+g*z+x*Q,r[3]=_*S+b*A+w*I+y*Y,r[7]=_*v+b*E+w*D+y*B,r[11]=_*M+b*R+w*U+y*q,r[15]=_*T+b*C+w*z+y*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],m=t[7],g=t[11],x=t[15],_=a*f-c*d,b=l*f-c*u,w=l*d-a*u,y=o*f-c*h,S=o*d-a*h,v=o*u-l*h;return e*(m*_-g*b+x*w)-n*(p*_-g*y+x*S)+i*(p*b-m*y+x*v)-r*(p*w-m*S+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+i*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],m=t[13],g=t[14],x=t[15],_=e*l-n*o,b=e*a-i*o,w=e*c-r*o,y=n*a-i*l,S=n*c-r*l,v=i*c-r*a,M=h*m-u*p,T=h*g-d*p,A=h*x-f*p,E=u*g-d*m,R=u*x-f*m,C=d*x-f*g,I=_*C-b*R+w*E+y*A-S*T+v*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return t[0]=(l*C-a*R+c*E)*D,t[1]=(i*R-n*C-r*E)*D,t[2]=(m*v-g*S+x*y)*D,t[3]=(d*S-u*v-f*y)*D,t[4]=(a*A-o*C-c*T)*D,t[5]=(e*C-i*A+r*T)*D,t[6]=(g*w-p*v-x*b)*D,t[7]=(h*v-d*w+f*b)*D,t[8]=(o*R-l*A+c*M)*D,t[9]=(n*A-e*R-r*M)*D,t[10]=(p*S-m*w+x*_)*D,t[11]=(u*w-h*S-f*_)*D,t[12]=(l*T-o*E-a*M)*D,t[13]=(e*E-n*T+i*M)*D,t[14]=(m*b-p*y-g*_)*D,t[15]=(h*y-u*b+d*_)*D,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-i*a,c*a+i*l,0,c*l+i*a,h*l+n,h*a-i*o,0,c*a-i*l,h*a+i*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,u=l+l,d=r*c,f=r*h,p=r*u,m=o*h,g=o*u,x=l*u,_=a*c,b=a*h,w=a*u,y=n.x,S=n.y,v=n.z;return i[0]=(1-(m+x))*y,i[1]=(f+w)*y,i[2]=(p-b)*y,i[3]=0,i[4]=(f-w)*S,i[5]=(1-(d+x))*S,i[6]=(g+_)*S,i[7]=0,i[8]=(p+b)*v,i[9]=(g-_)*v,i[10]=(1-(d+m))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=br.set(i[0],i[1],i[2]).length(),l=br.set(i[4],i[5],i[6]).length(),a=br.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Ai.copy(this);let c=1/o,h=1/l,u=1/a;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=u,Ai.elements[9]*=u,Ai.elements[10]*=u,e.setFromRotationMatrix(Ai),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,i,r,o,l=yi,a=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,m;if(a)p=r/(o-r),m=o*r/(o-r);else if(l===yi)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(l===Fr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,l=yi,a=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,m;if(a)p=1/(o-r),m=o/(o-r);else if(l===yi)p=-2/(o-r),m=-(o+r)/(o-r);else if(l===Fr)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Zl.prototype.isMatrix4=!0;var fe=Zl,br=new V,Ai=new fe,g1=new V(0,0,0),x1=new V(1,1,1),Ts=new V,Na=new V,ri=new V,Yf=new fe,Zf=new jn,ai=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],l=i[8],a=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},v1=0,$f=new V,Sr=new jn,rs=new fe,Ua=new V,mo=new V,y1=new V,_1=new jn,Kf=new V(1,0,0),Jf=new V(0,1,0),jf=new V(0,0,1),Qf={type:"added"},b1={type:"removed"},wr={type:"childadded",child:null},Th={type:"childremoved",child:null},Ah=!0,Eh=!0,We=class s extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new V,e=new ai,n=new jn,i=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new de}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Ah,this.matrixWorldAutoUpdate=Eh,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(Kf,t)}rotateY(t){return this.rotateOnAxis(Jf,t)}rotateZ(t){return this.rotateOnAxis(jf,t)}translateOnAxis(t,e){return $f.copy(t).applyQuaternion(this.quaternion),this.position.add($f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kf,t)}translateY(t){return this.translateOnAxis(Jf,t)}translateZ(t){return this.translateOnAxis(jf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ua.copy(t):Ua.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(mo,Ua,this.up):rs.lookAt(Ua,mo,this.up),this.quaternion.setFromRotationMatrix(rs),i&&(rs.extractRotation(i.matrixWorld),Sr.setFromRotationMatrix(rs),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qf),wr.child=t,this.dispatchEvent(wr),wr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(b1),Th.child=t,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qf),wr.child=t,this.dispatchEvent(wr),wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,t,y1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,_1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));i.material=l}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];i.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ah}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ah=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Eh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Eh=t}};We.DEFAULT_UP=new V(0,1,0);var Hn=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},S1={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,n),x=this._getHandJoint(c,m);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(S1)))}return l!==null&&(l.visible=i!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function Ch(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Le.workingColorSpace){if(t=h1(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ch(o,r,t+1/3),this.g=Ch(o,r,t),this.b=Ch(o,r,t-1/3)}return Le.colorSpaceToWorking(this,i),this}setStyle(t,e=yn){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],l=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let n=pp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return Le.workingToColorSpace(Vn.copy(this),t),Math.round(Me(Vn.r*255,0,255))*65536+Math.round(Me(Vn.g*255,0,255))*256+Math.round(Me(Vn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(Vn.copy(this),e);let n=Vn.r,i=Vn.g,r=Vn.b,o=Math.max(n,i,r),l=Math.min(n,i,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(i-r)/u+(i<r?6:0);break;case i:a=(r-n)/u+2;break;case r:a=(n-i)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=yn){Le.workingToColorSpace(Vn.copy(this),t);let e=Vn.r,n=Vn.g,i=Vn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(Zs),Ei.s===0&&(Ei.h=Zs.h),Zs.s===0&&(Zs.h=Ei.h);let n=_h(Ei.h,Zs.h,e),i=_h(Ei.s,Zs.s,e),r=_h(Ei.l,Zs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new Xt;Xt.NAMES=pp;var _i=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ci=new V,os=new V,Rh=new V,as=new V,Mr=new V,Tr=new V,td=new V,Ih=new V,Ph=new V,Lh=new V,Dh=new be,Nh=new be,Uh=new be,Po=class s{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ci.subVectors(t,e),i.cross(Ci);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ci.subVectors(i,e),os.subVectors(n,e),Rh.subVectors(t,e);let o=Ci.dot(Ci),l=Ci.dot(os),a=Ci.dot(Rh),c=os.dot(os),h=os.dot(Rh),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*a-l*h)*d,p=(o*h-l*a)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,n,i,r,o,l,a){return this.getBarycoord(t,e,n,i,as)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,as.x),a.addScaledVector(o,as.y),a.addScaledVector(l,as.z),a)}static getInterpolatedAttribute(t,e,n,i,r,o){return Dh.setScalar(0),Nh.setScalar(0),Uh.setScalar(0),Dh.fromBufferAttribute(t,e),Nh.fromBufferAttribute(t,n),Uh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Dh,r.x),o.addScaledVector(Nh,r.y),o.addScaledVector(Uh,r.z),o}static isFrontFacing(t,e,n,i){return Ci.subVectors(n,e),os.subVectors(t,e),Ci.cross(os).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ci.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,l;Mr.subVectors(i,n),Tr.subVectors(r,n),Ih.subVectors(t,n);let a=Mr.dot(Ih),c=Tr.dot(Ih);if(a<=0&&c<=0)return e.copy(n);Ph.subVectors(t,i);let h=Mr.dot(Ph),u=Tr.dot(Ph);if(h>=0&&u<=h)return e.copy(i);let d=a*u-h*c;if(d<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(Mr,o);Lh.subVectors(t,r);let f=Mr.dot(Lh),p=Tr.dot(Lh);if(p>=0&&f<=p)return e.copy(r);let m=f*c-a*p;if(m<=0&&c>=0&&p<=0)return l=c/(c-p),e.copy(n).addScaledVector(Tr,l);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return td.subVectors(r,i),l=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(td,l);let x=1/(g+m+d);return o=m*x,l=d*x,e.copy(n).addScaledVector(Mr,o).addScaledVector(Tr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(go),Oa.subVectors(this.max,go),Ar.subVectors(t.a,go),Er.subVectors(t.b,go),Cr.subVectors(t.c,go),!Fh(w1,Ar,Er,Cr,Oa)))return!1;As.subVectors(Er,Ar),Es.subVectors(Cr,Er),$s.subVectors(Ar,Cr);let e=[0,-As.z,As.y,0,-Es.z,Es.y,0,-$s.z,$s.y,As.z,0,-As.x,Es.z,0,-Es.x,$s.z,0,-$s.x,-As.y,As.x,0,-Es.y,Es.x,0,-$s.y,$s.x,0];return Fh(e,Ar,Er,Cr,Oa)?(za.crossVectors(As,Es),e=[za.x,za.y,za.z],Fh(e,Ar,Er,Cr,Oa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ls=[new V,new V,new V,new V,new V,new V,new V,new V],Ri=new V,Fa=new li,Ar=new V,Er=new V,Cr=new V,As=new V,Es=new V,$s=new V,go=new V,Oa=new V,za=new V,Ks=new V,w1=[1,0,0,0,1,0,0,0,1];function Fh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ks.fromArray(s,r);let l=i.x*Math.abs(Ks.x)+i.y*Math.abs(Ks.y)+i.z*Math.abs(Ks.z),a=t.dot(Ks),c=e.dot(Ks),h=n.dot(Ks);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var vn=new V,ka=new gt,M1=0,ie=class extends Xi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cp,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=t!==void 0?Pu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ka.fromBufferAttribute(this,e),ka.applyMatrix3(t),this.setXY(e,ka.x,ka.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):u1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):f1(t,this.array)}};var Lo=class extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Do=class extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ht=class extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},T1=new li,xo=new V,Oh=new V,ci=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):T1.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);let e=xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(Oh)),this.expandByPoint(xo.copy(t.center).sub(Oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},A1=0,vi=new fe,zh=new We,Rr=new V,oi=new li,vo=new li,Gi=new V,Ba=new V,Ga=new V,ce=class s extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(a1(t)?Do:Lo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,n){return vi.makeTranslation(t,e,n),this.applyMatrix4(vi),this}scale(t,e,n){return vi.makeScale(t,e,n),this.applyMatrix4(vi),this}lookAt(t){return zh.lookAt(t),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ba.addVectors(this.boundingBox.min,oi.min),Ga.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Ba),this.boundingBox.expandByPoint(Ga)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];vo.setFromBufferAttribute(l),this.morphTargetsRelative?(Ba.addVectors(oi.min,vo.min),Ga.addVectors(oi.max,vo.max),oi.expandByPoint(Ba),oi.expandByPoint(Ga)):(oi.expandByPoint(vo.min),oi.expandByPoint(vo.max))}oi.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Gi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Gi));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Gi.fromBufferAttribute(l,c),a&&(Rr.fromBufferAttribute(t,c),Gi.add(Rr)),i=Math.max(i,n.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ie(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)l[T]=new V,a[T]=new V;let h=new V,u=new V,d=new V,f=new gt,p=new gt,m=new gt,g=new V,x=new V;function _(T,A,E){c[T]=c[A]=c[E]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,E),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,E),u.sub(h),d.sub(h),p.sub(f),m.sub(f);let R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(R),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(R),l[T].add(g),l[A].add(g),l[E].add(g),a[T].add(x),a[A].add(x),a[E].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,A=b.length;T<A;++T){let E=b[T],R=E.start,C=E.count;for(let I=R,D=Math.min(t.count,R+C);I<D;I+=3)_(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let w=new V,y=new V,S=new V,v=new V;function M(T){S.fromBufferAttribute(i,T),v.copy(S);let A=l[T];w.copy(A),w.sub(S.multiplyScalar(S.dot(A))).normalize(),w.lengthSq()===0&&(Math.abs(v.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(v,w).normalize()),y.crossVectors(v,A);let R=y.dot(a[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,R)}for(let T=0,A=n.count;T<A;++T)c[T]&&M(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new V,r=new V,o=new V,l=new V,a=new V,c=new V,h=new V,u=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),m=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),l.fromBufferAttribute(n,p),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.add(h),a.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gi.fromBufferAttribute(t,e),Gi.normalize(),t.setXYZ(e,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(a.length*h),f=0,p=0;for(let m=0,g=a.length;m<g;m++){l.isInterleavedBufferAttribute?f=a[m]*l.data.stride+l.offset:f=a[m]*h;for(let x=0;x<h;x++)d[p++]=c[f++]}return new ie(d,h,u)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let l in i){let a=i[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);a.push(f)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let i={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[a]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kh=new V,E1=new V,C1=new de,Ii=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=kh.subVectors(n,e).cross(E1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(kh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||C1.getNormalMatrix(t),i=this.coplanarPoint(kh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},R1=0,fs=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=$r,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hu,this.blendDst=uu,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var cs=new V,Bh=new V,Va=new V,Ha=new V,tr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,e),cs.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Bh.copy(t).add(e).multiplyScalar(.5),Va.copy(e).sub(t).normalize(),Ha.copy(this.origin).sub(Bh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Va),l=Ha.dot(this.direction),a=-Ha.dot(Va),c=Ha.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*a-l,d=o*l-a,p=r*h,u>=0)if(d>=-p)if(d<=p){let m=1/h;u*=m,d*=m,f=u*(u+o*d+2*l)+d*(o*u+d+2*a)+c}else d=r,u=Math.max(0,-(o*d+l)),f=-u*u+d*(d+2*a)+c;else d=-r,u=Math.max(0,-(o*d+l)),f=-u*u+d*(d+2*a)+c;else d<=-p?(u=Math.max(0,-(-o*r+l)),d=u>0?-r:Math.min(Math.max(-r,-a),r),f=-u*u+d*(d+2*a)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-a),r),f=d*(d+2*a)+c):(u=Math.max(0,-(o*r+l)),d=u>0?r:Math.min(Math.max(-r,-a),r),f=-u*u+d*(d+2*a)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+l)),f=-u*u+d*(d+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Bh).addScaledVector(Va,d),f}intersectSphere(t,e){if(t.radius<0)return null;cs.subVectors(t.center,this.origin);let n=cs.dot(this.direction),i=cs.dot(cs)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(l=(t.min.z-d.z)*u,a=(t.max.z-d.z)*u):(l=(t.max.z-d.z)*u,a=(t.min.z-d.z)*u),n>a||l>i)||((l>n||n!==n)&&(n=l),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,m=e.y-o.y,g=e.z-o.z,x=n.x-o.x,_=n.y-o.y,b=n.z-o.z,w=Math.abs(a),y=Math.abs(c),S=Math.abs(h),v,M,T,A,E,R,C,I,D,U,z,Y;if(w>=y&&w>=S?(T=a,R=u,D=p,Y=x,a>=0?(v=c,M=h,A=d,E=f,C=m,I=g,U=_,z=b):(v=h,M=c,A=f,E=d,C=g,I=m,U=b,z=_)):y>=S?(T=c,R=d,D=m,Y=_,c>=0?(v=h,M=a,A=f,E=u,C=g,I=p,U=b,z=x):(v=a,M=h,A=u,E=f,C=p,I=g,U=x,z=b)):(T=h,R=f,D=g,Y=b,h>=0?(v=a,M=c,A=u,E=d,C=p,I=m,U=x,z=_):(v=c,M=a,A=d,E=u,C=m,I=p,U=_,z=x)),T===0)return null;let B=v/T,q=M/T,Q=1/T,pt=A-B*R,lt=E-q*R,H=C-B*D,tt=I-q*D,nt=U-B*Y,Mt=z-q*Y,rt=nt*tt-Mt*H,St=pt*Mt-lt*nt,jt=H*lt-tt*pt;if(i){if(rt<0||St<0||jt<0)return null}else if((rt<0||St<0||jt<0)&&(rt>0||St>0||jt>0))return null;let Et=rt+St+jt;if(Et===0)return null;let Bt=Q*(rt*R+St*D+jt*Y);return(Et>0?Bt<0:Bt>0)?null:this.at(Bt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Un=class extends fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ed=new fe,Js=new tr,Wa=new ci,nd=new V,qa=new V,Xa=new V,Ya=new V,id=new V,sd=new V,rd=new V,Za=new gt,$a=new gt,Ka=new gt,Gh=new be,Ja=new be,od=new V,ja=new V,Jt=class extends We{constructor(t=new ce,e=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],l=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){Ja.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=a[c];u!==0&&(Gh.fromBufferAttribute(o[c],e),l?Ja.addScaledVector(Gh,u):Ja.addScaledVector(Gh.sub(n),u))}n.add(Ja)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(Wa.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Wa,nd)===null||Js.origin.distanceToSquared(nd)>(t.far-t.near)**2))&&(ed.copy(r).invert(),Js.copy(t.ray).applyMatrix4(ed),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let w=_,y=b;w<y;w+=3){let S=l.getX(w),v=l.getX(w+1),M=l.getX(w+2);i=Qa(this,x,t,n,c,h,u,S,v,M),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let _=l.getX(g),b=l.getX(g+1),w=l.getX(g+2);i=Qa(this,o,t,n,c,h,u,_,b,w),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(a!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let w=_,y=b;w<y;w+=3){let S=w,v=w+1,M=w+2;i=Qa(this,x,t,n,c,h,u,S,v,M),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let _=g,b=g+1,w=g+2;i=Qa(this,o,t,n,c,h,u,_,b,w),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function I1(s,t,e,n,i,r,o,l){let a;if(t.side===On?a=n.intersectTriangle(o,r,i,!0,l):a=n.intersectTriangle(i,r,o,t.side===Us,l),a===null)return null;ja.copy(l),ja.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ja);return c<e.near||c>e.far?null:{distance:c,point:ja.clone(),object:s}}function Qa(s,t,e,n,i,r,o,l,a,c){s.getVertexAttribute("position",l,qa),s.getVertexAttribute("position",a,Xa),s.getVertexAttribute("position",c,Ya);let h=I1(s,t,e,n,qa,Xa,Ya,od);if(h){let u=new V;Po.getBarycoord(od,qa,Xa,Ya,u),i&&(s.getVertexAttribute("uv",l,Za),s.getVertexAttribute("uv",a,$a),s.getVertexAttribute("uv",c,Ka),h.uv=new gt().addScaledVector(Za,u.x).addScaledVector($a,u.y).addScaledVector(Ka,u.z)),r&&(s.getVertexAttribute("uv1",l,Za),s.getVertexAttribute("uv1",a,$a),s.getVertexAttribute("uv1",c,Ka),h.uv1=new gt().addScaledVector(Za,u.x).addScaledVector($a,u.y).addScaledVector(Ka,u.z)),o&&(s.getVertexAttribute("normal",l,id),s.getVertexAttribute("normal",a,sd),s.getVertexAttribute("normal",c,rd),h.normal=new V().addScaledVector(id,u.x).addScaledVector(sd,u.y).addScaledVector(rd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:a,c,normal:new V,materialIndex:0};Po.getNormal(qa,Xa,Ya,d.normal),h.face=d,h.barycoord=u}return h}var yo=new be,ad=new be,ld=new be,cd=new be,_o=new be,tl=new V,Vh=new ci,hd=new fe,Hh=new tr,No=class extends Jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zh,this.bindMatrix=new fe,this.bindMatrixInverse=new fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,tl),this.boundingBox.expandByPoint(tl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ci),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,tl),this.boundingSphere.expandByPoint(tl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vh.copy(this.boundingSphere),Vh.applyMatrix4(i),t.ray.intersectsSphere(Vh)!==!1&&(hd.copy(i).invert(),Hh.copy(t.ray).applyMatrix4(hd),!(this.boundingBox!==null&&Hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Hh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(_o.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,_o),n.x=_o.x,n.y=_o.y,n.z=_o.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new be,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qd?this.bindMatrixInverse.copy(this.bindMatrix).invert():se("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;ad.fromBufferAttribute(i.attributes.skinIndex,t),ld.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(yo.copy(e),e.set(0,0,0,0)):(yo.set(e.x,e.y,e.z,1),e.set(0,0,0)),yo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ld.getComponent(r);if(o!==0){let l=ad.getComponent(r);cd.copy(yo).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),e.addScaledVector(cd,o)}}return e.isVector4&&(e.w=yo.w),e.applyMatrix4(this.bindMatrixInverse)}},Gr=class extends We{constructor(){super(),this.isBone=!0,this.type="Bone"}},ds=class extends Nn{constructor(t=null,e=1,n=1,i,r,o,l,a,c=hn,h=hn,u,d){super(null,o,l,a,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ud=new fe,P1=new fe,Uo=class s{constructor(t=[],e=[]){this.uuid=cr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){se("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new fe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new fe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let l=t[r]?t[r].matrixWorld:P1;ud.multiplyMatrices(l,e[r]),ud.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ds(e,t,t,ei,ti);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(se("Skeleton: No bone found with UUID:",r),o=new Gr),this.bones.push(o),this.boneInverses.push(new fe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let l=n[i];t.boneInverses.push(l.toArray())}return t}},Qe=class extends ie{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ir=new fe,fd=new fe,el=[],dd=new li,L1=new fe,bo=new Jt,So=new ci,In=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qe(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,L1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),dd.copy(t.boundingBox).applyMatrix4(Ir),this.boundingBox.union(dd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),So.copy(t.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(So)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=i[o+l]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),t.ray.intersectsSphere(So)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ir),fd.multiplyMatrices(n,Ir),bo.matrixWorld=fd,bo.raycast(t,el);for(let o=0,l=el.length;o<l;o++){let a=el[o];a.instanceId=r,a.object=this,e.push(a)}el.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(i*this.count),i,this.count,tc,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=i*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},js=new ci,D1=new gt(.5,.5),nl=new V,Rs=class{constructor(t=new Ii,e=new Ii,n=new Ii,i=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi,n=!1){let i=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],m=r[9],g=r[10],x=r[11],_=r[12],b=r[13],w=r[14],y=r[15];if(i[0].setComponents(c-o,f-h,x-p,y-_).normalize(),i[1].setComponents(c+o,f+h,x+p,y+_).normalize(),i[2].setComponents(c+l,f+u,x+m,y+b).normalize(),i[3].setComponents(c-l,f-u,x-m,y-b).normalize(),n)i[4].setComponents(a,d,g,w).normalize(),i[5].setComponents(c-a,f-d,x-g,y-w).normalize();else if(i[4].setComponents(c-a,f-d,x-g,y-w).normalize(),e===yi)i[5].setComponents(c+a,f+d,x+g,y+w).normalize();else if(e===Fr)i[5].setComponents(a,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(t){js.center.set(0,0,0);let e=D1.distanceTo(t.center);return js.radius=.7071067811865476+e,js.applyMatrix4(t.matrixWorld),this.intersectsSphere(js)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(nl.x=i.normal.x>0?t.max.x:t.min.x,nl.y=i.normal.y>0?t.max.y:t.min.y,nl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(nl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pd=new fe,Al=class s{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Rs),n[i].setFromProjectionMatrix(pd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Rs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var El=class extends fs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},md=new fe,Qh=new tr,il=new ci,sl=new V,Qn=class extends We{constructor(t=new ce,e=new El){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(i),il.radius+=r,t.ray.intersectsSphere(il)===!1)return;md.copy(i).invert(),Qh.copy(t.ray).applyMatrix4(md);let l=r/i.getMaxScaleOnAxis(),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,m=f;p<m;p++){let g=c.getX(p);sl.fromBufferAttribute(u,g),gd(sl,g,a,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,m=f;p<m;p++)sl.fromBufferAttribute(u,p),gd(sl,p,a,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function gd(s,t,e,n,i,r,o){let l=Qh.distanceSqToPoint(s);if(l<e){let a=new V;Qh.closestPointToPoint(s,a),a.applyMatrix4(n);let c=i.ray.origin.distanceTo(a);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Fo=class extends Nn{constructor(t=[],e=gs,n,i,r,o,l,a,c,h){super(t,e,n,i,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Oo=class extends Nn{constructor(t,e,n,i,r,o,l,a,c){super(t,e,n,i,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends Nn{constructor(t,e,n=fi,i,r,o,l=hn,a=hn,c,h=qi,u=1){if(h!==qi&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zo=class extends Pi{constructor(t,e=fi,n=gs,i,r,o=hn,l=hn,a,c=qi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,l,a,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ko=class extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vr=class s extends ce{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let l=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(a),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function p(m,g,x,_,b,w,y,S,v,M,T){let A=w/v,E=y/M,R=w/2,C=y/2,I=S/2,D=v+1,U=M+1,z=0,Y=0,B=new V;for(let q=0;q<U;q++){let Q=q*E-C;for(let pt=0;pt<D;pt++){let lt=pt*A-R;B[m]=lt*_,B[g]=Q*b,B[x]=I,c.push(B.x,B.y,B.z),B[m]=0,B[g]=0,B[x]=S>0?1:-1,h.push(B.x,B.y,B.z),u.push(pt/v),u.push(1-q/M),z+=1}}for(let q=0;q<M;q++)for(let Q=0;Q<v;Q++){let pt=d+Q+D*q,lt=d+Q+D*(q+1),H=d+(Q+1)+D*(q+1),tt=d+(Q+1)+D*q;a.push(pt,lt,tt),a.push(lt,H,tt),Y+=6}l.addGroup(f,Y,T),f+=Y,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Yi=class s extends ce{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,m=i+1,g=new V,x=new V;for(let _=0;_<=p;_++){let b=0,w=0,y=0,S=0;if(_<=n){let T=_/n,A=T*Math.PI/2;w=-h-t*Math.cos(A),y=t*Math.sin(A),S=-t*Math.cos(A),b=T*u}else if(_<=n+r){let T=(_-n)/r;w=-h+T*e,y=t,S=0,b=u+T*d}else{let T=(_-n-r)/n,A=T*Math.PI/2;w=h+t*Math.sin(A),y=t*Math.cos(A),S=t*Math.sin(A),b=u+d+T*u}let v=Math.max(0,Math.min(1,b/f)),M=0;_===0?M=-.5/i:_===p&&(M=.5/i);for(let T=0;T<=i;T++){let A=T/i,E=A*Math.PI*2,R=Math.sin(E),C=Math.cos(E);x.x=-y*C,x.y=w,x.z=y*R,l.push(x.x,x.y,x.z),g.set(-y*C,S,y*R),g.normalize(),a.push(g.x,g.y,g.z),c.push(A+M,v)}if(_>0){let T=(_-1)*m;for(let A=0;A<i;A++){let E=T+A,R=T+A+1,C=_*m+A,I=_*m+A+1;o.push(E,R,C),o.push(R,I,C)}}}this.setIndex(o),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Li=class s extends ce{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new V,h=new gt;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,a.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},tn=class s extends ce{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,m=[],g=n/2,x=0;_(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(f,2));function _(){let w=new V,y=new V,S=0,v=(e-t)/n;for(let M=0;M<=r;M++){let T=[],A=M/r,E=A*(e-t)+t;for(let R=0;R<=i;R++){let C=R/i,I=C*a+l,D=Math.sin(I),U=Math.cos(I);y.x=E*D,y.y=-A*n+g,y.z=E*U,u.push(y.x,y.y,y.z),w.set(D,v,U).normalize(),d.push(w.x,w.y,w.z),f.push(C,1-A),T.push(p++)}m.push(T)}for(let M=0;M<i;M++)for(let T=0;T<r;T++){let A=m[T][M],E=m[T+1][M],R=m[T+1][M+1],C=m[T][M+1];(t>0||T!==0)&&(h.push(A,E,C),S+=3),(e>0||T!==r-1)&&(h.push(E,R,C),S+=3)}c.addGroup(x,S,0),x+=S}function b(w){let y=p,S=new gt,v=new V,M=0,T=w===!0?t:e,A=w===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),p++;let E=p;for(let R=0;R<=i;R++){let I=R/i*a+l,D=Math.cos(I),U=Math.sin(I);v.x=T*U,v.y=g*A,v.z=T*D,u.push(v.x,v.y,v.z),d.push(0,A,0),S.x=D*.5+.5,S.y=U*.5*A+.5,f.push(S.x,S.y),p++}for(let R=0;R<i;R++){let C=y+R,I=E+R;w===!0?h.push(I,I+1,C):h.push(I+1,I,C),M+=3}c.addGroup(x,M,w===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ps=class s extends tn{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,i,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bo=class s extends ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];l(i),c(n),h(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function l(_){let b=new V,w=new V,y=new V;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],w),f(e[S+2],y),a(b,w,y,_)}function a(_,b,w,y){let S=y+1,v=[];for(let M=0;M<=S;M++){v[M]=[];let T=_.clone().lerp(w,M/S),A=b.clone().lerp(w,M/S),E=S-M;for(let R=0;R<=E;R++)R===0&&M===S?v[M][R]=T:v[M][R]=T.clone().lerp(A,R/E)}for(let M=0;M<S;M++)for(let T=0;T<2*(S-M)-1;T++){let A=Math.floor(T/2);T%2===0?(d(v[M][A+1]),d(v[M+1][A]),d(v[M][A])):(d(v[M][A+1]),d(v[M+1][A+1]),d(v[M+1][A]))}}function c(_){let b=new V;for(let w=0;w<r.length;w+=3)b.x=r[w+0],b.y=r[w+1],b.z=r[w+2],b.normalize().multiplyScalar(_),r[w+0]=b.x,r[w+1]=b.y,r[w+2]=b.z}function h(){let _=new V;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let w=g(_)/2/Math.PI+.5,y=x(_)/Math.PI+.5;o.push(w,1-y)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let b=o[_+0],w=o[_+2],y=o[_+4],S=Math.max(b,w,y),v=Math.min(b,w,y);S>.9&&v<.1&&(b<.2&&(o[_+0]+=1),w<.2&&(o[_+2]+=1),y<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,b){let w=_*3;b.x=t[w+0],b.y=t[w+1],b.z=t[w+2]}function p(){let _=new V,b=new V,w=new V,y=new V,S=new gt,v=new gt,M=new gt;for(let T=0,A=0;T<r.length;T+=9,A+=6){_.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),w.set(r[T+6],r[T+7],r[T+8]),S.set(o[A+0],o[A+1]),v.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),y.copy(_).add(b).add(w).divideScalar(3);let E=g(y);m(S,A+0,_,E),m(v,A+2,b,E),m(M,A+4,w,E)}}function m(_,b,w,y){y<0&&_.x===1&&(o[b]=_.x-1),w.x===0&&w.z===0&&(o[b]=y/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(i=Math.floor(l+(a-l)/2),c=n[i]-o,c<0)l=i+1;else if(c>0)a=i-1;else{a=i;break}if(i=a,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),l=this.getPoint(r),a=e||(o.isVector2?new gt:new V);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,i=[],r=[],o=[],l=new V,a=new fe;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],l),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),l.crossVectors(i[f-1],i[f]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(Me(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(a.makeRotationAxis(l,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Me(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(l.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(a.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hr=class extends hi{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new gt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=a-this.aX,f=c-this.aY;a=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Cl=class extends Hr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lu(){let s=0,t=0,e=0,n=0;function i(r,o,l,a){s=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){i(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,u){let d=(o-r)/c-(l-r)/(c+h)+(l-o)/h,f=(l-o)/h-(a-o)/(h+u)+(a-l)/u;d*=h,f*=h,i(o,l,d,f)},calc:function(r){let o=r*r,l=o*r;return s+t*r+e*o+n*l}}}var xd=new V,vd=new V,Wh=new Lu,qh=new Lu,Xh=new Lu,Wn=class extends hi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new V){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=i[(l-1)%r]:(vd.subVectors(i[0],i[1]).add(i[0]),c=vd);let u=i[l%r],d=i[(l+1)%r];if(this.closed||l+2<r?h=i[(l+2)%r]:(xd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=xd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),Wh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,m,g),qh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,m,g),Xh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,m,g)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),qh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Xh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Wh.calc(a),qh.calc(a),Xh.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new V().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,l=s*s,a=s*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*s+e}function N1(s,t){let e=1-s;return e*e*t}function U1(s,t){return 2*(1-s)*s*t}function F1(s,t){return s*s*t}function Mo(s,t,e,n){return N1(s,t)+U1(s,e)+F1(s,n)}function O1(s,t){let e=1-s;return e*e*e*t}function z1(s,t){let e=1-s;return 3*e*e*s*t}function k1(s,t){return 3*(1-s)*s*s*t}function B1(s,t){return s*s*s*t}function To(s,t,e,n,i){return O1(s,t)+z1(s,e)+k1(s,n)+B1(s,i)}var Go=class extends hi{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){let n=e,i=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(To(t,i.x,r.x,o.x,l.x),To(t,i.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rl=class extends hi{constructor(t=new V,e=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new V){let n=e,i=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(To(t,i.x,r.x,o.x,l.x),To(t,i.y,r.y,o.y,l.y),To(t,i.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends hi{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends hi{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends hi{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Mo(t,i.x,r.x,o.x),Mo(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends hi{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Mo(t,i.x,r.x,o.x),Mo(t,i.y,r.y,o.y),Mo(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),l=r-o,a=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(yd(l,a.x,c.x,h.x,u.x),yd(l,a.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new gt().fromArray(i))}return this}},Pl=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:Wn,CubicBezierCurve:Go,CubicBezierCurve3:Rl,EllipseCurve:Hr,LineCurve:Vo,LineCurve3:Il,QuadraticBezierCurve:Ho,QuadraticBezierCurve3:Wo,SplineCurve:qo}),Ll=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Pl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Xo=class extends Ll{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Vo(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ho(this.currentPoint.clone(),new gt(t,e),new gt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let l=new Go(this.currentPoint.clone(),new gt(t,e),new gt(n,i),new gt(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,l,a),this}absellipse(t,e,n,i,r,o,l,a){let c=new Hr(t,e,n,i,r,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wr=class extends Xo{constructor(t){super(t),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Xo().fromJSON(i))}return this}};function G1(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=mp(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=X1(s,t,r,e)),s.length>80*e){l=s[0],a=s[1];let h=l,u=a;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<l&&(l=f),p<a&&(a=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-l,u-a),c=c!==0?32767/c:0}return Yo(r,o,e,l,a,c,0),o}function mp(s,t,e,n,i){let r;if(i===ig(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=_d(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=_d(o/n|0,s[o],s[o+1],r);return r&&qr(r,r.next)&&($o(r),r=r.next),r}function er(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(qr(e,e.next)||cn(e.prev,e,e.next)===0)){if($o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Yo(s,t,e,n,i,r,o){if(!s)return;!o&&r&&J1(s,n,i,r);let l=s;for(;s.prev!==s.next;){let a=s.prev,c=s.next;if(r?H1(s,n,i,r):V1(s)){t.push(a.i,s.i,c.i),$o(s),s=c.next,l=c.next;continue}if(s=c,s===l){o?o===1?(s=W1(er(s),t),Yo(s,t,e,n,i,r,2)):o===2&&q1(s,t,e,n,i,r):Yo(er(s),t,e,n,i,r,1);break}}}function V1(s){let t=s.prev,e=s,n=s.next;if(cn(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(l,a,c),d=Math.max(i,r,o),f=Math.max(l,a,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&wo(i,l,r,a,o,c,p.x,p.y)&&cn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function H1(s,t,e,n){let i=s.prev,r=s,o=s.next;if(cn(i,r,o)>=0)return!1;let l=i.x,a=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(l,a,c),p=Math.min(h,u,d),m=Math.max(l,a,c),g=Math.max(h,u,d),x=tu(f,p,t,e,n),_=tu(m,g,t,e,n),b=s.prevZ,w=s.nextZ;for(;b&&b.z>=x&&w&&w.z<=_;){if(b.x>=f&&b.x<=m&&b.y>=p&&b.y<=g&&b!==i&&b!==o&&wo(l,h,a,u,c,d,b.x,b.y)&&cn(b.prev,b,b.next)>=0||(b=b.prevZ,w.x>=f&&w.x<=m&&w.y>=p&&w.y<=g&&w!==i&&w!==o&&wo(l,h,a,u,c,d,w.x,w.y)&&cn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=m&&b.y>=p&&b.y<=g&&b!==i&&b!==o&&wo(l,h,a,u,c,d,b.x,b.y)&&cn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;w&&w.z<=_;){if(w.x>=f&&w.x<=m&&w.y>=p&&w.y<=g&&w!==i&&w!==o&&wo(l,h,a,u,c,d,w.x,w.y)&&cn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function W1(s,t){let e=s;do{let n=e.prev,i=e.next.next;!qr(n,i)&&xp(n,e,e.next,i)&&Zo(n,i)&&Zo(i,n)&&(t.push(n.i,e.i,i.i),$o(e),$o(e.next),e=s=i),e=e.next}while(e!==s);return er(e)}function q1(s,t,e,n,i,r){let o=s;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&tg(o,l)){let a=vp(o,l);o=er(o,o.next),a=er(a,a.next),Yo(o,t,e,n,i,r,0),Yo(a,t,e,n,i,r,0);return}l=l.next}o=o.next}while(o!==s)}function X1(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:s.length,c=mp(s,l,a,n,!1);c===c.next&&(c.steiner=!0),i.push(Q1(c))}i.sort(Y1);for(let r=0;r<i.length;r++)e=Z1(i[r],e);return e}function Y1(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Z1(s,t){let e=$1(s,t);if(!e)return t;let n=vp(e,s);return er(n,n.next),er(e,e.next)}function $1(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(qr(s,e))return e;do{if(qr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&gp(i<c?n:r,i,a,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Zo(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&K1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==l);return o}function K1(s,t){return cn(s.prev,s,t.prev)<0&&cn(t.next,s,s.next)<0}function J1(s,t,e,n){let i=s;do i.z===0&&(i.z=tu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,j1(i)}function j1(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,l--):(i=o,o=o.nextZ,a--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function tu(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Q1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function gp(s,t,e,n,i,r,o,l){return(i-o)*(t-l)>=(s-o)*(r-l)&&(s-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(i-o)*(n-l)}function wo(s,t,e,n,i,r,o,l){return!(s===o&&t===l)&&gp(s,t,e,n,i,r,o,l)}function tg(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!eg(s,t)&&(Zo(s,t)&&Zo(t,s)&&ng(s,t)&&(cn(s.prev,s,t.prev)||cn(s,t.prev,t))||qr(s,t)&&cn(s.prev,s,s.next)>0&&cn(t.prev,t,t.next)>0)}function cn(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function qr(s,t){return s.x===t.x&&s.y===t.y}function xp(s,t,e,n){let i=ol(cn(s,t,e)),r=ol(cn(s,t,n)),o=ol(cn(e,n,s)),l=ol(cn(e,n,t));return!!(i!==r&&o!==l||i===0&&rl(s,e,t)||r===0&&rl(s,n,t)||o===0&&rl(e,s,n)||l===0&&rl(e,t,n))}function rl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ol(s){return s>0?1:s<0?-1:0}function eg(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&xp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Zo(s,t){return cn(s.prev,s,s.next)<0?cn(s,t,s.next)>=0&&cn(s,s.prev,t)>=0:cn(s,t,s.prev)<0||cn(s,s.next,t)<0}function ng(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function vp(s,t){let e=eu(s.i,s.x,s.y),n=eu(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _d(s,t,e,n){let i=eu(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function $o(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function eu(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ig(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var nu=class{static triangulate(t,e,n=2){return G1(t,e,n)}},Qs=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];bd(t),Sd(n,t);let o=t.length;e.forEach(bd);for(let a=0;a<e.length;a++)i.push(o),o+=e[a].length,Sd(n,e[a]);let l=nu.triangulate(n,i);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function bd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Sd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ko=class s extends ce{constructor(t=new Wr([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new Ht(i,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:sg,b,w=!1,y,S,v,M;if(x){b=x.getSpacedPoints(h),w=!0,d=!1;let ot=x.isCatmullRomCurve3?x.closed:!1;y=x.computeFrenetFrames(h,ot),S=new V,v=new V,M=new V}d||(g=0,f=0,p=0,m=0);let T=l.extractPoints(c),A=T.shape,E=T.holes;!Qs.isClockWise(A)&&(A=A.reverse());for(let ot=0,vt=E.length;ot<vt;ot++){let Tt=E[ot];Qs.isClockWise(Tt)&&(E[ot]=Tt.reverse())}function C(ot){let Tt=10000000000000001e-36,Gt=ot[0];for(let It=1;It<=ot.length;It++){let ve=It%ot.length,Qt=ot[ve],Ae=Qt.x-Gt.x,Ie=Qt.y-Gt.y,ze=Ae*Ae+Ie*Ie,X=Math.max(Math.abs(Qt.x),Math.abs(Qt.y),Math.abs(Gt.x),Math.abs(Gt.y)),gn=Tt*X*X;if(ze<=gn){ot.splice(ve,1),It--;continue}Gt=Qt}}C(A),E.forEach(C);let I=E.length,D=A;for(let ot=0;ot<I;ot++){let vt=E[ot];A=A.concat(vt)}function U(ot,vt,Tt){return vt||oe("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(vt,Tt)}let z=A.length;function Y(ot,vt,Tt){let Gt,It,ve,Qt=ot.x-vt.x,Ae=ot.y-vt.y,Ie=Tt.x-ot.x,ze=Tt.y-ot.y,X=Qt*Qt+Ae*Ae,gn=Qt*ze-Ae*Ie;if(Math.abs(gn)>Number.EPSILON){let Ee=Math.sqrt(X),qe=Math.sqrt(Ie*Ie+ze*ze),Ct=vt.x-Ae/Ee,dn=vt.y+Qt/Ee,re=Tt.x-ze/qe,he=Tt.y+Ie/qe,F=((re-Ct)*ze-(he-dn)*Ie)/(Qt*ze-Ae*Ie);Gt=Ct+Qt*F-ot.x,It=dn+Ae*F-ot.y;let P=Gt*Gt+It*It;if(P<=2)return new gt(Gt,It);ve=Math.sqrt(P/2)}else{let Ee=!1;Qt>Number.EPSILON?Ie>Number.EPSILON&&(Ee=!0):Qt<-Number.EPSILON?Ie<-Number.EPSILON&&(Ee=!0):Math.sign(Ae)===Math.sign(ze)&&(Ee=!0),Ee?(Gt=-Ae,It=Qt,ve=Math.sqrt(X)):(Gt=Qt,It=Ae,ve=Math.sqrt(X/2))}return new gt(Gt/ve,It/ve)}let B=[];for(let ot=0,vt=D.length,Tt=vt-1,Gt=ot+1;ot<vt;ot++,Tt++,Gt++)Tt===vt&&(Tt=0),Gt===vt&&(Gt=0),B[ot]=Y(D[ot],D[Tt],D[Gt]);let q=[],Q,pt=B.concat();for(let ot=0,vt=I;ot<vt;ot++){let Tt=E[ot];Q=[];for(let Gt=0,It=Tt.length,ve=It-1,Qt=Gt+1;Gt<It;Gt++,ve++,Qt++)ve===It&&(ve=0),Qt===It&&(Qt=0),Q[Gt]=Y(Tt[Gt],Tt[ve],Tt[Qt]);q.push(Q),pt=pt.concat(Q)}let lt;if(g===0)lt=Qs.triangulateShape(D,E);else{let ot=[],vt=[];for(let Tt=0;Tt<g;Tt++){let Gt=Tt/g,It=f*Math.cos(Gt*Math.PI/2),ve=p*Math.sin(Gt*Math.PI/2)+m;for(let Qt=0,Ae=D.length;Qt<Ae;Qt++){let Ie=U(D[Qt],B[Qt],ve);St(Ie.x,Ie.y,-It),Gt===0&&ot.push(Ie)}for(let Qt=0,Ae=I;Qt<Ae;Qt++){let Ie=E[Qt];Q=q[Qt];let ze=[];for(let X=0,gn=Ie.length;X<gn;X++){let Ee=U(Ie[X],Q[X],ve);St(Ee.x,Ee.y,-It),Gt===0&&ze.push(Ee)}Gt===0&&vt.push(ze)}}lt=Qs.triangulateShape(ot,vt)}let H=lt.length,tt=p+m;for(let ot=0;ot<z;ot++){let vt=d?U(A[ot],pt[ot],tt):A[ot];w?(v.copy(y.normals[0]).multiplyScalar(vt.x),S.copy(y.binormals[0]).multiplyScalar(vt.y),M.copy(b[0]).add(v).add(S),St(M.x,M.y,M.z)):St(vt.x,vt.y,0)}for(let ot=1;ot<=h;ot++)for(let vt=0;vt<z;vt++){let Tt=d?U(A[vt],pt[vt],tt):A[vt];w?(v.copy(y.normals[ot]).multiplyScalar(Tt.x),S.copy(y.binormals[ot]).multiplyScalar(Tt.y),M.copy(b[ot]).add(v).add(S),St(M.x,M.y,M.z)):St(Tt.x,Tt.y,u/h*ot)}for(let ot=g-1;ot>=0;ot--){let vt=ot/g,Tt=f*Math.cos(vt*Math.PI/2),Gt=p*Math.sin(vt*Math.PI/2)+m;for(let It=0,ve=D.length;It<ve;It++){let Qt=U(D[It],B[It],Gt);St(Qt.x,Qt.y,u+Tt)}for(let It=0,ve=E.length;It<ve;It++){let Qt=E[It];Q=q[It];for(let Ae=0,Ie=Qt.length;Ae<Ie;Ae++){let ze=U(Qt[Ae],Q[Ae],Gt);w?St(ze.x,ze.y+b[h-1].y,b[h-1].x+Tt):St(ze.x,ze.y,u+Tt)}}}nt(),Mt();function nt(){let ot=i.length/3;if(d){let vt=0,Tt=z*vt;for(let Gt=0;Gt<H;Gt++){let It=lt[Gt];jt(It[2]+Tt,It[1]+Tt,It[0]+Tt)}vt=h+g*2,Tt=z*vt;for(let Gt=0;Gt<H;Gt++){let It=lt[Gt];jt(It[0]+Tt,It[1]+Tt,It[2]+Tt)}}else{for(let vt=0;vt<H;vt++){let Tt=lt[vt];jt(Tt[2],Tt[1],Tt[0])}for(let vt=0;vt<H;vt++){let Tt=lt[vt];jt(Tt[0]+z*h,Tt[1]+z*h,Tt[2]+z*h)}}n.addGroup(ot,i.length/3-ot,0)}function Mt(){let ot=i.length/3,vt=0;rt(D,vt),vt+=D.length;for(let Tt=0,Gt=E.length;Tt<Gt;Tt++){let It=E[Tt];rt(It,vt),vt+=It.length}n.addGroup(ot,i.length/3-ot,1)}function rt(ot,vt){let Tt=ot.length;for(;--Tt>=0;){let Gt=Tt,It=Tt-1;It<0&&(It=ot.length-1);for(let ve=0,Qt=h+g*2;ve<Qt;ve++){let Ae=z*ve,Ie=z*(ve+1),ze=vt+Gt+Ae,X=vt+It+Ae,gn=vt+It+Ie,Ee=vt+Gt+Ie;Et(ze,X,gn,Ee)}}}function St(ot,vt,Tt){a.push(ot),a.push(vt),a.push(Tt)}function jt(ot,vt,Tt){Bt(ot),Bt(vt),Bt(Tt);let Gt=i.length/3,It=_.generateTopUV(n,i,Gt-3,Gt-2,Gt-1);Wt(It[0]),Wt(It[1]),Wt(It[2])}function Et(ot,vt,Tt,Gt){Bt(ot),Bt(vt),Bt(Gt),Bt(vt),Bt(Tt),Bt(Gt);let It=i.length/3,ve=_.generateSideWallUV(n,i,It-6,It-3,It-2,It-1);Wt(ve[0]),Wt(ve[1]),Wt(ve[3]),Wt(ve[1]),Wt(ve[2]),Wt(ve[3])}function Bt(ot){i.push(a[ot*3+0]),i.push(a[ot*3+1]),i.push(a[ot*3+2])}function Wt(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return rg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Pl[i.type]().fromJSON(i)),new s(n,t.options)}},sg={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new gt(r,o),new gt(l,a),new gt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],m=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new gt(o,1-a),new gt(c,1-u),new gt(d,1-p),new gt(m,1-x)]:[new gt(l,1-a),new gt(h,1-u),new gt(f,1-p),new gt(g,1-x)]}};function rg(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _n=class s extends Bo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},nr=class s extends ce{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Me(i,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/e,u=new V,d=new gt,f=new V,p=new V,m=new V,g=0,x=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,f.x=x*1,f.y=-g,f.z=x*0,m.copy(f),f.normalize(),a.push(f.x,f.y,f.z);break;case t.length-1:m.normalize(),a.push(m.x,m.y,m.z);break;default:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,f.x=x*1,f.y=-g,f.z=x*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),a.push(f.x,f.y,f.z),m.copy(p)}for(let _=0;_<=e;_++){let b=n+_*h*i,w=Math.sin(b),y=Math.cos(b);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*w,u.y=t[S].y,u.z=t[S].x*y,o.push(u.x,u.y,u.z),d.x=_/e,d.y=S/(t.length-1),l.push(d.x,d.y);let v=a[3*S+0]*w,M=a[3*S+1],T=a[3*S+0]*y;c.push(v,M,T)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let w=b+_*t.length,y=w,S=w+t.length,v=w+t.length+1,M=w+1;r.push(y,S,M),r.push(v,M,S)}this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("uv",new Ht(l,2)),this.setAttribute("normal",new Ht(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},ir=class s extends Bo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Fn=class s extends ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(i),c=l+1,h=a+1,u=t/l,d=e/a,f=[],p=[],m=[],g=[];for(let x=0;x<h;x++){let _=x*d-o;for(let b=0;b<c;b++){let w=b*u-r;p.push(w,-_,0),m.push(0,0,1),g.push(b/l),g.push(1-x/a)}}for(let x=0;x<a;x++)for(let _=0;_<l;_++){let b=_+c*x,w=_+c*(x+1),y=_+1+c*(x+1),S=_+1+c*x;f.push(b,w,S),f.push(w,y,S)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(m,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ms=class s extends ce{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let l=[],a=[],c=[],h=[],u=t,d=(e-t)/i,f=new V,p=new gt;for(let m=0;m<=i;m++){for(let g=0;g<=n;g++){let x=r+g/n*o;f.x=u*Math.cos(x),f.y=u*Math.sin(x),a.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let m=0;m<i;m++){let g=m*(n+1);for(let x=0;x<n;x++){let _=x+g,b=_,w=_+n+1,y=_+n+2,S=_+1;l.push(b,w,S),l.push(w,y,S)}}this.setIndex(l),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Vt=class s extends ce{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new V,d=new V,f=[],p=[],m=[],g=[];for(let x=0;x<=n;x++){let _=[],b=x/n,w=o+b*l,y=t*Math.cos(w),S=Math.sqrt(t*t-y*y),v=0;x===0&&o===0?v=.5/e:x===n&&a===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let T=M/e,A=i+T*r;u.x=-S*Math.cos(A),u.y=y,u.z=S*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),g.push(T+v,1-b),_.push(c++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<e;_++){let b=h[x][_+1],w=h[x][_],y=h[x+1][_],S=h[x+1][_+1];(x!==0||o>0)&&f.push(b,w,S),(x!==n-1||a<Math.PI)&&f.push(w,y,S)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(m,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ne=class s extends ce{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),i=Math.floor(i);let a=[],c=[],h=[],u=[],d=new V,f=new V,p=new V;for(let m=0;m<=n;m++){let g=o+m/n*l;for(let x=0;x<=i;x++){let _=x/i*r;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(x/i),u.push(m/n)}}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let x=(i+1)*m+g-1,_=(i+1)*(m-1)+g-1,b=(i+1)*(m-1)+g,w=(i+1)*m+g;a.push(x,_,w),a.push(_,b,w)}this.setIndex(a),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var sr=class s extends ce{constructor(t=new Wo(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new V,a=new V,c=new gt,h=new V,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(f,2));function m(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),_(),x()}function g(b){h=t.getPointAt(b/e,h);let w=o.normals[b],y=o.binormals[b];for(let S=0;S<=i;S++){let v=S/i*Math.PI*2,M=Math.sin(v),T=-Math.cos(v);a.x=T*w.x+M*y.x,a.y=T*w.y+M*y.y,a.z=T*w.z+M*y.z,a.normalize(),d.push(a.x,a.y,a.z),l.x=h.x+n*a.x,l.y=h.y+n*a.y,l.z=h.z+n*a.z,u.push(l.x,l.y,l.z)}}function x(){for(let b=1;b<=e;b++)for(let w=1;w<=i;w++){let y=(i+1)*(b-1)+(w-1),S=(i+1)*b+(w-1),v=(i+1)*b+w,M=(i+1)*(b-1)+w;p.push(y,S,M),p.push(S,v,M)}}function _(){for(let b=0;b<=e;b++)for(let w=0;w<=i;w++)c.x=b/e,c.y=w/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Pl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function hr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(wd(i))i.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(wd(i[0])){let r=[];for(let o=0,l=i.length;o<l;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Xn(s){let t={};for(let e=0;e<s.length;e++){let n=hr(s[e]);for(let i in n)t[i]=n[i]}return t}function wd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function og(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Du(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var yp={clone:hr,merge:Xn},ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ue=class extends fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ag,this.fragmentShader=lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=og(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(i.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new be().fromArray(i.value);break;case"m3":this.uniforms[n].value=new de().fromArray(i.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Dl=class extends ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xr=class extends fs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Nl=class extends fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ul=class extends fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function al(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Is=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let l=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fl=class extends Is{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,l=i[r],a=i[o];if(l===void 0)switch(this.getSettings_().endingStart){case Jh:r=t,l=2*e-n;break;case jh:r=i.length-2,l=e+i[r]-i[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Jh:o=t,a=2*n-e;break;case jh:o=1,a=n+i[1]-i[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),m=p*p,g=m*p,x=-d*g+2*d*m-d*p,_=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*m+.5*p,w=f*g-f*m;for(let y=0;y!==l;++y)r[y]=x*o[h+y]+_*o[c+y]+b*o[a+y]+w*o[u+y];return r}},Ol=class extends Is{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==l;++d)r[d]=o[c+d]*u+o[a+d]*h;return r}},zl=class extends Is{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},kl=class extends Is{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),m=1-p;for(let g=0;g!==l;++g)r[g]=o[c+g]*m+o[a+g]*p;return r}let d=l*2,f=t-1;for(let p=0;p!==l;++p){let m=o[c+p],g=o[a+p],x=f*d+p*2,_=u[x],b=u[x+1],w=t*d+p*2,y=h[w],S=h[w+1],v=hg(n,e,_,y,i);r[p]=_p(v,m,b,S,g)}return r}};function _p(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function cg(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function hg(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let l=_p(r,t,e,n,i)-s;if(Math.abs(l)<1e-10)break;let a=cg(r,t,e,n,i);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var ui=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),al(t.settings)&&(n.settings={inTangents:Pr(t.settings.inTangents,Array),outTangents:Pr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new kl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ao:e=this.InterpolantFactoryMethodDiscrete;break;case bl:e=this.InterpolantFactoryMethodLinear;break;case ul:e=this.InterpolantFactoryMethodSmooth;break;case $h:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return ul;case this.InterpolantFactoryMethodBezier:return $h}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;al(this.settings)&&(Md(this.settings.inTangents,t),Md(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;al(this.settings)&&(Td(this.settings.inTangents,t),Td(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){oe("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){oe("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(i!==void 0&&c1(i))for(let l=0,a=i.length;l!==a;++l){let c=i[l];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ul,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(i)a=!0;else{let u=l*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let m=e[u+p];if(m!==e[d+p]||m!==e[f+p]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,al(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Md(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Td(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=bl;var Ps=class extends ui{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Ao;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends ui{constructor(t,e,n,i){super(t,e,n,i)}};Bl.prototype.ValueTypeName="color";var Gl=class extends ui{constructor(t,e,n,i){super(t,e,n,i)}};Gl.prototype.ValueTypeName="number";var Vl=class extends Is{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(i-e),c=t*l;for(let h=c+l;c!==h;c+=4)jn.slerpFlat(r,0,o,c-l,o,c,a);return r}},Jo=class extends ui{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends ui{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Ao;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends ui{constructor(t,e,n,i){super(t,e,n,i)}};Hl.prototype.ValueTypeName="vector";var Wl=class{constructor(t,e,n){let i=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bp=new Wl,ql=class{constructor(t){this.manager=t!==void 0?t:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var jo=class extends We{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qo=class extends jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yh=new fe,Ad=new V,Ed=new V,Xl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ad),Ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ed),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,l=i?i.w/r.y:1,a=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Fr||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ll=new V,cl=new jn,Vi=new V,ta=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ll,cl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ll,cl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Vi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Cs=new V,Cd=new gt,Rd=new gt,wn=class extends ta{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sl*2*Math.atan(Math.tan(yh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,Cd,Rd),e.subVectors(Rd,Cd)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yh*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/a,e-=o.offsetY*n/c,i*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Zi=class extends ta{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,l=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},iu=class extends Xl{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new iu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ns=class extends ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Lr=-90,Dr=1,Yr=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new wn(Lr,Dr,t,e);i.layers=this.layers,this.add(i);let r=new wn(Lr,Dr,t,e);r.layers=this.layers,this.add(r);let o=new wn(Lr,Dr,t,e);o.layers=this.layers,this.add(o);let l=new wn(Lr,Dr,t,e);l.layers=this.layers,this.add(l);let a=new wn(Lr,Dr,t,e);a.layers=this.layers,this.add(a);let c=new wn(Lr,Dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Yl=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nu="\\[\\]\\.:\\/",ug=new RegExp("["+Nu+"]","g"),Uu="[^"+Nu+"]",fg="[^"+Nu.replace("\\.","")+"]",dg=/((?:WC+[\/:])*)/.source.replace("WC",Uu),pg=/(WCOD+)?/.source.replace("WCOD",fg),mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),xg=new RegExp("^"+dg+pg+mg+gg+"$"),vg=["material","materials","bones","map"],hl=["__proto__","constructor","prototype"],su=class{constructor(t,e,n){let i=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ug,"")}static parseTrackName(t){let e=xg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);vg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(hl.includes(n)||hl.includes(e.objectIndex)||hl.includes(i)||hl.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=su;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q3=new Float32Array(1);var Id=new fe,ea=class{constructor(t,e,n=0,i=1/0){this.ray=new tr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Id.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Id),this}intersectObject(t,e=!0,n=[]){return ru(t,this,n,e),n.sort(Pd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)ru(t[i],this,n,e);return n.sort(Pd),n}};function Pd(s,t){return s.distance-t.distance}function ru(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,l=r.length;o<l;o++)ru(r[o],t,e,!0)}}var Gu=class Gu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Gu.prototype.isMatrix2=!0;var ou=Gu;function Fu(s,t,e,n){let i=yg(n);switch(e){case Mu:return s*t;case tc:return s*t/i.components*i.byteLength;case ec:return s*t/i.components*i.byteLength;case Os:return s*t*2/i.components*i.byteLength;case nc:return s*t*2/i.components*i.byteLength;case aa:return s*t*3/i.components*i.byteLength;case ei:return s*t*4/i.components*i.byteLength;case ic:return s*t*4/i.components*i.byteLength;case la:case ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rc:case ac:return Math.max(s,16)*Math.max(t,8)/4;case sc:case oc:return Math.max(s,8)*Math.max(t,8)/2;case lc:case cc:case uc:case fc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case hc:case fa:case dc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case gc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case xc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case vc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case _c:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Cc:case Rc:case Ic:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Pc:case Lc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case da:case Dc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yg(s){switch(s){case qn:case bu:return{byteLength:1,components:1};case Kr:case Su:case Di:return{byteLength:2,components:1};case jl:case Ql:return{byteLength:2,components:4};case fi:case Jl:case ti:return{byteLength:4,components:1};case wu:case oa:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hp(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function bg(s){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),a.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,a),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let m=d[f],g=d[p];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,m=d.length;p<m;p++){let g=d[p];s.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}var Sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wg=`#ifdef USE_ALPHAHASH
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
#endif`,Mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cg=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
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
#endif`,Pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ug=`#ifdef USE_IRIDESCENCE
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
#endif`,Fg=`#ifdef USE_BUMPMAP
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qg=`#define PI 3.141592653589793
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
} // validated`,Xg=`vec3 transformedNormal = objectNormal;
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
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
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
}`,cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dx=`#ifdef USE_ANISOTROPY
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
#endif`,px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vx=`PhysicalMaterial material;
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
#endif`,yx=`uniform sampler2D dfgLUT;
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
}`,_x=`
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Px=`#if defined( USE_POINTS_UV )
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
#endif`,Lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ux=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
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
#endif`,zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wx=`#ifdef USE_NORMALMAP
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
#endif`,qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o2=`float getShadowMask() {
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
}`,a2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l2=`#ifdef USE_SKINNING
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
#endif`,c2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h2=`#ifdef USE_SKINNING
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
#endif`,u2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m2=`#ifdef USE_TRANSMISSION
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
#endif`,g2=`#ifdef USE_TRANSMISSION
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
#endif`,x2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S2=`uniform sampler2D t2D;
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
}`,w2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M2=`uniform float backgroundBlurriness;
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
}`,T2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E2=`#include <common>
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
}`,C2=`#if DEPTH_PACKING == 3200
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
}`,R2=`#define DISTANCE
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
}`,I2=`#define DISTANCE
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
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D2=`uniform float scale;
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
}`,N2=`uniform vec3 diffuse;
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
}`,U2=`#include <common>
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
}`,F2=`uniform vec3 diffuse;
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
}`,O2=`#define LAMBERT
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
}`,z2=`#define LAMBERT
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
}`,k2=`#define MATCAP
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
}`,B2=`#define MATCAP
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
}`,G2=`#define NORMAL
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
}`,V2=`#define NORMAL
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
}`,H2=`#define PHONG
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
}`,W2=`#define PHONG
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
}`,q2=`#define STANDARD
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
}`,X2=`#define STANDARD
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
}`,Y2=`#define TOON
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
}`,Z2=`#define TOON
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
}`,$2=`uniform float size;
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
}`,K2=`uniform vec3 diffuse;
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
}`,J2=`#include <common>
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
}`,j2=`uniform vec3 color;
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
}`,Q2=`uniform float rotation;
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
}`,tv=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:Sg,alphahash_pars_fragment:wg,alphamap_fragment:Mg,alphamap_pars_fragment:Tg,alphatest_fragment:Ag,alphatest_pars_fragment:Eg,aomap_fragment:Cg,aomap_pars_fragment:Rg,batching_pars_vertex:Ig,batching_vertex:Pg,begin_vertex:Lg,beginnormal_vertex:Dg,bsdfs:Ng,iridescence_fragment:Ug,bumpmap_pars_fragment:Fg,clipping_planes_fragment:Og,clipping_planes_pars_fragment:zg,clipping_planes_pars_vertex:kg,clipping_planes_vertex:Bg,color_fragment:Gg,color_pars_fragment:Vg,color_pars_vertex:Hg,color_vertex:Wg,common:qg,defaultnormal_vertex:Xg,displacementmap_pars_vertex:Yg,displacementmap_vertex:Zg,emissivemap_fragment:$g,emissivemap_pars_fragment:Kg,colorspace_fragment:Jg,colorspace_pars_fragment:jg,envmap_fragment:Qg,envmap_common_pars_fragment:tx,envmap_pars_fragment:ex,envmap_pars_vertex:nx,envmap_physical_pars_fragment:dx,envmap_vertex:ix,fog_vertex:sx,fog_pars_vertex:rx,fog_fragment:ox,fog_pars_fragment:ax,gradientmap_pars_fragment:lx,lightmap_pars_fragment:cx,lights_lambert_fragment:hx,lights_lambert_pars_fragment:ux,lights_pars_begin:fx,lights_toon_fragment:px,lights_toon_pars_fragment:mx,lights_phong_fragment:gx,lights_phong_pars_fragment:xx,lights_physical_fragment:vx,lights_physical_pars_fragment:yx,lights_fragment_begin:_x,lights_fragment_maps:bx,lights_fragment_end:Sx,lightprobes_pars_fragment:wx,logdepthbuf_fragment:Mx,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Ex,map_fragment:Cx,map_pars_fragment:Rx,map_particle_fragment:Ix,map_particle_pars_fragment:Px,metalnessmap_fragment:Lx,metalnessmap_pars_fragment:Dx,morphinstance_vertex:Nx,morphcolor_vertex:Ux,morphnormal_vertex:Fx,morphtarget_pars_vertex:Ox,morphtarget_vertex:zx,normal_fragment_begin:kx,normal_fragment_maps:Bx,normal_pars_fragment:Gx,normal_pars_vertex:Vx,normal_vertex:Hx,normalmap_pars_fragment:Wx,clearcoat_normal_fragment_begin:qx,clearcoat_normal_fragment_maps:Xx,clearcoat_pars_fragment:Yx,iridescence_pars_fragment:Zx,opaque_fragment:$x,packing:Kx,premultiplied_alpha_fragment:Jx,project_vertex:jx,dithering_fragment:Qx,dithering_pars_fragment:t2,roughnessmap_fragment:e2,roughnessmap_pars_fragment:n2,shadowmap_pars_fragment:i2,shadowmap_pars_vertex:s2,shadowmap_vertex:r2,shadowmask_pars_fragment:o2,skinbase_vertex:a2,skinning_pars_vertex:l2,skinning_vertex:c2,skinnormal_vertex:h2,specularmap_fragment:u2,specularmap_pars_fragment:f2,tonemapping_fragment:d2,tonemapping_pars_fragment:p2,transmission_fragment:m2,transmission_pars_fragment:g2,uv_pars_fragment:x2,uv_pars_vertex:v2,uv_vertex:y2,worldpos_vertex:_2,background_vert:b2,background_frag:S2,backgroundCube_vert:w2,backgroundCube_frag:M2,cube_vert:T2,cube_frag:A2,depth_vert:E2,depth_frag:C2,distance_vert:R2,distance_frag:I2,equirect_vert:P2,equirect_frag:L2,linedashed_vert:D2,linedashed_frag:N2,meshbasic_vert:U2,meshbasic_frag:F2,meshlambert_vert:O2,meshlambert_frag:z2,meshmatcap_vert:k2,meshmatcap_frag:B2,meshnormal_vert:G2,meshnormal_frag:V2,meshphong_vert:H2,meshphong_frag:W2,meshphysical_vert:q2,meshphysical_frag:X2,meshtoon_vert:Y2,meshtoon_frag:Z2,points_vert:$2,points_frag:K2,shadow_vert:J2,shadow_frag:j2,sprite_vert:Q2,sprite_frag:tv},xa=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Fo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vr(5,5,5),r=new ue({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:rr});r.uniforms.tEquirect.value=e;let o=new Jt(i,r),l=e.minFilter;return e.minFilter===Ki&&(e.minFilter=He),new Yr(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},zc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new Jt(new Vr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===gs||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kc(s,t,e){return new xa(s,{minFilter:Ki,generateMipmaps:t,type:Di,colorSpace:Eo,depthBuffer:e})}function Qr(s,t,e){return new ue({name:s,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:On,blending:rr,depthTest:!1,depthWrite:!1})}function Sp(s){return Qr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wp(s){return Qr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ev=256,Mp=256,nv=512,Wu=class{constructor(t){this._cubeMapGenerator=new zc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Uc(6/r),16),ev),l=Math.min(2*o,Mp),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=kc(o,!1,!1),n.texture.minFilter=He);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=iv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===gs||t.mapping===Fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Uc(i),Mp),nv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function iv(){return Qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var zt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Qi={basic:{uniforms:Xn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Xn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Xn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Xn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Xn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Xn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Xn([zt.points,zt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Xn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Xn([zt.common,zt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Xn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Xn([zt.sprite,zt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:Xn([zt.common,zt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:Xn([zt.lights,zt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Qi.physical={uniforms:Xn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Fc={r:0,b:0,g:0},sv=new fe,Wp=new de;Wp.set(-1,0,0,0,1,0,0,0,1);function rv(s,t,e,n,i,r){let o=new Xt(0),l=i===!0?0:1,a,c,h=null,u=0,d=null,f=new WeakMap,p=null;function m(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let v=S.mapping;(v===gs||v===Fs||v===ar||v===ra)&&y.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(y):S=t.get(S)}return S}function g(y){let S=y.background,v=f.get(y);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(y,v));let M=y.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==M){let T=S.image;if(!(T&&(S.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new Wu(s)),v.renderTarget=p.fromTexture(S,M,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function x(y){let S=!1,v=m(y);v===null?b(o,l):v&&v.isColor&&(b(v,1),S=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(y,S){let v=m(S);v&&v.isCubeTexture?(c===void 0&&(c=new Jt(new Vr(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:hr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wp),c.material.toneMapped=Le.getTransfer(v.colorSpace)!==Ge,(h!==v||u!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(a===void 0&&(a=new Jt(new Fn(2,2),new ue({name:"BackgroundMaterial",uniforms:hr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=v,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=Le.getTransfer(v.colorSpace)!==Ge,v.matrixAutoUpdate===!0&&v.updateMatrix(),a.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==s.toneMapping)&&(a.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),a.layers.enableAll(),y.unshift(a,a.geometry,a.material,0,0,null))}function b(y,S){y.getRGB(Fc,Du(s)),e.buffers.color.setClear(Fc.r,Fc.g,Fc.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),l=S,b(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,b(o,l)},render:x,addToRenderList:_,dispose:w}}function ov(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function l(E,R,C,I,D){let U=!1,z=u(E,I,C,R);r!==z&&(r=z,c(r.object)),U=f(E,I,C,D),U&&p(E,I,C,D),D!==null&&t.update(D,s.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,w(E,R,C,I),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function a(){return s.createVertexArray()}function c(E){return s.bindVertexArray(E)}function h(E){return s.deleteVertexArray(E)}function u(E,R,C,I){let D=I.wireframe===!0,U=n[R.id];U===void 0&&(U={},n[R.id]=U);let z=E.isInstancedMesh===!0?E.id:0,Y=U[z];Y===void 0&&(Y={},U[z]=Y);let B=Y[C.id];B===void 0&&(B={},Y[C.id]=B);let q=B[D];return q===void 0&&(q=d(a()),B[D]=q),q}function d(E){let R=[],C=[],I=[];for(let D=0;D<e;D++)R[D]=0,C[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:I,object:E,attributes:{},index:null}}function f(E,R,C,I){let D=r.attributes,U=R.attributes,z=0,Y=C.getAttributes();for(let B in Y)if(Y[B].location>=0){let Q=D[B],pt=U[B];if(pt===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(pt=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(pt=E.instanceColor)),Q===void 0||Q.attribute!==pt||pt&&Q.data!==pt.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function p(E,R,C,I){let D={},U=R.attributes,z=0,Y=C.getAttributes();for(let B in Y)if(Y[B].location>=0){let Q=U[B];Q===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor));let pt={};pt.attribute=Q,Q&&Q.data&&(pt.data=Q.data),D[B]=pt,z++}r.attributes=D,r.attributesNum=z,r.index=I}function m(){let E=r.newAttributes;for(let R=0,C=E.length;R<C;R++)E[R]=0}function g(E){x(E,0)}function x(E,R){let C=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;C[E]=1,I[E]===0&&(s.enableVertexAttribArray(E),I[E]=1),D[E]!==R&&(s.vertexAttribDivisor(E,R),D[E]=R)}function _(){let E=r.newAttributes,R=r.enabledAttributes;for(let C=0,I=R.length;C<I;C++)R[C]!==E[C]&&(s.disableVertexAttribArray(C),R[C]=0)}function b(E,R,C,I,D,U,z){z===!0?s.vertexAttribIPointer(E,R,C,D,U):s.vertexAttribPointer(E,R,C,I,D,U)}function w(E,R,C,I){m();let D=I.attributes,U=C.getAttributes(),z=R.defaultAttributeValues;for(let Y in U){let B=U[Y];if(B.location>=0){let q=D[Y];if(q===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(q=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(q=E.instanceColor)),q!==void 0){let Q=q.normalized,pt=q.itemSize,lt=t.get(q);if(lt===void 0)continue;let H=lt.buffer,tt=lt.type,nt=lt.bytesPerElement,Mt=tt===s.INT||tt===s.UNSIGNED_INT||q.gpuType===Jl;if(q.isInterleavedBufferAttribute){let rt=q.data,St=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,jt=q.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Et=0;Et<B.locationSize;Et++)x(B.location+Et,rt.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Et=0;Et<B.locationSize;Et++)g(B.location+Et);s.bindBuffer(s.ARRAY_BUFFER,H);for(let Et=0;Et<B.locationSize;Et++)b(B.location+Et,pt/B.locationSize,tt,Q,St*nt,(jt+pt/B.locationSize*Et)*nt,Mt)}else{if(q.isInstancedBufferAttribute){for(let rt=0;rt<B.locationSize;rt++)x(B.location+rt,q.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let rt=0;rt<B.locationSize;rt++)g(B.location+rt);s.bindBuffer(s.ARRAY_BUFFER,H);for(let rt=0;rt<B.locationSize;rt++)b(B.location+rt,pt/B.locationSize,tt,Q,pt*nt,pt/B.locationSize*rt*nt,Mt)}}else if(z!==void 0){let Q=z[Y];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(B.location,Q);break;case 3:s.vertexAttrib3fv(B.location,Q);break;case 4:s.vertexAttrib4fv(B.location,Q);break;default:s.vertexAttrib1fv(B.location,Q)}}}}_()}function y(){T();for(let E in n){let R=n[E];for(let C in R){let I=R[C];for(let D in I){let U=I[D];for(let z in U)h(U[z].object),delete U[z];delete I[D]}}delete n[E]}}function S(E){if(n[E.id]===void 0)return;let R=n[E.id];for(let C in R){let I=R[C];for(let D in I){let U=I[D];for(let z in U)h(U[z].object),delete U[z];delete I[D]}}delete n[E.id]}function v(E){for(let R in n){let C=n[R];for(let I in C){let D=C[I];if(D[E.id]===void 0)continue;let U=D[E.id];for(let z in U)h(U[z].object),delete U[z];delete D[E.id]}}}function M(E){for(let R in n){let C=n[R],I=E.isInstancedMesh===!0?E.id:0,D=C[I];if(D!==void 0){for(let U in D){let z=D[U];for(let Y in z)h(z[Y].object),delete z[Y];delete D[U]}delete C[I],Object.keys(C).length===0&&delete n[R]}}}function T(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:T,resetDefaultState:A,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:g,disableUnusedAttributes:_}}function av(s,t,e){let n;function i(a){n=a}function r(a,c){s.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(s.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function lv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==ei&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let M=v===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==qn&&v!==ti&&!M&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function a(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:w,maxSamples:y,samples:S}}function cv(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Ii,l=new de,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,m=u.clipIntersection,g=u.clipShadows,x=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,b=_*4,w=x.clippingState||null;a.value=w,w=h(p,d,b,f);for(let y=0;y!==b;++y)w[y]=e[y];x.clippingState=w,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let m=u!==null?u.length:0,g=null;if(m!==0){if(g=a.value,p!==!0||g===null){let x=f+m*4,_=d.matrixWorldInverse;l.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let b=0,w=f;b!==m;++b,w+=4)o.copy(u[b]).applyMatrix4(_,l),o.normal.toArray(g,w),g[w+3]=o.constant}a.value=g,a.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}var Tp=256,hv=3,uv=20,qp=256,Xp=16,fv=3,dv=new V,pv=new Xt,Bc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:l=dv}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,d=a.autoClearColor,f=a.autoClearDepth,p=a.autoClearStencil,m=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,m===null&&(t.background=a.getClearColor(pv));let g=new Yr(n,i,h);return g.position.copy(l),g.update(a,t),a.autoClear=u,a.autoClearColor=d,a.autoClearDepth=f,a.autoClearStencil=p,t.background=m,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tp,Uc(t))}_fromTexture(t,e){t.mapping===gs||t.mapping===Fs?this._setSize(t.image.length===0?Tp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=kc(t,!1,!1),n=Math.log2(t)-hv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mv(),this._integrationMaterial=gv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xp);for(let o=0;o<=n;o++){let l=s.lodToRoughness(o,n);if(o>n-fv)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(qp*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function mv(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qp}u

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
	`)}function gv(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xp}},`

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
	`)}function xv(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uv}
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
	`)}function vv(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ar||f===ra)if(t.has(d)){let p=t.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let m=new xa(p.height);return m.fromEquirectangularTexture(s,d),t.set(d,m),d.addEventListener("dispose",c),l(m.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ar||f===ra,m=f===gs||f===Fs;if(p||m){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Bc(s)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||m&&_&&a(_)?(n===null&&(n=new Bc(s)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function l(d,f){return f===ar?d.mapping=gs:f===ra&&(d.mapping=Fs),d}function a(d){let f=0,p=6;for(let m=0;m<p;m++)d[m]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function yv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Wi("WebGLRenderer: "+n+" extension not supported."),i}}}function _v(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function l(p){a(p.target)}function a(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",l),delete i[p.id],o.unregister(p);let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,m){return i[m.id]!==void 0||(m.addEventListener("dispose",l),i[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function h(p){let m=p.attributes;for(let g in m)t.update(m[g],s.ARRAY_BUFFER)}function u(p){let m=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let _=m!==null?m.count:g.count-1,b=g.count>=65535?Do:Lo,w=new b(Math.ceil(_/3)*6,1),y=w.array;if(m!==null){let v=m.array;x=m.version;for(let M=0,T=0;M<_;M+=3){let A=v[M+0],E=v[M+1],R=v[M+2];y[T++]=A,y[T++]=E,y[T++]=E,y[T++]=R,y[T++]=R,y[T++]=A}}else{x=g.version;for(let v=0,M=0;v<_;v+=3){let T=v+0,A=v+1,E=v+2;y[M++]=T,y[M++]=A,y[M++]=A,y[M++]=E,y[M++]=E,y[M++]=T}}w.version=x;let S=r.get(p);S&&t.remove(S),r.set(p,w)}function d(p){let m=r.get(p);if(m){let g=p.index;g!==null&&m.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let m=i[p].deref();m!==void 0&&a(m)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function bv(s,t,e){let n;function i(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function a(u,d){s.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let m=0;for(let g=0;g<f;g++)m+=d[g];e.update(m,n,1)}this.setMode=i,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function Sv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=l*(r/3);break;case s.LINES:e.lines+=l*(r/2);break;case s.LINE_STRIP:e.lines+=l*(r-1);break;case s.LINE_LOOP:e.lines+=l*r;break;case s.POINTS:e.points+=l*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function wv(s,t,e){let n=new WeakMap,i=new be;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let T=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,m=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),m===!0&&(b=3);let w=l.attributes.position.count*b,y=1;w>t.maxTextureSize&&(y=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let S=new Float32Array(w*y*4*u),v=new Io(S,w,y,u);v.type=ti,v.needsUpdate=!0;let M=b*4;for(let A=0;A<u;A++){let E=g[A],R=x[A],C=_[A],I=w*y*4*A;for(let D=0;D<E.count;D++){let U=D*M;f===!0&&(i.fromBufferAttribute(E,D),S[I+U+0]=i.x,S[I+U+1]=i.y,S[I+U+2]=i.z,S[I+U+3]=0),p===!0&&(i.fromBufferAttribute(R,D),S[I+U+4]=i.x,S[I+U+5]=i.y,S[I+U+6]=i.z,S[I+U+7]=0),m===!0&&(i.fromBufferAttribute(C,D),S[I+U+8]=i.x,S[I+U+9]=i.y,S[I+U+10]=i.z,S[I+U+11]=C.itemSize===4?i.w:1)}}d={count:u,texture:v,size:new gt(w,y)},n.set(l,d),l.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let m=0;m<c.length;m++)f+=c[m];let p=l.morphTargetsRelative?1:1-f;a.getUniforms().setValue(s,"morphTargetBaseInfluence",p),a.getUniforms().setValue(s,"morphTargetInfluences",c)}a.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),a.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Mv(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var Tv={[du]:"LINEAR_TONE_MAPPING",[pu]:"REINHARD_TONE_MAPPING",[mu]:"CINEON_TONE_MAPPING",[sa]:"ACES_FILMIC_TONE_MAPPING",[xu]:"AGX_TONE_MAPPING",[vu]:"NEUTRAL_TONE_MAPPING",[gu]:"CUSTOM_TONE_MAPPING"};function Av(s,t,e,n,i,r){let o=new un(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new ce;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let u=new Dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Jt(h,u),f=new Zi(-1,1,1,-1,0,1),p=null,m=null,g=!1,x,_=null,b=[],w=!1,y=performance.now();this.setSize=function(S,v){o.setSize(S,v),l!==null&&l.setSize(S,v),a!==null&&a.setSize(S,v);for(let M=0;M<b.length;M++){let T=b[M];T.setSize&&T.setSize(S,v)}},this.setEffects=function(S){b=S,w=b.length>0&&b[0].isRenderPass===!0;let v=o.width,M=o.height;b.length>0&&l===null&&(l=new un(v,M,{type:Di,depthBuffer:!1,stencilBuffer:!1}),a=new un(v,M,{type:Di,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&b.some(A=>A.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Pi(v,M),r===!0&&(c.format=Ji,c.type=lr)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let A=0;A<b.length;A++){let E=b[A];E.setSize&&E.setSize(v,M),T&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(S,v){if(g||S.toneMapping===$i&&b.length===0)return!1;if(_=v,v!==null){let M=v.width,T=v.height;(o.width!==M||o.height!==T)&&this.setSize(M,T)}return w===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=$i,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=x,g=!0;let v=performance.now(),M=(v-y)/1e3;y=v;let T=o,A=l;for(let E=0;E<b.length;E++){let R=b[E];R.enabled!==!1&&(R.render(S,A,T,M),R.needsSwap!==!1&&(T=A,A=A===l?a:l))}if(p!==S.outputColorSpace||m!==S.toneMapping){p=S.outputColorSpace,m=S.toneMapping,u.defines={},Le.getTransfer(p)===Ge&&(u.defines.SRGB_TRANSFER="");let E=Tv[m];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,S.setRenderTarget(_),S.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Yp=new Nn,Zp=new Pi(1,1),$p=new zo(1),Kp=new Io,Jp=new Tl,jp=new Fo,Ap=[],Ep=[],Cp=new Float32Array(16),Rp=new Float32Array(9),Ip=new Float32Array(4);function to(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Ap[i];if(r===void 0&&(r=new Float32Array(i),Ap[i]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,s[o].toArray(r,l)}return r}function Tn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function An(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Gc(s,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ev(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Cv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;s.uniform2fv(this.addr,t),An(e,t)}}function Rv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Tn(e,t))return;s.uniform3fv(this.addr,t),An(e,t)}}function Iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;s.uniform4fv(this.addr,t),An(e,t)}}function Pv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;Ip.set(n),s.uniformMatrix2fv(this.addr,!1,Ip),An(e,n)}}function Lv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;Rp.set(n),s.uniformMatrix3fv(this.addr,!1,Rp),An(e,n)}}function Dv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;Cp.set(n),s.uniformMatrix4fv(this.addr,!1,Cp),An(e,n)}}function Nv(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Uv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;s.uniform2iv(this.addr,t),An(e,t)}}function Fv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;s.uniform3iv(this.addr,t),An(e,t)}}function Ov(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;s.uniform4iv(this.addr,t),An(e,t)}}function zv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function kv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;s.uniform2uiv(this.addr,t),An(e,t)}}function Bv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;s.uniform3uiv(this.addr,t),An(e,t)}}function Gv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;s.uniform4uiv(this.addr,t),An(e,t)}}function Vc(s){return s.version===0&&(s.compareFunction=Cu,s.needsUpdate=!0),s}function Vv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Vc(Zp):r=Yp,e.setTexture2D(t||r,i)}function Hv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Jp,i)}function Wv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Vc($p):r=jp,e.setTextureCube(t||r,i)}function qv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Kp,i)}function Xv(s){switch(s){case 5126:return Ev;case 35664:return Cv;case 35665:return Rv;case 35666:return Iv;case 35674:return Pv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return Nv;case 35667:case 35671:return Uv;case 35668:case 35672:return Fv;case 35669:case 35673:return Ov;case 5125:return zv;case 36294:return kv;case 36295:return Bv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return qv}}function Yv(s,t){s.uniform1fv(this.addr,t)}function Zv(s,t){let e=to(t,this.size,2);s.uniform2fv(this.addr,e)}function $v(s,t){let e=to(t,this.size,3);s.uniform3fv(this.addr,e)}function Kv(s,t){let e=to(t,this.size,4);s.uniform4fv(this.addr,e)}function Jv(s,t){let e=to(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function jv(s,t){let e=to(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Qv(s,t){let e=to(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ty(s,t){s.uniform1iv(this.addr,t)}function ey(s,t){s.uniform2iv(this.addr,t)}function ny(s,t){s.uniform3iv(this.addr,t)}function iy(s,t){s.uniform4iv(this.addr,t)}function sy(s,t){s.uniform1uiv(this.addr,t)}function ry(s,t){s.uniform2uiv(this.addr,t)}function oy(s,t){s.uniform3uiv(this.addr,t)}function ay(s,t){s.uniform4uiv(this.addr,t)}function ly(s,t,e){let n=this.cache,i=t.length,r=Gc(e,i);Tn(n,r)||(s.uniform1iv(this.addr,r),An(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Vc(Zp):o=Yp;for(let l=0;l!==i;++l)e.setTexture2D(t[l]||o,r[l])}function cy(s,t,e){let n=this.cache,i=t.length,r=Gc(e,i);Tn(n,r)||(s.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Jp,r[o])}function hy(s,t,e){let n=this.cache,i=t.length,r=Gc(e,i);Tn(n,r)||(s.uniform1iv(this.addr,r),An(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Vc($p):o=jp;for(let l=0;l!==i;++l)e.setTextureCube(t[l]||o,r[l])}function uy(s,t,e){let n=this.cache,i=t.length,r=Gc(e,i);Tn(n,r)||(s.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Kp,r[o])}function fy(s){switch(s){case 5126:return Yv;case 35664:return Zv;case 35665:return $v;case 35666:return Kv;case 35674:return Jv;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return ty;case 35667:case 35671:return ey;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ry;case 36295:return oy;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}var qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xv(e.type)}},Xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fy(e.type)}},Yu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let l=i[r];l.setValue(t,e[l.id],n)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function Pp(s,t){s.seq.push(t),s.map[t.id]=t}function dy(s,t,e){let n=s.name,i=n.length;for(Vu.lastIndex=0;;){let r=Vu.exec(n),o=Vu.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===i){Pp(e,c===void 0?new qu(l,s,t):new Xu(l,s,t));break}else{let u=e.map[l];u===void 0&&(u=new Yu(l),Pp(e,u)),e=u}}}var Jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);dy(l,a,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Lp(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var py=37297,my=0;function gy(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Dp=new de;function xy(s){Le._getMatrix(Dp,Le.workingColorSpace,s);let t=`mat3( ${Dp.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(s)){case Co:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Np(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+gy(s.getShaderSource(t),l)}else return r}function vy(s,t){let e=xy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yy={[du]:"Linear",[pu]:"Reinhard",[mu]:"Cineon",[sa]:"ACESFilmic",[xu]:"AgX",[vu]:"Neutral",[gu]:"Custom"};function _y(s,t){let e=yy[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oc=new V;function by(){Le.getLuminanceCoefficients(Oc);let s=Oc.x.toFixed(4),t=Oc.y.toFixed(4),e=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function wy(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function My(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:l}}return e}function ga(s){return s!==""}function Up(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(s){return s.replace(Ty,Ay)}function Ay(s,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zu(e)}var Ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Op(s){return s.replace(Ey,Cy)}function Cy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zp(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ry={[na]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function Iy(s){return Ry[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Py={[Fs]:"ENVMAP_MODE_REFRACTION"};function Ly(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Py[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dy={[fu]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[jd]:"ENVMAP_BLENDING_ADD"};function Ny(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Dy[s.combine]||"ENVMAP_BLENDING_NONE"}function Uy(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=Iy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ly(e),u=Ny(e),d=Sy(e),f=wy(r),p=i.createProgram(),m,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ga).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ga).join(`
`),g.length>0&&(g+=`
`)):(m=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),g=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?we.tonemapping_pars_fragment:"",e.toneMapping!==$i?_y("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,vy("linearToOutputTexel",e.outputColorSpace),by(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),o=Zu(o),o=Up(o,e),o=Fp(o,e),l=Zu(l),l=Up(l,e),l=Fp(l,e),o=Op(o),l=Op(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+m+o,b=x+g+l,w=Lp(i,i.VERTEX_SHADER,_),y=Lp(i,i.FRAGMENT_SHADER,b);i.attachShader(p,w),i.attachShader(p,y),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(A){if(s.debug.checkShaderErrors){let E=i.getProgramInfoLog(p)||"",R=i.getShaderInfoLog(w)||"",C=i.getShaderInfoLog(y)||"",I=E.trim(),D=R.trim(),U=C.trim(),z=!0,Y=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,w,y);else{let B=Np(i,w,"vertex"),q=Np(i,y,"fragment");oe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+B+`
`+q)}else I!==""?se("WebGLProgram: Program Info Log:",I):(D===""||U==="")&&(Y=!1);Y&&(A.diagnostics={runnable:z,programLog:I,vertexShader:{log:D,prefix:m},fragmentShader:{log:U,prefix:g}})}i.deleteShader(w),i.deleteShader(y),v=new Jr(i,p),M=My(i,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(p,py)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=my++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=y,this}var Fy=0,$u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ku(t),e.set(t,n)),n}},Ku=class{constructor(t){this.id=Fy++,this.code=t,this.usedTimes=0}};function Oy(s){return s===Os||s===fa||s===da}function zy(s,t,e,n,i,r){let o=new kr,l=new $u,a=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return a.add(v),v===0?"uv":`uv${v}`}function p(v,M,T,A,E,R){let C=A.fog,I=E.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||D,U),Y=d[v.type],B=n.precision;v.precision!==null&&(B=n.getMaxPrecision(v.precision),B!==v.precision&&se("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));let q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=q!==void 0?q.length:0,pt=0;I.morphAttributes.position!==void 0&&(pt=1),I.morphAttributes.normal!==void 0&&(pt=2),I.morphAttributes.color!==void 0&&(pt=3);let lt,H,tt,nt;if(Y){let Ot=Qi[Y];lt=Ot.vertexShader,H=Ot.fragmentShader}else{lt=v.vertexShader,H=v.fragmentShader;let Ot=l.getVertexShaderStage(v),Se=l.getFragmentShaderStage(v);l.update(v,Ot,Se),tt=Ot.id,nt=Se.id}let Mt=s.getRenderTarget(),rt=s.state.buffers.depth.getReversed(),St=E.isInstancedMesh===!0,jt=E.isBatchedMesh===!0,Et=!!v.map,Bt=!!v.matcap,Wt=!!z,ot=Wt&&z.isPMREMTexture===!0,vt=!!v.aoMap,Tt=!!v.lightMap,Gt=!!v.bumpMap&&v.wireframe===!1,It=!!v.normalMap,ve=!!v.displacementMap,Qt=!!v.emissiveMap,Ae=!!v.metalnessMap,Ie=!!v.roughnessMap,ze=v.anisotropy>0,X=v.clearcoat>0,gn=v.diffuseRoughness>0,Ee=v.dispersion>0,qe=v.retroreflectivity>0,Ct=v.iridescence>0,dn=v.sheen>0,re=v.transmission>0,he=ze&&!!v.anisotropyMap,F=X&&!!v.clearcoatMap,P=X&&!!v.clearcoatNormalMap,$=X&&!!v.clearcoatRoughnessMap,yt=gn&&!!v.diffuseRoughnessMap,dt=Ct&&!!v.iridescenceMap,Rt=Ct&&!!v.iridescenceThicknessMap,Lt=dn&&!!v.sheenColorMap,ct=dn&&!!v.sheenRoughnessMap,ht=!!v.specularMap,Pt=!!v.specularColorMap,qt=!!v.specularIntensityMap,G=re&&!!v.transmissionMap,at=re&&!!v.thicknessMap,_t=!!v.gradientMap,At=!!v.alphaMap,Ut=v.alphaTest>0,Ft=!!v.alphaHash,ae=!!v.extensions,bt=$i;v.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(bt=s.toneMapping);let _e=ot?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Kt={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:lt,fragmentShader:H,defines:v.defines,customVertexShaderID:tt,customFragmentShaderID:nt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:jt,batchingColor:jt&&E._colorsTexture!==null,instancing:St,instancingColor:St&&E.instanceColor!==null,instancingMorph:St&&E.morphTexture!==null,outputColorSpace:Mt===null?s.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Et,matcap:Bt,envMap:Wt,envMapMode:Wt&&z.mapping,envMapPMREM:ot,envMapMaxLod:ot?_e.length-1:null,envMapSize:ot?_e[0].width:null,aoMap:vt,lightMap:Tt,bumpMap:Gt,normalMap:It,displacementMap:ve,emissiveMap:Qt,normalMapObjectSpace:It&&v.normalMapType===np,normalMapTangentSpace:It&&v.normalMapType===Nc,packedNormalMap:It&&v.normalMapType===Nc&&Oy(v.normalMap.format),metalnessMap:Ae,roughnessMap:Ie,anisotropy:ze,anisotropyMap:he,clearcoat:X,clearcoatMap:F,clearcoatNormalMap:P,clearcoatRoughnessMap:$,diffuseRoughness:gn,diffuseRoughnessMap:yt,dispersion:Ee,retroreflection:qe,iridescence:Ct,iridescenceMap:dt,iridescenceThicknessMap:Rt,sheen:dn,sheenColorMap:Lt,sheenRoughnessMap:ct,specularMap:ht,specularColorMap:Pt,specularIntensityMap:qt,transmission:re,transmissionMap:G,thicknessMap:at,gradientMap:_t,opaque:v.transparent===!1&&v.blending===$r&&v.alphaToCoverage===!1,alphaMap:At,alphaTest:Ut,alphaHash:Ft,combine:v.combine,mapUv:Et&&f(v.map.channel),aoMapUv:vt&&f(v.aoMap.channel),lightMapUv:Tt&&f(v.lightMap.channel),bumpMapUv:Gt&&f(v.bumpMap.channel),normalMapUv:It&&f(v.normalMap.channel),displacementMapUv:ve&&f(v.displacementMap.channel),emissiveMapUv:Qt&&f(v.emissiveMap.channel),metalnessMapUv:Ae&&f(v.metalnessMap.channel),roughnessMapUv:Ie&&f(v.roughnessMap.channel),anisotropyMapUv:he&&f(v.anisotropyMap.channel),clearcoatMapUv:F&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:P&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:ct&&f(v.sheenRoughnessMap.channel),specularMapUv:ht&&f(v.specularMap.channel),specularColorMapUv:Pt&&f(v.specularColorMap.channel),specularIntensityMapUv:qt&&f(v.specularIntensityMap.channel),transmissionMapUv:G&&f(v.transmissionMap.channel),thicknessMapUv:at&&f(v.thicknessMap.channel),alphaMapUv:At&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(It||ze),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!I.attributes.uv&&(Et||At),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&It===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:pt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:bt,decodeVideoTexture:Et&&v.map.isVideoTexture===!0&&Le.getTransfer(v.map.colorSpace)===Ge,decodeVideoTextureEmissive:Qt&&v.emissiveMap.isVideoTexture===!0&&Le.getTransfer(v.emissiveMap.colorSpace)===Ge,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Be,flipSided:v.side===On,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ae&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&v.extensions.multiDraw===!0||jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Kt.vertexUv1s=a.has(1),Kt.vertexUv2s=a.has(2),Kt.vertexUv3s=a.has(3),a.clear(),Kt}function m(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)M.push(T),M.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(g(M,v),x(M,v)),M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function x(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let M=d[v.type],T;if(M){let A=Qi[M];T=yp.clone(A.uniforms)}else T=v.uniforms;return T}function b(v,M){let T=h.get(M);return T!==void 0?++T.usedTimes:(T=new Uy(s,M,v,i),c.push(T),h.set(M,T)),T}function w(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function y(v){l.remove(v)}function S(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:b,releaseProgram:w,releaseShaderCache:y,programs:c,dispose:S}}function ky(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let l=s.get(o);return l===void 0&&(l={},s.set(o,l)),l}function n(o){s.delete(o)}function i(o,l,a){s.get(o)[l]=a}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function By(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function kp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Bp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,p,m,g,x){let _=s[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:m,renderOrder:d.renderOrder,z:g,group:x},s[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=o(d),_.groupOrder=m,_.renderOrder=d.renderOrder,_.z=g,_.group=x),t++,_}function a(d,f,p,m,g,x,_){_.reversedDepth===!0&&(g=-g);let b=l(d,f,p,m,g,x);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):e.push(b)}function c(d,f,p,m,g,x){let _=l(d,f,p,m,g,x);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||By),n.length>1&&n.sort(f||kp),i.length>1&&i.sort(f||kp)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:h}}function Gy(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Bp,s.set(n,[o])):i>=r.length?(o=new Bp,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Vy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Xt};break;case"SpotLight":e={position:new V,direction:new V,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new V,halfWidth:new V,halfHeight:new V};break}return s[t.id]=e,e}}}function Hy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Wy=0;function qy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Xy(s){let t=new Vy,e=Hy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,r=new fe,o=new fe;function l(c){let h=0,u=0,d=0,f=0,p=0,m=0,g=0,x=0,_=0,b=0,w=0,y=0,S=0,v=0,M=0,T=0;c.sort(qy);for(let E=0,R=c.length;E<R;E++){let C=c[E],I=C.color,D=C.intensity,U=C.distance,z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Os?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=I.r*D,u+=I.g*D,d+=I.b*D;else if(C.isSunLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,q=e.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=z;let Q=B.getViewportCount();for(let pt=0;pt<Q;pt++)n.sunShadowMatrix[m+pt]=B.getMatrix(pt),n.sunShadowCascade[m+pt]=B._cascadeData[pt];m+=Q,p++}n.sun[f]=Y,f++}else if(C.isDirectionalLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,q=e.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=C.shadow.matrix,y++}n.directional[g]=Y,g++}else if(C.isSpotLight){let Y=t.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(I).multiplyScalar(D),Y.distance=U,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,n.spot[_]=Y;let B=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,B.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[_]=B.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=z,v++}_++}else if(C.isRectAreaLight){let Y=t.get(C);Y.color.copy(I).multiplyScalar(D),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),n.rectArea[b]=Y,b++}else if(C.isPointLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){let B=C.shadow,q=e.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,n.pointShadow[x]=q,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=C.shadow.matrix,S++}n.point[x]=Y,x++}else if(C.isHemisphereLight){let Y=t.get(C);Y.skyColor.copy(C.color).multiplyScalar(D),Y.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[w]=Y,w++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==x||A.spotLength!==_||A.rectAreaLength!==b||A.hemiLength!==w||A.numSunShadows!==p||A.numDirectionalShadows!==y||A.numPointShadows!==S||A.numSpotShadows!==v||A.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=x,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,A.sunLength=f,A.directionalLength=g,A.pointLength=x,A.spotLength=_,A.rectAreaLength=b,A.hemiLength=w,A.numSunShadows=p,A.numDirectionalShadows=y,A.numPointShadows=S,A.numSpotShadows=v,A.numSpotMaps=M,n.version=Wy++)}function a(c,h){let u=0,d=0,f=0,p=0,m=0,g=0,x=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let w=c[_];if(w.isSunLight){let y=n.sun[u];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(x),u++}else if(w.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(x),d++}else if(w.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(x),p++}else if(w.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(w.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(x),f++}else if(w.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:l,setupView:a,state:n}}function Gp(s){let t=new Xy(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function l(u){n.push(u)}function a(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function Yy(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),l;return o===void 0?(l=new Gp(s),t.set(i,[l])):r>=o.length?(l=new Gp(s),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$y=`uniform sampler2D shadow_pass;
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
}`,Ky=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Jy=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Vp=new fe,ma=new V,Hu=new V;function jy(s,t,e){let n=new Rs,i=new gt,r=new gt,o=new be,l=new Nl,a=new Ul,c={},h=e.maxTextureSize,u={[Us]:On,[On]:Us,[Be]:Be},d=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Zy,fragmentShader:$y}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ce;p.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Jt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let x=this.type;this.render=function(S,v,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Nd&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);let T=s.getRenderTarget(),A=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),R=s.state;R.setBlending(rr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=x!==this.type;C&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(D=>D.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,D=S.length;I<D;I++){let U=S[I],z=U.shadow;if(z===void 0){se("WebGLShadowMap:",U,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let Y=z.getFrameExtents();i.multiply(Y),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Y.x),i.x=r.x*Y.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Y.y),i.y=r.y*Y.y,z.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=B,z.map===null||C===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Zr){if(U.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new un(i.x,i.y,{format:Os,type:Di,minFilter:He,magFilter:He,generateMipmaps:!1}),z.map.texture.name=U.name+".shadowMap",z.map.depthTexture=new Pi(i.x,i.y,ti),z.map.depthTexture.name=U.name+".shadowMapDepth",z.map.depthTexture.format=qi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=hn,z.map.depthTexture.magFilter=hn}else U.isPointLight?(z.map=new xa(i.x),z.map.depthTexture=new zo(i.x,fi)):(z.map=new un(i.x,i.y),z.map.depthTexture=new Pi(i.x,i.y,fi)),z.map.depthTexture.name=U.name+".shadowMap",z.map.depthTexture.format=qi,this.type===na?(z.map.depthTexture.compareFunction=B?Eu:pa,z.map.depthTexture.minFilter=He,z.map.depthTexture.magFilter=He):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=hn,z.map.depthTexture.magFilter=hn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();U.isPointLight!==!0&&z.updateMatrices(U,M);let Q=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let pt=0;pt<q;pt++){let lt=z.getCamera(pt);if(U.isPointLight){let H=z.camera,tt=z.matrix,nt=U.distance||H.far;nt!==H.far&&(H.far=nt,H.updateProjectionMatrix()),ma.setFromMatrixPosition(U.matrixWorld),H.position.copy(ma),Hu.copy(H.position),Hu.add(Ky[pt]),H.up.copy(Jy[pt]),H.lookAt(Hu),H.updateMatrixWorld(),tt.makeTranslation(-ma.x,-ma.y,-ma.z),Vp.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Vp,H.coordinateSystem,H.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,pt),s.clear();else{pt===0&&(s.setRenderTarget(z.map),s.clear());let H=z.getViewport(pt);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),R.viewport(o)}n=z.getFrustum(pt),w(v,M,lt,U,Q,this.type)}z.isPointLightShadow!==!0&&this.type===Zr&&_(z,M),z.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(T,A,E)};function _(S,v){let M=t.update(m);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new un(i.x,i.y,{format:Os,type:Di}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(v,null,M,d,m,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(v,null,M,f,m,null)}function b(S,v,M,T){let A=null,E=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)A=E;else if(A=M.isPointLight===!0?a:l,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=A.uuid,C=v.uuid,I=c[R];I===void 0&&(I={},c[R]=I);let D=I[C];D===void 0&&(D=A.clone(),I[C]=D,v.addEventListener("dispose",y)),A=D}if(A.visible=v.visible,A.wireframe=v.wireframe,T===Zr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=s.properties.get(A);R.light=M}return A}function w(S,v,M,T,A,E){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Zr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let I=t.update(S),D=S.material;if(Array.isArray(D)){let U=I.groups;for(let z=0,Y=U.length;z<Y;z++){let B=U[z],q=D[B.materialIndex];if(q&&q.visible){let Q=b(S,q,T,E);S.onBeforeShadow(s,S,v,M,I,Q,B),s.renderBufferDirect(M,null,I,Q,S,B),S.onAfterShadow(s,S,v,M,I,Q,B)}}}else if(D.visible){let U=b(S,D,T,E);S.onBeforeShadow(s,S,v,M,I,U,null),s.renderBufferDirect(M,null,I,U,S,null),S.onAfterShadow(s,S,v,M,I,U,null)}}let C=S.children;for(let I=0,D=C.length;I<D;I++)w(C[I],v,M,T,A,E)}function y(S){S.target.removeEventListener("dispose",y);for(let M in c){let T=c[M],A=S.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function Qy(s,t){function e(){let G=!1,at=new be,_t=null,At=new be(0,0,0,0);return{setMask:function(Ut){_t!==Ut&&!G&&(s.colorMask(Ut,Ut,Ut,Ut),_t=Ut)},setLocked:function(Ut){G=Ut},setClear:function(Ut,Ft,ae,bt,_e){_e===!0&&(Ut*=bt,Ft*=bt,ae*=bt),at.set(Ut,Ft,ae,bt),At.equals(at)===!1&&(s.clearColor(Ut,Ft,ae,bt),At.copy(at))},reset:function(){G=!1,_t=null,At.set(-1,0,0,0)}}}function n(){let G=!1,at=!1,_t=null,At=null,Ut=null;return{setReversed:function(Ft){if(at!==Ft){let ae=t.get("EXT_clip_control");Ft?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),at=Ft;let bt=Ut;Ut=null,this.setClear(bt)}},getReversed:function(){return at},setTest:function(Ft){Ft?rt(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(Ft){_t!==Ft&&!G&&(s.depthMask(Ft),_t=Ft)},setFunc:function(Ft){if(at&&(Ft=dp[Ft]),At!==Ft){switch(Ft){case dl:s.depthFunc(s.NEVER);break;case pl:s.depthFunc(s.ALWAYS);break;case ml:s.depthFunc(s.LESS);break;case Ur:s.depthFunc(s.LEQUAL);break;case gl:s.depthFunc(s.EQUAL);break;case xl:s.depthFunc(s.GEQUAL);break;case vl:s.depthFunc(s.GREATER);break;case yl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}At=Ft}},setLocked:function(Ft){G=Ft},setClear:function(Ft){Ut!==Ft&&(Ut=Ft,at&&(Ft=1-Ft),s.clearDepth(Ft))},reset:function(){G=!1,_t=null,At=null,Ut=null,at=!1}}}function i(){let G=!1,at=null,_t=null,At=null,Ut=null,Ft=null,ae=null,bt=null,_e=null;return{setTest:function(Kt){G||(Kt?rt(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(Kt){at!==Kt&&!G&&(s.stencilMask(Kt),at=Kt)},setFunc:function(Kt,Ot,Se){(_t!==Kt||At!==Ot||Ut!==Se)&&(s.stencilFunc(Kt,Ot,Se),_t=Kt,At=Ot,Ut=Se)},setOp:function(Kt,Ot,Se){(Ft!==Kt||ae!==Ot||bt!==Se)&&(s.stencilOp(Kt,Ot,Se),Ft=Kt,ae=Ot,bt=Se)},setLocked:function(Kt){G=Kt},setClear:function(Kt){_e!==Kt&&(s.clearStencil(Kt),_e=Kt)},reset:function(){G=!1,at=null,_t=null,At=null,Ut=null,Ft=null,ae=null,bt=null,_e=null}}}let r=new e,o=new n,l=new i,a={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],m=null,g=!1,x=null,_=null,b=null,w=null,y=null,S=null,v=null,M=new Xt(0,0,0),T=0,A=!1,E=null,R=null,C=null,I=null,D=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=Y>=1):B.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=Y>=2);let q=null,Q={},pt=s.getParameter(s.SCISSOR_BOX),lt=s.getParameter(s.VIEWPORT),H=new be().fromArray(pt),tt=new be().fromArray(lt);function nt(G,at,_t,At){let Ut=new Uint8Array(4),Ft=s.createTexture();s.bindTexture(G,Ft),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ae=0;ae<_t;ae++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,At,0,s.RGBA,s.UNSIGNED_BYTE,Ut):s.texImage2D(at+ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ut);return Ft}let Mt={};Mt[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),rt(s.DEPTH_TEST),o.setFunc(Ur),It(!1),ve(au),rt(s.CULL_FACE),Tt(rr);function rt(G){h[G]!==!0&&(s.enable(G),h[G]=!0)}function St(G){h[G]!==!1&&(s.disable(G),h[G]=!1)}function jt(G,at){return G===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===at&&d[s.READ_FRAMEBUFFER]===at?!1:(s.bindFramebuffer(s.FRAMEBUFFER,at),d[s.DRAW_FRAMEBUFFER]=at,d[s.READ_FRAMEBUFFER]=at,!0):d[G]===at?!1:(s.bindFramebuffer(G,at),d[G]=at,!0)}function Et(G){return G===s.FRAMEBUFFER&&(G=s.DRAW_FRAMEBUFFER),d[G]||null}function Bt(G,at){let _t=p,At=!1;if(G){_t=f.get(at),_t===void 0&&(_t=[],f.set(at,_t));let Ut=G.textures;if(_t.length!==Ut.length||_t[0]!==s.COLOR_ATTACHMENT0){for(let Ft=0,ae=Ut.length;Ft<ae;Ft++)_t[Ft]=s.COLOR_ATTACHMENT0+Ft;_t.length=Ut.length,At=!0}}else _t[0]!==s.BACK&&(_t[0]=s.BACK,At=!0);At&&s.drawBuffers(_t)}function Wt(G){return m!==G?(s.useProgram(G),m=G,!0):!1}let ot={[or]:s.FUNC_ADD,[Ud]:s.FUNC_SUBTRACT,[Fd]:s.FUNC_REVERSE_SUBTRACT};ot[Od]=s.MIN,ot[zd]=s.MAX;let vt={[kd]:s.ZERO,[ia]:s.ONE,[Bd]:s.SRC_COLOR,[hu]:s.SRC_ALPHA,[Xd]:s.SRC_ALPHA_SATURATE,[Wd]:s.DST_COLOR,[Vd]:s.DST_ALPHA,[Gd]:s.ONE_MINUS_SRC_COLOR,[uu]:s.ONE_MINUS_SRC_ALPHA,[qd]:s.ONE_MINUS_DST_COLOR,[Hd]:s.ONE_MINUS_DST_ALPHA,[Yd]:s.CONSTANT_COLOR,[Zd]:s.ONE_MINUS_CONSTANT_COLOR,[$d]:s.CONSTANT_ALPHA,[Kd]:s.ONE_MINUS_CONSTANT_ALPHA};function Tt(G,at,_t,At,Ut,Ft,ae,bt,_e,Kt){if(G===rr){g===!0&&(St(s.BLEND),g=!1);return}if(g===!1&&(rt(s.BLEND),g=!0),G!==$l){if(G!==x||Kt!==A){if((_!==or||y!==or)&&(s.blendEquation(s.FUNC_ADD),_=or,y=or),Kt)switch(G){case $r:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mn:s.blendFunc(s.ONE,s.ONE);break;case lu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case cu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:oe("WebGLState: Invalid blending: ",G);break}else switch(G){case $r:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case lu:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cu:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",G);break}b=null,w=null,S=null,v=null,M.set(0,0,0),T=0,x=G,A=Kt}return}Ut=Ut||at,Ft=Ft||_t,ae=ae||At,(at!==_||Ut!==y)&&(s.blendEquationSeparate(ot[at],ot[Ut]),_=at,y=Ut),(_t!==b||At!==w||Ft!==S||ae!==v)&&(s.blendFuncSeparate(vt[_t],vt[At],vt[Ft],vt[ae]),b=_t,w=At,S=Ft,v=ae),(bt.equals(M)===!1||_e!==T)&&(s.blendColor(bt.r,bt.g,bt.b,_e),M.copy(bt),T=_e),x=G,A=!1}function Gt(G,at){G.side===Be?St(s.CULL_FACE):rt(s.CULL_FACE);let _t=G.side===On;at&&(_t=!_t),It(_t),G.blending===$r&&G.transparent===!1?Tt(rr):Tt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let At=G.stencilWrite;l.setTest(At),At&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ae(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function It(G){E!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),E=G)}function ve(G){G!==Ld?(rt(s.CULL_FACE),G!==R&&(G===au?s.cullFace(s.BACK):G===Dd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),R=G}function Qt(G){G!==C&&(z&&s.lineWidth(G),C=G)}function Ae(G,at,_t){G?(rt(s.POLYGON_OFFSET_FILL),(I!==at||D!==_t)&&(I=at,D=_t,o.getReversed()&&(at=-at,_t=-_t),s.polygonOffset(at,_t))):St(s.POLYGON_OFFSET_FILL)}function Ie(G){G?rt(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function ze(G){G===void 0&&(G=s.TEXTURE0+U-1),q!==G&&(s.activeTexture(G),q=G)}function X(G,at,_t){_t===void 0&&(q===null?_t=s.TEXTURE0+U-1:_t=q);let At=Q[_t];At===void 0&&(At={type:void 0,texture:void 0},Q[_t]=At),(At.type!==G||At.texture!==at)&&(q!==_t&&(s.activeTexture(_t),q=_t),s.bindTexture(G,at||Mt[G]),At.type=G,At.texture=at)}function gn(){let G=Q[q];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Ee(){try{s.compressedTexImage2D(...arguments)}catch(G){oe("WebGLState:",G)}}function qe(){try{s.compressedTexImage3D(...arguments)}catch(G){oe("WebGLState:",G)}}function Ct(){try{s.texSubImage2D(...arguments)}catch(G){oe("WebGLState:",G)}}function dn(){try{s.texSubImage3D(...arguments)}catch(G){oe("WebGLState:",G)}}function re(){try{s.compressedTexSubImage2D(...arguments)}catch(G){oe("WebGLState:",G)}}function he(){try{s.compressedTexSubImage3D(...arguments)}catch(G){oe("WebGLState:",G)}}function F(){try{s.texStorage2D(...arguments)}catch(G){oe("WebGLState:",G)}}function P(){try{s.texStorage3D(...arguments)}catch(G){oe("WebGLState:",G)}}function $(){try{s.texImage2D(...arguments)}catch(G){oe("WebGLState:",G)}}function yt(){try{s.texImage3D(...arguments)}catch(G){oe("WebGLState:",G)}}function dt(G){return u[G]!==void 0?u[G]:s.getParameter(G)}function Rt(G,at){u[G]!==at&&(s.pixelStorei(G,at),u[G]=at)}function Lt(G){H.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),H.copy(G))}function ct(G){tt.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),tt.copy(G))}function ht(G,at){let _t=c.get(at);_t===void 0&&(_t=new WeakMap,c.set(at,_t));let At=_t.get(G);At===void 0&&(At=s.getUniformBlockIndex(at,G.name),s.uniformBlockBinding(at,At,At),_t.set(G,At))}function Pt(G,at,_t){let Ut=c.get(at).get(G);a[Ut]!==_t&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ut,_t),a[Ut]=_t)}function qt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,Q={},d={},a={},f=new WeakMap,p=[],m=null,g=!1,x=null,_=null,b=null,w=null,y=null,S=null,v=null,M=new Xt(0,0,0),T=0,A=!1,E=null,R=null,C=null,I=null,D=null,H.set(0,0,s.canvas.width,s.canvas.height),tt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:rt,disable:St,bindFramebuffer:jt,getBoundFramebuffer:Et,drawBuffers:Bt,useProgram:Wt,setBlending:Tt,setMaterial:Gt,setFlipSided:It,setCullFace:ve,setLineWidth:Qt,setPolygonOffset:Ae,setScissorTest:Ie,activeTexture:ze,bindTexture:X,unbindTexture:gn,compressedTexImage2D:Ee,compressedTexImage3D:qe,texImage2D:$,texImage3D:yt,pixelStorei:Rt,getParameter:dt,updateUBOMapping:ht,uniformBlockBinding:Pt,texStorage2D:F,texStorage3D:P,texSubImage2D:Ct,texSubImage3D:dn,compressedTexSubImage2D:re,compressedTexSubImage3D:he,scissor:Lt,viewport:ct,reset:qt}}function t_(s,t,e,n,i,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,m=new FinalizationRegistry(F=>p.delete(F)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,P){return g?new OffscreenCanvas(F,P):Ro("canvas")}function _(F,P,$){let yt=1,dt=he(F);if((dt.width>$||dt.height>$)&&(yt=$/Math.max(dt.width,dt.height)),yt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Rt=Math.floor(yt*dt.width),Lt=Math.floor(yt*dt.height);d===void 0&&(d=x(Rt,Lt));let ct=P?x(Rt,Lt):d;return ct.width=Rt,ct.height=Lt,ct.getContext("2d").drawImage(F,0,0,Rt,Lt),se("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Rt+"x"+Lt+")."),ct}else return"data"in F&&se("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),F;return F}function b(F){return F.type===ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function w(F){s.generateMipmap(F)}function y(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(F,P,$,yt,dt,Rt=!1){if(F!==null){if(s[F]!==void 0)return s[F];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Lt;yt&&(Lt=t.get("EXT_texture_norm16"),Lt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=P;if(P===s.RED&&($===s.FLOAT&&(ct=s.R32F),$===s.HALF_FLOAT&&(ct=s.R16F),$===s.UNSIGNED_BYTE&&(ct=s.R8),$===s.UNSIGNED_SHORT&&Lt&&(ct=Lt.R16_EXT),$===s.SHORT&&Lt&&(ct=Lt.R16_SNORM_EXT)),P===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(ct=s.R8UI),$===s.UNSIGNED_SHORT&&(ct=s.R16UI),$===s.UNSIGNED_INT&&(ct=s.R32UI),$===s.BYTE&&(ct=s.R8I),$===s.SHORT&&(ct=s.R16I),$===s.INT&&(ct=s.R32I)),P===s.RG&&($===s.FLOAT&&(ct=s.RG32F),$===s.HALF_FLOAT&&(ct=s.RG16F),$===s.UNSIGNED_BYTE&&(ct=s.RG8),$===s.UNSIGNED_SHORT&&Lt&&(ct=Lt.RG16_EXT),$===s.SHORT&&Lt&&(ct=Lt.RG16_SNORM_EXT)),P===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(ct=s.RG8UI),$===s.UNSIGNED_SHORT&&(ct=s.RG16UI),$===s.UNSIGNED_INT&&(ct=s.RG32UI),$===s.BYTE&&(ct=s.RG8I),$===s.SHORT&&(ct=s.RG16I),$===s.INT&&(ct=s.RG32I)),P===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(ct=s.RGB8UI),$===s.UNSIGNED_SHORT&&(ct=s.RGB16UI),$===s.UNSIGNED_INT&&(ct=s.RGB32UI),$===s.BYTE&&(ct=s.RGB8I),$===s.SHORT&&(ct=s.RGB16I),$===s.INT&&(ct=s.RGB32I)),P===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(ct=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(ct=s.RGBA16UI),$===s.UNSIGNED_INT&&(ct=s.RGBA32UI),$===s.BYTE&&(ct=s.RGBA8I),$===s.SHORT&&(ct=s.RGBA16I),$===s.INT&&(ct=s.RGBA32I)),P===s.RGB&&($===s.UNSIGNED_SHORT&&Lt&&(ct=Lt.RGB16_EXT),$===s.SHORT&&Lt&&(ct=Lt.RGB16_SNORM_EXT),$===s.UNSIGNED_INT_5_9_9_9_REV&&(ct=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(ct=s.R11F_G11F_B10F)),P===s.RGBA){let ht=Rt?Co:Le.getTransfer(dt);$===s.FLOAT&&(ct=s.RGBA32F),$===s.HALF_FLOAT&&(ct=s.RGBA16F),$===s.UNSIGNED_BYTE&&(ct=ht===Ge?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT&&Lt&&(ct=Lt.RGBA16_EXT),$===s.SHORT&&Lt&&(ct=Lt.RGBA16_SNORM_EXT),$===s.UNSIGNED_SHORT_4_4_4_4&&(ct=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(ct=s.RGB5_A1)}return(ct===s.R16F||ct===s.R32F||ct===s.RG16F||ct===s.RG32F||ct===s.RGBA16F||ct===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function v(F,P){let $;return F?P===null||P===fi||P===lr?$=s.DEPTH24_STENCIL8:P===ti?$=s.DEPTH32F_STENCIL8:P===Kr&&($=s.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===fi||P===lr?$=s.DEPTH_COMPONENT24:P===ti?$=s.DEPTH_COMPONENT32F:P===Kr&&($=s.DEPTH_COMPONENT16),$}function M(F,P){return b(F)===!0||F.isFramebufferTexture&&F.minFilter!==hn&&F.minFilter!==He?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function T(F){let P=new WeakRef(F);n.get(F).__ref=P,p.add(P),m.register(F,P,P)}function A(F){let P=n.get(F).__ref;P!==void 0&&(p.delete(P),m.unregister(P))}function E(F){C(F.target)}function R(F){I(F.target)}function C(F){F.removeEventListener("dispose",E),A(F),U(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function I(F){F.removeEventListener("dispose",R),A(F),Y(F)}function D(){for(let F of p){let P=F.deref();P!==void 0&&(P.isRenderTarget===!0?I(P):C(P))}p.clear(),u.clear()}function U(F){let P=n.get(F);if(P.__webglInit===void 0)return;let $=F.source,yt=f.get($);if(yt){let dt=yt[P.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&z(F),Object.keys(yt).length===0&&f.delete($)}n.remove(F)}function z(F){let P=n.get(F);s.deleteTexture(P.__webglTexture);let $=F.source,yt=f.get($);delete yt[P.__cacheKey],o.memory.textures--}function Y(F){let P=n.get(F);P.__depthDisposeCallback&&P.__depthDisposeCallback();let $=F.depthTexture;if($&&$.renderTarget===F&&C($),F.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(P.__webglFramebuffer[dt]))for(let Rt=0;Rt<P.__webglFramebuffer[dt].length;Rt++)s.deleteFramebuffer(P.__webglFramebuffer[dt][Rt]);else s.deleteFramebuffer(P.__webglFramebuffer[dt]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[dt])}else{if(Array.isArray(P.__webglFramebuffer))for(let dt=0;dt<P.__webglFramebuffer.length;dt++)s.deleteFramebuffer(P.__webglFramebuffer[dt]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let dt=0;dt<P.__webglColorRenderbuffer.length;dt++)P.__webglColorRenderbuffer[dt]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[dt]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let yt=F.textures;for(let dt=0,Rt=yt.length;dt<Rt;dt++){let Lt=n.get(yt[dt]);Lt.__webglTexture&&(s.deleteTexture(Lt.__webglTexture),o.memory.textures--),n.remove(yt[dt])}n.remove(F)}let B=0;function q(){B=0}function Q(){return B}function pt(F){B=F}function lt(){let F=B;return F>=i.maxTextures&&se("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,F}function H(F){let P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.mipmapsAutoUpdate),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function tt(F,P){let $=n.get(F);if(F.isVideoTexture&&dn(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&$.__version!==F.version){let yt=F.image;if(yt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt($,F,P);return}}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+P)}function nt(F,P){let $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){Tt($,F,P);return}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+P)}function Mt(F,P){let $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){Tt($,F,P);return}e.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+P)}function rt(F,P){let $=n.get(F);if(F.version>0&&$.__version!==F.version){Gt($,F,P);return}e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+P)}let St={[us]:s.REPEAT,[Hi]:s.CLAMP_TO_EDGE,[_l]:s.MIRRORED_REPEAT},jt={[hn]:s.NEAREST,[Kl]:s.NEAREST_MIPMAP_NEAREST,[_u]:s.NEAREST_MIPMAP_LINEAR,[He]:s.LINEAR,[tp]:s.LINEAR_MIPMAP_NEAREST,[Ki]:s.LINEAR_MIPMAP_LINEAR},Et={[sp]:s.NEVER,[Cu]:s.ALWAYS,[rp]:s.LESS,[pa]:s.LEQUAL,[op]:s.EQUAL,[Eu]:s.GEQUAL,[ap]:s.GREATER,[lp]:s.NOTEQUAL};function Bt(F,P){let $=P.magFilter,yt=P.minFilter;if(P.type===ti&&P.format!==qi&&P.format!==Ji&&t.has("OES_texture_float_linear")===!1&&(($!==hn||yt!==hn&&yt!==Kl)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=hn,yt=yt!==hn&&yt!==He&&P.mipmaps.length>0?Kl:hn),s.texParameteri(F,s.TEXTURE_WRAP_S,St[P.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,St[P.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,St[P.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,jt[$]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,jt[yt]),P.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,Et[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===hn||P.minFilter!==_u&&P.minFilter!==Ki||P.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(F,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Wt(F,P){let $=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",E),T(P));let yt=P.source,dt=f.get(yt);dt===void 0&&(dt={},f.set(yt,dt));let Rt=H(P);if(Rt!==F.__cacheKey){dt[Rt]===void 0&&(dt[Rt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),dt[Rt].usedTimes++;let Lt=dt[F.__cacheKey];Lt!==void 0&&(dt[F.__cacheKey].usedTimes--,Lt.usedTimes===0&&z(P)),F.__cacheKey=Rt,F.__webglTexture=dt[Rt].texture}return $}function ot(F,P,$){return Math.floor(Math.floor(F/$)/P)}function vt(F,P,$,yt){let Rt=F.updateRanges;if(Rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,P.width,P.height,$,yt,P.data);else{Rt.sort((qt,G)=>qt.start-G.start);let Lt=0;for(let qt=1;qt<Rt.length;qt++){let G=Rt[Lt],at=Rt[qt],_t=G.start+G.count,At=ot(at.start,P.width,4),Ut=ot(G.start,P.width,4);at.start<=_t+1&&At===Ut&&ot(at.start+at.count-1,P.width,4)===At?G.count=Math.max(G.count,at.start+at.count-G.start):(++Lt,Rt[Lt]=at)}Rt.length=Lt+1;let ct=e.getParameter(s.UNPACK_ROW_LENGTH),ht=e.getParameter(s.UNPACK_SKIP_PIXELS),Pt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,P.width);for(let qt=0,G=Rt.length;qt<G;qt++){let at=Rt[qt],_t=Math.floor(at.start/4),At=Math.ceil(at.count/4),Ut=_t%P.width,Ft=Math.floor(_t/P.width),ae=At,bt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(s.TEXTURE_2D,0,Ut,Ft,ae,bt,$,yt,P.data)}F.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,ct),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,Pt)}}function Tt(F,P,$){let yt=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(yt=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(yt=s.TEXTURE_3D);let dt=Wt(F,P),Rt=P.source;e.bindTexture(yt,F.__webglTexture,s.TEXTURE0+$);let Lt=n.get(Rt);if(Rt.version!==Lt.__version||dt===!0){if(e.activeTexture(s.TEXTURE0+$),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let bt=Le.getPrimaries(Le.workingColorSpace),_e=P.colorSpace===Ni?null:Le.getPrimaries(P.colorSpace),Kt=P.colorSpace===Ni||bt===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment);let ht=_(P.image,!1,i.maxTextureSize);ht=re(P,ht);let Pt=r.convert(P.format,P.colorSpace),qt=r.convert(P.type),G=S(P.internalFormat,Pt,qt,P.normalized,P.colorSpace,P.isVideoTexture);Bt(yt,P);let at,_t=P.mipmaps,At=P.isVideoTexture!==!0,Ut=Lt.__version===void 0||dt===!0,Ft=Rt.dataReady,ae=M(P,ht);if(P.isDepthTexture)G=v(P.format===Ji,P.type),Ut&&(At?e.texStorage2D(s.TEXTURE_2D,1,G,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,G,ht.width,ht.height,0,Pt,qt,null));else if(P.isDataTexture)if(_t.length>0){At&&Ut&&e.texStorage2D(s.TEXTURE_2D,ae,G,_t[0].width,_t[0].height);for(let bt=0,_e=_t.length;bt<_e;bt++)at=_t[bt],At?Ft&&e.texSubImage2D(s.TEXTURE_2D,bt,0,0,at.width,at.height,Pt,qt,at.data):e.texImage2D(s.TEXTURE_2D,bt,G,at.width,at.height,0,Pt,qt,at.data);P.generateMipmaps=!1}else At?(Ut&&e.texStorage2D(s.TEXTURE_2D,ae,G,ht.width,ht.height),Ft&&vt(P,ht,Pt,qt)):e.texImage2D(s.TEXTURE_2D,0,G,ht.width,ht.height,0,Pt,qt,ht.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){At&&Ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ae,G,_t[0].width,_t[0].height,ht.depth);for(let bt=0,_e=_t.length;bt<_e;bt++)if(at=_t[bt],P.format!==ei)if(Pt!==null)if(At){if(Ft)if(P.layerUpdates.size>0){let Kt=Fu(at.width,at.height,P.format,P.type);for(let Ot of P.layerUpdates){let Se=at.data.subarray(Ot*Kt/at.data.BYTES_PER_ELEMENT,(Ot+1)*Kt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,Ot,at.width,at.height,1,Pt,Se)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,0,at.width,at.height,ht.depth,Pt,at.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,bt,G,at.width,at.height,ht.depth,0,at.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Ft&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,0,at.width,at.height,ht.depth,Pt,qt,at.data):e.texImage3D(s.TEXTURE_2D_ARRAY,bt,G,at.width,at.height,ht.depth,0,Pt,qt,at.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{At&&Ut&&e.texStorage2D(s.TEXTURE_2D,ae,G,_t[0].width,_t[0].height);for(let bt=0,_e=_t.length;bt<_e;bt++)at=_t[bt],P.format!==ei?Pt!==null?At?Ft&&e.compressedTexSubImage2D(s.TEXTURE_2D,bt,0,0,at.width,at.height,Pt,at.data):e.compressedTexImage2D(s.TEXTURE_2D,bt,G,at.width,at.height,0,at.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Ft&&e.texSubImage2D(s.TEXTURE_2D,bt,0,0,at.width,at.height,Pt,qt,at.data):e.texImage2D(s.TEXTURE_2D,bt,G,at.width,at.height,0,Pt,qt,at.data)}else if(P.isDataArrayTexture)if(At){if(Ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ae,G,ht.width,ht.height,ht.depth),Ft)if(P.layerUpdates.size>0){let bt=Fu(ht.width,ht.height,P.format,P.type);for(let _e of P.layerUpdates){let Kt=ht.data.subarray(_e*bt/ht.data.BYTES_PER_ELEMENT,(_e+1)*bt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,_e,ht.width,ht.height,1,Pt,qt,Kt)}P.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Pt,qt,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,G,ht.width,ht.height,ht.depth,0,Pt,qt,ht.data);else if(P.isData3DTexture)At?(Ut&&e.texStorage3D(s.TEXTURE_3D,ae,G,ht.width,ht.height,ht.depth),Ft&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Pt,qt,ht.data)):e.texImage3D(s.TEXTURE_3D,0,G,ht.width,ht.height,ht.depth,0,Pt,qt,ht.data);else if(P.isFramebufferTexture){if(Ut)if(At)e.texStorage2D(s.TEXTURE_2D,ae,G,ht.width,ht.height);else{let bt=ht.width,_e=ht.height;for(let Kt=0;Kt<ae;Kt++)e.texImage2D(s.TEXTURE_2D,Kt,G,bt,_e,0,Pt,qt,null),bt>>=1,_e>>=1}}else if(P.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let bt=s.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==bt){bt.appendChild(ht),u.add(P),bt.onpaint=Se=>{let xn=Se.changedElements;for(let Mi of u)xn.includes(Mi.image)&&(Mi.needsUpdate=!0)},bt.requestPaint();return}let _e;try{_e=bt.getElementImageDefaultSize(ht)}catch(Se){if(Se.name!=="InvalidStateError")throw Se;bt.requestPaint();return}let Kt=Math.ceil(_e.width),Ot=Math.ceil(_e.height);if(Kt===0||Ot===0)return;(Ut||F.__width!==Kt||F.__height!==Ot)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Kt,Ot,0,s.RGBA,s.UNSIGNED_BYTE,null),F.__width=Kt,F.__height=Ot),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ht,{width:Kt,height:Ot}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(_t.length>0){if(At&&Ut){let bt=he(_t[0]);e.texStorage2D(s.TEXTURE_2D,ae,G,bt.width,bt.height)}for(let bt=0,_e=_t.length;bt<_e;bt++)at=_t[bt],At?Ft&&e.texSubImage2D(s.TEXTURE_2D,bt,0,0,Pt,qt,at):e.texImage2D(s.TEXTURE_2D,bt,G,Pt,qt,at);P.generateMipmaps=!1}else if(At){if(Ut){let bt=he(ht);e.texStorage2D(s.TEXTURE_2D,ae,G,bt.width,bt.height)}Ft&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,qt,ht)}else e.texImage2D(s.TEXTURE_2D,0,G,Pt,qt,ht);b(P)&&P.mipmapsAutoUpdate===!0&&w(yt),Lt.__version=Rt.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function Gt(F,P,$){if(P.image.length!==6)return;let yt=Wt(F,P),dt=P.source;e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+$);let Rt=n.get(dt);if(dt.version!==Rt.__version||yt===!0){e.activeTexture(s.TEXTURE0+$);let Lt=Le.getPrimaries(Le.workingColorSpace),ct=P.colorSpace===Ni?null:Le.getPrimaries(P.colorSpace),ht=P.colorSpace===Ni||Lt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Pt=P.isCompressedTexture||P.image[0].isCompressedTexture,qt=P.image[0]&&P.image[0].isDataTexture,G=[];for(let Ot=0;Ot<6;Ot++)!Pt&&!qt?G[Ot]=_(P.image[Ot],!0,i.maxCubemapSize):G[Ot]=qt?P.image[Ot].image:P.image[Ot],G[Ot]=re(P,G[Ot]);let at=G[0],_t=r.convert(P.format,P.colorSpace),At=r.convert(P.type),Ut=S(P.internalFormat,_t,At,P.normalized,P.colorSpace),Ft=P.isVideoTexture!==!0,ae=Rt.__version===void 0||yt===!0,bt=dt.dataReady,_e=M(P,at);Bt(s.TEXTURE_CUBE_MAP,P);let Kt;if(P.isDepthTexture){if(Ut=v(P.format===Ji,P.type),ae)if(Ft)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ut,at.width,at.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ut,at.width,at.height,0,_t,At,null)}else if(Pt){Ft&&ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,_e,Ut,at.width,at.height);for(let Ot=0;Ot<6;Ot++){Kt=G[Ot].mipmaps;for(let Se=0;Se<Kt.length;Se++){let xn=Kt[Se];P.format!==ei?_t!==null?Ft?bt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Se,0,0,xn.width,xn.height,_t,xn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Se,Ut,xn.width,xn.height,0,xn.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?bt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Se,0,0,xn.width,xn.height,_t,At,xn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Se,Ut,xn.width,xn.height,0,_t,At,xn.data)}}}else{if(Kt=P.mipmaps,Ft&&ae){Kt.length>0&&_e++;let Ot=he(G[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,_e,Ut,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(qt){Ft?bt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,G[Ot].width,G[Ot].height,_t,At,G[Ot].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ut,G[Ot].width,G[Ot].height,0,_t,At,G[Ot].data);for(let Se=0;Se<Kt.length;Se++){let Mi=Kt[Se].image[Ot].image;Ft?bt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Se+1,0,0,Mi.width,Mi.height,_t,At,Mi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Se+1,Ut,Mi.width,Mi.height,0,_t,At,Mi.data)}}else{Ft?bt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,_t,At,G[Ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ut,_t,At,G[Ot]);for(let Se=0;Se<Kt.length;Se++){let xn=Kt[Se];Ft?bt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Se+1,0,0,_t,At,xn.image[Ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Se+1,Ut,_t,At,xn.image[Ot])}}}b(P)&&P.mipmapsAutoUpdate===!0&&w(s.TEXTURE_CUBE_MAP),Rt.__version=dt.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function It(F,P,$,yt,dt,Rt){let Lt=r.convert($.format,$.colorSpace),ct=r.convert($.type),ht=S($.internalFormat,Lt,ct,$.normalized,$.colorSpace),Pt=n.get(P),qt=n.get($);if(qt.__renderTarget=P,!Pt.__hasExternalTextures){let G=Math.max(1,P.width>>Rt),at=Math.max(1,P.height>>Rt);dt===s.TEXTURE_3D||dt===s.TEXTURE_2D_ARRAY?e.texImage3D(dt,Rt,ht,G,at,P.depth,0,Lt,ct,null):e.texImage2D(dt,Rt,ht,G,at,0,Lt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,F),Ct(P)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,dt,qt.__webglTexture,0,qe(P)):(dt===s.TEXTURE_2D||dt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,yt,dt,qt.__webglTexture,Rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(F,P,$){if(s.bindRenderbuffer(s.RENDERBUFFER,F),P.depthBuffer){let yt=P.depthTexture,dt=yt&&yt.isDepthTexture?yt.type:null,Rt=v(P.stencilBuffer,dt),Lt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ct(P)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe(P),Rt,P.width,P.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe(P),Rt,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,Rt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Lt,s.RENDERBUFFER,F)}else{let yt=P.textures;for(let dt=0;dt<yt.length;dt++){let Rt=yt[dt],Lt=r.convert(Rt.format,Rt.colorSpace),ct=r.convert(Rt.type),ht=S(Rt.internalFormat,Lt,ct,Rt.normalized,Rt.colorSpace);Ct(P)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe(P),ht,P.width,P.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe(P),ht,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,ht,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Qt(F,P,$){let yt=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(P.depthTexture);dt.__renderTarget=P;let Rt=yt?P.depthTexture.image[0]:P.depthTexture.image;(!dt.__webglTexture||Rt.width!==P.width||Rt.height!==P.height)&&(Rt.width=P.width,Rt.height=P.height,P.depthTexture.needsUpdate=!0),yt?rt(P.depthTexture,0):tt(P.depthTexture,0);let Lt=dt.__webglTexture,ct=qe(P),ht=yt?s.TEXTURE_CUBE_MAP_POSITIVE_X+$:s.TEXTURE_2D,Pt=P.depthTexture.format===Ji?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(P.depthTexture.format===qi)Ct(P)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,ht,Lt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,ht,Lt,0);else if(P.depthTexture.format===Ji)Ct(P)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,ht,Lt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,ht,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(F){let P=n.get(F),$=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){let yt=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),yt){let dt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,yt.removeEventListener("dispose",dt)};yt.addEventListener("dispose",dt),P.__depthDisposeCallback=dt}P.__boundDepthTexture=yt}if(F.depthTexture&&!P.__autoAllocateDepthBuffer)if($)for(let yt=0;yt<6;yt++)Qt(P.__webglFramebuffer[yt],F,yt);else F.texture.mipmaps.length>0?Qt(P.__webglFramebuffer[0],F,0):Qt(P.__webglFramebuffer,F,0);else if($){P.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[yt]),P.__webglDepthbuffer[yt]===void 0)P.__webglDepthbuffer[yt]=s.createRenderbuffer(),ve(P.__webglDepthbuffer[yt],F,!1);else{let dt=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=P.__webglDepthbuffer[yt];s.bindRenderbuffer(s.RENDERBUFFER,Rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,Rt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),ve(P.__webglDepthbuffer,F,!1);else{let dt=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,Rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(F,P,$){let yt=n.get(F);P!==void 0&&It(yt.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&Ae(F)}function ze(F){let P=F.texture,$=n.get(F),yt=n.get(P);F.addEventListener("dispose",R),T(F);let dt=F.textures,Rt=F.isWebGLCubeRenderTarget===!0,Lt=dt.length>1;if(Lt||(yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture()),yt.__version=P.version,o.memory.textures++),Rt){$.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(P.mipmaps.length>0){$.__webglFramebuffer[ct]=[];for(let ht=0;ht<P.mipmaps.length;ht++)$.__webglFramebuffer[ct][ht]=s.createFramebuffer()}else $.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(P.mipmaps.length>0){$.__webglFramebuffer=[];for(let ct=0;ct<P.mipmaps.length;ct++)$.__webglFramebuffer[ct]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Lt)for(let ct=0,ht=dt.length;ct<ht;ct++){let Pt=n.get(dt[ct]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=s.createTexture(),o.memory.textures++)}if(F.samples>0&&Ct(F)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ct=0;ct<dt.length;ct++){let ht=dt[ct];$.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[ct]);let Pt=r.convert(ht.format,ht.colorSpace),qt=r.convert(ht.type),G=S(ht.internalFormat,Pt,qt,ht.normalized,ht.colorSpace,F.isXRRenderTarget===!0),at=qe(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,at,G,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,$.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),ve($.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(s.TEXTURE_CUBE_MAP,yt.__webglTexture),Bt(s.TEXTURE_CUBE_MAP,P);for(let ct=0;ct<6;ct++)if(P.mipmaps.length>0)for(let ht=0;ht<P.mipmaps.length;ht++)It($.__webglFramebuffer[ct][ht],F,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ht);else It($.__webglFramebuffer[ct],F,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);b(P)?w(s.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let ct=0,ht=dt.length;ct<ht;ct++){let Pt=dt[ct],qt=n.get(Pt),G=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(G=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(G,qt.__webglTexture),Bt(G,Pt),It($.__webglFramebuffer,F,Pt,s.COLOR_ATTACHMENT0+ct,G,0),b(Pt)&&w(G)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ct=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,yt.__webglTexture),Bt(ct,P),P.mipmaps.length>0)for(let ht=0;ht<P.mipmaps.length;ht++)It($.__webglFramebuffer[ht],F,P,s.COLOR_ATTACHMENT0,ct,ht);else It($.__webglFramebuffer,F,P,s.COLOR_ATTACHMENT0,ct,0);b(P)?w(ct):P.mipmaps.length>0&&s.texParameteri(ct,s.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Ae(F)}function X(F){let P=F.textures;for(let $=0,yt=P.length;$<yt;$++){let dt=P[$];if(b(dt)&&dt.mipmapsAutoUpdate===!0){let Rt=y(F),Lt=n.get(dt).__webglTexture;e.bindTexture(Rt,Lt),w(Rt),e.unbindTexture()}}}let gn=[];function Ee(F){if(F.samples>0){if(Ct(F)===!1){let P=F.textures,$=F.width,yt=F.height,dt=s.COLOR_BUFFER_BIT,Rt=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=n.get(F),ct=P.length>1;if(ct)for(let Pt=0;Pt<P.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Pt=0;Pt<P.length;Pt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(dt|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(dt|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let qt=n.get(P[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,$,yt,0,0,$,yt,dt,s.NEAREST),a===!0&&(gn.length=0,gn.push(s.COLOR_ATTACHMENT0+Pt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&gn.push(Rt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,gn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let Pt=0;Pt<P.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let qt=n.get(P[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&a){let P=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function qe(F){return Math.min(i.maxSamples,F.samples)}function Ct(F){let P=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function dn(F){let P=o.render.frame;h.get(F)!==P&&(h.set(F,P),F.update())}function re(F,P){let $=F.colorSpace,yt=F.format,dt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||$!==Eo&&$!==Ni&&(Le.getTransfer($)===Ge?(yt!==ei||dt!==qn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",$)),P}function he(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=pt,this.setTexture2D=tt,this.setTexture2DArray=nt,this.setTexture3D=Mt,this.setTextureCube=rt,this.rebindTextures=Ie,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=It,this.useMultisampledRTT=Ct,this.dispose=D}function e_(s,t){function e(n,i=Ni){let r,o=Le.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===jl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===oa)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===bu)return s.BYTE;if(n===Su)return s.SHORT;if(n===Kr)return s.UNSIGNED_SHORT;if(n===Jl)return s.INT;if(n===fi)return s.UNSIGNED_INT;if(n===ti)return s.FLOAT;if(n===Di)return s.HALF_FLOAT;if(n===Mu)return s.ALPHA;if(n===aa)return s.RGB;if(n===ei)return s.RGBA;if(n===qi)return s.DEPTH_COMPONENT;if(n===Ji)return s.DEPTH_STENCIL;if(n===tc)return s.RED;if(n===ec)return s.RED_INTEGER;if(n===Os)return s.RG;if(n===nc)return s.RG_INTEGER;if(n===ic)return s.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(o===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===rc||n===oc||n===ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===cc||n===hc||n===uc||n===fc||n===fa||n===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===cc)return o===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uc)return r.COMPRESSED_R11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return r.COMPRESSED_RG11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pc||n===mc||n===gc||n===xc||n===vc||n===yc||n===_c||n===bc||n===Sc||n===wc||n===Mc||n===Tc||n===Ac||n===Ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Rc||n===Ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cc)return o===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Lc||n===da||n===Dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ko(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ue({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends Xi{constructor(t,e){super();let n=this,i=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<"u",g=new Ju,x={},_=e.getContextAttributes(),b=null,w=null,y=[],S=[],v=new gt,M=null,T=null,A=new wn;A.viewport=new be;let E=new wn;E.viewport=new be;let R=[A,E],C=new Yl,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let tt=y[H];return tt===void 0&&(tt=new Br,y[H]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(H){let tt=y[H];return tt===void 0&&(tt=new Br,y[H]=tt),tt.getGripSpace()},this.getHand=function(H){let tt=y[H];return tt===void 0&&(tt=new Br,y[H]=tt),tt.getHandSpace()};function U(H){let tt=S.indexOf(H.inputSource);if(tt===-1)return;let nt=y[tt];nt!==void 0&&(nt.update(H.inputSource,H.frame,c||o),nt.dispatchEvent({type:H.type,data:H.inputSource}))}function z(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",Y);for(let H=0;H<y.length;H++){let tt=S[H];tt!==null&&(S[H]=null,y[H].disconnect(tt))}I=null,D=null,g.reset();for(let H in x)delete x[H];if(t.setRenderTarget(b),f=null,d=null,u=null,i=null,w=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),T!==null){let H=T.camera;H.fov=T.fov,H.zoom=T.zoom,H.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){l=H,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",z),i.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,Mt=null,rt=null;_.depth&&(rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=_.stencil?Ji:qi,Mt=_.stencil?lr:fi);let St={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(St),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new un(d.textureWidth,d.textureHeight,{format:ei,type:qn,depthTexture:new Pi(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let nt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new un(f.framebufferWidth,f.framebufferHeight,{format:ei,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await i.requestReferenceSpace(l),lt.setContext(i),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(H){for(let tt=0;tt<H.removed.length;tt++){let nt=H.removed[tt],Mt=S.indexOf(nt);Mt>=0&&(S[Mt]=null,y[Mt].disconnect(nt))}for(let tt=0;tt<H.added.length;tt++){let nt=H.added[tt],Mt=S.indexOf(nt);if(Mt===-1){for(let St=0;St<y.length;St++)if(St>=S.length){S.push(nt),Mt=St;break}else if(S[St]===null){S[St]=nt,Mt=St;break}if(Mt===-1)break}let rt=y[Mt];rt&&rt.connect(nt)}}function B(H,tt){tt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(tt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let tt=H.near,nt=H.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(nt=g.depthFar)),C.near=E.near=A.near=tt,C.far=E.far=A.far=nt,(I!==C.near||D!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,D=C.far),C.layers.mask=H.layers.mask|6,A.layers.mask=C.layers.mask&-5,E.layers.mask=C.layers.mask&-3;let Mt=H.parent,rt=C.cameras;B(C,Mt);for(let St=0;St<rt.length;St++)B(rt[St],Mt);C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),T===null&&H.isPerspectiveCamera&&(T={camera:H,fov:H.fov,zoom:H.zoom}),q(H,C,Mt)};function q(H,tt,nt){nt===null?H.matrix.copy(tt.matrixWorld):(H.matrix.copy(nt.matrixWorld),H.matrix.invert(),H.matrix.multiply(tt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(tt.projectionMatrix),H.projectionMatrixInverse.copy(tt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Sl*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return a},this.setFoveation=function(H){a=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(H){return x[H]};let Q=null;function pt(H,tt){if(h=tt.getViewerPose(c||o),p=tt,h!==null){let nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Mt=!1;nt.length!==C.cameras.length&&(C.cameras.length=0,Mt=!0);for(let Et=0;Et<nt.length;Et++){let Bt=nt[Et],Wt=null;if(f!==null)Wt=f.getViewport(Bt);else{let vt=u.getViewSubImage(d,Bt);Wt=vt.viewport,Et===0&&(t.setRenderTargetTextures(w,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(w))}let ot=R[Et];ot===void 0&&(ot=new wn,ot.layers.enable(Et),ot.viewport=new be,R[Et]=ot),ot.matrix.fromArray(Bt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Bt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),Et===0&&(C.matrix.copy(ot.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Mt===!0&&C.cameras.push(ot)}let rt=i.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let Et=u.getDepthInformation(nt[0]);Et&&Et.isValid&&Et.texture&&g.init(Et,i.renderState)}if(rt&&rt.includes("camera-access")&&m){t.state.unbindTexture(),u=n.getBinding();for(let Et=0;Et<nt.length;Et++){let Bt=nt[Et].camera;if(Bt){let Wt=x[Bt];Wt||(Wt=new ko,x[Bt]=Wt);let ot=u.getCameraImage(Bt);Wt.sourceTexture=ot}}}}for(let nt=0;nt<y.length;nt++){let Mt=S[nt],rt=y[nt];Mt!==null&&rt!==void 0&&rt.update(Mt,tt,c||o)}Q&&Q(H,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),p=null}let lt=new Hp;lt.setAnimationLoop(pt),this.setAnimationLoop=function(H){Q=H},this.dispose=function(){}}},s_=new fe,Qp=new de;Qp.set(-1,0,0,0,1,0,0,0,1);function r_(s,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Du(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,_,b,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,w)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),m(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&l(g,x)):x.isPointsMaterial?a(g,x,_,b):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===On&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===On&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),b=_.envMap,w=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(w)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qp),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function l(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function a(g,x,_,b){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=b*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===On&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function m(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function o_(s,t,e,n){let i={},r={};function o(_,b){let w=b.program;n.uniformBlockBinding(_,w,i[_.id])}function l(_,b){let w=i[_.id];w===void 0&&(p(_),w=a(_),i[_.id]=w,_.addEventListener("dispose",g));let y=b.program;n.updateUBOMapping(_,y);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function a(_){let b=s.createBuffer(),w=_.__size,y=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,w,y),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(_){let b=i[_.id],w=_.uniforms,y=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let S=0,v=w.length;S<v;S++){let M=w[S];if(Array.isArray(M))for(let T=0,A=M.length;T<A;T++)h(M[T],S,T,y);else h(M,S,0,y)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,b,w,y){if(d(_,b,w,y)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let M=0;for(let T=0;T<v.length;T++){let A=v[T],E=m(A,!0);u(A,_.__data,M),M+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,_.__data)}}function u(_,b,w){typeof _=="number"||typeof _=="boolean"?b[w]=_:_.isMatrix3?(b[w]=_.elements[0],b[w+1]=_.elements[1],b[w+2]=_.elements[2],b[w+3]=0,b[w+4]=_.elements[3],b[w+5]=_.elements[4],b[w+6]=_.elements[5],b[w+7]=0,b[w+8]=_.elements[6],b[w+9]=_.elements[7],b[w+10]=_.elements[8],b[w+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-w),w):_.toArray(b,w)}function d(_,b,w,y){let S=_.value,v=b+"_"+w;if(Array.isArray(S)){y[v]===void 0&&(y[v]=[]);let M=y[v],T=!1;for(let A=0;A<S.length;A++)f(S[A],M,A)===!0&&(T=!0);return T}return f(S,y,v)}function f(_,b,w){if(b[w]===void 0)return typeof _=="number"||typeof _=="boolean"?b[w]=_:ArrayBuffer.isView(_)?b[w]=_.slice():b[w]=_.clone(),!0;{let y=b[w];if(typeof _=="number"||typeof _=="boolean"){if(y!==_)return b[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(y.equals(_)===!1)return y.copy(_),!0}}return!1}function p(_){let b=_.uniforms,w=0,y=16;for(let v=0,M=b.length;v<M;v++){let T=Array.isArray(b[v])?b[v]:[b[v]];for(let A=0,E=T.length;A<E;A++){let R=T[A],C=Array.isArray(R.value)?R.value:[R.value],I=Array.isArray(b[v])||Array.isArray(R.value),D=w;for(let z=0,Y=C.length;z<Y;z++){let B=C[z],q=m(B,I),Q=w%y,pt=Q%q.boundary,lt=Q+pt;w+=pt,lt!==0&&y-lt<q.storage&&(w+=y-lt),z===0&&(D=w),w+=q.storage}let U=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new U((w-D)/Float32Array.BYTES_PER_ELEMENT),R.__offset=D}}let S=w%y;return S>0&&(w+=y-S),_.__size=w,_.__cache={},this}function m(_,b){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):se("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(_){let b=_.target;b.removeEventListener("dispose",g),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function x(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:o,update:l,dispose:x}}var a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function l_(){return ji===null&&(ji=new ds(a_,16,16,Os,Di),ji.name="DFG_LUT",ji.minFilter=He,ji.magFilter=He,ji.wrapS=Hi,ji.wrapT=Hi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var jr=class{constructor(t={}){let{canvas:e=hp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=qn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=f,g=new Set([ic,nc,ec]),x=new Set([qn,fi,Kr,lr,jl,Ql]),_=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,S=null,v=[],M=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,E=!1,R=null,C=null,I=null,D=null;this._outputColorSpace=yn;let U=0,z=0,Y=null,B=-1,q=null,Q=new be,pt=new be,lt=null,H=new Xt(0),tt=0,nt=e.width,Mt=e.height,rt=1,St=null,jt=null,Et=new be(0,0,nt,Mt),Bt=new be(0,0,nt,Mt),Wt=!1,ot=new Rs,vt=new Al,Tt=!1,Gt=!1,It=new fe,ve=new V,Qt=new be,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function ze(){return Y===null?rt:1}let X=n;function gn(L,W){return e.getContext(L,W)}let Ee,qe,Ct,dn,re,he,F,P,$,yt,dt,Rt,Lt,ct,ht,Pt,qt,G,at,_t,At,Ut,Ft;try{let L={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),X===null){let W="webgl2";if(X=gn(W,L),X===null)throw gn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(L){throw e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),oe("WebGLRenderer: "+L.message),L}function ae(){Ee=new yv(X),Ee.init(),At=new e_(X,Ee),qe=new lv(X,Ee,t,At),Ct=new Qy(X,Ee),qe.reversedDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),C=X.createFramebuffer(),I=X.createFramebuffer(),D=X.createFramebuffer(),dn=new Sv(X),re=new ky,he=new t_(X,Ee,Ct,re,qe,At,dn),F=new vv(A),P=new bg(X),Ut=new ov(X,P),$=new _v(X,P,dn,Ut),yt=new Mv(X,$,P,Ut,dn),G=new wv(X,qe,he),ht=new cv(re),dt=new zy(A,F,Ee,qe,Ut,ht),Rt=new r_(A,re),Lt=new Gy,ct=new Yy(Ee),qt=new rv(A,F,Ct,yt,p,a),Pt=new jy(A,yt,qe),Ft=new o_(X,dn,qe,Ct),at=new av(X,Ee,dn),_t=new bv(X,Ee,dn),dn.programs=dt.programs,A.capabilities=qe,A.extensions=Ee,A.properties=re,A.renderLists=Lt,A.shadowMap=Pt,A.state=Ct,A.info=dn}m!==qn&&(T=new Av(m,e.width,e.height,l,i,r));let bt=new ju(A,X);this.xr=bt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let L=Ee.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ee.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(L){L===void 0||L===rt||(rt=L,this.setSize(nt,Mt,!1))},this.getSize=function(L){return L.set(nt,Mt)},this.setSize=function(L,W,it=!0){if(bt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=L,Mt=W,e.width=Math.floor(L*rt),e.height=Math.floor(W*rt),it===!0&&(e.style.width=L+"px",e.style.height=W+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(nt*rt,Mt*rt).floor()},this.setDrawingBufferSize=function(L,W,it){nt=L,Mt=W,rt=it,e.width=Math.floor(L*it),e.height=Math.floor(W*it),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,L,W)},this.setEffects=function(L){if(m===qn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let W=0;W<L.length;W++)if(L[W].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Q)},this.getViewport=function(L){return L.copy(Et)},this.setViewport=function(L,W,it,K){L.isVector4?Et.set(L.x,L.y,L.z,L.w):Et.set(L,W,it,K),Ct.viewport(Q.copy(Et).multiplyScalar(ze()).round())},this.getScissor=function(L){return L.copy(Bt)},this.setScissor=function(L,W,it,K){L.isVector4?Bt.set(L.x,L.y,L.z,L.w):Bt.set(L,W,it,K),Ct.scissor(pt.copy(Bt).multiplyScalar(ze()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(L){Ct.setScissorTest(Wt=L)},this.setOpaqueSort=function(L){St=L},this.setTransparentSort=function(L){jt=L},this.getClearColor=function(L){return L.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(L=!0,W=!0,it=!0){let K=0;if(L){let j=!1;if(Y!==null){let Dt=Y.texture.format;j=g.has(Dt)}if(j){let Dt=Y.texture.type,Yt=x.has(Dt),Nt=qt.getClearColor(),kt=qt.getClearAlpha(),ne=Nt.r,le=Nt.g,Pe=Nt.b;Yt?(_[0]=ne,_[1]=le,_[2]=Pe,_[3]=kt,X.clearBufferuiv(X.COLOR,0,_)):(b[0]=ne,b[1]=le,b[2]=Pe,b[3]=kt,X.clearBufferiv(X.COLOR,0,b))}else K|=X.COLOR_BUFFER_BIT}W&&(K|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(K|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&X.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),T!==null&&T.dispose(),qt.dispose(),Lt.dispose(),ct.dispose(),he.dispose(),re.dispose(),F.dispose(),yt.dispose(),$.dispose(),Ut.dispose(),Ft.dispose(),dt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Df),bt.removeEventListener("sessionend",Nf),qs.stop()};function _e(L){L.preventDefault(),Iu("WebGLRenderer: Context Lost."),E=!0}function Kt(){Iu("WebGLRenderer: Context Restored."),E=!1;let L=dn.autoReset,W=Pt.enabled,it=Pt.autoUpdate,K=Pt.needsUpdate,j=Pt.type;ae(),dn.autoReset=L,Pt.enabled=W,Pt.autoUpdate=it,Pt.needsUpdate=K,Pt.type=j}function Ot(L){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Se(L){let W=L.target;W.removeEventListener("dispose",Se),xn(W)}function xn(L){Mi(L),re.remove(L)}function Mi(L){let W=re.get(L).programs;W!==void 0&&(W.forEach(function(it){dt.releaseProgram(it)}),(L.isShaderMaterial||L.isNodeMaterial)&&dt.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,it,K,j,Dt){W===null&&(W=Ae);let Yt=j.isMesh&&j.matrixWorld.determinantAffine()<0,Nt=jm(L,W,it,K,j);Ct.setMaterial(K,Yt);let kt=it.index,ne=1;if(K.wireframe===!0){if(kt=$.getWireframeAttribute(it),kt===void 0)return;ne=2}let le=it.drawRange,Pe=it.attributes.position,$t=le.start*ne,Ce=(le.start+le.count)*ne;Dt!==null&&($t=Math.max($t,Dt.start*ne),Ce=Math.min(Ce,(Dt.start+Dt.count)*ne)),kt!==null?($t=Math.max($t,0),Ce=Math.min(Ce,kt.count)):Pe!=null&&($t=Math.max($t,0),Ce=Math.min(Ce,Pe.count));let pn=Ce-$t;if(pn<0||pn===1/0)return;Ut.setup(j,K,Nt,it,kt);let je,Xe=at;if(kt!==null&&(je=P.get(kt),Xe=_t,Xe.setIndex(je)),j.isMesh)K.wireframe===!0?(Ct.setLineWidth(K.wireframeLinewidth*ze()),Xe.setMode(X.LINES)):Xe.setMode(X.TRIANGLES);else if(j.isLine){let kn=K.linewidth;kn===void 0&&(kn=1),Ct.setLineWidth(kn*ze()),j.isLineSegments?Xe.setMode(X.LINES):j.isLineLoop?Xe.setMode(X.LINE_LOOP):Xe.setMode(X.LINE_STRIP)}else j.isPoints?Xe.setMode(X.POINTS):j.isSprite&&Xe.setMode(X.TRIANGLES);if(j.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))Xe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let kn=j._multiDrawStarts,Zt=j._multiDrawCounts,Yn=j._multiDrawCount,ke=kt?P.get(kt).bytesPerElement:1,Xs=re.get(K).currentProgram.getUniforms();for(let Bn=0;Bn<Yn;Bn++)Xs.setValue(X,"_gl_DrawID",Bn),Xe.render(kn[Bn]/ke,Zt[Bn])}else if(j.isInstancedMesh)Xe.renderInstances($t,pn,j.count);else if(it.isInstancedBufferGeometry){let kn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Zt=Math.min(it.instanceCount,kn);Xe.renderInstances($t,pn,Zt)}else Xe.render($t,pn)};function Lf(L,W,it,K){R!==null&&L.isNodeMaterial&&R.setObject(K,L),Tt===!0&&ht.setState(L,it,!1),L.transparent===!0&&L.side===Be&&L.forceSinglePass===!1?(L.side=On,L.needsUpdate=!0,po(L,W,K),L.side=Us,L.needsUpdate=!0,po(L,W,K),L.side=Be):po(L,W,K)}this.compile=function(L,W,it=null){it===null&&(it=L),R!==null&&R.renderStart(L,W,it),S=ct.get(it),S.init(W),M.push(S),it.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),L!==it&&L.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),Gt=this.localClippingEnabled,Tt=ht.init(this.clippingPlanes,Gt),Tt===!0&&ht.setGlobalState(this.clippingPlanes,W),R!==null&&Pt.render(S.state.shadowsArray,it,W);let K=new Set;return L.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Dt=j.material;if(Dt)if(Array.isArray(Dt))for(let Yt=0;Yt<Dt.length;Yt++){let Nt=Dt[Yt];Lf(Nt,it,W,j),K.add(Nt)}else Lf(Dt,it,W,j),K.add(Dt)}),S=M.pop(),R!==null&&R.renderEnd(),K},this.compileAsync=function(L,W,it=null){let K=this.compile(L,W,it);return new Promise(j=>{function Dt(){if(K.forEach(function(Yt){let kt=re.get(Yt).currentProgram;(kt===void 0||kt.isReady())&&K.delete(Yt)}),K.size===0){j(L);return}setTimeout(Dt,10)}Ee.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let gh=null;function Km(L){gh&&gh(L)}function Df(){qs.stop()}function Nf(){qs.start()}let qs=new Hp;qs.setAnimationLoop(Km),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(L){gh=L,bt.setAnimationLoop(L),L===null?qs.stop():qs.start()},bt.addEventListener("sessionstart",Df),bt.addEventListener("sessionend",Nf),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;R!==null&&R.renderStart(L,W);let it=bt.enabled===!0&&bt.isPresenting===!0,K=T!==null&&(Y===null||it)&&T.begin(A,Y);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(W),W=bt.getCamera()),L.isScene===!0&&L.onBeforeRender(A,L,W,Y),S=ct.get(L,M.length),S.init(W),S.state.textureUnits=he.getTextureUnits(),M.push(S),It.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?vt.setFromArrayCamera(W):ot.setFromProjectionMatrix(It,yi,W.reversedDepth),Gt=this.localClippingEnabled,Tt=ht.init(this.clippingPlanes,Gt),y=Lt.get(L,v.length),y.init(),v.push(y),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let Yt=A.xr.getDepthSensingMesh();Yt!==null&&xh(Yt,W,-1/0,A.sortObjects)}xh(L,W,0,A.sortObjects),y.finish(),R!==null&&R.updateLights(S.state.lightsArray),A.sortObjects===!0&&y.sort(St,jt),Ie=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,Ie&&qt.addToRenderList(y,L),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&ht.beginShadows();let j=S.state.shadowsArray;if(Pt.render(j,L,W),Tt===!0&&ht.endShadows(),(K&&T.hasRenderPass())===!1){let Yt=y.opaque,Nt=y.transmissive;if(S.setupLights(),W.isArrayCamera){let kt=W.cameras;if(Nt.length>0)for(let ne=0,le=kt.length;ne<le;ne++){let Pe=kt[ne];Ff(Yt,Nt,L,Pe)}Ie&&qt.render(L);for(let ne=0,le=kt.length;ne<le;ne++){let Pe=kt[ne];Uf(y,L,Pe,Pe.viewport)}}else Nt.length>0&&Ff(Yt,Nt,L,W),Ie&&qt.render(L),Uf(y,L,W)}Y!==null&&z===0&&(he.updateMultisampleRenderTarget(Y),he.updateRenderTargetMipmap(Y)),K&&T.end(A),L.isScene===!0&&L.onAfterRender(A,L,W),Ut.resetDefaultState(),B=-1,q=null,M.pop(),M.length>0?(S=M[M.length-1],he.setTextureUnits(S.state.textureUnits),Tt===!0&&ht.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?y=v[v.length-1]:y=null,R!==null&&R.renderEnd()};function xh(L,W,it,K){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)it=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){let Yt=W.isArrayCamera?vt:ot;if(!L.frustumCulled||L.intersectsFrustum(Yt)){K&&Qt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(It);let Nt=yt.update(L),kt=L.material;kt.visible&&y.push(L,Nt,kt,it,Qt.z,null,W)}}else if(L.isMesh||L.isLine||L.isPoints){let Yt=W.isArrayCamera?vt:ot;if(!L.frustumCulled||L.intersectsFrustum(Yt)){let Nt=yt.update(L),kt=L.material;if(K&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Qt.copy(L.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Qt.copy(Nt.boundingSphere.center)),Qt.applyMatrix4(L.matrixWorld).applyMatrix4(It)),Array.isArray(kt)){let ne=Nt.groups;for(let le=0,Pe=ne.length;le<Pe;le++){let $t=ne[le],Ce=kt[$t.materialIndex];Ce&&Ce.visible&&y.push(L,Nt,Ce,it,Qt.z,$t,W)}}else kt.visible&&y.push(L,Nt,kt,it,Qt.z,null,W)}}}let Dt=L.children;for(let Yt=0,Nt=Dt.length;Yt<Nt;Yt++)xh(Dt[Yt],W,it,K)}function Uf(L,W,it,K){let{opaque:j,transmissive:Dt,transparent:Yt}=L;S.setupLightsView(it),Tt===!0&&ht.setGlobalState(A.clippingPlanes,it),K&&Ct.viewport(Q.copy(K)),j.length>0&&La(j,W,it),Dt.length>0&&La(Dt,W,it),Yt.length>0&&La(Yt,W,it),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Ff(L,W,it,K){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[K.id]===void 0){let $t=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[K.id]=new un(1,1,{generateMipmaps:!0,type:$t?Di:qn,minFilter:Ki,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let Dt=S.state.transmissionRenderTarget[K.id],Yt=K.viewport||Q;Dt.setSize(Yt.z*A.transmissionResolutionScale,Yt.w*A.transmissionResolutionScale);let Nt=A.getRenderTarget(),kt=A.getActiveCubeFace(),ne=A.getActiveMipmapLevel();A.setRenderTarget(Dt),A.getClearColor(H),tt=A.getClearAlpha(),tt<1&&A.setClearColor(16777215,.5),A.clear(),Ie&&qt.render(it);let le=A.toneMapping;A.toneMapping=$i;let Pe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),S.setupLightsView(K),Tt===!0&&ht.setGlobalState(A.clippingPlanes,K),La(L,it,K),he.updateMultisampleRenderTarget(Dt),he.updateRenderTargetMipmap(Dt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Ce=0,pn=W.length;Ce<pn;Ce++){let je=W[Ce],{object:Xe,geometry:kn,material:Zt,group:Yn}=je;if(Zt.side===Be&&Xe.layers.test(K.layers)){let ke=Zt.side;Zt.side=On,Zt.needsUpdate=!0,Of(Xe,it,K,kn,Zt,Yn),Zt.side=ke,Zt.needsUpdate=!0,$t=!0}}$t===!0&&(he.updateMultisampleRenderTarget(Dt),he.updateRenderTargetMipmap(Dt))}A.setRenderTarget(Nt,kt,ne),A.setClearColor(H,tt),Pe!==void 0&&(K.viewport=Pe),A.toneMapping=le}function La(L,W,it){let K=W.isScene===!0?W.overrideMaterial:null;for(let j=0,Dt=L.length;j<Dt;j++){let Yt=L[j],{object:Nt,geometry:kt,group:ne}=Yt,le=Yt.material;le.allowOverride===!0&&K!==null&&(le=K),Nt.layers.test(it.layers)&&Of(Nt,W,it,kt,le,ne)}}function Of(L,W,it,K,j,Dt){R!==null&&j.isNodeMaterial&&R.setObject(L,j),L.onBeforeRender(A,W,it,K,j,Dt),L.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),j.onBeforeRender(A,W,it,K,L,Dt),j.transparent===!0&&j.side===Be&&j.forceSinglePass===!1?(j.side=On,j.needsUpdate=!0,A.renderBufferDirect(it,W,K,j,L,Dt),j.side=Us,j.needsUpdate=!0,A.renderBufferDirect(it,W,K,j,L,Dt),j.side=Be):A.renderBufferDirect(it,W,K,j,L,Dt),L.onAfterRender(A,W,it,K,j,Dt)}function zf(L){let W=0;for(let it of L)it.texture!==null&&W++;return W}function po(L,W,it){W.isScene!==!0&&(W=Ae);let K=re.get(L),j=S.state.lights,Dt=S.state.shadowsArray,Yt=j.state.version,Nt=dt.getParameters(L,j.state,Dt,W,it,S.state.lightProbeGridArray),kt=dt.getProgramCacheKey(Nt),ne=K.programs;K.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?W.environment:null,K.fog=W.fog;let le=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;K.envMap=F.get(L.envMap||K.environment,le),K.envMapRotation=K.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,ne===void 0&&(L.addEventListener("dispose",Se),ne=new Map,K.programs=ne,K.programVariants=new Map);let Pe=ne.get(kt);if(Pe!==void 0){if(K.currentProgram===Pe&&K.lightsStateVersion===Yt)return Bf(L,Nt),Pe}else Nt.uniforms=dt.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,it,Nt),L.onBeforeCompile(Nt,A),Pe=dt.acquireProgram(Nt,kt),ne.set(kt,Pe),K.uniforms=Nt.uniforms;let $t=K.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&($t.clippingPlanes=ht.uniform),Bf(L,Nt),K.needsLights=t1(L),K.lightsStateVersion=Yt,K.needsLights&&($t.ambientLightColor.value=j.state.ambient,$t.sunLights.value=j.state.sun,$t.sunLightShadows.value=j.state.sunShadow,$t.directionalLights.value=j.state.directional,$t.directionalLightShadows.value=j.state.directionalShadow,$t.spotLights.value=j.state.spot,$t.spotLightShadows.value=j.state.spotShadow,$t.rectAreaLights.value=j.state.rectArea,$t.ltc_1.value=j.state.rectAreaLTC1,$t.ltc_2.value=j.state.rectAreaLTC2,$t.pointLights.value=j.state.point,$t.pointLightShadows.value=j.state.pointShadow,$t.hemisphereLights.value=j.state.hemi,$t.sunShadowMatrix.value=j.state.sunShadowMatrix,$t.sunShadowCascade.value=j.state.sunShadowCascade,$t.directionalShadowMatrix.value=j.state.directionalShadowMatrix,$t.spotLightMatrix.value=j.state.spotLightMatrix,$t.spotLightMap.value=j.state.spotLightMap,$t.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=zf(S.state.lightProbeGridArray),K.currentProgram=Pe,K.uniformsList=null,Pe}function Jm(L,W,it,K,j){let Dt=re.get(L),Yt=Dt.currentProgram.id+","+K+","+j,Nt=Dt.programVariants.get(Yt);return Nt===void 0?(Nt=po(L,W,it),Dt.programVariants.set(Yt,Nt)):(Dt.currentProgram=Nt,Dt.uniformsList=null,Dt.outputColorSpace=K,Dt.toneMapping=j),Nt}function kf(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=Jr.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function Bf(L,W){let it=re.get(L);it.outputColorSpace=W.outputColorSpace,it.batching=W.batching,it.batchingColor=W.batchingColor,it.instancing=W.instancing,it.instancingColor=W.instancingColor,it.instancingMorph=W.instancingMorph,it.skinning=W.skinning,it.morphTargets=W.morphTargets,it.morphNormals=W.morphNormals,it.morphColors=W.morphColors,it.morphTargetsCount=W.morphTargetsCount,it.numClippingPlanes=W.numClippingPlanes,it.numIntersection=W.numClipIntersection,it.vertexAlphas=W.vertexAlphas,it.vertexTangents=W.vertexTangents,it.toneMapping=W.toneMapping}function jm(L,W,it,K,j){W.isScene!==!0&&(W=Ae),he.resetTextureUnits();let Dt=W.fog,Yt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?W.environment:null,Nt=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Le.workingColorSpace,kt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,ne=F.get(K.envMap||Yt,kt),le=K.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Pe=!!it.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),$t=!!it.morphAttributes.position,Ce=!!it.morphAttributes.normal,pn=!!it.morphAttributes.color,je=$i;K.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(je=A.toneMapping);let Xe=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,kn=Xe!==void 0?Xe.length:0,Zt=re.get(K),Yn=S.state.lights;if(Tt===!0&&(Gt===!0||L!==q)){let rn=L===q&&K.id===B;ht.setState(K,L,rn)}let ke=!1,Xs=!1;K.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Yn.state.version||j.isBatchedMesh&&Zt.batching===!1||!j.isBatchedMesh&&Zt.batching===!0||j.isBatchedMesh&&Zt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Zt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Zt.instancing===!1||!j.isInstancedMesh&&Zt.instancing===!0||j.isSkinnedMesh&&Zt.skinning===!1||!j.isSkinnedMesh&&Zt.skinning===!0||j.isInstancedMesh&&Zt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Zt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Zt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Zt.instancingMorph===!1&&j.morphTexture!==null||Zt.envMap!==ne||K.fog===!0&&Zt.fog!==Dt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==ht.numPlanes||Zt.numIntersection!==ht.numIntersection)||Zt.vertexAlphas!==le||Zt.vertexTangents!==Pe||Zt.morphTargets!==$t||Zt.morphNormals!==Ce||Zt.morphColors!==pn||Zt.morphTargetsCount!==kn||Zt.numLightProbeGrids!==zf(S.state.lightProbeGridArray)?ke=!0:(Zt.outputColorSpace!==Nt||Zt.toneMapping!==je)&&(Xs=!0):(ke=!0,Zt.__version=K.version);let Bn=Zt.currentProgram;(ke===!0||Xs===!0)&&(Bn=Xs===!0?Jm(K,W,j,Nt,je):po(K,W,j),R&&K.isNodeMaterial&&R.onUpdateProgram(K,Bn,Zt));let Da=!1,Ms=!1,Ys=!1,Ue=Bn.getUniforms(),Rn=Zt.uniforms;if(Ct.useProgram(Bn.program)&&(Da=!0,Ms=!0,Ys=!0),K.id!==B&&(B=K.id,Ms=!0),Da||q!==L){Ct.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ue.setValue(X,"projectionMatrix",L.projectionMatrix),Ue.setValue(X,"viewMatrix",L.matrixWorldInverse);let Sn=Ue.map.cameraPosition;Sn!==void 0&&Sn.setValue(X,ve.setFromMatrixPosition(L.matrixWorld)),qe.logarithmicDepthBuffer&&Ue.setValue(X,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ue.setValue(X,"isOrthographic",L.isOrthographicCamera===!0),q!==L&&(q=L,Ms=!0,Ys=!0)}if(Zt.needsLights&&(Yn.state.sunShadowMap.length>0&&Ue.setValue(X,"sunShadowMap",Yn.state.sunShadowMap,he),Yn.state.directionalShadowMap.length>0&&Ue.setValue(X,"directionalShadowMap",Yn.state.directionalShadowMap,he),Yn.state.spotShadowMap.length>0&&Ue.setValue(X,"spotShadowMap",Yn.state.spotShadowMap,he),Yn.state.pointShadowMap.length>0&&Ue.setValue(X,"pointShadowMap",Yn.state.pointShadowMap,he)),j.isSkinnedMesh){Ue.setOptional(X,j,"bindMatrix"),Ue.setOptional(X,j,"bindMatrixInverse");let rn=j.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ue.setValue(X,"boneTexture",rn.boneTexture,he))}j.isBatchedMesh&&(Ue.setOptional(X,j,"batchingTexture"),Ue.setValue(X,"batchingTexture",j._matricesTexture,he),Ue.setOptional(X,j,"batchingIdTexture"),Ue.setValue(X,"batchingIdTexture",j._indirectTexture,he),Ue.setOptional(X,j,"batchingColorTexture"),j._colorsTexture!==null&&Ue.setValue(X,"batchingColorTexture",j._colorsTexture,he));let Ti=it.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&G.update(j,it,Bn),(Ms||Zt.receiveShadow!==j.receiveShadow)&&(Zt.receiveShadow=j.receiveShadow,Ue.setValue(X,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&W.environment!==null&&(Rn.envMapIntensity.value=W.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=l_()),Ms){if(Ue.setValue(X,"toneMappingExposure",A.toneMappingExposure),Zt.needsLights&&Qm(Rn,Ys),Dt&&K.fog===!0&&Rt.refreshFogUniforms(Rn,Dt),Rt.refreshMaterialUniforms(Rn,K,rt,Mt,S.state.transmissionRenderTarget[L.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let rn=w,Sn=0;for(let Bi of S.state.lightProbeGridArray)Bi.texture!==null&&(rn.textures[Sn]=Bi.texture,rn.min[Sn]=Bi.boundingBox.min,rn.max[Sn]=Bi.boundingBox.max,rn.resolution[Sn]=Bi.resolution,rn.intensity[Sn]=Bi.intensity,Sn++);for(let Bi in rn)rn[Bi].length=Sn;Rn.probesSH.value=rn.textures,Rn.probesMin.value=rn.min,Rn.probesMax.value=rn.max,Rn.probesResolution.value=rn.resolution,Rn.probesIntensity.value=rn.intensity}Jr.upload(X,kf(Zt),Rn,he)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Jr.upload(X,kf(Zt),Rn,he),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ue.setValue(X,"center",j.center),Ue.setValue(X,"modelViewMatrix",j.modelViewMatrix),Ue.setValue(X,"normalMatrix",j.normalMatrix),Ue.setValue(X,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let rn=K.uniformsGroups;for(let Sn=0,Bi=rn.length;Sn<Bi;Sn++){let Vf=rn[Sn];Ft.update(Vf,Bn),Ft.bind(Vf,Bn)}}return Bn}function Qm(L,W){L.ambientLightColor.needsUpdate=W,L.sunLights.needsUpdate=W,L.sunLightShadows.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function t1(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(L,W,it){let K=re.get(L);K.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),re.get(L.texture).__webglTexture=W,re.get(L.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:it,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,W){let it=re.get(L);it.__webglFramebuffer=W,it.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(L,W=0,it=0){Y=L,U=W,z=it;let K=null,j=!1,Dt=!1;if(L){let Nt=re.get(L);if(Nt.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(X.FRAMEBUFFER,Nt.__webglFramebuffer),Q.copy(L.viewport),pt.copy(L.scissor),lt=L.scissorTest,Ct.viewport(Q),Ct.scissor(pt),Ct.setScissorTest(lt),B=-1;return}else if(Nt.__webglFramebuffer===void 0)he.setupRenderTarget(L);else if(Nt.__hasExternalTextures)he.rebindTextures(L,re.get(L.texture).__webglTexture,re.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let le=L.depthTexture;if(Nt.__boundDepthTexture!==le){if(le!==null&&re.has(le)&&(L.width!==le.image.width||L.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(L)}}let kt=L.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Dt=!0);let ne=re.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ne[W])?K=ne[W][it]:K=ne[W],j=!0):L.samples>0&&he.useMultisampledRTT(L)===!1?K=re.get(L).__webglMultisampledFramebuffer:Array.isArray(ne)?K=ne[it]:K=ne,Q.copy(L.viewport),pt.copy(L.scissor),lt=L.scissorTest}else Q.copy(Et).multiplyScalar(rt).round(),pt.copy(Bt).multiplyScalar(rt).round(),lt=Wt;if(it!==0&&(K=C),Ct.bindFramebuffer(X.FRAMEBUFFER,K)&&Ct.drawBuffers(L,K),Ct.viewport(Q),Ct.scissor(pt),Ct.setScissorTest(lt),j){let Nt=re.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Nt.__webglTexture,it)}else if(Dt){let Nt=W;for(let kt=0;kt<L.textures.length;kt++){let ne=re.get(L.textures[kt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+kt,ne.__webglTexture,it,Nt)}}else if(L!==null&&it!==0){let Nt=re.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Nt.__webglTexture,it)}B=-1};function Gf(L){let W=re.get(L);return(W.__readFormat!==L.format||W.__readType!==L.type)&&(W.__readFormat=L.format,W.__readType=L.type,W.__formatReadable=qe.textureFormatReadable(L.format),W.__typeReadable=qe.textureTypeReadable(L.type)),W}this.readRenderTargetPixels=function(L,W,it,K,j,Dt,Yt,Nt=0){if(!(L&&L.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=re.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Yt!==void 0&&(kt=kt[Yt]),Array.isArray(kt)&&(kt=kt[0]),kt){let ne=Ct.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,kt);try{let le=L.textures[Nt],Pe=le.format,$t=le.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Nt);let Ce=Gf(le);if(Ce.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-K&&it>=0&&it<=L.height-j&&X.readPixels(W,it,K,j,At.convert(Pe),At.convert($t),Dt)}finally{Ct.bindFramebuffer(X.READ_FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(L,W,it,K,j,Dt,Yt,Nt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=re.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Yt!==void 0&&(kt=kt[Yt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(W>=0&&W<=L.width-K&&it>=0&&it<=L.height-j){let ne=Ct.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,kt);let le=L.textures[Nt],Pe=le.format,$t=le.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Nt);let Ce=Gf(le);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,pn),X.bufferData(X.PIXEL_PACK_BUFFER,Dt.byteLength,X.STREAM_READ),X.readPixels(W,it,K,j,At.convert(Pe),At.convert($t),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Ct.bindFramebuffer(X.READ_FRAMEBUFFER,ne);let je=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await fp(X,je,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,pn),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Dt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(pn),X.deleteSync(je),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,W=null,it=0){let K=Math.pow(2,-it),j=Math.floor(L.image.width*K),Dt=Math.floor(L.image.height*K),Yt=W!==null?W.x:0,Nt=W!==null?W.y:0;he.setTexture2D(L,0),Ct.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,it,0,0,Yt,Nt,j,Dt),Ct.unbindTexture()},this.copyTextureToTexture=function(L,W,it=null,K=null,j=0,Dt=0){let Yt,Nt,kt,ne,le,Pe,$t,Ce,pn,je=L.isCompressedTexture?L.mipmaps[Dt]:L.image;if(it!==null)Yt=it.max.x-it.min.x,Nt=it.max.y-it.min.y,kt=it.isBox3?it.max.z-it.min.z:1,ne=it.min.x,le=it.min.y,Pe=it.isBox3?it.min.z:0;else{let Ue=Math.pow(2,-j);Yt=Math.floor(L.width*Ue),Nt=Math.floor(L.height*Ue),L.isDataArrayTexture?kt=je.depth:L.isData3DTexture?kt=Math.floor(je.depth*Ue):kt=1,ne=0,le=0,Pe=0}K!==null?($t=K.x,Ce=K.y,pn=K.z):($t=0,Ce=0,pn=0);let Xe=At.convert(W.format),kn=At.convert(W.type),Zt;W.isData3DTexture?(he.setTexture3D(W,0),Zt=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(he.setTexture2DArray(W,0),Zt=X.TEXTURE_2D_ARRAY):(he.setTexture2D(W,0),Zt=X.TEXTURE_2D),Ct.activeTexture(X.TEXTURE0),Ct.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),Ct.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Ct.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let Yn=Ct.getParameter(X.UNPACK_ROW_LENGTH),ke=Ct.getParameter(X.UNPACK_IMAGE_HEIGHT),Xs=Ct.getParameter(X.UNPACK_SKIP_PIXELS),Bn=Ct.getParameter(X.UNPACK_SKIP_ROWS),Da=Ct.getParameter(X.UNPACK_SKIP_IMAGES);Ct.pixelStorei(X.UNPACK_ROW_LENGTH,je.width),Ct.pixelStorei(X.UNPACK_IMAGE_HEIGHT,je.height),Ct.pixelStorei(X.UNPACK_SKIP_PIXELS,ne),Ct.pixelStorei(X.UNPACK_SKIP_ROWS,le),Ct.pixelStorei(X.UNPACK_SKIP_IMAGES,Pe);let Ms=L.isDataArrayTexture||L.isData3DTexture,Ys=W.isDataArrayTexture||W.isData3DTexture;if(L.isDepthTexture){let Ue=re.get(L),Rn=re.get(W),Ti=re.get(Ue.__renderTarget),rn=re.get(Rn.__renderTarget);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,Ti.__webglFramebuffer),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let Sn=0;Sn<kt;Sn++)Ms&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,re.get(L).__webglTexture,j,Pe+Sn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,re.get(W).__webglTexture,Dt,pn+Sn)),X.blitFramebuffer(ne,le,ne+Yt,le+Nt,$t,Ce,$t+Yt,Ce+Nt,X.DEPTH_BUFFER_BIT,X.NEAREST);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(j!==0||L.isRenderTargetTexture||re.has(L)){let Ue=re.get(L),Rn=re.get(W);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,I),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,D);for(let Ti=0;Ti<kt;Ti++)Ms?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ue.__webglTexture,j,Pe+Ti):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ue.__webglTexture,j),Ys?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Rn.__webglTexture,Dt,pn+Ti):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Rn.__webglTexture,Dt),j!==0?X.blitFramebuffer(ne,le,ne+Yt,le+Nt,$t,Ce,$t+Yt,Ce+Nt,X.COLOR_BUFFER_BIT,X.NEAREST):Ys?X.copyTexSubImage3D(Zt,Dt,$t,Ce,pn+Ti,ne,le,Yt,Nt):X.copyTexSubImage2D(Zt,Dt,$t,Ce,ne,le,Yt,Nt);Ct.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ys?L.isDataTexture||L.isData3DTexture?X.texSubImage3D(Zt,Dt,$t,Ce,pn,Yt,Nt,kt,Xe,kn,je.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Zt,Dt,$t,Ce,pn,je.width,je.height,kt,Xe,je.data):X.texSubImage3D(Zt,Dt,$t,Ce,pn,Yt,Nt,kt,Xe,kn,je):L.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Dt,$t,Ce,Yt,Nt,Xe,kn,je.data):L.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Dt,$t,Ce,je.width,je.height,Xe,je.data):X.texSubImage2D(X.TEXTURE_2D,Dt,$t,Ce,Yt,Nt,Xe,kn,je);Ct.pixelStorei(X.UNPACK_ROW_LENGTH,Yn),Ct.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ke),Ct.pixelStorei(X.UNPACK_SKIP_PIXELS,Xs),Ct.pixelStorei(X.UNPACK_SKIP_ROWS,Bn),Ct.pixelStorei(X.UNPACK_SKIP_IMAGES,Da),Dt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Zt),Ct.unbindTexture()},this.initRenderTarget=function(L){re.get(L).__webglFramebuffer===void 0&&he.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?he.setTextureCube(L,0):L.isData3DTexture?he.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?he.setTexture2DArray(L,0):he.setTexture2D(L,0),Ct.unbindTexture()},this.resetState=function(){U=0,z=0,Y=null,Ct.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var{PI:Z,sin:N,cos:O,min:ut,max:st,abs:xt,hypot:mt,atan2:te,sqrt:bn,floor:ge,round:me,pow:Vw,exp:En,ceil:t0,sign:Hw}=Math,et=Z*2,ft=(s,t=0,e=1)=>st(t,ut(e,s)),J=(s,t,e)=>s+(t-s)*e,Ye=s=>s*s*(3-2*s),Re=(s,t,e)=>Ye(ft((e-s)/(t-s))),pe=(s=0,t=0,e=0)=>new V(s,t,e),Te=s=>te(N(s),O(s)),Hc=7,Ze=s=>{Hc=s},k=(s=1,t)=>{Hc=Math.imul(Hc,1664525)+1013904223>>>0;let e=Hc/4294967296;return t===void 0?e*s:s+(t-s)*e},ee=s=>s[ge(k(s.length))];var $e=0,Qu=1,va=2,Pn=3,tf=4,ef=5,Wc=6,nf=7,Ui=8,De=class{constructor(){this.cap=4096,this.n=0,this.i=[],this.P=new Float32Array(this.cap*3),this.U=new Float32Array(this.cap*2),this.N=new Int8Array(this.cap*4),this.C=new Uint8Array(this.cap*4),this.M=new Uint8Array(this.cap*4),this.kind=$e,this.a=0,this.b=0,this.c=0,this.soft=!0}grow(){let t=this.cap*=2,e=(n,i,r)=>{let o=new n(t*r);return o.set(i),o};this.P=e(Float32Array,this.P,3),this.U=e(Float32Array,this.U,2),this.N=e(Int8Array,this.N,4),this.C=e(Uint8Array,this.C,4),this.M=e(Uint8Array,this.M,4)}as(t,e,n,i,r){let o=[this.kind,this.a,this.b,this.c];return this.kind=t,this.a=e,this.b=n,this.c=i,r(this),[this.kind,this.a,this.b,this.c]=o,this}lit(t,e,n=1){return this.as(Qu,ut(255,me(t*16)),n,ge(k(255)),e)}metal(t,e=.6){return this.as(nf,me(e*255),0,0,t)}vert(t,e,n,i,r,o,l,a,c,h=1){this.n===this.cap&&this.grow();let u=this.n++,d=u*3,f=u*4;return this.P[d]=t,this.P[d+1]=e,this.P[d+2]=n,this.N[f]=me(i*127),this.N[f+1]=me(r*127),this.N[f+2]=me(o*127),this.U[u*2]=l,this.U[u*2+1]=a,this.C[f]=c>>16&255,this.C[f+1]=c>>8&255,this.C[f+2]=c&255,this.C[f+3]=me(255*h*(this.soft&&e<1.2?.62+.38*ft(e/1.2):1)),this.M[f]=this.kind,this.M[f+1]=this.a,this.M[f+2]=this.b,this.M[f+3]=this.c,u}quad(t,e,n,i,r,o=[0,0,1,1],l){let a=n[0]-t[0],c=n[1]-t[1],h=n[2]-t[2],u=i[0]-e[0],d=i[1]-e[1],f=i[2]-e[2],p=c*f-h*d,m=h*u-a*f,g=a*d-c*u,x=mt(p,m,g);if(x<1e-9)return;p/=x,m/=x,g/=x;let[_,b,w,y]=o,S=l||c_,v=this.vert(t[0],t[1],t[2],p,m,g,_,b,r,S[0]);this.vert(e[0],e[1],e[2],p,m,g,w,b,r,S[1]),this.vert(n[0],n[1],n[2],p,m,g,w,y,r,S[2]),this.vert(i[0],i[1],i[2],p,m,g,_,y,r,S[3]),this.i.push(v,v+1,v+2,v,v+2,v+3)}tri(t,e,n,i,r,o,l,a,c,h){if(!a){let d=e[0]-t[0],f=e[1]-t[1],p=e[2]-t[2],m=n[0]-t[0],g=n[1]-t[1],x=n[2]-t[2],_=f*x-p*g,b=p*m-d*x,w=d*g-f*m,y=mt(_,b,w)||1;a=c=h=[_/y,b/y,w/y]}let u=this.vert(t[0],t[1],t[2],a[0],a[1],a[2],i[0],i[1],l);this.vert(e[0],e[1],e[2],c[0],c[1],c[2],r[0],r[1],l),this.vert(n[0],n[1],n[2],h[0],h[1],h[2],o[0],o[1],l),this.i.push(u,u+1,u+2)}box(t,e,n,i,r,o,l,a=0,c=1){let h=N(a),u=O(a),d=(S,v,M,T)=>[t+S*i/2*T*u+M*o/2*T*h,e+v*r,n-S*i/2*T*h+M*o/2*T*u],f=c,p=d(-1,0,1,1),m=d(1,0,1,1),g=d(1,0,-1,1),x=d(-1,0,-1,1),_=d(-1,1,1,f),b=d(1,1,1,f),w=d(1,1,-1,f),y=d(-1,1,-1,f);this.quad(p,m,b,_,l),this.quad(m,g,w,b,l),this.quad(g,x,y,w,l),this.quad(x,p,_,y,l),this.quad(_,b,w,y,l),e>.05&&this.quad(x,g,m,p,l)}cyl(t,e,n,i,r,o,l,a=10,c=!0){let h=this.n,u=(i-r)/(mt(o,i-r)||1),d=bn(st(0,1-u*u));for(let f=0;f<=a;f++){let p=f/a*et,m=N(p),g=O(p);this.vert(t+m*i,e,n+g*i,m*d,u,g*d,f/a,0,l),this.vert(t+m*r,e+o,n+g*r,m*d,u,g*d,f/a,1,l)}for(let f=0;f<a;f++){let p=h+f*2;this.i.push(p,p+2,p+3,p,p+3,p+1)}if(c)for(let[f,p,m]of[[r,e+o,1],[i,e,-1]]){if(f<.001||m<0&&e<=.05)continue;let g=this.vert(t,p,n,0,m,0,.5,.5,l);for(let x=0;x<=a;x++){let _=x/a*et;this.vert(t+N(_)*f,p,n+O(_)*f,0,m,0,0,0,l)}for(let x=0;x<a;x++)m>0?this.i.push(g,g+1+x,g+2+x):this.i.push(g,g+2+x,g+1+x)}}tube(t,e,n,i=4,r=e){let o=t.length,l=pe(),a=pe(),c=pe(),h=this.n,u=pe(1,0,0),d=pe(0,1,0);for(let f=0;f<o;f++){let p=t[st(0,f-1)],m=t[ut(o-1,f+1)];a.set(m[0]-p[0],m[1]-p[1],m[2]-p[2]).normalize(),l.crossVectors(xt(a.y)>.95?u:d,a).normalize(),c.crossVectors(a,l);let g=J(e,r,f/st(1,o-1));for(let x=0;x<i;x++){let _=x/i*et,b=O(_),w=N(_),y=l.x*b+c.x*w,S=l.y*b+c.y*w,v=l.z*b+c.z*w;this.vert(t[f][0]+y*g,t[f][1]+S*g,t[f][2]+v*g,y,S,v,x/i,f,n)}}for(let f=1;f<o;f++)for(let p=0;p<i;p++){let m=(p+1)%i,g=h+(f-1)*i+p,x=h+(f-1)*i+m,_=h+f*i+m,b=h+f*i+p;this.i.push(g,x,_,g,_,b)}}bar(t,e,n,i,r=5){this.tube([t,e],n,i,r)}add(t,e,n){n&&t.applyMatrix4(n);let i=t.attributes.position.array,r=t.attributes.normal.array,o=t.attributes.uv?.array,l=this.n,a=i.length/3;for(let c=0;c<a;c++)this.vert(i[c*3],i[c*3+1],i[c*3+2],r[c*3],r[c*3+1],r[c*3+2],o?o[c*2]:0,o?o[c*2+1]:0,e);if(t.index)for(let c of t.index.array)this.i.push(l+c);else for(let c=0;c<a;c++)this.i.push(l+c);t.dispose()}at(t,e,n,i,r,o=0,l=0,a=0,c=1,h=c,u=c){this.add(t,r,new fe().compose(pe(e,n,i),new jn().setFromEuler(new ai(o,l,a,"YXZ")),pe(c,h,u)))}wall(t,e,n,i,r,o=16777215){this.quad([t[0],n,t[1]],[e[0],n,e[1]],[e[0],i,e[1]],[t[0],i,t[1]],o,r)}roof(t,e,n){let i=this.n;for(let[r,o]of t)this.vert(r,e,o,0,1,0,r,o,n);for(let r=1;r<t.length-1;r++)this.i.push(i,i+r,i+r+1)}get size(){return this.i.length/3}pieces(t=1,e=0,n=null){let i=this.n,r=(u,d,f)=>new ie(u.slice(0,i*d),d,f),o=this.at_??={position:r(this.P,3),normal:r(this.N,4,!0),uv:r(this.U,2),aCol:r(this.C,4,!0),aMat:r(this.M,4,!1)},l=o.position.array,a=[],c=new Map,h=this.M;if(t===1&&!n)c.set(0,this.i);else for(let u=0;u<this.i.length;u+=3){if(n&&!n(h[this.i[u]*4]))continue;let d=this.i[u]*3,f=l[d],p=l[d+2],m=mt(f,p),g=(m<e?0:1)*t+ge(te(f,-p)/et*t+t+.5)%t,x=c.get(g);x||c.set(g,x=[]),x.push(this.i[u],this.i[u+1],this.i[u+2])}for(let u of c.values()){let d=new ce;for(let[m,g]of Object.entries(o))d.setAttribute(m,g);d.setIndex(new ie(i>65535?new Uint32Array(u):new Uint16Array(u),1));let f=new li,p=pe();for(let m of u)p.set(l[m*3],l[m*3+1],l[m*3+2]),f.expandByPoint(p);d.boundingBox=f,d.boundingSphere=f.getBoundingSphere(new ci),a.push(d)}return a}done(){this.n=0,this.i=[],this.P=this.U=this.N=this.C=this.M=null}geo(){let t=this.pieces()[0];return this.done(),t}},c_=[1,1,1,1];function e0(s,t,e){let n=document.createElement("canvas");return n.width=s,n.height=t,e(n.getContext("2d",{willReadFrequently:!1}),s,t),n}function mn(s,t,e,{flat:n=!1}={}){let i=new Oo(e0(s,t,e));return i.colorSpace=n?Ni:yn,i.anisotropy=8,i}async function xs(s,t,e){let n=new Image;n.src=t||s,await n.decode();let i=n;e&&(i=e0(n.naturalWidth/2|0,n.naturalHeight/2|0,(o,l,a)=>o.drawImage(n,0,0,l,a)));let r=new Nn(i);return r.colorSpace=yn,r.anisotropy=8,r.needsUpdate=!0,r}var Cn={school:0,lab:45,city:90,sacramento:135,court:180,fits:225,food:270,quiet:315},xe=s=>Cn[s]*Z/180,wt=(s,t,e=0,n)=>{let i=xe(s),r=N(i),o=-O(i),l=r*t-o*e,a=o*t+r*e;return n===void 0?[l,a]:[l,n,a]},Ve=(s,t)=>[N(s)*t,-O(s)*t];var ye=1,_a=2,zs=(...s)=>new V(...s),ur=[{h:0,top:[.0035,.008,.03],mid:[.012,.03,.092],low:[.05,.088,.175],sun:[.17,.235,.42],up:[.072,.1,.205],down:[.062,.05,.066],haze:[.021,.041,.096],far:[.04,.055,.11],fog:.00125,lamps:1,lit:.5,day:0,star:1,bloom:1},{h:4.4,top:[.006,.014,.05],mid:[.026,.05,.14],low:[.13,.13,.22],sun:[.13,.18,.33],up:[.08,.105,.21],down:[.06,.05,.07],haze:[.04,.06,.125],far:[.08,.08,.14],fog:.0015,lamps:1,lit:.3,day:.03,star:.85,bloom:1},{h:5.7,top:[.035,.075,.24],mid:[.24,.2,.38],low:[.95,.42,.24],sun:[.35,.2,.16],up:[.2,.21,.37],down:[.13,.1,.12],haze:[.27,.2,.27],far:[.95,.42,.22],fog:.0017,lamps:.85,lit:.36,day:.3,star:.25,bloom:.85},{h:6.6,top:[.08,.16,.44],mid:[.5,.38,.48],low:[1.3,.66,.34],sun:[1.75,.95,.5],up:[.36,.36,.52],down:[.27,.19,.17],haze:[.58,.41,.38],far:[1.45,.74,.36],fog:.0017,lamps:.3,lit:.22,day:.62,star:0,bloom:.65},{h:8.6,top:[.085,.23,.62],mid:[.3,.52,.92],low:[.74,.84,.96],sun:[2.4,2.02,1.52],up:[.52,.64,.9],down:[.42,.37,.31],haze:[.56,.68,.84],far:[1.02,.94,.8],fog:.0011,lamps:0,lit:.07,day:1,star:0,bloom:.42},{h:15.4,top:[.075,.225,.64],mid:[.27,.5,.94],low:[.7,.83,.98],sun:[2.55,2.24,1.74],up:[.54,.67,.94],down:[.45,.4,.33],haze:[.54,.68,.87],far:[.98,.93,.82],fog:.001,lamps:0,lit:.06,day:1,star:0,bloom:.4},{h:17.5,top:[.1,.2,.5],mid:[.56,.49,.54],low:[1.35,.86,.44],sun:[2.7,1.52,.7],up:[.46,.46,.62],down:[.38,.27,.2],haze:[.72,.53,.42],far:[1.75,1,.48],fog:.0014,lamps:.12,lit:.16,day:.86,star:0,bloom:.62},{h:18.7,top:[.055,.085,.29],mid:[.5,.23,.38],low:[1.65,.58,.22],sun:[2.1,.78,.3],up:[.3,.24,.42],down:[.23,.13,.14],haze:[.46,.23,.29],far:[1.85,.64,.24],fog:.0012,lamps:.72,lit:.42,day:.42,star:.06,bloom:.85},{h:19.7,top:[.014,.028,.105],mid:[.1,.075,.23],low:[.55,.22,.27],sun:[.2,.14,.24],up:[.115,.11,.235],down:[.085,.06,.095],haze:[.105,.075,.155],far:[.55,.22,.25],fog:.0015,lamps:1,lit:.68,day:.08,star:.5,bloom:1},{h:21,top:[.004,.01,.036],mid:[.014,.034,.1],low:[.058,.092,.185],sun:[.17,.235,.42],up:[.074,.102,.21],down:[.064,.052,.07],haze:[.024,.044,.102],far:[.046,.058,.118],fog:.0013,lamps:1,lit:.66,day:0,star:1,bloom:1}],h_=Object.keys(ur[0]).filter(s=>s!=="h");function rf(s){s=(s%24+24)%24;let t=ur.length-1;for(let o=0;o<ur.length;o++)ur[o].h<=s&&(t=o);let e=ur[t],n=ur[(t+1)%ur.length],i=(n.h-e.h+24)%24,r=ft((s-e.h)/i);return of(e,n,r)}function of(s,t,e){let n={};for(let i of h_)n[i]=Array.isArray(s[i])?s[i].map((r,o)=>J(r,t[i][o],e)):J(s[i],t[i],e);return n}function af(s){let t=N((s-5.8)/13.4*Z)*58*Z/180,e=(60+20.2*(s-6))*Z/180;return pe(N(e)*O(t),N(t),-O(e)*O(t))}var u_=pe(N(-.2)*O(.36),N(.36),-O(-.2)*O(.36)),f_=pe(-.55,.72,-.18).normalize(),Fi=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
uniform sampler2D uNoise;float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(uNoise,(i+f+.5)/256.,0.).r;}
float fbm(vec2 p){float a=.5,r=0.;for(int i=0;i<5;i++){r+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return r;}`,ln=`uniform float uTime,uFog,uFogTop,uLamps,uLit,uDay,uWet,uSnow,uShadeOn,uCheap;uniform vec3 uHaze,uHazeSun,uSunDir,uSunCol,uSkyUp,uSkyLow;
uniform sampler2D uGlow,uEnv;uniform highp sampler2DShadow uShade;uniform mat4 uShadeM;
vec3 air(vec3 c,vec3 w){vec3 v=w-cameraPosition;float l=length(v);vec3 d=v/l;float a=max(abs(cameraPosition.y),0.)/uFogTop,b=max(w.y,0.)/uFogTop,q=b-a,k=abs(q)<.02?exp(-a):(exp(-a)-exp(-b))/q;float f=min(.97,1.-exp(-uFog*l*k));return mix(c,mix(uHaze,uHazeSun,pow(max(dot(d,uSunDir),0.),4.)*.75),f);}
vec3 env(vec3 d,float rough){return textureLod(uEnv,vec2(atan(d.x,-d.z)*.1591549+.5,asin(clamp(d.y,-1.,1.))*.3183099+.5),rough*6.).rgb;}
float shade(vec3 w,vec3 n){if(uShadeOn<.01||uCheap>.5)return 1.;vec3 p=(uShadeM*vec4(w+n*.09,1.)).xyz;vec2 e=abs(p.xy-.5);if(max(e.x,e.y)>.495||p.z>1.)return 1.;const float k=1.15/2048.;float z=p.z-.00034;
 float r=textureLod(uShade,vec3(p.xy+vec2(-.6,-1.)*k,z),0.)+textureLod(uShade,vec3(p.xy+vec2(1.,-.6)*k,z),0.)+textureLod(uShade,vec3(p.xy+vec2(.6,1.)*k,z),0.)+textureLod(uShade,vec3(p.xy+vec2(-1.,.6)*k,z),0.);
 return mix(1.,r*.25,uShadeOn*(1.-smoothstep(.42,.495,max(e.x,e.y))));}
// Light from lamps, signs and shop windows, painted once onto a map of the streets.
vec3 street(vec3 w,vec3 n){vec2 q=(w.xz+n.xz*1.3)/192.+.5;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return vec3(0);return textureLod(uGlow,q,0.).rgb*uLamps*exp(-max(w.y-.8,0.)*.27)*(n.y<-.4?1.25:.62+.38*abs(n.y));}
vec3 lightOn(vec3 n,vec3 w,float ao){float s=max(dot(n,uSunDir),0.);vec3 l=mix(uSkyLow,uSkyUp,n.y*.5+.5)*ao+street(w,n)*(.35+.65*ao);if(s>0.)l+=uSunCol*s*shade(w,n);return l;}
`,Ln="gl_FragColor.rgb=max(min(air(gl_FragColor.rgb,vW),vec3(60.)),0.);",n0=`uniform vec3 uTop,uMid,uLow,uSunSee,uMoon;uniform float uStar,uCloud,uTurn;
vec3 heavens(vec3 d,float fine){
 float h=max(d.y,0.),day=clamp(uDay*1.4,0.,1.);vec2 sh=normalize(uSunSee.xz+1e-5);float side=clamp(dot(normalize(d.xz+1e-5),sh)*.5+.5,0.,1.),near=clamp(1.-abs(uSunSee.y)*2.2,0.,1.)*step(-.25,uSunSee.y);
 vec3 low=mix(uLow,mix(mix(uMid,uHaze,.55),uLow,pow(side,1.6)),near);
 vec3 c=mix(low,uMid,smoothstep(.0,.2,h));c=mix(c,uTop,smoothstep(.1,.72,h));
 float sd=max(dot(d,uSunSee),0.);c+=uHazeSun*(pow(sd,7.)*.22+pow(sd,60.)*.5)*smoothstep(-.2,.05,uSunSee.y)*min(1.,uDay*3.);
 if(fine>.5){
  // Stars, with a soft river of them across the middle.
  float night=uStar*smoothstep(.01,.25,h);if(night>.01){vec2 p=d.xz/(h+.35);float band=exp(-pow((p.x*.6+p.y*.42-.15)*1.55,2.));
   for(int i=0;i<2;i++){float k=i==0?70.:128.;vec2 q=p*k,id=floor(q);float r=h1(id+float(i)*17.);vec2 o=vec2(h1(id+3.),h1(id+9.))*.7+.15;float s=smoothstep(.30,.0,length(q-id-o))*step(i==0?.976:.955-band*.05,r);c+=s*night*(i==0?1.5:.42)*(.65+.35*sin(uTime*(1.+r*3.)+r*90.))*mix(vec3(1.,.86,.7),vec3(.72,.84,1.),h1(id+5.));}
   c+=night*band*fbm(p*3.1)*vec3(.045,.05,.085)*fbm(p*7.+4.)*2.2;}
  // The moon.
  float md=dot(d,uMoon);if(uStar>.02&&md>.9){float r=acos(min(md,1.))/.052;vec3 u=normalize(cross(vec3(0,1,0),uMoon)),v=cross(uMoon,u);vec2 q=vec2(dot(d,u),dot(d,v))/.052;float disc=smoothstep(1.,.965,r);
   float seas=smoothstep(.36,.66,fbm(q*1.7+3.))*.42+fbm(q*7.)*.16;c=mix(c,vec3(1.,.95,.84)*(1.52-seas)*(1.-.22*r*r),disc*uStar);c+=uStar*vec3(.42,.5,.72)*(exp(-max(r-1.,0.)*1.5)*.32+exp(-max(r-1.,0.)*.3)*.1)*(1.-disc);}
  // The sun itself.
  float sr=acos(min(dot(d,uSunSee),1.))/.034;c+=min(1.,uDay*2.2)*step(-.06,uSunSee.y)*mix(vec3(1.,.62,.3),vec3(1.,.95,.86),clamp(uSunSee.y*3.,0.,1.))*(smoothstep(1.,.9,sr)*9.+exp(-max(sr-1.,0.)*.8)*.55);
 }
 // Clouds: broad painted shapes, lit from the side the light is on.
 if(uCloud>.01&&h>.005){vec2 q=d.xz/(h+.16)*.95+vec2(uTime*.0042,uTime*.0017);float n=fbm(q),n2=fbm(q+sh*.16+vec2(0.,.02)),cov=mix(.62,.3,uCloud),a=smoothstep(cov,cov+.16,n)*smoothstep(.015,.16,h);
  float l=clamp((n-n2)*3.4+.45,0.,1.);l=mix(l,smoothstep(.38,.6,l),.6);vec3 lit=mix(mix(uMid*1.6+vec3(.012,.016,.03),uSunCol*.42+uSkyUp*.5,clamp(uDay*1.5,0.,1.)),low*1.05,near*.55*(1.-h)),dark=mix(uMid*.7,mix(uSkyUp*.62,uMid*.7,near*.6),clamp(uDay*1.5,0.,1.));
  c=mix(c,mix(dark,lit,l),a*mix(.62,.94,max(uDay,uCloud-.45)));}
 c=mix(c,mix(uHaze,uHazeSun,pow(sd,4.)*.6),smoothstep(.09,-.01,d.y)*.86);
 return max(min(c,vec3(40.)),0.);}`,d_=`attribute vec4 aCol,aMat;varying vec3 vW,vN;varying vec2 vUv;varying vec4 vC;flat varying vec4 vM;
void main(){vec3 p=position,n=normal;
#ifdef USE_INSTANCING
 p=(instanceMatrix*vec4(p,1.)).xyz;n=normalize(mat3(instanceMatrix)*n);
#endif
 vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=mat3(modelMatrix)*n;vUv=uv;vC=aCol;vM=aMat;
#ifdef USE_INSTANCING_COLOR
 vC.rgb*=instanceColor;
#endif
 gl_Position=projectionMatrix*viewMatrix*w;}`,p_=`varying vec3 vW,vN;varying vec2 vUv;varying vec4 vC;flat varying vec4 vM;uniform sampler2D map,uCells;
${Fi}${ln}
vec2 cell(vec2 s,vec2 f){return vec2((s.x+f.x)*.125,1.-(s.y+1.-f.y)*.125);}
float hash3(vec3 p){return h1(p.xy*1.37+p.z*7.31);}
// Turns a picture painted at night into one the sun can light.
vec3 daylit(vec3 t){float l=dot(t,vec3(.32,.56,.12));vec3 c=mix(vec3(l),t,.8);c=1.-exp(-c*4.2);return mix(c,c*vec3(.98,1.02,1.1),.6);}
float glows(vec3 t){float m=max(t.r,max(t.g,t.b)),lo=min(t.r,min(t.g,t.b));return smoothstep(.3,.8,m)*smoothstep(.16,.5,m-lo)+smoothstep(.72,.95,lo)*.6;}
vec3 bulbs(float h){return h<.55?vec3(1.,.6,.25):h<.76?vec3(1.,.76,.44):h<.88?vec3(1.,.9,.74):h<.95?vec3(.62,.84,1.):vec3(1.,.5,.42);}
void main(){
 int kind=int(vM.x+.5);vec3 n=normalize(vN),e=cameraPosition-vW;float dist=length(e);e/=dist;if(dot(n,e)<0.)n=-n;
 vec3 paint=pow(vC.rgb,vec3(2.2)),c=paint,glow=vec3(0);float ao=vC.a;
 vec3 side=normalize(vec3(n.z,0.,-n.x)+1e-5);
#if defined(TOWERS)||defined(FRONTS)||defined(FARAWAY)
 // How far across a wall the view slants, for looking through windows.
 float into=max(dot(e,n),.12);vec2 slant=-vec2(dot(e,side),e.y)/into;slant/=1.+length(slant)*.34;
#endif
#if defined(TOWERS)||defined(FARAWAY)
 {
  vec2 id=floor(vUv),f=vUv-id,dx=dFdx(vUv),dy=dFdy(vUv),px=abs(dx)+abs(dy);float lod=max(px.x,px.y),seed=vM.y,bias=uLit*(vM.z/128.);bool sheet=kind==3;
  // From far away, windows gather into bigger lights so the city sparkles instead of buzzing.
  float L=max(0.,log2(lod*3.6)),L0=floor(L);vec3 far=vec3(0);
  {float q=exp2(L0);vec2 g=floor(vUv/q),gf=fract(vUv/q)-.5;far+=bulbs(hash3(vec3(g+7.,seed)))*step(hash3(vec3(g+3.,seed+q)),bias*.8)*(1.-smoothstep(.2,.5,max(abs(gf.x),abs(gf.y))))*(1.-fract(L));}
  {float q=exp2(L0+1.);vec2 g=floor(vUv/q),gf=fract(vUv/q)-.5;far+=bulbs(hash3(vec3(g+7.,seed)))*step(hash3(vec3(g+3.,seed+q)),bias*.8)*(1.-smoothstep(.2,.5,max(abs(gf.x),abs(gf.y))))*fract(L);}
  vec3 rf=reflect(-e,n);
#ifdef FARAWAY
  if(kind==6)c=paint*lightOn(n,vW,ao);else{vec3 wall=(sheet?paint*.6:mix(paint*.42,paint*.5,uDay))*lightOn(n,vW,ao)*mix(sheet?1.:2.1,1.,uDay),sky=env(vec3(rf.x,abs(rf.y)+.02,rf.z),.2);
   // Close enough to count them, show the windows themselves.
   float near=1.-smoothstep(.3,.62,lod),h2=hash3(vec3(id*1.7+9.,seed)),on=step(hash3(vec3(id,seed)),bias*.8);vec4 W=sheet?vec4(.04,.1,.96,.97):vec4(.25,.2,.75,.8);float inW=step(W.x,f.x)*step(f.x,W.z)*step(W.y,f.y)*step(f.y,W.w);vec2 m=(f-W.xy)/(W.zw-W.xy);
   float bars=sheet?0.:max(smoothstep(.07,.04,min(min(m.x,1.-m.x),min(m.y,1.-m.y))),max(smoothstep(.04,.02,abs(m.x-.5)),smoothstep(.035,.02,abs(m.y-.55)))),blind=step(1.-.62*fract(h2*7.3),m.y)*step(.35,fract(h2*3.1)),ledge=smoothstep(.06,.0,abs(f.y-.15))*step(.18,f.x)*step(f.x,.82);
   vec3 lamp=bulbs(h2)*mix(.42,1.25,m.y)*(1.-.5*blind)*(.8+.4*fract(h2*13.));wall*=1.+.35*ledge*(sheet?0.:1.);
   vec3 avg=wall*.75+sky*(sheet?.3+.3*uDay:.16*uDay)+far*mix(sheet?.75:1.25,.3,uDay),det=mix(wall,mix(mix(sky*(sheet?.7:.4)*(.3+uDay),lamp*mix(sheet?1.1:1.75,.6,uDay),on),wall*.3,bars),inW);c=mix(avg,det,near);}
#else
  float near=1.-smoothstep(.16,.42,lod);if(uCheap>.5)near*=step(lod,.2);
  float h=hash3(vec3(id,seed));if(sheet)h=mix(h,hash3(vec3(floor(id.x/4.),id.y,seed)),.6);float on=step(h,bias*(sheet?.74:1.)),h2=hash3(vec3(id*1.7+9.,seed));vec3 L1=lightOn(n,vW,ao);
  if(!sheet){
   const vec4 W=vec4(.181,.182,.82,.828); // where the glass is in each painted square
   vec2 src=on>.5?vec2(floor(h2*8.),floor(fract(h2*61.7)*5.)):vec2(floor(h2*8.),5.+floor(fract(h2*61.7)*3.));vec2 gx=dx*.125,gy=dy*.125;
   vec3 st=textureGrad(uCells,cell(vec2(0.,5.),f),gx,gy).rgb;float sl=dot(st,vec3(.3,.59,.11));vec3 stone=mix(st,vec3(sl)*1.25,.72)*paint*2.3;
   float grit=mix(1.,.88+.24*ns(vec2(dot(vW.xz,side.xz),vW.y)*3.),step(dist,60.)*(1.-uCheap));
   vec3 wall=mix(stone*grit*2.4,daylit(stone*.62)*grit*.74,uDay)*L1;
   // Step back into the window: first the reveal, then the glass, then the room.
   vec2 q=f+slant*.045;float inW=step(W.x,f.x)*step(f.x,W.z)*step(W.y,f.y)*step(f.y,W.w),inG=step(W.x,q.x)*step(q.x,W.z)*step(W.y,q.y)*step(q.y,W.w);
   vec2 r=clamp(q+slant*.13,W.xy+.012,W.zw-.012);vec3 room=textureGrad(uCells,cell(src,r),gx,gy).rgb;
   vec2 m=(q-W.xy)/(W.zw-W.xy);float bar=max(smoothstep(.045,.03,min(min(m.x,1.-m.x),min(m.y,1.-m.y))),max(smoothstep(.022,.012,abs(m.x-.5)),smoothstep(.022,.012,abs(m.y-.52))));
   vec3 tint=bulbs(h2);float fr=.06+.5*pow(max(0.,1.-into),3.);vec3 sky=env(vec3(rf.x,abs(rf.y),rf.z),.12);float tv=mix(1.,.6+.4*sin(uTime*7.+h*50.)*sin(uTime*3.1+h*9.),step(.955,h2));
   // Now and then somebody is standing there.
   vec2 pq=vec2((r.x-.5-.22*(fract(h2*17.)-.5))*3.2,(r.y-W.y)*1.55);float who=step(.86,fract(h2*37.))*on*max(smoothstep(.17,.15,length((pq-vec2(0.,.62))*vec2(1.,.92))),smoothstep(.24,.21,abs(pq.x))*smoothstep(.5,.46,pq.y));
   vec3 glass=mix(room*vec3(.5,.62,.85)*(.35+uDay*.6)*(uSkyUp+.06),room*mix(vec3(1),tint*1.35,.35)*mix(2.7,1.1,uDay)*tv*(1.-.86*who),on);glass=mix(glass,sky,clamp(fr+uDay*.34*(1.-on*.5),0.,.8));glass=mix(glass,wall*.32,bar*.86);
   vec3 det=mix(wall,mix(wall*.45,glass,inG),inW),avg=wall*.72+mix(vec3(.02,.03,.05)*uSkyUp*3.,sky*.42,uDay)*.3+far*mix(1.35,.4,uDay);c=mix(avg,det,near);
  }else{ // glass towers: floors of offices behind one smooth sheet
   float fr=.1+.72*pow(max(0.,1.-into),2.6);vec3 sky=env(vec3(rf.x,abs(rf.y)+.02,rf.z),.06);
   vec2 d=slant*vec2(.62,1.);float up=d.y>0.?(.9-f.y)/max(d.y,1e-3):f.y/max(-d.y,1e-3),t=min(up,1.15);vec2 q=f+d*t;float top=step(up,1.15)*step(0.,d.y),low=step(up,1.15)*step(d.y,0.),wall_=1.-top-low,deep=1.-.42*t;
   vec3 lamp=h2<.62?vec3(1.,.8,.52):h2<.9?vec3(.8,.92,1.):vec3(.55,.8,1.);float tubes=smoothstep(.2,.12,abs(fract(q.x*2.)-.5))*step(.3,fract(t*2.2));
   // Desks and shelves along the back, a plant, someone working late.
   float col=floor((q.x+id.x)*4.),hh=h1(vec2(col,id.y+seed)),desk=step(q.y,.1+.3*step(.4,hh)*hh+.34*step(.86,hh)),pic=step(abs(fract((q.x+id.x)*2.)-.5),.3)*step(abs(q.y-.6),.13)*step(.6,h1(vec2(floor((q.x+id.x)*2.),id.y+seed+4.)));
   vec3 room=lamp*(top*(.16+2.5*tubes)+low*.12+wall_*(mix(.2,.62,q.y)*(1.-.82*desk)+pic*.3))*deep*on*mix(1.05,.45,uDay)+vec3(.012,.018,.03)*(.4+uDay*2.)+lamp*.035*(1.-on);
   float frame=max(smoothstep(.035,.02,min(f.x,1.-f.x)),smoothstep(.1,.09,f.y));vec3 body=paint*L1;
   vec3 det=mix(mix(room*mix(vec3(1.),paint*2.2,.3),sky,clamp(fr*(1.-on*.45*(1.-uDay))+uDay*.22,0.,.92)),body*.8+sky*.08,frame);
   c=mix(body*.35+sky*(.22+.4*uDay)+far*mix(.62,.2,uDay)*vec3(.92,1.,1.12),det,near);
  }
#endif
 }
#elif defined(FRONTS)
 if(kind==4){ // painted fronts, carved
  // Edges and undersides use the picture's average colour, so nothing stretches.
  vec2 gx=dFdx(vUv),gy=dFdy(vUv);bool edge=vM.z>.5;vec3 t=edge?textureLod(map,vUv,vM.z/16.).rgb*.9:textureGrad(map,vUv,gx,gy).rgb;float g=edge?0.:glows(t)*(vM.y/255.);vec3 L=lightOn(n,vW,ao);float face=.8+.2*max(dot(n,e),0.);L=L/(1.+L*.42);
  c=mix(t*paint*(.62*ao+.38)*face*(1.0+L*1.45),daylit(t)*paint*L*1.3,uDay);glow=t*g*mix(1.9,.5,uDay);
 }else{ // and the rooms behind their glass
  vec2 gx=dFdx(vUv),gy=dFdy(vUv),per=vM.zw/2550.,q=clamp(vUv+slant*per*.62*(1.-uCheap),vC.xy+.003,vC.zw-.003);vec3 t=textureGrad(map,q,gx,gy).rgb;float g=glows(t),l=dot(t,vec3(.3,.6,.1));vec3 rf=reflect(-e,n),sky=env(vec3(rf.x,abs(rf.y),rf.z),.1);float fr=.05+.45*pow(max(0.,1.-into),3.);
  c=mix(t*1.25+t*g*1.8,mix(daylit(t)*.42,t*1.5,smoothstep(.1,.4,l)*.8),uDay);c=mix(c,sky,clamp(fr*.8+uDay*.2,0.,.75));
 }
#elif defined(SIGNS)
 {vec3 t=texture2D(map,vUv).rgb;float on=mix(.22,1.,uLamps),m=max(t.r,max(t.g,t.b));c=t*lightOn(n,vW,ao)*.55;glow=t*smoothstep(.1,.7,m)*(vM.y/200.)*on*2.7;}
#elif defined(GLAZE)
 {vec3 t=texture2D(map,vUv).rgb*paint,rf=reflect(-e,n);float fr=.04+.5*pow(max(0.,1.-max(dot(n,e),0.)),4.),g=vM.y/255.;c=t*lightOn(n,vW,ao)+(env(vec3(rf.x,abs(rf.y),rf.z),.35)*fr+street(vW,n)*.14*fr*4.)*g;}
#else
 if(kind==1){ // lights
  float when=vM.z<.5?1.:vM.z<1.5?uLamps:vM.z<2.5?smoothstep(.42,.5,fract(uTime*.45+vM.w/255.))*max(uLamps,.35):vM.z<3.5?.78+.22*sin(uTime*9.+vM.w)*sin(uTime*5.3+vM.w*2.):uLamps*(.1+1.5*pow(clamp(1.-vUv.y,0.,1.),2.2));
  c=paint*lightOn(n,vW,ao)*.5+paint*(vM.y/16.)*when;
 }
#ifndef LITE
 else if(kind==11){ // food: light sinks in a little and comes back warmer
  vec3 a=paint,k=normalize(vec3(.22,1.,.35)),h=normalize(k+e);float g=vM.y/255.,soak=vM.z/255.,d=dot(n,k)*.5+.5;vec3 warm=vec3(1.,.8,.58)*uLamps*.62+uSkyUp*(.35+uDay*.5);
  c=a*(mix(uSkyLow,uSkyUp,n.y*.5+.5)*ao*.8+warm*pow(d,1.6)*(.35+.65*ao)+uSunCol*.72*max(dot(n,uSunDir)*.8+.2,0.)*shade(vW,n));c+=a*a*soak*(1.-d)*warm*1.5;c+=(warm*.9+uSunCol*.4)*g*(pow(max(dot(n,h),0.),60.)*1.2+pow(max(dot(n,h),0.),14.)*.2);c+=env(reflect(-e,n),.4)*g*.1;
 }else if(kind==8){ // leaves and grass drawn as solids
  float k=ns(vW.xz*5.+vW.y*4.);vec3 L=lightOn(n,vW,ao);c=paint*(.6+.7*k)*(L+uSunCol*.18*max(dot(-e,uSunDir),0.));
 }
#endif
 else{ // plain things: walls, roofs, metal
  vec3 a=paint;float gloss=0.;
#ifndef LITE
  float t=dot(vW.xz,side.xz);
  if(dist<90.&&uCheap<.5){vec2 gp=n.y>.6?vW.xz:vec2(t,vW.y);float g=ns(gp*2.5)*.6+ns(gp*10.)*.4;a*=mix(1.,.76+.48*g,kind==7?.35:1.);
   if(vM.y>.5&&kind==0&&abs(n.y)<.5){vec2 b=vM.y<1.5?vec2(t/.42+floor(vW.y/.15)*.5,vW.y/.15):vM.y<2.5?vec2(t/1.3+floor(vW.y/.62)*.5,vW.y/.62):vec2(vW.y/7.,t/.22);vec2 q=abs(fract(b)-.5),w=vec2(dist*.0016)/(vM.y<1.5?vec2(.42,.15):vM.y<2.5?vec2(1.3,.62):vec2(7.,.22));float j=max(smoothstep(.5-.04-w.x,.5,q.x),smoothstep(.5-.09-w.y,.5,q.y))*(1.-smoothstep(.2,.6,max(w.x,w.y)));a*=mix(1.,.62,j);a*=.86+.28*h1(floor(b));}}
  if(kind==6){float pud=smoothstep(.5,.62,ns(vW.xz*.4)*.6+ns(vW.xz*.9)*.4)*uWet;a*=mix(1.,.55,pud);gloss=pud*.7;}
#endif
  if(kind==7)gloss=vM.y/255.;else if(kind==0&&vM.z>.5)glow=a*uLamps*(vM.z/16.)*(.08+1.5*pow(clamp(1.-vUv.y,0.,1.),2.))*(vM.w>.5?vec3(1.35,.78,.36):vec3(1.))*(1.-uDay);
  c=a*lightOn(n,vW,ao);if(gloss>0.){vec3 rf=reflect(-e,n);float fr=.08+.7*pow(max(0.,1.-max(dot(n,e),0.)),4.);c+=env(vec3(rf.x,abs(rf.y),rf.z),1.-gloss*.8)*gloss*(kind==7?a*1.4+fr:vec3(fr+.12));c+=street(vW,n)*gloss*.35;}
 }
#endif
 // Snow settles on whatever faces the sky.
 float s=uSnow*smoothstep(.42,.75,n.y+(ns(vW.xz*3.1)-.5)*.5)*(kind==1?0.:1.);c=mix(c,vec3(.78,.85,.97)*(uSkyUp+street(vW,vec3(0.,1.,0.))+uSunCol*max(uSunDir.y,0.))*(.9+.1*ns(vW.xz*14.)),s);
 gl_FragColor=vec4(c+glow,1.);${Ln}
}`,m_="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",sf=new Fn(2,2),ya=new Zi(-1,1,1,-1,0,1),qc=(s,t)=>{let e=new ue({vertexShader:m_,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1}),n=new _i,i=new Jt(sf,e);return i.frustumCulled=!1,n.add(i),{scene:n,u:t,m:e}},Xc=class{constructor(t,{low:e=!1}={}){this.r=t,this.low=e;let n=t.getContext();this.hdr=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float")),n.getExtension("OES_texture_float_linear");let i=this.deep=this.hdr?{type:oa,format:aa}:{type:qn,format:ei};this.envMap=new un(256,128,{...i,depthBuffer:!1,generateMipmaps:!0,minFilter:Ki,magFilter:He,wrapS:us}),this.glowMap=new un(e?384:768,e?384:768,{...i,depthBuffer:!1,minFilter:He,magFilter:He});let r=new Pi(2048,2048,fi);r.compareFunction=pa,r.minFilter=r.magFilter=He,this.shadeMap=new un(2048,2048,{depthTexture:r,depthBuffer:!0}),this.shadeCam=new Zi(-90,90,90,-90,1,620),this.shadeCam.layers.set(_a),this.shadeMat=new Un({colorWrite:!1,side:Be});let o=this.u={uTime:{value:0},uFog:{value:.001},uFogTop:{value:95},uHaze:{value:zs(0,0,0)},uHazeSun:{value:zs(0,0,0)},uSunDir:{value:pe(0,1,0)},uSunCol:{value:zs(0,0,0)},uSkyUp:{value:zs(0,0,0)},uSkyLow:{value:zs(0,0,0)},uLamps:{value:1},uLit:{value:.6},uDay:{value:0},uWet:{value:.35},uSnow:{value:0},uShadeOn:{value:0},uCheap:{value:0},uGlow:{value:this.glowMap.texture},uEnv:{value:this.envMap.texture},uShade:{value:r},uShadeM:{value:new fe},uNoise:{value:null}};{let a=new Uint8Array(262144),c=77;for(let u=0;u<a.length;u++)c=Math.imul(c,1664525)+1013904223>>>0,a[u]=c>>>23;let h=o.uNoise.value=new ds(a,256,256);h.wrapS=h.wrapT=us,h.minFilter=h.magFilter=He,h.needsUpdate=!0}this.s={uTop:{value:zs(0,0,0)},uMid:{value:zs(0,0,0)},uLow:{value:zs(0,0,0)},uSunSee:{value:pe(0,1,0)},uMoon:{value:u_},uStar:{value:1},uCloud:{value:.35},uTurn:{value:0}},this.envPass=qc(`varying vec2 vUv;${Fi}${ln}${n0}void main(){float a=(vUv.x-.5)*6.2831853,b=(vUv.y-.5)*3.1415927;vec3 d=vec3(sin(a)*cos(b),sin(b),-cos(a)*cos(b));gl_FragColor=vec4(heavens(vec3(d.x,abs(d.y),d.z),0.)*(d.y<0.?.35:1.),1.);}`,{...o,...this.s,uEnv:{value:null}}),this.cells=null,this.bloom=1,this.strength=1,this.lights=[],this.stain=0,this.sunny=pe(0,1,0)}sky(){let t=new ue({side:On,depthWrite:!1,uniforms:{...this.u,...this.s},vertexShader:"varying vec3 v;void main(){v=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 v;${Fi}${ln}${n0}void main(){gl_FragColor=vec4(heavens(normalize(v),uCheap>.5?0.:1.),1.);}`}),e=new Jt(new Vt(1e3,32,20),t);return e.renderOrder=20,e.frustumCulled=!1,e.layers.enable(ye),e}skin(t="",e=null){return new ue({vertexShader:d_,fragmentShader:p_,defines:t?{[t]:1}:{},uniforms:{...this.u,map:{value:e||this.white},uCells:{value:this.cells||this.white}}})}get white(){return this.white_||(this.white_=new ds(new Uint8Array([255,255,255,255]),1,1),this.white_.needsUpdate=!0),this.white_}hour(t,e,{cloud:n=.35,rain:i=0,snow:r=0,mist:o=0,dark:l=null}={}){let a=this.u,c=this.s,h=i*.55+o*.25+r*.2,u=(_,b)=>{let w=_[0]*.3+_[1]*.59+_[2]*.11;return _.map((y,S)=>J(y,w*[.92,1,1.12][S],h*b))},d=1-i*.35*t.day-o*.1;a.uFog.value=t.fog*(1+i*1.6+o*8+r*1.1),a.uFogTop.value=J(95,46,o),a.uHaze.value.fromArray(u(t.haze,.7).map(_=>_*d)),a.uHazeSun.value.fromArray(u(t.far,.9).map(_=>_*J(1,.5,h))),a.uSkyUp.value.fromArray(u(t.up,.6).map(_=>_*d*(1+r*.22))),a.uSkyLow.value.fromArray(u(t.down,.4).map(_=>_*d*(1+r*.5))),a.uLamps.value=st(t.lamps,i*.3*t.day),a.uLit.value=ut(.9,t.lit+i*.14),a.uDay.value=t.day,a.uWet.value=ft(.34+i*.66),a.uSnow.value=r,c.uTop.value.fromArray(u(t.top,.9).map(_=>_*d)),c.uMid.value.fromArray(u(t.mid,.9).map(_=>_*d)),c.uLow.value.fromArray(u(t.low,.8).map(_=>_*J(1,.8,h))),c.uStar.value=t.star*(1-i*.95)*(1-o*.7)*(1-r*.5),c.uCloud.value=ft(n+i*.62+r*.4+o*.2);let f=l||af(e),p=Re(-.05,.06,f.y),m=t.day>.12;c.uSunSee.value.copy(f);let g=m||p>.5?f.clone():f_.clone();m&&g.y<.045&&(g.y=.045),g.normalize(),a.uSunDir.value.copy(g);let x=(m?p:1)*J(1,.18,i)*J(1,.4,o)*J(1,.75,r);a.uSunCol.value.fromArray(t.sun.map(_=>_*x)),a.uShadeOn.value=J(1,.35,i)*(m?1:.62),this.bloom=t.bloom,this.stain=1}paintStreet(){let t=this.lights,e=new Ns;e.setAttribute("position",sf.attributes.position),e.setIndex(sf.index);let n=new Float32Array(t.length*4),i=new Float32Array(t.length*3);t.forEach(([c,h,u,d,f],p)=>{n.set([c/96,-h/96,u/96,0],p*4);let m=new Xt(d);i.set([m.r*f,m.g*f,m.b*f],p*3)}),e.setAttribute("aAt",new Qe(n,4)),e.setAttribute("aTint",new Qe(i,3)),e.instanceCount=t.length;let r=new ue({transparent:!0,depthTest:!1,depthWrite:!1,blending:$l,blendSrc:ia,blendDst:ia,vertexShader:"attribute vec4 aAt;attribute vec3 aTint;varying vec2 v;varying vec3 c;void main(){v=position.xy;c=aTint;gl_Position=vec4(aAt.x+position.x*aAt.z,-aAt.y+position.y*aAt.z,0.,1.);}",fragmentShader:"varying vec2 v;varying vec3 c;void main(){float d=dot(v,v);if(d>1.)discard;float f=(1.-d);gl_FragColor=vec4(c*f*f*(.35+.65/(1.+d*9.)),1.);}"}),o=new _i,l=new Jt(e,r);l.frustumCulled=!1,o.add(l);let a=this.r;a.setRenderTarget(this.glowMap),a.setClearColor(0,1),a.clear(),a.render(o,ya),a.setRenderTarget(null),e.dispose(),r.dispose()}captureSky(){let t=this.r;t.setRenderTarget(this.envMap),t.render(this.envPass.scene,ya),t.setRenderTarget(null)}castShade(t,e){let n=this.u.uSunDir.value;if(!e&&this.sunny.distanceToSquared(n)<2e-5)return;this.sunny.copy(n);let i=this.shadeCam;i.position.copy(n).multiplyScalar(330),i.up.set(0,1,0),n.y>.98&&i.up.set(0,0,-1),i.lookAt(0,0,0),i.updateMatrixWorld(),i.updateProjectionMatrix();let r=this.r,o=t.overrideMaterial,l=t.background;t.overrideMaterial=this.shadeMat,r.setRenderTarget(this.shadeMap),r.clear(),r.render(t,i),r.setRenderTarget(null),t.overrideMaterial=o,t.background=l,this.u.uShadeM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(i.projectionMatrix).multiply(i.matrixWorldInverse)}size(t,e){if(this.W===t&&this.H===e&&this.main)return;this.W=t,this.H=e;for(let o of[this.main,this.mirror,...this.chain||[]])o?.dispose();this.main=new un(t,e,{...this.deep,samples:this.samples??4,stencilBuffer:!0,resolveDepthBuffer:!1,resolveStencilBuffer:!1,minFilter:He,magFilter:He});let n=this.low?.25:.5;this.mirror=new un(st(8,t*n|0),st(8,e*n|0),{...this.deep,generateMipmaps:!0,minFilter:Ki,magFilter:He}),this.chain=[];let i=t,r=e;for(let o=0;o<(this.low?4:6);o++)i=st(2,i>>1),r=st(2,r>>1),this.chain.push(new un(i,r,{...this.deep,depthBuffer:!1,minFilter:He,magFilter:He}));this.down??=qc("varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float first;vec3 g(vec2 o){vec3 c=texture2D(t,vUv+o*px).rgb;if(first>.5){float m=max(c.r,max(c.g,c.b));c*=smoothstep(1.02,2.4,m);c=min(c,vec3(14.));c/=1.+max(c.r,max(c.g,c.b))*.06;}return c;}void main(){gl_FragColor=vec4(g(vec2(0))*.25+(g(vec2(-1,-1))+g(vec2(1,-1))+g(vec2(-1,1))+g(vec2(1,1)))*.125+(g(vec2(-2,0))+g(vec2(2,0))+g(vec2(0,-2))+g(vec2(0,2)))*.0625,1.);}",{t:{value:null},px:{value:new gt},first:{value:0}}),this.upp??=qc("varying vec2 vUv;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=texture2D(t,vUv+vec2(x,y)*px).rgb*(x==0&&y==0?4.:x==0||y==0?2.:1.);gl_FragColor=vec4(texture2D(b,vUv).rgb+c/16.*k,1.);}",{t:{value:null},b:{value:null},px:{value:new gt},k:{value:.8}}),this.ups?.forEach(o=>o.dispose()),this.ups=this.chain.slice(0,-1).map(o=>new un(o.width,o.height,{...this.deep,depthBuffer:!1,minFilter:He,magFilter:He})),this.last??=qc(`varying vec2 vUv;uniform sampler2D t,b;uniform float glow,uTime,warm,fade;vec3 tone(vec3 c){float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float d=.24,q=1.-d*d/(p+d-.76);c*=q/p;return mix(c,vec3(q),1.-1./(.11*(p-q)+1.));}
  uniform vec2 px;uniform float gyo;
  float lum(vec3 c){c=c/(1.+c);return dot(c,vec3(.3,.59,.11));}
  vec3 smooth_(vec2 u){vec3 m=texture2D(t,u).rgb;float M=lum(m),a=lum(texture2D(t,u+vec2(-1.,-1.)*px).rgb),b_=lum(texture2D(t,u+vec2(1.,-1.)*px).rgb),c=lum(texture2D(t,u+vec2(-1.,1.)*px).rgb),d=lum(texture2D(t,u+vec2(1.,1.)*px).rgb),lo=min(M,min(min(a,b_),min(c,d))),hi=max(M,max(max(a,b_),max(c,d)));if(hi-lo<max(.03,hi*.1))return m;
   vec2 g=vec2(-((a+b_)-(c+d)),(a+c)-(b_+d));float r=1./(min(abs(g.x),abs(g.y))+max((a+b_+c+d)*.03125,.0078));g=clamp(g*r,-6.,6.)*px;vec3 A=.5*(texture2D(t,u+g*(-.16667)).rgb+texture2D(t,u+g*.16667).rgb),B=A*.5+.25*(texture2D(t,u-g*.5).rgb+texture2D(t,u+g*.5).rgb);float l=lum(B);return l<lo||l>hi?A:B;}
  void main(){vec3 c=smooth_(vUv)+texture2D(b,vUv).rgb*glow;if(gyo>.01){float l=dot(c,vec3(.3,.55,.15));c=mix(c,vec3(l)*vec3(.55,.62,1.05)*.8,gyo*.72);}vec2 q=vUv-.5;c*=1.-dot(q,q)*.42;c=tone(max(c,0.));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+uTime)*43758.5453);gl_FragColor=vec4(c*fade+(n-.5)/255.*1.4,1.);}`,{t:{value:null},b:{value:null},glow:{value:.5},uTime:this.u.uTime,warm:{value:0},fade:{value:1},px:{value:new gt},gyo:{value:0}})}reflect(t,e){let n=this.mcam??=new wn;n.fov=e.fov,n.aspect=e.aspect,n.near=.1,n.far=e.far,n.updateProjectionMatrix(),n.position.set(e.position.x,-e.position.y,e.position.z),n.rotation.order="YXZ",n.rotation.set(-e.rotation.x,e.rotation.y,0),n.updateMatrixWorld(),n.layers.set(ye),this.u.uCheap.value=1,this.r.setRenderTarget(this.mirror),this.r.clear(),this.r.render(t,n),this.r.setRenderTarget(null),this.u.uCheap.value=0}draw(t,e){let n=this.r;if(n.setRenderTarget(this.main),n.clear(),n.render(t,e),this.strength>0){let i=this.main,r=this.down,o=this.upp;this.chain.forEach((l,a)=>{r.u.t.value=i.texture,r.u.px.value.set(1/i.width,1/i.height),r.u.first.value=a?0:1,n.setRenderTarget(l),n.render(r.scene,ya),i=l});for(let l=this.chain.length-2;l>=0;l--){o.u.t.value=i.texture,o.u.b.value=this.chain[l].texture,o.u.px.value.set(1/i.width,1/i.height),o.u.k.value=.86;let a=this.ups[l];n.setRenderTarget(a),n.render(o.scene,ya),i=a}this.last.u.b.value=i.texture}else this.last.u.b.value=this.white;this.last.u.t.value=this.main.texture,this.last.u.px.value.set(1/this.W,1/this.H),this.last.u.gyo.value=this.gyo||0,this.last.u.glow.value=this.strength>0?.34*this.strength*(.55+.45*this.bloom):0,n.setRenderTarget(null),n.render(this.last.scene,ya)}};function i0(s){let t=s.image,e=t.naturalWidth||t.width,n=t.naturalHeight||t.height,i=.1408*e,r=.0697*n,o=[],l=document.createElement("canvas");l.width=e,l.height=n;let a=l.getContext("2d",{willReadFrequently:!0});a.drawImage(t,0,0,e,n);let c=a.getImageData(0,0,e,n).data;for(let f=1;f<13;f++)for(let p=0;p<7;p++){let m=(.0065+.1408*p)*e,g=(.0465+.0697*f)*n;if(m+i>e+1||g+r>n+1)continue;let x=0,_=0;for(let b=.24;b<.76;b+=.05)for(let w=.24;w<.78;w+=.05){let y=((g+b*r|0)*e+(m+w*i|0))*4;x+=c[y]*.8+c[y+1]*.4-c[y+2]*.35,_++}o.push([x/_,m,g])}o.sort((f,p)=>p[0]-f[0]);let h=128,u=o.slice(0,40),d=o.slice(-24);return mn(h*8,h*8,f=>{f.imageSmoothingQuality="high",[...Array(64)].forEach((p,m)=>{let[,g,x]=m<40?u[m%u.length]:d[(m-40)%d.length];f.drawImage(t,g,x,i,r,m%8*h,(m>>3)*h,h,h)})})}var ts=[78,116,158,204,256,316,384,460,540],eo=5.2,nn=[0,-118],en=[0,168],ba=60,ks=s=>214+12*N(s*.017)+45e-5*s*s,g_=s=>236+26*N(s/95),x_=17,Yc=(s,t,e=0)=>t>ks(s)-e||xt(s-g_(t))<x_+e&&t<ks(s)+20,v_=(s,t)=>En(-((Te(s)/t)**2)),Zc=(s,t)=>{let e=xt(Te(s-xe("sacramento"))),n=ts[0]+84*v_(s,.6),i=1-Re(.3,.82,e);return i>0?J(n,(t.sacramento+3)/O(ut(e,1.1)),i):n},s0=(s,t)=>{let e=Zc(s,t);return[N(s)*e,-O(s)*e]},r0=s=>s<150?16:s<310?32:64,o0=(s,t)=>Re(420,520,-s+t*.12);function no(s,t,e,n){let i=mt(s,t),r=te(s,-t);if(mt(s-nn[0],t-nn[1])<ba+e||Yc(s,t,e+9)||xt(s)<15+e&&t>30&&t<en[1]+30||mt(s-en[0],t-en[1])<30+e||xt(s)<9+e&&t<-30&&t>-70)return!1;if(n){if(i<200&&xt(i-Zc(r,n))<3.6+e*.8)return!1;if(i<ts[0]-4)for(let o of Object.keys(Cn)){let l=Te(r-xe(o));if(xt(l)>.9)continue;let a=i*O(l),c=xt(i*N(l)),h=o==="quiet"?n[o]+25:o==="lab"?n[o]+11:n[o]+15,u=o==="quiet"?15:o==="lab"?11.5:o==="sacramento"?16:10;if(a<h+e&&c<u+e)return!1}}return!0}var a0=`const float TAU=6.2831853;
float coast(float x){return 214.+12.*sin(x*.017)+.00045*x*x;}
float river(float z){return 236.+26.*sin(z/95.);}
float ringAt(int i){return i==0?78.:i==1?116.:i==2?158.:i==3?204.:i==4?256.:i==5?316.:i==6?384.:i==7?460.:540.;}
`;function l0(s,t){let e=[0,45,90,135,180,225,270,315].map(o=>t[Object.keys(Cn).find(l=>Cn[l]===o)]),n=new ue({uniforms:{...s.u,uEnd:{value:e},uMirror:{value:null},uRes:{value:new gt(1,1)},uMirrorOn:{value:0},uRain:{value:0},uCrowd:{value:0}},vertexShader:"varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vW;uniform float uEnd[8],uMirrorOn,uRain;uniform vec2 uRes;uniform sampler2D uMirror;${Fi}${ln}${a0}
 float line(float v,float w0){float f=fwidth(v)*1.1;return smoothstep(w0+f,w0-f*.2,abs(v));}
 vec2 rings(vec2 p){vec2 o=vec2(0);for(int i=0;i<2;i++){float k=i==0?1.4:2.3;vec2 q=p*k+float(i)*5.3,id=floor(q),f=fract(q)-.5;float h=h1(id),t=fract(uTime*.85+h);vec2 c=(vec2(h1(id+7.),h1(id+13.))-.5)*.5,d=f-c;float l=length(d),w=sin((l-t*.5)*46.)*exp(-abs(l-t*.5)*20.)*(1.-t);o+=d/max(l,.01)*w;}return o;}
 void main(){
 vec2 p=vW.xz;vec3 e=cameraPosition-vW;float dist=length(e);e/=dist;float r=length(p),ang=atan(p.x,-p.y),k=floor(ang/.7853982+.5),a=k*.7853982;vec2 d=vec2(sin(a),-cos(a));
 float s=dot(p,d),side=dot(p,vec2(-d.y,d.x)),as=abs(side);int id=int(mod(k+8.,8.));float end=0.;for(int i=0;i<8;i++)if(i==id)end=uEnd[i];
 float px=max(fwidth(p.x),fwidth(p.y)),fine=1.-smoothstep(.05,.3,px),mid=1.-smoothstep(.5,3.,px);
 vec3 n=vec3(0,1,0),alb,glow=vec3(0);float wetness,rough=1.;
 float sea=p.y-coast(p.x),riv=17.-abs(p.x-river(p.y)),water=max(smoothstep(-1.5,1.5,sea),smoothstep(-1.2,1.2,riv)*step(sea,20.));
 float park=smoothstep(3.,-3.,length(p-vec2(0.,-118.))-60.),garden=smoothstep(.6,-.6,length(p-vec2(-.7071,-.7071)*(uEnd[7]+13.))-16.);
 float grain=ns(p*9.)*.5+ns(p*31.)*.5;
 if(r<72.){
  // Laid stone: rings round the table, slabs down each street, a dark kerb between.
  float rr=r/1.15,ring=floor(rr),cnt=floor(8.+ring*5.),cx=ang/TAU*cnt+ring*.5,cell=floor(cx);
  vec2 slab=vec2(s/1.7,(side+20.)/.98);slab.x+=mod(floor(slab.y),2.)*.5;float plaza=1.-smoothstep(13.6,13.9,r);
  float tone=mix(h1(floor(slab)),h1(vec2(ring,cell)),plaza);vec2 g=abs(fract(slab)-.5);float w=px;float gap=max(smoothstep(.488-w/1.7,.5,g.x),smoothstep(.482-w,.5,g.y)),rg=abs(fract(rr)-.5),cg=abs(fract(cx)-.5),gap2=max(smoothstep(.478-w,.5,rg),smoothstep(.5-(.03+w)/max(r*TAU/cnt,.4),.5,cg));gap=mix(gap,gap2,plaza)*mid;
  // The two rows by the walls are a paler pavement with a kerb.
  float walk=smoothstep(3.62,3.72,as)*step(14.,s)*(1.-plaza);alb=mix(vec3(.17,.185,.225),vec3(.235,.235,.25),tone);alb=mix(alb,mix(vec3(.25,.235,.225),vec3(.31,.29,.27),tone),walk*.8);alb*=(.8+.4*grain)*(.9+.2*ns(p*.35));alb*=1.-gap*.62;alb*=1.-.5*line(as-3.66,.05)*step(14.,s)*(1.-plaza)*mid;
  // A brass star set in the stone, one point for each way out.
  float half_=abs(mod(ang+.3926991,.7853982)-.3926991),pt=mix(5.0,2.35,smoothstep(0.,.3926991,half_)),star=line(r-pt,.03)*step(2.2,r);star=max(star,line(half_*r,.018)*step(2.4,r)*step(r,5.));float th=line(as-1.02,.03)*step(5.2,s)*step(s,end-3.);th=max(th,max(line(r-5.2,.045),line(r-13.75,.06)));th=max(th,star);th=max(th,line(r-12.9,.02));
  alb=mix(alb,vec3(.62,.42,.17),th*mid*.86);rough=mix(1.,.35,th);
  // Iron covers and drains.
  vec2 mh=vec2(mod(s,17.)-8.5,side-mix(-2.2,2.2,step(.5,fract(floor(s/17.)*.5))));float cov=1.-smoothstep(.42,.45,length(mh));if(cov>0.&&s>16.&&s<end){float gr=step(.5,fract(mh.x*9.))*step(.5,fract(mh.y*9.));alb=mix(alb,vec3(.06,.065,.075)*(1.+gr),cov*mid);}
  alb=mix(alb,vec3(.06,.12,.05)*(.6+.9*fbm(p*2.4)),garden);wetness=mix(1.,.1,garden);
 }else{
  // Beyond that, the real city: roads in rings and spokes, with blocks between them.
  float dr=1e3,ar=0.;for(int i=0;i<9;i++){float q=abs(r-ringAt(i))-5.2;if(q<dr){dr=q;ar=ang*ringAt(i);}}
  float sp=r<150.?16.:r<310.?32.:64.,st=TAU/sp,aa=(fract(ang/st+.5)-.5)*st,da=abs(sin(aa)*r)-4.6,road=min(dr,da);bool isRing=dr<da;float along=isRing?ar:r;
  float lane=isRing?dr+5.2:da+4.6,hw=isRing?5.2:4.6,cityEnd=smoothstep(610.,560.,r)*(1.-smoothstep(420.,520.,-p.x+p.y*.12)),onRoad=smoothstep(.25+px*.5,-.25-px*.5,road)*cityEnd*(1.-park);
  float nearRoad=smoothstep(3.4,3.,road)*cityEnd*(1.-park);
  vec3 roof=mix(vec3(.10,.105,.12),vec3(.17,.16,.16),ns(p*.09));alb=roof*(.75+.5*ns(p*.7)*fine);
  alb=mix(alb,vec3(.3,.29,.28)*(.8+.3*grain),nearRoad);vec3 tar=vec3(.055,.058,.068)*(.8+.4*grain);
  // Lines down the middle and stripes where people cross.
  float dash=step(.45,fract(along/6.)),cen=line(lane,.09)*dash,edge=line(lane-hw+.5,.06);float cross_=isRing?da:dr;float zeb=step(.5,fract(lane/1.0+.25))*smoothstep(2.0,2.2,cross_)*smoothstep(5.0,4.8,cross_)*step(lane,hw-.3);
  tar=mix(tar,vec3(.72,.7,.62),max(max(cen,edge*.7)*mid,zeb*mid*.85));alb=mix(alb,tar,onRoad);wetness=mix(.35,.9,onRoad);
  // Lamps all the way along, melting into one glow with distance.
  float lp=16.,q=(fract(along/lp)-.5)*lp;vec2 lq=vec2(q,lane-hw-1.);float pool=exp(-dot(lq,lq)/26.),avg=.21;vec3 lamp=mix(vec3(1.,.58,.25),vec3(1.,.74,.45),step(.5,h1(vec2(floor(r/40.),k))));glow+=lamp*uLamps*mix(avg,pool,1.-smoothstep(3.,9.,px))*smoothstep(9.,1.,road)*cityEnd*(1.-park)*1.15;
  // Outside the city: fields, woods, and the Gordeau sands to the west.
  float out_=1.-cityEnd;vec2 fl=floor(mat2(.92,.39,-.39,.92)*p/46.);vec3 field=mix(vec3(.10,.15,.055),vec3(.22,.2,.08),h1(fl))*(.7+.5*ns(p*.05));float wood=smoothstep(.45,.6,fbm(p*.008+3.));field=mix(field,vec3(.035,.07,.035),wood);
  float dune=smoothstep(420.,560.,-p.x+p.y*.12);vec3 sand=vec3(.62,.38,.2)*(.78+.3*sin(dot(p,vec2(.05,.09))+4.*fbm(p*.01)))*(.85+.3*fbm(p*.03));alb=mix(alb,mix(field,sand,dune),out_);wetness=mix(wetness,.0,out_);
  alb=mix(alb,vec3(.05,.105,.04)*(.55+.9*fbm(p*.9)),park);wetness=mix(wetness,.08,park);float path=line(p.x,1.5)*step(p.y,-60.)*step(-112.,p.y);alb=mix(alb,vec3(.3,.27,.24)*(.8+.4*h1(floor(p*vec2(.7,.9)))),path);
 }
 float cam=clamp(cameraPosition.y/40.,0.,1.);vec3 seaC=vec3(0);
 if(water>.001){
  // The sea and the river.
  vec2 q=p*.05;float t=uTime*.35;float nearW=1.-smoothstep(.4,6.,px);vec2 g=vec2(ns(q*3.+t)-ns(q*3.+vec2(.4,0.)+t),ns(q*3.1-t*.7)-ns(q*3.1+vec2(0.,.4)-t*.7))*.5+vec2(ns(p*.6+t*2.)-ns(p*.6+vec2(.3,0.)+t*2.),ns(p*.63-t*1.7)-ns(p*.63+vec2(0.,.3)-t*1.7))*.42*nearW;g+=rings(p*.5)*.06*uRain*nearW;
  vec3 nn=normalize(vec3(g.x*.9,1.,g.y*.9)),rf=reflect(-e,nn);rf.y=abs(rf.y);float fr=.03+.97*pow(max(0.,1.-max(dot(nn,e),0.)),4.2);vec3 deep=mix(vec3(.004,.011,.024),vec3(.02,.115,.15),uDay)*(.5+uSkyUp*1.2);
  vec2 uv=gl_FragCoord.xy/uRes;uv.y=1.-uv.y;uv+=vec2(g.x*.09,abs(g.y)*.16-.004)*(.35+cam);vec3 sky=env(rf,.12),mir=uMirrorOn>.01?textureLod(uMirror,clamp(uv,.002,.998),1.2).rgb:sky;vec3 refl=mix(sky,mir,uMirrorOn);
  float sp=pow(max(dot(rf,uSunDir),0.),mix(220.,90.,cam));vec3 c=mix(deep,refl,clamp(fr*1.15,0.,1.))+uSunCol*sp*2.6;float foam=smoothstep(4.5,.2,abs(sea-1.2+1.3*sin(uTime*.6+p.x*.07)))*step(riv,-2.)*smoothstep(.42,.6,ns(p*.5+uTime*.2));c+=foam*.16*(uSkyUp+uSunCol*.4);
  // Town lights stretch out across the water near the shore.
  c+=vec3(1.,.62,.3)*uLamps*.05*exp(-max(sea,0.)/36.)*(.5+.5*sin(p.x*.4+g.x*30.));seaC=c;if(water>.999){gl_FragColor=vec4(c,1.);${Ln}return;}
 }
 float ripple=uRain*fine;vec2 rg2=ripple>.01?rings(p):vec2(0);
 float sn=uSnow*smoothstep(.25,.5,ns(p*.8)*.6+ns(p*3.)*.4+.32-.4*exp(-pow(as/1.5,2.))*step(r,62.)*step(6.,r));alb=mix(alb,vec3(.8,.86,.96)*(.92+.12*grain),sn);wetness*=1.-sn;
 vec3 lt=lightOn(n,vW,1.);
 // Puddles gather where the stone dips.
 float pud=smoothstep(mix(.62,.40,uWet),mix(.70,.55,uWet),fbm(p*.23+3.))*wetness,soak=wetness*uWet;alb*=1.-.36*soak-.16*pud*soak;
 vec3 c=alb*(lt+glow);float graze=pow(max(0.,1.-max(e.y,0.)),4.);float mirror=soak*mix(.045+.5*graze,.1+.82*graze,pud)*mix(1.,.62,uDay)*rough;
 if(mirror>.004){vec2 nn=(vec2(ns(p*2.1),ns(p*2.1+9.))-.5)*.012*(1.-pud)+rg2*.03*pud+rg2*.008;vec3 rf=vec3(-e.x,e.y,-e.z);vec3 sky=env(normalize(rf+vec3(nn.x,0.,nn.y)*6.),.3);vec2 uv=gl_FragCoord.xy/uRes;uv.y=1.-uv.y;uv+=nn*mix(1.6,.7,clamp(dist/20.,0.,1.));float lod=mix(3.1,.35,pud)+px*2.;vec3 m2=uMirrorOn>.01?textureLod(uMirror,clamp(uv,.003,.997),lod).rgb:sky;c=mix(c,mix(sky,m2,uMirrorOn),mirror);c+=street(vW,n)*mirror*.12;}
 if(water>.001)c=mix(c,seaC,water);
 gl_FragColor=vec4(c,1.);${Ln}
 }`}),i=new ms(.001,1,96,1);{let o=i.attributes.position.array,l=o.length/3,a=[0,14,30,60,110,190,300,480,800,1500],c=[],h=[],u=96;for(let d of a)for(let f=0;f<=u;f++){let p=f/u*Z*2;c.push(Math.sin(p)*d,0,-Math.cos(p)*d)}for(let d=0;d<a.length-1;d++)for(let f=0;f<u;f++){let p=d*(u+1)+f,m=p+u+1;h.push(p,p+1,m+1,p,m+1,m)}i.setAttribute("position",new Ht(c,3)),i.deleteAttribute("uv"),i.deleteAttribute("normal"),i.setIndex(h)}let r=new Jt(i,n);return r.frustumCulled=!1,r.renderOrder=10,r}var Ke="Manrope, Arial, sans-serif",fr="Newsreader, Georgia, serif",y_='"IBM Plex Mono", monospace',__=[["marigold","HOTEL MARIGOLD",900,120,"#ffd488","#1b1016",fr,"line"],["marigoldUp","MARIGOLD",120,720,"#ffcf7a","#23101a",fr,"up"],["yorknew","YORKNEW CITY",1e3,190,"#ff4d5e","",Ke,"tall"],["cemetery","LAMPLIGHT BUILDING",980,110,"#ffe3b0","#15131c",fr,"fill"],["southern","LOT ELEVEN AUCTIONS",900,110,"#ffd9a0","#2a1020",fr,"fill"],["noodles","NOODLES",430,130,"#ffb347","#3a0f12",Ke,"line"],["noodlesUp","NOODLES",120,560,"#ff6a4a","#2a0c10",Ke,"up"],["jollof","JOLLOF & SUYA",640,130,"#7dff9a","#0c2a18",Ke,"line"],["cuts","FRESH CUTS",520,120,"#8fe9ff","#0d1c34",Ke,"line"],["kicks","KICKS",360,140,"#ff7ad9","#1d0c2a",Ke,"line"],["choco","COCOA & CO.",620,130,"#ffcf6a","#3a1a10",Ke,"fill"],["matcha","MATCHA",400,120,"#b6ff8a","#10261a",Ke,"line"],["books","BOOKS",330,120,"#ffe9b8","#2b1b12",fr,"fill"],["antiques","ANTIQUES",470,120,"#ffcf8f","#241318",fr,"line"],["games","GAMES",360,140,"#6df0ff","#0c1430",Ke,"line"],["greed","EXTRA LIFE, OPEN LATE",860,110,"#c9ff7a","#0c1f18",y_,"fill"],["karaoke","KARAOKE",480,130,"#ff8ae2","#22082c",Ke,"line"],["karaokeUp","KARAOKE",120,560,"#ff7ad0","#22082c",Ke,"up"],["open","OPEN",250,110,"#ff5a4a","#160a10",Ke,"line"],["late","OPEN LATE",420,100,"#7fe8ff","#0a1220",Ke,"line"],["chicken","CHICKEN",520,140,"#ff4a3c","#fff4e6",Ke,"dark"],["fries","WAFFLE FRIES",560,110,"#ffcf4a","#5c0f14",Ke,"line"],["arm","OPEN MIC TONIGHT",820,110,"#fff0c8","#5c1a14",Ke,"fill"],["airport","HIGHWIND AIRFIELD",760,110,"#dff4ff","#0f2f5c",Ke,"fill"],["harbour","YORKNEW HARBOUR",820,110,"#dff4ff","#0f3a48",Ke,"fill"],["arena","THE SKYCOURT",820,130,"#bfe6ff","#0c1836",Ke,"line"],["taxi","TAXI",220,90,"#1a1408","#ffc53a",Ke,"flat"],["station","YORKNEW CENTRAL",860,100,"#ffffff","#143a7a",Ke,"fill"],["jazz","JAZZ",120,420,"#ffb0f0","#1a0a24",fr,"up"],["hotelUp","HOTEL",120,470,"#ff5a50","#1b0c14",Ke,"up"],["barUp","GRILL",120,460,"#ffb050","#2a1010",Ke,"up"],["parkUp","PARKING",120,600,"#8fd0ff","#0d1a3a",Ke,"up"],["bench","THE BENCH",560,130,"#ff5a4a","#2a0c12",Ke,"line"],["exam","EVERYBODY WELCOME",760,100,"#ffe08a","#142218",Ke,"fill"],["gym","GYM",220,120,"#ffe04a","#101a34",Ke,"line"]],$c=14,io={};function c0(s,t,e,n,i){Ze(i*97+11),s.beginPath();let r=()=>[t+(k(2)-1)*n*.4,e+(k(2)-1)*n*.46],o=ge(k(5));o===0?(s.arc(t,e,n*.26,0,et),s.moveTo(t,e+n*.26),s.lineTo(t,e+n*.48)):o===1?(s.moveTo(t-n*.32,e+n*.42),s.lineTo(t,e-n*.42),s.lineTo(t+n*.32,e+n*.42),s.moveTo(t-n*.18,e+n*.1),s.lineTo(t+n*.18,e+n*.1)):o===2?(s.moveTo(t-n*.3,e-n*.4),s.quadraticCurveTo(t+n*.5,e-n*.1,t-n*.1,e+n*.42)):o===3?(s.moveTo(t-n*.3,e),s.lineTo(t+n*.3,e),s.moveTo(t,e-n*.44),s.lineTo(t,e+n*.44),s.moveTo(t+n*.3,e-n*.3),s.arc(t+n*.24,e-n*.3,n*.06,0,et)):(s.arc(t,e+n*.1,n*.3,Z*1.05,et*.98),s.moveTo(t+n*.06,e+n*.3),s.arc(t,e+n*.3,n*.06,0,et));let[l,a]=r(),[c,h]=r();s.moveTo(l,a),s.lineTo(c,h),s.stroke()}function h0(){return mn(2048,2048,e=>{e.fillStyle="#000",e.fillRect(0,0,2048,2048);let n=0,i=0,r=0,o=(u,d,f)=>{n+d+8>2048&&(n=0,i+=r+8,r=0);let m=[n,i,d,f];return n+=d+8,r=Math.max(r,f),io[u]={uv:[m[0]/2048,1-(m[1]+f)/2048,(m[0]+d)/2048,1-m[1]/2048],ratio:d/f},m},l=(u,d,f)=>{e.lineCap=e.lineJoin="round",e.shadowColor=d,e.strokeStyle=d,e.globalAlpha=.55,e.shadowBlur=f*1.6,e.lineWidth=f,u(),e.globalAlpha=1,e.shadowBlur=f*.7,e.lineWidth=f*.62,u(),e.shadowBlur=0,e.strokeStyle="#fff6ea",e.lineWidth=f*.2,u()},a=[...__].sort((u,d)=>d[3]-u[3]);for(let[u,d,f,p,m,g,x,_]of a){let[b,w]=o(u,f,p);e.save(),e.beginPath(),e.rect(b,w,f,p),e.clip(),g&&(e.fillStyle=g,e.fillRect(b,w,f,p)),e.textAlign="center",e.textBaseline="middle";let y=_==="up",S=y?f:p;_!=="flat"&&_!=="tall"&&(e.strokeStyle=_==="dark"?"#c8201e":m+"66",e.lineWidth=S*.028,e.strokeRect(b+S*.07,w+S*.07,f-S*.14,p-S*.14));let v=A=>{e.font=`800 ${A}px ${x}`},M=S*(_==="tall"?.98:.66);if(v(M),!y)for(;e.measureText(d).width>f*.88;)M*=.95,v(M);let T=A=>{if(y){let E=d.length,R=p*.9/E;M=Math.min(R*.94,f*.72),v(M),[...d].forEach((C,I)=>e[A?"strokeText":"fillText"](C,b+f/2,w+p*.05+R*(I+.55)))}else e[A?"strokeText":"fillText"](d,b+f/2,w+p*.54)};_==="line"||_==="tall"?l(()=>T(!0),m,M*.075):y?l(()=>T(!0),m,Math.min(f*.72,p*.9/d.length)*.075):(e.fillStyle=_==="dark"?"#d3221e":m,e.shadowColor=m,e.shadowBlur=_==="flat"||_==="dark"?0:M*.16,T(!1)),e.restore()}let c=["#ff5a6a","#5af0ff","#ffc04a","#c07aff","#7dffa8","#ff8ad8","#ffe08a"],h=["#1c0a14","#0a1626","#24100c","#180c28","#0c2018","#240a20","#1c1408"];for(let u=0;u<$c;u++){let d=u%2,f=d?104:384,p=d?400:104,[m,g]=o("g"+u,f,p),x=c[u%7];e.save(),e.beginPath(),e.rect(m,g,f,p),e.clip(),e.fillStyle=h[u%7],e.fillRect(m,g,f,p),e.strokeStyle=x+"55",e.lineWidth=3,e.strokeRect(m+7,g+7,f-14,p-14);let _=4+u%3,b=d?f*.62:p*.62;l(()=>{for(let w=0;w<_;w++)d?c0(e,m+f/2,g+p*(w+.6)/(_+.2),Math.min(b,p/_*.76),u*13+w):c0(e,m+f*(w+.6)/(_+.2),g+p/2,b,u*13+w)},x,7),e.restore()}})}var b_=s=>"g"+(s%$c+$c)%$c,Kc=s=>b_(s*2+1);var S_=(s,t,e=-.2)=>t.flatMap(([n,i])=>s.map(([r,o])=>[r,n,o,i,e,e,"g"])),w_=(s,t,e=.12)=>t.flatMap(([n])=>s.map(([i,r])=>[i-1,n-1.3,r+1,n,e])),M_=(s,t,e=2.4,n=.07)=>t.flatMap(([,i])=>s.map(([r,o])=>[r-1.4,i,o+1.4,i+e,n])),Sa={brick:{sheet:"shop",at:[0,0,.342,1],ratio:1.95,floors:[33,48.5,64,79.5,92.4],side:7155504,c:[[15.5,28],[38.5,49.5],[58,69.5],[80,90.5]],r:[[35,44.5],[51,60],[66.5,75.5],[82,90.5]],heads:1,b:[[0,30.4,100,33,.16],[17,21.4,95.5,29.2,1.3,.18],[4.5,20,17,28.6,.4],[19.5,0,33,20.8,-.62,-.62,"g"],[33.5,0,39,21,.12],[39.5,5.8,96,20.8,-.42,-.42,"g"],[39,0,97,5.8,.1],[0,93,100,100,.32],[4,90.8,11,97.6,.48],[33,90.8,39,97.6,.48],[70,90.8,77,97.6,.48],[93,90.8,100,97.6,.48],[0,97.6,100,100,.66]],escape:[31,75,[34.2,49.7,65.2,80.7]],lamp:[[17.5,17],[36,17]],glow:16751178,neon:16734794},green:{sheet:"shop",at:[.342,0,.655,1],ratio:2.13,floors:[34,50,65.5,81,93],side:2837059,c:[[10.5,22.5],[36.5,49.5],[52,64.5],[79,91.5]],r:[[35.4,44.5],[50.8,59.5],[66,75],[82,91.5]],b:[[28,34,37,93,.16],[63,34,73,93,.16],[0,29.4,100,34,.2],[11,21.4,99,29.2,1.3,.18],[3.5,18,11,29,.42],[6,0,41,20.6,-.55,-.55,"g"],[43,0,60,20.6,-.45,-.45,"g"],[63,0,98,20.6,-.55,-.55,"g"],[41,0,43,21,.1],[60,0,63,21,.1],[0,93.4,100,100,.3],[28,93.4,37,100,.42],[63,93.4,73,100,.42],[0,97.4,100,100,.6]],lamp:[[10,17.5],[31,18],[70,18]],glow:16756832,neon:11563263},pale:{sheet:"shop",at:[.655,0,1,1],ratio:1.93,floors:[33.2,49.2,64.8,80.6,94],side:11898752,c:[[11,23.5],[34,47],[57,70],[78.5,82.5]],r:[[34.8,44],[50.6,60],[66.5,75.5],[82.5,91]],b:[[0,30.2,100,33.2,.18],[9,21,92,25.6,1,.2],[26,25.6,74,30.2,-.14,-.14,"g"],[0,0,8,30.2,.16],[93,0,100,30.2,.16],[10,5.5,43,20.6,-.5,-.5,"g"],[45,0,61,20.6,-.55,-.55,"g"],[63,5.5,91,20.6,-.5,-.5,"g"],[0,94.4,100,100,.32],[2,87.5,9,94.4,.24],[25,87.5,32,94.4,.24],[49,87.5,55,94.4,.24],[71,87.5,78,94.4,.24],[93,87.5,100,94.4,.24],[0,97.6,100,100,.6]],blade:[83,38,97.5,83],lamp:[[4.5,20],[95.5,20]],glow:16754784,neon:16730730},diner:{sheet:"food",at:[0,0,1,1],ratio:1,floors:[41,55,69.4,84,93.6],side:6959664,c:[[9.5,14],[17,21],[29,33.5],[36.5,40.2],[45,49],[52,56.5],[65.5,70],[80.5,85],[88,92.2]],r:[[41.8,50],[56,64.4],[70.2,78.6],[84.4,92.6]],b:[[0,40,100,41,.12],[23,31.4,77,40,.55],[31,40,69,41.6,.5],[45,41.6,55,44,.55],[11,31.4,23,35.4,.32],[77,31.4,83,35.4,.32],[.5,24,36.5,30.6,1.35,.14],[38,24,61.5,30.6,1.35,.14],[63,24,99.5,30.6,1.35,.14],[4,9.6,35,24,-.55,-.55,"g"],[64.5,9.6,96,24,-.55,-.55,"g"],[42,0,58,23,-.45,-.45,"g"],[35.5,0,41.5,24,.16],[58.5,0,64,24,.16],[4,0,35,9.6,.12],[64.5,0,96,9.6,.12],[90.5,51.5,96,56,.42],[0,94,100,100,.34],[43,94,58,100,.6],[0,97.4,100,100,.62],[2,90,6,96,.3],[22.5,90,26.5,96,.3],[40.5,90,44,96,.3],[57.5,90,61,96,.3],[75,90,79,96,.3],[95,90,99,96,.3]],escape:[50,77,[40.6,55.2,69.2,83.6]],lamp:[[38.5,19.5],[61.5,19.5]],glow:16752720,neon:16726580},cinema:{sheet:"theatre",at:[0,0,1,1],ratio:1.5,floors:[45.8,54.9,63.9,72.9,82,93.2],side:3753279,c:[[9.5,23],[30,39],[46,55],[61.5,70.5],[77.5,91]],r:[[39.6,45],[48.6,54.4],[57.6,63.4],[66.6,72.4],[75.6,81.5],[84.6,90]],sill:.08,b:[[2,40,8.5,93.2,.4],[23.6,40,29,93.2,.3],[39.6,40,45,93.2,.3],[56,40,61,93.2,.3],[72,40,77,93.2,.3],[92,40,98,93.2,.4],[0,0,7,40,.3],[93,0,100,40,.3],[10,29,23,36.4,.1],[77,29,90,36.4,.1],[4.6,20.6,95.4,27.8,1.9],[11,27.8,89,28.8,1.7],[23,24.2,77,31.6,2.1],[29,31.6,71,34.5,1.6],[34,34.5,66,37,1.25],[42,37,58,41,1],[7,18.4,93,20.6,0,1.88],[8,0,25,18.2,-.6,-.6,"g"],[26,0,42,18.2,-.6,-.6,"g"],[59,0,74.5,18.2,-.6,-.6,"g"],[75.5,0,92,18.2,-.6,-.6,"g"],[42.5,0,58.5,19.8,.55],[44.5,0,56.5,19.8,.85],[46,7,55,15.6,.7,.7,"g"],[0,93.6,100,100,.5],[43,93.6,57,100,.8],[0,97.8,100,100,.85],[2,25,6,34,.44],[94,25,98,34,.44],[2,9,6,17,.44],[94,9,98,17,.44]],lamp:[[4,30],[96,30],[4,13],[96,13]],glow:16760928,neon:16756800},records:{sheet:"records",at:[0,0,1,1],ratio:1.5,floors:[43.4,53.5,63.6,74,84,93.2],side:3813744,c:[[8,24.5],[31.5,46.5],[53.5,68.5],[75.5,92]],r:[[26,30.6],[34.6,41],[45.2,51.4],[55,61.4],[65.5,71.8],[75.6,82],[85.6,92]],b:[[0,26,7,93.2,.26],[25.2,26,31,93.2,.2],[47,26,53,93.2,.2],[69,26,75,93.2,.14],[93,26,100,93.2,.26],[6,18.4,94,24.6,.4],[33,24.6,66,26.8,.34],[44,26.8,56,30,.3],[8,4.6,43.6,16.8,-.55,-.55,"g"],[56,4.6,92,16.8,-.55,-.55,"g"],[45.4,0,55,16.4,-.8,-.8,"g"],[7,0,44.5,4.6,.12],[55.5,0,93,4.6,.12],[0,0,6,28,.22],[94,0,100,28,.22],[0,93.6,100,100,.34],[43,93.6,57,100,.6],[0,97.4,100,100,.6],[8,85.6,12.6,88.2,.3],[42,75.8,46.5,78.6,.3],[20,65.5,24.5,67.7,.3],[20.4,55,24.2,57.4,.3],[31.4,44.8,36,47.4,.3],[53.5,44.8,57.4,47.2,.3],[8,34.5,12.6,36.9,.3],[53.4,85.6,58,88,.3]],escape:[62.5,94.5,[32.8,43.5,54,64.4,75,85.6]],lamp:[[3.4,14.5],[96.4,14.5]],glow:16751200,neon:4251903},hall:{sheet:"blocks",at:[.005,.505,.495,.998],ratio:1,floors:[96],side:9272696,c:[],r:[],b:[[0,0,100,6,.3],[27.5,40.6,73.5,70,-.6,-.6,"g"],[29.5,70,71.5,76,-.6,-.6,"g"],[33,76,68,81,-.6,-.6,"g"],[39,81,62,85.6,-.6,-.6,"g"],[22,40,27.5,72,.22],[73.5,40,79,72,.22],[4,45,12.6,87,.75],[5.6,45,11,87,1],[1,87,15,96,1.15],[1.5,40,14.5,45,1.05],[2,6,14,40,.85],[87.4,45,96,87,.75],[89,45,94.4,87,1],[85,87,99,96,1.15],[85.5,40,98.5,45,1.05],[86,6,98,40,.85],[0,96,100,100,1.2],[44,88,56,100,1.4],[12.5,35.4,33,39.6,.45],[67,35.4,88,39.6,.45],[33,35.4,67,41,1.1],[28,23.2,72,35.4,2.1,.5],[13.6,21.4,28,30,1.1,.16],[72.4,21.4,86.6,30,1.1,.16],[35,0,65,22,-.75,-.75,"g"],[14.6,7,27,21.4,-.4,-.4,"g"],[72.8,7,86,21.4,-.4,-.4,"g"],[15,41,22,74,.3],[78,41,85,74,.3]],lamp:[[6.6,24],[93.4,24],[32.4,18],[68,18]],glow:16756832,neon:16752704},marigold:{sheet:"blocks",at:[.505,.505,.995,.998],ratio:1,floors:[57.4,73.2,89.4],side:2376255,c:[[20.5,27.5],[34,41],[47.5,54],[60,67],[72.5,79.5]],r:[[58.4,67.6],[74.8,84],[90.6,99.6]],b:[[4.6,57.4,13.6,100,.75],[87,57.4,95.6,100,.75],[13,39.4,87,55.6,1.7],[18,39.4,82,55.6,2.1],[26,39.4,74,55.6,2.35],[31,55.6,70,60,1.5],[41,60,59,65,1.2],[13.4,30,87,38.4,2.5,1.8],[36.5,0,64,30,.55],[41,0,59.5,30,.9],[39,3,61.5,27,.72,.72,"g"],[18,9.6,30.6,30,-.45,-.45,"g"],[70,9.6,82.4,30,-.45,-.45,"g"],[0,0,13,57,.3],[87.6,0,100,57,.3]],lamp:[[5.4,31],[94.6,31]],glow:16760944,neon:16760928},ruin:{sheet:"blocks",at:[.005,.004,.495,.495],ratio:1,floors:[41,56,70],side:7169893,c:[],r:[],b:[[0,0,8,100,.4],[22,0,33,100,.36],[68,0,79,100,.36],[92,0,100,100,.4],[10,42,20.6,87,-.8,-.8,"g"],[81,42,91.6,87,-.8,-.8,"g"],[10.6,9.6,19.6,33,-.7,-.7,"g"],[82,9.6,91,33,-.7,-.7,"g"],[36.6,76.5,64,94.5,-.6,-.6,"g"],[36,21,66,54,-1.1,-1.1,"g"],[34,0,67,21,-.25]],lamp:[],glow:16730672,neon:16730672},market:{sheet:"blocks",at:[.505,.004,.995,.495],ratio:1,floors:[50,78],side:2574156,c:[],r:[],b:[[13,90.6,29.5,99,-.2,-.2,"g"],[37,81,73,97,.45],[59,81.5,67.4,95,.3,.3,"g"],[74.6,86,85,98,-.2,-.2,"g"],[17.8,72.6,33.6,81.6,.95,.14],[39,69.4,73.4,76.6,1.1,.14],[75,68,94,76.4,1.1,.14],[18,59.6,31,72,-.2,-.2,"g"],[58.6,54.6,71,68,-.2,-.2,"g"],[41,56,57,69,.12],[37,49.4,73.6,54.4,.75],[76,46.6,100,59.6,.85],[80,54.6,90.4,67,.9],[12,50,37.6,58.4,.55],[8.6,36,38.4,47.8,1.7,.2],[38.4,37,74.8,47.8,1.7,.2],[77,35,100,45.8,1.7,.2],[14,16,38,35,-.7,-.7,"g"],[49,17,67.4,36.6,-.7,-.7,"g"],[40,3,48.6,28.6,-.55,-.55,"g"],[14,10,38,16,.35],[8,0,27,9.8,.75],[49,5,61,14.6,.15],[61,0,75,14,.7],[75.6,0,84,24,.6],[84,0,94,16,.75],[90.6,13.6,99.6,23,.6]],hang:[[19,68],[35,68],[54,67.4],[72.6,66.6],[13.6,29.6],[23,30.6],[29,30.6],[36,30.6],[43.6,32.2],[71.8,31.6],[82.6,31.6],[91,31.6]],lamp:[],glow:16747072,neon:16732208}},iM=Object.keys(Sa),u0=s=>Sa[s];for(let s of Object.values(Sa))s.b=[...w_(s.c,s.r,s.sill||.12),...s.heads?M_(s.c,s.r):[],...s.b.filter(t=>t[1]<1e9)],s.p=S_(s.c,s.r);var di=(s,t)=>{let e=mt(t[0]-s[0],t[1]-s[1]),n=(t[0]-s[0])/e,i=(t[1]-s[1])/e,r=-i,o=n;return{w:e,tx:n,tz:i,nx:r,nz:o,ry:Math.atan2(r,o),at:(l,a,c=0)=>[s[0]+n*l+r*c,a,s[1]+i*l+o*c],g:(l,a=0)=>[s[0]+n*l+r*a,s[1]+i*l+o*a]}};function vs(s,t,e,n,{floors:i=null,tint:r=16777215,y:o=0,crown:l=!0,escape:a=!0}={}){let c=Sa[n],h=s.sheets[c.sheet],u=di(t,e),d=u.w,f=d*c.ratio,[p,m,g,x]=c.at,_=[(g-p)/d,(x-m)/f],b=c.floors,w=b.slice(0,-1).map((C,I)=>[C,b[I+1]]),y=[[0,b[0]]];if(w.length){let C=i??w.length;for(let I=0;I<C;I++)y.push(C===w.length?w[I]:I===C-1?w.at(-1):w[(I+(I>=w.length?1:0))%w.length])}else b[0]<100&&w.length;l&&y.push([b.at(-1),100]);let S=[...c.b.filter(C=>C[6]!=="g"),...c.p,...c.b.filter(C=>C[6]==="g")],v=C=>p+(g-p)*C/100,M=C=>m+(x-m)*C/100,T=o,A=[];for(let[C,I]of y){let D=S.filter(H=>H[3]>C+.05&&H[1]<I-.05),U=[...new Set([0,100,...D.flatMap(H=>[H[0],H[2]])])].sort((H,tt)=>H-tt),z=[...new Set([C,I,...D.flatMap(H=>[ft(H[1],C,I),ft(H[3],C,I)])])].sort((H,tt)=>H-tt),Y=H=>T+(H-C)/100*f,B=U.length-1,q=z.length-1,Q=[];for(let H=0;H<q;H++)for(let tt=0;tt<B;tt++){let nt=(U[tt]+U[tt+1])/2,Mt=(z[H]+z[H+1])/2,rt=null;for(let St of D)nt>St[0]&&nt<St[2]&&Mt>St[1]&&Mt<St[3]&&(rt=St);Q.push(rt)}let pt=(H,tt)=>H?J(H[4],H[5]??H[4],ft((tt-H[1])/(H[3]-H[1]))):0,lt=(H,tt,nt)=>u.at(H/100*d,Y(tt),nt);h.as(tf,255,0,0,()=>{for(let H=0;H<q;H++){let tt=z[H],nt=z[H+1],Mt=0;for(h.b=0;Mt<B;){let rt=Q[H*B+Mt],St=Mt+1;for(;St<B&&Q[H*B+St]===rt;)St++;let jt=U[Mt],Et=U[St],Bt=pt(rt,tt),Wt=pt(rt,nt),ot=[v(jt),M(tt),v(Et),M(nt)];if(rt?.[6]==="g"){let vt=[v(rt[0]),M(st(rt[1],0)),v(rt[2]),M(rt[3])].map(Tt=>me(Tt*255));h.soft=!1,h.as(ef,0,me(_[0]*2550),me(_[1]*2550),()=>h.quad(lt(jt,tt,Bt),lt(Et,tt,Bt),lt(Et,nt,Wt),lt(jt,nt,Wt),vt[0]<<16|vt[1]<<8|vt[2],ot,[vt[3]/255,vt[3]/255,vt[3]/255,vt[3]/255])),h.soft=!0}else h.quad(lt(jt,tt,Bt),lt(Et,tt,Bt),lt(Et,nt,Wt),lt(jt,nt,Wt),r,ot);Mt=St}for(let rt=1;rt<B;rt++){let St=Q[H*B+rt-1],jt=Q[H*B+rt];if(St===jt)continue;let Et=U[rt],Bt=pt(St,tt),Wt=pt(St,nt),ot=pt(jt,tt),vt=pt(jt,nt);if(Math.abs(Bt-ot)+Math.abs(Wt-vt)<.02)continue;let Tt=Bt+Wt>ot+vt,Gt=v(Et+(Tt?-1.2:1.2)),It=[Gt,M(tt),Gt,M(nt)];h.b=Math.abs(Bt-ot)+Math.abs(Wt-vt)>.24?106:0,Tt?h.quad(lt(Et,tt,Bt),lt(Et,tt,ot),lt(Et,nt,vt),lt(Et,nt,Wt),r,It,[.9,.5,.5,.9]):h.quad(lt(Et,tt,Bt),lt(Et,tt,ot),lt(Et,nt,vt),lt(Et,nt,Wt),r,It,[.5,.9,.9,.5])}}for(let H=1;H<q;H++)for(let tt=0;tt<B;tt++){let nt=Q[(H-1)*B+tt],Mt=Q[H*B+tt];if(nt===Mt)continue;let rt=z[H],St=pt(nt,rt),jt=pt(Mt,rt);if(Math.abs(St-jt)<.02)continue;let Et=U[tt],Bt=U[tt+1],Wt=St>jt,ot=M(rt+(Wt?-1:1)),vt=[v(Et),ot,v(Bt),ot];h.b=Math.abs(St-jt)>.12?96:0,Wt?h.quad(lt(Et,rt,St),lt(Bt,rt,St),lt(Bt,rt,jt),lt(Et,rt,jt),r,vt,[.95,.95,.6,.6]):h.quad(lt(Et,rt,St),lt(Bt,rt,St),lt(Bt,rt,jt),lt(Et,rt,jt),r,vt,[.5,.5,.9,.9])}for(let H=0;H<q;H++)for(let tt of[0,B-1]){let nt=Q[H*B+tt];if(!nt||nt[6]==="g")continue;let Mt=z[H],rt=z[H+1],St=pt(nt,Mt),jt=pt(nt,rt);if(St+jt<.04)continue;let Et=tt?100:0,Bt=v(tt?98.8:1.2),Wt=[Bt,M(Mt),Bt,M(rt)];h.b=St+jt>.24?106:0,tt?h.quad(lt(Et,Mt,St),lt(Et,Mt,0),lt(Et,rt,0),lt(Et,rt,jt),r,Wt):h.quad(lt(Et,Mt,0),lt(Et,Mt,St),lt(Et,rt,jt),lt(Et,rt,0),r,Wt)}if(I===100)for(let H=0;H<B;H++){let tt=Q[(q-1)*B+H],nt=pt(tt,100);if(nt>.02){let Mt=M(99);h.b=70,h.quad(lt(U[H],100,nt),lt(U[H+1],100,nt),lt(U[H+1],100,-.3),lt(U[H],100,-.3),r,[v(U[H]),Mt,v(U[H+1]),Mt])}}}),A.push({lo:C,hi:I,y:T}),T+=(I-C)/100*f}let E=s.solid,R=C=>{let I=A.find(D=>C>=D.lo&&C<=D.hi);return I?I.y+(C-I.lo)/100*f:null};if(a&&c.escape)for(let[C,I]of c.escape[2].entries()){let D=R(I);D&&T_(E,u,c.escape[0]/100*d,c.escape[1]/100*d,D,C%2,C<c.escape[2].length-1&&R(c.escape[2][C+1]))}for(let[C,I]of c.lamp){let D=u.at(C/100*d,I/100*f+o,.42);s.solid.metal(U=>{U.cyl(D[0],D[1]-.34,D[2],.05,.12,.12,10122296,8),U.cyl(D[0],D[1]+.3,D[2],.14,.02,.12,10122296,8),U.bar(u.at(C/100*d,I/100*f+o-.2,.05),[D[0],D[1]-.28,D[2]],.025,10122296,5)}),s.solid.lit(3.2,U=>U.cyl(D[0],D[1]-.22,D[2],.085,.11,.52,16760944,8)),s.lights.push([D[0]+u.nx*.6,D[2]+u.nz*.6,4.2,16756832,.8]),s.halos?.push([D[0],D[1],D[2],.9,16757865])}if(c.hang)for(let[C,I]of c.hang){let D=R(I);D&&ys(s,...u.at(C/100*d,D,I<40?1.35:1),.3)}if(c.blade){let[C,I,D,U]=c.blade,z=R(I),Y=(U-I)/100*f;if(z&&R(U-1)&&A.length>=4){let B=u.ry,q=(C+D)/200*d,Q=(D-C)/100*d,pt=[v(C),M(I),v(D),M(U)];h.as(tf,255,0,0,()=>{for(let lt of[-1,1]){let H=q+lt*.13,tt=u.at(H,z,.25),nt=u.at(H,z,.25+Q*1.15);lt>0?h.quad(nt,tt,[tt[0],z+Y,tt[2]],[nt[0],z+Y,nt[2]],16777215,pt):h.quad(tt,nt,[nt[0],z+Y,nt[2]],[tt[0],z+Y,tt[2]],16777215,pt)}}),E.box(...u.at(q,z,.25+Q*.575),.24,Y,Q*1.1,1708576,B),s.lights.push([...u.g(q,2.2),6,c.neon,1.5])}}for(let C=.5;C<d/2.4;C++)s.lights.push([...u.g(C*2.4,1.5),3.4,c.glow,.5]);return T}function f0(s,t,e,n,i,r){let o=Sa[i],l=s.sheets[o.sheet],[a,c,h,u]=r,[d,f,p,m]=o.at,g=S=>d+(p-d)*S/100,x=S=>f+(m-f)*S/100,_=[0];for(let S=1;S<t.length;S++)_.push(_[S-1]+mt(t[S][0]-t[S-1][0],t[S][1]-t[S-1][1]));let b=_.at(-1),w=[g(a),x(c),g(h),x(u)].map(S=>me(S*255)),y=[(g(h)-g(a))/b,(x(u)-x(c))/(n-e)];l.soft=!1,l.as(ef,0,me(y[0]*2550),me(y[1]*2550),()=>{for(let S=1;S<t.length;S++){let v=t[S-1],M=t[S],T=J(g(a),g(h),_[S-1]/b),A=J(g(a),g(h),_[S]/b),E=w[3]/255;l.quad([v[0],e,v[1]],[M[0],e,M[1]],[M[0],n,M[1]],[v[0],n,v[1]],w[0]<<16|w[1]<<8|w[2],[T,x(c),A,x(u)],[E,E,E,E])}}),l.soft=!0}function T_(s,t,e,n,i,r,o){s.metal(()=>{for(let h=0;h<=9;h++)s.bar(t.at(e,i,.06+h*1.02/9),t.at(n,i,.06+h*1.02/9),.018,1381148,3);for(let h of[e,n])s.box(...t.at(h,i-.09,1.02/2+.06),.05,.1,1.02,1381148,t.ry);s.box(...t.at((e+n)/2,i-.09,1.02+.06),n-e,.1,.05,1381148,t.ry);for(let h of[.5,.98]){s.bar(t.at(e,i+h,1.02+.06),t.at(n,i+h,1.02+.06),.02,1381148,4);for(let u of[e,n])s.bar(t.at(u,i+h,.04),t.at(u,i+h,1.02+.06),.02,1381148,4)}let c=st(3,me((n-e)/.34));for(let h=0;h<=c;h++){let u=J(e,n,h/c);s.bar(t.at(u,i,1.02+.06),t.at(u,i+.98,1.02+.06),.012,1381148,3)}for(let h of[e+.1,n-.1])s.bar(t.at(h,i-.75,.05),t.at(h,i-.05,1.02*.85),.022,1381148,4);if(o){let h=o-i,u=n-e,d=r?e+u*.18:n-u*.18,f=r?e+u*.82:n-u*.82;for(let p of[.34,.78])s.bar(t.at(d,i,p),t.at(f,o,p),.03,1381148,4),s.bar(t.at(d,i+.8,p),t.at(f,o+.8,p),.014,1381148,3);for(let p=1;p<9;p++){let m=p/9;s.box(...t.at(J(d,f,m),i+h*m,.56),.24,.025,.44,1381148,t.ry)}}},.35)}function ys(s,t,e,n,i=.26,r=16730666){s.solid.lit(2.6,o=>{o.cyl(t,e-i*.72,n,i*.62,i,i*.62,r,12,!1),o.cyl(t,e-i*.1,n,i,i,i*.2,r,12,!1),o.cyl(t,e+i*.1,n,i,i*.62,i*.62,r,12,!1)});for(let o of[-1,1])s.solid.box(t,e+(o>0?i*.7:-i*.86),n,i*.8,i*.16,i*.8,8018466);s.solid.bar([t,e+i*.8,n],[t,e+i*2,n],.008,1380890,3),s.solid.bar([t,e-i*1.6,n],[t,e-i*.8,n],.012,14196800,3),s.lights.push([t,n,3.2,r,.55]),s.halos?.push([t,e,n,i*4.2,r])}var wa=2.7,_s=2.7,A_=[16777215,15915453,13226726,14723218,12175300,14272480,11056338,15780260],E_=[4022920,3102048,4872838,3493994,5925500,2902602],C_=()=>ee(A_),d0=()=>ee(E_),bs=(s,t,e,n,i=0)=>{let r=N(i),o=O(i),l=(a,c)=>[s+a*e/2*o+c*n/2*r,t-a*e/2*r+c*n/2*o];return[l(-1,1),l(1,1),l(1,-1),l(-1,-1)]},Jc=(s,t,e,n,i=0)=>Array.from({length:n},(r,o)=>{let l=i+o/n*et;return[s+N(l)*e,t+O(l)*e]});function Zn(s,t,e,n,{kind:i=va,color:r=16777215,seed:o=ge(k(255)),lit:l=1,cw:a=i===Pn?1.7:wa,ch:c=i===Pn?3.3:_s,skip:h}={}){let u=st(1,me((n-e)/c));s.as(i,o,me(l*128),0,()=>t.forEach((d,f)=>{if(h?.includes(f))return;let p=t[(f+1)%t.length],m=st(1,me(mt(p[0]-d[0],p[1]-d[1])/a));s.wall(d,p,e,n,[f*37,0,f*37+m,u],r)}))}function bi(s,t,e,n=4869468){s.as(Wc,0,0,0,()=>s.roof(t,e,n))}function ni(s,t,e,n,i,r,o=.35){t.forEach((l,a)=>{let c=t[(a+1)%t.length],h=mt(c[0]-l[0],c[1]-l[1]),u=(c[0]-l[0])/h,d=(c[1]-l[1])/h,f=(i-o)/2;s.box((l[0]+c[0])/2-d*f,e,(l[1]+c[1])/2+u*f,h+i*2,n,o+i,r,te(-d,u))})}function p0(s,t,e,n,i=1){for(let r=0;r<4;r++){let o=(r+.5)*Z/2;s.bar([t+N(o)*1.15*i,e,n+O(o)*1.15*i],[t+N(o)*.95*i,e+2.1*i,n+O(o)*.95*i],.07*i,2828082,4)}s.box(t,e+2.02*i,n,2.3*i,.12*i,2.3*i,2828082,Z/4),s.as($e,3,0,0,()=>s.cyl(t,e+2.14*i,n,1.16*i,1.08*i,2.2*i,8215108,14));for(let r of[.4,1.1,1.8])s.cyl(t,e+(2.14+r)*i,n,1.19*i,1.19*i,.05*i,2828082,14,!1);s.cyl(t,e+4.34*i,n,1.3*i,.05,1*i,4930116,14)}function es(s,t,e,n,i,r=!0){if(s.metal(()=>{s.cyl(t,e,n,.16,.04,i,3818072,6);for(let o=1;o<4;o++)s.box(t,e+i*o/4,n,1.5-o*.35,.05,.05,3818072,o)}),r){s.lit(9,()=>s.cyl(t,e+i,n,.16,.16,.3,16726568,6),2);for(let o of[.5])s.lit(5,()=>s.cyl(t,e+i*o,n,.2,.2,.2,16726568,6),2)}}function R_(s,t,e,n,i,r=1){s.box(t,e,n,1.5*r,.95*r,1.1*r,8160404,i),s.box(t,e+.95*r,n,1.3*r,.08,.9*r,4870240,i),s.cyl(t,e+1.02*r,n,.36*r,.36*r,.05,2238003,12);for(let o=0;o<4;o++)s.box(t,e+(.16+o*.18)*r,n,1.53*r,.05,1.13*r,5660012,i)}function I_(s,t,e,n,i,r=2.2){s.box(t,e,n,r,.35,1.5,4867158,i),s.lit(1.5,()=>s.box(t,e+.35,n,r-.25,.34,1.25,ee([16766362,16770751,10479359]),i,.35))}function P_(s,t,e,n,i){s.as($e,1,0,0,()=>s.box(t,e,n,2.4,2.5,2.9,7031368,i)),s.box(t,e+2.5,n,2.7,.18,3.2,3420220,i);let r=N(i),o=O(i);s.box(t+r*1.47,e,n+o*1.47,.95,2,.08,4151892,i),s.lit(6,()=>s.box(t+r*1.55,e+2.12,n+o*1.55,.3,.12,.14,16765578,i))}function L_(s,t,e,n,i,r,o,l){let a=N(r),c=O(r),h=(d,f)=>[e+d*c+f*a,i-d*a+f*c];t.as($e,3,0,0,()=>t.box(e,n,i,o,.1,l,8018500,r));for(let[d,f]of[[-o/2+.5,-l/2+.5],[o/2-.5,-l/2+.5],[-o/2+.5,l/2-.5],[o/2-.5,l/2-.5]]){let[p,m]=h(d,f);t.box(p,n+.1,m,.8,.55,.8,5915192,r),s.trees.push([p,n+.35,m,k(.55,.85)]),t.bar([p,n+.6,m],[p,n+2.6,m],.03,2828082,4)}let u=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,f])=>h(d*(o/2-.5),f*(l/2-.5)));for(let d=0;d<4;d++){let f=u[d],p=u[(d+1)%4];for(let m=1;m<6;m++){let g=m/6,x=n+2.6-.9*g*(1-g);s.bulbs.push({x:J(f[0],p[0],g),y:x,z:J(f[1],p[1],g),size:.9,on:1})}}t.box(...[h(0,0)].flatMap(([d,f])=>[d,n+.1,f]),1.6,.42,.7,11553338,r)}function D_(s,t,e,n,i,r,o){s.box(t,e,n,r+1.6,.25,o+1.6,12169896,i),s.lit(1.2,()=>s.box(t,e+.1,n,r,.17,o,3135720,i),0)}function N_(s,t,e,n,i){s.cyl(t,e,n,i,i,.5,3752271,24),s.lit(3,()=>{for(let r=0;r<12;r++){let o=r/12*et;s.box(t+N(o)*(i-.3),e+.5,n+O(o)*(i-.3),.25,.12,.25,16769162)}},0),s.box(t-.9,e+.5,n,.35,.03,2.6,15921906),s.box(t+.9,e+.5,n,.35,.03,2.6,15921906),s.box(t,e+.5,n,1.8,.03,.35,15921906)}function dr(s,t,e,n,i,r,o,{busy:l=1}={}){let a=s.solid,c=N(o),h=O(o),u=(m,g)=>[t+m*i*h+g*r*c,n-m*i*c+g*r*h],d=[[-.27,-.25],[.27,-.25],[-.27,.27],[.27,.27],[0,0]],f=(m,g=ge(k(d.length)))=>{if(!d.length)return;let[x,_]=u(...d.splice(g%d.length,1)[0]);m(x,_)};if(ut(i,r)<4)return;let p=ut(i,r)>8.5;p&&k()<.24*l?f((m,g)=>D_(a,m,e,g,o,3.4,2),4):p&&k()<.4*l&&f((m,g)=>L_(s,a,m,e,g,o,4.4,4),4),k()<.62&&f((m,g)=>p0(a,m,e,g,ut(1,ut(i,r)/9))),f((m,g)=>P_(a,m,e,g,o+(k()>.5?Z:0))),k()<.6&&f((m,g)=>I_(a,m,e,g,o));for(let m=0;m<3;m++)k()<.75&&f((g,x)=>R_(a,g,e,x,o+(k()>.5?Z/2:0),k(.8,1.1)));for(let m=0;m<3;m++){let[g,x]=u(k(-.4,.4),k(-.4,.4));a.cyl(g,e,x,.09,.09,.7,6975616,6),a.cyl(g,e+.66,x,.2,.12,.16,6975616,8)}if(k()<.35){let[m,g]=u(k(-.3,.3),k(-.3,.3));es(a,m,e,g,k(3,6),!1)}}function so(s,t,e,n,i,r,{legs:o=1.4,glow:l=1,drop:a=0}={}){let c=io[t],h=r*c.ratio,u=e.at(n-h/2,i+o,0),d=e.at(n+h/2,i+o,0),f=s.solid;s.signs.as(9,me(200*l),1,0,()=>{s.signs.quad(u,d,[d[0],d[1]+r,d[2]],[u[0],u[1]+r,u[2]],16777215,c.uv);let[x,_,b,w]=c.uv,y=.12,S=e.at(n+h/2,i+o,-y),v=e.at(n-h/2,i+o,-y);s.signs.quad(S,v,[v[0],v[1]+r,v[2]],[S[0],S[1]+r,S[2]],3158074,[x,_,x,_])});let p=st(2,me(h/2.6));for(let x=0;x<=p;x++){let _=n-h/2+h*x/p;f.bar(e.at(_,i-a,-.1),e.at(_,i+o+r,-.1),.05,1841702,4),f.bar(e.at(_,i-a,-1.6),e.at(_,i+o+r*.8,-.12),.04,1841702,4)}for(let x of[0,r*.5,r])f.bar(e.at(n-h/2,i+o+x,-.1),e.at(n+h/2,i+o+x,-.1),.045,1841702,4);let[m,,g]=e.at(n,i,1);s.halos.push([m,i+o+r/2,g,r*3.4,16734810])}function ns(s,t,e,n,i,r,{z:o=.16,out:l=!1,glow:a=1,depth:c=.18,stain:h=!0}={}){let u=io[t];if(!u)return;let d=r*u.ratio,f=s.solid,p=s.signs,m=me(200*a);if(l){let g=o+.2,x=g+d;f.box(...e.at(n,i-.05,(g+x)/2),c,r+.1,d+.1,1512220,e.ry),p.as(9,m,1,0,()=>{for(let _ of[-1,1]){let b=n+_*(c/2+.012),w=e.at(b,i,g),y=e.at(b,i,x);_>0?p.quad(y,w,[w[0],i+r,w[2]],[y[0],i+r,y[2]],16777215,u.uv):p.quad(w,y,[y[0],i+r,y[2]],[w[0],i+r,w[2]],16777215,u.uv)}});for(let _ of[.12,.88])f.bar(e.at(n,i+r*_,0),e.at(n,i+r*_,g),.03,1512220,4)}else{f.box(...e.at(n,i-.06,o),d+.12,r+.12,c,1512220,e.ry);let g=e.at(n-d/2,i,o+c/2+.012),x=e.at(n+d/2,i,o+c/2+.012);p.as(9,m,1,0,()=>p.quad(g,x,[x[0],i+r,x[2]],[g[0],i+r,g[2]],16777215,u.uv))}if(h){let[g,x]=e.g(n,l?1.6:1.4);s.lights.push([g,x,ft(r*3,3,7),u.ink||16751216,.8*ft(1.4-i*.05,.4,1.2)])}}function Ma(s,t,e,n,i,r,o,l,{seed:a=ge(k(255)),base:c=!0,busy:h=1}={}){let u=s.solid,d=bs(t,e,n,i,o),f=4869468,p=0;if(c&&(Zn(u,bs(t,e,n+.5,i+.5,o),0,4.2,{kind:Pn,color:6969930,seed:a+3,lit:1.5,cw:2.4,ch:4.2}),ni(u,bs(t,e,n+.5,i+.5,o),4,.5,.3,5853278),p=4.2),l==="deco"){let m=C_(),g=new Xt(m).multiplyScalar(.62).getHex(),x=r>70?4:r>38?3:2,_=[.56,.8,.92,1].slice(4-x),b=n,w=i;for(let v=0;v<x;v++){let M=p+(r-4.2)*(v?_[v]-_[v-1]:_[0]),T=bs(t,e,b,w,o),A=st(1,me((M-p)/_s))*_s;Zn(u,T,p,p+A,{color:m,seed:a+v});for(let[E,R]of T)u.box(E,p,R,.9,A+.9,.9,g,o);p+=A,ni(u,T,p-.35,.75,.28,g),bi(u,T,p,f),u.lit(2.2,()=>ni(u,bs(t,e,b-.2,w-.2,o),p+.42,.07,0,v%2?16761466:16769200,.12)),v<x-1&&(b=st(4.5,me(b*.74/wa)*wa),w=st(4.5,me(w*.74/wa)*wa))}let y=ee([16763274,16756896,11134719,16769720]),S=ut(b,w)*.72;for(let v=0;v<3&&r>30;v++){let M=S*(1-v*.27),T=1.6+r*.018;u.as($e,0,34,0,()=>u.box(t,p,e,M,T,M,y,o,.94)),u.box(t,p+T-.1,e,M*1.06,.24,M*1.06,g,o),p+=T}r>30?(s.halos.push([t,p-1,e,r*.22,y]),r>60?(u.metal(()=>u.cyl(t,p,e,.7,.08,r*.16,13226722,8)),es(u,t,p+r*.13,e,r*.06)):p0(u,t,p,e,.8)):dr(s,t,p,e,b,w,o,{busy:h})}else if(l==="slab"){let m=d0(),g=st(2,me((r-p)/3.3))*3.3;Zn(u,d,p,p+g,{kind:Pn,color:m,seed:a}),p+=g,ni(u,d,p-.2,1.2,.1,3752794),bi(u,d,p+.1,f);for(let[_,b]of d)u.metal(()=>u.box(_,4.2,b,.35,p-3.4,.35,9082540,o));let x=k();u.box(t,p,e,n*.5,2.6,i*.42,3818072,o),x<.3?N_(u,t,p+2.6,e,ut(n,i)*.36):x<.62?(u.lit(2.4,()=>ni(u,d,p+1.02,.12,.12,ee([7008511,16743120,16760922,10128127]),.14)),es(u,t,p+2.6,e,r*.14)):(Zn(u,bs(t,e,n*.62,i*.6,o),p,p+6.6,{kind:Pn,color:m,seed:a+9}),bi(u,bs(t,e,n*.62,i*.6,o),p+6.6,f),es(u,t,p+6.6,e,r*.1))}else if(l==="crown"){let g=me(r*.66/_s)*_s;Zn(u,d,p,p+g,{color:14276324,seed:a});for(let[b,w]of d)u.metal(()=>u.box(b,p,w,1,g+1.4,1,12107986,o));p+=g,bi(u,d,p,f),ni(u,d,p-.3,.8,.3,9212840);let x=ut(n,i)*.86,_=6;for(let b=0;b<_;b++){let w=r*.047*(1+b*.12),y=x*(1-(b/_)**1.5*.86),S=x*(1-((b+1)/_)**1.5*.86);u.metal(()=>u.box(t,p,e,y,w,y,11450572,o,S/y),.85);for(let v=0;v<4;v++){let M=o+v*Z/2,T=N(M),A=O(M),E=(y+S)/4+.04,R=st(1,4-ge(b*.6));for(let C=0;C<R;C++){let I=(C-(R-1)/2)*y/(R+.4),D=t+T*E+O(M)*I,U=e+A*E-N(M)*I,z=y/(R+1)*.34;u.lit(3.4,()=>u.tri([D-O(M)*z,p+w*.12,U+N(M)*z],[D+O(M)*z,p+w*.12,U-N(M)*z],[D,p+w*.86,U],[0,0],[1,0],[.5,1],16770740))}}p+=w}u.metal(()=>u.cyl(t,p,e,x*.07,.05,r*.2,14279410,8)),es(u,t,p+r*.16,e,r*.06),s.halos.push([t,p-r*.1,e,r*.26,16769200])}else if(l==="round"){let m=d0(),g=ut(n,i)*.52,x=me((r-p)/3.3)*3.3,_=Jc(t,e,g,18);Zn(u,_,p,p+x,{kind:Pn,color:m,seed:a,cw:g*et/18/2}),p+=x;for(let b=1;b<5;b++)ni(u,Jc(t,e,g,18),4.2+x*b/5,.4,.25,10135228);bi(u,_,p,f),u.cyl(t,p,e,g*1.12,g*1.12,.6,9082024,24),u.lit(3,()=>u.cyl(t,p-.16,e,g*1.06,g*1.06,.14,11071743,24)),u.cyl(t,p+.6,e,g*.5,g*.4,3,4805226,16),es(u,t,p+3.6,e,r*.13),s.halos.push([t,p,e,r*.18,9430783])}else{let m=ee([14719114,14192504,15780260,13215904]),g=st(2,me((r-p)/_s))*_s;Zn(u,d,p,p+g,{color:m,seed:a,lit:1.1}),p+=g,ni(u,d,p-.5,1.25,.4,6965834),bi(u,d,p+.12,f);for(let x=1;x<3;x++)ni(u,d,4.2+ge(g/_s*x/3)*_s-.15,.3,.14,10123888);dr(s,t,p+.12,e,n-1,i-1,o,{busy:h})}return p}var pi=5.7,jc=Object.keys(Cn);function U_(s,t,e,n,i=!0){let r=s.solid,o=N(n),l=O(n),a=1712176;r.metal(()=>{r.cyl(t,0,e,.24,.2,.16,a,10),r.cyl(t,.16,e,.16,.1,.62,a,10),r.cyl(t,.78,e,.075,.05,3.1,a,8),r.cyl(t,2.1,e,.1,.1,.07,10122296,8),r.cyl(t,3.84,e,.05,.015,.42,10122296,6);for(let c of i?[-1,1]:[1]){let h=[];for(let u=0;u<=6;u++){let d=u/6*Z;h.push([t+o*c*(.31-.31*O(d)),3.72+.34*N(d),e+l*c*(.31-.31*O(d))])}r.tube(h,.026,a,5)}},.4);for(let c of i?[-1,1]:[1]){let h=t+o*c*.62,u=e+l*c*.62;r.metal(()=>{r.cyl(h,3.62,u,.13,.05,.12,a,8),r.cyl(h,3.2,u,.04,.08,.06,a,8)},.4),r.lit(4.2,()=>r.at(new Vt(.15,12,9),h,3.42,u,16763012)),s.halos.push([h,3.42,u,1.25,16758888])}s.lights.push([t,e,6.6,16754514,1]),s.block(t,e,.22)}function ro(s,t,e,n){let i=s.solid,r=N(n),o=O(n),l=(a,c)=>[t+a*o+c*r,e-a*r+c*o];for(let a=0;a<4;a++){let[c,h]=l(0,-.18+a*.13);i.box(c,.43,h,1.7,.045,.105,8015664,n)}for(let a=0;a<3;a++){let[c,h]=l(0,-.27-a*.035);i.box(c,.56+a*.14,h,1.7,.1,.035,8015664,n)}i.metal(()=>{for(let a of[-.7,.7]){let[c,h]=l(a,0),[u,d]=l(a,-.28);i.box(c,0,h,.06,.43,.44,1712176,n),i.box(u,.4,d,.06,.56,.06,1712176,n)}},.35),s.block(t,e,.75)}function m0(s,t,e,n,i=!0){let r=s.solid;r.as($e,2,0,0,()=>r.box(t,0,e,1.24,.5,1.24,6051176,n)),r.box(t,.5,e,1.36,.07,1.36,8221832,n),r.box(t,.5,e,1.02,.09,1.02,2759960,n),i?s.saplings.push([t,.55,e,k(.9,1.2)]):Si(s,t,.56,e,.46),s.block(t,e,.82)}function Si(s,t,e,n,i,r=[16738954,16765018,16777215,12614399,16747082]){let o=s.solid,l=ee(r),a=ut(1,st(.42,i/.4)),c=me(9+10*a),h=[0,1,0];o.as(Ui,0,0,0,()=>{for(let u=0;u<c*1.5;u++){let d=k(et),f=Math.sqrt(k())*i,p=t+N(d)*f,m=n+O(d)*f,g=k(et),x=k(.12,.2)*a,_=.026*a,b=k(.08,.2)*a,w=ee([4160058,5607498,3105330]),y=[p-O(g)*_,e,m+N(g)*_],S=[p+O(g)*_,e,m-N(g)*_],v=[p+N(g)*x*.7,e+b,m+O(g)*x*.7];o.tri(y,S,v,[0,0],[1,0],[.5,1],w,h,h,h),o.tri(S,y,v,[0,0],[1,0],[.5,1],w,h,h,h)}for(let u=0;u<c;u++){let d=k(et),f=Math.sqrt(k())*i*.94,p=t+N(d)*f,m=n+O(d)*f,g=e+k(.13,.27)*a,x=k(.055,.085)*a,_=k()>.25?l:ee(r),b=k(-.5,.5),w=k(-.5,.5),y=k(et);o.bar([p,e,m],[p,g,m],.005*a,4160058,3);for(let S=0;S<5;S++){let v=y+S/5*et,M=(T,A)=>[p+N(T)*A,g+(N(T)*b+O(T)*w)*A+.012*a*(A>x*.6?1:0),m+O(T)*A];o.quad(M(v-.5,x*.8),M(v,x*1.25),M(v+.5,x*.8),M(v,x*.18),_)}o.at(new ir(x*.3,0),p,g+.01*a,m,_===16765018?9062938:16762938)}})}function g0(s,t,e){s.metal(()=>{s.cyl(t,0,e,.24,.27,.8,1385245,14),s.cyl(t,.8,e,.3,.27,.09,989204,14);for(let n of[.2,.6])s.cyl(t,n,e,.276,.276,.03,4872784,14,!1)},.3)}function F_(s,t,e){s.cyl(t,0,e,.17,.15,.08,12858410,10),s.cyl(t,.08,e,.115,.115,.46,12858410,10),s.cyl(t,.54,e,.14,.03,.16,14174266,10);for(let n of[-1,1])s.at(new tn(.06,.06,.12,8),t+n*.14,.38,e,14174266,0,0,Z/2)}function x0(s,t,e,n){let i=s.solid;i.box(t,0,e,1,.12,1,8002080,n),i.box(t,2.36,e,1.08,.3,1.08,10100776,n),i.lit(2.6,()=>i.box(t,2.3,e,.8,.07,.8,16773328,n));let r=N(n),o=O(n),l=(a,c)=>[t+a*o+c*r,e-a*r+c*o];for(let[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let[h,u]=l(a*.45,c*.45);i.box(h,.1,u,.1,2.3,.1,10100776,n)}{let[a,c]=l(0,-.45);i.lit(.5,()=>i.box(a,.12,c,.8,2.2,.03,16767392,n));let[h,u]=l(0,-.34);i.box(h,1.05,u,.34,.52,.16,2106414,n)}for(let a of[-1,1])for(let c=0;c<4;c++){let[h,u]=l(a*.46,0);i.box(h,.5+c*.5,u,.03,.03,.86,10100776,n)}s.lights.push([t,e,3.4,16767392,.9]),s.block(t,e,.72)}function v0(s,t,e,n){let i=s.solid,r=N(n),o=O(n),l=(a,c)=>[t+a*o+c*r,e-a*r+c*o];i.box(t,0,e,2.3,.95,1.15,2314346,n),i.box(t,2.35,e,2.9,.16,1.9,1521224,n),i.lit(1.7,()=>{let[a,c]=l(0,-.42);i.box(a,.95,c,2.2,1.4,.1,16766106,n)});for(let a of[-1,1]){let[c,h]=l(a*1.1,-.1);i.box(c,.95,h,.1,1.42,1,2314346,n)}for(let a=0;a<14;a++){let[c,h]=l(-.95+a%7*.31,.34-ge(a/7)*.3);i.box(c,.95+ge(a/7)*.22,h,.26,.03,.22,ee([15919832,14174266,3832512,15253578,4889194]),n)}s.lights.push([...l(0,1.3),4.4,16763008,1.1]),s.block(t,e,1.35)}function O_(s,t,e,n,i=ge(k(4)),r=2.7){let o=s.solid,l=N(n),a=O(n),c=(f,p,m=0)=>[t+f*a+p*l,m,e-f*l+p*a],h=[11872816,2911058,12745252,5913228,2775700][ge(k(5))],u=1.35;for(let[f,p]of[[-r/2,-.62],[r/2,-.62],[r/2,.62],[-r/2,.62]])o.bar(c(f,p,0),c(f,p,p>0?2.25:2.65),.04,5913128,5);let d=9;for(let f=0;f<d;f++){let p=-r/2-.18+(r+.36)*f/d,m=-r/2-.18+(r+.36)*(f+1)/d,g=f%2?16181970:h;o.quad(c(p,1.05,2.12),c(m,1.05,2.12),c(m,-.75,2.78),c(p,-.75,2.78),g),o.quad(c(p,1.05,1.9),c(m,1.05,1.9),c(m,1.05,2.12),c(p,1.05,2.12),g),o.quad(c(m,1.05,2.1),c(p,1.05,2.1),c(p,-.75,2.76),c(m,-.75,2.76),6967366)}if(o.as($e,3,0,0,()=>o.box(...c(0,.12,0),r,.82,u*.72,8214072,n)),o.box(...c(0,.12,.82),r+.12,.06,u*.8,10120776,n),i===0)for(let f=0;f<5;f++)for(let p=0;p<7;p++){let[m,,g]=c(-r/2+.34+f*.5+k(-.1,.1),.12+k(-.38,.38));o.at(new _n(.075,1),m,.95+k(.08),g,[15233578,12724778,15254074,8041018,9058938][f])}else if(i===1){for(let f=0;f<4;f++){let[p,,m]=c(-r/2+.42+f*.62,.1);o.cyl(p,.88,m,.24,.24,.16,12158282,14),o.cyl(p,1.04,m,.25,.25,.05,14198882,14),s.steam.push([p,1.12,m,.5])}for(let f=0;f<6;f++){let[p,,m]=c(-r/2+.3+f*.42,.46);o.cyl(p,.88,m,.06,.08,.07,15919832,10)}}else if(i===2)for(let f=0;f<9;f++){let[p,,m]=c(-r/2+.26+f*.27,.1+k(-.3,.3)),g=k(.12,.42);o.metal(()=>o.cyl(p,.88,m,k(.05,.1),k(.03,.08),g,ee([13145658,9067056,4881034,11581124]),9),.6)}else for(let f=0;f<4;f++){let[p,,m]=c(-r/2+.4+f*.62,.1);o.cyl(p,.88,m,.14,.18,.24,6978186,10),Si(s,p,1.06,m,.17)}for(let f of[-.75,.75])ys(s,...c(f,.86,1.86),.15,i===0?16752704:16730666);s.lights.push([...(f=>[f[0],f[2]])(c(0,1.2)),4,16754784,1]),s.block(...(f=>[f[0],f[2]])(c(-r/4,.1)),.85),s.block(...(f=>[f[0],f[2]])(c(r/4,.1)),.85)}function y0(s,t,e,n,i){let r=N(n),o=O(n),l=(a,c)=>[t+a*r,c,e+a*o];s.metal(()=>{for(let a of[-.52,.52]){let c=[];for(let h=0;h<=16;h++){let u=h/16*et;c.push(l(a+N(u)*.32,.34+O(u)*.32))}s.tube(c,.018,1382175,4);for(let h=0;h<4;h++){let u=h/4*Z;s.bar(l(a+N(u)*.31,.34+O(u)*.31),l(a-N(u)*.31,.34-O(u)*.31),.004,10134192,3)}}for(let[a,c]of[[[-.52,.34],[-.18,.8]],[[-.18,.8],[.36,.78]],[[-.1,.36],[.36,.78]],[[-.1,.36],[-.18,.86]],[[-.52,.34],[-.1,.36]],[[.36,.78],[.52,.34]],[[.36,.78],[.32,.98]]])s.bar(l(...a),l(...c),.017,i,5)},.6),s.box(...l(-.2,.88),.1,.05,.24,2759188,n),s.bar([t+.32*r-.2*o,.98,e+.32*o+.2*r],[t+.32*r+.2*o,.98,e+.32*o-.2*r],.014,1382175,4)}function z_(s,t,e,n=1,i=12,r=!1){let o=[];for(let a=0;a<=i;a++){let c=a/i;o.push([J(t[0],e[0],c),J(t[1],e[1],c)-n*4*c*(1-c),J(t[2],e[2],c)])}s.solid.tube(o,.012,790298,3);let l=[16734810,16760906,5951743,8060826,16747224];for(let a=1;a<i;a++){let[c,h,u]=o[a];if(r){let d=o[a+1],f=l[a%5];s.solid.tri([c,h-.02,u],[J(c,d[0],.7),J(h,d[1],.7)-.02,J(u,d[2],.7)],[J(c,d[0],.35),h-.5,J(u,d[2],.35)],[0,0],[1,0],[.5,1],f)}else s.bulbs.push({x:c,y:h-.1,z:u,size:1,on:1})}}var k_={school:["pale","green","brick"],lab:["green","pale","brick"],city:["brick","market","pale"],sacramento:["brick","marigold","green"],court:["pale","brick","green"],fits:["green","pale","brick"],food:["market","brick","pale"],quiet:["green","pale","brick"]},_0={school:["books","choco"],lab:["matcha","late"],city:["karaoke","games","greed"],sacramento:["taxi","antiques"],court:["kicks","gym"],fits:["cuts","kicks"],food:["noodles","jollof","fries"],quiet:["books","matcha"]},B_={city:["karaokeUp","jazz"],food:["noodlesUp","barUp"],sacramento:["marigoldUp","hotelUp"],fits:["jazz","hotelUp"],court:["parkUp","barUp"]},G_=[["green",4,16777215],["pale",4,15133951],["marigold",4,16777215],["brick",5,16771288],["pale",5,16770256],["green",5,15267071],["brick",4,16777215],["brick",4,15786239]];function b0(s,t){Ze(41);let e=s.solid;jc.forEach((n,i)=>{let r=jc[(i+1)%8],o=xe(n)+Z/8,[l,a,c]=G_[i],h=18.4,u=29.4;{let d=wt(n,h,pi),f=wt(n,u,pi),p=wt(r,h,-pi),m=wt(r,u,-pi),g=vs(s,f,d,l,{floors:a,tint:c});vs(s,p,m,l,{floors:a,tint:c});let x=[],[_,b]=Ve(o,17.35);for(let A=0;A<=6;A++){let E=A/6;x.push([(1-E)**2*d[0]+2*E*(1-E)*_+E*E*p[0],(1-E)**2*d[1]+2*E*(1-E)*b+E*E*p[1]])}let w=u0(l).side;for(let A=0;A<6;A++)Zn(e,[x[A],x[A+1]],0,g,{skip:[1],color:l==="pale"?15912376:l==="green"?10139820:l==="marigold"?9417900:14719626,seed:i*9+4,cw:.7});for(let A=0;A<6;A++){let[E,R]=[x[A],x[A+1]],C=mt(R[0]-E[0],R[1]-E[1]),I=te(-(R[1]-E[1])/C,(R[0]-E[0])/C),D=(E[0]+R[0])/2,U=(E[1]+R[1])/2,z=-(R[1]-E[1])/C,Y=(R[0]-E[0])/C;for(let[B,q,Q,pt]of[[g-1.3,1.3,.34,w],[4.6,.34,.3,9075312],[g*.5,.22,.2,w],[0,.7,.14,3814980]])e.box(D+z*Q/2,B,U+Y*Q/2,C+.12,q,Q+.2,pt,I);e.metal(()=>e.box(E[0]+z*.08,.7,E[1]+Y*.08,.12,3.9,.14,2760742,I),.4)}{let A=x.map(([E,R],C)=>{let I=x[ut(6,C+1)],D=x[st(0,C-1)],U=mt(I[0]-D[0],I[1]-D[1]);return[E-(I[1]-D[1])/U*.05,R+(I[0]-D[0])/U*.05]});f0(s,A,.7,4.6,...[["green",[63,3,98,20.6]],["pale",[10,5.5,43,20.6]],["brick",[52,5.8,94,20.4]],["green",[8,3,40,20.6]],["pale",[63,5.5,91,20.6]],["brick",[44,5.8,88,20.4]],["green",[63,3,98,20.6]],["brick",[52,5.8,94,20.4]]][i])}let y=di(f,m);Zn(e,[m,f],0,g,{skip:[1],color:13217960,seed:i+90}),bi(e,[f,...x.slice().reverse().reverse(),m].map(A=>A),g-.35,4409174);let[S,v]=Ve(o,26.4);dr(s,S,g-.35,v,8,6.5,-o),s.corners[i]={am:o,h:g,nose:Ve(o,17.9),A0:d,D0:p};let[M,T]=Ve(o,16.6);s.lights.push([M,T,6,16756832,1.2]),s.noses.push([...Ve(o,24.6),6.2])}for(let[d,f]of[[n,1],[r,-1]]){let p=t[d]-2.2,m=u+.02,g=f>0?0:1;for(;p-m>6.6;){let x=k_[d],_=x[(g+(f>0?0:1))%x.length],b=_==="market"||_==="marigold"?10.6:9.3,w=p-m,y=w<b*1.55?w:b,S=m+y,v=ft(ge(k(3,6.4)),2,6),M=wt(d,m,f*pi),T=wt(d,S,f*pi),[A,E]=f>0?[T,M]:[M,T],R=ut(9.5,m*.4142-pi-.25),C=ut(9.5,S*.4142-pi-.25),I=wt(d,m,f*(pi+R)),D=wt(d,S,f*(pi+C)),U=f>0?[T,M,I,D]:[M,T,D,I],z=vs(s,A,E,_,{floors:_==="market"?1+g%2:_==="marigold"?3:v,tint:ee([16777215,16772830,15265023,16774374])});Zn(e,U,0,z,{skip:[0],color:ee([14196880,13220016,11056324]),seed:ge(k(255)),lit:.8}),bi(e,U,z-.3,ee([4409174,4867152,3951182])),ni(e,U,z-.35,.62,.02,4867152,.3);let[Y,B]=wt(d,(m+S)/2,f*(pi+(R+C)/4));ut(R,C)>4&&dr(s,Y,z-.3,B,y*.86,ut(R,C)*.72,-xe(d)+Z/2);let q=di(A,E),Q=_0[d][g%_0[d].length],pt=B_[d]?.[g%2];pt&&_!=="pale"?ns(s,pt,q,f>0?q.w-.7:.7,5.6,4.6,{out:!0}):_!=="pale"&&ns(s,Kc(i*3+g),q,f>0?q.w-.7:.7,5.4,3.6,{out:!0}),_!=="market"?ns(s,Q,q,q.w/2,z*(_==="marigold"?.99:.31)+(_==="marigold"?.4:0),1,{z:.42}):so(s,Q,q,q.w/2,z-.2,1.7),s.houses.push({key:d,e:f,s:m,s2:S,h:z}),m=S+.02,g++}}});for(let n of jc){let i=xe(n),r=t[n]-3,o=0;for(let l=17.2;l<r;l+=5.1,o++)for(let a of[-1,1]){let[c,h]=wt(n,l,a*4.72),u=-i+(a>0?Z/2:-Z/2)+Z,d=(o+(a>0?0:1))%4;if(o%2===0)U_(s,c,h,-i+Z/2,!0);else if(n==="food"||n==="city"&&d>1)O_(s,...wt(n,l,a*4.5),u,(o+(a>0?1:0))%4);else if(d===1)m0(s,c,h,i);else{let[f,p]=wt(n,l,a*4.86);ro(s,f,p,u),g0(e,...wt(n,l+1.35,a*4.95))}}for(let l=21,a=0;l<r-1;l+=6.6,a++){let c=7.4+a%2*.7;z_(s,wt(n,l,-pi,c+k(.6)),wt(n,l+(a%2?2.4:-1.6),pi,c+k(.6)),1.1,11,a%3===2)}}for(let[n,i,r,o]of[["sacramento",22.3,1,(l,a,c)=>v0(s,l,a,c)],["court",22.3,-1,(l,a,c)=>x0(s,l,a,c)],["city",22.3,-1,(l,a,c)=>v0(s,l,a,c)],["school",22.3,1,(l,a,c)=>x0(s,l,a,c)]]){let[l,a]=wt(n,i+1.6,r*4.75);o(l,a,-xe(n)+(r>0?Z/2:-Z/2)+Z)}for(let[n,i,r,o]of[["lab",24.6,1,3842303],["quiet",30,-1,15224890],["fits",25,1,3850362],["court",34.6,1,15249466]]){let[l,a]=wt(n,i,r*5);y0(e,l,a,-xe(n)+.25,o),y0(e,...wt(n,i+.55,r*5.02),-xe(n)+.2,9082024)}for(let n of jc)for(let i of[-1,1]){let[r,o]=wt(n,19.4+k(1),i*5.1);k()>.5?F_(e,r,o):g0(e,r,o)}for(let n=0;n<8;n++){let i=(n+.5)*Z/4;for(let l of[-.13,.13]){let[a,c]=Ve(i+l,12.1);m0(s,a,c,-i,!1)}let[r,o]=Ve(i,11.7);ro(s,r,o,-i)}for(let n=0;n<8;n++)for(let[i,r,o,l]of[[-.15,61.5,10.8,10.8],[.15,61.5,10.8,10.8],[0,55,8.1,8.1]]){let a=(n+.5)*Z/4+i,[c,h]=Ve(a,r);no(c,h,o*.62,t)&&Ma(s,c,h,o,l,r<58?k(30,40):k(24,58),-a,ee(["deco","brick","slab","deco","crown"]))}}var w0=(s,t,e)=>{let n=(s+t)/2,i=r0(n),r=et/i,o=n*r-10.5;for(let l=0;l<i;l++)e((l+.5)*r,n,o,t-s)},V_=(s,t)=>1*En(-((s-118)**2+(t+22)**2)/5200)+.8*En(-((s+112)**2+(t-84)**2)/3600)+.42*En(-((s+92)**2+(t+58)**2)/2600);function M0(s,t){Ze(97);let e=[[104,-34,14.9,14.9,132,"crown"],[131,18,16.2,16.2,112,"deco"],[-112,66,16.2,13.5,104,"deco"],[-88,102,13.5,13.5,86,"slab"],[92,62,13.5,13.5,92,"round"],[-134,-24,13.5,13.5,78,"deco"],[66,-100,13.5,13.5,74,"slab"]],n=[];for(let[i,r,o,l,a,c]of e){let h=te(i,-r);no(i,r,o*.6,t)&&(Ma(s,i,r,o,l,a,-h,c),n.push([i,r,o*.75]))}for(let i=0;i<3;i++)w0(ts[i]+eo+2.4,ts[i+1]-eo-2.4,(r,o,l,a)=>{let c=st(1,ge(l/15.5)),h=l/c;for(let u=0;u<c;u++){let d=(u-(c-1)/2)*h/o,[f,p]=Ve(r+d,o+k(-1.5,1.5)),m=me(ut(h-1.6,17)/2.7)*2.7,g=me(ut(a-3,k(10,19))/2.7)*2.7;if(m<5||!no(f,p,st(m,g)*.56,t)||n.some(([w,y,S])=>mt(w-f,y-p)<S+m*.62))continue;let x=V_(f,p),_=ft(k(13,30)+x*k(18,86),12,104),b=_>58?ee(["deco","slab","deco","round","slab"]):_>30?ee(["deco","slab","brick","deco"]):ee(["brick","brick","deco","slab"]);if(Ma(s,f,p,m,g,_,-(r+d),b,{busy:i?.6:1}),_>22&&b!=="slab"&&b!=="round"&&k()<.34){let w=bs(f,p,m,g,-(r+d)),y=k()>.45?0:2,S=di(w[y],w[(y+1)%4]),v=ge(k(9)),M=ft(_*.3,6,13);ns(s,k()>.75?ee(["hotelUp","karaokeUp","parkUp","noodlesUp"]):Kc(v),S,S.w*(k()>.5?.22:.78),_*k(.3,.45),M,{z:.35,stain:!1});let[T,,A]=S.at(S.w/2,0,1);s.halos.push([T,_*.5,A,M*1.5,ee([16743034,8057087,12618495,16760938])])}}})}function T0(s,t,e,n){Ze(211);let i=[];for(let c=3;c<8;c++)w0(ts[c]+eo+2,ts[c+1]-eo-2,(h,u,d,f)=>{let p=st(1,me(d/(n?21:15))),m=d/p,g=f>40||f>30?2:1;for(let x=0;x<p;x++)for(let _=0;_<g;_++){let b=(x-(p-1)/2)*m/u,w=u+(_-(g-1)/2)*f/g,[y,S]=Ve(h+b,w);if(Yc(y,S,13)||mt(y-nn[0],S-nn[1])<ba+10||k()<o0(y,S)*1.3+Re(470,560,u)*.6||mt(y-en[0],S-en[1])<34||y>318&&xt(S+96)<74)continue;let v=En(-((y-330)**2+(S-60)**2)/9e3)+.7*En(-((y+250)**2+(S+190)**2)/9e3)+.55*En(-((y+300)**2+(S-150)**2)/6e3);i.push([y,S,ut(m-1.4,16)*k(.72,1),f/g*k(.6,.84),ft(k(7,19)*(1-.35*Re(330,540,u))+v*k(10,72),5,92),-(h+b),k()])}});let r=new De,o=[[va,16777215],[Pn,10467020],[va,16777215]],l=[[[1,1,0,1]],[[1,1,0,.86],[.55,.5,.86,1]],[[1,1,0,.5],[.76,.76,.5,.8],[.5,.5,.8,1]]],a=[];return l.forEach((c,h)=>{let u=new De;u.soft=!1;let[d,f]=o[h];for(let[w,y,S,v]of c){let M=[[-w/2,y/2],[w/2,y/2],[w/2,-y/2],[-w/2,-y/2]];u.as(d,0,148,0,()=>M.forEach((T,A)=>{let E=M[(A+1)%4];u.wall(T,E,S,v,[A,S,A+1,v],f)})),u.as(Wc,0,0,0,()=>u.roof(M,v,6975102))}let p=u.geo(),m=i.filter((w,y)=>w[4]>34?h===(w[6]>.45?1:2):w[4]>20?h===(w[6]>.6?1:w[6]>.3?2:0):h===(w[6]>.82?1:0)),g=new In(p,H_(t),m.length),x=new We,_=new Xt,b=new Float32Array(m.length*4);m.forEach(([w,y,S,v,M,T,A],E)=>{x.position.set(w,0,y),x.rotation.set(0,T,0),x.scale.set(S,M,v),x.updateMatrix(),g.setMatrixAt(E,x.matrix),g.setColorAt(E,_.set(d===Pn?ee([6260394,6986400,8029360]):ee([16777215,15913144,13226726,14723218,14205096]))),b.set([st(2,me(S/(d===Pn?1.55:2.7))),st(2,me(M/(d===Pn?3.3:2.7))),st(2,me(v/(d===Pn?1.55:2.7))),ge(A*255)],E*4)}),p.setAttribute("aCells",new Qe(b,4)),g.frustumCulled=!1,g.layers.enable(ye),a.push(g)}),{meshes:a,count:i.length}}function H_(s){let t=s.skin("FARAWAY");return t.vertexShader=t.vertexShader.replace("attribute vec4 aCol,aMat;","attribute vec4 aCol,aMat,aCells;").replace("vC=aCol;vM=aMat;","vC=aCol;vM=aMat;if(aMat.x>1.5&&aMat.x<3.5){float u=abs(normal.z)>.5?(normal.z>0.?position.x+.5:.5-position.x)*aCells.x:(normal.x>0.?.5-position.z:position.z+.5)*aCells.z;vUv=vec2(u+floor(normal.x*2.+normal.z+4.)*31.,position.y*aCells.y);vM.y=aCells.w;}"),t}function A0(s,t,e,n){Ze(404);let i=s.solid,r=(o,l,a)=>{if(Yc(o,l,7)||mt(o-en[0],l-en[1])<25||mt(o-nn[0],l-nn[1])<ba-4)return;i.cyl(o,0,l,.15*a,.08*a,1.5*a,4864564,5,!1);let c=2.3*a;for(let h=0;h<5;h++){let u=h*2.4+o;e.push([o+N(u)*.6*a,c+(h-2)*.26*a,l+O(u)*.6*a,k(.8,1.15)*a,k(.65,1.1),o,c-.4*a,l])}};for(let[o,l]of ts.slice(0,n?1:3).entries()){let a=me(l*et/(n?22:13));for(let c=0;c<a;c++)for(let h of[-1,1]){let u=(c+.5)/a*et,d=l+h*(eo+1.9);if(xt((u/(et/16)+.5)%1-.5)*et/16*d<7)continue;let[f,p]=Ve(u,d);xt(mt(f,p)-Zc(u,t))<3.4&&o>0||r(f,p,k(1.15,1.7))}}for(let o=0;o<(n?90:260);o++){let l=k(et),a=k(46,72),[c,h]=Ve(l,a);!no(c,h,1.2,t)||s.walls.some(([u,d,f])=>mt(u-c,d-h)<f+1)||r(c,h,k(1.2,2.1))}for(let o=72;o<146;o+=7.5)for(let l of[-1,1])xt(o-78)<6||xt(o-116)<8||r(l*11.5,o,1.7)}function E0(s,t){let e=s.solid,n=6.7,i=220,r=2831696,o=[];for(let _=0;_<=i;_++){let b=_/i*et;o.push([...s0(b,t),b])}e.metal(()=>{for(let _=0;_<i;_++){let[b,w]=o[_],[y,S]=o[_+1],v=mt(y-b,S-w),M=te(-(S-w),y-b),T=(b+y)/2,A=(w+S)/2,E=-(S-w)/v,R=(y-b)/v;e.box(T,n,A,v+.12,.34,5,3753055,M);for(let C of[-1,1])e.box(T+E*C*2.5,n-.5,A+R*C*2.5,v+.12,.85,.16,r,M),e.box(T+E*C*2.5,n+.9,A+R*C*2.5,v+.1,.06,.08,6122380,M),e.box(T+E*C*2.5,n+.34,A+R*C*2.5,.07,.6,.07,6122380,M),e.box(T+E*C*.75,n+.34,A+R*C*.75,v+.1,.12,.09,10135229,M);if(_%2&&e.box(T,n+.33,A,.3,.05,2.4,4864564,M),_%4===0){let C=mt(T-wt("sacramento",t.sacramento+3)[0],A-wt("sacramento",t.sacramento+3)[1])<8.6,I=mt(T-nn[0],A-nn[1])<ba;if(!C)for(let D of[-1,1]){let U=T+E*D*2.2,z=A+R*D*2.2;e.box(U,0,z,.46,n-.5,.46,r,M),e.box(U,0,z,.8,.4,.8,2239298,M),e.bar([U,n-2.1,z],[U-E*D*1.5,n-.45,z-R*D*1.5],.09,r,4)}e.box(T,n-.95,A,.4,.5,5,r,M)}if(_%5===0)for(let C of[-1,1]){let I=T+E*C*2.55,D=A+R*C*2.55;e.lit(5,()=>e.box(I,n+.98,D,.16,.16,.16,16765066)),s.halos.push([I,n+1.05,D,1.1,16760944])}}},.25);let l=new De;l.soft=!1,l.metal(()=>{l.box(0,.4,0,8.5,.5,2.6,4871790),l.box(0,.9,0,8.5,.85,2.62,13226722),l.box(0,1.12,0,8.54,.2,2.66,2056144),l.box(0,2.62,0,8.5,.3,2.62,13226722),l.box(0,2.92,0,8.1,.22,2.1,9082540);for(let _=0;_<=6;_++)l.box(-4.1+_*8.2/6,1.72,0,.24,.92,2.63,13226722);for(let _ of[-2.8,2.8]){l.box(_,3.14,0,1.3,.24,1.2,5924478);for(let b of[-.75,.75])l.at(new tn(.36,.36,.14,12),_,.4,b,2764864,Z/2)}},.7),l.lit(2.3,()=>l.box(0,1.75,0,8.1,.86,2.5,16769712),0),l.lit(9,()=>{for(let _ of[-.8,.8])l.box(4.27,1.05,_,.06,.2,.3,16774360)},0),l.lit(5,()=>{for(let _ of[-.8,.8])l.box(-4.27,1.05,_,.06,.2,.3,16724e3)},0);let a=new In(l.geo(),s.small,6);a.frustumCulled=!1,a.layers.enable(ye),s.scene.add(a);let c=[0];for(let _=0;_<i;_++)c.push(c[_]+mt(o[_+1][0]-o[_][0],o[_+1][1]-o[_][1]));let h=c[i],u=_=>{_=(_%h+h)%h;let b=0,w=i;for(;w-b>1;){let S=b+w>>1;c[S]<=_?b=S:w=S}let y=(_-c[b])/(c[b+1]-c[b]);return[J(o[b][0],o[b+1][0],y),J(o[b][1],o[b+1][1],y)]},d=c[me(xe("sacramento")/et*i)]+24,f=d-150,p=14,m=0,g=new We,x={x:0,z:0,near:99,v:0};return{train:x,step(_,b){if(!b){let w=((d-f)%h+h)%h,y=m>0?0:w<70?st(1.2,bn(2*1.9*w)):17;p+=ft(y-p,-4*_,2.4*_),w<.5&&m<=0&&(m=7,p=0),m>0&&(m-=_)<=0&&(f+=.8,p=.6),f+=p*_}for(let w=0;w<6;w++){let y=f-w*8.9,[S,v]=u(y-2.8),[M,T]=u(y+2.8);g.position.set((S+M)/2,n+.04,(v+T)/2),g.rotation.set(0,te(-(T-v),M-S),0),g.scale.setScalar(w===2&&x.aboard?0:1),g.updateMatrix(),a.setMatrixAt(w,g.matrix),w===2&&(x.x=g.position.x,x.z=g.position.z,x.ry=g.rotation.y)}a.instanceMatrix.needsUpdate=!0,x.v=p}}}function C0(s,t,e){Ze(33);let n=new De;n.soft=!1,n.metal(()=>{n.box(0,.28,0,1.78,.5,4.3,16777215),n.box(0,.78,-.2,1.6,.52,2.3,16777215,0,.84),n.box(0,.2,2.1,1.8,.22,.16,9080992),n.box(0,.2,-2.1,1.8,.22,.16,9080992)},.8),n.metal(()=>n.box(0,.8,-.2,1.63,.4,2.06,1713204,0,.86),.95);for(let b of[-.82,.82])for(let w of[-1.35,1.35])n.at(new tn(.32,.32,.2,7,1,!0),b,.32,w,1119e3,0,0,Z/2);n.lit(11,()=>{for(let b of[-.62,.62])n.box(b,.5,2.17,.3,.16,.06,16773840)}),n.lit(6,()=>{for(let b of[-.66,.66])n.box(b,.54,-2.17,.32,.12,.06,16722458)});let i=n.geo(),r=[],o=[15773728,15773728,2106932,12107980,8002082,2379914,15262938,3103306];for(let b=0;b<(e?5:7);b++){let w=me(ts[b]*et/(e?46:30-b));for(let y=0;y<w;y++)r.push([0,ts[b],(y+k(.6))/w*et,(y%2?1:-1)*k(8,13),ee(o),b])}for(let[b,w]of[[90,520],[225,360],[270,400],[315,470],[45,500],[135,255]])for(let y=0;y<(e?8:18);y++)r.push([1,b*Z/180,k(w-84),(y%2?1:-1)*k(9,14),ee(o),w]);let l=new Float32Array(r.length*4),a=new Float32Array(r.length*2),c=new In(i,t.skin("LITE"),r.length),h=new Xt;r.forEach(([b,w,y,S,v,M],T)=>{l.set([b,w,y,S],T*4),a.set([M,k()],T*2),c.setColorAt(T,h.set(v)),c.setMatrixAt(T,new fe)}),i.setAttribute("aRun",new Qe(l,4)),i.setAttribute("aEnd",new Qe(a,2));let u=c.material;u.vertexShader=u.vertexShader.replace("attribute vec4 aCol,aMat;","attribute vec4 aCol,aMat,aRun;attribute vec2 aEnd;uniform float uTime;float coast(float x){return 214.+12.*sin(x*.017)+.00045*x*x;}float river(float z){return 236.+26.*sin(z/95.);}").replace("p=(instanceMatrix*vec4(p,1.)).xyz;n=normalize(mat3(instanceMatrix)*n);",`
  float lane=sign(aRun.w)*(aRun.x<.5?-2.5:2.5),ang,size=1.;vec2 at,dir;if(aRun.x<.5){ang=aRun.z+uTime*aRun.w/aRun.y;float r=aRun.y+lane;at=vec2(sin(ang),-cos(ang))*r;dir=vec2(cos(ang),sin(ang))*sign(aRun.w);}else{float len=aEnd.x-84.,s=84.+mod(aRun.z+uTime*aRun.w,len);vec2 d=vec2(sin(aRun.y),-cos(aRun.y));at=d*s+vec2(-d.y,d.x)*lane;dir=d*sign(aRun.w);size=smoothstep(84.,90.,s)*smoothstep(aEnd.x,aEnd.x-8.,s);}
  size*=smoothstep(63.,68.,length(at-vec2(0.,-118.)))*smoothstep(-6.,-14.,at.y-coast(at.x))*(aRun.x>.5&&abs(aRun.y-1.5708)<.01?1.:smoothstep(22.,30.,abs(at.x-river(at.y))));
  float up=aRun.x>.5&&abs(aRun.y-1.5708)<.01?6.2*smoothstep(62.,34.,abs(at.x-236.)):0.;p*=size;vec3 q=vec3(p.x*dir.y+p.z*dir.x,p.y+up,-p.x*dir.x+p.z*dir.y);p=q+vec3(at.x,.02,at.y);n=vec3(n.x*dir.y+n.z*dir.x,n.y,-n.x*dir.x+n.z*dir.y);`).replace("vC.rgb*=instanceColor;","if(aMat.x>6.5&&aCol.r>.95)vC.rgb*=instanceColor;"),c.frustumCulled=!1,c.layers.enable(ye),s.scene.add(c);let d=new ce,f=r.length*2,p=new Float32Array(f*3),m=new Float32Array(f*4),g=new Float32Array(f*2);r.forEach((b,w)=>{for(let y of[0,1]){let S=w*2+y;p.set([0,0,y?1:-1],S*3),m.set(b.slice(0,4),S*4),g.set([b[5],y],S*2)}}),d.setAttribute("position",new ie(p,3)),d.setAttribute("aRun",new ie(m,4)),d.setAttribute("aEnd",new ie(g,2));let x=new ue({transparent:!0,depthWrite:!1,blending:Mn,uniforms:{...t.u,uPx:{value:900}},vertexShader:`attribute vec4 aRun;attribute vec2 aEnd;uniform float uTime,uPx,uLamps;varying vec3 c;float coast(float x){return 214.+12.*sin(x*.017)+.00045*x*x;}float river(float z){return 236.+26.*sin(z/95.);}
  void main(){float lane=sign(aRun.w)*(aRun.x<.5?-2.5:2.5),ang,size=1.;vec2 at,dir;if(aRun.x<.5){ang=aRun.z+uTime*aRun.w/aRun.y;at=vec2(sin(ang),-cos(ang))*(aRun.y+lane);dir=vec2(cos(ang),sin(ang))*sign(aRun.w);}else{float len=aEnd.x-84.,s=84.+mod(aRun.z+uTime*aRun.w,len);vec2 d=vec2(sin(aRun.y),-cos(aRun.y));at=d*s+vec2(-d.y,d.x)*lane;dir=d*sign(aRun.w);size=smoothstep(84.,90.,s)*smoothstep(aEnd.x,aEnd.x-8.,s);}
  bool br=aRun.x>.5&&abs(aRun.y-1.5708)<.01;size*=smoothstep(63.,68.,length(at-vec2(0.,-118.)))*smoothstep(-6.,-14.,at.y-coast(at.x))*(br?1.:smoothstep(22.,30.,abs(at.x-river(at.y))));float up=br?6.2*smoothstep(62.,34.,abs(at.x-236.)):0.;
  vec3 w=vec3(at.x+dir.x*position.z*2.2,.6+up,at.y+dir.y*position.z*2.2);vec4 m=viewMatrix*vec4(w,1.);vec3 e=normalize(cameraPosition-w);float f=max(dot(vec3(dir.x,0.,dir.y)*position.z,e),0.);c=(position.z>0.?vec3(1.,.86,.62)*1.5:vec3(1.,.13,.06))*size*uLamps*(.35+.65*f)*smoothstep(26.,60.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*1.15/-m.z,1.6,9.)*step(.01,size);}`,fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*smoothstep(1.,.0,d)*1.7,1.);}"}),_=new Qn(d,x);_.frustumCulled=!1,_.renderOrder=30,_.layers.enable(ye),s.scene.add(_),s.sized.push(x)}function R0(s,t){Ze(61);let e=s.solid,n=[];for(let o=-300;o<=212;o+=8)n.push([o,ks(o)-2.4]);for(let o=1;o<n.length;o++){let[l,a]=n[o-1],[c,h]=n[o],u=mt(c-l,h-a),d=te(-(h-a),c-l),f=(l+c)/2,p=(a+h)/2;e.as($e,2,0,0,()=>e.box(f,-.6,p,u+.2,1.5,1.4,6974068,d)),e.box(f,.9,p,u+.2,.14,1.7,9078930,d),o%2===0&&(e.metal(()=>e.cyl(f,0,p-3.6,.12,.07,4.6,1712176,6)),e.lit(8,()=>e.at(new Vt(.24,8,6),f,4.7,p-3.6,16765073)),s.halos.push([f,4.7,p-3.6,2.6,16758630]))}let i=(o,l,a,c=16764810,h=2.4,u=9)=>{e.lit(u,()=>e.box(o,l,a,.26,.26,.26,c)),s.halos.push([o,l,a,h,c])};for(let[o,l]of[[-176,52],[-128,38],[-86,60],[70,44],[118,58]]){let a=ks(o)-3;e.as($e,3,0,0,()=>e.box(o,.62,a+l/2,6.4,.3,l,7164224));for(let c=0;c<l;c+=5)for(let h of[-2.9,2.9])e.cyl(o+h,-1,a+c,.24,.2,2.4,3943978,6);for(let c=6;c<l;c+=11)for(let h of[-2.8,2.8])e.bar([o+h,.9,a+c],[o+h,3.5,a+c],.05,1712176,4),i(o+h,3.5,a+c,16766362,1.7,7);for(let c=0;c<3;c++){let h=c%2?1:-1,u=a+12+c*13;u<a+l&&S0(e,i,o+h*6.6,u,k(-.06,.06),ee([15262938,3103370,11024944,3832426]))}e.box(o,.9,a+l-4,4.4,3,5,8010292),e.box(o,3.9,a+l-4,5,.3,5.8,3814468),e.lit(1.7,()=>{for(let c of[-1.2,1.2])e.box(o+c,1.8,a+l-1.46,1,1,.06,16766106)})}let r=(o,l,a,c,h,u)=>{let d=N(a),f=O(a),p=(g,x)=>[o+g*f+x*d,l-g*d+x*f],m=c*.15;e.box(o,-1.2,l,c*.86,5.4,m,h,a,1.04);for(let g of[-1,1]){let[x,_]=p(g*c*.47,0);e.box(x,-1.2,_,c*.1,5.6,m*.52,h,a)}e.box(o,1.2,l,c*.95,.35,m*1.02,15789282,a);for(let g=0;g<u;g++){let[x,_]=p(-c*.05,0),b=c*(.7-g*.12);e.box(x,4.2+g*2.6,_,b,2.5,m*(.82-g*.1),15921128,a),e.lit(2,()=>e.box(x,5.1+g*2.6,_,b*.96,.9,m*(.83-g*.1),16767392,a))}for(let g=0;g<(u>2?3:1);g++){let[x,_]=p(-c*.2+g*c*.13,0);e.cyl(x,4+u*2.6,_,1.3,1.5,4.6,12728878,12),e.cyl(x,7.4+u*2.6,_,1.56,1.56,1.2,2106414,12)}for(let g=0;g<=8;g++){let[x,_]=p(-c*.46+c*.92*g/8,0);i(x,5.2+u*2.6+N(g/8*Z)*5,_,16769712,2,6)}if(u<3)for(let g=0;g<5;g++)for(let x=0;x<3;x++){let[_,b]=p(c*(.08+g*.075),(x-1)*m*.28);e.box(_,1.6,b,c*.07,2.4*ge(k(1,4)),m*.27,ee([11024944,3103370,14196784,3832410,9079956]),a)}};r(-34,268,.16,92,1911624,4),r(-238,322,-.5,74,6957606,2),r(196,352,2.7,70,2771516,2);for(let o=0;o<9;o++){let l=k(-260,200),a=ks(l)+k(34,190);S0(e,i,l,a,k(et),ee([15262938,3103370,11024944]))}{let l=ks(-214)+62;for(let a=0;a<9;a++){let c=a/9*et;e.at(new _n(k(3,5),0),-214+N(c)*5,-.8,l+O(c)*5,4868692,k(3),k(3))}for(let a=0;a<5;a++)e.cyl(-214,1+a*4,l,2.5-a*.24,2.26-a*.24,4,a%2?12858410:15920352,16);e.cyl(-214,21,l,2,2,.4,2764864,16),e.lit(14,()=>e.cyl(-214,21.4,l,.9,.9,1.7,16773320,12)),e.cyl(-214,23.1,l,1.5,.1,1.4,12858410,14),s.halos.push([-214,22.3,l,16,16770736]),s.beacon=[-214,22.3,l]}{e.metal(()=>{e.box(474/2,6.4-.6,0,126,.7,11.4,4872832);for(let h of[-5.5,5.5])e.box(474/2,6.4+.1,h,126,.7,.14,6979502);for(let h of[216,258]){for(let u of[-5.6,5.6])e.box(h,-3,u,2,38,1.6,6979502,0,.72);for(let u of[13,22,33.6])e.box(h,u,0,1.5,1.3,11.4,6979502)}for(let h of[-5.6,5.6]){let u=[];for(let d=0;d<=44;d++){let f=180+d*114/44,p=f<216?(f-180)/36:f<258?(f-216)/42:(f-258)/36,m=f<216?J(6.4,34.4,p**1.7):f<258?34.4-100*p*(1-p):J(34.4,6.4,1-(1-p)**1.7);u.push([f,m,h]),d%2&&m>6.4+1.4&&e.bar([f,6.4,h],[f,m,h],.05,10465494,3),d%2===0&&(e.lit(6,()=>e.box(f,m+.1,h,.3,.3,.3,13625087)),s.halos.push([f,m+.2,h,1.9,11129087]))}e.tube(u,.24,10465494,6)}},.4);for(let h of[216,258])es(e,h,35,-5.6,5),es(e,h,35,5.6,5)}}function S0(s,t,e,n,i,r){let o=N(i),l=O(i),a=(u,d)=>[e+u*l+d*o,n-u*o+d*l];s.box(e,-.5,n,6.4,1.5,2.3,r,i,1.08),s.box(...(u=>[u[0],1,u[1]])(a(-.6,0)),2.4,1.5,1.7,15921128,i),s.lit(2.2,()=>s.box(...(u=>[u[0],1.5,u[1]])(a(-.6,0)),2.44,.5,1.74,16767392,i));let[c,h]=a(.9,0);s.bar([c,1,h],[c,6,h],.06,3814468,4),t(c,6,h,16769712,1.6,7)}function I0(s,t,e){Ze(151);let n=e?120:220,i=e?9:15,r=[],o=[],l=[],a=b=>{let w=N(b*127.1)*43758.5453;return w-ge(w)},c=(b,w)=>{let y=ge(b),S=ge(w),v=b-y,M=w-S,T=v*v*(3-2*v),A=M*M*(3-2*M),E=(R,C)=>a(R*1.3+C*57.7);return J(J(E(y,S),E(y+1,S),T),J(E(y,S+1),E(y+1,S+1),T),A)},h=(b,w)=>{let y=0,S=.5;for(let v=0;v<5;v++)y+=S*c(b,w),b=b*2.03+5.1,w=w*2.03+1.7,S*=.5;return y},u=(b,w)=>{let y=0,S=.55;for(let v=0;v<5;v++)y+=S*(1-xt(c(b,w)*2-1)),b=b*2.07+3.3,w=w*2.07+8.1,S*=.48;return y},d=[Ve(-.6,985),Ve(-.37,1035)],f=(b,w)=>{let y=te(b,-w),S=mt(b,w),v=Re(.35,.8,1-xt(Te(y+.15))/2.35),T=Re(640,900,S)*(1-Re(1300,1480,S)*.4)*v*(u(b*.0042+7,w*.0042)**2*250+h(b*.013,w*.013)*36-34);for(let[E,[R,C]]of d.entries()){let I=mt((b-R)*(E?1:.92),w-C)/(E?250:290);I<1.2&&(T=st(T*Re(.45,1.15,I),st(0,1-I)**1.55*(E?300:385)*(.72+.42*u(b*.011+E*9,w*.011))+h(b*.024,w*.024)*40*(1-I*.6)-6))}let A=Re(560,700,-b+w*.1);if(A>0){let E=h(b*.0058+20,w*.0058+3);T=st(T,A*(Re(.52,.56,E)*74+Re(.6,.63,E)*46+h(b*.03,w*.03)*9-6))}return T};for(let b=0;b<=i;b++){let w=J(600,1500,(b/i)**1.12);for(let y=0;y<=n;y++){let S=y/n*et,v=N(S)*w,M=-O(S)*w,T=f(v,M);M>ks(v)-40&&(T=-6),r.push(v,T,M);let A=J(.32,.5,h(v*.02,M*.02)),E=Re(540,660,-v+M*.1);o.push(E*.62+(1-E)*A*.62,E*.33+(1-E)*A*.68,E*.2+(1-E)*A*.8,E)}}for(let b=0;b<i;b++)for(let w=0;w<n;w++){let y=b*(n+1)+w,S=y+n+1;l.push(y,y+1,S+1,y,S+1,S)}let p=new ce;p.setAttribute("position",new Ht(r,3)),p.setAttribute("aRock",new Ht(o,4)),p.setIndex(l),p.computeVertexNormals();let m=new ue({uniforms:{...t.u},vertexShader:"attribute vec4 aRock;varying vec3 vW,vN;varying vec4 vR;void main(){vW=position;vN=normal;vR=aRock;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vW,vN;varying vec4 vR;${Fi}${ln}void main(){vec3 n=normalize(vN);if(vW.y<-1.)discard;float k=fbm(vW.xz*.03),bed=.82+.3*sin(vW.y*.42+k*5.)*vR.a;n=normalize(n+vec3(ns(vW.xz*.09)-.5,0.,ns(vW.xz*.09+7.)-.5)*.7);vec3 c=vR.rgb*(.62+.7*k)*bed;float green=(1.-vR.a)*smoothstep(95.,18.,vW.y+k*46.)*smoothstep(.45,.8,n.y);c=mix(c,vec3(.05,.10,.055)*(.6+k),green);float snow=(1.-vR.a)*smoothstep(118.,190.,vW.y+k*70.)*smoothstep(.42,.72,n.y);c=mix(c,vec3(.8,.86,.95),max(snow,uSnow*smoothstep(.35,.7,n.y)*.9));vec3 l=mix(uSkyLow,uSkyUp,n.y*.5+.5)+uSunCol*max(dot(n,uSunDir),0.);gl_FragColor=vec4(c*l,1.);${Ln}}`}),g=new Jt(p,m);g.frustumCulled=!1,g.layers.enable(ye),g.renderOrder=12,s.scene.add(g);let x=s.solid,_=(b,w,y,S,v,M=8)=>{x.lit(M,()=>x.box(b,w,y,v*.16,v*.16,v*.16,S)),s.halos.push([b,w,y,v,S])};{let[b,w]=Ve(-.48,806),y=f(b,w),S=.48,v=N(S),M=O(S),T=(R,C)=>[b+R*M+C*v,w-R*v+C*M];x.as($e,2,0,0,()=>{x.box(b,y-24,w,92,26,44,7040900,S),x.box(b,y+2,w,78,3,34,9146534,S)});for(let[R,C,I,D]of[[-25,0,11,9],[2,-3,15,13],[28,2,8,7]]){let[U,z]=T(R,C);x.as($e,2,0,0,()=>x.cyl(U,y+5,z,I,I,D,14672878,28)),x.metal(()=>x.at(new Vt(I*1.04,28,12,0,et,0,Z/2),U,y+5+D,z,16054012),.35),x.lit(6,()=>{for(let q=0;q<9;q++){let Q=.18+q*.13,pt=I*1.055;x.box(U+N(S)*O(Q)*pt,y+5+D+N(Q)*pt,z+O(S)*O(Q)*pt,I*.2,I*.13,.6,10478847,S)}}),x.lit(3,()=>{for(let q=-2;q<3;q++){let Q=S+q*.36;x.box(U+N(Q)*I,y+6.5,z+O(Q)*I,1.5,3.2,.5,16764810,Q)}});let[Y,B]=T(R,C+I+4);s.halos.push([Y,y+5+D*1.3,B,I*2.1,9427199],[Y,y+8,B,I*1.2,16760944])}let[A,E]=T(45,6);x.metal(()=>{x.cyl(A,y+4,E,1.6,1,9,12831448,10),x.at(new Vt(9,26,8,0,et,0,.95),A,y+20,E,15659512,Z-.7,S)},.4);for(let R=0;R<20;R++){let C=R/20,[I,D]=Ve(-.44-.045*N(C*9),J(640,800,C));_(I,f(I,D)+2.4,D,16765072,6,7)}}{x.as(Ui,0,0,0,()=>{for(let[y,S,v,M]of[[0,10,72,9],[-70,-6,38,6],[74,0,44,7],[8,18,46,17],[18,24,24,25]])x.cyl(120+y,-3,1020+S,v,v*.86,M+3,4022085,22)});for(let y=0;y<26;y++){let S=-96+y*7.8+k(-2,2),v=k(4.5,7.5),M=k(5,9),T=6+k(2);for(let A of[-1,1])x.box(120+S+A*v*.36,-2,960+k(2),.7,T+2,.7,4864564);x.as($e,1,0,0,()=>x.box(120+S,T,962,v,M,6,ee([11818300,14196810,5212832,11033208,14272160]))),x.box(120+S,T+M,962,v*1.2,M*.42,7.4,3814472,0,.12),x.lit(4,()=>x.box(120+S,T+M*.32,1020-61.2,v*.4,M*.36,.3,16764810)),y%3===0&&s.halos.push([120+S,T+M*.5,957,9,16760944])}x.as($e,2,0,0,()=>{x.cyl(220,2,1012,6.4,4,52,15921128,20);for(let y=0;y<3;y++)x.cyl(220,9+y*16,1012,6.3-y*.72,5.9-y*.72,7,13780282,20)}),x.cyl(220,54,1012,6,6,1.2,3093576,20),x.lit(16,()=>x.cyl(220,55.2,1012,3.2,3.2,5.4,16773836,16)),x.cyl(220,60.6,1012,4.8,.3,5,13780282,16),s.halos.push([220,58,1008,34,16770736]);for(let y=0;y<3;y++)for(let S=0;S<=16;S++){let v=S/16,M=J(-84,84,v);_(120+M,22+y*6-10*N(v*3%1*Z),954+y*9,[16756816,16743002,16767370][(S+y)%3],5,8)}}{x.box(388,.05,-96,118,.08,20,3422276,.12);for(let y=0;y<=22;y++)for(let S of[-1,1]){let v=(y/22-.5)*116,M=388+v*O(.12)+S*11*N(.12),T=-96-v*N(.12)+S*11*O(.12);_(M,.5,T,y<3?7012234:y>19?16734794:12574975,2.6,8)}for(let y=0;y<3;y++)x.cyl(352+y*26,0,-62,9,9,.3,3752271,18),x.at(new tn(9,9,19,18,1,!1,0,Z),352+y*26,0,-58,9082024,0,0,Z/2),x.lit(1.4,()=>x.box(352+y*26,0,-96+28.4,13,6.4,.3,16767392));x.cyl(438,0,-66,2.6,1.9,24,13226204,12),x.cyl(438,24,-66,3,4.4,3.2,4871790,12),x.lit(2.4,()=>x.cyl(438,24.6,-66,3.9,4.3,1.7,10479359,12)),es(x,438,27.2,-66,8),s.moored=[[354,26,-118,.4],[404,30,-130,1.2]];for(let[y,S,v]of s.moored)x.metal(()=>{x.cyl(y+13,0,v,1.4,.3,S,6977168,8)},.4)}}function P0(s,t){let e=new De;e.soft=!1;let n=new Vt(1,28,18);e.metal(()=>{e.at(n,0,0,0,14673392,0,0,0,13,3.5,3.5);for(let c=0;c<8;c++){let h=c/8*et,u=[];for(let d=-8;d<=8;d++){let f=d/8*.985,p=3.53*bn(st(0,1-f*f));u.push([f*13,N(h)*p,O(h)*p])}e.tube(u,.045,9411506,4)}},.35),e.at(new Vt(1,28,10),0,0,0,2379944,0,0,0,13.08,.78,3.56),e.metal(()=>{e.box(.6,-5.1,0,7.6,1.7,1.9,3885160,0,.94);for(let c of[-2,2.8])for(let h of[-.7,.7])e.bar([c,-3.4,h],[c,-3.05,h*1.2],.07,3885160,4);for(let c of[-1,1])e.bar([-1,-3.4,c],[-2,-2.9,c*3.5],.09,3885160,4),e.at(new Yi(.42,1.2,4,10),-2,-2.9,c*3.6,2765904,0,0,Z/2)},.5);for(let[c,h,u]of[[3.8,.18,4.4],[.18,3.8,0]])for(let d of[-1,1])e.box(-11.2,c>1?d>0?.9:-.9-c:-.09,c>1?0:d*(.9+h/2),3.2,c,h,2379944,0,.86);e.lit(3,()=>{for(let c=-3;c<=3;c++)e.box(.6+c,-4.5,0,.62,.6,1.96,16769188)},0),e.lit(12,()=>e.box(4.6,-4.7,0,.1,.4,.7,16774360),1),e.lit(10,()=>e.box(-13.1,0,0,.3,.3,.3,16726832),2),e.lit(8,()=>e.box(0,-5.2,0,.3,.2,.3,16777215),2),e.lit(1.1,()=>{for(let c of[-1,1])e.box(1.6,-.35,c*3.52,9,.7,.05,16770744)},1);let i=2+(s.moored?.length||0),r=new In(e.geo(),s.small,i);r.frustumCulled=!1,r.layers.enable(ye),s.scene.add(r);let o=new We,l=[{},{}],a=(c,h,u,d,f,p=0)=>{o.position.set(h,u,d),o.rotation.set(p,f,0,"YXZ"),o.updateMatrix(),r.setMatrixAt(c,o.matrix)};return s.moored?.forEach(([c,h,u,d],f)=>a(2+f,c,h,u,d)),{state:l,step(c){for(let h=0;h<2;h++){let u=c*(h?-.0105:.0135)+(h?2.6:-.62),d=h?262:168,f=(h?112:74)+N(c*.2+h)*1.8,p=N(u)*d,m=-O(u)*d;Object.assign(l[h],{x:p,y:f,z:m,a:u,ry:-u+(h?Z:0)}),a(h,p,f,m,-u+(h?Z:0),(h?-1:1)*.03)}r.instanceMatrix.needsUpdate=!0}}}var pr={school:{name:"Around school",end:"The Morning Gate",says:"Walk under it and the bell rings. The Year Tree is right behind it."},court:{name:"The court",end:"The Skycourt",says:"Basketball and volleyball. The lift goes up to the gym.",go:"arena"},food:{name:"What we ate",end:"The Bench",says:"Ask for my usual. It\u2019s a lot.",go:"bench"},fits:{name:"Fits",end:"Lot Eleven Auctions",says:"One item tonight, and it\u2019s mine.",go:"auction"},city:{name:"Out in the city",end:"Cinema and Records",says:"What I\u2019d put on if you asked me.",go:"cinema"},sacramento:{name:"Sacramento",end:"The station",says:"A bus window, the Capitol and a walk by the river."},lab:{name:"Lab and class",end:"The lab",says:"Where I spend my summer.",go:"research"},quiet:{name:"Quiet places",end:"The garden",says:"Sit for a second.",go:"faith"}},lf=["","","","","","","Sixth","Seventh","Eighth","Ninth","Tenth","Eleventh","Twelfth"];var oo=window.PRINCE?.photos?.length?window.PRINCE:null,W_=[{i:"team",d:"2026-01-27T08:39",g:10,w:1279,h:853,m:"team",t:"CAMS basketball",p:["court"],a:"Four CAMS basketball teammates in white standing on the court",f:1,b:1,r:1},{i:"portrait",d:"2026-03-24T19:00",g:10,w:519,h:691,m:"portrait",t:"At the science fair",p:["lab","fits"],a:"Prince in a dark suit on a red carpet at the science fair",r:1},{i:"bench",d:"2026-08-21T15:27",g:11,w:900,h:1200,m:"bench",t:"The bench",p:["school","food"],a:"Lying across a brown picnic table beside an open laptop",b:1,r:1},{i:"fit",d:"2026-10-23T12:02",g:11,w:633,h:843,m:"fit",t:"A school fit",p:["fits"],a:"Prince outdoors in a cap, washed gray overshirt and white jeans",b:1,r:1}],zn=(oo?.photos||W_).map(s=>({o:"#2a3352",...s})),D0=oo?.from||"private";var mr=s=>oo?`${D0}/t/${s.i}.webp`:`images/${s.i}.webp`;var N0=s=>`${D0}/atlas-${s}.webp`;var MM=oo?.pals||[];var TM=!!oo&&!oo.from,q_=new Map(zn.map(s=>[s.i,s]));var hf=(s,t)=>{let e=new Map;for(let n of s){let i=t(n);e.has(i)||e.set(i,[]),e.get(i).push(n)}return e},U0=hf(zn,s=>s.m);var F0=s=>s.p[0]||"school",X_=s=>zn.filter(t=>t.p.includes(s)),Y_=(s,t)=>s<6?"The summer before sixth grade":(t.every(e=>e.s)?"The summer after "+lf[s].toLowerCase():lf[s])+" grade",ii=[...hf(zn,s=>s.g)].sort((s,t)=>s[0]-t[0]).map(([s,t])=>({g:s,key:"y"+s,name:Y_(s,t),span:t.every(e=>e.s)?`Summer ${s+2016}`:`${s+2015} to ${s+2016}`,photos:t})),O0=Object.entries(pr).map(([s,t])=>({key:s,...t,photos:X_(s)})).filter(s=>s.photos.length),Z_="Prince",z0=[...hf(zn.flatMap(s=>(s.n||[]).filter(t=>t!==Z_).map(t=>({n:t,p:s}))),s=>s.n)].map(([s,t])=>({key:"n-"+s.toLowerCase().replace(/[^a-z0-9]+/g,"-"),name:s,photos:t.map(e=>e.p)})).sort((s,t)=>t.photos.length-s.photos.length),cf=z0.filter(s=>s.photos.length===1),AM=[...z0.filter(s=>s.photos.length>1),...cf.length?[{key:"n-everybody-else",name:"Everybody else",who:cf.map(s=>s.name),photos:zn.filter(s=>cf.some(t=>t.photos[0]===s))}]:[]];var EM=zn.filter(s=>s.r);var $_="prince.seen",uf=new Set((()=>{try{return JSON.parse(localStorage.getItem($_))||[]}catch{return[]}})().filter(s=>q_.has(s))),L0=new Set,CM=uf.size>0,Ta=s=>uf.has(s.i),k0=(s=zn)=>s.reduce((t,e)=>t+uf.has(e.i),0),B0=s=>(L0.add(s),()=>L0.delete(s));var K_="prince.rooms",RM=new Set((()=>{try{return JSON.parse(localStorage.getItem(K_))||[]}catch{return[]}})());var mi=1.95,ao=8.8,J_=[42.5,39.5,44,38,41,40.5,43,38.5];function G0(){let s={};for(let t of["school","lab","city","sacramento","court","fits","food","quiet"]){let e=zn.filter(o=>F0(o)===t),n=e.length>40?2:1,i=st(9,Math.ceil(e.length/(2*n)),Math.ceil((J_[Object.keys(s).length]-ao)/mi)),r=ao+i*mi;s[t]={key:t,list:e,tiers:n,cols:i,end:r,hangs:[]}}return s}var V0={school:10,lab:5.5,city:5.5,sacramento:6,court:6,fits:6.5,food:6,quiet:5},Qc=(s,t)=>{let e=(t-ao+mi/2)/(mi*4)%1,n=e<0?e+1:e;return s-.62*n*(1-n)};function H0(s,t,e){let n=[];for(let i of Object.values(s)){let r=i.key,o=i.tiers===2?[2.86,4.42]:[3.06],l=xe(r);o.forEach((h,u)=>{for(let d of[-1,1]){let f=[],p=ao-mi/2;for(let m=p;m<=i.end-mi/2+.01;m+=mi/3){let[g,x,_]=wt(r,m,d*1.78,Qc(h,m));f.push([g,x,_])}t.tube([wt(r,3.3,d*.5,4.25),wt(r,(3.3+p)/2,d*1.2,j_(4.25,Qc(h,p))-.22),f[0]],.012,659229,3),t.tube(f,.012,659229,3);for(let m=p+mi;m<i.end-mi/2;m+=mi){let[g,x,_]=wt(r,m,d*1.78,Qc(h,m));e.push({x:g,y:x+.1,z:_,k:r,i:null})}}});let a=o.at(-1)+.06;for(let h=ao-mi/2;h<i.end+.1;h+=mi*4)for(let u of[-1,1]){let[d,f]=wt(r,h,u*1.78);t.metal(()=>{t.cyl(d,0,f,.036,.024,a,1843760,7),t.cyl(d,0,f,.13,.1,.1,1843760,10),t.cyl(d,.1,f,.06,.036,.18,9071164,8)},.4),t.cyl(d,a,f,.075,.02,.12,12159048,6)}i.list.forEach((h,u)=>{let d=i.tiers===2?(u>>1)%2:0,f=i.tiers===2?u>>2:u>>1,p=u%2?1:-1,m=ao+f*mi,g=Qc(o[d],m),[x,_]=wt(r,m,p*1.78),b=ft(h.w/h.h,.52,1.72),w=h.b?1.07:1,y=(i.tiers===2?1.34:1.62)*w,S=y*b;S>1.7&&(S=1.7,y=S/b);let v=-l+(p>0?-1:1)*(Z/2-.62),M={p:h,key:r,x,y:g,z:_,yaw:v,w:S,h:y,s:m,e:p,tier:d,i:u};i.hangs.push(M),n.push(M),t.box(x,g-.07,_,.045,.13,.05,12156991,v)});let c=e.filter(h=>h.k===r);for(let h of i.hangs){let u=null,d=9;for(let f of c){if(f.i)continue;let p=mt(f.x-h.x,f.y-h.y,f.z-h.z);p<d&&(d=p,u=f)}u&&d<1.6&&(u.i=h.p.i)}}return n}var j_=(s,t)=>(s+t)/2,Q_=`
 #ifdef USE_INSTANCING
 attribute vec4 aRect;attribute vec4 aInfo;
 #else
 uniform vec4 aRect;uniform vec4 aInfo;
 #endif
 uniform float uTime,uSway;varying vec2 vUv;varying vec4 vRect;varying vec4 vInfo;varying vec3 vW;
 void main(){vUv=uv;vRect=aRect;vInfo=aInfo;vec3 q=position;vec2 size=aInfo.xy;
 q.xy*=size;float t=uTime*1.05+aInfo.z*6.283;
 float a=uSway*(.045*sin(t)+.022*sin(t*2.3+1.))*(1.-step(.5,aInfo.w));
 float drop=-q.y;q.z+=.05*size.y*pow(drop/size.y,2.)*(1.-step(.5,aInfo.w))+cos(uv.x*6.283)*.012;
 float c=cos(a),s=sin(a);q=vec3(q.x,q.y*c-q.z*s,q.y*s+q.z*c);
 q.y-=.03;vec4 w=vec4(q,1.);
 #ifdef USE_INSTANCING
 w=instanceMatrix*w;
 #endif
 vec4 q4=modelMatrix*w;vW=q4.xyz;gl_Position=projectionMatrix*viewMatrix*q4;}`,t3=`varying vec2 vUv;varying vec4 vRect;varying vec4 vInfo;varying vec3 vW;uniform sampler2D map;uniform float uHot;${ln}
 void main(){vec2 size=vInfo.xy,uv=vUv;if(!gl_FrontFacing)uv.x=1.-uv.x;
 float kind=vInfo.w,b=kind>.5?0.:.04;vec2 px=uv*size,t=(px-b)/(size-2.*b);
 if(kind>.5&&length(uv-.5)>.5)discard;
 vec2 e=min(px,size-px);float inside=step(b,min(e.x,e.y));
 vec3 paper=vec3(.86,.87,.9)*(.93+.07*vUv.y)*mix(.72,1.,uDay);
 vec3 c=texture2D(map,mix(vRect.xy,vRect.zw,clamp(t,.004,.996))).rgb;
 if(kind<.5)c*=mix(.9,1.03,vUv.y);
 c=mix(paper,c,inside);
 // Whites open up a little so the picture reaches the screen exactly as it was taken.
 float m=max(c.r,max(c.g,c.b));if(m>.76)c*=(.0576/(1.-min(m,.93))+.52)/m;
 gl_FragColor=vec4(c*(uCheap>.5?.8:1.),1.);
 ${Ln}
 }`,e3=()=>{let s=new Fn(1,1,5,5);return s.translate(0,-.5,0),s},th=class{constructor(t,e,n,{disk:i,sway:r}){this.items=n,this.scene=t,this.shared=e,this.meshes=[],this.hi=[],this.disk=i,this.uSway={value:r?1:0},this.geo=e3(),this.ready=this.load(n)}material(t){return new ue({side:Be,vertexShader:Q_,fragmentShader:t3,uniforms:{...this.shared,uSway:this.uSway,uHot:{value:0},map:{value:t}}})}async load(t){let e=new Map;for(let n of t)if(n.p.u){let i=n.p.u[0];e.has(i)||e.set(i,[]),e.get(i).push(n)}await Promise.all([...e].map(async([n,i])=>{let r=await xs(N0(n),this.disk&&window.PRINTS?.[n]),o=r.image.width,l=this.geo.clone(),a=new Float32Array(i.length*4),c=new Float32Array(i.length*4),h=new In(l,this.material(r),i.length),u=new We;i.forEach((d,f)=>{let[,p,m,g,x]=d.p.u;a.set([(p+1)/o,1-(m+x-1)/o,(p+g-1)/o,1-(m+1)/o],f*4),c.set([d.w,d.h,(d.x*7.3+d.z*3.1)%1,d.round?1:0],f*4),u.position.set(d.x,d.y,d.z),u.rotation.set(0,d.yaw,0,"YXZ"),u.updateMatrix(),h.setMatrixAt(f,u.matrix),d.mesh=h,d.at=f}),l.setAttribute("aRect",new Qe(a,4)),l.setAttribute("aInfo",new Qe(c,4)),h.frustumCulled=!1,h.layers.enable(ye),this.scene.add(h),this.meshes.push(h)})),await Promise.all(t.filter(n=>!n.p.u).map(async n=>{if(this.disk)return;let i=this.single(await xs(mr(n.p)),n);this.scene.add(i),this.meshes.push(i)}))}single(t,e){let n=this.material(t);n.uniforms.aRect={value:new be(0,0,1,1)},n.uniforms.aInfo={value:new be(e.w,e.h,(e.x*7.3+e.z*3.1)%1,e.round?1:0)};let i=new Jt(this.geo,n);return i.position.set(e.x,e.y,e.z),i.rotation.set(0,e.yaw,0),i.frustumCulled=!1,i}hide(t,e){if(!t.mesh)return;let n=t.mesh.geometry.attributes.aInfo;n.setX(t.at,e?0:t.w),n.setY(t.at,e?1e-4:t.h),n.needsUpdate=!0}sharpen(t,e,n){if(this.disk||!n)return;let i=[];for(let l of this.items){if(!l.p.u)continue;let a=l.x-t.x,c=l.y-t.y,h=l.z-t.z,u=mt(a,c,h);u<8.5&&a*e.x+c*e.y+h*e.z>-1&&i.push([u,l])}i.sort((l,a)=>l[0]-a[0]);let r=new Set(i.slice(0,n).map(l=>l[1]));this.hi=this.hi.filter(l=>r.has(l.it)?!0:(l.dead=!0,l.mesh&&(this.scene.remove(l.mesh),l.mesh.material.uniforms.map.value.dispose(),l.mesh.material.dispose(),this.hide(l.it,!1)),!1));let o=0;for(let l of r){if(this.hi.some(c=>c.it===l)||o>1)continue;o++;let a={it:l};this.hi.push(a),xs(mr(l.p)).then(c=>{if(a.dead)return c.dispose();a.mesh=this.single(c,l),this.scene.add(a.mesh),this.hide(l,!0)}).catch(()=>{a.dead=!0})}}hit(t){let e=null,n=60,i=t.origin,r=t.direction;for(let o of this.items){let l=N(o.yaw),a=O(o.yaw),c=r.x*l+r.z*a;if(Math.abs(c)<.02)continue;let h=((o.x-i.x)*l+(o.z-i.z)*a)/c;if(h<.2||h>n)continue;let u=i.x+r.x*h-o.x,d=i.y+r.y*h-o.y,f=i.z+r.z*h-o.z,p=u*a-f*l;Math.abs(p)<o.w/2+.04&&d<.06&&d>-o.h-.08&&(e=o,n=h)}return e&&{it:e,d:n}}},eh=class{constructor(t,e,n){this.list=n;let i=n.length,r=new Float32Array(i*3),o=new Float32Array(i*3);n.forEach((c,h)=>{r.set([c.x,c.y,c.z],h*3),o.set([c.size||1,h*.618%1,c.on??(c.i&&Ta({i:c.i})?1:0)],h*3)});let l=new ce;l.setAttribute("position",new ie(r,3)),l.setAttribute("aInfo",new ie(o,3)),this.geo=l;let a=new ue({transparent:!0,depthWrite:!1,blending:Mn,uniforms:{...e.u,uPx:{value:900}},vertexShader:"attribute vec3 aInfo;uniform float uPx,uTime,uFog,uLamps;varying vec3 vI;varying float vA;void main(){vI=aInfo;vec4 w=modelMatrix*vec4(position,1.);vec4 m=viewMatrix*w;float d=-m.z;gl_Position=projectionMatrix*m;float px=uPx*.8*aInfo.x*(1.+aInfo.z*.35)/d;gl_PointSize=clamp(px,2.2,uPx*.12);vA=min(1.,px/2.2)*exp(-uFog*d*.8)*mix(.16,1.,uLamps)*(.92+.08*sin(uTime*2.+aInfo.y*40.));}",fragmentShader:`varying vec3 vI;varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float halo=pow(max(0.,1.-r),3.),core=smoothstep(.2,.1,r);
   gl_FragColor=vec4((mix(vec3(1.,.66,.34)*halo*.34,vec3(1.,.56,.16)*halo*.95,vI.z)+mix(vec3(1.,.74,.44)*2.1,vec3(1.,.8,.42)*5.5,vI.z)*core)*vA,1.);}`});this.mesh=new Qn(l,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=31,this.mesh.layers.enable(ye),t.add(this.mesh),this.mat=a}light(t,e){this.list.forEach((n,i)=>{n.i&&(!t||n.i===t)&&this.geo.attributes.aInfo.setZ(i,e?1:0)}),this.geo.attributes.aInfo.needsUpdate=!0}};function W0(s,t,e){let n=e.length,i=new Float32Array(n*3),r=new Float32Array(n*4),o=new Xt;e.forEach(([h,u,d,f,p],m)=>{i.set([h,u,d],m*3),o.set(p),r.set([o.r,o.g,o.b,f],m*4)});let l=new ce;l.setAttribute("position",new ie(i,3)),l.setAttribute("aC",new ie(r,4));let a=new ue({transparent:!0,depthWrite:!1,blending:Mn,uniforms:{...t.u,uPx:{value:900}},vertexShader:"attribute vec4 aC;uniform float uPx,uLamps,uFog;varying vec3 c;void main(){vec4 m=viewMatrix*vec4(position,1.);float d=-m.z,px=uPx*aC.w*1.7/d;gl_Position=projectionMatrix*m;gl_PointSize=clamp(px,1.5,uPx*.55);c=aC.rgb*uLamps*min(1.,px/1.5)*smoothstep(.4,3.,d)*(.24+min(.5,uFog*70.))*exp(-uFog*d*.6);}",fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;gl_FragColor=vec4(c*pow(max(0.,1.-r),2.4),1.);}"}),c=new Qn(l,a);return c.frustumCulled=!1,c.renderOrder=32,c.layers.enable(ye),s.add(c),a}var Dn=11,q0=10,si=(s,t,e)=>{let n=(f,p,m)=>{let g=N(f*127.1+p*311.7+m*74.7)*43758.5453;return g-ge(g)},i=ge(s),r=ge(t),o=ge(e),l=s-i,a=t-r,c=e-o,h=l*l*(3-2*l),u=a*a*(3-2*a),d=c*c*(3-2*c);return J(J(J(n(i,r,o),n(i+1,r,o),h),J(n(i,r+1,o),n(i+1,r+1,o),h),u),J(J(n(i,r,o+1),n(i+1,r,o+1),h),J(n(i,r+1,o+1),n(i+1,r+1,o+1),h),u),d)},lo=(s,t,e)=>{let n=i=>Math.round(J(s>>i&255,t>>i&255,ft(e)));return n(16)<<16|n(8)<<8|n(0)};function is(s,t,e,n,i,r,o,{detail:l=4,gloss:a=90,soak:c=70,ry:h=0}={}){let u=new _n(1,l),d=u.attributes.position,f=N(h),p=O(h),m=[],g=new Map,x=[];for(let w=0;w<d.count;w++){let y=d.getX(w),S=d.getY(w),v=d.getZ(w),M=r(y,S,v);m.push([t+(M[0]*p+M[2]*f)*i,e+M[1]*i,n+(-M[0]*f+M[2]*p)*i,y,S,v])}let _=w=>`${d.getX(w).toFixed(3)},${d.getY(w).toFixed(3)},${d.getZ(w).toFixed(3)}`,b=m.map((w,y)=>_(y));for(let w=0;w<m.length;w+=3){let[y,S,v]=[m[w],m[w+1],m[w+2]],M=[S[0]-y[0],S[1]-y[1],S[2]-y[2]],T=[v[0]-y[0],v[1]-y[1],v[2]-y[2]],A=[M[1]*T[2]-M[2]*T[1],M[2]*T[0]-M[0]*T[2],M[0]*T[1]-M[1]*T[0]];for(let E=0;E<3;E++){let R=g.get(b[w+E])||[0,0,0];R[0]+=A[0],R[1]+=A[1],R[2]+=A[2],g.set(b[w+E],R)}}s.as(Dn,a,c,0,()=>{let w=new Map;for(let y=0;y<m.length;y++){let S=w.get(b[y]);if(S===void 0){let v=g.get(b[y]),M=mt(...v)||1,T=m[y];S=s.vert(T[0],T[1],T[2],v[0]/M,v[1]/M,v[2]/M,0,0,o(T[3],T[4],T[5],(T[1]-e)/i)),w.set(b[y],S)}s.i.push(S)}}),u.dispose()}var nh=(s,t,e,n,i,r,o=22,{gloss:l=90,soak:a=60}={})=>s.as(Dn,l,a,0,()=>{for(let c=1;c<i.length;c++){let[h,u,d]=i[c-1],[f,p,m]=i[c],g=s.n,x=p-u,_=f-h,b=mt(x,_)||1,w=-_/b,y=x/b;for(let S=0;S<=o;S++){let v=S/o*et,M=N(v),T=O(v);s.vert(t+M*h,e+u,n+T*h,M*y,w,T*y,S/o,0,d??r),s.vert(t+M*f,e+p,n+T*f,M*y,w,T*y,S/o,1,m??d??r)}for(let S=0;S<o;S++){let v=g+S*2;s.i.push(v,v+2,v+3,v,v+3,v+1)}}});function X0(s,t,e,n,i,r=1){let o=.066*r,l=14256442,a=11031832,c=15781782;is(s,t,e+.012*r,n,o,(h,u,d)=>{let f=u>0?.12:.2;return[h*1,u*f*(1+.1*si(h*4,u*4,d*4)),d*1]},(h,u,d)=>lo(c,l,u<-.2?.9:.25+.3*si(h*9,u*9,d*9)),{gloss:40,ry:i}),is(s,t,e+.03*r,n,o,(h,u,d)=>{let f=Math.atan2(h,d),p=1.13+.1*N(f*3+t*40)+.07*N(f*7+1)+.09*si(h*7,u*7,d*7),m=si(h*13+5,u*13,d*13)-.5;return[h*p+m*.09,u*.24+m*.13+.03*N(f*4),d*p+m*.09]},(h,u,d)=>{let f=si(h*15,u*15,d*15);return f>.72?15770706:lo(10108176,14185510,f*1.3)},{detail:5,gloss:120,soak:60,ry:i});for(let[h,u]of[[i+.5,.052],[i+2.1,.05]])is(s,t+N(h)*u*r,e+.0445*r,n+O(h)*u*r,.024*r,(d,f,p)=>[d*(1+.05*N(Math.atan2(d,p)*14)),f*.14,p*(1+.05*N(Math.atan2(d,p)*14))],(d,f,p)=>mt(d,p)>.8?4876828:lo(11122762,13160312,si(d*8,0,p*8)),{detail:3,gloss:200});is(s,t,e+.05*r,n,o,(h,u,d)=>{let f=u>0;return[h*(1.05-0*u),(f?u*.62*(1-.06*si(h*3,1,d*3)):u*.1)+.02*h,d*1.05]},(h,u,d)=>u<-.05?c:lo(lo(15315560,l,Re(0,.35,u)),a,Re(.3,.95,u+.16*(si(h*5,u*5,d*5)-.5))*.85),{detail:5,gloss:235,soak:80,ry:i})}function ih(s,t,e,n,i,r,o,l=1){let a=.024*l,c=new fe().compose(pe(t,e,n),new jn().setFromEuler(new ai(i,r,o,"YXZ")),pe(1,1,1)),h=pe(),u=(p,m,g)=>(h.set(p,m,g).applyMatrix4(c),[h.x,h.y,h.z]),d=.0033*l,f=()=>ee([15248706,14654e3,15777112,13928998]);s.as(Dn,130,110,0,()=>{for(let m=-2;m<=2;m++){let g=m*a*.42,x=bn(st(0,a*a-g*g))*(1-.06*xt(m))*1.05;s.bar(u(g,-x*1.18,d*.62),u(g,x*1.18,d*.62),d,f(),5),s.bar(u(-x,g*1.18,-d*.62),u(x,g*1.18,-d*.62),d,f(),5)}let p=[];for(let m=0;m<=18;m++){let g=m/18*et;p.push(u(N(g)*a*1.02,O(g)*a*1.2,0))}s.tube(p,d*1.25,13599776,5)})}function Y0(s){let{solid:t,bulbs:e}=s,n=2304572;Ze(9);let i=s.sheet("wood",mn(1024,512,(y,S,v)=>{for(let M=0;M<5;M++){let T=M*v/5,A=v/5,E=y.createLinearGradient(0,T,0,T+A);E.addColorStop(0,"#825037"),E.addColorStop(.5,["#8f5a3a","#855235","#966244","#7e4c31","#8c573a"][M]),E.addColorStop(1,"#74452e"),y.fillStyle=E,y.fillRect(0,T,S,A);for(let R=0;R<70;R++){let C=T+k(A);y.strokeStyle=ee(["#5a3018","#7a4a2c","#c08a60","#6a3c22"]),y.globalAlpha=k(.06,.3),y.lineWidth=k(.6,2.2),y.beginPath();let I=C;y.moveTo(0,I);for(let D=0;D<=S;D+=64)I=ft(I+k(-2.4,2.4),T+2,T+A-2),y.lineTo(D,I);y.stroke()}y.globalAlpha=1;for(let R=0;R<2;R++){let C=k(S),I=T+k(16,A-16);for(let D=11;D>1;D-=2)y.strokeStyle="#4a2612",y.globalAlpha=.34,y.beginPath(),y.ellipse(C,I,D*1.9,D*.8,0,0,et),y.stroke();y.globalAlpha=.6,y.fillStyle="#3a1c0c",y.beginPath(),y.ellipse(C,I,4,2,0,0,et),y.fill(),y.globalAlpha=1}y.fillStyle="#1c0e08",y.fillRect(0,T+A-3,S,4),y.fillStyle="#d8a87c55",y.fillRect(0,T+1,S,2)}})),r=(y,S,v,M,T,A)=>{i.as(q0,150,0,0,()=>{let E=[y-M/2,S+T,v+A/2],R=[y+M/2,S+T,v+A/2],C=[y+M/2,S+T,v-A/2],I=[y-M/2,S+T,v-A/2],D=A/.95;i.quad(E,R,C,I,16777215,[0,0,1,D]),i.quad([E[0],S,E[2]],[R[0],S,R[2]],R,E,13153448,[0,.02,1,.1]),i.quad([C[0],S,C[2]],[I[0],S,I[2]],I,C,13153448,[0,.02,1,.1]),i.quad([R[0],S,R[2]],[C[0],S,C[2]],C,R,11048072,[0,0,.05,1]),i.quad([I[0],S,I[2]],[E[0],S,E[2]],E,I,11048072,[0,0,.05,1])})};r(0,.72,0,4.2,.052,.95),t.box(0,.67,0,4,.05,.72,3810330);for(let y of[-1,1])r(0,.42,y*.945,4.2,.05,.36);t.metal(()=>{for(let y of[-1,1])for(let S of[-1.55,1.55])t.bar([S,.02,y*.98],[S,.68,y*.26],.034,n,8),t.bar([S,.4,-1.02],[S,.4,1.02],.03,n,8),t.cyl(S,0,y*.99,.06,.05,.03,n,10);t.bar([-1.55,.3,0],[1.55,.3,0],.024,n,6)},.5);let o=.13,l=.13,a=.772,c=12853290;t.soft=!1;{let M=[];for(let[A,E,R]of[[.29-.05,.2-.05,0],[.29-.05,-(.2-.05),Z/2],[-(.29-.05),-(.2-.05),Z],[-(.29-.05),.2-.05,Z*1.5]])for(let C=0;C<=5;C++){let I=R+C/5*Z/2;M.push([o+A+N(I)*.05,a+.02,l+E+O(I)*.05])}t.as(Dn,150,20,0,()=>{let A=t.n;t.vert(o,a+.006,l,0,1,0,0,0,11016224);for(let E of M)t.vert(o+(E[0]-o)*.97,a+.006,l+(E[2]-l)*.97,0,1,0,0,0,11016224);for(let E=0;E<M.length;E++)t.i.push(A,A+1+E,A+1+(E+1)%M.length);t.tube([...M,M[0]],.0095,c,8),t.tube([...M,M[0]].map(([E,R,C])=>[o+(E-o)*.975,R-.01,l+(C-l)*.975]),.009,11016224,6)});let T=s.sheet("paper",mn(512,360,(A,E,R)=>{A.fillStyle="#fdf6e8",A.fillRect(0,0,E,R),A.fillStyle="#d9343a";for(let C=0;C<E;C+=20)for(let I of[0,R-20])for(let D=0;D<2;D++)(C/20+D)%2&&A.fillRect(C,I+D*10,20,10);A.globalAlpha=.5,A.font="700 21px Manrope, Arial",A.textAlign="center";for(let C=0;C<6;C++)for(let I=0;I<7;I++)A.save(),A.translate(40+I*74+C%2*36,56+C*50),A.rotate(-.2),(I+C)%3?(A.beginPath(),A.moveTo(0,6),A.bezierCurveTo(-13,-4,-6,-13,0,-6),A.bezierCurveTo(6,-13,13,-4,0,6),A.fill()):A.fillText("my usual",0,6),A.restore()}));T.as(q0,30,0,0,()=>{let R=(C,I)=>{let D=C/14,U=I/9;return[o-.262+D*.524,a+.009+.0022*si(C*1.7,I*1.3,2)+(U>.94||D<.02?.004:0),l+.172-U*.344]};for(let C=0;C<14;C++)for(let I=0;I<9;I++)T.quad(R(C,I),R(C+1,I),R(C+1,I+1),R(C,I+1),16777215,[C/14,I/9,(C+1)/14,(I+1)/9])})}let h=a+.0115;X0(t,o-.168,h,l+.082,.4),X0(t,o-.157,h,l-.082,2.2),t.as(Dn,120,30,0,()=>{for(let y=0;y<14;y++){let S=.6+y/14*3.6,v=.6+(y+1)/14*3.6,M=(A,E,R)=>[o-.168+N(A)*E,h+R,l+.082+O(A)*E],T=A=>.028+.02*si(A*2.1,3,1);t.quad(M(S,.06,0),M(v,.06,0),M(v,.094,T(y+1)),M(S,.094,T(y)),y%2?16183524:15327698),t.quad(M(v,.0605,0),M(S,.0605,0),M(S,.0935,T(y)),M(v,.0935,T(y+1)),y%2?13685980:12107465)}});{let y=o+.03,S=l-.088,v=.082,M=.062,T=.031;t.as(Dn,120,25,0,()=>{let A=(R,C,I)=>[y+R*M*(1+C*.26),h+C*v,S+I*T*(1+C*.42)],E=[];for(let[R,C]of[[1,1],[-1,-1]])for(let D=0;D<8;D++){let U=(D/8*2-1)*C,z=((D+1)/8*2-1)*C,Y=B=>R>0?1-.24*(1-B*B):1.12;t.quad(A(U,0,R),A(z,0,R),A(z,Y(z),R),A(U,Y(U),R),(D%2,14165036)),t.quad(A(z,0,R*.97),A(U,0,R*.97),A(U,Y(U)-.01,R*.97),A(z,Y(z)-.01,R*.97),16248802)}for(let R of[1,-1]){let C=A(R,0,1),I=A(R,0,-1),D=A(R,1.12,-1),U=A(R,1,1);R>0?t.quad(C,I,D,U,12065314):t.quad(I,C,U,D,12065314)}for(let R=-1;R<=1;R++)t.quad(A(R*.42-.13,.18,1.03),A(R*.42+.13,.18,1.03),A(R*.42+.13,.5,1.03),A(R*.42-.13,.5,1.03),16774370)});for(let A=0;A<15;A++)ih(t,y+k(-.052,.052),h+.074+k(.034),S+k(-.018,.02),k(-.5,.5),k(-.6,.6),k(-.6,.6));ih(t,y+.085,h+.006,S+.05,Z/2,.5,0),ih(t,y+.062,h+.012,S+.064,Z/2-.25,1.4,.2),ih(t,y-.062,h+.006,S+.062,Z/2,2.2,0)}{let y=o+.045,S=l+.086;nh(t,y,h,S,[[.034,0,2106414],[.05,.034,2106414],[.0545,.045,2896192],[.0545,.048,3817556],[.05,.046,2896192]],2106414,26,{gloss:150,soak:0}),is(t,y,h+.041,S,.05,(v,M,T)=>[v,M*.15+.05*si(v*6,M*6,T*6),T],(v,M,T)=>lo(15901214,16761930,si(v*8,M*8,T*8)),{detail:4,gloss:210,soak:130}),t.as(Dn,220,120,0,()=>{for(let v=0;v<44;v++){let M=v*2.4,T=bn(v/44)*.043,A=new Ne(.0064,.0031,5,7,Z*1.05),E=si(v*3.1,2,5);t.at(A,y+N(M)*T,h+.0485+k(.0035)+(1-T/.043)*.004,S+O(M)*T,E>.7?14252568:ee([16758830,16762960,16098590]),k(3),k(6),k(3))}});for(let v=0;v<9;v++)is(t,y+k(-.03,.03),h+.0515,S+k(-.03,.03),.007,(M,T,A)=>[M*(1+.5*si(M*3,1,A*3)),T*.25,A],()=>ee([12081684,13201180,10109968]),{detail:2,gloss:120});s.steam.push([y,h+.06,S,.09])}{let y=o+.2,S=l-.03,v=.15,M=R=>.036+.0145*R/v;nh(t,y,h,S,[[.0355,0,13616312],[M(.05),.05,14274500],[M(.1),.1,14735051],[M(v),v,15261652],[M(v)+.003,v+.002,16777215],[M(v)+.003,v+.007,16777215],[M(v)-.002,v+.007,16052200]],14735051,30,{gloss:255,soak:90}),t.as(Dn,160,0,0,()=>{for(let R=0;R<120;R++){let C=k(et),I=k(.006,v-.006),D=M(I)+2e-4,U=k(.0012,.0042);t.box(y+N(C)*D,h+I,S+O(C)*D,U*1.7,U,.0011,ee([2759704,1839632,3811362]),C)}}),t.as(Dn,140,20,0,()=>{for(let C=0;C<24;C++){let I=C/24*et,D=(C+1)/24*et,U=(z,Y)=>[y+N(z)*(M(Y)+9e-4),h+Y,S+O(z)*(M(Y)+9e-4)];t.quad(U(I,.056),U(D,.056),U(D,.084),U(I,.084),C%2?14165036:16777215)}});let T=[];for(let R=0;R<=74;R++){let C=R/74,I=C*et*3.4;T.push([y+N(I)*.0345*(1-C*.9),h+v+.0125+C*.052,S+O(I)*.0345*(1-C*.9)])}t.as(Dn,130,60,0,()=>{t.tube(T,.0152,16775922,9,.007),t.tube(T.map(([R,C,I],D)=>{let U=D/74*et*3.4;return[R+N(U)*.007,C+.004,I+O(U)*.007]}),.0105,16777215,7,.005)}),t.as(Dn,140,0,0,()=>{for(let R=0;R<54;R++){let C=k(et),I=k(),D=.045*(1-I*.78);t.box(y+N(C)*D,h+v+.022+I*.047,S+O(C)*D,k(.002,.006),.003,k(.002,.005),ee([2364946,3416604]),k(3))}}),is(t,y-.03,h+v+.052,S+.006,.021,(R,C,I)=>[R*.18,C,I],(R,C,I)=>mt(C,I)>.86?1839632:2759704,{detail:3,gloss:90}),is(t,y-.0255,h+v+.052,S+.006,.0195,(R,C,I)=>[R*.12,C,I],()=>16644336,{detail:3,gloss:60}),is(t,y-.021,h+v+.052,S+.006,.021,(R,C,I)=>[R*.18,C,I],(R,C,I)=>mt(C,I)>.86?1839632:2759704,{detail:3,gloss:90}),is(t,y+.003,h+v+.077,S,.0115,(R,C,I)=>[R,C*.94-.16*st(0,.55-mt(R,I))*(C>0?1:0),I],()=>12849180,{detail:3,gloss:255,soak:150}),t.tube([[y+.003,h+v+.085,S],[y+.006,h+v+.1,S+.002],[y+.013,h+v+.112,S+.006]],.0011,4876828,4);let A=[y+.012,h+v-.01,S-.016],E=[y+.05,h+v+.135,S-.034];t.as(Dn,170,20,0,()=>{for(let R=0;R<14;R++)t.bar([J(A[0],E[0],R/14),J(A[1],E[1],R/14),J(A[2],E[2],R/14)],[J(A[0],E[0],(R+1)/14),J(A[1],E[1],(R+1)/14),J(A[2],E[2],(R+1)/14)],.0048,R%2?16777215:14165036,8)})}for(let[y,S,v,M]of[[.115,.125,15241258,.3],[.158,.105,8006282,-.2],[-.04,.13,13150328,.1]])nh(t,o+y,h,l+S,[[.0145,0,16052196],[.0185,.014,16052196],[.021,.0155,16777215],[.021,.0175,v],[1e-4,.0178,v]],v,18,{gloss:220,soak:40});t.as(Dn,10,20,0,()=>{for(let y=0;y<4;y++)t.box(o-.045,h+y*.0014,l+.02,.07,.0013,.07,y%2?16051420:16644334,.12+y*.05)});for(let[y,S,v]of[[-1.02,-.17,.3],[1.27,-.06,2]])nh(t,y,a,S,[[.031,0,15725796],[.034,.03,13951664],[.0365,.07,11126890],[.0385,.1,9089610],[.0395,.118,8826440],[.0415,.12,16777215],[.0415,.126,16777215],[.03,.142,16054516],[.008,.146,16054516]],11126890,24,{gloss:255,soak:160}),t.as(Dn,120,20,0,()=>t.bar([y,a+.03,S],[y+.02*O(v),a+.2,S+.02*N(v)],.0045,3041850,7));t.as(Dn,40,0,0,()=>{t.at(new Yi(.165,.2,8,18),1.02,.72,-.93,3105737,0,.3,0,1,1,.72),t.at(new Yi(.12,.08,7,14),1.02+.012,.62,-.93+.12,2643120,0,.3,0,1.05,1,.6),t.at(new Ne(.045,.01,6,14),1.02,.995,-.93,1718909,0,.3);for(let M of[-1,1])t.tube([[1.02+M*.08,.95,-.93-.1],[1.02+M*.13,.8,-.93-.17],[1.02+M*.11,.56,-.93-.12]],.018,1718909,6)}),t.metal(()=>{let M=[];for(let T=0;T<=16;T++){let A=(T/16-.5)*Z*1.05;M.push([1.02+N(A)*.158*O(.3)+.04,.78+O(A)*.17,-.93-N(A)*.158*N(.3)+.115*O(A*.6)])}t.tube(M,.004,13226722,4),t.bar([1.02+.05,.66,-.93+.21],[1.02+.05,.615,-.93+.216],.004,14197324,4)},.7),t.lit(.8,()=>t.at(new _n(.018,0),1.02+.05,.6,-.93+.218,16756800),0),t.as(Dn,255,0,0,()=>t.box(.56,a,.27,.078,.009,.158,1053469,-.35)),t.lit(1.15,()=>t.box(.56,a+.009,.27,.071,8e-4,.15,2058821,-.35),0),t.lit(2.2,()=>{for(let y=0;y<7;y++)t.box(.539+y*.0078,a+.0099,.279-y*.0028,.0042,6e-4,.018+.022*xt(N(y*1.7)),13172700,-.35);t.box(.566,a+.0099,.229,.03,6e-4,.03,5963680,-.35)},0),t.as(nf,250,0,0,()=>{for(let y=0;y<6;y++)t.box(.4-.0072*(2.5-y)*O(.5)*2,a+5e-4,.31+.0072*(2.5-y)*N(.5)*2,.0146,.0016,.054,[16751312,16765066,13172634,9109472,10139903,14195455][y],.5)}),t.box(.4,a+.0022,.31,.03,6e-4,.03,13115434,.5+Z/4),t.box(.4,a+.0026,.31,.016,6e-4,.016,16183551,.5+Z/4);let u=-.46,d=.12,f=.36;t.metal(()=>{t.box(u,a,d,.36,.012,.25,12107724,f)},.55),t.box(u-.004,a+.0122,d-.012,.31,.001,.12,2764605,f);for(let y=0;y<5;y++)for(let S=0;S<13;S++){let v=-.139+S*.0232,M=-.058+y*.0225;t.box(u+v*O(f)+M*N(f),a+.0132,d-v*N(f)+M*O(f),.0194,.0016,.0186,3817810,f)}t.metal(()=>t.box(u+.028,a+.0122,d+.085,.1,.001,.062,10134194,f),.4);let p=new Hn;p.position.set(u-.043,a+.01,d-.118),p.rotation.set(-.32,f,0,"YXZ");let m=new De;m.soft=!1,m.metal(()=>m.box(0,0,0,.36,.235,.008,11186880),.5),m.box(0,.004,.0044,.352,.227,6e-4,790036);let g=new Jt(m.geo(),s.skin);p.add(g);let x=new Jt(new Fn(.336,.208),new Un({color:16777215,map:mn(64,40,(y,S,v)=>{let M=y.createLinearGradient(0,0,S,v);M.addColorStop(0,"#1c69bd"),M.addColorStop(1,"#a34a3f"),y.fillStyle=M,y.fillRect(0,0,S,v)})}));x.position.set(0,.12,.0052),p.add(x),t.box(-1.3,.47,-.94,.36,.07,.28,8007748,.2),t.box(-1.28,.54,-.93,.3,.03,.24,9058896,.26);for(let[y,S,v,M,T]of[[1.62,0,2378554,.21,.4],[1.63,.031,12094010,.2,.2],[1.61,.056,8006196,.18,.5]])t.box(y,a+S,.05,M,.028,M*.72,v,T),t.box(y+.003,a+S+.004,.052,M-.006,.02,M*.72-.004,16051416,T);t.as(Dn,90,20,0,()=>t.at(new Vt(.119,24,16),-1.72,.12,1.35,13658412));for(let[y,S]of[[0,0],[Z/2,0],[0,Z/2]])t.at(new Ne(.1196,.0026,4,36),-1.72,.12,1.35,2364432,y,S);t.soft=!0,t.as(Dn,255,120,0,()=>t.cyl(-.08,a,-.2,.034,.042,.1,12574954,18)),Si(s,-.08,a+.03,-.2,.075,[16747184,16767082,16777215]);let _=3.3,b=4.25,w=(y,S)=>{let v=[];for(let M=0;M<=64;M++){let T=M/64*et;v.push([N(T)*y,S,-O(T)*y])}return v};t.metal(()=>{t.tube(w(_,b),.05,12618308,8),t.tube(w(_-.22,b+.34),.032,12618308,6);for(let y=0;y<32;y++){let S=y/32*et,v=(y+.5)/32*et,M=(y+1)/32*et,T=[N(S)*_,b,-O(S)*_],A=[N(v)*(_-.22),b+.34,-O(v)*(_-.22)],E=[N(M)*_,b,-O(M)*_];t.bar(T,A,.013,11040828,4),t.bar(A,E,.013,11040828,4)}},.65);for(let y=0;y<48;y++){let S=(y+.5)/48*et;e.push({x:N(S)*_,y:b-.13,z:-O(S)*_,size:1.05,on:1}),t.lit(4,()=>t.at(new Vt(.036,8,6),N(S)*_,b-.1,-O(S)*_,16767392))}t.as(Ui,0,0,0,()=>{for(let y=0;y<110;y++){let S=k(et);t.at(new _n(k(.05,.12),0),N(S)*(_+k(-.1,.08)),b+k(-.05,.3),-O(S)*(_+k(-.1,.08)),ee([3959354,5078080,3103286,5933640]))}for(let y=0;y<40;y++){let S=k(et);t.at(new _n(k(.03,.055),0),N(S)*(_+.06),b+k(-.08,.24),-O(S)*(_+.06),ee([16765152,16777215,16769162]))}});for(let y=0;y<8;y++){let S=(y+.5)*Z/4;t.bar([N(S)*(_-.22),b+.34,-O(S)*(_-.22)],[N(S)*17.6,9.4,-O(S)*17.6],.014,659229,3)}for(let y=0;y<4;y++){let S=(y+.5)*Z/4,v=[];for(let M=-8;M<=8;M++){let T=M/8,A=[N(S)*_*T,b-.62*(1-T*T),-O(S)*_*T];v.push(A),M&&Math.abs(M)<8&&M%2===0&&e.push({x:A[0],y:A[1]-.09,z:A[2],size:.85,on:1})}t.tube(v,.009,659229,3)}return n3(s,0,b-.9,0),s.lights.push([0,0,13,16754010,.95],[0,0,6.5,16763024,.36]),p.traverse(y=>y.layers.enable(ye)),{screen:p,face:x}}function n3(s,t,e,n){let i=s.solid;i.metal(()=>{i.cyl(t,e+.2,n,.02,.02,.16,12618308,6),i.cyl(t,e+.12,n,.17,.04,.1,12618308,10),i.cyl(t,e-.2,n,.1,.15,.05,12618308,10);for(let r=0;r<6;r++){let o=r/6*et;i.bar([t+N(o)*.14,e-.16,n+O(o)*.14],[t+N(o)*.14,e+.13,n+O(o)*.14],.009,12618308,4)}},.6),i.lit(6,()=>i.cyl(t,e-.14,n,.085,.085,.24,16765585,12)),s.halos.push([t,e,n,2.4,16758888])}function Z0(s,{w:t=1024,h:e=160,color:n="#ffe2ae",back:i,font:r="800 118px Manrope, Arial"}={}){return mn(t,e,o=>{i&&(o.fillStyle=i,o.fillRect(0,0,t,e)),o.font=r,o.textAlign="center",o.textBaseline="middle",o.fillStyle=n,o.fillText(s,t/2,e*.54,t*.94)})}function $0(s,t){let{solid:e,scene:n,bulbs:i,tags:r,anim:o}=t;Ze(77);let l=(u,d,f,p)=>[wt(u,d,f-p/2),wt(u,d,f+p/2)],a=u=>-xe(u),c=(u,d,f,p,m,g,x)=>{let _=new Jt(new Fn(m,g),new Un({map:u,transparent:!0}));return _.position.set(d,f,p),_.rotation.y=x,_.layers.enable(ye),n.add(_),_},h=(u,d,f,p,m,g,x={})=>{let[_,b]=l(u,d,f,p),[w,y]=[wt(u,d+m,f+p/2),wt(u,d+m,f-p/2)],S=[_,b,w,y];Zn(e,S,0,g,{skip:[0],...x}),bi(e,S,g-.3,4409174),ni(e,S,g-.35,.6,.02,4867152,.3);let[v,M]=wt(u,d+m/2,f);return dr(t,v,g-.3,M,p-1.5,m-1.5,-xe(u)),di(_,b)};{let u="school",d=s[u]-3,f=a(u),p=(M,T,A=0)=>{let[E,R]=wt(u,d+A,M);return[E,T,R]},m=(M,T,A,E,R,C,I=0)=>{let[D,U]=wt(u,d+I,M);e.box(D,T,U,A,E,R,C,f)},g=4.5,x=9.4,_=4.4,b=15,w=(M,T,A)=>p(-O(M)*T,_+N(M)*T,A),y=[15222890,15753295,16219967,16489786,16628293,16765532,16769674,16773304];for(let M=0;M<b;M++){let T=Z*M/b,A=Z*(M+1)/b,E=M<8?M:b-1-M,R=M%2?1:.86;for(let[C,I,D]of[[g,J(g,x,.46),2.5],[J(g,x,.5),J(g,x,R),1.7]])e.lit(D,()=>{let U=w(T+.012,C,-.2),z=w(A-.012,C,-.2),Y=w(A-.012,I,-.2),B=w(T+.012,I,-.2),q=w(T+.012,C,.2),Q=w(A-.012,C,.2),pt=w(A-.012,I,.2),lt=w(T+.012,I,.2);e.quad(U,z,Y,B,y[E]),e.quad(z,U,B,Y,y[E]),e.quad(q,Q,pt,lt,y[E]),e.quad(Q,q,lt,pt,y[E])},0)}e.metal(()=>{for(let M=0;M<=b;M++){let T=Z*M/b;e.bar(w(T,g,0),w(T,x+(M%2?.75:.1),0),.13,14263624,6)}for(let[M,T]of[[g,.24],[J(g,x,.48),.12],[x,.2]]){let A=[];for(let E=0;E<=48;E++)A.push(w(Z*E/48,M,0));e.tube(A,T,14263624,8)}},.65);for(let M=1;M<b;M+=2){let T=w(Z*M/b,x+.95,0);e.lit(9,()=>e.at(new Vt(.2,12,8),...T,16770736)),t.halos.push([...T,2.6,16765056])}for(let M of[-1,1]){e.as($e,2,8,1,()=>{m(M*7.15,0,5.3,_-.3,2.5,12167580),m(M*7.15,0,5.6,.55,3.3,10325896)}),m(M*7.15,_-.3,5.7,.34,2.9,14208192),m(M*7.15,.95,4.2,.1,.6,8147510,-1.52),e.metal(()=>m(M*7.15,2.55,3.5,.09,.06,14263624,-1.3),.6),Si(t,...p(M*8.6,_+.04,-.6),1.1),Si(t,...p(M*9.3,_+.04,.4),1);let[T,A,E]=p(M*4.85,_-1.1,-1.7);ys(t,T,A,E,.36,16756832),t.lights.push([T,E,5,16754784,1.2]),e.as($e,2,0,0,()=>{m(M*14.9,0,10.2,3.4,1.1,9274e3,1),m(M*25.2,0,10.4,2.7,1,8747916,1.6)}),m(M*14.9,3.4,10.6,.24,1.5,13616316,1),m(M*25.2,2.7,10.8,.24,1.4,13616316,1.6);for(let R of[11.4,14.8,18.2]){let[C,,I]=p(M*R,3.64,1);e.lit(4,()=>e.at(new Vt(.24,12,8),C,3.95,I,16767392)),t.halos.push([C,3.95,I,1.9,16763008])}for(let R of[12.5,17]){let[C,,I]=p(M*R,0,-1);e.box(C,0,I,2.2,.6,1,7035468,f),Si(t,C,.6,I,1),Si(t,C+.5,.6,I,.9)}for(let R of[-3.6,-7]){let[C,,I]=p(M*4.6,0,R);e.metal(()=>{e.cyl(C,0,I,.2,.09,.3,2764872,12),e.cyl(C,.3,I,.055,.05,2.7,2764872,8)},.4),e.lit(6,()=>e.at(new Vt(.24,14,10),C,3.2,I,16767392)),t.halos.push([C,3.2,I,2.2,16760944]),t.lights.push([C,I,4.6,16760944,.95]),t.block(C,I,.3)}}{let M=new De,T=[[0,0],[.16,-.02],[.3,-.12],[.38,-.4],[.44,-.86],[.6,-1.16],[.72,-1.26],[.68,-1.3],[.52,-1.2],[.36,-.86],[.3,-.4],[0,-.16]];M.soft=!1,M.metal(()=>{M.at(new nr(T.map(U=>new gt(...U)),28),0,-.35,0,14724172),M.at(new Ne(.13,.04,8,16),0,-.26,0,12159546),M.bar([0,-.7,0],[0,-1.62,0],.035,5915686,6),M.at(new Vt(.13,12,8),0,-1.68,0,5915686)},.8);let A=new Jt(M.geo(),t.skin),[E,R,C]=p(0,_+g-.1,0);A.position.set(E,R,C),A.layers.enable(ye),n.add(A);let I=0,D=0;t.gate={s:d,ring(){I+=2.4}},o.push((U,z)=>{I+=(-D*9.5-I*.42)*z,D+=I*z,A.rotation.x=D+N(U*.7)*.012}),e.metal(()=>e.bar(p(-1.1,_+g-.12),p(1.1,_+g-.12),.09,8018988,8),.5)}let[S,v]=wt(u,d,0);r.push({text:"The Morning Gate",sub:"The Year Tree is behind it",href:"#tree",x:S,y:15.1,z:v,k:u,r:46})}{let u="court",d=s[u]-2,[f,p]=wt(u,d+9,0),m=t.sheet("court",mn(1024,1024,(_,b,w)=>{for(let y=0;y<32;y++){_.fillStyle=["#c07a3a","#cc8543","#b87234","#c67f3d"][y*7%4],_.fillRect(0,y*32,b,32),_.globalAlpha=.16;for(let S=0;S<16;S++)_.fillStyle="#6a3a16",_.fillRect(k(b),y*32+k(30),k(60,240),1);_.globalAlpha=1,_.fillStyle="#8a5424",_.fillRect(y*271%b,y*32,2,32),_.fillRect(y*617%b,y*32,2,32)}_.strokeStyle="#f4f1e8",_.lineWidth=7,_.strokeRect(26,26,b-52,w-52),_.fillStyle="#1c3f9d",_.fillRect(352,600,320,398),_.strokeRect(352,600,320,398),_.beginPath(),_.arc(512,600,118,0,et),_.stroke(),_.beginPath(),_.arc(512,930,420,Z,et),_.stroke(),_.beginPath(),_.moveTo(92,930),_.lineTo(92,998),_.moveTo(932,930),_.lineTo(932,998),_.stroke(),_.beginPath(),_.arc(512,26,118,0,Z),_.stroke(),_.fillStyle="#1c3f9d",_.fillRect(0,0,b,22),_.fillRect(0,w-22,b,22),_.fillRect(0,0,22,w),_.fillRect(b-22,0,22,w)}));m.as(10,235,0,0,()=>m.quad([f-7.5,.03,p+7.5],[f+7.5,.03,p+7.5],[f+7.5,.03,p-7.5],[f-7.5,.03,p-7.5],16777215));let g=d+15.6,x=(_,b,w)=>{let[y,S]=wt(u,g+_,b);return[y,w,S]};e.metal(()=>{e.bar(x(1.9,0,0),x(1.9,0,3),.15,1849982,10),e.bar(x(1.9,0,3),x(.12,0,3.35),.1,1849982,8),e.bar(x(1.9,0,2.2),x(.12,0,3),.05,1849982,6)},.5),e.box(...x(1.9,0,0),.8,1.7,.5,13123630);{let[_,b,w]=x(0,0,2.9);e.box(_,b,w,1.86,1.1,.05,15265530),e.box(_,b-.06,w-.02,1.9,.09,.1,1849982);for(let[y,S,v,M]of[[0,.12,.62,.045],[0,.55,.62,.045]])e.box(_+y,b+S,w-.035,v,M,.02,13907244);for(let y of[-1,1])e.box(_+y*.29,b+.12,w-.035,.045,.475,.02,13907244);e.metal(()=>e.at(new Ne(.23,.018,8,28),_,3.05,w-.3,16734750,Z/2),.4)}for(let _ of[-1,1]){for(let b=0;b<5;b++){let[w,y]=wt(u,d+9,_*(8.4+b*.75));e.box(w,0,y,.75,.4+b*.42,13.4,b%2?5205166:4349080);for(let S=0;S<13;S++)e.box(w,.4+b*.42,y-6+S,.42,.06,.5,b%2?15249466:15919832)}for(let b of[2,16]){let[w,y]=wt(u,d+b,_*7.9);e.metal(()=>{e.cyl(w,0,y,.16,.1,9.4,1712696,8)},.4);let[S,v]=wt(u,d+b,_*7);e.metal(()=>{e.bar([w,9.3,y],[S,9.5,v],.06,1712696),e.box(S,9.3,v,.5,.6,2.2,1712696)},.4),e.lit(11,()=>{for(let M=0;M<4;M++)e.box(S-_*.26,9.36,v-.78+M*.52,.06,.42,.42,16773848)}),t.halos.push([S-_*.4,9.6,v,5.5,16771784]),t.lights.push([S-_*3,v,9,16770752,1.15])}e.metal(()=>{for(let y=0;y<9;y++){let[S,v]=wt(u,d+17.4,_*(1+y*.95));e.bar([S,0,v],[S,3.6,v],.03,5925514,4)}let[b,w]=[wt(u,d+17.4,_*1),wt(u,d+17.4,_*8.6)];for(let y of[.1,1.8,3.6])e.bar([b[0],y,b[1]],[w[0],y,w[1]],.03,5925514,4)},.4)}{let[_,b]=wt(u,d+11.5,1.4);e.as(11,90,0,0,()=>e.at(new Vt(.12,18,12),_,.15,b,13658412));for(let w of[0,Z/2])e.at(new Ne(.121,.004,4,24),_,.15,b,2759188,0,w)}r.push({text:"The court",sub:"Basketball and volleyball",href:"#court",x:f,y:4.7,z:wt(u,g,0)[1],k:u,r:34})}{let u="food",d=s[u],f=17,[p,m]=l(u,d,0,f),g=vs(t,p,m,"diner",{floors:4}),x=h(u,d,0,f,14,g,{color:14192764,seed:21}),_=(y,S)=>{let[v,M]=wt(u,d+y,S);e.metal(()=>{e.cyl(v,0,M,.05,.05,.72,12107726,8),e.cyl(v,0,M,.28,.2,.04,12107726,14)},.7),e.cyl(v,.72,M,.52,.52,.05,16052198,22),e.metal(()=>e.cyl(v,.715,M,.535,.535,.035,13160152,22),.8);for(let T=0;T<4;T++){let A=T*et/4+S,E=v+N(A)*.84,R=M+O(A)*.84;e.metal(()=>e.cyl(E,0,R,.035,.035,.46,12107726,8),.8),e.as(11,120,0,0,()=>e.cyl(E,.46,R,.2,.2,.1,12855848,16))}e.cyl(v+.14,.77,M,.03,.035,.1,12855848,8),e.cyl(v+.2,.77,M+.06,.03,.035,.1,15249450,8),e.lit(5,()=>e.cyl(v-.1,.77,M,.045,.045,.12,16761963,8),3),i.push({x:v-.1,y:.95,z:M,size:.8,on:1}),t.lights.push([v,M,2.6,16756832,.6]),t.block(v,M,1)};for(let[y,S]of[[-5.6,-3.4],[-2.9,-5.4],[3.2,-4.4],[6,-2.9]])_(S,y);let[b,w]=wt(u,d,0);r.push({text:"The Bench",sub:"My usual is a lot",href:"#bench",x:b,y:7.4,z:w,k:u,r:40})}{let u="fits",d=s[u],f=16.6,[p,m]=l(u,d,0,f),g=vs(t,p,m,"hall"),x=a(u),_=h(u,d,0,f,12,g,{color:13615290,seed:44});for(let v=0;v<4;v++){let[M,T]=wt(u,d-.9-v*.55,0);e.as($e,2,0,0,()=>e.box(M,0,T,8.5-v*.4,.6-v*.15,.7,9076872,x))}{let[v,M]=wt(u,d-6.4,0);e.box(v,.005,M,2.3,.03,7.4,9181736,x);for(let T of[-1,1]){let[A,E]=wt(u,d-6.4,T*1.08);e.box(A,.006,E,.09,.034,7.4,14197324,x)}}let[b,w]=wt(u,d-7.2,0);e.metal(()=>{e.cyl(b,0,w,.78,.7,.18,9071160,28),e.cyl(b,1.04,w,.56,.56,.06,14197324,28)},.7),e.as(10,200,0,0,()=>e.cyl(b,.18,w,.52,.46,.86,1841190,28)),t.plinth=[b,1.1,w];{let[v,M]=wt(u,d-6.78,0);e.box(v,1.1,M,1.3,2.02,.07,790564,x),e.metal(()=>{for(let T of[-1,1]){let[A,E]=wt(u,d-6.8,T*.67);e.box(A,1.1,E,.05,2.06,.1,14197324,x)}e.box(v,3.12,M,1.39,.05,.1,14197324,x)},.7)}for(let v of[-1,1]){let[M,T]=wt(u,d-9.6,v*1.5),[A,E]=wt(u,d-7.2,v*1.6),[R,C]=wt(u,d-4.2,v*1.7);for(let[I,D]of[[M,T],[A,E],[R,C]])e.metal(()=>{e.cyl(I,0,D,.17,.13,.05,14197324,14),e.cyl(I,0,D,.03,.03,.95,14197324,8),e.at(new Vt(.06,12,8),I,.99,D,15252592)},.75);for(let[I,D]of[[[M,T],[A,E]],[[A,E],[R,C]]]){let U=[];for(let z=0;z<=8;z++){let Y=z/8;U.push([J(I[0],D[0],Y),.88-.9*Y*(1-Y),J(I[1],D[1],Y)])}e.tube(U,.03,10493488,6)}}t.lights.push([b,w,5,16773328,1.8]);let[y,S]=wt(u,d-7.2,0);r.push({text:"Lot no. 11",sub:"The silver necklace",href:"#auction",x:y,y:3.75,z:S,k:u,r:36}),t.block(b,w,.95)}{let u="city",d=s[u],[f,p]=l(u,d,-6,12.4),[m,g]=l(u,d,5.9,10.8),x=vs(t,f,p,"cinema",{floors:6}),_=vs(t,m,g,"records",{floors:6}),b=h(u,d,-6,12.4,13,x,{color:11058352,seed:61}),w=h(u,d,5.9,10.8,13,_,{color:10260680,seed:72});for(let T=0;T<=26;T++){let[A,E,R]=b.at(.7+T*(b.w-1.4)/26,4.62,1.98);i.push({x:A,y:E,z:R,size:.62,on:1})}for(let T=0;T<=20;T++){let[A,E,R]=b.at(.8+T*(b.w-1.6)/20,3.92,1.3);T%2&&i.push({x:A,y:E,z:R,size:.5,on:1})}e.lit(2.4,()=>{let[T,,A]=b.at(b.w/2,0,1);e.box(T,3.72,A,b.w*.84,.05,1.7,16765066,a(u))}),so(t,"yorknew",b,b.w-1.2,st(x,_)-.2,2.5,{drop:4,legs:.8});for(let T=0;T<7;T++)t.lights.push([...b.g(T*2.1+.2,2.4),4.4,16760928,1.15]);let[y,S]=wt(u,d,-6),[v,M]=wt(u,d,5.9);r.push({text:"Cinema",sub:"What I\u2019d put on",href:"#cinema",x:y,y:8.6,z:S,k:u,r:34},{text:"Records",sub:"My playlist",href:"#music",x:v,y:6.2,z:M,k:u,r:34})}{let d=s.lab,f=a("lab"),p=(_,b,w=-.03)=>{let[y,S]=wt("lab",d+w,_);return[y,b,S]},m=(_,b)=>wt("lab",d+_,b);for(let _ of[-1,1]){let[b,w]=m(5,_*7.9);e.box(b,0,w,6.6,13,10,15331062,f),e.box(b,13,w,7.2,.6,10.6,11452374,f);for(let y=1;y<6;y++)e.box(...p(_*7.9,y*2.17,-.02),6.66,.06,.08,9149882,f);for(let y of[4.72,11.1])e.box(...p(_*y,0,-.1),.36,13,.4,12043738,f);e.lit(3.2,()=>{e.box(...p(_*7.9,12.7,-.16),6.6,.08,.08,10481919,f),e.box(...p(_*4.52,.2,-.2),.08,12.4,.08,10481919,f)})}{let b=m(-.6,-4.5),w=m(-.6,4.5),y=m(9.6,4.5),S=m(9.6,-4.5);Zn(e,[b,w,y,S],4.2,15,{kind:Pn,color:10475752,seed:12,lit:1.9,cw:1.5,ch:2.7}),bi(e,[b,w,y,S],15,10465480),ni(e,[b,w,y,S],15-.1,.5,.2,14674166),e.metal(()=>e.at(new Vt(3.4,28,12,0,et,0,Z/2),...(T=>[T[0],15+.3,T[1]])(m(4.8,0)),14674166),.7);let[v,M]=m(4.8,0);e.lit(3,()=>e.box(v,15+.8,M,.7,3.2,7,10481919,f+.5)),e.cyl(v,15,M,3.7,3.7,.4,9149882,28)}{let[_,b]=m(-1.7,0);e.box(_,3.85,b,10.4,.24,3.4,14674166,f),e.lit(1.5,()=>e.box(_,3.8,b,9.8,.05,3,14679295,f));for(let w of[-1,1]){let[y,S]=m(-3.1,w*4.7);e.metal(()=>e.cyl(y,0,S,.09,.09,3.9,12043738,10),.6)}}[[-7.9,8.7],[7.9,8.7],[-7.9,4.4],[7.9,4.4]].forEach(([_,b])=>{let[w,y,S]=p(_,b);e.metal(()=>e.at(new Ne(1.62,.15,8,36),w,y,S,7177640,0,f),.6),e.lit(1.2,()=>e.at(new Li(1.6,34),w,y,S,4175816,0,f),0)});{let _=p(-4.3,0,-.5),b=p(4.3,0,-.5);Zn(e,[[_[0],_[2]],[b[0],b[2]],[b[0],b[2]+.01],[_[0],_[2]+.01]],.05,3.75,{kind:Pn,color:12577522,seed:77,lit:2,cw:1.43,ch:3.7,skip:[1,2,3]})}for(let _ of[-4.3,-2.1,-1.05,0,1.05,2.1,4.3])e.metal(()=>e.box(...p(_,.05,-.6),.07,3.7,.1,6124433,f),.6);e.box(...p(0,2.55,-.62),8.6,.07,.1,6124433,f);{let[_,b]=m(-7.2,3.9);e.cyl(_,0,b,1,.9,.45,13227238,24);let w=new De;w.soft=!1;let y=[[],[]];for(let v=0;v<=34;v++){let M=v*.36,T=.1+v*.098;for(let A of[0,1])y[A].push([N(M+A*Z)*.62,T,O(M+A*Z)*.62]);v%2===0&&w.metal(()=>{let A=y[0][v],E=y[1][v],R=[0,T,0];w.bar(A,R,.045,[16743002,16762442,5951743,8060826][v/2%4],6),w.bar(R,E,.045,[5951743,8060826,16743002,16762442][v/2%4],6)},.5),w.metal(()=>{for(let A of[0,1])w.at(new Vt(.1,10,8),...y[A][v],A?9416959:15397631)},.7)}w.lit(1.4,()=>{for(let v of y)w.tube(v,.05,10479871,6)},0);let S=new Jt(w.geo(),t.skin);S.position.set(_,.45,b),S.layers.enable(ye),n.add(S),o.push(v=>{S.rotation.y=v*.35}),t.lights.push([_,b,4.5,9429247,1.1]),t.halos.push([_,2.2,b,4.4,9428223]),t.block(_,b,1.15)}for(let _=0;_<5;_++)t.lights.push([...m(-3.2,-5+_*2.5),4.6,12578559,.62]);let[g,x]=m(-.2,0);r.push({text:"The lab",sub:"What I work on",href:"#research",x:g,y:5.2,z:x,k:"lab",r:36})}{let u="sacramento",d=s[u]+3,f=a(u),p=6.7,m=(y,S)=>wt(u,d+y,S),g=3095130;{let[y,S]=m(-4.5,0);e.box(y,p-.36,S,29,.36,4,5923712,f),e.box(y,p,S,29,.05,4,10130592,f),e.box(...(v=>[v[0],p+.05,v[1]])(m(-2.75,0)),29,.02,.34,15254074,f)}for(let y=-13;y<=13;y+=5.2)for(let S of[-6,-3.1]){if(xt(y)<4.4&&S<-5)continue;let[v,M]=m(S,y);e.metal(()=>{e.box(v,0,M,.42,p-.3,.42,g,f)},.4),e.box(v,0,M,.8,.5,.8,2239298,f)}for(let y of[-1,1]){let S=M=>-6.5-(15-M)*.42,v=M=>(M+1)*p/16;for(let M=0;M<16;M++){let[T,A]=m(S(M),y*3.6);e.as($e,2,0,0,()=>e.box(T,v(M)-.09,A,2.1,.09,.44,9079964,f)),e.metal(()=>e.box(...(E=>[E[0],v(M)-.03,E[1]])(m(S(M)-.2,y*3.6)),2.1,.035,.05,13145663,f),.6)}e.metal(()=>{for(let M of[-1.08,1.08]){let T=m(S(0)-.3,y*3.6+M),A=m(S(15)+.2,y*3.6+M);e.bar([T[0],.12,T[1]],[A[0],p-.1,A[1]],.09,g,5),e.bar([T[0],1.15,T[1]],[A[0],p+1,A[1]],.04,13145663,6);for(let E=0;E<16;E+=1){let[R,C]=m(S(E),y*3.6+M);e.bar([R,v(E),C],[R,v(E)+1,C],.016,g,3)}}for(let M of[6,11]){let[T,A]=m(S(M),y*3.6);e.box(T,0,A,.16,v(M)-.1,.16,g,f)}},.45);for(let M=0;M<16;M+=5){let[T,A]=m(S(M),y*4.68);e.lit(4,()=>e.at(new Vt(.09,8,6),T,v(M)+1.1,A,16767392)),t.halos.push([T,v(M)+1.1,A,.8,16760944])}}{let y=(v,M,T)=>{let[A,E]=m(v,M);return[A,T,E]};for(let v of[-1,1])e.as($e,2,0,0,()=>e.box(...y(-3.4,v*4.5,0),3.4,3.3,1.7,5915704,f)),e.lit(1.5,()=>{for(let M of[-.8,.8])e.box(...y(-4.27,v*4.5+M,1.25),1.15,1.1,.04,16764816,f)}),e.metal(()=>{for(let M of[-1.42,0,1.42])e.box(...y(-4.3,v*4.5+M,1.1),.08,1.4,.1,13145663,f);e.box(...y(-4.34,v*4.5,1.08),3.2,.08,.34,13145663,f)},.6),e.box(...y(-3.4,v*4.5,3.3),3.7,.16,2,3812392,f);for(let v of[-5.4,-2.6])for(let M of[-1.6,1.6]){let T=y(v,M,p-1.1);e.bar([T[0],p-.36,T[2]],T,.014,g,3),e.lit(4.4,()=>e.at(new Vt(.15,10,8),...T,16765073)),t.halos.push([...T,1.6,16758888])}for(let v=0;v<3;v++)t.lights.push([...m(-4,-2.6+v*2.6),4.6,16758888,1.1]);let S=di(m(-6.62,-2.5),m(-6.62,2.5));ns(t,"station",S,2.5,p-1.28,.56,{z:.06})}let x=11,_=y=>{let S=y*Z;return[-4.5+O(S)*2.9,p+2.5+N(S)*1.5]};e.metal(()=>{for(let y=0;y<x;y++){let S=-13+y*2.6,v=[];for(let M=0;M<=10;M++){let[T,A]=_(M/10),[E,R]=m(T,S);v.push([E,A,R])}e.tube(v,.07,g,5);for(let M of[-7.4,-1.6]){let[T,A]=m(M,S);M>-2||e.bar([T,p,A],[T,p+2.5,A],.07,g,6)}}for(let y of[0,2,4,5,6,8,10]){let[S,v]=_(y/10),[M,T]=m(S,-13),[A,E]=m(S,13);e.bar([M,v,T],[A,v,E],.05,g,5)}},.5),e.metal(()=>{for(let y=0;y<x-1;y++)for(let S=0;S<10;S++){let[v,M]=_(S/10),[T,A]=_((S+1)/10),E=m(v,-13+y*2.6+.08),R=m(v,-13+y*2.6+2.52),C=m(T,-13+y*2.6+2.52),I=m(T,-13+y*2.6+.08),D=(y*7+S*3)%5<4?5074828:7181232,U=[E[0],M,E[1]],z=[R[0],M,R[1]],Y=[C[0],A,C[1]],B=[I[0],A,I[1]];e.quad(U,z,Y,B,D),e.quad(B,Y,z,U,D)}},.94);for(let y=0;y<5;y++){let[S,v]=m(-4.5,-10.4+y*5.2);e.bar([S,p+2.9,v],[S,p+3.9,v],.02,g,3),e.lit(7,()=>e.at(new Vt(.2,10,8),S,p+2.75,v,16768160)),t.halos.push([S,p+2.75,v,2.4,16763008]),y!==2&&ro(t,S,v,f)}{let[y,S]=m(-7.6,0);e.metal(()=>{e.at(new tn(1.02,1.02,.4,32),y,p+5.2,S,13145663,Z/2,0,0)},.6);let v=mn(256,256,E=>{E.fillStyle="#fff4dc",E.beginPath(),E.arc(128,128,126,0,et),E.fill(),E.fillStyle="#1c2236";for(let R=0;R<12;R++)E.save(),E.translate(128,128),E.rotate(R*Z/6),E.fillRect(-4,-116,8,R%3?14:26),E.restore()}),M=c(v,...(E=>[E[0],p+5.2,E[1]])(m(-7.82,0)),1.8,1.8,f+0),T=[[.62,.09],[.86,.055]].map(([E,R])=>{let C=new Fn(R,E);C.translate(0,E/2-.08,0);let I=new Jt(C,new Un({color:1316904}));return I.position.copy(M.position),I.position.x+=N(f)*.02,I.position.z+=O(f)*.02,I.rotation.y=f,I.rotation.order="YXZ",n.add(I),I});M.material.color.setScalar(1.25);let A=-1;o.push(()=>{let E=t.hourNow;xt(E-A)<.004||(A=E,T[0].rotation.z=-(E%12)/12*et,T[1].rotation.z=-(E%1)*et)}),t.halos.push([y,p+5.2,S,4,16770744])}t.station={k:u,s:d,deck:p};let[b,w]=m(-7.55,0);c(Z0("SACRAMENTO",{back:"#143a7a",color:"#ffffff",h:150}),b,p+3.2,w,5.6,.82,f).material.color.setScalar(1.3);for(let y=0;y<5;y++)t.lights.push([...m(-9,-8+y*4),5,16765072,.9]);r.push({text:"The station",sub:"A trip to the Capitol",href:"#friends/places/sacramento",x:b,y:p+6.6,z:w,k:u,r:38})}{let u="quiet",d=s[u],f=d+13,p=(_,b)=>wt(u,f+_,b),m=a(u);for(let[_,b,w]of[[-9,-7.5,1.5],[-10,8,1.4],[-3,-11,1.8],[-1,11.5,1.7],[7,-9.6,1.9],[8.5,9.4,1.9],[3,-13.5,1.5],[13,-9,1.7],[13.6,8.6,1.8]]){let[y,S]=p(_,b);t.saplings.push([y,0,S,w*1.35])}ro(t,...p(1.5,3.4),m+Z-.5),ro(t,...p(-3.4,-3.2),m+.4);for(let _ of[-1,1]){let[b,w]=p(-7.5,_*2.6);e.as($e,2,0,0,()=>e.box(b,0,w,1,4.4,1,9081768,m)),e.box(b,4.4,w,1.3,.3,1.3,10726333,m)}for(let _=0;_<11;_++){let b=(_+.5)/11*Z,[w,y]=p(-7.5,-O(b)*2.6);e.box(w,4.5+N(b)*2.3,y,.92,.62,.95,_===5?12173778:9410734,m)}e.as(Ui,0,0,0,()=>{for(let _=0;_<46;_++){let b=k(Z),[w,y]=p(-7.5+k(-.5,.5),-O(b)*(2.6+k(.5)));e.at(new _n(k(.12,.26),0),w,4.6+N(b)*2.6+k(-.1,.2),y,ee([3959354,5078080,3103286]))}});{let[_,b]=p(-1,-1.8);e.metal(()=>e.cyl(_,.02,b,3.1,3.1,.04,794672,36),.95);for(let w=0;w<26;w++){let y=w/26*et;e.at(new _n(k(.22,.36),0),_+N(y)*3.2,.08,b+O(y)*3.2,ee([8028304,6975620,9080992]),k(3),k(3))}for(let w=0;w<9;w++){let y=k(et),S=k(.6,2.6),v=_+N(y)*S,M=b+O(y)*S;e.as(Ui,0,0,0,()=>e.cyl(v,.06,M,.26,.26,.02,4028996,9)),w%2&&e.lit(.5,()=>e.at(new _n(.09,0),v,.14,M,ee([16756944,16770800])))}t.block(_,b,3.3)}{let[y,S]=p(14.5,0),v=13223098;e.as($e,2,0,0,()=>e.box(y,0,S,5.2,4.2,7,v,m));let M=di(...(Y=>Y)([wt(u,f+11,-5.2/2),wt(u,f+11,5.2/2)])),T=M.at(0,4.2,.02),A=M.at(5.2,4.2,.02),E=M.at(5.2/2,7,.02),R=M.at(0,4.2,-7),C=M.at(5.2,4.2,-7),I=M.at(5.2/2,7,-7);e.as($e,2,0,0,()=>{e.tri(T,A,E,[0,0],[1,0],[.5,1],v),e.tri(C,R,I,[0,0],[1,0],[.5,1],v)});let D=.32,U=(Y,B,q)=>M.at(Y,B,q);e.quad(U(-D,3.95,D),U(5.2/2,7.18,D),U(5.2/2,7.18,-7-D),U(-D,3.95,-7-D),4014680),e.quad(U(5.2/2,7.18,D),U(5.2+D,3.95,D),U(5.2+D,3.95,-7-D),U(5.2/2,7.18,-7-D),4014680),e.lit(2.1,()=>{e.box(...M.at(5.2/2,.1,.03),1.3,2.1,.05,16761466,m),e.at(new Li(.65,20,0,Z),...M.at(5.2/2,2.2,.06),16761466,0,m)});for(let Y of[-1,1])e.lit(1.7,()=>{for(let B=0;B<4;B++){let q=M.at(Y>0?5.23:-.03,1.3,-1.1-B*1.6);e.box(...q,.05,1.7,.62,ee([16754784,16747114,16765056]),m)}});let z=mn(256,256,Y=>{Y.fillStyle="#1a1420",Y.beginPath(),Y.arc(128,128,127,0,et),Y.fill();let B=["#ffb84a","#ff6a4a","#5a8aff","#ffd98a","#c05aff","#5ad0b0"];for(let[q,Q,pt]of[[8,28,70],[16,76,118]])for(let lt=0;lt<q;lt++)Y.fillStyle=B[(lt*5+q)%6],Y.beginPath(),Y.arc(128,128,pt,lt/q*et+.05,(lt+1)/q*et-.05),Y.arc(128,128,Q,(lt+1)/q*et-.05,lt/q*et+.05,!0),Y.fill();Y.fillStyle="#fff0c0",Y.beginPath(),Y.arc(128,128,22,0,et),Y.fill()});c(z,...M.at(5.2/2,4.55,.08),1.9,1.9,m).material.color.setScalar(1.9),e.box(...M.at(5.2/2,7.1,-.1),.13,1.5,.13,15261900,m),e.box(...M.at(5.2/2,8,-.1),.74,.13,.13,15261900,m),e.lit(1.2,()=>e.box(...M.at(5.2/2,7.12,-.02),.05,1.42,.02,16773324,m)),t.lights.push([...M.g(5.2/2,1.6),5.5,16758888,1.5]),t.halos.push([...M.at(5.2/2,2.2,.6),6,16758888]);for(let Y=0;Y<7;Y++){let[B,q]=p(9.4-Y*2.3,Y%2?.6:-.35);e.box(B,.01,q,1.3,.05,.9,9079960,m+k(-.3,.3))}}for(let _=0;_<14;_++){let b=_/14*et,[w,y]=p(1+O(b)*8,N(b)*7);e.box(w,0,y,.26,.12,.26,5922416),e.lit(4,()=>e.box(w,.12,y,.18,.26,.18,16763272)),e.box(w,.38,y,.32,.08,.32,5922416,0,.4),i.push({x:w,y:.5,z:y,size:.9,on:1}),t.lights.push([w,y,2.6,16756832,.6])}for(let _=0;_<10;_++){let b=k(et),[w,y]=p(1+O(b)*k(4.5,9),N(b)*k(4.5,9));Si(t,w,.02,y,.8)}t.flies.push([...p(1,0),9]);let[g,x]=p(-7.5,0);r.push({text:"The garden",sub:"Following Jesus",href:"#faith",x:g,y:8.2,z:x,k:u,r:38})}t.names=u=>{for(let d of Object.keys(s)){let f=new Jt(new Fn(2.5,.36),new Un({map:Z0(u[d].name,{color:"#f2c078",h:148}),transparent:!0,depthWrite:!1,opacity:.95})),[p,m]=wt(d,6.6,0);f.rotation.set(-Z/2,0,-xe(d),"YXZ"),f.rotation.set(-Z/2,0,-xe(d)),f.position.set(p,.02,m),f.renderOrder=14,n.add(f)}}}var K0=s=>J(7.6,3.5,Math.pow(ut(1,s/62),.72))+9*Math.exp(-s/2.6)*.42,ff=7.2,sh=2.42;function Oi(s,t=0){let e=.1+s*ff,n=Z+s*sh*1,i=K0(st(0,e))+2.35+t;return{x:nn[0]+N(n)*i,y:e,z:nn[1]-O(n)*i,a:n,r:i}}function J0(){return mn(256,256,(s,t)=>{for(let[e,n,i]of[["#2c3a2c",60,28],["#4a5f45",90,22],["#6f8a62",120,17],["#97b083",110,12],["#c3d6a6",60,8],["#eef4d2",14,5]])for(let r=0;r<n;r++){let o=k(et),l=Math.sqrt(k())*(t*.43-i*.7),a=t/2+O(o)*l,c=t/2+N(o)*l*.84-(i<13?14:0),h=k(Z);s.fillStyle=e,s.beginPath(),s.ellipse(a,c,i*k(.4,.66),i*k(.18,.32),h,0,et),s.fill()}s.globalCompositeOperation="destination-out";for(let e=0;e<300;e++){let n=k(et),i=t*.33+k(t*.2);s.beginPath(),s.ellipse(t/2+O(n)*i,t/2+N(n)*i*.86,k(3,9),k(2,6),k(Z),0,et),s.fill()}})}function j0(s,t,e,n,i,{cast:r=!0}={}){let o=new ce,l=[],a=[],c=[];for(let m=0;m<3;m++){let g=m*Z/3+.2,x=N(g),_=O(g),b=l.length/3,w=.16*(m-1);l.push(-_,-1,-x+w,_,-1,x+w,_,1,x-w,-_,1,-x-w),a.push(0,0,1,0,1,1,0,1),c.push(b,b+1,b+2,b,b+2,b+3)}{let m=l.length/3;l.push(-1,.05,1,1,.05,1,1,.05,-1,-1,.05,-1),a.push(0,0,1,0,1,1,0,1),c.push(m,m+1,m+2,m,m+2,m+3)}o.setAttribute("position",new Ht(l,3)),o.setAttribute("uv",new Ht(a,2)),o.setIndex(c);let h=new Float32Array(n.length*4);n.forEach(([m,g,x,_,b=1,w=m,y=g-_*.3,S=x],v)=>h.set([w,y,S,b],v*4)),o.setAttribute("aCore",new Qe(h,4));let u="attribute vec4 aCore;varying vec2 vUv;varying vec3 vW,vN;varying float vT,vH;uniform float uTime;void main(){vUv=uv;vec4 w=instanceMatrix*vec4(position,1.);float h=fract(sin(dot(instanceMatrix[3].xz,vec2(12.98,78.23)))*43758.5);vH=h;vT=aCore.w;float sway=sin(uTime*.8+w.x*.35+w.z*.3)*.05+sin(uTime*2.1+h*20.+w.y)*.018;w.x+=sway;w.z+=sway*.6;vW=w.xyz;vN=normalize(w.xyz-aCore.xyz+vec3(0.,.35,0.));gl_Position=projectionMatrix*viewMatrix*w;}",d=new ue({side:Be,uniforms:{...t.u,uSeason:e,map:{value:i}},vertexShader:u,fragmentShader:`varying vec2 vUv;varying vec3 vW,vN;varying float vT,vH;uniform sampler2D map;uniform vec3 uSeason;${Fi}${ln}
  void main(){vec4 t=texture2D(map,vUv);if(t.a<mix(.45,.8,uSeason.z*step(.3,vH)))discard;float l=dot(t.rgb,vec3(.3,.6,.1));vec3 green=mix(vec3(.10,.26,.09),vec3(.30,.44,.12),vH)*vT,pink=mix(vec3(.95,.38,.52),vec3(1.,.72,.78),vH),gold=mix(vec3(.82,.16,.04),vec3(1.,.56,.08),fract(vH*3.7)),bare=vec3(.24,.17,.12);
  vec3 a=(uSeason.x*pink*.86+uSeason.y*gold*.8+uSeason.z*bare+(1.-uSeason.x-uSeason.y-uSeason.z)*green)*(.35+2.1*l);vec3 n=normalize(vN),e=normalize(cameraPosition-vW);
  vec3 c=a*(lightOn(n,vW,.55+.45*smoothstep(-.6,.6,n.y))+uSunCol*.34*pow(max(dot(-e,uSunDir),0.),3.)*l*2.);if(uSnow>.01){float s=uSnow*smoothstep(.0,.55,n.y+l*.5-.25);c=mix(c,vec3(.8,.86,.96)*lightOn(vec3(0.,1.,0.),vW,1.),s*.92);}
  gl_FragColor=vec4(c,1.);${Ln}}`}),f=new In(o,d,n.length),p=new We;return n.forEach(([m,g,x,_],b)=>{p.position.set(m,g,x),p.scale.set(_,_*.86,_),p.rotation.set(k(-.3,.3),b*1.7,k(-.2,.2)),p.updateMatrix(),f.setMatrixAt(b,p.matrix)}),f.frustumCulled=!1,f.layers.enable(ye),r&&f.layers.enable(_a),s.add(f),f}function df(s,t,e,n,i,r=1){let o=s.solid,l=k(1.7,2.2)*r,a=k(-.18,.18),c=k(-.18,.18),h=[e+a,n+l,i+c],u=ee([4864564,5522490,4076078]);o.tube([[e,n,i],[e+a*.2,n+l*.5,i+c*.4],h],.085*r,u,6,.055*r);let d=h[0],f=h[1]+.95*r,p=h[2];for(let m=0;m<4;m++){let g=m*1.7+e,x=[d+N(g)*.62*r,h[1]+k(.45,.95)*r,p+O(g)*.62*r];o.tube([[h[0],h[1]-.2*r,h[2]],[J(h[0],x[0],.5),J(h[1],x[1],.4),J(h[2],x[2],.5)],x],.042*r,u,4,.015)}for(let m=0;m<12;m++){let g=m*2.4,x=m/12,_=bn(1-(x*1.7-.75)**2*.8)*.78*r;t.push([d+N(g)*_,f+(x*1.5-.62)*r,p+O(g)*_,k(.52,.78)*r,k(.8,1.2),d,f-.2*r,p])}for(let m=0;m<9;m++){let g=m*2.4+1,x=m/9;s.bulbs.push({x:d+N(g)*.95*r,y:f+(x*1.5-.7)*r,z:p+O(g)*.95*r,size:.42,on:1})}}function Q0(s,t){Ze(5);let{solid:e,bulbs:n}=s,[i,r]=nn,o=66,l=[6965822,7623491,5914678,8281160],a=56,c=72,h=y=>{let S=o*Math.pow(y/c,1.25),v=K0(S),M=[];for(let T=0;T<=a;T++){let A=T/a*et,E=1+.095*N(A*7+S*.05)+.055*N(A*13-S*.08)+.028*N(A*29+S*.21)+(S<7?.17*(1-S/7)**2*st(0,N(A*5)):0);M.push([i+N(A+S*.012)*v*E,S,r-O(A+S*.012)*v*E])}return M},u=new Xt,d=new Xt(15769680),f=h(0);for(let y=1;y<=c;y++){let S=h(y);for(let v=0;v<a;v++){let M=(f[v][1]+S[v][1])/2,T=.62+.38*(.5+.5*N((v+.5)/a*et*7+M*.05))*(.6+.4*N((v+.5)/a*et*13-M*.08));e.quad(f[v+1],f[v],S[v],S[v+1],l[(v*5+(y>>1)*3)%4],[0,0,1,1],[T,T,T,T])}f=S}for(let y=0;y<11;y++){let S=y/11*et+.2,v=[];if(!(S>Z-.42&&S<Z+1.45)){for(let M=0;M<=8;M++){let T=M/8;v.push([i+N(S+T*.42+.1*N(T*6+y))*(7.5+T*(17+y%3*4)),st(.05,3.4*(1-T)**2.2+.5*N(T*8+y)*(1-T)),r-O(S+T*.42+.1*N(T*6+y))*(7.5+T*(17+y%3*4))])}e.tube(v,1.7,l[y%4],8,.16)}}let p=Oi(ii.length+.3),m=(y,S,v)=>S>p.y+15||v<p.z+1||xt(y-p.x)/(v-p.z)>.95,g=(y,S,v,M)=>{let T=mt(y-i,v-r);for(let A=(te(y-i,r-v)-Z-et)/sh;A<ii.length+.5;A+=et/sh)if(A>-.1){let E=Oi(st(0,A));if(T<E.r+3.6+M&&S>E.y-.7-M&&S<E.y+4.4+M)return!0}return!1},x=y=>{let S=v=>{for(let M=0;M<=42;M++){let T=M/6,A=ut(6,ge(T)),E=T-A,R=y[A],C=y[A+1];if(g(J(R[0],C[0],E),J(R[1],C[1],E)+v,J(R[2],C[2],E),J(1.45,.22,T/7)))return!0}return!1};for(let v=0;v<12;v+=.5)for(let M of[v,-v])if(y[0][1]+M<63&&!S(M)){for(let T of y)T[1]+=M;return!0}return!1};for(let y=0;y<15;y++){let S=y*2.4,v=34+y*2,M=17+k(12),T=[];for(let C=0;C<=7;C++){let I=C/7;T.push([i+N(S+I*.3+.14*N(I*5))*(3+I*M),v+I*I*9+I*9+N(I*7+y)*.6,r-O(S+I*.3+.14*N(I*5))*(3+I*M)])}if(!x(T)||!m(...T[7])||!m(...T[4]))continue;e.tube(T,1.45,l[y%4],7,.22);let[A,E,R]=T[7];for(let C=0;C<30;C++){let I=k(et),D=bn(k())*9,U=[A+N(I)*D,E+k(-3.4,5.6)*(1-D/14),R+O(I)*D,k(2.3,4.1),k(.62,1.2),A,E-3,R];m(U[0],U[1]-4,U[2])&&!g(U[0],U[1],U[2],U[3])&&t.push(U)}for(let C=0;C<4;C++){let I=.45+C*.15,D=T[ge(I*7)],U=D[1]-k(2,4.6);e.bar(D,[D[0],U,D[2]],.02,2760740,3),e.lit(4.4,z=>z.at(new Vt(.34,8,6),D[0],U,D[2],16761466,0,0,0,1,1.3,1)),s.halos.push([D[0],U,D[2],4.2,16756832])}}for(let y=0;y<330;y++){let S=k(et),v=Math.sqrt(k())*26,M=67+(1-(v/26)**2)*19+k(-5,3);t.push([i+N(S)*v,M,r-O(S)*v,k(2.6,4.8),k(.7,1.25),i,58,r])}for(let y=0;y<260;y++){let S=k(et),v=k(8,31),M=k(38,78);n.push({x:i+N(S)*v,y:M,z:r-O(S)*v,size:k(1.6,3.4),on:k()>.35?1:0}),m(i+N(S)*v,M,r-O(S)*v)||n.pop()}let _=Math.round((ii.length+.33)*sh/.085),b=[],w=[];for(let y=0;y<=_;y++){let S=y/_*(ii.length+.33),v=Oi(S);e.as($e,3,0,0,()=>e.box(v.x,v.y-.16,v.z,3.2,.15,.98,y%2?9067578:8081458,-v.a));let M=Oi(S,1.62),T=Oi(S,-1.5);y%9===0&&(e.cyl(M.x,M.y-.1,M.z,.055,.05,1.1,3811884,6),e.lit(6,A=>A.at(new Vt(.1,8,6),M.x,M.y+1.08,M.z,16766613)),n.push({x:M.x,y:M.y+1.1,z:M.z,size:1.1,on:1}),y%18===0&&s.halos.push([M.x,M.y+1.1,M.z,5.5,16754768]),e.bar([T.x,T.y-.2,T.z],[M.x,M.y-.25,M.z],.09,5125939,5)),b.push([M.x,M.y+.94,M.z]),w.push([M.x,M.y+.5,M.z])}e.metal(()=>e.tube(b.filter((y,S)=>S%3===0),.03,12159048,5),.6),e.tube(w.filter((y,S)=>S%3===0),.014,12159048,3);for(let y=0;y<14;y++)for(let S of[-1,1]){let v=-60-y*3.4;if(v<-106)continue;let M=S*2.7;e.box(M,0,v,.42,.34,.42,5921382),e.box(M,.34,v,.26,.5,.26,6974070),e.lit(4,T=>T.box(M,.84,v,.3,.3,.3,16763014)),e.box(M,1.14,v,.56,.12,.56,5921382,0,.5),n.push({x:M,y:1,z:v,size:1.2,on:1}),s.lights.push([M,v,4,16753226,.9])}for(let y=0;y<(s.low?26:54);y++){let S=k(et),v=k(27,56),M=i+N(S)*v,T=r-O(S)*v;if(xt(M)<7&&T>r||T>-64)continue;let A=k(1.7,3.1);e.cyl(M,0,T,.22*A,.1*A,1.9*A,4864564,6);for(let E=0;E<7;E++){let R=E*2.4;t.push([M+N(R)*.8*A,(1.9+.35*E*.6)*A,T+O(R)*.8*A*(1-E/12),k(.75,1.1)*A,k(.55,.95),M,1.6*A,T])}}}function tm(){let s=[];return ii.forEach((t,e)=>{let n=[...t.photos].sort((o,l)=>(l.b||0)-(o.b||0)),i=[],r=new Map;for(let o of n)(r.get(o.m)||0)>0||i.length>=9||(r.set(o.m,1),i.push(o));i.sort((o,l)=>o.d<l.d?-1:1),i.forEach((o,l)=>{let a=e+.1+(l+.5)/st(i.length,4)*.78,c=Oi(a,1.95),h=ut(1.7,st(.54,o.w/o.h)),u=1.5,d=u*h;d>1.8&&(d=1.8,u=d/h),s.push({p:o,key:t.key,x:c.x,y:c.y+2.8,z:c.z,yaw:-c.a-.42,w:d,h:u,u:a,tree:!0})})}),s}function em(s){let{solid:t,bulbs:e}=s,[n,i]=en,r=(h,u)=>Jc(n,i,u,32),o=[[0,15.5],[7,13.2],[18,11.4],[40,9.4],[70,8],[73,8.4]],l=[[79,7],[98,5.9]],a=[[105,5],[118,4.2],[134,2.4]];for(let h of[o,l,a])for(let u=1;u<h.length;u++){let[d,f]=h[u-1],[p,m]=h[u],g=r(d,f),x=r(p,m),_=me((p-d)/3.3)||1,b=u*7+h.length;t.as(Pn,b,150,0,()=>{for(let w=0;w<32;w++){let y=g[w],S=g[(w+1)%32],v=x[(w+1)%32],M=x[w];t.quad([y[0],d,y[1]],[S[0],d,S[1]],[v[0],p,v[1]],[M[0],p,M[1]],8364240,[w,0,w+1,_])}})}t.metal(()=>{for(let h=0;h<16;h++){let u=(h+.5)/16*et,d=[];for(let[p,m]of[...o.slice(0,5),[73,8.5]])d.push([n+N(u)*(m+.25),p,i+O(u)*(m+.25)]);t.tube(d,.36,14674166,5,.26);let f=[];for(let[p,m]of[[79,7],[98,5.9]])f.push([n+N(u)*(m+.2),p,i+O(u)*(m+.2)]);t.tube(f,.24,14674166,5,.18)}},.6);for(let[h,u]of[[74,17]]){t.metal(()=>{t.cyl(n,h-4.4,i,u*.46,u*.9,2.6,10465484,40),t.cyl(n,h-1.8,i,u*.9,u,1.8,13030118,40),t.cyl(n,h,i,u,u,.5,15134201,40),t.cyl(n,h+4.2,i,u*.84,u*.7,.7,13687788,40),t.cyl(n,h+4.9,i,u*.7,u*.3,1.5,11977948,40)},.55),t.lit(1.5,()=>t.cyl(n,h+.5,i,u*.62,u*.62,3.7,16768164,32,!1),0),t.lit(5,()=>{for(let f=0;f<48;f++){let p=f/48*et;t.box(n+N(p)*u*.965,h-1,i-O(p)*u*.965,u*.1,.34,.16,f%3?16767386:9431551,-p)}}),t.lit(3.4,()=>t.cyl(n,h-1.86,i,u*.93,u*.93,.12,9428223,48),0);for(let f=0;f<24;f++){let p=f/24*et;s.halos.push([n+N(p)*u,h-.8,i-O(p)*u,4.4,f%3?16763008:8378623])}let d=[];for(let f=0;f<=48;f++){let p=f/48*et;d.push([n+N(p)*u*.97,h+1.55,i-O(p)*u*.97])}t.metal(()=>{t.tube(d,.05,14200944,5);for(let f=0;f<48;f++){let p=f/48*et;t.bar([n+N(p)*u*.97,h+.5,i-O(p)*u*.97],[n+N(p)*u*.97,h+1.55,i-O(p)*u*.97],.03,14200944,3)}},.6)}t.metal(()=>t.cyl(n,97.4,i,6.1,5.2,8.2,11977948,32),.5),t.lit(2.4,()=>{for(let h=0;h<24;h++){let u=h/24*et;t.box(n+N(u)*5.75,99.4,i+O(u)*5.75,.8,3.6,.2,16768164,u)}},0);for(let h of[97.3,105.2])t.metal(()=>t.cyl(n,h,i,6.5,6.5,.5,15134201,32),.6);{let h=s.hollow,u=112,d=14.5,f=(m,g,x=64)=>{let _=[];for(let b=0;b<=x;b++){let w=b/x*et;_.push([n+N(w)*m,g,i+O(w)*m])}return _};h.metal(()=>h.tube(f(d,u),.95,15226396,12),.45),h.lit(4,()=>h.tube(f(d,u-1.02),.16,16756848,6),0),h.lit(4,()=>h.tube(f(d+.98,u),.13,16751184,6),0),h.metal(()=>{for(let m=0;m<8;m++){let g=(m+.5)/8*et;h.bar([n+N(g)*4.4,u-3.4,i+O(g)*4.4],[n+N(g)*(d-.6),u-.2,i+O(g)*(d-.6)],.3,14674166,6)}},.5);let p=[[d-.5,u-1],[12.4,u-6],[10.4,u-11],[8.9,u-16],[8.2,u-20]];h.lit(1.7,()=>{for(let m=1;m<p.length;m++)for(let g=0;g<20;g++){let[x,_]=p[m-1],[b,w]=p[m],y=m%2?0:.5;for(let S of[-.5,.5]){let v=(g+y)/20*et,M=(g+y+S)/20*et;h.bar([n+N(v)*x,_,i+O(v)*x],[n+N(M)*b,w,i+O(M)*b],.09,15398143,3)}}},0);for(let m=0;m<16;m++){let g=m/16*et;s.halos.push([n+N(g)*d,u,i+O(g)*d,6,16751189])}}{t.metal(()=>t.cyl(n,133,i,2.6,3.6,3.2,13030118,20),.6),t.lit(2.1,()=>t.at(new Vt(7.4,40,28),n,142,i,16747066),0);for(let[d,f]of[[0,0],[0,Z/2],[Z/2,0]])t.at(new Ne(7.4*1.004,.17,6,56),n,142,i,3807760,d,f);for(let d of[-1,1])t.at(new Ne(7.4*.76,.17,6,44),n+d*7.4*.655,142,i,3807760,0,Z/2);s.halos.push([n,142,i,34,16751184]),t.metal(()=>t.cyl(n,142+7.4,i,.3,.1,5,14674166,8),.6),t.lit(12,()=>t.cyl(n,142+7.4+5,i,.4,.4,.9,16726832,8),2),s.halos.push([n,142+7.4+5.6,i,12,16734792])}let c=io.arena;for(let h=0;h<4;h++){let u=h*Z/2,d=10.6,f=2.5,p=f*c.ratio,m=14;s.signs.as(9,190,1,0,()=>{for(let g=0;g<m;g++){let x=(g/m-.5)*p/d,_=((g+1)/m-.5)*p/d,b=[n+N(u+x)*d,i+O(u+x)*d],w=[n+N(u+_)*d,i+O(u+_)*d];s.signs.quad([b[0],37,b[1]],[w[0],37,w[1]],[w[0],37+f,w[1]],[b[0],37+f,b[1]],16777215,[J(c.uv[0],c.uv[2],g/m),c.uv[1],J(c.uv[0],c.uv[2],(g+1)/m),c.uv[3]])}})}for(let h=0;h<5;h++)t.cyl(n,h*.32,i,22-h*1.3,22-h*1.3,.32,h%2?9080996:10133684,48);for(let h=0;h<12;h++){let u=(h+.5)/12*et;t.metal(()=>t.cyl(n+N(u)*20.4,0,i+O(u)*20.4,.12,.08,7,2765904,6)),t.quad(...[[-.9,3],[.9,3],[.9,6.6],[-.9,6.6]].map(([d,f])=>[n+N(u)*20.4+O(u)*d,f,i+O(u)*20.4-N(u)*d]),h%2?13119546:2379944),t.lit(6,()=>t.at(new Vt(.2,8,6),n+N(u)*20.4,7.1,i+O(u)*20.4,16767392)),s.halos.push([n+N(u)*20.4,7.1,i+O(u)*20.4,2.4,16760944])}for(let h of[-1,1])t.metal(()=>t.box(n+h*2.1,0,i-15.6,.3,74,.3,10135748));for(let h=6;h<74;h+=6)t.metal(()=>t.box(n,h,i-15.6,4.4,.18,.3,10135748));t.lit(4,()=>{for(let h=4;h<74;h+=2.4)for(let u of[-1,1])t.box(n+u*2.1,h,i-15.8,.12,.5,.12,12576511)}),t.box(n,0,i-15.4,10,6.2,5,5596555),t.box(n,6.2,i-15.4,11,.5,6,13030118),t.lit(2.6,()=>t.box(n,.2,i-18,4.4,4.6,.1,16769700));for(let h of[-1,1])t.lit(1.8,()=>t.box(n+h*3.7,1,i-17.94,1.9,3.4,.1,16765076));s.beams.push(...[0,1,2,3].map(h=>({x:n+N(h*Z/2+.6)*19,y:1,z:i+O(h*Z/2+.6)*19,h:250,r:9,a:h*1.7,v:.11+.03*h,c:[.5,.68,1]})))}function nm(s,t,e){let n=new tn(1,.06,1,20,1,!0);n.translate(0,.5,0);let i=new ue({transparent:!0,depthWrite:!1,side:Be,blending:Mn,uniforms:{...t.u},vertexShader:"varying vec2 vUv;varying vec3 vN,vE,vC;uniform float uLamps;void main(){vUv=uv;vC=instanceColor*uLamps;vec4 w=instanceMatrix*vec4(position,1.);vN=normalize(mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));vE=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec2 vUv;varying vec3 vN,vE,vC;void main(){float f=abs(dot(normalize(vN),vE));gl_FragColor=vec4(vC*pow(f,2.2)*pow(max(0.,1.-vUv.y),1.6)*.16,1.);}"}),r=new In(n,i,e.length),o=new We;return e.forEach((l,a)=>r.setColorAt(a,new Xt(...l.c))),r.frustumCulled=!1,r.renderOrder=33,s.add(r),l=>{e.forEach((a,c)=>{o.position.set(a.x,a.y,a.z),o.rotation.set(.34+.2*N(l*a.v+a.a),a.a+l*a.v*.8,0,"YXZ"),o.scale.set(a.r,a.h,a.r),o.updateMatrix(),r.setMatrixAt(c,o.matrix)}),r.instanceMatrix.needsUpdate=!0}}var{acos:im}=Math;function sm(s,t,e,n){let i=J(.62,.37,e),r=t*i,o=r*J(.43,.38,e),l=J(.3,.05,e),a=J(.6,.78,e);if(s<i){let m=s/i,g=m<.15?l*(1-m/.15):m>.5?-a*Ye((m-.5)/.5):0;return{z:o-r*m,y:g>0?.17*n*N(g):0,a:g,down:1}}let c=(s-i)/(1-i),h=-r/i*(1-i),u=c*c,d=u*c,f=(2*d-3*u+1)*(o-r)+(d-2*u+c)*h+(3*u-2*d)*o+(d-u)*h,p=c<.18?J(-a,-a*1.12,c/.18):c<.7?J(-a*1.12,.02,Ye((c-.18)/.52)):J(.02,l,Ye((c-.7)/.3));return{z:f,y:n*(J(.05,.24,e)*N(Z*Math.pow(c,J(.75,.62,e)))+.17*N(st(0,p))*Re(.75,1,c)),a:p,down:st(1-Re(0,.22,c),Re(.62,1,c))}}var pf=(s,t,e=1)=>s*(t<1.9?.35+.235*t:J(.8,1.32,ft((t-1.9)/1.8)))*e;function rm(s,t=1){let e=s.bones,n=[e[7],e[10]],i=[e[8],e[11]],r=[e[9],e[12]],o=s.tall/1.75,l=mt(i[0][1]-n[0][1],i[0][2]-n[0][2]),a=mt(r[0][1]-i[0][1],r[0][2]-i[0][2]),c=(l+a)*.9965,h=te(i[0][2]-n[0][2],n[0][1]-i[0][1]),u=te(r[0][2]-i[0][2],i[0][1]-r[0][1]),d=n[0][1],f=r[0][1],p=r[0][2],m={ph:Math.random()*et,v:0,hip:0,lean:0,w:0,run:0,turn:0};return function(x,_,b,w=0,y=0){m.v+=(b-m.v)*ut(1,_*11);let S=ut(.75,xt(w)*.22),v=st(m.v,S),M=b<0?-1:1;m.run+=(Re(1.75,2.7,m.v)-m.run)*ut(1,_*7),m.w+=(Re(.06,.55,v)-m.w)*ut(1,_*10);let T=m.run,A=m.w,E=pf(s.tall,st(v,.35),t);m.ph=(m.ph+_*v*M/E*et)%et;let R=(m.ph/et%1+1)%1,C=O(m.ph),I=N(m.ph),D=[sm(R,E,T,o),sm((R+.5)%1,E,T,o)],U=(.02+.045*ft(m.v/1.4)+.13*T)*A,z=0,Y=D.map(lt=>{let H=-lt.a,tt=O(H),nt=N(H),Mt=lt.y+f*tt+.13*o*nt,rt=lt.z+f*nt-.13*o*tt+.13*o*.35,St=d-(Mt+bn(st(.01,c*c-rt*rt)));return z=st(z,st(0,St)*lt.down),{y:Mt,z:rt,a:lt.a}}),B=T*.04*o*-O(2*(m.ph-.18*et)),q=-A*(st(z,.012+T*.05)-B);m.hip+=(q-m.hip)*ut(1,_*26);let Q=m.hip+y;x[0].position.y+=m.hip,x[0].position.x+=A*.017*I*o*(1-T*.6),x[0].rotation.x+=U,x[0].rotation.y+=-A*C*(.075+.05*T),x[0].rotation.z+=A*I*.04*(1-T*.4);for(let lt of[0,1]){let H=Y[lt],tt=lt?10:7,nt=H.z,Mt=d+m.hip-H.y,rt=ut(c,mt(nt,Mt)),St=te(nt,Mt),jt=im(ft((l*l+rt*rt-a*a)/(2*l*rt),-1,1)),Et=im(ft((a*a+rt*rt-l*l)/(2*a*rt),-1,1)),Bt=-(St+jt-h),Wt=-(St-Et-u)-Bt;x[tt].rotation.x+=A*(Bt-U),x[tt].rotation.y+=-x[0].rotation.y*A*.9,x[tt].rotation.z+=-x[0].rotation.z*A,x[tt+1].rotation.x+=A*Wt,x[tt+2].rotation.x+=A*(-H.a-Bt-Wt)}x[1].rotation.y+=A*C*(.17+.16*T),x[1].rotation.z+=-A*I*.05,x[1].rotation.x+=A*(.015*O(m.ph*2)+T*.05);let pt=A*J(ut(.42,.13+.15*v),.8,T);for(let[lt,H,tt,nt]of[[3,4,1,C],[5,6,-1,-C]])x[lt].rotation.x+=pt*nt-.05*A-T*.12,x[lt].rotation.z+=tt*(.02*A+.05*T),x[lt].rotation.y+=-tt*T*.28,x[H].rotation.x+=-A*J(.16+.2*st(0,-nt),1.5+.25*-nt,T);return x[2].rotation.y+=-(x[0].rotation.y+x[1].rotation.y)*.8*A,x[2].rotation.z+=-(x[0].rotation.z+x[1].rotation.z)*.8*A,x[2].rotation.x+=-(U+T*.05)*.85,m.lean+=(ft(w*.045*ut(2,m.v),-.16,.16)-m.lean)*ut(1,_*5),x[0].rotation.z+=m.lean,{w:A,run:T,phase:m.ph,left:R<.05,p:R}}}var i3=.93,om=.5,s3=1.4,am=1.12;function r3(s){let t=[],e=(f,p,m)=>{let g=new De;g.soft=!1,m(g);let x=g.geo();t.push([x,f,p])},i=(f,p=.68)=>[new nr(f.map(g=>new gt(...g)),14),p],r=s===1?[[.24,.56],[.2,.78],[.145,1],[.165,1.2],[.16,1.36],[.085,1.45],[.05,1.47]]:[[.185,.72],[.175,.86],[.155,1.02],[.182,1.22],[.17,1.36],[.09,1.45],[.05,1.47]];e(0,0,f=>{let[p,m]=i(r);f.at(p,0,0,0,16777215,0,0,0,1,1,m),f.tube([[0,1.43,.08],[0,1.1,.125],[0,.8,.12]],.006,13158600,3),f.box(0,1.41,0,.2,.05,.15,14211288)}),s===2&&e(0,3,f=>{f.box(.2,.84,-.02,.09,.3,.26,16777215),f.tube([[.2,1.12,-.02],[.08,1.44,.02],[-.12,1.24,.1]],.012,16777215,4)});for(let[f,p,m]of[[1,1,2],[-1,3,4]])e(p,1,g=>g.tube([[f*.09,i3,0],[f*.092,.72,.006],[f*.094,om-.03,.01]],.092,16777215,8,.062)),e(m,1,g=>g.tube([[f*.094,om+.03,.01],[f*.095,.3,-.004],[f*.096,.09,0]],.063,16777215,7,.045)),e(m,3,g=>{g.box(f*.097,0,.045,.095,.055,.27,6316136),g.box(f*.097,.05,0,.09,.06,.15,7368824)});for(let[f,p,m]of[[1,5,6],[-1,7,8]])e(p,0,g=>{g.tube([[f*.165,s3,0],[f*.2,1.28,-.004],[f*.215,am-.02,-.008]],.058,16777215,7,.047)}),e(m,0,g=>g.tube([[f*.215,am+.02,-.008],[f*.22,.98,.012],[f*.222,.9,.02]],.047,16777215,6,.04)),e(m,2,g=>g.at(new Vt(.042,7,6),f*.223,.85,.028,16777215,0,0,0,.8,1.35,1));e(0,2,f=>{f.cyl(0,1.42,0,.05,.045,.13,16777215,7),f.at(new Vt(.1,12,10),0,1.6,.008,16777215,0,0,0,.92,1.2,1.02),f.at(new Vt(.018,5,4),0,1.585,.11,16777215)}),s===0&&e(0,3,f=>f.at(new Vt(.113,12,8,0,et,0,Z*.52),0,1.625,-.014,16777215,-.3,0,0,.98,1.02,1.06)),s===1&&e(0,3,f=>{f.at(new Vt(.116,12,9,0,et,0,Z*.6),0,1.62,-.018,16777215,-.42,0,0,1,1.05,1.06),f.at(new Yi(.075,.16,4,9),0,1.47,-.075,16777215,.14,0,0,1.2,1,.62)}),s===2&&e(0,3,f=>{f.cyl(0,1.655,0,.19,.185,.018,16777215,16),f.cyl(0,1.67,0,.112,.1,.12,16777215,14),f.at(new Vt(.108,10,6,0,et,Z*.3,Z*.3),0,1.6,-.016,5259320)}),s===3&&e(0,3,f=>{for(let p=0;p<26;p++){let m=p*2.4,g=1-p/26*1.1,x=bn(st(0,1-g*g));g<.35&&O(m)>.35||f.at(new _n(.052,0),N(m)*x*.1,1.62+g*.1,O(m)*x*.1-.014,16777215)}}),e(9,4,f=>{for(let m=0;m<10;m++){let g=m/10*et,x=(m+1)/10*et;f.tri([N(g)*.62,1.98,O(g)*.62],[N(x)*.62,1.98,O(x)*.62],[0,2.24,0],[0,0],[1,0],[.5,1],m%2?16777215:14737632),f.tri([N(x)*.62,1.98,O(x)*.62],[N(g)*.62,1.98,O(g)*.62],[0,2.2,0],[0,0],[1,0],[.5,1],9474192)}f.bar([0,1,.06],[0,2.28,0],.011,4210760,4)});let o=new ce,l=["position","normal","uv","aCol","aMat"],a=t.reduce((f,[p])=>f+p.attributes.position.count,0),c=[],h=0,u={position:new Float32Array(a*3),normal:new Int8Array(a*4),uv:new Float32Array(a*2),aCol:new Uint8Array(a*4),aMat:new Uint8Array(a*4)},d=new Float32Array(a*2);for(let[f,p,m]of t){let g=f.attributes.position.count;for(let x of l)u[x].set(f.attributes[x].array,h*f.attributes[x].itemSize);for(let x=0;x<g;x++)d.set([p,m],(h+x)*2);for(let x of f.index.array)c.push(x+h);h+=g}return o.setAttribute("position",new ie(u.position,3)),o.setAttribute("normal",new ie(u.normal,4,!0)),o.setAttribute("uv",new ie(u.uv,2)),o.setAttribute("aCol",new ie(u.aCol,4,!0)),o.setAttribute("aMat",new ie(u.aMat,4)),o.setAttribute("aLimb",new ie(d,2)),o.setIndex(c),o}function lm(s,t,e,n){Ze(19);let{scene:i}=s,r=Object.keys(Cn),o=[],l=[],a=new Xt,c={value:0};for(let d=0;d<4;d++){let f=Math.ceil(n/4),p=r3(d),m=t.skin("LITE");m.uniforms.uUmb=c,m.uniforms.uClock=t.u.uTime,m.vertexShader=m.vertexShader.replace("attribute vec4 aCol,aMat;",`attribute vec4 aCol,aMat;attribute vec2 aLimb;attribute vec3 aCoat,aLeg,aFace,aHair;attribute vec3 aGait;uniform float uClock,uUmb;
  vec3 swing(vec3 p,float y,float a){float c=cos(a),s=sin(a);p.y-=y;p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);p.y+=y;return p;}vec3 swingN(vec3 n,float a){float c=cos(a),s=sin(a);return vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c);}`).replace("vec3 p=position,n=normal;",`vec3 p=position,n=normal;{float l=aLimb.x,ph=aGait.x+uClock*aGait.y,sd=l>4.5?(l<6.5?0.:3.14159):(l<2.5?0.:3.14159),q=ph+sd,on=aGait.z,s=sin(q),c=cos(q);
   if(l>.5&&l<4.5){float th=-on*(.40*c-.04)-on*.16*max(0.,-s)*max(0.,.4+c),kn=on*(.10+1.02*pow(max(0.,sin(q-3.5)),1.5)+.16*max(0.,sin(q)));if(l==2.||l==4.){p=swing(p,.5,kn);n=swingN(n,kn);}p=swing(p,.93,th);n=swingN(n,th);}
   else if(l>4.5&&l<8.5){float a=on*.42*c+.03,e=-.16-on*.24*(.5-.5*c);float hold=uUmb*step(6.5,l);a=mix(a,-.35,hold);e=mix(e,-1.75,hold);if(l==6.||l==8.){p=swing(p,1.12,e);n=swingN(n,e);}p=swing(p,1.4,a);n=swingN(n,a);}
   else if(l>8.5){p=mix(vec3(-.2,1.1,.2),p+vec3(-.1,0.,.06),uUmb);p*=step(.02,uUmb);}
   p.y+=on*(.022*cos(2.*ph)-.02);p.x+=on*.014*sin(ph);}`).replace("vC=aCol;","vC=aCol;vC.rgb*=aLimb.y<.5?aCoat:aLimb.y<1.5?aLeg:aLimb.y<2.5?aFace:aLimb.y<3.5?aHair:aCoat*.7+.3;");let g=new In(p,m,f),x=(w,y,S)=>{let v=new Float32Array(f*3);for(let M=0;M<f;M++)a.set(ee(y)),a.getRGB(a,yn),v.set([a.r,a.g,a.b],M*3);p.setAttribute(w,new Qe(v,3))};x("aCoat",[10107694,3428492,14264410,4161390,8211088,15327440,2371662,11884079,6126255,9054280,3107402,4868696]),x("aLeg",d===1?[2761264,3811888,1842216]:[1843768,2896720,5919040,3158072,4872826]),x("aFace",[5913128,8015928,11040853,14198912,4861986,15253664,9067068]),x("aHair",d===2?[3811876,6965812,2764864,9054762]:[1709074,2890772,4861984,9067050,1052692]);let _=new Float32Array(f*3),b=[];for(let w=0;w<f;w++){let y=r[(o.length*3+d)%8],S=k(.8,1.4),v=k(.92,1.08),M={m:g,i:w,key:y,e:k()>.5?1:-1,off:k(2.75,3.5),s:k(16,e[y]-10),v:S*(k()>.5?1:-1),h:v,look:d,yaw:0,wait:0};M.yaw=-xe(y)+(M.v>0?Z:0),o.push(M),b.push(M),_.set([k(et),S/pf(1.75*v,S)*et,1],w*3)}p.setAttribute("aGait",new Qe(_,3)),g.frustumCulled=!1,g.layers.enable(ye),i.add(g),l.push(g)}let h=new We,u=!0;return{walkers:o,umb:c,step(d,f,p,m){c.value+=(p-c.value)*ut(1,f*1.6);for(let g of o){let x=e[g.key]-(g.key==="court"||g.key==="city"?11:g.key==="sacramento"?9:4);g.s+=g.v*f,(g.s>x&&g.v>0||g.s<15.5&&g.v<0)&&(g.v=-g.v);let[_,b]=wt(g.key,g.s,g.e*g.off),w=0;if(m){let M=_-m.x,T=b-m.z,A=mt(M,T);A<1.5&&(w=(1.5-A)*(g.e*g.off>m.side?1:-1)*.7)}g.dodge=(g.dodge||0)+(w-(g.dodge||0))*ut(1,f*4);let y=-xe(g.key)+(g.v>0?Z:0);g.yaw+=Te(y-g.yaw)*ut(1,f*3.4);let[S,v]=wt(g.key,g.s,g.e*g.off+g.dodge);g.x=S,g.z=v,h.position.set(S,0,v),h.rotation.set(0,g.yaw,0),h.scale.setScalar(g.h),h.updateMatrix(),g.m.setMatrixAt(g.i,h.matrix)}for(let g of l)g.instanceMatrix.needsUpdate=!0;u=!1},show(d){for(let f of l)f.count=ge(f.instanceMatrix.count*d)}}}function cm(s,t,e=22){Ze(71);let n=new De,i=[];n.soft=!1,n.at(new Vt(.075,10,8),0,.115,0,9147304,.12,0,0,.85,.82,1.5),n.at(new Vt(.036,8,6),0,.205,.095,5925514),n.at(new tn(.026,.04,.09,7),0,.165,.075,5933690,.5),n.at(new ps(.011,.034,5),0,.203,.142,2761760,Z/2),n.box(0,.1,-.15,.075,.014,.13,5923446);for(let g of[-1,1])n.bar([g*.024,.06,.01],[g*.024,0,.016],.005,13134426,3);let r=n.n;for(let g of[-1,1])n.quad([g*.05,.15,.09],[g*.05,.15,-.09],[g*.34,.155,-.12],[g*.3,.155,.03],11121092),n.quad([g*.05,.149,-.09],[g*.05,.149,.09],[g*.3,.154,.03],[g*.34,.154,-.12],6976136);let o=n.n,l=n.geo(),a=new Float32Array(o);for(let g=r;g<o;g++)a[g]=l.attributes.position.array[g*3]>0?1:-1;l.setAttribute("aWing",new ie(a,1));let c=new Float32Array(e);l.setAttribute("aFly",new Qe(c,1));let h=t.skin("LITE");h.uniforms.uClock=t.u.uTime,h.vertexShader=h.vertexShader.replace("attribute vec4 aCol,aMat;","attribute vec4 aCol,aMat;attribute float aWing,aFly;uniform float uClock;").replace("vec3 p=position,n=normal;","vec3 p=position,n=normal;if(aWing!=0.){float a=aFly*(.25+.95*sin(uClock*26.+float(gl_InstanceID)*1.7))*aWing,x=abs(p.x)-.05;float fold=1.-aFly;p.x=aWing*(.05+x*mix(.1,cos(a),aFly));p.y+=x*sin(a*aWing)*aFly-fold*x*.12;p.z-=fold*x*.5;}");let u=new In(l,h,e);u.frustumCulled=!1,u.layers.enable(ye),s.scene.add(u);let d=[[2.8,8.6],[-6.8,7.4],[9.6,-1.4],[-9.2,-3.4],[1.6,-10.4],[7.4,7.6]],f={at:0,c:[...d[0]],up:0,t:0},p=Array.from({length:e},(g,x)=>{let _=x*2.4,b=bn(x/e)*2.1;return{ox:N(_)*b,oz:O(_)*b,x:d[0][0]+N(_)*b,y:0,z:d[0][1]+O(_)*b,yaw:k(et),ph:k(et),d:k(.5)}}),m=new We;return{flock:f,step(g,x,_,b){if(!f.up&&b&&mt(_.x-f.c[0],_.z-f.c[1])<3.1){let w=f.at;for(;w===f.at;)w=ge(k(d.length));f.from=[...f.c],f.at=w,f.up=1,f.t=0,s.sound?.("wings")}f.up&&(f.t+=x,f.t>7.4&&(f.up=0,f.c=[...d[f.at]])),p.forEach((w,y)=>{let S=0;if(f.up){let T=ft((f.t-w.d)/6.2),A=T*T*(3-2*T),E=d[f.at],R=T*et*1.15+y*.13,C=N(T*Z)*(6.5+y%4),I=J(f.from[0]+w.ox,E[0]+w.ox,A)+N(R)*C,D=J(f.from[1]+w.oz,E[1]+w.oz,A)+O(R)*C-C*(1-T)*.6,U=N(Math.min(1,T*1.06)*Z)**.8*(6.4+y%5*.7);T>0&&T<1&&(w.yaw=te(I-w.x,D-w.z)),w.x=I,w.z=D,w.y=st(0,U),S=T>0&&T<.985?1:0}else{w.ph+=x,N(w.ph*.7+y)>.25&&(w.x+=N(w.yaw)*x*.16,w.z+=O(w.yaw)*x*.16,w.yaw+=N(w.ph*1.3+y*2)*x*1.4);let T=w.x-f.c[0],A=w.z-f.c[1];T*T+A*A>6.6&&(w.yaw=te(-T,-A))}c[y]+=(S-c[y])*ut(1,x*9);let v=!f.up&&N(w.ph*2.1+y*1.7)>.55?.75:0;w.pk=(w.pk||0)+(v-(w.pk||0))*ut(1,x*9),m.position.set(w.x,w.y,w.z),m.rotation.set(w.pk,w.yaw,0,"YXZ"),m.scale.setScalar(1.15),m.updateMatrix(),u.setMatrixAt(y,m.matrix)}),u.instanceMatrix.needsUpdate=!0,l.attributes.aFly.needsUpdate=!0}}}function hm(s,t,e){let n=new Ns;n.setAttribute("position",new Ht([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let i=new Float32Array(e*4);Ze(5);for(let a=0;a<e*4;a++)i[a]=k();n.setAttribute("aSeed",new Qe(i,4)),n.instanceCount=e;let r={...t.u,uKind:{value:0},uAmount:{value:0},uSide:{value:pe()}},o=new ue({transparent:!0,depthWrite:!1,uniforms:r,vertexShader:`attribute vec4 aSeed;uniform float uTime,uKind,uAmount;varying vec2 v;varying vec3 vW;varying float vA,vS;void main(){v=position.xy;vS=aSeed.w;vec3 box=uKind<.5?vec3(20.,16.,20.):vec3(22.,13.,22.),vel=uKind<.5?vec3(1.1,-19.-5.*aSeed.w,.5):uKind<1.5?vec3(.5,-1.25-.9*aSeed.w,.3):vec3(.9,-.85-.6*aSeed.w,.4);
  vec3 p=aSeed.xyz*box+vel*uTime;if(uKind>.5)p.xz+=vec2(sin(uTime*(.7+aSeed.w)+aSeed.x*40.),cos(uTime*(.6+aSeed.z)+aSeed.y*40.))*(uKind<1.5?.35:.8);vec3 c=cameraPosition+vec3(0.,1.5,0.);p=mod(p-c+box*.5,box)-box*.5+c;vec3 to=normalize(cameraPosition-p);vec4 q;
  if(uKind<.5){vec3 d=normalize(vel),r=normalize(cross(d,to));q=vec4(p+r*position.x*.0075+d*position.y*.36,1.);}else{vec3 r=normalize(cross(vec3(0.,1.,0.),to)),up=cross(to,r);float a=uTime*(uKind<1.5?.4:2.2)*(aSeed.w-.5)*3.+aSeed.x*6.28,k=uKind<1.5?.022+.03*aSeed.w:.045+.03*aSeed.w;vec2 o=vec2(position.x*cos(a)-position.y*sin(a),position.x*sin(a)+position.y*cos(a)*(uKind<1.5?1.:.35+.65*abs(sin(uTime*2.+aSeed.z*20.))));q=vec4(p+(r*o.x+up*o.y)*k,1.);}
  vW=q.xyz;float dist=length(p-cameraPosition);vA=smoothstep(.3,1.4,dist)*smoothstep(11.5,7.,dist)*step(aSeed.w*.9+aSeed.x*.1,uAmount)*step(.02,p.y);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`varying vec2 v;varying vec3 vW;varying float vA,vS;uniform float uKind;${ln}void main(){if(vA<.01)discard;float r=length(v);vec3 l=uSkyUp*1.3+uSunCol*.25+street(vW,vec3(0.,1.,0.))*1.5;vec4 c;if(uKind<.5)c=vec4(l*1.1+.03,(1.-abs(v.x))*(1.-abs(v.y))*.55);else if(uKind<1.5)c=vec4(l*1.25+.06,smoothstep(1.,.35,r)*.95);else{if(length(v*vec2(1.,1.7)+vec2(0.,.2*v.x*v.x))>.92)discard;vec3 a=uKind<2.5?mix(vec3(1.,.55,.68),vec3(1.,.82,.87),vS):mix(vec3(.85,.22,.05),vec3(1.,.62,.12),vS);c=vec4(a*(l*1.05+.05),1.);}gl_FragColor=vec4(c.rgb,c.a*vA);}`}),l=new Jt(n,o);return l.frustumCulled=!1,l.renderOrder=40,l.visible=!1,s.add(l),{u:r,set(a,c){l.visible=c>.01,c>.01&&(r.uKind.value=a),r.uAmount.value=c}}}function um(s,t,e){let i=e.length*7,r=new Float32Array(i*3),o=new Float32Array(i*3);e.forEach(([h,u,d,f],p)=>{for(let m=0;m<7;m++)r.set([h,u,d],(p*7+m)*3),o.set([f,m/7+p*.37%1,(p*7+m*3.1)%6.28],(p*7+m)*3)});let l=new ce;l.setAttribute("position",new ie(r,3)),l.setAttribute("aS",new ie(o,3));let a=new ue({transparent:!0,depthWrite:!1,uniforms:{...t.u,uPx:{value:900}},vertexShader:"attribute vec3 aS;uniform float uTime,uPx;varying vec3 vW;varying float vA,vR;void main(){float t=fract(uTime*(.2/(.35+aS.x*.4))+aS.y),h=aS.x;vec3 p=position+vec3(sin(aS.z+t*3.+uTime*.3)*h*.34*t,t*h*2.2,cos(aS.z*1.7+t*2.6)*h*.34*t);vW=p;vA=smoothstep(0.,.18,t)*(1.-t)*(1.-t);vR=aS.z+t;vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(uPx*h*(.42+t*1.5)*1.25/-m.z,uPx*.4);}",fragmentShader:`varying vec3 vW;varying float vA,vR;${Fi}${ln}void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;if(r>1.)discard;float a=vA*pow(max(0.,1.-r),1.5)*(.55+.6*ns(p*7.+vR*5.));vec3 l=uSkyUp*.9+uSunCol*.3+street(vW,vec3(0.,1.,0.))*1.25;gl_FragColor=vec4(l,a*mix(.38,.16,uDay));}`}),c=new Qn(l,a);return c.frustumCulled=!1,c.renderOrder=41,s.add(c),a}function fm(s,t,e,n=26){let i=e.length*n,r=new Float32Array(i*3),o=new Float32Array(i);Ze(15),e.forEach(([h,u,d],f)=>{for(let p=0;p<n;p++){let m=k(et),g=bn(k())*d;r.set([h+N(m)*g,k(.35,2.4),u+O(m)*g],(f*n+p)*3),o[f*n+p]=k()}});let l=new ce;l.setAttribute("position",new ie(r,3)),l.setAttribute("aS",new ie(o,1));let a=new ue({transparent:!0,depthWrite:!1,blending:Mn,uniforms:{...t.u,uPx:{value:900}},vertexShader:"attribute float aS;uniform float uTime,uPx,uDay,uSnow;varying float vA;void main(){float t=uTime*.35+aS*60.;vec3 p=position+vec3(sin(t)+sin(t*.37)*1.4,sin(t*1.3)*.4,cos(t*.8)*1.2);vA=pow(max(0.,sin(uTime*(.8+aS)+aS*90.)),3.)*(1.-uDay)*(1.-uSnow);vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*.13/-m.z,1.5,40.);}",fragmentShader:"varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;gl_FragColor=vec4(vec3(.85,1.,.35)*(pow(max(0.,1.-r),3.)+smoothstep(.25,.1,r)*2.)*vA*1.6,1.);}"}),c=new Qn(l,a);return c.frustumCulled=!1,c.renderOrder=34,s.add(c),a}function dm(s,t,{many:e=6,sparks:n=150,tail:i=5}={}){let r=e*n*i,o=new Float32Array(r*4),l=new Float32Array(r*2);Ze(88);for(let x=0;x<e;x++)for(let _=0;_<n;_++){let b=1-(_+.5)/n*2,w=bn(1-b*b),y=_*2.39996,S=k(.86,1.06),v=k();for(let M=0;M<i;M++){let T=(x*n+_)*i+M;o.set([N(y)*w*S,b*S,O(y)*w*S,v],T*4),l.set([x,M/i],T*2)}}let a=new ce;a.setAttribute("position",new ie(new Float32Array(r*3),3)),a.setAttribute("aD",new ie(o,4)),a.setAttribute("aK",new ie(l,2));let c=Array.from({length:e},()=>new be(0,0,0,-99)),h=Array.from({length:e},()=>new be(1,1,1,1)),u=new ue({transparent:!0,depthWrite:!1,blending:Mn,uniforms:{...t.u,uPx:{value:900},uAt:{value:c},uTint:{value:h}},vertexShader:`attribute vec4 aD;attribute vec2 aK;uniform float uTime,uPx;uniform vec4 uAt[${e}],uTint[${e}];varying vec3 c;void main(){int s=int(aK.x+.5);vec4 A=uAt[s],K=uTint[s];float t=uTime-A.w-aK.y*.16,life=2.9;vec3 d=aD.xyz;if(K.w>1.5&&K.w<2.5)d=normalize(vec3(d.x,d.y*.16,d.z));if(K.w>2.5)d*=.45+.55*step(.5,aD.w);float e=1.-exp(-t*2.1);vec3 p=A.xyz+d*e*30.;p.y-=t*t*1.9;float f=t<0.?0.:pow(max(0.,1.-t/life),1.4);f*=t>1.2?.55+.45*sin(uTime*31.+aD.w*80.):1.;c=mix(vec3(1.),K.rgb,smoothstep(0.,.35,t))*f*(1.-aK.y*.8)*(t<.12?3.:1.);vec4 m=viewMatrix*vec4(p,1.);gl_Position=f>0.?projectionMatrix*m:vec4(2.,2.,2.,1.);gl_PointSize=clamp(uPx*.62*(1.-aK.y*.6)/-m.z,1.6,26.);}`,fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;gl_FragColor=vec4(c*(pow(max(0.,1.-r),2.)*2.2+smoothstep(.4,.1,r)*3.),1.);}"}),d=new Qn(a,u);d.frustumCulled=!1,d.renderOrder=35,d.layers.enable(ye),d.visible=!1,s.add(d);let f=0,p=0,m=0,g=[[1,.32,.2],[1,.74,.25],[.35,.75,1],[.55,1,.5],[1,.45,.85],[.75,.5,1],[1,.95,.8]];return{mat:u,burst(x,_,b,w){let y=f++%e,S=ee(g);c[y].set(x,_,b,w),h[y].set(...S,1+Math.floor(k(3))),d.visible=!0},show(x){m=st(m,x)},step(x,_,b){if(m>0&&(p-=_)<0){p=k(.25,1.15),m--;let w=k(et),y=k(55,125);this.burst(N(w)*y,k(66,104),-Math.abs(O(w)*y)*(k()>.25?1:-1),x),b?.()}!m&&d.visible&&c.every(w=>x-w.w>4)&&(d.visible=!1)},get busy(){return m}}}function pm(s,t,e=80){let n=new Ns,i=new tn(.42,.3,.92,10,3,!0);n.setAttribute("position",i.attributes.position),n.setAttribute("uv",i.attributes.uv),n.setIndex(i.index);let r=new Float32Array(e*4);Ze(66);for(let c=0;c<e;c++)r.set([k(),k(),k(),k()],c*4);n.setAttribute("aS",new Qe(r,4)),n.instanceCount=e;let o={value:0},l=new ue({side:Be,transparent:!0,uniforms:{...t.u,uOn:o},vertexShader:"attribute vec4 aS;uniform float uTime,uOn;varying vec2 v;varying vec3 vW;varying float vA;void main(){v=uv;float T=70.+aS.w*30.,t=fract(uTime/T+aS.x),a=aS.y*6.283+t*1.3+sin(t*9.+aS.z*8.)*.12,r=mix(6.+aS.z*22.,34.+aS.z*120.,t);vec3 o=vec3(sin(a)*r,1.5+t*(78.+aS.w*50.),-cos(a)*r);o.x+=sin(uTime*.4+aS.x*30.)*.8;float k=1.+aS.w*.5,q=sin(uTime*.7+aS.y*20.)*.14;vec3 p=position*k;p=vec3(p.x*cos(q)-p.y*sin(q),p.x*sin(q)+p.y*cos(q),p.z);vW=p+o;vA=smoothstep(0.,.03,t)*smoothstep(1.,.88,t)*step(aS.z,uOn);gl_Position=vA>0.?projectionMatrix*viewMatrix*vec4(vW,1.):vec4(2.,2.,2.,1.);}",fragmentShader:`varying vec2 v;varying vec3 vW;varying float vA;${ln}void main(){float f=.85+.15*sin(uTime*6.+vW.x);vec3 c=mix(vec3(1.,.52,.14)*3.3,vec3(1.,.26,.08)*1.1,smoothstep(.0,.95,v.y))*f*(1.-.18*step(.92,fract(v.x*10.)));gl_FragColor=vec4(air(c,vW),vA);}`}),a=new Jt(n,l);return a.frustumCulled=!1,a.renderOrder=22,a.layers.enable(ye),a.visible=!1,s.add(a),{set(c){o.value=c,a.visible=c>.005}}}var o3=`varying vec2 vUv;varying vec3 vW;uniform sampler2D a,b;uniform vec4 ra,rb;uniform vec2 grid;uniform float mixT;${ln}
 vec3 pic(vec2 u){vec2 q=floor(u*grid)/grid+.5/grid;float w=step(1.-mixT*1.15,u.y+fract(sin(q.x*91.7)*437.5)*.12);return mix(texture2D(a,ra.xy+u*ra.zw).rgb,texture2D(b,rb.xy+u*rb.zw).rgb,w);}
 void main(){vec3 c=pic(vUv);vec2 f=fract(vUv*grid)-.5,px=fwidth(vUv*grid);float near=1.-smoothstep(.12,.45,max(px.x,px.y)),dot_=mix(1.,smoothstep(.52,.2,length(f))*1.7,near*.75);float roll=1.+.05*sin(vUv.y*9.-uTime*1.6);
 gl_FragColor=vec4(c*dot_*roll*mix(1.75,1.05,uDay),1.);${Ln}}`,a3=s=>{try{let t=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});t.canvas.width=t.canvas.height=12,t.drawImage(s,0,0,12,12);let e=t.getImageData(0,0,12,12).data,n=0;for(let i=0;i<e.length;i+=4)n+=e[i]*.3+e[i+1]*.59+e[i+2]*.11;return n/144<62}catch{return!1}};function mm(s,t,{disk:e,low:n}){let i=s.solid,r=zn.filter(a=>a.h>a.w*1.1&&(a.r||a.b)),o=[],l=mn(128,222,(a,c,h)=>{let u=a.createLinearGradient(0,0,c,h);u.addColorStop(0,"#ff7a3a"),u.addColorStop(.5,"#c02a6a"),u.addColorStop(1,"#1c2a8a"),a.fillStyle=u,a.fillRect(0,0,c,h),a.fillStyle="#fff",a.font="800 26px Manrope, Arial",a.save(),a.translate(c/2+9,h-14),a.rotate(-Z/2),a.fillText("YORKNEW CITY",0,0),a.restore()});for(let a of[0,1,3,5]){let{am:c}=s.corners[a],h=3.3,u=5.75,d=5.75,[f,p]=Ve(c,16.75),m=-c,g=N(m),x=O(m);i.box(f-g*.16,d-.14,p-x*.16,h+.3,u+.28,.26,1316383,m),i.metal(()=>{for(let S of[-1,1]){i.box(f+x*S*(h/2+.12)-g*.1,d-.2,p-g*S*(h/2+.12)-x*.1,.1,u+.4,.36,9071164,m);for(let v of[.6,u-.5])i.bar([f+x*S*1.1-g*.2,d+v,p-g*S*1.1-x*.2],[f+x*S*.7-g*1.4,d+v-.3,p-g*S*.7-x*1.4],.06,1316383,4)}for(let S of[-.24,u+.08])i.box(f-g*.1,d+S,p-x*.1,h+.36,.16,.4,9071164,m)},.6);let _={...t.u,a:{value:l},b:{value:l},ra:{value:new be(0,0,1,1)},rb:{value:new be(0,0,1,1)},grid:{value:new gt(108,188)},mixT:{value:0}},b=new Jt(new Fn(h,u),new ue({uniforms:_,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:o3}));b.position.set(f,d+u/2,p),b.rotation.y=m,b.layers.enable(ye),s.scene.add(b),o.push({u:_,ar:h/u,n:a*3,next:.4+a*.9,going:!1});let[w,y]=Ve(c,14.4);t.lights.push([w,y,7,16763040,1]),s.halos.push([f+g*.4,d+u/2,p+x*.4,6.5,16758928])}!e&&r.length&&s.anim.push((a,c)=>{for(let h of o){if(h.going){if(h.u.mixT.value+=c*1.1,h.u.mixT.value>=1){let u=h.u.a.value;h.u.a.value=h.u.b.value,h.u.ra.value.copy(h.u.rb.value),h.u.mixT.value=0,h.going=!1,u!==l&&u.dispose()}continue}if((h.next-=c)<0&&!h.busy){h.next=8.5,h.busy=!0;let u=r[h.n++%r.length];xs(mr(u)).then(d=>{if(a3(d.image)){d.dispose(),h.next=.1;return}let f=u.w/u.h;f>h.ar?h.u.rb.value.set((1-h.ar/f)/2,0,h.ar/f,1):h.u.rb.value.set(0,(1-f/h.ar)*.6,1,f/h.ar),h.u.b.value=d,h.going=!0}).catch(()=>{}).finally(()=>h.busy=!1)}}});for(let[a,c,h,u]of[[2,"marigoldUp",7.4,5.4],[4,"karaokeUp",6,5.6],[6,"noodlesUp",6,5.6],[7,"hotelUp",5.4,5.8]]){let{am:d}=s.corners[a],[f,p]=Ve(d,17.1),m=[O(d),N(d)],g=di([f-m[0]*2,p-m[1]*2],[f+m[0]*2,p+m[1]*2]);ns(s,c,g,2,u,h,{z:.3})}for(let[a,c]of[[7,"yorknew"],[2,"exam"]]){let{am:h,h:u}=s.corners[a],[d,f]=Ve(h,19.6),p=[O(h),N(h)],m=di([d-p[0]*3,f-p[1]*3],[d+p[0]*3,f+p[1]*3]);so(s,c,m,3,u-.3,c==="exam"?1.2:1.9)}}function gm(s,t){let e=k0(),n=["GOOD EVENING, YORKNEW CITY",`${zn.length} PHOTOS ARE HANGING OVER ${O0.length} STREETS`,e?`YOU HAVE LIT ${e} ${e===1?"BULB":"BULBS"} SO FAR`:"OPEN ONE AND ITS BULB STAYS LIT","WHY NOT STRIVE FOR PERFECTION?","TONIGHT AT AUCTION: LOT NO. 11 IS SOLD","THE GATE IS OPEN TONIGHT","NO. 11 IS UP AT THE RIM AGAIN","THE TRAIN STOPS AT YORKNEW CENTRAL","THERE IS ALWAYS ROOM AT THE LUNCH TABLE"].join("   \u2605   ")+"   \u2605   ",i=document.createElement("canvas").getContext("2d");i.font="800 44px Manrope, Arial";let r=ut(8192,Math.ceil(i.measureText(n).width)),o=mn(r,64,(u,d,f)=>{u.fillStyle="#120806",u.fillRect(0,0,d,f),u.font="800 44px Manrope, Arial",u.textBaseline="middle",u.fillStyle="#ffae3a",u.fillText(n,0,f/2+3,d)});o.wrapS=us;let l=new ue({uniforms:{...t.u,map:{value:o}},vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D map;${ln}void main(){vec2 g=vec2(${(r/3.2).toFixed(1)},20.),u=vec2(vUv.x+uTime*${(105/r).toFixed(6)},vUv.y),q=(floor(u*g)+.5)/g;vec3 t=texture2D(map,q).rgb;vec2 f=fract(u*g)-.5,px=fwidth(vUv*g);float d=mix(1.,smoothstep(.5,.24,length(f))*1.6,1.-smoothstep(.2,.6,max(px.x,px.y)));gl_FragColor=vec4((t*2.7*step(.12,t.r)+vec3(.012,.008,.006))*d*mix(1.,.6,uDay),1.);${Ln}}`}),a=.62,c=a*r/64,h=4.86;for(let u=0;u<8;u++){let{am:d}=s.corners[u],f=[],p=[],m=[],g=16,x=0,_;for(let y=0;y<=g;y++){let S=y/g,v=d+(.5-S)*.225,M=17.02-.62*N(S*Z)**1.4+.3*(1-N(S*Z)),T=Ve(v,M);_&&(x+=mt(T[0]-_[0],T[1]-_[1])),_=T,f.push(T[0],h,T[1],T[0],h+a,T[1]),p.push(-x/c,0,-x/c,1),y&&m.push(y*2-2,y*2,y*2+1,y*2-2,y*2+1,y*2-1)}let b=new ce;b.setAttribute("position",new Ht(f,3)),b.setAttribute("uv",new Ht(p,2)),b.setIndex(m);let w=new Jt(b,l);w.layers.enable(ye),s.scene.add(w),l.side=Be}}function xm(s,t){let e=s.geo(),n=e.attributes.position.array,i=e.attributes.normal.array,r=e.attributes.aCol.array,o=e.attributes.aMat.array,l=n.length/3,a=new Float32Array(l*3),c=new Xt;for(let u=0;u<l;u++){c.setRGB(r[u*4]/255,r[u*4+1]/255,r[u*4+2]/255,yn);let d=o[u*4]===Qu?null:t(n[u*3],n[u*3+1],n[u*3+2],i[u*4]/127,i[u*4+1]/127,i[u*4+2]/127),f=o[u*4+1]/16;a[u*3]=c.r*(d?d[0]:f),a[u*3+1]=c.g*(d?d[1]:f),a[u*3+2]=c.b*(d?d[2]:f)}e.setAttribute("color",new ie(a,3));let h=new Jt(e,new Un({vertexColors:!0}));return h.visible=!1,h.frustumCulled=!1,h}function vm(){let s=new De,t=15326402,e=7225126,n=3809560,i=13146693,r=2312090,o=1.31;s.soft=!1,s.box(0,.84,0,8.4,.06,2.62,2830149);for(let h=0;h<9;h++)s.box(-4+h,.9,0,.9,.012,.62,h%2?8004658:9055290);s.box(0,2.92,0,8.4,.06,2.62,t);for(let h=-4;h<=4;h++)s.box(h*1.03,2.88,0,.07,.05,2.6,i);for(let h of[-1,1]){s.box(0,.9,h*o,8.4,.46,.08,e);for(let u=-3;u<=3;u++)s.box(u*1.17,.97,h*(o-.045),.94,.3,.02,8736815);s.box(0,1.35,h*(o-.08),8.4,.05,.2,i),s.box(0,2.62,h*o,8.4,.32,.08,t),s.box(0,2.59,h*(o-.05),8.4,.035,.05,i);for(let u of[-3.09,-1.03,1.03,3.09])s.box(u,1.4,h*o,.22,1.24,.08,t),s.box(u,1.4,h*(o-.045),.12,1.2,.02,e),s.bar([u,2.1,h*(o-.04)],[u,2.16,h*(o-.16)],.012,i),s.lit(3.4,()=>s.cyl(u,2.12,h*(o-.17),.06,.04,.12,16768166,10));for(let u of[-4.12,-2.06,0,2.06,4.12])for(let[d,f,p]of[[-1,1.4,1],[1,1.4,1],[-1,2.6,-1],[1,2.6,-1]]){let g=u+d*(u&&Math.abs(u)>4,.92),x=g-d*.17,_=f+p*.17,b=h*(o-.035),w=[0,0,-h];for(let y=0;y<5;y++){let S=v=>[x+d*.17*N(v/5*Z/2),_-p*.17*O(v/5*Z/2),b];s.tri([g,f,b],S(y),S(y+1),[0,0],[0,0],[0,0],t,w,w,w),s.tri([g,f,b],S(y+1),S(y),[0,0],[0,0],[0,0],t,w,w,w),s.bar(S(y),S(y+1),.011,i,4)}}s.lit(4.6,()=>s.box(0,2.88,h*.72,7.7,.025,.13,16770230));for(let u of[.86,1.04,1.2])s.bar([-4.1,2.56,h*u],[4.1,2.56,h*u],.014,i,6);for(let u=-3;u<=3;u++)s.bar([u*1.17,2.56,h*.84],[u*1.17,2.64,h*1.27],.014,i,5);for(let[u,d,f,p]of h>0?[[-2.6,.66,.24,8006692],[2.1,.52,.2,3103306],[3.2,.6,.26,11565626]]:[[-3.3,.6,.25,2902650],[-1.2,.7,.22,10119732],[.5,.5,.27,6956088],[2.4,.64,.22,4212303]]){s.box(u,2.575,h*1.03,d,f,.34,p);for(let m of[-.3,.3])s.box(u+m*d,2.575,h*1.03,.03,f+.008,.35,n)}for(let[u,d]of[[-1.5,1],[1.5,-1],[-1.66,-1],[1.66,1],[-3.98,1],[3.98,-1]]){let f=h*.76,p=.9;s.box(u+d*.25,.9,f,.4,.3,p*.94,n),s.box(u+d*.27,1.2,f,.5,.13,p,r),s.box(u+d*.02,1.28,f,.11,.88,p,r);for(let m of[-.3,0,.3])s.box(u+d*.078,1.34,f+m,.012,.74,.012,1520244);s.box(u+d*.082,1.86,f,.012,.27,.46,15854816),s.bar([u+d*.02,2.17,f-p/2],[u+d*.02,2.17,f+p/2],.022,i,6),s.bar([u+d*.5,1.32,f-p/2],[u+d*.5,1.32,f+p/2],.012,i,5),s.box(u+d*.26,1.5,f-h*p/2,.42,.05,.05,e)}}for(let h of[-4.18,4.18]){let u=h>0?-1:1;s.box(h,.9,0,.06,2.02,2.62,t),s.box(h+u*.03,.9,0,.03,.48,2.6,e),s.box(h+u*.05,.9,0,.04,1.86,.78,e),s.box(h+u*.075,1.78,0,.012,.72,.46,1450815),s.box(h+u*.09,1.72,.3,.03,.16,.03,i)}for(let h of[-1.58,1.58])for(let u of[-1,1])s.bar([h,.9,u*.3],[h,2.9,u*.3],.02,i,8);for(let h of[-1,1]){s.bar([-4.1,2.7,h*.36],[4.1,2.7,h*.36],.016,i,6);for(let u=-7;u<=7;u++){if(u%3===0)continue;let d=u*.5;s.box(d,2.5,h*.36,.025,.2,.008,15260868),s.at(new Ne(.055,.01,6,16),d,2.45,h*.36,16052196)}}s.box(.2,1.44,1.02,.62,.025,.42,9065779),s.bar([.2,1.44,.95],[.2,1.2,1.24],.014,i),s.cyl(.36,1.465,1.06,.034,.044,.13,8829018,14),s.cyl(.36,1.595,1.06,.047,.045,.014,16184042,14),s.bar([.37,1.6,1.06],[.385,1.7,1.05],.005,16184042,5);for(let[h,u]of[[.02,.3],[.09,-.16]])s.box(h,1.466,.96,.15,.003,.07,u>0?16760922:16050384,u);let l=xm(s,(h,u,d,f,p,m)=>{let g=.13+.1*st(0,p);for(let x of[-1,1]){let _=2.9-u,b=x*.72-d,w=mt(_,b)+.001;g+=.95*st(0,(p*_+m*b)/w*.86+.14)/(.55+w)*(Math.abs(h)<4?1:.7)}return[g,g*.84,g*.62]}),a=new De;a.soft=!1;for(let h of[-1,1])for(let u of[2*o-.72,2*o+.72])a.box(0,2.87,h*u,7.7,.02,.13,16777215);let c=new Jt(a.geo(),new Un({color:new Xt(.12,.09,.055),transparent:!0,depthWrite:!1,blending:Mn}));return c.renderOrder=40,c.frustumCulled=!1,l.add(c),l}function ym(){let s=new De,t=13672522,e=4.35,n=-6.02,i=1.95;s.soft=!1;let r=(l,a,c)=>[e+O(l)*a,n+c,N(l)*a];for(let l=0;l<13;l++){let a=-i+.075+(l+.5)*(2*i-.15)/13,c=Math.sqrt(st(.01,i*i-a*a));s.box(e+c/2,n-.05,a,c,.05,.27,l%2?8015153:8803898)}let o=(l,a,c,h)=>{let u=[];for(let d=0;d<=28;d++)u.push(r(-Z/2+d/28*Z,l,a));s.tube(u,c,h,8)};o(i,1.02,.035,t),o(i,.55,.016,t),o(i,.12,.016,t),o(i+.02,-.04,.05,3424350);for(let l=0;l<=10;l++){let a=-Z/2+l/10*Z;if(s.bar(r(a,i,0),r(a,i,1.02),l%5?.013:.028,t,6),l<10){let c=[],h=a+Z/10;for(let u=0;u<=8;u++){let d=u/8;c.push(r(a+(h-a)*d,i+.03,1-.14*4*d*(1-d)))}s.tube(c,.005,1712176,3);for(let u of[.2,.5,.8]){let d=r(a+(h-a)*u,i+.03,.965-.56*u*(1-u));s.lit(9,()=>s.at(new Vt(.024,8,6),...d,16765073))}}}{let l=r(-.95,1.5,0);s.bar(l,[l[0],l[1]+1.02,l[2]],.03,3424350,8),s.cyl(l[0],l[1],l[2],.17,.1,.05,3424350,14);let a=[O(-.95)*.34,.09,N(-.95)*.34],c=[l[0],l[1]+1.12,l[2]];s.bar([c[0]-a[0],c[1]-a[1],c[2]-a[2]],c,.036,t,12),s.bar(c,[c[0]+a[0],c[1]+a[1],c[2]+a[2]],.052,t,12),s.at(new Vt(.055,12,8),...c,3424350)}return xm(s,(l,a,c,h,u,d)=>{let f=3.6-l,p=-4.4-a,m=mt(f,p,c)+.01,g=.13+.09*st(0,u)+1.05*st(0,(h*f+u*p-d*c)/m*.8+.2)/(.7+m);return[g,g*.8,g*.58]})}var l3=[["Marlo","food",26,1.1],["Tavi","city",22,1.7]],Ss=(s,t)=>Z-te(s,-t);function _m(s,t,e,{reduce:n,low:i,made:r={},pals:o=[]}){let l=(m,g,x=m,_=m.toLowerCase())=>{let b=r[x];return b?(s.add(b.root),{name:m,slug:_,look:x,f:b,i:g,x:0,z:0,yaw:0,pace:0,phase:g*1.3,top:b.tall+({Imani:.15,Fern:.13,Tavi:.1,Maroon:.1,Halo:.17,Brim:.13,Royal:.11,Teal:.1,Prince:.1}[x]||.08),head:b.tall-.14,talk:!1,after:0}):null},a=[];l3.forEach(([m,g,x,_],b)=>{let w=l(m,b);if(!w)return;let y=[-.12,.34][b],S=5.35,v=xe(g),M=Te(v-y),T=M>0?-3.3:3.3,A=[[N(y)*S,-O(y)*S]];for(let C=1;C<=14;C++){let I=y+M*C/14*.93;A.push([N(I)*6.3,-O(I)*6.3])}A.push(wt(g,10,T),wt(g,ut(x,e[g]-8),T)),Object.assign(w,{v:_,a0:y,road:u(A),d:0,state:"meet",home:Ss(-A[0][0],-A[0][1])});let[E,R]=wt(g,x,0);w.there=Ss(E-A.at(-1)[0],R-A.at(-1)[1]),[w.x,w.z]=A[0],w.yaw=w.home,a.push(w)});let c=(m,g,x,_,b,w,y)=>{let S=l(m,g,w,y);if(S)return Object.assign(S,{x,z:_,yaw:b,home:b,spot:[x,_],state:"stay put"}),a.push(S),S};c("Prince",4,-3,-2.7,Ss(1.5,3)),[["Bo","court",e.court-3.4,-3.1,e.court-12,0],["Opal","fits",e.fits-7.7,2.5,e.fits-15,0],["Imani","lab",e.lab-7.4,-3.5,e.lab-16,0],["Fern","quiet",e.quiet+10.6,4.6,e.quiet+4,0]].forEach(([m,g,x,_,b,w],y)=>{let[S,v]=wt(g,x,_),[M,T]=wt(g,b,w);c(m,5+y,S,v,Ss(M-S,T-v))}),o.forEach((m,g)=>{let[x,_,b,w]=m.at,y=_==="end"?e[x]+b:b,[S,v]=wt(x,y,w),[M,T]=wt(x,st(0,y-5),0);c(m.name,11+g,S,v,Ss(M-S,T-v),m.look,m.id)});function u(m){let g=m.length>2?new Wn(m.map(b=>new V(b[0],0,b[1])),!1,"centripetal"):null,x=g?g.getPoints((m.length-1)*7).map(b=>[b.x,b.z]):m,_=[0];for(let b=1;b<x.length;b++)_.push(_[b-1]+mt(x[b][0]-x[b-1][0],x[b][1]-x[b-1][1]));return{pts:x,len:_,end:_.at(-1),at(b){let w=1;for(;w<_.length-1&&_[w]<b;)w++;let y=ft((b-_[w-1])/(_[w]-_[w-1]||1));return[J(x[w-1][0],x[w][0],y),J(x[w-1][1],x[w][1],y)]}}}let d=26;function f(m,g,x){let _=a.filter(b=>b.road);!n&&_.every(b=>b.state==="meet"&&!b.talk&&!b.after)&&(d-=g,d<0&&(_.forEach((b,w)=>{b.state="out",b.hold=w*.9}),d=20));for(let b of a){if(b.gone){b.f.root.visible=!1;continue}let w=0,y=b.home,S=mt(x.x-b.x,x.z-b.z);b.near=S;let v=U=>ut(w,Math.sqrt(2*2.4*st(0,U))+.12),M=(U,z,Y)=>{let B=v(Y);b.pace+=ft(B-b.pace,-5.5*g,3.2*g),b.d=ft(b.d+z*b.pace*g,0,U.end),[b.nx,b.nz]=U.at(b.d)};if(b.after>0&&(b.after-=g)<=0&&(b.after=0,b.f.act(null)),b.lead){let U=S>5.4&&b.d>2;if(w=U?0:3.5,M(b.road2,1,b.road2.end-b.d),U&&b.pace<.3?(y=Ss(x.x-b.x,x.z-b.z),b.calls||(b.calls=!0,b.f.act("talk"))):b.calls&&(b.calls=!1,b.f.act(null)),b.d>=b.road2.end-.03){let z=b.lead;b.lead=null,b.calls=!1,b.state="guide",b.home2=Ss(z.face[0]-b.nx,z.face[1]-b.nz),z.done()}}else if(b.state==="guide")y=b.home2,!b.talk&&S>9&&(b.state="walk home",b.d=0,b.road2=u([[b.x,b.z],...b.back]));else if(b.state==="walk home")w=(b.v||1.3)*1.25,M(b.road2,1,b.road2.end-b.d),b.d>=b.road2.end-.03&&(b.state=b.spot?"stay put":"meet",b.d=0);else if(!(b.talk||b.after>0||n||b.state==="stay put"))if(b.state==="out"||b.state==="back"){let U=b.state==="out";b.hold>0?b.hold-=g:S<1.1&&x.on?(w=0,M(b.road,U?1:-1,99)):(w=b.v,M(b.road,U?1:-1,U?b.road.end-b.d:b.d),U&&b.d>=b.road.end-.03?(b.d=b.road.end,b.state="stay",b.hold=10+b.i*2):!U&&b.d<=.03&&(b.d=0,b.state="meet")),b.nx===void 0&&([b.nx,b.nz]=b.road.at(b.d))}else b.state==="stay"&&(y=b.there,(b.hold-=g)<0&&(b.state="back",b.hold=0));if(w||(b.pace+=(0-b.pace)*ut(1,g*8)),b.nx!==void 0){let U=b.nx-b.x,z=b.nz-b.z;w&&mt(U,z)>1e-4&&(y=Ss(U,z)),b.x=b.nx,b.z=b.nz}let T=Ss(x.x-b.x,x.z-b.z);b.talk&&(y=T);let A=Te(y-b.yaw),E=ft(A*(b.lead?8:5),-5.5,5.5);b.yaw+=E*g;let R=S<6.5&&(b.pace<.4||S<3)?Te(T-b.yaw):0,C=S<6.5?te(x.y-b.head,st(.8,S)):0;b.f.step(g),n&&(b.f.st.blink=9),(S<70||(b.skip=!b.skip))&&b.f.pose(n?0:m,g,{speed:n?0:b.pace,turning:b.pace<.3?E:E*.6,look:xt(R)<1.5?R:0,up:C}),b.f.root.position.set(b.x,0,b.z),b.f.root.rotation.y=b.yaw,b.f.detail(S);let I=b.x-x.x,D=b.z-x.z;b.f.root.visible=(b.talk||S>1.25)&&(S<4||S<78&&I*x.fx+D*x.fz>S*.25)}}return{list:a,step:f,find:m=>a.find(g=>g.slug===String(m).toLowerCase()),hit(m){let g=null,x=20,{origin:_,direction:b}=m;for(let w of a){if(w.gone)continue;let y=mt(b.x,b.z)||1e-6,S=((w.x-_.x)*b.x+(w.z-_.z)*b.z)/(y*y);if(S<.2)continue;let v=mt(_.x+b.x*S-w.x,_.z+b.z*S-w.z),M=_.y+b.y*S;v<.34&&M>0&&M<w.top&&S<x&&(g=w,x=S)}return g&&{who:g,d:x}},blocks(m,g,x,_){return a.some(b=>{if(b.gone)return!1;let w=mt(m-b.x,g-b.z);return w<.6&&w<mt(x-b.x,_-b.z)})},talk(m){for(let g of a)g.talk&&g!==m&&(g.talk=!1,g.after=.6);m&&(m.talk=!0,m.after=0,m.f.act("talk"))},cheer(m,g,x){for(let _ of a)!_.gone&&!_.talk&&!_.lead&&mt(_.x-m,_.z-g)<x&&(_.f.act("talk"),_.after=1.8)},hush(){for(let m of a)m.talk&&(m.talk=!1,m.after=1.4)},lead(m,g,x,_,b,w){let y=te(m.x,-m.z),S=mt(m.x,m.z),v=xe(g),M=[[m.x,m.z]],T=Object.keys(e).map(A=>[xt(Te(y-xe(A))),A]).sort((A,E)=>A[0]-E[0])[0][1];if(T!==g||S<9){S>8.5&&M.push(wt(T,8.2,0));let A=S>8.5?xe(T):y,E=Te(v-A),R=st(2,Math.round(xt(E)/.18));for(let C=S>8.5?1:0;C<=R;C++){let I=A+E*C/R;M.push([N(I)*6.6,-O(I)*6.6])}}M.push(wt(g,st(9,x-1.5),0),wt(g,x,_)),m.back=[wt(g,8.4,0),...[...Array(7)].map((A,E)=>{let R=v+Te((m.a0||0)-v)*(E+1)/7;return[N(R)*(E<6?6.4:5.35),-O(R)*(E<6?6.4:5.35)]})],m.spot&&m.back.push(m.spot),m.road2=u(M),m.d=0,m.talk=!1,m.after=0,m.f.act(null),m.lead={face:b,done:w},m.nx=m.x,m.nz=m.z}}}var{abs:mf,max:bm,min:rh,PI:c3}=Math,h3={wide:1,jaw:1,chin:1,cheek:1,lean:.12,fore:1,ears:1,nose:1,bridge:1,tip:1,drop:0,upper:1,lower:1,mouth:1,smile:.35,eye:1,open:1,tilt:.5,crease:1,apart:1,socket:1,ridge:1,brow:1,arch:.5,browH:0,browIn:0},u3={Prince:{skin:6898736,iris:2364428,brow:1.15,arch:.32,nose:1.2,bridge:.94,upper:1.16,lower:1.2,cheek:1.02,smile:.62,ridge:.8,socket:.8,beard:{lip:.4},seed:3},Braids:{skin:5714976,iris:2364428,eye:1.12,open:1.02,lash:1,socket:.6,ridge:.1,brow:.74,arch:.75,nose:1.14,bridge:.8,upper:1.14,lower:1.2,jaw:.92,chin:.88,cheek:1.1,lean:0,smile:.85,seed:9},Maroon:{skin:14462604,iris:5255709,brow:1.4,arch:.22,browH:-.006,browIn:-.004,nose:.96,bridge:1.14,tip:.98,upper:.92,lower:1,jaw:.98,cheek:.98,smile:.5,open:.95,seed:13},Evergreen:{skin:4927005,iris:2233099,nose:1.18,bridge:.9,upper:1.18,lower:1.2,jaw:.95,wide:.97,cheek:.97,brow:1.05,arch:.3,smile:.45,socket:.8,seed:17},Layers:{skin:14659724,iris:2890256,eye:1.08,open:.74,tilt:1,crease:.4,socket:.35,ridge:.45,brow:1.12,arch:.12,nose:1.02,bridge:.72,tip:.98,upper:1.04,lower:1.06,smile:.6,wide:1.04,jaw:1.02,cheek:1.12,lean:0,seed:5},Teal:{skin:4992798,iris:2233099,nose:1.2,bridge:.95,upper:1.2,lower:1.22,brow:1.35,arch:.3,smile:.5,socket:.85,beard:{lip:.8},seed:19},Locs:{skin:4663835,iris:2101770,wide:1.07,jaw:1.1,chin:1.05,cheek:1.14,nose:1.28,bridge:.85,upper:1.2,lower:1.24,brow:1.15,arch:.28,open:.88,smile:.4,beard:{lip:.35,chin:.75,jaw:.28},seed:23},Skyward:{skin:12157788,iris:3021327,brow:1.22,arch:.3,nose:1.1,bridge:1.12,tip:1.04,upper:1.02,lower:1.1,jaw:1.03,cheek:1.03,open:.92,crease:.8,smile:.6,beard:{lip:.55},seed:29},Snapback:{skin:12421732,iris:3809812,brow:1.2,arch:.3,nose:1.1,upper:1.02,lower:1.1,jaw:1.01,cheek:1.04,mouth:1.06,smile:1,beard:{lip:.7,chin:.85,jaw:.18},seed:31},Collar:{skin:14661009,iris:2496271,eye:1.08,open:.74,tilt:.9,crease:.35,socket:.35,ridge:.4,brow:1,arch:.18,nose:1,bridge:.75,lower:1.02,wide:1.06,cheek:1.14,lean:0,smile:.4,seed:37},Halo:{skin:13408370,iris:4861467,brow:1.12,arch:.35,nose:1.04,bridge:1.02,upper:1.14,lower:1.16,smile:.45,seed:41},Brim:{skin:12685159,iris:2496271,eye:1.06,open:.76,crease:.45,socket:.45,ridge:.5,brow:1.1,arch:.2,nose:1.06,bridge:.8,upper:1.04,lower:1.05,wide:1.04,cheek:1.12,lean:0,smile:.7,seed:43},Goldtie:{skin:14462600,iris:2759185,eye:1.07,open:.8,crease:.4,socket:.4,ridge:.45,brow:1.04,arch:.2,bridge:.8,lower:1.02,wide:1.02,cheek:1.07,lean:0,smile:.45,seed:47},Curtains:{skin:14924440,iris:2496271,eye:1.06,open:.66,crease:.35,socket:.35,ridge:.4,brow:.95,arch:.25,nose:1.02,bridge:.76,lower:1.06,wide:1.06,cheek:1.18,jaw:.98,mouth:1.12,lean:0,smile:1.2,seed:53},Royal:{skin:9790527,iris:2495756,brow:1.15,arch:.35,nose:1.08,bridge:1.06,upper:1.05,lower:1.08,jaw:.96,wide:.97,cheek:.98,smile:.55,seed:59},Marlo:{skin:10251338,hair:9407882,browColor:8223350,iris:5912608,brow:1.35,arch:.3,nose:1.16,tip:1.12,lean:.9,cheek:.96,open:.86,smile:.8,beard:{lip:.5},seed:61},Tavi:{skin:13868148,hair:9058908,iris:10508840,eye:1.1,brow:.95,arch:.5,nose:.96,jaw:.94,chin:.92,smile:.9,seed:67},Opal:{skin:15583920,hair:2761776,iris:6045564,eye:1.08,open:.86,lash:1,socket:.6,brow:.78,arch:.9,nose:.9,tip:.9,upper:1.08,lower:1.08,jaw:.9,chin:.88,smile:.5,seed:71},Imani:{skin:6043943,hair:1380366,iris:2758669,eye:1.12,lash:1,socket:.6,ridge:.1,brow:.8,arch:.75,nose:1.12,bridge:.85,upper:1.14,lower:1.18,jaw:.92,chin:.9,smile:.9,seed:73},Bo:{skin:13076576,hair:10701346,iris:4161436,brow:1.6,arch:.35,nose:1.2,tip:1.2,wide:1.06,cheek:1.12,jaw:1.06,smile:.9,freckles:1,seed:79},Fern:{skin:14658436,hair:8008728,iris:5012040,eye:1.08,lash:.6,brow:.85,arch:.6,nose:.96,jaw:.93,chin:.92,smile:.8,freckles:1,seed:97}},f3=s=>({...s,eye:s.eye*1.3,open:rh(1.1,s.open*1.05),nose:.36+.52*s.nose,tip:.86*s.tip,bridge:s.bridge*.7,upper:s.upper*.74,lower:s.lower*.76,socket:s.socket*.42,ridge:s.ridge*.35,lean:0,cheek:.42+.64*s.cheek,jaw:.3+.64*s.jaw,chin:.24+.68*s.chin,ears:.92*s.ears,apart:s.apart*1.05}),Sm=s=>f3({...h3,...u3[s]}),ss={x:.137,y:.49},wm=s=>{let t=bm(1,s.eye);return{rx:.081*t,r:.066*t,z:.342-.066*t}};function Bs(s,t){let e=.0655*s.eye,n=bm(-1,rh(1,t)),i=s.tilt*.0085*n,r=n+.16*(1-n*n),o=n-.14*(1-n*n);return[i-.0205*s.eye*(.55+.45*s.open)*(1-mf(o)**2.3)**.9,i+.0262*s.eye*s.open*(1-mf(r)**2.5)**.82,e]}var oh=s=>ss.x*s.apart;function co(s,t){let e=.106*s.mouth,n=rh(1,mf(t)/e),i=s.smile*.016*n*n,r=.2+i+.0024*Math.cos(rh(1,n*2.6)*c3)*(1-n),o=(1-n**2.4)**.75,l=n<.2?.0062*(1-(n/.2)**2):0;return{w:e,line:r,top:r+(.0285*s.upper*(1-.34*n)-l)*o,low:r-.0375*s.lower*(1-n**2.6)**.8}}var Aa=s=>typeof s=="number"?[s>>16&255,s>>8&255,s&255]:[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)),$n=(s,t=1)=>`rgba(${s.map(e=>Math.round(ft(e,0,255))).join(",")},${t})`,gr=(s,t,e)=>s.map((n,i)=>J(n,t[i],e)),ah=(s,t)=>s.map(e=>e*t),Mm=s=>{let[t,e,n]=Aa(s);return(t*.3+e*.55+n*.15)/255};function d3(s,t){let e=Aa(t),n=Mm(t),i=[186,88,84];return s.lip?Aa(s.lip):n<.34?[gr(ah(e,.72),[92,44,44],.4),gr(e,[168,92,86],.42)]:[gr(e,i,.46),gr(e,[206,112,106],.5)]}function Tm(s,t,e,n=512){return mn(n,n,i=>{let r=Aa(t),o=Mm(t)<.34,l=Aa(s.browColor??e),a=oh(s),c=m=>{for(let g of[-1,1])i.save(),i.scale(g,1),m(g),i.restore()};i.fillStyle=$n(r),i.fillRect(0,0,n,n),i.setTransform(n/.74,0,0,-n/.8,n/2,n+.03*n/.8),i.lineCap="round",i.lineJoin="round";let h=(m,g,x,_,b,w)=>{i.save(),i.translate(m,g),i.scale(1,_/x);let y=i.createRadialGradient(0,0,0,0,0,x);y.addColorStop(0,$n(b,w)),y.addColorStop(.55,$n(b,w*.5)),y.addColorStop(1,$n(b,0)),i.fillStyle=y,i.fillRect(-x,-x,x*2,x*2),i.restore()},u=o?[150,66,44]:[232,112,92],d=gr(ah(r,.6),o?[40,16,18]:[122,64,74],.4),f=gr(ah(l,.5),[16,10,12],.6);c(()=>{h(.175,.345,.1,.068,u,o?.2:.27),h(a,.545,.11,.045,d,.2)}),h(0,.335,.05,.036,u,o?.12:.18),h(0,.138,.07,.018,d,.16),h(0,.292,.05,.014,d,.3);{let[m,g]=d3(s,t),x=co(s,0),_=x.w,b=(w,y)=>{i.beginPath();for(let S=-24;S<=24;S++){let v=S/24*_,M=co(s,v);S===-24?i.moveTo(v,w(M)):i.lineTo(v,w(M))}for(let S=24;S>=-24;S--){let v=S/24*_,M=co(s,v);i.lineTo(v,y(M))}i.closePath()};for(let[w,y]of[[1.12,.16],[1,.36]])i.fillStyle=$n(m,y),b(S=>S.line+(S.top-S.line)*w,S=>S.line),i.fill(),i.fillStyle=$n(g,y),b(S=>S.line,S=>S.line+(S.low-S.line)*w),i.fill();i.strokeStyle=$n(gr(ah(m,.4),[52,16,20],.4),.95),i.lineWidth=.0068,i.beginPath();for(let w=-24;w<=24;w++){let y=w/24*_*1.02,S=co(s,y).line;w===-24?i.moveTo(y,S):i.lineTo(y,S)}i.stroke()}c(()=>{i.fillStyle=$n(d,.72),i.beginPath(),i.ellipse(.024*s.nose,.306,.0105,.0052,.4,0,et),i.fill()}),c(()=>{let m=(w,y)=>Array.from({length:25},(S,v)=>{let M=-1+v/12,T=Bs(s,M);return[a+M*T[2],ss.y+T[w]+y*(1-xt(M)**3)]}),g=(w,y,S)=>{for(let v=1;v<w.length;v++)i.strokeStyle=S,i.lineWidth=y(v/w.length),i.beginPath(),i.moveTo(...w[v-1]),i.lineTo(...w[v]),i.stroke()};s.crease>.5&&g(m(1,.019),w=>.0036,$n(d,.5)),g(m(1,.003),w=>.0085+.0065*w,$n(f)),g(m(0,-.001),w=>.003,$n(d,.6));let x=Bs(s,1),_=a+x[2],b=ss.y+x[1];if(i.strokeStyle=$n(f),s.lash)for(let[w,y,S]of[[.03,.02,.9],[.022,.034,.74],[.01,.042,.56]]){let v=Bs(s,S);i.lineWidth=.006,i.beginPath(),i.moveTo(a+S*v[2],ss.y+v[1]),i.lineTo(a+S*v[2]+w,ss.y+v[1]+y),i.stroke()}else i.lineWidth=.008,i.beginPath(),i.moveTo(_-.004,b),i.lineTo(_+.011,b+.006),i.stroke()}),c(()=>{let m=s.brow,g=.052+s.browIn,x=.588+s.browH,_=w=>[g+.182*w,x+(.022+.03*s.arch)*N(ut(1,w/.7)*Z/2)-(w>.6?(w-.6)*(.04+.06*s.arch):0)],b=w=>.0168*m*(w<.1?.8+w*2:1)*(1-.66*st(0,(w-.4)/.6));i.fillStyle=$n(l),i.strokeStyle=$n(l),i.lineWidth=.005,i.beginPath();for(let w=0;w<=16;w++){let[y,S]=_(w/16);w?i.lineTo(y,S+b(w/16)):i.moveTo(y,S+b(0))}for(let w=16;w>=0;w--){let[y,S]=_(w/16);i.lineTo(y,S-b(w/16))}i.closePath(),i.fill(),i.stroke()});let p=s.beard;if(p){let m=g=>co(s,g).top;p.lip&&c(()=>{i.fillStyle=$n(l,.3+.5*ut(1,p.lip)),i.beginPath(),i.moveTo(0,m(0)+.012),i.quadraticCurveTo(.05,m(.05)+.03,.112,.205),i.quadraticCurveTo(.06,m(.06)+.01,0,m(0)+.006),i.closePath(),i.fill()}),p.chin&&(h(0,.066,.062,.05,l,.55*p.chin),h(0,.05,.05,.034,l,.6*p.chin),h(0,.14,.016,.014,l,.5*p.chin)),p.jaw&&c(()=>{for(let g=0;g<9;g++){let x=g/8;h(J(.09,.31,x**.8),J(.05,.34,x**1.7),.05,.045,l,.3*p.jaw)}})}if(s.freckles)for(let m=0;m<26;m++){let g=m%2?1:-1,x=m*2.4,_=.015+.05*(m*.618%1);i.fillStyle="rgba(150,84,52,.45)",i.beginPath(),i.arc(g*(.16+O(x)*_),.36+N(x)*_*.5,.0036,0,et),i.fill()}})}var gi=Z/180,p3=[[0,34],[24,35],[44,31],[56,22],[66,6],[74,-10],[84,-24],[92,-17],[104,-10],[118,-13],[140,-28],[180,-34]],m3=(s,t)=>{let e=1;for(;e<s.length-1&&s[e][0]<t;)e++;let[n,i]=s[e-1],[r,o]=s[e];return J(i,o,ft((t-n)/(r-n||1)))},xr=(s,t)=>m3(s.line||p3,xt(t)),ws=s=>{let t=mt(s[0],s[1],s[2])||1;return[s[0]/t,s[1]/t,s[2]/t]},ho=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],Am=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],Kn=(s,t,e=1)=>[s[0]+t[0]*e,s[1]+t[1]*e,s[2]+t[2]*e],Jn=[0,.6,-.042],xi=[.332,.392,.424],lh=(s,t,e=1)=>[Jn[0]+N(s*gi)*O(t*gi)*xi[0]*e,Jn[1]+N(t*gi)*xi[1]*e,Jn[2]+O(s*gi)*O(t*gi)*xi[2]*e],vr=s=>ws([(s[0]-Jn[0])/xi[0]**2,(s[1]-Jn[1])/xi[1]**2,(s[2]-Jn[2])/xi[2]**2]),xf=s=>mt((s[0]-Jn[0])/xi[0],(s[1]-Jn[1])/xi[1],(s[2]-Jn[2])/xi[2]),g3=s=>[te(s[0]-Jn[0],(s[2]-Jn[2])*xi[0]/xi[2])/gi,Math.asin(ft((s[1]-Jn[1])/xi[1]/st(.01,xf(s)),-1,1))/gi],Em={on:lh,out:vr,deep:xf,where:g3,C:Jn,R:xi},gf=class{constructor(){this.P=[],this.S=[],this.N=[],this.T=[],this.U=[],this.R=[],this.I=[],this.n=0}put(t,e,n,i,r,o,l,a,c,h=0){return this.P.push(...t),this.S.push(...e),this.N.push(n[0]*127,n[1]*127,n[2]*127,0),this.T.push(i[0]*127,i[1]*127,i[2]*127,r*127),this.U.push(ft(o)*255,ft(h)*255,ft(l)*255,ft(a)*255),this.R.push(c),this.n++}geo(){let t=new ce;return t.setAttribute("position",new Ht(this.P,3)),t.setAttribute("aSide",new Ht(this.S,3)),t.setAttribute("normal",new ie(Int8Array.from(this.N,Math.round),4,!0)),t.setAttribute("aTan",new ie(Int8Array.from(this.T,Math.round),4,!0)),t.setAttribute("aU",new ie(Uint8Array.from(this.U,Math.round),4,!0)),t.setAttribute("aRun",new Ht(this.R,1)),t.setIndex(this.I),t}},Cm=()=>new gf,Rm=s=>{let t=s;return(e=0,n=1)=>(t=Math.imul(t,1664525)+1013904223>>>0,e+(n-e)*(t/4294967296))},x3=(s,t,e)=>{let n=xt(t),i=e-xr(s,t);if(i<-1||s.skip?.(t,e))return-1;let r=Ye(ft((e-6)/50)),o=n<56?Ye(ft((56-n)/24)):0,l=Ye(ft((n-116)/30)),a=1-st(o,l),c=a*s.side+o*s.front+l*s.back,h=s.fade?J(1,Ye(ft(i/s.fade)),ft(st(a,l)*1.4)):1;return J(c,s.top,r)*h*Ye(ft((i+1)/(s.edge||9)))*(s.fro&&n<62?J(1,Ye(ft((i+1)/26)),.55):1)};function vf(s,t,{m:e=120,bump:n=t.bump||0,shade:i=.62}={}){let r=Math.round(e*.4),o=Rm(t.seed||5),l=[],a=s.n,c=[],h=[],u=t.topE??89.5;if(n){let g=Math.round(5.6/(n*n));for(let x=0;x<g;x++){let _=1-(x+.5)/g*1.75,b=Math.sqrt(st(0,1-_*_)),w=x*2.39996+o(-.3,.3)*n;l.push([N(w)*b,_+o(-.25,.25)*n,O(w)*b,o(.82,1.18)])}}let d=24,f=Array.from({length:d},()=>[]);for(let g of l)for(let x=-1;x<=1;x++){let _=Math.floor((g[1]+1)/2*d)+x;f[_]&&f[_].push(g)}for(let g=0;g<=r;g++)for(let x=0;x<=e;x++){let _=-180+x/e*360,b=xr(t,_),w=J(u,ut(u-1,b),(g/r)**.94),y=st(0,x3({...t,skip:null},_,w+.01)),S=0;if(n){let M=[N(_*gi)*O(w*gi),N(w*gi),O(_*gi)*O(w*gi)],T=9;for(let A of f[ft(Math.floor((M[1]+1)/2*d),0,d-1)]){let E=((M[0]-A[0])**2+(M[1]-A[1])**2+(M[2]-A[2])**2)/(n*n*A[3]);E<T&&(T=E)}S=Math.sqrt(st(0,1-ut(1,T*1.75)))}let v=lh(_,w,.985);c.push(Kn(v,vr(v),.008+y*(n?.74:1)+S*n*.34*ft(y/.04))),h.push(S*ft(y/.03))}let p=(g,x)=>c[ft(x,0,r)*(e+1)+(g+e)%e];for(let g=0;g<=r;g++)for(let x=0;x<=e;x++){let _=c[g*(e+1)+x],b=vr(_),w=Kn(p(x+1,g),p(x-1,g),-1),y=Kn(p(x,g-1),p(x,g+1),-1),S=ws(ho(w,y));Am(S,b)<0&&(S=S.map(M=>-M)),g===0&&u>85&&(S=b);let v=h[g*(e+1)+x];s.put(_,[0,0,0],S,ws(ho(ho(S,[0,1,.2]),S)),0,.5,.5,i*(n?J(.4,1.2,v):1),n?.05+.85*v*v:.2,t.fade?(1-Ye(ft((J(u,ut(u-1,xr(t,-180+x/e*360)),(g/r)**.94)-xr(t,-180+x/e*360))/(t.fade*.5))))*ft((xt(-180+x/e*360)-54)/14):0)}let m=t.gap||0;for(let g=1;g<=r;g++)for(let x=1;x<=e;x++){if(m&&xt(-180+(x-.5)/e*360)<m)continue;let _=a+g*(e+1)+x,b=_-e-2,w=_-e-1,y=_-1;s.I.push(b,_,w,b,y,_)}}function Im(s,t){let e=Rm(t.seed||11),n=t.n||74,i=9,r=8,o=lh(t.whorl?.[0]??172,t.whorl?.[1]??62),l=[],a=t.width||.15,c=t.thick||.052;for(let d=0;l.length<n&&d<n*4;d++){let f=1-(d+.5)/(n*1.5)*1.6;if(f<-.72)break;let p=(d*137.508+e(-6,6)+540)%360-180,m=Math.asin(ft(f,-1,1))/gi+e(-3,3),g=m-xr(t,p);g<1.5||t.skip?.(p,m)||l.push([p,m,g])}l.sort((d,f)=>d[1]-f[1]);let h=[...l.filter((d,f)=>f%2===0),...l.filter((d,f)=>f%2)],u=(d,f,p)=>{let m=xt(d),g=Ye(ft((f-8)/46)),x=m<54?Ye(ft((54-m)/24)):0,_=Ye(ft((m-112)/30)),b=1-st(x,_),w=J(t.side*b+t.front*x+t.back*_,t.top,g);return t.bangs&&m<48&&f<72&&(w=st(.06,(f+t.bangs)*.0068)),w*(t.fade?J(1,J(.35,1,ft(p/t.fade)),ft(st(b,_)*1.3)):1)};for(let[d,f,p]of h){let m=lh(d,f,.99),g=vr(m),x=xt(d),_;if(t.part!=null){let D=m[0]>=t.part?1:-1,U=ft((m[2]-Jn[2]+.04)/.34);_=[D*J(.5,t.sweep??.95,U),-.05,J(-.8,t.forward??.5,U)]}else t.swept?_=[m[0]*.5+(t.lean||0),.05,-1]:_=Kn(Kn(m,o,-1),[t.lean||0,0,0],.3);let b=ws(Kn(_,g,-Am(_,g))),w=m,y=u(d,f,p)*e(1-(t.uneven??.14),1+(t.uneven??.14)*.6),S=y/(i-1),v=t.mess||0,M=[e(-1,1),e(-1,1),e(-1,1)],T=e(),A=e(-.5,.5),E=[m],R=t.lift*(t.fade&&x>60?ft(p/t.fade+.1):1);for(let D=1;D<i;D++){let U=D/(i-1),z=vr(w),Y=(t.fall??1)*U*(.9+U),B=Kn(b,z,R*(1-U)**1.6*1.7);B=Kn(B,[0,-1,0],Y*.6),B=Kn(B,M,v*(.35+.5*U)),t.wave&&(B=Kn(B,ho(b,z),N((U*t.wave+A)*et)*(t.waveBy||.4))),t.flip&&U>.6&&(B=Kn(B,z,t.flip*(U-.6)*(x>95?1:.3)*2.4)),B=ws(B),w=Kn(w,B,S);let q=xf(w),Q=1+c*.6+(t.puff||.05)*Math.sqrt(U)*(1-.35*U)+.05*ft(f/85)*Math.sqrt(U);q<Q&&w[1]>.14&&(w=Jn.map((pt,lt)=>pt+(w[lt]-pt)*Q/q)),w[1]<=.2&&w[2]<0&&xt(w[0])<.26&&(w=[w[0],w[1],ut(w[2],-.24-.05*(.2-w[1]))]),E.push(w),b=B}let C=s.n,I=a*e(.85,1.15)*(t.fade&&x>60?J(.62,1,ft(p/t.fade)):1);for(let D=0;D<i;D++){let U=D/(i-1),z=E[D],Y=ws(Kn(E[ut(i-1,D+1)],E[st(0,D-1)],-1)),B=vr(z),q=ws(ho(Y,B)),Q=ws(ho(q,Y)),pt=U<.3?J(.7,1,Ye(U/.3)):Math.sqrt(st(0,1-((U-.3)/.7)**(t.point||2.1))),lt=st(.004,I*.5*pt),H=st(.003,c*.5*(U<.3?J(.8,1,U/.3):pt**.8));for(let tt=0;tt<=r;tt++){let nt=tt/r*et,Mt=O(nt),rt=N(nt),St=1-.16*Mt*Mt*(rt>0?1:0),jt=Kn(q.map(Bt=>Bt*Mt*lt),Q,rt*H*(rt>0?St:.55)),Et=ws(Kn(q.map(Bt=>Bt*Mt/lt),Q,rt/H));s.put(z,jt,Et,Y,0,Mt*.5+.5,T,(.62+.3*U)*(rt>0?1:.55)*(.9+.2*T),U)}if(D)for(let tt=0;tt<r;tt++){let nt=C+(D-1)*(r+1)+tt,Mt=r+1;s.I.push(nt,nt+Mt,nt+1,nt+1,nt+Mt,nt+Mt+1)}}}return{first:0,count:h.length*(i-1)*r*6}}function Pm(s,t,{r:e=.03,seg:n=18,sides:i=7}={}){let r=0;for(let o of t){let l=new Wn(o.map(m=>new V(...m)),!1,"centripetal"),a=o.seg||n,c=l.getSpacedPoints(a),h=l.getLength(),u=r++*.618%1,d=s.n,f=o.r||e,p=null;for(let m=0;m<=a;m++){let g=m/a,x=c[m],_=l.getTangentAt(g),b=new V(...vr([x.x,x.y,x.z]));p=p||b.clone(),p=p.addScaledVector(_,-p.dot(_)).normalize();let w=_.clone().cross(p),y=f*(m===0?.75:1)*(g>.88?1-(g-.88)*5:1);for(let S=0;S<=i;S++){let v=S/i*et,M=p.clone().multiplyScalar(O(v)).addScaledVector(w,N(v));s.put([x.x,x.y,x.z],[M.x*y,M.y*y,M.z*y],[M.x,M.y,M.z],[_.x,_.y,_.z],1,S/i,u,ft(.42+g*2,0,.66),g*h/(f*2.5))}if(m)for(let S=0;S<i;S++){let v=d+(m-1)*(i+1)+S,M=i+1;s.I.push(v,v+1,v+M+1,v,v+M+1,v+M)}}}}var{on:yr}=Em,yf=[920848,3223350],v3=[2102285,6177584],Lm=[[0,34],[30,35],[46,34],[56,30],[62,14],[68,-4],[76,-18],[84,-25],[92,-14],[104,-9],[118,-12],[140,-26],[180,-31]],Gs={fro:!0,line:Lm,shine:.35},zi={lift:.12,fall:1,mess:.04,width:.155,thick:.054,puff:.07,shine:1,uneven:.12,side:.2,back:.18,top:.34,front:.32,under:{top:.05,front:.034,side:.03,back:.03}},Dm=(s,t,e,n,i)=>{let r=[yr(s,t,.99),yr(s,t,1.075),...e];return r.r=n,r.seg=i,r},y3=()=>{let s=[];for(let t of[-1,1])for(let[e,n]of[[0,[[12,70],[50,66],[100,64],[150,66]]],[1,[[13,47],[42,45],[74,42],[106,42],[138,44],[168,46]]],[2,[[60,20],[86,16],[112,16],[140,18],[168,20]]],[3,[[100,-6],[128,-8],[158,-10]]]].map(i=>i))for(let[i,r]of n){let o=yr,l=(...d)=>s.push(Dm(t*i,r,d,.0325,15));if(e===1&&i<20){l(yr(t*22,38,1.13),[t*.175,.735,.385],[t*.205,.6,.375]);continue}if(i<56&&e<2){let d=e?1:0,f=.345+.035*(1-d)-(i<20?.02:0);l(yr(t*J(i,58,.6),r-20,1.15),[t*f,.6,.2-.05*d],[t*(f+.02),.4,.2-.06*d],[t*(f+.005),.17+.05*d,.21-.06*d]);continue}let a=t*J(i,Math.max(i,66),.6),c=1.13+.035*(3-e),h=o(a,-20,c+.03),u=J(.13,-.12,ft((i-60)/110))+.03*(e%2);l(o(a,Math.max(6,r-26),c),o(a,-14,c+.02),[h[0],u+.12,h[2]],[h[0]*.99,u,h[2]*.98])}return s},_3=()=>{let s=[];for(let t of[-1,1])for(let e=0;e<3;e++)for(let n=0;n<7;n++){let i=n/6,r=t*(6+i*168),o=[74,50,24][e];if(o<xr({},xt(r))+3)continue;let l=i<.34,a=t*(l?J(.3,.42,i*3)+.026*e:J(.42,.09,(i-.34)/.66)+.018*e),c=l?J(.14,.04,i*3)-.02*e:J(-.06,-.46,Ye(ft((i-.34)/.5)))-.02*e,h=-(l?.95:1.08)-.08*((n*2+e)%3),u=l?.5-.03*e:c-.09;s.push(Dm(r,o,[yr(J(r,t*J(62,176,i),.5),J(o,30,.5),1.1+.02*e),yr(t*J(68,176,i),10,1.12+.02*e),[a,.28,c],[a*1.12,0,l?c+.09:c-.02],[a*1.18,-.34,l?u-.12:u],[a*1.07,-.68,u],[a*1.03,h,u-.01]],.0215,24))}return s},_f={Prince:{...Gs,color:[788744,3484196],top:.17,front:.135,side:.1,back:.085,fade:34,bump:.115,seed:67},Teal:{...Gs,color:[788744,3484196],top:.19,front:.15,side:.09,back:.08,fade:38,bump:.122,seed:41},Halo:{...Gs,color:[2824720,8608058],top:.055,front:.05,side:.036,back:.034,fade:24,bump:.088,seed:59},Evergreen:{...Gs,color:[722951,2892317],top:.034,front:.03,side:.022,back:.022,fade:20,bump:.07,seed:37},Snapback:{...Gs,color:[1314058,3812130],top:.03,front:.03,side:.03,back:.03,fade:16,bump:.075,topE:24,skip:(s,t)=>t>24,seed:47},Locs:{color:[1182987,4601388],braids:y3,bare:.35,shine:.9},Braids:{color:[1051402,3812131],braids:_3,bare:.8,shine:.8},Skyward:{...zi,color:[1380108,4535080],part:.02,sweep:.9,forward:.36,top:.38,front:.42,side:.13,back:.14,fade:22,lift:.16,fall:.78,puff:.135,wave:.8,waveBy:.16,width:.2,thick:.066,n:62,uneven:.1,line:Lm,seed:43},Curtains:{...zi,color:yf,part:0,sweep:.5,forward:.8,top:.42,front:.41,side:.24,back:.2,lift:.16,fall:1.05,puff:.1,width:.14,wave:.5,waveBy:.12,seed:73},Layers:{...zi,color:[1183502,3879213],part:-.07,sweep:.8,forward:.5,top:.46,front:.5,side:.36,back:.47,lift:.14,fall:.95,puff:.125,wave:.7,waveBy:.13,flip:.62,width:.2,thick:.064,uneven:.12,n:66,seed:21},Maroon:{...zi,color:v3,top:.25,front:.23,side:.13,back:.13,lift:.42,fall:.72,puff:.095,mess:.3,width:.155,thick:.062,uneven:.22,n:78,point:1.8,seed:31},Collar:{...zi,color:yf,bangs:-2,top:.36,front:.3,side:.17,back:.15,lift:.08,puff:.085,width:.135,whorl:[176,66],n:84,seed:53},Goldtie:{...zi,color:[1445902,4601131],bangs:-14,top:.24,front:.2,side:.11,back:.11,lift:.32,fall:.75,puff:.08,mess:.12,width:.12,uneven:.2,n:90,fade:16,seed:71},Brim:{...zi,color:yf,top:.2,front:.2,side:.16,back:.18,puff:.04,width:.12,skip:(s,t)=>t>26||xt(s)<50,n:40,seed:61},Royal:{...zi,color:[1117710,3616815],swept:!0,top:.27,front:.36,side:.12,back:.12,lift:.3,fall:.5,puff:.16,wave:.5,waveBy:.08,width:.19,thick:.068,fade:20,n:62,uneven:.16,seed:77},Marlo:{...Gs,color:[7828334,12894651],top:.03,front:.03,side:.044,back:.046,edge:7,bump:.08,topE:34,gap:58,skip:(s,t)=>t>34||xt(s)<58,bald:(s,t)=>t>38||xt(s)<54,seed:83},Tavi:{...zi,color:[12733564,16753606],swept:!0,top:.36,front:.38,side:.1,back:.12,lift:.4,fall:.42,puff:.18,width:.2,thick:.072,fade:22,n:60,seed:88},Opal:{...zi,color:[1512479,4274773],bangs:-17,top:.62,front:.3,side:.66,back:.62,lift:.05,fall:1.2,puff:.09,width:.15,uneven:.03,point:4,whorl:[180,74],n:92,seed:97},Imani:{...Gs,line:[[0,45],[50,42],[70,24],[84,-8],[92,-17],[118,-13],[140,-28],[180,-34]],color:[1051401,3812131],top:.4,front:.2,side:.24,back:.32,bump:.15,edge:14,seed:101},Bo:{...Gs,line:null,color:[10108953,15764040],top:.15,front:.12,side:.12,back:.14,bump:.14,beard:!0,seed:103},Fern:{...zi,color:[7614479,12870447],swept:!0,top:.36,front:.3,side:.3,back:.34,lift:.04,puff:.04,skip:(s,t)=>t>32,n:44,seed:113,braids:()=>[Object.assign([[0,.36,-.46],[.01,.16,-.5],[-.01,-.2,-.52],[.01,-.62,-.5],[0,-1.05,-.5]],{r:.055,seg:26})]}};function b3(s,t){let e={...t,skip:null,seed:7},n=(i,r,o,l)=>{let a=i.length,c=7,h=s.n;for(let u=0;u<a;u++){let d=u/(a-1),f=i[u],p=i[ut(a-1,u+1)],m=i[st(0,u-1)],g=[p[0]-m[0],p[1]-m[1],p[2]-m[2]],x=Math.hypot(...g)||1,_=g.map(M=>M/x),b=[f[0]*1.1,0,f[2]+.1],w=Math.hypot(...b)||1,y=b.map(M=>M/w),S=[_[1]*y[2]-_[2]*y[1],_[2]*y[0]-_[0]*y[2],_[0]*y[1]-_[1]*y[0]],v=d<.35?J(.75,1,d/.35):Math.sqrt(st(0,1-((d-.35)/.65)**2));for(let M=0;M<=c;M++){let T=M/c*et,A=O(T),E=N(T);s.put(f,S.map((R,C)=>R*A*r*v+y[C]*E*o*v),S.map((R,C)=>R*A+y[C]*E),_,0,A*.5+.5,l,.62+.3*d,d)}if(u)for(let M=0;M<c;M++){let T=h+(u-1)*(c+1)+M;s.I.push(T,T+c+1,T+1,T+1,T+c+1,T+c+2)}}};for(let i=0;i<13;i++){let r=(i-6)/6,o=r*1.75,l=N(o),a=O(o),c=J(.44,.2,r*r);n([[l*.29,.36*r*r+.2,-.03+a*.36],[l*.33,.12+.2*r*r,0+a*.4],[l*.3,.02-c*.35+.1*r*r,.04+a*.42],[l*.2,-c*.75+.06*r*r,.08+a*.38],[l*.1,-c,.1+a*.33]],.085,.05,i*.37%1)}for(let i of[-1,1])n([[0,.25,.4],[i*.07,.252,.402],[i*.15,.215,.375],[i*.2,.15,.33]],.034,.032,.3)}function Nm(s,{low:t=!1}={}){let e=_f[s];if(!e)return null;let n=(o,l)=>{let a=Cm(),c=0;if(e.fro&&(vf(a,e,{m:o}),e.beard&&b3(a,e)),e.braids&&Pm(a,e.braids(),l?{sides:5}:{}),e.under){vf(a,{...e,...e.under,bump:0},{m:ut(o,44),shade:.4});let h=a.I.length,u=Im(a,e);c=h+u.count/2}return[a.geo(),c]},[i,r]=n(t?84:128);return{g:i,far:e.fro?n(48,!0)[0]:null,half:r,color:e.color,shine:e.shine??1}}var Ra=[-1,0,1,1,3,1,5,0,7,8,0,10,11],[wi,Vs,Je,sn,an,Fe,Oe,Um,S3,X5,Fm,w3,Y5]=Ra.map((s,t)=>t),ch=`void around(vec3 w,vec3 n,vec3 e,out vec3 amb,out vec3 key,out vec3 l){vec3 g=street(w,vec3(0.,1.,0.)),up=uSkyUp*1.25+g*.8;float sh=uDay>.05?shade(w+vec3(0.,.05,0.),n):1.;
 vec3 whole=up+uSunCol*.5*sh,here=street(w,n)+mix(uSkyLow,uSkyUp,n.y*.5+.5);float b=dot(whole,vec3(.3,.55,.15)),h=dot(here,vec3(.3,.55,.15)),B=clamp(.76+b*.5,.8,1.16),day=clamp(uDay*1.4,0.,1.);
 amb=B*mix(.32,.6,n.y*.5+.5)*mix(vec3(1.),here/max(h,1e-3),.4)*vec3(.95,.97,1.07);l=normalize(mix(normalize(vec3(-w.x*.1+.55,1.35,-w.z*.1+.1)+e*.95),normalize(uSunDir+vec3(0.,.25,0.)+e*.5),day));
 key=mix(vec3(1.),whole/max(b,1e-3),.3)*vec3(1.,.965,.915)*B*.92*mix(1.,.3+.7*sh,day);}`,km=`#include <common>
 #include <skinning_pars_vertex>`,M3=(s,t)=>new ue({side:Be,uniforms:{...s.u,...t},vertexShader:`attribute vec4 aCol;attribute float aKind;varying vec3 vC,vN,vW,vL,vR;varying float vA,vK;
 ${km}
 void main(){vC=pow(aCol.rgb,vec3(2.2));vA=aCol.a;vK=aKind;vR=normal;
 #include <beginnormal_vertex>
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <begin_vertex>
 #include <skinning_vertex>
 vL=position;vec4 w=modelMatrix*vec4(transformed,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*objectNormal);gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vC,vN,vW,vL,vR;varying float vA,vK;uniform sampler2D uFace;uniform vec2 uHead;${ln}${ch}
 void main(){vec3 n=normalize(vN),e=normalize(cameraPosition-vW);if(dot(n,e)<0.)n=-n;
 float face=step(3.5,vK),skin=step(.5,vK)*step(vK,1.5)+face,hair=step(1.5,vK)*step(vK,2.5),metal=step(2.5,vK)*step(vK,3.5),cloth=1.-min(1.,skin+hair+metal);vec3 alb=vC;
 if(face>.5){vec2 q=vec2(vL.x/(uHead.y*.74)+.5,((vL.y-uHead.x)/uHead.y-.03)/.8),b=abs(q-.5)*2.;alb=mix(alb,texture2D(uFace,q).rgb,smoothstep(.05,.4,vR.z)*step(.04*uHead.y,vL.z)*(1.-smoothstep(.86,1.,max(b.x,b.y))));}
 vec3 amb,key,l;around(vW,n,e,amb,key,l);float nl=dot(n,l),ne=max(dot(n,e),0.);vec3 w=mix(vec3(.12),vec3(.46,.27,.2),skin),dif=clamp((nl+w)/(1.+w),0.,1.);dif=mix(dif,dif*dif*(3.-2.*dif),.6);
 float A=clamp(vA,0.,1.),ao=mix(A,sqrt(A),skin*.5);alb=max(alb,0.);vec3 c=alb*(amb*mix(.3,1.,ao)+key*dif*mix(.42,1.,ao));
 vec3 h=normalize(l+e);float nh=max(dot(n,h),0.),fr=pow(1.-ne,4.),up=clamp(nl*1.6+.1,0.,1.);
 c+=skin*key*up*ao*(pow(nh,18.)*.05+pow(nh,64.)*.075)+skin*fr*amb*.16*ao;
 c+=cloth*(alb*.35+.012)*pow(1.-ne,3.)*(amb+key*.25)*ao;
 c=mix(c,c*.55,metal);c+=metal*ao*(env(reflect(-e,n),.3)*alb*.7+key*(pow(nh,50.)*.4+pow(nh,12.)*.14*alb));
 if(hair>.5){vec3 t=normalize(cross(n,vec3(n.z,.25,-n.x)));float th=dot(t,h);c+=key*up*ao*pow(sqrt(max(0.,1.-th*th)),40.)*(alb*.7+.03);}
 gl_FragColor=vec4(c,1.);${Ln}}`}),T3=(s,t)=>new ue({side:Be,uniforms:{...s.u,...t},vertexShader:`attribute vec3 aSide;attribute vec4 aTan,aU;attribute float aRun;uniform float uWide;varying vec3 vN,vT,vW;varying vec4 vU;varying float vB,vRun;
 void main(){vec4 w=modelMatrix*vec4(position+aSide*uWide,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;vT=mat3(modelMatrix)*aTan.xyz;vU=aU;vB=aTan.w;vRun=aRun;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vN,vT,vW;varying vec4 vU;varying float vB,vRun;uniform vec3 uRoot,uTip,uSkin;uniform float uShine;${ln}${ch}
 void main(){vec3 n=normalize(vN),t=normalize(vT),e=normalize(cameraPosition-vW);if(dot(n,e)<0.)n=-n;float sh=clamp(vU.w*1.35,0.,1.25);vec3 c,amb,key,l;
 if(vB<.5){around(vW,n,e,amb,key,l);float u=vU.x,s=.5+.5*sin(u*11.+vU.z*40.),f=.5+.5*sin(u*27.+vU.z*17.+sin(vRun*5.)*.7);c=mix(mix(uRoot,uTip,clamp(vRun*.55+(s*.3+f*.14)*uShine,0.,1.)),uSkin,vU.y*.8);
  vec3 h=normalize(l+e);float d=smoothstep(-.3,.8,dot(n,l)),a=dot(t,h),band=pow(max(0.,1.-a*a),16.)*smoothstep(.2,.9,dot(n,h));c=c*(amb*mix(.42,1.05,sh)+key*d*mix(.45,1.05,sh))+key*d*sh*uShine*band*(uTip*.5+.022);}
 else{float s=abs(fract(vU.x*2.)-.5)*2.,k=fract(vRun+s*.52),ridge=sin(k*3.14159),px=fwidth(vRun);ridge=mix(ridge,.65,smoothstep(.35,.9,px));n=normalize(n+t*(k-.5)*.7*(1.-smoothstep(.3,.8,px)));around(vW,n,e,amb,key,l);
  c=mix(uRoot,uTip,.2+.6*ridge)*(.4+.75*sqrt(max(ridge,0.)));vec3 h=normalize(l+e);float d=clamp((dot(n,l)+.3)/1.3,0.,1.);c=c*(amb+key*d)*mix(.5,1.05,sh)+key*d*uShine*ridge*pow(max(dot(n,h),0.),18.)*.05;}
 gl_FragColor=vec4(c,1.);${Ln}}`}),A3=(s,t)=>new ue({side:Be,uniforms:{...s.u,...t},vertexShader:"attribute vec3 aShut;attribute vec4 aE;uniform float uShut;varying vec3 vN,vW;varying vec4 vE;void main(){vE=aE;vec4 w=modelMatrix*vec4(mix(position,aShut,uShut),1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vN,vW;varying vec4 vE;uniform vec3 uIris,uLid;uniform vec2 uGaze;uniform float uBig,uShut;${ln}${ch}
 void main(){vec3 n=normalize(vN),e=normalize(cameraPosition-vW);vec3 amb,key,l;around(vW,n,e,amb,key,l);vec3 c;
 if(vE.w>.5){c=mix(uLid,vec3(.012,.007,.007),smoothstep(.13,.05,vE.z))*(amb+key*clamp(dot(n,l)*.7+.3,0.,1.));}
 else{vec2 p=vE.xy-uGaze;float r=length(p)/uBig,a=atan(p.y,p.x),ray=.5+.5*sin(a*9.);
  vec3 white=vec3(.83,.82,.82)*(1.-.12*smoothstep(.04,.1,abs(vE.x))),iris=uIris*(.8+.16*ray)*mix(.5,2.5,smoothstep(.5,-.95,p.y/uBig));iris=mix(vec3(.007,.005,.006),iris,smoothstep(.46,.53,r));iris*=1.-.8*smoothstep(.8,.96,r);
  c=mix(iris,white,smoothstep(.93,1.05,r))*(amb*1.05+key*.62);c*=mix(.34,1.,smoothstep(-.001,.019,vE.z));
  vec3 q=normalize(n+mat3(1.)*vec3(0.));vec2 g=p/uBig-vec2(.32,.36);c+=smoothstep(.3,.22,length(g))*vec3(1.05,1.03,1.)*step(-.002,vE.z);g=p/uBig+vec2(.34,.4);c+=smoothstep(.17,.11,length(g))*.4;c+=env(reflect(-e,q),.35)*.03;}
 gl_FragColor=vec4(c,1.);${Ln}}`}),E3=s=>new ue({transparent:!0,depthWrite:!1,side:Be,stencilWrite:!0,stencilRef:1,stencilFunc:Au,stencilZPass:Tu,uniforms:{...s.u},vertexShader:`varying vec3 vW;uniform vec3 uSunDir;
 ${km}
 void main(){
 #include <beginnormal_vertex>
 #include <skinbase_vertex>
 #include <begin_vertex>
 #include <skinning_vertex>
 vec4 w=modelMatrix*vec4(transformed,1.);float h=max(w.y,0.);vec3 d=uSunDir;d.y=max(d.y,.16);w.xz-=d.xz/d.y*h;w.y=.018;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vW;${ln}void main(){float s=dot(uSunCol,vec3(.33))*max(uSunDir.y,.2),o=dot(uSkyUp+street(vW,vec3(0.,1.,0.)),vec3(.33));gl_FragColor=vec4(0.,0.,.01,s/(s+o+.001)*uShadeOn*.94*shade(vW,vec3(0.,1.,0.)));}`}),C3=new Li(1,24).rotateX(-Z/2),R3=new ue({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float r=length(v);gl_FragColor=vec4(0.,0.,.01,.62*pow(max(0.,1.-r),1.5));}"}),Om=null,zm=null,I3=s=>Om===s?zm:(Om=s,zm={shadow:E3(s)}),Ea=s=>new Xt(s);async function Bm(s){let t=window.CAST[s];if(t.body)return t.body;let e=atob(t.data),n=new Uint8Array(e.length);for(let v=0;v<e.length;v++)n[v]=e.charCodeAt(v);let i=new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),{n:r,t:o,lt:l}=t,a=2.4/32767,c=0,h=(v,M)=>{let T=0;for(let A=0;A<v;A++)T=T+i[c+A]&255,M(A,T);c+=v},u=(v,M)=>{let T=0;for(let A=0;A<v;A++)T=T+i[c+A]+(i[c+v+A]<<8)&65535,M(A,T);c+=v*2},d=v=>v>127?v-256:v,f=new Float32Array(r*3),p=new Float32Array(r*3),m=new Float32Array(r),g=new Uint8Array(r*4),x=new Uint16Array(r*4),_=new Uint8Array(r*4),b=new Uint16Array(o),w=new Uint16Array(l);for(let v=0;v<3;v++)u(r,(M,T)=>{f[M*3+v]=(T>32767?T-65536:T)*a});for(let v=0;v<3;v++)h(r,(M,T)=>{p[M*3+v]=d(T)/127});h(r,(v,M)=>{m[v]=M});for(let v of[g,x,_])for(let M=0;M<4;M++)h(r,(T,A)=>{v[T*4+M]=A});u(o,(v,M)=>{b[v]=M}),u(l,(v,M)=>{w[v]=M});let y=new ce;y.setAttribute("position",new ie(f,3)),y.setAttribute("normal",new ie(p,3)),y.setAttribute("aCol",new ie(g,4,!0)),y.setAttribute("aKind",new ie(m,1)),y.setAttribute("skinIndex",new ie(x,4)),y.setAttribute("skinWeight",new ie(_,4,!0)),y.setIndex(new ie(b,1));let S=new ce;for(let v in y.attributes)S.setAttribute(v,y.attributes[v]);return S.setIndex(new ie(w,1)),t.data=null,t.body={g:y,far:S}}function P3(s,t,e){let n=t.hh,i=t.bones[Je],r=t.chin+ss.y*n-i[1],o=.374*n-i[2],l=t.hands[1].map((h,u)=>h-t.bones[Oe][u]),a=t.hands[0].map((h,u)=>h-t.bones[an][u]),c=14265679;s==="Marlo"&&(e(Je,h=>{let u=o+.012;for(let d of[-1,1])h.metal(()=>h.at(new Ne(.0245,.0021,7,26),d*.0375,r-.002,u-.004,3811868),.5),h.tube([[d*.0615,r+.004,u-.008],[d*.086,r+.008,o-.05],[d*.094,r+.008,-.008]],.0019,3811868,5);h.tube([[-.0135,r+.002,u-.001],[0,r+.007,u+.002],[.0135,r+.002,u-.001]],.0019,3811868,5)}),e(Oe,h=>{let[u,d,f]=l;h.metal(()=>{h.box(u,d-.075,f+.03,.02,.05,.032,c),h.bar([u,d-.03,f+.022],[u,d-.1,f+.05],.0065,13225688,6),h.bar([u,d-.03,f+.044],[u,d-.095,f+.075],.0065,13225688,6),h.at(new Ne(.009,.0025,6,14),u,d-.108,f+.062,13225688,0,Z/2)},.75)})),s==="Tavi"&&e(Oe,h=>{let[u,d,f]=l;h.metal(()=>{h.at(new tn(.034,.034,.014,26),u+.004,d-.045,f+.03,c,0,0,Z/2),h.cyl(u+.004,d-.008,f+.03,.006,.006,.014,c,8)},.75),h.at(new Li(.029,24),u+.0118,d-.045,f+.03,16644848,0,Z/2),h.box(u+.0125,d-.045,f+.03,.001,.022,.0028,12595002)}),s==="Opal"&&(e(Je,h=>{let u=r+.235*n;h.metal(()=>{h.at(new Ne(.4*n,.0055,7,44),0,u,-.02*n,2761776,Z/2-.05,0,0,1,1.1,1),h.tube([[.1,u,o-.035],[.082,u+.012,o+.03],[.045,r+.052,o+.05]],.0038,c,6),h.at(new Ne(.0265,.0042,8,26),.036,r+.034,o+.052,c,-.25)},.7),h.at(new Li(.0245,24),.036,r+.034,o+.0535,12576511,-.25)}),e(an,h=>{let[u,d,f]=a;h.metal(()=>h.at(new ir(.026),u+.004,d-.05,f+.036,5230784,.3,.4,0,1,1.25,1),.95);for(let p of[-.016,0,.016])h.metal(()=>h.at(new Ne(.0095,.0026,6,14),u,d+.012,f+p+.01,c,Z/2),.8)}),e(Oe,h=>{let[u,d,f]=l;for(let p of[-.02,-.004,.012,.028])h.metal(()=>h.at(new Ne(.0095,.0026,6,14),u,d+.012,f+p,p>0?c:14146790,Z/2),.8)})),s==="Imani"&&e(an,h=>{let[u,d,f]=a;h.box(u+.018,d-.16,f+.04,.01,.29,.21,8147510,.06),h.box(u+.025,d-.15,f+.04,.003,.25,.18,16644848,.06),h.metal(()=>h.box(u+.027,d+.105,f+.045,.012,.022,.07,13225688,.06),.7);for(let p=0;p<6;p++)h.box(u+.0275,d+.06-p*.032,f+.036,.001,.006,.13-.02*(p%3),5924480,.06)}),s==="Bo"&&e(Vs,h=>{let u=t.bones[Vs][1],d=.29,f=1-u,p=.045;h.metal(()=>{h.at(new Vt(.142,26,18),d,f,p,c),h.cyl(d,f-.155,p,.128,.12,.045,12092975,26),h.at(new Ne(.066,.013,9,28),d+.045,f+.012,p+.125,12092975,0,.34),h.at(new Ne(.042,.01,8,22),d+.138,f+.02,p-.01,12092975,0,Z/2);for(let m=0;m<8;m++){let g=m/8*et;h.at(new Vt(.0085,8,6),d+N(g)*.122,f-.135,p+O(g)*.122,15255672)}h.tube([[d-.04,f+.13,p],[d,f+.172,p],[d+.04,f+.13,p]],.0085,12092975,7)},.7),h.at(new Li(.062,26),d+.0465,f+.012,p+.128,2574942,0,.34)}),s==="Fern"&&(e(Je,h=>{let u=t.chin+.82*n-i[1];h.tube([[-.098,u,.01],[-.118,u+.07,-.018],[-.12,u+.14,-.06]],.0042,16182484,5);for(let d=0;d<9;d++){let f=d/8;h.at(new Vt(.017,8,6),-.112-.008*f,u+.045+f*.095,-.008-.052*f,d%3===2?2914932:13784378,.5,0,.2,.32,1.1,1)}}),e(Vs,h=>{let u=t.bones[Vs][1],d=1.2-u,f=.165;for(let x of[-1,1])h.metal(()=>{h.bar([x*.03,d+.028,f],[x*.034,d-.05,f+.022],.0205,2303535,14),h.at(new Ne(.021,.004,7,18),x*.034,d-.052,f+.0225,c,Z/2-.28)},.5),h.tube([[x*.03,d+.03,f],[x*.07,d+.13,.115],[x*.082,d+.205,.01],[x*.04,d+.23,-.08]],.0042,4861211,5);h.bar([-.02,d-.006,f+.01],[.02,d-.006,f+.01],.009,2303535,8);let p=.165,m=1.462-u,g=-.006;h.at(new Vt(.05,14,10),p,m+.05,g,9147304,.16,.2,0,.82,.86,1.45),h.at(new tn(.02,.03,.055,10),p+.006,m+.09,g+.046,5212792,.45),h.at(new Vt(.0245,12,9),p+.008,m+.122,g+.058,5925514),h.at(new ps(.0075,.024,7),p+.012,m+.12,g+.088,2761760,Z/2);for(let x of[-1,1])h.at(new Vt(.0042,8,6),p+.008+x*.021,m+.127,g+.065,15234602),h.bar([p+x*.014,m+.018,g+.004],[p+x*.014,m-.004,g+.012],.0035,13134426,4),h.at(new Vt(.03,10,8),p+x*.036,m+.054,g-.012,6976136,.12,.2,0,.3,.72,1.6);h.box(p-.012,m+.035,g-.1,.036,.01,.07,5923446,.2)})),s==="Braids"&&e(Je,h=>Ca(h,r,o,n,{w:.11,h:.07,r:.0022,c:9407122,top:2830140,box:.6})),s==="Evergreen"&&(e(Je,h=>Ca(h,r,o,n,{w:.106,h:.076,r:.0018,c:3354668})),e(an,h=>{let[u,d,f]=a;h.box(u+.014,d-.17,f+.03,.034,.24,.17,2105899,.05),h.box(u+.014,d-.165,f+.036,.026,.23,.166,15985881,.05),h.box(u+.0318,d-.11,f+.03,.001,.1,.09,12165738,.05)})),s==="Brim"&&e(Je,h=>{let u=new ms(.3,1,64,7),d=u.attributes.position,f=t.chin+.755*n-i[1];for(let m=0;m<d.count;m++){let g=d.getX(m),x=d.getY(m),_=Math.hypot(g,x);d.setXYZ(m,g*.68*n,(.21*Math.abs(g)**2.5-.08*x*x)*n,x*.84*n-.042*n-i[2])}u.computeVertexNormals(),h.at(u,0,f,0,7759450);let p=[];for(let m=0;m<=64;m++){let g=m/64*et,x=N(g),_=O(g);p.push([x*.68*n,f+(.21*Math.abs(x)**2.5-.08*_*_)*n,_*.84*n-.042*n-i[2]])}h.tube(p,.0042,6641484,6)}),s==="Curtains"&&e(an,h=>{h.cyl(0,.002,.05,.05,.084,.012,13620188,30),h.at(new Vt(.05,20,14),0,.022,.05,15328989,0,0,0,1,.62,1);for(let u=0;u<34;u++){let d=u/33,f=d*et*2.6,p=.045*(1-d);h.at(new Vt(.017-.008*d,10,8),N(f)*p,.038+d*.05,.05+O(f)*p,15526368)}},[[a[0],a[1],a[2]],1.42]),s==="Royal"&&e(Je,h=>Ca(h,r,o,n,{w:.108,h:.076,r:.0021,c:1908004})),s==="Locs"&&(e(Je,h=>Ca(h,r,o,n,{w:.118,h:.086,r:.003,c:1381402,box:.85})),e(Vs,h=>{let u=t.bones[Vs][1],d=.315,f=1.06-u,p=.05;h.at(new Vt(.121,28,20),d,f,p,13658412);for(let[m,g]of[[0,0],[0,Z/2],[Z/2,0]])h.at(new Ne(.1215,.0032,5,40),d,f,p,2759188,m+.3,g+.3)})),s==="Prince"&&e(Je,h=>Ca(h,r,o,n,{w:.112,h:.078,r:.002,c:2368044,box:.8}))}function Ca(s,t,e,n,{w:i=.112,h:r=.078,gap:o=.034,r:l=.0019,c:a=2368044,box:c=.75,top:h=a}={}){let u=e+.026*n,d=i*n,f=r*n,p=d+o*n;for(let m of[-1,1]){let g=([b,w])=>[m*p+m*b,t-.006*n+w,u-(m*p+m*b)**2*1.1],x=b=>Math.sign(b)*Math.abs(b)**(c>.7?.5:.62),_=Array.from({length:25},(b,w)=>{let y=w/24*et,S=N(y);return g([d*x(O(y))*(S<0?1+.1*S:1),f*x(S)])});s.tube(_,l,a,6),h!==a&&s.tube(_.slice(0,13),l*1.4,h,6),s.tube([g([d,f*.45]),[m*.322*n,t+.02*n,e-.13*n],[m*.345*n,t+.012*n,e-.42*n]],l*1.1,h,5)}s.tube([[-o*n,t+.012*n,u],[0,t+.022*n,u+.006*n],[o*n,t+.012*n,u]],l,a,5)}function L3(s){let t=[],e=[],n=[],i=[],r=[],o=oh(s),l=Bs(s,0)[2],a=wm(s),c=st(1,s.eye),h=(d,f)=>{let p=t.length/3;for(let m of d)t.push(...m.p),e.push(...m.q||m.p),n.push(...m.e),i.push(...m.n);for(let m=0;m+f<d.length;m++)(m+1)%f&&r.push(p+m,p+m+1,p+m+f+1,p+m,p+m+f+1,p+m+f)};for(let d of[-1,1]){let f=(x,_,b=0)=>{let w=x/(a.rx+b),y=_/(a.r+b),S=Math.sqrt(st(0,1-w*w-y*y))*(a.r+b);return[d*o+x,ss.y+_,a.z+S]},p=(x,_)=>{let b=[x/a.rx**2,_/a.r**2,Math.sqrt(st(0,1-(x/a.rx)**2-(_/a.r)**2))/a.r],w=Math.hypot(...b);return b.map(y=>y/w)},m=[];for(let x=0;x<=10;x++)for(let _=0;_<=16;_++){let b=(-.074+_/16*.148)*c,w=(-.04+x/10*.08)*c;m.push({p:f(b,w),n:p(b,w),e:[b,w,Bs(s,d*b/l)[1]-w,0]})}h(m,17);let g=[];for(let x=0;x<=6;x++)for(let _=0;_<=14;_++){let b=-1.04+_/14*2.08,[w,y]=Bs(s,ft(b,-1,1)),S=x/6,v=ft(b*l/(a.rx+.0036),-.99,.99),M=(a.r+.0036)*Math.sqrt(1-v*v),T=A=>{let E=Math.asin(ft(A/M,-1,1))+S*.86;return[d*(o+b*l),ss.y+M*N(E),a.z+M*O(E)]};g.push({p:T(y+.004),q:T(w-.002),n:[d*v*.5,N(S*.86),O(S*.86)],e:[0,0,S,1]})}h(g,15)}let u=new ce;return u.setAttribute("position",new Ht(t,3)),u.setAttribute("aShut",new Ht(e,3)),u.setAttribute("aE",new Ht(n,4)),u.setAttribute("normal",new Ht(i,3)),u.setIndex(r),u}function bf(s,t,{low:e=!1,big:n=!1}={}){let i=window.CAST[s],r=Sm(s),{g:o,far:l}=i.body,a=I3(t),c=new Hn,h=i.bones.map((B,q)=>{let Q=new Gr,pt=Ra[q]<0?[0,0,0]:i.bones[Ra[q]];return Q.position.set(B[0]-pt[0],B[1]-pt[1],B[2]-pt[2]),Q});h.forEach((B,q)=>Ra[q]>=0&&h[Ra[q]].add(B));let u=M3(t,{uFace:{value:Tm(r,r.skin,_f[s]?.color[0]??r.hair??1380623,e?384:n?1024:512)},uHead:{value:new gt(i.chin,i.hh)}}),d=new Uo(h),f=(B,q=o)=>{let Q=new No(q,B);return Q.frustumCulled=!1,c.add(Q),Q},p=f(u);p.add(h[wi]),c.updateMatrixWorld(!0),p.bind(d);let m=f(a.shadow,l);m.bind(d,p.bindMatrix),m.renderOrder=16,p.layers.enable(ye);let g=new Jt(C3,R3);g.scale.set(i.tall*.2,1,i.tall*.17),g.position.y=.016,g.renderOrder=15,c.add(g);let x=i.bones[Je],_=(B,q)=>{let Q=new Jt(B,q);return Q.scale.setScalar(i.hh),Q.position.set(-x[0],i.chin-x[1],-x[2]),Q.frustumCulled=!1,Q.layers.enable(ye),h[Je].add(Q),Q},b={uShut:{value:0},uGaze:{value:new gt},uBig:{value:.0318*r.eye*(r.irisBig??1)},uIris:{value:Ea(r.iris??4860954)},uLid:{value:Ea(r.skin).multiplyScalar(.82)}},w=_(L3(r),A3(t,b)),y=Nm(s,{low:e}),S={value:1},v=y&&_(y.g,T3(t,{uWide:S,uRoot:{value:Ea(y.color[0])},uTip:{value:Ea(y.color[1])},uShine:{value:y.shine},uSkin:{value:Ea(r.skin).multiplyScalar(.7)}})),M=[],T=U3(t);P3(s,i,(B,q,Q)=>{let pt=new De;q(pt);let lt=new Jt(pt.geo(),T);Q&&(lt.position.set(...Q[0]),lt.rotation.x=Q[1]),lt.frustumCulled=!1,lt.layers.enable(ye),M.push(lt),h[B].add(lt)});let E=h.map(B=>B.position.clone()),R={blink:2+Math.random()*3,look:0,nod:0,act:null,t0:0,dart:0,gx:0,gy:0},C=i.tall<1.6,I=rm(i,{Maroon:1.02,Bo:.96,Tavi:1.08,Royal:1.03,Locs:.97}[s]||1),D={w:0,run:0,p:0},U=-1;function z(B,q,{speed:Q=0,turning:pt=0,look:lt=0,up:H=0,air:tt=0}={}){let nt=h,Mt=N(B*1.7+i.tall*9),rt=N(B*.45+i.tall*5);nt.forEach((Wt,ot)=>{Wt.rotation.set(0,0,0),ot||Wt.position.copy(E[0])});for(let[Wt,ot]of[[sn,1],[Fe,-1]])nt[Wt].rotation.z=ot*-.04;for(let Wt of[an,Oe])nt[Wt].rotation.x=-.12;D=I(nt,q,Q,pt);let St=1-D.w;if(nt[wi].position.y-=St*.003*(1+Mt),nt[wi].position.x+=St*.012*rt,nt[wi].rotation.z+=St*.02*rt,nt[Um].rotation.z-=St*.02*rt,nt[Fm].rotation.z-=St*.02*rt,nt[Vs].rotation.x+=St*Mt*.012,nt[sn].rotation.x+=St*.03*Mt,nt[Fe].rotation.x+=St*.03*Mt,R.look+=(ft(lt,-1.05,1.05)-R.look)*ut(1,q*4),R.nod+=(ft(H,-.45,.45)-R.nod)*ut(1,q*4),nt[Je].rotation.x+=-R.nod+St*.015*N(B*.8+i.tall*3),nt[Je].rotation.y+=R.look*.72,nt[Vs].rotation.y+=R.look*.2*St,tt){for(let[Wt,ot,vt]of[[Um,S3,1],[Fm,w3,.55]])nt[Wt].rotation.x+=-.75*tt*vt,nt[ot].rotation.x+=1.15*tt*vt;nt[sn].rotation.z+=.5*tt,nt[Fe].rotation.z-=.5*tt,nt[sn].rotation.x-=.3*tt,nt[Fe].rotation.x-=.3*tt}D3(s,nt,B,St,R),(R.dart-=q)<0&&(R.dart=.7+Math.random()*2.2,R.gx=(Math.random()-.5)*.008,R.gy=(Math.random()-.5)*.004);let jt=b.uGaze.value,Et=ft((ft(lt,-1.05,1.05)-R.look*.92)*.03+R.look*.008,-.019,.019)+R.gx,Bt=ft((ft(H,-.45,.45)-R.nod)*.03,-.009,.009)+R.gy+.001;if(jt.x+=(Et-jt.x)*ut(1,q*18),jt.y+=(Bt-jt.y)*ut(1,q*18),R.blink-=q,R.blink<0){let Wt=-R.blink/.19;b.uShut.value=Wt<1?ut(1,N(Wt*Z)*1.25):0,Wt>=1&&(R.blink=1.8+Math.random()*3.8)}else b.uShut.value=0;return D}return{root:c,bones:h,pose:z,detail:B=>{m.visible=B<34,g.visible=B<26;let q=B<3?0:B<6?1:B<12?2:B<25?3:B<44?4:5;if(q!==U){U=q,p.geometry=q<2?o:l,w.visible=q<5;for(let Q of[v,w,...M])Q&&(q<2?Q.layers.enable(ye):Q.layers.disable(ye));q<3?p.layers.enable(ye):p.layers.disable(ye);for(let Q of M)Q.visible=q<4;v&&(v.visible=q<5,y.far?v.geometry=q<2?y.g:y.far:y.half&&(v.geometry.setDrawRange(0,q<2?1/0:y.half),S.value=q<2?1:1.34))}},act:B=>{R.act=B,R.t0=0},st:R,tall:i.tall,kid:C,step:B=>{R.t0+=B}}}function D3(s,t,e,n,i){let r=i.act?ut(1,i.t0*4)*n:0,o=N(e*8),l=N(e*1.3);if(s==="Marlo"&&(t[Fe].rotation.x-=.25*n,t[Oe].rotation.x-=.9*n,t[sn].rotation.z+=.06*n),s==="Tavi"&&(t[wi].position.y+=.012*n*st(0,N(e*5)),t[Fe].rotation.x-=.4*n,t[Oe].rotation.x-=1.25*n,t[sn].rotation.z+=.32*n,t[an].rotation.set(-.3*n,0,-1*n),t[Je].rotation.x+=.05*n*(1+l)),s==="Opal"&&(t[sn].rotation.x-=.42*n,t[an].rotation.x-=1.3*n,t[Je].rotation.x+=.08*n,t[Je].rotation.z-=.05*n,t[Fe].rotation.x-=.12*n),s==="Imani"&&(t[sn].rotation.x-=.3*n,t[an].rotation.x-=1*n,t[sn].rotation.z+=.08*n),s==="Bo"&&(t[sn].rotation.z+=.62*n,t[an].rotation.set(-.55*n,0,-1.05*n),t[wi].position.x+=.012*l*n),s==="Fern"&&(t[Je].rotation.z-=.05*n*(1+l)),s==="Braids"&&(t[sn].rotation.z+=.05*n,t[sn].rotation.x-=.1*n,t[an].rotation.x-=.35*n,t[Fe].rotation.x-=.1*n,t[Oe].rotation.x-=.35*n,t[Je].rotation.z+=.04*n),s==="Maroon"&&(t[sn].rotation.x+=.14*n,t[an].rotation.set(-.6*n,0,-.2*n),t[Fe].rotation.x+=.14*n,t[Oe].rotation.set(-.6*n,0,.2*n),t[wi].rotation.z+=.035*n),s==="Evergreen"&&(t[sn].rotation.x-=.36*n,t[an].rotation.x-=1.15*n,t[Je].rotation.x+=.05*n*(1+l)),s==="Layers"&&(t[sn].rotation.x+=.1*n,t[an].rotation.set(-.34*n,0,-.1*n),t[Fe].rotation.x-=.06*n,t[Oe].rotation.set(-.3*n,0,.08*n),t[wi].rotation.z-=.035*n),s==="Teal")for(let[a,c,h]of[[sn,an,1],[Fe,Oe,-1]])t[a].rotation.x-=.18*n,t[a].rotation.z+=h*.12*n,t[c].rotation.set(-2.05*n,0,h*-.42*n);if(s==="Snapback"&&(t[sn].rotation.x+=.12*n,t[an].rotation.set(-.62*n,0,-.24*n),t[Fe].rotation.x+=.12*n,t[Oe].rotation.set(-.62*n,0,.24*n),t[wi].rotation.z-=.03*n),s==="Collar"&&(t[Fe].rotation.x-=.12*n,t[Oe].rotation.set(-.5*n,0,.1*n)),s==="Halo"&&(t[wi].rotation.z+=.04*n,t[Je].rotation.z-=.05*n*(1+l*.5),t[an].rotation.x-=.2*n),s==="Brim"&&(t[wi].rotation.z+=.045*n,t[sn].rotation.z+=.1*n,t[an].rotation.set(-.5*n,0,-.3*n)),s==="Goldtie")for(let[a,c,h]of[[sn,an,1],[Fe,Oe,-1]])t[a].rotation.x-=.24*n,t[c].rotation.set(-.62*n,0,h*-.62*n);s==="Curtains"&&(t[sn].rotation.x-=.3*n,t[an].rotation.x-=1.12*n,t[Je].rotation.x-=.05*n*(1+l)),s==="Royal"&&(t[sn].rotation.x-=.05*n,t[an].rotation.x-=.25*n,t[Je].rotation.x+=.04*n),s==="Locs"&&(t[sn].rotation.z+=.56*n,t[an].rotation.set(-.6*n,0,-1*n),t[wi].position.x-=.01*n),s==="Skyward"&&(t[sn].rotation.z+=.06*n,t[Je].rotation.x-=.04*n),r&&(s==="Braids"&&(t[Fe].rotation.set(-.7*r,0,-.38*r),t[Oe].rotation.set(-1.9*r,0,(-.18+o*.22)*r)),s==="Maroon"&&(t[Fe].rotation.set(-.55*r,0,-.5*r),t[Oe].rotation.set(-2*r,0,(-.15+o*.14)*r)),s==="Evergreen"&&(t[Fe].rotation.set(-.6*r,0,-.4*r),t[Oe].rotation.set(-1.85*r,0,(-.18+o*.18)*r)),s==="Layers"&&(t[Fe].rotation.set(-.85*r,0,-.35*r),t[Oe].rotation.set(-1.7*r,0,(-.1+o*.2)*r)),s==="Teal"&&(t[Fe].rotation.set(-.55*r,0,-.42*r),t[Oe].rotation.set(-1.95*r,0,(-.16+o*.2)*r)),s==="Snapback"&&(t[Fe].rotation.set(-.55*r,0,-.45*r),t[Oe].rotation.set(-1.95*r,0,(-.16+o*.18)*r),t[Je].rotation.z+=.05*r),s==="Collar"&&(t[Fe].rotation.set(-.5*r,0,-.4*r),t[Oe].rotation.set(-1.8*r,0,(-.14+o*.16)*r)),s==="Halo"&&(t[sn].rotation.set(-.35*r,0,.95*r),t[an].rotation.set(-.5*r,0,(.3+o*.14)*r),t[Fe].rotation.set(-.35*r,0,-.95*r),t[Oe].rotation.set(-.5*r,0,(-.3-o*.14)*r)),s==="Brim"&&(t[Fe].rotation.set(-1.75*r,0,-.42*r),t[Oe].rotation.set((-1.55+l*.05)*r,0,.35*r),t[Je].rotation.x+=.1*r),s==="Goldtie"&&(t[Fe].rotation.set(-.6*r,0,-.3*r),t[Oe].rotation.set((-1.2+o*.07)*r,0,-.1*r)),s==="Curtains"&&(t[Fe].rotation.set(-.6*r,0,-.5*r),t[Oe].rotation.set(-1.9*r,0,(-.12+o*.2)*r),t[Je].rotation.x-=.1*r),s==="Royal"&&(t[Fe].rotation.set(-1*r,0,-.1*r),t[Oe].rotation.set((-1.95+l*.04)*r,0,.3*r)),s==="Locs"&&(t[Fe].rotation.set(-.6*r,0,-.45*r),t[Oe].rotation.set(-1.9*r,0,(-.18+o*.18)*r)),s==="Skyward"&&(t[Fe].rotation.set(-.6*r,0,-.42*r),t[Oe].rotation.set(-1.9*r,0,(-.16+o*.2)*r)),s==="Marlo"&&(t[sn].rotation.set(-.9*r,0,.25*r),t[an].rotation.set((-.8+o*.05)*r,0,-.1*r)),s==="Tavi"&&(t[Fe].rotation.set(-1.2*r,0,-.15*r),t[Oe].rotation.set((-.9+o*.07)*r,0,0)),s==="Opal"&&(t[Fe].rotation.set(-.7*r,0,-.25*r),t[Oe].rotation.set((-1.4+o*.04)*r,0,.2*r)),s==="Imani"&&(t[Fe].rotation.set(-.75*r,0,-.35*r),t[Oe].rotation.set((-1.35+o*.09)*r,0,-.2*r)),s==="Bo"&&(t[Fe].rotation.set(-2.3*r,0,-.45*r),t[Oe].rotation.set(-.3*r,0,(-.1+o*.16)*r)),s==="Fern"&&(t[sn].rotation.set(-.5*r,0,.12*r),t[an].rotation.set((-1.5+o*.05)*r,0,-.1*r)),s==="Prince"&&(t[Fe].rotation.set(-.55*r,0,-.42*r),t[Oe].rotation.set(-1.95*r,0,(-.2+o*.26)*r)))}var N3=null,U3=s=>N3??=new ue({side:Be,uniforms:{...s.u},vertexShader:"attribute vec4 aCol;varying vec3 vC,vN,vW;void main(){vC=pow(aCol.rgb,vec3(2.2));vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vC,vN,vW;${ln}${ch}void main(){vec3 n=normalize(vN),e=normalize(cameraPosition-vW);if(dot(n,e)<0.)n=-n;vec3 amb,key,l;around(vW,n,e,amb,key,l);vec3 h=normalize(l+e);float d=clamp((dot(n,l)+.14)/1.14,0.,1.),s=max(dot(n,h),0.);vec3 c=vC*(amb+key*d)+key*(pow(s,50.)*.32+pow(s,12.)*.04)+env(reflect(-e,n),.4)*.05;gl_FragColor=vec4(c,1.);${Ln}}`});function F3(s){let t=new Wr;return s.forEach(([e,n],i)=>i?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t}var hh=(s,t,e=.05)=>{let n=new Ko(F3(s),{depth:t,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:2});return n.translate(0,0,-t/2),n};function Sf(){let s=mn(512,256,(t,e,n)=>{let i=t.createLinearGradient(0,0,0,n);i.addColorStop(0,"#8790a6"),i.addColorStop(.45,"#4a5268"),i.addColorStop(1,"#141824"),t.fillStyle=i,t.fillRect(0,0,e,n),t.filter="blur(7px)";for(let[r,o,l,a,c]of[[70,40,46,130,"#fff"],[296,46,56,150,"#f4f7ff"],[366,92,36,80,"#7c869c"],[424,70,34,130,"#98a4bf"],[300,10,150,26,"#fff"],[210,96,16,90,"#aab8dd"]])t.fillStyle=c,t.fillRect(r,o,l,a)});return s.mapping=ar,s}function wf(s,t=!0){let e=new Hn,n=new Xr({color:10133675,metalness:1,roughness:.3,envMap:s,envMapIntensity:1.5}),i=new Xr({color:4935771,metalness:1,roughness:.44,envMap:s,envMapIntensity:1.25}),r=(l,a,c,h,u=0,d=0)=>{let f=new Jt(l,a);return f.position.set(c,h,u),f.rotation.z=d,e.add(f),f};{let a=[.62,-1.02],c=-5.15,h=.36,u=.2,d=[],f=[],p=(_,b,w)=>{d.push(..._,...b,...w)};for(let _ of[1,-1])for(let b of[1,-1]){let w=[0,-.42,u*_],y=[h*b,-.42,.06*_],S=[a[0]*b,a[1],.045*_],v=[0,c,.03*_],M=[0,a[1],u*1.12*_],T=(A,E,R)=>b*_>0?p(A,R,E):p(A,E,R);T(w,M,y),T(y,M,S),T(M,v,S)}let m=new ce;m.setAttribute("position",new Ht(d,3)),m.computeVertexNormals();let g=n.clone();g.side=Be,g.roughness=.2,g.flatShading=!0,r(m,g,0,0);let x=new tn(.035,.012,3.7,6);r(x,i,0,-3,.19),r(x.clone(),i,0,-3,-.19)}for(let l of[1,-1])r(hh([[0,0],[.3*l,.04],[.74*l,-.46],[.6*l,-.62],[.26*l,-.3]],.2,.035),n,.12*l,-.36);r(new tn(.15,.2,.34,12),i,0,-.2);let o=l=>{for(let a of[-.23,0,.23])r(new Vt(.135,14,10),n,a,l,.05)};o(.08),r(hh([[-.36,-.36],[.36,-.36],[.36,.36],[-.36,.36]],.3,.06),n,0,.62),r(hh([[-.2,-.2],[.2,-.2],[.2,.2],[-.2,.2]],.4,.02),i,0,.62);for(let l of[1,-1])for(let[a,c]of[[0,.2],[1,0],[2,-.2]]){let h=new Wn([pe(.34*l,.62+c*.9,0),pe(.86*l,.62+c*.85,0),pe(1.32*l,.62+c*1.25,0),pe((1.8+(a===1?.14:0))*l,.62+c*2.7,0)]);r(new sr(h,18,.088,8),n,0,0);let u=h.getPoint(1),d=h.getTangent(1),f=r(new ps(.105,.34,8),n,u.x+d.x*.13,u.y+d.y*.13);f.rotation.z=Math.atan2(d.y,d.x)-Z/2}for(let l of[1,-1])r(new tn(.09,.09,.62,8),i,1*l,.62,.02);o(1.16),r(new tn(.17,.17,.34,12),i,0,1.42),r(hh([[-.33,-.33],[.33,-.33],[.33,.33],[-.33,.33]],.26,.05),n,0,1.9,0);for(let l=0;l<4;l++){let a=l*Z/2,c=N(a)*.42,h=1.9+O(a)*.42;r(new Vt(.115,10,8),n,c,h);for(let u of[-.55,.55])r(new Vt(.075,8,6),n,c+N(a+u)*.13,h+O(a+u)*.13)}r(new Vt(.12,12,8),i,0,1.9,.17),r(new Ne(.15,.042,8,20),n,0,2.5).rotation.y=Z/2;{let l=new Wn([pe(0,2.6,.1),pe(0,2.95,.24),pe(0,3.22,.1),pe(0,3.22,-.1),pe(0,2.95,-.24),pe(0,2.6,-.1)],!0),a=new sr(l,40,.12,8,!0);a.scale(1.65,1,1),r(a,n,0,0)}if(t){let l=new Wn([pe(-3.6,9.4,-1.2),pe(-2.9,6.6,-.6),pe(-1.35,4.1,-.12),pe(0,3.1,0),pe(1.35,4.1,-.12),pe(2.9,6.6,-.6),pe(3.6,9.4,-1.2)]),a=150,c=l.computeFrenetFrames(a);for(let h of[0,Z]){let u=[];for(let d=0;d<=a;d++){let f=d*.62+h,p=l.getPointAt(d/a);u.push(p.addScaledVector(c.normals[d],O(f)*.085).addScaledVector(c.binormals[d],N(f)*.085))}r(new sr(new Wn(u),a*3,.075,6),n,0,0)}}return e}function Gm(s,{still:t=!1,shot:e=!1}={}){let n=new jr({antialias:!0,alpha:!0,preserveDrawingBuffer:e}),i=new _i,r=new wn(24,1,.1,100),o=Sf(),l=wf(o);n.setPixelRatio(Math.min(devicePixelRatio,2)),n.toneMapping=sa,n.toneMappingExposure=1.15,l.position.y=.35;let a=new Hn;a.add(l),i.add(a);let c=new Ds(16777215,3);c.position.set(-4,6,8);let h=new Ds(11124735,2.4);h.position.set(6,2,-5),i.add(c,h),r.position.set(0,.5,28),r.lookAt(0,.25,0);let u=-.42,d=t?0:.35,f=null,p,m=performance.now(),g=()=>{let b=s.clientWidth,w=s.clientHeight;n.setSize(b,w,!1),r.aspect=b/w,r.updateProjectionMatrix()},x=b=>{let w=Math.min(.05,(b-m)/1e3);if(m=b,!s.isConnected){n.dispose(),n.forceContextLoss();return}f||(u+=d*w),a.rotation.set(.04,u,0),n.render(i,r),p=requestAnimationFrame(x)};s.replaceChildren(n.domElement);let _=n.domElement;return _.style.cssText="width:100%;height:100%;cursor:grab",_.setAttribute("role","img"),_.tabIndex=0,_.setAttribute("aria-label","The silver dagger pendant in 3D. Drag, or use the left and right arrow keys, to turn it."),_.addEventListener("pointerdown",b=>{f=[b.clientX,u],_.setPointerCapture(b.pointerId)}),_.addEventListener("pointermove",b=>{f&&(u=f[1]+(b.clientX-f[0])*.011)}),_.addEventListener("pointerup",()=>{f=null,d=0}),_.addEventListener("pointercancel",()=>f=null),_.addEventListener("keydown",b=>{(b.key==="ArrowLeft"||b.key==="ArrowRight")&&(d=0,u+=b.key==="ArrowLeft"?-.2:.2,b.preventDefault())}),new ResizeObserver(g).observe(s),g(),e&&(u=-.38),x(performance.now()),_}var Mf=["table","arrive"],uo=1.62,O3=2.42,Tf={w:"f",arrowup:"f",s:"b",arrowdown:"b",a:"l",d:"r",arrowleft:"tl",arrowright:"tr",shift:"shift",c:"down"},uh=class{constructor(t){Object.assign(this,{c:t,keys:new Set,hold:0,stick:[0,0],push:0,vx:0,vz:0,spin:0,hop:0,vy:0,bob:0,route:null,pad:null,fall:0,cx:0,cy:0,cz:0,tilt:0})}halt(){this.vx=this.vz=this.push=this.spin=0,this.route=null}release(){this.keys.clear(),this.hold=0,this.stick=[0,0],this.halt()}wish(t){let e=this.keys,n=(e.has("f")?1:0)-(e.has("b")?1:0)+this.hold-this.stick[1],i=(e.has("r")?1:0)-(e.has("l")?1:0)+this.stick[0],r=(e.has("tr")?1:0)-(e.has("tl")?1:0),o=e.has("shift"),l=navigator.getGamepads?.()?.[0];if(l){let c=u=>xt(u)<.16?0:(xt(u)-.16)/.84*Math.sign(u);n-=c(l.axes[1]||0),i+=c(l.axes[0]||0),r+=c(l.axes[2]||0)*1.25,this.c.pitch=ft(this.c.pitch-c(l.axes[3]||0)*t*1.4,-1.15,1.3),o||=l.buttons[7]?.pressed||l.buttons[10]?.pressed;let h=[0,2,3,9,1].map(u=>l.buttons[u]?.pressed);this.pad&&h.forEach((u,d)=>{u&&!this.pad[d]&&[()=>this.use(),()=>this.jump(),()=>this.c.focus(),()=>this.c.on.menu?.(),()=>this.c.flight.toggle()][d]()}),this.pad=h}let a=mt(n,i);return a>1&&(n/=a,i/=a),{f:n,s:i,t:r,run:o}}jump(){let t=this.c;if(t.mode==="seat"){t.stand();return}if(t.mode==="walk"){if(this.hop>.001){this.vy<0&&this.hop<.3?this.wait=.2:t.flight.go(6);return}this.vy=t.me?.name==="Tavi"?7.6:4.7,t.on.sound?.("jump")}}use(){let t=this.c,e=t.at(t.w/2,t.h/2)||t.at(t.w*.36,t.h*.48)||t.at(t.w*.64,t.h*.48);e&&t.open(e)}step(t){let e=this.c,{f:n,s:i,t:r,run:o}=this.wish(t),l=xt(n)+xt(i)>.02;this.spin+=(r*2.05-this.spin)*ut(1,t*(r?9:14));let a=this.push*(1-En(-t*4.4));if(this.push-=a,xt(this.spin)>.002&&(["walk","seat","wings","hoops"].includes(e.mode)?e.yaw+=this.spin*t*(e.mode==="hoops"?.4:1):e.look&&(e.look[0]+=this.spin*t*.9)),e.mode==="wings")return e.flight.step(t,{f:ft(n+this.push*.22,-1,1),s:i,run:o});if(e.mode==="tour"){this.push=0;let v=e.base,M=e.reduce?0:(e.t-e.t0)*.16,T=v.y>30?4:.55;e.x=v.x+O(v.yaw)*N(M)*T,e.z=v.z+N(v.yaw)*N(M)*T,e.y=v.y+(1-O(M*.7))*.12*T,e.yaw=v.yaw-N(M)*.045+e.look[0],e.pitch=ft(v.pitch+e.look[1],-1.1,1.2);return}if(e.mode==="hoops")return this.push=0,e.hoops.step(t);if(e.mode==="follow")return this.follow(t);if(e.mode==="seat"){if(xt(n)>.1||xt(i)>.1||xt(this.push)>.3){let v=e.nearest();this.push=0,e.toLine(v)}return}if(e.mode==="tree"){e.u=ft(e.u+(n*t*3.4*(o?1.8:1)+a)/(Oi(e.u).r*O3),0,ii.length+.3),Object.assign(e,e.onStair()),e.u>=ii.length+.28&&!e.top&&(e.top=!0,e.on.top?.()),e.u<ii.length&&(e.top=!1);let v=ft(e.u|0,0,ii.length-1);v!==e.landing&&(e.landing=v,e.on.landing?.(ii[v])),this.tread(xt(n*3.4*(o?1.8:1)),t,"wood");return}if(e.mode==="deck"){e.a=Te(e.a+(n*t*3.4+a+i*t*3)/14),Object.assign(e,e.onDeck());return}if(e.mode==="sky"){e.spin+=i*t*.5+a*.05+(e.reduce?0:t*.012),Object.assign(e,e.orbit(e.spin));return}if(e.mode!=="walk")return;let c=N(e.yaw),h=-O(e.yaw),u=0,d=0,f=o?5.7:3.05;l?(this.route=null,u=(c*n-h*i)*f,d=(h*n+c*i)*f):this.route&&([u,d]=this.steer(f*.96));let p=1-En(-t*(l||this.route?8.5:11));this.vx+=(u-this.vx)*p,this.vz+=(d-this.vz)*p,!l&&!this.route&&mt(this.vx,this.vz)<.02&&(this.vx=this.vz=0);let m=this.vx*t+c*a,g=this.vz*t+h*a,x=mt(m,g),_=x/st(t,1e-4);if((this.vy||this.hop>0)&&(this.vy-=t*(this.vy>0?13:17),this.hop=st(0,this.hop+this.vy*t),this.hop===0&&this.vy<0&&(this.fall=ut(1,-this.vy/7),this.vy=0,e.on.sound?.("land"),this.wait>0&&(this.wait=0,this.jump()))),this.wait=st(0,(this.wait||0)-t),e.perch!=null){let v=e.flight.floor(e.x,e.z),M=e.perch-v;if(e.perch=e.street(e.x,e.z)?null:v,M>.55&&(e.y-=M,this.hop+=M,this.hop>5.5)){e.flight.go(1.2);return}}this.fall*=En(-t*8);let b=e.x>0&&e.z>0?e.upstairs(e.x,e.z):null,w=b&&(e.aloft||!b.deck&&b.ds<-11.6);e.aloft=!!w;let y=w?b.y:e.perch??0;if(!e.with&&xt(e.y-uo-y)>.002&&(e.y+=(uo+y-e.y)*ut(1,t*(w||e.y>uo+.05?11:3))),x>1e-5){e.with&&mt(e.x-e.with.x,e.z-e.with.z)>4.4&&(e.bye(),e.on.left?.()),this.slide(m,g),e.where();let v=Te(e.yaw-xe(e.line)),M=e.aloft?e.side<0?-3.6:3.6:0,T=e.side-M;if(e.s>5.5&&xt(i)<.05&&!this.route&&xt(T)<(M?2.2:2.4)&&(xt(v)<.6&&!M||xt(v)>Z-.6)){let A=T*ut(1,t*(M?3.4:1.1)*ut(1,_/3)),[E,R]=wt(e.line,0,-A);e.free(e.x+E,e.z+R)&&(e.x+=E,e.z+=R)}e.line==="school"&&e.s>102.4&&xt(v)<1.2&&(this.halt(),e.on.jump?.("#tree"))}this.speed=(this.speed||0)+(_-(this.speed||0))*ut(1,t*10),e.me||this.tread(this.hop>0?0:this.speed,t,e.line==="quiet"&&e.s>e.E.quiet||e.line==="school"&&e.s>e.E.school+6?"grass":"stone");let S=ft((this.vx*-h+this.vz*c)*-.004,-.012,.012);this.tilt+=(S-this.tilt)*ut(1,t*5),this.body(t,u,d)}tread(t,e,n){if(t<.25){this.sway=(this.sway||0)*En(-e*7);return}this.sway=(this.sway||0)+(1-(this.sway||0))*ut(1,e*6);let i=.62+.17*t,r=this.bob;this.bob+=t*e/i*Z,ge(this.bob/Z)!==ge(r/Z)&&this.c.on.sound?.("step",n,ut(1,.4+t*.13))}slide(t,e){let n=this.c,i=n.x,r=n.z,o=mt(t,e),l=st(1,Math.ceil(o/.16)),a=(c,h,u,d)=>n.free(c,h)&&!n.squad?.blocks(c,h,u,d);for(let c=0;c<l;c++){let h=t/l,u=e/l,d=!1;for(let f of[0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4]){let p=O(f),m=N(f),g=(h*p-u*m)*p,x=(h*m+u*p)*p;if(a(n.x+g,n.z+x,n.x,n.z)){n.x+=g,n.z+=x,d=!0;break}}if(!d){n.free(n.x,n.z)||(n.x+=h,n.z+=u);break}}this.route&&mt(n.x-i,n.z-r)<o*.12&&(this.stuck=(this.stuck||0)+1)>24?this.route=null:mt(n.x-i,n.z-r)>o*.4&&(this.stuck=0)}clear(t,e,n,i){let r=mt(n-t,i-e),o=Math.ceil(r/.35);for(let l=1;l<=o;l++)if(!this.c.free(J(t,n,l/o),J(e,i,l/o)))return!1;return!0}goTo(t,e){let n=this.c;if(!n.free(t,e)){let r=null;for(let o=.4;o<2.6&&!r;o+=.4)for(let l=0;l<12;l++){let a=l/12*et,c=t+N(a)*o,h=e+O(a)*o;if(n.free(c,h)){r=[c,h];break}}if(!r)return!1;[t,e]=r}if(n.mode==="seat"&&n.stand(),n.mode!=="walk")return!1;let i=[[t,e]];if(!this.clear(n.x,n.z,t,e)){let r=(g,x)=>{let _=te(g,-x),b="school",w=9;for(let y of Object.keys(Cn)){let S=xt(Te(_-xe(y)));S<w&&(w=S,b=y)}return b},l=r(n.x,n.z),a=r(t,e),c=mt(n.x,n.z),h=mt(t,e),u=c>9?xe(l):te(n.x,-n.z),d=h>9?xe(a):te(t,-e),f=Te(d-u),p=st(1,Math.ceil(xt(f)/.35)),m=[];if(c>9){let g=c*O(Te(te(n.x,-n.z)-xe(l)));g>10&&m.push(wt(l,g,0))}if(c>9&&l===a&&h>9)m.push(wt(a,h,0));else{for(let g=0;g<=p;g++)m.push([N(u+f*g/p)*7.3,-O(u+f*g/p)*7.3]);h>9&&m.push(wt(a,h-.5,0))}i=[...m,[t,e]]}return this.route=i,this.stuck=0,n.on.mark?.(t,e),this.mark(t,e),!0}steer(t){let e=this.c;for(;this.route.length>1&&(mt(this.route[0][0]-e.x,this.route[0][1]-e.z)<.7||this.clear(e.x,e.z,...this.route[1]));)this.route.shift();let[n,i]=this.route[0],r=n-e.x,o=i-e.z,l=mt(r,o);if(l<.14||this.route.length===1&&l<.3&&mt(this.vx,this.vz)<.4)return this.route=null,[0,0];let a=this.route.length===1?ut(t,l*3.2+.25):t,c=te(r,-o);return!this.eyes&&l>.8&&(e.yaw+=Te(c-e.yaw)*ut(1,1/60*2.6)),[r/l*a,o/l*a]}mark(t,e){if(!this.ring){let n=new ms(.2,.27,40);n.rotateX(-Z/2),this.ring=new Jt(n,new Un({color:new Xt(3,2,.8),transparent:!0,depthWrite:!1,blending:Mn})),this.ring.renderOrder=36,this.c.scene.add(this.ring)}this.ring.position.set(t,.04,e),this.pulse=0}follow(t){let e=this.c,n=e.chase,i=ut(1,t*2.6);if(!n){e.mode="walk";return}let r=n.x-N(n.yaw)*2.7,o=n.z-O(n.yaw)*2.7,l=xt(e.x)<3.1&&xt(e.z)<2.1,a=e.x,c=e.z;e.x+=(r-e.x)*i,e.z+=(o-e.z)*i,e.y+=((l?2.35:uo)-e.y)*ut(1,t*3),e.yaw+=Te(te(n.x-e.x,-(n.z-e.z))-e.yaw)*ut(1,t*4),e.pitch+=(te(n.head-.25-e.y,st(1.4,mt(n.x-e.x,n.z-e.z)))-e.pitch)*ut(1,t*3);let h=mt(e.x-a,e.z-c)/st(t,1e-4);this.tread(h,t,"stone"),e.where(),this.vx=(e.x-a)/st(t,1e-4),this.vz=(e.z-c)/st(t,1e-4),this.body(t,this.vx,this.vz)}body(t,e=0,n=0){let i=this.c,r=i.me;if(!r)return;let o=mt(this.vx,this.vz),l=o>.25?Z-te(this.vx,-this.vz):r.yaw,a=Te(l-r.yaw),c=ft(a*9,-9,9);r.yaw+=c*t;let h=i.mode==="wings",u=h?1:ft(this.hop*2.4),d=r.pose(i.t,t,{speed:u>.1?0:o,turning:o<.3?0:c,look:o<.3?ft(Te(Z-i.yaw-r.yaw),-1,1):0,up:o<.3?i.pitch*.6:0,air:u});r.step(t),r.root.position.set(i.x,st(0,i.y-uo)+this.hop,i.z),r.root.rotation.set(h?ft(o/17)*.95:0,r.yaw,h?-i.flight.roll:0,"YXZ"),r.detail(3);let f=ge((d.phase||0)/Z);f!==this.foot&&d.w>.5&&!u&&i.on.sound?.("step","stone",ut(1,.35+o*.12)),this.foot=f}view(t){let e=this.c,n=e.mode==="wings",i=n||e.mode==="walk"||e.mode==="follow",r=e.choices.sway&&!e.reduce&&i?n?0:this.sway||0:0;if(this.ring){this.pulse=(this.pulse||0)+.03;let o=this.route?1+.12*N(this.pulse*4):st(0,1-this.pulse);this.ring.visible=o>.01&&!!(this.route||this.pulse<1),this.ring.scale.setScalar(this.route?o:1+this.pulse),this.ring.material.opacity=this.route?.9:st(0,1-this.pulse)}if(e.me&&(e.me.root.visible=i&&!e.with),e.me&&i&&!e.with){let o=n?4.6:3.05,l=n?0:.42,a=N(e.yaw)*O(e.pitch),c=N(e.pitch),h=-O(e.yaw)*O(e.pitch),u=O(e.yaw),d=N(e.yaw),f=ut(1.72,e.me.tall*.98)+this.hop*.82+st(0,e.y-uo),p=_=>[e.x-a*_+u*l,f-c*_+.16,e.z-h*_+d*l];for(;o>.7;){let[_,,b]=p(o);if(n||e.perch!=null||e.aloft||e.free(_,b)||mt(_,b)>14&&this.near(_,b))break;o-=.18}this.d=this.d?J(this.d,o,o<this.d?.4:.07):o;let[m,g,x]=p(this.d);t.position.set(m,st(.32,g),x),t.rotation.set(e.pitch-.05,-e.yaw,n?e.flight.roll*.6:0)}else t.position.set(e.x+O(e.yaw)*N(this.bob)*.016*r,e.y+this.hop-this.fall*.12-xt(N(this.bob))*.034*r+.017*r,e.z+N(e.yaw)*N(this.bob)*.016*r),t.rotation.set(e.pitch+N(this.bob*2)*.0016*r,-e.yaw,n?e.flight.roll:this.tilt+N(this.bob)*.0022*r);e.flight?.dress(t,e.dt||.016),e.hoops?.dress(t),t.updateMatrixWorld()}near(t,e){let n=this.c;for(let[i,r,o]of n.city.walls)if((t-i)**2+(e-r)**2<(o+.2)**2)return!1;return xt(n.side)<4.9}input(){let t=this.c,e=t.canvas,n=null,i=0,r=new Map,o=()=>{let[a,c]=[...r.values()];return mt(a[0]-c[0],a[1]-c[1])};e.addEventListener("pointerdown",a=>{e.focus({preventScroll:!0}),r.set(a.pointerId,[a.clientX,a.clientY]),e.setPointerCapture(a.pointerId),t.tween&&Mf.includes(t.told)&&t.skip(),n={x:a.clientX,y:a.clientY,far:0,at:performance.now()},t.mode==="hoops"&&t.hoops.down(),r.size===2&&(i=o())}),e.addEventListener("pointermove",a=>{if(!r.has(a.pointerId)){if(a.pointerType==="mouse"&&!t.tween&&performance.now()-(this.peek||0)>60){this.peek=performance.now();let d=e.getBoundingClientRect();e.style.cursor=t.at(a.clientX-d.left,a.clientY-d.top)?"pointer":"grab"}return}if(r.set(a.pointerId,[a.clientX,a.clientY]),r.size===2){let d=o();t.camera?this.zoom(-(d-i)*.08):this.push+=(d-i)*.02,i=d,n=null;return}if(!n)return;let c=a.clientX-n.x,h=a.clientY-n.y;if(n.x=a.clientX,n.y=a.clientY,n.far+=xt(c)+xt(h),t.tween)return;let u=t.cam.fov*Z/180/t.h*1.25*t.choices.look*(a.pointerType==="touch"?1.25:1);if(t.mode==="sky"){t.spin-=c*.004;return}this.eyes=performance.now(),["tree","deck","ride","tour"].includes(t.mode)?(t.look[0]-=c*u,t.look[1]=ft(t.look[1]+h*u,-1.2,1.3)):(t.yaw-=c*u,t.pitch=ft(t.pitch+h*u,-1.15,1.3))});let l=a=>{if(r.delete(a.pointerId),t.mode==="hoops"){t.hoops.up(),n=null;return}if(n&&n.far<9&&performance.now()-n.at<600&&!t.tween&&!t.camera){let c=e.getBoundingClientRect(),h=a.clientX-c.left,u=a.clientY-c.top,d=t.mode==="wings"?null:t.at(h,u);if(t.mode==="wings")t.flight.pick(t.ray(h,u));else if(d&&d.d<(d.who?22:d.it.round?60:34))t.open(d);else if(t.perch!=null){let f=t.ray(h,u);t.flight.go(5),t.flight.pick(f)}else if(t.mode==="walk"||t.mode==="seat"){let f=t.ray(h,u),p=-f.origin.y/f.direction.y;f.direction.y<-.02&&p<46&&(this.eyes=0,this.goTo(f.origin.x+f.direction.x*p,f.origin.z+f.direction.z*p))}}n=null};e.addEventListener("pointerup",l),e.addEventListener("pointercancel",a=>{r.delete(a.pointerId),t.hoops&&(t.hoops.power=null),n=null}),e.addEventListener("wheel",a=>{if(a.preventDefault(),t.tween){Mf.includes(t.told)&&t.skip();return}let c=ft(a.deltaY*(a.deltaMode?18:1),-160,160);if(t.camera)return this.zoom(c*.03);this.route=null,this.push=ft(this.push+c*.0105,-7,7)},{passive:!1}),e.addEventListener("keydown",a=>{if(a.ctrlKey||a.metaKey||a.altKey)return;let c=a.key.toLowerCase();if(t.tween&&Mf.includes(t.told)&&t.skip(),Tf[c]){this.keys.add(Tf[c]),a.preventDefault();return}a.repeat||(c===" "?(a.preventDefault(),t.mode==="wings"?this.keys.add("up"):t.mode==="hoops"?t.hoops.down():this.jump()):c==="f"?t.flight.toggle():c==="q"?t.on.where?.():/^[1-8]$/.test(c)?t.on.jump?.("#yorknew/"+Object.keys(pr)[c-1]):c==="t"?t.on.jump?.("#tree"):c==="v"?t.on.jump?.("#yorknew/sky"):c==="r"?t.on.jump?.("#yorknew/table"):c==="g"?t.focus():c==="p"?t.on.camera?.():c==="m"||c==="o"?t.on.menu?.():(c==="enter"||c==="e")&&this.use())}),e.addEventListener("keyup",a=>{a.key===" "&&t.mode==="hoops"&&t.hoops.up();let c=a.key===" "?"up":Tf[a.key.toLowerCase()];c&&this.keys.delete(c)}),e.addEventListener("blur",()=>this.keys.clear()),addEventListener("blur",()=>this.release())}zoom(t){let e=this.c;e.zoom=ft((e.zoom||0)-t,-14,44),e.cam.fov=e.fov-e.zoom,e.cam.updateProjectionMatrix()}};var Ia=1.62,Hs=560,Af=300,Ef=540;function Vm(s,t,e,n=390){let i=e?1024:1536,r=new Zi(-Hs,Hs,Hs,-Hs,0,400),o=new _i;r.position.set(0,n,0),r.up.set(0,0,-1),r.lookAt(0,0,0),r.updateMatrixWorld();let l=new ue({side:Be,vertexShader:`varying float vY;void main(){vec4 p=vec4(position,1.);
 #ifdef USE_INSTANCING
 p=instanceMatrix*p;
 #endif
 p=modelMatrix*p;vY=p.y;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:"varying float vY;void main(){float v=clamp(vY/256.,0.,.9999)*65535.,h=floor(v/256.);gl_FragColor=vec4(h/255.,floor(v-h*256.)/255.,0.,1.);}"});for(let p of t){let m=p.isInstancedMesh?new In(p.geometry,l,p.count):new Jt(p.geometry,l);p.isInstancedMesh&&(m.instanceMatrix=p.instanceMatrix),m.matrixAutoUpdate=!1,p.updateMatrixWorld(),m.matrix.copy(p.matrixWorld),m.frustumCulled=!1,o.add(m)}let a=new un(i,i),c=new Uint8Array(i*i*4),h=s.getClearColor(new Xt),u=s.getClearAlpha();s.setRenderTarget(a),s.setClearColor(0,1),s.clear(),s.render(o,r),s.readRenderTargetPixels(a,0,0,i,i,c),s.setRenderTarget(null),s.setClearColor(h,u);let d=new Uint16Array(i*i);for(let p=0;p<d.length;p++)d[p]=c[p*4]*256+c[p*4+1];for(let p of o.children)p.isInstancedMesh&&(p.instanceMatrix=new Qe(new Float32Array(16),16));a.dispose(),l.dispose();let f=(p,m)=>{let g=ge((p+Hs)/(2*Hs)*i),x=ge((Hs-m)/(2*Hs)*i);return g<0||x<0||g>=i||x>=i?0:d[g+x*i]/65535*256};return{at:f,over(p,m,g=.7){return st(f(p,m),f(p+g,m),f(p-g,m),f(p,m+g),f(p,m-g))}}}function z3(s){let t=new Hn,e=[1,-1].map(n=>{let i=new De;i.soft=!1;let r=a=>{let c=.18+a*.27;return[n*(.16+2.05*O(c)*(1-a*.05)),.2*N(a*.9)-.02*a,.35+1.5*N(c)*(.55+a*.1)-.55]},o=[n*.12,0,0];for(let a=0;a<5;a++){let c=r(a),h=r(a+1),u=a%2?16182484:15326396;i.tri(o,c,h,[0,0],[1,0],[1,1],u),i.tri(o,h,c,[0,0],[1,1],[1,0],a%2?15260086:14272412)}for(let a=0;a<=5;a++)i.bar(o,r(a),.012,8016432,4);i.lit(3,()=>{for(let a=0;a<=5;a+=1)i.at(new Vt(.026,8,6),...r(a),16765066)},0);let l=new Jt(i.geo(),s);return l.layers.enable(ye),l.frustumCulled=!1,t.add(l),l});return t.visible=!1,t.set=(n,i,r)=>{for(let[o,l]of[1,-1].entries())e[o].rotation.set(0,l*(1-n)*1.35,l*(-.12+i*.55+.05*N(r*1.7))*n,"YXZ"),e[o].scale.setScalar(.35+.65*n)},t}var fh=class{constructor(t){this.c=t,this.v=[0,0,0],this.roll=0,this.open=0,this.beat=0,this.lift=0,this.safe=0,this.wings=z3(t.small),t.scene.add(this.wings)}get on(){return this.c.mode==="wings"}speed(){return mt(...this.v)}floor(t,e){return this.c.street(t,e,!0)?0:this.c.relief.at(t,e)}toggle(){this.on?this.drop():this.go()}go(t=8.5){let e=this.c;if(this.on||!e.ready)return!1;e.tween=null,(e.with||e.chase)&&e.bye(),e.mode==="seat"&&e.stand(),(e.mode==="tree"||e.mode==="deck")&&(e.y+=.4);let n=e.walker;return this.v=[n.vx||0,t,n.vz||0],e.y+=n.hop,n.halt(),n.hop=n.vy=0,n.keys.delete("up"),e.off(),e.perch=null,e.mode="wings",this.safe=.5,this.beat=1,e.on.sound?.("wings"),e.tell("wings"),e.on.flew?.(),!0}pick(t){let e=t.origin,n=t.direction;for(let i=2;i<320;i+=.9){let r=e.x+n.x*i,o=e.z+n.z*i;if(e.y+n.y*i<=this.floor(r,o)+.15)return this.aim=[r,o],this.c.walker.mark(r,o),this.c.walker.ring.position.y=this.floor(r,o)+.06,!0}return!1}drop(){this.falling=!0}land(t){let e=this.c,n=e.walker;e.mode="walk",this.falling=!1,e.perch=e.street(e.x,e.z)?null:t,this.aim=null,e.y=t+Ia,n.vx=this.v[0]*.35,n.vz=this.v[2]*.35,n.hop=n.vy=0,n.fall=ut(1,xt(this.v[1])/9),e.pitch*=.6,e.on.sound?.("land"),e.where(),e.perch>1&&e.on.roof?.()}step(t,{f:e,s:n,run:i}){let r=this.c,o=this.v,l=r.walker,a=l.keys,c=(a.has("up")?1:0)-(a.has("down")?1:0)+this.lift,h=this.floor(r.x,r.z),u=r.y-Ia-h,d=J(.42,1,Re(1,26,u)),f=(i?40:17)*d,p=O(r.pitch),m=N(r.yaw)*p,g=N(r.pitch),x=-O(r.yaw)*p,_=O(r.yaw),b=N(r.yaw),w=xt(e)+xt(n)+xt(c)>.03;w&&(this.falling=!1,this.aim=null);let y=m*e*f+_*n*f*.75,S=(this.falling?-9:0)+g*e*f+c*(i?15:8.5),v=1-En(-t*(w||this.falling||this.aim?2.7:1.25)),M=x*e*f+b*n*f*.75;if(this.aim){let[U,z]=this.aim,Y=U-r.x,B=z-r.z,q=mt(Y,B)||1,Q=ut(20,q*1.7);y=Y/q*Q,M=B/q*Q,q<1.6&&(this.falling=!0)}o[0]+=(y-o[0])*v,o[1]+=(S-o[1])*v,o[2]+=(M-o[2])*v;let T=mt(r.x,r.z);if(T>Ef-60){let U=Re(Ef-60,Ef,T)*34*t;o[0]-=r.x/T*U,o[2]-=r.z/T*U}r.y>Af-30&&(o[1]-=Re(Af-30,Af,r.y)*30*t),this.safe=st(0,this.safe-t);let A=st(1,Math.ceil(mt(o[0],o[2])*t/.45)),E=!1;for(let U=0;U<A;U++){let z=t/A,Y=r.x+o[0]*z,B=r.z+o[2]*z,q=r.y-Ia+.35,Q=(pt,lt)=>(r.street(pt,lt,!0)?0:r.relief.over(pt,lt))<=q;if(Q(Y,B))r.x=Y,r.z=B;else if(Q(Y,r.z))r.x=Y,o[2]*=.9,E=!0;else if(Q(r.x,B))r.z=B,o[0]*=.9,E=!0;else{E=!0;break}}E&&!this.falling&&(o[1]+=(st(o[1],12)-o[1])*ut(1,t*6)),r.y+=o[1]*t;let R=this.floor(r.x,r.z),C=R+Ia;if(r.y<=C+.02){if(r.y=C+.02,!this.safe&&(this.falling||c<0||mt(o[0],o[2])<8.5)&&o[1]<=.3){this.land(R);return}o[1]<0&&(o[1]=0)}let I=o[0]*_+o[2]*b,D=Te(r.yaw-(this.yaw0??r.yaw))/st(t,.001);this.yaw0=r.yaw,this.roll+=(ft(-I*.012-D*.07,-.5,.5)*(r.choices.sway&&!r.reduce?1:0)-this.roll)*ut(1,t*3.4),this.beat+=((c>0||o[1]>4?.5+.5*N(r.t*9):0)-this.beat)*ut(1,t*8),c>0&&(this.flap=(this.flap||0)-t)<0&&(this.flap=.72,r.on.sound?.("wings")),l.vx=o[0],l.vz=o[2],l.body(t),r.where()}dress(t,e){let n=this.c,i=this.wings;this.open+=((this.on?1:0)-this.open)*ut(1,e*(this.on?5:8)),i.visible=this.open>.02&&(this.on||!!n.me),i.visible&&(i.set(this.open,this.beat,n.t),n.me?(i.position.set(n.x,n.y-Ia+n.me.tall*.74,n.z),i.rotation.set(-.5*ft(this.speed()/17)*this.open,n.me.yaw,0,"YXZ"),i.position.x-=N(n.me.yaw)*.13,i.position.z-=O(n.me.yaw)*.13,i.scale.setScalar(1)):(i.position.copy(t.position),i.quaternion.copy(t.quaternion),i.translateZ(-1.05),i.translateY(-.62-.4*(1-this.open)),i.scale.setScalar(.82)))}},Hm=["Prince wears number 11. That\u2019s why there are eleven of these.","Prince\u2019s volleyball team won the CIF Southern Section Division 9 title in 2024\u201325.","Prince helped put together fifty donation bags for Long Beach Memorial Hospital.","Prince has spent over 150 hours on the phone with hospice caregivers and families.","The STEM Research Club at Prince\u2019s school has forty members.","Prince made All-Coastal League First Team in two sports in the same year.","One passage in Philippians made Prince cry. It\u2019s on the faith page.","Prince has been a Gardena Youth Commissioner since 2025.","The silver necklace came from Amazon.","Prince was a national finalist for the Neuroscience Research Prize in 2026.","Prince is Nigerian."];function Wm(s,t,e,n){let i=(c,h)=>{let u=[0,0,0];for(let d=0;d<60;d++){let[f,p]=Ve(c+(d%10-4.5)*.022,h+(ge(d/10)-2.5)*3.4),m=e.at(f,p);m>u[1]&&e.over(f,p,1.6)-m<.4&&(u=[f,m,p])}return[u[0],u[1]+1.9,u[2]]},r=[...[.39,1.96,3.53,5.1].map((c,h)=>i(c,26+h%2*5)),[en[0],104,en[1]+9.5],[en[0],156.6,en[1]],[nn[0]+3,nn[1]&&e.over(nn[0]+3,nn[1],6)+4,nn[1]],i(1.92,134),i(4.4,104),[96,9,262],[-150,64,-60]],o=new De;o.soft=!1,o.lit(7,()=>{for(let c=0;c<11;c++){let h=c/11*et,u=[N(h)*.62,O(h)*.62,0],d=[N(h-.2)*.24,O(h-.2)*.24,0],f=[N(h+.2)*.24,O(h+.2)*.24,0];for(let p of[.13,-.13]){let m=[0,0,p];o.tri(m,p>0?f:d,u,[0,0],[1,0],[.5,1],16766042),o.tri(m,u,p>0?d:f,[0,0],[1,0],[.5,1],16758062)}}},0);let l=o.geo(),a=r.map(([c,h,u],d)=>{let f=new Jt(l,s.small);return f.position.set(c,h,u),s.scene.add(f),{i:d,m:f,x:c,y:h,z:u,got:n.has(d),fade:n.has(d)?0:1}});for(let c of a)c.m.visible=!c.got;return{list:a,step(c,h,u,d){for(let f of a){if(f.got){f.fade>0&&(f.fade=st(0,f.fade-h*1.6),f.m.scale.setScalar(1+3*(1-f.fade)),f.m.visible=f.fade>0,f.m.rotation.y+=h*14);continue}f.m.rotation.y=c*1.1+f.i,f.m.position.y=f.y+.18*N(c*1.6+f.i),u&&mt(u.x-f.x,u.y-f.y,u.z-f.z)<3.1&&(f.got=!0,d(f.i))}}}}function qm(s,t){Ze(911);let e=s.solid=new De,n=a=>{let c=null;for(let h=20;h<36;h+=.8)for(let u=-.3;u<=.3;u+=.03){let[d,f]=Ve(a+u,h),p=t.at(d,f);if(p<8)continue;let m=0;t:for(m=.8;m<6;m+=.8)for(let g=0;g<12;g++)if(Math.abs(t.at(d+N(g*et/12)*m,f+O(g*et/12)*m)-p)>.28)break t;(!c||m>c.w)&&(c={x:d,y:p,z:f,w:m})}return c},i=(a,c,h=9,u=.5)=>{let d=[];for(let f=0;f<=h;f++){let p=f/h,m=[J(a[0],c[0],p),J(a[1],c[1],p)-u*4*p*(1-p),J(a[2],c[2],p)];d.push(m),f&&f<h&&s.bulbs.push({x:m[0],y:m[1]-.06,z:m[2],size:.62,on:1})}e.tube(d,.012,1841698,3)},r=(a,c,h,u,d=-1)=>{for(let f=0;f<4;f++)e.box(...a(c,h-.18+f*.13,.43),1.7,.045,.105,8015664,u);for(let f=0;f<2;f++)e.box(...a(c,h+d*(.3+f*.03),.62+f*.17),1.7,.11,.04,8015664,u);for(let f of[-.7,.7])e.box(...a(c+f,h,0),.07,.43,.44,2764872,u)},o=[(a,c,h)=>{let u=ut(1,h/4);e.box(...a(0,0,0),7.4*u,.05,6.4*u,2381480,c);for(let[m,g,x,_]of[[0,-3.1,7.2,.07],[0,3.1,7.2,.07],[-3.6,0,.07,6.2],[3.6,0,.07,6.2],[-1.1,1.7,.07,2.8],[1.1,1.7,.07,2.8],[0,.3,2.2,.07]])e.box(...a(m*u,g*u,.05),x*u,.012,_*u,16054012,c);e.metal(()=>{e.bar(a(0,3.5*u,0),a(0,3.5*u,3),.07,2764872,8),e.bar(a(0,3.5*u,3),a(0,2.9*u,3.1),.05,2764872,6)},.5),e.box(...a(0,2.85*u,2.8),1.5,.95,.05,16054012,c);let[d,f,p]=a(0,2.55*u,2.95);e.metal(()=>e.at(new Ne(.23,.018,8,24),d,f,p,16734750,Z/2),.4),e.at(new Vt(.125,16,12),...a(1.6*u,-.8*u,.18),13658412);for(let m of[-1,1]){let g=a(m*3.4*u,3.3*u,0);e.metal(()=>e.bar(g,[g[0],g[1]+3.6,g[2]],.04,2764872,6),.4),i([g[0],g[1]+3.6,g[2]],(x=>[x[0],x[1]+3.1,x[2]])(a(m*3.4*u,-3.2*u,0)))}},(a,c)=>{for(let h of[-1,1])e.bar(a(h*2,2.6,0),a(h*2,2.6,3),.05,5913124,6);e.box(...a(0,2.6,.75),3.9,2.2,.05,16052194,c),e.lit(1.5,()=>e.box(...a(0,2.56,.85),3.6,1.98,.03,13624063,c),0),e.lit(1.7,()=>{for(let[h,u,d]of[[-1,.5,16751194],[-.2,.9,5933823],[.7,.65,16766042]])e.box(...a(h,2.53,.9),.5,u,.02,d,c)},0);for(let h=0;h<5;h++){let u=-1.6+h*.8,d=ee([13780282,3116938,15246634,5715340]);e.box(...a(u,-.4,.36),.52,.05,.5,d,c),e.box(...a(u,-.68,.4),.52,.55,.05,d,c);for(let[f,p]of[[-.22,-.2],[.22,-.2],[-.22,-.6],[.22,-.6]])e.bar(a(u+f,p,0),a(u+f,p,.38),.014,10134712,4)}e.box(...a(0,-1.7,0),.5,.8,.5,7031344,c),e.box(...a(0,-1.7,.8),.36,.2,.5,2764872,c),e.lit(8,()=>e.box(...a(0,-1.43,.86),.1,.08,.04,16054527,c),0),s.halos.push([...a(0,2.3,1.8),4.5,10469631])},(a,c)=>{e.cyl(...a(0,0,0),1.7,1.6,.16,8147510,26);for(let h=0;h<3;h++){let u=h/3*et;e.bar(a(N(u)*.5,O(u)*.5,.16),a(0,0,1.3),.035,5913124,5)}e.metal(()=>{e.bar(a(0,-.7,1),a(0,1.1,2.1),.13,14265679,14),e.bar(a(0,1,2.04),a(0,1.35,2.25),.17,15782026,14)},.75),e.box(...a(1.3,.5,.16),.7,.74,.5,5913124,c),e.box(...a(1.3,.5,.9),.62,.02,.44,1778514,c+.1);for(let h=0;h<14;h++)e.lit(3,()=>e.box(...a(1.05+k(.5),.34+k(.32),.925),.02,.006,.02,16769674),0);r(a,-.2,-1.9,c),ys(s,...a(-1.5,1,1.3),.24,10471679)},(a,c)=>{for(let[h,u,d,f]of[[-1.8,0,.8,3.2],[1.8,0,.8,3.2],[0,1.9,2.4,.8]]){e.box(...a(h,u,0),d,.5,f,8014380,c),e.box(...a(h,u,.44),d*.92,.08,f*.96,2759700,c);for(let p=0;p<5;p++){let m=a(h+k(-d*.3,d*.3),u+k(-f*.42,f*.42),.5);Si(s,m[0],m[1],m[2],k(.8,1.2))}}e.as(Ui,0,0,0,()=>{for(let h=0;h<16;h++)e.at(new _n(k(.14,.3),0),...a(-1.8+k(-.3,.3),k(-1.4,1.4),.7+k(.3)),ee([3959354,5078080,5933636]))});for(let[h,u]of[[-2.3,1.9],[2.3,1.9],[-2.3,-1.9],[2.3,-1.9]])e.bar(a(h,u,0),a(h,u,2.5),.035,5913124,5);i(a(-2.3,1.9,2.5),a(2.3,-1.9,2.5)),i(a(2.3,1.9,2.5),a(-2.3,-1.9,2.5)),e.cyl(...a(0,-.3,0),.42,.42,.44,9067060,18),e.metal(()=>e.cyl(...a(.8,-1.2,0),.14,.12,.26,9414816,14),.5)},(a,c)=>{e.box(...a(0,0,0),3.4,.03,2.6,10500682,c),e.box(...a(0,0,.03),3.1,.012,2.3,14726234,c),e.box(...a(0,0,.04),2.9,.012,2.1,10500682,c),e.cyl(...a(0,0,.05),.62,.62,.06,8147510,24),e.cyl(...a(0,0,0),.1,.1,.36,5913124,8),e.cyl(...a(0,0,.36),.62,.62,.05,9396800,24),e.at(new Vt(.12,16,12),...a(0,0,.52),3116938),e.bar(a(.1,0,.52),a(.22,0,.6),.018,3116938,6);for(let h=0;h<4;h++){let u=h/4*et+.4;e.cyl(...a(N(u)*.38,O(u)*.38,.41),.045,.055,.07,16052194,12),e.cyl(...a(N(u)*1.15,O(u)*.95,.03),.34,.3,.16,ee([2381480,15246634,5715340,3116938]),18)}ys(s,...a(-1.4,1,1.2),.3,16752704),ys(s,...a(1.4,1,1.2),.3,16742986);for(let h of[-1,1])e.bar(a(h*1.4,1,0),a(h*1.4,1,1.9),.03,5913124,5)},(a,c)=>{for(let h=0;h<5;h++)for(let u=0;u<4;u++)e.lit(1.1+(h+u)%3*.5,()=>e.box(...a(-2+h,-1.9+u,.02),.94,.05,.94,[16734874,5951743,16762954,10124031][(h*2+u)%4],c),0);e.box(...a(0,2.3,0),2.4,.95,.7,1841704,c);for(let h of[-1,1]){e.cyl(...a(h*.62,2.25,.95),.27,.27,.04,789522,26),e.cyl(...a(h*.62,2.25,.99),.09,.09,.008,h>0?14827120:16761920,16);for(let u=0;u<3;u++){e.box(...a(h*1.95,2.4,u*.72),.8,.68,.66,1446943,c),e.cyl(...a(h*1.95,2.4,u*.72+.1),.01,.01,.01,0,6);let[d,f,p]=a(h*1.95,2.05,u*.72+.34);e.metal(()=>e.at(new Ne(.22,.03,8,22),d,f,p,9081e3,0,c),.5)}}e.box(...a(0,2.3,.95),.42,.03,.4,3816012,c),s.halos.push([...a(0,0,.6),5,16738992])},(a,c)=>{for(let h of[-2.2,2.2])e.bar(a(h,0,0),a(h,0,2),.05,8022618,6),e.bar(a(h,-.9,1.95),a(h,.9,1.95),.035,8022618,5);for(let h of[-.8,0,.8]){let u=[];for(let d=0;d<=8;d++){let f=d/8;u.push(a(J(-2.2,2.2,f),h,1.94-.5*f*(1-f)))}e.tube(u,.008,14211296,3);for(let d=0;d<5;d++){let f=-1.7+d*.85+k(-.1,.1),p=k(.4,.7),m=k(.5,1),g=ee([16052710,2381480,13780282,15246634,3116938,14049144]);e.box(...a(f,h,1.82-m),p,m,.02,g,c,1.04)}}e.cyl(...a(1.5,-1.5,0),.32,.26,.34,14268810,16),e.box(...a(1.5,-1.5,.3),.4,.12,.36,16052710,c+.4)},(a,c)=>{e.box(...a(0,.8,.5),2.6,1.5,1.2,9414840,c),e.box(...a(0,.8,2),3,.14,1.6,12603452,c);for(let h of[-1.1,1.1])for(let u of[.4,1.2])e.box(...a(h,u,0),.1,.5,.1,5913124,c);for(let h=0;h<5;h++)for(let u=0;u<2;u++)e.box(...a(-1+h*.5,.19,.72+u*.62),.3,.34,.03,1841698,c),e.box(...a(-1+h*.5,.08,.66+u*.62),.36,.04,.24,16052194,c);for(let h=0;h<9;h++){let u=a(k(-2,2),k(-1.8,-.2),.09);e.at(new Vt(.075,10,8),...u,ee([9147304,14212068,6976136]),.1,k(et),0,.85,.82,1.5)}r(a,0,-2.3,c)}],l=[];for(let a=0;a<8;a++){let c=s.corners[a],h=c&&n(c.am);if(!h||h.w<1.7)continue;let u=-c.am+Z,d=N(u),f=O(u);o[(a*3+1)%8]((p,m,g=0)=>[h.x+p*f+m*d,h.y+g,h.z-p*d+m*f],u,h.w),l.push([h.x,h.y,h.z,(a*3+1)%8])}{let a=null;for(let c=40;c<150;c+=3)for(let h=0;h<et;h+=.05){let[u,d]=Ve(h,c),f=t.at(u,d);if(f<14||f>60)continue;let p=0;t:for(p=1;p<12;p+=1)for(let m=0;m<12;m++)if(Math.abs(t.at(u+N(m*et/12)*p,d+O(m*et/12)*p)-f)>.3)break t;(!a||p>a.w)&&(a={x:u,y:f,z:d,w:p,a:h})}if(a&&a.w>3){let c=a.w*.82,h=N(a.a),u=O(a.a),d=(p,m)=>[a.x+p*u+m*h,a.y+.06,a.z+p*h-m*u];e.lit(1.2,()=>{for(let p of[-1,1])e.box(...d(p*c*.36,0),c*.24,.05,c*1.3,16762954,-a.a),e.box(...d(p*c*.36-c*.2,c*.5),c*.2,.05,c*.22,16762954,-a.a)},0);let f=[];for(let p=0;p<=40;p++)f.push([a.x+N(p/40*et)*c,a.y+.1,a.z+O(p/40*et)*c]);e.lit(1.6,()=>e.tube(f,.09,16742970,5),0),l.push([a.x,a.y,a.z,"eleven"])}}return{b:e,spots:l}}var Xm=9.8,Ws=.12,Cf=.23,Ym=.018,Pa=57*Z/180,Zm=60,k3=1.62,Rf=.16,$m=[[0,4.3],[-34,4.5],[34,4.5],[-62,4.7],[62,4.7],[-18,5.7],[18,5.7],[-48,6],[48,6],[-72,6.4],[72,6.4]].map(([s,t])=>[s*Z/180,t]),dh=class{constructor(t){this.c=t;let e=t.E.court;this.hoop=[0,3.05,e+13.3],this.back=e+13.6,this.spot=this.score=this.made=this.shots=this.streak=0,this.time=Zm,this.power=null,this.over=!1,this.kick=0,this.hide=0;let n=new De;n.soft=!1,n.as(11,90,0,0,()=>n.at(new Vt(Ws,28,20),0,0,0,13658412));for(let[a,c]of[[0,0],[0,Z/2],[Z/2,0]])n.at(new Ne(Ws+6e-4,.003,5,44),0,0,0,2759188,a,c);let i=n.geo(),r=()=>{let a=new Jt(i,t.small);return a.visible=!1,a.frustumCulled=!1,t.scene.add(a),a};this.pool=Array.from({length:7},()=>({m:r(),p:[0,0,0],v:[0,0,0],on:!1,age:0})),this.hand=r();let o=new De;o.soft=!1;let l=(a,c,h)=>[N(a)*c,h,O(a)*c];for(let a=0;a<14;a++){let c=a/14*et;o.bar(l(c,.23,-.01),l(c+.22,.17,-.23),.006,16054012,3),o.bar(l(c+.22,.17,-.23),l(c,.13,-.45),.006,16054012,3),o.bar(l(c+.22,.17,-.23),l(c+.449,.13,-.45),.006,16054012,3)}this.net=new Jt(o.geo(),t.small),this.net.position.set(...this.hoop),t.scene.add(this.net)}stand(t){let[e,n]=$m[t%$m.length],[i,,r]=this.hoop,o=i+N(e)*n,l=r-O(e)*n;return{x:o,y:k3,z:l,yaw:te(i-o,-(r-l)),pitch:.2}}enter(){let t=this.c;for(let i of this.pool)i.counts=!1;Object.assign(this,{spot:0,score:0,made:0,shots:0,streak:0,time:Zm,power:null,over:!1,live:!1,move:null,hide:0});let[e,n]=t.path(this.stand(0));t.go(e,t.mode==="none"?0:n,()=>{t.mode="hoops",this.say()})}leave(){this.power=null,this.live=!1,this.over=!0,this.hand.visible=!1}say(t){this.c.on.hoops?.({time:this.time,score:this.score,made:this.made,shots:this.shots,streak:this.streak,power:this.power,sweet:this.power!==null&&xt(this.power-.5)*2<Rf,over:this.over&&!this.flying(),live:this.live,what:t})}flying(){return this.pool.some(t=>t.on&&t.counts&&!t.done)}down(){this.over||this.move||this.hide>0||this.c.tween||this.power!==null||(this.phase=0,this.power=0,this.say())}up(){if(this.power===null)return;let t=this.power;this.power=null,this.shoot(t)}hold(){let t=this.c,e=N(t.yaw),n=-O(t.yaw);return[t.x+e*.5-n*.12,t.y+.32,t.z+n*.5+e*.12]}shoot(t){let e=this.c,n=this.hold(),[i,r,o]=this.hoop,l=i-n[0],a=o-n[2],c=mt(l,a)+.035,h=r-n[1],u=te(l,-a),d=Te(e.yaw-te(i-e.x,-(o-e.z))),f=(t-.5)*2,p=xt(f)<Rf,m=bn(Xm*c*c/(2*O(Pa)**2*(c*Math.tan(Pa)-h)))*(1+(p?f*.022:Math.sign(f)*(.0045+(xt(f)-Rf)*.12))),g=u+(xt(d)<.04?d*.18:d*.85),x=this.pool.reduce((_,b)=>_.on&&(!b.on||b.age>_.age)?b:_);Object.assign(x,{p:[...n],v:[N(g)*O(Pa)*m,N(Pa)*m,-O(g)*O(Pa)*m],on:!0,age:0,in:!1,done:!1,clean:!0,falls:0,counts:!this.over,worth:this.streak>=3?2:1}),x.m.visible=!0,this.live=!0,this.shots++,this.hide=.42,e.on.sound?.("snapball"),this.say()}make(t){t.in=t.done=!0,this.kick=1;let e=this.c;if(e.on.sound?.("swish",t.clean),!!t.counts){if(this.made++,this.streak++,this.score+=t.worth,e.squad?.cheer(this.hoop[0],this.hoop[2],26),!this.over){this.spot++;let n={x:e.x,z:e.z,yaw:e.yaw,pitch:e.pitch};this.move={a:n,b:this.stand(this.spot),t:e.reduce?1:-.35}}this.say(t.clean?"Swish":this.streak===3?"You\u2019re hot. Everything counts double.":"Good")}}miss(t){if(t.done=!0,!t.counts)return;let e=this.streak;this.streak=0,this.say(e>=3?"Cooled off":"")}finish(){this.over=!0,this.power=null,this.c.on.sound?.("buzzer"),this.say("Time")}step(t){let e=this.c;if(this.power!==null){this.phase+=t/(.95-.026*ut(10,this.streak));let n=this.phase%2;this.power=n<1?n:2-n}if(this.hide=st(0,this.hide-t),this.live&&!this.over&&(this.time=st(0,this.time-t),this.time||this.finish()),this.move){let n=this.move;if(n.t+=t/.45,n.t>0){let i=Ye(ft(n.t));e.x=J(n.a.x,n.b.x,i),e.z=J(n.a.z,n.b.z,i),e.yaw=n.a.yaw+Te(n.b.yaw-n.a.yaw)*i,e.pitch=J(n.a.pitch,n.b.pitch,i),n.t>=1&&(this.move=null)}}e.pitch=ft(e.pitch,-.3,.7),this.say()}balls(t){this.kick*=En(-t*4.2);let e=this.kick,n=N(this.c.t*24)*e;this.net.scale.set(1-.2*e,1+.24*e*O(this.c.t*19),1-.2*e),this.net.rotation.z=n*.12;let[i,r,o]=this.hoop,l=(a,c)=>this.c.on.sound?.(a,ft(c/6,.08,1));for(let a of this.pool){if(!a.on)continue;a.age+=t;let c=t0(t/.004),h=t/c,{p:u,v:d}=a,f=(p,m,g,x,_,b)=>{let w=d[0]*p+d[1]*m+d[2]*g;if(u[0]+=p*_,u[1]+=m*_,u[2]+=g*_,w<0)for(let[y,S]of[p,m,g].entries())d[y]-=(1+b)*w*S;return-w};for(let p=0;p<c;p++){let m=u[1];d[1]-=Xm*h;for(let I=0;I<3;I++)u[I]+=d[I]*h;let g=u[0]-i,x=u[2]-o,_=mt(g,x)||1e-6,b=g-g/_*Cf,w=u[1]-r,y=x-x/_*Cf,S=mt(b,w,y)||1e-6;if(S<Ws+Ym&&!a.in){a.clean=!1;let I=f(b/S,w/S,y/S,S,Ws+Ym-S,.52);I>.5&&l("rim",I)}let v=ft(u[0],i-.93,i+.93),M=ft(u[1],2.9,4),T=ft(u[2],this.back-.025,this.back+.025),A=u[0]-v,E=u[1]-M,R=u[2]-T,C=mt(A,E,R)||1e-6;if(C<Ws){a.clean=!1;let I=f(A/C,E/C,R/C,C,Ws-C,.58);I>.5&&l("board",I)}if(!a.in&&m>r&&u[1]<=r&&_<Cf-.015&&d[1]<0&&this.make(a),a.in&&u[1]<r&&u[1]>r-.46){let I=En(-h*9);d[0]*=I,d[2]*=I,u[0]+=(i-u[0])*h*5,u[2]+=(o-u[2])*h*5,d[1]=st(d[1],-4.4)}u[1]<Ws+.03&&(u[1]=Ws+.03,d[1]<0&&(d[1]<-.7&&l("bounce",-d[1]),d[1]*=-.7,d[0]*=.82,d[2]*=.82,a.falls++))}!a.done&&u[1]<2.3&&d[1]<0&&this.miss(a),a.m.position.set(...u),a.m.rotation.x-=mt(d[0],d[2])*t*3.4,a.m.rotation.z+=d[0]*t*2,(a.age>5.5||a.falls>6)&&(a.on=!1,a.m.visible=!1)}}dress(t){let e=this.c.mode==="hoops"&&!this.over&&this.hide<=0;if(this.hand.visible=e,!e)return;let n=this.power??0,i=this.hand;i.position.copy(t.position),i.quaternion.copy(t.quaternion),i.translateZ(-.62+.05*n),i.translateY(-.3-.07*n),i.translateX(.13),i.rotateX(-n*.7)}};var fo={x:0,y:1.5,z:1.78,yaw:0,pitch:-.13},ph=1.62,BT=en[1],B3=(s,t)=>pe(N(s)*O(t),N(t),-O(s)*O(t)),mh={story:21.3,dawn:6.45,day:10.6,sunset:18.55,dusk:19.55,night:23.2},G3={clear:{},rain:{rain:1},storm:{rain:1,mist:.35},snow:{snow:1},mist:{mist:1}},If={summer:[0,0,0],spring:[1,0,0],autumn:[0,1,0],winter:[0,0,1]},ki=s=>new Promise(t=>setTimeout(t,s)),Pf=class{constructor(t,e,{reduce:n,low:i,disk:r,on:o,choices:l={},found:a=[]}){this.found=new Set(a),this.perch=null,Object.assign(this,{canvas:t,tagBox:e,reduce:n,low:i,disk:r,on:o,x:0,y:60,z:200,yaw:0,pitch:0,mode:"none",t:0,anim:[],tags:[],running:!1,paused:!1,dawn:0,tick:0}),this.choices={time:"story",weather:"clear",season:"summer",festival:!1,crowd:1,labels:!0,sway:!0,look:1,fov:0,quality:"auto",as:"",...l};let c=this.r=new jr({canvas:t,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!o.shot,alpha:!1});c.autoClear=!1,c.setClearColor(0,1),c.info.autoReset=!1,this.ratio=this.best=ut(devicePixelRatio||1,1.5),c.setPixelRatio(1),this.scene=new _i,this.scene.matrixWorldAutoUpdate=!0,this.cam=new wn(62,1,.06,2600),this.cam.rotation.order="YXZ",this.light=new Xc(c,{low:i}),this.hourNow=mh[this.choices.time]??this.clock(),this.air={rain:0,snow:0,mist:0,cloud:.35,...this.target()},this.air.wet=0,this.season={value:pe(...If[this.choices.season])},this.walker=new uh(this),this.input(),new ResizeObserver(()=>this.size()).observe(t.parentElement)}async load(t=()=>{}){let{scene:e,light:n,low:i,disk:r}=this,o=["shop","food","theatre","records","blocks","hotel"],l=Object.fromEntries(await Promise.all(o.map(async T=>[T,await xs(`images/${T}.webp`,r&&window.PAINT?.[T],i)])));t(.12),await Promise.race([Promise.all(["800 40px Manrope","600 40px Newsreader",'500 40px "IBM Plex Mono"'].map(T=>document.fonts?.load(T).catch(()=>{}))),ki(1500)]),n.cells=i0(l.hotel),this.skin=n.skin(),this.glass=n.skin("TOWERS"),this.small=n.skin("LITE");let a=h0();await ki(0),t(.2),this.hemi=new Qo(9416946,3811876,1.5),this.moon=new Ds(10468607,.85),this.moon.position.set(-40,70,30),e.add(this.hemi,this.moon);let c=new De,h=new De,u=this.lines=G0(),d=this.E=Object.fromEntries(Object.entries(u).map(([T,A])=>[T,A.end+V0[T]])),f=Object.fromEntries(o.slice(0,5).map(T=>[T,new De])),p={},m=this.city={solid:c,hollow:new De,signs:h,sheets:f,scene:e,low:i,E:d,lights:n.lights,halos:[],bulbs:[],trees:[],saplings:[],steam:[],flies:[],beams:[],anim:this.anim,tags:this.tags,skin:this.skin,small:this.small,sized:[],corners:[],noses:[],houses:[],walls:[],hourNow:this.hourNow,sound:T=>this.on.sound?.(T)};m.block=(T,A,E)=>m.walls.push([T,A,E]),m.sheet=(T,A)=>(p[T]={map:A,b:new De},p[T].b);let g=H0(u,c,m.bulbs),{screen:x,face:_}=Y0(m);e.add(x),this.face=_,await ki(0),t(.3),b0(m,d),await ki(0),t(.42),$0(d,m),m.names(pr),this.names=m.names,await ki(0),t(.52);let b=[];Q0(m,b),em(m),await ki(0),t(.6),M0(m,d),A0(m,d,b,i),await ki(0),t(.68),this.train=E0(m,d),R0(m,d),I0(m,n,i);let w=T0(m,n,d,i);for(let T of w.meshes)e.add(T);C0(m,n,i),this.ships=P0(m,n),this.cabin=vm(),this.rail=ym(),e.add(this.cabin,this.rail),await ki(0),t(.78),mm(m,n,{disk:r,low:i}),gm(m,n),this.plinth=m.plinth,this.windows=m.windows;for(let T of m.saplings)df(m,b,...T);for(let[T,A,E,R]of m.trees)df(m,b,T,A,E,R*.9);this.masses=[...w.meshes];let y=(T,A,E,R,C,I)=>{if(T.size)for(let D of T.pieces(E,R,C)){let U=new Jt(D,A);I||(U.layers.enable(ye),U.layers.enable(_a)),U.matrixAutoUpdate=!1,e.add(U),this.masses&&T!==h&&T!==m.hollow&&this.masses.push(U)}},S=T=>T===2||T===3;y(c,this.skin,8,70,T=>!S(T)),y(c,this.glass,8,70,S),c.done(),y(m.hollow,this.skin,1,0,null,!0),m.hollow.done(),y(h,n.skin("SIGNS",a),4,70);for(let T of o.slice(0,5))y(f[T],n.skin("FRONTS",l[T]),8,1);for(let{map:T,b:A}of Object.values(p))y(A,n.skin("GLAZE",T),1);for(let T of[h,...Object.values(f),...Object.values(p).map(A=>A.b)])T.done();await ki(0),this.relief=Vm(this.r,this.masses,i),this.masses=null;{let{b:T,spots:A}=qm(m,this.relief);this.roofs=A,y(T,this.skin,8,0,null,!0),T.done()}this.flight=new fh(this),this.hoops=new dh(this),this.sparks=Wm(m,n,this.relief,this.found),t(.86);let v=J0();j0(e,n,this.season,b,v),e.add(n.sky()),this.floor=l0(n,d),e.add(this.floor),n.paintStreet();let M=[...new Set([...U0.get("the-dunk")||[],...zn.filter(T=>T.p.includes("court")).sort((T,A)=>(A.b||0)-(T.b||0))])].slice(0,11).map((T,A,E)=>{let R=.17+A*.172,C=T.w/T.h,I=1.7,D=I*C;return D>2.3&&(D=2.3,I=D/C),{p:T,key:"court",x:en[0]+N(R)*16.1,y:77.35,z:en[1]-O(R)*16.1,yaw:-R,w:D,h:I,deck:R}});this.hangs=[...g,...tm(),...M],this.byId=new Map;for(let T of this.hangs)this.byId.has(T.p.i)||this.byId.set(T.p.i,T);this.prints=new th(e,n.u,this.hangs,{disk:r,sway:!this.reduce}),this.glow=new eh(e,n,m.bulbs),this.sized=[this.glow.mat,W0(e,n,m.halos),...m.sized],B0(T=>{this.glow.light(T?.i,!!T),this.hints?.()});{let T=this.env=Sf(),A=wf(T,!0);A.scale.setScalar(.13);let[E,R,C]=this.plinth;A.position.set(E,R+.76,C),A.traverse(I=>I.layers.enable(ye)),e.add(A),this.jewel=A}this.crowd=lm(m,n,d,i?28:64),this.birds=cm(m,n,i?12:22),this.reduce&&(this.crowd.step(0,0,0),this.birds.step(0,0,{x:99,z:99},!1)),this.drops=hm(e,n,i?700:2e3);for(let T of Object.keys(Cn))for(let A of[23,37])if(A<d[T]-4){let[E,R]=wt(T,A+1,(A|0)%2?2.2:-2.2);m.steam.push([E,.05,R,.85])}this.sized.push(um(e,n,m.steam),fm(e,n,[...m.flies,[nn[0],nn[1]+30,20],[nn[0],nn[1],40]],i?14:30)),this.works=dm(e,n,i?{many:4,sparks:90,tail:3}:{}),this.sized.push(this.works.mat),this.lanterns=pm(e,n,i?46:120),this.sweep=nm(e,n,m.beams),this.aura(n),await ki(0),t(.93),this.apply(!0),this.labels(),this.size(),await this.prints.ready,await this.warm(),this.draw(),this.slides(),this.ready=!0,t(1)}async warm(){let t=this.r,e=this.light;t.setRenderTarget(e.main);let n=[];this.scene.traverse(i=>{i.visible||(i.visible=!0,n.push(i))});try{await t.compileAsync(this.scene,this.cam)}catch{}for(let i of n)i.visible=!1;t.setRenderTarget(null)}async cast(t=[]){if(this.squad||this.casting||!window.CAST)return;this.casting=!0;let e=window.PALS||{};t=t.filter(r=>e[r.look]),Object.assign(window.CAST,e);let n={};for(let r of Object.keys(window.CAST))if(!(e[r]&&!t.some(o=>o.look===r)))try{await Bm(r),n[r]=bf(r,this.light,{low:this.low}),await ki(0)}catch(o){console.warn(r,o.message)}let i=_m(this.scene,this.light,this.E,{reduce:this.reduce,low:this.low,made:n,pals:t});for(let r of i.list)r.f.root.visible=!1;await this.warm(),this.squad=i,this.anim.push((r,o)=>i.step(r,o,{x:this.x,y:this.y,z:this.z,fx:N(this.yaw),fz:-O(this.yaw),on:this.mode==="walk"}));for(let r of[...i.list].reverse()){let o=document.createElement("a");o.className="tag who",o.href="#yorknew/with/"+r.slug,o.hidden=!0,o.innerHTML=`<b>${r.name}</b>`,this.tagBox.append(o),this.tags.unshift({text:r.name,npc:r,el:o,on:()=>(this.mode==="seat"||this.mode==="walk")&&!r.talk&&!r.gone&&mt(r.x-this.x,r.z-this.z)<(r.name==="Prince"?9:8.4)})}{let r=this.tags.findIndex(o=>o.npc?.name==="Prince");this.tags.unshift(...this.tags.splice(r,1))}this.choices.as&&this.become(this.choices.as),this.running||this.draw()}clock(){let t=new Date;return t.getHours()+t.getMinutes()/60}target(){let t=G3[this.choices.weather]||{};return{rain:0,snow:0,mist:0,...this.choices.season==="winter"&&this.choices.weather==="clear"?{snow:.75}:{},...t}}choose(t,e){if(this.choices[t]=e,t==="as")this.become(e);else if(t==="quality")this.climbs=0,this.size(!0);else if(t==="labels")for(let n of this.tags)n.shown=void 0;else t==="fov"?this.size():t==="festival"&&e?this.works?.show(14):t==="crowd"&&this.crowd?.show(e);t==="season"&&(this.dress=1),this.reduce&&this.apply(!0),this.ready&&!this.running&&(this.apply(!0),this.draw())}apply(t){if(this.crowd?.show(this.choices.crowd),t){let e=this.choices.time;e!=="cycle"&&(this.hourNow=e==="clock"?this.clock():mh[e]??21.3),Object.assign(this.air,this.target()),this.season.value.set(...If[this.choices.season]),this.lanterns?.set(this.choices.festival?1:0),this.sky_=null,this.weather(0,!0)}}weather(t,e){let n=this.choices,i=this.air,r=this.target(),o=this.light,l=ut(1,t*.55),a=e;for(let m of["rain","snow","mist"]){let g=r[m]-i[m];xt(g)>.002?(i[m]+=ft(g,-l*.6,l*.6),a=!0):g&&(i[m]=r[m],a=!0)}let c=this.season.value,h=If[n.season];for(let[m,g]of["x","y","z"].entries()){let x=h[m]-c[g];xt(x)>.001&&(c[g]+=ft(x,-l,l))}if(n.time==="cycle"&&this.hourTo==null)this.hourNow=(this.hourNow+t*24/420)%24;else{let m=this.hourTo??(n.time==="clock"?this.clock():mh[n.time]??21.3),g=((m-this.hourNow)%24+24)%24;if(g>.004&&g<23.996){let x=ut(g,24-g),_=g>23&&n.time==="clock";this.hourNow=(this.hourNow+(_?-ut(24-g,t):ut(g,t*st(.35,ut(5.2,x*1.6)))))%24,a=!0}}n.time==="cycle"&&(a=!0),this.city.hourNow=this.hourNow;let u=n.time==="story"&&(this.mode==="tree"||this.told==="tree")?Re(3,V3(),this.y):0,d=this.dawn;if(this.dawn+=(u-this.dawn)*ut(1,t*2.4),(this.reduce||e)&&(this.dawn=u),xt(this.dawn-d)>4e-4&&(a=!0),this.skyAge=(this.skyAge||0)+t,!a&&this.skyAge<1.2)return;let f=this.hourNow,p=rf(f);if(this.dawn>.004&&(f=J(4.9,6.5,this.dawn),p=of(p,rf(f),Re(0,.3,this.dawn))),a||e){o.hour(p,f,{rain:i.rain,snow:i.snow,mist:i.mist,cloud:this.dawn>.1?.42:.35,dark:this.dawn>.004?af(f):null}),this.floor.material.uniforms.uRain.value=i.rain;let m=i.rain>.02?0:i.snow>.02?1:n.season==="spring"?2:n.season==="autumn"?3:0;this.drops?.set(m,i.rain>.02?i.rain:i.snow>.02?i.snow*.9:n.season==="spring"?c.x*.1:n.season==="autumn"?c.y*.09:0),this.hemi.color.copy(new Xt(...p.up.map(g=>ut(1,g*2.2)))),this.hemi.intensity=1.5+p.day*2,this.moon.color.setRGB(...p.sun.map(g=>ut(1,g))),this.moon.intensity=.8+p.day*2}(e||this.tick%(a?3:1)===0)&&(o.captureSky(),this.skyAge=0),(e||a&&this.tick%2===0)&&o.castShade(this.scene,e)}aura(t){let e=new ce,n=new ue({transparent:!0,depthTest:!1,depthWrite:!1,blending:Mn,uniforms:{...t.u,uPx:{value:900},uOn:{value:0}},vertexShader:"attribute vec4 aC;uniform float uPx,uTime,uOn;varying vec3 c;varying float s;void main(){vec4 m=viewMatrix*vec4(position,1.);float d=-m.z;gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*aC.w*1.2/d,7.,uPx*.28);s=fract(position.x*3.1+position.z*7.7);c=aC.rgb*uOn*(.62+.38*sin(uTime*2.6+s*30.))*smoothstep(1.,3.,d)*exp(-d*.012);}",fragmentShader:"varying vec3 c;varying float s;uniform float uTime;void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.,a=atan(p.x,p.y);if(r>1.)discard;float f=.76+.09*sin(a*3.+uTime*2.2+s*9.)+.07*sin(a*7.-uTime*3.4),e=smoothstep(f,f-.55,r);gl_FragColor=vec4(c*(e*.42+pow(max(0.,1.-r),3.)*.7+smoothstep(.13,0.,abs(r-f*.8))*.8),1.);}"}),i=this.auraPts=new Qn(e,n);i.frustumCulled=!1,i.renderOrder=60,i.visible=!1,this.scene.add(i),this.sized.push(n),this.hints=()=>{let r=this.hangs.filter(a=>!Ta(a.p)&&!a.deck),o=[],l=[];for(let a of r)o.push(a.x,a.y-a.h/2,a.z),l.push(.4,.6,1.5,1.15);for(let a of this.sparks.list)a.got||(o.push(a.x,a.y,a.z),l.push(1.7,1.05,.2,4.2));e.setAttribute("position",new Ht(o,3)),e.setAttribute("aC",new Ht(l,4)),this.hidden=zn.filter(a=>!Ta(a)).length},this.hints()}focus(t=!this.gyo){this.gyo=t,this.hints(),this.on.gyo?.(t,this.hidden),this.running||this.draw()}become(t){let e=this.squad;if(!e)return;this.me&&(this.scene.remove(this.me.root),this.me=null);let n=t&&e.find(t);for(let i of e.list)i.gone=i===n;n&&(this.me=bf(n.look,this.light,{low:this.low}),this.me.name=n.name,this.me.yaw=Z-this.yaw,this.scene.add(this.me.root),this.mode==="seat"&&this.stand()),this.with?.gone&&this.bye(),!this.running&&this.ready&&this.draw()}stand(){let t=this.nearest(),[e,n]=wt(t,4.6);this.mode==="seat"&&(this.mode="walk",this.x=e,this.z=n,this.y=ph,this.yaw=xe(t),this.pitch=0,this.where())}meet(t){let e=this.squad,n=e?.find(t);if(!n||n.gone)return!1;this.off(),e.talk(n),this.with=n;let i=this.x-n.x,r=this.z-n.z,o=mt(i,r)||1;(o>14||this.mode!=="walk"&&this.mode!=="seat")&&(i=N(n.yaw),r=O(n.yaw),o=1);let a=n.x+i/o*2.05,c=n.z+r/o*2.05,h=(g,x)=>this.free(g,x)&&!this.hangs.some(_=>{if(_.tree||_.y<1.2||_.y-_.h>n.head+.2)return!1;let b=O(_.yaw),w=N(_.yaw),y=(T,A)=>(T-_.x)*w+(A-_.z)*b,S=y(g,x),v=y(n.x,n.z);if(S*v>0)return!1;let M=S/(S-v||1e-6);return xt((J(g,n.x,M)-_.x)*b-(J(x,n.z,M)-_.z)*w)<_.w/2+.4});if(!h(a,c)){let g=[.5,-.5,1,-1,1.6,-1.6,2.3,-2.3,Z].map(_=>{let b=O(_),w=N(_);return[n.x+(i*b-r*w)/o*2.05,n.z+(i*w+r*b)/o*2.05]}),x=g.find(_=>h(..._))||!this.free(a,c)&&g.find(_=>this.free(..._));x&&([a,c]=x)}let u=J(1.42,n.head,.55),d=this.w/this.h<.9?.05:-.1,f=te(n.x-a,-(n.z-c)),[p,m]=this.path({x:a,y:u,z:c,yaw:f-(this.w/this.h>1.25?.36:this.w/this.h>.95?.24:0),pitch:te(n.head+d-u,2.05)-(this.w/this.h<.9?.27:0)});return this.go(p,this.mode==="none"?0:m,()=>{this.mode="walk",this.where()}),!0}bye(){this.squad?.hush(),this.with=null,this.mode==="follow"&&(this.chase&&(this.chase.lead=null,this.chase.state="guide",this.chase.home2=this.chase.yaw),this.chase=null,this.mode="walk",this.where())}lead(t,e,n){let i=this.squad?.find(t),r=this.byId.get(e);if(!i||!r)return!1;this.with=null;let o=r.s-.5,[l,a]=wt(r.key,o,r.e*.35);return this.squad.lead(i,r.key,o,r.e*.35,[r.x,r.z],()=>{this.chase=null,this.toPhoto(e),n?.()}),this.reduce?(i.d=i.road2.end,!0):(this.tween=null,this.walker.halt(),this.mode="follow",this.chase=i,!0)}slides(){let t=zn.filter(r=>r.r);if(this.disk||!t.length)return;let e=0,n,i=async()=>{if(!this.ready||this.running&&this.mode==="seat"||!n)try{let r=t[e++%t.length],o=await xs(mr(r)),l=r.w/r.h,a=.336/.208;l>a?(o.repeat.x=a/l,o.offset.x=(1-a/l)/2):(o.repeat.y=l/a,o.offset.y=(1-l/a)*.62),this.face.material.map=o,this.face.material.needsUpdate=!n,n?.dispose(),n=o}catch{}};i(),setInterval(i,4200)}airy(){return this.mode==="sky"||this.mode==="wings"}labels(){let t=(e,n,i,r,o)=>this.tags.push({text:e,href:n,x:i,y:r,z:o,on:()=>this.mode==="seat"});t("My photos","#friends",-.5,1.1,0),t("My usual","#bench",.16,1.06,.02),t("My playlist","#music",.62,.9,.2),t("About me","#about",1.02,1.24,-.93);for(let e of Object.keys(Cn)){let[n,i,r]=wt(e,8.2,0,3.6);this.tags.push({text:pr[e].name,href:"#yorknew/"+e,x:n,y:i,z:r,string:e,on:()=>(this.mode==="seat"||this.mode==="walk")&&mt(this.x,this.z)<6.9})}for(let e of this.tags)e.k&&(e.on=()=>this.airy()||this.mode==="walk"&&this.line===e.k&&mt(e.x-this.x,e.z-this.z)<e.r&&this.s>6);this.tags.push({text:"The Year Tree",href:"#tree",x:nn[0],y:118,z:nn[1],on:()=>this.airy()},{text:"The Skycourt",href:"#arena",x:en[0],y:104,z:en[1],on:()=>this.airy()||this.mode==="walk"&&this.line==="court"&&this.s>30},{text:"The lunch table",href:"#yorknew/table",x:0,y:6,z:0,on:()=>this.airy()||this.mode==="walk"&&mt(this.x,this.z)>12&&mt(this.x,this.z)<44});{let[e,n]=wt("sacramento",this.E.sacramento-1.2,0);this.tags.push({text:"Get on the train",sub:"Once around the city",href:"#yorknew/train",x:e,y:9.1,z:n,on:()=>this.airy()||this.mode==="walk"&&this.line==="sacramento"&&mt(e-this.x,n-this.z)<(this.aloft?16:26)})}if(this.city.gate){let[e,n]=wt("school",this.city.gate.s,0);this.tags.push({text:"The Morning Gate",sub:"Walk through and the bell rings",href:"#yorknew/school",x:e,y:4.6,z:n,on:()=>!this.airy()&&this.mode==="walk"&&this.line==="school"&&xt(this.city.gate.s-this.s)<17&&xt(this.city.gate.s-this.s)>2.5})}this.tags.push({text:"Shoot around",sub:"Sixty seconds, eleven spots",href:"#yorknew/hoops",x:0,y:2.5,z:this.E.court+3.6,on:()=>this.airy()?!1:this.mode==="walk"&&this.line==="court"&&this.E.court+3.6-this.z<30&&this.z<this.E.court+2}),this.tags.push({text:"Ride the airship",href:"#yorknew/airship",on:()=>this.airy(),at:()=>{let e=this.ships.state[0];return[e.x,e.y+6,e.z]}}),this.tagBox.innerHTML=this.tags.map(e=>`<a class="tag" href="${e.href}" hidden><b>${e.text}</b>${e.sub?`<span>${e.sub}</span>`:""}</a>`).join(""),[...this.tagBox.children].forEach((e,n)=>this.tags[n].el=e)}level(){return this.choices.quality==="auto"?this.auto??=this.low?1:3:{low:0,medium:1,high:3}[this.choices.quality]??2}size(t){let e=this.canvas.parentElement,n=e.clientWidth,i=e.clientHeight;if(!n||!i)return;this.w=n,this.h=i;let r=this.choices.quality,o=r==="auto"?this.ratio:r==="high"?ut(devicePixelRatio||1,2):r==="medium"?ut(devicePixelRatio||1,1):.72,l=st(2,me(n*o)),a=st(2,me(i*o));this.r.setSize(l,a,!1);let c=this.light,h=this.level()<1?0:4;c.samples!==h&&(c.samples=h,c.W=0),c.size(l,a),this.floor?.material.uniforms.uRes.value.set(l,a),this.cam.aspect=n/i,this.fov=(n/i<.8?74:n/i<1.3?70:64)+(this.choices.fov||0),this.cam.fov=this.fov-(this.zoom||0),this.cam.updateProjectionMatrix(),this.ready&&!this.running&&this.draw()}start(){if(this.running)return;this.running=!0,this.last=performance.now();let t=e=>{if(!this.running)return;this.raf=requestAnimationFrame(t);let n=ft((e-this.last)/1e3,0,.05);this.pace(e-this.last),this.last=e,this.step(n),this.draw()};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf),this.walker.release()}pace(t){if(t>250||this.choices.quality!=="auto"||this.mode==="fly"||!document.hasFocus()||((this.ms??=[]).push(t),this.ms.length<50))return;let e=[...this.ms].sort((n,i)=>n-i)[25];this.ms=[],e>24&&this.ratio>.8?(this.ratio=st(.8,this.ratio*.84),this.size()):e<17.6&&this.ratio<this.best&&(this.climbs=(this.climbs||0)+1)<4?(this.ratio=ut(this.best,this.ratio*1.18),this.size()):e>27&&this.auto>0&&(this.auto--,this.size())}draw(){let t=this.cam,e=this.light,{scene:n}=this,i=this.level();this.r.info.reset(),this.walker.view(t);let r=e.H/(2*Math.tan(t.fov*Z/360));for(let c of this.sized||[])c.uniforms.uPx.value=r;if(this.auraPts){let c=this.auraPts.material.uniforms.uOn;c.value+=((this.gyo?1:0)-c.value)*(this.running?.12:1),this.auraPts.visible=c.value>.01,e.gyo=c.value}let o=t.position.y,l=i<1?0:st(1-Re(11,17,o),Re(120,165,t.position.z)*(1-Re(70,130,o))),a=this.floor.material.uniforms;a.uMirrorOn.value=l,l>.01&&!(this.low&&this.running&&this.tick%2&&a.uMirror.value)&&(a.uMirror.value=null,e.reflect(n,t),a.uMirror.value=e.mirror.texture),e.strength=i<1?0:1,e.draw(n,t),this.tagBox&&this.place()}place(){let t=this.cam,e=pe(),n=[];t.updateMatrixWorld();for(let i of this.tags){if(!i.el)continue;i.npc&&(i.x=i.npc.x,i.y=i.npc.top+.06,i.z=i.npc.z),i.at&&([i.x,i.y,i.z]=i.at());let r=i.on()&&!this.paused&&this.choices.labels&&!this.camera;if(r&&(e.set(i.x,i.y,i.z).project(t),r=e.z<1&&xt(e.x)<.97&&xt(e.y)<.95),r){let o=(e.x+1)/2*this.w,l=(1-e.y)/2*this.h;i.bw??=Math.max(i.text.length*9,(i.sub||"").length*7.4)+30;let a=i.bw/2,c=ft(o,a+8,this.w-a-8);r=l>70&&l<this.h-150&&!n.some(([h,u,d])=>xt(h-c)<d+a+6&&xt(u-l)<42),r&&(n.push([c,l,a]),i.el.style.transform=`translate(${c.toFixed(1)}px,${l.toFixed(1)}px) translate(-50%,-100%)`)}i.shown!==r&&(i.shown=r,i.el.hidden=!r)}}async snap(){let t=this.light,[e,n]=[t.W,t.H],i=ut(2,3e3/e);this.r.setSize(e*i|0,n*i|0,!1),t.size(e*i|0,n*i|0),this.floor.material.uniforms.uRes.value.set(e*i|0,n*i|0),this.draw();let r=await new Promise(o=>this.canvas.toBlob(o,"image/jpeg",.93));return this.size(!0),this.draw(),r}step(t){if(this.t+=t,this.tick++,this.light.u.uTime.value=this.t,this.tween){let r=this.tween;r.t+=t/r.time,Object.assign(this,r.fn(ut(1,r.t))),r.t>=1&&(this.tween=null,r.done?.())}else this.walker.step(t);this.hoops.balls(t),this.dt=t,this.sparks.step(this.t,t,["walk","wings"].includes(this.mode)?this:null,r=>{this.found.add(r),this.hints(),this.on.spark?.(r,Hm[r],this.found.size)});let e={x:this.x,z:this.z,side:this.side||0},n=this.reduce;{let r=this.city.gate,o=r&&this.mode==="walk"&&this.line==="school"?this.s-r.s:null;o!==null&&this.under!=null&&o*this.under<0&&xt(o)<2&&(r.ring(),this.on.sound?.("chime"),this.on.bell?.()),this.under=o}n||(this.crowd.step(this.t,t,this.air.rain>.25?1:0,this.mode==="walk"?e:null),this.birds.step(this.t,t,e,this.mode==="walk")),this.train.step(t,n),this.ships.step(n?0:this.t),this.aboard(),this.mode==="ride"&&Object.assign(this,this.seatOn()),this.sweep(n?0:this.t);for(let r of this.anim)r(this.t,t);this.jewel&&(this.jewel.rotation.y=-xe("fits")+(n?.25:N(this.t*.6)*.6)),this.weather(t);let i=1-this.light.u.uDay.value;this.fest=(this.fest||0)+((this.choices.festival?1:0)-(this.fest||0))*ut(1,t*.5),this.lanterns.set(this.fest),this.choices.festival&&!this.works.busy&&!n&&i>.4&&(this.rocket=(this.rocket||9)-t)<0&&(this.rocket=16,this.works.show(5)),this.works.step(this.t,t,()=>this.on.sound?.("boom")),this.tick%14===0&&this.prints&&!this.tween&&this.prints.sharpen({x:this.x,y:this.y,z:this.z},B3(this.yaw,this.pitch),this.low?5:12),this.on.near?.(this.train.train,this)}go(t,e,n){if(this.walker.halt(),this.reduce||e<=0){Object.assign(this,t(1)),n?.();return}this.mode="fly",this.tween={fn:t,time:e,t:0,done:n}}skip(){if(this.tween){let t=this.tween;this.tween=null,Object.assign(this,t.fn(1)),t.done?.()}}path(t,{lift:e=0,time:n}={}){let i={x:this.x,y:this.y,z:this.z,yaw:this.yaw,pitch:this.pitch},r=Te(t.yaw-i.yaw),o=mt(t.x-i.x,t.z-i.z,t.y-i.y),l=e||ut(26,st(0,o-9)*.2+(o>2&&mt(i.x,i.z)<3?1.15:0));return[a=>{let c=Ye(a),h=Ye(ft(a*1.15));return{x:J(i.x,t.x,c),z:J(i.z,t.z,c),y:J(i.y,t.y,c)+l*N(Z*c),yaw:i.yaw+r*h,pitch:J(i.pitch,t.pitch,c)-N(Z*c)*ut(.5,l*.03)}},n??ft(.8+o*.045,.9,3.6)]}sit(){this.off();let[t,e]=this.path(fo);this.go(t,this.mode==="none"?0:e,()=>{this.mode="seat"}),this.tell("table")}arrive(){let t=[[-196,20,430],[-150,24,344],[-92,44,262],[-50,54,196],[-32,46,132],[-13,30,84],[-1.2,16,50],[0,8.6,26],[0,3,9.5],[fo.x,fo.y,fo.z]],e=[[-60,30,180],[-30,34,120],[4,36,40],[0,34,-20],[0,30,-80],[0,24,-118],[0,17,-118],[0,7,-60],[0,1.9,-22],[0,.72,-6]],n=new Wn(t.map(r=>pe(...r)),!1,"centripetal"),i=new Wn(e.map(r=>pe(...r)));n.arcLengthDivisions=400,this.go(r=>{let o=r<.5?J(0,.5,(r*2)**1.25):1-.5*(1-(r-.5)*2)**1.9,l=o*.35+.65*Ye(o),a=n.getPointAt(ut(1,l)),c=n.getUtoTmapping(ut(1,l)),h=i.getPoint(c).sub(a),u=Re(.9,1,l);return{x:a.x,y:a.y,z:a.z,yaw:te(h.x,-h.z)*(1-u)+fo.yaw*u,pitch:J(te(h.y,mt(h.x,h.z)),fo.pitch,u)}},11.5,()=>{this.mode="seat",this.tell("table")}),this.tell("arrive")}toLine(t,e=6.7){this.off();let[n,i]=wt(t,e),r=xe(t),[o,l]=this.path({x:n,y:ph,z:i,yaw:r,pitch:.045});this.go(o,l,()=>{this.mode="walk",this.where()}),this.tell(t)}toPhoto(t){let e=this.byId.get(t);if(!e||e.round)return!1;if(this.off(),e.tree)return this.climb(e.u-.13),!0;let[n,i]=wt(e.key,st(5.4,e.s-(e.tier?3.3:2)),-e.e*.6),r=te(e.x-n,-(e.z-i)),o=mt(e.x-n,e.z-i),[l,a]=this.path({x:n,y:ph,z:i,yaw:r,pitch:te(e.y-e.h/2-ph,o)});return this.go(l,a,()=>{this.mode="walk",this.where()}),this.tell(e.key),!0}skyline(){this.with&&this.bye(),this.off();let t=this.orbit(this.spin=.5),[e,n]=this.path(t,{lift:4,time:3});this.go(e,n,()=>{this.mode="sky"}),this.tell("sky")}orbit(t){let e=this.w/this.h<.9?178:138;return{x:N(t)*e,y:74,z:O(t)*e,yaw:-t,pitch:-.36}}climb(t=0){this.off(),this.u=t,this.look=this.ahead(t);let e=this.onStair(),n=this.mode!=="tree",[i,r]=this.path(e,{time:n?3.4:1.8});this.go(i,this.mode==="none"?0:r,()=>{this.mode="tree"}),this.tell("tree")}ahead(t){let e=this.hangs.filter(l=>l.tree&&l.u>t+.05&&l.u<t+.5).sort((l,a)=>l.u-a.u)[0];if(!e)return[-.5,.24];let n=Oi(t,-.25),i=e.x-n.x,r=e.z-n.z,o=this.w/this.h<.9;return[ft(Te(te(i,-r)-n.a-Z/2),-1.3,1.3)-(o?0:.2),ft(te(e.y-e.h/2-n.y-1.66,mt(i,r))-(o?.1:.04),-.2,.6)]}onStair(){let t=Oi(this.u,-.25);return{x:t.x,y:t.y+1.66,z:t.z,yaw:t.a+Z/2+this.look[0],pitch:this.look[1]}}lift(){this.off();let t=en[0],e=en[1]-19.4,n={x:t,y:3.4,z:e,yaw:0,pitch:.02},[i,r]=this.path(n,{time:this.mode==="none"?0:2.6});this.tell("arena"),this.go(i,this.mode==="none"?0:r,()=>{this.go(o=>{let l=Ye(o);return{x:t,y:J(3.4,76.25,l),z:J(e,en[1]-14.2,Re(.86,1,o)),yaw:0,pitch:J(.02,-.3,Re(.2,.9,o))}},8.5,()=>{this.mode="deck",this.a=0,this.look=[.5,.02]})})}onDeck(){return{x:en[0]+N(this.a)*14,y:76.25,z:en[1]-O(this.a)*14,yaw:this.a+this.look[0],pitch:this.look[1]}}ride(t){this.with&&this.bye(),this.vehicle=t,this.look=t==="train"?[.12,-.03]:[0,-.17];let e=this.seatOn(),[n,i]=this.path(e,{time:this.mode==="none"?0:3,lift:10}),r={x:this.x,y:this.y,z:this.z,yaw:this.yaw,pitch:this.pitch};this.go(o=>{let l=Ye(o),a=this.seatOn();return{x:J(r.x,a.x,l),y:J(r.y,a.y,l)+N(Z*l)*8,z:J(r.z,a.z,l),yaw:r.yaw+Te(a.yaw-r.yaw)*l,pitch:J(r.pitch,a.pitch,l)}},this.mode==="none"?0:2.8,()=>{this.mode="ride"}),this.tell(t)}seatOn(){let t=this.reduce?0:N(this.t*9.1)*.0035+N(this.t*23)*.0015;if(this.vehicle==="train"){let i=this.train.train,r=N(i.ry),o=O(i.ry),l=-.42,a=.4;return{x:i.x+l*o+a*r,y:8.8+t*ut(1,i.v/9),z:i.z-l*r+a*o,yaw:Z-i.ry+this.look[0],pitch:this.look[1]}}let e=this.ships.state[0],n=4.95;return{x:e.x+O(e.a)*n,y:e.y-4.42,z:e.z+N(e.a)*n,yaw:e.a+Z/2+.62+this.look[0],pitch:this.look[1]}}aboard(){let t=!!this.vehicle&&(this.mode==="ride"||(this.tween?.t||0)>.94),e=this.light.u.uDay.value,n=this.train.train,i=this.ships.state[0];if(n.aboard=this.cabin.visible=t&&this.vehicle==="train",this.rail.visible=t&&this.vehicle==="airship",this.cabin.visible&&(this.cabin.position.set(n.x,6.74,n.z),this.cabin.rotation.y=n.ry,this.cabin.material.color.setScalar(1+e*.7)),this.rail.visible){this.rail.position.set(i.x,i.y,i.z),this.rail.rotation.set(.03,i.ry,0,"YXZ");let r=this.light.u.uSkyUp.value;this.rail.material.color.setRGB(1+r.x*3.2,1+r.y*3.6,1+r.z*4.6)}}stopAt(t){let e=this.E,n=(r,o,l,a)=>{let[c,h]=wt(r,o,l);return{x:c,y:1.75,z:h,yaw:xe(r),pitch:.1,...a}},i=(r,o,l,a,c,h)=>({x:r,y:o,z:l,yaw:te(a-r,-(h-l)),pitch:te(c-o,mt(a-r,h-l))});if(t==="gate")return[n("school",e.school-20,-1.1,{pitch:.15}),7.2];if(t==="lab")return[n("lab",e.lab-17,1.2,{pitch:.13}),10.3];if(t==="table")return[i(3.7,2.7,6.2,-.3,1.1,-.6),12.5];if(t==="food")return[n("food",e.food-14,1.3,{pitch:.08}),13.6];if(t==="court")return[i(3.6,2.1,e.court+2.4,-.4,2.4,e.court+13),16.4];if(t==="roof"){let r=this.roofs?.find(l=>l[3]===3)||this.roofs?.[0]||[0,20,0],o=te(r[0],-r[2]);return[i(r[0]+N(o+.55)*7.4,r[1]+3.6,r[2]-O(o+.55)*7.4,r[0]-N(o)*3,r[1]+1.3,r[2]+O(o)*3),18.55]}return t==="garden"?[n("quiet",e.quiet+6.6,.2,{pitch:.05}),19.5]:[this.orbit(.5),21.6]}visit(t){this.with&&this.bye(),this.off();let[e,n]=this.stopAt(t);this.hourTo=n,this.look=[0,0],this.told="day";let[i,r]=this.path(e);this.go(i,this.mode==="none"?0:r,()=>{this.mode="tour",this.base=e,this.t0=this.t})}shootout(){this.with&&this.bye(),this.off(),this.hoops.enter(),this.tell("hoops")}off(){this.hourTo=null,this.mode==="hoops"&&(this.hoops.leave(),this.mode="walk"),this.mode==="tour"&&(this.mode="walk"),this.vehicle=null,this.perch=null,this.mode==="wings"&&(this.mode="walk",this.flight.roll=0)}tell(t){this.told!==t&&(this.told=t,this.on.place?.(t))}where(){let t=mt(this.x,this.z),e=te(this.x,-this.z),n=null,i=9;for(let r of Object.keys(Cn)){let o=xt(Te(e-xe(r)));o<i&&(i=o,n=r)}this.line=n,this.s=t*O(i),this.side=t*N(Te(e-xe(n))),this.mode==="walk"&&this.tell(this.perch>1?"roof":t>5.6&&xt(this.side)<5?n:"table")}upstairs(t,e){let n=this.city.station,i=xe(n.k),r=N(i),o=-O(i),l=t*r+e*o-n.s,a=-t*o+e*r,c=xt(a);return l>-6.42&&l<-2.95&&c<13.9?{deck:!0,y:n.deck+.05,ds:l}:l>-13.3&&l<=-6.42&&xt(c-3.6)<.9?{deck:!1,y:ft((l+12.95)/6.3)*(n.deck+.05),ds:l}:null}street(t,e,n){let i=mt(t,e);if(i<13.2)return!0;let r=te(t,-e);for(let o of Object.keys(Cn)){let l=Te(r-xe(o));if(xt(l)>.6)continue;let a=i*O(l),c=xt(i*N(l)),h=this.E[o];if(n&&o==="sacramento"&&a>h-13)return!1;if(c<5.15&&a<h-(o==="fits"?3.6:o==="school"?9:o==="sacramento"?11:3)||o==="sacramento"&&a<h-1.4&&c<(a<h-9.9?5.15:2.35)||o==="quiet"&&a<h+23.6&&c<(a<h+7?2:9.4)||o==="court"&&a<h+14.6&&c<7.1||o==="school"&&a<104&&c<(a<h-3?3.9:a<h+7?3.1:2.4))return!0}return!1}free(t,e){if(this.perch!=null)return(this.street(t,e,!0)?0:this.relief.at(t,e))<=this.perch+.55;let n=mt(t,e);if(n>30&&t>0&&e>0){let r=this.upstairs(t,e);if(this.aloft){if(r)return!0;if(this.upstairs(this.x,this.z)?.ds>-12.4)return!1}else if(r&&!r.deck)return r.ds<-11.8}if(xt(t)<2.5&&xt(e)<1.45)return!1;for(let[r,o,l]of this.city.walls)if((t-r)**2+(e-o)**2<(l+.24)**2)return!1;if(n<13.2)return!0;let i=te(t,-e);for(let r of Object.keys(Cn)){let o=Te(i-xe(r));if(xt(o)>.6)continue;let l=n*O(o),a=xt(n*N(o)),c=this.E[r];if(a<5.15&&l<c-(r==="fits"?3.6:r==="school"?9:r==="sacramento"?11:3)||r==="sacramento"&&l<c-1.4&&a<(l<c-9.9?5.15:2.35)||r==="quiet"&&l<c+23.6&&a<(l<c+7?2:9.4)||r==="court"&&l<c+14.6&&a<7.1||r==="school"&&l<104&&a<(l<c-3?3.9:l<c+7?3.1:2.4))return!0}return!1}nearest(){let t="school",e=9;for(let n of Object.keys(Cn)){let i=xt(Te(this.yaw-xe(n)));i<e&&(e=i,t=n)}return t}ray(t,e){let n=new ea;return n.setFromCamera(new gt(t/this.w*2-1,1-e/this.h*2),this.cam),n.ray}at(t,e){if(!this.prints||["sky","ride","hoops"].includes(this.mode))return null;let n=this.ray(t,e),i=this.prints.hit(n),r=(this.mode==="seat"||this.mode==="walk")&&this.squad?.hit(n);return r&&(!i||r.d<i.d)?r:i}open(t){t.who?this.on.jump?.("#yorknew/with/"+t.who.slug):this.on.photo?.(t.it.p.i,t.it.key)}input(){this.walker.input()}},V3=()=>ii.length*ff*.92;return o1(H3);})();
