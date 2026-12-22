var Elevenlight=(()=>{var Vc=Object.defineProperty;var im=Object.getOwnPropertyDescriptor;var sm=Object.getOwnPropertyNames;var rm=Object.prototype.hasOwnProperty;var om=(s,t)=>{for(var e in t)Vc(s,e,{get:t[e],enumerable:!0})},am=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of sm(t))!rm.call(s,i)&&i!==e&&Vc(s,i,{get:()=>t[i],enumerable:!(n=im(t,i))||n.enumerable});return s};var lm=s=>am(Vc({},"__esModule",{value:!0}),s);var Py={};om(Py,{City:()=>$u,TIMES:()=>Bc,showNecklace:()=>Y0});var Kf=0,Ph=1,jf=2;var Po=1,Qf=2,Tr=3,vs=0,xn=1,ze=2,Bs=0,Ar=1,vn=2,Lh=3,Dh=4,wl=5;var ks=100,td=101,ed=102,nd=103,id=104,sd=200,Lo=201,rd=202,od=203,Nh=204,Uh=205,ad=206,ld=207,cd=208,hd=209,ud=210,fd=211,dd=212,pd=213,md=214,Va=0,Ha=1,Wa=2,fr=3,qa=4,Xa=5,Ya=6,Za=7,Fh=0,gd=1,xd=2,Ni=0,Oh=1,zh=2,Bh=3,Do=4,kh=5,Gh=6,Vh=7,vh="attached",vd="detached",Hh=300,ts=301,_s=302,Gs=303,No=304,Ki=1e3,Ci=1001,$a=1002,en=1003,Tl=1004;var Wh=1005;var ke=1006,_d=1007;var Ui=1008;var On=1009,qh=1010,Xh=1011,Er=1012,Al=1013,ni=1014,qn=1015,yi=1016,El=1017,Cl=1018,Vs=1020,Yh=35902,Uo=35899,Zh=1021,Fo=1022,Xn=1023,Ii=1026,Fi=1027,Rl=1028,Il=1029,ys=1030,Pl=1031;var Ll=1033,Oo=33776,zo=33777,Bo=33778,ko=33779,Dl=35840,Nl=35841,Ul=35842,Fl=35843,Ol=36196,zl=37492,Bl=37496,kl=37488,Gl=37489,Go=37490,Vl=37491,Hl=37808,Wl=37809,ql=37810,Xl=37811,Yl=37812,Zl=37813,$l=37814,Jl=37815,Kl=37816,jl=37817,Ql=37818,tc=37819,ec=37820,nc=37821,ic=36492,sc=36494,rc=36495,oc=36283,ac=36284,Vo=36285,lc=36286;var Qr=2300,Ja=2301,ka=2302,_h=2303,yh=2400,bh=2401,Sh=2402;var yd=3200;var cc=0,bd=1,bi="",dn="srgb",to="srgb-linear",eo="linear",Oe="srgb";var Ga=7680,$h=7681;var Jh=517;var Sd=519,Md=512,wd=513,Td=514,Ho=515,Ad=516,Ed=517,Kh=518,jh=519,Cd=35044;var Qh="300 es",li=2e3,dr=2001;function cm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var hm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hm.Float16Array=Float16Array);function um(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function no(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rd(){let s=no("canvas");return s.style.display="block",s}var lf={},pr=null;function tu(...s){let t="THREE."+s.shift();pr?pr("log",t,...s):console.log(t,...s)}function Id(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ne(...s){s=Id(s);let t="THREE."+s.shift();if(pr)pr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function se(...s){s=Id(s);let t="THREE."+s.shift();if(pr)pr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ri(...s){let t=s.join(" ");t in lf||(lf[t]=!0,ne(...s))}function Pd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ld={[Va]:Va,[Wa]:Ya,[qa]:qa,[fr]:Xa,[Ha]:Ha,[Ya]:Wa,[Za]:Za,[Xa]:fr},Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hc=Math.PI/180,Ka=180/Math.PI;function Hs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function Me(s,t,e){return Math.max(t,Math.min(e,s))}function fm(s,t){return(s%t+t)%t}function Wc(s,t,e){return(1-e)*s+e*t}function hc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function eu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dm(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=eu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function pm(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=eu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var au=class au{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};au.prototype.isVector2=!0;var pt=au,Vn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,c){let a=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],g=r[o+3];if(h!==g||a!==d||l!==f||u!==m){let p=a*d+l*f+u*m+h*g;p<0&&(d=-d,f=-f,m=-m,g=-g,p=-p);let x=1-c;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);x=Math.sin(x*y)/w,c=Math.sin(c*y)/w,a=a*x+d*c,l=l*x+f*c,u=u*x+m*c,h=h*x+g*c}else{a=a*x+d*c,l=l*x+f*c,u=u*x+m*c,h=h*x+g*c;let y=1/Math.sqrt(a*a+l*l+u*u+h*h);a*=y,l*=y,u*=y,h*=y}}t[e]=a,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){let c=n[i],a=n[i+1],l=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=c*m+u*h+a*f-l*d,t[e+1]=a*m+u*d+l*h-c*f,t[e+2]=l*m+u*f+c*d-a*h,t[e+3]=u*m-c*h-a*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,c=Math.cos,a=Math.sin,l=c(n/2),u=c(i/2),h=c(r/2),d=a(n/2),f=a(i/2),m=a(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],c=e[5],a=e[9],l=e[2],u=e[6],h=e[10],d=n+c+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-a)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>c&&n>h){let f=2*Math.sqrt(1+n-c-h);this._w=(u-a)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(c>h){let f=2*Math.sqrt(1+c-n-h);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(a+u)/f}else{let f=2*Math.sqrt(1+h-n-c);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(a+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,c=e._x,a=e._y,l=e._z,u=e._w;return this._x=n*u+o*c+i*l-r*a,this._y=i*u+o*a+r*c-n*l,this._z=r*u+o*l+n*a-i*c,this._w=o*u-n*c-i*a-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,c=this.dot(t);c<0&&(n=-n,i=-i,r=-r,o=-o,c=-c);let a=1-e;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);a=Math.sin(a*l)/u,e=Math.sin(e*l)/u,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lu=class lu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,c=t.z,a=t.w,l=2*(o*i-c*n),u=2*(c*e-r*i),h=2*(r*n-o*e);return this.x=e+a*l+o*h-c*u,this.y=n+a*u+c*l-r*h,this.z=i+a*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,c=e.y,a=e.z;return this.x=i*a-r*c,this.y=r*o-n*a,this.z=n*c-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qc.copy(this).projectOnVector(t),this.sub(qc)}reflect(t){return this.sub(qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lu.prototype.isVector3=!0;var G=lu,qc=new G,cf=new Vn,cu=class cu{constructor(t,e,n,i,r,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,c,a,l)}set(t,e,n,i,r,o,c,a,l){let u=this.elements;return u[0]=t,u[1]=i,u[2]=c,u[3]=e,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],c=n[3],a=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],g=i[0],p=i[3],x=i[6],y=i[1],w=i[4],S=i[7],_=i[2],b=i[5],v=i[8];return r[0]=o*g+c*y+a*_,r[3]=o*p+c*w+a*b,r[6]=o*x+c*S+a*v,r[1]=l*g+u*y+h*_,r[4]=l*p+u*w+h*b,r[7]=l*x+u*S+h*v,r[2]=d*g+f*y+m*_,r[5]=d*p+f*w+m*b,r[8]=d*x+f*S+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],c=t[5],a=t[6],l=t[7],u=t[8];return e*o*u-e*c*l-n*r*u+n*c*a+i*r*l-i*o*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],c=t[5],a=t[6],l=t[7],u=t[8],h=u*o-c*l,d=c*a-u*r,f=l*r-o*a,m=e*h+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=h*g,t[1]=(i*l-u*n)*g,t[2]=(c*n-i*o)*g,t[3]=d*g,t[4]=(u*e-i*a)*g,t[5]=(i*r-c*e)*g,t[6]=f*g,t[7]=(n*a-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,c){let a=Math.cos(r),l=Math.sin(r);return this.set(n*a,n*l,-n*(a*o+l*c)+o+t,-i*l,i*a,-i*(-l*o+a*c)+c+e,0,0,1),this}scale(t,e){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(t,e)),this}rotate(t){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-t)),this}translate(t,e){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cu.prototype.isMatrix3=!0;var ue=cu,Xc=new ue,hf=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mm(){let s={enabled:!0,workingColorSpace:to,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(i.r=Ji(i.r),i.g=Ji(i.g),i.b=Ji(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(i.r=ur(i.r),i.g=ur(i.g),i.b=ur(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?eo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[to]:{primaries:t,whitePoint:n,transfer:eo,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),s}var Pe=mm();function Ji(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ur(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ks,ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ks===void 0&&(Ks=no("canvas")),Ks.width=t.width,Ks.height=t.height;let i=Ks.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gm=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,c=i.length;o<c;o++)i[o].isDataTexture?r.push(Yc(i[o].image)):r.push(Yc(i[o]))}else r=Yc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ja.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var xm=0,Zc=new G,Cn=class s extends Pi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ci,i=Ci,r=ke,o=Ui,c=Xn,a=On,l=s.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Hs(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ki:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ki:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Hh;Cn.DEFAULT_ANISOTROPY=1;var hu=class hu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,a=t.elements,l=a[0],u=a[4],h=a[8],d=a[1],f=a[5],m=a[9],g=a[2],p=a[6],x=a[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,S=(f+1)/2,_=(x+1)/2,b=(u+d)/4,v=(h+g)/4,M=(m+p)/4;return w>S&&w>_?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=b/n,r=v/n):S>_?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=b/i,r=M/i):_<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(_),n=v/r,i=M/r),this.set(n,i,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(h-g)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hu.prototype.isVector4=!0;var ye=hu,Qa=class extends Pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let c=this.textures[r],a=c.images?c.images[0]:c.image;a.width=t,a.height=e,a.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},io=class extends Cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends Cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ml=class Ml{constructor(t,e,n,i,r,o,c,a,l,u,h,d,f,m,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,c,a,l,u,h,d,f,m,g,p)}set(t,e,n,i,r,o,c,a,l,u,h,d,f,m,g,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=c,x[13]=a,x[2]=l,x[6]=u,x[10]=h,x[14]=d,x[3]=f,x[7]=m,x[11]=g,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ml().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),o=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),c=Math.sin(n),a=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,m=c*u,g=c*h;e[0]=a*u,e[4]=-a*h,e[8]=l,e[1]=f+m*l,e[5]=d-g*l,e[9]=-c*a,e[2]=g-d*l,e[6]=m+f*l,e[10]=o*a}else if(t.order==="YXZ"){let d=a*u,f=a*h,m=l*u,g=l*h;e[0]=d+g*c,e[4]=m*c-f,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-c,e[2]=f*c-m,e[6]=g+d*c,e[10]=o*a}else if(t.order==="ZXY"){let d=a*u,f=a*h,m=l*u,g=l*h;e[0]=d-g*c,e[4]=-o*h,e[8]=m+f*c,e[1]=f+m*c,e[5]=o*u,e[9]=g-d*c,e[2]=-o*l,e[6]=c,e[10]=o*a}else if(t.order==="ZYX"){let d=o*u,f=o*h,m=c*u,g=c*h;e[0]=a*u,e[4]=m*l-f,e[8]=d*l+g,e[1]=a*h,e[5]=g*l+d,e[9]=f*l-m,e[2]=-l,e[6]=c*a,e[10]=o*a}else if(t.order==="YZX"){let d=o*a,f=o*l,m=c*a,g=c*l;e[0]=a*u,e[4]=g-d*h,e[8]=m*h+f,e[1]=h,e[5]=o*u,e[9]=-c*u,e[2]=-l*u,e[6]=f*h+m,e[10]=d-g*h}else if(t.order==="XZY"){let d=o*a,f=o*l,m=c*a,g=c*l;e[0]=a*u,e[4]=-h,e[8]=l*u,e[1]=d*h+g,e[5]=o*u,e[9]=f*h-m,e[2]=m*h-f,e[6]=c*u,e[10]=g*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vm,t,_m)}lookAt(t,e,n){let i=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),as.crossVectors(n,$n),as.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),as.crossVectors(n,$n)),as.normalize(),ca.crossVectors($n,as),i[0]=as.x,i[4]=ca.x,i[8]=$n.x,i[1]=as.y,i[5]=ca.y,i[9]=$n.y,i[2]=as.z,i[6]=ca.z,i[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],c=n[4],a=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],g=n[6],p=n[10],x=n[14],y=n[3],w=n[7],S=n[11],_=n[15],b=i[0],v=i[4],M=i[8],A=i[12],T=i[1],E=i[5],R=i[9],C=i[13],I=i[2],D=i[6],F=i[10],O=i[14],X=i[3],q=i[7],Y=i[11],nt=i[15];return r[0]=o*b+c*T+a*I+l*X,r[4]=o*v+c*E+a*D+l*q,r[8]=o*M+c*R+a*F+l*Y,r[12]=o*A+c*C+a*O+l*nt,r[1]=u*b+h*T+d*I+f*X,r[5]=u*v+h*E+d*D+f*q,r[9]=u*M+h*R+d*F+f*Y,r[13]=u*A+h*C+d*O+f*nt,r[2]=m*b+g*T+p*I+x*X,r[6]=m*v+g*E+p*D+x*q,r[10]=m*M+g*R+p*F+x*Y,r[14]=m*A+g*C+p*O+x*nt,r[3]=y*b+w*T+S*I+_*X,r[7]=y*v+w*E+S*D+_*q,r[11]=y*M+w*R+S*F+_*Y,r[15]=y*A+w*C+S*O+_*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],c=t[5],a=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],m=t[3],g=t[7],p=t[11],x=t[15],y=a*f-l*d,w=c*f-l*h,S=c*d-a*h,_=o*f-l*u,b=o*d-a*u,v=o*h-c*u;return e*(g*y-p*w+x*S)-n*(m*y-p*_+x*b)+i*(m*w-g*_+x*v)-r*(m*S-g*b+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],c=t[9],a=t[2],l=t[6],u=t[10];return e*(o*u-c*l)-n*(r*u-c*a)+i*(r*l-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],c=t[5],a=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],m=t[12],g=t[13],p=t[14],x=t[15],y=e*c-n*o,w=e*a-i*o,S=e*l-r*o,_=n*a-i*c,b=n*l-r*c,v=i*l-r*a,M=u*g-h*m,A=u*p-d*m,T=u*x-f*m,E=h*p-d*g,R=h*x-f*g,C=d*x-f*p,I=y*C-w*R+S*E+_*T-b*A+v*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return t[0]=(c*C-a*R+l*E)*D,t[1]=(i*R-n*C-r*E)*D,t[2]=(g*v-p*b+x*_)*D,t[3]=(d*b-h*v-f*_)*D,t[4]=(a*T-o*C-l*A)*D,t[5]=(e*C-i*T+r*A)*D,t[6]=(p*S-m*v-x*w)*D,t[7]=(u*v-d*S+f*w)*D,t[8]=(o*R-c*T+l*M)*D,t[9]=(n*T-e*R-r*M)*D,t[10]=(m*b-g*S+x*y)*D,t[11]=(h*S-u*b-f*y)*D,t[12]=(c*A-o*E-a*M)*D,t[13]=(e*E-n*A+i*M)*D,t[14]=(g*w-m*_-p*y)*D,t[15]=(u*_-h*w+d*y)*D,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,c=t.y,a=t.z,l=r*o,u=r*c;return this.set(l*o+n,l*c-i*a,l*a+i*c,0,l*c+i*a,u*c+n,u*a-i*o,0,l*a-i*c,u*a+i*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,c=e._z,a=e._w,l=r+r,u=o+o,h=c+c,d=r*l,f=r*u,m=r*h,g=o*u,p=o*h,x=c*h,y=a*l,w=a*u,S=a*h,_=n.x,b=n.y,v=n.z;return i[0]=(1-(g+x))*_,i[1]=(f+S)*_,i[2]=(m-w)*_,i[3]=0,i[4]=(f-S)*b,i[5]=(1-(d+x))*b,i[6]=(p+y)*b,i[7]=0,i[8]=(m+w)*v,i[9]=(p-y)*v,i[10]=(1-(d+g))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=js.set(i[0],i[1],i[2]).length(),c=js.set(i[4],i[5],i[6]).length(),a=js.set(i[8],i[9],i[10]).length();r<0&&(o=-o),pi.copy(this);let l=1/o,u=1/c,h=1/a;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,e.setFromRotationMatrix(pi),n.x=o,n.y=c,n.z=a,this}makePerspective(t,e,n,i,r,o,c=li,a=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),m,g;if(a)m=r/(o-r),g=o*r/(o-r);else if(c===li)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(c===dr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,c=li,a=!1){let l=this.elements,u=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),m,g;if(a)m=1/(o-r),g=o/(o-r);else if(c===li)m=-2/(o-r),g=-(o+r)/(o-r);else if(c===dr)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ml.prototype.isMatrix4=!0;var he=Ml,js=new G,pi=new he,vm=new G(0,0,0),_m=new G(1,1,1),as=new G,ca=new G,$n=new G,ff=new he,df=new Vn,Kn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],c=i[8],a=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,f),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(c,f));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ff,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return df.setFromEuler(this),this.setFromQuaternion(df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ym=0,pf=new G,Qs=new Vn,qi=new he,ha=new G,Vr=new G,bm=new G,Sm=new Vn,mf=new G(1,0,0),gf=new G(0,1,0),xf=new G(0,0,1),vf={type:"added"},Mm={type:"removed"},tr={type:"childadded",child:null},$c={type:"childremoved",child:null},Jc=!0,Kc=!0,Ge=class s extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new G,e=new Kn,n=new Vn,i=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new ue}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Jc,this.matrixWorldAutoUpdate=Kc,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(mf,t)}rotateY(t){return this.rotateOnAxis(gf,t)}rotateZ(t){return this.rotateOnAxis(xf,t)}translateOnAxis(t,e){return pf.copy(t).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mf,t)}translateY(t){return this.translateOnAxis(gf,t)}translateZ(t){return this.translateOnAxis(xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ha.copy(t):ha.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Vr,ha,this.up):qi.lookAt(ha,Vr,this.up),this.quaternion.setFromRotationMatrix(qi),i&&(qi.extractRotation(i.matrixWorld),Qs.setFromRotationMatrix(qi),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vf),tr.child=t,this.dispatchEvent(tr),tr.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mm),$c.child=t,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vf),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,bm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,Sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(c=>({...c})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,u=a.length;l<u;l++){let h=a[l];r(t.shapes,h)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(r(t.materials,this.material[a]));i.material=c}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];i.animations.push(r(t.animations,a))}}if(e){let c=o(t.geometries),a=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(c){let a=[];for(let l in c){let u=c[l];delete u.metadata,a.push(u)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc=t}};Ge.DEFAULT_UP=new G(0,1,0);var Fn=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},wm={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),x=this._getHandJoint(l,g);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(c.matrix.fromArray(i.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,i.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(i.linearVelocity)):c.hasLinearVelocity=!1,i.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(i.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(wm)))}return c!==null&&(c.visible=i!==null),a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Es={h:0,s:0,l:0};function jc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Pe.workingColorSpace){if(t=fm(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=jc(o,r,t+1/3),this.g=jc(o,r,t),this.b=jc(o,r,t-1/3)}return Pe.colorSpaceToWorking(this,i),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],c=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=Dd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return Pe.workingToColorSpace(Un.copy(this),t),Math.round(Me(Un.r*255,0,255))*65536+Math.round(Me(Un.g*255,0,255))*256+Math.round(Me(Un.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(Un.copy(this),e);let n=Un.r,i=Un.g,r=Un.b,o=Math.max(n,i,r),c=Math.min(n,i,r),a,l,u=(c+o)/2;if(c===o)a=0,l=0;else{let h=o-c;switch(l=u<=.5?h/(o+c):h/(2-o-c),o){case n:a=(i-r)/h+(i<r?6:0);break;case i:a=(r-n)/h+2;break;case r:a=(n-i)/h+4;break}a/=6}return t.h=a,t.s=l,t.l=u,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=dn){Pe.workingToColorSpace(Un.copy(this),t);let e=Un.r,n=Un.g,i=Un.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Es),mi.s===0&&(mi.h=Es.h),Es.s===0&&(Es.h=mi.h);let n=Wc(mi.h,Es.h,e),i=Wc(mi.s,Es.s,e),r=Wc(mi.l,Es.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new qt;qt.NAMES=Dd;var ci=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new G,Xi=new G,Qc=new G,Yi=new G,er=new G,nr=new G,_f=new G,th=new G,eh=new G,nh=new G,ih=new ye,sh=new ye,rh=new ye,so=class s{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gi.subVectors(t,e),i.cross(gi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){gi.subVectors(i,e),Xi.subVectors(n,e),Qc.subVectors(t,e);let o=gi.dot(gi),c=gi.dot(Xi),a=gi.dot(Qc),l=Xi.dot(Xi),u=Xi.dot(Qc),h=o*l-c*c;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*a-c*u)*d,m=(o*u-c*a)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,n,i,r,o,c,a){return this.getBarycoord(t,e,n,i,Yi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Yi.x),a.addScaledVector(o,Yi.y),a.addScaledVector(c,Yi.z),a)}static getInterpolatedAttribute(t,e,n,i,r,o){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(t,e),sh.fromBufferAttribute(t,n),rh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ih,r.x),o.addScaledVector(sh,r.y),o.addScaledVector(rh,r.z),o}static isFrontFacing(t,e,n,i){return gi.subVectors(n,e),Xi.subVectors(t,e),gi.cross(Xi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),gi.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,c;er.subVectors(i,n),nr.subVectors(r,n),th.subVectors(t,n);let a=er.dot(th),l=nr.dot(th);if(a<=0&&l<=0)return e.copy(n);eh.subVectors(t,i);let u=er.dot(eh),h=nr.dot(eh);if(u>=0&&h<=u)return e.copy(i);let d=a*h-u*l;if(d<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),e.copy(n).addScaledVector(er,o);nh.subVectors(t,r);let f=er.dot(nh),m=nr.dot(nh);if(m>=0&&f<=m)return e.copy(r);let g=f*l-a*m;if(g<=0&&l>=0&&m<=0)return c=l/(l-m),e.copy(n).addScaledVector(nr,c);let p=u*m-f*h;if(p<=0&&h-u>=0&&f-m>=0)return _f.subVectors(r,i),c=(h-u)/(h-u+(f-m)),e.copy(i).addScaledVector(_f,c);let x=1/(p+g+d);return o=g*x,c=d*x,e.copy(n).addScaledVector(er,o).addScaledVector(nr,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)t.isMesh===!0?t.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Hr),fa.subVectors(this.max,Hr),ir.subVectors(t.a,Hr),sr.subVectors(t.b,Hr),rr.subVectors(t.c,Hr),!oh(Tm,ir,sr,rr,fa)))return!1;ls.subVectors(sr,ir),cs.subVectors(rr,sr),Cs.subVectors(ir,rr);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Cs.z,Cs.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Cs.z,0,-Cs.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Cs.y,Cs.x,0];return oh(e,ir,sr,rr,fa)?(da.crossVectors(ls,cs),e=[da.x,da.y,da.z],oh(e,ir,sr,rr,fa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new G,new G,new G,new G,new G,new G,new G,new G],xi=new G,ua=new jn,ir=new G,sr=new G,rr=new G,ls=new G,cs=new G,Cs=new G,Hr=new G,fa=new G,da=new G,Rs=new G,Tm=[1,0,0,0,1,0,0,0,1];function oh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Rs.fromArray(s,r);let c=i.x*Math.abs(Rs.x)+i.y*Math.abs(Rs.y)+i.z*Math.abs(Rs.z),a=t.dot(Rs),l=e.dot(Rs),u=n.dot(Rs);if(Math.max(-Math.max(a,l,u),Math.min(a,l,u))>c)return!1}return!0}var fn=new G,pa=new pt,Am=0,ee=class extends Pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Am++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cd,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=t!==void 0?eu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):dm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pm(t,this.array)}};var ro=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var oo=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Em=new jn,Wr=new G,ah=new G,Qn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Em.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Wr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(ah)),this.expandByPoint(Wr.copy(t.center).sub(ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cm=0,ai=new he,lh=new Ge,or=new G,Jn=new jn,qr=new jn,Ai=new G,ma=new G,ga=new G,fe=class s extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cm(t)?oo:ro)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return lh.lookAt(t),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,Jn.min),ga.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let c=e[r];qr.setFromBufferAttribute(c),this.morphTargetsRelative?(ma.addVectors(Jn.min,qr.min),ga.addVectors(Jn.max,qr.max),Jn.expandByPoint(ma),Jn.expandByPoint(ga)):(Jn.expandByPoint(qr.min),Jn.expandByPoint(qr.max))}Jn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ai.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ai));if(e)for(let r=0,o=e.length;r<o;r++){let c=e[r],a=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)Ai.fromBufferAttribute(c,l),a&&(or.fromBufferAttribute(t,l),Ai.add(or)),i=Math.max(i,n.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)c[A]=new G,a[A]=new G;let u=new G,h=new G,d=new G,f=new pt,m=new pt,g=new pt,p=new G,x=new G;function y(A,T,E){l[A]=l[T]=l[E]=1,u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,E),f.fromBufferAttribute(r,A),m.fromBufferAttribute(r,T),g.fromBufferAttribute(r,E),h.sub(u),d.sub(u),m.sub(f),g.sub(f);let R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(p.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(R),x.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(R),c[A].add(p),c[T].add(p),c[E].add(p),a[A].add(x),a[T].add(x),a[E].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,T=w.length;A<T;++A){let E=w[A],R=E.start,C=E.count;for(let I=R,D=Math.min(t.count,R+C);I<D;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new G,_=new G,b=new G,v=new G;function M(A){b.fromBufferAttribute(i,A),v.copy(b);let T=c[A];S.copy(T),S.sub(b.multiplyScalar(b.dot(T))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),_.crossVectors(v,T);let R=_.dot(a[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,R)}for(let A=0,T=n.count;A<T;++A)l[A]&&M(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new G,r=new G,o=new G,c=new G,a=new G,l=new G,u=new G,h=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),g=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),c.fromBufferAttribute(n,m),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),c.add(u),a.add(u),l.add(u),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ai.fromBufferAttribute(t,e),Ai.normalize(),t.setXYZ(e,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function t(c,a){let l=c.array,u=c.itemSize,h=c.normalized,d=new l.constructor(a.length*u),f=0,m=0;for(let g=0,p=a.length;g<p;g++){c.isInterleavedBufferAttribute?f=a[g]*c.data.stride+c.offset:f=a[g]*u;for(let x=0;x<u;x++)d[m++]=l[f++]}return new ee(d,u,h)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let c in i){let a=i[c],l=t(a,n);e.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let a=[],l=r[c];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=t(d,n);a.push(f)}e.morphAttributes[c]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(t[l]=a[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},r=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(i[a]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ch=new G,Rm=new G,Im=new ue,vi=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ch.subVectors(n,e).cross(Rm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ch),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Im.getNormalMatrix(t),i=this.coplanarPoint(ch).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pm=0,ji=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Ar,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Uh,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let c in r){let a=r[c];delete a.metadata,o.push(a)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $i=new G,hh=new G,xa=new G,va=new G,Ds=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){hh.copy(t).add(e).multiplyScalar(.5),xa.copy(e).sub(t).normalize(),va.copy(this.origin).sub(hh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xa),c=va.dot(this.direction),a=-va.dot(xa),l=va.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*a-c,d=o*c-a,m=r*u,h>=0)if(d>=-m)if(d<=m){let g=1/u;h*=g,d*=g,f=h*(h+o*d+2*c)+d*(o*h+d+2*a)+l}else d=r,h=Math.max(0,-(o*d+c)),f=-h*h+d*(d+2*a)+l;else d=-r,h=Math.max(0,-(o*d+c)),f=-h*h+d*(d+2*a)+l;else d<=-m?(h=Math.max(0,-(-o*r+c)),d=h>0?-r:Math.min(Math.max(-r,-a),r),f=-h*h+d*(d+2*a)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-a),r),f=d*(d+2*a)+l):(h=Math.max(0,-(o*r+c)),d=h>0?r:Math.min(Math.max(-r,-a),r),f=-h*h+d*(d+2*a)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+c)),f=-h*h+d*(d+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(hh).addScaledVector(xa,d),f}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),i=$i.dot($i)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),c=n-o,a=n+o;return a<0?null:c<0?this.at(a,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,c,a,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(c=(t.min.z-d.z)*h,a=(t.max.z-d.z)*h):(c=(t.max.z-d.z)*h,a=(t.min.z-d.z)*h),n>a||c>i)||((c>n||n!==n)&&(n=c),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,c=this.direction,a=c.x,l=c.y,u=c.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,m=e.x-o.x,g=e.y-o.y,p=e.z-o.z,x=n.x-o.x,y=n.y-o.y,w=n.z-o.z,S=Math.abs(a),_=Math.abs(l),b=Math.abs(u),v,M,A,T,E,R,C,I,D,F,O,X;if(S>=_&&S>=b?(A=a,R=h,D=m,X=x,a>=0?(v=l,M=u,T=d,E=f,C=g,I=p,F=y,O=w):(v=u,M=l,T=f,E=d,C=p,I=g,F=w,O=y)):_>=b?(A=l,R=d,D=g,X=y,l>=0?(v=u,M=a,T=f,E=h,C=p,I=m,F=w,O=x):(v=a,M=u,T=h,E=f,C=m,I=p,F=x,O=w)):(A=u,R=f,D=p,X=w,u>=0?(v=a,M=l,T=h,E=d,C=m,I=g,F=x,O=y):(v=l,M=a,T=d,E=h,C=g,I=m,F=y,O=x)),A===0)return null;let q=v/A,Y=M/A,nt=1/A,ut=T-q*R,at=E-Y*R,V=C-q*D,Q=I-Y*D,ht=F-q*X,It=O-Y*X,ot=ht*Q-It*V,Mt=ut*It-at*ht,re=V*at-Q*ut;if(i){if(ot<0||Mt<0||re<0)return null}else if((ot<0||Mt<0||re<0)&&(ot>0||Mt>0||re>0))return null;let wt=ot+Mt+re;if(wt===0)return null;let Vt=nt*(ot*R+Mt*D+re*X);return(wt>0?Vt<0:Vt>0)?null:this.at(Vt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yf=new he,Is=new Ds,_a=new Qn,bf=new G,ya=new G,ba=new G,Sa=new G,Sf=new G,Mf=new G,wf=new G,Ma=new pt,wa=new pt,Ta=new pt,uh=new ye,Aa=new ye,Tf=new G,Ea=new G,jt=class extends Ge{constructor(t=new fe,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],c=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){Aa.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=a[l];h!==0&&(uh.fromBufferAttribute(o[l],e),c?Aa.addScaledVector(uh,h):Aa.addScaledVector(uh.sub(n),h))}n.add(Aa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(_a.containsPoint(Is.origin)===!1&&(Is.intersectSphere(_a,bf)===null||Is.origin.distanceToSquared(bf)>(t.far-t.near)**2))&&(yf.copy(r).invert(),Is.copy(t.ray).applyMatrix4(yf),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,c=r.index,a=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(c!==null)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let p=d[m],x=o[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let S=y,_=w;S<_;S+=3){let b=c.getX(S),v=c.getX(S+1),M=c.getX(S+2);i=Ca(this,x,t,n,l,u,h,b,v,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let p=m,x=g;p<x;p+=3){let y=c.getX(p),w=c.getX(p+1),S=c.getX(p+2);i=Ca(this,o,t,n,l,u,h,y,w,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(a!==void 0)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let p=d[m],x=o[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let S=y,_=w;S<_;S+=3){let b=S,v=S+1,M=S+2;i=Ca(this,x,t,n,l,u,h,b,v,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let p=m,x=g;p<x;p+=3){let y=p,w=p+1,S=p+2;i=Ca(this,o,t,n,l,u,h,y,w,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Lm(s,t,e,n,i,r,o,c){let a;if(t.side===xn?a=n.intersectTriangle(o,r,i,!0,c):a=n.intersectTriangle(i,r,o,t.side===vs,c),a===null)return null;Ea.copy(c),Ea.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Ea);return l<e.near||l>e.far?null:{distance:l,point:Ea.clone(),object:s}}function Ca(s,t,e,n,i,r,o,c,a,l){s.getVertexAttribute("position",c,ya),s.getVertexAttribute("position",a,ba),s.getVertexAttribute("position",l,Sa);let u=Lm(s,t,e,n,ya,ba,Sa,Tf);if(u){let h=new G;so.getBarycoord(Tf,ya,ba,Sa,h),i&&(s.getVertexAttribute("uv",c,Ma),s.getVertexAttribute("uv",a,wa),s.getVertexAttribute("uv",l,Ta),u.uv=new pt().addScaledVector(Ma,h.x).addScaledVector(wa,h.y).addScaledVector(Ta,h.z)),r&&(s.getVertexAttribute("uv1",c,Ma),s.getVertexAttribute("uv1",a,wa),s.getVertexAttribute("uv1",l,Ta),u.uv1=new pt().addScaledVector(Ma,h.x).addScaledVector(wa,h.y).addScaledVector(Ta,h.z)),o&&(s.getVertexAttribute("normal",c,Sf),s.getVertexAttribute("normal",a,Mf),s.getVertexAttribute("normal",l,wf),u.normal=new G().addScaledVector(Sf,h.x).addScaledVector(Mf,h.y).addScaledVector(wf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:c,b:a,c:l,normal:new G,materialIndex:0};so.getNormal(ya,ba,Sa,d.normal),u.face=d,u.barycoord=h}return u}var Xr=new ye,Af=new ye,Ef=new ye,Cf=new ye,Yr=new ye,Ra=new G,fh=new Qn,Rf=new he,dh=new Ds,ao=class extends jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vh,this.bindMatrix=new he,this.bindMatrixInverse=new he,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new jn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ra),this.boundingSphere.expandByPoint(Ra)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fh.copy(this.boundingSphere),fh.applyMatrix4(i),t.ray.intersectsSphere(fh)!==!1&&(Rf.copy(i).invert(),dh.copy(t.ray).applyMatrix4(Rf),!(this.boundingBox!==null&&dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,dh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Yr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Yr),n.x=Yr.x,n.y=Yr.y,n.z=Yr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ye,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Af.fromBufferAttribute(i.attributes.skinIndex,t),Ef.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Xr.copy(e),e.set(0,0,0,0)):(Xr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Xr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Ef.getComponent(r);if(o!==0){let c=Af.getComponent(r);Cf.copy(Xr).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),e.addScaledVector(Cf,o)}}return e.isVector4&&(e.w=Xr.w),e.applyMatrix4(this.bindMatrixInverse)}},vr=class extends Ge{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qi=class extends Cn{constructor(t=null,e=1,n=1,i,r,o,c,a,l=en,u=en,h,d){super(null,o,c,a,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},If=new he,Dm=new he,lo=class s{constructor(t=[],e=[]){this.uuid=Hs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new he)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new he;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let c=t[r]?t[r].matrixWorld:Dm;If.multiplyMatrices(c,e[r]),If.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Qi(e,t,t,Xn,qn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(ne("Skeleton: No bone found with UUID:",r),o=new vr),this.bones.push(o),this.boneInverses.push(new he().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let c=n[i];t.boneInverses.push(c.toArray())}return t}},Ze=class extends ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ar=new he,Pf=new he,Ia=[],Lf=new jn,Nm=new he,Zr=new jt,$r=new Qn,Mn=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ze(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Nm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),Lf.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(Lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),$r.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let c=0;c<n.length;c++)n[c]=i[o+c]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),t.ray.intersectsSphere($r)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ar),Pf.multiplyMatrices(n,ar),Zr.matrixWorld=Pf,Zr.raycast(t,Ia);for(let o=0,c=Ia.length;o<c;o++){let a=Ia[o];a.instanceId=r,a.object=this,e.push(a)}Ia.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ze(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(i*this.count),i,this.count,Rl,qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=i*t;return r[a]=c,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ps=new Qn,Um=new pt(.5,.5),Pa=new G,us=class{constructor(t=new vi,e=new vi,n=new vi,i=new vi,r=new vi,o=new vi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(i),c[4].copy(r),c[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li,n=!1){let i=this.planes,r=t.elements,o=r[0],c=r[1],a=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],g=r[9],p=r[10],x=r[11],y=r[12],w=r[13],S=r[14],_=r[15];if(i[0].setComponents(l-o,f-u,x-m,_-y).normalize(),i[1].setComponents(l+o,f+u,x+m,_+y).normalize(),i[2].setComponents(l+c,f+h,x+g,_+w).normalize(),i[3].setComponents(l-c,f-h,x-g,_-w).normalize(),n)i[4].setComponents(a,d,p,S).normalize(),i[5].setComponents(l-a,f-d,x-p,_-S).normalize();else if(i[4].setComponents(l-a,f-d,x-p,_-S).normalize(),e===li)i[5].setComponents(l+a,f+d,x+p,_+S).normalize();else if(e===dr)i[5].setComponents(a,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);let e=Um.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Pa.x=i.normal.x>0?t.max.x:t.min.x,Pa.y=i.normal.y>0?t.max.y:t.min.y,Pa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Df=new he,el=class s{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Df.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new us),n[i].setFromProjectionMatrix(Df,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new us),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var nl=class extends ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nf=new he,Mh=new Ds,La=new Qn,Da=new G,Hn=class extends Ge{constructor(t=new fe,e=new nl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(i),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;Nf.copy(i).invert(),Mh.copy(t.ray).applyMatrix4(Nf);let c=r/i.getMaxScaleOnAxis(),a=c*c,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,g=f;m<g;m++){let p=l.getX(m);Da.fromBufferAttribute(h,p),Uf(Da,p,a,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,g=f;m<g;m++)Da.fromBufferAttribute(h,m),Uf(Da,m,a,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Uf(s,t,e,n,i,r,o){let c=Mh.distanceSqToPoint(s);if(c<e){let a=new G;Mh.closestPointToPoint(s,a),a.applyMatrix4(n);let l=i.ray.origin.distanceTo(a);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var co=class extends Cn{constructor(t=[],e=ts,n,i,r,o,c,a,l,u){super(t,e,n,i,r,o,c,a,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ho=class extends Cn{constructor(t,e,n,i,r,o,c,a,l){super(t,e,n,i,r,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends Cn{constructor(t,e,n=ni,i,r,o,c=en,a=en,l,u=Ii,h=1){if(u!==Ii&&u!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,r,o,c,a,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},uo=class extends _i{constructor(t,e=ni,n=ts,i,r,o=en,c=en,a,l=Ii){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,i,r,o,c,a,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fo=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_r=class s extends fe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let c=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let a=[],l=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(a),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2));function m(g,p,x,y,w,S,_,b,v,M,A){let T=S/v,E=_/M,R=S/2,C=_/2,I=b/2,D=v+1,F=M+1,O=0,X=0,q=new G;for(let Y=0;Y<F;Y++){let nt=Y*E-C;for(let ut=0;ut<D;ut++){let at=ut*T-R;q[g]=at*y,q[p]=nt*w,q[x]=I,l.push(q.x,q.y,q.z),q[g]=0,q[p]=0,q[x]=b>0?1:-1,u.push(q.x,q.y,q.z),h.push(ut/v),h.push(1-Y/M),O+=1}}for(let Y=0;Y<M;Y++)for(let nt=0;nt<v;nt++){let ut=d+nt+D*Y,at=d+nt+D*(Y+1),V=d+(nt+1)+D*(Y+1),Q=d+(nt+1)+D*Y;a.push(ut,at,Q),a.push(at,V,Q),X+=6}c.addGroup(f,X,A),f+=X,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Li=class s extends fe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],c=[],a=[],l=[],u=e/2,h=Math.PI/2*t,d=e,f=2*h+d,m=n*2+r,g=i+1,p=new G,x=new G;for(let y=0;y<=m;y++){let w=0,S=0,_=0,b=0;if(y<=n){let A=y/n,T=A*Math.PI/2;S=-u-t*Math.cos(T),_=t*Math.sin(T),b=-t*Math.cos(T),w=A*h}else if(y<=n+r){let A=(y-n)/r;S=-u+A*e,_=t,b=0,w=h+A*d}else{let A=(y-n-r)/n,T=A*Math.PI/2;S=u+t*Math.sin(T),_=t*Math.cos(T),b=t*Math.sin(T),w=h+d+A*h}let v=Math.max(0,Math.min(1,w/f)),M=0;y===0?M=-.5/i:y===m&&(M=.5/i);for(let A=0;A<=i;A++){let T=A/i,E=T*Math.PI*2,R=Math.sin(E),C=Math.cos(E);x.x=-_*C,x.y=S,x.z=_*R,c.push(x.x,x.y,x.z),p.set(-_*C,b,_*R),p.normalize(),a.push(p.x,p.y,p.z),l.push(T+M,v)}if(y>0){let A=(y-1)*g;for(let T=0;T<i;T++){let E=A+T,R=A+T+1,C=y*g+T,I=y*g+T+1;o.push(E,R,C),o.push(R,I,C)}}}this.setIndex(o),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},fs=class s extends fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],c=[],a=[],l=new G,u=new pt;o.push(0,0,0),c.push(0,0,1),a.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),c.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,a.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},sn=class s extends fe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:a};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,g=[],p=n/2,x=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(f,2));function y(){let S=new G,_=new G,b=0,v=(e-t)/n;for(let M=0;M<=r;M++){let A=[],T=M/r,E=T*(e-t)+t;for(let R=0;R<=i;R++){let C=R/i,I=C*a+c,D=Math.sin(I),F=Math.cos(I);_.x=E*D,_.y=-T*n+p,_.z=E*F,h.push(_.x,_.y,_.z),S.set(D,v,F).normalize(),d.push(S.x,S.y,S.z),f.push(C,1-T),A.push(m++)}g.push(A)}for(let M=0;M<i;M++)for(let A=0;A<r;A++){let T=g[A][M],E=g[A+1][M],R=g[A+1][M+1],C=g[A][M+1];(t>0||A!==0)&&(u.push(T,E,C),b+=3),(e>0||A!==r-1)&&(u.push(E,R,C),b+=3)}l.addGroup(x,b,0),x+=b}function w(S){let _=m,b=new pt,v=new G,M=0,A=S===!0?t:e,T=S===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,p*T,0),d.push(0,T,0),f.push(.5,.5),m++;let E=m;for(let R=0;R<=i;R++){let I=R/i*a+c,D=Math.cos(I),F=Math.sin(I);v.x=A*F,v.y=p*T,v.z=A*D,h.push(v.x,v.y,v.z),d.push(0,T,0),b.x=D*.5+.5,b.y=F*.5*T+.5,f.push(b.x,b.y),m++}for(let R=0;R<i;R++){let C=_+R,I=E+R;S===!0?u.push(I,I+1,C):u.push(I+1,I,C),M+=3}l.addGroup(x,M,S===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ns=class s extends sn{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,c=Math.PI*2){super(0,t,e,n,i,r,o,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:c}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},po=class s extends fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];c(i),l(n),u(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function c(y){let w=new G,S=new G,_=new G;for(let b=0;b<e.length;b+=3)f(e[b+0],w),f(e[b+1],S),f(e[b+2],_),a(w,S,_,y)}function a(y,w,S,_){let b=_+1,v=[];for(let M=0;M<=b;M++){v[M]=[];let A=y.clone().lerp(S,M/b),T=w.clone().lerp(S,M/b),E=b-M;for(let R=0;R<=E;R++)R===0&&M===b?v[M][R]=A:v[M][R]=A.clone().lerp(T,R/E)}for(let M=0;M<b;M++)for(let A=0;A<2*(b-M)-1;A++){let T=Math.floor(A/2);A%2===0?(d(v[M][T+1]),d(v[M+1][T]),d(v[M][T])):(d(v[M][T+1]),d(v[M+1][T+1]),d(v[M+1][T]))}}function l(y){let w=new G;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(y),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function u(){let y=new G;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let S=p(y)/2/Math.PI+.5,_=x(y)/Math.PI+.5;o.push(S,1-_)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){let w=o[y+0],S=o[y+2],_=o[y+4],b=Math.max(w,S,_),v=Math.min(w,S,_);b>.9&&v<.1&&(w<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),_<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,w){let S=y*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function m(){let y=new G,w=new G,S=new G,_=new G,b=new pt,v=new pt,M=new pt;for(let A=0,T=0;A<r.length;A+=9,T+=6){y.set(r[A+0],r[A+1],r[A+2]),w.set(r[A+3],r[A+4],r[A+5]),S.set(r[A+6],r[A+7],r[A+8]),b.set(o[T+0],o[T+1]),v.set(o[T+2],o[T+3]),M.set(o[T+4],o[T+5]),_.copy(y).add(w).add(S).divideScalar(3);let E=p(_);g(b,T+0,y,E),g(v,T+2,w,E),g(M,T+4,S,E)}}function g(y,w,S,_){_<0&&y.x===1&&(o[w]=y.x-1),S.x===0&&S.z===0&&(o[w]=_/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let c=0,a=r-1,l;for(;c<=a;)if(i=Math.floor(c+(a-c)/2),l=n[i]-o,l<0)c=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),c=this.getPoint(r),a=e||(o.isVector2?new pt:new G);return a.copy(c).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,i=[],r=[],o=[],c=new G,a=new he;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),c.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],c),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),c.crossVectors(i[f-1],i[f]),c.length()>Number.EPSILON){c.normalize();let m=Math.acos(Me(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(a.makeRotationAxis(c,m))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Me(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(c.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(a.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends ti{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,c=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=c,this.aRotation=a}getPoint(t,e=new pt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let c=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=a-this.aX,f=l-this.aY;a=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},il=class extends yr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nu(){let s=0,t=0,e=0,n=0;function i(r,o,c,a){s=r,t=c,e=-3*r+3*o-2*c-a,n=2*r-2*o+c+a}return{initCatmullRom:function(r,o,c,a,l){i(o,c,l*(c-r),l*(a-o))},initNonuniformCatmullRom:function(r,o,c,a,l,u,h){let d=(o-r)/l-(c-r)/(l+u)+(c-o)/u,f=(c-o)/u-(a-o)/(u+h)+(a-c)/h;d*=u,f*=u,i(o,c,d,f)},calc:function(r){let o=r*r,c=o*r;return s+t*r+e*o+n*c}}}var Ff=new G,Of=new G,ph=new nu,mh=new nu,gh=new nu,Wn=class extends ti{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new G){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,c=Math.floor(o),a=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:a===0&&c===r-1&&(c=r-2,a=1);let l,u;this.closed||c>0?l=i[(c-1)%r]:(Of.subVectors(i[0],i[1]).add(i[0]),l=Of);let h=i[c%r],d=i[(c+1)%r];if(this.closed||c+2<r?u=i[(c+2)%r]:(Ff.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Ff),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),ph.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,g,p),mh.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,g,p),gh.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,g,p)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),mh.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),gh.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(ph.calc(a),mh.calc(a),gh.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new G().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zf(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,c=s*s,a=s*c;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*c+r*s+e}function Fm(s,t){let e=1-s;return e*e*t}function Om(s,t){return 2*(1-s)*s*t}function zm(s,t){return s*s*t}function Kr(s,t,e,n){return Fm(s,t)+Om(s,e)+zm(s,n)}function Bm(s,t){let e=1-s;return e*e*e*t}function km(s,t){let e=1-s;return 3*e*e*s*t}function Gm(s,t){return 3*(1-s)*s*s*t}function Vm(s,t){return s*s*s*t}function jr(s,t,e,n,i){return Bm(s,t)+km(s,e)+Gm(s,n)+Vm(s,i)}var mo=class extends ti{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){let n=e,i=this.v0,r=this.v1,o=this.v2,c=this.v3;return n.set(jr(t,i.x,r.x,o.x,c.x),jr(t,i.y,r.y,o.y,c.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sl=class extends ti{constructor(t=new G,e=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,o=this.v2,c=this.v3;return n.set(jr(t,i.x,r.x,o.x,c.x),jr(t,i.y,r.y,o.y,c.y),jr(t,i.z,r.z,o.z,c.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends ti{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends ti{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends ti{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,i.x,r.x,o.x),Kr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends ti{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,i.x,r.x,o.x),Kr(t,i.y,r.y,o.y),Kr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),c=r-o,a=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(zf(c,a.x,l.x,u.x,h.x),zf(c,a.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new pt().fromArray(i))}return this}},ol=Object.freeze({__proto__:null,ArcCurve:il,CatmullRomCurve3:Wn,CubicBezierCurve:mo,CubicBezierCurve3:sl,EllipseCurve:yr,LineCurve:go,LineCurve3:rl,QuadraticBezierCurve:xo,QuadraticBezierCurve3:vo,SplineCurve:_o}),al=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,c=this.curves[r],a=c.getLength(),l=a===0?0:1-o/a;return c.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],c=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(c);for(let l=0;l<a.length;l++){let u=a[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ol[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},yo=class extends al{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new go(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new xo(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let c=new mo(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(r,o));return this.curves.push(c),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _o(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let c=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+c,e+a,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,c,a){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,i,r,o,c,a),this}absellipse(t,e,n,i,r,o,c,a){let l=new yr(t,e,n,i,r,o,c,a);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},br=class extends yo{constructor(t){super(t),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new yo().fromJSON(i))}return this}};function Hm(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Nd(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let c,a,l;if(n&&(r=Zm(s,t,r,e)),s.length>80*e){c=s[0],a=s[1];let u=c,h=a;for(let d=e;d<i;d+=e){let f=s[d],m=s[d+1];f<c&&(c=f),m<a&&(a=m),f>u&&(u=f),m>h&&(h=m)}l=Math.max(u-c,h-a),l=l!==0?32767/l:0}return bo(r,o,e,c,a,l,0),o}function Nd(s,t,e,n,i){let r;if(i===r1(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Bf(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Bf(o/n|0,s[o],s[o+1],r);return r&&Sr(r,r.next)&&(Mo(r),r=r.next),r}function Us(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Sr(e,e.next)||tn(e.prev,e,e.next)===0)){if(Mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bo(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Qm(s,n,i,r);let c=s;for(;s.prev!==s.next;){let a=s.prev,l=s.next;if(r?qm(s,n,i,r):Wm(s)){t.push(a.i,s.i,l.i),Mo(s),s=l.next,c=l.next;continue}if(s=l,s===c){o?o===1?(s=Xm(Us(s),t),bo(s,t,e,n,i,r,2)):o===2&&Ym(s,t,e,n,i,r):bo(Us(s),t,e,n,i,r,1);break}}}function Wm(s){let t=s.prev,e=s,n=s.next;if(tn(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,c=t.y,a=e.y,l=n.y,u=Math.min(i,r,o),h=Math.min(c,a,l),d=Math.max(i,r,o),f=Math.max(c,a,l),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&Jr(i,c,r,a,o,l,m.x,m.y)&&tn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qm(s,t,e,n){let i=s.prev,r=s,o=s.next;if(tn(i,r,o)>=0)return!1;let c=i.x,a=r.x,l=o.x,u=i.y,h=r.y,d=o.y,f=Math.min(c,a,l),m=Math.min(u,h,d),g=Math.max(c,a,l),p=Math.max(u,h,d),x=wh(f,m,t,e,n),y=wh(g,p,t,e,n),w=s.prevZ,S=s.nextZ;for(;w&&w.z>=x&&S&&S.z<=y;){if(w.x>=f&&w.x<=g&&w.y>=m&&w.y<=p&&w!==i&&w!==o&&Jr(c,u,a,h,l,d,w.x,w.y)&&tn(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=f&&S.x<=g&&S.y>=m&&S.y<=p&&S!==i&&S!==o&&Jr(c,u,a,h,l,d,S.x,S.y)&&tn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=x;){if(w.x>=f&&w.x<=g&&w.y>=m&&w.y<=p&&w!==i&&w!==o&&Jr(c,u,a,h,l,d,w.x,w.y)&&tn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=g&&S.y>=m&&S.y<=p&&S!==i&&S!==o&&Jr(c,u,a,h,l,d,S.x,S.y)&&tn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Xm(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Sr(n,i)&&Fd(n,e,e.next,i)&&So(n,i)&&So(i,n)&&(t.push(n.i,e.i,i.i),Mo(e),Mo(e.next),e=s=i),e=e.next}while(e!==s);return Us(e)}function Ym(s,t,e,n,i,r){let o=s;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&n1(o,c)){let a=Od(o,c);o=Us(o,o.next),a=Us(a,a.next),bo(o,t,e,n,i,r,0),bo(a,t,e,n,i,r,0);return}c=c.next}o=o.next}while(o!==s)}function Zm(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let c=t[r]*n,a=r<o-1?t[r+1]*n:s.length,l=Nd(s,c,a,n,!1);l===l.next&&(l.steiner=!0),i.push(e1(l))}i.sort($m);for(let r=0;r<i.length;r++)e=Jm(i[r],e);return e}function $m(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Jm(s,t){let e=Km(s,t);if(!e)return t;let n=Od(e,s);return Us(n,n.next),Us(e,e.next)}function Km(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Sr(s,e))return e;do{if(Sr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let c=o,a=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&Ud(i<l?n:r,i,a,l,i<l?r:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);So(e,s)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&jm(o,e)))&&(o=e,u=h)}e=e.next}while(e!==c);return o}function jm(s,t){return tn(s.prev,s,t.prev)<0&&tn(t.next,s,s.next)<0}function Qm(s,t,e,n){let i=s;do i.z===0&&(i.z=wh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,t1(i)}function t1(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,c=0;for(let l=0;l<e&&(c++,o=o.nextZ,!!o);l++);let a=e;for(;c>0||a>0&&o;)c!==0&&(a===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,c--):(i=o,o=o.nextZ,a--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function wh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function e1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ud(s,t,e,n,i,r,o,c){return(i-o)*(t-c)>=(s-o)*(r-c)&&(s-o)*(n-c)>=(e-o)*(t-c)&&(e-o)*(r-c)>=(i-o)*(n-c)}function Jr(s,t,e,n,i,r,o,c){return!(s===o&&t===c)&&Ud(s,t,e,n,i,r,o,c)}function n1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!i1(s,t)&&(So(s,t)&&So(t,s)&&s1(s,t)&&(tn(s.prev,s,t.prev)||tn(s,t.prev,t))||Sr(s,t)&&tn(s.prev,s,s.next)>0&&tn(t.prev,t,t.next)>0)}function tn(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Sr(s,t){return s.x===t.x&&s.y===t.y}function Fd(s,t,e,n){let i=Ua(tn(s,t,e)),r=Ua(tn(s,t,n)),o=Ua(tn(e,n,s)),c=Ua(tn(e,n,t));return!!(i!==r&&o!==c||i===0&&Na(s,e,t)||r===0&&Na(s,n,t)||o===0&&Na(e,s,n)||c===0&&Na(e,t,n))}function Na(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ua(s){return s>0?1:s<0?-1:0}function i1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Fd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function So(s,t){return tn(s.prev,s,s.next)<0?tn(s,t,s.next)>=0&&tn(s,s.prev,t)>=0:tn(s,t,s.prev)<0||tn(s,s.next,t)<0}function s1(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Od(s,t){let e=Th(s.i,s.x,s.y),n=Th(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bf(s,t,e,n){let i=Th(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Mo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Th(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function r1(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ah=class{static triangulate(t,e,n=2){return Hm(t,e,n)}},Ls=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];kf(t),Gf(n,t);let o=t.length;e.forEach(kf);for(let a=0;a<e.length;a++)i.push(o),o+=e[a].length,Gf(n,e[a]);let c=Ah.triangulate(n,i);for(let a=0;a<c.length;a+=3)r.push(c.slice(a,a+3));return r}};function kf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Gf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var wo=class s extends fe{constructor(t=new br([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let c=0,a=t.length;c<a;c++){let l=t[c];o(l)}this.setAttribute("position",new Zt(i,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(c){let a=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:o1,w,S=!1,_,b,v,M;if(x){w=x.getSpacedPoints(u),S=!0,d=!1;let st=x.isCatmullRomCurve3?x.closed:!1;_=x.computeFrenetFrames(u,st),b=new G,v=new G,M=new G}d||(p=0,f=0,m=0,g=0);let A=c.extractPoints(l),T=A.shape,E=A.holes;!Ls.isClockWise(T)&&(T=T.reverse());for(let st=0,_t=E.length;st<_t;st++){let bt=E[st];Ls.isClockWise(bt)&&(E[st]=bt.reverse())}function C(st){let bt=10000000000000001e-36,Bt=st[0];for(let Et=1;Et<=st.length;Et++){let ge=Et%st.length,$t=st[ge],Te=$t.x-Bt.x,Re=$t.y-Bt.y,Ue=Te*Te+Re*Re,W=Math.max(Math.abs($t.x),Math.abs($t.y),Math.abs(Bt.x),Math.abs(Bt.y)),hn=bt*W*W;if(Ue<=hn){st.splice(ge,1),Et--;continue}Bt=$t}}C(T),E.forEach(C);let I=E.length,D=T;for(let st=0;st<I;st++){let _t=E[st];T=T.concat(_t)}function F(st,_t,bt){return _t||se("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(_t,bt)}let O=T.length;function X(st,_t,bt){let Bt,Et,ge,$t=st.x-_t.x,Te=st.y-_t.y,Re=bt.x-st.x,Ue=bt.y-st.y,W=$t*$t+Te*Te,hn=$t*Ue-Te*Re;if(Math.abs(hn)>Number.EPSILON){let Ae=Math.sqrt(W),Ve=Math.sqrt(Re*Re+Ue*Ue),Tt=_t.x-Te/Ae,rn=_t.y+$t/Ae,ie=bt.x-Ue/Ve,le=bt.y+Re/Ve,N=((ie-Tt)*Ue-(le-rn)*Re)/($t*Ue-Te*Re);Bt=Tt+$t*N-st.x,Et=rn+Te*N-st.y;let P=Bt*Bt+Et*Et;if(P<=2)return new pt(Bt,Et);ge=Math.sqrt(P/2)}else{let Ae=!1;$t>Number.EPSILON?Re>Number.EPSILON&&(Ae=!0):$t<-Number.EPSILON?Re<-Number.EPSILON&&(Ae=!0):Math.sign(Te)===Math.sign(Ue)&&(Ae=!0),Ae?(Bt=-Te,Et=$t,ge=Math.sqrt(W)):(Bt=$t,Et=Te,ge=Math.sqrt(W/2))}return new pt(Bt/ge,Et/ge)}let q=[];for(let st=0,_t=D.length,bt=_t-1,Bt=st+1;st<_t;st++,bt++,Bt++)bt===_t&&(bt=0),Bt===_t&&(Bt=0),q[st]=X(D[st],D[bt],D[Bt]);let Y=[],nt,ut=q.concat();for(let st=0,_t=I;st<_t;st++){let bt=E[st];nt=[];for(let Bt=0,Et=bt.length,ge=Et-1,$t=Bt+1;Bt<Et;Bt++,ge++,$t++)ge===Et&&(ge=0),$t===Et&&($t=0),nt[Bt]=X(bt[Bt],bt[ge],bt[$t]);Y.push(nt),ut=ut.concat(nt)}let at;if(p===0)at=Ls.triangulateShape(D,E);else{let st=[],_t=[];for(let bt=0;bt<p;bt++){let Bt=bt/p,Et=f*Math.cos(Bt*Math.PI/2),ge=m*Math.sin(Bt*Math.PI/2)+g;for(let $t=0,Te=D.length;$t<Te;$t++){let Re=F(D[$t],q[$t],ge);Mt(Re.x,Re.y,-Et),Bt===0&&st.push(Re)}for(let $t=0,Te=I;$t<Te;$t++){let Re=E[$t];nt=Y[$t];let Ue=[];for(let W=0,hn=Re.length;W<hn;W++){let Ae=F(Re[W],nt[W],ge);Mt(Ae.x,Ae.y,-Et),Bt===0&&Ue.push(Ae)}Bt===0&&_t.push(Ue)}}at=Ls.triangulateShape(st,_t)}let V=at.length,Q=m+g;for(let st=0;st<O;st++){let _t=d?F(T[st],ut[st],Q):T[st];S?(v.copy(_.normals[0]).multiplyScalar(_t.x),b.copy(_.binormals[0]).multiplyScalar(_t.y),M.copy(w[0]).add(v).add(b),Mt(M.x,M.y,M.z)):Mt(_t.x,_t.y,0)}for(let st=1;st<=u;st++)for(let _t=0;_t<O;_t++){let bt=d?F(T[_t],ut[_t],Q):T[_t];S?(v.copy(_.normals[st]).multiplyScalar(bt.x),b.copy(_.binormals[st]).multiplyScalar(bt.y),M.copy(w[st]).add(v).add(b),Mt(M.x,M.y,M.z)):Mt(bt.x,bt.y,h/u*st)}for(let st=p-1;st>=0;st--){let _t=st/p,bt=f*Math.cos(_t*Math.PI/2),Bt=m*Math.sin(_t*Math.PI/2)+g;for(let Et=0,ge=D.length;Et<ge;Et++){let $t=F(D[Et],q[Et],Bt);Mt($t.x,$t.y,h+bt)}for(let Et=0,ge=E.length;Et<ge;Et++){let $t=E[Et];nt=Y[Et];for(let Te=0,Re=$t.length;Te<Re;Te++){let Ue=F($t[Te],nt[Te],Bt);S?Mt(Ue.x,Ue.y+w[u-1].y,w[u-1].x+bt):Mt(Ue.x,Ue.y,h+bt)}}}ht(),It();function ht(){let st=i.length/3;if(d){let _t=0,bt=O*_t;for(let Bt=0;Bt<V;Bt++){let Et=at[Bt];re(Et[2]+bt,Et[1]+bt,Et[0]+bt)}_t=u+p*2,bt=O*_t;for(let Bt=0;Bt<V;Bt++){let Et=at[Bt];re(Et[0]+bt,Et[1]+bt,Et[2]+bt)}}else{for(let _t=0;_t<V;_t++){let bt=at[_t];re(bt[2],bt[1],bt[0])}for(let _t=0;_t<V;_t++){let bt=at[_t];re(bt[0]+O*u,bt[1]+O*u,bt[2]+O*u)}}n.addGroup(st,i.length/3-st,0)}function It(){let st=i.length/3,_t=0;ot(D,_t),_t+=D.length;for(let bt=0,Bt=E.length;bt<Bt;bt++){let Et=E[bt];ot(Et,_t),_t+=Et.length}n.addGroup(st,i.length/3-st,1)}function ot(st,_t){let bt=st.length;for(;--bt>=0;){let Bt=bt,Et=bt-1;Et<0&&(Et=st.length-1);for(let ge=0,$t=u+p*2;ge<$t;ge++){let Te=O*ge,Re=O*(ge+1),Ue=_t+Bt+Te,W=_t+Et+Te,hn=_t+Et+Re,Ae=_t+Bt+Re;wt(Ue,W,hn,Ae)}}}function Mt(st,_t,bt){a.push(st),a.push(_t),a.push(bt)}function re(st,_t,bt){Vt(st),Vt(_t),Vt(bt);let Bt=i.length/3,Et=y.generateTopUV(n,i,Bt-3,Bt-2,Bt-1);Qt(Et[0]),Qt(Et[1]),Qt(Et[2])}function wt(st,_t,bt,Bt){Vt(st),Vt(_t),Vt(Bt),Vt(_t),Vt(bt),Vt(Bt);let Et=i.length/3,ge=y.generateSideWallUV(n,i,Et-6,Et-3,Et-2,Et-1);Qt(ge[0]),Qt(ge[1]),Qt(ge[3]),Qt(ge[1]),Qt(ge[2]),Qt(ge[3])}function Vt(st){i.push(a[st*3+0]),i.push(a[st*3+1]),i.push(a[st*3+2])}function Qt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return a1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let c=e[t.shapes[r]];n.push(c)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ol[i.type]().fromJSON(i)),new s(n,t.options)}},o1={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],c=t[n*3],a=t[n*3+1],l=t[i*3],u=t[i*3+1];return[new pt(r,o),new pt(c,a),new pt(l,u)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],c=t[e*3+1],a=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],m=t[i*3+2],g=t[r*3],p=t[r*3+1],x=t[r*3+2];return Math.abs(c-u)<Math.abs(o-l)?[new pt(o,1-a),new pt(l,1-h),new pt(d,1-m),new pt(g,1-x)]:[new pt(c,1-a),new pt(u,1-h),new pt(f,1-m),new pt(p,1-x)]}};function a1(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var pn=class s extends po{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Fs=class s extends fe{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Me(i,0,Math.PI*2);let r=[],o=[],c=[],a=[],l=[],u=1/e,h=new G,d=new pt,f=new G,m=new G,g=new G,p=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,f.x=x*1,f.y=-p,f.z=x*0,g.copy(f),f.normalize(),a.push(f.x,f.y,f.z);break;case t.length-1:g.normalize(),a.push(g.x,g.y,g.z);break;default:p=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,f.x=x*1,f.y=-p,f.z=x*0,m.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),a.push(f.x,f.y,f.z),g.copy(m)}for(let y=0;y<=e;y++){let w=n+y*u*i,S=Math.sin(w),_=Math.cos(w);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*S,h.y=t[b].y,h.z=t[b].x*_,o.push(h.x,h.y,h.z),d.x=y/e,d.y=b/(t.length-1),c.push(d.x,d.y);let v=a[3*b+0]*S,M=a[3*b+1],A=a[3*b+0]*_;l.push(v,M,A)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let S=w+y*t.length,_=S,b=S+t.length,v=S+t.length+1,M=S+1;r.push(_,b,M),r.push(v,M,b)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(c,2)),this.setAttribute("normal",new Zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},To=class s extends po{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},In=class s extends fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,c=Math.floor(n),a=Math.floor(i),l=c+1,u=a+1,h=t/c,d=e/a,f=[],m=[],g=[],p=[];for(let x=0;x<u;x++){let y=x*d-o;for(let w=0;w<l;w++){let S=w*h-r;m.push(S,-y,0),g.push(0,0,1),p.push(w/c),p.push(1-x/a)}}for(let x=0;x<a;x++)for(let y=0;y<c;y++){let w=y+l*x,S=y+l*(x+1),_=y+1+l*(x+1),b=y+1+l*x;f.push(w,S,b),f.push(S,_,b)}this.setIndex(f),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Os=class s extends fe{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let c=[],a=[],l=[],u=[],h=t,d=(e-t)/i,f=new G,m=new pt;for(let g=0;g<=i;g++){for(let p=0;p<=n;p++){let x=r+p/n*o;f.x=h*Math.cos(x),f.y=h*Math.sin(x),a.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}h+=d}for(let g=0;g<i;g++){let p=g*(n+1);for(let x=0;x<n;x++){let y=x+p,w=y,S=y+n+1,_=y+n+2,b=y+1;c.push(w,S,b),c.push(S,_,b)}}this.setIndex(c),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Kt=class s extends fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+c,Math.PI),l=0,u=[],h=new G,d=new G,f=[],m=[],g=[],p=[];for(let x=0;x<=n;x++){let y=[],w=x/n,S=o+w*c,_=t*Math.cos(S),b=Math.sqrt(t*t-_*_),v=0;x===0&&o===0?v=.5/e:x===n&&a===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let A=M/e,T=i+A*r;h.x=-b*Math.cos(T),h.y=_,h.z=b*Math.sin(T),m.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),p.push(A+v,1-w),y.push(l++)}u.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let w=u[x][y+1],S=u[x][y],_=u[x+1][y],b=u[x+1][y+1];(x!==0||o>0)&&f.push(w,S,b),(x!==n-1||a<Math.PI)&&f.push(S,_,b)}this.setIndex(f),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var an=class s extends fe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:c},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],u=[],h=[],d=new G,f=new G,m=new G;for(let g=0;g<=n;g++){let p=o+g/n*c;for(let x=0;x<=i;x++){let y=x/i*r;f.x=(t+e*Math.cos(p))*Math.cos(y),f.y=(t+e*Math.cos(p))*Math.sin(y),f.z=e*Math.sin(p),l.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(f,d).normalize(),u.push(m.x,m.y,m.z),h.push(x/i),h.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=i;p++){let x=(i+1)*g+p-1,y=(i+1)*(g-1)+p-1,w=(i+1)*(g-1)+p,S=(i+1)*g+p;a.push(x,y,S),a.push(y,w,S)}this.setIndex(a),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var zs=class s extends fe{constructor(t=new vo(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new G,a=new G,l=new pt,u=new G,h=[],d=[],f=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(f,2));function g(){for(let w=0;w<e;w++)p(w);p(r===!1?e:0),y(),x()}function p(w){u=t.getPointAt(w/e,u);let S=o.normals[w],_=o.binormals[w];for(let b=0;b<=i;b++){let v=b/i*Math.PI*2,M=Math.sin(v),A=-Math.cos(v);a.x=A*S.x+M*_.x,a.y=A*S.y+M*_.y,a.z=A*S.z+M*_.z,a.normalize(),d.push(a.x,a.y,a.z),c.x=u.x+n*a.x,c.y=u.y+n*a.y,c.z=u.z+n*a.z,h.push(c.x,c.y,c.z)}}function x(){for(let w=1;w<=e;w++)for(let S=1;S<=i;S++){let _=(i+1)*(w-1)+(S-1),b=(i+1)*w+(S-1),v=(i+1)*w+S,M=(i+1)*(w-1)+S;m.push(_,b,M),m.push(b,v,M)}}function y(){for(let w=0;w<=e;w++)for(let S=0;S<=i;S++)l.x=w/e,l.y=S/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ol[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ws(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Vf(i))i.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Vf(i[0])){let r=[];for(let o=0,c=i.length;o<c;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function zn(s){let t={};for(let e=0;e<s.length;e++){let n=Ws(s[e]);for(let i in n)t[i]=n[i]}return t}function Vf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function l1(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function iu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var zd={clone:Ws,merge:zn},c1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ce=class extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c1,this.fragmentShader=h1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=l1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(i.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ue().fromArray(i.value);break;case"m4":this.uniforms[n].value=new he().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ll=class extends ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mr=class extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var cl=class extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hl=class extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Fa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ds=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let c=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let c=e[1];t<c&&(n=2,r=c);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let c=n+o>>>1;t<e[c]?o=c:n=c+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends ds{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yh,endingEnd:yh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,c=i[r],a=i[o];if(c===void 0)switch(this.getSettings_().endingStart){case bh:r=t,c=2*e-n;break;case Sh:r=i.length-2,c=e+i[r]-i[r+1];break;default:r=t,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case bh:o=t,a=2*n-e;break;case Sh:o=1,a=n+i[1]-i[0];break;default:o=t-1,a=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-c),this._weightNext=l/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),g=m*m,p=g*m,x=-d*p+2*d*g-d*m,y=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*m+1,w=(-1-f)*p+(1.5+f)*g+.5*m,S=f*p-f*g;for(let _=0;_!==c;++_)r[_]=x*o[u+_]+y*o[l+_]+w*o[a+_]+S*o[h+_];return r}},fl=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,u=(n-e)/(i-e),h=1-u;for(let d=0;d!==c;++d)r[d]=o[l+d]*h+o[a+d]*u;return r}},dl=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},pl=class extends ds{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-e)/(i-e),g=1-m;for(let p=0;p!==c;++p)r[p]=o[l+p]*g+o[a+p]*m;return r}let d=c*2,f=t-1;for(let m=0;m!==c;++m){let g=o[l+m],p=o[a+m],x=f*d+m*2,y=h[x],w=h[x+1],S=t*d+m*2,_=u[S],b=u[S+1],v=f1(n,e,y,_,i);r[m]=Bd(v,g,w,b,p)}return r}};function Bd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function u1(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function f1(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let c=Bd(r,t,e,n,i)-s;if(Math.abs(c)<1e-10)break;let a=u1(r,t,e,n,i);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-c/a))}return r}var ei=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Fa(t.settings)&&(n.settings={inTangents:lr(t.settings.inTangents,Array),outTangents:lr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qr:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case _h:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Fa(this.settings)&&(Hf(this.settings.inTangents,t),Hf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Fa(this.settings)&&(Wf(this.settings.inTangents,t),Wf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let c=0;c!==r;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){se("KeyframeTrack: Time is not a valid number.",this,c,a),t=!1;break}if(o!==null&&o>a){se("KeyframeTrack: Out of order keys.",this,c,a,o),t=!1;break}o=a}if(i!==void 0&&um(i))for(let c=0,a=i.length;c!==a;++c){let l=i[c];if(isNaN(l)){se("KeyframeTrack: Value is not a valid number.",this,c,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ka,r=t.length-1,o=1;for(let c=1;c<r;++c){let a=!1,l=t[c],u=t[c+1];if(l!==u&&(c!==1||l!==t[0]))if(i)a=!0;else{let h=c*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let g=e[h+m];if(g!==e[d+m]||g!==e[f+m]){a=!0;break}}}if(a){if(c!==o){t[o]=t[c];let h=c*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let c=r*n,a=o*n,l=0;l!==n;++l)e[a+l]=e[c+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Fa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Hf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Wf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Ja;var ps=class extends ei{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Qr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends ei{constructor(t,e,n,i){super(t,e,n,i)}};ml.prototype.ValueTypeName="color";var gl=class extends ei{constructor(t,e,n,i){super(t,e,n,i)}};gl.prototype.ValueTypeName="number";var xl=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(n-e)/(i-e),l=t*c;for(let u=l+c;l!==u;l+=4)Vn.slerpFlat(r,0,o,l-c,o,l,a);return r}},Ao=class extends ei{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends ei{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Qr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends ei{constructor(t,e,n,i){super(t,e,n,i)}};vl.prototype.ValueTypeName="vector";var _l=class{constructor(t,e,n){let i=this,r=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,c),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,c),o===c&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kd=new _l,yl=class{constructor(t){this.manager=t!==void 0?t:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eo=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Co=class extends Eo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xh=new he,qf=new G,Xf=new G,bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qf.setFromMatrixPosition(t.matrixWorld),e.position.copy(qf),Xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(xh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,c=i?i.w/r.y:1,a=i?i.x/r.x:0,l=i?i.y/r.y:0;t.coordinateSystem===dr||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),e.multiply(xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oa=new G,za=new Vn,Ei=new G,Ro=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oa,za,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,za,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Oa,za,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,za,Ei.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},hs=new G,Yf=new pt,Zf=new pt,gn=class extends Ro{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(Hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,Yf,Zf),e.subVectors(Zf,Yf)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/a,e-=o.offsetY*n/l,i*=o.width/a,n*=o.height/l}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Di=class extends Ro{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,c=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,c-=u*this.view.offsetY,a=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Eh=class extends bl{constructor(){super(new Di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends Eo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Eh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xs=class extends fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var cr=-90,hr=1,wr=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gn(cr,hr,t,e);i.layers=this.layers,this.add(i);let r=new gn(cr,hr,t,e);r.layers=this.layers,this.add(r);let o=new gn(cr,hr,t,e);o.layers=this.layers,this.add(o);let c=new gn(cr,hr,t,e);c.layers=this.layers,this.add(c);let a=new gn(cr,hr,t,e);a.layers=this.layers,this.add(a);let l=new gn(cr,hr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,c,a]=e;for(let l of e)this.remove(l);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,a,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Sl=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var su="\\[\\]\\.:\\/",d1=new RegExp("["+su+"]","g"),ru="[^"+su+"]",p1="[^"+su.replace("\\.","")+"]",m1=/((?:WC+[\/:])*)/.source.replace("WC",ru),g1=/(WCOD+)?/.source.replace("WCOD",p1),x1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),v1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),_1=new RegExp("^"+m1+g1+x1+v1+"$"),y1=["material","materials","bones","map"],Ba=["__proto__","constructor","prototype"],Ch=class{constructor(t,e,n){let i=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},je=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d1,"")}static parseTrackName(t){let e=_1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);y1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===e||c.uuid===e)return c;let a=n(c.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ba.includes(n)||Ba.includes(e.objectIndex)||Ba.includes(i)||Ba.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;se("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=Ch;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dy=new Float32Array(1);var $f=new he,Io=class{constructor(t,e,n=0,i=1/0){this.ray=new Ds(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $f.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($f),this}intersectObject(t,e=!0,n=[]){return Rh(t,this,n,e),n.sort(Jf),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Rh(t[i],this,n,e);return n.sort(Jf),n}};function Jf(s,t){return s.distance-t.distance}function Rh(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,c=r.length;o<c;o++)Rh(r[o],t,e,!0)}}var uu=class uu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};uu.prototype.isMatrix2=!0;var Ih=uu;function ou(s,t,e,n){let i=b1(n);switch(e){case Zh:return s*t;case Rl:return s*t/i.components*i.byteLength;case Il:return s*t/i.components*i.byteLength;case ys:return s*t*2/i.components*i.byteLength;case Pl:return s*t*2/i.components*i.byteLength;case Fo:return s*t*3/i.components*i.byteLength;case Xn:return s*t*4/i.components*i.byteLength;case Ll:return s*t*4/i.components*i.byteLength;case Oo:case zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Bo:case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Fl:return Math.max(s,16)*Math.max(t,8)/4;case Dl:case Ul:return Math.max(s,8)*Math.max(t,8)/2;case Ol:case zl:case kl:case Gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Bl:case Go:case Vl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case $l:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case jl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case tc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ec:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ic:case sc:case rc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case oc:case ac:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Vo:case lc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function b1(s){switch(s){case On:case qh:return{byteLength:1,components:1};case Er:case Xh:case yi:return{byteLength:2,components:1};case El:case Cl:return{byteLength:2,components:4};case ni:case Al:case qn:return{byteLength:4,components:1};case Yh:case Uo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lp(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function M1(s){let t=new WeakMap;function e(a,l){let u=a.array,h=a.usage,d=u.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,u,h),a.onUploadCallback();let m;if(u instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=s.HALF_FLOAT;else if(u instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=s.SHORT;else if(u instanceof Uint32Array)m=s.UNSIGNED_INT;else if(u instanceof Int32Array)m=s.INT;else if(u instanceof Int8Array)m=s.BYTE;else if(u instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,u){let h=l.array,d=l.updateRanges;if(s.bindBuffer(u,a),d.length===0)s.bufferSubData(u,0,h);else{d.sort(i);let f=0;for(let m=1;m<d.length;m++){let g=d[f],p=d[m];p.start<=g.start+g.count+1?g.count=Math.max(g.count,p.start+p.count-g.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){let p=d[m];s.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a,l){return a.start-l.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:r,remove:o,update:c}}var w1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T1=`#ifdef USE_ALPHAHASH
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
#endif`,A1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I1=`#ifdef USE_AOMAP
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
#endif`,P1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L1=`#ifdef USE_BATCHING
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
#endif`,D1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O1=`#ifdef USE_IRIDESCENCE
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
#endif`,z1=`#ifdef USE_BUMPMAP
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,W1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,X1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Y1=`#define PI 3.141592653589793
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
} // validated`,Z1=`vec3 transformedNormal = objectNormal;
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
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q1="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ANISOTROPY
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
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
#endif`,bg=`uniform sampler2D dfgLUT;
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
}`,Sg=`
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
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
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lx=`float getShadowMask() {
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
}`,cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wx=`uniform sampler2D t2D;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform float backgroundBlurriness;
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Ix=`#if DEPTH_PACKING == 3200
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
}`,Px=`#define DISTANCE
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`uniform float scale;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,zx=`uniform vec3 diffuse;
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
}`,Bx=`#define LAMBERT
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
}`,kx=`#define LAMBERT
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
}`,Gx=`#define MATCAP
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
}`,Vx=`#define MATCAP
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
}`,Hx=`#define NORMAL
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
}`,Wx=`#define NORMAL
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
}`,qx=`#define PHONG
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
}`,Xx=`#define PHONG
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
}`,Yx=`#define STANDARD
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
}`,Zx=`#define STANDARD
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
}`,$x=`#define TOON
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
}`,Jx=`#define TOON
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
}`,Kx=`uniform float size;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,ev=`uniform float rotation;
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
}`,nv=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:w1,alphahash_pars_fragment:T1,alphamap_fragment:A1,alphamap_pars_fragment:E1,alphatest_fragment:C1,alphatest_pars_fragment:R1,aomap_fragment:I1,aomap_pars_fragment:P1,batching_pars_vertex:L1,batching_vertex:D1,begin_vertex:N1,beginnormal_vertex:U1,bsdfs:F1,iridescence_fragment:O1,bumpmap_pars_fragment:z1,clipping_planes_fragment:B1,clipping_planes_pars_fragment:k1,clipping_planes_pars_vertex:G1,clipping_planes_vertex:V1,color_fragment:H1,color_pars_fragment:W1,color_pars_vertex:q1,color_vertex:X1,common:Y1,defaultnormal_vertex:Z1,displacementmap_pars_vertex:$1,displacementmap_vertex:J1,emissivemap_fragment:K1,emissivemap_pars_fragment:j1,colorspace_fragment:Q1,colorspace_pars_fragment:tg,envmap_fragment:eg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:og,fog_pars_vertex:ag,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:fg,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:xg,lights_phong_fragment:vg,lights_phong_pars_fragment:_g,lights_physical_fragment:yg,lights_physical_pars_fragment:bg,lights_fragment_begin:Sg,lights_fragment_maps:Mg,lights_fragment_end:wg,lightprobes_pars_fragment:Tg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Rg,map_fragment:Ig,map_pars_fragment:Pg,map_particle_fragment:Lg,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Fg,morphcolor_vertex:Og,morphnormal_vertex:zg,morphtarget_pars_vertex:Bg,morphtarget_vertex:kg,normal_fragment_begin:Gg,normal_fragment_maps:Vg,normal_pars_fragment:Hg,normal_pars_vertex:Wg,normal_vertex:qg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:Jg,opaque_fragment:Kg,packing:jg,premultiplied_alpha_fragment:Qg,project_vertex:tx,dithering_fragment:ex,dithering_pars_fragment:nx,roughnessmap_fragment:ix,roughnessmap_pars_fragment:sx,shadowmap_pars_fragment:rx,shadowmap_pars_vertex:ox,shadowmap_vertex:ax,shadowmask_pars_fragment:lx,skinbase_vertex:cx,skinning_pars_vertex:hx,skinning_vertex:ux,skinnormal_vertex:fx,specularmap_fragment:dx,specularmap_pars_fragment:px,tonemapping_fragment:mx,tonemapping_pars_fragment:gx,transmission_fragment:xx,transmission_pars_fragment:vx,uv_pars_fragment:_x,uv_pars_vertex:yx,uv_vertex:bx,worldpos_vertex:Sx,background_vert:Mx,background_frag:wx,backgroundCube_vert:Tx,backgroundCube_frag:Ax,cube_vert:Ex,cube_frag:Cx,depth_vert:Rx,depth_frag:Ix,distance_vert:Px,distance_frag:Lx,equirect_vert:Dx,equirect_frag:Nx,linedashed_vert:Ux,linedashed_frag:Fx,meshbasic_vert:Ox,meshbasic_frag:zx,meshlambert_vert:Bx,meshlambert_frag:kx,meshmatcap_vert:Gx,meshmatcap_frag:Vx,meshnormal_vert:Hx,meshnormal_frag:Wx,meshphong_vert:qx,meshphong_frag:Xx,meshphysical_vert:Yx,meshphysical_frag:Zx,meshtoon_vert:$x,meshtoon_frag:Jx,points_vert:Kx,points_frag:jx,shadow_vert:Qx,shadow_frag:tv,sprite_vert:ev,sprite_frag:nv},Xo=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new co(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _r(5,5,5),r=new ce({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Bs});r.uniforms.tEquirect.value=e;let o=new jt(i,r),c=e.minFilter;return e.minFilter===Ui&&(e.minFilter=ke),new wr(1,10,this).update(t,o),e.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},dc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new wr(1,10,null),this._boxMesh=new jt(new _r(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ts||t.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pc(s,t,e){return new Xo(s,{minFilter:Ui,generateMipmaps:t,type:yi,colorSpace:to,depthBuffer:e})}function Ir(s,t,e){return new ce({name:s,uniforms:t,vertexShader:Se.cube_vert,fragmentShader:e,side:xn,blending:Bs,depthTest:!1,depthWrite:!1})}function Gd(s){return Ir(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vd(s){return Ir(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var iv=256,Hd=256,sv=512,pu=class{constructor(t){this._cubeMapGenerator=new dc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(hc(6/r),16),iv),c=Math.min(2*o,Hd),a=2/c,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-a*a/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=pc(o,!1,!1),n.texture.minFilter=ke);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=rv());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/c),d.sourceSize.value=c,d.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===ts||t.mapping===_s?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(hc(i),Hd),sv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function rv(){return Ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},zi={basic:{uniforms:zn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:zn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:zn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:zn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:zn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new qt(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:zn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:zn([Ot.points,Ot.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:zn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:zn([Ot.common,Ot.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:zn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:zn([Ot.sprite,Ot.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:zn([Ot.common,Ot.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:zn([Ot.lights,Ot.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};zi.physical={uniforms:zn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var uc={r:0,b:0,g:0},ov=new he,cp=new ue;cp.set(-1,0,0,0,1,0,0,0,1);function av(s,t,e,n,i,r){let o=new qt(0),c=i===!0?0:1,a,l,u=null,h=0,d=null,f=new WeakMap,m=null;function g(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let v=b.mapping;(v===ts||v===_s||v===Gs||v===No)&&_.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(_):b=t.get(b)}return b}function p(_){let b=_.background,v=f.get(_);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(_,v));let M=_.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==M){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;m===null&&(m=new pu(s)),v.renderTarget=m.fromTexture(b,M,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function x(_){let b=!1,v=g(_);v===null?w(o,c):v&&v.isColor&&(w(v,1),b=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(_,b){let v=g(b);v&&v.isCubeTexture?(l===void 0&&(l=new jt(new _r(1,1,1),new ce({name:"BackgroundCubeMaterial",uniforms:Ws(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ov.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cp),l.material.toneMapped=Pe.getTransfer(v.colorSpace)!==Oe,(u!==v||h!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(a===void 0&&(a=new jt(new In(2,2),new ce({name:"BackgroundMaterial",uniforms:Ws(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=v,a.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,a.material.toneMapped=Pe.getTransfer(v.colorSpace)!==Oe,v.matrixAutoUpdate===!0&&v.updateMatrix(),a.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==s.toneMapping)&&(a.material.needsUpdate=!0,u=v,h=v.version,d=s.toneMapping),a.layers.enableAll(),_.unshift(a,a.geometry,a.material,0,0,null))}function w(_,b){_.getRGB(uc,iu(s)),e.buffers.color.setClear(uc.r,uc.g,uc.b,b,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),c=b,w(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,w(o,c)},render:x,addToRenderList:y,dispose:S}}function lv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function c(E,R,C,I,D){let F=!1,O=h(E,I,C,R);r!==O&&(r=O,l(r.object)),F=f(E,I,C,D),F&&m(E,I,C,D),D!==null&&t.update(D,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,S(E,R,C,I),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function a(){return s.createVertexArray()}function l(E){return s.bindVertexArray(E)}function u(E){return s.deleteVertexArray(E)}function h(E,R,C,I){let D=I.wireframe===!0,F=n[R.id];F===void 0&&(F={},n[R.id]=F);let O=E.isInstancedMesh===!0?E.id:0,X=F[O];X===void 0&&(X={},F[O]=X);let q=X[C.id];q===void 0&&(q={},X[C.id]=q);let Y=q[D];return Y===void 0&&(Y=d(a()),q[D]=Y),Y}function d(E){let R=[],C=[],I=[];for(let D=0;D<e;D++)R[D]=0,C[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:I,object:E,attributes:{},index:null}}function f(E,R,C,I){let D=r.attributes,F=R.attributes,O=0,X=C.getAttributes();for(let q in X)if(X[q].location>=0){let nt=D[q],ut=F[q];if(ut===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(ut=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(ut=E.instanceColor)),nt===void 0||nt.attribute!==ut||ut&&nt.data!==ut.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function m(E,R,C,I){let D={},F=R.attributes,O=0,X=C.getAttributes();for(let q in X)if(X[q].location>=0){let nt=F[q];nt===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(nt=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(nt=E.instanceColor));let ut={};ut.attribute=nt,nt&&nt.data&&(ut.data=nt.data),D[q]=ut,O++}r.attributes=D,r.attributesNum=O,r.index=I}function g(){let E=r.newAttributes;for(let R=0,C=E.length;R<C;R++)E[R]=0}function p(E){x(E,0)}function x(E,R){let C=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;C[E]=1,I[E]===0&&(s.enableVertexAttribArray(E),I[E]=1),D[E]!==R&&(s.vertexAttribDivisor(E,R),D[E]=R)}function y(){let E=r.newAttributes,R=r.enabledAttributes;for(let C=0,I=R.length;C<I;C++)R[C]!==E[C]&&(s.disableVertexAttribArray(C),R[C]=0)}function w(E,R,C,I,D,F,O){O===!0?s.vertexAttribIPointer(E,R,C,D,F):s.vertexAttribPointer(E,R,C,I,D,F)}function S(E,R,C,I){g();let D=I.attributes,F=C.getAttributes(),O=R.defaultAttributeValues;for(let X in F){let q=F[X];if(q.location>=0){let Y=D[X];if(Y===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(Y=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(Y=E.instanceColor)),Y!==void 0){let nt=Y.normalized,ut=Y.itemSize,at=t.get(Y);if(at===void 0)continue;let V=at.buffer,Q=at.type,ht=at.bytesPerElement,It=Q===s.INT||Q===s.UNSIGNED_INT||Y.gpuType===Al;if(Y.isInterleavedBufferAttribute){let ot=Y.data,Mt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,re=Y.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let wt=0;wt<q.locationSize;wt++)x(q.location+wt,ot.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let wt=0;wt<q.locationSize;wt++)p(q.location+wt);s.bindBuffer(s.ARRAY_BUFFER,V);for(let wt=0;wt<q.locationSize;wt++)w(q.location+wt,ut/q.locationSize,Q,nt,Mt*ht,(re+ut/q.locationSize*wt)*ht,It)}else{if(Y.isInstancedBufferAttribute){for(let ot=0;ot<q.locationSize;ot++)x(q.location+ot,Y.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ot=0;ot<q.locationSize;ot++)p(q.location+ot);s.bindBuffer(s.ARRAY_BUFFER,V);for(let ot=0;ot<q.locationSize;ot++)w(q.location+ot,ut/q.locationSize,Q,nt,ut*ht,ut/q.locationSize*ot*ht,It)}}else if(O!==void 0){let nt=O[X];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(q.location,nt);break;case 3:s.vertexAttrib3fv(q.location,nt);break;case 4:s.vertexAttrib4fv(q.location,nt);break;default:s.vertexAttrib1fv(q.location,nt)}}}}y()}function _(){A();for(let E in n){let R=n[E];for(let C in R){let I=R[C];for(let D in I){let F=I[D];for(let O in F)u(F[O].object),delete F[O];delete I[D]}}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let R=n[E.id];for(let C in R){let I=R[C];for(let D in I){let F=I[D];for(let O in F)u(F[O].object),delete F[O];delete I[D]}}delete n[E.id]}function v(E){for(let R in n){let C=n[R];for(let I in C){let D=C[I];if(D[E.id]===void 0)continue;let F=D[E.id];for(let O in F)u(F[O].object),delete F[O];delete D[E.id]}}}function M(E){for(let R in n){let C=n[R],I=E.isInstancedMesh===!0?E.id:0,D=C[I];if(D!==void 0){for(let F in D){let O=D[F];for(let X in O)u(O[X].object),delete O[X];delete D[F]}delete C[I],Object.keys(C).length===0&&delete n[R]}}}function A(){T(),o=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:c,reset:A,resetDefaultState:T,dispose:_,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function cv(s,t,e){let n;function i(a){n=a}function r(a,l){s.drawArrays(n,a,l),e.update(l,n,1)}function o(a,l,u){u!==0&&(s.drawArraysInstanced(n,a,l,u),e.update(l,n,u))}function c(a,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function hv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==Xn&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(v){let M=v===yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==On&&v!==qn&&!M&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function a(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=a(l);u!==l&&(ne("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:S,maxSamples:_,samples:b}}function uv(s){let t=this,e=null,n=0,i=!1,r=!1,o=new vi,c=new ue,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,x=s.get(h);if(!i||m===null||m.length===0||r&&!p)r?u(null):l();else{let y=r?0:n,w=y*4,S=x.clippingState||null;a.value=S,S=u(m,d,w,f);for(let _=0;_!==w;++_)S[_]=e[_];x.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,m){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=a.value,m!==!0||p===null){let x=f+g*4,y=d.matrixWorldInverse;c.getNormalMatrix(y),(p===null||p.length<x)&&(p=new Float32Array(x));for(let w=0,S=f;w!==g;++w,S+=4)o.copy(h[w]).applyMatrix4(y,c),o.normal.toArray(p,S),p[S+3]=o.constant}a.value=p,a.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var Wd=256,fv=3,dv=20,hp=256,up=16,pv=3,mv=new G,gv=new qt,mc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:c=mv}=r,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=a.autoClear,d=a.autoClearColor,f=a.autoClearDepth,m=a.autoClearStencil,g=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,g===null&&(t.background=a.getClearColor(gv));let p=new wr(n,i,u);return p.position.copy(c),p.update(a,t),a.autoClear=h,a.autoClearColor=d,a.autoClearDepth=f,a.autoClearStencil=m,t.background=g,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wd,hc(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===_s?this._setSize(t.image.length===0?Wd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=pc(t,!1,!1),n=Math.log2(t)-fv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xv(),this._integrationMaterial=vv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/up);for(let o=0;o<=n;o++){let c=s.lodToRoughness(o,n);if(o>n-pv)r.roughness.value=c,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=c>0?Math.log2(e)+.5*Math.log2(6/(hp*Math.pow(c,4)))+.5:0;i.roughness.value=c,i.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_v());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function xv(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hp}u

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
	`)}function vv(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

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
	`)}function _v(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dv}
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
	`)}function yv(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Gs||f===No)if(t.has(d)){let m=t.get(d).texture;return c(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let g=new Xo(m.height);return g.fromEquirectangularTexture(s,d),t.set(d,g),d.addEventListener("dispose",l),c(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Gs||f===No,g=f===ts||f===_s;if(m||g){let p=e.get(d),x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new mc(s)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return m&&y&&y.height>0||g&&y&&a(y)?(n===null&&(n=new mc(s)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function c(d,f){return f===Gs?d.mapping=ts:f===No&&(d.mapping=_s),d}function a(d){let f=0,m=6;for(let g=0;g<m;g++)d[g]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function bv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ri("WebGLRenderer: "+n+" extension not supported."),i}}}function Sv(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function c(m){a(m.target)}function a(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",c),delete i[m.id],o.unregister(m);let g=r.get(m);g&&(t.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,g){return i[g.id]!==void 0||(g.addEventListener("dispose",c),i[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function u(m){let g=m.attributes;for(let p in g)t.update(g[p],s.ARRAY_BUFFER)}function h(m){let g=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let y=g!==null?g.count:p.count-1,w=p.count>=65535?oo:ro,S=new w(Math.ceil(y/3)*6,1),_=S.array;if(g!==null){let v=g.array;x=g.version;for(let M=0,A=0;M<y;M+=3){let T=v[M+0],E=v[M+1],R=v[M+2];_[A++]=T,_[A++]=E,_[A++]=E,_[A++]=R,_[A++]=R,_[A++]=T}}else{x=p.version;for(let v=0,M=0;v<y;v+=3){let A=v+0,T=v+1,E=v+2;_[M++]=A,_[M++]=T,_[M++]=T,_[M++]=E,_[M++]=E,_[M++]=A}}S.version=x;let b=r.get(m);b&&t.remove(b),r.set(m,S)}function d(m){let g=r.get(m);if(g){let p=m.index;p!==null&&g.version<p.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in i){let g=i[m].deref();g!==void 0&&a(g)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function Mv(s,t,e){let n;function i(h){n=h}let r,o;function c(h){r=h.type,o=h.bytesPerElement}function a(h,d){s.drawElements(n,d,r,h*o),e.update(d,n,1)}function l(h,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,h*o,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let g=0;for(let p=0;p<f;p++)g+=d[p];e.update(g,n,1)}this.setMode=i,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=u}function wv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,c){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=c*(r/3);break;case s.LINES:e.lines+=c*(r/2);break;case s.LINE_STRIP:e.lines+=c*(r-1);break;case s.LINE_LOOP:e.lines+=c*r;break;case s.POINTS:e.points+=c*r;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Tv(s,t,e){let n=new WeakMap,i=new ye;function r(o,c,a){let l=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(c);if(d===void 0||d.count!==h){let A=function(){v.dispose(),n.delete(c),c.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=c.morphAttributes.position!==void 0,m=c.morphAttributes.normal!==void 0,g=c.morphAttributes.color!==void 0,p=c.morphAttributes.position||[],x=c.morphAttributes.normal||[],y=c.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),g===!0&&(w=3);let S=c.attributes.position.count*w,_=1;S>t.maxTextureSize&&(_=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*_*4*h),v=new io(b,S,_,h);v.type=qn,v.needsUpdate=!0;let M=w*4;for(let T=0;T<h;T++){let E=p[T],R=x[T],C=y[T],I=S*_*4*T;for(let D=0;D<E.count;D++){let F=D*M;f===!0&&(i.fromBufferAttribute(E,D),b[I+F+0]=i.x,b[I+F+1]=i.y,b[I+F+2]=i.z,b[I+F+3]=0),m===!0&&(i.fromBufferAttribute(R,D),b[I+F+4]=i.x,b[I+F+5]=i.y,b[I+F+6]=i.z,b[I+F+7]=0),g===!0&&(i.fromBufferAttribute(C,D),b[I+F+8]=i.x,b[I+F+9]=i.y,b[I+F+10]=i.z,b[I+F+11]=C.itemSize===4?i.w:1)}}d={count:h,texture:v,size:new pt(S,_)},n.set(c,d),c.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let m=c.morphTargetsRelative?1:1-f;a.getUniforms().setValue(s,"morphTargetBaseInfluence",m),a.getUniforms().setValue(s,"morphTargetInfluences",l)}a.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),a.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Av(s,t,e,n,i){let r=new WeakMap;function o(l){let u=i.render.frame,h=l.geometry,d=t.get(l,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==u&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function c(){r=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:c}}var Ev={[Oh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[Do]:"ACES_FILMIC_TONE_MAPPING",[Gh]:"AGX_TONE_MAPPING",[Vh]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function Cv(s,t,e,n,i,r){let o=new nn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,u=new fe;u.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let h=new ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new jt(u,h),f=new Di(-1,1,1,-1,0,1),m=null,g=null,p=!1,x,y=null,w=[],S=!1,_=performance.now();this.setSize=function(b,v){o.setSize(b,v),c!==null&&c.setSize(b,v),a!==null&&a.setSize(b,v);for(let M=0;M<w.length;M++){let A=w[M];A.setSize&&A.setSize(b,v)}},this.setEffects=function(b){w=b,S=w.length>0&&w[0].isRenderPass===!0;let v=o.width,M=o.height;w.length>0&&c===null&&(c=new nn(v,M,{type:yi,depthBuffer:!1,stencilBuffer:!1}),a=new nn(v,M,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let A=i===!0&&w.some(T=>T.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&l===null&&(l=new _i(v,M),r===!0&&(l.format=Fi,l.type=Vs)),o.dispose(),o.depthTexture=A?l:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let T=0;T<w.length;T++){let E=w[T];E.setSize&&E.setSize(v,M),A&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(b,v){if(p||b.toneMapping===Ni&&w.length===0)return!1;if(y=v,v!==null){let M=v.width,A=v.height;(o.width!==M||o.height!==A)&&this.setSize(M,A)}return S===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=Ni,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=x,p=!0;let v=performance.now(),M=(v-_)/1e3;_=v;let A=o,T=c;for(let E=0;E<w.length;E++){let R=w[E];R.enabled!==!1&&(R.render(b,T,A,M),R.needsSwap!==!1&&(A=T,T=T===c?a:c))}if(m!==b.outputColorSpace||g!==b.toneMapping){m=b.outputColorSpace,g=b.toneMapping,h.defines={},Pe.getTransfer(m)===Oe&&(h.defines.SRGB_TRANSFER="");let E=Ev[g];E&&(h.defines[E]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(y),b.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var fp=new Cn,dp=new _i(1,1),pp=new uo(1),mp=new io,gp=new tl,xp=new co,qd=[],Xd=[],Yd=new Float32Array(16),Zd=new Float32Array(9),$d=new Float32Array(4);function Pr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=qd[i];if(r===void 0&&(r=new Float32Array(i),qd[i]=r),t!==0){n.toArray(r,0);for(let o=1,c=0;o!==t;++o)c+=e,s[o].toArray(r,c)}return r}function _n(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function yn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function gc(s,t){let e=Xd[t];e===void 0&&(e=new Int32Array(t),Xd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Rv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;s.uniform2fv(this.addr,t),yn(e,t)}}function Pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;s.uniform3fv(this.addr,t),yn(e,t)}}function Lv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;s.uniform4fv(this.addr,t),yn(e,t)}}function Dv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;$d.set(n),s.uniformMatrix2fv(this.addr,!1,$d),yn(e,n)}}function Nv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;Zd.set(n),s.uniformMatrix3fv(this.addr,!1,Zd),yn(e,n)}}function Uv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;Yd.set(n),s.uniformMatrix4fv(this.addr,!1,Yd),yn(e,n)}}function Fv(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ov(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;s.uniform2iv(this.addr,t),yn(e,t)}}function zv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;s.uniform3iv(this.addr,t),yn(e,t)}}function Bv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;s.uniform4iv(this.addr,t),yn(e,t)}}function kv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Gv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;s.uniform2uiv(this.addr,t),yn(e,t)}}function Vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;s.uniform3uiv(this.addr,t),yn(e,t)}}function Hv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;s.uniform4uiv(this.addr,t),yn(e,t)}}function xc(s){return s.version===0&&(s.compareFunction=jh,s.needsUpdate=!0),s}function Wv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=xc(dp):r=fp,e.setTexture2D(t||r,i)}function qv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gp,i)}function Xv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=xc(pp):r=xp,e.setTextureCube(t||r,i)}function Yv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mp,i)}function Zv(s){switch(s){case 5126:return Rv;case 35664:return Iv;case 35665:return Pv;case 35666:return Lv;case 35674:return Dv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return zv;case 35669:case 35673:return Bv;case 5125:return kv;case 36294:return Gv;case 36295:return Vv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return Yv}}function $v(s,t){s.uniform1fv(this.addr,t)}function Jv(s,t){let e=Pr(t,this.size,2);s.uniform2fv(this.addr,e)}function Kv(s,t){let e=Pr(t,this.size,3);s.uniform3fv(this.addr,e)}function jv(s,t){let e=Pr(t,this.size,4);s.uniform4fv(this.addr,e)}function Qv(s,t){let e=Pr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function t2(s,t){let e=Pr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function e2(s,t){let e=Pr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function n2(s,t){s.uniform1iv(this.addr,t)}function i2(s,t){s.uniform2iv(this.addr,t)}function s2(s,t){s.uniform3iv(this.addr,t)}function r2(s,t){s.uniform4iv(this.addr,t)}function o2(s,t){s.uniform1uiv(this.addr,t)}function a2(s,t){s.uniform2uiv(this.addr,t)}function l2(s,t){s.uniform3uiv(this.addr,t)}function c2(s,t){s.uniform4uiv(this.addr,t)}function h2(s,t,e){let n=this.cache,i=t.length,r=gc(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=xc(dp):o=fp;for(let c=0;c!==i;++c)e.setTexture2D(t[c]||o,r[c])}function u2(s,t,e){let n=this.cache,i=t.length,r=gc(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||gp,r[o])}function f2(s,t,e){let n=this.cache,i=t.length,r=gc(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=xc(pp):o=xp;for(let c=0;c!==i;++c)e.setTextureCube(t[c]||o,r[c])}function d2(s,t,e){let n=this.cache,i=t.length,r=gc(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||mp,r[o])}function p2(s){switch(s){case 5126:return $v;case 35664:return Jv;case 35665:return Kv;case 35666:return jv;case 35674:return Qv;case 35675:return t2;case 35676:return e2;case 5124:case 35670:return n2;case 35667:case 35671:return i2;case 35668:case 35672:return s2;case 35669:case 35673:return r2;case 5125:return o2;case 36294:return a2;case 36295:return l2;case 36296:return c2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return f2;case 36289:case 36303:case 36311:case 36292:return d2}}var mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zv(e.type)}},gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p2(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let c=i[r];c.setValue(t,e[c.id],n)}}},fu=/(\w+)(\])?(\[|\.)?/g;function Jd(s,t){s.seq.push(t),s.map[t.id]=t}function m2(s,t,e){let n=s.name,i=n.length;for(fu.lastIndex=0;;){let r=fu.exec(n),o=fu.lastIndex,c=r[1],a=r[2]==="]",l=r[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===i){Jd(e,l===void 0?new mu(c,s,t):new gu(c,s,t));break}else{let h=e.map[c];h===void 0&&(h=new xu(c),Jd(e,h)),e=h}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=t.getActiveUniform(e,o),a=t.getUniformLocation(e,c.name);m2(c,a,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let c=e[r],a=n[c.id];a.needsUpdate!==!1&&c.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Kd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var g2=37297,x2=0;function v2(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let c=o+1;n.push(`${c===t?">":" "} ${c}: ${e[o]}`)}return n.join(`
`)}var jd=new ue;function _2(s){Pe._getMatrix(jd,Pe.workingColorSpace,s);let t=`mat3( ${jd.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(s)){case eo:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Qd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+v2(s.getShaderSource(t),c)}else return r}function y2(s,t){let e=_2(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b2={[Oh]:"Linear",[zh]:"Reinhard",[Bh]:"Cineon",[Do]:"ACESFilmic",[Gh]:"AgX",[Vh]:"Neutral",[kh]:"Custom"};function S2(s,t){let e=b2[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fc=new G;function M2(){Pe.getLuminanceCoefficients(fc);let s=fc.x.toFixed(4),t=fc.y.toFixed(4),e=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function T2(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function A2(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,c=1;r.type===s.FLOAT_MAT2&&(c=2),r.type===s.FLOAT_MAT3&&(c=3),r.type===s.FLOAT_MAT4&&(c=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:c}}return e}function qo(s){return s!==""}function tp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ep(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E2=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(s){return s.replace(E2,C2)}function C2(s,t){let e=Se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vu(e)}var R2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(s){return s.replace(R2,I2)}function I2(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ip(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var P2={[Po]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function L2(s){return P2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D2={[_s]:"ENVMAP_MODE_REFRACTION"};function N2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":D2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U2={[Fh]:"ENVMAP_BLENDING_MULTIPLY",[gd]:"ENVMAP_BLENDING_MIX",[xd]:"ENVMAP_BLENDING_ADD"};function F2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":U2[s.combine]||"ENVMAP_BLENDING_NONE"}function O2(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,c=e.fragmentShader,a=L2(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=N2(e),h=F2(e),d=w2(e),f=T2(r),m=i.createProgram(),g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(qo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(qo).join(`
`),p.length>0&&(p+=`
`)):(g=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),p=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Se.tonemapping_pars_fragment:"",e.toneMapping!==Ni?S2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,y2("linearToOutputTexel",e.outputColorSpace),M2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qo).join(`
`)),o=vu(o),o=tp(o,e),o=ep(o,e),c=vu(c),c=tp(c,e),c=ep(c,e),o=np(o),c=np(c),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+g+o,w=x+p+c,S=Kd(i,i.VERTEX_SHADER,y),_=Kd(i,i.FRAGMENT_SHADER,w);i.attachShader(m,S),i.attachShader(m,_),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function b(T){if(s.debug.checkShaderErrors){let E=i.getProgramInfoLog(m)||"",R=i.getShaderInfoLog(S)||"",C=i.getShaderInfoLog(_)||"",I=E.trim(),D=R.trim(),F=C.trim(),O=!0,X=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,S,_);else{let q=Qd(i,S,"vertex"),Y=Qd(i,_,"fragment");se("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+q+`
`+Y)}else I!==""?ne("WebGLProgram: Program Info Log:",I):(D===""||F==="")&&(X=!1);X&&(T.diagnostics={runnable:O,programLog:I,vertexShader:{log:D,prefix:g},fragmentShader:{log:F,prefix:p}})}i.deleteShader(S),i.deleteShader(_),v=new Cr(i,m),M=A2(i,m)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(m,g2)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=_,this}var z2=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yu(t),e.set(t,n)),n}},yu=class{constructor(t){this.id=z2++,this.code=t,this.usedTimes=0}};function B2(s){return s===ys||s===Go||s===Vo}function k2(s,t,e,n,i,r){let o=new gr,c=new _u,a=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return a.add(v),v===0?"uv":`uv${v}`}function m(v,M,A,T,E,R){let C=T.fog,I=E.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=t.get(v.envMap||D,F),X=d[v.type],q=n.precision;v.precision!==null&&(q=n.getMaxPrecision(v.precision),q!==v.precision&&ne("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,nt=Y!==void 0?Y.length:0,ut=0;I.morphAttributes.position!==void 0&&(ut=1),I.morphAttributes.normal!==void 0&&(ut=2),I.morphAttributes.color!==void 0&&(ut=3);let at,V,Q,ht;if(X){let Ft=zi[X];at=Ft.vertexShader,V=Ft.fragmentShader}else{at=v.vertexShader,V=v.fragmentShader;let Ft=c.getVertexShaderStage(v),be=c.getFragmentShaderStage(v);c.update(v,Ft,be),Q=Ft.id,ht=be.id}let It=s.getRenderTarget(),ot=s.state.buffers.depth.getReversed(),Mt=E.isInstancedMesh===!0,re=E.isBatchedMesh===!0,wt=!!v.map,Vt=!!v.matcap,Qt=!!O,st=Qt&&O.isPMREMTexture===!0,_t=!!v.aoMap,bt=!!v.lightMap,Bt=!!v.bumpMap&&v.wireframe===!1,Et=!!v.normalMap,ge=!!v.displacementMap,$t=!!v.emissiveMap,Te=!!v.metalnessMap,Re=!!v.roughnessMap,Ue=v.anisotropy>0,W=v.clearcoat>0,hn=v.diffuseRoughness>0,Ae=v.dispersion>0,Ve=v.retroreflectivity>0,Tt=v.iridescence>0,rn=v.sheen>0,ie=v.transmission>0,le=Ue&&!!v.anisotropyMap,N=W&&!!v.clearcoatMap,P=W&&!!v.clearcoatNormalMap,Z=W&&!!v.clearcoatRoughnessMap,gt=hn&&!!v.diffuseRoughnessMap,ct=Tt&&!!v.iridescenceMap,At=Tt&&!!v.iridescenceThicknessMap,Pt=rn&&!!v.sheenColorMap,it=rn&&!!v.sheenRoughnessMap,rt=!!v.specularMap,Ct=!!v.specularColorMap,Gt=!!v.specularIntensityMap,k=ie&&!!v.transmissionMap,et=ie&&!!v.thicknessMap,xt=!!v.gradientMap,St=!!v.alphaMap,Nt=v.alphaTest>0,Ut=!!v.alphaHash,oe=!!v.extensions,vt=Ni;v.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(vt=s.toneMapping);let _e=st?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Yt={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:at,fragmentShader:V,defines:v.defines,customVertexShaderID:Q,customFragmentShaderID:ht,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:re,batchingColor:re&&E._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&E.instanceColor!==null,instancingMorph:Mt&&E.morphTexture!==null,outputColorSpace:It===null?s.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:wt,matcap:Vt,envMap:Qt,envMapMode:Qt&&O.mapping,envMapPMREM:st,envMapMaxLod:st?_e.length-1:null,envMapSize:st?_e[0].width:null,aoMap:_t,lightMap:bt,bumpMap:Bt,normalMap:Et,displacementMap:ge,emissiveMap:$t,normalMapObjectSpace:Et&&v.normalMapType===bd,normalMapTangentSpace:Et&&v.normalMapType===cc,packedNormalMap:Et&&v.normalMapType===cc&&B2(v.normalMap.format),metalnessMap:Te,roughnessMap:Re,anisotropy:Ue,anisotropyMap:le,clearcoat:W,clearcoatMap:N,clearcoatNormalMap:P,clearcoatRoughnessMap:Z,diffuseRoughness:hn,diffuseRoughnessMap:gt,dispersion:Ae,retroreflection:Ve,iridescence:Tt,iridescenceMap:ct,iridescenceThicknessMap:At,sheen:rn,sheenColorMap:Pt,sheenRoughnessMap:it,specularMap:rt,specularColorMap:Ct,specularIntensityMap:Gt,transmission:ie,transmissionMap:k,thicknessMap:et,gradientMap:xt,opaque:v.transparent===!1&&v.blending===Ar&&v.alphaToCoverage===!1,alphaMap:St,alphaTest:Nt,alphaHash:Ut,combine:v.combine,mapUv:wt&&f(v.map.channel),aoMapUv:_t&&f(v.aoMap.channel),lightMapUv:bt&&f(v.lightMap.channel),bumpMapUv:Bt&&f(v.bumpMap.channel),normalMapUv:Et&&f(v.normalMap.channel),displacementMapUv:ge&&f(v.displacementMap.channel),emissiveMapUv:$t&&f(v.emissiveMap.channel),metalnessMapUv:Te&&f(v.metalnessMap.channel),roughnessMapUv:Re&&f(v.roughnessMap.channel),anisotropyMapUv:le&&f(v.anisotropyMap.channel),clearcoatMapUv:N&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:P&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:At&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:it&&f(v.sheenRoughnessMap.channel),specularMapUv:rt&&f(v.specularMap.channel),specularColorMapUv:Ct&&f(v.specularColorMap.channel),specularIntensityMapUv:Gt&&f(v.specularIntensityMap.channel),transmissionMapUv:k&&f(v.transmissionMap.channel),thicknessMapUv:et&&f(v.thicknessMap.channel),alphaMapUv:St&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Et||Ue),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!I.attributes.uv&&(wt||St),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Et===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ot,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ut,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:vt,decodeVideoTexture:wt&&v.map.isVideoTexture===!0&&Pe.getTransfer(v.map.colorSpace)===Oe,decodeVideoTextureEmissive:$t&&v.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(v.emissiveMap.colorSpace)===Oe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ze,flipSided:v.side===xn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:oe&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&v.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=a.has(1),Yt.vertexUv2s=a.has(2),Yt.vertexUv3s=a.has(3),a.clear(),Yt}function g(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)M.push(A),M.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(p(M,v),x(M,v)),M.push(v.customProgramCacheKey),M.join()}function p(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function x(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let M=d[v.type],A;if(M){let T=zi[M];A=zd.clone(T.uniforms)}else A=v.uniforms;return A}function w(v,M){let A=u.get(M);return A!==void 0?++A.usedTimes:(A=new O2(s,M,v,i),l.push(A),u.set(M,A)),A}function S(v){if(--v.usedTimes===0){let M=l.indexOf(v);l[M]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function _(v){c.remove(v)}function b(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:_,programs:l,dispose:b}}function G2(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let c=s.get(o);return c===void 0&&(c={},s.set(o,c)),c}function n(o){s.delete(o)}function i(o,c,a){s.get(o)[c]=a}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function V2(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function sp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function rp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function c(d,f,m,g,p,x){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:p,group:x},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=o(d),y.groupOrder=g,y.renderOrder=d.renderOrder,y.z=p,y.group=x),t++,y}function a(d,f,m,g,p,x,y){y.reversedDepth===!0&&(p=-p);let w=c(d,f,m,g,p,x);m.transmission>0?n.push(w):m.transparent===!0?i.push(w):e.push(w)}function l(d,f,m,g,p,x){let y=c(d,f,m,g,p,x);m.transmission>0?n.unshift(y):m.transparent===!0?i.unshift(y):e.unshift(y)}function u(d,f){e.length>1&&e.sort(d||V2),n.length>1&&n.sort(f||sp),i.length>1&&i.sort(f||sp)}function h(){for(let d=t,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:u}}function H2(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new rp,s.set(n,[o])):i>=r.length?(o=new rp,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function W2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new qt};break;case"SpotLight":e={position:new G,direction:new G,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new G,halfWidth:new G,halfHeight:new G};break}return s[t.id]=e,e}}}function q2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var X2=0;function Y2(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Z2(s){let t=new W2,e=q2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,r=new he,o=new he;function c(l){let u=0,h=0,d=0,f=0,m=0,g=0,p=0,x=0,y=0,w=0,S=0,_=0,b=0,v=0,M=0,A=0;l.sort(Y2);for(let E=0,R=l.length;E<R;E++){let C=l[E],I=C.color,D=C.intensity,F=C.distance,O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ys?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=I.r*D,h+=I.g*D,d+=I.b*D;else if(C.isSunLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,Y=e.get(C);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=Y,n.sunShadowMap[m]=O;let nt=q.getViewportCount();for(let ut=0;ut<nt;ut++)n.sunShadowMatrix[g+ut]=q.getMatrix(ut),n.sunShadowCascade[g+ut]=q._cascadeData[ut];g+=nt,m++}n.sun[f]=X,f++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,Y=e.get(C);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=C.shadow.matrix,_++}n.directional[p]=X,p++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(I).multiplyScalar(D),X.distance=F,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[y]=X;let q=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,q.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[y]=q.matrix,C.castShadow){let Y=e.get(C);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=O,v++}y++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(I).multiplyScalar(D),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=X,w++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let q=C.shadow,Y=e.get(C);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,Y.shadowCameraNear=q.camera.near,Y.shadowCameraFar=q.camera.far,n.pointShadow[x]=Y,n.pointShadowMap[x]=O,n.pointShadowMatrix[x]=C.shadow.matrix,b++}n.point[x]=X,x++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(D),X.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[S]=X,S++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==p||T.pointLength!==x||T.spotLength!==y||T.rectAreaLength!==w||T.hemiLength!==S||T.numSunShadows!==m||T.numDirectionalShadows!==_||T.numPointShadows!==b||T.numSpotShadows!==v||T.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=x,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,T.sunLength=f,T.directionalLength=p,T.pointLength=x,T.spotLength=y,T.rectAreaLength=w,T.hemiLength=S,T.numSunShadows=m,T.numDirectionalShadows=_,T.numPointShadows=b,T.numSpotShadows=v,T.numSpotMaps=M,n.version=X2++)}function a(l,u){let h=0,d=0,f=0,m=0,g=0,p=0,x=u.matrixWorldInverse;for(let y=0,w=l.length;y<w;y++){let S=l[y];if(S.isSunLight){let _=n.sun[h];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(x),h++}else if(S.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(x),d++}else if(S.isSpotLight){let _=n.spot[m];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(x),m++}else if(S.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(x),f++}else if(S.isHemisphereLight){let _=n.hemi[p];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(x),p++}}}return{setup:c,setupView:a,state:n}}function op(s){let t=new Z2(s),e=[],n=[],i=[];function r(h){u.camera=h,e.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):e.push(h)}function c(h){n.push(h)}function a(){t.setup(e),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function $2(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),c;return o===void 0?(c=new op(s),t.set(i,[c])):r>=o.length?(c=new op(s),o.push(c)):c=o[r],c}function n(){t=new WeakMap}return{get:e,dispose:n}}var J2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K2=`uniform sampler2D shadow_pass;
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
}`,j2=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Q2=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],ap=new he,Wo=new G,du=new G;function t_(s,t,e){let n=new us,i=new pt,r=new pt,o=new ye,c=new cl,a=new hl,l={},u=e.maxTextureSize,h={[vs]:xn,[xn]:vs,[ze]:ze},d=new ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:J2,fragmentShader:K2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new fe;m.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new jt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Po;let x=this.type;this.render=function(b,v,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Qf&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Po);let A=s.getRenderTarget(),T=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),R=s.state;R.setBlending(Bs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=x!==this.type;C&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(D=>D.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,D=b.length;I<D;I++){let F=b[I],O=F.shadow;if(O===void 0){ne("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let X=O.getFrameExtents();i.multiply(X),r.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/X.x),i.x=r.x*X.x,O.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/X.y),i.y=r.y*X.y,O.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=q,O.map===null||C===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Tr){if(F.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new nn(i.x,i.y,{format:ys,type:yi,minFilter:ke,magFilter:ke,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new _i(i.x,i.y,qn),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=Ii,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=en,O.map.depthTexture.magFilter=en}else F.isPointLight?(O.map=new Xo(i.x),O.map.depthTexture=new uo(i.x,ni)):(O.map=new nn(i.x,i.y),O.map.depthTexture=new _i(i.x,i.y,ni)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=Ii,this.type===Po?(O.map.depthTexture.compareFunction=q?Kh:Ho,O.map.depthTexture.minFilter=ke,O.map.depthTexture.magFilter=ke):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=en,O.map.depthTexture.magFilter=en);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let Y=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();F.isPointLight!==!0&&O.updateMatrices(F,M);let nt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let ut=0;ut<Y;ut++){let at=O.getCamera(ut);if(F.isPointLight){let V=O.camera,Q=O.matrix,ht=F.distance||V.far;ht!==V.far&&(V.far=ht,V.updateProjectionMatrix()),Wo.setFromMatrixPosition(F.matrixWorld),V.position.copy(Wo),du.copy(V.position),du.add(j2[ut]),V.up.copy(Q2[ut]),V.lookAt(du),V.updateMatrixWorld(),Q.makeTranslation(-Wo.x,-Wo.y,-Wo.z),ap.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),O._frustum.setFromProjectionMatrix(ap,V.coordinateSystem,V.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,ut),s.clear();else{ut===0&&(s.setRenderTarget(O.map),s.clear());let V=O.getViewport(ut);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),R.viewport(o)}n=O.getFrustum(ut),S(v,M,at,F,nt,this.type)}O.isPointLightShadow!==!0&&this.type===Tr&&y(O,M),O.needsUpdate=!1}x=this.type,p.needsUpdate=!1,s.setRenderTarget(A,T,E)};function y(b,v){let M=t.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new nn(i.x,i.y,{format:ys,type:yi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(v,null,M,d,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(v,null,M,f,g,null)}function w(b,v,M,A){let T=null,E=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)T=E;else if(T=M.isPointLight===!0?a:c,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=T.uuid,C=v.uuid,I=l[R];I===void 0&&(I={},l[R]=I);let D=I[C];D===void 0&&(D=T.clone(),I[C]=D,v.addEventListener("dispose",_)),T=D}if(T.visible=v.visible,T.wireframe=v.wireframe,A===Tr?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:h[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=s.properties.get(T);R.light=M}return T}function S(b,v,M,A,T,E){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===Tr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let I=t.update(b),D=b.material;if(Array.isArray(D)){let F=I.groups;for(let O=0,X=F.length;O<X;O++){let q=F[O],Y=D[q.materialIndex];if(Y&&Y.visible){let nt=w(b,Y,A,E);b.onBeforeShadow(s,b,v,M,I,nt,q),s.renderBufferDirect(M,null,I,nt,b,q),b.onAfterShadow(s,b,v,M,I,nt,q)}}}else if(D.visible){let F=w(b,D,A,E);b.onBeforeShadow(s,b,v,M,I,F,null),s.renderBufferDirect(M,null,I,F,b,null),b.onAfterShadow(s,b,v,M,I,F,null)}}let C=b.children;for(let I=0,D=C.length;I<D;I++)S(C[I],v,M,A,T,E)}function _(b){b.target.removeEventListener("dispose",_);for(let M in l){let A=l[M],T=b.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function e_(s,t){function e(){let k=!1,et=new ye,xt=null,St=new ye(0,0,0,0);return{setMask:function(Nt){xt!==Nt&&!k&&(s.colorMask(Nt,Nt,Nt,Nt),xt=Nt)},setLocked:function(Nt){k=Nt},setClear:function(Nt,Ut,oe,vt,_e){_e===!0&&(Nt*=vt,Ut*=vt,oe*=vt),et.set(Nt,Ut,oe,vt),St.equals(et)===!1&&(s.clearColor(Nt,Ut,oe,vt),St.copy(et))},reset:function(){k=!1,xt=null,St.set(-1,0,0,0)}}}function n(){let k=!1,et=!1,xt=null,St=null,Nt=null;return{setReversed:function(Ut){if(et!==Ut){let oe=t.get("EXT_clip_control");Ut?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),et=Ut;let vt=Nt;Nt=null,this.setClear(vt)}},getReversed:function(){return et},setTest:function(Ut){Ut?ot(s.DEPTH_TEST):Mt(s.DEPTH_TEST)},setMask:function(Ut){xt!==Ut&&!k&&(s.depthMask(Ut),xt=Ut)},setFunc:function(Ut){if(et&&(Ut=Ld[Ut]),St!==Ut){switch(Ut){case Va:s.depthFunc(s.NEVER);break;case Ha:s.depthFunc(s.ALWAYS);break;case Wa:s.depthFunc(s.LESS);break;case fr:s.depthFunc(s.LEQUAL);break;case qa:s.depthFunc(s.EQUAL);break;case Xa:s.depthFunc(s.GEQUAL);break;case Ya:s.depthFunc(s.GREATER);break;case Za:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}St=Ut}},setLocked:function(Ut){k=Ut},setClear:function(Ut){Nt!==Ut&&(Nt=Ut,et&&(Ut=1-Ut),s.clearDepth(Ut))},reset:function(){k=!1,xt=null,St=null,Nt=null,et=!1}}}function i(){let k=!1,et=null,xt=null,St=null,Nt=null,Ut=null,oe=null,vt=null,_e=null;return{setTest:function(Yt){k||(Yt?ot(s.STENCIL_TEST):Mt(s.STENCIL_TEST))},setMask:function(Yt){et!==Yt&&!k&&(s.stencilMask(Yt),et=Yt)},setFunc:function(Yt,Ft,be){(xt!==Yt||St!==Ft||Nt!==be)&&(s.stencilFunc(Yt,Ft,be),xt=Yt,St=Ft,Nt=be)},setOp:function(Yt,Ft,be){(Ut!==Yt||oe!==Ft||vt!==be)&&(s.stencilOp(Yt,Ft,be),Ut=Yt,oe=Ft,vt=be)},setLocked:function(Yt){k=Yt},setClear:function(Yt){_e!==Yt&&(s.clearStencil(Yt),_e=Yt)},reset:function(){k=!1,et=null,xt=null,St=null,Nt=null,Ut=null,oe=null,vt=null,_e=null}}}let r=new e,o=new n,c=new i,a={},l=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],g=null,p=!1,x=null,y=null,w=null,S=null,_=null,b=null,v=null,M=new qt(0,0,0),A=0,T=!1,E=null,R=null,C=null,I=null,D=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,X=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=X>=1):q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=X>=2);let Y=null,nt={},ut=s.getParameter(s.SCISSOR_BOX),at=s.getParameter(s.VIEWPORT),V=new ye().fromArray(ut),Q=new ye().fromArray(at);function ht(k,et,xt,St){let Nt=new Uint8Array(4),Ut=s.createTexture();s.bindTexture(k,Ut),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let oe=0;oe<xt;oe++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,St,0,s.RGBA,s.UNSIGNED_BYTE,Nt):s.texImage2D(et+oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Nt);return Ut}let It={};It[s.TEXTURE_2D]=ht(s.TEXTURE_2D,s.TEXTURE_2D,1),It[s.TEXTURE_CUBE_MAP]=ht(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[s.TEXTURE_2D_ARRAY]=ht(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),It[s.TEXTURE_3D]=ht(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),ot(s.DEPTH_TEST),o.setFunc(fr),Et(!1),ge(Ph),ot(s.CULL_FACE),bt(Bs);function ot(k){u[k]!==!0&&(s.enable(k),u[k]=!0)}function Mt(k){u[k]!==!1&&(s.disable(k),u[k]=!1)}function re(k,et){return k===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===et&&d[s.READ_FRAMEBUFFER]===et?!1:(s.bindFramebuffer(s.FRAMEBUFFER,et),d[s.DRAW_FRAMEBUFFER]=et,d[s.READ_FRAMEBUFFER]=et,!0):d[k]===et?!1:(s.bindFramebuffer(k,et),d[k]=et,!0)}function wt(k){return k===s.FRAMEBUFFER&&(k=s.DRAW_FRAMEBUFFER),d[k]||null}function Vt(k,et){let xt=m,St=!1;if(k){xt=f.get(et),xt===void 0&&(xt=[],f.set(et,xt));let Nt=k.textures;if(xt.length!==Nt.length||xt[0]!==s.COLOR_ATTACHMENT0){for(let Ut=0,oe=Nt.length;Ut<oe;Ut++)xt[Ut]=s.COLOR_ATTACHMENT0+Ut;xt.length=Nt.length,St=!0}}else xt[0]!==s.BACK&&(xt[0]=s.BACK,St=!0);St&&s.drawBuffers(xt)}function Qt(k){return g!==k?(s.useProgram(k),g=k,!0):!1}let st={[ks]:s.FUNC_ADD,[td]:s.FUNC_SUBTRACT,[ed]:s.FUNC_REVERSE_SUBTRACT};st[nd]=s.MIN,st[id]=s.MAX;let _t={[sd]:s.ZERO,[Lo]:s.ONE,[rd]:s.SRC_COLOR,[Nh]:s.SRC_ALPHA,[ud]:s.SRC_ALPHA_SATURATE,[cd]:s.DST_COLOR,[ad]:s.DST_ALPHA,[od]:s.ONE_MINUS_SRC_COLOR,[Uh]:s.ONE_MINUS_SRC_ALPHA,[hd]:s.ONE_MINUS_DST_COLOR,[ld]:s.ONE_MINUS_DST_ALPHA,[fd]:s.CONSTANT_COLOR,[dd]:s.ONE_MINUS_CONSTANT_COLOR,[pd]:s.CONSTANT_ALPHA,[md]:s.ONE_MINUS_CONSTANT_ALPHA};function bt(k,et,xt,St,Nt,Ut,oe,vt,_e,Yt){if(k===Bs){p===!0&&(Mt(s.BLEND),p=!1);return}if(p===!1&&(ot(s.BLEND),p=!0),k!==wl){if(k!==x||Yt!==T){if((y!==ks||_!==ks)&&(s.blendEquation(s.FUNC_ADD),y=ks,_=ks),Yt)switch(k){case Ar:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vn:s.blendFunc(s.ONE,s.ONE);break;case Lh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:se("WebGLState: Invalid blending: ",k);break}else switch(k){case Ar:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Lh:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",k);break}w=null,S=null,b=null,v=null,M.set(0,0,0),A=0,x=k,T=Yt}return}Nt=Nt||et,Ut=Ut||xt,oe=oe||St,(et!==y||Nt!==_)&&(s.blendEquationSeparate(st[et],st[Nt]),y=et,_=Nt),(xt!==w||St!==S||Ut!==b||oe!==v)&&(s.blendFuncSeparate(_t[xt],_t[St],_t[Ut],_t[oe]),w=xt,S=St,b=Ut,v=oe),(vt.equals(M)===!1||_e!==A)&&(s.blendColor(vt.r,vt.g,vt.b,_e),M.copy(vt),A=_e),x=k,T=!1}function Bt(k,et){k.side===ze?Mt(s.CULL_FACE):ot(s.CULL_FACE);let xt=k.side===xn;et&&(xt=!xt),Et(xt),k.blending===Ar&&k.transparent===!1?bt(Bs):bt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let St=k.stencilWrite;c.setTest(St),St&&(c.setMask(k.stencilWriteMask),c.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),c.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Te(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):Mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Et(k){E!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),E=k)}function ge(k){k!==Kf?(ot(s.CULL_FACE),k!==R&&(k===Ph?s.cullFace(s.BACK):k===jf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Mt(s.CULL_FACE),R=k}function $t(k){k!==C&&(O&&s.lineWidth(k),C=k)}function Te(k,et,xt){k?(ot(s.POLYGON_OFFSET_FILL),(I!==et||D!==xt)&&(I=et,D=xt,o.getReversed()&&(et=-et,xt=-xt),s.polygonOffset(et,xt))):Mt(s.POLYGON_OFFSET_FILL)}function Re(k){k?ot(s.SCISSOR_TEST):Mt(s.SCISSOR_TEST)}function Ue(k){k===void 0&&(k=s.TEXTURE0+F-1),Y!==k&&(s.activeTexture(k),Y=k)}function W(k,et,xt){xt===void 0&&(Y===null?xt=s.TEXTURE0+F-1:xt=Y);let St=nt[xt];St===void 0&&(St={type:void 0,texture:void 0},nt[xt]=St),(St.type!==k||St.texture!==et)&&(Y!==xt&&(s.activeTexture(xt),Y=xt),s.bindTexture(k,et||It[k]),St.type=k,St.texture=et)}function hn(){let k=nt[Y];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ae(){try{s.compressedTexImage2D(...arguments)}catch(k){se("WebGLState:",k)}}function Ve(){try{s.compressedTexImage3D(...arguments)}catch(k){se("WebGLState:",k)}}function Tt(){try{s.texSubImage2D(...arguments)}catch(k){se("WebGLState:",k)}}function rn(){try{s.texSubImage3D(...arguments)}catch(k){se("WebGLState:",k)}}function ie(){try{s.compressedTexSubImage2D(...arguments)}catch(k){se("WebGLState:",k)}}function le(){try{s.compressedTexSubImage3D(...arguments)}catch(k){se("WebGLState:",k)}}function N(){try{s.texStorage2D(...arguments)}catch(k){se("WebGLState:",k)}}function P(){try{s.texStorage3D(...arguments)}catch(k){se("WebGLState:",k)}}function Z(){try{s.texImage2D(...arguments)}catch(k){se("WebGLState:",k)}}function gt(){try{s.texImage3D(...arguments)}catch(k){se("WebGLState:",k)}}function ct(k){return h[k]!==void 0?h[k]:s.getParameter(k)}function At(k,et){h[k]!==et&&(s.pixelStorei(k,et),h[k]=et)}function Pt(k){V.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),V.copy(k))}function it(k){Q.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),Q.copy(k))}function rt(k,et){let xt=l.get(et);xt===void 0&&(xt=new WeakMap,l.set(et,xt));let St=xt.get(k);St===void 0&&(St=s.getUniformBlockIndex(et,k.name),s.uniformBlockBinding(et,St,St),xt.set(k,St))}function Ct(k,et,xt){let Nt=l.get(et).get(k);a[Nt]!==xt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Nt,xt),a[Nt]=xt)}function Gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},Y=null,nt={},d={},a={},f=new WeakMap,m=[],g=null,p=!1,x=null,y=null,w=null,S=null,_=null,b=null,v=null,M=new qt(0,0,0),A=0,T=!1,E=null,R=null,C=null,I=null,D=null,V.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:ot,disable:Mt,bindFramebuffer:re,getBoundFramebuffer:wt,drawBuffers:Vt,useProgram:Qt,setBlending:bt,setMaterial:Bt,setFlipSided:Et,setCullFace:ge,setLineWidth:$t,setPolygonOffset:Te,setScissorTest:Re,activeTexture:Ue,bindTexture:W,unbindTexture:hn,compressedTexImage2D:Ae,compressedTexImage3D:Ve,texImage2D:Z,texImage3D:gt,pixelStorei:At,getParameter:ct,updateUBOMapping:rt,uniformBlockBinding:Ct,texStorage2D:N,texStorage3D:P,texSubImage2D:Tt,texSubImage3D:rn,compressedTexSubImage2D:ie,compressedTexSubImage3D:le,scissor:Pt,viewport:it,reset:Gt}}function n_(s,t,e,n,i,r,o){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,g=new FinalizationRegistry(N=>m.delete(N)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,P){return p?new OffscreenCanvas(N,P):no("canvas")}function y(N,P,Z){let gt=1,ct=le(N);if((ct.width>Z||ct.height>Z)&&(gt=Z/Math.max(ct.width,ct.height)),gt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let At=Math.floor(gt*ct.width),Pt=Math.floor(gt*ct.height);d===void 0&&(d=x(At,Pt));let it=P?x(At,Pt):d;return it.width=At,it.height=Pt,it.getContext("2d").drawImage(N,0,0,At,Pt),ne("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+At+"x"+Pt+")."),it}else return"data"in N&&ne("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),N;return N}function w(N){return N.type===qn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function S(N){s.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(N,P,Z,gt,ct,At=!1){if(N!==null){if(s[N]!==void 0)return s[N];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Pt;gt&&(Pt=t.get("EXT_texture_norm16"),Pt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=P;if(P===s.RED&&(Z===s.FLOAT&&(it=s.R32F),Z===s.HALF_FLOAT&&(it=s.R16F),Z===s.UNSIGNED_BYTE&&(it=s.R8),Z===s.UNSIGNED_SHORT&&Pt&&(it=Pt.R16_EXT),Z===s.SHORT&&Pt&&(it=Pt.R16_SNORM_EXT)),P===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(it=s.R8UI),Z===s.UNSIGNED_SHORT&&(it=s.R16UI),Z===s.UNSIGNED_INT&&(it=s.R32UI),Z===s.BYTE&&(it=s.R8I),Z===s.SHORT&&(it=s.R16I),Z===s.INT&&(it=s.R32I)),P===s.RG&&(Z===s.FLOAT&&(it=s.RG32F),Z===s.HALF_FLOAT&&(it=s.RG16F),Z===s.UNSIGNED_BYTE&&(it=s.RG8),Z===s.UNSIGNED_SHORT&&Pt&&(it=Pt.RG16_EXT),Z===s.SHORT&&Pt&&(it=Pt.RG16_SNORM_EXT)),P===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(it=s.RG8UI),Z===s.UNSIGNED_SHORT&&(it=s.RG16UI),Z===s.UNSIGNED_INT&&(it=s.RG32UI),Z===s.BYTE&&(it=s.RG8I),Z===s.SHORT&&(it=s.RG16I),Z===s.INT&&(it=s.RG32I)),P===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(it=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(it=s.RGB16UI),Z===s.UNSIGNED_INT&&(it=s.RGB32UI),Z===s.BYTE&&(it=s.RGB8I),Z===s.SHORT&&(it=s.RGB16I),Z===s.INT&&(it=s.RGB32I)),P===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),Z===s.UNSIGNED_INT&&(it=s.RGBA32UI),Z===s.BYTE&&(it=s.RGBA8I),Z===s.SHORT&&(it=s.RGBA16I),Z===s.INT&&(it=s.RGBA32I)),P===s.RGB&&(Z===s.UNSIGNED_SHORT&&Pt&&(it=Pt.RGB16_EXT),Z===s.SHORT&&Pt&&(it=Pt.RGB16_SNORM_EXT),Z===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),Z===s.UNSIGNED_INT_10F_11F_11F_REV&&(it=s.R11F_G11F_B10F)),P===s.RGBA){let rt=At?eo:Pe.getTransfer(ct);Z===s.FLOAT&&(it=s.RGBA32F),Z===s.HALF_FLOAT&&(it=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(it=rt===Oe?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT&&Pt&&(it=Pt.RGBA16_EXT),Z===s.SHORT&&Pt&&(it=Pt.RGBA16_SNORM_EXT),Z===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(N,P){let Z;return N?P===null||P===ni||P===Vs?Z=s.DEPTH24_STENCIL8:P===qn?Z=s.DEPTH32F_STENCIL8:P===Er&&(Z=s.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ni||P===Vs?Z=s.DEPTH_COMPONENT24:P===qn?Z=s.DEPTH_COMPONENT32F:P===Er&&(Z=s.DEPTH_COMPONENT16),Z}function M(N,P){return w(N)===!0||N.isFramebufferTexture&&N.minFilter!==en&&N.minFilter!==ke?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function A(N){let P=new WeakRef(N);n.get(N).__ref=P,m.add(P),g.register(N,P,P)}function T(N){let P=n.get(N).__ref;P!==void 0&&(m.delete(P),g.unregister(P))}function E(N){C(N.target)}function R(N){I(N.target)}function C(N){N.removeEventListener("dispose",E),T(N),F(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function I(N){N.removeEventListener("dispose",R),T(N),X(N)}function D(){for(let N of m){let P=N.deref();P!==void 0&&(P.isRenderTarget===!0?I(P):C(P))}m.clear(),h.clear()}function F(N){let P=n.get(N);if(P.__webglInit===void 0)return;let Z=N.source,gt=f.get(Z);if(gt){let ct=gt[P.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&O(N),Object.keys(gt).length===0&&f.delete(Z)}n.remove(N)}function O(N){let P=n.get(N);s.deleteTexture(P.__webglTexture);let Z=N.source,gt=f.get(Z);delete gt[P.__cacheKey],o.memory.textures--}function X(N){let P=n.get(N);P.__depthDisposeCallback&&P.__depthDisposeCallback();let Z=N.depthTexture;if(Z&&Z.renderTarget===N&&C(Z),N.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(P.__webglFramebuffer[ct]))for(let At=0;At<P.__webglFramebuffer[ct].length;At++)s.deleteFramebuffer(P.__webglFramebuffer[ct][At]);else s.deleteFramebuffer(P.__webglFramebuffer[ct]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[ct])}else{if(Array.isArray(P.__webglFramebuffer))for(let ct=0;ct<P.__webglFramebuffer.length;ct++)s.deleteFramebuffer(P.__webglFramebuffer[ct]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ct=0;ct<P.__webglColorRenderbuffer.length;ct++)P.__webglColorRenderbuffer[ct]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[ct]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let gt=N.textures;for(let ct=0,At=gt.length;ct<At;ct++){let Pt=n.get(gt[ct]);Pt.__webglTexture&&(s.deleteTexture(Pt.__webglTexture),o.memory.textures--),n.remove(gt[ct])}n.remove(N)}let q=0;function Y(){q=0}function nt(){return q}function ut(N){q=N}function at(){let N=q;return N>=i.maxTextures&&ne("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,N}function V(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.mipmapsAutoUpdate),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function Q(N,P){let Z=n.get(N);if(N.isVideoTexture&&rn(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){let gt=N.image;if(gt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(Z,N,P);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+P)}function ht(N,P){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){bt(Z,N,P);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+P)}function It(N,P){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){bt(Z,N,P);return}e.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+P)}function ot(N,P){let Z=n.get(N);if(N.version>0&&Z.__version!==N.version){Bt(Z,N,P);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+P)}let Mt={[Ki]:s.REPEAT,[Ci]:s.CLAMP_TO_EDGE,[$a]:s.MIRRORED_REPEAT},re={[en]:s.NEAREST,[Tl]:s.NEAREST_MIPMAP_NEAREST,[Wh]:s.NEAREST_MIPMAP_LINEAR,[ke]:s.LINEAR,[_d]:s.LINEAR_MIPMAP_NEAREST,[Ui]:s.LINEAR_MIPMAP_LINEAR},wt={[Md]:s.NEVER,[jh]:s.ALWAYS,[wd]:s.LESS,[Ho]:s.LEQUAL,[Td]:s.EQUAL,[Kh]:s.GEQUAL,[Ad]:s.GREATER,[Ed]:s.NOTEQUAL};function Vt(N,P){let Z=P.magFilter,gt=P.minFilter;if(P.type===qn&&P.format!==Ii&&P.format!==Fi&&t.has("OES_texture_float_linear")===!1&&((Z!==en||gt!==en&&gt!==Tl)&&Ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=en,gt=gt!==en&&gt!==ke&&P.mipmaps.length>0?Tl:en),s.texParameteri(N,s.TEXTURE_WRAP_S,Mt[P.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,Mt[P.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,Mt[P.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,re[Z]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,re[gt]),P.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,wt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===en||P.minFilter!==Wh&&P.minFilter!==Ui||P.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Qt(N,P){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",E),A(P));let gt=P.source,ct=f.get(gt);ct===void 0&&(ct={},f.set(gt,ct));let At=V(P);if(At!==N.__cacheKey){ct[At]===void 0&&(ct[At]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ct[At].usedTimes++;let Pt=ct[N.__cacheKey];Pt!==void 0&&(ct[N.__cacheKey].usedTimes--,Pt.usedTimes===0&&O(P)),N.__cacheKey=At,N.__webglTexture=ct[At].texture}return Z}function st(N,P,Z){return Math.floor(Math.floor(N/Z)/P)}function _t(N,P,Z,gt){let At=N.updateRanges;if(At.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,P.width,P.height,Z,gt,P.data);else{At.sort((Gt,k)=>Gt.start-k.start);let Pt=0;for(let Gt=1;Gt<At.length;Gt++){let k=At[Pt],et=At[Gt],xt=k.start+k.count,St=st(et.start,P.width,4),Nt=st(k.start,P.width,4);et.start<=xt+1&&St===Nt&&st(et.start+et.count-1,P.width,4)===St?k.count=Math.max(k.count,et.start+et.count-k.start):(++Pt,At[Pt]=et)}At.length=Pt+1;let it=e.getParameter(s.UNPACK_ROW_LENGTH),rt=e.getParameter(s.UNPACK_SKIP_PIXELS),Ct=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,P.width);for(let Gt=0,k=At.length;Gt<k;Gt++){let et=At[Gt],xt=Math.floor(et.start/4),St=Math.ceil(et.count/4),Nt=xt%P.width,Ut=Math.floor(xt/P.width),oe=St,vt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(s.TEXTURE_2D,0,Nt,Ut,oe,vt,Z,gt,P.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,it),e.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct)}}function bt(N,P,Z){let gt=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(gt=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(gt=s.TEXTURE_3D);let ct=Qt(N,P),At=P.source;e.bindTexture(gt,N.__webglTexture,s.TEXTURE0+Z);let Pt=n.get(At);if(At.version!==Pt.__version||ct===!0){if(e.activeTexture(s.TEXTURE0+Z),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let vt=Pe.getPrimaries(Pe.workingColorSpace),_e=P.colorSpace===bi?null:Pe.getPrimaries(P.colorSpace),Yt=P.colorSpace===bi||vt===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment);let rt=y(P.image,!1,i.maxTextureSize);rt=ie(P,rt);let Ct=r.convert(P.format,P.colorSpace),Gt=r.convert(P.type),k=b(P.internalFormat,Ct,Gt,P.normalized,P.colorSpace,P.isVideoTexture);Vt(gt,P);let et,xt=P.mipmaps,St=P.isVideoTexture!==!0,Nt=Pt.__version===void 0||ct===!0,Ut=At.dataReady,oe=M(P,rt);if(P.isDepthTexture)k=v(P.format===Fi,P.type),Nt&&(St?e.texStorage2D(s.TEXTURE_2D,1,k,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,k,rt.width,rt.height,0,Ct,Gt,null));else if(P.isDataTexture)if(xt.length>0){St&&Nt&&e.texStorage2D(s.TEXTURE_2D,oe,k,xt[0].width,xt[0].height);for(let vt=0,_e=xt.length;vt<_e;vt++)et=xt[vt],St?Ut&&e.texSubImage2D(s.TEXTURE_2D,vt,0,0,et.width,et.height,Ct,Gt,et.data):e.texImage2D(s.TEXTURE_2D,vt,k,et.width,et.height,0,Ct,Gt,et.data);P.generateMipmaps=!1}else St?(Nt&&e.texStorage2D(s.TEXTURE_2D,oe,k,rt.width,rt.height),Ut&&_t(P,rt,Ct,Gt)):e.texImage2D(s.TEXTURE_2D,0,k,rt.width,rt.height,0,Ct,Gt,rt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){St&&Nt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,oe,k,xt[0].width,xt[0].height,rt.depth);for(let vt=0,_e=xt.length;vt<_e;vt++)if(et=xt[vt],P.format!==Xn)if(Ct!==null)if(St){if(Ut)if(P.layerUpdates.size>0){let Yt=ou(et.width,et.height,P.format,P.type);for(let Ft of P.layerUpdates){let be=et.data.subarray(Ft*Yt/et.data.BYTES_PER_ELEMENT,(Ft+1)*Yt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,Ft,et.width,et.height,1,Ct,be)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,0,et.width,et.height,rt.depth,Ct,et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,vt,k,et.width,et.height,rt.depth,0,et.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Ut&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,0,et.width,et.height,rt.depth,Ct,Gt,et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,vt,k,et.width,et.height,rt.depth,0,Ct,Gt,et.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{St&&Nt&&e.texStorage2D(s.TEXTURE_2D,oe,k,xt[0].width,xt[0].height);for(let vt=0,_e=xt.length;vt<_e;vt++)et=xt[vt],P.format!==Xn?Ct!==null?St?Ut&&e.compressedTexSubImage2D(s.TEXTURE_2D,vt,0,0,et.width,et.height,Ct,et.data):e.compressedTexImage2D(s.TEXTURE_2D,vt,k,et.width,et.height,0,et.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Ut&&e.texSubImage2D(s.TEXTURE_2D,vt,0,0,et.width,et.height,Ct,Gt,et.data):e.texImage2D(s.TEXTURE_2D,vt,k,et.width,et.height,0,Ct,Gt,et.data)}else if(P.isDataArrayTexture)if(St){if(Nt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,oe,k,rt.width,rt.height,rt.depth),Ut)if(P.layerUpdates.size>0){let vt=ou(rt.width,rt.height,P.format,P.type);for(let _e of P.layerUpdates){let Yt=rt.data.subarray(_e*vt/rt.data.BYTES_PER_ELEMENT,(_e+1)*vt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,_e,rt.width,rt.height,1,Ct,Gt,Yt)}P.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Ct,Gt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,k,rt.width,rt.height,rt.depth,0,Ct,Gt,rt.data);else if(P.isData3DTexture)St?(Nt&&e.texStorage3D(s.TEXTURE_3D,oe,k,rt.width,rt.height,rt.depth),Ut&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Ct,Gt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,k,rt.width,rt.height,rt.depth,0,Ct,Gt,rt.data);else if(P.isFramebufferTexture){if(Nt)if(St)e.texStorage2D(s.TEXTURE_2D,oe,k,rt.width,rt.height);else{let vt=rt.width,_e=rt.height;for(let Yt=0;Yt<oe;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,k,vt,_e,0,Ct,Gt,null),vt>>=1,_e>>=1}}else if(P.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let vt=s.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==vt){vt.appendChild(rt),h.add(P),vt.onpaint=be=>{let un=be.changedElements;for(let fi of h)un.includes(fi.image)&&(fi.needsUpdate=!0)},vt.requestPaint();return}let _e;try{_e=vt.getElementImageDefaultSize(rt)}catch(be){if(be.name!=="InvalidStateError")throw be;vt.requestPaint();return}let Yt=Math.ceil(_e.width),Ft=Math.ceil(_e.height);if(Yt===0||Ft===0)return;(Nt||N.__width!==Yt||N.__height!==Ft)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Yt,Ft,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=Yt,N.__height=Ft),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,rt,{width:Yt,height:Ft}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(xt.length>0){if(St&&Nt){let vt=le(xt[0]);e.texStorage2D(s.TEXTURE_2D,oe,k,vt.width,vt.height)}for(let vt=0,_e=xt.length;vt<_e;vt++)et=xt[vt],St?Ut&&e.texSubImage2D(s.TEXTURE_2D,vt,0,0,Ct,Gt,et):e.texImage2D(s.TEXTURE_2D,vt,k,Ct,Gt,et);P.generateMipmaps=!1}else if(St){if(Nt){let vt=le(rt);e.texStorage2D(s.TEXTURE_2D,oe,k,vt.width,vt.height)}Ut&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,Gt,rt)}else e.texImage2D(s.TEXTURE_2D,0,k,Ct,Gt,rt);w(P)&&P.mipmapsAutoUpdate===!0&&S(gt),Pt.__version=At.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function Bt(N,P,Z){if(P.image.length!==6)return;let gt=Qt(N,P),ct=P.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+Z);let At=n.get(ct);if(ct.version!==At.__version||gt===!0){e.activeTexture(s.TEXTURE0+Z);let Pt=Pe.getPrimaries(Pe.workingColorSpace),it=P.colorSpace===bi?null:Pe.getPrimaries(P.colorSpace),rt=P.colorSpace===bi||Pt===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Ct=P.isCompressedTexture||P.image[0].isCompressedTexture,Gt=P.image[0]&&P.image[0].isDataTexture,k=[];for(let Ft=0;Ft<6;Ft++)!Ct&&!Gt?k[Ft]=y(P.image[Ft],!0,i.maxCubemapSize):k[Ft]=Gt?P.image[Ft].image:P.image[Ft],k[Ft]=ie(P,k[Ft]);let et=k[0],xt=r.convert(P.format,P.colorSpace),St=r.convert(P.type),Nt=b(P.internalFormat,xt,St,P.normalized,P.colorSpace),Ut=P.isVideoTexture!==!0,oe=At.__version===void 0||gt===!0,vt=ct.dataReady,_e=M(P,et);Vt(s.TEXTURE_CUBE_MAP,P);let Yt;if(P.isDepthTexture){if(Nt=v(P.format===Fi,P.type),oe)if(Ut)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Nt,et.width,et.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Nt,et.width,et.height,0,xt,St,null)}else if(Ct){Ut&&oe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,_e,Nt,et.width,et.height);for(let Ft=0;Ft<6;Ft++){Yt=k[Ft].mipmaps;for(let be=0;be<Yt.length;be++){let un=Yt[be];P.format!==Xn?xt!==null?Ut?vt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,0,0,un.width,un.height,xt,un.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,Nt,un.width,un.height,0,un.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,0,0,un.width,un.height,xt,St,un.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,Nt,un.width,un.height,0,xt,St,un.data)}}}else{if(Yt=P.mipmaps,Ut&&oe){Yt.length>0&&_e++;let Ft=le(k[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,_e,Nt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Gt){Ut?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,k[Ft].width,k[Ft].height,xt,St,k[Ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Nt,k[Ft].width,k[Ft].height,0,xt,St,k[Ft].data);for(let be=0;be<Yt.length;be++){let fi=Yt[be].image[Ft].image;Ut?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,0,0,fi.width,fi.height,xt,St,fi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,Nt,fi.width,fi.height,0,xt,St,fi.data)}}else{Ut?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,xt,St,k[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Nt,xt,St,k[Ft]);for(let be=0;be<Yt.length;be++){let un=Yt[be];Ut?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,0,0,xt,St,un.image[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,Nt,xt,St,un.image[Ft])}}}w(P)&&P.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),At.__version=ct.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function Et(N,P,Z,gt,ct,At){let Pt=r.convert(Z.format,Z.colorSpace),it=r.convert(Z.type),rt=b(Z.internalFormat,Pt,it,Z.normalized,Z.colorSpace),Ct=n.get(P),Gt=n.get(Z);if(Gt.__renderTarget=P,!Ct.__hasExternalTextures){let k=Math.max(1,P.width>>At),et=Math.max(1,P.height>>At);ct===s.TEXTURE_3D||ct===s.TEXTURE_2D_ARRAY?e.texImage3D(ct,At,rt,k,et,P.depth,0,Pt,it,null):e.texImage2D(ct,At,rt,k,et,0,Pt,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),Tt(P)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,ct,Gt.__webglTexture,0,Ve(P)):(ct===s.TEXTURE_2D||ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,gt,ct,Gt.__webglTexture,At),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(N,P,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,N),P.depthBuffer){let gt=P.depthTexture,ct=gt&&gt.isDepthTexture?gt.type:null,At=v(P.stencilBuffer,ct),Pt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Tt(P)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ve(P),At,P.width,P.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve(P),At,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,At,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pt,s.RENDERBUFFER,N)}else{let gt=P.textures;for(let ct=0;ct<gt.length;ct++){let At=gt[ct],Pt=r.convert(At.format,At.colorSpace),it=r.convert(At.type),rt=b(At.internalFormat,Pt,it,At.normalized,At.colorSpace);Tt(P)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ve(P),rt,P.width,P.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve(P),rt,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,rt,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function $t(N,P,Z){let gt=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(P.depthTexture);ct.__renderTarget=P;let At=gt?P.depthTexture.image[0]:P.depthTexture.image;(!ct.__webglTexture||At.width!==P.width||At.height!==P.height)&&(At.width=P.width,At.height=P.height,P.depthTexture.needsUpdate=!0),gt?ot(P.depthTexture,0):Q(P.depthTexture,0);let Pt=ct.__webglTexture,it=Ve(P),rt=gt?s.TEXTURE_CUBE_MAP_POSITIVE_X+Z:s.TEXTURE_2D,Ct=P.depthTexture.format===Fi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(P.depthTexture.format===Ii)Tt(P)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ct,rt,Pt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,Ct,rt,Pt,0);else if(P.depthTexture.format===Fi)Tt(P)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ct,rt,Pt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,Ct,rt,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(N){let P=n.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let gt=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),gt){let ct=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,gt.removeEventListener("dispose",ct)};gt.addEventListener("dispose",ct),P.__depthDisposeCallback=ct}P.__boundDepthTexture=gt}if(N.depthTexture&&!P.__autoAllocateDepthBuffer)if(Z)for(let gt=0;gt<6;gt++)$t(P.__webglFramebuffer[gt],N,gt);else N.texture.mipmaps.length>0?$t(P.__webglFramebuffer[0],N,0):$t(P.__webglFramebuffer,N,0);else if(Z){P.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[gt]),P.__webglDepthbuffer[gt]===void 0)P.__webglDepthbuffer[gt]=s.createRenderbuffer(),ge(P.__webglDepthbuffer[gt],N,!1);else{let ct=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=P.__webglDepthbuffer[gt];s.bindRenderbuffer(s.RENDERBUFFER,At),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,At)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),ge(P.__webglDepthbuffer,N,!1);else{let ct=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,At),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,At)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(N,P,Z){let gt=n.get(N);P!==void 0&&Et(gt.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&Te(N)}function Ue(N){let P=N.texture,Z=n.get(N),gt=n.get(P);N.addEventListener("dispose",R),A(N);let ct=N.textures,At=N.isWebGLCubeRenderTarget===!0,Pt=ct.length>1;if(Pt||(gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture()),gt.__version=P.version,o.memory.textures++),At){Z.__webglFramebuffer=[];for(let it=0;it<6;it++)if(P.mipmaps.length>0){Z.__webglFramebuffer[it]=[];for(let rt=0;rt<P.mipmaps.length;rt++)Z.__webglFramebuffer[it][rt]=s.createFramebuffer()}else Z.__webglFramebuffer[it]=s.createFramebuffer()}else{if(P.mipmaps.length>0){Z.__webglFramebuffer=[];for(let it=0;it<P.mipmaps.length;it++)Z.__webglFramebuffer[it]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(Pt)for(let it=0,rt=ct.length;it<rt;it++){let Ct=n.get(ct[it]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&Tt(N)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let it=0;it<ct.length;it++){let rt=ct[it];Z.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[it]);let Ct=r.convert(rt.format,rt.colorSpace),Gt=r.convert(rt.type),k=b(rt.internalFormat,Ct,Gt,rt.normalized,rt.colorSpace,N.isXRRenderTarget===!0),et=Ve(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,k,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,Z.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),ge(Z.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(At){e.bindTexture(s.TEXTURE_CUBE_MAP,gt.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,P);for(let it=0;it<6;it++)if(P.mipmaps.length>0)for(let rt=0;rt<P.mipmaps.length;rt++)Et(Z.__webglFramebuffer[it][rt],N,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,rt);else Et(Z.__webglFramebuffer[it],N,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);w(P)?S(s.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(Pt){for(let it=0,rt=ct.length;it<rt;it++){let Ct=ct[it],Gt=n.get(Ct),k=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(k=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(k,Gt.__webglTexture),Vt(k,Ct),Et(Z.__webglFramebuffer,N,Ct,s.COLOR_ATTACHMENT0+it,k,0),w(Ct)&&S(k)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(it=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,gt.__webglTexture),Vt(it,P),P.mipmaps.length>0)for(let rt=0;rt<P.mipmaps.length;rt++)Et(Z.__webglFramebuffer[rt],N,P,s.COLOR_ATTACHMENT0,it,rt);else Et(Z.__webglFramebuffer,N,P,s.COLOR_ATTACHMENT0,it,0);w(P)?S(it):P.mipmaps.length>0&&s.texParameteri(it,s.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Te(N)}function W(N){let P=N.textures;for(let Z=0,gt=P.length;Z<gt;Z++){let ct=P[Z];if(w(ct)&&ct.mipmapsAutoUpdate===!0){let At=_(N),Pt=n.get(ct).__webglTexture;e.bindTexture(At,Pt),S(At),e.unbindTexture()}}}let hn=[];function Ae(N){if(N.samples>0){if(Tt(N)===!1){let P=N.textures,Z=N.width,gt=N.height,ct=s.COLOR_BUFFER_BIT,At=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pt=n.get(N),it=P.length>1;if(it)for(let Ct=0;Ct<P.length;Ct++)e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Ct=0;Ct<P.length;Ct++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ct|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ct|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ct]);let Gt=n.get(P[Ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Gt,0)}s.blitFramebuffer(0,0,Z,gt,0,0,Z,gt,ct,s.NEAREST),a===!0&&(hn.length=0,hn.push(s.COLOR_ATTACHMENT0+Ct),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&hn.push(At),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,hn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let Ct=0;Ct<P.length;Ct++){e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ct]);let Gt=n.get(P[Ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,Gt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&a){let P=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function Ve(N){return Math.min(i.maxSamples,N.samples)}function Tt(N){let P=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function rn(N){let P=o.render.frame;u.get(N)!==P&&(u.set(N,P),N.update())}function ie(N,P){let Z=N.colorSpace,gt=N.format,ct=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==to&&Z!==bi&&(Pe.getTransfer(Z)===Oe?(gt!==Xn||ct!==On)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",Z)),P}function le(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=at,this.resetTextureUnits=Y,this.getTextureUnits=nt,this.setTextureUnits=ut,this.setTexture2D=Q,this.setTexture2DArray=ht,this.setTexture3D=It,this.setTextureCube=ot,this.rebindTextures=Re,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Tt,this.dispose=D}function i_(s,t){function e(n,i=bi){let r,o=Pe.getTransfer(i);if(n===On)return s.UNSIGNED_BYTE;if(n===El)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Uo)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===qh)return s.BYTE;if(n===Xh)return s.SHORT;if(n===Er)return s.UNSIGNED_SHORT;if(n===Al)return s.INT;if(n===ni)return s.UNSIGNED_INT;if(n===qn)return s.FLOAT;if(n===yi)return s.HALF_FLOAT;if(n===Zh)return s.ALPHA;if(n===Fo)return s.RGB;if(n===Xn)return s.RGBA;if(n===Ii)return s.DEPTH_COMPONENT;if(n===Fi)return s.DEPTH_STENCIL;if(n===Rl)return s.RED;if(n===Il)return s.RED_INTEGER;if(n===ys)return s.RG;if(n===Pl)return s.RG_INTEGER;if(n===Ll)return s.RGBA_INTEGER;if(n===Oo||n===zo||n===Bo||n===ko)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===zl||n===Bl||n===kl||n===Gl||n===Go||n===Vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===zl)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===kl)return r.COMPRESSED_R11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Go)return r.COMPRESSED_RG11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hl||n===Wl||n===ql||n===Xl||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===sc||n===rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===ac||n===Vo||n===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var s_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r_=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ce({vertexShader:s_,fragmentShader:r_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends Pi{constructor(t,e){super();let n=this,i=null,r=1,o=null,c="local-floor",a=1,l=null,u=null,h=null,d=null,f=null,m=null,g=typeof XRWebGLBinding<"u",p=new bu,x={},y=e.getContextAttributes(),w=null,S=null,_=[],b=[],v=new pt,M=null,A=null,T=new gn;T.viewport=new ye;let E=new gn;E.viewport=new ye;let R=[T,E],C=new Sl,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Q=_[V];return Q===void 0&&(Q=new xr,_[V]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(V){let Q=_[V];return Q===void 0&&(Q=new xr,_[V]=Q),Q.getGripSpace()},this.getHand=function(V){let Q=_[V];return Q===void 0&&(Q=new xr,_[V]=Q),Q.getHandSpace()};function F(V){let Q=b.indexOf(V.inputSource);if(Q===-1)return;let ht=_[Q];ht!==void 0&&(ht.update(V.inputSource,V.frame,l||o),ht.dispatchEvent({type:V.type,data:V.inputSource}))}function O(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",X);for(let V=0;V<_.length;V++){let Q=b[V];Q!==null&&(b[V]=null,_[V].disconnect(Q))}I=null,D=null,p.reset();for(let V in x)delete x[V];if(t.setRenderTarget(w),f=null,d=null,h=null,i=null,S=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),A!==null){let V=A.camera;V.fov=A.fov,V.zoom=A.zoom,V.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){c=V,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",O),i.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,It=null,ot=null;y.depth&&(ot=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=y.stencil?Fi:Ii,It=y.stencil?Vs:ni);let Mt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Mt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new nn(d.textureWidth,d.textureHeight,{format:Xn,type:On,depthTexture:new _i(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new nn(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await i.requestReferenceSpace(c),at.setContext(i),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(V){for(let Q=0;Q<V.removed.length;Q++){let ht=V.removed[Q],It=b.indexOf(ht);It>=0&&(b[It]=null,_[It].disconnect(ht))}for(let Q=0;Q<V.added.length;Q++){let ht=V.added[Q],It=b.indexOf(ht);if(It===-1){for(let Mt=0;Mt<_.length;Mt++)if(Mt>=b.length){b.push(ht),It=Mt;break}else if(b[Mt]===null){b[Mt]=ht,It=Mt;break}if(It===-1)break}let ot=_[It];ot&&ot.connect(ht)}}function q(V,Q){Q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let Q=V.near,ht=V.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),C.near=E.near=T.near=Q,C.far=E.far=T.far=ht,(I!==C.near||D!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,D=C.far),C.layers.mask=V.layers.mask|6,T.layers.mask=C.layers.mask&-5,E.layers.mask=C.layers.mask&-3;let It=V.parent,ot=C.cameras;q(C,It);for(let Mt=0;Mt<ot.length;Mt++)q(ot[Mt],It);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&V.isPerspectiveCamera&&(A={camera:V,fov:V.fov,zoom:V.zoom}),Y(V,C,It)};function Y(V,Q,ht){ht===null?V.matrix.copy(Q.matrixWorld):(V.matrix.copy(ht.matrixWorld),V.matrix.invert(),V.matrix.multiply(Q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ka*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return a},this.setFoveation=function(V){a=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(V){return x[V]};let nt=null;function ut(V,Q){if(u=Q.getViewerPose(l||o),m=Q,u!==null){let ht=u.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let It=!1;ht.length!==C.cameras.length&&(C.cameras.length=0,It=!0);for(let wt=0;wt<ht.length;wt++){let Vt=ht[wt],Qt=null;if(f!==null)Qt=f.getViewport(Vt);else{let _t=h.getViewSubImage(d,Vt);Qt=_t.viewport,wt===0&&(t.setRenderTargetTextures(S,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(S))}let st=R[wt];st===void 0&&(st=new gn,st.layers.enable(wt),st.viewport=new ye,R[wt]=st),st.matrix.fromArray(Vt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Vt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),wt===0&&(C.matrix.copy(st.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),It===!0&&C.cameras.push(st)}let ot=i.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let wt=h.getDepthInformation(ht[0]);wt&&wt.isValid&&wt.texture&&p.init(wt,i.renderState)}if(ot&&ot.includes("camera-access")&&g){t.state.unbindTexture(),h=n.getBinding();for(let wt=0;wt<ht.length;wt++){let Vt=ht[wt].camera;if(Vt){let Qt=x[Vt];Qt||(Qt=new fo,x[Vt]=Qt);let st=h.getCameraImage(Vt);Qt.sourceTexture=st}}}}for(let ht=0;ht<_.length;ht++){let It=b[ht],ot=_[ht];It!==null&&ot!==void 0&&ot.update(It,Q,l||o)}nt&&nt(V,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}let at=new lp;at.setAnimationLoop(ut),this.setAnimationLoop=function(V){nt=V},this.dispose=function(){}}},o_=new he,vp=new ue;vp.set(-1,0,0,0,1,0,0,0,1);function a_(s,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,iu(s)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function i(p,x,y,w,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),h(p,x)):x.isMeshPhongMaterial?(r(p,x),u(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),d(p,x),x.isMeshPhysicalMaterial&&f(p,x,S)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),g(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(o(p,x),x.isLineDashedMaterial&&c(p,x)):x.isPointsMaterial?a(p,x,y,w):x.isSpriteMaterial?l(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===xn&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===xn&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let y=t.get(x),w=y.envMap,S=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(vp),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function o(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function c(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function a(p,x,y,w){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*y,p.scale.value=w*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function l(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function u(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function h(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function d(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,y){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===xn&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function g(p,x){let y=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function l_(s,t,e,n){let i={},r={};function o(y,w){let S=w.program;n.uniformBlockBinding(y,S,i[y.id])}function c(y,w){let S=i[y.id];S===void 0&&(m(y),S=a(y),i[y.id]=S,y.addEventListener("dispose",p));let _=w.program;n.updateUBOMapping(y,_);let b=t.render.frame;r[y.id]!==b&&(l(y),r[y.id]=b)}function a(y){let w=s.createBuffer(),S=y.__size,_=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,S,_),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function l(y){let w=i[y.id],S=y.uniforms,_=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let b=0,v=S.length;b<v;b++){let M=S[b];if(Array.isArray(M))for(let A=0,T=M.length;A<T;A++)u(M[A],b,A,_);else u(M,b,0,_)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,w,S,_){if(d(y,w,S,_)===!0){let b=y.__offset,v=y.value;if(Array.isArray(v)){let M=0;for(let A=0;A<v.length;A++){let T=v[A],E=g(T,!0);h(T,y.__data,M),M+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,y.__data)}}function h(y,w,S){typeof y=="number"||typeof y=="boolean"?w[S]=y:y.isMatrix3?(w[S]=y.elements[0],w[S+1]=y.elements[1],w[S+2]=y.elements[2],w[S+3]=0,w[S+4]=y.elements[3],w[S+5]=y.elements[4],w[S+6]=y.elements[5],w[S+7]=0,w[S+8]=y.elements[6],w[S+9]=y.elements[7],w[S+10]=y.elements[8],w[S+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-S),S):y.toArray(w,S)}function d(y,w,S,_){let b=y.value,v=w+"_"+S;if(Array.isArray(b)){_[v]===void 0&&(_[v]=[]);let M=_[v],A=!1;for(let T=0;T<b.length;T++)f(b[T],M,T)===!0&&(A=!0);return A}return f(b,_,v)}function f(y,w,S){if(w[S]===void 0)return typeof y=="number"||typeof y=="boolean"?w[S]=y:ArrayBuffer.isView(y)?w[S]=y.slice():w[S]=y.clone(),!0;{let _=w[S];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return w[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(_.equals(y)===!1)return _.copy(y),!0}}return!1}function m(y){let w=y.uniforms,S=0,_=16;for(let v=0,M=w.length;v<M;v++){let A=Array.isArray(w[v])?w[v]:[w[v]];for(let T=0,E=A.length;T<E;T++){let R=A[T],C=Array.isArray(R.value)?R.value:[R.value],I=Array.isArray(w[v])||Array.isArray(R.value),D=S;for(let O=0,X=C.length;O<X;O++){let q=C[O],Y=g(q,I),nt=S%_,ut=nt%Y.boundary,at=nt+ut;S+=ut,at!==0&&_-at<Y.storage&&(S+=_-at),O===0&&(D=S),S+=Y.storage}let F=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new F((S-D)/Float32Array.BYTES_PER_ELEMENT),R.__offset=D}}let b=S%_;return b>0&&(S+=_-b),y.__size=S,y.__cache={},this}function g(y,w){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(y){let w=y.target;w.removeEventListener("dispose",p),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function x(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:c,dispose:x}}var c_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function h_(){return Oi===null&&(Oi=new Qi(c_,16,16,ys,yi),Oi.name="DFG_LUT",Oi.minFilter=ke,Oi.magFilter=ke,Oi.wrapS=Ci,Oi.wrapT=Ci,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Rr=class{constructor(t={}){let{canvas:e=Rd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=On}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=f,p=new Set([Ll,Pl,Il]),x=new Set([On,ni,Er,Vs,El,Cl]),y=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,b=null,v=[],M=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,R=null,C=null,I=null,D=null;this._outputColorSpace=dn;let F=0,O=0,X=null,q=-1,Y=null,nt=new ye,ut=new ye,at=null,V=new qt(0),Q=0,ht=e.width,It=e.height,ot=1,Mt=null,re=null,wt=new ye(0,0,ht,It),Vt=new ye(0,0,ht,It),Qt=!1,st=new us,_t=new el,bt=!1,Bt=!1,Et=new he,ge=new G,$t=new ye,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Ue(){return X===null?ot:1}let W=n;function hn(L,H){return e.getContext(L,H)}let Ae,Ve,Tt,rn,ie,le,N,P,Z,gt,ct,At,Pt,it,rt,Ct,Gt,k,et,xt,St,Nt,Ut;try{let L={alpha:!0,depth:i,stencil:r,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),W===null){let H="webgl2";if(W=hn(H,L),W===null)throw hn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(L){throw e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),se("WebGLRenderer: "+L.message),L}function oe(){Ae=new bv(W),Ae.init(),St=new i_(W,Ae),Ve=new hv(W,Ae,t,St),Tt=new e_(W,Ae),Ve.reversedDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),C=W.createFramebuffer(),I=W.createFramebuffer(),D=W.createFramebuffer(),rn=new wv(W),ie=new G2,le=new n_(W,Ae,Tt,ie,Ve,St,rn),N=new yv(T),P=new M1(W),Nt=new lv(W,P),Z=new Sv(W,P,rn,Nt),gt=new Av(W,Z,P,Nt,rn),k=new Tv(W,Ve,le),rt=new uv(ie),ct=new k2(T,N,Ae,Ve,Nt,rt),At=new a_(T,ie),Pt=new H2,it=new $2(Ae),Gt=new av(T,N,Tt,gt,m,a),Ct=new t_(T,gt,Ve),Ut=new l_(W,rn,Ve,Tt),et=new cv(W,Ae,rn),xt=new Mv(W,Ae,rn),rn.programs=ct.programs,T.capabilities=Ve,T.extensions=Ae,T.properties=ie,T.renderLists=Pt,T.shadowMap=Ct,T.state=Tt,T.info=rn}g!==On&&(A=new Cv(g,e.width,e.height,c,i,r));let vt=new Su(T,W);this.xr=vt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let L=Ae.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ae.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(L){L===void 0||L===ot||(ot=L,this.setSize(ht,It,!1))},this.getSize=function(L){return L.set(ht,It)},this.setSize=function(L,H,j=!0){if(vt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=L,It=H,e.width=Math.floor(L*ot),e.height=Math.floor(H*ot),j===!0&&(e.style.width=L+"px",e.style.height=H+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,L,H)},this.getDrawingBufferSize=function(L){return L.set(ht*ot,It*ot).floor()},this.setDrawingBufferSize=function(L,H,j){ht=L,It=H,ot=j,e.width=Math.floor(L*j),e.height=Math.floor(H*j),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,L,H)},this.setEffects=function(L){if(g===On){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let H=0;H<L.length;H++)if(L[H].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(nt)},this.getViewport=function(L){return L.copy(wt)},this.setViewport=function(L,H,j,$){L.isVector4?wt.set(L.x,L.y,L.z,L.w):wt.set(L,H,j,$),Tt.viewport(nt.copy(wt).multiplyScalar(Ue()).round())},this.getScissor=function(L){return L.copy(Vt)},this.setScissor=function(L,H,j,$){L.isVector4?Vt.set(L.x,L.y,L.z,L.w):Vt.set(L,H,j,$),Tt.scissor(ut.copy(Vt).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(L){Tt.setScissorTest(Qt=L)},this.setOpaqueSort=function(L){Mt=L},this.setTransparentSort=function(L){re=L},this.getClearColor=function(L){return L.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(L=!0,H=!0,j=!0){let $=0;if(L){let J=!1;if(X!==null){let Lt=X.texture.format;J=p.has(Lt)}if(J){let Lt=X.texture.type,Ht=x.has(Lt),Dt=Gt.getClearColor(),zt=Gt.getClearAlpha(),te=Dt.r,ae=Dt.g,Ie=Dt.b;Ht?(y[0]=te,y[1]=ae,y[2]=Ie,y[3]=zt,W.clearBufferuiv(W.COLOR,0,y)):(w[0]=te,w[1]=ae,w[2]=Ie,w[3]=zt,W.clearBufferiv(W.COLOR,0,w))}else $|=W.COLOR_BUFFER_BIT}H&&($|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&W.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),A!==null&&A.dispose(),Gt.dispose(),Pt.dispose(),it.dispose(),le.dispose(),ie.dispose(),N.dispose(),gt.dispose(),Z.dispose(),Nt.dispose(),Ut.dispose(),ct.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Ku),vt.removeEventListener("sessionend",ju),ws.stop()};function _e(L){L.preventDefault(),tu("WebGLRenderer: Context Lost."),E=!0}function Yt(){tu("WebGLRenderer: Context Restored."),E=!1;let L=rn.autoReset,H=Ct.enabled,j=Ct.autoUpdate,$=Ct.needsUpdate,J=Ct.type;oe(),rn.autoReset=L,Ct.enabled=H,Ct.autoUpdate=j,Ct.needsUpdate=$,Ct.type=J}function Ft(L){se("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function be(L){let H=L.target;H.removeEventListener("dispose",be),un(H)}function un(L){fi(L),ie.remove(L)}function fi(L){let H=ie.get(L).programs;H!==void 0&&(H.forEach(function(j){ct.releaseProgram(j)}),(L.isShaderMaterial||L.isNodeMaterial)&&ct.releaseShaderCache(L))}this.renderBufferDirect=function(L,H,j,$,J,Lt){H===null&&(H=Te);let Ht=J.isMesh&&J.matrixWorld.determinantAffine()<0,Dt=tm(L,H,j,$,J);Tt.setMaterial($,Ht);let zt=j.index,te=1;if($.wireframe===!0){if(zt=Z.getWireframeAttribute(j),zt===void 0)return;te=2}let ae=j.drawRange,Ie=j.attributes.position,Xt=ae.start*te,Ee=(ae.start+ae.count)*te;Lt!==null&&(Xt=Math.max(Xt,Lt.start*te),Ee=Math.min(Ee,(Lt.start+Lt.count)*te)),zt!==null?(Xt=Math.max(Xt,0),Ee=Math.min(Ee,zt.count)):Ie!=null&&(Xt=Math.max(Xt,0),Ee=Math.min(Ee,Ie.count));let on=Ee-Xt;if(on<0||on===1/0)return;Nt.setup(J,$,Dt,j,zt);let Ye,He=et;if(zt!==null&&(Ye=P.get(zt),He=xt,He.setIndex(Ye)),J.isMesh)$.wireframe===!0?(Tt.setLineWidth($.wireframeLinewidth*Ue()),He.setMode(W.LINES)):He.setMode(W.TRIANGLES);else if(J.isLine){let Ln=$.linewidth;Ln===void 0&&(Ln=1),Tt.setLineWidth(Ln*Ue()),J.isLineSegments?He.setMode(W.LINES):J.isLineLoop?He.setMode(W.LINE_LOOP):He.setMode(W.LINE_STRIP)}else J.isPoints?He.setMode(W.POINTS):J.isSprite&&He.setMode(W.TRIANGLES);if(J.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))He.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ln=J._multiDrawStarts,Wt=J._multiDrawCounts,kn=J._multiDrawCount,Fe=zt?P.get(zt).bytesPerElement:1,Ts=ie.get($).currentProgram.getUniforms();for(let Dn=0;Dn<kn;Dn++)Ts.setValue(W,"_gl_DrawID",Dn),He.render(Ln[Dn]/Fe,Wt[Dn])}else if(J.isInstancedMesh)He.renderInstances(Xt,on,J.count);else if(j.isInstancedBufferGeometry){let Ln=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Wt=Math.min(j.instanceCount,Ln);He.renderInstances(Xt,on,Wt)}else He.render(Xt,on)};function Ju(L,H,j,$){R!==null&&L.isNodeMaterial&&R.setObject($,L),bt===!0&&rt.setState(L,j,!1),L.transparent===!0&&L.side===ze&&L.forceSinglePass===!1?(L.side=xn,L.needsUpdate=!0,Gr(L,H,$),L.side=vs,L.needsUpdate=!0,Gr(L,H,$),L.side=ze):Gr(L,H,$)}this.compile=function(L,H,j=null){j===null&&(j=L),R!==null&&R.renderStart(L,H,j),b=it.get(j),b.init(H),M.push(b),j.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),L!==j&&L.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights(),R!==null&&R.updateLights(b.state.lightsArray),Bt=this.localClippingEnabled,bt=rt.init(this.clippingPlanes,Bt),bt===!0&&rt.setGlobalState(this.clippingPlanes,H),R!==null&&Ct.render(b.state.shadowsArray,j,H);let $=new Set;return L.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Lt=J.material;if(Lt)if(Array.isArray(Lt))for(let Ht=0;Ht<Lt.length;Ht++){let Dt=Lt[Ht];Ju(Dt,j,H,J),$.add(Dt)}else Ju(Lt,j,H,J),$.add(Lt)}),b=M.pop(),R!==null&&R.renderEnd(),$},this.compileAsync=function(L,H,j=null){let $=this.compile(L,H,j);return new Promise(J=>{function Lt(){if($.forEach(function(Ht){let zt=ie.get(Ht).currentProgram;(zt===void 0||zt.isReady())&&$.delete(Ht)}),$.size===0){J(L);return}setTimeout(Lt,10)}Ae.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let kc=null;function j0(L){kc&&kc(L)}function Ku(){ws.stop()}function ju(){ws.start()}let ws=new lp;ws.setAnimationLoop(j0),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(L){kc=L,vt.setAnimationLoop(L),L===null?ws.stop():ws.start()},vt.addEventListener("sessionstart",Ku),vt.addEventListener("sessionend",ju),this.render=function(L,H){if(H!==void 0&&H.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;R!==null&&R.renderStart(L,H);let j=vt.enabled===!0&&vt.isPresenting===!0,$=A!==null&&(X===null||j)&&A.begin(T,X);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(H),H=vt.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,H,X),b=it.get(L,M.length),b.init(H),b.state.textureUnits=le.getTextureUnits(),M.push(b),Et.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?_t.setFromArrayCamera(H):st.setFromProjectionMatrix(Et,li,H.reversedDepth),Bt=this.localClippingEnabled,bt=rt.init(this.clippingPlanes,Bt),_=Pt.get(L,v.length),_.init(),v.push(_),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Ht=T.xr.getDepthSensingMesh();Ht!==null&&Gc(Ht,H,-1/0,T.sortObjects)}Gc(L,H,0,T.sortObjects),_.finish(),R!==null&&R.updateLights(b.state.lightsArray),T.sortObjects===!0&&_.sort(Mt,re),Re=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Re&&Gt.addToRenderList(_,L),this.info.autoReset===!0&&this.info.reset(),bt===!0&&rt.beginShadows();let J=b.state.shadowsArray;if(Ct.render(J,L,H),bt===!0&&rt.endShadows(),($&&A.hasRenderPass())===!1){let Ht=_.opaque,Dt=_.transmissive;if(b.setupLights(),H.isArrayCamera){let zt=H.cameras;if(Dt.length>0)for(let te=0,ae=zt.length;te<ae;te++){let Ie=zt[te];tf(Ht,Dt,L,Ie)}Re&&Gt.render(L);for(let te=0,ae=zt.length;te<ae;te++){let Ie=zt[te];Qu(_,L,Ie,Ie.viewport)}}else Dt.length>0&&tf(Ht,Dt,L,H),Re&&Gt.render(L),Qu(_,L,H)}X!==null&&O===0&&(le.updateMultisampleRenderTarget(X),le.updateRenderTargetMipmap(X)),$&&A.end(T),L.isScene===!0&&L.onAfterRender(T,L,H),Nt.resetDefaultState(),q=-1,Y=null,M.pop(),M.length>0?(b=M[M.length-1],le.setTextureUnits(b.state.textureUnits),bt===!0&&rt.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?_=v[v.length-1]:_=null,R!==null&&R.renderEnd()};function Gc(L,H,j,$){if(L.visible===!1)return;if(L.layers.test(H.layers)){if(L.isGroup)j=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(H);else if(L.isLight)b.pushLight(L),L.castShadow&&b.pushShadow(L);else if(L.isSprite){let Ht=H.isArrayCamera?_t:st;if(!L.frustumCulled||L.intersectsFrustum(Ht)){$&&$t.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Et);let Dt=gt.update(L),zt=L.material;zt.visible&&_.push(L,Dt,zt,j,$t.z,null,H)}}else if(L.isMesh||L.isLine||L.isPoints){let Ht=H.isArrayCamera?_t:st;if(!L.frustumCulled||L.intersectsFrustum(Ht)){let Dt=gt.update(L),zt=L.material;if($&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),$t.copy(L.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),$t.copy(Dt.boundingSphere.center)),$t.applyMatrix4(L.matrixWorld).applyMatrix4(Et)),Array.isArray(zt)){let te=Dt.groups;for(let ae=0,Ie=te.length;ae<Ie;ae++){let Xt=te[ae],Ee=zt[Xt.materialIndex];Ee&&Ee.visible&&_.push(L,Dt,Ee,j,$t.z,Xt,H)}}else zt.visible&&_.push(L,Dt,zt,j,$t.z,null,H)}}}let Lt=L.children;for(let Ht=0,Dt=Lt.length;Ht<Dt;Ht++)Gc(Lt[Ht],H,j,$)}function Qu(L,H,j,$){let{opaque:J,transmissive:Lt,transparent:Ht}=L;b.setupLightsView(j),bt===!0&&rt.setGlobalState(T.clippingPlanes,j),$&&Tt.viewport(nt.copy($)),J.length>0&&aa(J,H,j),Lt.length>0&&aa(Lt,H,j),Ht.length>0&&aa(Ht,H,j),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function tf(L,H,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){let Xt=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new nn(1,1,{generateMipmaps:!0,type:Xt?yi:On,minFilter:Ui,samples:Math.max(4,Ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}let Lt=b.state.transmissionRenderTarget[$.id],Ht=$.viewport||nt;Lt.setSize(Ht.z*T.transmissionResolutionScale,Ht.w*T.transmissionResolutionScale);let Dt=T.getRenderTarget(),zt=T.getActiveCubeFace(),te=T.getActiveMipmapLevel();T.setRenderTarget(Lt),T.getClearColor(V),Q=T.getClearAlpha(),Q<1&&T.setClearColor(16777215,.5),T.clear(),Re&&Gt.render(j);let ae=T.toneMapping;T.toneMapping=Ni;let Ie=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),bt===!0&&rt.setGlobalState(T.clippingPlanes,$),aa(L,j,$),le.updateMultisampleRenderTarget(Lt),le.updateRenderTargetMipmap(Lt),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ee=0,on=H.length;Ee<on;Ee++){let Ye=H[Ee],{object:He,geometry:Ln,material:Wt,group:kn}=Ye;if(Wt.side===ze&&He.layers.test($.layers)){let Fe=Wt.side;Wt.side=xn,Wt.needsUpdate=!0,ef(He,j,$,Ln,Wt,kn),Wt.side=Fe,Wt.needsUpdate=!0,Xt=!0}}Xt===!0&&(le.updateMultisampleRenderTarget(Lt),le.updateRenderTargetMipmap(Lt))}T.setRenderTarget(Dt,zt,te),T.setClearColor(V,Q),Ie!==void 0&&($.viewport=Ie),T.toneMapping=ae}function aa(L,H,j){let $=H.isScene===!0?H.overrideMaterial:null;for(let J=0,Lt=L.length;J<Lt;J++){let Ht=L[J],{object:Dt,geometry:zt,group:te}=Ht,ae=Ht.material;ae.allowOverride===!0&&$!==null&&(ae=$),Dt.layers.test(j.layers)&&ef(Dt,H,j,zt,ae,te)}}function ef(L,H,j,$,J,Lt){R!==null&&J.isNodeMaterial&&R.setObject(L,J),L.onBeforeRender(T,H,j,$,J,Lt),L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),J.onBeforeRender(T,H,j,$,L,Lt),J.transparent===!0&&J.side===ze&&J.forceSinglePass===!1?(J.side=xn,J.needsUpdate=!0,T.renderBufferDirect(j,H,$,J,L,Lt),J.side=vs,J.needsUpdate=!0,T.renderBufferDirect(j,H,$,J,L,Lt),J.side=ze):T.renderBufferDirect(j,H,$,J,L,Lt),L.onAfterRender(T,H,j,$,J,Lt)}function nf(L){let H=0;for(let j of L)j.texture!==null&&H++;return H}function Gr(L,H,j){H.isScene!==!0&&(H=Te);let $=ie.get(L),J=b.state.lights,Lt=b.state.shadowsArray,Ht=J.state.version,Dt=ct.getParameters(L,J.state,Lt,H,j,b.state.lightProbeGridArray),zt=ct.getProgramCacheKey(Dt),te=$.programs;$.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?H.environment:null,$.fog=H.fog;let ae=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;$.envMap=N.get(L.envMap||$.environment,ae),$.envMapRotation=$.environment!==null&&L.envMap===null?H.environmentRotation:L.envMapRotation,te===void 0&&(L.addEventListener("dispose",be),te=new Map,$.programs=te,$.programVariants=new Map);let Ie=te.get(zt);if(Ie!==void 0){if($.currentProgram===Ie&&$.lightsStateVersion===Ht)return rf(L,Dt),Ie}else Dt.uniforms=ct.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,j,Dt),L.onBeforeCompile(Dt,T),Ie=ct.acquireProgram(Dt,zt),te.set(zt,Ie),$.uniforms=Dt.uniforms;let Xt=$.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Xt.clippingPlanes=rt.uniform),rf(L,Dt),$.needsLights=nm(L),$.lightsStateVersion=Ht,$.needsLights&&(Xt.ambientLightColor.value=J.state.ambient,Xt.sunLights.value=J.state.sun,Xt.sunLightShadows.value=J.state.sunShadow,Xt.directionalLights.value=J.state.directional,Xt.directionalLightShadows.value=J.state.directionalShadow,Xt.spotLights.value=J.state.spot,Xt.spotLightShadows.value=J.state.spotShadow,Xt.rectAreaLights.value=J.state.rectArea,Xt.ltc_1.value=J.state.rectAreaLTC1,Xt.ltc_2.value=J.state.rectAreaLTC2,Xt.pointLights.value=J.state.point,Xt.pointLightShadows.value=J.state.pointShadow,Xt.hemisphereLights.value=J.state.hemi,Xt.sunShadowMatrix.value=J.state.sunShadowMatrix,Xt.sunShadowCascade.value=J.state.sunShadowCascade,Xt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Xt.spotLightMatrix.value=J.state.spotLightMatrix,Xt.spotLightMap.value=J.state.spotLightMap,Xt.pointShadowMatrix.value=J.state.pointShadowMatrix),$.numLightProbeGrids=nf(b.state.lightProbeGridArray),$.currentProgram=Ie,$.uniformsList=null,Ie}function Q0(L,H,j,$,J){let Lt=ie.get(L),Ht=Lt.currentProgram.id+","+$+","+J,Dt=Lt.programVariants.get(Ht);return Dt===void 0?(Dt=Gr(L,H,j),Lt.programVariants.set(Ht,Dt)):(Lt.currentProgram=Dt,Lt.uniformsList=null,Lt.outputColorSpace=$,Lt.toneMapping=J),Dt}function sf(L){if(L.uniformsList===null){let H=L.currentProgram.getUniforms();L.uniformsList=Cr.seqWithValue(H.seq,L.uniforms)}return L.uniformsList}function rf(L,H){let j=ie.get(L);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function tm(L,H,j,$,J){H.isScene!==!0&&(H=Te),le.resetTextureUnits();let Lt=H.fog,Ht=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?H.environment:null,Dt=X===null?T.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Pe.workingColorSpace,zt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,te=N.get($.envMap||Ht,zt),ae=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ie=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xt=!!j.morphAttributes.position,Ee=!!j.morphAttributes.normal,on=!!j.morphAttributes.color,Ye=Ni;$.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ye=T.toneMapping);let He=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ln=He!==void 0?He.length:0,Wt=ie.get($),kn=b.state.lights;if(bt===!0&&(Bt===!0||L!==Y)){let Ke=L===Y&&$.id===q;rt.setState($,L,Ke)}let Fe=!1,Ts=!1;$.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==kn.state.version||J.isBatchedMesh&&Wt.batching===!1||!J.isBatchedMesh&&Wt.batching===!0||J.isBatchedMesh&&Wt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Wt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Wt.instancing===!1||!J.isInstancedMesh&&Wt.instancing===!0||J.isSkinnedMesh&&Wt.skinning===!1||!J.isSkinnedMesh&&Wt.skinning===!0||J.isInstancedMesh&&Wt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Wt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Wt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Wt.instancingMorph===!1&&J.morphTexture!==null||Wt.envMap!==te||$.fog===!0&&Wt.fog!==Lt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==rt.numPlanes||Wt.numIntersection!==rt.numIntersection)||Wt.vertexAlphas!==ae||Wt.vertexTangents!==Ie||Wt.morphTargets!==Xt||Wt.morphNormals!==Ee||Wt.morphColors!==on||Wt.morphTargetsCount!==Ln||Wt.numLightProbeGrids!==nf(b.state.lightProbeGridArray)?Fe=!0:(Wt.outputColorSpace!==Dt||Wt.toneMapping!==Ye)&&(Ts=!0):(Fe=!0,Wt.__version=$.version);let Dn=Wt.currentProgram;(Fe===!0||Ts===!0)&&(Dn=Ts===!0?Q0($,H,J,Dt,Ye):Gr($,H,J),R&&$.isNodeMaterial&&R.onUpdateProgram($,Dn,Wt));let la=!1,os=!1,As=!1,De=Dn.getUniforms(),Sn=Wt.uniforms;if(Tt.useProgram(Dn.program)&&(la=!0,os=!0,As=!0),$.id!==q&&(q=$.id,os=!0),la||Y!==L){Tt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),De.setValue(W,"projectionMatrix",L.projectionMatrix),De.setValue(W,"viewMatrix",L.matrixWorldInverse);let mn=De.map.cameraPosition;mn!==void 0&&mn.setValue(W,ge.setFromMatrixPosition(L.matrixWorld)),Ve.logarithmicDepthBuffer&&De.setValue(W,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&De.setValue(W,"isOrthographic",L.isOrthographicCamera===!0),Y!==L&&(Y=L,os=!0,As=!0)}if(Wt.needsLights&&(kn.state.sunShadowMap.length>0&&De.setValue(W,"sunShadowMap",kn.state.sunShadowMap,le),kn.state.directionalShadowMap.length>0&&De.setValue(W,"directionalShadowMap",kn.state.directionalShadowMap,le),kn.state.spotShadowMap.length>0&&De.setValue(W,"spotShadowMap",kn.state.spotShadowMap,le),kn.state.pointShadowMap.length>0&&De.setValue(W,"pointShadowMap",kn.state.pointShadowMap,le)),J.isSkinnedMesh){De.setOptional(W,J,"bindMatrix"),De.setOptional(W,J,"bindMatrixInverse");let Ke=J.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),De.setValue(W,"boneTexture",Ke.boneTexture,le))}J.isBatchedMesh&&(De.setOptional(W,J,"batchingTexture"),De.setValue(W,"batchingTexture",J._matricesTexture,le),De.setOptional(W,J,"batchingIdTexture"),De.setValue(W,"batchingIdTexture",J._indirectTexture,le),De.setOptional(W,J,"batchingColorTexture"),J._colorsTexture!==null&&De.setValue(W,"batchingColorTexture",J._colorsTexture,le));let di=j.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&k.update(J,j,Dn),(os||Wt.receiveShadow!==J.receiveShadow)&&(Wt.receiveShadow=J.receiveShadow,De.setValue(W,"receiveShadow",J.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&H.environment!==null&&(Sn.envMapIntensity.value=H.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=h_()),os){if(De.setValue(W,"toneMappingExposure",T.toneMappingExposure),Wt.needsLights&&em(Sn,As),Lt&&$.fog===!0&&At.refreshFogUniforms(Sn,Lt),At.refreshMaterialUniforms(Sn,$,ot,It,b.state.transmissionRenderTarget[L.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ke=S,mn=0;for(let Ti of b.state.lightProbeGridArray)Ti.texture!==null&&(Ke.textures[mn]=Ti.texture,Ke.min[mn]=Ti.boundingBox.min,Ke.max[mn]=Ti.boundingBox.max,Ke.resolution[mn]=Ti.resolution,Ke.intensity[mn]=Ti.intensity,mn++);for(let Ti in Ke)Ke[Ti].length=mn;Sn.probesSH.value=Ke.textures,Sn.probesMin.value=Ke.min,Sn.probesMax.value=Ke.max,Sn.probesResolution.value=Ke.resolution,Sn.probesIntensity.value=Ke.intensity}Cr.upload(W,sf(Wt),Sn,le)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Cr.upload(W,sf(Wt),Sn,le),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&De.setValue(W,"center",J.center),De.setValue(W,"modelViewMatrix",J.modelViewMatrix),De.setValue(W,"normalMatrix",J.normalMatrix),De.setValue(W,"modelMatrix",J.matrixWorld),$.uniformsGroups!==void 0){let Ke=$.uniformsGroups;for(let mn=0,Ti=Ke.length;mn<Ti;mn++){let af=Ke[mn];Ut.update(af,Dn),Ut.bind(af,Dn)}}return Dn}function em(L,H){L.ambientLightColor.needsUpdate=H,L.sunLights.needsUpdate=H,L.sunLightShadows.needsUpdate=H,L.directionalLights.needsUpdate=H,L.directionalLightShadows.needsUpdate=H,L.pointLights.needsUpdate=H,L.pointLightShadows.needsUpdate=H,L.spotLights.needsUpdate=H,L.spotLightShadows.needsUpdate=H,L.rectAreaLights.needsUpdate=H,L.hemisphereLights.needsUpdate=H}function nm(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(L,H,j){let $=ie.get(L);$.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ie.get(L.texture).__webglTexture=H,ie.get(L.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,H){let j=ie.get(L);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(L,H=0,j=0){X=L,F=H,O=j;let $=null,J=!1,Lt=!1;if(L){let Dt=ie.get(L);if(Dt.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(W.FRAMEBUFFER,Dt.__webglFramebuffer),nt.copy(L.viewport),ut.copy(L.scissor),at=L.scissorTest,Tt.viewport(nt),Tt.scissor(ut),Tt.setScissorTest(at),q=-1;return}else if(Dt.__webglFramebuffer===void 0)le.setupRenderTarget(L);else if(Dt.__hasExternalTextures)le.rebindTextures(L,ie.get(L.texture).__webglTexture,ie.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ae=L.depthTexture;if(Dt.__boundDepthTexture!==ae){if(ae!==null&&ie.has(ae)&&(L.width!==ae.image.width||L.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(L)}}let zt=L.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Lt=!0);let te=ie.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(te[H])?$=te[H][j]:$=te[H],J=!0):L.samples>0&&le.useMultisampledRTT(L)===!1?$=ie.get(L).__webglMultisampledFramebuffer:Array.isArray(te)?$=te[j]:$=te,nt.copy(L.viewport),ut.copy(L.scissor),at=L.scissorTest}else nt.copy(wt).multiplyScalar(ot).round(),ut.copy(Vt).multiplyScalar(ot).round(),at=Qt;if(j!==0&&($=C),Tt.bindFramebuffer(W.FRAMEBUFFER,$)&&Tt.drawBuffers(L,$),Tt.viewport(nt),Tt.scissor(ut),Tt.setScissorTest(at),J){let Dt=ie.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,Dt.__webglTexture,j)}else if(Lt){let Dt=H;for(let zt=0;zt<L.textures.length;zt++){let te=ie.get(L.textures[zt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+zt,te.__webglTexture,j,Dt)}}else if(L!==null&&j!==0){let Dt=ie.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Dt.__webglTexture,j)}q=-1};function of(L){let H=ie.get(L);return(H.__readFormat!==L.format||H.__readType!==L.type)&&(H.__readFormat=L.format,H.__readType=L.type,H.__formatReadable=Ve.textureFormatReadable(L.format),H.__typeReadable=Ve.textureTypeReadable(L.type)),H}this.readRenderTargetPixels=function(L,H,j,$,J,Lt,Ht,Dt=0){if(!(L&&L.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=ie.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht]),Array.isArray(zt)&&(zt=zt[0]),zt){let te=Tt.getBoundFramebuffer(W.READ_FRAMEBUFFER);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,zt);try{let ae=L.textures[Dt],Ie=ae.format,Xt=ae.type;L.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Dt);let Ee=of(ae);if(Ee.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=L.width-$&&j>=0&&j<=L.height-J&&W.readPixels(H,j,$,J,St.convert(Ie),St.convert(Xt),Lt)}finally{Tt.bindFramebuffer(W.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(L,H,j,$,J,Lt,Ht,Dt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=ie.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht]),Array.isArray(zt)&&(zt=zt[0]),zt)if(H>=0&&H<=L.width-$&&j>=0&&j<=L.height-J){let te=Tt.getBoundFramebuffer(W.READ_FRAMEBUFFER);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,zt);let ae=L.textures[Dt],Ie=ae.format,Xt=ae.type;L.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Dt);let Ee=of(ae);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,on),W.bufferData(W.PIXEL_PACK_BUFFER,Lt.byteLength,W.STREAM_READ),W.readPixels(H,j,$,J,St.convert(Ie),St.convert(Xt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(W.READ_FRAMEBUFFER,te);let Ye=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Pd(W,Ye,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,on),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Lt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(on),W.deleteSync(Ye),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,H=null,j=0){let $=Math.pow(2,-j),J=Math.floor(L.image.width*$),Lt=Math.floor(L.image.height*$),Ht=H!==null?H.x:0,Dt=H!==null?H.y:0;le.setTexture2D(L,0),Tt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,j,0,0,Ht,Dt,J,Lt),Tt.unbindTexture()},this.copyTextureToTexture=function(L,H,j=null,$=null,J=0,Lt=0){let Ht,Dt,zt,te,ae,Ie,Xt,Ee,on,Ye=L.isCompressedTexture?L.mipmaps[Lt]:L.image;if(j!==null)Ht=j.max.x-j.min.x,Dt=j.max.y-j.min.y,zt=j.isBox3?j.max.z-j.min.z:1,te=j.min.x,ae=j.min.y,Ie=j.isBox3?j.min.z:0;else{let De=Math.pow(2,-J);Ht=Math.floor(L.width*De),Dt=Math.floor(L.height*De),L.isDataArrayTexture?zt=Ye.depth:L.isData3DTexture?zt=Math.floor(Ye.depth*De):zt=1,te=0,ae=0,Ie=0}$!==null?(Xt=$.x,Ee=$.y,on=$.z):(Xt=0,Ee=0,on=0);let He=St.convert(H.format),Ln=St.convert(H.type),Wt;H.isData3DTexture?(le.setTexture3D(H,0),Wt=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(le.setTexture2DArray(H,0),Wt=W.TEXTURE_2D_ARRAY):(le.setTexture2D(H,0),Wt=W.TEXTURE_2D),Tt.activeTexture(W.TEXTURE0),Tt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),Tt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Tt.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);let kn=Tt.getParameter(W.UNPACK_ROW_LENGTH),Fe=Tt.getParameter(W.UNPACK_IMAGE_HEIGHT),Ts=Tt.getParameter(W.UNPACK_SKIP_PIXELS),Dn=Tt.getParameter(W.UNPACK_SKIP_ROWS),la=Tt.getParameter(W.UNPACK_SKIP_IMAGES);Tt.pixelStorei(W.UNPACK_ROW_LENGTH,Ye.width),Tt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ye.height),Tt.pixelStorei(W.UNPACK_SKIP_PIXELS,te),Tt.pixelStorei(W.UNPACK_SKIP_ROWS,ae),Tt.pixelStorei(W.UNPACK_SKIP_IMAGES,Ie);let os=L.isDataArrayTexture||L.isData3DTexture,As=H.isDataArrayTexture||H.isData3DTexture;if(L.isDepthTexture){let De=ie.get(L),Sn=ie.get(H),di=ie.get(De.__renderTarget),Ke=ie.get(Sn.__renderTarget);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,di.__webglFramebuffer),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let mn=0;mn<zt;mn++)os&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ie.get(L).__webglTexture,J,Ie+mn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ie.get(H).__webglTexture,Lt,on+mn)),W.blitFramebuffer(te,ae,te+Ht,ae+Dt,Xt,Ee,Xt+Ht,Ee+Dt,W.DEPTH_BUFFER_BIT,W.NEAREST);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(J!==0||L.isRenderTargetTexture||ie.has(L)){let De=ie.get(L),Sn=ie.get(H);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,I),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,D);for(let di=0;di<zt;di++)os?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,De.__webglTexture,J,Ie+di):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,De.__webglTexture,J),As?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Sn.__webglTexture,Lt,on+di):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Sn.__webglTexture,Lt),J!==0?W.blitFramebuffer(te,ae,te+Ht,ae+Dt,Xt,Ee,Xt+Ht,Ee+Dt,W.COLOR_BUFFER_BIT,W.NEAREST):As?W.copyTexSubImage3D(Wt,Lt,Xt,Ee,on+di,te,ae,Ht,Dt):W.copyTexSubImage2D(Wt,Lt,Xt,Ee,te,ae,Ht,Dt);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else As?L.isDataTexture||L.isData3DTexture?W.texSubImage3D(Wt,Lt,Xt,Ee,on,Ht,Dt,zt,He,Ln,Ye.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(Wt,Lt,Xt,Ee,on,Ye.width,Ye.height,zt,He,Ye.data):W.texSubImage3D(Wt,Lt,Xt,Ee,on,Ht,Dt,zt,He,Ln,Ye):L.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Lt,Xt,Ee,Ht,Dt,He,Ln,Ye.data):L.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Lt,Xt,Ee,Ye.width,Ye.height,He,Ye.data):W.texSubImage2D(W.TEXTURE_2D,Lt,Xt,Ee,Ht,Dt,He,Ln,Ye);Tt.pixelStorei(W.UNPACK_ROW_LENGTH,kn),Tt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Fe),Tt.pixelStorei(W.UNPACK_SKIP_PIXELS,Ts),Tt.pixelStorei(W.UNPACK_SKIP_ROWS,Dn),Tt.pixelStorei(W.UNPACK_SKIP_IMAGES,la),Lt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(Wt),Tt.unbindTexture()},this.initRenderTarget=function(L){ie.get(L).__webglFramebuffer===void 0&&le.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?le.setTextureCube(L,0):L.isData3DTexture?le.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?le.setTexture2DArray(L,0):le.setTexture2D(L,0),Tt.unbindTexture()},this.resetState=function(){F=0,O=0,X=null,Tt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};var{PI:K,sin:U,cos:B,min:mt,max:ft,abs:Rt,hypot:dt,atan2:de,sqrt:wn,floor:xe,round:me,pow:IS,exp:Bn,ceil:PS,sign:LS}=Math,tt=K*2,kt=(s,t=0,e=1)=>ft(t,mt(e,s)),lt=(s,t,e)=>s+(t-s)*e,Si=s=>s*s*(3-2*s),Ce=(s,t,e)=>Si(kt((e-s)/(t-s))),pe=(s=0,t=0,e=0)=>new G(s,t,e),Le=s=>de(U(s),B(s)),vc=7,We=s=>{vc=s},z=(s=1,t)=>{vc=Math.imul(vc,1664525)+1013904223>>>0;let e=vc/4294967296;return t===void 0?e*s:s+(t-s)*e},Jt=s=>s[xe(z(s.length))];var qe=0,Mu=1,Yo=2,Tn=3,wu=4,Tu=5,_c=6,Au=7,Mi=8,Ne=class{constructor(){this.cap=4096,this.n=0,this.i=[],this.P=new Float32Array(this.cap*3),this.U=new Float32Array(this.cap*2),this.N=new Int8Array(this.cap*4),this.C=new Uint8Array(this.cap*4),this.M=new Uint8Array(this.cap*4),this.kind=qe,this.a=0,this.b=0,this.c=0,this.soft=!0}grow(){let t=this.cap*=2,e=(n,i,r)=>{let o=new n(t*r);return o.set(i),o};this.P=e(Float32Array,this.P,3),this.U=e(Float32Array,this.U,2),this.N=e(Int8Array,this.N,4),this.C=e(Uint8Array,this.C,4),this.M=e(Uint8Array,this.M,4)}as(t,e,n,i,r){let o=[this.kind,this.a,this.b,this.c];return this.kind=t,this.a=e,this.b=n,this.c=i,r(this),[this.kind,this.a,this.b,this.c]=o,this}lit(t,e,n=1){return this.as(Mu,mt(255,me(t*16)),n,xe(z(255)),e)}metal(t,e=.6){return this.as(Au,me(e*255),0,0,t)}vert(t,e,n,i,r,o,c,a,l,u=1){this.n===this.cap&&this.grow();let h=this.n++,d=h*3,f=h*4;return this.P[d]=t,this.P[d+1]=e,this.P[d+2]=n,this.N[f]=me(i*127),this.N[f+1]=me(r*127),this.N[f+2]=me(o*127),this.U[h*2]=c,this.U[h*2+1]=a,this.C[f]=l>>16&255,this.C[f+1]=l>>8&255,this.C[f+2]=l&255,this.C[f+3]=me(255*u*(this.soft&&e<1.2?.62+.38*kt(e/1.2):1)),this.M[f]=this.kind,this.M[f+1]=this.a,this.M[f+2]=this.b,this.M[f+3]=this.c,h}quad(t,e,n,i,r,o=[0,0,1,1],c){let a=n[0]-t[0],l=n[1]-t[1],u=n[2]-t[2],h=i[0]-e[0],d=i[1]-e[1],f=i[2]-e[2],m=l*f-u*d,g=u*h-a*f,p=a*d-l*h,x=dt(m,g,p);if(x<1e-9)return;m/=x,g/=x,p/=x;let[y,w,S,_]=o,b=c||u_,v=this.vert(t[0],t[1],t[2],m,g,p,y,w,r,b[0]);this.vert(e[0],e[1],e[2],m,g,p,S,w,r,b[1]),this.vert(n[0],n[1],n[2],m,g,p,S,_,r,b[2]),this.vert(i[0],i[1],i[2],m,g,p,y,_,r,b[3]),this.i.push(v,v+1,v+2,v,v+2,v+3)}tri(t,e,n,i,r,o,c,a,l,u){if(!a){let d=e[0]-t[0],f=e[1]-t[1],m=e[2]-t[2],g=n[0]-t[0],p=n[1]-t[1],x=n[2]-t[2],y=f*x-m*p,w=m*g-d*x,S=d*p-f*g,_=dt(y,w,S)||1;a=l=u=[y/_,w/_,S/_]}let h=this.vert(t[0],t[1],t[2],a[0],a[1],a[2],i[0],i[1],c);this.vert(e[0],e[1],e[2],l[0],l[1],l[2],r[0],r[1],c),this.vert(n[0],n[1],n[2],u[0],u[1],u[2],o[0],o[1],c),this.i.push(h,h+1,h+2)}box(t,e,n,i,r,o,c,a=0,l=1){let u=U(a),h=B(a),d=(b,v,M,A)=>[t+b*i/2*A*h+M*o/2*A*u,e+v*r,n-b*i/2*A*u+M*o/2*A*h],f=l,m=d(-1,0,1,1),g=d(1,0,1,1),p=d(1,0,-1,1),x=d(-1,0,-1,1),y=d(-1,1,1,f),w=d(1,1,1,f),S=d(1,1,-1,f),_=d(-1,1,-1,f);this.quad(m,g,w,y,c),this.quad(g,p,S,w,c),this.quad(p,x,_,S,c),this.quad(x,m,y,_,c),this.quad(y,w,S,_,c),e>.05&&this.quad(x,p,g,m,c)}cyl(t,e,n,i,r,o,c,a=10,l=!0){let u=this.n,h=(i-r)/(dt(o,i-r)||1),d=wn(ft(0,1-h*h));for(let f=0;f<=a;f++){let m=f/a*tt,g=U(m),p=B(m);this.vert(t+g*i,e,n+p*i,g*d,h,p*d,f/a,0,c),this.vert(t+g*r,e+o,n+p*r,g*d,h,p*d,f/a,1,c)}for(let f=0;f<a;f++){let m=u+f*2;this.i.push(m,m+2,m+3,m,m+3,m+1)}if(l)for(let[f,m,g]of[[r,e+o,1],[i,e,-1]]){if(f<.001||g<0&&e<=.05)continue;let p=this.vert(t,m,n,0,g,0,.5,.5,c);for(let x=0;x<=a;x++){let y=x/a*tt;this.vert(t+U(y)*f,m,n+B(y)*f,0,g,0,0,0,c)}for(let x=0;x<a;x++)g>0?this.i.push(p,p+1+x,p+2+x):this.i.push(p,p+2+x,p+1+x)}}tube(t,e,n,i=4,r=e){let o=t.length,c=pe(),a=pe(),l=pe(),u=this.n,h=pe(1,0,0),d=pe(0,1,0);for(let f=0;f<o;f++){let m=t[ft(0,f-1)],g=t[mt(o-1,f+1)];a.set(g[0]-m[0],g[1]-m[1],g[2]-m[2]).normalize(),c.crossVectors(Rt(a.y)>.95?h:d,a).normalize(),l.crossVectors(a,c);let p=lt(e,r,f/ft(1,o-1));for(let x=0;x<i;x++){let y=x/i*tt,w=B(y),S=U(y),_=c.x*w+l.x*S,b=c.y*w+l.y*S,v=c.z*w+l.z*S;this.vert(t[f][0]+_*p,t[f][1]+b*p,t[f][2]+v*p,_,b,v,x/i,f,n)}}for(let f=1;f<o;f++)for(let m=0;m<i;m++){let g=(m+1)%i,p=u+(f-1)*i+m,x=u+(f-1)*i+g,y=u+f*i+g,w=u+f*i+m;this.i.push(p,x,y,p,y,w)}}bar(t,e,n,i,r=5){this.tube([t,e],n,i,r)}add(t,e,n){n&&t.applyMatrix4(n);let i=t.attributes.position.array,r=t.attributes.normal.array,o=t.attributes.uv?.array,c=this.n,a=i.length/3;for(let l=0;l<a;l++)this.vert(i[l*3],i[l*3+1],i[l*3+2],r[l*3],r[l*3+1],r[l*3+2],o?o[l*2]:0,o?o[l*2+1]:0,e);if(t.index)for(let l of t.index.array)this.i.push(c+l);else for(let l=0;l<a;l++)this.i.push(c+l);t.dispose()}at(t,e,n,i,r,o=0,c=0,a=0,l=1,u=l,h=l){this.add(t,r,new he().compose(pe(e,n,i),new Vn().setFromEuler(new Kn(o,c,a,"YXZ")),pe(l,u,h)))}wall(t,e,n,i,r,o=16777215){this.quad([t[0],n,t[1]],[e[0],n,e[1]],[e[0],i,e[1]],[t[0],i,t[1]],o,r)}roof(t,e,n){let i=this.n;for(let[r,o]of t)this.vert(r,e,o,0,1,0,r,o,n);for(let r=1;r<t.length-1;r++)this.i.push(i,i+r,i+r+1)}get size(){return this.i.length/3}pieces(t=1,e=0,n=null){let i=this.n,r=(h,d,f)=>new ee(h.slice(0,i*d),d,f),o=this.at_??={position:r(this.P,3),normal:r(this.N,4,!0),uv:r(this.U,2),aCol:r(this.C,4,!0),aMat:r(this.M,4,!1)},c=o.position.array,a=[],l=new Map,u=this.M;if(t===1&&!n)l.set(0,this.i);else for(let h=0;h<this.i.length;h+=3){if(n&&!n(u[this.i[h]*4]))continue;let d=this.i[h]*3,f=c[d],m=c[d+2],g=dt(f,m),p=(g<e?0:1)*t+xe(de(f,-m)/tt*t+t+.5)%t,x=l.get(p);x||l.set(p,x=[]),x.push(this.i[h],this.i[h+1],this.i[h+2])}for(let h of l.values()){let d=new fe;for(let[g,p]of Object.entries(o))d.setAttribute(g,p);d.setIndex(new ee(i>65535?new Uint32Array(h):new Uint16Array(h),1));let f=new jn,m=pe();for(let g of h)m.set(c[g*3],c[g*3+1],c[g*3+2]),f.expandByPoint(m);d.boundingBox=f,d.boundingSphere=f.getBoundingSphere(new Qn),a.push(d)}return a}done(){this.n=0,this.i=[],this.P=this.U=this.N=this.C=this.M=null}geo(){let t=this.pieces()[0];return this.done(),t}},u_=[1,1,1,1];function _p(s,t,e){let n=document.createElement("canvas");return n.width=s,n.height=t,e(n.getContext("2d",{willReadFrequently:!1}),s,t),n}function ln(s,t,e,{flat:n=!1}={}){let i=new ho(_p(s,t,e));return i.colorSpace=n?bi:dn,i.anisotropy=8,i}async function es(s,t,e){let n=new Image;n.src=t||s,await n.decode();let i=n;e&&(i=_p(n.naturalWidth/2|0,n.naturalHeight/2|0,(o,c,a)=>o.drawImage(n,0,0,c,a)));let r=new Cn(i);return r.colorSpace=dn,r.anisotropy=8,r.needsUpdate=!0,r}var bn={school:0,lab:45,city:90,sacramento:135,court:180,fits:225,food:270,quiet:315},ve=s=>bn[s]*K/180,yt=(s,t,e=0,n)=>{let i=ve(s),r=U(i),o=-B(i),c=r*t-o*e,a=o*t+r*e;return n===void 0?[c,a]:[c,n,a]},Be=(s,t)=>[U(s)*t,-B(s)*t];var we=1,$o=2,bs=(...s)=>new G(...s),qs=[{h:0,top:[.0035,.008,.03],mid:[.012,.03,.092],low:[.05,.088,.175],sun:[.17,.235,.42],up:[.072,.1,.205],down:[.062,.05,.066],haze:[.021,.041,.096],far:[.04,.055,.11],fog:.00125,lamps:1,lit:.5,day:0,star:1,bloom:1},{h:4.4,top:[.006,.014,.05],mid:[.026,.05,.14],low:[.13,.13,.22],sun:[.13,.18,.33],up:[.08,.105,.21],down:[.06,.05,.07],haze:[.04,.06,.125],far:[.08,.08,.14],fog:.0015,lamps:1,lit:.3,day:.03,star:.85,bloom:1},{h:5.7,top:[.035,.075,.24],mid:[.24,.2,.38],low:[.95,.42,.24],sun:[.35,.2,.16],up:[.2,.21,.37],down:[.13,.1,.12],haze:[.27,.2,.27],far:[.95,.42,.22],fog:.0017,lamps:.85,lit:.36,day:.3,star:.25,bloom:.85},{h:6.6,top:[.08,.16,.44],mid:[.5,.38,.48],low:[1.3,.66,.34],sun:[1.75,.95,.5],up:[.36,.36,.52],down:[.27,.19,.17],haze:[.58,.41,.38],far:[1.45,.74,.36],fog:.0017,lamps:.3,lit:.22,day:.62,star:0,bloom:.65},{h:8.6,top:[.085,.23,.62],mid:[.3,.52,.92],low:[.74,.84,.96],sun:[2.4,2.02,1.52],up:[.52,.64,.9],down:[.42,.37,.31],haze:[.56,.68,.84],far:[1.02,.94,.8],fog:.0011,lamps:0,lit:.07,day:1,star:0,bloom:.42},{h:15.4,top:[.075,.225,.64],mid:[.27,.5,.94],low:[.7,.83,.98],sun:[2.55,2.24,1.74],up:[.54,.67,.94],down:[.45,.4,.33],haze:[.54,.68,.87],far:[.98,.93,.82],fog:.001,lamps:0,lit:.06,day:1,star:0,bloom:.4},{h:17.5,top:[.1,.2,.5],mid:[.56,.49,.54],low:[1.35,.86,.44],sun:[2.7,1.52,.7],up:[.46,.46,.62],down:[.38,.27,.2],haze:[.72,.53,.42],far:[1.75,1,.48],fog:.0014,lamps:.12,lit:.16,day:.86,star:0,bloom:.62},{h:18.7,top:[.055,.085,.29],mid:[.5,.23,.38],low:[1.65,.58,.22],sun:[2.1,.78,.3],up:[.3,.24,.42],down:[.23,.13,.14],haze:[.46,.23,.29],far:[1.85,.64,.24],fog:.0012,lamps:.72,lit:.42,day:.42,star:.06,bloom:.85},{h:19.7,top:[.014,.028,.105],mid:[.1,.075,.23],low:[.55,.22,.27],sun:[.2,.14,.24],up:[.115,.11,.235],down:[.085,.06,.095],haze:[.105,.075,.155],far:[.55,.22,.25],fog:.0015,lamps:1,lit:.68,day:.08,star:.5,bloom:1},{h:21,top:[.004,.01,.036],mid:[.014,.034,.1],low:[.058,.092,.185],sun:[.17,.235,.42],up:[.074,.102,.21],down:[.064,.052,.07],haze:[.024,.044,.102],far:[.046,.058,.118],fog:.0013,lamps:1,lit:.66,day:0,star:1,bloom:1}],f_=Object.keys(qs[0]).filter(s=>s!=="h");function Cu(s){s=(s%24+24)%24;let t=qs.length-1;for(let o=0;o<qs.length;o++)qs[o].h<=s&&(t=o);let e=qs[t],n=qs[(t+1)%qs.length],i=(n.h-e.h+24)%24,r=kt((s-e.h)/i);return Ru(e,n,r)}function Ru(s,t,e){let n={};for(let i of f_)n[i]=Array.isArray(s[i])?s[i].map((r,o)=>lt(r,t[i][o],e)):lt(s[i],t[i],e);return n}function Iu(s){let t=U((s-5.8)/13.4*K)*58*K/180,e=(60+20.2*(s-6))*K/180;return pe(U(e)*B(t),U(t),-B(e)*B(t))}var d_=pe(U(-.2)*B(.36),U(.36),-B(-.2)*B(.36)),p_=pe(-.55,.72,-.18).normalize(),wi=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
uniform sampler2D uNoise;float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(uNoise,(i+f+.5)/256.,0.).r;}
float fbm(vec2 p){float a=.5,r=0.;for(int i=0;i<5;i++){r+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return r;}`,Qe=`uniform float uTime,uFog,uFogTop,uLamps,uLit,uDay,uWet,uSnow,uShadeOn,uCheap;uniform vec3 uHaze,uHazeSun,uSunDir,uSunCol,uSkyUp,uSkyLow;
uniform sampler2D uGlow,uEnv;uniform highp sampler2DShadow uShade;uniform mat4 uShadeM;
vec3 air(vec3 c,vec3 w){vec3 v=w-cameraPosition;float l=length(v);vec3 d=v/l;float a=max(abs(cameraPosition.y),0.)/uFogTop,b=max(w.y,0.)/uFogTop,q=b-a,k=abs(q)<.02?exp(-a):(exp(-a)-exp(-b))/q;float f=min(.97,1.-exp(-uFog*l*k));return mix(c,mix(uHaze,uHazeSun,pow(max(dot(d,uSunDir),0.),4.)*.75),f);}
vec3 env(vec3 d,float rough){return textureLod(uEnv,vec2(atan(d.x,-d.z)*.1591549+.5,asin(clamp(d.y,-1.,1.))*.3183099+.5),rough*6.).rgb;}
float shade(vec3 w,vec3 n){if(uShadeOn<.01||uCheap>.5)return 1.;vec3 p=(uShadeM*vec4(w+n*.09,1.)).xyz;vec2 e=abs(p.xy-.5);if(max(e.x,e.y)>.495||p.z>1.)return 1.;const float k=1.15/2048.;float z=p.z-.00034;
 float r=textureLod(uShade,vec3(p.xy+vec2(-.6,-1.)*k,z),0.)+textureLod(uShade,vec3(p.xy+vec2(1.,-.6)*k,z),0.)+textureLod(uShade,vec3(p.xy+vec2(.6,1.)*k,z),0.)+textureLod(uShade,vec3(p.xy+vec2(-1.,.6)*k,z),0.);
 return mix(1.,r*.25,uShadeOn*(1.-smoothstep(.42,.495,max(e.x,e.y))));}
// Light from lamps, signs and shop windows, painted once onto a map of the streets.
vec3 street(vec3 w,vec3 n){vec2 q=(w.xz+n.xz*1.3)/192.+.5;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return vec3(0);return textureLod(uGlow,q,0.).rgb*uLamps*exp(-max(w.y-.8,0.)*.27)*(n.y<-.4?1.25:.62+.38*abs(n.y));}
vec3 lightOn(vec3 n,vec3 w,float ao){float s=max(dot(n,uSunDir),0.);vec3 l=mix(uSkyLow,uSkyUp,n.y*.5+.5)*ao+street(w,n)*(.35+.65*ao);if(s>0.)l+=uSunCol*s*shade(w,n);return l;}
`,An="gl_FragColor.rgb=max(min(air(gl_FragColor.rgb,vW),vec3(60.)),0.);",yp=`uniform vec3 uTop,uMid,uLow,uSunSee,uMoon;uniform float uStar,uCloud,uTurn;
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
 return max(min(c,vec3(40.)),0.);}`,m_=`attribute vec4 aCol,aMat;varying vec3 vW,vN;varying vec2 vUv;varying vec4 vC;flat varying vec4 vM;
void main(){vec3 p=position,n=normal;
#ifdef USE_INSTANCING
 p=(instanceMatrix*vec4(p,1.)).xyz;n=normalize(mat3(instanceMatrix)*n);
#endif
 vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=mat3(modelMatrix)*n;vUv=uv;vC=aCol;vM=aMat;
#ifdef USE_INSTANCING_COLOR
 vC.rgb*=instanceColor;
#endif
 gl_Position=projectionMatrix*viewMatrix*w;}`,g_=`varying vec3 vW,vN;varying vec2 vUv;varying vec4 vC;flat varying vec4 vM;uniform sampler2D map,uCells;
${wi}${Qe}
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
 gl_FragColor=vec4(c+glow,1.);${An}
}`,x_="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Eu=new In(2,2),Zo=new Di(-1,1,1,-1,0,1),yc=(s,t)=>{let e=new ce({vertexShader:x_,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1}),n=new ci,i=new jt(Eu,e);return i.frustumCulled=!1,n.add(i),{scene:n,u:t,m:e}},bc=class{constructor(t,{low:e=!1}={}){this.r=t,this.low=e;let n=t.getContext();this.hdr=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float")),n.getExtension("OES_texture_float_linear");let i=this.deep=this.hdr?{type:Uo,format:Fo}:{type:On,format:Xn};this.envMap=new nn(256,128,{...i,depthBuffer:!1,generateMipmaps:!0,minFilter:Ui,magFilter:ke,wrapS:Ki}),this.glowMap=new nn(e?384:768,e?384:768,{...i,depthBuffer:!1,minFilter:ke,magFilter:ke});let r=new _i(2048,2048,ni);r.compareFunction=Ho,r.minFilter=r.magFilter=ke,this.shadeMap=new nn(2048,2048,{depthTexture:r,depthBuffer:!0}),this.shadeCam=new Di(-90,90,90,-90,1,620),this.shadeCam.layers.set($o),this.shadeMat=new Rn({colorWrite:!1,side:ze});let o=this.u={uTime:{value:0},uFog:{value:.001},uFogTop:{value:95},uHaze:{value:bs(0,0,0)},uHazeSun:{value:bs(0,0,0)},uSunDir:{value:pe(0,1,0)},uSunCol:{value:bs(0,0,0)},uSkyUp:{value:bs(0,0,0)},uSkyLow:{value:bs(0,0,0)},uLamps:{value:1},uLit:{value:.6},uDay:{value:0},uWet:{value:.35},uSnow:{value:0},uShadeOn:{value:0},uCheap:{value:0},uGlow:{value:this.glowMap.texture},uEnv:{value:this.envMap.texture},uShade:{value:r},uShadeM:{value:new he},uNoise:{value:null}};{let a=new Uint8Array(262144),l=77;for(let h=0;h<a.length;h++)l=Math.imul(l,1664525)+1013904223>>>0,a[h]=l>>>23;let u=o.uNoise.value=new Qi(a,256,256);u.wrapS=u.wrapT=Ki,u.minFilter=u.magFilter=ke,u.needsUpdate=!0}this.s={uTop:{value:bs(0,0,0)},uMid:{value:bs(0,0,0)},uLow:{value:bs(0,0,0)},uSunSee:{value:pe(0,1,0)},uMoon:{value:d_},uStar:{value:1},uCloud:{value:.35},uTurn:{value:0}},this.envPass=yc(`varying vec2 vUv;${wi}${Qe}${yp}void main(){float a=(vUv.x-.5)*6.2831853,b=(vUv.y-.5)*3.1415927;vec3 d=vec3(sin(a)*cos(b),sin(b),-cos(a)*cos(b));gl_FragColor=vec4(heavens(vec3(d.x,abs(d.y),d.z),0.)*(d.y<0.?.35:1.),1.);}`,{...o,...this.s,uEnv:{value:null}}),this.cells=null,this.bloom=1,this.strength=1,this.lights=[],this.stain=0,this.sunny=pe(0,1,0)}sky(){let t=new ce({side:xn,depthWrite:!1,uniforms:{...this.u,...this.s},vertexShader:"varying vec3 v;void main(){v=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 v;${wi}${Qe}${yp}void main(){gl_FragColor=vec4(heavens(normalize(v),uCheap>.5?0.:1.),1.);}`}),e=new jt(new Kt(1e3,32,20),t);return e.renderOrder=20,e.frustumCulled=!1,e.layers.enable(we),e}skin(t="",e=null){return new ce({vertexShader:m_,fragmentShader:g_,defines:t?{[t]:1}:{},uniforms:{...this.u,map:{value:e||this.white},uCells:{value:this.cells||this.white}}})}get white(){return this.white_||(this.white_=new Qi(new Uint8Array([255,255,255,255]),1,1),this.white_.needsUpdate=!0),this.white_}hour(t,e,{cloud:n=.35,rain:i=0,snow:r=0,mist:o=0,dark:c=null}={}){let a=this.u,l=this.s,u=i*.55+o*.25+r*.2,h=(y,w)=>{let S=y[0]*.3+y[1]*.59+y[2]*.11;return y.map((_,b)=>lt(_,S*[.92,1,1.12][b],u*w))},d=1-i*.35*t.day-o*.1;a.uFog.value=t.fog*(1+i*1.6+o*8+r*1.1),a.uFogTop.value=lt(95,46,o),a.uHaze.value.fromArray(h(t.haze,.7).map(y=>y*d)),a.uHazeSun.value.fromArray(h(t.far,.9).map(y=>y*lt(1,.5,u))),a.uSkyUp.value.fromArray(h(t.up,.6).map(y=>y*d*(1+r*.22))),a.uSkyLow.value.fromArray(h(t.down,.4).map(y=>y*d*(1+r*.5))),a.uLamps.value=ft(t.lamps,i*.3*t.day),a.uLit.value=mt(.9,t.lit+i*.14),a.uDay.value=t.day,a.uWet.value=kt(.34+i*.66),a.uSnow.value=r,l.uTop.value.fromArray(h(t.top,.9).map(y=>y*d)),l.uMid.value.fromArray(h(t.mid,.9).map(y=>y*d)),l.uLow.value.fromArray(h(t.low,.8).map(y=>y*lt(1,.8,u))),l.uStar.value=t.star*(1-i*.95)*(1-o*.7)*(1-r*.5),l.uCloud.value=kt(n+i*.62+r*.4+o*.2);let f=c||Iu(e),m=Ce(-.05,.06,f.y),g=t.day>.12;l.uSunSee.value.copy(f);let p=g||m>.5?f.clone():p_.clone();g&&p.y<.045&&(p.y=.045),p.normalize(),a.uSunDir.value.copy(p);let x=(g?m:1)*lt(1,.18,i)*lt(1,.4,o)*lt(1,.75,r);a.uSunCol.value.fromArray(t.sun.map(y=>y*x)),a.uShadeOn.value=lt(1,.35,i)*(g?1:.62),this.bloom=t.bloom,this.stain=1}paintStreet(){let t=this.lights,e=new xs;e.setAttribute("position",Eu.attributes.position),e.setIndex(Eu.index);let n=new Float32Array(t.length*4),i=new Float32Array(t.length*3);t.forEach(([l,u,h,d,f],m)=>{n.set([l/96,-u/96,h/96,0],m*4);let g=new qt(d);i.set([g.r*f,g.g*f,g.b*f],m*3)}),e.setAttribute("aAt",new Ze(n,4)),e.setAttribute("aTint",new Ze(i,3)),e.instanceCount=t.length;let r=new ce({transparent:!0,depthTest:!1,depthWrite:!1,blending:wl,blendSrc:Lo,blendDst:Lo,vertexShader:"attribute vec4 aAt;attribute vec3 aTint;varying vec2 v;varying vec3 c;void main(){v=position.xy;c=aTint;gl_Position=vec4(aAt.x+position.x*aAt.z,-aAt.y+position.y*aAt.z,0.,1.);}",fragmentShader:"varying vec2 v;varying vec3 c;void main(){float d=dot(v,v);if(d>1.)discard;float f=(1.-d);gl_FragColor=vec4(c*f*f*(.35+.65/(1.+d*9.)),1.);}"}),o=new ci,c=new jt(e,r);c.frustumCulled=!1,o.add(c);let a=this.r;a.setRenderTarget(this.glowMap),a.setClearColor(0,1),a.clear(),a.render(o,Zo),a.setRenderTarget(null),e.dispose(),r.dispose()}captureSky(){let t=this.r;t.setRenderTarget(this.envMap),t.render(this.envPass.scene,Zo),t.setRenderTarget(null)}castShade(t,e){let n=this.u.uSunDir.value;if(!e&&this.sunny.distanceToSquared(n)<2e-5)return;this.sunny.copy(n);let i=this.shadeCam;i.position.copy(n).multiplyScalar(330),i.up.set(0,1,0),n.y>.98&&i.up.set(0,0,-1),i.lookAt(0,0,0),i.updateMatrixWorld(),i.updateProjectionMatrix();let r=this.r,o=t.overrideMaterial,c=t.background;t.overrideMaterial=this.shadeMat,r.setRenderTarget(this.shadeMap),r.clear(),r.render(t,i),r.setRenderTarget(null),t.overrideMaterial=o,t.background=c,this.u.uShadeM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(i.projectionMatrix).multiply(i.matrixWorldInverse)}size(t,e){if(this.W===t&&this.H===e&&this.main)return;this.W=t,this.H=e;for(let o of[this.main,this.mirror,...this.chain||[]])o?.dispose();this.main=new nn(t,e,{...this.deep,samples:this.samples??4,stencilBuffer:!0,resolveDepthBuffer:!1,resolveStencilBuffer:!1,minFilter:ke,magFilter:ke});let n=this.low?.25:.5;this.mirror=new nn(ft(8,t*n|0),ft(8,e*n|0),{...this.deep,generateMipmaps:!0,minFilter:Ui,magFilter:ke}),this.chain=[];let i=t,r=e;for(let o=0;o<(this.low?4:6);o++)i=ft(2,i>>1),r=ft(2,r>>1),this.chain.push(new nn(i,r,{...this.deep,depthBuffer:!1,minFilter:ke,magFilter:ke}));this.down??=yc("varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float first;vec3 g(vec2 o){vec3 c=texture2D(t,vUv+o*px).rgb;if(first>.5){float m=max(c.r,max(c.g,c.b));c*=smoothstep(1.02,2.4,m);c=min(c,vec3(14.));c/=1.+max(c.r,max(c.g,c.b))*.06;}return c;}void main(){gl_FragColor=vec4(g(vec2(0))*.25+(g(vec2(-1,-1))+g(vec2(1,-1))+g(vec2(-1,1))+g(vec2(1,1)))*.125+(g(vec2(-2,0))+g(vec2(2,0))+g(vec2(0,-2))+g(vec2(0,2)))*.0625,1.);}",{t:{value:null},px:{value:new pt},first:{value:0}}),this.upp??=yc("varying vec2 vUv;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=texture2D(t,vUv+vec2(x,y)*px).rgb*(x==0&&y==0?4.:x==0||y==0?2.:1.);gl_FragColor=vec4(texture2D(b,vUv).rgb+c/16.*k,1.);}",{t:{value:null},b:{value:null},px:{value:new pt},k:{value:.8}}),this.ups?.forEach(o=>o.dispose()),this.ups=this.chain.slice(0,-1).map(o=>new nn(o.width,o.height,{...this.deep,depthBuffer:!1,minFilter:ke,magFilter:ke})),this.last??=yc(`varying vec2 vUv;uniform sampler2D t,b;uniform float glow,uTime,warm,fade;vec3 tone(vec3 c){float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float d=.24,q=1.-d*d/(p+d-.76);c*=q/p;return mix(c,vec3(q),1.-1./(.11*(p-q)+1.));}
  uniform vec2 px;uniform float gyo;
  float lum(vec3 c){c=c/(1.+c);return dot(c,vec3(.3,.59,.11));}
  vec3 smooth_(vec2 u){vec3 m=texture2D(t,u).rgb;float M=lum(m),a=lum(texture2D(t,u+vec2(-1.,-1.)*px).rgb),b_=lum(texture2D(t,u+vec2(1.,-1.)*px).rgb),c=lum(texture2D(t,u+vec2(-1.,1.)*px).rgb),d=lum(texture2D(t,u+vec2(1.,1.)*px).rgb),lo=min(M,min(min(a,b_),min(c,d))),hi=max(M,max(max(a,b_),max(c,d)));if(hi-lo<max(.03,hi*.1))return m;
   vec2 g=vec2(-((a+b_)-(c+d)),(a+c)-(b_+d));float r=1./(min(abs(g.x),abs(g.y))+max((a+b_+c+d)*.03125,.0078));g=clamp(g*r,-6.,6.)*px;vec3 A=.5*(texture2D(t,u+g*(-.16667)).rgb+texture2D(t,u+g*.16667).rgb),B=A*.5+.25*(texture2D(t,u-g*.5).rgb+texture2D(t,u+g*.5).rgb);float l=lum(B);return l<lo||l>hi?A:B;}
  void main(){vec3 c=smooth_(vUv)+texture2D(b,vUv).rgb*glow;if(gyo>.01){float l=dot(c,vec3(.3,.55,.15));c=mix(c,vec3(l)*vec3(.55,.62,1.05)*.8,gyo*.72);}vec2 q=vUv-.5;c*=1.-dot(q,q)*.42;c=tone(max(c,0.));c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+uTime)*43758.5453);gl_FragColor=vec4(c*fade+(n-.5)/255.*1.4,1.);}`,{t:{value:null},b:{value:null},glow:{value:.5},uTime:this.u.uTime,warm:{value:0},fade:{value:1},px:{value:new pt},gyo:{value:0}})}reflect(t,e){let n=this.mcam??=new gn;n.fov=e.fov,n.aspect=e.aspect,n.near=.1,n.far=e.far,n.updateProjectionMatrix(),n.position.set(e.position.x,-e.position.y,e.position.z),n.rotation.order="YXZ",n.rotation.set(-e.rotation.x,e.rotation.y,0),n.updateMatrixWorld(),n.layers.set(we),this.u.uCheap.value=1,this.r.setRenderTarget(this.mirror),this.r.clear(),this.r.render(t,n),this.r.setRenderTarget(null),this.u.uCheap.value=0}draw(t,e){let n=this.r;if(n.setRenderTarget(this.main),n.clear(),n.render(t,e),this.strength>0){let i=this.main,r=this.down,o=this.upp;this.chain.forEach((c,a)=>{r.u.t.value=i.texture,r.u.px.value.set(1/i.width,1/i.height),r.u.first.value=a?0:1,n.setRenderTarget(c),n.render(r.scene,Zo),i=c});for(let c=this.chain.length-2;c>=0;c--){o.u.t.value=i.texture,o.u.b.value=this.chain[c].texture,o.u.px.value.set(1/i.width,1/i.height),o.u.k.value=.86;let a=this.ups[c];n.setRenderTarget(a),n.render(o.scene,Zo),i=a}this.last.u.b.value=i.texture}else this.last.u.b.value=this.white;this.last.u.t.value=this.main.texture,this.last.u.px.value.set(1/this.W,1/this.H),this.last.u.gyo.value=this.gyo||0,this.last.u.glow.value=this.strength>0?.34*this.strength*(.55+.45*this.bloom):0,n.setRenderTarget(null),n.render(this.last.scene,Zo)}};function bp(s){let t=s.image,e=t.naturalWidth||t.width,n=t.naturalHeight||t.height,i=.1408*e,r=.0697*n,o=[],c=document.createElement("canvas");c.width=e,c.height=n;let a=c.getContext("2d",{willReadFrequently:!0});a.drawImage(t,0,0,e,n);let l=a.getImageData(0,0,e,n).data;for(let f=1;f<13;f++)for(let m=0;m<7;m++){let g=(.0065+.1408*m)*e,p=(.0465+.0697*f)*n;if(g+i>e+1||p+r>n+1)continue;let x=0,y=0;for(let w=.24;w<.76;w+=.05)for(let S=.24;S<.78;S+=.05){let _=((p+w*r|0)*e+(g+S*i|0))*4;x+=l[_]*.8+l[_+1]*.4-l[_+2]*.35,y++}o.push([x/y,g,p])}o.sort((f,m)=>m[0]-f[0]);let u=128,h=o.slice(0,40),d=o.slice(-24);return ln(u*8,u*8,f=>{f.imageSmoothingQuality="high",[...Array(64)].forEach((m,g)=>{let[,p,x]=g<40?h[g%h.length]:d[(g-40)%d.length];f.drawImage(t,p,x,i,r,g%8*u,(g>>3)*u,u,u)})})}var Bi=[78,116,158,204,256,316,384,460,540],Lr=5.2,Je=[0,-118],$e=[0,168],Jo=60,Ss=s=>214+12*U(s*.017)+45e-5*s*s,v_=s=>236+26*U(s/95),__=17,Sc=(s,t,e=0)=>t>Ss(s)-e||Rt(s-v_(t))<__+e&&t<Ss(s)+20,y_=(s,t)=>Bn(-((Le(s)/t)**2)),Mc=(s,t)=>{let e=Rt(Le(s-ve("sacramento"))),n=Bi[0]+84*y_(s,.6),i=1-Ce(.3,.82,e);return i>0?lt(n,(t.sacramento+3)/B(mt(e,1.1)),i):n},Sp=(s,t)=>{let e=Mc(s,t);return[U(s)*e,-B(s)*e]},Mp=s=>s<150?16:s<310?32:64,wp=(s,t)=>Ce(420,520,-s+t*.12);function Dr(s,t,e,n){let i=dt(s,t),r=de(s,-t);if(dt(s-Je[0],t-Je[1])<Jo+e||Sc(s,t,e+9)||Rt(s)<15+e&&t>30&&t<$e[1]+30||dt(s-$e[0],t-$e[1])<30+e||Rt(s)<9+e&&t<-30&&t>-70)return!1;if(n){if(i<200&&Rt(i-Mc(r,n))<3.6+e*.8)return!1;if(i<Bi[0]-4)for(let o of Object.keys(bn)){let c=Le(r-ve(o));if(Rt(c)>.9)continue;let a=i*B(c),l=Rt(i*U(c)),u=o==="quiet"?n[o]+25:o==="lab"?n[o]+11:n[o]+15,h=o==="quiet"?15:o==="lab"?11.5:o==="sacramento"?16:10;if(a<u+e&&l<h+e)return!1}}return!0}var Tp=`const float TAU=6.2831853;
float coast(float x){return 214.+12.*sin(x*.017)+.00045*x*x;}
float river(float z){return 236.+26.*sin(z/95.);}
float ringAt(int i){return i==0?78.:i==1?116.:i==2?158.:i==3?204.:i==4?256.:i==5?316.:i==6?384.:i==7?460.:540.;}
`;function Ap(s,t){let e=[0,45,90,135,180,225,270,315].map(o=>t[Object.keys(bn).find(c=>bn[c]===o)]),n=new ce({uniforms:{...s.u,uEnd:{value:e},uMirror:{value:null},uRes:{value:new pt(1,1)},uMirrorOn:{value:0},uRain:{value:0},uCrowd:{value:0}},vertexShader:"varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vW;uniform float uEnd[8],uMirrorOn,uRain;uniform vec2 uRes;uniform sampler2D uMirror;${wi}${Qe}${Tp}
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
  c+=vec3(1.,.62,.3)*uLamps*.05*exp(-max(sea,0.)/36.)*(.5+.5*sin(p.x*.4+g.x*30.));seaC=c;if(water>.999){gl_FragColor=vec4(c,1.);${An}return;}
 }
 float ripple=uRain*fine;vec2 rg2=ripple>.01?rings(p):vec2(0);
 float sn=uSnow*smoothstep(.25,.5,ns(p*.8)*.6+ns(p*3.)*.4+.32-.4*exp(-pow(as/1.5,2.))*step(r,62.)*step(6.,r));alb=mix(alb,vec3(.8,.86,.96)*(.92+.12*grain),sn);wetness*=1.-sn;
 vec3 lt=lightOn(n,vW,1.);
 // Puddles gather where the stone dips.
 float pud=smoothstep(mix(.62,.40,uWet),mix(.70,.55,uWet),fbm(p*.23+3.))*wetness,soak=wetness*uWet;alb*=1.-.36*soak-.16*pud*soak;
 vec3 c=alb*(lt+glow);float graze=pow(max(0.,1.-max(e.y,0.)),4.);float mirror=soak*mix(.045+.5*graze,.1+.82*graze,pud)*mix(1.,.62,uDay)*rough;
 if(mirror>.004){vec2 nn=(vec2(ns(p*2.1),ns(p*2.1+9.))-.5)*.012*(1.-pud)+rg2*.03*pud+rg2*.008;vec3 rf=vec3(-e.x,e.y,-e.z);vec3 sky=env(normalize(rf+vec3(nn.x,0.,nn.y)*6.),.3);vec2 uv=gl_FragCoord.xy/uRes;uv.y=1.-uv.y;uv+=nn*mix(1.6,.7,clamp(dist/20.,0.,1.));float lod=mix(3.1,.35,pud)+px*2.;vec3 m2=uMirrorOn>.01?textureLod(uMirror,clamp(uv,.003,.997),lod).rgb:sky;c=mix(c,mix(sky,m2,uMirrorOn),mirror);c+=street(vW,n)*mirror*.12;}
 if(water>.001)c=mix(c,seaC,water);
 gl_FragColor=vec4(c,1.);${An}
 }`}),i=new Os(.001,1,96,1);{let o=i.attributes.position.array,c=o.length/3,a=[0,14,30,60,110,190,300,480,800,1500],l=[],u=[],h=96;for(let d of a)for(let f=0;f<=h;f++){let m=f/h*K*2;l.push(Math.sin(m)*d,0,-Math.cos(m)*d)}for(let d=0;d<a.length-1;d++)for(let f=0;f<h;f++){let m=d*(h+1)+f,g=m+h+1;u.push(m,m+1,g+1,m,g+1,g)}i.setAttribute("position",new Zt(l,3)),i.deleteAttribute("uv"),i.deleteAttribute("normal"),i.setIndex(u)}let r=new jt(i,n);return r.frustumCulled=!1,r.renderOrder=10,r}var Xe="Manrope, Arial, sans-serif",Xs="Newsreader, Georgia, serif",b_='"IBM Plex Mono", monospace',S_=[["marigold","HOTEL MARIGOLD",900,120,"#ffd488","#1b1016",Xs,"line"],["marigoldUp","MARIGOLD",120,720,"#ffcf7a","#23101a",Xs,"up"],["elevenlight","ELEVENLIGHT",1e3,190,"#ff4d5e","",Xe,"tall"],["cemetery","LAMPLIGHT BUILDING",980,110,"#ffe3b0","#15131c",Xs,"fill"],["southern","LOT ELEVEN AUCTIONS",900,110,"#ffd9a0","#2a1020",Xs,"fill"],["noodles","NOODLES",430,130,"#ffb347","#3a0f12",Xe,"line"],["noodlesUp","NOODLES",120,560,"#ff6a4a","#2a0c10",Xe,"up"],["jollof","JOLLOF & SUYA",640,130,"#7dff9a","#0c2a18",Xe,"line"],["cuts","FRESH CUTS",520,120,"#8fe9ff","#0d1c34",Xe,"line"],["kicks","KICKS",360,140,"#ff7ad9","#1d0c2a",Xe,"line"],["choco","COCOA & CO.",620,130,"#ffcf6a","#3a1a10",Xe,"fill"],["matcha","MATCHA",400,120,"#b6ff8a","#10261a",Xe,"line"],["books","BOOKS",330,120,"#ffe9b8","#2b1b12",Xs,"fill"],["antiques","ANTIQUES",470,120,"#ffcf8f","#241318",Xs,"line"],["games","GAMES",360,140,"#6df0ff","#0c1430",Xe,"line"],["greed","EXTRA LIFE, OPEN LATE",860,110,"#c9ff7a","#0c1f18",b_,"fill"],["karaoke","KARAOKE",480,130,"#ff8ae2","#22082c",Xe,"line"],["karaokeUp","KARAOKE",120,560,"#ff7ad0","#22082c",Xe,"up"],["open","OPEN",250,110,"#ff5a4a","#160a10",Xe,"line"],["late","OPEN LATE",420,100,"#7fe8ff","#0a1220",Xe,"line"],["chicken","CHICKEN",520,140,"#ff4a3c","#fff4e6",Xe,"dark"],["fries","WAFFLE FRIES",560,110,"#ffcf4a","#5c0f14",Xe,"line"],["arm","OPEN MIC TONIGHT",820,110,"#fff0c8","#5c1a14",Xe,"fill"],["airport","HIGHWIND AIRFIELD",760,110,"#dff4ff","#0f2f5c",Xe,"fill"],["harbour","ELEVENLIGHT HARBOUR",820,110,"#dff4ff","#0f3a48",Xe,"fill"],["arena","THE SKYCOURT",820,130,"#bfe6ff","#0c1836",Xe,"line"],["taxi","TAXI",220,90,"#1a1408","#ffc53a",Xe,"flat"],["station","ELEVENLIGHT CENTRAL",860,100,"#ffffff","#143a7a",Xe,"fill"],["jazz","JAZZ",120,420,"#ffb0f0","#1a0a24",Xs,"up"],["hotelUp","HOTEL",120,470,"#ff5a50","#1b0c14",Xe,"up"],["barUp","GRILL",120,460,"#ffb050","#2a1010",Xe,"up"],["parkUp","PARKING",120,600,"#8fd0ff","#0d1a3a",Xe,"up"],["bench","THE BENCH",560,130,"#ff5a4a","#2a0c12",Xe,"line"],["exam","EVERYBODY WELCOME",760,100,"#ffe08a","#142218",Xe,"fill"],["gym","GYM",220,120,"#ffe04a","#101a34",Xe,"line"]],wc=14,Nr={};function Ep(s,t,e,n,i){We(i*97+11),s.beginPath();let r=()=>[t+(z(2)-1)*n*.4,e+(z(2)-1)*n*.46],o=xe(z(5));o===0?(s.arc(t,e,n*.26,0,tt),s.moveTo(t,e+n*.26),s.lineTo(t,e+n*.48)):o===1?(s.moveTo(t-n*.32,e+n*.42),s.lineTo(t,e-n*.42),s.lineTo(t+n*.32,e+n*.42),s.moveTo(t-n*.18,e+n*.1),s.lineTo(t+n*.18,e+n*.1)):o===2?(s.moveTo(t-n*.3,e-n*.4),s.quadraticCurveTo(t+n*.5,e-n*.1,t-n*.1,e+n*.42)):o===3?(s.moveTo(t-n*.3,e),s.lineTo(t+n*.3,e),s.moveTo(t,e-n*.44),s.lineTo(t,e+n*.44),s.moveTo(t+n*.3,e-n*.3),s.arc(t+n*.24,e-n*.3,n*.06,0,tt)):(s.arc(t,e+n*.1,n*.3,K*1.05,tt*.98),s.moveTo(t+n*.06,e+n*.3),s.arc(t,e+n*.3,n*.06,0,tt));let[c,a]=r(),[l,u]=r();s.moveTo(c,a),s.lineTo(l,u),s.stroke()}function Cp(){return ln(2048,2048,e=>{e.fillStyle="#000",e.fillRect(0,0,2048,2048);let n=0,i=0,r=0,o=(h,d,f)=>{n+d+8>2048&&(n=0,i+=r+8,r=0);let g=[n,i,d,f];return n+=d+8,r=Math.max(r,f),Nr[h]={uv:[g[0]/2048,1-(g[1]+f)/2048,(g[0]+d)/2048,1-g[1]/2048],ratio:d/f},g},c=(h,d,f)=>{e.lineCap=e.lineJoin="round",e.shadowColor=d,e.strokeStyle=d,e.globalAlpha=.55,e.shadowBlur=f*1.6,e.lineWidth=f,h(),e.globalAlpha=1,e.shadowBlur=f*.7,e.lineWidth=f*.62,h(),e.shadowBlur=0,e.strokeStyle="#fff6ea",e.lineWidth=f*.2,h()},a=[...S_].sort((h,d)=>d[3]-h[3]);for(let[h,d,f,m,g,p,x,y]of a){let[w,S]=o(h,f,m);e.save(),e.beginPath(),e.rect(w,S,f,m),e.clip(),p&&(e.fillStyle=p,e.fillRect(w,S,f,m)),e.textAlign="center",e.textBaseline="middle";let _=y==="up",b=_?f:m;y!=="flat"&&y!=="tall"&&(e.strokeStyle=y==="dark"?"#c8201e":g+"66",e.lineWidth=b*.028,e.strokeRect(w+b*.07,S+b*.07,f-b*.14,m-b*.14));let v=T=>{e.font=`800 ${T}px ${x}`},M=b*(y==="tall"?.98:.66);if(v(M),!_)for(;e.measureText(d).width>f*.88;)M*=.95,v(M);let A=T=>{if(_){let E=d.length,R=m*.9/E;M=Math.min(R*.94,f*.72),v(M),[...d].forEach((C,I)=>e[T?"strokeText":"fillText"](C,w+f/2,S+m*.05+R*(I+.55)))}else e[T?"strokeText":"fillText"](d,w+f/2,S+m*.54)};y==="line"||y==="tall"?c(()=>A(!0),g,M*.075):_?c(()=>A(!0),g,Math.min(f*.72,m*.9/d.length)*.075):(e.fillStyle=y==="dark"?"#d3221e":g,e.shadowColor=g,e.shadowBlur=y==="flat"||y==="dark"?0:M*.16,A(!1)),e.restore()}let l=["#ff5a6a","#5af0ff","#ffc04a","#c07aff","#7dffa8","#ff8ad8","#ffe08a"],u=["#1c0a14","#0a1626","#24100c","#180c28","#0c2018","#240a20","#1c1408"];for(let h=0;h<wc;h++){let d=h%2,f=d?104:384,m=d?400:104,[g,p]=o("g"+h,f,m),x=l[h%7];e.save(),e.beginPath(),e.rect(g,p,f,m),e.clip(),e.fillStyle=u[h%7],e.fillRect(g,p,f,m),e.strokeStyle=x+"55",e.lineWidth=3,e.strokeRect(g+7,p+7,f-14,m-14);let y=4+h%3,w=d?f*.62:m*.62;c(()=>{for(let S=0;S<y;S++)d?Ep(e,g+f/2,p+m*(S+.6)/(y+.2),Math.min(w,m/y*.76),h*13+S):Ep(e,g+f*(S+.6)/(y+.2),p+m/2,w,h*13+S)},x,7),e.restore()}})}var M_=s=>"g"+(s%wc+wc)%wc,Tc=s=>M_(s*2+1);var w_=(s,t,e=-.2)=>t.flatMap(([n,i])=>s.map(([r,o])=>[r,n,o,i,e,e,"g"])),T_=(s,t,e=.12)=>t.flatMap(([n])=>s.map(([i,r])=>[i-1,n-1.3,r+1,n,e])),A_=(s,t,e=2.4,n=.07)=>t.flatMap(([,i])=>s.map(([r,o])=>[r-1.4,i,o+1.4,i+e,n])),Ko={brick:{sheet:"shop",at:[0,0,.342,1],ratio:1.95,floors:[33,48.5,64,79.5,92.4],side:7155504,c:[[15.5,28],[38.5,49.5],[58,69.5],[80,90.5]],r:[[35,44.5],[51,60],[66.5,75.5],[82,90.5]],heads:1,b:[[0,30.4,100,33,.16],[17,21.4,95.5,29.2,1.3,.18],[4.5,20,17,28.6,.4],[19.5,0,33,20.8,-.62,-.62,"g"],[33.5,0,39,21,.12],[39.5,5.8,96,20.8,-.42,-.42,"g"],[39,0,97,5.8,.1],[0,93,100,100,.32],[4,90.8,11,97.6,.48],[33,90.8,39,97.6,.48],[70,90.8,77,97.6,.48],[93,90.8,100,97.6,.48],[0,97.6,100,100,.66]],escape:[31,75,[34.2,49.7,65.2,80.7]],lamp:[[17.5,17],[36,17]],glow:16751178,neon:16734794},green:{sheet:"shop",at:[.342,0,.655,1],ratio:2.13,floors:[34,50,65.5,81,93],side:2837059,c:[[10.5,22.5],[36.5,49.5],[52,64.5],[79,91.5]],r:[[35.4,44.5],[50.8,59.5],[66,75],[82,91.5]],b:[[28,34,37,93,.16],[63,34,73,93,.16],[0,29.4,100,34,.2],[11,21.4,99,29.2,1.3,.18],[3.5,18,11,29,.42],[6,0,41,20.6,-.55,-.55,"g"],[43,0,60,20.6,-.45,-.45,"g"],[63,0,98,20.6,-.55,-.55,"g"],[41,0,43,21,.1],[60,0,63,21,.1],[0,93.4,100,100,.3],[28,93.4,37,100,.42],[63,93.4,73,100,.42],[0,97.4,100,100,.6]],lamp:[[10,17.5],[31,18],[70,18]],glow:16756832,neon:11563263},pale:{sheet:"shop",at:[.655,0,1,1],ratio:1.93,floors:[33.2,49.2,64.8,80.6,94],side:11898752,c:[[11,23.5],[34,47],[57,70],[78.5,82.5]],r:[[34.8,44],[50.6,60],[66.5,75.5],[82.5,91]],b:[[0,30.2,100,33.2,.18],[9,21,92,25.6,1,.2],[26,25.6,74,30.2,-.14,-.14,"g"],[0,0,8,30.2,.16],[93,0,100,30.2,.16],[10,5.5,43,20.6,-.5,-.5,"g"],[45,0,61,20.6,-.55,-.55,"g"],[63,5.5,91,20.6,-.5,-.5,"g"],[0,94.4,100,100,.32],[2,87.5,9,94.4,.24],[25,87.5,32,94.4,.24],[49,87.5,55,94.4,.24],[71,87.5,78,94.4,.24],[93,87.5,100,94.4,.24],[0,97.6,100,100,.6]],blade:[83,38,97.5,83],lamp:[[4.5,20],[95.5,20]],glow:16754784,neon:16730730},diner:{sheet:"food",at:[0,0,1,1],ratio:1,floors:[41,55,69.4,84,93.6],side:6959664,c:[[9.5,14],[17,21],[29,33.5],[36.5,40.2],[45,49],[52,56.5],[65.5,70],[80.5,85],[88,92.2]],r:[[41.8,50],[56,64.4],[70.2,78.6],[84.4,92.6]],b:[[0,40,100,41,.12],[23,31.4,77,40,.55],[31,40,69,41.6,.5],[45,41.6,55,44,.55],[11,31.4,23,35.4,.32],[77,31.4,83,35.4,.32],[.5,24,36.5,30.6,1.35,.14],[38,24,61.5,30.6,1.35,.14],[63,24,99.5,30.6,1.35,.14],[4,9.6,35,24,-.55,-.55,"g"],[64.5,9.6,96,24,-.55,-.55,"g"],[42,0,58,23,-.45,-.45,"g"],[35.5,0,41.5,24,.16],[58.5,0,64,24,.16],[4,0,35,9.6,.12],[64.5,0,96,9.6,.12],[90.5,51.5,96,56,.42],[0,94,100,100,.34],[43,94,58,100,.6],[0,97.4,100,100,.62],[2,90,6,96,.3],[22.5,90,26.5,96,.3],[40.5,90,44,96,.3],[57.5,90,61,96,.3],[75,90,79,96,.3],[95,90,99,96,.3]],escape:[50,77,[40.6,55.2,69.2,83.6]],lamp:[[38.5,19.5],[61.5,19.5]],glow:16752720,neon:16726580},cinema:{sheet:"theatre",at:[0,0,1,1],ratio:1.5,floors:[45.8,54.9,63.9,72.9,82,93.2],side:3753279,c:[[9.5,23],[30,39],[46,55],[61.5,70.5],[77.5,91]],r:[[39.6,45],[48.6,54.4],[57.6,63.4],[66.6,72.4],[75.6,81.5],[84.6,90]],sill:.08,b:[[2,40,8.5,93.2,.4],[23.6,40,29,93.2,.3],[39.6,40,45,93.2,.3],[56,40,61,93.2,.3],[72,40,77,93.2,.3],[92,40,98,93.2,.4],[0,0,7,40,.3],[93,0,100,40,.3],[10,29,23,36.4,.1],[77,29,90,36.4,.1],[4.6,20.6,95.4,27.8,1.9],[11,27.8,89,28.8,1.7],[23,24.2,77,31.6,2.1],[29,31.6,71,34.5,1.6],[34,34.5,66,37,1.25],[42,37,58,41,1],[7,18.4,93,20.6,0,1.88],[8,0,25,18.2,-.6,-.6,"g"],[26,0,42,18.2,-.6,-.6,"g"],[59,0,74.5,18.2,-.6,-.6,"g"],[75.5,0,92,18.2,-.6,-.6,"g"],[42.5,0,58.5,19.8,.55],[44.5,0,56.5,19.8,.85],[46,7,55,15.6,.7,.7,"g"],[0,93.6,100,100,.5],[43,93.6,57,100,.8],[0,97.8,100,100,.85],[2,25,6,34,.44],[94,25,98,34,.44],[2,9,6,17,.44],[94,9,98,17,.44]],lamp:[[4,30],[96,30],[4,13],[96,13]],glow:16760928,neon:16756800},records:{sheet:"records",at:[0,0,1,1],ratio:1.5,floors:[43.4,53.5,63.6,74,84,93.2],side:3813744,c:[[8,24.5],[31.5,46.5],[53.5,68.5],[75.5,92]],r:[[26,30.6],[34.6,41],[45.2,51.4],[55,61.4],[65.5,71.8],[75.6,82],[85.6,92]],b:[[0,26,7,93.2,.26],[25.2,26,31,93.2,.2],[47,26,53,93.2,.2],[69,26,75,93.2,.14],[93,26,100,93.2,.26],[6,18.4,94,24.6,.4],[33,24.6,66,26.8,.34],[44,26.8,56,30,.3],[8,4.6,43.6,16.8,-.55,-.55,"g"],[56,4.6,92,16.8,-.55,-.55,"g"],[45.4,0,55,16.4,-.8,-.8,"g"],[7,0,44.5,4.6,.12],[55.5,0,93,4.6,.12],[0,0,6,28,.22],[94,0,100,28,.22],[0,93.6,100,100,.34],[43,93.6,57,100,.6],[0,97.4,100,100,.6],[8,85.6,12.6,88.2,.3],[42,75.8,46.5,78.6,.3],[20,65.5,24.5,67.7,.3],[20.4,55,24.2,57.4,.3],[31.4,44.8,36,47.4,.3],[53.5,44.8,57.4,47.2,.3],[8,34.5,12.6,36.9,.3],[53.4,85.6,58,88,.3]],escape:[62.5,94.5,[32.8,43.5,54,64.4,75,85.6]],lamp:[[3.4,14.5],[96.4,14.5]],glow:16751200,neon:4251903},hall:{sheet:"blocks",at:[.005,.505,.495,.998],ratio:1,floors:[96],side:9272696,c:[],r:[],b:[[0,0,100,6,.3],[27.5,40.6,73.5,70,-.6,-.6,"g"],[29.5,70,71.5,76,-.6,-.6,"g"],[33,76,68,81,-.6,-.6,"g"],[39,81,62,85.6,-.6,-.6,"g"],[22,40,27.5,72,.22],[73.5,40,79,72,.22],[4,45,12.6,87,.75],[5.6,45,11,87,1],[1,87,15,96,1.15],[1.5,40,14.5,45,1.05],[2,6,14,40,.85],[87.4,45,96,87,.75],[89,45,94.4,87,1],[85,87,99,96,1.15],[85.5,40,98.5,45,1.05],[86,6,98,40,.85],[0,96,100,100,1.2],[44,88,56,100,1.4],[12.5,35.4,33,39.6,.45],[67,35.4,88,39.6,.45],[33,35.4,67,41,1.1],[28,23.2,72,35.4,2.1,.5],[13.6,21.4,28,30,1.1,.16],[72.4,21.4,86.6,30,1.1,.16],[35,0,65,22,-.75,-.75,"g"],[14.6,7,27,21.4,-.4,-.4,"g"],[72.8,7,86,21.4,-.4,-.4,"g"],[15,41,22,74,.3],[78,41,85,74,.3]],lamp:[[6.6,24],[93.4,24],[32.4,18],[68,18]],glow:16756832,neon:16752704},marigold:{sheet:"blocks",at:[.505,.505,.995,.998],ratio:1,floors:[57.4,73.2,89.4],side:2376255,c:[[20.5,27.5],[34,41],[47.5,54],[60,67],[72.5,79.5]],r:[[58.4,67.6],[74.8,84],[90.6,99.6]],b:[[4.6,57.4,13.6,100,.75],[87,57.4,95.6,100,.75],[13,39.4,87,55.6,1.7],[18,39.4,82,55.6,2.1],[26,39.4,74,55.6,2.35],[31,55.6,70,60,1.5],[41,60,59,65,1.2],[13.4,30,87,38.4,2.5,1.8],[36.5,0,64,30,.55],[41,0,59.5,30,.9],[39,3,61.5,27,.72,.72,"g"],[18,9.6,30.6,30,-.45,-.45,"g"],[70,9.6,82.4,30,-.45,-.45,"g"],[0,0,13,57,.3],[87.6,0,100,57,.3]],lamp:[[5.4,31],[94.6,31]],glow:16760944,neon:16760928},ruin:{sheet:"blocks",at:[.005,.004,.495,.495],ratio:1,floors:[41,56,70],side:7169893,c:[],r:[],b:[[0,0,8,100,.4],[22,0,33,100,.36],[68,0,79,100,.36],[92,0,100,100,.4],[10,42,20.6,87,-.8,-.8,"g"],[81,42,91.6,87,-.8,-.8,"g"],[10.6,9.6,19.6,33,-.7,-.7,"g"],[82,9.6,91,33,-.7,-.7,"g"],[36.6,76.5,64,94.5,-.6,-.6,"g"],[36,21,66,54,-1.1,-1.1,"g"],[34,0,67,21,-.25]],lamp:[],glow:16730672,neon:16730672},market:{sheet:"blocks",at:[.505,.004,.995,.495],ratio:1,floors:[50,78],side:2574156,c:[],r:[],b:[[13,90.6,29.5,99,-.2,-.2,"g"],[37,81,73,97,.45],[59,81.5,67.4,95,.3,.3,"g"],[74.6,86,85,98,-.2,-.2,"g"],[17.8,72.6,33.6,81.6,.95,.14],[39,69.4,73.4,76.6,1.1,.14],[75,68,94,76.4,1.1,.14],[18,59.6,31,72,-.2,-.2,"g"],[58.6,54.6,71,68,-.2,-.2,"g"],[41,56,57,69,.12],[37,49.4,73.6,54.4,.75],[76,46.6,100,59.6,.85],[80,54.6,90.4,67,.9],[12,50,37.6,58.4,.55],[8.6,36,38.4,47.8,1.7,.2],[38.4,37,74.8,47.8,1.7,.2],[77,35,100,45.8,1.7,.2],[14,16,38,35,-.7,-.7,"g"],[49,17,67.4,36.6,-.7,-.7,"g"],[40,3,48.6,28.6,-.55,-.55,"g"],[14,10,38,16,.35],[8,0,27,9.8,.75],[49,5,61,14.6,.15],[61,0,75,14,.7],[75.6,0,84,24,.6],[84,0,94,16,.75],[90.6,13.6,99.6,23,.6]],hang:[[19,68],[35,68],[54,67.4],[72.6,66.6],[13.6,29.6],[23,30.6],[29,30.6],[36,30.6],[43.6,32.2],[71.8,31.6],[82.6,31.6],[91,31.6]],lamp:[],glow:16747072,neon:16732208}},XS=Object.keys(Ko),Rp=s=>Ko[s];for(let s of Object.values(Ko))s.b=[...T_(s.c,s.r,s.sill||.12),...s.heads?A_(s.c,s.r):[],...s.b.filter(t=>t[1]<1e9)],s.p=w_(s.c,s.r);var ii=(s,t)=>{let e=dt(t[0]-s[0],t[1]-s[1]),n=(t[0]-s[0])/e,i=(t[1]-s[1])/e,r=-i,o=n;return{w:e,tx:n,tz:i,nx:r,nz:o,ry:Math.atan2(r,o),at:(c,a,l=0)=>[s[0]+n*c+r*l,a,s[1]+i*c+o*l],g:(c,a=0)=>[s[0]+n*c+r*a,s[1]+i*c+o*a]}};function ns(s,t,e,n,{floors:i=null,tint:r=16777215,y:o=0,crown:c=!0,escape:a=!0}={}){let l=Ko[n],u=s.sheets[l.sheet],h=ii(t,e),d=h.w,f=d*l.ratio,[m,g,p,x]=l.at,y=[(p-m)/d,(x-g)/f],w=l.floors,S=w.slice(0,-1).map((C,I)=>[C,w[I+1]]),_=[[0,w[0]]];if(S.length){let C=i??S.length;for(let I=0;I<C;I++)_.push(C===S.length?S[I]:I===C-1?S.at(-1):S[(I+(I>=S.length?1:0))%S.length])}else w[0]<100&&S.length;c&&_.push([w.at(-1),100]);let b=[...l.b.filter(C=>C[6]!=="g"),...l.p,...l.b.filter(C=>C[6]==="g")],v=C=>m+(p-m)*C/100,M=C=>g+(x-g)*C/100,A=o,T=[];for(let[C,I]of _){let D=b.filter(V=>V[3]>C+.05&&V[1]<I-.05),F=[...new Set([0,100,...D.flatMap(V=>[V[0],V[2]])])].sort((V,Q)=>V-Q),O=[...new Set([C,I,...D.flatMap(V=>[kt(V[1],C,I),kt(V[3],C,I)])])].sort((V,Q)=>V-Q),X=V=>A+(V-C)/100*f,q=F.length-1,Y=O.length-1,nt=[];for(let V=0;V<Y;V++)for(let Q=0;Q<q;Q++){let ht=(F[Q]+F[Q+1])/2,It=(O[V]+O[V+1])/2,ot=null;for(let Mt of D)ht>Mt[0]&&ht<Mt[2]&&It>Mt[1]&&It<Mt[3]&&(ot=Mt);nt.push(ot)}let ut=(V,Q)=>V?lt(V[4],V[5]??V[4],kt((Q-V[1])/(V[3]-V[1]))):0,at=(V,Q,ht)=>h.at(V/100*d,X(Q),ht);u.as(wu,255,0,0,()=>{for(let V=0;V<Y;V++){let Q=O[V],ht=O[V+1],It=0;for(u.b=0;It<q;){let ot=nt[V*q+It],Mt=It+1;for(;Mt<q&&nt[V*q+Mt]===ot;)Mt++;let re=F[It],wt=F[Mt],Vt=ut(ot,Q),Qt=ut(ot,ht),st=[v(re),M(Q),v(wt),M(ht)];if(ot?.[6]==="g"){let _t=[v(ot[0]),M(ft(ot[1],0)),v(ot[2]),M(ot[3])].map(bt=>me(bt*255));u.soft=!1,u.as(Tu,0,me(y[0]*2550),me(y[1]*2550),()=>u.quad(at(re,Q,Vt),at(wt,Q,Vt),at(wt,ht,Qt),at(re,ht,Qt),_t[0]<<16|_t[1]<<8|_t[2],st,[_t[3]/255,_t[3]/255,_t[3]/255,_t[3]/255])),u.soft=!0}else u.quad(at(re,Q,Vt),at(wt,Q,Vt),at(wt,ht,Qt),at(re,ht,Qt),r,st);It=Mt}for(let ot=1;ot<q;ot++){let Mt=nt[V*q+ot-1],re=nt[V*q+ot];if(Mt===re)continue;let wt=F[ot],Vt=ut(Mt,Q),Qt=ut(Mt,ht),st=ut(re,Q),_t=ut(re,ht);if(Math.abs(Vt-st)+Math.abs(Qt-_t)<.02)continue;let bt=Vt+Qt>st+_t,Bt=v(wt+(bt?-1.2:1.2)),Et=[Bt,M(Q),Bt,M(ht)];u.b=Math.abs(Vt-st)+Math.abs(Qt-_t)>.24?106:0,bt?u.quad(at(wt,Q,Vt),at(wt,Q,st),at(wt,ht,_t),at(wt,ht,Qt),r,Et,[.9,.5,.5,.9]):u.quad(at(wt,Q,Vt),at(wt,Q,st),at(wt,ht,_t),at(wt,ht,Qt),r,Et,[.5,.9,.9,.5])}}for(let V=1;V<Y;V++)for(let Q=0;Q<q;Q++){let ht=nt[(V-1)*q+Q],It=nt[V*q+Q];if(ht===It)continue;let ot=O[V],Mt=ut(ht,ot),re=ut(It,ot);if(Math.abs(Mt-re)<.02)continue;let wt=F[Q],Vt=F[Q+1],Qt=Mt>re,st=M(ot+(Qt?-1:1)),_t=[v(wt),st,v(Vt),st];u.b=Math.abs(Mt-re)>.12?96:0,Qt?u.quad(at(wt,ot,Mt),at(Vt,ot,Mt),at(Vt,ot,re),at(wt,ot,re),r,_t,[.95,.95,.6,.6]):u.quad(at(wt,ot,Mt),at(Vt,ot,Mt),at(Vt,ot,re),at(wt,ot,re),r,_t,[.5,.5,.9,.9])}for(let V=0;V<Y;V++)for(let Q of[0,q-1]){let ht=nt[V*q+Q];if(!ht||ht[6]==="g")continue;let It=O[V],ot=O[V+1],Mt=ut(ht,It),re=ut(ht,ot);if(Mt+re<.04)continue;let wt=Q?100:0,Vt=v(Q?98.8:1.2),Qt=[Vt,M(It),Vt,M(ot)];u.b=Mt+re>.24?106:0,Q?u.quad(at(wt,It,Mt),at(wt,It,0),at(wt,ot,0),at(wt,ot,re),r,Qt):u.quad(at(wt,It,0),at(wt,It,Mt),at(wt,ot,re),at(wt,ot,0),r,Qt)}if(I===100)for(let V=0;V<q;V++){let Q=nt[(Y-1)*q+V],ht=ut(Q,100);if(ht>.02){let It=M(99);u.b=70,u.quad(at(F[V],100,ht),at(F[V+1],100,ht),at(F[V+1],100,-.3),at(F[V],100,-.3),r,[v(F[V]),It,v(F[V+1]),It])}}}),T.push({lo:C,hi:I,y:A}),A+=(I-C)/100*f}let E=s.solid,R=C=>{let I=T.find(D=>C>=D.lo&&C<=D.hi);return I?I.y+(C-I.lo)/100*f:null};if(a&&l.escape)for(let[C,I]of l.escape[2].entries()){let D=R(I);D&&E_(E,h,l.escape[0]/100*d,l.escape[1]/100*d,D,C%2,C<l.escape[2].length-1&&R(l.escape[2][C+1]))}for(let[C,I]of l.lamp){let D=h.at(C/100*d,I/100*f+o,.42);s.solid.metal(F=>{F.cyl(D[0],D[1]-.34,D[2],.05,.12,.12,10122296,8),F.cyl(D[0],D[1]+.3,D[2],.14,.02,.12,10122296,8),F.bar(h.at(C/100*d,I/100*f+o-.2,.05),[D[0],D[1]-.28,D[2]],.025,10122296,5)}),s.solid.lit(3.2,F=>F.cyl(D[0],D[1]-.22,D[2],.085,.11,.52,16760944,8)),s.lights.push([D[0]+h.nx*.6,D[2]+h.nz*.6,4.2,16756832,.8]),s.halos?.push([D[0],D[1],D[2],.9,16757865])}if(l.hang)for(let[C,I]of l.hang){let D=R(I);D&&is(s,...h.at(C/100*d,D,I<40?1.35:1),.3)}if(l.blade){let[C,I,D,F]=l.blade,O=R(I),X=(F-I)/100*f;if(O&&R(F-1)&&T.length>=4){let q=h.ry,Y=(C+D)/200*d,nt=(D-C)/100*d,ut=[v(C),M(I),v(D),M(F)];u.as(wu,255,0,0,()=>{for(let at of[-1,1]){let V=Y+at*.13,Q=h.at(V,O,.25),ht=h.at(V,O,.25+nt*1.15);at>0?u.quad(ht,Q,[Q[0],O+X,Q[2]],[ht[0],O+X,ht[2]],16777215,ut):u.quad(Q,ht,[ht[0],O+X,ht[2]],[Q[0],O+X,Q[2]],16777215,ut)}}),E.box(...h.at(Y,O,.25+nt*.575),.24,X,nt*1.1,1708576,q),s.lights.push([...h.g(Y,2.2),6,l.neon,1.5])}}for(let C=.5;C<d/2.4;C++)s.lights.push([...h.g(C*2.4,1.5),3.4,l.glow,.5]);return A}function Ip(s,t,e,n,i,r){let o=Ko[i],c=s.sheets[o.sheet],[a,l,u,h]=r,[d,f,m,g]=o.at,p=b=>d+(m-d)*b/100,x=b=>f+(g-f)*b/100,y=[0];for(let b=1;b<t.length;b++)y.push(y[b-1]+dt(t[b][0]-t[b-1][0],t[b][1]-t[b-1][1]));let w=y.at(-1),S=[p(a),x(l),p(u),x(h)].map(b=>me(b*255)),_=[(p(u)-p(a))/w,(x(h)-x(l))/(n-e)];c.soft=!1,c.as(Tu,0,me(_[0]*2550),me(_[1]*2550),()=>{for(let b=1;b<t.length;b++){let v=t[b-1],M=t[b],A=lt(p(a),p(u),y[b-1]/w),T=lt(p(a),p(u),y[b]/w),E=S[3]/255;c.quad([v[0],e,v[1]],[M[0],e,M[1]],[M[0],n,M[1]],[v[0],n,v[1]],S[0]<<16|S[1]<<8|S[2],[A,x(l),T,x(h)],[E,E,E,E])}}),c.soft=!0}function E_(s,t,e,n,i,r,o){s.metal(()=>{for(let u=0;u<=9;u++)s.bar(t.at(e,i,.06+u*1.02/9),t.at(n,i,.06+u*1.02/9),.018,1381148,3);for(let u of[e,n])s.box(...t.at(u,i-.09,1.02/2+.06),.05,.1,1.02,1381148,t.ry);s.box(...t.at((e+n)/2,i-.09,1.02+.06),n-e,.1,.05,1381148,t.ry);for(let u of[.5,.98]){s.bar(t.at(e,i+u,1.02+.06),t.at(n,i+u,1.02+.06),.02,1381148,4);for(let h of[e,n])s.bar(t.at(h,i+u,.04),t.at(h,i+u,1.02+.06),.02,1381148,4)}let l=ft(3,me((n-e)/.34));for(let u=0;u<=l;u++){let h=lt(e,n,u/l);s.bar(t.at(h,i,1.02+.06),t.at(h,i+.98,1.02+.06),.012,1381148,3)}for(let u of[e+.1,n-.1])s.bar(t.at(u,i-.75,.05),t.at(u,i-.05,1.02*.85),.022,1381148,4);if(o){let u=o-i,h=n-e,d=r?e+h*.18:n-h*.18,f=r?e+h*.82:n-h*.82;for(let m of[.34,.78])s.bar(t.at(d,i,m),t.at(f,o,m),.03,1381148,4),s.bar(t.at(d,i+.8,m),t.at(f,o+.8,m),.014,1381148,3);for(let m=1;m<9;m++){let g=m/9;s.box(...t.at(lt(d,f,g),i+u*g,.56),.24,.025,.44,1381148,t.ry)}}},.35)}function is(s,t,e,n,i=.26,r=16730666){s.solid.lit(2.6,o=>{o.cyl(t,e-i*.72,n,i*.62,i,i*.62,r,12,!1),o.cyl(t,e-i*.1,n,i,i,i*.2,r,12,!1),o.cyl(t,e+i*.1,n,i,i*.62,i*.62,r,12,!1)});for(let o of[-1,1])s.solid.box(t,e+(o>0?i*.7:-i*.86),n,i*.8,i*.16,i*.8,8018466);s.solid.bar([t,e+i*.8,n],[t,e+i*2,n],.008,1380890,3),s.solid.bar([t,e-i*1.6,n],[t,e-i*.8,n],.012,14196800,3),s.lights.push([t,n,3.2,r,.55]),s.halos?.push([t,e,n,i*4.2,r])}var jo=2.7,ss=2.7,C_=[16777215,15915453,13226726,14723218,12175300,14272480,11056338,15780260],R_=[4022920,3102048,4872838,3493994,5925500,2902602],I_=()=>Jt(C_),Pp=()=>Jt(R_),rs=(s,t,e,n,i=0)=>{let r=U(i),o=B(i),c=(a,l)=>[s+a*e/2*o+l*n/2*r,t-a*e/2*r+l*n/2*o];return[c(-1,1),c(1,1),c(1,-1),c(-1,-1)]},Ac=(s,t,e,n,i=0)=>Array.from({length:n},(r,o)=>{let c=i+o/n*tt;return[s+U(c)*e,t+B(c)*e]});function Gn(s,t,e,n,{kind:i=Yo,color:r=16777215,seed:o=xe(z(255)),lit:c=1,cw:a=i===Tn?1.7:jo,ch:l=i===Tn?3.3:ss,skip:u}={}){let h=ft(1,me((n-e)/l));s.as(i,o,me(c*128),0,()=>t.forEach((d,f)=>{if(u?.includes(f))return;let m=t[(f+1)%t.length],g=ft(1,me(dt(m[0]-d[0],m[1]-d[1])/a));s.wall(d,m,e,n,[f*37,0,f*37+g,h],r)}))}function hi(s,t,e,n=4869468){s.as(_c,0,0,0,()=>s.roof(t,e,n))}function Yn(s,t,e,n,i,r,o=.35){t.forEach((c,a)=>{let l=t[(a+1)%t.length],u=dt(l[0]-c[0],l[1]-c[1]),h=(l[0]-c[0])/u,d=(l[1]-c[1])/u,f=(i-o)/2;s.box((c[0]+l[0])/2-d*f,e,(c[1]+l[1])/2+h*f,u+i*2,n,o+i,r,de(-d,h))})}function Lp(s,t,e,n,i=1){for(let r=0;r<4;r++){let o=(r+.5)*K/2;s.bar([t+U(o)*1.15*i,e,n+B(o)*1.15*i],[t+U(o)*.95*i,e+2.1*i,n+B(o)*.95*i],.07*i,2828082,4)}s.box(t,e+2.02*i,n,2.3*i,.12*i,2.3*i,2828082,K/4),s.as(qe,3,0,0,()=>s.cyl(t,e+2.14*i,n,1.16*i,1.08*i,2.2*i,8215108,14));for(let r of[.4,1.1,1.8])s.cyl(t,e+(2.14+r)*i,n,1.19*i,1.19*i,.05*i,2828082,14,!1);s.cyl(t,e+4.34*i,n,1.3*i,.05,1*i,4930116,14)}function ki(s,t,e,n,i,r=!0){if(s.metal(()=>{s.cyl(t,e,n,.16,.04,i,3818072,6);for(let o=1;o<4;o++)s.box(t,e+i*o/4,n,1.5-o*.35,.05,.05,3818072,o)}),r){s.lit(9,()=>s.cyl(t,e+i,n,.16,.16,.3,16726568,6),2);for(let o of[.5])s.lit(5,()=>s.cyl(t,e+i*o,n,.2,.2,.2,16726568,6),2)}}function P_(s,t,e,n,i,r=1){s.box(t,e,n,1.5*r,.95*r,1.1*r,8160404,i),s.box(t,e+.95*r,n,1.3*r,.08,.9*r,4870240,i),s.cyl(t,e+1.02*r,n,.36*r,.36*r,.05,2238003,12);for(let o=0;o<4;o++)s.box(t,e+(.16+o*.18)*r,n,1.53*r,.05,1.13*r,5660012,i)}function L_(s,t,e,n,i,r=2.2){s.box(t,e,n,r,.35,1.5,4867158,i),s.lit(1.5,()=>s.box(t,e+.35,n,r-.25,.34,1.25,Jt([16766362,16770751,10479359]),i,.35))}function D_(s,t,e,n,i){s.as(qe,1,0,0,()=>s.box(t,e,n,2.4,2.5,2.9,7031368,i)),s.box(t,e+2.5,n,2.7,.18,3.2,3420220,i);let r=U(i),o=B(i);s.box(t+r*1.47,e,n+o*1.47,.95,2,.08,4151892,i),s.lit(6,()=>s.box(t+r*1.55,e+2.12,n+o*1.55,.3,.12,.14,16765578,i))}function N_(s,t,e,n,i,r,o,c){let a=U(r),l=B(r),u=(d,f)=>[e+d*l+f*a,i-d*a+f*l];t.as(qe,3,0,0,()=>t.box(e,n,i,o,.1,c,8018500,r));for(let[d,f]of[[-o/2+.5,-c/2+.5],[o/2-.5,-c/2+.5],[-o/2+.5,c/2-.5],[o/2-.5,c/2-.5]]){let[m,g]=u(d,f);t.box(m,n+.1,g,.8,.55,.8,5915192,r),s.trees.push([m,n+.35,g,z(.55,.85)]),t.bar([m,n+.6,g],[m,n+2.6,g],.03,2828082,4)}let h=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,f])=>u(d*(o/2-.5),f*(c/2-.5)));for(let d=0;d<4;d++){let f=h[d],m=h[(d+1)%4];for(let g=1;g<6;g++){let p=g/6,x=n+2.6-.9*p*(1-p);s.bulbs.push({x:lt(f[0],m[0],p),y:x,z:lt(f[1],m[1],p),size:.9,on:1})}}t.box(...[u(0,0)].flatMap(([d,f])=>[d,n+.1,f]),1.6,.42,.7,11553338,r)}function U_(s,t,e,n,i,r,o){s.box(t,e,n,r+1.6,.25,o+1.6,12169896,i),s.lit(1.2,()=>s.box(t,e+.1,n,r,.17,o,3135720,i),0)}function F_(s,t,e,n,i){s.cyl(t,e,n,i,i,.5,3752271,24),s.lit(3,()=>{for(let r=0;r<12;r++){let o=r/12*tt;s.box(t+U(o)*(i-.3),e+.5,n+B(o)*(i-.3),.25,.12,.25,16769162)}},0),s.box(t-.9,e+.5,n,.35,.03,2.6,15921906),s.box(t+.9,e+.5,n,.35,.03,2.6,15921906),s.box(t,e+.5,n,1.8,.03,.35,15921906)}function Ys(s,t,e,n,i,r,o,{busy:c=1}={}){let a=s.solid,l=U(o),u=B(o),h=(g,p)=>[t+g*i*u+p*r*l,n-g*i*l+p*r*u],d=[[-.27,-.25],[.27,-.25],[-.27,.27],[.27,.27],[0,0]],f=(g,p=xe(z(d.length)))=>{if(!d.length)return;let[x,y]=h(...d.splice(p%d.length,1)[0]);g(x,y)};if(mt(i,r)<4)return;let m=mt(i,r)>8.5;m&&z()<.24*c?f((g,p)=>U_(a,g,e,p,o,3.4,2),4):m&&z()<.4*c&&f((g,p)=>N_(s,a,g,e,p,o,4.4,4),4),z()<.62&&f((g,p)=>Lp(a,g,e,p,mt(1,mt(i,r)/9))),f((g,p)=>D_(a,g,e,p,o+(z()>.5?K:0))),z()<.6&&f((g,p)=>L_(a,g,e,p,o));for(let g=0;g<3;g++)z()<.75&&f((p,x)=>P_(a,p,e,x,o+(z()>.5?K/2:0),z(.8,1.1)));for(let g=0;g<3;g++){let[p,x]=h(z(-.4,.4),z(-.4,.4));a.cyl(p,e,x,.09,.09,.7,6975616,6),a.cyl(p,e+.66,x,.2,.12,.16,6975616,8)}if(z()<.35){let[g,p]=h(z(-.3,.3),z(-.3,.3));ki(a,g,e,p,z(3,6),!1)}}function Ur(s,t,e,n,i,r,{legs:o=1.4,glow:c=1,drop:a=0}={}){let l=Nr[t],u=r*l.ratio,h=e.at(n-u/2,i+o,0),d=e.at(n+u/2,i+o,0),f=s.solid;s.signs.as(9,me(200*c),1,0,()=>{s.signs.quad(h,d,[d[0],d[1]+r,d[2]],[h[0],h[1]+r,h[2]],16777215,l.uv);let[x,y,w,S]=l.uv,_=.12,b=e.at(n+u/2,i+o,-_),v=e.at(n-u/2,i+o,-_);s.signs.quad(b,v,[v[0],v[1]+r,v[2]],[b[0],b[1]+r,b[2]],3158074,[x,y,x,y])});let m=ft(2,me(u/2.6));for(let x=0;x<=m;x++){let y=n-u/2+u*x/m;f.bar(e.at(y,i-a,-.1),e.at(y,i+o+r,-.1),.05,1841702,4),f.bar(e.at(y,i-a,-1.6),e.at(y,i+o+r*.8,-.12),.04,1841702,4)}for(let x of[0,r*.5,r])f.bar(e.at(n-u/2,i+o+x,-.1),e.at(n+u/2,i+o+x,-.1),.045,1841702,4);let[g,,p]=e.at(n,i,1);s.halos.push([g,i+o+r/2,p,r*3.4,16734810])}function Gi(s,t,e,n,i,r,{z:o=.16,out:c=!1,glow:a=1,depth:l=.18,stain:u=!0}={}){let h=Nr[t];if(!h)return;let d=r*h.ratio,f=s.solid,m=s.signs,g=me(200*a);if(c){let p=o+.2,x=p+d;f.box(...e.at(n,i-.05,(p+x)/2),l,r+.1,d+.1,1512220,e.ry),m.as(9,g,1,0,()=>{for(let y of[-1,1]){let w=n+y*(l/2+.012),S=e.at(w,i,p),_=e.at(w,i,x);y>0?m.quad(_,S,[S[0],i+r,S[2]],[_[0],i+r,_[2]],16777215,h.uv):m.quad(S,_,[_[0],i+r,_[2]],[S[0],i+r,S[2]],16777215,h.uv)}});for(let y of[.12,.88])f.bar(e.at(n,i+r*y,0),e.at(n,i+r*y,p),.03,1512220,4)}else{f.box(...e.at(n,i-.06,o),d+.12,r+.12,l,1512220,e.ry);let p=e.at(n-d/2,i,o+l/2+.012),x=e.at(n+d/2,i,o+l/2+.012);m.as(9,g,1,0,()=>m.quad(p,x,[x[0],i+r,x[2]],[p[0],i+r,p[2]],16777215,h.uv))}if(u){let[p,x]=e.g(n,c?1.6:1.4);s.lights.push([p,x,kt(r*3,3,7),h.ink||16751216,.8*kt(1.4-i*.05,.4,1.2)])}}function Qo(s,t,e,n,i,r,o,c,{seed:a=xe(z(255)),base:l=!0,busy:u=1}={}){let h=s.solid,d=rs(t,e,n,i,o),f=4869468,m=0;if(l&&(Gn(h,rs(t,e,n+.5,i+.5,o),0,4.2,{kind:Tn,color:6969930,seed:a+3,lit:1.5,cw:2.4,ch:4.2}),Yn(h,rs(t,e,n+.5,i+.5,o),4,.5,.3,5853278),m=4.2),c==="deco"){let g=I_(),p=new qt(g).multiplyScalar(.62).getHex(),x=r>70?4:r>38?3:2,y=[.56,.8,.92,1].slice(4-x),w=n,S=i;for(let v=0;v<x;v++){let M=m+(r-4.2)*(v?y[v]-y[v-1]:y[0]),A=rs(t,e,w,S,o),T=ft(1,me((M-m)/ss))*ss;Gn(h,A,m,m+T,{color:g,seed:a+v});for(let[E,R]of A)h.box(E,m,R,.9,T+.9,.9,p,o);m+=T,Yn(h,A,m-.35,.75,.28,p),hi(h,A,m,f),h.lit(2.2,()=>Yn(h,rs(t,e,w-.2,S-.2,o),m+.42,.07,0,v%2?16761466:16769200,.12)),v<x-1&&(w=ft(4.5,me(w*.74/jo)*jo),S=ft(4.5,me(S*.74/jo)*jo))}let _=Jt([16763274,16756896,11134719,16769720]),b=mt(w,S)*.72;for(let v=0;v<3&&r>30;v++){let M=b*(1-v*.27),A=1.6+r*.018;h.as(qe,0,34,0,()=>h.box(t,m,e,M,A,M,_,o,.94)),h.box(t,m+A-.1,e,M*1.06,.24,M*1.06,p,o),m+=A}r>30?(s.halos.push([t,m-1,e,r*.22,_]),r>60?(h.metal(()=>h.cyl(t,m,e,.7,.08,r*.16,13226722,8)),ki(h,t,m+r*.13,e,r*.06)):Lp(h,t,m,e,.8)):Ys(s,t,m,e,w,S,o,{busy:u})}else if(c==="slab"){let g=Pp(),p=ft(2,me((r-m)/3.3))*3.3;Gn(h,d,m,m+p,{kind:Tn,color:g,seed:a}),m+=p,Yn(h,d,m-.2,1.2,.1,3752794),hi(h,d,m+.1,f);for(let[y,w]of d)h.metal(()=>h.box(y,4.2,w,.35,m-3.4,.35,9082540,o));let x=z();h.box(t,m,e,n*.5,2.6,i*.42,3818072,o),x<.3?F_(h,t,m+2.6,e,mt(n,i)*.36):x<.62?(h.lit(2.4,()=>Yn(h,d,m+1.02,.12,.12,Jt([7008511,16743120,16760922,10128127]),.14)),ki(h,t,m+2.6,e,r*.14)):(Gn(h,rs(t,e,n*.62,i*.6,o),m,m+6.6,{kind:Tn,color:g,seed:a+9}),hi(h,rs(t,e,n*.62,i*.6,o),m+6.6,f),ki(h,t,m+6.6,e,r*.1))}else if(c==="crown"){let p=me(r*.66/ss)*ss;Gn(h,d,m,m+p,{color:14276324,seed:a});for(let[w,S]of d)h.metal(()=>h.box(w,m,S,1,p+1.4,1,12107986,o));m+=p,hi(h,d,m,f),Yn(h,d,m-.3,.8,.3,9212840);let x=mt(n,i)*.86,y=6;for(let w=0;w<y;w++){let S=r*.047*(1+w*.12),_=x*(1-(w/y)**1.5*.86),b=x*(1-((w+1)/y)**1.5*.86);h.metal(()=>h.box(t,m,e,_,S,_,11450572,o,b/_),.85);for(let v=0;v<4;v++){let M=o+v*K/2,A=U(M),T=B(M),E=(_+b)/4+.04,R=ft(1,4-xe(w*.6));for(let C=0;C<R;C++){let I=(C-(R-1)/2)*_/(R+.4),D=t+A*E+B(M)*I,F=e+T*E-U(M)*I,O=_/(R+1)*.34;h.lit(3.4,()=>h.tri([D-B(M)*O,m+S*.12,F+U(M)*O],[D+B(M)*O,m+S*.12,F-U(M)*O],[D,m+S*.86,F],[0,0],[1,0],[.5,1],16770740))}}m+=S}h.metal(()=>h.cyl(t,m,e,x*.07,.05,r*.2,14279410,8)),ki(h,t,m+r*.16,e,r*.06),s.halos.push([t,m-r*.1,e,r*.26,16769200])}else if(c==="round"){let g=Pp(),p=mt(n,i)*.52,x=me((r-m)/3.3)*3.3,y=Ac(t,e,p,18);Gn(h,y,m,m+x,{kind:Tn,color:g,seed:a,cw:p*tt/18/2}),m+=x;for(let w=1;w<5;w++)Yn(h,Ac(t,e,p,18),4.2+x*w/5,.4,.25,10135228);hi(h,y,m,f),h.cyl(t,m,e,p*1.12,p*1.12,.6,9082024,24),h.lit(3,()=>h.cyl(t,m-.16,e,p*1.06,p*1.06,.14,11071743,24)),h.cyl(t,m+.6,e,p*.5,p*.4,3,4805226,16),ki(h,t,m+3.6,e,r*.13),s.halos.push([t,m,e,r*.18,9430783])}else{let g=Jt([14719114,14192504,15780260,13215904]),p=ft(2,me((r-m)/ss))*ss;Gn(h,d,m,m+p,{color:g,seed:a,lit:1.1}),m+=p,Yn(h,d,m-.5,1.25,.4,6965834),hi(h,d,m+.12,f);for(let x=1;x<3;x++)Yn(h,d,4.2+xe(p/ss*x/3)*ss-.15,.3,.14,10123888);Ys(s,t,m+.12,e,n-1,i-1,o,{busy:u})}return m}var si=5.7,Ec=Object.keys(bn);function O_(s,t,e,n,i=!0){let r=s.solid,o=U(n),c=B(n),a=1712176;r.metal(()=>{r.cyl(t,0,e,.24,.2,.16,a,10),r.cyl(t,.16,e,.16,.1,.62,a,10),r.cyl(t,.78,e,.075,.05,3.1,a,8),r.cyl(t,2.1,e,.1,.1,.07,10122296,8),r.cyl(t,3.84,e,.05,.015,.42,10122296,6);for(let l of i?[-1,1]:[1]){let u=[];for(let h=0;h<=6;h++){let d=h/6*K;u.push([t+o*l*(.31-.31*B(d)),3.72+.34*U(d),e+c*l*(.31-.31*B(d))])}r.tube(u,.026,a,5)}},.4);for(let l of i?[-1,1]:[1]){let u=t+o*l*.62,h=e+c*l*.62;r.metal(()=>{r.cyl(u,3.62,h,.13,.05,.12,a,8),r.cyl(u,3.2,h,.04,.08,.06,a,8)},.4),r.lit(4.2,()=>r.at(new Kt(.15,12,9),u,3.42,h,16763012)),s.halos.push([u,3.42,h,1.25,16758888])}s.lights.push([t,e,6.6,16754514,1]),s.block(t,e,.22)}function Fr(s,t,e,n){let i=s.solid,r=U(n),o=B(n),c=(a,l)=>[t+a*o+l*r,e-a*r+l*o];for(let a=0;a<4;a++){let[l,u]=c(0,-.18+a*.13);i.box(l,.43,u,1.7,.045,.105,8015664,n)}for(let a=0;a<3;a++){let[l,u]=c(0,-.27-a*.035);i.box(l,.56+a*.14,u,1.7,.1,.035,8015664,n)}i.metal(()=>{for(let a of[-.7,.7]){let[l,u]=c(a,0),[h,d]=c(a,-.28);i.box(l,0,u,.06,.43,.44,1712176,n),i.box(h,.4,d,.06,.56,.06,1712176,n)}},.35),s.block(t,e,.75)}function Dp(s,t,e,n,i=!0){let r=s.solid;r.as(qe,2,0,0,()=>r.box(t,0,e,1.24,.5,1.24,6051176,n)),r.box(t,.5,e,1.36,.07,1.36,8221832,n),r.box(t,.5,e,1.02,.09,1.02,2759960,n),i?s.saplings.push([t,.55,e,z(.9,1.2)]):ui(s,t,.56,e,.46),s.block(t,e,.82)}function ui(s,t,e,n,i,r=[16738954,16765018,16777215,12614399,16747082]){let o=s.solid,c=Jt(r),a=mt(1,ft(.42,i/.4)),l=me(9+10*a),u=[0,1,0];o.as(Mi,0,0,0,()=>{for(let h=0;h<l*1.5;h++){let d=z(tt),f=Math.sqrt(z())*i,m=t+U(d)*f,g=n+B(d)*f,p=z(tt),x=z(.12,.2)*a,y=.026*a,w=z(.08,.2)*a,S=Jt([4160058,5607498,3105330]),_=[m-B(p)*y,e,g+U(p)*y],b=[m+B(p)*y,e,g-U(p)*y],v=[m+U(p)*x*.7,e+w,g+B(p)*x*.7];o.tri(_,b,v,[0,0],[1,0],[.5,1],S,u,u,u),o.tri(b,_,v,[0,0],[1,0],[.5,1],S,u,u,u)}for(let h=0;h<l;h++){let d=z(tt),f=Math.sqrt(z())*i*.94,m=t+U(d)*f,g=n+B(d)*f,p=e+z(.13,.27)*a,x=z(.055,.085)*a,y=z()>.25?c:Jt(r),w=z(-.5,.5),S=z(-.5,.5),_=z(tt);o.bar([m,e,g],[m,p,g],.005*a,4160058,3);for(let b=0;b<5;b++){let v=_+b/5*tt,M=(A,T)=>[m+U(A)*T,p+(U(A)*w+B(A)*S)*T+.012*a*(T>x*.6?1:0),g+B(A)*T];o.quad(M(v-.5,x*.8),M(v,x*1.25),M(v+.5,x*.8),M(v,x*.18),y)}o.at(new To(x*.3,0),m,p+.01*a,g,y===16765018?9062938:16762938)}})}function Np(s,t,e){s.metal(()=>{s.cyl(t,0,e,.24,.27,.8,1385245,14),s.cyl(t,.8,e,.3,.27,.09,989204,14);for(let n of[.2,.6])s.cyl(t,n,e,.276,.276,.03,4872784,14,!1)},.3)}function z_(s,t,e){s.cyl(t,0,e,.17,.15,.08,12858410,10),s.cyl(t,.08,e,.115,.115,.46,12858410,10),s.cyl(t,.54,e,.14,.03,.16,14174266,10);for(let n of[-1,1])s.at(new sn(.06,.06,.12,8),t+n*.14,.38,e,14174266,0,0,K/2)}function Up(s,t,e,n){let i=s.solid;i.box(t,0,e,1,.12,1,8002080,n),i.box(t,2.36,e,1.08,.3,1.08,10100776,n),i.lit(2.6,()=>i.box(t,2.3,e,.8,.07,.8,16773328,n));let r=U(n),o=B(n),c=(a,l)=>[t+a*o+l*r,e-a*r+l*o];for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let[u,h]=c(a*.45,l*.45);i.box(u,.1,h,.1,2.3,.1,10100776,n)}{let[a,l]=c(0,-.45);i.lit(.5,()=>i.box(a,.12,l,.8,2.2,.03,16767392,n));let[u,h]=c(0,-.34);i.box(u,1.05,h,.34,.52,.16,2106414,n)}for(let a of[-1,1])for(let l=0;l<4;l++){let[u,h]=c(a*.46,0);i.box(u,.5+l*.5,h,.03,.03,.86,10100776,n)}s.lights.push([t,e,3.4,16767392,.9]),s.block(t,e,.72)}function Fp(s,t,e,n){let i=s.solid,r=U(n),o=B(n),c=(a,l)=>[t+a*o+l*r,e-a*r+l*o];i.box(t,0,e,2.3,.95,1.15,2314346,n),i.box(t,2.35,e,2.9,.16,1.9,1521224,n),i.lit(1.7,()=>{let[a,l]=c(0,-.42);i.box(a,.95,l,2.2,1.4,.1,16766106,n)});for(let a of[-1,1]){let[l,u]=c(a*1.1,-.1);i.box(l,.95,u,.1,1.42,1,2314346,n)}for(let a=0;a<14;a++){let[l,u]=c(-.95+a%7*.31,.34-xe(a/7)*.3);i.box(l,.95+xe(a/7)*.22,u,.26,.03,.22,Jt([15919832,14174266,3832512,15253578,4889194]),n)}s.lights.push([...c(0,1.3),4.4,16763008,1.1]),s.block(t,e,1.35)}function B_(s,t,e,n,i=xe(z(4)),r=2.7){let o=s.solid,c=U(n),a=B(n),l=(f,m,g=0)=>[t+f*a+m*c,g,e-f*c+m*a],u=[11872816,2911058,12745252,5913228,2775700][xe(z(5))],h=1.35;for(let[f,m]of[[-r/2,-.62],[r/2,-.62],[r/2,.62],[-r/2,.62]])o.bar(l(f,m,0),l(f,m,m>0?2.25:2.65),.04,5913128,5);let d=9;for(let f=0;f<d;f++){let m=-r/2-.18+(r+.36)*f/d,g=-r/2-.18+(r+.36)*(f+1)/d,p=f%2?16181970:u;o.quad(l(m,1.05,2.12),l(g,1.05,2.12),l(g,-.75,2.78),l(m,-.75,2.78),p),o.quad(l(m,1.05,1.9),l(g,1.05,1.9),l(g,1.05,2.12),l(m,1.05,2.12),p),o.quad(l(g,1.05,2.1),l(m,1.05,2.1),l(m,-.75,2.76),l(g,-.75,2.76),6967366)}if(o.as(qe,3,0,0,()=>o.box(...l(0,.12,0),r,.82,h*.72,8214072,n)),o.box(...l(0,.12,.82),r+.12,.06,h*.8,10120776,n),i===0)for(let f=0;f<5;f++)for(let m=0;m<7;m++){let[g,,p]=l(-r/2+.34+f*.5+z(-.1,.1),.12+z(-.38,.38));o.at(new pn(.075,1),g,.95+z(.08),p,[15233578,12724778,15254074,8041018,9058938][f])}else if(i===1){for(let f=0;f<4;f++){let[m,,g]=l(-r/2+.42+f*.62,.1);o.cyl(m,.88,g,.24,.24,.16,12158282,14),o.cyl(m,1.04,g,.25,.25,.05,14198882,14),s.steam.push([m,1.12,g,.5])}for(let f=0;f<6;f++){let[m,,g]=l(-r/2+.3+f*.42,.46);o.cyl(m,.88,g,.06,.08,.07,15919832,10)}}else if(i===2)for(let f=0;f<9;f++){let[m,,g]=l(-r/2+.26+f*.27,.1+z(-.3,.3)),p=z(.12,.42);o.metal(()=>o.cyl(m,.88,g,z(.05,.1),z(.03,.08),p,Jt([13145658,9067056,4881034,11581124]),9),.6)}else for(let f=0;f<4;f++){let[m,,g]=l(-r/2+.4+f*.62,.1);o.cyl(m,.88,g,.14,.18,.24,6978186,10),ui(s,m,1.06,g,.17)}for(let f of[-.75,.75])is(s,...l(f,.86,1.86),.15,i===0?16752704:16730666);s.lights.push([...(f=>[f[0],f[2]])(l(0,1.2)),4,16754784,1]),s.block(...(f=>[f[0],f[2]])(l(-r/4,.1)),.85),s.block(...(f=>[f[0],f[2]])(l(r/4,.1)),.85)}function Op(s,t,e,n,i){let r=U(n),o=B(n),c=(a,l)=>[t+a*r,l,e+a*o];s.metal(()=>{for(let a of[-.52,.52]){let l=[];for(let u=0;u<=16;u++){let h=u/16*tt;l.push(c(a+U(h)*.32,.34+B(h)*.32))}s.tube(l,.018,1382175,4);for(let u=0;u<4;u++){let h=u/4*K;s.bar(c(a+U(h)*.31,.34+B(h)*.31),c(a-U(h)*.31,.34-B(h)*.31),.004,10134192,3)}}for(let[a,l]of[[[-.52,.34],[-.18,.8]],[[-.18,.8],[.36,.78]],[[-.1,.36],[.36,.78]],[[-.1,.36],[-.18,.86]],[[-.52,.34],[-.1,.36]],[[.36,.78],[.52,.34]],[[.36,.78],[.32,.98]]])s.bar(c(...a),c(...l),.017,i,5)},.6),s.box(...c(-.2,.88),.1,.05,.24,2759188,n),s.bar([t+.32*r-.2*o,.98,e+.32*o+.2*r],[t+.32*r+.2*o,.98,e+.32*o-.2*r],.014,1382175,4)}function k_(s,t,e,n=1,i=12,r=!1){let o=[];for(let a=0;a<=i;a++){let l=a/i;o.push([lt(t[0],e[0],l),lt(t[1],e[1],l)-n*4*l*(1-l),lt(t[2],e[2],l)])}s.solid.tube(o,.012,790298,3);let c=[16734810,16760906,5951743,8060826,16747224];for(let a=1;a<i;a++){let[l,u,h]=o[a];if(r){let d=o[a+1],f=c[a%5];s.solid.tri([l,u-.02,h],[lt(l,d[0],.7),lt(u,d[1],.7)-.02,lt(h,d[2],.7)],[lt(l,d[0],.35),u-.5,lt(h,d[2],.35)],[0,0],[1,0],[.5,1],f)}else s.bulbs.push({x:l,y:u-.1,z:h,size:1,on:1})}}var G_={school:["pale","green","brick"],lab:["green","pale","brick"],city:["brick","market","pale"],sacramento:["brick","marigold","green"],court:["pale","brick","green"],fits:["green","pale","brick"],food:["market","brick","pale"],quiet:["green","pale","brick"]},zp={school:["books","choco"],lab:["matcha","late"],city:["karaoke","games","greed"],sacramento:["taxi","antiques"],court:["kicks","gym"],fits:["cuts","kicks"],food:["noodles","jollof","fries"],quiet:["books","matcha"]},V_={city:["karaokeUp","jazz"],food:["noodlesUp","barUp"],sacramento:["marigoldUp","hotelUp"],fits:["jazz","hotelUp"],court:["parkUp","barUp"]},H_=[["green",4,16777215],["pale",4,15133951],["marigold",4,16777215],["brick",5,16771288],["pale",5,16770256],["green",5,15267071],["brick",4,16777215],["brick",4,15786239]];function Bp(s,t){We(41);let e=s.solid;Ec.forEach((n,i)=>{let r=Ec[(i+1)%8],o=ve(n)+K/8,[c,a,l]=H_[i],u=18.4,h=29.4;{let d=yt(n,u,si),f=yt(n,h,si),m=yt(r,u,-si),g=yt(r,h,-si),p=ns(s,f,d,c,{floors:a,tint:l});ns(s,m,g,c,{floors:a,tint:l});let x=[],[y,w]=Be(o,17.35);for(let T=0;T<=6;T++){let E=T/6;x.push([(1-E)**2*d[0]+2*E*(1-E)*y+E*E*m[0],(1-E)**2*d[1]+2*E*(1-E)*w+E*E*m[1]])}let S=Rp(c).side;for(let T=0;T<6;T++)Gn(e,[x[T],x[T+1]],0,p,{skip:[1],color:c==="pale"?15912376:c==="green"?10139820:c==="marigold"?9417900:14719626,seed:i*9+4,cw:.7});for(let T=0;T<6;T++){let[E,R]=[x[T],x[T+1]],C=dt(R[0]-E[0],R[1]-E[1]),I=de(-(R[1]-E[1])/C,(R[0]-E[0])/C),D=(E[0]+R[0])/2,F=(E[1]+R[1])/2,O=-(R[1]-E[1])/C,X=(R[0]-E[0])/C;for(let[q,Y,nt,ut]of[[p-1.3,1.3,.34,S],[4.6,.34,.3,9075312],[p*.5,.22,.2,S],[0,.7,.14,3814980]])e.box(D+O*nt/2,q,F+X*nt/2,C+.12,Y,nt+.2,ut,I);e.metal(()=>e.box(E[0]+O*.08,.7,E[1]+X*.08,.12,3.9,.14,2760742,I),.4)}{let T=x.map(([E,R],C)=>{let I=x[mt(6,C+1)],D=x[ft(0,C-1)],F=dt(I[0]-D[0],I[1]-D[1]);return[E-(I[1]-D[1])/F*.05,R+(I[0]-D[0])/F*.05]});Ip(s,T,.7,4.6,...[["green",[63,3,98,20.6]],["pale",[10,5.5,43,20.6]],["brick",[52,5.8,94,20.4]],["green",[8,3,40,20.6]],["pale",[63,5.5,91,20.6]],["brick",[44,5.8,88,20.4]],["green",[63,3,98,20.6]],["brick",[52,5.8,94,20.4]]][i])}let _=ii(f,g);Gn(e,[g,f],0,p,{skip:[1],color:13217960,seed:i+90}),hi(e,[f,...x.slice().reverse().reverse(),g].map(T=>T),p-.35,4409174);let[b,v]=Be(o,26.4);Ys(s,b,p-.35,v,8,6.5,-o),s.corners[i]={am:o,h:p,nose:Be(o,17.9),A0:d,D0:m};let[M,A]=Be(o,16.6);s.lights.push([M,A,6,16756832,1.2]),s.noses.push([...Be(o,24.6),6.2])}for(let[d,f]of[[n,1],[r,-1]]){let m=t[d]-2.2,g=h+.02,p=f>0?0:1;for(;m-g>6.6;){let x=G_[d],y=x[(p+(f>0?0:1))%x.length],w=y==="market"||y==="marigold"?10.6:9.3,S=m-g,_=S<w*1.55?S:w,b=g+_,v=kt(xe(z(3,6.4)),2,6),M=yt(d,g,f*si),A=yt(d,b,f*si),[T,E]=f>0?[A,M]:[M,A],R=mt(9.5,g*.4142-si-.25),C=mt(9.5,b*.4142-si-.25),I=yt(d,g,f*(si+R)),D=yt(d,b,f*(si+C)),F=f>0?[A,M,I,D]:[M,A,D,I],O=ns(s,T,E,y,{floors:y==="market"?1+p%2:y==="marigold"?3:v,tint:Jt([16777215,16772830,15265023,16774374])});Gn(e,F,0,O,{skip:[0],color:Jt([14196880,13220016,11056324]),seed:xe(z(255)),lit:.8}),hi(e,F,O-.3,Jt([4409174,4867152,3951182])),Yn(e,F,O-.35,.62,.02,4867152,.3);let[X,q]=yt(d,(g+b)/2,f*(si+(R+C)/4));mt(R,C)>4&&Ys(s,X,O-.3,q,_*.86,mt(R,C)*.72,-ve(d)+K/2);let Y=ii(T,E),nt=zp[d][p%zp[d].length],ut=V_[d]?.[p%2];ut&&y!=="pale"?Gi(s,ut,Y,f>0?Y.w-.7:.7,5.6,4.6,{out:!0}):y!=="pale"&&Gi(s,Tc(i*3+p),Y,f>0?Y.w-.7:.7,5.4,3.6,{out:!0}),y!=="market"?Gi(s,nt,Y,Y.w/2,O*(y==="marigold"?.99:.31)+(y==="marigold"?.4:0),1,{z:.42}):Ur(s,nt,Y,Y.w/2,O-.2,1.7),s.houses.push({key:d,e:f,s:g,s2:b,h:O}),g=b+.02,p++}}});for(let n of Ec){let i=ve(n),r=t[n]-3,o=0;for(let c=17.2;c<r;c+=5.1,o++)for(let a of[-1,1]){let[l,u]=yt(n,c,a*4.72),h=-i+(a>0?K/2:-K/2)+K,d=(o+(a>0?0:1))%4;if(o%2===0)O_(s,l,u,-i+K/2,!0);else if(n==="food"||n==="city"&&d>1)B_(s,...yt(n,c,a*4.5),h,(o+(a>0?1:0))%4);else if(d===1)Dp(s,l,u,i);else{let[f,m]=yt(n,c,a*4.86);Fr(s,f,m,h),Np(e,...yt(n,c+1.35,a*4.95))}}for(let c=21,a=0;c<r-1;c+=6.6,a++){let l=7.4+a%2*.7;k_(s,yt(n,c,-si,l+z(.6)),yt(n,c+(a%2?2.4:-1.6),si,l+z(.6)),1.1,11,a%3===2)}}for(let[n,i,r,o]of[["sacramento",22.3,1,(c,a,l)=>Fp(s,c,a,l)],["court",22.3,-1,(c,a,l)=>Up(s,c,a,l)],["city",22.3,-1,(c,a,l)=>Fp(s,c,a,l)],["school",22.3,1,(c,a,l)=>Up(s,c,a,l)]]){let[c,a]=yt(n,i+1.6,r*4.75);o(c,a,-ve(n)+(r>0?K/2:-K/2)+K)}for(let[n,i,r,o]of[["lab",24.6,1,3842303],["quiet",30,-1,15224890],["fits",25,1,3850362],["court",34.6,1,15249466]]){let[c,a]=yt(n,i,r*5);Op(e,c,a,-ve(n)+.25,o),Op(e,...yt(n,i+.55,r*5.02),-ve(n)+.2,9082024)}for(let n of Ec)for(let i of[-1,1]){let[r,o]=yt(n,19.4+z(1),i*5.1);z()>.5?z_(e,r,o):Np(e,r,o)}for(let n=0;n<8;n++){let i=(n+.5)*K/4;for(let c of[-.13,.13]){let[a,l]=Be(i+c,12.1);Dp(s,a,l,-i,!1)}let[r,o]=Be(i,11.7);Fr(s,r,o,-i)}for(let n=0;n<8;n++)for(let[i,r,o,c]of[[-.15,61.5,10.8,10.8],[.15,61.5,10.8,10.8],[0,55,8.1,8.1]]){let a=(n+.5)*K/4+i,[l,u]=Be(a,r);Dr(l,u,o*.62,t)&&Qo(s,l,u,o,c,r<58?z(30,40):z(24,58),-a,Jt(["deco","brick","slab","deco","crown"]))}}var Gp=(s,t,e)=>{let n=(s+t)/2,i=Mp(n),r=tt/i,o=n*r-10.5;for(let c=0;c<i;c++)e((c+.5)*r,n,o,t-s)},W_=(s,t)=>1*Bn(-((s-118)**2+(t+22)**2)/5200)+.8*Bn(-((s+112)**2+(t-84)**2)/3600)+.42*Bn(-((s+92)**2+(t+58)**2)/2600);function Vp(s,t){We(97);let e=[[104,-34,14.9,14.9,132,"crown"],[131,18,16.2,16.2,112,"deco"],[-112,66,16.2,13.5,104,"deco"],[-88,102,13.5,13.5,86,"slab"],[92,62,13.5,13.5,92,"round"],[-134,-24,13.5,13.5,78,"deco"],[66,-100,13.5,13.5,74,"slab"]],n=[];for(let[i,r,o,c,a,l]of e){let u=de(i,-r);Dr(i,r,o*.6,t)&&(Qo(s,i,r,o,c,a,-u,l),n.push([i,r,o*.75]))}for(let i=0;i<3;i++)Gp(Bi[i]+Lr+2.4,Bi[i+1]-Lr-2.4,(r,o,c,a)=>{let l=ft(1,xe(c/15.5)),u=c/l;for(let h=0;h<l;h++){let d=(h-(l-1)/2)*u/o,[f,m]=Be(r+d,o+z(-1.5,1.5)),g=me(mt(u-1.6,17)/2.7)*2.7,p=me(mt(a-3,z(10,19))/2.7)*2.7;if(g<5||!Dr(f,m,ft(g,p)*.56,t)||n.some(([S,_,b])=>dt(S-f,_-m)<b+g*.62))continue;let x=W_(f,m),y=kt(z(13,30)+x*z(18,86),12,104),w=y>58?Jt(["deco","slab","deco","round","slab"]):y>30?Jt(["deco","slab","brick","deco"]):Jt(["brick","brick","deco","slab"]);if(Qo(s,f,m,g,p,y,-(r+d),w,{busy:i?.6:1}),y>22&&w!=="slab"&&w!=="round"&&z()<.34){let S=rs(f,m,g,p,-(r+d)),_=z()>.45?0:2,b=ii(S[_],S[(_+1)%4]),v=xe(z(9)),M=kt(y*.3,6,13);Gi(s,z()>.75?Jt(["hotelUp","karaokeUp","parkUp","noodlesUp"]):Tc(v),b,b.w*(z()>.5?.22:.78),y*z(.3,.45),M,{z:.35,stain:!1});let[A,,T]=b.at(b.w/2,0,1);s.halos.push([A,y*.5,T,M*1.5,Jt([16743034,8057087,12618495,16760938])])}}})}function Hp(s,t,e,n){We(211);let i=[];for(let l=3;l<8;l++)Gp(Bi[l]+Lr+2,Bi[l+1]-Lr-2,(u,h,d,f)=>{let m=ft(1,me(d/(n?21:15))),g=d/m,p=f>40||f>30?2:1;for(let x=0;x<m;x++)for(let y=0;y<p;y++){let w=(x-(m-1)/2)*g/h,S=h+(y-(p-1)/2)*f/p,[_,b]=Be(u+w,S);if(Sc(_,b,13)||dt(_-Je[0],b-Je[1])<Jo+10||z()<wp(_,b)*1.3+Ce(470,560,h)*.6||dt(_-$e[0],b-$e[1])<34||_>318&&Rt(b+96)<74)continue;let v=Bn(-((_-330)**2+(b-60)**2)/9e3)+.7*Bn(-((_+250)**2+(b+190)**2)/9e3)+.55*Bn(-((_+300)**2+(b-150)**2)/6e3);i.push([_,b,mt(g-1.4,16)*z(.72,1),f/p*z(.6,.84),kt(z(7,19)*(1-.35*Ce(330,540,h))+v*z(10,72),5,92),-(u+w),z()])}});let r=new Ne,o=[[Yo,16777215],[Tn,10467020],[Yo,16777215]],c=[[[1,1,0,1]],[[1,1,0,.86],[.55,.5,.86,1]],[[1,1,0,.5],[.76,.76,.5,.8],[.5,.5,.8,1]]],a=[];return c.forEach((l,u)=>{let h=new Ne;h.soft=!1;let[d,f]=o[u];for(let[S,_,b,v]of l){let M=[[-S/2,_/2],[S/2,_/2],[S/2,-_/2],[-S/2,-_/2]];h.as(d,0,148,0,()=>M.forEach((A,T)=>{let E=M[(T+1)%4];h.wall(A,E,b,v,[T,b,T+1,v],f)})),h.as(_c,0,0,0,()=>h.roof(M,v,6975102))}let m=h.geo(),g=i.filter((S,_)=>S[4]>34?u===(S[6]>.45?1:2):S[4]>20?u===(S[6]>.6?1:S[6]>.3?2:0):u===(S[6]>.82?1:0)),p=new Mn(m,q_(t),g.length),x=new Ge,y=new qt,w=new Float32Array(g.length*4);g.forEach(([S,_,b,v,M,A,T],E)=>{x.position.set(S,0,_),x.rotation.set(0,A,0),x.scale.set(b,M,v),x.updateMatrix(),p.setMatrixAt(E,x.matrix),p.setColorAt(E,y.set(d===Tn?Jt([6260394,6986400,8029360]):Jt([16777215,15913144,13226726,14723218,14205096]))),w.set([ft(2,me(b/(d===Tn?1.55:2.7))),ft(2,me(M/(d===Tn?3.3:2.7))),ft(2,me(v/(d===Tn?1.55:2.7))),xe(T*255)],E*4)}),m.setAttribute("aCells",new Ze(w,4)),p.frustumCulled=!1,p.layers.enable(we),a.push(p)}),{meshes:a,count:i.length}}function q_(s){let t=s.skin("FARAWAY");return t.vertexShader=t.vertexShader.replace("attribute vec4 aCol,aMat;","attribute vec4 aCol,aMat,aCells;").replace("vC=aCol;vM=aMat;","vC=aCol;vM=aMat;if(aMat.x>1.5&&aMat.x<3.5){float u=abs(normal.z)>.5?(normal.z>0.?position.x+.5:.5-position.x)*aCells.x:(normal.x>0.?.5-position.z:position.z+.5)*aCells.z;vUv=vec2(u+floor(normal.x*2.+normal.z+4.)*31.,position.y*aCells.y);vM.y=aCells.w;}"),t}function Wp(s,t,e,n){We(404);let i=s.solid,r=(o,c,a)=>{if(Sc(o,c,7)||dt(o-$e[0],c-$e[1])<25||dt(o-Je[0],c-Je[1])<Jo-4)return;i.cyl(o,0,c,.15*a,.08*a,1.5*a,4864564,5,!1);let l=2.3*a;for(let u=0;u<5;u++){let h=u*2.4+o;e.push([o+U(h)*.6*a,l+(u-2)*.26*a,c+B(h)*.6*a,z(.8,1.15)*a,z(.65,1.1),o,l-.4*a,c])}};for(let[o,c]of Bi.slice(0,n?1:3).entries()){let a=me(c*tt/(n?22:13));for(let l=0;l<a;l++)for(let u of[-1,1]){let h=(l+.5)/a*tt,d=c+u*(Lr+1.9);if(Rt((h/(tt/16)+.5)%1-.5)*tt/16*d<7)continue;let[f,m]=Be(h,d);Rt(dt(f,m)-Mc(h,t))<3.4&&o>0||r(f,m,z(1.15,1.7))}}for(let o=0;o<(n?90:260);o++){let c=z(tt),a=z(46,72),[l,u]=Be(c,a);!Dr(l,u,1.2,t)||s.walls.some(([h,d,f])=>dt(h-l,d-u)<f+1)||r(l,u,z(1.2,2.1))}for(let o=72;o<146;o+=7.5)for(let c of[-1,1])Rt(o-78)<6||Rt(o-116)<8||r(c*11.5,o,1.7)}function qp(s,t){let e=s.solid,n=6.7,i=220,r=2831696,o=[];for(let y=0;y<=i;y++){let w=y/i*tt;o.push([...Sp(w,t),w])}e.metal(()=>{for(let y=0;y<i;y++){let[w,S]=o[y],[_,b]=o[y+1],v=dt(_-w,b-S),M=de(-(b-S),_-w),A=(w+_)/2,T=(S+b)/2,E=-(b-S)/v,R=(_-w)/v;e.box(A,n,T,v+.12,.34,5,3753055,M);for(let C of[-1,1])e.box(A+E*C*2.5,n-.5,T+R*C*2.5,v+.12,.85,.16,r,M),e.box(A+E*C*2.5,n+.9,T+R*C*2.5,v+.1,.06,.08,6122380,M),e.box(A+E*C*2.5,n+.34,T+R*C*2.5,.07,.6,.07,6122380,M),e.box(A+E*C*.75,n+.34,T+R*C*.75,v+.1,.12,.09,10135229,M);if(y%2&&e.box(A,n+.33,T,.3,.05,2.4,4864564,M),y%4===0){let C=dt(A-yt("sacramento",t.sacramento+3)[0],T-yt("sacramento",t.sacramento+3)[1])<8.6,I=dt(A-Je[0],T-Je[1])<Jo;if(!C)for(let D of[-1,1]){let F=A+E*D*2.2,O=T+R*D*2.2;e.box(F,0,O,.46,n-.5,.46,r,M),e.box(F,0,O,.8,.4,.8,2239298,M),e.bar([F,n-2.1,O],[F-E*D*1.5,n-.45,O-R*D*1.5],.09,r,4)}e.box(A,n-.95,T,.4,.5,5,r,M)}if(y%5===0)for(let C of[-1,1]){let I=A+E*C*2.55,D=T+R*C*2.55;e.lit(5,()=>e.box(I,n+.98,D,.16,.16,.16,16765066)),s.halos.push([I,n+1.05,D,1.1,16760944])}}},.25);let c=new Ne;c.soft=!1,c.metal(()=>{c.box(0,.4,0,8.5,.5,2.6,4871790),c.box(0,.9,0,8.5,.85,2.62,13226722),c.box(0,1.12,0,8.54,.2,2.66,2056144),c.box(0,2.62,0,8.5,.3,2.62,13226722),c.box(0,2.92,0,8.1,.22,2.1,9082540);for(let y=0;y<=6;y++)c.box(-4.1+y*8.2/6,1.72,0,.24,.92,2.63,13226722);for(let y of[-2.8,2.8]){c.box(y,3.14,0,1.3,.24,1.2,5924478);for(let w of[-.75,.75])c.at(new sn(.36,.36,.14,12),y,.4,w,2764864,K/2)}},.7),c.lit(2.3,()=>c.box(0,1.75,0,8.1,.86,2.5,16769712),0),c.lit(9,()=>{for(let y of[-.8,.8])c.box(4.27,1.05,y,.06,.2,.3,16774360)},0),c.lit(5,()=>{for(let y of[-.8,.8])c.box(-4.27,1.05,y,.06,.2,.3,16724e3)},0);let a=new Mn(c.geo(),s.small,6);a.frustumCulled=!1,a.layers.enable(we),s.scene.add(a);let l=[0];for(let y=0;y<i;y++)l.push(l[y]+dt(o[y+1][0]-o[y][0],o[y+1][1]-o[y][1]));let u=l[i],h=y=>{y=(y%u+u)%u;let w=0,S=i;for(;S-w>1;){let b=w+S>>1;l[b]<=y?w=b:S=b}let _=(y-l[w])/(l[w+1]-l[w]);return[lt(o[w][0],o[w+1][0],_),lt(o[w][1],o[w+1][1],_)]},d=l[me(ve("sacramento")/tt*i)]+24,f=d-150,m=14,g=0,p=new Ge,x={x:0,z:0,near:99,v:0};return{train:x,step(y,w){if(!w){let S=((d-f)%u+u)%u,_=g>0?0:S<70?ft(1.2,wn(2*1.9*S)):17;m+=kt(_-m,-4*y,2.4*y),S<.5&&g<=0&&(g=7,m=0),g>0&&(g-=y)<=0&&(f+=.8,m=.6),f+=m*y}for(let S=0;S<6;S++){let _=f-S*8.9,[b,v]=h(_-2.8),[M,A]=h(_+2.8);p.position.set((b+M)/2,n+.04,(v+A)/2),p.rotation.set(0,de(-(A-v),M-b),0),p.scale.setScalar(S===2&&x.aboard?0:1),p.updateMatrix(),a.setMatrixAt(S,p.matrix),S===2&&(x.x=p.position.x,x.z=p.position.z,x.ry=p.rotation.y)}a.instanceMatrix.needsUpdate=!0,x.v=m}}}function Xp(s,t,e){We(33);let n=new Ne;n.soft=!1,n.metal(()=>{n.box(0,.28,0,1.78,.5,4.3,16777215),n.box(0,.78,-.2,1.6,.52,2.3,16777215,0,.84),n.box(0,.2,2.1,1.8,.22,.16,9080992),n.box(0,.2,-2.1,1.8,.22,.16,9080992)},.8),n.metal(()=>n.box(0,.8,-.2,1.63,.4,2.06,1713204,0,.86),.95);for(let w of[-.82,.82])for(let S of[-1.35,1.35])n.at(new sn(.32,.32,.2,7,1,!0),w,.32,S,1119e3,0,0,K/2);n.lit(11,()=>{for(let w of[-.62,.62])n.box(w,.5,2.17,.3,.16,.06,16773840)}),n.lit(6,()=>{for(let w of[-.66,.66])n.box(w,.54,-2.17,.32,.12,.06,16722458)});let i=n.geo(),r=[],o=[15773728,15773728,2106932,12107980,8002082,2379914,15262938,3103306];for(let w=0;w<(e?5:7);w++){let S=me(Bi[w]*tt/(e?46:30-w));for(let _=0;_<S;_++)r.push([0,Bi[w],(_+z(.6))/S*tt,(_%2?1:-1)*z(8,13),Jt(o),w])}for(let[w,S]of[[90,520],[225,360],[270,400],[315,470],[45,500],[135,255]])for(let _=0;_<(e?8:18);_++)r.push([1,w*K/180,z(S-84),(_%2?1:-1)*z(9,14),Jt(o),S]);let c=new Float32Array(r.length*4),a=new Float32Array(r.length*2),l=new Mn(i,t.skin("LITE"),r.length),u=new qt;r.forEach(([w,S,_,b,v,M],A)=>{c.set([w,S,_,b],A*4),a.set([M,z()],A*2),l.setColorAt(A,u.set(v)),l.setMatrixAt(A,new he)}),i.setAttribute("aRun",new Ze(c,4)),i.setAttribute("aEnd",new Ze(a,2));let h=l.material;h.vertexShader=h.vertexShader.replace("attribute vec4 aCol,aMat;","attribute vec4 aCol,aMat,aRun;attribute vec2 aEnd;uniform float uTime;float coast(float x){return 214.+12.*sin(x*.017)+.00045*x*x;}float river(float z){return 236.+26.*sin(z/95.);}").replace("p=(instanceMatrix*vec4(p,1.)).xyz;n=normalize(mat3(instanceMatrix)*n);",`
  float lane=sign(aRun.w)*(aRun.x<.5?-2.5:2.5),ang,size=1.;vec2 at,dir;if(aRun.x<.5){ang=aRun.z+uTime*aRun.w/aRun.y;float r=aRun.y+lane;at=vec2(sin(ang),-cos(ang))*r;dir=vec2(cos(ang),sin(ang))*sign(aRun.w);}else{float len=aEnd.x-84.,s=84.+mod(aRun.z+uTime*aRun.w,len);vec2 d=vec2(sin(aRun.y),-cos(aRun.y));at=d*s+vec2(-d.y,d.x)*lane;dir=d*sign(aRun.w);size=smoothstep(84.,90.,s)*smoothstep(aEnd.x,aEnd.x-8.,s);}
  size*=smoothstep(63.,68.,length(at-vec2(0.,-118.)))*smoothstep(-6.,-14.,at.y-coast(at.x))*(aRun.x>.5&&abs(aRun.y-1.5708)<.01?1.:smoothstep(22.,30.,abs(at.x-river(at.y))));
  float up=aRun.x>.5&&abs(aRun.y-1.5708)<.01?6.2*smoothstep(62.,34.,abs(at.x-236.)):0.;p*=size;vec3 q=vec3(p.x*dir.y+p.z*dir.x,p.y+up,-p.x*dir.x+p.z*dir.y);p=q+vec3(at.x,.02,at.y);n=vec3(n.x*dir.y+n.z*dir.x,n.y,-n.x*dir.x+n.z*dir.y);`).replace("vC.rgb*=instanceColor;","if(aMat.x>6.5&&aCol.r>.95)vC.rgb*=instanceColor;"),l.frustumCulled=!1,l.layers.enable(we),s.scene.add(l);let d=new fe,f=r.length*2,m=new Float32Array(f*3),g=new Float32Array(f*4),p=new Float32Array(f*2);r.forEach((w,S)=>{for(let _ of[0,1]){let b=S*2+_;m.set([0,0,_?1:-1],b*3),g.set(w.slice(0,4),b*4),p.set([w[5],_],b*2)}}),d.setAttribute("position",new ee(m,3)),d.setAttribute("aRun",new ee(g,4)),d.setAttribute("aEnd",new ee(p,2));let x=new ce({transparent:!0,depthWrite:!1,blending:vn,uniforms:{...t.u,uPx:{value:900}},vertexShader:`attribute vec4 aRun;attribute vec2 aEnd;uniform float uTime,uPx,uLamps;varying vec3 c;float coast(float x){return 214.+12.*sin(x*.017)+.00045*x*x;}float river(float z){return 236.+26.*sin(z/95.);}
  void main(){float lane=sign(aRun.w)*(aRun.x<.5?-2.5:2.5),ang,size=1.;vec2 at,dir;if(aRun.x<.5){ang=aRun.z+uTime*aRun.w/aRun.y;at=vec2(sin(ang),-cos(ang))*(aRun.y+lane);dir=vec2(cos(ang),sin(ang))*sign(aRun.w);}else{float len=aEnd.x-84.,s=84.+mod(aRun.z+uTime*aRun.w,len);vec2 d=vec2(sin(aRun.y),-cos(aRun.y));at=d*s+vec2(-d.y,d.x)*lane;dir=d*sign(aRun.w);size=smoothstep(84.,90.,s)*smoothstep(aEnd.x,aEnd.x-8.,s);}
  bool br=aRun.x>.5&&abs(aRun.y-1.5708)<.01;size*=smoothstep(63.,68.,length(at-vec2(0.,-118.)))*smoothstep(-6.,-14.,at.y-coast(at.x))*(br?1.:smoothstep(22.,30.,abs(at.x-river(at.y))));float up=br?6.2*smoothstep(62.,34.,abs(at.x-236.)):0.;
  vec3 w=vec3(at.x+dir.x*position.z*2.2,.6+up,at.y+dir.y*position.z*2.2);vec4 m=viewMatrix*vec4(w,1.);vec3 e=normalize(cameraPosition-w);float f=max(dot(vec3(dir.x,0.,dir.y)*position.z,e),0.);c=(position.z>0.?vec3(1.,.86,.62)*1.5:vec3(1.,.13,.06))*size*uLamps*(.35+.65*f)*smoothstep(26.,60.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*1.15/-m.z,1.6,9.)*step(.01,size);}`,fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*smoothstep(1.,.0,d)*1.7,1.);}"}),y=new Hn(d,x);y.frustumCulled=!1,y.renderOrder=30,y.layers.enable(we),s.scene.add(y),s.sized.push(x)}function Yp(s,t){We(61);let e=s.solid,n=[];for(let o=-300;o<=212;o+=8)n.push([o,Ss(o)-2.4]);for(let o=1;o<n.length;o++){let[c,a]=n[o-1],[l,u]=n[o],h=dt(l-c,u-a),d=de(-(u-a),l-c),f=(c+l)/2,m=(a+u)/2;e.as(qe,2,0,0,()=>e.box(f,-.6,m,h+.2,1.5,1.4,6974068,d)),e.box(f,.9,m,h+.2,.14,1.7,9078930,d),o%2===0&&(e.metal(()=>e.cyl(f,0,m-3.6,.12,.07,4.6,1712176,6)),e.lit(8,()=>e.at(new Kt(.24,8,6),f,4.7,m-3.6,16765073)),s.halos.push([f,4.7,m-3.6,2.6,16758630]))}let i=(o,c,a,l=16764810,u=2.4,h=9)=>{e.lit(h,()=>e.box(o,c,a,.26,.26,.26,l)),s.halos.push([o,c,a,u,l])};for(let[o,c]of[[-176,52],[-128,38],[-86,60],[70,44],[118,58]]){let a=Ss(o)-3;e.as(qe,3,0,0,()=>e.box(o,.62,a+c/2,6.4,.3,c,7164224));for(let l=0;l<c;l+=5)for(let u of[-2.9,2.9])e.cyl(o+u,-1,a+l,.24,.2,2.4,3943978,6);for(let l=6;l<c;l+=11)for(let u of[-2.8,2.8])e.bar([o+u,.9,a+l],[o+u,3.5,a+l],.05,1712176,4),i(o+u,3.5,a+l,16766362,1.7,7);for(let l=0;l<3;l++){let u=l%2?1:-1,h=a+12+l*13;h<a+c&&kp(e,i,o+u*6.6,h,z(-.06,.06),Jt([15262938,3103370,11024944,3832426]))}e.box(o,.9,a+c-4,4.4,3,5,8010292),e.box(o,3.9,a+c-4,5,.3,5.8,3814468),e.lit(1.7,()=>{for(let l of[-1.2,1.2])e.box(o+l,1.8,a+c-1.46,1,1,.06,16766106)})}let r=(o,c,a,l,u,h)=>{let d=U(a),f=B(a),m=(p,x)=>[o+p*f+x*d,c-p*d+x*f],g=l*.15;e.box(o,-1.2,c,l*.86,5.4,g,u,a,1.04);for(let p of[-1,1]){let[x,y]=m(p*l*.47,0);e.box(x,-1.2,y,l*.1,5.6,g*.52,u,a)}e.box(o,1.2,c,l*.95,.35,g*1.02,15789282,a);for(let p=0;p<h;p++){let[x,y]=m(-l*.05,0),w=l*(.7-p*.12);e.box(x,4.2+p*2.6,y,w,2.5,g*(.82-p*.1),15921128,a),e.lit(2,()=>e.box(x,5.1+p*2.6,y,w*.96,.9,g*(.83-p*.1),16767392,a))}for(let p=0;p<(h>2?3:1);p++){let[x,y]=m(-l*.2+p*l*.13,0);e.cyl(x,4+h*2.6,y,1.3,1.5,4.6,12728878,12),e.cyl(x,7.4+h*2.6,y,1.56,1.56,1.2,2106414,12)}for(let p=0;p<=8;p++){let[x,y]=m(-l*.46+l*.92*p/8,0);i(x,5.2+h*2.6+U(p/8*K)*5,y,16769712,2,6)}if(h<3)for(let p=0;p<5;p++)for(let x=0;x<3;x++){let[y,w]=m(l*(.08+p*.075),(x-1)*g*.28);e.box(y,1.6,w,l*.07,2.4*xe(z(1,4)),g*.27,Jt([11024944,3103370,14196784,3832410,9079956]),a)}};r(-34,268,.16,92,1911624,4),r(-238,322,-.5,74,6957606,2),r(196,352,2.7,70,2771516,2);for(let o=0;o<9;o++){let c=z(-260,200),a=Ss(c)+z(34,190);kp(e,i,c,a,z(tt),Jt([15262938,3103370,11024944]))}{let c=Ss(-214)+62;for(let a=0;a<9;a++){let l=a/9*tt;e.at(new pn(z(3,5),0),-214+U(l)*5,-.8,c+B(l)*5,4868692,z(3),z(3))}for(let a=0;a<5;a++)e.cyl(-214,1+a*4,c,2.5-a*.24,2.26-a*.24,4,a%2?12858410:15920352,16);e.cyl(-214,21,c,2,2,.4,2764864,16),e.lit(14,()=>e.cyl(-214,21.4,c,.9,.9,1.7,16773320,12)),e.cyl(-214,23.1,c,1.5,.1,1.4,12858410,14),s.halos.push([-214,22.3,c,16,16770736]),s.beacon=[-214,22.3,c]}{e.metal(()=>{e.box(474/2,6.4-.6,0,126,.7,11.4,4872832);for(let u of[-5.5,5.5])e.box(474/2,6.4+.1,u,126,.7,.14,6979502);for(let u of[216,258]){for(let h of[-5.6,5.6])e.box(u,-3,h,2,38,1.6,6979502,0,.72);for(let h of[13,22,33.6])e.box(u,h,0,1.5,1.3,11.4,6979502)}for(let u of[-5.6,5.6]){let h=[];for(let d=0;d<=44;d++){let f=180+d*114/44,m=f<216?(f-180)/36:f<258?(f-216)/42:(f-258)/36,g=f<216?lt(6.4,34.4,m**1.7):f<258?34.4-100*m*(1-m):lt(34.4,6.4,1-(1-m)**1.7);h.push([f,g,u]),d%2&&g>6.4+1.4&&e.bar([f,6.4,u],[f,g,u],.05,10465494,3),d%2===0&&(e.lit(6,()=>e.box(f,g+.1,u,.3,.3,.3,13625087)),s.halos.push([f,g+.2,u,1.9,11129087]))}e.tube(h,.24,10465494,6)}},.4);for(let u of[216,258])ki(e,u,35,-5.6,5),ki(e,u,35,5.6,5)}}function kp(s,t,e,n,i,r){let o=U(i),c=B(i),a=(h,d)=>[e+h*c+d*o,n-h*o+d*c];s.box(e,-.5,n,6.4,1.5,2.3,r,i,1.08),s.box(...(h=>[h[0],1,h[1]])(a(-.6,0)),2.4,1.5,1.7,15921128,i),s.lit(2.2,()=>s.box(...(h=>[h[0],1.5,h[1]])(a(-.6,0)),2.44,.5,1.74,16767392,i));let[l,u]=a(.9,0);s.bar([l,1,u],[l,6,u],.06,3814468,4),t(l,6,u,16769712,1.6,7)}function Zp(s,t,e){We(151);let n=e?120:220,i=e?9:15,r=[],o=[],c=[],a=w=>{let S=U(w*127.1)*43758.5453;return S-xe(S)},l=(w,S)=>{let _=xe(w),b=xe(S),v=w-_,M=S-b,A=v*v*(3-2*v),T=M*M*(3-2*M),E=(R,C)=>a(R*1.3+C*57.7);return lt(lt(E(_,b),E(_+1,b),A),lt(E(_,b+1),E(_+1,b+1),A),T)},u=(w,S)=>{let _=0,b=.5;for(let v=0;v<5;v++)_+=b*l(w,S),w=w*2.03+5.1,S=S*2.03+1.7,b*=.5;return _},h=(w,S)=>{let _=0,b=.55;for(let v=0;v<5;v++)_+=b*(1-Rt(l(w,S)*2-1)),w=w*2.07+3.3,S=S*2.07+8.1,b*=.48;return _},d=[Be(-.6,985),Be(-.37,1035)],f=(w,S)=>{let _=de(w,-S),b=dt(w,S),v=Ce(.35,.8,1-Rt(Le(_+.15))/2.35),A=Ce(640,900,b)*(1-Ce(1300,1480,b)*.4)*v*(h(w*.0042+7,S*.0042)**2*250+u(w*.013,S*.013)*36-34);for(let[E,[R,C]]of d.entries()){let I=dt((w-R)*(E?1:.92),S-C)/(E?250:290);I<1.2&&(A=ft(A*Ce(.45,1.15,I),ft(0,1-I)**1.55*(E?300:385)*(.72+.42*h(w*.011+E*9,S*.011))+u(w*.024,S*.024)*40*(1-I*.6)-6))}let T=Ce(560,700,-w+S*.1);if(T>0){let E=u(w*.0058+20,S*.0058+3);A=ft(A,T*(Ce(.52,.56,E)*74+Ce(.6,.63,E)*46+u(w*.03,S*.03)*9-6))}return A};for(let w=0;w<=i;w++){let S=lt(600,1500,(w/i)**1.12);for(let _=0;_<=n;_++){let b=_/n*tt,v=U(b)*S,M=-B(b)*S,A=f(v,M);M>Ss(v)-40&&(A=-6),r.push(v,A,M);let T=lt(.32,.5,u(v*.02,M*.02)),E=Ce(540,660,-v+M*.1);o.push(E*.62+(1-E)*T*.62,E*.33+(1-E)*T*.68,E*.2+(1-E)*T*.8,E)}}for(let w=0;w<i;w++)for(let S=0;S<n;S++){let _=w*(n+1)+S,b=_+n+1;c.push(_,_+1,b+1,_,b+1,b)}let m=new fe;m.setAttribute("position",new Zt(r,3)),m.setAttribute("aRock",new Zt(o,4)),m.setIndex(c),m.computeVertexNormals();let g=new ce({uniforms:{...t.u},vertexShader:"attribute vec4 aRock;varying vec3 vW,vN;varying vec4 vR;void main(){vW=position;vN=normal;vR=aRock;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vW,vN;varying vec4 vR;${wi}${Qe}void main(){vec3 n=normalize(vN);if(vW.y<-1.)discard;float k=fbm(vW.xz*.03),bed=.82+.3*sin(vW.y*.42+k*5.)*vR.a;n=normalize(n+vec3(ns(vW.xz*.09)-.5,0.,ns(vW.xz*.09+7.)-.5)*.7);vec3 c=vR.rgb*(.62+.7*k)*bed;float green=(1.-vR.a)*smoothstep(95.,18.,vW.y+k*46.)*smoothstep(.45,.8,n.y);c=mix(c,vec3(.05,.10,.055)*(.6+k),green);float snow=(1.-vR.a)*smoothstep(118.,190.,vW.y+k*70.)*smoothstep(.42,.72,n.y);c=mix(c,vec3(.8,.86,.95),max(snow,uSnow*smoothstep(.35,.7,n.y)*.9));vec3 l=mix(uSkyLow,uSkyUp,n.y*.5+.5)+uSunCol*max(dot(n,uSunDir),0.);gl_FragColor=vec4(c*l,1.);${An}}`}),p=new jt(m,g);p.frustumCulled=!1,p.layers.enable(we),p.renderOrder=12,s.scene.add(p);let x=s.solid,y=(w,S,_,b,v,M=8)=>{x.lit(M,()=>x.box(w,S,_,v*.16,v*.16,v*.16,b)),s.halos.push([w,S,_,v,b])};{let[w,S]=Be(-.48,806),_=f(w,S),b=.48,v=U(b),M=B(b),A=(R,C)=>[w+R*M+C*v,S-R*v+C*M];x.as(qe,2,0,0,()=>{x.box(w,_-24,S,92,26,44,7040900,b),x.box(w,_+2,S,78,3,34,9146534,b)});for(let[R,C,I,D]of[[-25,0,11,9],[2,-3,15,13],[28,2,8,7]]){let[F,O]=A(R,C);x.as(qe,2,0,0,()=>x.cyl(F,_+5,O,I,I,D,14672878,28)),x.metal(()=>x.at(new Kt(I*1.04,28,12,0,tt,0,K/2),F,_+5+D,O,16054012),.35),x.lit(6,()=>{for(let Y=0;Y<9;Y++){let nt=.18+Y*.13,ut=I*1.055;x.box(F+U(b)*B(nt)*ut,_+5+D+U(nt)*ut,O+B(b)*B(nt)*ut,I*.2,I*.13,.6,10478847,b)}}),x.lit(3,()=>{for(let Y=-2;Y<3;Y++){let nt=b+Y*.36;x.box(F+U(nt)*I,_+6.5,O+B(nt)*I,1.5,3.2,.5,16764810,nt)}});let[X,q]=A(R,C+I+4);s.halos.push([X,_+5+D*1.3,q,I*2.1,9427199],[X,_+8,q,I*1.2,16760944])}let[T,E]=A(45,6);x.metal(()=>{x.cyl(T,_+4,E,1.6,1,9,12831448,10),x.at(new Kt(9,26,8,0,tt,0,.95),T,_+20,E,15659512,K-.7,b)},.4);for(let R=0;R<20;R++){let C=R/20,[I,D]=Be(-.44-.045*U(C*9),lt(640,800,C));y(I,f(I,D)+2.4,D,16765072,6,7)}}{x.as(Mi,0,0,0,()=>{for(let[_,b,v,M]of[[0,10,72,9],[-70,-6,38,6],[74,0,44,7],[8,18,46,17],[18,24,24,25]])x.cyl(120+_,-3,1020+b,v,v*.86,M+3,4022085,22)});for(let _=0;_<26;_++){let b=-96+_*7.8+z(-2,2),v=z(4.5,7.5),M=z(5,9),A=6+z(2);for(let T of[-1,1])x.box(120+b+T*v*.36,-2,960+z(2),.7,A+2,.7,4864564);x.as(qe,1,0,0,()=>x.box(120+b,A,962,v,M,6,Jt([11818300,14196810,5212832,11033208,14272160]))),x.box(120+b,A+M,962,v*1.2,M*.42,7.4,3814472,0,.12),x.lit(4,()=>x.box(120+b,A+M*.32,1020-61.2,v*.4,M*.36,.3,16764810)),_%3===0&&s.halos.push([120+b,A+M*.5,957,9,16760944])}x.as(qe,2,0,0,()=>{x.cyl(220,2,1012,6.4,4,52,15921128,20);for(let _=0;_<3;_++)x.cyl(220,9+_*16,1012,6.3-_*.72,5.9-_*.72,7,13780282,20)}),x.cyl(220,54,1012,6,6,1.2,3093576,20),x.lit(16,()=>x.cyl(220,55.2,1012,3.2,3.2,5.4,16773836,16)),x.cyl(220,60.6,1012,4.8,.3,5,13780282,16),s.halos.push([220,58,1008,34,16770736]);for(let _=0;_<3;_++)for(let b=0;b<=16;b++){let v=b/16,M=lt(-84,84,v);y(120+M,22+_*6-10*U(v*3%1*K),954+_*9,[16756816,16743002,16767370][(b+_)%3],5,8)}}{x.box(388,.05,-96,118,.08,20,3422276,.12);for(let _=0;_<=22;_++)for(let b of[-1,1]){let v=(_/22-.5)*116,M=388+v*B(.12)+b*11*U(.12),A=-96-v*U(.12)+b*11*B(.12);y(M,.5,A,_<3?7012234:_>19?16734794:12574975,2.6,8)}for(let _=0;_<3;_++)x.cyl(352+_*26,0,-62,9,9,.3,3752271,18),x.at(new sn(9,9,19,18,1,!1,0,K),352+_*26,0,-58,9082024,0,0,K/2),x.lit(1.4,()=>x.box(352+_*26,0,-96+28.4,13,6.4,.3,16767392));x.cyl(438,0,-66,2.6,1.9,24,13226204,12),x.cyl(438,24,-66,3,4.4,3.2,4871790,12),x.lit(2.4,()=>x.cyl(438,24.6,-66,3.9,4.3,1.7,10479359,12)),ki(x,438,27.2,-66,8),s.moored=[[354,26,-118,.4],[404,30,-130,1.2]];for(let[_,b,v]of s.moored)x.metal(()=>{x.cyl(_+13,0,v,1.4,.3,b,6977168,8)},.4)}}function $p(s,t){let e=new Ne;e.soft=!1;let n=new Kt(1,28,18);e.metal(()=>{e.at(n,0,0,0,14673392,0,0,0,13,3.5,3.5);for(let l=0;l<8;l++){let u=l/8*tt,h=[];for(let d=-8;d<=8;d++){let f=d/8*.985,m=3.53*wn(ft(0,1-f*f));h.push([f*13,U(u)*m,B(u)*m])}e.tube(h,.045,9411506,4)}},.35),e.at(new Kt(1,28,10),0,0,0,2379944,0,0,0,13.08,.78,3.56),e.metal(()=>{e.box(.6,-5.1,0,7.6,1.7,1.9,3885160,0,.94);for(let l of[-2,2.8])for(let u of[-.7,.7])e.bar([l,-3.4,u],[l,-3.05,u*1.2],.07,3885160,4);for(let l of[-1,1])e.bar([-1,-3.4,l],[-2,-2.9,l*3.5],.09,3885160,4),e.at(new Li(.42,1.2,4,10),-2,-2.9,l*3.6,2765904,0,0,K/2)},.5);for(let[l,u,h]of[[3.8,.18,4.4],[.18,3.8,0]])for(let d of[-1,1])e.box(-11.2,l>1?d>0?.9:-.9-l:-.09,l>1?0:d*(.9+u/2),3.2,l,u,2379944,0,.86);e.lit(3,()=>{for(let l=-3;l<=3;l++)e.box(.6+l,-4.5,0,.62,.6,1.96,16769188)},0),e.lit(12,()=>e.box(4.6,-4.7,0,.1,.4,.7,16774360),1),e.lit(10,()=>e.box(-13.1,0,0,.3,.3,.3,16726832),2),e.lit(8,()=>e.box(0,-5.2,0,.3,.2,.3,16777215),2),e.lit(1.1,()=>{for(let l of[-1,1])e.box(1.6,-.35,l*3.52,9,.7,.05,16770744)},1);let i=2+(s.moored?.length||0),r=new Mn(e.geo(),s.small,i);r.frustumCulled=!1,r.layers.enable(we),s.scene.add(r);let o=new Ge,c=[{},{}],a=(l,u,h,d,f,m=0)=>{o.position.set(u,h,d),o.rotation.set(m,f,0,"YXZ"),o.updateMatrix(),r.setMatrixAt(l,o.matrix)};return s.moored?.forEach(([l,u,h,d],f)=>a(2+f,l,u,h,d)),{state:c,step(l){for(let u=0;u<2;u++){let h=l*(u?-.0105:.0135)+(u?2.6:-.62),d=u?262:168,f=(u?112:74)+U(l*.2+u)*1.8,m=U(h)*d,g=-B(h)*d;Object.assign(c[u],{x:m,y:f,z:g,a:h,ry:-h+(u?K:0)}),a(u,m,f,g,-h+(u?K:0),(u?-1:1)*.03)}r.instanceMatrix.needsUpdate=!0}}}var Zs={school:{name:"Around school",end:"The Morning Gate",says:"Walk under it and the bell rings. The Year Tree is right behind it."},court:{name:"The court",end:"The Skycourt",says:"Two sports, one school. The lift goes up to the gym.",go:"arena"},food:{name:"What we ate",end:"The Bench",says:"Ask for my usual. It\u2019s a lot.",go:"bench"},fits:{name:"Fits",end:"Lot Eleven Auctions",says:"One item tonight. It\u2019s already mine.",go:"auction"},city:{name:"Out in the city",end:"Cinema and Records",says:"What I\u2019d put on if you asked me.",go:"cinema"},sacramento:{name:"Sacramento",end:"The station",says:"A bus window, the Capitol and a walk by the river."},lab:{name:"Lab and class",end:"The lab",says:"Where I spend my summer. Two of those windows are real slides from the microscope.",go:"research"},quiet:{name:"Quiet places",end:"The garden",says:"Sit for a second. Nobody\u2019s in a hurry.",go:"faith"}},Pu=["","","","","","","Sixth","Seventh","Eighth","Ninth","Tenth","Eleventh","Twelfth"];var ta=window.PRINCE?.photos?.length?window.PRINCE:null,X_=[{i:"team",d:"2026-01-27T08:39",g:10,w:1279,h:853,m:"team",t:"CAMS basketball",p:["court"],a:"Four CAMS basketball teammates in white standing on the court",f:1,b:1,r:1},{i:"portrait",d:"2026-03-24T19:00",g:10,w:519,h:691,m:"portrait",t:"At the science fair",p:["lab","fits"],a:"Prince in a dark suit on a red carpet at the science fair",r:1},{i:"bench",d:"2026-08-21T15:27",g:11,w:900,h:1200,m:"bench",t:"The bench",p:["school","food"],a:"Lying across a brown picnic table beside an open laptop",b:1,r:1},{i:"fit",d:"2026-10-23T12:02",g:11,w:633,h:843,m:"fit",t:"A school fit",p:["fits"],a:"Prince outdoors in a cap, washed gray overshirt and white jeans",b:1,r:1}],Pn=(ta?.photos||X_).map(s=>({o:"#2a3352",...s})),Kp=ta?.from||"private";var $s=s=>ta?`${Kp}/t/${s.i}.webp`:`images/${s.i}.webp`;var jp=s=>`${Kp}/atlas-${s}.webp`;var dM=!!ta&&!ta.from,Y_=new Map(Pn.map(s=>[s.i,s]));var Du=(s,t)=>{let e=new Map;for(let n of s){let i=t(n);e.has(i)||e.set(i,[]),e.get(i).push(n)}return e},Nu=Du(Pn,s=>s.m);var Qp=s=>s.p[0]||"school",Z_=s=>Pn.filter(t=>t.p.includes(s)),$_=(s,t)=>s<6?"The summer before sixth grade":(t.every(e=>e.s)?"The summer after "+Pu[s].toLowerCase():Pu[s])+" grade",ri=[...Du(Pn,s=>s.g)].sort((s,t)=>s[0]-t[0]).map(([s,t])=>({g:s,key:"y"+s,name:$_(s,t),span:t.every(e=>e.s)?`Summer ${s+2016}`:`${s+2015} to ${s+2016}`,photos:t})),t0=Object.entries(Zs).map(([s,t])=>({key:s,...t,photos:Z_(s)})).filter(s=>s.photos.length),J_="Prince",e0=[...Du(Pn.flatMap(s=>(s.n||[]).filter(t=>t!==J_).map(t=>({n:t,p:s}))),s=>s.n)].map(([s,t])=>({key:"n-"+s.toLowerCase().replace(/[^a-z0-9]+/g,"-"),name:s,photos:t.map(e=>e.p)})).sort((s,t)=>t.photos.length-s.photos.length),Lu=e0.filter(s=>s.photos.length===1),pM=[...e0.filter(s=>s.photos.length>1),...Lu.length?[{key:"n-everybody-else",name:"Everybody else",who:Lu.map(s=>s.name),photos:Pn.filter(s=>Lu.some(t=>t.photos[0]===s))}]:[]];var mM=Pn.filter(s=>s.r);var K_="prince.seen",Uu=new Set((()=>{try{return JSON.parse(localStorage.getItem(K_))||[]}catch{return[]}})().filter(s=>Y_.has(s))),Jp=new Set,gM=Uu.size>0,ea=s=>Uu.has(s.i),n0=(s=Pn)=>s.reduce((t,e)=>t+Uu.has(e.i),0),i0=s=>(Jp.add(s),()=>Jp.delete(s));var oi=1.95,Or=8.8,j_=[42.5,39.5,44,38,41,40.5,43,38.5];function s0(){let s={};for(let t of["school","lab","city","sacramento","court","fits","food","quiet"]){let e=Pn.filter(o=>Qp(o)===t),n=e.length>40?2:1,i=ft(9,Math.ceil(e.length/(2*n)),Math.ceil((j_[Object.keys(s).length]-Or)/oi)),r=Or+i*oi;s[t]={key:t,list:e,tiers:n,cols:i,end:r,hangs:[]}}return s}var r0={school:10,lab:5.5,city:5.5,sacramento:6,court:6,fits:6.5,food:6,quiet:5},Cc=(s,t)=>{let e=(t-Or+oi/2)/(oi*4)%1,n=e<0?e+1:e;return s-.62*n*(1-n)};function o0(s,t,e){let n=[];for(let i of Object.values(s)){let r=i.key,o=i.tiers===2?[2.86,4.42]:[3.06],c=ve(r);o.forEach((u,h)=>{for(let d of[-1,1]){let f=[],m=Or-oi/2;for(let g=m;g<=i.end-oi/2+.01;g+=oi/3){let[p,x,y]=yt(r,g,d*1.78,Cc(u,g));f.push([p,x,y])}t.tube([yt(r,3.3,d*.5,4.25),yt(r,(3.3+m)/2,d*1.2,Q_(4.25,Cc(u,m))-.22),f[0]],.012,659229,3),t.tube(f,.012,659229,3);for(let g=m+oi;g<i.end-oi/2;g+=oi){let[p,x,y]=yt(r,g,d*1.78,Cc(u,g));e.push({x:p,y:x+.1,z:y,k:r,i:null})}}});let a=o.at(-1)+.06;for(let u=Or-oi/2;u<i.end+.1;u+=oi*4)for(let h of[-1,1]){let[d,f]=yt(r,u,h*1.78);t.metal(()=>{t.cyl(d,0,f,.036,.024,a,1843760,7),t.cyl(d,0,f,.13,.1,.1,1843760,10),t.cyl(d,.1,f,.06,.036,.18,9071164,8)},.4),t.cyl(d,a,f,.075,.02,.12,12159048,6)}i.list.forEach((u,h)=>{let d=i.tiers===2?(h>>1)%2:0,f=i.tiers===2?h>>2:h>>1,m=h%2?1:-1,g=Or+f*oi,p=Cc(o[d],g),[x,y]=yt(r,g,m*1.78),w=kt(u.w/u.h,.52,1.72),S=u.b?1.07:1,_=(i.tiers===2?1.34:1.62)*S,b=_*w;b>1.7&&(b=1.7,_=b/w);let v=-c+(m>0?-1:1)*(K/2-.62),M={p:u,key:r,x,y:p,z:y,yaw:v,w:b,h:_,s:g,e:m,tier:d,i:h};i.hangs.push(M),n.push(M),t.box(x,p-.07,y,.045,.13,.05,12156991,v)});let l=e.filter(u=>u.k===r);for(let u of i.hangs){let h=null,d=9;for(let f of l){if(f.i)continue;let m=dt(f.x-u.x,f.y-u.y,f.z-u.z);m<d&&(d=m,h=f)}h&&d<1.6&&(h.i=u.p.i)}}return n}var Q_=(s,t)=>(s+t)/2,ty=`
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
 vec4 q4=modelMatrix*w;vW=q4.xyz;gl_Position=projectionMatrix*viewMatrix*q4;}`,ey=`varying vec2 vUv;varying vec4 vRect;varying vec4 vInfo;varying vec3 vW;uniform sampler2D map;uniform float uHot;${Qe}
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
 ${An}
 }`,ny=()=>{let s=new In(1,1,5,5);return s.translate(0,-.5,0),s},Rc=class{constructor(t,e,n,{disk:i,sway:r}){this.items=n,this.scene=t,this.shared=e,this.meshes=[],this.hi=[],this.disk=i,this.uSway={value:r?1:0},this.geo=ny(),this.ready=this.load(n)}material(t){return new ce({side:ze,vertexShader:ty,fragmentShader:ey,uniforms:{...this.shared,uSway:this.uSway,uHot:{value:0},map:{value:t}}})}async load(t){let e=new Map;for(let n of t)if(n.p.u){let i=n.p.u[0];e.has(i)||e.set(i,[]),e.get(i).push(n)}await Promise.all([...e].map(async([n,i])=>{let r=await es(jp(n),this.disk&&window.PRINTS?.[n]),o=r.image.width,c=this.geo.clone(),a=new Float32Array(i.length*4),l=new Float32Array(i.length*4),u=new Mn(c,this.material(r),i.length),h=new Ge;i.forEach((d,f)=>{let[,m,g,p,x]=d.p.u;a.set([(m+1)/o,1-(g+x-1)/o,(m+p-1)/o,1-(g+1)/o],f*4),l.set([d.w,d.h,(d.x*7.3+d.z*3.1)%1,d.round?1:0],f*4),h.position.set(d.x,d.y,d.z),h.rotation.set(0,d.yaw,0,"YXZ"),h.updateMatrix(),u.setMatrixAt(f,h.matrix),d.mesh=u,d.at=f}),c.setAttribute("aRect",new Ze(a,4)),c.setAttribute("aInfo",new Ze(l,4)),u.frustumCulled=!1,u.layers.enable(we),this.scene.add(u),this.meshes.push(u)})),await Promise.all(t.filter(n=>!n.p.u).map(async n=>{if(this.disk)return;let i=this.single(await es($s(n.p)),n);this.scene.add(i),this.meshes.push(i)}))}single(t,e){let n=this.material(t);n.uniforms.aRect={value:new ye(0,0,1,1)},n.uniforms.aInfo={value:new ye(e.w,e.h,(e.x*7.3+e.z*3.1)%1,e.round?1:0)};let i=new jt(this.geo,n);return i.position.set(e.x,e.y,e.z),i.rotation.set(0,e.yaw,0),i.frustumCulled=!1,i}hide(t,e){if(!t.mesh)return;let n=t.mesh.geometry.attributes.aInfo;n.setX(t.at,e?0:t.w),n.setY(t.at,e?1e-4:t.h),n.needsUpdate=!0}sharpen(t,e,n){if(this.disk||!n)return;let i=[];for(let c of this.items){if(!c.p.u)continue;let a=c.x-t.x,l=c.y-t.y,u=c.z-t.z,h=dt(a,l,u);h<8.5&&a*e.x+l*e.y+u*e.z>-1&&i.push([h,c])}i.sort((c,a)=>c[0]-a[0]);let r=new Set(i.slice(0,n).map(c=>c[1]));this.hi=this.hi.filter(c=>r.has(c.it)?!0:(c.dead=!0,c.mesh&&(this.scene.remove(c.mesh),c.mesh.material.uniforms.map.value.dispose(),c.mesh.material.dispose(),this.hide(c.it,!1)),!1));let o=0;for(let c of r){if(this.hi.some(l=>l.it===c)||o>1)continue;o++;let a={it:c};this.hi.push(a),es($s(c.p)).then(l=>{if(a.dead)return l.dispose();a.mesh=this.single(l,c),this.scene.add(a.mesh),this.hide(c,!0)}).catch(()=>{a.dead=!0})}}hit(t){let e=null,n=60,i=t.origin,r=t.direction;for(let o of this.items){let c=U(o.yaw),a=B(o.yaw),l=r.x*c+r.z*a;if(Math.abs(l)<.02)continue;let u=((o.x-i.x)*c+(o.z-i.z)*a)/l;if(u<.2||u>n)continue;let h=i.x+r.x*u-o.x,d=i.y+r.y*u-o.y,f=i.z+r.z*u-o.z,m=h*a-f*c;Math.abs(m)<o.w/2+.04&&d<.06&&d>-o.h-.08&&(e=o,n=u)}return e&&{it:e,d:n}}},Ic=class{constructor(t,e,n){this.list=n;let i=n.length,r=new Float32Array(i*3),o=new Float32Array(i*3);n.forEach((l,u)=>{r.set([l.x,l.y,l.z],u*3),o.set([l.size||1,u*.618%1,l.on??(l.i&&ea({i:l.i})?1:0)],u*3)});let c=new fe;c.setAttribute("position",new ee(r,3)),c.setAttribute("aInfo",new ee(o,3)),this.geo=c;let a=new ce({transparent:!0,depthWrite:!1,blending:vn,uniforms:{...e.u,uPx:{value:900}},vertexShader:"attribute vec3 aInfo;uniform float uPx,uTime,uFog,uLamps;varying vec3 vI;varying float vA;void main(){vI=aInfo;vec4 w=modelMatrix*vec4(position,1.);vec4 m=viewMatrix*w;float d=-m.z;gl_Position=projectionMatrix*m;float px=uPx*.8*aInfo.x*(1.+aInfo.z*.35)/d;gl_PointSize=clamp(px,2.2,uPx*.12);vA=min(1.,px/2.2)*exp(-uFog*d*.8)*mix(.16,1.,uLamps)*(.92+.08*sin(uTime*2.+aInfo.y*40.));}",fragmentShader:`varying vec3 vI;varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float halo=pow(max(0.,1.-r),3.),core=smoothstep(.2,.1,r);
   gl_FragColor=vec4((mix(vec3(1.,.66,.34)*halo*.34,vec3(1.,.56,.16)*halo*.95,vI.z)+mix(vec3(1.,.74,.44)*2.1,vec3(1.,.8,.42)*5.5,vI.z)*core)*vA,1.);}`});this.mesh=new Hn(c,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=31,this.mesh.layers.enable(we),t.add(this.mesh),this.mat=a}light(t,e){this.list.forEach((n,i)=>{n.i&&(!t||n.i===t)&&this.geo.attributes.aInfo.setZ(i,e?1:0)}),this.geo.attributes.aInfo.needsUpdate=!0}};function a0(s,t,e){let n=e.length,i=new Float32Array(n*3),r=new Float32Array(n*4),o=new qt;e.forEach(([u,h,d,f,m],g)=>{i.set([u,h,d],g*3),o.set(m),r.set([o.r,o.g,o.b,f],g*4)});let c=new fe;c.setAttribute("position",new ee(i,3)),c.setAttribute("aC",new ee(r,4));let a=new ce({transparent:!0,depthWrite:!1,blending:vn,uniforms:{...t.u,uPx:{value:900}},vertexShader:"attribute vec4 aC;uniform float uPx,uLamps,uFog;varying vec3 c;void main(){vec4 m=viewMatrix*vec4(position,1.);float d=-m.z,px=uPx*aC.w*1.7/d;gl_Position=projectionMatrix*m;gl_PointSize=clamp(px,1.5,uPx*.55);c=aC.rgb*uLamps*min(1.,px/1.5)*smoothstep(.4,3.,d)*(.24+min(.5,uFog*70.))*exp(-uFog*d*.6);}",fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;gl_FragColor=vec4(c*pow(max(0.,1.-r),2.4),1.);}"}),l=new Hn(c,a);return l.frustumCulled=!1,l.renderOrder=32,l.layers.enable(we),s.add(l),a}var En=11,l0=10,Zn=(s,t,e)=>{let n=(f,m,g)=>{let p=U(f*127.1+m*311.7+g*74.7)*43758.5453;return p-xe(p)},i=xe(s),r=xe(t),o=xe(e),c=s-i,a=t-r,l=e-o,u=c*c*(3-2*c),h=a*a*(3-2*a),d=l*l*(3-2*l);return lt(lt(lt(n(i,r,o),n(i+1,r,o),u),lt(n(i,r+1,o),n(i+1,r+1,o),u),h),lt(lt(n(i,r,o+1),n(i+1,r,o+1),u),lt(n(i,r+1,o+1),n(i+1,r+1,o+1),u),h),d)},zr=(s,t,e)=>{let n=i=>Math.round(lt(s>>i&255,t>>i&255,kt(e)));return n(16)<<16|n(8)<<8|n(0)};function Vi(s,t,e,n,i,r,o,{detail:c=4,gloss:a=90,soak:l=70,ry:u=0}={}){let h=new pn(1,c),d=h.attributes.position,f=U(u),m=B(u),g=[],p=new Map,x=[];for(let S=0;S<d.count;S++){let _=d.getX(S),b=d.getY(S),v=d.getZ(S),M=r(_,b,v);g.push([t+(M[0]*m+M[2]*f)*i,e+M[1]*i,n+(-M[0]*f+M[2]*m)*i,_,b,v])}let y=S=>`${d.getX(S).toFixed(3)},${d.getY(S).toFixed(3)},${d.getZ(S).toFixed(3)}`,w=g.map((S,_)=>y(_));for(let S=0;S<g.length;S+=3){let[_,b,v]=[g[S],g[S+1],g[S+2]],M=[b[0]-_[0],b[1]-_[1],b[2]-_[2]],A=[v[0]-_[0],v[1]-_[1],v[2]-_[2]],T=[M[1]*A[2]-M[2]*A[1],M[2]*A[0]-M[0]*A[2],M[0]*A[1]-M[1]*A[0]];for(let E=0;E<3;E++){let R=p.get(w[S+E])||[0,0,0];R[0]+=T[0],R[1]+=T[1],R[2]+=T[2],p.set(w[S+E],R)}}s.as(En,a,l,0,()=>{let S=new Map;for(let _=0;_<g.length;_++){let b=S.get(w[_]);if(b===void 0){let v=p.get(w[_]),M=dt(...v)||1,A=g[_];b=s.vert(A[0],A[1],A[2],v[0]/M,v[1]/M,v[2]/M,0,0,o(A[3],A[4],A[5],(A[1]-e)/i)),S.set(w[_],b)}s.i.push(b)}}),h.dispose()}var Pc=(s,t,e,n,i,r,o=22,{gloss:c=90,soak:a=60}={})=>s.as(En,c,a,0,()=>{for(let l=1;l<i.length;l++){let[u,h,d]=i[l-1],[f,m,g]=i[l],p=s.n,x=m-h,y=f-u,w=dt(x,y)||1,S=-y/w,_=x/w;for(let b=0;b<=o;b++){let v=b/o*tt,M=U(v),A=B(v);s.vert(t+M*u,e+h,n+A*u,M*_,S,A*_,b/o,0,d??r),s.vert(t+M*f,e+m,n+A*f,M*_,S,A*_,b/o,1,g??d??r)}for(let b=0;b<o;b++){let v=p+b*2;s.i.push(v,v+2,v+3,v,v+3,v+1)}}});function c0(s,t,e,n,i,r=1){let o=.066*r,c=14256442,a=11031832,l=15781782;Vi(s,t,e+.012*r,n,o,(u,h,d)=>{let f=h>0?.12:.2;return[u*1,h*f*(1+.1*Zn(u*4,h*4,d*4)),d*1]},(u,h,d)=>zr(l,c,h<-.2?.9:.25+.3*Zn(u*9,h*9,d*9)),{gloss:40,ry:i}),Vi(s,t,e+.03*r,n,o,(u,h,d)=>{let f=Math.atan2(u,d),m=1.13+.1*U(f*3+t*40)+.07*U(f*7+1)+.09*Zn(u*7,h*7,d*7),g=Zn(u*13+5,h*13,d*13)-.5;return[u*m+g*.09,h*.24+g*.13+.03*U(f*4),d*m+g*.09]},(u,h,d)=>{let f=Zn(u*15,h*15,d*15);return f>.72?15770706:zr(10108176,14185510,f*1.3)},{detail:5,gloss:120,soak:60,ry:i});for(let[u,h]of[[i+.5,.052],[i+2.1,.05]])Vi(s,t+U(u)*h*r,e+.0445*r,n+B(u)*h*r,.024*r,(d,f,m)=>[d*(1+.05*U(Math.atan2(d,m)*14)),f*.14,m*(1+.05*U(Math.atan2(d,m)*14))],(d,f,m)=>dt(d,m)>.8?4876828:zr(11122762,13160312,Zn(d*8,0,m*8)),{detail:3,gloss:200});Vi(s,t,e+.05*r,n,o,(u,h,d)=>{let f=h>0;return[u*(1.05-0*h),(f?h*.62*(1-.06*Zn(u*3,1,d*3)):h*.1)+.02*u,d*1.05]},(u,h,d)=>h<-.05?l:zr(zr(15315560,c,Ce(0,.35,h)),a,Ce(.3,.95,h+.16*(Zn(u*5,h*5,d*5)-.5))*.85),{detail:5,gloss:235,soak:80,ry:i})}function Lc(s,t,e,n,i,r,o,c=1){let a=.024*c,l=new he().compose(pe(t,e,n),new Vn().setFromEuler(new Kn(i,r,o,"YXZ")),pe(1,1,1)),u=pe(),h=(m,g,p)=>(u.set(m,g,p).applyMatrix4(l),[u.x,u.y,u.z]),d=.0033*c,f=()=>Jt([15248706,14654e3,15777112,13928998]);s.as(En,130,110,0,()=>{for(let g=-2;g<=2;g++){let p=g*a*.42,x=wn(ft(0,a*a-p*p))*(1-.06*Rt(g))*1.05;s.bar(h(p,-x*1.18,d*.62),h(p,x*1.18,d*.62),d,f(),5),s.bar(h(-x,p*1.18,-d*.62),h(x,p*1.18,-d*.62),d,f(),5)}let m=[];for(let g=0;g<=18;g++){let p=g/18*tt;m.push(h(U(p)*a*1.02,B(p)*a*1.2,0))}s.tube(m,d*1.25,13599776,5)})}function h0(s){let{solid:t,bulbs:e}=s,n=2304572;We(9);let i=s.sheet("wood",ln(1024,512,(_,b,v)=>{for(let M=0;M<5;M++){let A=M*v/5,T=v/5,E=_.createLinearGradient(0,A,0,A+T);E.addColorStop(0,"#825037"),E.addColorStop(.5,["#8f5a3a","#855235","#966244","#7e4c31","#8c573a"][M]),E.addColorStop(1,"#74452e"),_.fillStyle=E,_.fillRect(0,A,b,T);for(let R=0;R<70;R++){let C=A+z(T);_.strokeStyle=Jt(["#5a3018","#7a4a2c","#c08a60","#6a3c22"]),_.globalAlpha=z(.06,.3),_.lineWidth=z(.6,2.2),_.beginPath();let I=C;_.moveTo(0,I);for(let D=0;D<=b;D+=64)I=kt(I+z(-2.4,2.4),A+2,A+T-2),_.lineTo(D,I);_.stroke()}_.globalAlpha=1;for(let R=0;R<2;R++){let C=z(b),I=A+z(16,T-16);for(let D=11;D>1;D-=2)_.strokeStyle="#4a2612",_.globalAlpha=.34,_.beginPath(),_.ellipse(C,I,D*1.9,D*.8,0,0,tt),_.stroke();_.globalAlpha=.6,_.fillStyle="#3a1c0c",_.beginPath(),_.ellipse(C,I,4,2,0,0,tt),_.fill(),_.globalAlpha=1}_.fillStyle="#1c0e08",_.fillRect(0,A+T-3,b,4),_.fillStyle="#d8a87c55",_.fillRect(0,A+1,b,2)}})),r=(_,b,v,M,A,T)=>{i.as(l0,150,0,0,()=>{let E=[_-M/2,b+A,v+T/2],R=[_+M/2,b+A,v+T/2],C=[_+M/2,b+A,v-T/2],I=[_-M/2,b+A,v-T/2],D=T/.95;i.quad(E,R,C,I,16777215,[0,0,1,D]),i.quad([E[0],b,E[2]],[R[0],b,R[2]],R,E,13153448,[0,.02,1,.1]),i.quad([C[0],b,C[2]],[I[0],b,I[2]],I,C,13153448,[0,.02,1,.1]),i.quad([R[0],b,R[2]],[C[0],b,C[2]],C,R,11048072,[0,0,.05,1]),i.quad([I[0],b,I[2]],[E[0],b,E[2]],E,I,11048072,[0,0,.05,1])})};r(0,.72,0,4.2,.052,.95),t.box(0,.67,0,4,.05,.72,3810330);for(let _ of[-1,1])r(0,.42,_*.945,4.2,.05,.36);t.metal(()=>{for(let _ of[-1,1])for(let b of[-1.55,1.55])t.bar([b,.02,_*.98],[b,.68,_*.26],.034,n,8),t.bar([b,.4,-1.02],[b,.4,1.02],.03,n,8),t.cyl(b,0,_*.99,.06,.05,.03,n,10);t.bar([-1.55,.3,0],[1.55,.3,0],.024,n,6)},.5);let o=.13,c=.13,a=.772,l=12853290;t.soft=!1;{let M=[];for(let[T,E,R]of[[.29-.05,.2-.05,0],[.29-.05,-(.2-.05),K/2],[-(.29-.05),-(.2-.05),K],[-(.29-.05),.2-.05,K*1.5]])for(let C=0;C<=5;C++){let I=R+C/5*K/2;M.push([o+T+U(I)*.05,a+.02,c+E+B(I)*.05])}t.as(En,150,20,0,()=>{let T=t.n;t.vert(o,a+.006,c,0,1,0,0,0,11016224);for(let E of M)t.vert(o+(E[0]-o)*.97,a+.006,c+(E[2]-c)*.97,0,1,0,0,0,11016224);for(let E=0;E<M.length;E++)t.i.push(T,T+1+E,T+1+(E+1)%M.length);t.tube([...M,M[0]],.0095,l,8),t.tube([...M,M[0]].map(([E,R,C])=>[o+(E-o)*.975,R-.01,c+(C-c)*.975]),.009,11016224,6)});let A=s.sheet("paper",ln(512,360,(T,E,R)=>{T.fillStyle="#fdf6e8",T.fillRect(0,0,E,R),T.fillStyle="#d9343a";for(let C=0;C<E;C+=20)for(let I of[0,R-20])for(let D=0;D<2;D++)(C/20+D)%2&&T.fillRect(C,I+D*10,20,10);T.globalAlpha=.5,T.font="700 21px Manrope, Arial",T.textAlign="center";for(let C=0;C<6;C++)for(let I=0;I<7;I++)T.save(),T.translate(40+I*74+C%2*36,56+C*50),T.rotate(-.2),(I+C)%3?(T.beginPath(),T.moveTo(0,6),T.bezierCurveTo(-13,-4,-6,-13,0,-6),T.bezierCurveTo(6,-13,13,-4,0,6),T.fill()):T.fillText("my usual",0,6),T.restore()}));A.as(l0,30,0,0,()=>{let R=(C,I)=>{let D=C/14,F=I/9;return[o-.262+D*.524,a+.009+.0022*Zn(C*1.7,I*1.3,2)+(F>.94||D<.02?.004:0),c+.172-F*.344]};for(let C=0;C<14;C++)for(let I=0;I<9;I++)A.quad(R(C,I),R(C+1,I),R(C+1,I+1),R(C,I+1),16777215,[C/14,I/9,(C+1)/14,(I+1)/9])})}let u=a+.0115;c0(t,o-.168,u,c+.082,.4),c0(t,o-.157,u,c-.082,2.2),t.as(En,120,30,0,()=>{for(let _=0;_<14;_++){let b=.6+_/14*3.6,v=.6+(_+1)/14*3.6,M=(T,E,R)=>[o-.168+U(T)*E,u+R,c+.082+B(T)*E],A=T=>.028+.02*Zn(T*2.1,3,1);t.quad(M(b,.06,0),M(v,.06,0),M(v,.094,A(_+1)),M(b,.094,A(_)),_%2?16183524:15327698),t.quad(M(v,.0605,0),M(b,.0605,0),M(b,.0935,A(_)),M(v,.0935,A(_+1)),_%2?13685980:12107465)}});{let _=o+.03,b=c-.088,v=.082,M=.062,A=.031;t.as(En,120,25,0,()=>{let T=(R,C,I)=>[_+R*M*(1+C*.26),u+C*v,b+I*A*(1+C*.42)],E=[];for(let[R,C]of[[1,1],[-1,-1]])for(let D=0;D<8;D++){let F=(D/8*2-1)*C,O=((D+1)/8*2-1)*C,X=q=>R>0?1-.24*(1-q*q):1.12;t.quad(T(F,0,R),T(O,0,R),T(O,X(O),R),T(F,X(F),R),(D%2,14165036)),t.quad(T(O,0,R*.97),T(F,0,R*.97),T(F,X(F)-.01,R*.97),T(O,X(O)-.01,R*.97),16248802)}for(let R of[1,-1]){let C=T(R,0,1),I=T(R,0,-1),D=T(R,1.12,-1),F=T(R,1,1);R>0?t.quad(C,I,D,F,12065314):t.quad(I,C,F,D,12065314)}for(let R=-1;R<=1;R++)t.quad(T(R*.42-.13,.18,1.03),T(R*.42+.13,.18,1.03),T(R*.42+.13,.5,1.03),T(R*.42-.13,.5,1.03),16774370)});for(let T=0;T<15;T++)Lc(t,_+z(-.052,.052),u+.074+z(.034),b+z(-.018,.02),z(-.5,.5),z(-.6,.6),z(-.6,.6));Lc(t,_+.085,u+.006,b+.05,K/2,.5,0),Lc(t,_+.062,u+.012,b+.064,K/2-.25,1.4,.2),Lc(t,_-.062,u+.006,b+.062,K/2,2.2,0)}{let _=o+.045,b=c+.086;Pc(t,_,u,b,[[.034,0,2106414],[.05,.034,2106414],[.0545,.045,2896192],[.0545,.048,3817556],[.05,.046,2896192]],2106414,26,{gloss:150,soak:0}),Vi(t,_,u+.041,b,.05,(v,M,A)=>[v,M*.15+.05*Zn(v*6,M*6,A*6),A],(v,M,A)=>zr(15901214,16761930,Zn(v*8,M*8,A*8)),{detail:4,gloss:210,soak:130}),t.as(En,220,120,0,()=>{for(let v=0;v<44;v++){let M=v*2.4,A=wn(v/44)*.043,T=new an(.0064,.0031,5,7,K*1.05),E=Zn(v*3.1,2,5);t.at(T,_+U(M)*A,u+.0485+z(.0035)+(1-A/.043)*.004,b+B(M)*A,E>.7?14252568:Jt([16758830,16762960,16098590]),z(3),z(6),z(3))}});for(let v=0;v<9;v++)Vi(t,_+z(-.03,.03),u+.0515,b+z(-.03,.03),.007,(M,A,T)=>[M*(1+.5*Zn(M*3,1,T*3)),A*.25,T],()=>Jt([12081684,13201180,10109968]),{detail:2,gloss:120});s.steam.push([_,u+.06,b,.09])}{let _=o+.2,b=c-.03,v=.15,M=R=>.036+.0145*R/v;Pc(t,_,u,b,[[.0355,0,13616312],[M(.05),.05,14274500],[M(.1),.1,14735051],[M(v),v,15261652],[M(v)+.003,v+.002,16777215],[M(v)+.003,v+.007,16777215],[M(v)-.002,v+.007,16052200]],14735051,30,{gloss:255,soak:90}),t.as(En,160,0,0,()=>{for(let R=0;R<120;R++){let C=z(tt),I=z(.006,v-.006),D=M(I)+2e-4,F=z(.0012,.0042);t.box(_+U(C)*D,u+I,b+B(C)*D,F*1.7,F,.0011,Jt([2759704,1839632,3811362]),C)}}),t.as(En,140,20,0,()=>{for(let C=0;C<24;C++){let I=C/24*tt,D=(C+1)/24*tt,F=(O,X)=>[_+U(O)*(M(X)+9e-4),u+X,b+B(O)*(M(X)+9e-4)];t.quad(F(I,.056),F(D,.056),F(D,.084),F(I,.084),C%2?14165036:16777215)}});let A=[];for(let R=0;R<=74;R++){let C=R/74,I=C*tt*3.4;A.push([_+U(I)*.0345*(1-C*.9),u+v+.0125+C*.052,b+B(I)*.0345*(1-C*.9)])}t.as(En,130,60,0,()=>{t.tube(A,.0152,16775922,9,.007),t.tube(A.map(([R,C,I],D)=>{let F=D/74*tt*3.4;return[R+U(F)*.007,C+.004,I+B(F)*.007]}),.0105,16777215,7,.005)}),t.as(En,140,0,0,()=>{for(let R=0;R<54;R++){let C=z(tt),I=z(),D=.045*(1-I*.78);t.box(_+U(C)*D,u+v+.022+I*.047,b+B(C)*D,z(.002,.006),.003,z(.002,.005),Jt([2364946,3416604]),z(3))}}),Vi(t,_-.03,u+v+.052,b+.006,.021,(R,C,I)=>[R*.18,C,I],(R,C,I)=>dt(C,I)>.86?1839632:2759704,{detail:3,gloss:90}),Vi(t,_-.0255,u+v+.052,b+.006,.0195,(R,C,I)=>[R*.12,C,I],()=>16644336,{detail:3,gloss:60}),Vi(t,_-.021,u+v+.052,b+.006,.021,(R,C,I)=>[R*.18,C,I],(R,C,I)=>dt(C,I)>.86?1839632:2759704,{detail:3,gloss:90}),Vi(t,_+.003,u+v+.077,b,.0115,(R,C,I)=>[R,C*.94-.16*ft(0,.55-dt(R,I))*(C>0?1:0),I],()=>12849180,{detail:3,gloss:255,soak:150}),t.tube([[_+.003,u+v+.085,b],[_+.006,u+v+.1,b+.002],[_+.013,u+v+.112,b+.006]],.0011,4876828,4);let T=[_+.012,u+v-.01,b-.016],E=[_+.05,u+v+.135,b-.034];t.as(En,170,20,0,()=>{for(let R=0;R<14;R++)t.bar([lt(T[0],E[0],R/14),lt(T[1],E[1],R/14),lt(T[2],E[2],R/14)],[lt(T[0],E[0],(R+1)/14),lt(T[1],E[1],(R+1)/14),lt(T[2],E[2],(R+1)/14)],.0048,R%2?16777215:14165036,8)})}for(let[_,b,v,M]of[[.115,.125,15241258,.3],[.158,.105,8006282,-.2],[-.04,.13,13150328,.1]])Pc(t,o+_,u,c+b,[[.0145,0,16052196],[.0185,.014,16052196],[.021,.0155,16777215],[.021,.0175,v],[1e-4,.0178,v]],v,18,{gloss:220,soak:40});t.as(En,10,20,0,()=>{for(let _=0;_<4;_++)t.box(o-.045,u+_*.0014,c+.02,.07,.0013,.07,_%2?16051420:16644334,.12+_*.05)});for(let[_,b,v]of[[-1.02,-.17,.3],[1.27,-.06,2]])Pc(t,_,a,b,[[.031,0,15725796],[.034,.03,13951664],[.0365,.07,11126890],[.0385,.1,9089610],[.0395,.118,8826440],[.0415,.12,16777215],[.0415,.126,16777215],[.03,.142,16054516],[.008,.146,16054516]],11126890,24,{gloss:255,soak:160}),t.as(En,120,20,0,()=>t.bar([_,a+.03,b],[_+.02*B(v),a+.2,b+.02*U(v)],.0045,3041850,7));t.as(En,40,0,0,()=>{t.at(new Li(.165,.2,8,18),1.02,.72,-.93,3105737,0,.3,0,1,1,.72),t.at(new Li(.12,.08,7,14),1.02+.012,.62,-.93+.12,2643120,0,.3,0,1.05,1,.6),t.at(new an(.045,.01,6,14),1.02,.995,-.93,1718909,0,.3);for(let M of[-1,1])t.tube([[1.02+M*.08,.95,-.93-.1],[1.02+M*.13,.8,-.93-.17],[1.02+M*.11,.56,-.93-.12]],.018,1718909,6)}),t.metal(()=>{let M=[];for(let A=0;A<=16;A++){let T=(A/16-.5)*K*1.05;M.push([1.02+U(T)*.158*B(.3)+.04,.78+B(T)*.17,-.93-U(T)*.158*U(.3)+.115*B(T*.6)])}t.tube(M,.004,13226722,4),t.bar([1.02+.05,.66,-.93+.21],[1.02+.05,.615,-.93+.216],.004,14197324,4)},.7),t.lit(.8,()=>t.at(new pn(.018,0),1.02+.05,.6,-.93+.218,16756800),0),t.as(En,255,0,0,()=>t.box(.56,a,.27,.078,.009,.158,1053469,-.35)),t.lit(1.15,()=>t.box(.56,a+.009,.27,.071,8e-4,.15,2058821,-.35),0),t.lit(2.2,()=>{for(let _=0;_<7;_++)t.box(.539+_*.0078,a+.0099,.279-_*.0028,.0042,6e-4,.018+.022*Rt(U(_*1.7)),13172700,-.35);t.box(.566,a+.0099,.229,.03,6e-4,.03,5963680,-.35)},0),t.as(Au,250,0,0,()=>{for(let _=0;_<6;_++)t.box(.4-.0072*(2.5-_)*B(.5)*2,a+5e-4,.31+.0072*(2.5-_)*U(.5)*2,.0146,.0016,.054,[16751312,16765066,13172634,9109472,10139903,14195455][_],.5)}),t.box(.4,a+.0022,.31,.03,6e-4,.03,13115434,.5+K/4),t.box(.4,a+.0026,.31,.016,6e-4,.016,16183551,.5+K/4);let h=-.46,d=.12,f=.36;t.metal(()=>{t.box(h,a,d,.36,.012,.25,12107724,f)},.55),t.box(h-.004,a+.0122,d-.012,.31,.001,.12,2764605,f);for(let _=0;_<5;_++)for(let b=0;b<13;b++){let v=-.139+b*.0232,M=-.058+_*.0225;t.box(h+v*B(f)+M*U(f),a+.0132,d-v*U(f)+M*B(f),.0194,.0016,.0186,3817810,f)}t.metal(()=>t.box(h+.028,a+.0122,d+.085,.1,.001,.062,10134194,f),.4);let m=new Fn;m.position.set(h-.043,a+.01,d-.118),m.rotation.set(-.32,f,0,"YXZ");let g=new Ne;g.soft=!1,g.metal(()=>g.box(0,0,0,.36,.235,.008,11186880),.5),g.box(0,.004,.0044,.352,.227,6e-4,790036);let p=new jt(g.geo(),s.skin);m.add(p);let x=new jt(new In(.336,.208),new Rn({color:16777215,map:ln(64,40,(_,b,v)=>{let M=_.createLinearGradient(0,0,b,v);M.addColorStop(0,"#1c69bd"),M.addColorStop(1,"#a34a3f"),_.fillStyle=M,_.fillRect(0,0,b,v)})}));x.position.set(0,.12,.0052),m.add(x),t.box(-1.3,.47,-.94,.36,.07,.28,8007748,.2),t.box(-1.28,.54,-.93,.3,.03,.24,9058896,.26);for(let[_,b,v,M,A]of[[1.62,0,2378554,.21,.4],[1.63,.031,12094010,.2,.2],[1.61,.056,8006196,.18,.5]])t.box(_,a+b,.05,M,.028,M*.72,v,A),t.box(_+.003,a+b+.004,.052,M-.006,.02,M*.72-.004,16051416,A);t.as(En,90,20,0,()=>t.at(new Kt(.119,24,16),-1.72,.12,1.35,13658412));for(let[_,b]of[[0,0],[K/2,0],[0,K/2]])t.at(new an(.1196,.0026,4,36),-1.72,.12,1.35,2364432,_,b);t.soft=!0,t.as(En,255,120,0,()=>t.cyl(-.08,a,-.2,.034,.042,.1,12574954,18)),ui(s,-.08,a+.03,-.2,.075,[16747184,16767082,16777215]);let y=3.3,w=4.25,S=(_,b)=>{let v=[];for(let M=0;M<=64;M++){let A=M/64*tt;v.push([U(A)*_,b,-B(A)*_])}return v};t.metal(()=>{t.tube(S(y,w),.05,12618308,8),t.tube(S(y-.22,w+.34),.032,12618308,6);for(let _=0;_<32;_++){let b=_/32*tt,v=(_+.5)/32*tt,M=(_+1)/32*tt,A=[U(b)*y,w,-B(b)*y],T=[U(v)*(y-.22),w+.34,-B(v)*(y-.22)],E=[U(M)*y,w,-B(M)*y];t.bar(A,T,.013,11040828,4),t.bar(T,E,.013,11040828,4)}},.65);for(let _=0;_<48;_++){let b=(_+.5)/48*tt;e.push({x:U(b)*y,y:w-.13,z:-B(b)*y,size:1.05,on:1}),t.lit(4,()=>t.at(new Kt(.036,8,6),U(b)*y,w-.1,-B(b)*y,16767392))}t.as(Mi,0,0,0,()=>{for(let _=0;_<110;_++){let b=z(tt);t.at(new pn(z(.05,.12),0),U(b)*(y+z(-.1,.08)),w+z(-.05,.3),-B(b)*(y+z(-.1,.08)),Jt([3959354,5078080,3103286,5933640]))}for(let _=0;_<40;_++){let b=z(tt);t.at(new pn(z(.03,.055),0),U(b)*(y+.06),w+z(-.08,.24),-B(b)*(y+.06),Jt([16765152,16777215,16769162]))}});for(let _=0;_<8;_++){let b=(_+.5)*K/4;t.bar([U(b)*(y-.22),w+.34,-B(b)*(y-.22)],[U(b)*17.6,9.4,-B(b)*17.6],.014,659229,3)}for(let _=0;_<4;_++){let b=(_+.5)*K/4,v=[];for(let M=-8;M<=8;M++){let A=M/8,T=[U(b)*y*A,w-.62*(1-A*A),-B(b)*y*A];v.push(T),M&&Math.abs(M)<8&&M%2===0&&e.push({x:T[0],y:T[1]-.09,z:T[2],size:.85,on:1})}t.tube(v,.009,659229,3)}return iy(s,0,w-.9,0),s.lights.push([0,0,13,16754010,.95],[0,0,6.5,16763024,.36]),m.traverse(_=>_.layers.enable(we)),{screen:m,face:x}}function iy(s,t,e,n){let i=s.solid;i.metal(()=>{i.cyl(t,e+.2,n,.02,.02,.16,12618308,6),i.cyl(t,e+.12,n,.17,.04,.1,12618308,10),i.cyl(t,e-.2,n,.1,.15,.05,12618308,10);for(let r=0;r<6;r++){let o=r/6*tt;i.bar([t+U(o)*.14,e-.16,n+B(o)*.14],[t+U(o)*.14,e+.13,n+B(o)*.14],.009,12618308,4)}},.6),i.lit(6,()=>i.cyl(t,e-.14,n,.085,.085,.24,16765585,12)),s.halos.push([t,e,n,2.4,16758888])}function u0(s,{w:t=1024,h:e=160,color:n="#ffe2ae",back:i,font:r="800 118px Manrope, Arial"}={}){return ln(t,e,o=>{i&&(o.fillStyle=i,o.fillRect(0,0,t,e)),o.font=r,o.textAlign="center",o.textBaseline="middle",o.fillStyle=n,o.fillText(s,t/2,e*.54,t*.94)})}function f0(s,t){let{solid:e,scene:n,bulbs:i,tags:r,anim:o}=t;We(77);let c=(h,d,f,m)=>[yt(h,d,f-m/2),yt(h,d,f+m/2)],a=h=>-ve(h),l=(h,d,f,m,g,p,x)=>{let y=new jt(new In(g,p),new Rn({map:h,transparent:!0}));return y.position.set(d,f,m),y.rotation.y=x,y.layers.enable(we),n.add(y),y},u=(h,d,f,m,g,p,x={})=>{let[y,w]=c(h,d,f,m),[S,_]=[yt(h,d+g,f+m/2),yt(h,d+g,f-m/2)],b=[y,w,S,_];Gn(e,b,0,p,{skip:[0],...x}),hi(e,b,p-.3,4409174),Yn(e,b,p-.35,.6,.02,4867152,.3);let[v,M]=yt(h,d+g/2,f);return Ys(t,v,p-.3,M,m-1.5,g-1.5,-ve(h)),ii(y,w)};{let h="school",d=s[h]-3,f=a(h),m=(M,A,T=0)=>{let[E,R]=yt(h,d+T,M);return[E,A,R]},g=(M,A,T,E,R,C,I=0)=>{let[D,F]=yt(h,d+I,M);e.box(D,A,F,T,E,R,C,f)},p=4.5,x=9.4,y=4.4,w=15,S=(M,A,T)=>m(-B(M)*A,y+U(M)*A,T),_=[15222890,15753295,16219967,16489786,16628293,16765532,16769674,16773304];for(let M=0;M<w;M++){let A=K*M/w,T=K*(M+1)/w,E=M<8?M:w-1-M,R=M%2?1:.86;for(let[C,I,D]of[[p,lt(p,x,.46),2.5],[lt(p,x,.5),lt(p,x,R),1.7]])e.lit(D,()=>{let F=S(A+.012,C,-.2),O=S(T-.012,C,-.2),X=S(T-.012,I,-.2),q=S(A+.012,I,-.2),Y=S(A+.012,C,.2),nt=S(T-.012,C,.2),ut=S(T-.012,I,.2),at=S(A+.012,I,.2);e.quad(F,O,X,q,_[E]),e.quad(O,F,q,X,_[E]),e.quad(Y,nt,ut,at,_[E]),e.quad(nt,Y,at,ut,_[E])},0)}e.metal(()=>{for(let M=0;M<=w;M++){let A=K*M/w;e.bar(S(A,p,0),S(A,x+(M%2?.75:.1),0),.13,14263624,6)}for(let[M,A]of[[p,.24],[lt(p,x,.48),.12],[x,.2]]){let T=[];for(let E=0;E<=48;E++)T.push(S(K*E/48,M,0));e.tube(T,A,14263624,8)}},.65);for(let M=1;M<w;M+=2){let A=S(K*M/w,x+.95,0);e.lit(9,()=>e.at(new Kt(.2,12,8),...A,16770736)),t.halos.push([...A,2.6,16765056])}for(let M of[-1,1]){e.as(qe,2,8,1,()=>{g(M*7.15,0,5.3,y-.3,2.5,12167580),g(M*7.15,0,5.6,.55,3.3,10325896)}),g(M*7.15,y-.3,5.7,.34,2.9,14208192),g(M*7.15,.95,4.2,.1,.6,8147510,-1.52),e.metal(()=>g(M*7.15,2.55,3.5,.09,.06,14263624,-1.3),.6),ui(t,...m(M*8.6,y+.04,-.6),1.1),ui(t,...m(M*9.3,y+.04,.4),1);let[A,T,E]=m(M*4.85,y-1.1,-1.7);is(t,A,T,E,.36,16756832),t.lights.push([A,E,5,16754784,1.2]),e.as(qe,2,0,0,()=>{g(M*14.9,0,10.2,3.4,1.1,9274e3,1),g(M*25.2,0,10.4,2.7,1,8747916,1.6)}),g(M*14.9,3.4,10.6,.24,1.5,13616316,1),g(M*25.2,2.7,10.8,.24,1.4,13616316,1.6);for(let R of[11.4,14.8,18.2]){let[C,,I]=m(M*R,3.64,1);e.lit(4,()=>e.at(new Kt(.24,12,8),C,3.95,I,16767392)),t.halos.push([C,3.95,I,1.9,16763008])}for(let R of[12.5,17]){let[C,,I]=m(M*R,0,-1);e.box(C,0,I,2.2,.6,1,7035468,f),ui(t,C,.6,I,1),ui(t,C+.5,.6,I,.9)}for(let R of[-3.6,-7]){let[C,,I]=m(M*4.6,0,R);e.metal(()=>{e.cyl(C,0,I,.2,.09,.3,2764872,12),e.cyl(C,.3,I,.055,.05,2.7,2764872,8)},.4),e.lit(6,()=>e.at(new Kt(.24,14,10),C,3.2,I,16767392)),t.halos.push([C,3.2,I,2.2,16760944]),t.lights.push([C,I,4.6,16760944,.95]),t.block(C,I,.3)}}{let M=new Ne,A=[[0,0],[.16,-.02],[.3,-.12],[.38,-.4],[.44,-.86],[.6,-1.16],[.72,-1.26],[.68,-1.3],[.52,-1.2],[.36,-.86],[.3,-.4],[0,-.16]];M.soft=!1,M.metal(()=>{M.at(new Fs(A.map(F=>new pt(...F)),28),0,-.35,0,14724172),M.at(new an(.13,.04,8,16),0,-.26,0,12159546),M.bar([0,-.7,0],[0,-1.62,0],.035,5915686,6),M.at(new Kt(.13,12,8),0,-1.68,0,5915686)},.8);let T=new jt(M.geo(),t.skin),[E,R,C]=m(0,y+p-.1,0);T.position.set(E,R,C),T.layers.enable(we),n.add(T);let I=0,D=0;t.gate={s:d,ring(){I+=2.4}},o.push((F,O)=>{I+=(-D*9.5-I*.42)*O,D+=I*O,T.rotation.x=D+U(F*.7)*.012}),e.metal(()=>e.bar(m(-1.1,y+p-.12),m(1.1,y+p-.12),.09,8018988,8),.5)}let[b,v]=yt(h,d,0);r.push({text:"The Morning Gate",sub:"The Year Tree is behind it",href:"#tree",x:b,y:15.1,z:v,k:h,r:46})}{let h="court",d=s[h]-2,[f,m]=yt(h,d+9,0),g=t.sheet("court",ln(1024,1024,(y,w,S)=>{for(let _=0;_<32;_++){y.fillStyle=["#c07a3a","#cc8543","#b87234","#c67f3d"][_*7%4],y.fillRect(0,_*32,w,32),y.globalAlpha=.16;for(let b=0;b<16;b++)y.fillStyle="#6a3a16",y.fillRect(z(w),_*32+z(30),z(60,240),1);y.globalAlpha=1,y.fillStyle="#8a5424",y.fillRect(_*271%w,_*32,2,32),y.fillRect(_*617%w,_*32,2,32)}y.strokeStyle="#f4f1e8",y.lineWidth=7,y.strokeRect(26,26,w-52,S-52),y.fillStyle="#1c3f9d",y.fillRect(352,600,320,398),y.strokeRect(352,600,320,398),y.beginPath(),y.arc(512,600,118,0,tt),y.stroke(),y.beginPath(),y.arc(512,930,420,K,tt),y.stroke(),y.beginPath(),y.moveTo(92,930),y.lineTo(92,998),y.moveTo(932,930),y.lineTo(932,998),y.stroke(),y.beginPath(),y.arc(512,26,118,0,K),y.stroke(),y.fillStyle="#1c3f9d",y.fillRect(0,0,w,22),y.fillRect(0,S-22,w,22),y.fillRect(0,0,22,S),y.fillRect(w-22,0,22,S)}));g.as(10,235,0,0,()=>g.quad([f-7.5,.03,m+7.5],[f+7.5,.03,m+7.5],[f+7.5,.03,m-7.5],[f-7.5,.03,m-7.5],16777215));let p=d+15.6,x=(y,w,S)=>{let[_,b]=yt(h,p+y,w);return[_,S,b]};e.metal(()=>{e.bar(x(1.9,0,0),x(1.9,0,3),.15,1849982,10),e.bar(x(1.9,0,3),x(.12,0,3.35),.1,1849982,8),e.bar(x(1.9,0,2.2),x(.12,0,3),.05,1849982,6)},.5),e.box(...x(1.9,0,0),.8,1.7,.5,13123630);{let[y,w,S]=x(0,0,2.9);e.box(y,w,S,1.86,1.1,.05,15265530),e.box(y,w-.06,S-.02,1.9,.09,.1,1849982);for(let[_,b,v,M]of[[0,.12,.62,.045],[0,.55,.62,.045]])e.box(y+_,w+b,S-.035,v,M,.02,13907244);for(let _ of[-1,1])e.box(y+_*.29,w+.12,S-.035,.045,.475,.02,13907244);e.metal(()=>e.at(new an(.23,.018,8,28),y,3.05,S-.3,16734750,K/2),.4);for(let _=0;_<14;_++){let b=_/14*tt,v=(M,A,T)=>[y+U(M)*A,T,S-.3+B(M)*A];e.bar(v(b,.23,3.04),v(b+.22,.17,2.82),.006,16054012,3),e.bar(v(b+.22,.17,2.82),v(b,.13,2.6),.006,16054012,3),e.bar(v(b+.22,.17,2.82),v(b+.449,.13,2.6),.006,16054012,3)}}for(let y of[-1,1]){for(let w=0;w<5;w++){let[S,_]=yt(h,d+9,y*(8.4+w*.75));e.box(S,0,_,.75,.4+w*.42,13.4,w%2?5205166:4349080);for(let b=0;b<13;b++)e.box(S,.4+w*.42,_-6+b,.42,.06,.5,w%2?15249466:15919832)}for(let w of[2,16]){let[S,_]=yt(h,d+w,y*7.9);e.metal(()=>{e.cyl(S,0,_,.16,.1,9.4,1712696,8)},.4);let[b,v]=yt(h,d+w,y*7);e.metal(()=>{e.bar([S,9.3,_],[b,9.5,v],.06,1712696),e.box(b,9.3,v,.5,.6,2.2,1712696)},.4),e.lit(11,()=>{for(let M=0;M<4;M++)e.box(b-y*.26,9.36,v-.78+M*.52,.06,.42,.42,16773848)}),t.halos.push([b-y*.4,9.6,v,5.5,16771784]),t.lights.push([b-y*3,v,9,16770752,1.15])}e.metal(()=>{for(let _=0;_<9;_++){let[b,v]=yt(h,d+17.4,y*(1+_*.95));e.bar([b,0,v],[b,3.6,v],.03,5925514,4)}let[w,S]=[yt(h,d+17.4,y*1),yt(h,d+17.4,y*8.6)];for(let _ of[.1,1.8,3.6])e.bar([w[0],_,w[1]],[S[0],_,S[1]],.03,5925514,4)},.4)}{let[y,w]=yt(h,d+11.5,1.4);e.as(11,90,0,0,()=>e.at(new Kt(.12,18,12),y,.15,w,13658412));for(let S of[0,K/2])e.at(new an(.121,.004,4,24),y,.15,w,2759188,0,S)}r.push({text:"The court",sub:"Basketball and volleyball",href:"#court",x:f,y:4.7,z:yt(h,p,0)[1],k:h,r:34})}{let h="food",d=s[h],f=17,[m,g]=c(h,d,0,f),p=ns(t,m,g,"diner",{floors:4}),x=u(h,d,0,f,14,p,{color:14192764,seed:21}),y=(_,b)=>{let[v,M]=yt(h,d+_,b);e.metal(()=>{e.cyl(v,0,M,.05,.05,.72,12107726,8),e.cyl(v,0,M,.28,.2,.04,12107726,14)},.7),e.cyl(v,.72,M,.52,.52,.05,16052198,22),e.metal(()=>e.cyl(v,.715,M,.535,.535,.035,13160152,22),.8);for(let A=0;A<4;A++){let T=A*tt/4+b,E=v+U(T)*.84,R=M+B(T)*.84;e.metal(()=>e.cyl(E,0,R,.035,.035,.46,12107726,8),.8),e.as(11,120,0,0,()=>e.cyl(E,.46,R,.2,.2,.1,12855848,16))}e.cyl(v+.14,.77,M,.03,.035,.1,12855848,8),e.cyl(v+.2,.77,M+.06,.03,.035,.1,15249450,8),e.lit(5,()=>e.cyl(v-.1,.77,M,.045,.045,.12,16761963,8),3),i.push({x:v-.1,y:.95,z:M,size:.8,on:1}),t.lights.push([v,M,2.6,16756832,.6]),t.block(v,M,1)};for(let[_,b]of[[-5.6,-3.4],[-2.9,-5.4],[3.2,-4.4],[6,-2.9]])y(b,_);let[w,S]=yt(h,d,0);r.push({text:"The Bench",sub:"My usual is a lot",href:"#bench",x:w,y:7.4,z:S,k:h,r:40})}{let h="fits",d=s[h],f=16.6,[m,g]=c(h,d,0,f),p=ns(t,m,g,"hall"),x=a(h),y=u(h,d,0,f,12,p,{color:13615290,seed:44});for(let v=0;v<4;v++){let[M,A]=yt(h,d-.9-v*.55,0);e.as(qe,2,0,0,()=>e.box(M,0,A,8.5-v*.4,.6-v*.15,.7,9076872,x))}{let[v,M]=yt(h,d-6.4,0);e.box(v,.005,M,2.3,.03,7.4,9181736,x);for(let A of[-1,1]){let[T,E]=yt(h,d-6.4,A*1.08);e.box(T,.006,E,.09,.034,7.4,14197324,x)}}let[w,S]=yt(h,d-7.2,0);e.metal(()=>{e.cyl(w,0,S,.78,.7,.18,9071160,28),e.cyl(w,1.04,S,.56,.56,.06,14197324,28)},.7),e.as(10,200,0,0,()=>e.cyl(w,.18,S,.52,.46,.86,1841190,28)),t.plinth=[w,1.1,S];{let[v,M]=yt(h,d-6.78,0);e.box(v,1.1,M,1.3,2.02,.07,790564,x),e.metal(()=>{for(let A of[-1,1]){let[T,E]=yt(h,d-6.8,A*.67);e.box(T,1.1,E,.05,2.06,.1,14197324,x)}e.box(v,3.12,M,1.39,.05,.1,14197324,x)},.7)}for(let v of[-1,1]){let[M,A]=yt(h,d-9.6,v*1.5),[T,E]=yt(h,d-7.2,v*1.6),[R,C]=yt(h,d-4.2,v*1.7);for(let[I,D]of[[M,A],[T,E],[R,C]])e.metal(()=>{e.cyl(I,0,D,.17,.13,.05,14197324,14),e.cyl(I,0,D,.03,.03,.95,14197324,8),e.at(new Kt(.06,12,8),I,.99,D,15252592)},.75);for(let[I,D]of[[[M,A],[T,E]],[[T,E],[R,C]]]){let F=[];for(let O=0;O<=8;O++){let X=O/8;F.push([lt(I[0],D[0],X),.88-.9*X*(1-X),lt(I[1],D[1],X)])}e.tube(F,.03,10493488,6)}}t.lights.push([w,S,5,16773328,1.8]);let[_,b]=yt(h,d-7.2,0);r.push({text:"Lot no. 11",sub:"The silver necklace",href:"#auction",x:_,y:3.75,z:b,k:h,r:36}),t.block(w,S,.95)}{let h="city",d=s[h],[f,m]=c(h,d,-6,12.4),[g,p]=c(h,d,5.9,10.8),x=ns(t,f,m,"cinema",{floors:6}),y=ns(t,g,p,"records",{floors:6}),w=u(h,d,-6,12.4,13,x,{color:11058352,seed:61}),S=u(h,d,5.9,10.8,13,y,{color:10260680,seed:72});for(let A=0;A<=26;A++){let[T,E,R]=w.at(.7+A*(w.w-1.4)/26,4.62,1.98);i.push({x:T,y:E,z:R,size:.62,on:1})}for(let A=0;A<=20;A++){let[T,E,R]=w.at(.8+A*(w.w-1.6)/20,3.92,1.3);A%2&&i.push({x:T,y:E,z:R,size:.5,on:1})}e.lit(2.4,()=>{let[A,,T]=w.at(w.w/2,0,1);e.box(A,3.72,T,w.w*.84,.05,1.7,16765066,a(h))}),Ur(t,"elevenlight",w,w.w-1.2,ft(x,y)-.2,2.5,{drop:4,legs:.8});for(let A=0;A<7;A++)t.lights.push([...w.g(A*2.1+.2,2.4),4.4,16760928,1.15]);let[_,b]=yt(h,d,-6),[v,M]=yt(h,d,5.9);r.push({text:"Cinema",sub:"What I\u2019d put on",href:"#cinema",x:_,y:8.6,z:b,k:h,r:34},{text:"Records",sub:"My playlist",href:"#music",x:v,y:6.2,z:M,k:h,r:34})}{let d=s.lab,f=a("lab"),m=(y,w,S=-.03)=>{let[_,b]=yt("lab",d+S,y);return[_,w,b]},g=(y,w)=>yt("lab",d+y,w);for(let y of[-1,1]){let[w,S]=g(5,y*7.9);e.box(w,0,S,6.6,13,10,15331062,f),e.box(w,13,S,7.2,.6,10.6,11452374,f);for(let _=1;_<6;_++)e.box(...m(y*7.9,_*2.17,-.02),6.66,.06,.08,9149882,f);for(let _ of[4.72,11.1])e.box(...m(y*_,0,-.1),.36,13,.4,12043738,f);e.lit(3.2,()=>{e.box(...m(y*7.9,12.7,-.16),6.6,.08,.08,10481919,f),e.box(...m(y*4.52,.2,-.2),.08,12.4,.08,10481919,f)})}{let w=g(-.6,-4.5),S=g(-.6,4.5),_=g(9.6,4.5),b=g(9.6,-4.5);Gn(e,[w,S,_,b],4.2,15,{kind:Tn,color:10475752,seed:12,lit:1.9,cw:1.5,ch:2.7}),hi(e,[w,S,_,b],15,10465480),Yn(e,[w,S,_,b],15-.1,.5,.2,14674166),e.metal(()=>e.at(new Kt(3.4,28,12,0,tt,0,K/2),...(A=>[A[0],15+.3,A[1]])(g(4.8,0)),14674166),.7);let[v,M]=g(4.8,0);e.lit(3,()=>e.box(v,15+.8,M,.7,3.2,7,10481919,f+.5)),e.cyl(v,15,M,3.7,3.7,.4,9149882,28)}{let[y,w]=g(-1.7,0);e.box(y,3.85,w,10.4,.24,3.4,14674166,f),e.lit(1.5,()=>e.box(y,3.8,w,9.8,.05,3,14679295,f));for(let S of[-1,1]){let[_,b]=g(-3.1,S*4.7);e.metal(()=>e.cyl(_,0,b,.09,.09,3.9,12043738,10),.6)}}t.windows=[],[[-7.9,8.7],[7.9,8.7],[-7.9,4.4],[7.9,4.4]].forEach(([y,w])=>{let[S,_,b]=m(y,w);e.metal(()=>e.at(new an(1.62,.15,8,36),S,_,b,7177640,0,f),.6),e.lit(1.2,()=>e.at(new fs(1.6,34),S,_,b,4175816,0,f),0),t.windows.push({x:m(y,w,-.1)[0],y:_+1.55,z:m(y,w,-.1)[2],yaw:f})});{let y=m(-4.3,0,-.5),w=m(4.3,0,-.5);Gn(e,[[y[0],y[2]],[w[0],w[2]],[w[0],w[2]+.01],[y[0],y[2]+.01]],.05,3.75,{kind:Tn,color:12577522,seed:77,lit:2,cw:1.43,ch:3.7,skip:[1,2,3]})}for(let y of[-4.3,-2.1,-1.05,0,1.05,2.1,4.3])e.metal(()=>e.box(...m(y,.05,-.6),.07,3.7,.1,6124433,f),.6);e.box(...m(0,2.55,-.62),8.6,.07,.1,6124433,f);{let[y,w]=g(-7.2,3.9);e.cyl(y,0,w,1,.9,.45,13227238,24);let S=new Ne;S.soft=!1;let _=[[],[]];for(let v=0;v<=34;v++){let M=v*.36,A=.1+v*.098;for(let T of[0,1])_[T].push([U(M+T*K)*.62,A,B(M+T*K)*.62]);v%2===0&&S.metal(()=>{let T=_[0][v],E=_[1][v],R=[0,A,0];S.bar(T,R,.045,[16743002,16762442,5951743,8060826][v/2%4],6),S.bar(R,E,.045,[5951743,8060826,16743002,16762442][v/2%4],6)},.5),S.metal(()=>{for(let T of[0,1])S.at(new Kt(.1,10,8),..._[T][v],T?9416959:15397631)},.7)}S.lit(1.4,()=>{for(let v of _)S.tube(v,.05,10479871,6)},0);let b=new jt(S.geo(),t.skin);b.position.set(y,.45,w),b.layers.enable(we),n.add(b),o.push(v=>{b.rotation.y=v*.35}),t.lights.push([y,w,4.5,9429247,1.1]),t.halos.push([y,2.2,w,4.4,9428223]),t.block(y,w,1.15)}for(let y=0;y<5;y++)t.lights.push([...g(-3.2,-5+y*2.5),4.6,12578559,.62]);let[p,x]=g(-.2,0);r.push({text:"The lab",sub:"What I work on",href:"#research",x:p,y:5.2,z:x,k:"lab",r:36})}{let h="sacramento",d=s[h]+3,f=a(h),m=6.7,g=(_,b)=>yt(h,d+_,b),p=3095130;{let[_,b]=g(-4.5,0);e.box(_,m-.36,b,29,.36,4,5923712,f),e.box(_,m,b,29,.05,4,10130592,f),e.box(...(v=>[v[0],m+.05,v[1]])(g(-2.75,0)),29,.02,.34,15254074,f)}for(let _=-13;_<=13;_+=5.2)for(let b of[-6,-3.1]){if(Rt(_)<4.4&&b<-5)continue;let[v,M]=g(b,_);e.metal(()=>{e.box(v,0,M,.42,m-.3,.42,p,f)},.4),e.box(v,0,M,.8,.5,.8,2239298,f)}for(let _ of[-1,1]){let b=M=>-6.5-(15-M)*.42,v=M=>(M+1)*m/16;for(let M=0;M<16;M++){let[A,T]=g(b(M),_*3.6);e.as(qe,2,0,0,()=>e.box(A,v(M)-.09,T,2.1,.09,.44,9079964,f)),e.metal(()=>e.box(...(E=>[E[0],v(M)-.03,E[1]])(g(b(M)-.2,_*3.6)),2.1,.035,.05,13145663,f),.6)}e.metal(()=>{for(let M of[-1.08,1.08]){let A=g(b(0)-.3,_*3.6+M),T=g(b(15)+.2,_*3.6+M);e.bar([A[0],.12,A[1]],[T[0],m-.1,T[1]],.09,p,5),e.bar([A[0],1.15,A[1]],[T[0],m+1,T[1]],.04,13145663,6);for(let E=0;E<16;E+=1){let[R,C]=g(b(E),_*3.6+M);e.bar([R,v(E),C],[R,v(E)+1,C],.016,p,3)}}for(let M of[6,11]){let[A,T]=g(b(M),_*3.6);e.box(A,0,T,.16,v(M)-.1,.16,p,f)}},.45);for(let M=0;M<16;M+=5){let[A,T]=g(b(M),_*4.68);e.lit(4,()=>e.at(new Kt(.09,8,6),A,v(M)+1.1,T,16767392)),t.halos.push([A,v(M)+1.1,T,.8,16760944])}}{let _=(v,M,A)=>{let[T,E]=g(v,M);return[T,A,E]};for(let v of[-1,1])e.as(qe,2,0,0,()=>e.box(..._(-3.4,v*4.5,0),3.4,3.3,1.7,5915704,f)),e.lit(1.5,()=>{for(let M of[-.8,.8])e.box(..._(-4.27,v*4.5+M,1.25),1.15,1.1,.04,16764816,f)}),e.metal(()=>{for(let M of[-1.42,0,1.42])e.box(..._(-4.3,v*4.5+M,1.1),.08,1.4,.1,13145663,f);e.box(..._(-4.34,v*4.5,1.08),3.2,.08,.34,13145663,f)},.6),e.box(..._(-3.4,v*4.5,3.3),3.7,.16,2,3812392,f);for(let v of[-5.4,-2.6])for(let M of[-1.6,1.6]){let A=_(v,M,m-1.1);e.bar([A[0],m-.36,A[2]],A,.014,p,3),e.lit(4.4,()=>e.at(new Kt(.15,10,8),...A,16765073)),t.halos.push([...A,1.6,16758888])}for(let v=0;v<3;v++)t.lights.push([...g(-4,-2.6+v*2.6),4.6,16758888,1.1]);let b=ii(g(-6.62,-2.5),g(-6.62,2.5));Gi(t,"station",b,2.5,m-1.28,.56,{z:.06})}let x=11,y=_=>{let b=_*K;return[-4.5+B(b)*2.9,m+2.5+U(b)*1.5]};e.metal(()=>{for(let _=0;_<x;_++){let b=-13+_*2.6,v=[];for(let M=0;M<=10;M++){let[A,T]=y(M/10),[E,R]=g(A,b);v.push([E,T,R])}e.tube(v,.07,p,5);for(let M of[-7.4,-1.6]){let[A,T]=g(M,b);M>-2||e.bar([A,m,T],[A,m+2.5,T],.07,p,6)}}for(let _ of[0,2,4,5,6,8,10]){let[b,v]=y(_/10),[M,A]=g(b,-13),[T,E]=g(b,13);e.bar([M,v,A],[T,v,E],.05,p,5)}},.5),e.metal(()=>{for(let _=0;_<x-1;_++)for(let b=0;b<10;b++){let[v,M]=y(b/10),[A,T]=y((b+1)/10),E=g(v,-13+_*2.6+.08),R=g(v,-13+_*2.6+2.52),C=g(A,-13+_*2.6+2.52),I=g(A,-13+_*2.6+.08),D=(_*7+b*3)%5<4?5074828:7181232,F=[E[0],M,E[1]],O=[R[0],M,R[1]],X=[C[0],T,C[1]],q=[I[0],T,I[1]];e.quad(F,O,X,q,D),e.quad(q,X,O,F,D)}},.94);for(let _=0;_<5;_++){let[b,v]=g(-4.5,-10.4+_*5.2);e.bar([b,m+2.9,v],[b,m+3.9,v],.02,p,3),e.lit(7,()=>e.at(new Kt(.2,10,8),b,m+2.75,v,16768160)),t.halos.push([b,m+2.75,v,2.4,16763008]),_!==2&&Fr(t,b,v,f)}{let[_,b]=g(-7.6,0);e.metal(()=>{e.at(new sn(1.02,1.02,.4,32),_,m+5.2,b,13145663,K/2,0,0)},.6);let v=ln(256,256,E=>{E.fillStyle="#fff4dc",E.beginPath(),E.arc(128,128,126,0,tt),E.fill(),E.fillStyle="#1c2236";for(let R=0;R<12;R++)E.save(),E.translate(128,128),E.rotate(R*K/6),E.fillRect(-4,-116,8,R%3?14:26),E.restore()}),M=l(v,...(E=>[E[0],m+5.2,E[1]])(g(-7.82,0)),1.8,1.8,f+0),A=[[.62,.09],[.86,.055]].map(([E,R])=>{let C=new In(R,E);C.translate(0,E/2-.08,0);let I=new jt(C,new Rn({color:1316904}));return I.position.copy(M.position),I.position.x+=U(f)*.02,I.position.z+=B(f)*.02,I.rotation.y=f,I.rotation.order="YXZ",n.add(I),I});M.material.color.setScalar(1.25);let T=-1;o.push(()=>{let E=t.hourNow;Rt(E-T)<.004||(T=E,A[0].rotation.z=-(E%12)/12*tt,A[1].rotation.z=-(E%1)*tt)}),t.halos.push([_,m+5.2,b,4,16770744])}t.station={k:h,s:d,deck:m};let[w,S]=g(-7.55,0);l(u0("SACRAMENTO",{back:"#143a7a",color:"#ffffff",h:150}),w,m+3.2,S,5.6,.82,f).material.color.setScalar(1.3);for(let _=0;_<5;_++)t.lights.push([...g(-9,-8+_*4),5,16765072,.9]);r.push({text:"The station",sub:"A trip to the Capitol",href:"#friends/places/sacramento",x:w,y:m+6.6,z:S,k:h,r:38})}{let h="quiet",d=s[h],f=d+13,m=(y,w)=>yt(h,f+y,w),g=a(h);for(let[y,w,S]of[[-9,-7.5,1.5],[-10,8,1.4],[-3,-11,1.8],[-1,11.5,1.7],[7,-9.6,1.9],[8.5,9.4,1.9],[3,-13.5,1.5],[13,-9,1.7],[13.6,8.6,1.8]]){let[_,b]=m(y,w);t.saplings.push([_,0,b,S*1.35])}Fr(t,...m(1.5,3.4),g+K-.5),Fr(t,...m(-3.4,-3.2),g+.4);for(let y of[-1,1]){let[w,S]=m(-7.5,y*2.6);e.as(qe,2,0,0,()=>e.box(w,0,S,1,4.4,1,9081768,g)),e.box(w,4.4,S,1.3,.3,1.3,10726333,g)}for(let y=0;y<11;y++){let w=(y+.5)/11*K,[S,_]=m(-7.5,-B(w)*2.6);e.box(S,4.5+U(w)*2.3,_,.92,.62,.95,y===5?12173778:9410734,g)}e.as(Mi,0,0,0,()=>{for(let y=0;y<46;y++){let w=z(K),[S,_]=m(-7.5+z(-.5,.5),-B(w)*(2.6+z(.5)));e.at(new pn(z(.12,.26),0),S,4.6+U(w)*2.6+z(-.1,.2),_,Jt([3959354,5078080,3103286]))}});{let[y,w]=m(-1,-1.8);e.metal(()=>e.cyl(y,.02,w,3.1,3.1,.04,794672,36),.95);for(let S=0;S<26;S++){let _=S/26*tt;e.at(new pn(z(.22,.36),0),y+U(_)*3.2,.08,w+B(_)*3.2,Jt([8028304,6975620,9080992]),z(3),z(3))}for(let S=0;S<9;S++){let _=z(tt),b=z(.6,2.6),v=y+U(_)*b,M=w+B(_)*b;e.as(Mi,0,0,0,()=>e.cyl(v,.06,M,.26,.26,.02,4028996,9)),S%2&&e.lit(.5,()=>e.at(new pn(.09,0),v,.14,M,Jt([16756944,16770800])))}t.block(y,w,3.3)}{let[_,b]=m(14.5,0),v=13223098;e.as(qe,2,0,0,()=>e.box(_,0,b,5.2,4.2,7,v,g));let M=ii(...(X=>X)([yt(h,f+11,-5.2/2),yt(h,f+11,5.2/2)])),A=M.at(0,4.2,.02),T=M.at(5.2,4.2,.02),E=M.at(5.2/2,7,.02),R=M.at(0,4.2,-7),C=M.at(5.2,4.2,-7),I=M.at(5.2/2,7,-7);e.as(qe,2,0,0,()=>{e.tri(A,T,E,[0,0],[1,0],[.5,1],v),e.tri(C,R,I,[0,0],[1,0],[.5,1],v)});let D=.32,F=(X,q,Y)=>M.at(X,q,Y);e.quad(F(-D,3.95,D),F(5.2/2,7.18,D),F(5.2/2,7.18,-7-D),F(-D,3.95,-7-D),4014680),e.quad(F(5.2/2,7.18,D),F(5.2+D,3.95,D),F(5.2+D,3.95,-7-D),F(5.2/2,7.18,-7-D),4014680),e.lit(2.1,()=>{e.box(...M.at(5.2/2,.1,.03),1.3,2.1,.05,16761466,g),e.at(new fs(.65,20,0,K),...M.at(5.2/2,2.2,.06),16761466,0,g)});for(let X of[-1,1])e.lit(1.7,()=>{for(let q=0;q<4;q++){let Y=M.at(X>0?5.23:-.03,1.3,-1.1-q*1.6);e.box(...Y,.05,1.7,.62,Jt([16754784,16747114,16765056]),g)}});let O=ln(256,256,X=>{X.fillStyle="#1a1420",X.beginPath(),X.arc(128,128,127,0,tt),X.fill();let q=["#ffb84a","#ff6a4a","#5a8aff","#ffd98a","#c05aff","#5ad0b0"];for(let[Y,nt,ut]of[[8,28,70],[16,76,118]])for(let at=0;at<Y;at++)X.fillStyle=q[(at*5+Y)%6],X.beginPath(),X.arc(128,128,ut,at/Y*tt+.05,(at+1)/Y*tt-.05),X.arc(128,128,nt,(at+1)/Y*tt-.05,at/Y*tt+.05,!0),X.fill();X.fillStyle="#fff0c0",X.beginPath(),X.arc(128,128,22,0,tt),X.fill()});l(O,...M.at(5.2/2,4.55,.08),1.9,1.9,g).material.color.setScalar(1.9),e.box(...M.at(5.2/2,7.1,-.1),.13,1.5,.13,15261900,g),e.box(...M.at(5.2/2,8,-.1),.74,.13,.13,15261900,g),e.lit(1.2,()=>e.box(...M.at(5.2/2,7.12,-.02),.05,1.42,.02,16773324,g)),t.lights.push([...M.g(5.2/2,1.6),5.5,16758888,1.5]),t.halos.push([...M.at(5.2/2,2.2,.6),6,16758888]);for(let X=0;X<7;X++){let[q,Y]=m(9.4-X*2.3,X%2?.6:-.35);e.box(q,.01,Y,1.3,.05,.9,9079960,g+z(-.3,.3))}}for(let y=0;y<14;y++){let w=y/14*tt,[S,_]=m(1+B(w)*8,U(w)*7);e.box(S,0,_,.26,.12,.26,5922416),e.lit(4,()=>e.box(S,.12,_,.18,.26,.18,16763272)),e.box(S,.38,_,.32,.08,.32,5922416,0,.4),i.push({x:S,y:.5,z:_,size:.9,on:1}),t.lights.push([S,_,2.6,16756832,.6])}for(let y=0;y<10;y++){let w=z(tt),[S,_]=m(1+B(w)*z(4.5,9),U(w)*z(4.5,9));ui(t,S,.02,_,.8)}t.flies.push([...m(1,0),9]);let[p,x]=m(-7.5,0);r.push({text:"The garden",sub:"Following Jesus",href:"#faith",x:p,y:8.2,z:x,k:h,r:38})}t.names=h=>{for(let d of Object.keys(s)){let f=new jt(new In(2.5,.36),new Rn({map:u0(h[d].name,{color:"#f2c078",h:148}),transparent:!0,depthWrite:!1,opacity:.95})),[m,g]=yt(d,6.6,0);f.rotation.set(-K/2,0,-ve(d),"YXZ"),f.rotation.set(-K/2,0,-ve(d)),f.position.set(m,.02,g),f.renderOrder=14,n.add(f)}}}var d0=s=>lt(7.6,3.5,Math.pow(mt(1,s/62),.72))+9*Math.exp(-s/2.6)*.42,Fu=7.2,p0=2.42;function Hi(s,t=0){let e=.1+s*Fu,n=K+s*p0*1,i=d0(ft(0,e))+2.35+t;return{x:Je[0]+U(n)*i,y:e,z:Je[1]-B(n)*i,a:n,r:i}}function m0(){return ln(256,256,(s,t)=>{for(let[e,n,i]of[["#2c3a2c",60,28],["#4a5f45",90,22],["#6f8a62",120,17],["#97b083",110,12],["#c3d6a6",60,8],["#eef4d2",14,5]])for(let r=0;r<n;r++){let o=z(tt),c=Math.sqrt(z())*(t*.43-i*.7),a=t/2+B(o)*c,l=t/2+U(o)*c*.84-(i<13?14:0),u=z(K);s.fillStyle=e,s.beginPath(),s.ellipse(a,l,i*z(.4,.66),i*z(.18,.32),u,0,tt),s.fill()}s.globalCompositeOperation="destination-out";for(let e=0;e<300;e++){let n=z(tt),i=t*.33+z(t*.2);s.beginPath(),s.ellipse(t/2+B(n)*i,t/2+U(n)*i*.86,z(3,9),z(2,6),z(K),0,tt),s.fill()}})}function g0(s,t,e,n,i,{cast:r=!0}={}){let o=new fe,c=[],a=[],l=[];for(let g=0;g<3;g++){let p=g*K/3+.2,x=U(p),y=B(p),w=c.length/3,S=.16*(g-1);c.push(-y,-1,-x+S,y,-1,x+S,y,1,x-S,-y,1,-x-S),a.push(0,0,1,0,1,1,0,1),l.push(w,w+1,w+2,w,w+2,w+3)}{let g=c.length/3;c.push(-1,.05,1,1,.05,1,1,.05,-1,-1,.05,-1),a.push(0,0,1,0,1,1,0,1),l.push(g,g+1,g+2,g,g+2,g+3)}o.setAttribute("position",new Zt(c,3)),o.setAttribute("uv",new Zt(a,2)),o.setIndex(l);let u=new Float32Array(n.length*4);n.forEach(([g,p,x,y,w=1,S=g,_=p-y*.3,b=x],v)=>u.set([S,_,b,w],v*4)),o.setAttribute("aCore",new Ze(u,4));let h="attribute vec4 aCore;varying vec2 vUv;varying vec3 vW,vN;varying float vT,vH;uniform float uTime;void main(){vUv=uv;vec4 w=instanceMatrix*vec4(position,1.);float h=fract(sin(dot(instanceMatrix[3].xz,vec2(12.98,78.23)))*43758.5);vH=h;vT=aCore.w;float sway=sin(uTime*.8+w.x*.35+w.z*.3)*.05+sin(uTime*2.1+h*20.+w.y)*.018;w.x+=sway;w.z+=sway*.6;vW=w.xyz;vN=normalize(w.xyz-aCore.xyz+vec3(0.,.35,0.));gl_Position=projectionMatrix*viewMatrix*w;}",d=new ce({side:ze,uniforms:{...t.u,uSeason:e,map:{value:i}},vertexShader:h,fragmentShader:`varying vec2 vUv;varying vec3 vW,vN;varying float vT,vH;uniform sampler2D map;uniform vec3 uSeason;${wi}${Qe}
  void main(){vec4 t=texture2D(map,vUv);if(t.a<mix(.45,.8,uSeason.z*step(.3,vH)))discard;float l=dot(t.rgb,vec3(.3,.6,.1));vec3 green=mix(vec3(.10,.26,.09),vec3(.30,.44,.12),vH)*vT,pink=mix(vec3(.95,.38,.52),vec3(1.,.72,.78),vH),gold=mix(vec3(.82,.16,.04),vec3(1.,.56,.08),fract(vH*3.7)),bare=vec3(.24,.17,.12);
  vec3 a=(uSeason.x*pink*.86+uSeason.y*gold*.8+uSeason.z*bare+(1.-uSeason.x-uSeason.y-uSeason.z)*green)*(.35+2.1*l);vec3 n=normalize(vN),e=normalize(cameraPosition-vW);
  vec3 c=a*(lightOn(n,vW,.55+.45*smoothstep(-.6,.6,n.y))+uSunCol*.34*pow(max(dot(-e,uSunDir),0.),3.)*l*2.);if(uSnow>.01){float s=uSnow*smoothstep(.0,.55,n.y+l*.5-.25);c=mix(c,vec3(.8,.86,.96)*lightOn(vec3(0.,1.,0.),vW,1.),s*.92);}
  gl_FragColor=vec4(c,1.);${An}}`}),f=new Mn(o,d,n.length),m=new Ge;return n.forEach(([g,p,x,y],w)=>{m.position.set(g,p,x),m.scale.set(y,y*.86,y),m.rotation.set(z(-.3,.3),w*1.7,z(-.2,.2)),m.updateMatrix(),f.setMatrixAt(w,m.matrix)}),f.frustumCulled=!1,f.layers.enable(we),r&&f.layers.enable($o),s.add(f),f}function Ou(s,t,e,n,i,r=1){let o=s.solid,c=z(1.7,2.2)*r,a=z(-.18,.18),l=z(-.18,.18),u=[e+a,n+c,i+l],h=Jt([4864564,5522490,4076078]);o.tube([[e,n,i],[e+a*.2,n+c*.5,i+l*.4],u],.085*r,h,6,.055*r);let d=u[0],f=u[1]+.95*r,m=u[2];for(let g=0;g<4;g++){let p=g*1.7+e,x=[d+U(p)*.62*r,u[1]+z(.45,.95)*r,m+B(p)*.62*r];o.tube([[u[0],u[1]-.2*r,u[2]],[lt(u[0],x[0],.5),lt(u[1],x[1],.4),lt(u[2],x[2],.5)],x],.042*r,h,4,.015)}for(let g=0;g<12;g++){let p=g*2.4,x=g/12,y=wn(1-(x*1.7-.75)**2*.8)*.78*r;t.push([d+U(p)*y,f+(x*1.5-.62)*r,m+B(p)*y,z(.52,.78)*r,z(.8,1.2),d,f-.2*r,m])}for(let g=0;g<9;g++){let p=g*2.4+1,x=g/9;s.bulbs.push({x:d+U(p)*.95*r,y:f+(x*1.5-.7)*r,z:m+B(p)*.95*r,size:.42,on:1})}}function x0(s,t){We(5);let{solid:e,bulbs:n}=s,[i,r]=Je,o=66,c=[6965822,7623491,5914678,8281160],a=56,l=72,u=w=>{let S=o*Math.pow(w/l,1.25),_=d0(S),b=[];for(let v=0;v<=a;v++){let M=v/a*tt,A=1+.095*U(M*7+S*.05)+.055*U(M*13-S*.08)+.028*U(M*29+S*.21)+(S<7?.17*(1-S/7)**2*ft(0,U(M*5)):0);b.push([i+U(M+S*.012)*_*A,S,r-B(M+S*.012)*_*A])}return b},h=new qt,d=new qt(15769680),f=u(0);for(let w=1;w<=l;w++){let S=u(w);for(let _=0;_<a;_++){let b=(f[_][1]+S[_][1])/2,v=.62+.38*(.5+.5*U((_+.5)/a*tt*7+b*.05))*(.6+.4*U((_+.5)/a*tt*13-b*.08));e.quad(f[_+1],f[_],S[_],S[_+1],c[(_*5+(w>>1)*3)%4],[0,0,1,1],[v,v,v,v])}f=S}for(let w=0;w<11;w++){let S=w/11*tt+.2,_=[];if(!(S>K-.42&&S<K+1.45)){for(let b=0;b<=8;b++){let v=b/8;_.push([i+U(S+v*.42+.1*U(v*6+w))*(7.5+v*(17+w%3*4)),ft(.05,3.4*(1-v)**2.2+.5*U(v*8+w)*(1-v)),r-B(S+v*.42+.1*U(v*6+w))*(7.5+v*(17+w%3*4))])}e.tube(_,1.7,c[w%4],8,.16)}}let m=Hi(ri.length+.3),g=(w,S,_)=>S>m.y+15||_<m.z+1||Rt(w-m.x)/(_-m.z)>.95;for(let w=0;w<15;w++){let S=w*2.4,_=34+w*2,b=17+z(12),v=[];for(let E=0;E<=7;E++){let R=E/7;v.push([i+U(S+R*.3+.14*U(R*5))*(3+R*b),_+R*R*9+R*9+U(R*7+w)*.6,r-B(S+R*.3+.14*U(R*5))*(3+R*b)])}if(!g(...v[7])||!g(...v[4]))continue;e.tube(v,1.45,c[w%4],7,.22);let[M,A,T]=v[7];for(let E=0;E<30;E++){let R=z(tt),C=wn(z())*9,I=[M+U(R)*C,A+z(-3.4,5.6)*(1-C/14),T+B(R)*C,z(2.3,4.1),z(.62,1.2),M,A-3,T];g(I[0],I[1]-4,I[2])&&t.push(I)}for(let E=0;E<4;E++){let R=.45+E*.15,C=v[xe(R*7)],I=C[1]-z(2,4.6);e.bar(C,[C[0],I,C[2]],.02,2760740,3),e.lit(4.4,D=>D.at(new Kt(.34,8,6),C[0],I,C[2],16761466,0,0,0,1,1.3,1)),s.halos.push([C[0],I,C[2],4.2,16756832])}}for(let w=0;w<330;w++){let S=z(tt),_=Math.sqrt(z())*26,b=67+(1-(_/26)**2)*19+z(-5,3);t.push([i+U(S)*_,b,r-B(S)*_,z(2.6,4.8),z(.7,1.25),i,58,r])}for(let w=0;w<260;w++){let S=z(tt),_=z(8,31),b=z(38,78);n.push({x:i+U(S)*_,y:b,z:r-B(S)*_,size:z(1.6,3.4),on:z()>.35?1:0}),g(i+U(S)*_,b,r-B(S)*_)||n.pop()}let p=Math.round((ri.length+.33)*p0/.085),x=[],y=[];for(let w=0;w<=p;w++){let S=w/p*(ri.length+.33),_=Hi(S);e.as(qe,3,0,0,()=>e.box(_.x,_.y-.16,_.z,3.2,.15,.98,w%2?9067578:8081458,-_.a));let b=Hi(S,1.62),v=Hi(S,-1.5);w%9===0&&(e.cyl(b.x,b.y-.1,b.z,.055,.05,1.1,3811884,6),e.lit(6,M=>M.at(new Kt(.1,8,6),b.x,b.y+1.08,b.z,16766613)),n.push({x:b.x,y:b.y+1.1,z:b.z,size:1.1,on:1}),w%18===0&&s.halos.push([b.x,b.y+1.1,b.z,5.5,16754768]),e.bar([v.x,v.y-.2,v.z],[b.x,b.y-.25,b.z],.09,5125939,5)),x.push([b.x,b.y+.94,b.z]),y.push([b.x,b.y+.5,b.z])}e.metal(()=>e.tube(x.filter((w,S)=>S%3===0),.03,12159048,5),.6),e.tube(y.filter((w,S)=>S%3===0),.014,12159048,3);for(let w=0;w<14;w++)for(let S of[-1,1]){let _=-60-w*3.4;if(_<-106)continue;let b=S*2.7;e.box(b,0,_,.42,.34,.42,5921382),e.box(b,.34,_,.26,.5,.26,6974070),e.lit(4,v=>v.box(b,.84,_,.3,.3,.3,16763014)),e.box(b,1.14,_,.56,.12,.56,5921382,0,.5),n.push({x:b,y:1,z:_,size:1.2,on:1}),s.lights.push([b,_,4,16753226,.9])}for(let w=0;w<(s.low?26:54);w++){let S=z(tt),_=z(27,56),b=i+U(S)*_,v=r-B(S)*_;if(Rt(b)<7&&v>r||v>-64)continue;let M=z(1.7,3.1);e.cyl(b,0,v,.22*M,.1*M,1.9*M,4864564,6);for(let A=0;A<7;A++){let T=A*2.4;t.push([b+U(T)*.8*M,(1.9+.35*A*.6)*M,v+B(T)*.8*M*(1-A/12),z(.75,1.1)*M,z(.55,.95),b,1.6*M,v])}}}function v0(){let s=[];return ri.forEach((t,e)=>{let n=[...t.photos].sort((o,c)=>(c.b||0)-(o.b||0)),i=[],r=new Map;for(let o of n)(r.get(o.m)||0)>0||i.length>=9||(r.set(o.m,1),i.push(o));i.sort((o,c)=>o.d<c.d?-1:1),i.forEach((o,c)=>{let a=e+.1+(c+.5)/ft(i.length,4)*.78,l=Hi(a,1.95),u=mt(1.7,ft(.54,o.w/o.h)),h=1.5,d=h*u;d>1.8&&(d=1.8,h=d/u),s.push({p:o,key:t.key,x:l.x,y:l.y+2.8,z:l.z,yaw:-l.a-.42,w:d,h,u:a,tree:!0})})}),s}function _0(s){let{solid:t,bulbs:e}=s,[n,i]=$e,r=(u,h)=>Ac(n,i,h,32),o=[[0,15.5],[7,13.2],[18,11.4],[40,9.4],[70,8],[73,8.4]],c=[[79,7],[98,5.9]],a=[[105,5],[118,4.2],[134,2.4]];for(let u of[o,c,a])for(let h=1;h<u.length;h++){let[d,f]=u[h-1],[m,g]=u[h],p=r(d,f),x=r(m,g),y=me((m-d)/3.3)||1,w=h*7+u.length;t.as(Tn,w,150,0,()=>{for(let S=0;S<32;S++){let _=p[S],b=p[(S+1)%32],v=x[(S+1)%32],M=x[S];t.quad([_[0],d,_[1]],[b[0],d,b[1]],[v[0],m,v[1]],[M[0],m,M[1]],8364240,[S,0,S+1,y])}})}t.metal(()=>{for(let u=0;u<16;u++){let h=(u+.5)/16*tt,d=[];for(let[m,g]of[...o.slice(0,5),[73,8.5]])d.push([n+U(h)*(g+.25),m,i+B(h)*(g+.25)]);t.tube(d,.36,14674166,5,.26);let f=[];for(let[m,g]of[[79,7],[98,5.9]])f.push([n+U(h)*(g+.2),m,i+B(h)*(g+.2)]);t.tube(f,.24,14674166,5,.18)}},.6);for(let[u,h]of[[74,17]]){t.metal(()=>{t.cyl(n,u-4.4,i,h*.46,h*.9,2.6,10465484,40),t.cyl(n,u-1.8,i,h*.9,h,1.8,13030118,40),t.cyl(n,u,i,h,h,.5,15134201,40),t.cyl(n,u+4.2,i,h*.84,h*.7,.7,13687788,40),t.cyl(n,u+4.9,i,h*.7,h*.3,1.5,11977948,40)},.55),t.lit(1.5,()=>t.cyl(n,u+.5,i,h*.62,h*.62,3.7,16768164,32,!1),0),t.lit(5,()=>{for(let f=0;f<48;f++){let m=f/48*tt;t.box(n+U(m)*h*.965,u-1,i-B(m)*h*.965,h*.1,.34,.16,f%3?16767386:9431551,-m)}}),t.lit(3.4,()=>t.cyl(n,u-1.86,i,h*.93,h*.93,.12,9428223,48),0);for(let f=0;f<24;f++){let m=f/24*tt;s.halos.push([n+U(m)*h,u-.8,i-B(m)*h,4.4,f%3?16763008:8378623])}let d=[];for(let f=0;f<=48;f++){let m=f/48*tt;d.push([n+U(m)*h*.97,u+1.55,i-B(m)*h*.97])}t.metal(()=>{t.tube(d,.05,14200944,5);for(let f=0;f<48;f++){let m=f/48*tt;t.bar([n+U(m)*h*.97,u+.5,i-B(m)*h*.97],[n+U(m)*h*.97,u+1.55,i-B(m)*h*.97],.03,14200944,3)}},.6)}t.metal(()=>t.cyl(n,97.4,i,6.1,5.2,8.2,11977948,32),.5),t.lit(2.4,()=>{for(let u=0;u<24;u++){let h=u/24*tt;t.box(n+U(h)*5.75,99.4,i+B(h)*5.75,.8,3.6,.2,16768164,h)}},0);for(let u of[97.3,105.2])t.metal(()=>t.cyl(n,u,i,6.5,6.5,.5,15134201,32),.6);{let u=s.hollow,h=112,d=14.5,f=(g,p,x=64)=>{let y=[];for(let w=0;w<=x;w++){let S=w/x*tt;y.push([n+U(S)*g,p,i+B(S)*g])}return y};u.metal(()=>u.tube(f(d,h),.95,15226396,12),.45),u.lit(4,()=>u.tube(f(d,h-1.02),.16,16756848,6),0),u.lit(4,()=>u.tube(f(d+.98,h),.13,16751184,6),0),u.metal(()=>{for(let g=0;g<8;g++){let p=(g+.5)/8*tt;u.bar([n+U(p)*4.4,h-3.4,i+B(p)*4.4],[n+U(p)*(d-.6),h-.2,i+B(p)*(d-.6)],.3,14674166,6)}},.5);let m=[[d-.5,h-1],[12.4,h-6],[10.4,h-11],[8.9,h-16],[8.2,h-20]];u.lit(1.7,()=>{for(let g=1;g<m.length;g++)for(let p=0;p<20;p++){let[x,y]=m[g-1],[w,S]=m[g],_=g%2?0:.5;for(let b of[-.5,.5]){let v=(p+_)/20*tt,M=(p+_+b)/20*tt;u.bar([n+U(v)*x,y,i+B(v)*x],[n+U(M)*w,S,i+B(M)*w],.09,15398143,3)}}},0);for(let g=0;g<16;g++){let p=g/16*tt;s.halos.push([n+U(p)*d,h,i+B(p)*d,6,16751189])}}{t.metal(()=>t.cyl(n,133,i,2.6,3.6,3.2,13030118,20),.6),t.lit(2.1,()=>t.at(new Kt(7.4,40,28),n,142,i,16747066),0);for(let[d,f]of[[0,0],[0,K/2],[K/2,0]])t.at(new an(7.4*1.004,.17,6,56),n,142,i,3807760,d,f);for(let d of[-1,1])t.at(new an(7.4*.76,.17,6,44),n+d*7.4*.655,142,i,3807760,0,K/2);s.halos.push([n,142,i,34,16751184]),t.metal(()=>t.cyl(n,142+7.4,i,.3,.1,5,14674166,8),.6),t.lit(12,()=>t.cyl(n,142+7.4+5,i,.4,.4,.9,16726832,8),2),s.halos.push([n,142+7.4+5.6,i,12,16734792])}let l=Nr.arena;for(let u=0;u<4;u++){let h=u*K/2,d=10.6,f=2.5,m=f*l.ratio,g=14;s.signs.as(9,190,1,0,()=>{for(let p=0;p<g;p++){let x=(p/g-.5)*m/d,y=((p+1)/g-.5)*m/d,w=[n+U(h+x)*d,i+B(h+x)*d],S=[n+U(h+y)*d,i+B(h+y)*d];s.signs.quad([w[0],37,w[1]],[S[0],37,S[1]],[S[0],37+f,S[1]],[w[0],37+f,w[1]],16777215,[lt(l.uv[0],l.uv[2],p/g),l.uv[1],lt(l.uv[0],l.uv[2],(p+1)/g),l.uv[3]])}})}for(let u=0;u<5;u++)t.cyl(n,u*.32,i,22-u*1.3,22-u*1.3,.32,u%2?9080996:10133684,48);for(let u=0;u<12;u++){let h=(u+.5)/12*tt;t.metal(()=>t.cyl(n+U(h)*20.4,0,i+B(h)*20.4,.12,.08,7,2765904,6)),t.quad(...[[-.9,3],[.9,3],[.9,6.6],[-.9,6.6]].map(([d,f])=>[n+U(h)*20.4+B(h)*d,f,i+B(h)*20.4-U(h)*d]),u%2?13119546:2379944),t.lit(6,()=>t.at(new Kt(.2,8,6),n+U(h)*20.4,7.1,i+B(h)*20.4,16767392)),s.halos.push([n+U(h)*20.4,7.1,i+B(h)*20.4,2.4,16760944])}for(let u of[-1,1])t.metal(()=>t.box(n+u*2.1,0,i-15.6,.3,74,.3,10135748));for(let u=6;u<74;u+=6)t.metal(()=>t.box(n,u,i-15.6,4.4,.18,.3,10135748));t.lit(4,()=>{for(let u=4;u<74;u+=2.4)for(let h of[-1,1])t.box(n+h*2.1,u,i-15.8,.12,.5,.12,12576511)}),t.box(n,0,i-15.4,10,6.2,5,5596555),t.box(n,6.2,i-15.4,11,.5,6,13030118),t.lit(2.6,()=>t.box(n,.2,i-18,4.4,4.6,.1,16769700));for(let u of[-1,1])t.lit(1.8,()=>t.box(n+u*3.7,1,i-17.94,1.9,3.4,.1,16765076));s.beams.push(...[0,1,2,3].map(u=>({x:n+U(u*K/2+.6)*19,y:1,z:i+B(u*K/2+.6)*19,h:250,r:9,a:u*1.7,v:.11+.03*u,c:[.5,.68,1]})))}function y0(s,t,e){let n=new sn(1,.06,1,20,1,!0);n.translate(0,.5,0);let i=new ce({transparent:!0,depthWrite:!1,side:ze,blending:vn,uniforms:{...t.u},vertexShader:"varying vec2 vUv;varying vec3 vN,vE,vC;uniform float uLamps;void main(){vUv=uv;vC=instanceColor*uLamps;vec4 w=instanceMatrix*vec4(position,1.);vN=normalize(mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));vE=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec2 vUv;varying vec3 vN,vE,vC;void main(){float f=abs(dot(normalize(vN),vE));gl_FragColor=vec4(vC*pow(f,2.2)*pow(max(0.,1.-vUv.y),1.6)*.16,1.);}"}),r=new Mn(n,i,e.length),o=new Ge;return e.forEach((c,a)=>r.setColorAt(a,new qt(...c.c))),r.frustumCulled=!1,r.renderOrder=33,s.add(r),c=>{e.forEach((a,l)=>{o.position.set(a.x,a.y,a.z),o.rotation.set(.34+.2*U(c*a.v+a.a),a.a+c*a.v*.8,0,"YXZ"),o.scale.set(a.r,a.h,a.r),o.updateMatrix(),r.setMatrixAt(l,o.matrix)}),r.instanceMatrix.needsUpdate=!0}}var{acos:b0}=Math;function S0(s,t,e,n){let i=lt(.62,.37,e),r=t*i,o=r*lt(.43,.38,e),c=lt(.3,.05,e),a=lt(.6,.78,e);if(s<i){let g=s/i,p=g<.15?c*(1-g/.15):g>.5?-a*Si((g-.5)/.5):0;return{z:o-r*g,y:p>0?.17*n*U(p):0,a:p,down:1}}let l=(s-i)/(1-i),u=-r/i*(1-i),h=l*l,d=h*l,f=(2*d-3*h+1)*(o-r)+(d-2*h+l)*u+(3*h-2*d)*o+(d-h)*u,m=l<.18?lt(-a,-a*1.12,l/.18):l<.7?lt(-a*1.12,.02,Si((l-.18)/.52)):lt(.02,c,Si((l-.7)/.3));return{z:f,y:n*(lt(.05,.24,e)*U(K*Math.pow(l,lt(.75,.62,e)))+.17*U(ft(0,m))*Ce(.75,1,l)),a:m,down:ft(1-Ce(0,.22,l),Ce(.62,1,l))}}var zu=(s,t,e=1)=>s*(t<1.9?.35+.235*t:lt(.8,1.32,kt((t-1.9)/1.8)))*e;function M0(s,t=1){let e=s.bones,n=[e[7],e[10]],i=[e[8],e[11]],r=[e[9],e[12]],o=s.tall/1.75,c=dt(i[0][1]-n[0][1],i[0][2]-n[0][2]),a=dt(r[0][1]-i[0][1],r[0][2]-i[0][2]),l=(c+a)*.9965,u=de(i[0][2]-n[0][2],n[0][1]-i[0][1]),h=de(r[0][2]-i[0][2],i[0][1]-r[0][1]),d=n[0][1],f=r[0][1],m=r[0][2],g={ph:Math.random()*tt,v:0,hip:0,lean:0,w:0,run:0,turn:0};return function(x,y,w,S=0,_=0){g.v+=(w-g.v)*mt(1,y*11);let b=mt(.75,Rt(S)*.22),v=ft(g.v,b),M=w<0?-1:1;g.run+=(Ce(1.75,2.7,g.v)-g.run)*mt(1,y*7),g.w+=(Ce(.06,.55,v)-g.w)*mt(1,y*10);let A=g.run,T=g.w,E=zu(s.tall,ft(v,.35),t);g.ph=(g.ph+y*v*M/E*tt)%tt;let R=(g.ph/tt%1+1)%1,C=B(g.ph),I=U(g.ph),D=[S0(R,E,A,o),S0((R+.5)%1,E,A,o)],F=(.02+.045*kt(g.v/1.4)+.13*A)*T,O=0,X=D.map(at=>{let V=-at.a,Q=B(V),ht=U(V),It=at.y+f*Q+.13*o*ht,ot=at.z+f*ht-.13*o*Q+.13*o*.35,Mt=d-(It+wn(ft(.01,l*l-ot*ot)));return O=ft(O,ft(0,Mt)*at.down),{y:It,z:ot,a:at.a}}),q=A*.04*o*-B(2*(g.ph-.18*tt)),Y=-T*(ft(O,.012+A*.05)-q);g.hip+=(Y-g.hip)*mt(1,y*26);let nt=g.hip+_;x[0].position.y+=g.hip,x[0].position.x+=T*.017*I*o*(1-A*.6),x[0].rotation.x+=F,x[0].rotation.y+=-T*C*(.075+.05*A),x[0].rotation.z+=T*I*.04*(1-A*.4);for(let at of[0,1]){let V=X[at],Q=at?10:7,ht=V.z,It=d+g.hip-V.y,ot=mt(l,dt(ht,It)),Mt=de(ht,It),re=b0(kt((c*c+ot*ot-a*a)/(2*c*ot),-1,1)),wt=b0(kt((a*a+ot*ot-c*c)/(2*a*ot),-1,1)),Vt=-(Mt+re-u),Qt=-(Mt-wt-h)-Vt;x[Q].rotation.x+=T*(Vt-F),x[Q].rotation.y+=-x[0].rotation.y*T*.9,x[Q].rotation.z+=-x[0].rotation.z*T,x[Q+1].rotation.x+=T*Qt,x[Q+2].rotation.x+=T*(-V.a-Vt-Qt)}x[1].rotation.y+=T*C*(.17+.16*A),x[1].rotation.z+=-T*I*.05,x[1].rotation.x+=T*(.015*B(g.ph*2)+A*.05);let ut=T*lt(mt(.42,.13+.15*v),.8,A);for(let[at,V,Q,ht]of[[3,4,1,C],[5,6,-1,-C]])x[at].rotation.x+=ut*ht-.05*T-A*.12,x[at].rotation.z+=Q*(.02*T+.05*A),x[at].rotation.y+=-Q*A*.28,x[V].rotation.x+=-T*lt(.16+.2*ft(0,-ht),1.5+.25*-ht,A);return x[2].rotation.y+=-(x[0].rotation.y+x[1].rotation.y)*.8*T,x[2].rotation.z+=-(x[0].rotation.z+x[1].rotation.z)*.8*T,x[2].rotation.x+=-(F+A*.05)*.85,g.lean+=(kt(S*.045*mt(2,g.v),-.16,.16)-g.lean)*mt(1,y*5),x[0].rotation.z+=g.lean,{w:T,run:A,phase:g.ph,left:R<.05,p:R}}}var sy=.93,w0=.5,ry=1.4,T0=1.12;function oy(s){let t=[],e=(f,m,g)=>{let p=new Ne;p.soft=!1,g(p);let x=p.geo();t.push([x,f,m])},i=(f,m=.68)=>[new Fs(f.map(p=>new pt(...p)),14),m],r=s===1?[[.24,.56],[.2,.78],[.145,1],[.165,1.2],[.16,1.36],[.085,1.45],[.05,1.47]]:[[.185,.72],[.175,.86],[.155,1.02],[.182,1.22],[.17,1.36],[.09,1.45],[.05,1.47]];e(0,0,f=>{let[m,g]=i(r);f.at(m,0,0,0,16777215,0,0,0,1,1,g),f.tube([[0,1.43,.08],[0,1.1,.125],[0,.8,.12]],.006,13158600,3),f.box(0,1.41,0,.2,.05,.15,14211288)}),s===2&&e(0,3,f=>{f.box(.2,.84,-.02,.09,.3,.26,16777215),f.tube([[.2,1.12,-.02],[.08,1.44,.02],[-.12,1.24,.1]],.012,16777215,4)});for(let[f,m,g]of[[1,1,2],[-1,3,4]])e(m,1,p=>p.tube([[f*.09,sy,0],[f*.092,.72,.006],[f*.094,w0-.03,.01]],.092,16777215,8,.062)),e(g,1,p=>p.tube([[f*.094,w0+.03,.01],[f*.095,.3,-.004],[f*.096,.09,0]],.063,16777215,7,.045)),e(g,3,p=>{p.box(f*.097,0,.045,.095,.055,.27,6316136),p.box(f*.097,.05,0,.09,.06,.15,7368824)});for(let[f,m,g]of[[1,5,6],[-1,7,8]])e(m,0,p=>{p.tube([[f*.165,ry,0],[f*.2,1.28,-.004],[f*.215,T0-.02,-.008]],.058,16777215,7,.047)}),e(g,0,p=>p.tube([[f*.215,T0+.02,-.008],[f*.22,.98,.012],[f*.222,.9,.02]],.047,16777215,6,.04)),e(g,2,p=>p.at(new Kt(.042,7,6),f*.223,.85,.028,16777215,0,0,0,.8,1.35,1));e(0,2,f=>{f.cyl(0,1.42,0,.05,.045,.13,16777215,7),f.at(new Kt(.1,12,10),0,1.6,.008,16777215,0,0,0,.92,1.2,1.02),f.at(new Kt(.018,5,4),0,1.585,.11,16777215)}),s===0&&e(0,3,f=>f.at(new Kt(.113,12,8,0,tt,0,K*.52),0,1.625,-.014,16777215,-.3,0,0,.98,1.02,1.06)),s===1&&e(0,3,f=>{f.at(new Kt(.116,12,9,0,tt,0,K*.6),0,1.62,-.018,16777215,-.42,0,0,1,1.05,1.06),f.at(new Li(.075,.16,4,9),0,1.47,-.075,16777215,.14,0,0,1.2,1,.62)}),s===2&&e(0,3,f=>{f.cyl(0,1.655,0,.19,.185,.018,16777215,16),f.cyl(0,1.67,0,.112,.1,.12,16777215,14),f.at(new Kt(.108,10,6,0,tt,K*.3,K*.3),0,1.6,-.016,5259320)}),s===3&&e(0,3,f=>{for(let m=0;m<26;m++){let g=m*2.4,p=1-m/26*1.1,x=wn(ft(0,1-p*p));p<.35&&B(g)>.35||f.at(new pn(.052,0),U(g)*x*.1,1.62+p*.1,B(g)*x*.1-.014,16777215)}}),e(9,4,f=>{for(let g=0;g<10;g++){let p=g/10*tt,x=(g+1)/10*tt;f.tri([U(p)*.62,1.98,B(p)*.62],[U(x)*.62,1.98,B(x)*.62],[0,2.24,0],[0,0],[1,0],[.5,1],g%2?16777215:14737632),f.tri([U(x)*.62,1.98,B(x)*.62],[U(p)*.62,1.98,B(p)*.62],[0,2.2,0],[0,0],[1,0],[.5,1],9474192)}f.bar([0,1,.06],[0,2.28,0],.011,4210760,4)});let o=new fe,c=["position","normal","uv","aCol","aMat"],a=t.reduce((f,[m])=>f+m.attributes.position.count,0),l=[],u=0,h={position:new Float32Array(a*3),normal:new Int8Array(a*4),uv:new Float32Array(a*2),aCol:new Uint8Array(a*4),aMat:new Uint8Array(a*4)},d=new Float32Array(a*2);for(let[f,m,g]of t){let p=f.attributes.position.count;for(let x of c)h[x].set(f.attributes[x].array,u*f.attributes[x].itemSize);for(let x=0;x<p;x++)d.set([m,g],(u+x)*2);for(let x of f.index.array)l.push(x+u);u+=p}return o.setAttribute("position",new ee(h.position,3)),o.setAttribute("normal",new ee(h.normal,4,!0)),o.setAttribute("uv",new ee(h.uv,2)),o.setAttribute("aCol",new ee(h.aCol,4,!0)),o.setAttribute("aMat",new ee(h.aMat,4)),o.setAttribute("aLimb",new ee(d,2)),o.setIndex(l),o}function A0(s,t,e,n){We(19);let{scene:i}=s,r=Object.keys(bn),o=[],c=[],a=new qt,l={value:0};for(let d=0;d<4;d++){let f=Math.ceil(n/4),m=oy(d),g=t.skin("LITE");g.uniforms.uUmb=l,g.uniforms.uClock=t.u.uTime,g.vertexShader=g.vertexShader.replace("attribute vec4 aCol,aMat;",`attribute vec4 aCol,aMat;attribute vec2 aLimb;attribute vec3 aCoat,aLeg,aFace,aHair;attribute vec3 aGait;uniform float uClock,uUmb;
  vec3 swing(vec3 p,float y,float a){float c=cos(a),s=sin(a);p.y-=y;p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);p.y+=y;return p;}vec3 swingN(vec3 n,float a){float c=cos(a),s=sin(a);return vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c);}`).replace("vec3 p=position,n=normal;",`vec3 p=position,n=normal;{float l=aLimb.x,ph=aGait.x+uClock*aGait.y,sd=l>4.5?(l<6.5?0.:3.14159):(l<2.5?0.:3.14159),q=ph+sd,on=aGait.z,s=sin(q),c=cos(q);
   if(l>.5&&l<4.5){float th=-on*(.40*c-.04)-on*.16*max(0.,-s)*max(0.,.4+c),kn=on*(.10+1.02*pow(max(0.,sin(q-3.5)),1.5)+.16*max(0.,sin(q)));if(l==2.||l==4.){p=swing(p,.5,kn);n=swingN(n,kn);}p=swing(p,.93,th);n=swingN(n,th);}
   else if(l>4.5&&l<8.5){float a=on*.42*c+.03,e=-.16-on*.24*(.5-.5*c);float hold=uUmb*step(6.5,l);a=mix(a,-.35,hold);e=mix(e,-1.75,hold);if(l==6.||l==8.){p=swing(p,1.12,e);n=swingN(n,e);}p=swing(p,1.4,a);n=swingN(n,a);}
   else if(l>8.5){p=mix(vec3(-.2,1.1,.2),p+vec3(-.1,0.,.06),uUmb);p*=step(.02,uUmb);}
   p.y+=on*(.022*cos(2.*ph)-.02);p.x+=on*.014*sin(ph);}`).replace("vC=aCol;","vC=aCol;vC.rgb*=aLimb.y<.5?aCoat:aLimb.y<1.5?aLeg:aLimb.y<2.5?aFace:aLimb.y<3.5?aHair:aCoat*.7+.3;");let p=new Mn(m,g,f),x=(S,_,b)=>{let v=new Float32Array(f*3);for(let M=0;M<f;M++)a.set(Jt(_)),a.getRGB(a,dn),v.set([a.r,a.g,a.b],M*3);m.setAttribute(S,new Ze(v,3))};x("aCoat",[10107694,3428492,14264410,4161390,8211088,15327440,2371662,11884079,6126255,9054280,3107402,4868696]),x("aLeg",d===1?[2761264,3811888,1842216]:[1843768,2896720,5919040,3158072,4872826]),x("aFace",[5913128,8015928,11040853,14198912,4861986,15253664,9067068]),x("aHair",d===2?[3811876,6965812,2764864,9054762]:[1709074,2890772,4861984,9067050,1052692]);let y=new Float32Array(f*3),w=[];for(let S=0;S<f;S++){let _=r[(o.length*3+d)%8],b=z(.8,1.4),v=z(.92,1.08),M={m:p,i:S,key:_,e:z()>.5?1:-1,off:z(2.75,3.5),s:z(16,e[_]-10),v:b*(z()>.5?1:-1),h:v,look:d,yaw:0,wait:0};M.yaw=-ve(_)+(M.v>0?K:0),o.push(M),w.push(M),y.set([z(tt),b/zu(1.75*v,b)*tt,1],S*3)}m.setAttribute("aGait",new Ze(y,3)),p.frustumCulled=!1,p.layers.enable(we),i.add(p),c.push(p)}let u=new Ge,h=!0;return{walkers:o,umb:l,step(d,f,m,g){l.value+=(m-l.value)*mt(1,f*1.6);for(let p of o){let x=e[p.key]-(p.key==="court"||p.key==="city"?11:p.key==="sacramento"?9:4);p.s+=p.v*f,(p.s>x&&p.v>0||p.s<15.5&&p.v<0)&&(p.v=-p.v);let[y,w]=yt(p.key,p.s,p.e*p.off),S=0;if(g){let M=y-g.x,A=w-g.z,T=dt(M,A);T<1.5&&(S=(1.5-T)*(p.e*p.off>g.side?1:-1)*.7)}p.dodge=(p.dodge||0)+(S-(p.dodge||0))*mt(1,f*4);let _=-ve(p.key)+(p.v>0?K:0);p.yaw+=Le(_-p.yaw)*mt(1,f*3.4);let[b,v]=yt(p.key,p.s,p.e*p.off+p.dodge);p.x=b,p.z=v,u.position.set(b,0,v),u.rotation.set(0,p.yaw,0),u.scale.setScalar(p.h),u.updateMatrix(),p.m.setMatrixAt(p.i,u.matrix)}for(let p of c)p.instanceMatrix.needsUpdate=!0;h=!1},show(d){for(let f of c)f.count=xe(f.instanceMatrix.count*d)}}}function E0(s,t,e=22){We(71);let n=new Ne,i=[];n.soft=!1,n.at(new Kt(.075,10,8),0,.115,0,9147304,.12,0,0,.85,.82,1.5),n.at(new Kt(.036,8,6),0,.205,.095,5925514),n.at(new sn(.026,.04,.09,7),0,.165,.075,5933690,.5),n.at(new Ns(.011,.034,5),0,.203,.142,2761760,K/2),n.box(0,.1,-.15,.075,.014,.13,5923446);for(let p of[-1,1])n.bar([p*.024,.06,.01],[p*.024,0,.016],.005,13134426,3);let r=n.n;for(let p of[-1,1])n.quad([p*.05,.15,.09],[p*.05,.15,-.09],[p*.34,.155,-.12],[p*.3,.155,.03],11121092),n.quad([p*.05,.149,-.09],[p*.05,.149,.09],[p*.3,.154,.03],[p*.34,.154,-.12],6976136);let o=n.n,c=n.geo(),a=new Float32Array(o);for(let p=r;p<o;p++)a[p]=c.attributes.position.array[p*3]>0?1:-1;c.setAttribute("aWing",new ee(a,1));let l=new Float32Array(e);c.setAttribute("aFly",new Ze(l,1));let u=t.skin("LITE");u.uniforms.uClock=t.u.uTime,u.vertexShader=u.vertexShader.replace("attribute vec4 aCol,aMat;","attribute vec4 aCol,aMat;attribute float aWing,aFly;uniform float uClock;").replace("vec3 p=position,n=normal;","vec3 p=position,n=normal;if(aWing!=0.){float a=aFly*(.25+.95*sin(uClock*26.+float(gl_InstanceID)*1.7))*aWing,x=abs(p.x)-.05;float fold=1.-aFly;p.x=aWing*(.05+x*mix(.1,cos(a),aFly));p.y+=x*sin(a*aWing)*aFly-fold*x*.12;p.z-=fold*x*.5;}");let h=new Mn(c,u,e);h.frustumCulled=!1,h.layers.enable(we),s.scene.add(h);let d=[[2.8,8.6],[-6.8,7.4],[9.6,-1.4],[-9.2,-3.4],[1.6,-10.4],[7.4,7.6]],f={at:0,c:[...d[0]],up:0,t:0},m=Array.from({length:e},(p,x)=>{let y=x*2.4,w=wn(x/e)*2.1;return{ox:U(y)*w,oz:B(y)*w,x:d[0][0]+U(y)*w,y:0,z:d[0][1]+B(y)*w,yaw:z(tt),ph:z(tt),d:z(.5)}}),g=new Ge;return{flock:f,step(p,x,y,w){if(!f.up&&w&&dt(y.x-f.c[0],y.z-f.c[1])<3.1){let S=f.at;for(;S===f.at;)S=xe(z(d.length));f.from=[...f.c],f.at=S,f.up=1,f.t=0,s.sound?.("wings")}f.up&&(f.t+=x,f.t>7.4&&(f.up=0,f.c=[...d[f.at]])),m.forEach((S,_)=>{let b=0;if(f.up){let A=kt((f.t-S.d)/6.2),T=A*A*(3-2*A),E=d[f.at],R=A*tt*1.15+_*.13,C=U(A*K)*(6.5+_%4),I=lt(f.from[0]+S.ox,E[0]+S.ox,T)+U(R)*C,D=lt(f.from[1]+S.oz,E[1]+S.oz,T)+B(R)*C-C*(1-A)*.6,F=U(Math.min(1,A*1.06)*K)**.8*(6.4+_%5*.7);A>0&&A<1&&(S.yaw=de(I-S.x,D-S.z)),S.x=I,S.z=D,S.y=ft(0,F),b=A>0&&A<.985?1:0}else{S.ph+=x,U(S.ph*.7+_)>.25&&(S.x+=U(S.yaw)*x*.16,S.z+=B(S.yaw)*x*.16,S.yaw+=U(S.ph*1.3+_*2)*x*1.4);let A=S.x-f.c[0],T=S.z-f.c[1];A*A+T*T>6.6&&(S.yaw=de(-A,-T))}l[_]+=(b-l[_])*mt(1,x*9);let v=!f.up&&U(S.ph*2.1+_*1.7)>.55?.75:0;S.pk=(S.pk||0)+(v-(S.pk||0))*mt(1,x*9),g.position.set(S.x,S.y,S.z),g.rotation.set(S.pk,S.yaw,0,"YXZ"),g.scale.setScalar(1.15),g.updateMatrix(),h.setMatrixAt(_,g.matrix)}),h.instanceMatrix.needsUpdate=!0,c.attributes.aFly.needsUpdate=!0}}}function C0(s,t,e){let n=new xs;n.setAttribute("position",new Zt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let i=new Float32Array(e*4);We(5);for(let a=0;a<e*4;a++)i[a]=z();n.setAttribute("aSeed",new Ze(i,4)),n.instanceCount=e;let r={...t.u,uKind:{value:0},uAmount:{value:0},uSide:{value:pe()}},o=new ce({transparent:!0,depthWrite:!1,uniforms:r,vertexShader:`attribute vec4 aSeed;uniform float uTime,uKind,uAmount;varying vec2 v;varying vec3 vW;varying float vA,vS;void main(){v=position.xy;vS=aSeed.w;vec3 box=uKind<.5?vec3(20.,16.,20.):vec3(22.,13.,22.),vel=uKind<.5?vec3(1.1,-19.-5.*aSeed.w,.5):uKind<1.5?vec3(.5,-1.25-.9*aSeed.w,.3):vec3(.9,-.85-.6*aSeed.w,.4);
  vec3 p=aSeed.xyz*box+vel*uTime;if(uKind>.5)p.xz+=vec2(sin(uTime*(.7+aSeed.w)+aSeed.x*40.),cos(uTime*(.6+aSeed.z)+aSeed.y*40.))*(uKind<1.5?.35:.8);vec3 c=cameraPosition+vec3(0.,1.5,0.);p=mod(p-c+box*.5,box)-box*.5+c;vec3 to=normalize(cameraPosition-p);vec4 q;
  if(uKind<.5){vec3 d=normalize(vel),r=normalize(cross(d,to));q=vec4(p+r*position.x*.0075+d*position.y*.36,1.);}else{vec3 r=normalize(cross(vec3(0.,1.,0.),to)),up=cross(to,r);float a=uTime*(uKind<1.5?.4:2.2)*(aSeed.w-.5)*3.+aSeed.x*6.28,k=uKind<1.5?.022+.03*aSeed.w:.045+.03*aSeed.w;vec2 o=vec2(position.x*cos(a)-position.y*sin(a),position.x*sin(a)+position.y*cos(a)*(uKind<1.5?1.:.35+.65*abs(sin(uTime*2.+aSeed.z*20.))));q=vec4(p+(r*o.x+up*o.y)*k,1.);}
  vW=q.xyz;float dist=length(p-cameraPosition);vA=smoothstep(.3,1.4,dist)*smoothstep(11.5,7.,dist)*step(aSeed.w*.9+aSeed.x*.1,uAmount)*step(.02,p.y);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`varying vec2 v;varying vec3 vW;varying float vA,vS;uniform float uKind;${Qe}void main(){if(vA<.01)discard;float r=length(v);vec3 l=uSkyUp*1.3+uSunCol*.25+street(vW,vec3(0.,1.,0.))*1.5;vec4 c;if(uKind<.5)c=vec4(l*1.1+.03,(1.-abs(v.x))*(1.-abs(v.y))*.55);else if(uKind<1.5)c=vec4(l*1.25+.06,smoothstep(1.,.35,r)*.95);else{if(length(v*vec2(1.,1.7)+vec2(0.,.2*v.x*v.x))>.92)discard;vec3 a=uKind<2.5?mix(vec3(1.,.55,.68),vec3(1.,.82,.87),vS):mix(vec3(.85,.22,.05),vec3(1.,.62,.12),vS);c=vec4(a*(l*1.05+.05),1.);}gl_FragColor=vec4(c.rgb,c.a*vA);}`}),c=new jt(n,o);return c.frustumCulled=!1,c.renderOrder=40,c.visible=!1,s.add(c),{u:r,set(a,l){c.visible=l>.01,l>.01&&(r.uKind.value=a),r.uAmount.value=l}}}function R0(s,t,e){let i=e.length*7,r=new Float32Array(i*3),o=new Float32Array(i*3);e.forEach(([u,h,d,f],m)=>{for(let g=0;g<7;g++)r.set([u,h,d],(m*7+g)*3),o.set([f,g/7+m*.37%1,(m*7+g*3.1)%6.28],(m*7+g)*3)});let c=new fe;c.setAttribute("position",new ee(r,3)),c.setAttribute("aS",new ee(o,3));let a=new ce({transparent:!0,depthWrite:!1,uniforms:{...t.u,uPx:{value:900}},vertexShader:"attribute vec3 aS;uniform float uTime,uPx;varying vec3 vW;varying float vA,vR;void main(){float t=fract(uTime*(.2/(.35+aS.x*.4))+aS.y),h=aS.x;vec3 p=position+vec3(sin(aS.z+t*3.+uTime*.3)*h*.34*t,t*h*2.2,cos(aS.z*1.7+t*2.6)*h*.34*t);vW=p;vA=smoothstep(0.,.18,t)*(1.-t)*(1.-t);vR=aS.z+t;vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(uPx*h*(.42+t*1.5)*1.25/-m.z,uPx*.4);}",fragmentShader:`varying vec3 vW;varying float vA,vR;${wi}${Qe}void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;if(r>1.)discard;float a=vA*pow(max(0.,1.-r),1.5)*(.55+.6*ns(p*7.+vR*5.));vec3 l=uSkyUp*.9+uSunCol*.3+street(vW,vec3(0.,1.,0.))*1.25;gl_FragColor=vec4(l,a*mix(.38,.16,uDay));}`}),l=new Hn(c,a);return l.frustumCulled=!1,l.renderOrder=41,s.add(l),a}function I0(s,t,e,n=26){let i=e.length*n,r=new Float32Array(i*3),o=new Float32Array(i);We(15),e.forEach(([u,h,d],f)=>{for(let m=0;m<n;m++){let g=z(tt),p=wn(z())*d;r.set([u+U(g)*p,z(.35,2.4),h+B(g)*p],(f*n+m)*3),o[f*n+m]=z()}});let c=new fe;c.setAttribute("position",new ee(r,3)),c.setAttribute("aS",new ee(o,1));let a=new ce({transparent:!0,depthWrite:!1,blending:vn,uniforms:{...t.u,uPx:{value:900}},vertexShader:"attribute float aS;uniform float uTime,uPx,uDay,uSnow;varying float vA;void main(){float t=uTime*.35+aS*60.;vec3 p=position+vec3(sin(t)+sin(t*.37)*1.4,sin(t*1.3)*.4,cos(t*.8)*1.2);vA=pow(max(0.,sin(uTime*(.8+aS)+aS*90.)),3.)*(1.-uDay)*(1.-uSnow);vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*.13/-m.z,1.5,40.);}",fragmentShader:"varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;gl_FragColor=vec4(vec3(.85,1.,.35)*(pow(max(0.,1.-r),3.)+smoothstep(.25,.1,r)*2.)*vA*1.6,1.);}"}),l=new Hn(c,a);return l.frustumCulled=!1,l.renderOrder=34,s.add(l),a}function P0(s,t,{many:e=6,sparks:n=150,tail:i=5}={}){let r=e*n*i,o=new Float32Array(r*4),c=new Float32Array(r*2);We(88);for(let x=0;x<e;x++)for(let y=0;y<n;y++){let w=1-(y+.5)/n*2,S=wn(1-w*w),_=y*2.39996,b=z(.86,1.06),v=z();for(let M=0;M<i;M++){let A=(x*n+y)*i+M;o.set([U(_)*S*b,w*b,B(_)*S*b,v],A*4),c.set([x,M/i],A*2)}}let a=new fe;a.setAttribute("position",new ee(new Float32Array(r*3),3)),a.setAttribute("aD",new ee(o,4)),a.setAttribute("aK",new ee(c,2));let l=Array.from({length:e},()=>new ye(0,0,0,-99)),u=Array.from({length:e},()=>new ye(1,1,1,1)),h=new ce({transparent:!0,depthWrite:!1,blending:vn,uniforms:{...t.u,uPx:{value:900},uAt:{value:l},uTint:{value:u}},vertexShader:`attribute vec4 aD;attribute vec2 aK;uniform float uTime,uPx;uniform vec4 uAt[${e}],uTint[${e}];varying vec3 c;void main(){int s=int(aK.x+.5);vec4 A=uAt[s],K=uTint[s];float t=uTime-A.w-aK.y*.16,life=2.9;vec3 d=aD.xyz;if(K.w>1.5&&K.w<2.5)d=normalize(vec3(d.x,d.y*.16,d.z));if(K.w>2.5)d*=.45+.55*step(.5,aD.w);float e=1.-exp(-t*2.1);vec3 p=A.xyz+d*e*30.;p.y-=t*t*1.9;float f=t<0.?0.:pow(max(0.,1.-t/life),1.4);f*=t>1.2?.55+.45*sin(uTime*31.+aD.w*80.):1.;c=mix(vec3(1.),K.rgb,smoothstep(0.,.35,t))*f*(1.-aK.y*.8)*(t<.12?3.:1.);vec4 m=viewMatrix*vec4(p,1.);gl_Position=f>0.?projectionMatrix*m:vec4(2.,2.,2.,1.);gl_PointSize=clamp(uPx*.62*(1.-aK.y*.6)/-m.z,1.6,26.);}`,fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;gl_FragColor=vec4(c*(pow(max(0.,1.-r),2.)*2.2+smoothstep(.4,.1,r)*3.),1.);}"}),d=new Hn(a,h);d.frustumCulled=!1,d.renderOrder=35,d.layers.enable(we),d.visible=!1,s.add(d);let f=0,m=0,g=0,p=[[1,.32,.2],[1,.74,.25],[.35,.75,1],[.55,1,.5],[1,.45,.85],[.75,.5,1],[1,.95,.8]];return{mat:h,burst(x,y,w,S){let _=f++%e,b=Jt(p);l[_].set(x,y,w,S),u[_].set(...b,1+Math.floor(z(3))),d.visible=!0},show(x){g=ft(g,x)},step(x,y,w){if(g>0&&(m-=y)<0){m=z(.25,1.15),g--;let S=z(tt),_=z(55,125);this.burst(U(S)*_,z(66,104),-Math.abs(B(S)*_)*(z()>.25?1:-1),x),w?.()}!g&&d.visible&&l.every(S=>x-S.w>4)&&(d.visible=!1)},get busy(){return g}}}function L0(s,t,e=80){let n=new xs,i=new sn(.42,.3,.92,10,3,!0);n.setAttribute("position",i.attributes.position),n.setAttribute("uv",i.attributes.uv),n.setIndex(i.index);let r=new Float32Array(e*4);We(66);for(let l=0;l<e;l++)r.set([z(),z(),z(),z()],l*4);n.setAttribute("aS",new Ze(r,4)),n.instanceCount=e;let o={value:0},c=new ce({side:ze,transparent:!0,uniforms:{...t.u,uOn:o},vertexShader:"attribute vec4 aS;uniform float uTime,uOn;varying vec2 v;varying vec3 vW;varying float vA;void main(){v=uv;float T=70.+aS.w*30.,t=fract(uTime/T+aS.x),a=aS.y*6.283+t*1.3+sin(t*9.+aS.z*8.)*.12,r=mix(6.+aS.z*22.,34.+aS.z*120.,t);vec3 o=vec3(sin(a)*r,1.5+t*(78.+aS.w*50.),-cos(a)*r);o.x+=sin(uTime*.4+aS.x*30.)*.8;float k=1.+aS.w*.5,q=sin(uTime*.7+aS.y*20.)*.14;vec3 p=position*k;p=vec3(p.x*cos(q)-p.y*sin(q),p.x*sin(q)+p.y*cos(q),p.z);vW=p+o;vA=smoothstep(0.,.03,t)*smoothstep(1.,.88,t)*step(aS.z,uOn);gl_Position=vA>0.?projectionMatrix*viewMatrix*vec4(vW,1.):vec4(2.,2.,2.,1.);}",fragmentShader:`varying vec2 v;varying vec3 vW;varying float vA;${Qe}void main(){float f=.85+.15*sin(uTime*6.+vW.x);vec3 c=mix(vec3(1.,.52,.14)*3.3,vec3(1.,.26,.08)*1.1,smoothstep(.0,.95,v.y))*f*(1.-.18*step(.92,fract(v.x*10.)));gl_FragColor=vec4(air(c,vW),vA);}`}),a=new jt(n,c);return a.frustumCulled=!1,a.renderOrder=22,a.layers.enable(we),a.visible=!1,s.add(a),{set(l){o.value=l,a.visible=l>.005}}}var ay=`varying vec2 vUv;varying vec3 vW;uniform sampler2D a,b;uniform vec4 ra,rb;uniform vec2 grid;uniform float mixT;${Qe}
 vec3 pic(vec2 u){vec2 q=floor(u*grid)/grid+.5/grid;float w=step(1.-mixT*1.15,u.y+fract(sin(q.x*91.7)*437.5)*.12);return mix(texture2D(a,ra.xy+u*ra.zw).rgb,texture2D(b,rb.xy+u*rb.zw).rgb,w);}
 void main(){vec3 c=pic(vUv);vec2 f=fract(vUv*grid)-.5,px=fwidth(vUv*grid);float near=1.-smoothstep(.12,.45,max(px.x,px.y)),dot_=mix(1.,smoothstep(.52,.2,length(f))*1.7,near*.75);float roll=1.+.05*sin(vUv.y*9.-uTime*1.6);
 gl_FragColor=vec4(c*dot_*roll*mix(1.75,1.05,uDay),1.);${An}}`,ly=s=>{try{let t=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});t.canvas.width=t.canvas.height=12,t.drawImage(s,0,0,12,12);let e=t.getImageData(0,0,12,12).data,n=0;for(let i=0;i<e.length;i+=4)n+=e[i]*.3+e[i+1]*.59+e[i+2]*.11;return n/144<62}catch{return!1}};function D0(s,t,{disk:e,low:n}){let i=s.solid,r=Pn.filter(a=>a.h>a.w*1.1&&(a.r||a.b)),o=[],c=ln(128,222,(a,l,u)=>{let h=a.createLinearGradient(0,0,l,u);h.addColorStop(0,"#ff7a3a"),h.addColorStop(.5,"#c02a6a"),h.addColorStop(1,"#1c2a8a"),a.fillStyle=h,a.fillRect(0,0,l,u),a.fillStyle="#fff",a.font="800 26px Manrope, Arial",a.save(),a.translate(l/2+9,u-14),a.rotate(-K/2),a.fillText("ELEVENLIGHT",0,0),a.restore()});for(let a of[0,1,3,5]){let{am:l}=s.corners[a],u=3.3,h=5.75,d=5.75,[f,m]=Be(l,16.75),g=-l,p=U(g),x=B(g);i.box(f-p*.16,d-.14,m-x*.16,u+.3,h+.28,.26,1316383,g),i.metal(()=>{for(let b of[-1,1]){i.box(f+x*b*(u/2+.12)-p*.1,d-.2,m-p*b*(u/2+.12)-x*.1,.1,h+.4,.36,9071164,g);for(let v of[.6,h-.5])i.bar([f+x*b*1.1-p*.2,d+v,m-p*b*1.1-x*.2],[f+x*b*.7-p*1.4,d+v-.3,m-p*b*.7-x*1.4],.06,1316383,4)}for(let b of[-.24,h+.08])i.box(f-p*.1,d+b,m-x*.1,u+.36,.16,.4,9071164,g)},.6);let y={...t.u,a:{value:c},b:{value:c},ra:{value:new ye(0,0,1,1)},rb:{value:new ye(0,0,1,1)},grid:{value:new pt(108,188)},mixT:{value:0}},w=new jt(new In(u,h),new ce({uniforms:y,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:ay}));w.position.set(f,d+h/2,m),w.rotation.y=g,w.layers.enable(we),s.scene.add(w),o.push({u:y,ar:u/h,n:a*3,next:.4+a*.9,going:!1});let[S,_]=Be(l,14.4);t.lights.push([S,_,7,16763040,1]),s.halos.push([f+p*.4,d+h/2,m+x*.4,6.5,16758928])}!e&&r.length&&s.anim.push((a,l)=>{for(let u of o){if(u.going){if(u.u.mixT.value+=l*1.1,u.u.mixT.value>=1){let h=u.u.a.value;u.u.a.value=u.u.b.value,u.u.ra.value.copy(u.u.rb.value),u.u.mixT.value=0,u.going=!1,h!==c&&h.dispose()}continue}if((u.next-=l)<0&&!u.busy){u.next=8.5,u.busy=!0;let h=r[u.n++%r.length];es($s(h)).then(d=>{if(ly(d.image)){d.dispose(),u.next=.1;return}let f=h.w/h.h;f>u.ar?u.u.rb.value.set((1-u.ar/f)/2,0,u.ar/f,1):u.u.rb.value.set(0,(1-f/u.ar)*.6,1,f/u.ar),u.u.b.value=d,u.going=!0}).catch(()=>{}).finally(()=>u.busy=!1)}}});for(let[a,l,u,h]of[[2,"marigoldUp",7.4,5.4],[4,"karaokeUp",6,5.6],[6,"noodlesUp",6,5.6],[7,"hotelUp",5.4,5.8]]){let{am:d}=s.corners[a],[f,m]=Be(d,17.1),g=[B(d),U(d)],p=ii([f-g[0]*2,m-g[1]*2],[f+g[0]*2,m+g[1]*2]);Gi(s,l,p,2,h,u,{z:.3})}for(let[a,l]of[[7,"elevenlight"],[2,"exam"]]){let{am:u,h}=s.corners[a],[d,f]=Be(u,19.6),m=[B(u),U(u)],g=ii([d-m[0]*3,f-m[1]*3],[d+m[0]*3,f+m[1]*3]);Ur(s,l,g,3,h-.3,l==="exam"?1.2:1.9)}}function N0(s,t){let e=n0(),n=["GOOD EVENING, ELEVENLIGHT",`${Pn.length} PHOTOS ARE HANGING OVER ${t0.length} STREETS`,e?`YOU HAVE LIT ${e} ${e===1?"BULB":"BULBS"} SO FAR`:"OPEN ONE AND ITS BULB STAYS LIT","WHY NOT STRIVE FOR PERFECTION?","TONIGHT AT AUCTION: LOT NO. 11 IS SOLD","THE GATE IS OPEN TONIGHT","NO. 11 IS UP AT THE RIM AGAIN","THE TRAIN STOPS AT ELEVENLIGHT CENTRAL","THERE IS ALWAYS ROOM AT THE LUNCH TABLE"].join("   \u2605   ")+"   \u2605   ",i=document.createElement("canvas").getContext("2d");i.font="800 44px Manrope, Arial";let r=mt(8192,Math.ceil(i.measureText(n).width)),o=ln(r,64,(h,d,f)=>{h.fillStyle="#120806",h.fillRect(0,0,d,f),h.font="800 44px Manrope, Arial",h.textBaseline="middle",h.fillStyle="#ffae3a",h.fillText(n,0,f/2+3,d)});o.wrapS=Ki;let c=new ce({uniforms:{...t.u,map:{value:o}},vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D map;${Qe}void main(){vec2 g=vec2(${(r/3.2).toFixed(1)},20.),u=vec2(vUv.x+uTime*${(105/r).toFixed(6)},vUv.y),q=(floor(u*g)+.5)/g;vec3 t=texture2D(map,q).rgb;vec2 f=fract(u*g)-.5,px=fwidth(vUv*g);float d=mix(1.,smoothstep(.5,.24,length(f))*1.6,1.-smoothstep(.2,.6,max(px.x,px.y)));gl_FragColor=vec4((t*2.7*step(.12,t.r)+vec3(.012,.008,.006))*d*mix(1.,.6,uDay),1.);${An}}`}),a=.62,l=a*r/64,u=4.86;for(let h=0;h<8;h++){let{am:d}=s.corners[h],f=[],m=[],g=[],p=16,x=0,y;for(let _=0;_<=p;_++){let b=_/p,v=d+(.5-b)*.225,M=17.02-.62*U(b*K)**1.4+.3*(1-U(b*K)),A=Be(v,M);y&&(x+=dt(A[0]-y[0],A[1]-y[1])),y=A,f.push(A[0],u,A[1],A[0],u+a,A[1]),m.push(-x/l,0,-x/l,1),_&&g.push(_*2-2,_*2,_*2+1,_*2-2,_*2+1,_*2-1)}let w=new fe;w.setAttribute("position",new Zt(f,3)),w.setAttribute("uv",new Zt(m,2)),w.setIndex(g);let S=new jt(w,c);S.layers.enable(we),s.scene.add(S),c.side=ze}}function U0(s,t){let e=s.geo(),n=e.attributes.position.array,i=e.attributes.normal.array,r=e.attributes.aCol.array,o=e.attributes.aMat.array,c=n.length/3,a=new Float32Array(c*3),l=new qt;for(let h=0;h<c;h++){l.setRGB(r[h*4]/255,r[h*4+1]/255,r[h*4+2]/255,dn);let d=o[h*4]===Mu?null:t(n[h*3],n[h*3+1],n[h*3+2],i[h*4]/127,i[h*4+1]/127,i[h*4+2]/127),f=o[h*4+1]/16;a[h*3]=l.r*(d?d[0]:f),a[h*3+1]=l.g*(d?d[1]:f),a[h*3+2]=l.b*(d?d[2]:f)}e.setAttribute("color",new ee(a,3));let u=new jt(e,new Rn({vertexColors:!0}));return u.visible=!1,u.frustumCulled=!1,u}function F0(){let s=new Ne,t=15326402,e=7225126,n=3809560,i=13146693,r=2312090,o=1.31;s.soft=!1,s.box(0,.84,0,8.4,.06,2.62,2830149);for(let u=0;u<9;u++)s.box(-4+u,.9,0,.9,.012,.62,u%2?8004658:9055290);s.box(0,2.92,0,8.4,.06,2.62,t);for(let u=-4;u<=4;u++)s.box(u*1.03,2.88,0,.07,.05,2.6,i);for(let u of[-1,1]){s.box(0,.9,u*o,8.4,.46,.08,e);for(let h=-3;h<=3;h++)s.box(h*1.17,.97,u*(o-.045),.94,.3,.02,8736815);s.box(0,1.35,u*(o-.08),8.4,.05,.2,i),s.box(0,2.62,u*o,8.4,.32,.08,t),s.box(0,2.59,u*(o-.05),8.4,.035,.05,i);for(let h of[-3.09,-1.03,1.03,3.09])s.box(h,1.4,u*o,.22,1.24,.08,t),s.box(h,1.4,u*(o-.045),.12,1.2,.02,e),s.bar([h,2.1,u*(o-.04)],[h,2.16,u*(o-.16)],.012,i),s.lit(3.4,()=>s.cyl(h,2.12,u*(o-.17),.06,.04,.12,16768166,10));for(let h of[-4.12,-2.06,0,2.06,4.12])for(let[d,f,m]of[[-1,1.4,1],[1,1.4,1],[-1,2.6,-1],[1,2.6,-1]]){let p=h+d*(h&&Math.abs(h)>4,.92),x=p-d*.17,y=f+m*.17,w=u*(o-.035),S=[0,0,-u];for(let _=0;_<5;_++){let b=v=>[x+d*.17*U(v/5*K/2),y-m*.17*B(v/5*K/2),w];s.tri([p,f,w],b(_),b(_+1),[0,0],[0,0],[0,0],t,S,S,S),s.tri([p,f,w],b(_+1),b(_),[0,0],[0,0],[0,0],t,S,S,S),s.bar(b(_),b(_+1),.011,i,4)}}s.lit(4.6,()=>s.box(0,2.88,u*.72,7.7,.025,.13,16770230));for(let h of[.86,1.04,1.2])s.bar([-4.1,2.56,u*h],[4.1,2.56,u*h],.014,i,6);for(let h=-3;h<=3;h++)s.bar([h*1.17,2.56,u*.84],[h*1.17,2.64,u*1.27],.014,i,5);for(let[h,d,f,m]of u>0?[[-2.6,.66,.24,8006692],[2.1,.52,.2,3103306],[3.2,.6,.26,11565626]]:[[-3.3,.6,.25,2902650],[-1.2,.7,.22,10119732],[.5,.5,.27,6956088],[2.4,.64,.22,4212303]]){s.box(h,2.575,u*1.03,d,f,.34,m);for(let g of[-.3,.3])s.box(h+g*d,2.575,u*1.03,.03,f+.008,.35,n)}for(let[h,d]of[[-1.5,1],[1.5,-1],[-1.66,-1],[1.66,1],[-3.98,1],[3.98,-1]]){let f=u*.76,m=.9;s.box(h+d*.25,.9,f,.4,.3,m*.94,n),s.box(h+d*.27,1.2,f,.5,.13,m,r),s.box(h+d*.02,1.28,f,.11,.88,m,r);for(let g of[-.3,0,.3])s.box(h+d*.078,1.34,f+g,.012,.74,.012,1520244);s.box(h+d*.082,1.86,f,.012,.27,.46,15854816),s.bar([h+d*.02,2.17,f-m/2],[h+d*.02,2.17,f+m/2],.022,i,6),s.bar([h+d*.5,1.32,f-m/2],[h+d*.5,1.32,f+m/2],.012,i,5),s.box(h+d*.26,1.5,f-u*m/2,.42,.05,.05,e)}}for(let u of[-4.18,4.18]){let h=u>0?-1:1;s.box(u,.9,0,.06,2.02,2.62,t),s.box(u+h*.03,.9,0,.03,.48,2.6,e),s.box(u+h*.05,.9,0,.04,1.86,.78,e),s.box(u+h*.075,1.78,0,.012,.72,.46,1450815),s.box(u+h*.09,1.72,.3,.03,.16,.03,i)}for(let u of[-1.58,1.58])for(let h of[-1,1])s.bar([u,.9,h*.3],[u,2.9,h*.3],.02,i,8);for(let u of[-1,1]){s.bar([-4.1,2.7,u*.36],[4.1,2.7,u*.36],.016,i,6);for(let h=-7;h<=7;h++){if(h%3===0)continue;let d=h*.5;s.box(d,2.5,u*.36,.025,.2,.008,15260868),s.at(new an(.055,.01,6,16),d,2.45,u*.36,16052196)}}s.box(.2,1.44,1.02,.62,.025,.42,9065779),s.bar([.2,1.44,.95],[.2,1.2,1.24],.014,i),s.cyl(.36,1.465,1.06,.034,.044,.13,8829018,14),s.cyl(.36,1.595,1.06,.047,.045,.014,16184042,14),s.bar([.37,1.6,1.06],[.385,1.7,1.05],.005,16184042,5);for(let[u,h]of[[.02,.3],[.09,-.16]])s.box(u,1.466,.96,.15,.003,.07,h>0?16760922:16050384,h);let c=U0(s,(u,h,d,f,m,g)=>{let p=.13+.1*ft(0,m);for(let x of[-1,1]){let y=2.9-h,w=x*.72-d,S=dt(y,w)+.001;p+=.95*ft(0,(m*y+g*w)/S*.86+.14)/(.55+S)*(Math.abs(u)<4?1:.7)}return[p,p*.84,p*.62]}),a=new Ne;a.soft=!1;for(let u of[-1,1])for(let h of[2*o-.72,2*o+.72])a.box(0,2.87,u*h,7.7,.02,.13,16777215);let l=new jt(a.geo(),new Rn({color:new qt(.12,.09,.055),transparent:!0,depthWrite:!1,blending:vn}));return l.renderOrder=40,l.frustumCulled=!1,c.add(l),c}function O0(){let s=new Ne,t=13672522,e=4.35,n=-6.02,i=1.95;s.soft=!1;let r=(c,a,l)=>[e+B(c)*a,n+l,U(c)*a];for(let c=0;c<13;c++){let a=-i+.075+(c+.5)*(2*i-.15)/13,l=Math.sqrt(ft(.01,i*i-a*a));s.box(e+l/2,n-.05,a,l,.05,.27,c%2?8015153:8803898)}let o=(c,a,l,u)=>{let h=[];for(let d=0;d<=28;d++)h.push(r(-K/2+d/28*K,c,a));s.tube(h,l,u,8)};o(i,1.02,.035,t),o(i,.55,.016,t),o(i,.12,.016,t),o(i+.02,-.04,.05,3424350);for(let c=0;c<=10;c++){let a=-K/2+c/10*K;if(s.bar(r(a,i,0),r(a,i,1.02),c%5?.013:.028,t,6),c<10){let l=[],u=a+K/10;for(let h=0;h<=8;h++){let d=h/8;l.push(r(a+(u-a)*d,i+.03,1-.14*4*d*(1-d)))}s.tube(l,.005,1712176,3);for(let h of[.2,.5,.8]){let d=r(a+(u-a)*h,i+.03,.965-.56*h*(1-h));s.lit(9,()=>s.at(new Kt(.024,8,6),...d,16765073))}}}{let c=r(-.95,1.5,0);s.bar(c,[c[0],c[1]+1.02,c[2]],.03,3424350,8),s.cyl(c[0],c[1],c[2],.17,.1,.05,3424350,14);let a=[B(-.95)*.34,.09,U(-.95)*.34],l=[c[0],c[1]+1.12,c[2]];s.bar([l[0]-a[0],l[1]-a[1],l[2]-a[2]],l,.036,t,12),s.bar(l,[l[0]+a[0],l[1]+a[1],l[2]+a[2]],.052,t,12),s.at(new Kt(.055,12,8),...l,3424350)}return U0(s,(c,a,l,u,h,d)=>{let f=3.6-c,m=-4.4-a,g=dt(f,m,l)+.01,p=.13+.09*ft(0,h)+1.05*ft(0,(u*f+h*m-d*l)/g*.8+.2)/(.7+g);return[p,p*.8,p*.58]})}var ia=[-1,0,1,1,3,1,5,0,7,8,0,10,11],[na,z0,ra,Dc,W0,sa,Bu,B0,cy,gw,k0,hy,xw]=ia.map((s,t)=>t),q0={Prince:{eye:["#5a3a26","#1f120b"],size:.74,y:.42,brow:"#120c0a",browH:.53,thick:1.35,mouth:"warm",dark:1}};function G0(s,t){let e=q0[s],n=1024;return ln(n,n,i=>{let r=h=>(h/.74+.5)*n,o=h=>n-(h-.03)/.8*n,c=n/.78,a=e.dark?"#0d0807":"#1b1212";if(i.lineCap="round",i.lineJoin="round",!e.dark)for(let h of[-1,1]){let d=i.createRadialGradient(r(h*.2),o(.3),0,r(h*.2),o(.3),c*.075);d.addColorStop(0,"#f0806c44"),d.addColorStop(1,"#f0806c00"),i.fillStyle=d,i.fillRect(0,0,n,n)}for(let h of[-1,1]){i.save(),i.translate(r(h*.153),o(e.y)),i.scale(h*c*.1*lt(1,e.size,.62),c*.1*e.size);let d=e.sharp||0,f=()=>{i.moveTo(-.86,.2),i.bezierCurveTo(-.72,-.62,-.1,-1.02+d*.12,.42,-.86+d*.1),i.bezierCurveTo(.78,-.74+d*.05,1,-.34-d*.1,1.02,-.02-d*.14)},m=()=>{i.bezierCurveTo(.98,.42,.7,.8-d*.1,.2,.86-d*.12),i.bezierCurveTo(-.32,.9-d*.12,-.76,.66,-.86,.2)};if(t){i.strokeStyle=a,i.lineWidth=.2,i.beginPath(),i.moveTo(-.9,.34),i.quadraticCurveTo(.1,.82,1.04,.2),i.stroke(),i.restore();continue}i.beginPath(),f(),m(),i.closePath(),i.fillStyle=e.dark?"#f4eee6":"#fffdfa",i.fill(),i.save(),i.clip();let g=i.createLinearGradient(0,-1,0,.2);g.addColorStop(0,"#5a5f8a66"),g.addColorStop(1,"#5a5f8a00"),i.fillStyle=g,i.fillRect(-1.2,-1.2,2.4,1.5);let p=.06,x=.56-.06*d,y=.86-.06*d,w=i.createLinearGradient(0,-y,0,y);if(w.addColorStop(0,e.eye[1]),w.addColorStop(.45,e.eye[1]),w.addColorStop(1,e.eye[0]),i.fillStyle=w,i.beginPath(),i.ellipse(p,0,x,y,0,0,tt),i.fill(),i.strokeStyle=a,i.lineWidth=.07,i.stroke(),i.fillStyle="#0c0708",i.beginPath(),i.ellipse(p,.02,x*.46,y*.5,0,0,tt),i.fill(),i.fillStyle=e.eye[0]+"cc",i.beginPath(),i.ellipse(p,y*.62,x*.55,y*.2,0,0,tt),i.fill(),i.fillStyle="#fff",i.beginPath(),i.ellipse(p-.2*h,-.34,.19,.25,0,0,tt),i.fill(),i.beginPath(),i.ellipse(p+.2*h,.38,.085,.1,0,0,tt),i.fill(),i.restore(),i.fillStyle=a,i.beginPath(),i.moveTo(-.94,.24),i.bezierCurveTo(-.78,-.72,-.12,-1.2+d*.1,.44,-1.06+d*.08),i.bezierCurveTo(.86,-.94,1.12,-.5,1.2+(e.lash?.12:0),0-d*.24),i.bezierCurveTo(1.02,-.34,.74,-.68,.4,-.8+d*.1),i.bezierCurveTo(-.08,-.92+d*.12,-.62,-.52,-.84,.2),i.closePath(),i.fill(),e.lash){i.lineWidth=.09,i.strokeStyle=a;for(let[v,M,A,T]of[[1.02,-.3,1.3,-.44],[.86,-.62,1.12,-.84]])i.beginPath(),i.moveTo(v,M),i.lineTo(A,T),i.stroke()}i.strokeStyle=a,i.lineWidth=.06,i.beginPath(),i.moveTo(-.2,.93-d*.12),i.quadraticCurveTo(.5,.96-d*.14,.92,.46),i.stroke(),i.strokeStyle=e.dark?"#2b1810":"#8d5647",i.lineWidth=.05,i.beginPath(),i.moveTo(-.62,-.98),i.quadraticCurveTo(.2,-1.5+d*.1,1,-.98),i.stroke(),i.restore();let S=e.browH,_=(e.thick||.85)*c*.0125,b={grin:0,warm:.004,smirk:-.012,calm:-.004,sly:-.022,none:.002}[e.mouth];i.fillStyle=e.brow,i.beginPath(),i.moveTo(r(h*.052),o(S+b)-_*.2),i.quadraticCurveTo(r(h*.15),o(S+.028)-_,r(h*.262),o(S-.012-b*.6)),i.quadraticCurveTo(r(h*.15),o(S+.012)+_*.5,r(h*.055),o(S+b-.012)+_*.7),i.closePath(),i.fill()}if(i.strokeStyle=e.dark?"#2a150d":"#b3705a",i.lineWidth=c*.006,i.beginPath(),i.moveTo(r(-.018),o(.268)),i.quadraticCurveTo(r(0),o(.258),r(.02),o(.27)),i.stroke(),e.mouth==="none")return;let l=.165,u={grin:.085,warm:.075,smirk:.062,calm:.045,sly:.075}[e.mouth];if(e.mouth==="grin"||e.mouth==="warm"){let h=e.mouth==="warm"?.034:.062,d=e.dark?"#3c1f18":"#8c2c2a";i.fillStyle=d,i.strokeStyle=a,i.lineWidth=c*.006;let f=new Path2D;f.moveTo(r(-u),o(l+.022)),f.quadraticCurveTo(r(0),o(l+.006),r(u),o(l+.022)),f.quadraticCurveTo(r(u*.72),o(l+.012-h),r(0),o(l+.008-h)),f.quadraticCurveTo(r(-u*.72),o(l+.012-h),r(-u),o(l+.022)),f.closePath(),i.fill(f),i.save(),i.clip(f),i.fillStyle="#fff",i.fillRect(r(-u),o(l+.03),r(u)-r(-u),c*(e.mouth==="warm"?.031:.03)),e.mouth==="grin"&&(i.fillStyle="#e8837a",i.beginPath(),i.ellipse(r(0),o(l-.052),c*.05,c*.026,0,0,tt),i.fill()),i.restore(),i.stroke(f),e.dark&&(i.strokeStyle="#8a5a48",i.lineWidth=c*.009,i.beginPath(),i.moveTo(r(-u*.6),o(l-.036)),i.quadraticCurveTo(r(0),o(l-.052),r(u*.6),o(l-.036)),i.stroke())}else i.strokeStyle=e.dark?a:"#7a3a33",i.lineWidth=c*.0085,i.beginPath(),e.mouth==="calm"?(i.moveTo(r(-u),o(l)),i.quadraticCurveTo(r(0),o(l-.006),r(u),o(l+.002))):(i.moveTo(r(-u),o(l+(e.mouth==="sly"?.018:-.002))),i.quadraticCurveTo(r(0),o(l-.028),r(u*1.08),o(l+.026))),i.stroke();if(e.freckles){i.fillStyle="#a8603c66";for(let h=0;h<26;h++){let d=h%2?1:-1,f=h*2.4,m=.012+.05*(h*.618%1);i.beginPath(),i.arc(r(d*(.15+B(f)*m)),o(.3+U(f)*m*.5),c*(.0035+.002*(h%3)),0,tt),i.fill()}}})}var ku="vec3 mood(vec3 w,vec3 n){vec3 l=uSkyUp*1.25+street(w,vec3(0.,1.,0.))*.8+uSunCol*.5*(uDay>.05?shade(w+vec3(0.,.2,0.),vec3(0.,1.,0.)):1.);float b=dot(l,vec3(.3,.55,.15));return mix(vec3(1.),l/max(b,1e-3),.34)*clamp(.74+b*.5,.78,1.3);}",Gu=`#include <common>
 #include <skinning_pars_vertex>`,uy=s=>new ce({side:ze,uniforms:{...s.u},vertexShader:`attribute vec4 aCol;attribute float aKind;varying vec3 vC,vN,vW,vL;varying float vA,vK,vDepth;
 ${Gu}
 void main(){vC=pow(aCol.rgb,vec3(2.2));vA=aCol.a;vK=aKind;
 #include <beginnormal_vertex>
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <begin_vertex>
 #include <skinning_vertex>
 vL=position;vec4 w=modelMatrix*vec4(transformed,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*objectNormal);vec4 m=viewMatrix*w;vDepth=-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec3 vC,vN,vW,vL;varying float vA,vK,vDepth;${Qe}${ku}void main(){vec3 n=normalize(vN),e=normalize(cameraPosition-vW);if(dot(n,e)<0.)n=-n;
 vec3 day=normalize(uSunDir+vec3(0.,.25,0.)+e*.5),l=normalize(mix(vec3(-vW.x*.1+.55,1.35,-vW.z*.1+.1)+e*.95,day*1.6,clamp(uDay*1.4,0.,1.)));float d=dot(n,l)*.5+.5;d*=mix(.62,1.,smoothstep(.2,.75,vA));float skin=step(.5,vK)*step(vK,1.5),hair=step(1.5,vK)*step(vK,2.5),metal=step(2.5,vK);
 float lit=smoothstep(.5,.56,d),mid=smoothstep(.3,.42,d);vec3 dark=mix(vec3(.44,.45,.66),vec3(.70,.52,.55),skin),half_=mix(vec3(.72,.73,.86),vec3(.9,.78,.77),skin);
 vec3 c=vC*mix(mix(dark,half_,mid),vec3(1.,.975,.94),lit);c*=mix(vec3(.55,.5,.66),vec3(1.),smoothstep(.12,.5,vA));
 vec3 h=normalize(l+e);float s=pow(max(dot(n,h),0.),46.);c+=hair*smoothstep(.55,1.,1.-abs(dot(n,h)-.9)*7.)*lit*(vC*.24+.011);c+=metal*(smoothstep(.35,.5,s)*.65+.06);
 float rim=smoothstep(.6,.72,1.-max(dot(n,e),0.))*smoothstep(.45,.7,vA)*(.4+.6*smoothstep(-.2,.6,n.y));c+=rim*(vC*.28+mix(vec3(.035,.055,.10),uSunCol*.06,uDay));
 c*=mix(.16,1.,smoothstep(.10,.24+.012*vDepth,max(dot(n,e),0.)+step(vDepth,4.9)));c*=mood(vW,n);if(uSnow>.01)c=mix(c,vec3(.8,.86,.95)*mood(vW,n),uSnow*hair*smoothstep(.72,.95,n.y)*.7);
 gl_FragColor=vec4(c,1.);${An}}`}),fy=s=>new ce({side:xn,uniforms:{...s.u},vertexShader:`attribute vec4 aCol;varying vec3 vC,vW;varying float vDepth;
 ${Gu}
 void main(){vC=pow(aCol.rgb,vec3(2.2))*.1;
 #include <beginnormal_vertex>
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <begin_vertex>
 #include <skinning_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz;vec4 m=modelViewMatrix*vec4(transformed,1.);vDepth=-m.z;m.xyz+=normalize(normalMatrix*objectNormal)*clamp(.0011*vDepth,.0012,.0065);gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec3 vC,vW;varying float vDepth;${Qe}void main(){gl_FragColor=vec4(vC+vec3(.004,.004,.012),1.);${An}}`}),dy=s=>new ce({transparent:!0,depthWrite:!1,side:ze,stencilWrite:!0,stencilRef:1,stencilFunc:Jh,stencilZPass:$h,uniforms:{...s.u},vertexShader:`varying vec3 vW;uniform vec3 uSunDir;
 ${Gu}
 void main(){
 #include <beginnormal_vertex>
 #include <skinbase_vertex>
 #include <begin_vertex>
 #include <skinning_vertex>
 vec4 w=modelMatrix*vec4(transformed,1.);float h=max(w.y,0.);vec3 d=uSunDir;d.y=max(d.y,.16);w.xz-=d.xz/d.y*h;w.y=.018;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vW;${Qe}void main(){float s=dot(uSunCol,vec3(.33))*max(uSunDir.y,.2),o=dot(uSkyUp+street(vW,vec3(0.,1.,0.)),vec3(.33));gl_FragColor=vec4(0.,0.,.01,s/(s+o+.001)*uShadeOn*.94*shade(vW,vec3(0.,1.,0.)));}`}),py=new fs(1,24).rotateX(-K/2),my=new ce({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float r=length(v);gl_FragColor=vec4(0.,0.,.01,.62*pow(max(0.,1.-r),1.5));}"}),V0=null,H0=null,gy=s=>V0===s?H0:(V0=s,H0={paint:uy(s),line:fy(s),shadow:dy(s)});function xy(s){let t=atob(s.data),e=new Uint8Array(t.length);for(let E=0;E<t.length;E++)e[E]=t.charCodeAt(E);let n=E=>E+3&-4,{n:i,t:r,f:o,ft:c}=s,a=0,l=(E,R,C)=>{let I=new E(e.buffer,a,R);return a+=n(C),I},u=2.4,h=l(Int16Array,i*3,i*6),d=l(Int8Array,i*4,i*4),f=l(Uint8Array,i*4,i*4),m=l(Uint8Array,i*4,i*4),g=l(Uint8Array,i*4,i*4),p=l(Uint16Array,r,r*2),x=l(Int16Array,o*3,o*6),y=l(Uint16Array,o*2,o*4),w=l(Uint16Array,c,c*2),S=l(Uint16Array,s.lt,s.lt*2),_=new Float32Array(i*3),b=new Float32Array(i*3),v=new Float32Array(i);for(let E=0;E<i;E++){for(let R=0;R<3;R++)_[E*3+R]=h[E*3+R]/32767*u,b[E*3+R]=d[E*4+R]/127;v[E]=d[E*4+3]}let M=new fe;M.setAttribute("position",new ee(_,3)),M.setAttribute("normal",new ee(b,3)),M.setAttribute("aCol",new ee(f,4,!0)),M.setAttribute("aKind",new ee(v,1)),M.setAttribute("skinIndex",new ee(new Uint16Array(m),4)),M.setAttribute("skinWeight",new ee(g,4,!0)),M.setIndex(new ee(p,1));let A=new fe;for(let E in M.attributes)A.setAttribute(E,M.attributes[E]);A.setIndex(new ee(S,1));let T=new fe;return T.setAttribute("position",new ee(Float32Array.from(x,E=>E/32767*u),3)),T.setAttribute("uv",new ee(Float32Array.from(y,E=>E/65535),2)),T.setIndex(new ee(w,1)),{g:M,h:T,far:A}}function vy(s,t,e){let n=t.hh,i=t.bones[ra],r=t.chin+q0[s].y*n-i[1],o=.4*n,c=t.hands[1].map((u,h)=>u-t.bones[Bu][h]),a=t.hands[0].map((u,h)=>u-t.bones[W0][h]),l=14265679;s==="Prince"&&e(ra,u=>{let h=o+.012,d=.0275,f=.0195,m=.0385;for(let g of[-1,1]){let p=[[-d,-f*.7],[-d*.96,f],[d*.98,f],[d,f*.2],[d*.8,-f],[-d*.72,-f],[-d,-f*.7]].map(([x,y])=>[g*m+g*x,r+y,h-_y(g*m+g*x)*.9]);u.tube(p,.0019,2368044,6),u.tube([[g*m-d*.55,r+f*.55,h-.001],[g*m-d*.8,r+f*.1,h-.002]],.0013,11117823,4),u.tube([[g*(m+d),r+f*.4,h-.006],[g*.089,r+.008,o-.045],[g*.094,r+.006,-.012]],.0021,2368044,5)}u.tube([[-m+d,r+.004,h],[0,r+.008,h+.003],[m-d,r+.004,h]],.0019,2368044,5)})}var _y=s=>s*s*4;function Nc(s,t,{outline:e=!0}={}){let n=window.CAST[s],{g:i,h:r,far:o}=xy(n),c=gy(t),a=new Fn,l=n.bones.map((C,I)=>{let D=new vr,F=ia[I]<0?[0,0,0]:n.bones[ia[I]];return D.position.set(C[0]-F[0],C[1]-F[1],C[2]-F[2]),D});l.forEach((C,I)=>ia[I]>=0&&l[ia[I]].add(C));let u=new lo(l),h=(C,I=i)=>{let D=new ao(I,C);return D.frustumCulled=!1,a.add(D),D},d=h(c.paint);d.add(l[na]),a.updateMatrixWorld(!0),d.bind(u);let f=e&&h(c.line),m=h(c.shadow,o);f&&f.bind(u,d.bindMatrix),m.bind(u,d.bindMatrix),m.renderOrder=16,d.layers.enable(we);let g=new jt(py,my);g.scale.set(n.tall*.2,1,n.tall*.17),g.position.y=.016,g.renderOrder=15,a.add(g);let p=My(t);vy(s,n,(C,I,D)=>{let F=new Ne;I(F);let O=new jt(F.geo(),p);D&&(O.position.set(...D[0]),O.rotation.x=D[1]),O.frustumCulled=!1,O.layers.enable(we),l[C].add(O)});let y=G0(s),w=G0(s,!0),S=by(t,y),_=new jt(r,S);_.renderOrder=2,_.frustumCulled=!1,_.layers.enable(we),l[ra].add(_);let b=l.map(C=>C.position.clone()),v=n.bones[na][1],M={blink:2+Math.random()*3,look:0,nod:0,act:null,t0:0},A=n.tall<1.6,T=M0(n,1),E={w:0,run:0,p:0};function R(C,I,{speed:D=0,turning:F=0,look:O=0,up:X=0,air:q=0}={}){let Y=l,nt=U(C*1.7+n.tall*9),ut=U(C*.45+n.tall*5);Y.forEach((V,Q)=>{V.rotation.set(0,0,0),Q||V.position.copy(b[0])});for(let[V,Q]of[[Dc,1],[sa,-1]])Y[V].rotation.z=Q*-.04;for(let V of[W0,Bu])Y[V].rotation.x=-.12;E=T(Y,I,D,F);let at=1-E.w;if(Y[na].position.y-=at*.003*(1+nt),Y[na].position.x+=at*.012*ut,Y[na].rotation.z+=at*.02*ut,Y[B0].rotation.z-=at*.02*ut,Y[k0].rotation.z-=at*.02*ut,Y[z0].rotation.x+=at*nt*.012,Y[Dc].rotation.x+=at*.03*nt,Y[sa].rotation.x+=at*.03*nt,M.look+=(kt(O,-1.05,1.05)-M.look)*mt(1,I*4),M.nod+=(kt(X,-.45,.45)-M.nod)*mt(1,I*4),Y[ra].rotation.x+=-M.nod+at*.015*U(C*.8+n.tall*3),Y[ra].rotation.y+=M.look*.72,Y[z0].rotation.y+=M.look*.2*at,q){for(let[V,Q,ht]of[[B0,cy,1],[k0,hy,.55]])Y[V].rotation.x+=-.75*q*ht,Y[Q].rotation.x+=1.15*q*ht;Y[Dc].rotation.z+=.5*q,Y[sa].rotation.z-=.5*q,Y[Dc].rotation.x-=.3*q,Y[sa].rotation.x-=.3*q}return yy(s,Y,C,at,M),M.blink-=I,M.blink<0&&(S.uniforms.map.value=S.uniforms.map.value===y?w:y,M.blink=S.uniforms.map.value===w?.12:1.8+Math.random()*3.6),E}return{root:a,bones:l,pose:R,detail:C=>{f&&(f.visible=C<5.6),m.visible=C<34,g.visible=C<26,d.geometry=C<8.2?i:o},act:C=>{M.act=C,M.t0=0},st:M,tall:n.tall,kid:A,step:C=>{M.t0+=C}}}function yy(s,t,e,n,i){let r=i.act?mt(1,i.t0*4)*n:0,o=U(e*8),c=U(e*1.3);r&&s==="Prince"&&(t[sa].rotation.set(-.55*r,0,-.42*r),t[Bu].rotation.set(-1.95*r,0,(-.2+o*.26)*r))}var by=(s,t)=>new ce({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,uniforms:{...s.u,map:{value:t}},vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D map;${Qe}${ku}void main(){vec4 t=texture2D(map,vUv);if(t.a<.01)discard;gl_FragColor=vec4(t.rgb*mix(vec3(1.),mood(vW,vec3(0.,0.,1.)),.8),t.a);${An}}`}),Sy=null,My=s=>Sy??=new ce({side:ze,uniforms:{...s.u},vertexShader:"attribute vec4 aCol;varying vec3 vC,vN,vW;void main(){vC=pow(aCol.rgb,vec3(2.2));vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vC,vN,vW;${Qe}${ku}void main(){vec3 n=normalize(vN),e=normalize(cameraPosition-vW);if(dot(n,e)<0.)n=-n;vec3 l=normalize(vec3(.5,1.35,.1)+e*.95),h=normalize(l+e);float d=dot(n,l)*.5+.5;vec3 c=vC*mix(vec3(.5,.5,.68),vec3(1.,.97,.94),smoothstep(.45,.52,d))+smoothstep(.4,.55,pow(max(dot(n,h),0.),40.))*.35;gl_FragColor=vec4(c*mood(vW,n),1.);${An}}`});var wy=[],Js=(s,t)=>K-de(s,-t);function X0(s,t,e,{reduce:n,low:i}){let r=(d,f)=>{let m=Nc(d,t,{outline:!i});return s.add(m.root),{name:d,f:m,i:f,x:0,z:0,yaw:0,pace:0,phase:f*1.3,top:m.tall+.07,head:m.tall-.14,talk:!1,after:0}},o=[];wy.forEach(([d,f,m,g],p)=>{let x=r(d,p),y=[-.5,-.17,.17,.5][p],w=5.35,S=ve(f),_=Le(S-y),b=_>0?-3.3:3.3,v=[[U(y)*w,-B(y)*w]];for(let T=1;T<=14;T++){let E=y+_*T/14*.93;v.push([U(E)*6.3,-B(E)*6.3])}v.push(yt(f,10,b),yt(f,mt(m,e[f]-8),b)),Object.assign(x,{v:g,road:a(v),d:0,state:"meet",home:Js(-v[0][0],-v[0][1])});let[M,A]=yt(f,m,0);x.there=Js(M-v.at(-1)[0],A-v.at(-1)[1]),[x.x,x.z]=v[0],x.yaw=x.home,o.push(x)}),((d,f,m,g,p)=>{let x=r(d,f);return Object.assign(x,{x:m,z:g,yaw:p,home:p,spot:[m,g],state:"stay put"}),o.push(x),x})("Prince",4,-3,-2.7,Js(1.5,3));function a(d){let f=d.length>2?new Wn(d.map(p=>new G(p[0],0,p[1])),!1,"centripetal"):null,m=f?f.getPoints((d.length-1)*7).map(p=>[p.x,p.z]):d,g=[0];for(let p=1;p<m.length;p++)g.push(g[p-1]+dt(m[p][0]-m[p-1][0],m[p][1]-m[p-1][1]));return{pts:m,len:g,end:g.at(-1),at(p){let x=1;for(;x<g.length-1&&g[x]<p;)x++;let y=kt((p-g[x-1])/(g[x]-g[x-1]||1));return[lt(m[x-1][0],m[x][0],y),lt(m[x-1][1],m[x][1],y)]}}}let l=26;function u(d,f,m){let g=o.slice(0,4);!n&&g.every(p=>p.state==="meet"&&!p.talk&&!p.after)&&(l-=f,l<0&&(g.forEach((p,x)=>{p.state="out",p.hold=x*.9}),l=20));for(let p of o){if(p.gone){p.f.root.visible=!1;continue}let x=0,y=p.home,w=dt(m.x-p.x,m.z-p.z);p.near=w;let S=C=>mt(x,Math.sqrt(2*2.4*ft(0,C))+.12),_=(C,I,D)=>{let F=S(D);p.pace+=kt(F-p.pace,-5.5*f,3.2*f),p.d=kt(p.d+I*p.pace*f,0,C.end),[p.nx,p.nz]=C.at(p.d)};if(p.after>0&&(p.after-=f)<=0&&(p.after=0,p.f.act(null)),p.lead){let C=w>5.4&&p.d>2;if(x=C?0:3.5,_(p.road2,1,p.road2.end-p.d),C&&p.pace<.3?(y=Js(m.x-p.x,m.z-p.z),p.calls||(p.calls=!0,p.f.act("talk"))):p.calls&&(p.calls=!1,p.f.act(null)),p.d>=p.road2.end-.03){let I=p.lead;p.lead=null,p.calls=!1,p.state="guide",p.home2=Js(I.face[0]-p.nx,I.face[1]-p.nz),I.done()}}else if(p.state==="guide")y=p.home2,!p.talk&&w>9&&(p.state="walk home",p.d=0,p.road2=a([[p.x,p.z],...p.back]));else if(p.state==="walk home")x=p.v*1.25,_(p.road2,1,p.road2.end-p.d),p.d>=p.road2.end-.03&&(p.state=p.spot?"stay put":"meet",p.d=0);else if(!(p.talk||p.after>0||n||p.state==="stay put"))if(p.state==="out"||p.state==="back"){let C=p.state==="out";p.hold>0?p.hold-=f:w<1.1&&m.on?(x=0,_(p.road,C?1:-1,99)):(x=p.v,_(p.road,C?1:-1,C?p.road.end-p.d:p.d),C&&p.d>=p.road.end-.03?(p.d=p.road.end,p.state="stay",p.hold=10+p.i*2):!C&&p.d<=.03&&(p.d=0,p.state="meet")),p.nx===void 0&&([p.nx,p.nz]=p.road.at(p.d))}else p.state==="stay"&&(y=p.there,(p.hold-=f)<0&&(p.state="back",p.hold=0));if(x||(p.pace+=(0-p.pace)*mt(1,f*8)),p.nx!==void 0){let C=p.nx-p.x,I=p.nz-p.z;x&&dt(C,I)>1e-4&&(y=Js(C,I)),p.x=p.nx,p.z=p.nz}let b=Js(m.x-p.x,m.z-p.z);p.talk&&(y=b);let v=Le(y-p.yaw),M=kt(v*(p.lead?8:5),-5.5,5.5);p.yaw+=M*f;let A=w<6.5&&(p.pace<.4||w<3)?Le(b-p.yaw):0,T=w<6.5?de(m.y-p.head,ft(.8,w)):0;p.f.step(f),n&&(p.f.st.blink=9),(w<70||(p.skip=!p.skip))&&p.f.pose(n?0:d,f,{speed:n?0:p.pace,turning:p.pace<.3?M:M*.6,look:Rt(A)<1.5?A:0,up:T}),p.f.root.position.set(p.x,0,p.z),p.f.root.rotation.y=p.yaw,p.f.detail(w);let E=p.x-m.x,R=p.z-m.z;p.f.root.visible=(p.talk||w>1.25)&&(w<4||w<95&&E*m.fx+R*m.fz>w*.25)}}return{list:o,step:u,find:d=>o.find(f=>f.name.toLowerCase()===String(d).toLowerCase()),hit(d){let f=null,m=20,{origin:g,direction:p}=d;for(let x of o){if(x.gone)continue;let y=dt(p.x,p.z)||1e-6,w=((x.x-g.x)*p.x+(x.z-g.z)*p.z)/(y*y);if(w<.2)continue;let S=dt(g.x+p.x*w-x.x,g.z+p.z*w-x.z),_=g.y+p.y*w;S<.34&&_>0&&_<x.top&&w<m&&(f=x,m=w)}return f&&{who:f,d:m}},blocks(d,f,m,g){return o.some(p=>{if(p.gone)return!1;let x=dt(d-p.x,f-p.z);return x<.6&&x<dt(m-p.x,g-p.z)})},talk(d){for(let f of o)f.talk&&f!==d&&(f.talk=!1,f.after=.6);d&&(d.talk=!0,d.after=0,d.f.act("talk"))},hush(){for(let d of o)d.talk&&(d.talk=!1,d.after=1.4)},lead(d,f,m,g,p,x){let y=de(d.x,-d.z),w=dt(d.x,d.z),S=ve(f),_=[[d.x,d.z]],b=Object.keys(e).map(v=>[Rt(Le(y-ve(v))),v]).sort((v,M)=>v[0]-M[0])[0][1];if(b!==f||w<9){w>8.5&&_.push(yt(b,8.2,0));let v=w>8.5?ve(b):y,M=Le(S-v),A=ft(2,Math.round(Rt(M)/.18));for(let T=w>8.5?1:0;T<=A;T++){let E=v+M*T/A;_.push([U(E)*6.6,-B(E)*6.6])}}_.push(yt(f,ft(9,m-1.5),0),yt(f,m,g)),d.back=[yt(f,8.4,0),...[...Array(7)].map((v,M)=>{let A=S+Le((d.i<4?[-.5,-.17,.17,.5][d.i]:0)-S)*(M+1)/7;return[U(A)*(M<6?6.4:5.35),-B(A)*(M<6?6.4:5.35)]})],d.spot&&d.back.push(d.spot),d.road2=a(_),d.d=0,d.talk=!1,d.after=0,d.f.act(null),d.lead={face:p,done:x},d.nx=d.x,d.nz=d.z}}}function Ty(s){let t=new br;return s.forEach(([e,n],i)=>i?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t}var Uc=(s,t,e=.05)=>{let n=new wo(Ty(s),{depth:t,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:2});return n.translate(0,0,-t/2),n};function Vu(){let s=ln(512,256,(t,e,n)=>{let i=t.createLinearGradient(0,0,0,n);i.addColorStop(0,"#8790a6"),i.addColorStop(.45,"#4a5268"),i.addColorStop(1,"#141824"),t.fillStyle=i,t.fillRect(0,0,e,n),t.filter="blur(7px)";for(let[r,o,c,a,l]of[[70,40,46,130,"#fff"],[296,46,56,150,"#f4f7ff"],[366,92,36,80,"#7c869c"],[424,70,34,130,"#98a4bf"],[300,10,150,26,"#fff"],[210,96,16,90,"#aab8dd"]])t.fillStyle=l,t.fillRect(r,o,c,a)});return s.mapping=Gs,s}function Hu(s,t=!0){let e=new Fn,n=new Mr({color:10133675,metalness:1,roughness:.3,envMap:s,envMapIntensity:1.5}),i=new Mr({color:4935771,metalness:1,roughness:.44,envMap:s,envMapIntensity:1.25}),r=(c,a,l,u,h=0,d=0)=>{let f=new jt(c,a);return f.position.set(l,u,h),f.rotation.z=d,e.add(f),f};{let a=[.62,-1.02],l=-5.15,u=.36,h=.2,d=[],f=[],m=(y,w,S)=>{d.push(...y,...w,...S)};for(let y of[1,-1])for(let w of[1,-1]){let S=[0,-.42,h*y],_=[u*w,-.42,.06*y],b=[a[0]*w,a[1],.045*y],v=[0,l,.03*y],M=[0,a[1],h*1.12*y],A=(T,E,R)=>w*y>0?m(T,R,E):m(T,E,R);A(S,M,_),A(_,M,b),A(M,v,b)}let g=new fe;g.setAttribute("position",new Zt(d,3)),g.computeVertexNormals();let p=n.clone();p.side=ze,p.roughness=.2,p.flatShading=!0,r(g,p,0,0);let x=new sn(.035,.012,3.7,6);r(x,i,0,-3,.19),r(x.clone(),i,0,-3,-.19)}for(let c of[1,-1])r(Uc([[0,0],[.3*c,.04],[.74*c,-.46],[.6*c,-.62],[.26*c,-.3]],.2,.035),n,.12*c,-.36);r(new sn(.15,.2,.34,12),i,0,-.2);let o=c=>{for(let a of[-.23,0,.23])r(new Kt(.135,14,10),n,a,c,.05)};o(.08),r(Uc([[-.36,-.36],[.36,-.36],[.36,.36],[-.36,.36]],.3,.06),n,0,.62),r(Uc([[-.2,-.2],[.2,-.2],[.2,.2],[-.2,.2]],.4,.02),i,0,.62);for(let c of[1,-1])for(let[a,l]of[[0,.2],[1,0],[2,-.2]]){let u=new Wn([pe(.34*c,.62+l*.9,0),pe(.86*c,.62+l*.85,0),pe(1.32*c,.62+l*1.25,0),pe((1.8+(a===1?.14:0))*c,.62+l*2.7,0)]);r(new zs(u,18,.088,8),n,0,0);let h=u.getPoint(1),d=u.getTangent(1),f=r(new Ns(.105,.34,8),n,h.x+d.x*.13,h.y+d.y*.13);f.rotation.z=Math.atan2(d.y,d.x)-K/2}for(let c of[1,-1])r(new sn(.09,.09,.62,8),i,1*c,.62,.02);o(1.16),r(new sn(.17,.17,.34,12),i,0,1.42),r(Uc([[-.33,-.33],[.33,-.33],[.33,.33],[-.33,.33]],.26,.05),n,0,1.9,0);for(let c=0;c<4;c++){let a=c*K/2,l=U(a)*.42,u=1.9+B(a)*.42;r(new Kt(.115,10,8),n,l,u);for(let h of[-.55,.55])r(new Kt(.075,8,6),n,l+U(a+h)*.13,u+B(a+h)*.13)}r(new Kt(.12,12,8),i,0,1.9,.17),r(new an(.15,.042,8,20),n,0,2.5).rotation.y=K/2;{let c=new Wn([pe(0,2.6,.1),pe(0,2.95,.24),pe(0,3.22,.1),pe(0,3.22,-.1),pe(0,2.95,-.24),pe(0,2.6,-.1)],!0),a=new zs(c,40,.12,8,!0);a.scale(1.65,1,1),r(a,n,0,0)}if(t){let c=new Wn([pe(-3.6,9.4,-1.2),pe(-2.9,6.6,-.6),pe(-1.35,4.1,-.12),pe(0,3.1,0),pe(1.35,4.1,-.12),pe(2.9,6.6,-.6),pe(3.6,9.4,-1.2)]),a=150,l=c.computeFrenetFrames(a);for(let u of[0,K]){let h=[];for(let d=0;d<=a;d++){let f=d*.62+u,m=c.getPointAt(d/a);h.push(m.addScaledVector(l.normals[d],B(f)*.085).addScaledVector(l.binormals[d],U(f)*.085))}r(new zs(new Wn(h),a*3,.075,6),n,0,0)}}return e}function Y0(s,{still:t=!1,shot:e=!1}={}){let n=new Rr({antialias:!0,alpha:!0,preserveDrawingBuffer:e}),i=new ci,r=new gn(24,1,.1,100),o=Vu(),c=Hu(o);n.setPixelRatio(Math.min(devicePixelRatio,2)),n.toneMapping=Do,n.toneMappingExposure=1.15,c.position.y=.35;let a=new Fn;a.add(c),i.add(a);let l=new gs(16777215,3);l.position.set(-4,6,8);let u=new gs(11124735,2.4);u.position.set(6,2,-5),i.add(l,u),r.position.set(0,.5,28),r.lookAt(0,.25,0);let h=-.42,d=t?0:.35,f=null,m,g=performance.now(),p=()=>{let w=s.clientWidth,S=s.clientHeight;n.setSize(w,S,!1),r.aspect=w/S,r.updateProjectionMatrix()},x=w=>{let S=Math.min(.05,(w-g)/1e3);if(g=w,!s.isConnected){n.dispose(),n.forceContextLoss();return}f||(h+=d*S),a.rotation.set(.04,h,0),n.render(i,r),m=requestAnimationFrame(x)};s.replaceChildren(n.domElement);let y=n.domElement;return y.style.cssText="width:100%;height:100%;cursor:grab",y.setAttribute("role","img"),y.tabIndex=0,y.setAttribute("aria-label","The silver dagger pendant in 3D. Drag, or use the left and right arrow keys, to turn it."),y.addEventListener("pointerdown",w=>{f=[w.clientX,h],y.setPointerCapture(w.pointerId)}),y.addEventListener("pointermove",w=>{f&&(h=f[1]+(w.clientX-f[0])*.011)}),y.addEventListener("pointerup",()=>{f=null,d=0}),y.addEventListener("pointercancel",()=>f=null),y.addEventListener("keydown",w=>{(w.key==="ArrowLeft"||w.key==="ArrowRight")&&(d=0,h+=w.key==="ArrowLeft"?-.2:.2,w.preventDefault())}),new ResizeObserver(p).observe(s),p(),e&&(h=-.38),x(performance.now()),y}var Wu=["table","arrive"],Br=1.62,Ay=2.42,qu={w:"f",arrowup:"f",s:"b",arrowdown:"b",a:"l",d:"r",arrowleft:"tl",arrowright:"tr",shift:"shift",c:"down"},Fc=class{constructor(t){Object.assign(this,{c:t,keys:new Set,hold:0,stick:[0,0],push:0,vx:0,vz:0,spin:0,hop:0,vy:0,bob:0,route:null,pad:null,fall:0,cx:0,cy:0,cz:0,tilt:0})}halt(){this.vx=this.vz=this.push=this.spin=0,this.route=null}release(){this.keys.clear(),this.hold=0,this.stick=[0,0],this.halt()}wish(t){let e=this.keys,n=(e.has("f")?1:0)-(e.has("b")?1:0)+this.hold-this.stick[1],i=(e.has("r")?1:0)-(e.has("l")?1:0)+this.stick[0],r=(e.has("tr")?1:0)-(e.has("tl")?1:0),o=e.has("shift"),c=navigator.getGamepads?.()?.[0];if(c){let l=h=>Rt(h)<.16?0:(Rt(h)-.16)/.84*Math.sign(h);n-=l(c.axes[1]||0),i+=l(c.axes[0]||0),r+=l(c.axes[2]||0)*1.25,this.c.pitch=kt(this.c.pitch-l(c.axes[3]||0)*t*1.4,-1.15,1.3),o||=c.buttons[7]?.pressed||c.buttons[10]?.pressed;let u=[0,2,3,9,1].map(h=>c.buttons[h]?.pressed);this.pad&&u.forEach((h,d)=>{h&&!this.pad[d]&&[()=>this.use(),()=>this.jump(),()=>this.c.focus(),()=>this.c.on.menu?.(),()=>this.c.flight.toggle()][d]()}),this.pad=u}let a=dt(n,i);return a>1&&(n/=a,i/=a),{f:n,s:i,t:r,run:o}}jump(){let t=this.c;if(t.mode==="seat"){t.stand();return}if(t.mode==="walk"){if(this.hop>.001){this.vy<0&&this.hop<.3?this.wait=.2:t.flight.go(6);return}this.vy=4.7,t.on.sound?.("jump")}}use(){let t=this.c,e=t.at(t.w/2,t.h/2)||t.at(t.w*.36,t.h*.48)||t.at(t.w*.64,t.h*.48);e&&t.open(e)}step(t){let e=this.c,{f:n,s:i,t:r,run:o}=this.wish(t),c=Rt(n)+Rt(i)>.02;this.spin+=(r*2.05-this.spin)*mt(1,t*(r?9:14));let a=this.push*(1-Bn(-t*4.4));if(this.push-=a,Rt(this.spin)>.002&&(["walk","seat","wings"].includes(e.mode)?e.yaw+=this.spin*t:e.look&&(e.look[0]+=this.spin*t*.9)),e.mode==="wings")return e.flight.step(t,{f:kt(n+this.push*.22,-1,1),s:i,run:o});if(e.mode==="follow")return this.follow(t);if(e.mode==="seat"){if(Rt(n)>.1||Rt(i)>.1||Rt(this.push)>.3){let v=e.nearest();this.push=0,e.toLine(v)}return}if(e.mode==="tree"){e.u=kt(e.u+(n*t*3.4*(o?1.8:1)+a)/(Hi(e.u).r*Ay),0,ri.length+.3),Object.assign(e,e.onStair()),e.u>=ri.length+.28&&!e.top&&(e.top=!0,e.on.top?.()),e.u<ri.length&&(e.top=!1);let v=kt(e.u|0,0,ri.length-1);v!==e.landing&&(e.landing=v,e.on.landing?.(ri[v])),this.tread(Rt(n*3.4*(o?1.8:1)),t,"wood");return}if(e.mode==="deck"){e.a=Le(e.a+(n*t*3.4+a+i*t*3)/14),Object.assign(e,e.onDeck());return}if(e.mode==="sky"){e.spin+=i*t*.5+a*.05+(e.reduce?0:t*.012),Object.assign(e,e.orbit(e.spin));return}if(e.mode!=="walk")return;let l=U(e.yaw),u=-B(e.yaw),h=0,d=0,f=o?5.7:3.05;c?(this.route=null,h=(l*n-u*i)*f,d=(u*n+l*i)*f):this.route&&([h,d]=this.steer(f*.96));let m=1-Bn(-t*(c||this.route?8.5:11));this.vx+=(h-this.vx)*m,this.vz+=(d-this.vz)*m,!c&&!this.route&&dt(this.vx,this.vz)<.02&&(this.vx=this.vz=0);let g=this.vx*t+l*a,p=this.vz*t+u*a,x=dt(g,p),y=x/ft(t,1e-4);if((this.vy||this.hop>0)&&(this.vy-=t*(this.vy>0?13:17),this.hop=ft(0,this.hop+this.vy*t),this.hop===0&&this.vy<0&&(this.fall=mt(1,-this.vy/7),this.vy=0,e.on.sound?.("land"),this.wait>0&&(this.wait=0,this.jump()))),this.wait=ft(0,(this.wait||0)-t),e.perch!=null){let v=e.flight.floor(e.x,e.z),M=e.perch-v;if(e.perch=e.street(e.x,e.z)?null:v,M>.55&&(e.y-=M,this.hop+=M,this.hop>5.5)){e.flight.go(1.2);return}}this.fall*=Bn(-t*8);let w=e.x>0&&e.z>0?e.upstairs(e.x,e.z):null,S=w&&(e.aloft||!w.deck&&w.ds<-11.6);e.aloft=!!S;let _=S?w.y:e.perch??0;if(!e.with&&Rt(e.y-Br-_)>.002&&(e.y+=(Br+_-e.y)*mt(1,t*(S||e.y>Br+.05?11:3))),x>1e-5){e.with&&dt(e.x-e.with.x,e.z-e.with.z)>4.4&&(e.bye(),e.on.left?.()),this.slide(g,p),e.where();let v=Le(e.yaw-ve(e.line)),M=e.aloft?e.side<0?-3.6:3.6:0,A=e.side-M;if(e.s>5.5&&Rt(i)<.05&&!this.route&&Rt(A)<(M?2.2:2.4)&&(Rt(v)<.6&&!M||Rt(v)>K-.6)){let T=A*mt(1,t*(M?3.4:1.1)*mt(1,y/3)),[E,R]=yt(e.line,0,-T);e.free(e.x+E,e.z+R)&&(e.x+=E,e.z+=R)}e.line==="school"&&e.s>102.4&&Rt(v)<1.2&&(this.halt(),e.on.jump?.("#tree"))}this.speed=(this.speed||0)+(y-(this.speed||0))*mt(1,t*10),e.me||this.tread(this.hop>0?0:this.speed,t,e.line==="quiet"&&e.s>e.E.quiet||e.line==="school"&&e.s>e.E.school+6?"grass":"stone");let b=kt((this.vx*-u+this.vz*l)*-.004,-.012,.012);this.tilt+=(b-this.tilt)*mt(1,t*5),this.body(t,h,d)}tread(t,e,n){if(t<.25){this.sway=(this.sway||0)*Bn(-e*7);return}this.sway=(this.sway||0)+(1-(this.sway||0))*mt(1,e*6);let i=.62+.17*t,r=this.bob;this.bob+=t*e/i*K,xe(this.bob/K)!==xe(r/K)&&this.c.on.sound?.("step",n,mt(1,.4+t*.13))}slide(t,e){let n=this.c,i=n.x,r=n.z,o=dt(t,e),c=ft(1,Math.ceil(o/.16)),a=(l,u,h,d)=>n.free(l,u)&&!n.squad?.blocks(l,u,h,d);for(let l=0;l<c;l++){let u=t/c,h=e/c,d=!1;for(let f of[0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4]){let m=B(f),g=U(f),p=(u*m-h*g)*m,x=(u*g+h*m)*m;if(a(n.x+p,n.z+x,n.x,n.z)){n.x+=p,n.z+=x,d=!0;break}}if(!d){n.free(n.x,n.z)||(n.x+=u,n.z+=h);break}}this.route&&dt(n.x-i,n.z-r)<o*.12&&(this.stuck=(this.stuck||0)+1)>24?this.route=null:dt(n.x-i,n.z-r)>o*.4&&(this.stuck=0)}clear(t,e,n,i){let r=dt(n-t,i-e),o=Math.ceil(r/.35);for(let c=1;c<=o;c++)if(!this.c.free(lt(t,n,c/o),lt(e,i,c/o)))return!1;return!0}goTo(t,e){let n=this.c;if(!n.free(t,e)){let r=null;for(let o=.4;o<2.6&&!r;o+=.4)for(let c=0;c<12;c++){let a=c/12*tt,l=t+U(a)*o,u=e+B(a)*o;if(n.free(l,u)){r=[l,u];break}}if(!r)return!1;[t,e]=r}if(n.mode==="seat"&&n.stand(),n.mode!=="walk")return!1;let i=[[t,e]];if(!this.clear(n.x,n.z,t,e)){let r=(p,x)=>{let y=de(p,-x),w="school",S=9;for(let _ of Object.keys(bn)){let b=Rt(Le(y-ve(_)));b<S&&(S=b,w=_)}return w},c=r(n.x,n.z),a=r(t,e),l=dt(n.x,n.z),u=dt(t,e),h=l>9?ve(c):de(n.x,-n.z),d=u>9?ve(a):de(t,-e),f=Le(d-h),m=ft(1,Math.ceil(Rt(f)/.35)),g=[];if(l>9){let p=l*B(Le(de(n.x,-n.z)-ve(c)));p>10&&g.push(yt(c,p,0))}if(l>9&&c===a&&u>9)g.push(yt(a,u,0));else{for(let p=0;p<=m;p++)g.push([U(h+f*p/m)*7.3,-B(h+f*p/m)*7.3]);u>9&&g.push(yt(a,u-.5,0))}i=[...g,[t,e]]}return this.route=i,this.stuck=0,n.on.mark?.(t,e),this.mark(t,e),!0}steer(t){let e=this.c;for(;this.route.length>1&&(dt(this.route[0][0]-e.x,this.route[0][1]-e.z)<.7||this.clear(e.x,e.z,...this.route[1]));)this.route.shift();let[n,i]=this.route[0],r=n-e.x,o=i-e.z,c=dt(r,o);if(c<.14||this.route.length===1&&c<.3&&dt(this.vx,this.vz)<.4)return this.route=null,[0,0];let a=this.route.length===1?mt(t,c*3.2+.25):t,l=de(r,-o);return!this.eyes&&c>.8&&(e.yaw+=Le(l-e.yaw)*mt(1,1/60*2.6)),[r/c*a,o/c*a]}mark(t,e){if(!this.ring){let n=new Os(.2,.27,40);n.rotateX(-K/2),this.ring=new jt(n,new Rn({color:new qt(3,2,.8),transparent:!0,depthWrite:!1,blending:vn})),this.ring.renderOrder=36,this.c.scene.add(this.ring)}this.ring.position.set(t,.04,e),this.pulse=0}follow(t){let e=this.c,n=e.chase,i=mt(1,t*2.6);if(!n){e.mode="walk";return}let r=n.x-U(n.yaw)*2.7,o=n.z-B(n.yaw)*2.7,c=Rt(e.x)<3.1&&Rt(e.z)<2.1,a=e.x,l=e.z;e.x+=(r-e.x)*i,e.z+=(o-e.z)*i,e.y+=((c?2.35:Br)-e.y)*mt(1,t*3),e.yaw+=Le(de(n.x-e.x,-(n.z-e.z))-e.yaw)*mt(1,t*4),e.pitch+=(de(n.head-.25-e.y,ft(1.4,dt(n.x-e.x,n.z-e.z)))-e.pitch)*mt(1,t*3);let u=dt(e.x-a,e.z-l)/ft(t,1e-4);this.tread(u,t,"stone"),e.where(),this.vx=(e.x-a)/ft(t,1e-4),this.vz=(e.z-l)/ft(t,1e-4),this.body(t,this.vx,this.vz)}body(t,e=0,n=0){let i=this.c,r=i.me;if(!r)return;let o=dt(this.vx,this.vz),c=o>.25?K-de(this.vx,-this.vz):r.yaw,a=Le(c-r.yaw),l=kt(a*9,-9,9);r.yaw+=l*t;let u=i.mode==="wings",h=u?1:kt(this.hop*2.4),d=r.pose(i.t,t,{speed:h>.1?0:o,turning:o<.3?0:l,look:o<.3?kt(Le(K-i.yaw-r.yaw),-1,1):0,up:o<.3?i.pitch*.6:0,air:h});r.step(t),r.root.position.set(i.x,ft(0,i.y-Br)+this.hop,i.z),r.root.rotation.set(u?kt(o/17)*.95:0,r.yaw,u?-i.flight.roll:0,"YXZ"),r.detail(3);let f=xe((d.phase||0)/K);f!==this.foot&&d.w>.5&&!h&&i.on.sound?.("step","stone",mt(1,.35+o*.12)),this.foot=f}view(t){let e=this.c,n=e.mode==="wings",i=n||e.mode==="walk"||e.mode==="follow",r=e.choices.sway&&!e.reduce&&i?n?0:this.sway||0:0;if(this.ring){this.pulse=(this.pulse||0)+.03;let o=this.route?1+.12*U(this.pulse*4):ft(0,1-this.pulse);this.ring.visible=o>.01&&!!(this.route||this.pulse<1),this.ring.scale.setScalar(this.route?o:1+this.pulse),this.ring.material.opacity=this.route?.9:ft(0,1-this.pulse)}if(e.me&&(e.me.root.visible=i&&!e.with),e.me&&i&&!e.with){let o=n?4.6:3.05,c=n?0:.42,a=U(e.yaw)*B(e.pitch),l=U(e.pitch),u=-B(e.yaw)*B(e.pitch),h=B(e.yaw),d=U(e.yaw),f=mt(1.72,e.me.tall*.98)+this.hop*.82+ft(0,e.y-Br),m=y=>[e.x-a*y+h*c,f-l*y+.16,e.z-u*y+d*c];for(;o>.7;){let[y,,w]=m(o);if(n||e.perch!=null||e.aloft||e.free(y,w)||dt(y,w)>14&&this.near(y,w))break;o-=.18}this.d=this.d?lt(this.d,o,o<this.d?.4:.07):o;let[g,p,x]=m(this.d);t.position.set(g,ft(.32,p),x),t.rotation.set(e.pitch-.05,-e.yaw,n?e.flight.roll*.6:0)}else t.position.set(e.x+B(e.yaw)*U(this.bob)*.016*r,e.y+this.hop-this.fall*.12-Rt(U(this.bob))*.034*r+.017*r,e.z+U(e.yaw)*U(this.bob)*.016*r),t.rotation.set(e.pitch+U(this.bob*2)*.0016*r,-e.yaw,n?e.flight.roll:this.tilt+U(this.bob)*.0022*r);e.flight?.dress(t,e.dt||.016),t.updateMatrixWorld()}near(t,e){let n=this.c;for(let[i,r,o]of n.city.walls)if((t-i)**2+(e-r)**2<(o+.2)**2)return!1;return Rt(n.side)<4.9}input(){let t=this.c,e=t.canvas,n=null,i=0,r=new Map,o=()=>{let[a,l]=[...r.values()];return dt(a[0]-l[0],a[1]-l[1])};e.addEventListener("pointerdown",a=>{e.focus({preventScroll:!0}),r.set(a.pointerId,[a.clientX,a.clientY]),e.setPointerCapture(a.pointerId),t.tween&&Wu.includes(t.told)&&t.skip(),n={x:a.clientX,y:a.clientY,far:0,at:performance.now()},r.size===2&&(i=o())}),e.addEventListener("pointermove",a=>{if(!r.has(a.pointerId)){if(a.pointerType==="mouse"&&!t.tween&&performance.now()-(this.peek||0)>60){this.peek=performance.now();let d=e.getBoundingClientRect();e.style.cursor=t.at(a.clientX-d.left,a.clientY-d.top)?"pointer":"grab"}return}if(r.set(a.pointerId,[a.clientX,a.clientY]),r.size===2){let d=o();t.camera?this.zoom(-(d-i)*.08):this.push+=(d-i)*.02,i=d,n=null;return}if(!n)return;let l=a.clientX-n.x,u=a.clientY-n.y;if(n.x=a.clientX,n.y=a.clientY,n.far+=Rt(l)+Rt(u),t.tween)return;let h=t.cam.fov*K/180/t.h*1.25*t.choices.look*(a.pointerType==="touch"?1.25:1);if(t.mode==="sky"){t.spin-=l*.004;return}this.eyes=performance.now(),["tree","deck","ride"].includes(t.mode)?(t.look[0]-=l*h,t.look[1]=kt(t.look[1]+u*h,-1.2,1.3)):(t.yaw-=l*h,t.pitch=kt(t.pitch+u*h,-1.15,1.3))});let c=a=>{if(r.delete(a.pointerId),n&&n.far<9&&performance.now()-n.at<600&&!t.tween&&!t.camera){let l=e.getBoundingClientRect(),u=a.clientX-l.left,h=a.clientY-l.top,d=t.mode==="wings"?null:t.at(u,h);if(t.mode==="wings")t.flight.pick(t.ray(u,h));else if(d&&d.d<(d.who?22:d.it.round?60:34))t.open(d);else if(t.perch!=null){let f=t.ray(u,h);t.flight.go(5),t.flight.pick(f)}else if(t.mode==="walk"||t.mode==="seat"){let f=t.ray(u,h),m=-f.origin.y/f.direction.y;f.direction.y<-.02&&m<46&&(this.eyes=0,this.goTo(f.origin.x+f.direction.x*m,f.origin.z+f.direction.z*m))}}n=null};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",a=>{r.delete(a.pointerId),n=null}),e.addEventListener("wheel",a=>{if(a.preventDefault(),t.tween){Wu.includes(t.told)&&t.skip();return}let l=kt(a.deltaY*(a.deltaMode?18:1),-160,160);if(t.camera)return this.zoom(l*.03);this.route=null,this.push=kt(this.push+l*.0105,-7,7)},{passive:!1}),e.addEventListener("keydown",a=>{if(a.ctrlKey||a.metaKey||a.altKey)return;let l=a.key.toLowerCase();if(t.tween&&Wu.includes(t.told)&&t.skip(),qu[l]){this.keys.add(qu[l]),a.preventDefault();return}a.repeat||(l===" "?(a.preventDefault(),t.mode==="wings"?this.keys.add("up"):this.jump()):l==="f"?t.flight.toggle():l==="q"?t.on.where?.():/^[1-8]$/.test(l)?t.on.jump?.("#elevenlight/"+Object.keys(Zs)[l-1]):l==="t"?t.on.jump?.("#tree"):l==="v"?t.on.jump?.("#elevenlight/sky"):l==="r"?t.on.jump?.("#elevenlight/table"):l==="g"?t.focus():l==="p"?t.on.camera?.():l==="m"||l==="o"?t.on.menu?.():(l==="enter"||l==="e")&&this.use())}),e.addEventListener("keyup",a=>{let l=a.key===" "?"up":qu[a.key.toLowerCase()];l&&this.keys.delete(l)}),e.addEventListener("blur",()=>this.keys.clear()),addEventListener("blur",()=>this.release())}zoom(t){let e=this.c;e.zoom=kt((e.zoom||0)-t,-14,44),e.cam.fov=e.fov-e.zoom,e.cam.updateProjectionMatrix()}};var oa=1.62,Ms=560,Xu=300,Yu=540;function Z0(s,t,e,n=390){let i=e?1024:1536,r=new Di(-Ms,Ms,Ms,-Ms,0,400),o=new ci;r.position.set(0,n,0),r.up.set(0,0,-1),r.lookAt(0,0,0),r.updateMatrixWorld();let c=new ce({side:ze,vertexShader:`varying float vY;void main(){vec4 p=vec4(position,1.);
 #ifdef USE_INSTANCING
 p=instanceMatrix*p;
 #endif
 p=modelMatrix*p;vY=p.y;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:"varying float vY;void main(){float v=clamp(vY/256.,0.,.9999)*65535.,h=floor(v/256.);gl_FragColor=vec4(h/255.,floor(v-h*256.)/255.,0.,1.);}"});for(let m of t){let g=m.isInstancedMesh?new Mn(m.geometry,c,m.count):new jt(m.geometry,c);m.isInstancedMesh&&(g.instanceMatrix=m.instanceMatrix),g.matrixAutoUpdate=!1,m.updateMatrixWorld(),g.matrix.copy(m.matrixWorld),g.frustumCulled=!1,o.add(g)}let a=new nn(i,i),l=new Uint8Array(i*i*4),u=s.getClearColor(new qt),h=s.getClearAlpha();s.setRenderTarget(a),s.setClearColor(0,1),s.clear(),s.render(o,r),s.readRenderTargetPixels(a,0,0,i,i,l),s.setRenderTarget(null),s.setClearColor(u,h);let d=new Uint16Array(i*i);for(let m=0;m<d.length;m++)d[m]=l[m*4]*256+l[m*4+1];for(let m of o.children)m.isInstancedMesh&&(m.instanceMatrix=new Ze(new Float32Array(16),16));a.dispose(),c.dispose();let f=(m,g)=>{let p=xe((m+Ms)/(2*Ms)*i),x=xe((Ms-g)/(2*Ms)*i);return p<0||x<0||p>=i||x>=i?0:d[p+x*i]/65535*256};return{at:f,over(m,g,p=.7){return ft(f(m,g),f(m+p,g),f(m-p,g),f(m,g+p),f(m,g-p))}}}function Ey(s){let t=new Fn,e=[1,-1].map(n=>{let i=new Ne;i.soft=!1;let r=a=>{let l=.18+a*.27;return[n*(.16+2.05*B(l)*(1-a*.05)),.2*U(a*.9)-.02*a,.35+1.5*U(l)*(.55+a*.1)-.55]},o=[n*.12,0,0];for(let a=0;a<5;a++){let l=r(a),u=r(a+1),h=a%2?16182484:15326396;i.tri(o,l,u,[0,0],[1,0],[1,1],h),i.tri(o,u,l,[0,0],[1,1],[1,0],a%2?15260086:14272412)}for(let a=0;a<=5;a++)i.bar(o,r(a),.012,8016432,4);i.lit(3,()=>{for(let a=0;a<=5;a+=1)i.at(new Kt(.026,8,6),...r(a),16765066)},0);let c=new jt(i.geo(),s);return c.layers.enable(we),c.frustumCulled=!1,t.add(c),c});return t.visible=!1,t.set=(n,i,r)=>{for(let[o,c]of[1,-1].entries())e[o].rotation.set(0,c*(1-n)*1.35,c*(-.12+i*.55+.05*U(r*1.7))*n,"YXZ"),e[o].scale.setScalar(.35+.65*n)},t}var Oc=class{constructor(t){this.c=t,this.v=[0,0,0],this.roll=0,this.open=0,this.beat=0,this.lift=0,this.safe=0,this.wings=Ey(t.small),t.scene.add(this.wings)}get on(){return this.c.mode==="wings"}speed(){return dt(...this.v)}floor(t,e){return this.c.street(t,e,!0)?0:this.c.relief.at(t,e)}toggle(){this.on?this.drop():this.go()}go(t=8.5){let e=this.c;if(this.on||!e.ready)return!1;e.tween=null,(e.with||e.chase)&&e.bye(),e.mode==="seat"&&e.stand(),(e.mode==="tree"||e.mode==="deck")&&(e.y+=.4);let n=e.walker;return this.v=[n.vx||0,t,n.vz||0],e.y+=n.hop,n.halt(),n.hop=n.vy=0,n.keys.delete("up"),e.off(),e.perch=null,e.mode="wings",this.safe=.5,this.beat=1,e.on.sound?.("wings"),e.tell("wings"),e.on.flew?.(),!0}pick(t){let e=t.origin,n=t.direction;for(let i=2;i<320;i+=.9){let r=e.x+n.x*i,o=e.z+n.z*i;if(e.y+n.y*i<=this.floor(r,o)+.15)return this.aim=[r,o],this.c.walker.mark(r,o),this.c.walker.ring.position.y=this.floor(r,o)+.06,!0}return!1}drop(){this.falling=!0}land(t){let e=this.c,n=e.walker;e.mode="walk",this.falling=!1,e.perch=e.street(e.x,e.z)?null:t,this.aim=null,e.y=t+oa,n.vx=this.v[0]*.35,n.vz=this.v[2]*.35,n.hop=n.vy=0,n.fall=mt(1,Rt(this.v[1])/9),e.pitch*=.6,e.on.sound?.("land"),e.where(),e.perch>1&&e.on.roof?.()}step(t,{f:e,s:n,run:i}){let r=this.c,o=this.v,c=r.walker,a=c.keys,l=(a.has("up")?1:0)-(a.has("down")?1:0)+this.lift,u=this.floor(r.x,r.z),h=r.y-oa-u,d=lt(.42,1,Ce(1,26,h)),f=(i?40:17)*d,m=B(r.pitch),g=U(r.yaw)*m,p=U(r.pitch),x=-B(r.yaw)*m,y=B(r.yaw),w=U(r.yaw),S=Rt(e)+Rt(n)+Rt(l)>.03;S&&(this.falling=!1,this.aim=null);let _=g*e*f+y*n*f*.75,b=(this.falling?-9:0)+p*e*f+l*(i?15:8.5),v=1-Bn(-t*(S||this.falling||this.aim?2.7:1.25)),M=x*e*f+w*n*f*.75;if(this.aim){let[F,O]=this.aim,X=F-r.x,q=O-r.z,Y=dt(X,q)||1,nt=mt(20,Y*1.7);_=X/Y*nt,M=q/Y*nt,Y<1.6&&(this.falling=!0)}o[0]+=(_-o[0])*v,o[1]+=(b-o[1])*v,o[2]+=(M-o[2])*v;let A=dt(r.x,r.z);if(A>Yu-60){let F=Ce(Yu-60,Yu,A)*34*t;o[0]-=r.x/A*F,o[2]-=r.z/A*F}r.y>Xu-30&&(o[1]-=Ce(Xu-30,Xu,r.y)*30*t),this.safe=ft(0,this.safe-t);let T=ft(1,Math.ceil(dt(o[0],o[2])*t/.45)),E=!1;for(let F=0;F<T;F++){let O=t/T,X=r.x+o[0]*O,q=r.z+o[2]*O,Y=r.y-oa+.35,nt=(ut,at)=>(r.street(ut,at,!0)?0:r.relief.over(ut,at))<=Y;if(nt(X,q))r.x=X,r.z=q;else if(nt(X,r.z))r.x=X,o[2]*=.9,E=!0;else if(nt(r.x,q))r.z=q,o[0]*=.9,E=!0;else{E=!0;break}}E&&!this.falling&&(o[1]+=(ft(o[1],12)-o[1])*mt(1,t*6)),r.y+=o[1]*t;let R=this.floor(r.x,r.z),C=R+oa;if(r.y<=C+.02){if(r.y=C+.02,!this.safe&&(this.falling||l<0||dt(o[0],o[2])<8.5)&&o[1]<=.3){this.land(R);return}o[1]<0&&(o[1]=0)}let I=o[0]*y+o[2]*w,D=Le(r.yaw-(this.yaw0??r.yaw))/ft(t,.001);this.yaw0=r.yaw,this.roll+=(kt(-I*.012-D*.07,-.5,.5)*(r.choices.sway&&!r.reduce?1:0)-this.roll)*mt(1,t*3.4),this.beat+=((l>0||o[1]>4?.5+.5*U(r.t*9):0)-this.beat)*mt(1,t*8),l>0&&(this.flap=(this.flap||0)-t)<0&&(this.flap=.72,r.on.sound?.("wings")),c.vx=o[0],c.vz=o[2],c.body(t),r.where()}dress(t,e){let n=this.c,i=this.wings;this.open+=((this.on?1:0)-this.open)*mt(1,e*(this.on?5:8)),i.visible=this.open>.02&&(this.on||!!n.me),i.visible&&(i.set(this.open,this.beat,n.t),n.me?(i.position.set(n.x,n.y-oa+n.me.tall*.74,n.z),i.rotation.set(-.5*kt(this.speed()/17)*this.open,n.me.yaw,0,"YXZ"),i.position.x-=U(n.me.yaw)*.13,i.position.z-=B(n.me.yaw)*.13,i.scale.setScalar(1)):(i.position.copy(t.position),i.quaternion.copy(t.quaternion),i.translateZ(-1.05),i.translateY(-.62-.4*(1-this.open)),i.scale.setScalar(.82)))}},$0=["Prince wears number 11. That\u2019s why there are eleven of these.","Prince\u2019s volleyball team won the CIF Southern Section Division 9 title in 2024\u201325.","Prince helped put together fifty donation bags for Long Beach Memorial Hospital.","Prince has spent over 150 hours on the phone with hospice caregivers and families.","The STEM Research Club at Prince\u2019s school has forty members.","Prince made All-Coastal League First Team in two sports in the same year.","One passage in Philippians made Prince cry. It\u2019s on the faith page.","Prince has been a Gardena Youth Commissioner since 2025.","The silver necklace came from Amazon. Prince will tell you that proudly.","Prince was a national finalist for the Neuroscience Research Prize in 2026.","Prince is Nigerian. It\u2019s one of the first things you\u2019ll hear."];function J0(s,t,e,n){let i=(l,u)=>{let h=[0,0,0];for(let d=0;d<60;d++){let[f,m]=Be(l+(d%10-4.5)*.022,u+(xe(d/10)-2.5)*3.4),g=e.at(f,m);g>h[1]&&e.over(f,m,1.6)-g<.4&&(h=[f,g,m])}return[h[0],h[1]+1.9,h[2]]},r=[...[.39,1.96,3.53,5.1].map((l,u)=>i(l,26+u%2*5)),[$e[0],104,$e[1]+9.5],[$e[0],156.6,$e[1]],[Je[0]+3,Je[1]&&e.over(Je[0]+3,Je[1],6)+4,Je[1]],i(1.92,134),i(4.4,104),[96,9,262],[-150,64,-60]],o=new Ne;o.soft=!1,o.lit(7,()=>{for(let l=0;l<11;l++){let u=l/11*tt,h=[U(u)*.62,B(u)*.62,0],d=[U(u-.2)*.24,B(u-.2)*.24,0],f=[U(u+.2)*.24,B(u+.2)*.24,0];for(let m of[.13,-.13]){let g=[0,0,m];o.tri(g,m>0?f:d,h,[0,0],[1,0],[.5,1],16766042),o.tri(g,h,m>0?d:f,[0,0],[1,0],[.5,1],16758062)}}},0);let c=o.geo(),a=r.map(([l,u,h],d)=>{let f=new jt(c,s.small);return f.position.set(l,u,h),s.scene.add(f),{i:d,m:f,x:l,y:u,z:h,got:n.has(d),fade:n.has(d)?0:1}});for(let l of a)l.m.visible=!l.got;return{list:a,step(l,u,h,d){for(let f of a){if(f.got){f.fade>0&&(f.fade=ft(0,f.fade-u*1.6),f.m.scale.setScalar(1+3*(1-f.fade)),f.m.visible=f.fade>0,f.m.rotation.y+=u*14);continue}f.m.rotation.y=l*1.1+f.i,f.m.position.y=f.y+.18*U(l*1.6+f.i),h&&dt(h.x-f.x,h.y-f.y,h.z-f.z)<3.1&&(f.got=!0,d(f.i))}}}}function K0(s,t){We(911);let e=s.solid=new Ne,n=a=>{let l=null;for(let u=20;u<36;u+=.8)for(let h=-.3;h<=.3;h+=.03){let[d,f]=Be(a+h,u),m=t.at(d,f);if(m<8)continue;let g=0;t:for(g=.8;g<6;g+=.8)for(let p=0;p<12;p++)if(Math.abs(t.at(d+U(p*tt/12)*g,f+B(p*tt/12)*g)-m)>.28)break t;(!l||g>l.w)&&(l={x:d,y:m,z:f,w:g})}return l},i=(a,l,u=9,h=.5)=>{let d=[];for(let f=0;f<=u;f++){let m=f/u,g=[lt(a[0],l[0],m),lt(a[1],l[1],m)-h*4*m*(1-m),lt(a[2],l[2],m)];d.push(g),f&&f<u&&s.bulbs.push({x:g[0],y:g[1]-.06,z:g[2],size:.62,on:1})}e.tube(d,.012,1841698,3)},r=(a,l,u,h,d=-1)=>{for(let f=0;f<4;f++)e.box(...a(l,u-.18+f*.13,.43),1.7,.045,.105,8015664,h);for(let f=0;f<2;f++)e.box(...a(l,u+d*(.3+f*.03),.62+f*.17),1.7,.11,.04,8015664,h);for(let f of[-.7,.7])e.box(...a(l+f,u,0),.07,.43,.44,2764872,h)},o=[(a,l,u)=>{let h=mt(1,u/4);e.box(...a(0,0,0),7.4*h,.05,6.4*h,2381480,l);for(let[g,p,x,y]of[[0,-3.1,7.2,.07],[0,3.1,7.2,.07],[-3.6,0,.07,6.2],[3.6,0,.07,6.2],[-1.1,1.7,.07,2.8],[1.1,1.7,.07,2.8],[0,.3,2.2,.07]])e.box(...a(g*h,p*h,.05),x*h,.012,y*h,16054012,l);e.metal(()=>{e.bar(a(0,3.5*h,0),a(0,3.5*h,3),.07,2764872,8),e.bar(a(0,3.5*h,3),a(0,2.9*h,3.1),.05,2764872,6)},.5),e.box(...a(0,2.85*h,2.8),1.5,.95,.05,16054012,l);let[d,f,m]=a(0,2.55*h,2.95);e.metal(()=>e.at(new an(.23,.018,8,24),d,f,m,16734750,K/2),.4),e.at(new Kt(.125,16,12),...a(1.6*h,-.8*h,.18),13658412);for(let g of[-1,1]){let p=a(g*3.4*h,3.3*h,0);e.metal(()=>e.bar(p,[p[0],p[1]+3.6,p[2]],.04,2764872,6),.4),i([p[0],p[1]+3.6,p[2]],(x=>[x[0],x[1]+3.1,x[2]])(a(g*3.4*h,-3.2*h,0)))}},(a,l)=>{for(let u of[-1,1])e.bar(a(u*2,2.6,0),a(u*2,2.6,3),.05,5913124,6);e.box(...a(0,2.6,.75),3.9,2.2,.05,16052194,l),e.lit(1.5,()=>e.box(...a(0,2.56,.85),3.6,1.98,.03,13624063,l),0),e.lit(1.7,()=>{for(let[u,h,d]of[[-1,.5,16751194],[-.2,.9,5933823],[.7,.65,16766042]])e.box(...a(u,2.53,.9),.5,h,.02,d,l)},0);for(let u=0;u<5;u++){let h=-1.6+u*.8,d=Jt([13780282,3116938,15246634,5715340]);e.box(...a(h,-.4,.36),.52,.05,.5,d,l),e.box(...a(h,-.68,.4),.52,.55,.05,d,l);for(let[f,m]of[[-.22,-.2],[.22,-.2],[-.22,-.6],[.22,-.6]])e.bar(a(h+f,m,0),a(h+f,m,.38),.014,10134712,4)}e.box(...a(0,-1.7,0),.5,.8,.5,7031344,l),e.box(...a(0,-1.7,.8),.36,.2,.5,2764872,l),e.lit(8,()=>e.box(...a(0,-1.43,.86),.1,.08,.04,16054527,l),0),s.halos.push([...a(0,2.3,1.8),4.5,10469631])},(a,l)=>{e.cyl(...a(0,0,0),1.7,1.6,.16,8147510,26);for(let u=0;u<3;u++){let h=u/3*tt;e.bar(a(U(h)*.5,B(h)*.5,.16),a(0,0,1.3),.035,5913124,5)}e.metal(()=>{e.bar(a(0,-.7,1),a(0,1.1,2.1),.13,14265679,14),e.bar(a(0,1,2.04),a(0,1.35,2.25),.17,15782026,14)},.75),e.box(...a(1.3,.5,.16),.7,.74,.5,5913124,l),e.box(...a(1.3,.5,.9),.62,.02,.44,1778514,l+.1);for(let u=0;u<14;u++)e.lit(3,()=>e.box(...a(1.05+z(.5),.34+z(.32),.925),.02,.006,.02,16769674),0);r(a,-.2,-1.9,l),is(s,...a(-1.5,1,1.3),.24,10471679)},(a,l)=>{for(let[u,h,d,f]of[[-1.8,0,.8,3.2],[1.8,0,.8,3.2],[0,1.9,2.4,.8]]){e.box(...a(u,h,0),d,.5,f,8014380,l),e.box(...a(u,h,.44),d*.92,.08,f*.96,2759700,l);for(let m=0;m<5;m++){let g=a(u+z(-d*.3,d*.3),h+z(-f*.42,f*.42),.5);ui(s,g[0],g[1],g[2],z(.8,1.2))}}e.as(Mi,0,0,0,()=>{for(let u=0;u<16;u++)e.at(new pn(z(.14,.3),0),...a(-1.8+z(-.3,.3),z(-1.4,1.4),.7+z(.3)),Jt([3959354,5078080,5933636]))});for(let[u,h]of[[-2.3,1.9],[2.3,1.9],[-2.3,-1.9],[2.3,-1.9]])e.bar(a(u,h,0),a(u,h,2.5),.035,5913124,5);i(a(-2.3,1.9,2.5),a(2.3,-1.9,2.5)),i(a(2.3,1.9,2.5),a(-2.3,-1.9,2.5)),e.cyl(...a(0,-.3,0),.42,.42,.44,9067060,18),e.metal(()=>e.cyl(...a(.8,-1.2,0),.14,.12,.26,9414816,14),.5)},(a,l)=>{e.box(...a(0,0,0),3.4,.03,2.6,10500682,l),e.box(...a(0,0,.03),3.1,.012,2.3,14726234,l),e.box(...a(0,0,.04),2.9,.012,2.1,10500682,l),e.cyl(...a(0,0,.05),.62,.62,.06,8147510,24),e.cyl(...a(0,0,0),.1,.1,.36,5913124,8),e.cyl(...a(0,0,.36),.62,.62,.05,9396800,24),e.at(new Kt(.12,16,12),...a(0,0,.52),3116938),e.bar(a(.1,0,.52),a(.22,0,.6),.018,3116938,6);for(let u=0;u<4;u++){let h=u/4*tt+.4;e.cyl(...a(U(h)*.38,B(h)*.38,.41),.045,.055,.07,16052194,12),e.cyl(...a(U(h)*1.15,B(h)*.95,.03),.34,.3,.16,Jt([2381480,15246634,5715340,3116938]),18)}is(s,...a(-1.4,1,1.2),.3,16752704),is(s,...a(1.4,1,1.2),.3,16742986);for(let u of[-1,1])e.bar(a(u*1.4,1,0),a(u*1.4,1,1.9),.03,5913124,5)},(a,l)=>{for(let u=0;u<5;u++)for(let h=0;h<4;h++)e.lit(1.1+(u+h)%3*.5,()=>e.box(...a(-2+u,-1.9+h,.02),.94,.05,.94,[16734874,5951743,16762954,10124031][(u*2+h)%4],l),0);e.box(...a(0,2.3,0),2.4,.95,.7,1841704,l);for(let u of[-1,1]){e.cyl(...a(u*.62,2.25,.95),.27,.27,.04,789522,26),e.cyl(...a(u*.62,2.25,.99),.09,.09,.008,u>0?14827120:16761920,16);for(let h=0;h<3;h++){e.box(...a(u*1.95,2.4,h*.72),.8,.68,.66,1446943,l),e.cyl(...a(u*1.95,2.4,h*.72+.1),.01,.01,.01,0,6);let[d,f,m]=a(u*1.95,2.05,h*.72+.34);e.metal(()=>e.at(new an(.22,.03,8,22),d,f,m,9081e3,0,l),.5)}}e.box(...a(0,2.3,.95),.42,.03,.4,3816012,l),s.halos.push([...a(0,0,.6),5,16738992])},(a,l)=>{for(let u of[-2.2,2.2])e.bar(a(u,0,0),a(u,0,2),.05,8022618,6),e.bar(a(u,-.9,1.95),a(u,.9,1.95),.035,8022618,5);for(let u of[-.8,0,.8]){let h=[];for(let d=0;d<=8;d++){let f=d/8;h.push(a(lt(-2.2,2.2,f),u,1.94-.5*f*(1-f)))}e.tube(h,.008,14211296,3);for(let d=0;d<5;d++){let f=-1.7+d*.85+z(-.1,.1),m=z(.4,.7),g=z(.5,1),p=Jt([16052710,2381480,13780282,15246634,3116938,14049144]);e.box(...a(f,u,1.82-g),m,g,.02,p,l,1.04)}}e.cyl(...a(1.5,-1.5,0),.32,.26,.34,14268810,16),e.box(...a(1.5,-1.5,.3),.4,.12,.36,16052710,l+.4)},(a,l)=>{e.box(...a(0,.8,.5),2.6,1.5,1.2,9414840,l),e.box(...a(0,.8,2),3,.14,1.6,12603452,l);for(let u of[-1.1,1.1])for(let h of[.4,1.2])e.box(...a(u,h,0),.1,.5,.1,5913124,l);for(let u=0;u<5;u++)for(let h=0;h<2;h++)e.box(...a(-1+u*.5,.19,.72+h*.62),.3,.34,.03,1841698,l),e.box(...a(-1+u*.5,.08,.66+h*.62),.36,.04,.24,16052194,l);for(let u=0;u<9;u++){let h=a(z(-2,2),z(-1.8,-.2),.09);e.at(new Kt(.075,10,8),...h,Jt([9147304,14212068,6976136]),.1,z(tt),0,.85,.82,1.5)}r(a,0,-2.3,l)}],c=[];for(let a=0;a<8;a++){let l=s.corners[a],u=l&&n(l.am);if(!u||u.w<1.7)continue;let h=-l.am+K,d=U(h),f=B(h);o[(a*3+1)%8]((m,g,p=0)=>[u.x+m*f+g*d,u.y+p,u.z-m*d+g*f],h,u.w),c.push([u.x,u.y,u.z,(a*3+1)%8])}{let a=null;for(let l=40;l<150;l+=3)for(let u=0;u<tt;u+=.05){let[h,d]=Be(u,l),f=t.at(h,d);if(f<14||f>60)continue;let m=0;t:for(m=1;m<12;m+=1)for(let g=0;g<12;g++)if(Math.abs(t.at(h+U(g*tt/12)*m,d+B(g*tt/12)*m)-f)>.3)break t;(!a||m>a.w)&&(a={x:h,y:f,z:d,w:m,a:u})}if(a&&a.w>3){let l=a.w*.82,u=U(a.a),h=B(a.a),d=(m,g)=>[a.x+m*h+g*u,a.y+.06,a.z+m*u-g*h];e.lit(1.2,()=>{for(let m of[-1,1])e.box(...d(m*l*.36,0),l*.24,.05,l*1.3,16762954,-a.a),e.box(...d(m*l*.36-l*.2,l*.5),l*.2,.05,l*.22,16762954,-a.a)},0);let f=[];for(let m=0;m<=40;m++)f.push([a.x+U(m/40*tt)*l,a.y+.1,a.z+B(m/40*tt)*l]);e.lit(1.6,()=>e.tube(f,.09,16742970,5),0),c.push([a.x,a.y,a.z,"eleven"])}}return{b:e,spots:c}}var kr={x:0,y:1.5,z:1.78,yaw:0,pitch:-.13},zc=1.62,hT=$e[1],Cy=(s,t)=>pe(U(s)*B(t),U(t),-B(s)*B(t)),Bc={story:21.3,dawn:6.45,day:10.6,sunset:18.55,dusk:19.55,night:23.2},Ry={clear:{},rain:{rain:1},storm:{rain:1,mist:.35},snow:{snow:1},mist:{mist:1}},Zu={summer:[0,0,0],spring:[1,0,0],autumn:[0,1,0],winter:[0,0,1]},Wi=s=>new Promise(t=>setTimeout(t,s)),$u=class{constructor(t,e,{reduce:n,low:i,disk:r,on:o,choices:c={},found:a=[]}){this.found=new Set(a),this.perch=null,Object.assign(this,{canvas:t,tagBox:e,reduce:n,low:i,disk:r,on:o,x:0,y:60,z:200,yaw:0,pitch:0,mode:"none",t:0,anim:[],tags:[],running:!1,paused:!1,dawn:0,tick:0}),this.choices={time:"story",weather:"clear",season:"summer",festival:!1,crowd:1,labels:!0,sway:!0,look:1,fov:0,quality:"auto",as:"",...c};let l=this.r=new Rr({canvas:t,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!o.shot,alpha:!1});l.autoClear=!1,l.setClearColor(0,1),l.info.autoReset=!1,this.ratio=this.best=mt(devicePixelRatio||1,1.5),l.setPixelRatio(1),this.scene=new ci,this.scene.matrixWorldAutoUpdate=!0,this.cam=new gn(62,1,.06,2600),this.cam.rotation.order="YXZ",this.light=new bc(l,{low:i}),this.hourNow=Bc[this.choices.time]??this.clock(),this.air={rain:0,snow:0,mist:0,cloud:.35,...this.target()},this.air.wet=0,this.season={value:pe(...Zu[this.choices.season])},this.walker=new Fc(this),this.input(),new ResizeObserver(()=>this.size()).observe(t.parentElement)}async load(t=()=>{}){let{scene:e,light:n,low:i,disk:r}=this,o=["shop","food","theatre","records","blocks","hotel"],c=Object.fromEntries(await Promise.all(o.map(async E=>[E,await es(`images/${E}.webp`,r&&window.PAINT?.[E],i)])));t(.12),await Promise.race([Promise.all(["800 40px Manrope","600 40px Newsreader",'500 40px "IBM Plex Mono"'].map(E=>document.fonts?.load(E).catch(()=>{}))),Wi(1500)]),n.cells=bp(c.hotel),this.skin=n.skin(),this.glass=n.skin("TOWERS"),this.small=n.skin("LITE");let a=Cp();await Wi(0),t(.2),this.hemi=new Co(9416946,3811876,1.5),this.moon=new gs(10468607,.85),this.moon.position.set(-40,70,30),e.add(this.hemi,this.moon);let l=new Ne,u=new Ne,h=this.lines=s0(),d=this.E=Object.fromEntries(Object.entries(h).map(([E,R])=>[E,R.end+r0[E]])),f=Object.fromEntries(o.slice(0,5).map(E=>[E,new Ne])),m={},g=this.city={solid:l,hollow:new Ne,signs:u,sheets:f,scene:e,low:i,E:d,lights:n.lights,halos:[],bulbs:[],trees:[],saplings:[],steam:[],flies:[],beams:[],anim:this.anim,tags:this.tags,skin:this.skin,small:this.small,sized:[],corners:[],noses:[],houses:[],walls:[],hourNow:this.hourNow,sound:E=>this.on.sound?.(E)};g.block=(E,R,C)=>g.walls.push([E,R,C]),g.sheet=(E,R)=>(m[E]={map:R,b:new Ne},m[E].b);let p=o0(h,l,g.bulbs),{screen:x,face:y}=h0(g);e.add(x),this.face=y,await Wi(0),t(.3),Bp(g,d),await Wi(0),t(.42),f0(d,g),g.names(Zs),this.names=g.names,await Wi(0),t(.52);let w=[];x0(g,w),_0(g),await Wi(0),t(.6),Vp(g,d),Wp(g,d,w,i),await Wi(0),t(.68),this.train=qp(g,d),Yp(g,d),Zp(g,n,i);let S=Hp(g,n,d,i);for(let E of S.meshes)e.add(E);Xp(g,n,i),this.ships=$p(g,n),this.cabin=F0(),this.rail=O0(),e.add(this.cabin,this.rail),await Wi(0),t(.78),D0(g,n,{disk:r,low:i}),N0(g,n),this.plinth=g.plinth,this.windows=g.windows;for(let E of g.saplings)Ou(g,w,...E);for(let[E,R,C,I]of g.trees)Ou(g,w,E,R,C,I*.9);this.masses=[...S.meshes];let _=(E,R,C,I,D,F)=>{if(E.size)for(let O of E.pieces(C,I,D)){let X=new jt(O,R);F||(X.layers.enable(we),X.layers.enable($o)),X.matrixAutoUpdate=!1,e.add(X),this.masses&&E!==u&&E!==g.hollow&&this.masses.push(X)}},b=E=>E===2||E===3;_(l,this.skin,8,70,E=>!b(E)),_(l,this.glass,8,70,b),l.done(),_(g.hollow,this.skin,1,0,null,!0),g.hollow.done(),_(u,n.skin("SIGNS",a),4,70);for(let E of o.slice(0,5))_(f[E],n.skin("FRONTS",c[E]),8,1);for(let{map:E,b:R}of Object.values(m))_(R,n.skin("GLAZE",E),1);for(let E of[u,...Object.values(f),...Object.values(m).map(R=>R.b)])E.done();await Wi(0),this.relief=Z0(this.r,this.masses,i),this.masses=null;{let{b:E,spots:R}=K0(g,this.relief);this.roofs=R,_(E,this.skin,8,0,null,!0),E.done()}this.flight=new Oc(this),this.sparks=J0(g,n,this.relief,this.found),t(.86);let v=m0();g0(e,n,this.season,w,v),e.add(n.sky()),this.floor=Ap(n,d),e.add(this.floor),n.paintStreet();let M=[...new Set([...Nu.get("the-dunk")||[],...Pn.filter(E=>E.p.includes("court")).sort((E,R)=>(R.b||0)-(E.b||0))])].slice(0,11).map((E,R,C)=>{let I=.17+R*.172,D=E.w/E.h,F=1.7,O=F*D;return O>2.3&&(O=2.3,F=O/D),{p:E,key:"court",x:$e[0]+U(I)*16.1,y:77.35,z:$e[1]-B(I)*16.1,yaw:-I,w:O,h:F,deck:I}}),A=["through-the-lens","more-slides","letter-e"].flatMap(E=>Nu.get(E)||[]).slice(0,2),T=A.map((E,R)=>({p:E,key:"lab",...this.windows[R],w:3.1,h:3.1,round:!0}));this.hangs=[...p,...v0(),...M,...T],this.byId=new Map;for(let E of this.hangs)this.byId.has(E.p.i)||this.byId.set(E.p.i,E);this.prints=new Rc(e,n.u,this.hangs,{disk:r,sway:!this.reduce}),this.glow=new Ic(e,n,g.bulbs),this.sized=[this.glow.mat,a0(e,n,g.halos),...g.sized],i0(E=>{this.glow.light(E?.i,!!E),this.hints?.()});{let E=this.env=Vu(),R=Hu(E,!0);R.scale.setScalar(.13);let[C,I,D]=this.plinth;R.position.set(C,I+.76,D),R.traverse(F=>F.layers.enable(we)),e.add(R),this.jewel=R}this.crowd=A0(g,n,d,i?28:64),this.birds=E0(g,n,i?12:22),this.reduce&&(this.crowd.step(0,0,0),this.birds.step(0,0,{x:99,z:99},!1)),this.drops=C0(e,n,i?700:2e3);for(let E of Object.keys(bn))for(let R of[23,37])if(R<d[E]-4){let[C,I]=yt(E,R+1,(R|0)%2?2.2:-2.2);g.steam.push([C,.05,I,.85])}this.sized.push(R0(e,n,g.steam),I0(e,n,[...g.flies,[Je[0],Je[1]+30,20],[Je[0],Je[1],40]],i?14:30)),this.works=P0(e,n,i?{many:4,sparks:90,tail:3}:{}),this.sized.push(this.works.mat),this.lanterns=L0(e,n,i?46:120),this.sweep=y0(e,n,g.beams),this.aura(n),await Wi(0),t(.93),this.apply(!0),this.labels(),this.size(),await this.prints.ready,await this.warm(),this.draw(),this.slides(),this.ready=!0,t(1)}async warm(){let t=this.r,e=this.light;t.setRenderTarget(e.main);let n=[];this.scene.traverse(i=>{i.visible||(i.visible=!0,n.push(i))});try{await t.compileAsync(this.scene,this.cam)}catch{}for(let i of n)i.visible=!1;t.setRenderTarget(null)}async cast(){if(this.squad||!window.CAST)return;let t=X0(this.scene,this.light,this.E,{reduce:this.reduce,low:this.low});for(let e of t.list)e.f.root.visible=!1;await this.warm(),this.squad=t,this.anim.push((e,n)=>t.step(e,n,{x:this.x,y:this.y,z:this.z,fx:U(this.yaw),fz:-B(this.yaw),on:this.mode==="walk"}));for(let e of[...t.list].reverse()){let n=document.createElement("a");n.className="tag who",n.href="#elevenlight/with/"+e.name.toLowerCase(),n.hidden=!0,n.innerHTML=`<b>${e.name}</b>`,this.tagBox.append(n),this.tags.unshift({text:e.name,npc:e,el:n,on:()=>(this.mode==="seat"||this.mode==="walk")&&!e.talk&&!e.gone&&dt(e.x-this.x,e.z-this.z)<(e.name==="Prince"?9:8.4)})}{let e=this.tags.findIndex(n=>n.npc?.name==="Prince");this.tags.unshift(...this.tags.splice(e,1))}this.choices.as&&this.become(this.choices.as),this.running||this.draw()}clock(){let t=new Date;return t.getHours()+t.getMinutes()/60}target(){let t=Ry[this.choices.weather]||{};return{rain:0,snow:0,mist:0,...this.choices.season==="winter"&&this.choices.weather==="clear"?{snow:.75}:{},...t}}choose(t,e){if(this.choices[t]=e,t==="as")this.become(e);else if(t==="quality")this.climbs=0,this.size(!0);else if(t==="labels")for(let n of this.tags)n.shown=void 0;else t==="fov"?this.size():t==="festival"&&e?this.works?.show(14):t==="crowd"&&this.crowd?.show(e);t==="season"&&(this.dress=1),this.reduce&&this.apply(!0),this.ready&&!this.running&&(this.apply(!0),this.draw())}apply(t){if(this.crowd?.show(this.choices.crowd),t){let e=this.choices.time;e!=="cycle"&&(this.hourNow=e==="clock"?this.clock():Bc[e]??21.3),Object.assign(this.air,this.target()),this.season.value.set(...Zu[this.choices.season]),this.lanterns?.set(this.choices.festival?1:0),this.sky_=null,this.weather(0,!0)}}weather(t,e){let n=this.choices,i=this.air,r=this.target(),o=this.light,c=mt(1,t*.55),a=e;for(let g of["rain","snow","mist"]){let p=r[g]-i[g];Rt(p)>.002?(i[g]+=kt(p,-c*.6,c*.6),a=!0):p&&(i[g]=r[g],a=!0)}let l=this.season.value,u=Zu[n.season];for(let[g,p]of["x","y","z"].entries()){let x=u[g]-l[p];Rt(x)>.001&&(l[p]+=kt(x,-c,c))}if(n.time==="cycle")this.hourNow=(this.hourNow+t*24/420)%24;else{let g=n.time==="clock"?this.clock():Bc[n.time]??21.3,p=((g-this.hourNow)%24+24)%24;if(p>.004&&p<23.996){let x=mt(p,24-p),y=p>23&&n.time==="clock";this.hourNow=(this.hourNow+(y?-mt(24-p,t):mt(p,t*ft(.35,mt(5.2,x*1.6)))))%24,a=!0}}n.time==="cycle"&&(a=!0),this.city.hourNow=this.hourNow;let h=n.time==="story"&&(this.mode==="tree"||this.told==="tree")?Ce(3,Iy(),this.y):0,d=this.dawn;if(this.dawn+=(h-this.dawn)*mt(1,t*2.4),(this.reduce||e)&&(this.dawn=h),Rt(this.dawn-d)>4e-4&&(a=!0),this.skyAge=(this.skyAge||0)+t,!a&&this.skyAge<1.2)return;let f=this.hourNow,m=Cu(f);if(this.dawn>.004&&(f=lt(4.9,6.5,this.dawn),m=Ru(m,Cu(f),Ce(0,.3,this.dawn))),a||e){o.hour(m,f,{rain:i.rain,snow:i.snow,mist:i.mist,cloud:this.dawn>.1?.42:.35,dark:this.dawn>.004?Iu(f):null}),this.floor.material.uniforms.uRain.value=i.rain;let g=i.rain>.02?0:i.snow>.02?1:n.season==="spring"?2:n.season==="autumn"?3:0;this.drops?.set(g,i.rain>.02?i.rain:i.snow>.02?i.snow*.9:n.season==="spring"?l.x*.1:n.season==="autumn"?l.y*.09:0),this.hemi.color.copy(new qt(...m.up.map(p=>mt(1,p*2.2)))),this.hemi.intensity=1.5+m.day*2,this.moon.color.setRGB(...m.sun.map(p=>mt(1,p))),this.moon.intensity=.8+m.day*2}(e||this.tick%(a?3:1)===0)&&(o.captureSky(),this.skyAge=0),(e||a&&this.tick%2===0)&&o.castShade(this.scene,e)}aura(t){let e=new fe,n=new ce({transparent:!0,depthTest:!1,depthWrite:!1,blending:vn,uniforms:{...t.u,uPx:{value:900},uOn:{value:0}},vertexShader:"attribute vec4 aC;uniform float uPx,uTime,uOn;varying vec3 c;varying float s;void main(){vec4 m=viewMatrix*vec4(position,1.);float d=-m.z;gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*aC.w*1.2/d,7.,uPx*.28);s=fract(position.x*3.1+position.z*7.7);c=aC.rgb*uOn*(.62+.38*sin(uTime*2.6+s*30.))*smoothstep(1.,3.,d)*exp(-d*.012);}",fragmentShader:"varying vec3 c;varying float s;uniform float uTime;void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.,a=atan(p.x,p.y);if(r>1.)discard;float f=.76+.09*sin(a*3.+uTime*2.2+s*9.)+.07*sin(a*7.-uTime*3.4),e=smoothstep(f,f-.55,r);gl_FragColor=vec4(c*(e*.42+pow(max(0.,1.-r),3.)*.7+smoothstep(.13,0.,abs(r-f*.8))*.8),1.);}"}),i=this.auraPts=new Hn(e,n);i.frustumCulled=!1,i.renderOrder=60,i.visible=!1,this.scene.add(i),this.sized.push(n),this.hints=()=>{let r=this.hangs.filter(a=>!ea(a.p)&&!a.deck),o=[],c=[];for(let a of r)o.push(a.x,a.y-a.h/2,a.z),c.push(.4,.6,1.5,1.15);for(let a of this.sparks.list)a.got||(o.push(a.x,a.y,a.z),c.push(1.7,1.05,.2,4.2));e.setAttribute("position",new Zt(o,3)),e.setAttribute("aC",new Zt(c,4)),this.hidden=Pn.filter(a=>!ea(a)).length},this.hints()}focus(t=!this.gyo){this.gyo=t,this.hints(),this.on.gyo?.(t,this.hidden),this.running||this.draw()}become(t){let e=this.squad;if(e){this.me&&(this.scene.remove(this.me.root),this.me=null);for(let n of e.list)n.gone=n.name===t;t&&e.find(t)&&(this.me=Nc(t,this.light,{outline:!this.low}),this.me.name=t,this.me.yaw=K-this.yaw,this.scene.add(this.me.root),this.mode==="seat"&&this.stand()),this.with?.gone&&this.bye(),!this.running&&this.ready&&this.draw()}}stand(){let t=this.nearest(),[e,n]=yt(t,4.6);this.mode==="seat"&&(this.mode="walk",this.x=e,this.z=n,this.y=zc,this.yaw=ve(t),this.pitch=0,this.where())}meet(t){let e=this.squad,n=e?.find(t);if(!n||n.gone)return!1;this.off(),e.talk(n),this.with=n;let i=this.x-n.x,r=this.z-n.z,o=dt(i,r)||1;(o>14||this.mode!=="walk"&&this.mode!=="seat")&&(i=U(n.yaw),r=B(n.yaw),o=1);let a=n.x+i/o*2.05,l=n.z+r/o*2.05;if(!this.free(a,l))for(let g of[.5,-.5,1,-1,1.6,-1.6,2.3,-2.3,K]){let p=B(g),x=U(g),y=(i*p-r*x)/o,w=(i*x+r*p)/o;if(this.free(n.x+y*2.05,n.z+w*2.05)){a=n.x+y*2.05,l=n.z+w*2.05;break}}let u=lt(1.42,n.head,.55),h=this.w/this.h<.9?.05:-.1,d=de(n.x-a,-(n.z-l)),[f,m]=this.path({x:a,y:u,z:l,yaw:d-(this.w/this.h>1.25?.36:this.w/this.h>.95?.24:0),pitch:de(n.head+h-u,2.05)-(this.w/this.h<.9?.16:0)});return this.go(f,this.mode==="none"?0:m,()=>{this.mode="walk",this.where()}),!0}bye(){this.squad?.hush(),this.with=null,this.mode==="follow"&&(this.chase&&(this.chase.lead=null,this.chase.state="guide",this.chase.home2=this.chase.yaw),this.chase=null,this.mode="walk",this.where())}lead(t,e,n){let i=this.squad?.find(t),r=this.byId.get(e);if(!i||!r)return!1;this.with=null;let o=r.s-.5,[c,a]=yt(r.key,o,r.e*.35);return this.squad.lead(i,r.key,o,r.e*.35,[r.x,r.z],()=>{this.chase=null,this.toPhoto(e),n?.()}),this.reduce?(i.d=i.road2.end,!0):(this.tween=null,this.walker.halt(),this.mode="follow",this.chase=i,!0)}slides(){let t=Pn.filter(r=>r.r);if(this.disk||!t.length)return;let e=0,n,i=async()=>{if(!this.ready||this.running&&this.mode==="seat"||!n)try{let r=t[e++%t.length],o=await es($s(r)),c=r.w/r.h,a=.336/.208;c>a?(o.repeat.x=a/c,o.offset.x=(1-a/c)/2):(o.repeat.y=c/a,o.offset.y=(1-c/a)*.62),this.face.material.map=o,this.face.material.needsUpdate=!n,n?.dispose(),n=o}catch{}};i(),setInterval(i,4200)}airy(){return this.mode==="sky"||this.mode==="wings"}labels(){let t=(e,n,i,r,o)=>this.tags.push({text:e,href:n,x:i,y:r,z:o,on:()=>this.mode==="seat"});t("My photos","#friends",-.5,1.1,0),t("My usual","#bench",.16,1.06,.02),t("My playlist","#music",.62,.9,.2),t("About me","#about",1.02,1.24,-.93);for(let e of Object.keys(bn)){let[n,i,r]=yt(e,8.2,0,3.6);this.tags.push({text:Zs[e].name,href:"#elevenlight/"+e,x:n,y:i,z:r,string:e,on:()=>(this.mode==="seat"||this.mode==="walk")&&dt(this.x,this.z)<6.9})}for(let e of this.tags)e.k&&(e.on=()=>this.airy()||this.mode==="walk"&&this.line===e.k&&dt(e.x-this.x,e.z-this.z)<e.r&&this.s>6);this.tags.push({text:"The Year Tree",href:"#tree",x:Je[0],y:118,z:Je[1],on:()=>this.airy()},{text:"The Skycourt",href:"#arena",x:$e[0],y:104,z:$e[1],on:()=>this.airy()||this.mode==="walk"&&this.line==="court"&&this.s>30},{text:"The lunch table",href:"#elevenlight/table",x:0,y:6,z:0,on:()=>this.airy()||this.mode==="walk"&&dt(this.x,this.z)>12&&dt(this.x,this.z)<44});{let[e,n]=yt("sacramento",this.E.sacramento-1.2,0);this.tags.push({text:"Get on the train",sub:"Once around the city",href:"#elevenlight/train",x:e,y:9.1,z:n,on:()=>this.airy()||this.mode==="walk"&&this.line==="sacramento"&&dt(e-this.x,n-this.z)<(this.aloft?16:26)})}this.tags.push({text:"Ride the airship",href:"#elevenlight/airship",on:()=>this.airy(),at:()=>{let e=this.ships.state[0];return[e.x,e.y+6,e.z]}}),this.tagBox.innerHTML=this.tags.map(e=>`<a class="tag" href="${e.href}" hidden><b>${e.text}</b>${e.sub?`<span>${e.sub}</span>`:""}</a>`).join(""),[...this.tagBox.children].forEach((e,n)=>this.tags[n].el=e)}level(){return this.choices.quality==="auto"?this.auto??=this.low?1:3:{low:0,medium:1,high:3}[this.choices.quality]??2}size(t){let e=this.canvas.parentElement,n=e.clientWidth,i=e.clientHeight;if(!n||!i)return;this.w=n,this.h=i;let r=this.choices.quality,o=r==="auto"?this.ratio:r==="high"?mt(devicePixelRatio||1,2):r==="medium"?mt(devicePixelRatio||1,1):.72,c=ft(2,me(n*o)),a=ft(2,me(i*o));this.r.setSize(c,a,!1);let l=this.light,u=this.level()<1?0:4;l.samples!==u&&(l.samples=u,l.W=0),l.size(c,a),this.floor?.material.uniforms.uRes.value.set(c,a),this.cam.aspect=n/i,this.fov=(n/i<.8?74:n/i<1.3?70:64)+(this.choices.fov||0),this.cam.fov=this.fov-(this.zoom||0),this.cam.updateProjectionMatrix(),this.ready&&!this.running&&this.draw()}start(){if(this.running)return;this.running=!0,this.last=performance.now();let t=e=>{if(!this.running)return;this.raf=requestAnimationFrame(t);let n=kt((e-this.last)/1e3,0,.05);this.pace(e-this.last),this.last=e,this.step(n),this.draw()};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf),this.walker.release()}pace(t){if(t>250||this.choices.quality!=="auto"||this.mode==="fly"||!document.hasFocus()||((this.ms??=[]).push(t),this.ms.length<50))return;let e=[...this.ms].sort((n,i)=>n-i)[25];this.ms=[],e>24&&this.ratio>.8?(this.ratio=ft(.8,this.ratio*.84),this.size()):e<17.6&&this.ratio<this.best&&(this.climbs=(this.climbs||0)+1)<4?(this.ratio=mt(this.best,this.ratio*1.18),this.size()):e>27&&this.auto>0&&(this.auto--,this.size())}draw(){let t=this.cam,e=this.light,{scene:n}=this,i=this.level();this.r.info.reset(),this.walker.view(t);let r=e.H/(2*Math.tan(t.fov*K/360));for(let l of this.sized||[])l.uniforms.uPx.value=r;if(this.auraPts){let l=this.auraPts.material.uniforms.uOn;l.value+=((this.gyo?1:0)-l.value)*(this.running?.12:1),this.auraPts.visible=l.value>.01,e.gyo=l.value}let o=t.position.y,c=i<1?0:ft(1-Ce(11,17,o),Ce(120,165,t.position.z)*(1-Ce(70,130,o))),a=this.floor.material.uniforms;a.uMirrorOn.value=c,c>.01&&!(this.low&&this.running&&this.tick%2&&a.uMirror.value)&&(a.uMirror.value=null,e.reflect(n,t),a.uMirror.value=e.mirror.texture),e.strength=i<1?0:1,e.draw(n,t),this.tagBox&&this.place()}place(){let t=this.cam,e=pe(),n=[];t.updateMatrixWorld();for(let i of this.tags){if(!i.el)continue;i.npc&&(i.x=i.npc.x,i.y=i.npc.top+.06,i.z=i.npc.z),i.at&&([i.x,i.y,i.z]=i.at());let r=i.on()&&!this.paused&&this.choices.labels&&!this.camera;if(r&&(e.set(i.x,i.y,i.z).project(t),r=e.z<1&&Rt(e.x)<.97&&Rt(e.y)<.95),r){let o=(e.x+1)/2*this.w,c=(1-e.y)/2*this.h;i.bw??=Math.max(i.text.length*9,(i.sub||"").length*7.4)+30;let a=i.bw/2,l=kt(o,a+8,this.w-a-8);r=c>70&&c<this.h-150&&!n.some(([u,h,d])=>Rt(u-l)<d+a+6&&Rt(h-c)<42),r&&(n.push([l,c,a]),i.el.style.transform=`translate(${l.toFixed(1)}px,${c.toFixed(1)}px) translate(-50%,-100%)`)}i.shown!==r&&(i.shown=r,i.el.hidden=!r)}}async snap(){let t=this.light,[e,n]=[t.W,t.H],i=mt(2,3e3/e);this.r.setSize(e*i|0,n*i|0,!1),t.size(e*i|0,n*i|0),this.floor.material.uniforms.uRes.value.set(e*i|0,n*i|0),this.draw();let r=await new Promise(o=>this.canvas.toBlob(o,"image/jpeg",.93));return this.size(!0),this.draw(),r}step(t){if(this.t+=t,this.tick++,this.light.u.uTime.value=this.t,this.tween){let r=this.tween;r.t+=t/r.time,Object.assign(this,r.fn(mt(1,r.t))),r.t>=1&&(this.tween=null,r.done?.())}else this.walker.step(t);this.dt=t,this.sparks.step(this.t,t,["walk","wings"].includes(this.mode)?this:null,r=>{this.found.add(r),this.hints(),this.on.spark?.(r,$0[r],this.found.size)});let e={x:this.x,z:this.z,side:this.side||0},n=this.reduce;{let r=this.city.gate,o=r&&this.mode==="walk"&&this.line==="school"?this.s-r.s:null;o!==null&&this.under!=null&&o*this.under<0&&Rt(o)<2&&(r.ring(),this.on.sound?.("chime")),this.under=o}n||(this.crowd.step(this.t,t,this.air.rain>.25?1:0,this.mode==="walk"?e:null),this.birds.step(this.t,t,e,this.mode==="walk")),this.train.step(t,n),this.ships.step(n?0:this.t),this.aboard(),this.mode==="ride"&&Object.assign(this,this.seatOn()),this.sweep(n?0:this.t);for(let r of this.anim)r(this.t,t);this.jewel&&(this.jewel.rotation.y=-ve("fits")+(n?.25:U(this.t*.6)*.6)),this.weather(t);let i=1-this.light.u.uDay.value;this.fest=(this.fest||0)+((this.choices.festival?1:0)-(this.fest||0))*mt(1,t*.5),this.lanterns.set(this.fest),this.choices.festival&&!this.works.busy&&!n&&i>.4&&(this.rocket=(this.rocket||9)-t)<0&&(this.rocket=16,this.works.show(5)),this.works.step(this.t,t,()=>this.on.sound?.("boom")),this.tick%14===0&&this.prints&&!this.tween&&this.prints.sharpen({x:this.x,y:this.y,z:this.z},Cy(this.yaw,this.pitch),this.low?5:12),this.on.near?.(this.train.train,this)}go(t,e,n){if(this.walker.halt(),this.reduce||e<=0){Object.assign(this,t(1)),n?.();return}this.mode="fly",this.tween={fn:t,time:e,t:0,done:n}}skip(){if(this.tween){let t=this.tween;this.tween=null,Object.assign(this,t.fn(1)),t.done?.()}}path(t,{lift:e=0,time:n}={}){let i={x:this.x,y:this.y,z:this.z,yaw:this.yaw,pitch:this.pitch},r=Le(t.yaw-i.yaw),o=dt(t.x-i.x,t.z-i.z,t.y-i.y),c=e||mt(26,ft(0,o-9)*.2+(o>2&&dt(i.x,i.z)<3?1.15:0));return[a=>{let l=Si(a),u=Si(kt(a*1.15));return{x:lt(i.x,t.x,l),z:lt(i.z,t.z,l),y:lt(i.y,t.y,l)+c*U(K*l),yaw:i.yaw+r*u,pitch:lt(i.pitch,t.pitch,l)-U(K*l)*mt(.5,c*.03)}},n??kt(.8+o*.045,.9,3.6)]}sit(){this.off();let[t,e]=this.path(kr);this.go(t,this.mode==="none"?0:e,()=>{this.mode="seat"}),this.tell("table")}arrive(){let t=[[-196,20,430],[-150,24,344],[-92,44,262],[-50,54,196],[-32,46,132],[-13,30,84],[-1.2,16,50],[0,8.6,26],[0,3,9.5],[kr.x,kr.y,kr.z]],e=[[-60,30,180],[-30,34,120],[4,36,40],[0,34,-20],[0,30,-80],[0,24,-118],[0,17,-118],[0,7,-60],[0,1.9,-22],[0,.72,-6]],n=new Wn(t.map(r=>pe(...r)),!1,"centripetal"),i=new Wn(e.map(r=>pe(...r)));n.arcLengthDivisions=400,this.go(r=>{let o=r<.5?lt(0,.5,(r*2)**1.25):1-.5*(1-(r-.5)*2)**1.9,c=o*.35+.65*Si(o),a=n.getPointAt(mt(1,c)),l=n.getUtoTmapping(mt(1,c)),u=i.getPoint(l).sub(a),h=Ce(.9,1,c);return{x:a.x,y:a.y,z:a.z,yaw:de(u.x,-u.z)*(1-h)+kr.yaw*h,pitch:lt(de(u.y,dt(u.x,u.z)),kr.pitch,h)}},11.5,()=>{this.mode="seat",this.tell("table")}),this.tell("arrive")}toLine(t,e=6.7){this.off();let[n,i]=yt(t,e),r=ve(t),[o,c]=this.path({x:n,y:zc,z:i,yaw:r,pitch:.045});this.go(o,c,()=>{this.mode="walk",this.where()}),this.tell(t)}toPhoto(t){let e=this.byId.get(t);if(!e||e.round)return!1;if(this.off(),e.tree)return this.climb(e.u-.13),!0;let[n,i]=yt(e.key,ft(5.4,e.s-(e.tier?3.3:2)),-e.e*.6),r=de(e.x-n,-(e.z-i)),o=dt(e.x-n,e.z-i),[c,a]=this.path({x:n,y:zc,z:i,yaw:r,pitch:de(e.y-e.h/2-zc,o)});return this.go(c,a,()=>{this.mode="walk",this.where()}),this.tell(e.key),!0}skyline(){this.with&&this.bye(),this.off();let t=this.orbit(this.spin=.5),[e,n]=this.path(t,{lift:4,time:3});this.go(e,n,()=>{this.mode="sky"}),this.tell("sky")}orbit(t){let e=this.w/this.h<.9?178:138;return{x:U(t)*e,y:74,z:B(t)*e,yaw:-t,pitch:-.36}}climb(t=0){this.off(),this.u=t,this.look=this.ahead(t);let e=this.onStair(),n=this.mode!=="tree",[i,r]=this.path(e,{time:n?3.4:1.8});this.go(i,this.mode==="none"?0:r,()=>{this.mode="tree"}),this.tell("tree")}ahead(t){let e=this.hangs.filter(c=>c.tree&&c.u>t+.05&&c.u<t+.5).sort((c,a)=>c.u-a.u)[0];if(!e)return[-.5,.24];let n=Hi(t,-.25),i=e.x-n.x,r=e.z-n.z,o=this.w/this.h<.9;return[kt(Le(de(i,-r)-n.a-K/2),-1.3,1.3)-(o?0:.2),kt(de(e.y-e.h/2-n.y-1.66,dt(i,r))-(o?.1:.04),-.2,.6)]}onStair(){let t=Hi(this.u,-.25);return{x:t.x,y:t.y+1.66,z:t.z,yaw:t.a+K/2+this.look[0],pitch:this.look[1]}}lift(){this.off();let t=$e[0],e=$e[1]-19.4,n={x:t,y:3.4,z:e,yaw:0,pitch:.02},[i,r]=this.path(n,{time:this.mode==="none"?0:2.6});this.tell("arena"),this.go(i,this.mode==="none"?0:r,()=>{this.go(o=>{let c=Si(o);return{x:t,y:lt(3.4,76.25,c),z:lt(e,$e[1]-14.2,Ce(.86,1,o)),yaw:0,pitch:lt(.02,-.3,Ce(.2,.9,o))}},8.5,()=>{this.mode="deck",this.a=0,this.look=[.5,.02]})})}onDeck(){return{x:$e[0]+U(this.a)*14,y:76.25,z:$e[1]-B(this.a)*14,yaw:this.a+this.look[0],pitch:this.look[1]}}ride(t){this.with&&this.bye(),this.vehicle=t,this.look=t==="train"?[.12,-.03]:[0,-.17];let e=this.seatOn(),[n,i]=this.path(e,{time:this.mode==="none"?0:3,lift:10}),r={x:this.x,y:this.y,z:this.z,yaw:this.yaw,pitch:this.pitch};this.go(o=>{let c=Si(o),a=this.seatOn();return{x:lt(r.x,a.x,c),y:lt(r.y,a.y,c)+U(K*c)*8,z:lt(r.z,a.z,c),yaw:r.yaw+Le(a.yaw-r.yaw)*c,pitch:lt(r.pitch,a.pitch,c)}},this.mode==="none"?0:2.8,()=>{this.mode="ride"}),this.tell(t)}seatOn(){let t=this.reduce?0:U(this.t*9.1)*.0035+U(this.t*23)*.0015;if(this.vehicle==="train"){let i=this.train.train,r=U(i.ry),o=B(i.ry),c=-.42,a=.4;return{x:i.x+c*o+a*r,y:8.8+t*mt(1,i.v/9),z:i.z-c*r+a*o,yaw:K-i.ry+this.look[0],pitch:this.look[1]}}let e=this.ships.state[0],n=4.95;return{x:e.x+B(e.a)*n,y:e.y-4.42,z:e.z+U(e.a)*n,yaw:e.a+K/2+.62+this.look[0],pitch:this.look[1]}}aboard(){let t=!!this.vehicle&&(this.mode==="ride"||(this.tween?.t||0)>.94),e=this.light.u.uDay.value,n=this.train.train,i=this.ships.state[0];if(n.aboard=this.cabin.visible=t&&this.vehicle==="train",this.rail.visible=t&&this.vehicle==="airship",this.cabin.visible&&(this.cabin.position.set(n.x,6.74,n.z),this.cabin.rotation.y=n.ry,this.cabin.material.color.setScalar(1+e*.7)),this.rail.visible){this.rail.position.set(i.x,i.y,i.z),this.rail.rotation.set(.03,i.ry,0,"YXZ");let r=this.light.u.uSkyUp.value;this.rail.material.color.setRGB(1+r.x*3.2,1+r.y*3.6,1+r.z*4.6)}}off(){this.vehicle=null,this.perch=null,this.mode==="wings"&&(this.mode="walk",this.flight.roll=0)}tell(t){this.told!==t&&(this.told=t,this.on.place?.(t))}where(){let t=dt(this.x,this.z),e=de(this.x,-this.z),n=null,i=9;for(let r of Object.keys(bn)){let o=Rt(Le(e-ve(r)));o<i&&(i=o,n=r)}this.line=n,this.s=t*B(i),this.side=t*U(Le(e-ve(n))),this.mode==="walk"&&this.tell(this.perch>1?"roof":t>5.6&&Rt(this.side)<5?n:"table")}upstairs(t,e){let n=this.city.station,i=ve(n.k),r=U(i),o=-B(i),c=t*r+e*o-n.s,a=-t*o+e*r,l=Rt(a);return c>-6.42&&c<-2.95&&l<13.9?{deck:!0,y:n.deck+.05,ds:c}:c>-13.3&&c<=-6.42&&Rt(l-3.6)<.9?{deck:!1,y:kt((c+12.95)/6.3)*(n.deck+.05),ds:c}:null}street(t,e,n){let i=dt(t,e);if(i<13.2)return!0;let r=de(t,-e);for(let o of Object.keys(bn)){let c=Le(r-ve(o));if(Rt(c)>.6)continue;let a=i*B(c),l=Rt(i*U(c)),u=this.E[o];if(n&&o==="sacramento"&&a>u-13)return!1;if(l<5.15&&a<u-(o==="fits"?3.6:o==="school"?9:o==="sacramento"?11:3)||o==="sacramento"&&a<u-1.4&&l<(a<u-9.9?5.15:2.35)||o==="quiet"&&a<u+23.6&&l<(a<u+7?2:9.4)||o==="court"&&a<u+14.6&&l<7.1||o==="school"&&a<104&&l<(a<u-3?3.9:a<u+7?3.1:2.4))return!0}return!1}free(t,e){if(this.perch!=null)return(this.street(t,e,!0)?0:this.relief.at(t,e))<=this.perch+.55;let n=dt(t,e);if(n>30&&t>0&&e>0){let r=this.upstairs(t,e);if(this.aloft){if(r)return!0;if(this.upstairs(this.x,this.z)?.ds>-12.4)return!1}else if(r&&!r.deck)return r.ds<-11.8}if(Rt(t)<2.5&&Rt(e)<1.45)return!1;for(let[r,o,c]of this.city.walls)if((t-r)**2+(e-o)**2<(c+.24)**2)return!1;if(n<13.2)return!0;let i=de(t,-e);for(let r of Object.keys(bn)){let o=Le(i-ve(r));if(Rt(o)>.6)continue;let c=n*B(o),a=Rt(n*U(o)),l=this.E[r];if(a<5.15&&c<l-(r==="fits"?3.6:r==="school"?9:r==="sacramento"?11:3)||r==="sacramento"&&c<l-1.4&&a<(c<l-9.9?5.15:2.35)||r==="quiet"&&c<l+23.6&&a<(c<l+7?2:9.4)||r==="court"&&c<l+14.6&&a<7.1||r==="school"&&c<104&&a<(c<l-3?3.9:c<l+7?3.1:2.4))return!0}return!1}nearest(){let t="school",e=9;for(let n of Object.keys(bn)){let i=Rt(Le(this.yaw-ve(n)));i<e&&(e=i,t=n)}return t}ray(t,e){let n=new Io;return n.setFromCamera(new pt(t/this.w*2-1,1-e/this.h*2),this.cam),n.ray}at(t,e){if(!this.prints||this.mode==="sky"||this.mode==="ride")return null;let n=this.ray(t,e),i=this.prints.hit(n),r=(this.mode==="seat"||this.mode==="walk")&&this.squad?.hit(n);return r&&(!i||r.d<i.d)?r:i}open(t){t.who?this.on.jump?.("#elevenlight/with/"+t.who.name.toLowerCase()):this.on.photo?.(t.it.p.i,t.it.key)}input(){this.walker.input()}},Iy=()=>ri.length*Fu*.92;return lm(Py);})();
