(()=>{var Nh=0,ic=1,Oh=2;var sc=1,Bh=2,Xn=3,Un=0,Ut=1,Sn=2,li=0,Xi=1,es=2,rc=3,ac=4,zh=5,Ti=100,kh=101,Vh=102,Hh=103,Gh=104,Wh=200,Xh=201,qh=202,Yh=203,Pa=204,La=205,Zh=206,$h=207,Jh=208,Kh=209,jh=210,Qh=211,eu=212,tu=213,nu=214,lo=0,co=1,ho=2,qi=3,uo=4,fo=5,po=6,mo=7,oc=0,iu=1,su=2,ci=0,ru=1,au=2,ou=3,lu=4,cu=5,hu=6,uu=7;var lc=300,ts=301,ns=302,go=303,xo=304,Br=306,Us=1e3,wi=1001,Da=1002,an=1003,du=1004;var zr=1005;var Fn=1006,_o=1007;var Ii=1008;var qn=1009,cc=1010,hc=1011,Ws=1012,vo=1013,Pi=1014,Bn=1015,Xs=1016,yo=1017,Mo=1018,qs=1020,uc=35902,dc=1021,fc=1022,wn=1023,Fs=1026,Ys=1027,bo=1028,So=1029,pc=1030,wo=1031;var To=1033,kr=33776,Vr=33777,Hr=33778,Gr=33779,Eo=35840,Ao=35841,Co=35842,Ro=35843,Io=36196,Po=37492,Lo=37496,Do=37808,Uo=37809,Fo=37810,No=37811,Oo=37812,Bo=37813,zo=37814,ko=37815,Vo=37816,Ho=37817,Go=37818,Wo=37819,Xo=37820,qo=37821,Wr=36492,Yo=36494,Zo=36495,mc=36283,$o=36284,Jo=36285,Ko=36286;var vr=2300,Ua=2301,Ra=2302,$l=2400,Jl=2401,Kl=2402;var fu=3200,pu=3201;var mu=0,gu=1,hi="",tn="srgb",Yi="srgb-linear",yr="linear",it="srgb";var Wi=7680;var jl=519,xu=512,_u=513,vu=514,gc=515,yu=516,Mu=517,bu=518,Su=519,Ql=35044;var xc="300 es",Dn=2e3,Mr=2001;var ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uh=1234567,mr=Math.PI/180,Ns=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function _c(i,e){return(i%e+e)%e}function hf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function uf(i,e,t){return i!==e?(t-i)/(e-i):0}function gr(i,e,t){return(1-t)*i+t*e}function df(i,e,t,n){return gr(i,e,1-Math.exp(-t*n))}function ff(i,e=1){return e-Math.abs(_c(i,e*2)-e)}function pf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function mf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xf(i,e){return i+Math.random()*(e-i)}function _f(i){return i*(.5-Math.random())}function vf(i){i!==void 0&&(uh=i);let e=uh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yf(i){return i*mr}function Mf(i){return i*Ns}function bf(i){return(i&i-1)===0&&i!==0}function Sf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ls(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xr={DEG2RAD:mr,RAD2DEG:Ns,generateUUID:Zs,clamp:Xe,euclideanModulo:_c,mapLinear:hf,inverseLerp:uf,lerp:gr,damp:df,pingpong:ff,smoothstep:pf,smootherstep:mf,randInt:gf,randFloat:xf,randFloatSpread:_f,seededRandom:vf,degToRad:yf,radToDeg:Mf,isPowerOfTwo:bf,ceilPowerOfTwo:Sf,floorPowerOfTwo:wf,setQuaternionFromProperEuler:Tf,normalize:en,denormalize:Ls},De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==p||h!==g){let m=1-o,f=c*d+l*p+h*g+u*x,w=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let E=Math.sqrt(b),C=Math.atan2(E,f*w);m=Math.sin(m*C)/E,o=Math.sin(o*C)/E}let _=o*w;if(c=c*m+d*_,l=l*m+p*_,h=h*m+g*_,u=u*m+x*_,m===1-o){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*p-l*d,e[t+1]=c*g+h*d+l*u-o*p,e[t+2]=l*g+h*p+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new D,dh=new oi,ke=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],w=s[1],b=s[4],_=s[7],E=s[2],C=s[5],T=s[8];return r[0]=a*x+o*w+c*E,r[3]=a*m+o*b+c*C,r[6]=a*f+o*_+c*T,r[1]=l*x+h*w+u*E,r[4]=l*m+h*b+u*C,r[7]=l*f+h*_+u*T,r[2]=d*x+p*w+g*E,r[5]=d*m+p*b+g*C,r[8]=d*f+p*_+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(El.makeScale(e,t)),this}rotate(e){return this.premultiply(El.makeRotation(-e)),this}translate(e,t){return this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},El=new ke;function vc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wu(){let i=Os("canvas");return i.style.display="block",i}var fh={};function Zi(i){i in fh||(fh[i]=!0,console.warn(i))}function Tu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ph=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mh=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ef(){let i={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===it&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?yr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yi]:{primaries:e,whitePoint:n,transfer:yr,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:it,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var Je=Ef();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,Fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_s===void 0&&(_s=Os("canvas")),_s.width=e.width,_s.height=e.height;let s=_s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Os("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Af=0,Bs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Al(s[a].image)):r.push(Al(s[a]))}else r=Al(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cf=0,Cl=new D,Yt=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=Fn,a=Ii,o=wn,c=qn,l=i.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Zs(),this.name="",this.source=new Bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Us:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Us:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=lc;Yt.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(p+1)/2,E=(f+1)/2,C=(h+d)/4,T=(u+x)/4,A=(g+m)/4;return b>_&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=C/n,r=T/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=C/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=A/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Yt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},br=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),la.subVectors(this.max,cr),vs.subVectors(e.a,cr),ys.subVectors(e.b,cr),Ms.subVectors(e.c,cr),xi.subVectors(ys,vs),_i.subVectors(Ms,ys),ki.subVectors(vs,Ms);let t=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-ki.z,ki.y,xi.z,0,-xi.x,_i.z,0,-_i.x,ki.z,0,-ki.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-ki.y,ki.x,0];return!Rl(t,vs,ys,Ms,la)||(t=[1,0,0,0,1,0,0,0,1],!Rl(t,vs,ys,Ms,la))?!1:(ca.crossVectors(xi,_i),t=[ca.x,ca.y,ca.z],Rl(t,vs,ys,Ms,la))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ei=[new D,new D,new D,new D,new D,new D,new D,new D],In=new D,oa=new Gn,vs=new D,ys=new D,Ms=new D,xi=new D,_i=new D,ki=new D,cr=new D,la=new D,ca=new D,Vi=new D;function Rl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vi.fromArray(i,r);let o=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),c=e.dot(Vi),l=t.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Rf=new Gn,hr=new D,Il=new D,Nn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);let t=hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(Il)),this.expandByPoint(hr.copy(e.center).sub(Il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ti=new D,Pl=new D,ha=new D,vi=new D,Ll=new D,ua=new D,Dl=new D,zs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pl.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(Pl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ha),o=vi.dot(this.direction),c=-vi.dot(ha),l=vi.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pl).addScaledVector(ha,d),p}intersectSphere(e,t){ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,s,r){Ll.subVectors(t,e),ua.subVectors(n,e),Dl.crossVectors(Ll,ua);let a=this.direction.dot(Dl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vi.subVectors(this.origin,e);let c=o*this.direction.dot(ua.crossVectors(vi,ua));if(c<0)return null;let l=o*this.direction.dot(Ll.cross(vi));if(l<0||c+l>a)return null;let h=-o*vi.dot(Dl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,p,g,x,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),a=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d+x*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(If,e,Pf)}lookAt(e,t,n){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),yi.crossVectors(n,dn),yi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),yi.crossVectors(n,dn)),yi.normalize(),da.crossVectors(dn,yi),s[0]=yi.x,s[4]=da.x,s[8]=dn.x,s[1]=yi.y,s[5]=da.y,s[9]=dn.y,s[2]=yi.z,s[6]=da.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],w=n[3],b=n[7],_=n[11],E=n[15],C=s[0],T=s[4],A=s[8],v=s[12],M=s[1],I=s[5],z=s[9],U=s[13],N=s[2],G=s[6],H=s[10],Z=s[14],V=s[3],Q=s[7],ee=s[11],ge=s[15];return r[0]=a*C+o*M+c*N+l*V,r[4]=a*T+o*I+c*G+l*Q,r[8]=a*A+o*z+c*H+l*ee,r[12]=a*v+o*U+c*Z+l*ge,r[1]=h*C+u*M+d*N+p*V,r[5]=h*T+u*I+d*G+p*Q,r[9]=h*A+u*z+d*H+p*ee,r[13]=h*v+u*U+d*Z+p*ge,r[2]=g*C+x*M+m*N+f*V,r[6]=g*T+x*I+m*G+f*Q,r[10]=g*A+x*z+m*H+f*ee,r[14]=g*v+x*U+m*Z+f*ge,r[3]=w*C+b*M+_*N+E*V,r[7]=w*T+b*I+_*G+E*Q,r[11]=w*A+b*z+_*H+E*ee,r[15]=w*v+b*U+_*Z+E*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+x*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+t*l*u-t*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],w=u*m*l-x*d*l+x*c*p-o*m*p-u*c*f+o*d*f,b=g*d*l-h*m*l-g*c*p+a*m*p+h*c*f-a*d*f,_=h*x*l-g*u*l+g*o*p-a*x*p-h*o*f+a*u*f,E=g*u*c-h*x*c-g*o*d+a*x*d+h*o*m-a*u*m,C=t*w+n*b+s*_+r*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/C;return e[0]=w*T,e[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*T,e[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*f+n*c*f)*T,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*T,e[4]=b*T,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*T,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*f-t*c*f)*T,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*p+t*c*p)*T,e[8]=_*T,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*f-t*u*f)*T,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*f+t*o*f)*T,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*p-t*o*p)*T,e[12]=E*T,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*T,e[14]=(g*o*s-a*x*s-g*n*c+t*x*c+a*n*m-t*o*m)*T,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,x=a*h,m=a*u,f=o*u,w=c*l,b=c*h,_=c*u,E=n.x,C=n.y,T=n.z;return s[0]=(1-(x+f))*E,s[1]=(p+_)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(p-_)*C,s[5]=(1-(d+f))*C,s[6]=(m+w)*C,s[7]=0,s[8]=(g+b)*T,s[9]=(m-w)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=bs.set(s[0],s[1],s[2]).length(),a=bs.set(s[4],s[5],s[6]).length(),o=bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Pn.copy(this);let l=1/r,h=1/a,u=1/o;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Dn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Dn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Mr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Dn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Dn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Mr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bs=new D,Pn=new nt,If=new D(0,0,0),Pf=new D(1,1,1),yi=new D,da=new D,dn=new D,gh=new nt,xh=new oi,Mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xh.setFromEuler(this),this.setFromQuaternion(xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lf=0,_h=new D,Ss=new oi,ni=new nt,fa=new D,ur=new D,Df=new D,Uf=new oi,vh=new D(1,0,0),yh=new D(0,1,0),Mh=new D(0,0,1),bh={type:"added"},Ff={type:"removed"},ws={type:"childadded",child:null},Ul={type:"childremoved",child:null},Rt=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Mn,n=new oi,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new ke}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(Mh,e)}translateOnAxis(e,t){return _h.copy(e).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(Mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fa.copy(e):fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ur,fa,this.up):ni.lookAt(fa,ur,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(ni),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bh),ws.child=e,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ff),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bh),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,Df),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Uf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Rt.DEFAULT_UP=new D(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new D,ii=new D,Fl=new D,si=new D,Ts=new D,Es=new D,Sh=new D,Nl=new D,Ol=new D,Bl=new D,zl=new gt,kl=new gt,Vl=new gt,Si=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),ii.subVectors(n,t),Fl.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(ii),c=Ln.dot(Fl),l=ii.dot(ii),h=ii.dot(Fl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(a,si.y),c.addScaledVector(o,si.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return zl.setScalar(0),kl.setScalar(0),Vl.setScalar(0),zl.fromBufferAttribute(e,t),kl.fromBufferAttribute(e,n),Vl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(zl,r.x),a.addScaledVector(kl,r.y),a.addScaledVector(Vl,r.z),a}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),ii.subVectors(e,t),Ln.cross(ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Ln.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ts.subVectors(s,n),Es.subVectors(r,n),Nl.subVectors(e,n);let c=Ts.dot(Nl),l=Es.dot(Nl);if(c<=0&&l<=0)return t.copy(n);Ol.subVectors(e,s);let h=Ts.dot(Ol),u=Es.dot(Ol);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ts,a);Bl.subVectors(e,r);let p=Ts.dot(Bl),g=Es.dot(Bl);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Es,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Sh.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Sh,o);let f=1/(m+x+d);return a=x*f,o=d*f,t.copy(n).addScaledVector(Ts,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Hl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Je.workingColorSpace){if(e=_c(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Hl(a,r,e+1/3),this.g=Hl(a,r,e),this.b=Hl(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=Eu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return Je.workingToColorSpace(qt.copy(this),e),Math.round(Xe(qt.r*255,0,255))*65536+Math.round(Xe(qt.g*255,0,255))*256+Math.round(Xe(qt.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(qt.copy(this),t);let n=qt.r,s=qt.g,r=qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=tn){Je.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,s=qt.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(pa);let n=gr(Mi.h,pa.h,t),s=gr(Mi.s,pa.s,t),r=gr(Mi.l,pa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Qe;Qe.NAMES=Eu;var Nf=0,Ei=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Xi,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=La,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pa&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$i=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new D,ma=new De,Of=0,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Of++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ql,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ls(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ls(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ls(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ls(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ls(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ql&&(e.usage=this.usage),e}};var Sr=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wr=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bf=0,_n=new nt,Gl=new Rt,As=new D,fn=new Gn,dr=new Gn,Ot=new D,It=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vc(e)?wr:Sr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return Gl.lookAt(e),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(fn.min,dr.min),fn.expandByPoint(Ot),Ot.addVectors(fn.max,dr.max),fn.expandByPoint(Ot)):(fn.expandByPoint(dr.min),fn.expandByPoint(dr.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ot.fromBufferAttribute(o,l),c&&(As.fromBufferAttribute(e,l),Ot.add(As)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new D,c[A]=new D;let l=new D,h=new D,u=new D,d=new De,p=new De,g=new De,x=new D,m=new D;function f(A,v,M){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,v),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[A].add(x),o[v].add(x),o[M].add(x),c[A].add(m),c[v].add(m),c[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let A=0,v=w.length;A<v;++A){let M=w[A],I=M.start,z=M.count;for(let U=I,N=I+z;U<N;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new D,_=new D,E=new D,C=new D;function T(A){E.fromBufferAttribute(s,A),C.copy(E);let v=o[A];b.copy(v),b.sub(E.multiplyScalar(E.dot(v))).normalize(),_.crossVectors(C,v);let I=_.dot(c[A])<0?-1:1;a.setXYZW(A,b.x,b.y,b.z,I)}for(let A=0,v=w.length;A<v;++A){let M=w[A],I=M.start,z=M.count;for(let U=I,N=I+z;U<N;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new Ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wh=new nt,Hi=new zs,ga=new Nn,Th=new D,xa=new D,_a=new D,va=new D,Wl=new D,ya=new D,Eh=new D,Ma=new D,pt=class extends Rt{constructor(e=new It,t=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ya.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Wl.fromBufferAttribute(u,e),a?ya.addScaledVector(Wl,h):ya.addScaledVector(Wl.sub(t),h))}t.add(ya)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(ga.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(ga,Th)===null||Hi.origin.distanceToSquared(Th)>(e.far-e.near)**2))&&(wh.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(wh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,E=b;_<E;_+=3){let C=o.getX(_),T=o.getX(_+1),A=o.getX(_+2);s=ba(this,f,e,n,l,h,u,C,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);s=ba(this,a,e,n,l,h,u,w,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,E=b;_<E;_+=3){let C=_,T=_+1,A=_+2;s=ba(this,f,e,n,l,h,u,C,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=m,b=m+1,_=m+2;s=ba(this,a,e,n,l,h,u,w,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function zf(i,e,t,n,s,r,a,o){let c;if(e.side===Ut?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Un,o),c===null)return null;Ma.copy(o),Ma.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ma);return l<t.near||l>t.far?null:{distance:l,point:Ma.clone(),object:i}}function ba(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,xa),i.getVertexPosition(c,_a),i.getVertexPosition(l,va);let h=zf(i,e,t,n,xa,_a,va,Eh);if(h){let u=new D;Si.getBarycoord(Eh,xa,_a,va,u),s&&(h.uv=Si.getInterpolatedAttribute(s,o,c,l,u,new De)),r&&(h.uv1=Si.getInterpolatedAttribute(r,o,c,l,u,new De)),a&&(h.normal=Si.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new D,materialIndex:0};Si.getNormal(xa,_a,va,d.normal),h.face=d,h.barycoord=u}return h}var Wn=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function g(x,m,f,w,b,_,E,C,T,A,v){let M=_/T,I=E/A,z=_/2,U=E/2,N=C/2,G=T+1,H=A+1,Z=0,V=0,Q=new D;for(let ee=0;ee<H;ee++){let ge=ee*I-U;for(let Pe=0;Pe<G;Pe++){let Ze=Pe*M-z;Q[x]=Ze*w,Q[m]=ge*b,Q[f]=N,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[f]=C>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Pe/T),u.push(1-ee/A),Z+=1}}for(let ee=0;ee<A;ee++)for(let ge=0;ge<T;ge++){let Pe=d+ge+G*ee,Ze=d+ge+G*(ee+1),Be=d+(ge+1)+G*(ee+1),X=d+(ge+1)+G*ee;c.push(Pe,Ze,X),c.push(Ze,Be,X),V+=6}o.addGroup(p,V,v),p+=V,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=is(i[t]);for(let s in n)e[s]=n[s]}return e}function kf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Au={clone:is,merge:Zt},Vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vf,this.fragmentShader=Hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Tr=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new D,Ah=new De,Ch=new De,Vt=class extends Tr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Ah,Ch),t.subVectors(Ch,Ah)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cs=-90,Rs=1,Ba=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Cs,Rs,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Cs,Rs,e,t);r.layers=this.layers,this.add(r);let a=new Vt(Cs,Rs,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Cs,Rs,e,t);o.layers=this.layers,this.add(o);let c=new Vt(Cs,Rs,e,t);c.layers=this.layers,this.add(c);let l=new Vt(Cs,Rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Er=class extends Yt{constructor(e=[],t=ts,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},za=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Er(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:li});r.uniforms.tEquirect.value=t;let a=new pt(s,r),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Fn),new Ba(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},vn=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gf={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ji=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ka=class extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=an,h=an,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Is=new nt,Rh=new nt,Sa=[],Ih=new Gn,Wf=new nt,fr=new pt,pr=new Nn,On=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Ih.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(Ih)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),pr.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),e.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),Rh.multiplyMatrices(n,Is),fr.matrixWorld=Rh,fr.raycast(e,Sa);for(let a=0,o=Sa.length;a<o;a++){let c=Sa[a];c.instanceId=r,c.object=this,t.push(c)}Sa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ka(new Float32Array(s*this.count),s,this.count,bo,Bn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xl=new D,Xf=new D,qf=new ke,Hn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xl.subVectors(n,t).cross(Xf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qf.getNormalMatrix(e),s=this.coplanarPoint(Xl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new Nn,Yf=new De(.5,.5),wa=new D,Ki=class{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],w=r[12],b=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-a,p-h,f-g,E-w).normalize(),s[1].setComponents(l+a,p+h,f+g,E+w).normalize(),s[2].setComponents(l+o,p+u,f+x,E+b).normalize(),s[3].setComponents(l-o,p-u,f-x,E-b).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,p-d,f-m,E-_).normalize();else if(s[4].setComponents(l-c,p-d,f-m,E-_).normalize(),t===Dn)s[5].setComponents(l+c,p+d,f+m,E+_).normalize();else if(t===Mr)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=Yf.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wa.x=s.normal.x>0?e.max.x:e.min.x,wa.y=s.normal.y>0?e.max.y:e.min.y,wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Va=class extends Ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ph=new nt,ec=new zs,Ta=new Nn,Ea=new D,ji=class extends Rt{constructor(e=new It,t=new Va){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,e.ray.intersectsSphere(Ta)===!1)return;Ph.copy(s).invert(),ec.copy(e.ray).applyMatrix4(Ph);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,x=p;g<x;g++){let m=l.getX(g);Ea.fromBufferAttribute(u,m),Lh(Ea,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,x=p;g<x;g++)Ea.fromBufferAttribute(u,g),Lh(Ea,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lh(i,e,t,n,s,r,a){let o=ec.distanceSqToPoint(i);if(o<t){let c=new D;ec.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Cr=class extends Yt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rr=class extends Yt{constructor(e,t,n=Pi,s,r,a,o=an,c=an,l,h=Fs,u=1){if(h!==Fs&&h!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Ir=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],m=n/2,f=0;w(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(p,2));function w(){let _=new D,E=new D,C=0,T=(t-e)/n;for(let A=0;A<=r;A++){let v=[],M=A/r,I=M*(t-e)+e;for(let z=0;z<=s;z++){let U=z/s,N=U*c+o,G=Math.sin(N),H=Math.cos(N);E.x=I*G,E.y=-M*n+m,E.z=I*H,u.push(E.x,E.y,E.z),_.set(G,T,H).normalize(),d.push(_.x,_.y,_.z),p.push(U,1-M),v.push(g++)}x.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){let M=x[v][A],I=x[v+1][A],z=x[v+1][A+1],U=x[v][A+1];(e>0||v!==0)&&(h.push(M,I,U),C+=3),(t>0||v!==r-1)&&(h.push(I,z,U),C+=3)}l.addGroup(f,C,0),f+=C}function b(_){let E=g,C=new De,T=new D,A=0,v=_===!0?e:t,M=_===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let I=g;for(let z=0;z<=s;z++){let N=z/s*c+o,G=Math.cos(N),H=Math.sin(N);T.x=v*H,T.y=m*M,T.z=v*G,u.push(T.x,T.y,T.z),d.push(0,M,0),C.x=G*.5+.5,C.y=H*.5*M+.5,p.push(C.x,C.y),g++}for(let z=0;z<s;z++){let U=E+z,N=I+z;_===!0?h.push(N,N+1,U):h.push(N+1,N,U),A+=3}l.addGroup(f,A,_===!0?1:2),f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new De:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,c=new nt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Xe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Xe(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Pr=class extends bn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ha=class extends Pr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Aa=new D,ql=new Mc,Yl=new Mc,Zl=new Mc,Hs=class extends bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Aa.subVectors(s[0],s[1]).add(s[0]),l=Aa);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Aa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Aa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ql.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),Yl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),Zl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Yl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Zl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(ql.calc(c),Yl.calc(c),Zl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Zf(i,e){let t=1-i;return t*t*e}function $f(i,e){return 2*(1-i)*i*e}function Jf(i,e){return i*i*e}function xr(i,e,t,n){return Zf(i,e)+$f(i,t)+Jf(i,n)}function Kf(i,e){let t=1-i;return t*t*t*e}function jf(i,e){let t=1-i;return 3*t*t*i*e}function Qf(i,e){return 3*(1-i)*i*i*e}function ep(i,e){return i*i*i*e}function _r(i,e,t,n,s){return Kf(i,e)+jf(i,t)+Qf(i,n)+ep(i,s)}var Ga=class extends bn{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_r(e,s.x,r.x,a.x,o.x),_r(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends bn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_r(e,s.x,r.x,a.x,o.x),_r(e,s.y,r.y,a.y,o.y),_r(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends bn{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends bn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends bn{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xr(e,s.x,r.x,a.x),xr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends bn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xr(e,s.x,r.x,a.x),xr(e,s.y,r.y,a.y),xr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Dh(o,c.x,l.x,h.x,u.x),Dh(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},tp=Object.freeze({__proto__:null,ArcCurve:Ha,CatmullRomCurve3:Hs,CubicBezierCurve:Ga,CubicBezierCurve3:Wa,EllipseCurve:Pr,LineCurve:Xa,LineCurve3:qa,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:Lr,SplineCurve:Za});var Ai=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let w=f*d-a;for(let b=0;b<l;b++){let _=b*u-r;g.push(_,-w,0),x.push(0,0,1),m.push(b/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<o;w++){let b=w+l*f,_=w+l*(f+1),E=w+1+l*(f+1),C=w+1+l*f;p.push(b,_,C),p.push(_,E,C)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Dr=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new D,d=new D,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let w=[],b=f/n,_=0;f===0&&a===0?_=.5/t:f===n&&c===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let C=E/t;u.x=-e*Math.cos(s+C*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(s+C*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(C+_,1-b),w.push(l++)}h.push(w)}for(let f=0;f<n;f++)for(let w=0;w<t;w++){let b=h[f][w+1],_=h[f][w],E=h[f+1][w],C=h[f+1][w+1];(f!==0||a>0)&&p.push(b,_,C),(f!==n-1||c<Math.PI)&&p.push(_,E,C)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ur=class i extends It{constructor(e=new Lr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,c=new D,l=new De,h=new D,u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(p,2));function x(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),w(),f()}function m(b){h=e.getPointAt(b/t,h);let _=a.normals[b],E=a.binormals[b];for(let C=0;C<=s;C++){let T=C/s*Math.PI*2,A=Math.sin(T),v=-Math.cos(T);c.x=v*_.x+A*E.x,c.y=v*_.y+A*E.y,c.z=v*_.z+A*E.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function f(){for(let b=1;b<=t;b++)for(let _=1;_<=s;_++){let E=(s+1)*(b-1)+(_-1),C=(s+1)*b+(_-1),T=(s+1)*b+_,A=(s+1)*(b-1)+_;g.push(E,C,A),g.push(C,T,A)}}function w(){for(let b=0;b<=t;b++)for(let _=0;_<=s;_++)l.x=b/t,l.y=_/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new tp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var $a=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ja=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ca(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ka=class extends Qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jl:r=e,o=2*t-n;break;case Kl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jl:a=e,c=2*n-t;break;case Kl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+w*a[l+E]+b*a[c+E]+_*a[u+E];return r}},ja=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Qa=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ca(t,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ca(e.times,Array),values:Ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ka(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vr:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case Ra:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&np(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Ua;var Ci=class extends mn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=vr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};eo.prototype.ValueTypeName="color";var to=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};to.prototype.ValueTypeName="number";var no=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)oi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Fr=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends mn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=vr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};io.prototype.ValueTypeName="vector";var Ia={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},so=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cu=new so,Gs=class{constructor(e){this.manager=e!==void 0?e:Cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Gs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps=new WeakMap,ro=class extends Gs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ia.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Ps.get(a);u===void 0&&(u=[],Ps.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Os("img");function c(){h(),t&&t(this);let u=Ps.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Ps.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Ia.remove(`image:${e}`);let d=Ps.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(u)}Ps.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ia.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Nr=class extends Gs{constructor(e){super(e)}load(e,t,n,s){let r=new Yt,a=new ro(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ao=class extends Tr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var oo=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var bc="\\[\\]\\.:\\/",ip=new RegExp("["+bc+"]","g"),Sc="[^"+bc+"]",sp="[^"+bc.replace("\\.","")+"]",rp=/((?:WC+[\/:])*)/.source.replace("WC",Sc),ap=/(WCOD+)?/.source.replace("WCOD",sp),op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),cp=new RegExp("^"+rp+ap+op+lp+"$"),hp=["material","materials","bones","map"],tc=class{constructor(e,t,n){let s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ip,"")}static parseTrackName(e){let t=cp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=tc;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E_=new Float32Array(1);var Uh=new nt,Or=class{constructor(e,t,n=0,s=1/0){this.ray=new zs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uh),this}intersectObject(e,t=!0,n=[]){return nc(e,this,n,t),n.sort(Fh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)nc(e[s],this,n,t);return n.sort(Fh),n}};function Fh(i,e){return i.distance-e.distance}function nc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)nc(r[a],e,t,!0)}}function wc(i,e,t,n){let s=up(n);switch(t){case dc:return i*e;case bo:return i*e/s.components*s.byteLength;case So:return i*e/s.components*s.byteLength;case pc:return i*e*2/s.components*s.byteLength;case wo:return i*e*2/s.components*s.byteLength;case fc:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case To:return i*e*4/s.components*s.byteLength;case kr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hr:case Gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:case Ro:return Math.max(i,16)*Math.max(e,8)/4;case Eo:case Co:return Math.max(i,8)*Math.max(e,8)/2;case Io:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wr:case Yo:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mc:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jo:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function up(i){switch(i){case qn:case cc:return{byteLength:1,components:1};case Ws:case hc:case Xs:return{byteLength:2,components:1};case yo:case Mo:return{byteLength:2,components:4};case Pi:case vo:case Bn:return{byteLength:4,components:1};case uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");function ju(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function fp(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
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
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Op=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tm=`#ifdef USE_GRADIENTMAP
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
}`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,am=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,dm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,jm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,t0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,y0=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,M0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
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
}`,E0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,P0=`#define MATCAP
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
}`,L0=`#define MATCAP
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
}`,D0=`#define NORMAL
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
}`,U0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,F0=`#define PHONG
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
}`,N0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,O0=`#define STANDARD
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
}`,B0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,z0=`#define TOON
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
}`,k0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,V0=`uniform float size;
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
}`,H0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,W0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,X0=`uniform float rotation;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:xp,alphatest_fragment:_p,alphatest_pars_fragment:vp,aomap_fragment:yp,aomap_pars_fragment:Mp,batching_pars_vertex:bp,batching_vertex:Sp,begin_vertex:wp,beginnormal_vertex:Tp,bsdfs:Ep,iridescence_fragment:Ap,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Ip,clipping_planes_pars_vertex:Pp,clipping_planes_vertex:Lp,color_fragment:Dp,color_pars_fragment:Up,color_pars_vertex:Fp,color_vertex:Np,common:Op,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:zp,displacementmap_pars_vertex:kp,displacementmap_vertex:Vp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Gp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:Zp,envmap_pars_vertex:$p,envmap_physical_pars_fragment:am,envmap_vertex:Jp,fog_vertex:Kp,fog_pars_vertex:jp,fog_fragment:Qp,fog_pars_fragment:em,gradientmap_pars_fragment:tm,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:sm,lights_pars_begin:rm,lights_toon_fragment:om,lights_toon_pars_fragment:lm,lights_phong_fragment:cm,lights_phong_pars_fragment:hm,lights_physical_fragment:um,lights_physical_pars_fragment:dm,lights_fragment_begin:fm,lights_fragment_maps:pm,lights_fragment_end:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:vm,map_fragment:ym,map_pars_fragment:Mm,map_particle_fragment:bm,map_particle_pars_fragment:Sm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Tm,morphinstance_vertex:Em,morphcolor_vertex:Am,morphnormal_vertex:Cm,morphtarget_pars_vertex:Rm,morphtarget_vertex:Im,normal_fragment_begin:Pm,normal_fragment_maps:Lm,normal_pars_fragment:Dm,normal_pars_vertex:Um,normal_vertex:Fm,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:zm,iridescence_pars_fragment:km,opaque_fragment:Vm,packing:Hm,premultiplied_alpha_fragment:Gm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:qm,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Jm,shadowmap_vertex:Km,shadowmask_pars_fragment:jm,skinbase_vertex:Qm,skinning_pars_vertex:e0,skinning_vertex:t0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:a0,transmission_fragment:o0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:d0,background_vert:f0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:x0,cube_frag:_0,depth_vert:v0,depth_frag:y0,distanceRGBA_vert:M0,distanceRGBA_frag:b0,equirect_vert:S0,equirect_frag:w0,linedashed_vert:T0,linedashed_frag:E0,meshbasic_vert:A0,meshbasic_frag:C0,meshlambert_vert:R0,meshlambert_frag:I0,meshmatcap_vert:P0,meshmatcap_frag:L0,meshnormal_vert:D0,meshnormal_frag:U0,meshphong_vert:F0,meshphong_frag:N0,meshphysical_vert:O0,meshphysical_frag:B0,meshtoon_vert:z0,meshtoon_frag:k0,points_vert:V0,points_frag:H0,shadow_vert:G0,shadow_frag:W0,sprite_vert:X0,sprite_frag:q0},ue={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Yn={basic:{uniforms:Zt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Zt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Zt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Zt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Zt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Zt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Zt([ue.points,ue.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Zt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Zt([ue.common,ue.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Zt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Zt([ue.sprite,ue.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Zt([ue.common,ue.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Zt([ue.lights,ue.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Yn.physical={uniforms:Zt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var jo={r:0,b:0,g:0},ss=new Mn,Y0=new nt;function Z0(i,e,t,n,s,r,a){let o=new Qe(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function x(b){let _=!1,E=g(b);E===null?f(o,c):E&&E.isColor&&(f(E,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===Br)?(h===void 0&&(h=new pt(new Wn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:is(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ss.copy(_.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(ss)),h.material.toneMapped=Je.getTransfer(E.colorSpace)!==it,(u!==E||d!==E.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new pt(new Ai(2,2),new pn({name:"BackgroundMaterial",uniforms:is(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Je.getTransfer(E.colorSpace)!==it,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,_){b.getRGB(jo,yc(i)),n.buffers.color.setClear(jo.r,jo.g,jo.b,_,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),c=_,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(o,c)},render:x,addToRenderList:m,dispose:w}}function $0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,I,z,U,N){let G=!1,H=u(U,z,I);r!==H&&(r=H,l(r.object)),G=p(M,U,z,N),G&&g(M,U,z,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(M,I,z,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,I,z){let U=z.wireframe===!0,N=n[M.id];N===void 0&&(N={},n[M.id]=N);let G=N[I.id];G===void 0&&(G={},N[I.id]=G);let H=G[U];return H===void 0&&(H=d(c()),G[U]=H),H}function d(M){let I=[],z=[],U=[];for(let N=0;N<t;N++)I[N]=0,z[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:U,object:M,attributes:{},index:null}}function p(M,I,z,U){let N=r.attributes,G=I.attributes,H=0,Z=z.getAttributes();for(let V in Z)if(Z[V].location>=0){let ee=N[V],ge=G[V];if(ge===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ge=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ge=M.instanceColor)),ee===void 0||ee.attribute!==ge||ge&&ee.data!==ge.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function g(M,I,z,U){let N={},G=I.attributes,H=0,Z=z.getAttributes();for(let V in Z)if(Z[V].location>=0){let ee=G[V];ee===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor));let ge={};ge.attribute=ee,ee&&ee.data&&(ge.data=ee.data),N[V]=ge,H++}r.attributes=N,r.attributesNum=H,r.index=U}function x(){let M=r.newAttributes;for(let I=0,z=M.length;I<z;I++)M[I]=0}function m(M){f(M,0)}function f(M,I){let z=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;z[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),N[M]!==I&&(i.vertexAttribDivisor(M,I),N[M]=I)}function w(){let M=r.newAttributes,I=r.enabledAttributes;for(let z=0,U=I.length;z<U;z++)I[z]!==M[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function b(M,I,z,U,N,G,H){H===!0?i.vertexAttribIPointer(M,I,z,N,G):i.vertexAttribPointer(M,I,z,U,N,G)}function _(M,I,z,U){x();let N=U.attributes,G=z.getAttributes(),H=I.defaultAttributeValues;for(let Z in G){let V=G[Z];if(V.location>=0){let Q=N[Z];if(Q===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){let ee=Q.normalized,ge=Q.itemSize,Pe=e.get(Q);if(Pe===void 0)continue;let Ze=Pe.buffer,Be=Pe.type,X=Pe.bytesPerElement,ce=Be===i.INT||Be===i.UNSIGNED_INT||Q.gpuType===vo;if(Q.isInterleavedBufferAttribute){let ae=Q.data,Re=ae.stride,Ie=Q.offset;if(ae.isInstancedInterleavedBuffer){for(let Fe=0;Fe<V.locationSize;Fe++)f(V.location+Fe,ae.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Fe=0;Fe<V.locationSize;Fe++)m(V.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let Fe=0;Fe<V.locationSize;Fe++)b(V.location+Fe,ge/V.locationSize,Be,ee,Re*X,(Ie+ge/V.locationSize*Fe)*X,ce)}else{if(Q.isInstancedBufferAttribute){for(let ae=0;ae<V.locationSize;ae++)f(V.location+ae,Q.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ae=0;ae<V.locationSize;ae++)m(V.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let ae=0;ae<V.locationSize;ae++)b(V.location+ae,ge/V.locationSize,Be,ee,ge*X,ge/V.locationSize*ae*X,ce)}}else if(H!==void 0){let ee=H[Z];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(V.location,ee);break;case 3:i.vertexAttrib3fv(V.location,ee);break;case 4:i.vertexAttrib4fv(V.location,ee);break;default:i.vertexAttrib1fv(V.location,ee)}}}}w()}function E(){A();for(let M in n){let I=n[M];for(let z in I){let U=I[z];for(let N in U)h(U[N].object),delete U[N];delete I[z]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let z in I){let U=I[z];for(let N in U)h(U[N].object),delete U[N];delete I[z]}delete n[M.id]}function T(M){for(let I in n){let z=n[I];if(z[M.id]===void 0)continue;let U=z[M.id];for(let N in U)h(U[N].object),delete U[N];delete z[M.id]}}function A(){v(),a=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function J0(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function K0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==wn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let A=T===Xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==qn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Bn&&!A)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:E,maxSamples:C}}function j0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Hn,o=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let w=r?0:n,b=w*4,_=f.clippingState||null;c.value=_,_=h(g,d,b,p);for(let E=0;E!==b;++E)_[E]=t[E];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,_=p;b!==x;++b,_+=4)a.copy(u[b]).applyMatrix4(w,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Q0(i){let e=new WeakMap;function t(a,o){return o===go?a.mapping=ts:o===xo&&(a.mapping=ns),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===go||o===xo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new za(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Js=4,Ru=[.125,.215,.35,.446,.526,.582],os=20,Tc=new ao,Iu=new Qe,Ec=null,Ac=0,Cc=0,Rc=!1,as=(1+Math.sqrt(5))/2,$s=1/as,Pu=[new D(-as,$s,0),new D(as,$s,0),new D(-$s,0,as),new D($s,0,as),new D(0,as,-$s),new D(0,as,$s),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],eg=new D,tl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=eg}=r;Ec=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ec,Ac,Cc),this._renderer.xr.enabled=Rc,e.scissorTest=!1,Qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ec=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Xs,format:wn,colorSpace:Yi,depthBuffer:!1},s=Lu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tg(r)),this._blurMaterial=ng(r,e,t)}return s}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,Tc)}_sceneToCubeUV(e,t,n,s,r){let c=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Iu),u.toneMapping=ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new $i({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),m=new pt(new Wn,x),f=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,f=!0):(x.color.copy(Iu),f=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let E=this._cubeSize;Qo(s,_*E,b>2?E:0,E,E),u.setRenderTarget(s),f&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ts||e.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Du());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new pt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Qo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Tc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Pu[(s-r-1)%Pu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new pt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*os-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);let f=[],w=0;for(let T=0;T<os;++T){let A=T/x,v=Math.exp(-A*A/2);f.push(v),T===0?w+=v:T<m&&(w+=2*v)}for(let T=0;T<f.length;T++)f[T]=f[T]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let _=this._sizeLods[s],E=3*_*(s>b-Js?s-b+Js:0),C=4*(this._cubeSize-_);Qo(t,E,C,3*_,2*_),c.setRenderTarget(t),c.render(u,Tc)}};function tg(i){let e=[],t=[],n=[],s=i,r=i-Js+1+Ru.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Js?c=Ru[a-i+Js-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,w=new Float32Array(x*g*p),b=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let C=0;C<p;C++){let T=C%3*2/3-1,A=C>2?0:-1,v=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];w.set(v,x*g*C),b.set(d,m*g*C);let M=[C,C,C,C,C,C];_.set(M,f*g*C)}let E=new It;E.setAttribute("position",new Ct(w,x)),E.setAttribute("uv",new Ct(b,m)),E.setAttribute("faceIndex",new Ct(_,f)),e.push(E),s>Js&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lu(i,e,t){let n=new yn(i,e,t);return n.texture.mapping=Br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ng(i,e,t){let n=new Float32Array(os),s=new D(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Du(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Uu(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function zc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ig(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===go||c===xo,h=c===ts||c===ns;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new tl(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new tl(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function sg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function rg(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let b=0,_=w.length;b<_;b+=3){let E=w[b+0],C=w[b+1],T=w[b+2];d.push(E,C,C,T,T,E)}}else if(g!==void 0){let w=g.array;x=g.version;for(let b=0,_=w.length/3-1;b<_;b+=3){let E=b+0,C=b+1,T=b+2;d.push(E,C,C,T,T,E)}}else return;let m=new(vc(d)?wr:Sr)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function ag(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*x[w];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function og(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lg(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let v=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=o.attributes.position.count*b,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*E*4*u),T=new br(C,_,E,u);T.type=Bn,T.needsUpdate=!0;let A=b*4;for(let M=0;M<u;M++){let I=m[M],z=f[M],U=w[M],N=_*E*4*M;for(let G=0;G<I.count;G++){let H=G*A;p===!0&&(s.fromBufferAttribute(I,G),C[N+H+0]=s.x,C[N+H+1]=s.y,C[N+H+2]=s.z,C[N+H+3]=0),g===!0&&(s.fromBufferAttribute(z,G),C[N+H+4]=s.x,C[N+H+5]=s.y,C[N+H+6]=s.z,C[N+H+7]=0),x===!0&&(s.fromBufferAttribute(U,G),C[N+H+8]=s.x,C[N+H+9]=s.y,C[N+H+10]=s.z,C[N+H+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new De(_,E)},n.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function cg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Qu=new Yt,Fu=new Rr(1,1),ed=new br,td=new Oa,nd=new Er,Nu=[],Ou=[],Bu=new Float32Array(16),zu=new Float32Array(9),ku=new Float32Array(4);function js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Nu[s];if(r===void 0&&(r=new Float32Array(s),Nu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sl(i,e){let t=Ou[e];t===void 0&&(t=new Int32Array(e),Ou[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;ku.set(n),i.uniformMatrix2fv(this.addr,!1,ku),Nt(t,n)}}function mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;zu.set(n),i.uniformMatrix3fv(this.addr,!1,zu),Nt(t,n)}}function gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;Bu.set(n),i.uniformMatrix4fv(this.addr,!1,Bu),Nt(t,n)}}function xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function Mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function Tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fu.compareFunction=gc,r=Fu):r=Qu,t.setTexture2D(e||r,s)}function Eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||td,s)}function Ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||nd,s)}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ed,s)}function Rg(i){switch(i){case 5126:return hg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return xg;case 35667:case 35671:return _g;case 35668:case 35672:return vg;case 35669:case 35673:return yg;case 5125:return Mg;case 36294:return bg;case 36295:return Sg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Cg}}function Ig(i,e){i.uniform1fv(this.addr,e)}function Pg(i,e){let t=js(e,this.size,2);i.uniform2fv(this.addr,t)}function Lg(i,e){let t=js(e,this.size,3);i.uniform3fv(this.addr,t)}function Dg(i,e){let t=js(e,this.size,4);i.uniform4fv(this.addr,t)}function Ug(i,e){let t=js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fg(i,e){let t=js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ng(i,e){let t=js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Og(i,e){i.uniform1iv(this.addr,e)}function Bg(i,e){i.uniform2iv(this.addr,e)}function zg(i,e){i.uniform3iv(this.addr,e)}function kg(i,e){i.uniform4iv(this.addr,e)}function Vg(i,e){i.uniform1uiv(this.addr,e)}function Hg(i,e){i.uniform2uiv(this.addr,e)}function Gg(i,e){i.uniform3uiv(this.addr,e)}function Wg(i,e){i.uniform4uiv(this.addr,e)}function Xg(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Qu,r[a])}function qg(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||td,r[a])}function Yg(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||nd,r[a])}function Zg(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ed,r[a])}function $g(i){switch(i){case 5126:return Ig;case 35664:return Pg;case 35665:return Lg;case 35666:return Dg;case 35674:return Ug;case 35675:return Fg;case 35676:return Ng;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return zg;case 35669:case 35673:return kg;case 5125:return Vg;case 36294:return Hg;case 36295:return Gg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Zg}}var Pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rg(t.type)}},Lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$g(t.type)}},Dc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function Vu(i,e){i.seq.push(e),i.map[e.id]=e}function Jg(i,e,t){let n=i.name,s=n.length;for(Ic.lastIndex=0;;){let r=Ic.exec(n),a=Ic.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Vu(t,l===void 0?new Pc(o,i,e):new Lc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Dc(o),Vu(t,u)),t=u}}}var Ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Jg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Hu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Kg=37297,jg=0;function Qg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Gu=new ke;function ex(i){Je._getMatrix(Gu,Je.workingColorSpace,i);let e=`mat3( ${Gu.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case yr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Qg(i.getShaderSource(e),o)}else return r}function tx(i,e){let t=ex(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function nx(i,e){let t;switch(e){case ru:t="Linear";break;case au:t="Reinhard";break;case ou:t="Cineon";break;case lu:t="ACESFilmic";break;case hu:t="AgX";break;case uu:t="Neutral";break;case cu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var el=new D;function ix(){Je.getLuminanceCoefficients(el);let i=el.x.toFixed(4),e=el.y.toFixed(4),t=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function rx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ax(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qr(i){return i!==""}function Xu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(i){return i.replace(ox,cx)}var lx=new Map;function cx(i,e){let t=Ge[e];if(t===void 0){let n=lx.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uc(t)}var hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(i){return i.replace(hx,ux)}function ux(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function fx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ts:case ns:e="ENVMAP_TYPE_CUBE";break;case Br:e="ENVMAP_TYPE_CUBE_UV";break}return e}function px(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ns&&(e="ENVMAP_MODE_REFRACTION"),e}function mx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case oc:e="ENVMAP_BLENDING_MULTIPLY";break;case iu:e="ENVMAP_BLENDING_MIX";break;case su:e="ENVMAP_BLENDING_ADD";break}return e}function gx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function xx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=dx(t),l=fx(t),h=px(t),u=mx(t),d=gx(t),p=sx(t),g=rx(r),x=s.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qr).join(`
`),f.length>0&&(f+=`
`)):(m=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),f=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?Ge.tonemapping_pars_fragment:"",t.toneMapping!==ci?nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,tx("linearToOutputTexel",t.outputColorSpace),ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),a=Uc(a),a=Xu(a,t),a=qu(a,t),o=Uc(o),o=Xu(o,t),o=qu(o,t),a=Yu(a),o=Yu(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=w+m+a,_=w+f+o,E=Hu(s,s.VERTEX_SHADER,b),C=Hu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(I){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(E)||"",N=s.getShaderInfoLog(C)||"",G=z.trim(),H=U.trim(),Z=N.trim(),V=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,C);else{let ee=Wu(s,E,"vertex"),ge=Wu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+ee+`
`+ge)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||Z==="")&&(Q=!1);Q&&(I.diagnostics={runnable:V,programLog:G,vertexShader:{log:H,prefix:m},fragmentShader:{log:Z,prefix:f}})}s.deleteShader(E),s.deleteShader(C),A=new Ks(s,x),v=ax(s,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Kg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=C,this}var _x=0,Fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nc(e),t.set(e,n)),n}},Nc=class{constructor(e){this.id=_x++,this.code=e,this.usedTimes=0}};function vx(i,e,t,n,s,r,a){let o=new ks,c=new Fc,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,M,I,z,U){let N=z.fog,G=U.geometry,H=v.isMeshStandardMaterial?z.environment:null,Z=(v.isMeshStandardMaterial?t:e).get(v.envMap||H),V=Z&&Z.mapping===Br?Z.image.height:null,Q=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ge=ee!==void 0?ee.length:0,Pe=0;G.morphAttributes.position!==void 0&&(Pe=1),G.morphAttributes.normal!==void 0&&(Pe=2),G.morphAttributes.color!==void 0&&(Pe=3);let Ze,Be,X,ce;if(Q){let tt=Yn[Q];Ze=tt.vertexShader,Be=tt.fragmentShader}else Ze=v.vertexShader,Be=v.fragmentShader,c.update(v),X=c.getVertexShaderID(v),ce=c.getFragmentShaderID(v);let ae=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),Ie=U.isInstancedMesh===!0,Fe=U.isBatchedMesh===!0,mt=!!v.map,qe=!!v.matcap,P=!!Z,st=!!v.aoMap,Ae=!!v.lightMap,$e=!!v.bumpMap,Te=!!v.normalMap,B=!!v.displacementMap,K=!!v.emissiveMap,me=!!v.metalnessMap,We=!!v.roughnessMap,ut=v.anisotropy>0,R=v.clearcoat>0,y=v.dispersion>0,k=v.iridescence>0,J=v.sheen>0,te=v.transmission>0,$=ut&&!!v.anisotropyMap,Ee=R&&!!v.clearcoatMap,oe=R&&!!v.clearcoatNormalMap,be=R&&!!v.clearcoatRoughnessMap,Se=k&&!!v.iridescenceMap,se=k&&!!v.iridescenceThicknessMap,pe=J&&!!v.sheenColorMap,Ne=J&&!!v.sheenRoughnessMap,we=!!v.specularMap,de=!!v.specularColorMap,Ve=!!v.specularIntensityMap,L=te&&!!v.transmissionMap,re=te&&!!v.thicknessMap,le=!!v.gradientMap,_e=!!v.alphaMap,ne=v.alphaTest>0,j=!!v.alphaHash,ye=!!v.extensions,ze=ci;v.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(ze=i.toneMapping);let ct={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:Ze,fragmentShader:Be,defines:v.defines,customVertexShaderID:X,customFragmentShaderID:ce,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:Fe,batchingColor:Fe&&U._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&U.instanceColor!==null,instancingMorph:Ie&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Yi,alphaToCoverage:!!v.alphaToCoverage,map:mt,matcap:qe,envMap:P,envMapMode:P&&Z.mapping,envMapCubeUVHeight:V,aoMap:st,lightMap:Ae,bumpMap:$e,normalMap:Te,displacementMap:d&&B,emissiveMap:K,normalMapObjectSpace:Te&&v.normalMapType===gu,normalMapTangentSpace:Te&&v.normalMapType===mu,metalnessMap:me,roughnessMap:We,anisotropy:ut,anisotropyMap:$,clearcoat:R,clearcoatMap:Ee,clearcoatNormalMap:oe,clearcoatRoughnessMap:be,dispersion:y,iridescence:k,iridescenceMap:Se,iridescenceThicknessMap:se,sheen:J,sheenColorMap:pe,sheenRoughnessMap:Ne,specularMap:we,specularColorMap:de,specularIntensityMap:Ve,transmission:te,transmissionMap:L,thicknessMap:re,gradientMap:le,opaque:v.transparent===!1&&v.blending===Xi&&v.alphaToCoverage===!1,alphaMap:_e,alphaTest:ne,alphaHash:j,combine:v.combine,mapUv:mt&&x(v.map.channel),aoMapUv:st&&x(v.aoMap.channel),lightMapUv:Ae&&x(v.lightMap.channel),bumpMapUv:$e&&x(v.bumpMap.channel),normalMapUv:Te&&x(v.normalMap.channel),displacementMapUv:B&&x(v.displacementMap.channel),emissiveMapUv:K&&x(v.emissiveMap.channel),metalnessMapUv:me&&x(v.metalnessMap.channel),roughnessMapUv:We&&x(v.roughnessMap.channel),anisotropyMapUv:$&&x(v.anisotropyMap.channel),clearcoatMapUv:Ee&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:se&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&x(v.sheenRoughnessMap.channel),specularMapUv:we&&x(v.specularMap.channel),specularColorMapUv:de&&x(v.specularColorMap.channel),specularIntensityMapUv:Ve&&x(v.specularIntensityMap.channel),transmissionMapUv:L&&x(v.transmissionMap.channel),thicknessMapUv:re&&x(v.thicknessMap.channel),alphaMapUv:_e&&x(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Te||ut),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(mt||_e),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Re,skinning:U.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Pe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:mt&&v.map.isVideoTexture===!0&&Je.getTransfer(v.map.colorSpace)===it,decodeVideoTextureEmissive:K&&v.emissiveMap.isVideoTexture===!0&&Je.getTransfer(v.emissiveMap.colorSpace)===it,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Sn,flipSided:v.side===Ut,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ye&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&v.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function f(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)M.push(I),M.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(w(M,v),b(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function w(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function b(v,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),v.push(o.mask)}function _(v){let M=g[v.type],I;if(M){let z=Yn[M];I=Au.clone(z.uniforms)}else I=v.uniforms;return I}function E(v,M){let I;for(let z=0,U=h.length;z<U;z++){let N=h[z];if(N.cacheKey===M){I=N,++I.usedTimes;break}}return I===void 0&&(I=new xx(i,M,v,r),h.push(I)),I}function C(v){if(--v.usedTimes===0){let M=h.indexOf(v);h[M]=h[h.length-1],h.pop(),v.destroy()}}function T(v){c.remove(v)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:E,releaseProgram:C,releaseShaderCache:T,programs:h,dispose:A}}function yx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Mx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function $u(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ju(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,x,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function o(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||Mx),n.length>1&&n.sort(d||$u),s.length>1&&s.sort(d||$u)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function bx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ju,i.set(n,[a])):s>=r.length?(a=new Ju,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Qe};break;case"SpotLight":t={position:new D,direction:new D,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function wx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Tx=0;function Ex(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ax(i){let e=new Sx,t=wx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new nt,a=new nt;function o(l){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,w=0,b=0,_=0,E=0,C=0,T=0;l.sort(Ex);for(let v=0,M=l.length;v<M;v++){let I=l[v],z=I.color,U=I.intensity,N=I.distance,G=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*U,u+=z.g*U,d+=z.b*U;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],U);T++}else if(I.isDirectionalLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,V=t.get(I);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=I.shadow.matrix,w++}n.directional[p]=H,p++}else if(I.isSpotLight){let H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(z).multiplyScalar(U),H.distance=N,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[x]=H;let Z=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,Z.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[x]=Z.matrix,I.castShadow){let V=t.get(I);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=G,_++}x++}else if(I.isRectAreaLight){let H=e.get(I);H.color.copy(z).multiplyScalar(U),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=H,m++}else if(I.isPointLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let Z=I.shadow,V=t.get(I);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=H,g++}else if(I.isHemisphereLight){let H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(U),H.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[f]=H,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==_||A.numSpotMaps!==E||A.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,A.directionalLength=p,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=_,A.numSpotMaps=E,A.numLightProbes=T,n.version=Tx++)}function c(l,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let b=l[f];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(b.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Ku(i){let e=new Ax(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Cx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ku(i),e.set(s,[o])):r>=a.length?(o=new Ku(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Px(i,e,t){let n=new Ki,s=new De,r=new De,a=new gt,o=new $a({depthPacking:pu}),c=new Ja,l={},h=t.maxTextureSize,u={[Un]:Ut,[Ut]:Un,[Sn]:Sn},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Rx,fragmentShader:Ix}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new It;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let f=this.type;this.render=function(C,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let v=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(li),z.buffers.depth.getReversed()?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let U=f!==Xn&&this.type===Xn,N=f===Xn&&this.type!==Xn;for(let G=0,H=C.length;G<H;G++){let Z=C[G],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();if(s.multiply(Q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y)),V.map===null||U===!0||N===!0){let ge=this.type!==Xn?{minFilter:an,magFilter:an}:{};V.map!==null&&V.map.dispose(),V.map=new yn(s.x,s.y,ge),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ee=V.getViewportCount();for(let ge=0;ge<ee;ge++){let Pe=V.getViewport(ge);a.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),z.viewport(a),V.updateMatrices(Z,ge),n=V.getFrustum(),_(T,A,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===Xn&&w(V,A),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(v,M,I)};function w(C,T){let A=e.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new yn(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(T,null,A,d,x,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(T,null,A,p,x,null)}function b(C,T,A,v){let M=null,I=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)M=I;else if(M=A.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let z=M.uuid,U=T.uuid,N=l[z];N===void 0&&(N={},l[z]=N);let G=N[U];G===void 0&&(G=M.clone(),N[U]=G,T.addEventListener("dispose",E)),M=G}if(M.visible=T.visible,M.wireframe=T.wireframe,v===Xn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=i.properties.get(M);z.light=A}return M}function _(C,T,A,v,M){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===Xn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);let U=e.update(C),N=C.material;if(Array.isArray(N)){let G=U.groups;for(let H=0,Z=G.length;H<Z;H++){let V=G[H],Q=N[V.materialIndex];if(Q&&Q.visible){let ee=b(C,Q,v,M);C.onBeforeShadow(i,C,T,A,U,ee,V),i.renderBufferDirect(A,null,U,ee,C,V),C.onAfterShadow(i,C,T,A,U,ee,V)}}}else if(N.visible){let G=b(C,N,v,M);C.onBeforeShadow(i,C,T,A,U,G,null),i.renderBufferDirect(A,null,U,G,C,null),C.onAfterShadow(i,C,T,A,U,G,null)}}let z=C.children;for(let U=0,N=z.length;U<N;U++)_(z[U],T,A,v,M)}function E(C){C.target.removeEventListener("dispose",E);for(let A in l){let v=l[A],M=C.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}var Lx={[lo]:co,[ho]:po,[uo]:mo,[qi]:fo,[co]:lo,[po]:ho,[mo]:uo,[fo]:qi};function Dx(i,e){function t(){let L=!1,re=new gt,le=null,_e=new gt(0,0,0,0);return{setMask:function(ne){le!==ne&&!L&&(i.colorMask(ne,ne,ne,ne),le=ne)},setLocked:function(ne){L=ne},setClear:function(ne,j,ye,ze,ct){ct===!0&&(ne*=ze,j*=ze,ye*=ze),re.set(ne,j,ye,ze),_e.equals(re)===!1&&(i.clearColor(ne,j,ye,ze),_e.copy(re))},reset:function(){L=!1,le=null,_e.set(-1,0,0,0)}}}function n(){let L=!1,re=!1,le=null,_e=null,ne=null;return{setReversed:function(j){if(re!==j){let ye=e.get("EXT_clip_control");j?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),re=j;let ze=ne;ne=null,this.setClear(ze)}},getReversed:function(){return re},setTest:function(j){j?ae(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(j){le!==j&&!L&&(i.depthMask(j),le=j)},setFunc:function(j){if(re&&(j=Lx[j]),_e!==j){switch(j){case lo:i.depthFunc(i.NEVER);break;case co:i.depthFunc(i.ALWAYS);break;case ho:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case uo:i.depthFunc(i.EQUAL);break;case fo:i.depthFunc(i.GEQUAL);break;case po:i.depthFunc(i.GREATER);break;case mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=j}},setLocked:function(j){L=j},setClear:function(j){ne!==j&&(re&&(j=1-j),i.clearDepth(j),ne=j)},reset:function(){L=!1,le=null,_e=null,ne=null,re=!1}}}function s(){let L=!1,re=null,le=null,_e=null,ne=null,j=null,ye=null,ze=null,ct=null;return{setTest:function(tt){L||(tt?ae(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(tt){re!==tt&&!L&&(i.stencilMask(tt),re=tt)},setFunc:function(tt,Qn,Vn){(le!==tt||_e!==Qn||ne!==Vn)&&(i.stencilFunc(tt,Qn,Vn),le=tt,_e=Qn,ne=Vn)},setOp:function(tt,Qn,Vn){(j!==tt||ye!==Qn||ze!==Vn)&&(i.stencilOp(tt,Qn,Vn),j=tt,ye=Qn,ze=Vn)},setLocked:function(tt){L=tt},setClear:function(tt){ct!==tt&&(i.clearStencil(tt),ct=tt)},reset:function(){L=!1,re=null,le=null,_e=null,ne=null,j=null,ye=null,ze=null,ct=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,b=null,_=null,E=null,C=null,T=new Qe(0,0,0),A=0,v=!1,M=null,I=null,z=null,U=null,N=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=Z>=2);let Q=null,ee={},ge=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),Ze=new gt().fromArray(ge),Be=new gt().fromArray(Pe);function X(L,re,le,_e){let ne=new Uint8Array(4),j=i.createTexture();i.bindTexture(L,j),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<le;ye++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(re+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return j}let ce={};ce[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(qi),$e(!1),Te(ic),ae(i.CULL_FACE),st(li);function ae(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Re(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ie(L,re){return u[L]!==re?(i.bindFramebuffer(L,re),u[L]=re,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function Fe(L,re){let le=p,_e=!1;if(L){le=d.get(re),le===void 0&&(le=[],d.set(re,le));let ne=L.textures;if(le.length!==ne.length||le[0]!==i.COLOR_ATTACHMENT0){for(let j=0,ye=ne.length;j<ye;j++)le[j]=i.COLOR_ATTACHMENT0+j;le.length=ne.length,_e=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,_e=!0);_e&&i.drawBuffers(le)}function mt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let qe={[Ti]:i.FUNC_ADD,[kh]:i.FUNC_SUBTRACT,[Vh]:i.FUNC_REVERSE_SUBTRACT};qe[Hh]=i.MIN,qe[Gh]=i.MAX;let P={[Wh]:i.ZERO,[Xh]:i.ONE,[qh]:i.SRC_COLOR,[Pa]:i.SRC_ALPHA,[jh]:i.SRC_ALPHA_SATURATE,[Jh]:i.DST_COLOR,[Zh]:i.DST_ALPHA,[Yh]:i.ONE_MINUS_SRC_COLOR,[La]:i.ONE_MINUS_SRC_ALPHA,[Kh]:i.ONE_MINUS_DST_COLOR,[$h]:i.ONE_MINUS_DST_ALPHA,[Qh]:i.CONSTANT_COLOR,[eu]:i.ONE_MINUS_CONSTANT_COLOR,[tu]:i.CONSTANT_ALPHA,[nu]:i.ONE_MINUS_CONSTANT_ALPHA};function st(L,re,le,_e,ne,j,ye,ze,ct,tt){if(L===li){x===!0&&(Re(i.BLEND),x=!1);return}if(x===!1&&(ae(i.BLEND),x=!0),L!==zh){if(L!==m||tt!==v){if((f!==Ti||_!==Ti)&&(i.blendEquation(i.FUNC_ADD),f=Ti,_=Ti),tt)switch(L){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFunc(i.ONE,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,b=null,E=null,C=null,T.set(0,0,0),A=0,m=L,v=tt}return}ne=ne||re,j=j||le,ye=ye||_e,(re!==f||ne!==_)&&(i.blendEquationSeparate(qe[re],qe[ne]),f=re,_=ne),(le!==w||_e!==b||j!==E||ye!==C)&&(i.blendFuncSeparate(P[le],P[_e],P[j],P[ye]),w=le,b=_e,E=j,C=ye),(ze.equals(T)===!1||ct!==A)&&(i.blendColor(ze.r,ze.g,ze.b,ct),T.copy(ze),A=ct),m=L,v=!1}function Ae(L,re){L.side===Sn?Re(i.CULL_FACE):ae(i.CULL_FACE);let le=L.side===Ut;re&&(le=!le),$e(le),L.blending===Xi&&L.transparent===!1?st(li):st(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let _e=L.stencilWrite;o.setTest(_e),_e&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),K(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function $e(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function Te(L){L!==Nh?(ae(i.CULL_FACE),L!==I&&(L===ic?i.cullFace(i.BACK):L===Oh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),I=L}function B(L){L!==z&&(H&&i.lineWidth(L),z=L)}function K(L,re,le){L?(ae(i.POLYGON_OFFSET_FILL),(U!==re||N!==le)&&(i.polygonOffset(re,le),U=re,N=le)):Re(i.POLYGON_OFFSET_FILL)}function me(L){L?ae(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function We(L){L===void 0&&(L=i.TEXTURE0+G-1),Q!==L&&(i.activeTexture(L),Q=L)}function ut(L,re,le){le===void 0&&(Q===null?le=i.TEXTURE0+G-1:le=Q);let _e=ee[le];_e===void 0&&(_e={type:void 0,texture:void 0},ee[le]=_e),(_e.type!==L||_e.texture!==re)&&(Q!==le&&(i.activeTexture(le),Q=le),i.bindTexture(L,re||ce[L]),_e.type=L,_e.texture=re)}function R(){let L=ee[Q];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(L){Ze.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ze.copy(L))}function Ne(L){Be.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Be.copy(L))}function we(L,re){let le=l.get(re);le===void 0&&(le=new WeakMap,l.set(re,le));let _e=le.get(L);_e===void 0&&(_e=i.getUniformBlockIndex(re,L.name),le.set(L,_e))}function de(L,re){let _e=l.get(re).get(L);c.get(re)!==_e&&(i.uniformBlockBinding(re,_e,L.__bindingPointIndex),c.set(re,_e))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,ee={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,b=null,_=null,E=null,C=null,T=new Qe(0,0,0),A=0,v=!1,M=null,I=null,z=null,U=null,N=null,Ze.set(0,0,i.canvas.width,i.canvas.height),Be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:Re,bindFramebuffer:Ie,drawBuffers:Fe,useProgram:mt,setBlending:st,setMaterial:Ae,setFlipSided:$e,setCullFace:Te,setLineWidth:B,setPolygonOffset:K,setScissorTest:me,activeTexture:We,bindTexture:ut,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:k,texImage2D:Se,texImage3D:se,updateUBOMapping:we,uniformBlockBinding:de,texStorage2D:oe,texStorage3D:be,texSubImage2D:J,texSubImage3D:te,compressedTexSubImage2D:$,compressedTexSubImage3D:Ee,scissor:pe,viewport:Ne,reset:Ve}}function Ux(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return p?new OffscreenCanvas(R,y):Os("canvas")}function x(R,y,k){let J=1,te=ut(R);if((te.width>k||te.height>k)&&(J=k/Math.max(te.width,te.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let $=Math.floor(J*te.width),Ee=Math.floor(J*te.height);u===void 0&&(u=g($,Ee));let oe=y?g($,Ee):u;return oe.width=$,oe.height=Ee,oe.getContext("2d").drawImage(R,0,0,$,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+$+"x"+Ee+")."),oe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,y,k,J,te=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=y;if(y===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8)),y===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),y===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8)),y===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),y===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),y===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),y===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),y===i.RGBA){let Ee=te?yr:Je.getTransfer(J);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=Ee===it?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(R,y){let k;return R?y===null||y===Pi||y===qs?k=i.DEPTH24_STENCIL8:y===Bn?k=i.DEPTH32F_STENCIL8:y===Ws&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Pi||y===qs?k=i.DEPTH_COMPONENT24:y===Bn?k=i.DEPTH_COMPONENT32F:y===Ws&&(k=i.DEPTH_COMPONENT16),k}function E(R,y){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==Fn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function C(R){let y=R.target;y.removeEventListener("dispose",C),A(y),y.isVideoTexture&&h.delete(y)}function T(R){let y=R.target;y.removeEventListener("dispose",T),M(y)}function A(R){let y=n.get(R);if(y.__webglInit===void 0)return;let k=R.source,J=d.get(k);if(J){let te=J[y.__cacheKey];te.usedTimes--,te.usedTimes===0&&v(R),Object.keys(J).length===0&&d.delete(k)}n.remove(R)}function v(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let k=R.source,J=d.get(k);delete J[y.__cacheKey],a.memory.textures--}function M(R){let y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let te=0;te<y.__webglFramebuffer[J].length;te++)i.deleteFramebuffer(y.__webglFramebuffer[J][te]);else i.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)i.deleteFramebuffer(y.__webglFramebuffer[J]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let k=R.textures;for(let J=0,te=k.length;J<te;J++){let $=n.get(k[J]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(k[J])}n.remove(R)}let I=0;function z(){I=0}function U(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function N(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function G(R,y){let k=n.get(R);if(R.isVideoTexture&&me(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(k,R,y);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+y)}function H(R,y){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ce(k,R,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+y)}function Z(R,y){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ce(k,R,y);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+y)}function V(R,y){let k=n.get(R);if(R.version>0&&k.__version!==R.version){ae(k,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+y)}let Q={[Us]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Da]:i.MIRRORED_REPEAT},ee={[an]:i.NEAREST,[du]:i.NEAREST_MIPMAP_NEAREST,[zr]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[_o]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},ge={[xu]:i.NEVER,[Su]:i.ALWAYS,[_u]:i.LESS,[gc]:i.LEQUAL,[vu]:i.EQUAL,[bu]:i.GEQUAL,[yu]:i.GREATER,[Mu]:i.NOTEQUAL};function Pe(R,y){if(y.type===Bn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Fn||y.magFilter===_o||y.magFilter===zr||y.magFilter===Ii||y.minFilter===Fn||y.minFilter===_o||y.minFilter===zr||y.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Q[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Q[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Q[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ee[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ee[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ge[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===an||y.minFilter!==zr&&y.minFilter!==Ii||y.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ze(R,y){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",C));let J=y.source,te=d.get(J);te===void 0&&(te={},d.set(J,te));let $=N(y);if($!==R.__cacheKey){te[$]===void 0&&(te[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),te[$].usedTimes++;let Ee=te[R.__cacheKey];Ee!==void 0&&(te[R.__cacheKey].usedTimes--,Ee.usedTimes===0&&v(y)),R.__cacheKey=$,R.__webglTexture=te[$].texture}return k}function Be(R,y,k){return Math.floor(Math.floor(R/k)/y)}function X(R,y,k,J){let $=R.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,k,J,y.data);else{$.sort((se,pe)=>se.start-pe.start);let Ee=0;for(let se=1;se<$.length;se++){let pe=$[Ee],Ne=$[se],we=pe.start+pe.count,de=Be(Ne.start,y.width,4),Ve=Be(pe.start,y.width,4);Ne.start<=we+1&&de===Ve&&Be(Ne.start+Ne.count-1,y.width,4)===de?pe.count=Math.max(pe.count,Ne.start+Ne.count-pe.start):(++Ee,$[Ee]=Ne)}$.length=Ee+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let se=0,pe=$.length;se<pe;se++){let Ne=$[se],we=Math.floor(Ne.start/4),de=Math.ceil(Ne.count/4),Ve=we%y.width,L=Math.floor(we/y.width),re=de,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Ve,L,re,le,k,J,y.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function ce(R,y,k){let J=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=i.TEXTURE_3D);let te=Ze(R,y),$=y.source;t.bindTexture(J,R.__webglTexture,i.TEXTURE0+k);let Ee=n.get($);if($.version!==Ee.__version||te===!0){t.activeTexture(i.TEXTURE0+k);let oe=Je.getPrimaries(Je.workingColorSpace),be=y.colorSpace===hi?null:Je.getPrimaries(y.colorSpace),Se=y.colorSpace===hi||oe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let se=x(y.image,!1,s.maxTextureSize);se=We(y,se);let pe=r.convert(y.format,y.colorSpace),Ne=r.convert(y.type),we=b(y.internalFormat,pe,Ne,y.colorSpace,y.isVideoTexture);Pe(J,y);let de,Ve=y.mipmaps,L=y.isVideoTexture!==!0,re=Ee.__version===void 0||te===!0,le=$.dataReady,_e=E(y,se);if(y.isDepthTexture)we=_(y.format===Ys,y.type),re&&(L?t.texStorage2D(i.TEXTURE_2D,1,we,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,we,se.width,se.height,0,pe,Ne,null));else if(y.isDataTexture)if(Ve.length>0){L&&re&&t.texStorage2D(i.TEXTURE_2D,_e,we,Ve[0].width,Ve[0].height);for(let ne=0,j=Ve.length;ne<j;ne++)de=Ve[ne],L?le&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,de.width,de.height,pe,Ne,de.data):t.texImage2D(i.TEXTURE_2D,ne,we,de.width,de.height,0,pe,Ne,de.data);y.generateMipmaps=!1}else L?(re&&t.texStorage2D(i.TEXTURE_2D,_e,we,se.width,se.height),le&&X(y,se,pe,Ne)):t.texImage2D(i.TEXTURE_2D,0,we,se.width,se.height,0,pe,Ne,se.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){L&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,we,Ve[0].width,Ve[0].height,se.depth);for(let ne=0,j=Ve.length;ne<j;ne++)if(de=Ve[ne],y.format!==wn)if(pe!==null)if(L){if(le)if(y.layerUpdates.size>0){let ye=wc(de.width,de.height,y.format,y.type);for(let ze of y.layerUpdates){let ct=de.data.subarray(ze*ye/de.data.BYTES_PER_ELEMENT,(ze+1)*ye/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,ze,de.width,de.height,1,pe,ct)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,se.depth,pe,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,we,de.width,de.height,se.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,se.depth,pe,Ne,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,we,de.width,de.height,se.depth,0,pe,Ne,de.data)}else{L&&re&&t.texStorage2D(i.TEXTURE_2D,_e,we,Ve[0].width,Ve[0].height);for(let ne=0,j=Ve.length;ne<j;ne++)de=Ve[ne],y.format!==wn?pe!==null?L?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,de.width,de.height,pe,de.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,we,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?le&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,de.width,de.height,pe,Ne,de.data):t.texImage2D(i.TEXTURE_2D,ne,we,de.width,de.height,0,pe,Ne,de.data)}else if(y.isDataArrayTexture)if(L){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,we,se.width,se.height,se.depth),le)if(y.layerUpdates.size>0){let ne=wc(se.width,se.height,y.format,y.type);for(let j of y.layerUpdates){let ye=se.data.subarray(j*ne/se.data.BYTES_PER_ELEMENT,(j+1)*ne/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,se.width,se.height,1,pe,Ne,ye)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,pe,Ne,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,se.width,se.height,se.depth,0,pe,Ne,se.data);else if(y.isData3DTexture)L?(re&&t.texStorage3D(i.TEXTURE_3D,_e,we,se.width,se.height,se.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,pe,Ne,se.data)):t.texImage3D(i.TEXTURE_3D,0,we,se.width,se.height,se.depth,0,pe,Ne,se.data);else if(y.isFramebufferTexture){if(re)if(L)t.texStorage2D(i.TEXTURE_2D,_e,we,se.width,se.height);else{let ne=se.width,j=se.height;for(let ye=0;ye<_e;ye++)t.texImage2D(i.TEXTURE_2D,ye,we,ne,j,0,pe,Ne,null),ne>>=1,j>>=1}}else if(Ve.length>0){if(L&&re){let ne=ut(Ve[0]);t.texStorage2D(i.TEXTURE_2D,_e,we,ne.width,ne.height)}for(let ne=0,j=Ve.length;ne<j;ne++)de=Ve[ne],L?le&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,pe,Ne,de):t.texImage2D(i.TEXTURE_2D,ne,we,pe,Ne,de);y.generateMipmaps=!1}else if(L){if(re){let ne=ut(se);t.texStorage2D(i.TEXTURE_2D,_e,we,ne.width,ne.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ne,se)}else t.texImage2D(i.TEXTURE_2D,0,we,pe,Ne,se);m(y)&&f(J),Ee.__version=$.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ae(R,y,k){if(y.image.length!==6)return;let J=Ze(R,y),te=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let $=n.get(te);if(te.version!==$.__version||J===!0){t.activeTexture(i.TEXTURE0+k);let Ee=Je.getPrimaries(Je.workingColorSpace),oe=y.colorSpace===hi?null:Je.getPrimaries(y.colorSpace),be=y.colorSpace===hi||Ee===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Se=y.isCompressedTexture||y.image[0].isCompressedTexture,se=y.image[0]&&y.image[0].isDataTexture,pe=[];for(let j=0;j<6;j++)!Se&&!se?pe[j]=x(y.image[j],!0,s.maxCubemapSize):pe[j]=se?y.image[j].image:y.image[j],pe[j]=We(y,pe[j]);let Ne=pe[0],we=r.convert(y.format,y.colorSpace),de=r.convert(y.type),Ve=b(y.internalFormat,we,de,y.colorSpace),L=y.isVideoTexture!==!0,re=$.__version===void 0||J===!0,le=te.dataReady,_e=E(y,Ne);Pe(i.TEXTURE_CUBE_MAP,y);let ne;if(Se){L&&re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ve,Ne.width,Ne.height);for(let j=0;j<6;j++){ne=pe[j].mipmaps;for(let ye=0;ye<ne.length;ye++){let ze=ne[ye];y.format!==wn?we!==null?L?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,0,0,ze.width,ze.height,we,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,Ve,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,0,0,ze.width,ze.height,we,de,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,Ve,ze.width,ze.height,0,we,de,ze.data)}}}else{if(ne=y.mipmaps,L&&re){ne.length>0&&_e++;let j=ut(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ve,j.width,j.height)}for(let j=0;j<6;j++)if(se){L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,pe[j].width,pe[j].height,we,de,pe[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ve,pe[j].width,pe[j].height,0,we,de,pe[j].data);for(let ye=0;ye<ne.length;ye++){let ct=ne[ye].image[j].image;L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,0,0,ct.width,ct.height,we,de,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,Ve,ct.width,ct.height,0,we,de,ct.data)}}else{L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,we,de,pe[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ve,we,de,pe[j]);for(let ye=0;ye<ne.length;ye++){let ze=ne[ye];L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,0,0,we,de,ze.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,Ve,we,de,ze.image[j])}}}m(y)&&f(i.TEXTURE_CUBE_MAP),$.__version=te.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Re(R,y,k,J,te,$){let Ee=r.convert(k.format,k.colorSpace),oe=r.convert(k.type),be=b(k.internalFormat,Ee,oe,k.colorSpace),Se=n.get(y),se=n.get(k);if(se.__renderTarget=y,!Se.__hasExternalTextures){let pe=Math.max(1,y.width>>$),Ne=Math.max(1,y.height>>$);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,$,be,pe,Ne,y.depth,0,Ee,oe,null):t.texImage2D(te,$,be,pe,Ne,0,Ee,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),K(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,te,se.__webglTexture,0,B(y)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,te,se.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(R,y,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let J=y.depthTexture,te=J&&J.isDepthTexture?J.type:null,$=_(y.stencilBuffer,te),Ee=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=B(y);K(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,$,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,R)}else{let J=y.textures;for(let te=0;te<J.length;te++){let $=J[te],Ee=r.convert($.format,$.colorSpace),oe=r.convert($.type),be=b($.internalFormat,Ee,oe,$.colorSpace),Se=B(y);k&&K(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,be,y.width,y.height):K(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,be,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,be,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),G(y.depthTexture,0);let te=J.__webglTexture,$=B(y);if(y.depthTexture.format===Fs)K(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(y.depthTexture.format===Ys)K(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function mt(R){let y=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let te=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",te)};J.addEventListener("dispose",te),y.__depthDisposeCallback=te}y.__boundDepthTexture=J}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let J=R.texture.mipmaps;J&&J.length>0?Fe(y.__webglFramebuffer[0],R):Fe(y.__webglFramebuffer,R)}else if(k){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=i.createRenderbuffer(),Ie(y.__webglDepthbuffer[J],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,$)}}else{let J=R.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ie(y.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(R,y,k){let J=n.get(R);y!==void 0&&Re(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&mt(R)}function P(R){let y=R.texture,k=n.get(R),J=n.get(y);R.addEventListener("dispose",T);let te=R.textures,$=R.isWebGLCubeRenderTarget===!0,Ee=te.length>1;if(Ee||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=y.version,a.memory.textures++),$){k.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[oe]=[];for(let be=0;be<y.mipmaps.length;be++)k.__webglFramebuffer[oe][be]=i.createFramebuffer()}else k.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let oe=0;oe<y.mipmaps.length;oe++)k.__webglFramebuffer[oe]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let oe=0,be=te.length;oe<be;oe++){let Se=n.get(te[oe]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&K(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let oe=0;oe<te.length;oe++){let be=te[oe];k.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[oe]);let Se=r.convert(be.format,be.colorSpace),se=r.convert(be.type),pe=b(be.internalFormat,Se,se,be.colorSpace,R.isXRRenderTarget===!0),Ne=B(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,pe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,k.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,y);for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Re(k.__webglFramebuffer[oe][be],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be);else Re(k.__webglFramebuffer[oe],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(y)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let oe=0,be=te.length;oe<be;oe++){let Se=te[oe],se=n.get(Se),pe=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,se.__webglTexture),Pe(pe,Se),Re(k.__webglFramebuffer,R,Se,i.COLOR_ATTACHMENT0+oe,pe,0),m(Se)&&f(pe)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),Pe(oe,y),y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Re(k.__webglFramebuffer[be],R,y,i.COLOR_ATTACHMENT0,oe,be);else Re(k.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,oe,0);m(y)&&f(oe),t.unbindTexture()}R.depthBuffer&&mt(R)}function st(R){let y=R.textures;for(let k=0,J=y.length;k<J;k++){let te=y[k];if(m(te)){let $=w(R),Ee=n.get(te).__webglTexture;t.bindTexture($,Ee),f($),t.unbindTexture()}}}let Ae=[],$e=[];function Te(R){if(R.samples>0){if(K(R)===!1){let y=R.textures,k=R.width,J=R.height,te=i.COLOR_BUFFER_BIT,$=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(R),oe=y.length>1;if(oe)for(let Se=0;Se<y.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let be=R.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Se=0;Se<y.length;Se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Se]);let se=n.get(y[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,te,i.NEAREST),c===!0&&(Ae.length=0,$e.length=0,Ae.push(i.COLOR_ATTACHMENT0+Se),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ae.push($),$e.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$e)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Se=0;Se<y.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Se]);let se=n.get(y[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function B(R){return Math.min(s.maxSamples,R.samples)}function K(R){let y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function me(R){let y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function We(R,y){let k=R.colorSpace,J=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Yi&&k!==hi&&(Je.getTransfer(k)===it?(J!==wn||te!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),y}function ut(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=z,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=qe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=K}function Fx(i,e){function t(n,s=hi){let r,a=Je.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cc)return i.BYTE;if(n===hc)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===vo)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Xs)return i.HALF_FLOAT;if(n===dc)return i.ALPHA;if(n===fc)return i.RGB;if(n===wn)return i.RGBA;if(n===Fs)return i.DEPTH_COMPONENT;if(n===Ys)return i.DEPTH_STENCIL;if(n===bo)return i.RED;if(n===So)return i.RED_INTEGER;if(n===pc)return i.RG;if(n===wo)return i.RG_INTEGER;if(n===To)return i.RGBA_INTEGER;if(n===kr||n===Vr||n===Hr||n===Gr)if(a===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===Ao||n===Co||n===Ro)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===Po||n===Lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===Po)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Do||n===Uo||n===Fo||n===No||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Do)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===No)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Go)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wr||n===Yo||n===Zo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wr)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mc||n===$o||n===Jo||n===Ko)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var nl=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ox=`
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

}`,Oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:Nx,fragmentShader:Ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,x=new Oc,m={},f=t.getContextAttributes(),w=null,b=null,_=[],E=[],C=new De,T=null,A=new Vt;A.viewport=new gt;let v=new Vt;v.viewport=new gt;let M=[A,v],I=new oo,z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ce=_[X];return ce===void 0&&(ce=new Vs,_[X]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(X){let ce=_[X];return ce===void 0&&(ce=new Vs,_[X]=ce),ce.getGripSpace()},this.getHand=function(X){let ce=_[X];return ce===void 0&&(ce=new Vs,_[X]=ce),ce.getHandSpace()};function N(X){let ce=E.indexOf(X.inputSource);if(ce===-1)return;let ae=_[ce];ae!==void 0&&(ae.update(X.inputSource,X.frame,l||a),ae.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",H);for(let X=0;X<_.length;X++){let ce=E[X];ce!==null&&(E[X]=null,_[X].disconnect(ce))}z=null,U=null,x.reset();for(let X in m)delete m[X];e.setRenderTarget(w),p=null,d=null,u=null,s=null,b=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",G),s.addEventListener("inputsourceschange",H),f.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(s,t)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Re=null,Ie=null;f.depth&&(Ie=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=f.stencil?Ys:Fs,Re=f.stencil?qs:Pi);let Fe={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};d=u.createProjectionLayer(Fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new yn(d.textureWidth,d.textureHeight,{format:wn,type:qn,depthTexture:new Rr(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new yn(p.framebufferWidth,p.framebufferHeight,{format:wn,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(X){for(let ce=0;ce<X.removed.length;ce++){let ae=X.removed[ce],Re=E.indexOf(ae);Re>=0&&(E[Re]=null,_[Re].disconnect(ae))}for(let ce=0;ce<X.added.length;ce++){let ae=X.added[ce],Re=E.indexOf(ae);if(Re===-1){for(let Fe=0;Fe<_.length;Fe++)if(Fe>=E.length){E.push(ae),Re=Fe;break}else if(E[Fe]===null){E[Fe]=ae,Re=Fe;break}if(Re===-1)break}let Ie=_[Re];Ie&&Ie.connect(ae)}}let Z=new D,V=new D;function Q(X,ce,ae){Z.setFromMatrixPosition(ce.matrixWorld),V.setFromMatrixPosition(ae.matrixWorld);let Re=Z.distanceTo(V),Ie=ce.projectionMatrix.elements,Fe=ae.projectionMatrix.elements,mt=Ie[14]/(Ie[10]-1),qe=Ie[14]/(Ie[10]+1),P=(Ie[9]+1)/Ie[5],st=(Ie[9]-1)/Ie[5],Ae=(Ie[8]-1)/Ie[0],$e=(Fe[8]+1)/Fe[0],Te=mt*Ae,B=mt*$e,K=Re/(-Ae+$e),me=K*-Ae;if(ce.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(me),X.translateZ(K),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ie[10]===-1)X.projectionMatrix.copy(ce.projectionMatrix),X.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let We=mt+K,ut=qe+K,R=Te-me,y=B+(Re-me),k=P*qe/ut*We,J=st*qe/ut*We;X.projectionMatrix.makePerspective(R,y,k,J,We,ut),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ee(X,ce){ce===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ce.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ce=X.near,ae=X.far;x.texture!==null&&(x.depthNear>0&&(ce=x.depthNear),x.depthFar>0&&(ae=x.depthFar)),I.near=v.near=A.near=ce,I.far=v.far=A.far=ae,(z!==I.near||U!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,U=I.far),I.layers.mask=X.layers.mask|6,A.layers.mask=I.layers.mask&3,v.layers.mask=I.layers.mask&5;let Re=X.parent,Ie=I.cameras;ee(I,Re);for(let Fe=0;Fe<Ie.length;Fe++)ee(Ie[Fe],Re);Ie.length===2?Q(I,A,v):I.projectionMatrix.copy(A.projectionMatrix),ge(X,I,Re)};function ge(X,ce,ae){ae===null?X.matrix.copy(ce.matrixWorld):(X.matrix.copy(ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(ce.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ce.projectionMatrix),X.projectionMatrixInverse.copy(ce.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ns*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(X){return m[X]};let Pe=null;function Ze(X,ce){if(h=ce.getViewerPose(l||a),g=ce,h!==null){let ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Re=!1;ae.length!==I.cameras.length&&(I.cameras.length=0,Re=!0);for(let qe=0;qe<ae.length;qe++){let P=ae[qe],st=null;if(p!==null)st=p.getViewport(P);else{let $e=u.getViewSubImage(d,P);st=$e.viewport,qe===0&&(e.setRenderTargetTextures(b,$e.colorTexture,$e.depthStencilTexture),e.setRenderTarget(b))}let Ae=M[qe];Ae===void 0&&(Ae=new Vt,Ae.layers.enable(qe),Ae.viewport=new gt,M[qe]=Ae),Ae.matrix.fromArray(P.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(P.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(st.x,st.y,st.width,st.height),qe===0&&(I.matrix.copy(Ae.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Re===!0&&I.cameras.push(Ae)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let qe=u.getDepthInformation(ae[0]);qe&&qe.isValid&&qe.texture&&x.init(qe,s.renderState)}if(Ie&&Ie.includes("camera-access")&&(e.state.unbindTexture(),u))for(let qe=0;qe<ae.length;qe++){let P=ae[qe].camera;if(P){let st=m[P];st||(st=new nl,m[P]=st);let Ae=u.getCameraImage(P);st.sourceTexture=Ae}}}for(let ae=0;ae<_.length;ae++){let Re=E[ae],Ie=_[ae];Re!==null&&Ie!==void 0&&Ie.update(Re,ce,l||a)}Pe&&Pe(X,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let Be=new ju;Be.setAnimationLoop(Ze),this.setAnimationLoop=function(X){Pe=X},this.dispose=function(){}}},rs=new Mn,Bx=new nt;function zx(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,yc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,b,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,w,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ut&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ut&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),b=w.envMap,_=w.envMapRotation;b&&(m.envMap.value=b,rs.copy(_),rs.x*=-1,rs.y*=-1,rs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.envMapRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(rs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ut&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kx(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,b){let _=b.program;n.uniformBlockBinding(w,_)}function l(w,b){let _=s[w.id];_===void 0&&(g(w),_=h(w),s[w.id]=_,w.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(w,E);let C=e.render.frame;r[w.id]!==C&&(d(w),r[w.id]=C)}function h(w){let b=u();w.__bindingPointIndex=b;let _=i.createBuffer(),E=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let b=s[w.id],_=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,T=_.length;C<T;C++){let A=Array.isArray(_[C])?_[C]:[_[C]];for(let v=0,M=A.length;v<M;v++){let I=A[v];if(p(I,C,v,E)===!0){let z=I.__offset,U=Array.isArray(I.value)?I.value:[I.value],N=0;for(let G=0;G<U.length;G++){let H=U[G],Z=x(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,z+N,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,N),N+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,b,_,E){let C=w.value,T=b+"_"+_;if(E[T]===void 0)return typeof C=="number"||typeof C=="boolean"?E[T]=C:E[T]=C.clone(),!0;{let A=E[T];if(typeof C=="number"||typeof C=="boolean"){if(A!==C)return E[T]=C,!0}else if(A.equals(C)===!1)return A.copy(C),!0}return!1}function g(w){let b=w.uniforms,_=0,E=16;for(let T=0,A=b.length;T<A;T++){let v=Array.isArray(b[T])?b[T]:[b[T]];for(let M=0,I=v.length;M<I;M++){let z=v[M],U=Array.isArray(z.value)?z.value:[z.value];for(let N=0,G=U.length;N<G;N++){let H=U[N],Z=x(H),V=_%E,Q=V%Z.boundary,ee=V+Q;_+=Q,ee!==0&&E-ee<Z.storage&&(_+=E-ee),z.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=Z.storage}}}let C=_%E;return C>0&&(_+=E-C),w.__size=_,w.__cache={},this}function x(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var il=class{constructor(e={}){let{canvas:t=wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=tn;let C=0,T=0,A=null,v=-1,M=null,I=new gt,z=new gt,U=null,N=new Qe(0),G=0,H=t.width,Z=t.height,V=1,Q=null,ee=null,ge=new gt(0,0,H,Z),Pe=new gt(0,0,H,Z),Ze=!1,Be=new Ki,X=!1,ce=!1,ae=new nt,Re=new D,Ie=new gt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function qe(){return A===null?V:1}let P=n;function st(S,F){return t.getContext(S,F)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ne,!1),P===null){let F="webgl2";if(P=st(F,S),P===null)throw st(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ae,$e,Te,B,K,me,We,ut,R,y,k,J,te,$,Ee,oe,be,Se,se,pe,Ne,we,de,Ve;function L(){Ae=new sg(P),Ae.init(),we=new Fx(P,Ae),$e=new K0(P,Ae,e,we),Te=new Dx(P,Ae),$e.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),B=new og(P),K=new yx,me=new Ux(P,Ae,Te,K,$e,we,B),We=new Q0(_),ut=new ig(_),R=new fp(P),de=new $0(P,R),y=new rg(P,R,B,de),k=new cg(P,y,R,B),se=new lg(P,$e,me),oe=new j0(K),J=new vx(_,We,ut,Ae,$e,de,oe),te=new zx(_,K),$=new bx,Ee=new Cx(Ae),Se=new Z0(_,We,ut,Te,k,p,c),be=new Px(_,k,$e),Ve=new kx(P,B,$e,Te),pe=new J0(P,Ae,B),Ne=new ag(P,Ae,B),B.programs=J.programs,_.capabilities=$e,_.extensions=Ae,_.properties=K,_.renderLists=$,_.shadowMap=be,_.state=Te,_.info=B}L();let re=new Bc(_,P);this.xr=re,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=Ae.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ae.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(H,Z,!1))},this.getSize=function(S){return S.set(H,Z)},this.setSize=function(S,F,W=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,Z=F,t.width=Math.floor(S*V),t.height=Math.floor(F*V),W===!0&&(t.style.width=S+"px",t.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(H*V,Z*V).floor()},this.setDrawingBufferSize=function(S,F,W){H=S,Z=F,V=W,t.width=Math.floor(S*W),t.height=Math.floor(F*W),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(ge)},this.setViewport=function(S,F,W,q){S.isVector4?ge.set(S.x,S.y,S.z,S.w):ge.set(S,F,W,q),Te.viewport(I.copy(ge).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Pe)},this.setScissor=function(S,F,W,q){S.isVector4?Pe.set(S.x,S.y,S.z,S.w):Pe.set(S,F,W,q),Te.scissor(z.copy(Pe).multiplyScalar(V).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(S){Te.setScissorTest(Ze=S)},this.setOpaqueSort=function(S){Q=S},this.setTransparentSort=function(S){ee=S},this.getClearColor=function(S){return S.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,W=!0){let q=0;if(S){let O=!1;if(A!==null){let ie=A.texture.format;O=ie===To||ie===wo||ie===So}if(O){let ie=A.texture.type,fe=ie===qn||ie===Pi||ie===Ws||ie===qs||ie===yo||ie===Mo,ve=Se.getClearColor(),xe=Se.getClearAlpha(),Ue=ve.r,Oe=ve.g,Ce=ve.b;fe?(g[0]=Ue,g[1]=Oe,g[2]=Ce,g[3]=xe,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Ue,x[1]=Oe,x[2]=Ce,x[3]=xe,P.clearBufferiv(P.COLOR,0,x))}else q|=P.COLOR_BUFFER_BIT}F&&(q|=P.DEPTH_BUFFER_BIT),W&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Se.dispose(),$.dispose(),Ee.dispose(),K.dispose(),We.dispose(),ut.dispose(),k.dispose(),de.dispose(),Ve.dispose(),J.dispose(),re.dispose(),re.removeEventListener("sessionstart",Vn),re.removeEventListener("sessionend",rh),Bi.stop()};function le(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let S=B.autoReset,F=be.enabled,W=be.autoUpdate,q=be.needsUpdate,O=be.type;L(),B.autoReset=S,be.enabled=F,be.autoUpdate=W,be.needsUpdate=q,be.type=O}function ne(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function j(S){let F=S.target;F.removeEventListener("dispose",j),ye(F)}function ye(S){ze(S),K.remove(S)}function ze(S){let F=K.get(S).programs;F!==void 0&&(F.forEach(function(W){J.releaseProgram(W)}),S.isShaderMaterial&&J.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,W,q,O,ie){F===null&&(F=Fe);let fe=O.isMesh&&O.matrixWorld.determinant()<0,ve=sf(S,F,W,q,O);Te.setMaterial(q,fe);let xe=W.index,Ue=1;if(q.wireframe===!0){if(xe=y.getWireframeAttribute(W),xe===void 0)return;Ue=2}let Oe=W.drawRange,Ce=W.attributes.position,Ye=Oe.start*Ue,rt=(Oe.start+Oe.count)*Ue;ie!==null&&(Ye=Math.max(Ye,ie.start*Ue),rt=Math.min(rt,(ie.start+ie.count)*Ue)),xe!==null?(Ye=Math.max(Ye,0),rt=Math.min(rt,xe.count)):Ce!=null&&(Ye=Math.max(Ye,0),rt=Math.min(rt,Ce.count));let Mt=rt-Ye;if(Mt<0||Mt===1/0)return;de.setup(O,q,ve,W,xe);let dt,ot=pe;if(xe!==null&&(dt=R.get(xe),ot=Ne,ot.setIndex(dt)),O.isMesh)q.wireframe===!0?(Te.setLineWidth(q.wireframeLinewidth*qe()),ot.setMode(P.LINES)):ot.setMode(P.TRIANGLES);else if(O.isLine){let Le=q.linewidth;Le===void 0&&(Le=1),Te.setLineWidth(Le*qe()),O.isLineSegments?ot.setMode(P.LINES):O.isLineLoop?ot.setMode(P.LINE_LOOP):ot.setMode(P.LINE_STRIP)}else O.isPoints?ot.setMode(P.POINTS):O.isSprite&&ot.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Zi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))ot.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Le=O._multiDrawStarts,vt=O._multiDrawCounts,je=O._multiDrawCount,hn=xe?R.get(xe).bytesPerElement:1,xs=K.get(q).currentProgram.getUniforms();for(let un=0;un<je;un++)xs.setValue(P,"_gl_DrawID",un),ot.render(Le[un]/hn,vt[un])}else if(O.isInstancedMesh)ot.renderInstances(Ye,Mt,O.count);else if(W.isInstancedBufferGeometry){let Le=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,vt=Math.min(W.instanceCount,Le);ot.renderInstances(Ye,Mt,vt)}else ot.render(Ye,Mt)};function ct(S,F,W){S.transparent===!0&&S.side===Sn&&S.forceSinglePass===!1?(S.side=Ut,S.needsUpdate=!0,aa(S,F,W),S.side=Un,S.needsUpdate=!0,aa(S,F,W),S.side=Sn):aa(S,F,W)}this.compile=function(S,F,W=null){W===null&&(W=S),f=Ee.get(W),f.init(F),b.push(f),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),S!==W&&S.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let q=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ie=O.material;if(ie)if(Array.isArray(ie))for(let fe=0;fe<ie.length;fe++){let ve=ie[fe];ct(ve,W,O),q.add(ve)}else ct(ie,W,O),q.add(ie)}),f=b.pop(),q},this.compileAsync=function(S,F,W=null){let q=this.compile(S,F,W);return new Promise(O=>{function ie(){if(q.forEach(function(fe){K.get(fe).currentProgram.isReady()&&q.delete(fe)}),q.size===0){O(S);return}setTimeout(ie,10)}Ae.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let tt=null;function Qn(S){tt&&tt(S)}function Vn(){Bi.stop()}function rh(){Bi.start()}let Bi=new ju;Bi.setAnimationLoop(Qn),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(S){tt=S,re.setAnimationLoop(S),S===null?Bi.stop():Bi.start()},re.addEventListener("sessionstart",Vn),re.addEventListener("sessionend",rh),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(F),F=re.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,F,A),f=Ee.get(S,b.length),f.init(F),b.push(f),ae.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Be.setFromProjectionMatrix(ae,Dn,F.reversedDepth),ce=this.localClippingEnabled,X=oe.init(this.clippingPlanes,ce),m=$.get(S,w.length),m.init(),w.push(m),re.enabled===!0&&re.isPresenting===!0){let ie=_.xr.getDepthSensingMesh();ie!==null&&Sl(ie,F,-1/0,_.sortObjects)}Sl(S,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Q,ee),mt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,mt&&Se.addToRenderList(m,S),this.info.render.frame++,X===!0&&oe.beginShadows();let W=f.state.shadowsArray;be.render(W,S,F),X===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,O=m.transmissive;if(f.setupLights(),F.isArrayCamera){let ie=F.cameras;if(O.length>0)for(let fe=0,ve=ie.length;fe<ve;fe++){let xe=ie[fe];oh(q,O,S,xe)}mt&&Se.render(S);for(let fe=0,ve=ie.length;fe<ve;fe++){let xe=ie[fe];ah(m,S,xe,xe.viewport)}}else O.length>0&&oh(q,O,S,F),mt&&Se.render(S),ah(m,S,F);A!==null&&T===0&&(me.updateMultisampleRenderTarget(A),me.updateRenderTargetMipmap(A)),S.isScene===!0&&S.onAfterRender(_,S,F),de.resetDefaultState(),v=-1,M=null,b.pop(),b.length>0?(f=b[b.length-1],X===!0&&oe.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Sl(S,F,W,q){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Be.intersectsSprite(S)){q&&Ie.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ae);let fe=k.update(S),ve=S.material;ve.visible&&m.push(S,fe,ve,W,Ie.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Be.intersectsObject(S))){let fe=k.update(S),ve=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ie.copy(S.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ie.copy(fe.boundingSphere.center)),Ie.applyMatrix4(S.matrixWorld).applyMatrix4(ae)),Array.isArray(ve)){let xe=fe.groups;for(let Ue=0,Oe=xe.length;Ue<Oe;Ue++){let Ce=xe[Ue],Ye=ve[Ce.materialIndex];Ye&&Ye.visible&&m.push(S,fe,Ye,W,Ie.z,Ce)}}else ve.visible&&m.push(S,fe,ve,W,Ie.z,null)}}let ie=S.children;for(let fe=0,ve=ie.length;fe<ve;fe++)Sl(ie[fe],F,W,q)}function ah(S,F,W,q){let O=S.opaque,ie=S.transmissive,fe=S.transparent;f.setupLightsView(W),X===!0&&oe.setGlobalState(_.clippingPlanes,W),q&&Te.viewport(I.copy(q)),O.length>0&&ra(O,F,W),ie.length>0&&ra(ie,F,W),fe.length>0&&ra(fe,F,W),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function oh(S,F,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new yn(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?Xs:qn,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let ie=f.state.transmissionRenderTarget[q.id],fe=q.viewport||I;ie.setSize(fe.z*_.transmissionResolutionScale,fe.w*_.transmissionResolutionScale);let ve=_.getRenderTarget(),xe=_.getActiveCubeFace(),Ue=_.getActiveMipmapLevel();_.setRenderTarget(ie),_.getClearColor(N),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),mt&&Se.render(W);let Oe=_.toneMapping;_.toneMapping=ci;let Ce=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),X===!0&&oe.setGlobalState(_.clippingPlanes,q),ra(S,W,q),me.updateMultisampleRenderTarget(ie),me.updateRenderTargetMipmap(ie),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let rt=0,Mt=F.length;rt<Mt;rt++){let dt=F[rt],ot=dt.object,Le=dt.geometry,vt=dt.material,je=dt.group;if(vt.side===Sn&&ot.layers.test(q.layers)){let hn=vt.side;vt.side=Ut,vt.needsUpdate=!0,lh(ot,W,q,Le,vt,je),vt.side=hn,vt.needsUpdate=!0,Ye=!0}}Ye===!0&&(me.updateMultisampleRenderTarget(ie),me.updateRenderTargetMipmap(ie))}_.setRenderTarget(ve,xe,Ue),_.setClearColor(N,G),Ce!==void 0&&(q.viewport=Ce),_.toneMapping=Oe}function ra(S,F,W){let q=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ie=S.length;O<ie;O++){let fe=S[O],ve=fe.object,xe=fe.geometry,Ue=fe.group,Oe=fe.material;Oe.allowOverride===!0&&q!==null&&(Oe=q),ve.layers.test(W.layers)&&lh(ve,F,W,xe,Oe,Ue)}}function lh(S,F,W,q,O,ie){S.onBeforeRender(_,F,W,q,O,ie),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(_,F,W,q,S,ie),O.transparent===!0&&O.side===Sn&&O.forceSinglePass===!1?(O.side=Ut,O.needsUpdate=!0,_.renderBufferDirect(W,F,q,O,S,ie),O.side=Un,O.needsUpdate=!0,_.renderBufferDirect(W,F,q,O,S,ie),O.side=Sn):_.renderBufferDirect(W,F,q,O,S,ie),S.onAfterRender(_,F,W,q,O,ie)}function aa(S,F,W){F.isScene!==!0&&(F=Fe);let q=K.get(S),O=f.state.lights,ie=f.state.shadowsArray,fe=O.state.version,ve=J.getParameters(S,O.state,ie,F,W),xe=J.getProgramCacheKey(ve),Ue=q.programs;q.environment=S.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(S.isMeshStandardMaterial?ut:We).get(S.envMap||q.environment),q.envMapRotation=q.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Ue===void 0&&(S.addEventListener("dispose",j),Ue=new Map,q.programs=Ue);let Oe=Ue.get(xe);if(Oe!==void 0){if(q.currentProgram===Oe&&q.lightsStateVersion===fe)return hh(S,ve),Oe}else ve.uniforms=J.getUniforms(S),S.onBeforeCompile(ve,_),Oe=J.acquireProgram(ve,xe),Ue.set(xe,Oe),q.uniforms=ve.uniforms;let Ce=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ce.clippingPlanes=oe.uniform),hh(S,ve),q.needsLights=af(S),q.lightsStateVersion=fe,q.needsLights&&(Ce.ambientLightColor.value=O.state.ambient,Ce.lightProbe.value=O.state.probe,Ce.directionalLights.value=O.state.directional,Ce.directionalLightShadows.value=O.state.directionalShadow,Ce.spotLights.value=O.state.spot,Ce.spotLightShadows.value=O.state.spotShadow,Ce.rectAreaLights.value=O.state.rectArea,Ce.ltc_1.value=O.state.rectAreaLTC1,Ce.ltc_2.value=O.state.rectAreaLTC2,Ce.pointLights.value=O.state.point,Ce.pointLightShadows.value=O.state.pointShadow,Ce.hemisphereLights.value=O.state.hemi,Ce.directionalShadowMap.value=O.state.directionalShadowMap,Ce.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ce.spotShadowMap.value=O.state.spotShadowMap,Ce.spotLightMatrix.value=O.state.spotLightMatrix,Ce.spotLightMap.value=O.state.spotLightMap,Ce.pointShadowMap.value=O.state.pointShadowMap,Ce.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=Oe,q.uniformsList=null,Oe}function ch(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=Ks.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function hh(S,F){let W=K.get(S);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function sf(S,F,W,q,O){F.isScene!==!0&&(F=Fe),me.resetTextureUnits();let ie=F.fog,fe=q.isMeshStandardMaterial?F.environment:null,ve=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Yi,xe=(q.isMeshStandardMaterial?ut:We).get(q.envMap||fe),Ue=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Oe=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ce=!!W.morphAttributes.position,Ye=!!W.morphAttributes.normal,rt=!!W.morphAttributes.color,Mt=ci;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Mt=_.toneMapping);let dt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ot=dt!==void 0?dt.length:0,Le=K.get(q),vt=f.state.lights;if(X===!0&&(ce===!0||S!==M)){let Qt=S===M&&q.id===v;oe.setState(q,S,Qt)}let je=!1;q.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==vt.state.version||Le.outputColorSpace!==ve||O.isBatchedMesh&&Le.batching===!1||!O.isBatchedMesh&&Le.batching===!0||O.isBatchedMesh&&Le.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Le.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Le.instancing===!1||!O.isInstancedMesh&&Le.instancing===!0||O.isSkinnedMesh&&Le.skinning===!1||!O.isSkinnedMesh&&Le.skinning===!0||O.isInstancedMesh&&Le.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Le.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Le.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Le.instancingMorph===!1&&O.morphTexture!==null||Le.envMap!==xe||q.fog===!0&&Le.fog!==ie||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==oe.numPlanes||Le.numIntersection!==oe.numIntersection)||Le.vertexAlphas!==Ue||Le.vertexTangents!==Oe||Le.morphTargets!==Ce||Le.morphNormals!==Ye||Le.morphColors!==rt||Le.toneMapping!==Mt||Le.morphTargetsCount!==ot)&&(je=!0):(je=!0,Le.__version=q.version);let hn=Le.currentProgram;je===!0&&(hn=aa(q,F,O));let xs=!1,un=!1,lr=!1,yt=hn.getUniforms(),gn=Le.uniforms;if(Te.useProgram(hn.program)&&(xs=!0,un=!0,lr=!0),q.id!==v&&(v=q.id,un=!0),xs||M!==S){Te.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),yt.setValue(P,"projectionMatrix",S.projectionMatrix),yt.setValue(P,"viewMatrix",S.matrixWorldInverse);let rn=yt.map.cameraPosition;rn!==void 0&&rn.setValue(P,Re.setFromMatrixPosition(S.matrixWorld)),$e.logarithmicDepthBuffer&&yt.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&yt.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,un=!0,lr=!0)}if(O.isSkinnedMesh){yt.setOptional(P,O,"bindMatrix"),yt.setOptional(P,O,"bindMatrixInverse");let Qt=O.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),yt.setValue(P,"boneTexture",Qt.boneTexture,me))}O.isBatchedMesh&&(yt.setOptional(P,O,"batchingTexture"),yt.setValue(P,"batchingTexture",O._matricesTexture,me),yt.setOptional(P,O,"batchingIdTexture"),yt.setValue(P,"batchingIdTexture",O._indirectTexture,me),yt.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&yt.setValue(P,"batchingColorTexture",O._colorsTexture,me));let xn=W.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&se.update(O,W,hn),(un||Le.receiveShadow!==O.receiveShadow)&&(Le.receiveShadow=O.receiveShadow,yt.setValue(P,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(gn.envMap.value=xe,gn.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(gn.envMapIntensity.value=F.environmentIntensity),un&&(yt.setValue(P,"toneMappingExposure",_.toneMappingExposure),Le.needsLights&&rf(gn,lr),ie&&q.fog===!0&&te.refreshFogUniforms(gn,ie),te.refreshMaterialUniforms(gn,q,V,Z,f.state.transmissionRenderTarget[S.id]),Ks.upload(P,ch(Le),gn,me)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ks.upload(P,ch(Le),gn,me),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&yt.setValue(P,"center",O.center),yt.setValue(P,"modelViewMatrix",O.modelViewMatrix),yt.setValue(P,"normalMatrix",O.normalMatrix),yt.setValue(P,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Qt=q.uniformsGroups;for(let rn=0,wl=Qt.length;rn<wl;rn++){let zi=Qt[rn];Ve.update(zi,hn),Ve.bind(zi,hn)}}return hn}function rf(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function af(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(S,F,W){let q=K.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),K.get(S.texture).__webglTexture=F,K.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let W=K.get(S);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};let of=P.createFramebuffer();this.setRenderTarget=function(S,F=0,W=0){A=S,C=F,T=W;let q=!0,O=null,ie=!1,fe=!1;if(S){let xe=K.get(S);if(xe.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(xe.__webglFramebuffer===void 0)me.setupRenderTarget(S);else if(xe.__hasExternalTextures)me.rebindTextures(S,K.get(S.texture).__webglTexture,K.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ce=S.depthTexture;if(xe.__boundDepthTexture!==Ce){if(Ce!==null&&K.has(Ce)&&(S.width!==Ce.image.width||S.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(S)}}let Ue=S.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(fe=!0);let Oe=K.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?O=Oe[F][W]:O=Oe[F],ie=!0):S.samples>0&&me.useMultisampledRTT(S)===!1?O=K.get(S).__webglMultisampledFramebuffer:Array.isArray(Oe)?O=Oe[W]:O=Oe,I.copy(S.viewport),z.copy(S.scissor),U=S.scissorTest}else I.copy(ge).multiplyScalar(V).floor(),z.copy(Pe).multiplyScalar(V).floor(),U=Ze;if(W!==0&&(O=of),Te.bindFramebuffer(P.FRAMEBUFFER,O)&&q&&Te.drawBuffers(S,O),Te.viewport(I),Te.scissor(z),Te.setScissorTest(U),ie){let xe=K.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,xe.__webglTexture,W)}else if(fe){let xe=F;for(let Ue=0;Ue<S.textures.length;Ue++){let Oe=K.get(S.textures[Ue]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ue,Oe.__webglTexture,W,xe)}}else if(S!==null&&W!==0){let xe=K.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,xe.__webglTexture,W)}v=-1},this.readRenderTargetPixels=function(S,F,W,q,O,ie,fe,ve=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=K.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(xe=xe[fe]),xe){Te.bindFramebuffer(P.FRAMEBUFFER,xe);try{let Ue=S.textures[ve],Oe=Ue.format,Ce=Ue.type;if(!$e.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$e.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-q&&W>=0&&W<=S.height-O&&(S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ve),P.readPixels(F,W,q,O,we.convert(Oe),we.convert(Ce),ie))}finally{let Ue=A!==null?K.get(A).__webglFramebuffer:null;Te.bindFramebuffer(P.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(S,F,W,q,O,ie,fe,ve=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=K.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(xe=xe[fe]),xe)if(F>=0&&F<=S.width-q&&W>=0&&W<=S.height-O){Te.bindFramebuffer(P.FRAMEBUFFER,xe);let Ue=S.textures[ve],Oe=Ue.format,Ce=Ue.type;if(!$e.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$e.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ye),P.bufferData(P.PIXEL_PACK_BUFFER,ie.byteLength,P.STREAM_READ),S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ve),P.readPixels(F,W,q,O,we.convert(Oe),we.convert(Ce),0);let rt=A!==null?K.get(A).__webglFramebuffer:null;Te.bindFramebuffer(P.FRAMEBUFFER,rt);let Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Tu(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ye),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ie),P.deleteBuffer(Ye),P.deleteSync(Mt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,W=0){let q=Math.pow(2,-W),O=Math.floor(S.image.width*q),ie=Math.floor(S.image.height*q),fe=F!==null?F.x:0,ve=F!==null?F.y:0;me.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,fe,ve,O,ie),Te.unbindTexture()};let lf=P.createFramebuffer(),cf=P.createFramebuffer();this.copyTextureToTexture=function(S,F,W=null,q=null,O=0,ie=null){ie===null&&(O!==0?(Zi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=O,O=0):ie=0);let fe,ve,xe,Ue,Oe,Ce,Ye,rt,Mt,dt=S.isCompressedTexture?S.mipmaps[ie]:S.image;if(W!==null)fe=W.max.x-W.min.x,ve=W.max.y-W.min.y,xe=W.isBox3?W.max.z-W.min.z:1,Ue=W.min.x,Oe=W.min.y,Ce=W.isBox3?W.min.z:0;else{let xn=Math.pow(2,-O);fe=Math.floor(dt.width*xn),ve=Math.floor(dt.height*xn),S.isDataArrayTexture?xe=dt.depth:S.isData3DTexture?xe=Math.floor(dt.depth*xn):xe=1,Ue=0,Oe=0,Ce=0}q!==null?(Ye=q.x,rt=q.y,Mt=q.z):(Ye=0,rt=0,Mt=0);let ot=we.convert(F.format),Le=we.convert(F.type),vt;F.isData3DTexture?(me.setTexture3D(F,0),vt=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(me.setTexture2DArray(F,0),vt=P.TEXTURE_2D_ARRAY):(me.setTexture2D(F,0),vt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let je=P.getParameter(P.UNPACK_ROW_LENGTH),hn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),xs=P.getParameter(P.UNPACK_SKIP_PIXELS),un=P.getParameter(P.UNPACK_SKIP_ROWS),lr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,dt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ue),P.pixelStorei(P.UNPACK_SKIP_ROWS,Oe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ce);let yt=S.isDataArrayTexture||S.isData3DTexture,gn=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let xn=K.get(S),Qt=K.get(F),rn=K.get(xn.__renderTarget),wl=K.get(Qt.__renderTarget);Te.bindFramebuffer(P.READ_FRAMEBUFFER,rn.__webglFramebuffer),Te.bindFramebuffer(P.DRAW_FRAMEBUFFER,wl.__webglFramebuffer);for(let zi=0;zi<xe;zi++)yt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,K.get(S).__webglTexture,O,Ce+zi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,K.get(F).__webglTexture,ie,Mt+zi)),P.blitFramebuffer(Ue,Oe,fe,ve,Ye,rt,fe,ve,P.DEPTH_BUFFER_BIT,P.NEAREST);Te.bindFramebuffer(P.READ_FRAMEBUFFER,null),Te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||K.has(S)){let xn=K.get(S),Qt=K.get(F);Te.bindFramebuffer(P.READ_FRAMEBUFFER,lf),Te.bindFramebuffer(P.DRAW_FRAMEBUFFER,cf);for(let rn=0;rn<xe;rn++)yt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xn.__webglTexture,O,Ce+rn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,xn.__webglTexture,O),gn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qt.__webglTexture,ie,Mt+rn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Qt.__webglTexture,ie),O!==0?P.blitFramebuffer(Ue,Oe,fe,ve,Ye,rt,fe,ve,P.COLOR_BUFFER_BIT,P.NEAREST):gn?P.copyTexSubImage3D(vt,ie,Ye,rt,Mt+rn,Ue,Oe,fe,ve):P.copyTexSubImage2D(vt,ie,Ye,rt,Ue,Oe,fe,ve);Te.bindFramebuffer(P.READ_FRAMEBUFFER,null),Te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else gn?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(vt,ie,Ye,rt,Mt,fe,ve,xe,ot,Le,dt.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(vt,ie,Ye,rt,Mt,fe,ve,xe,ot,dt.data):P.texSubImage3D(vt,ie,Ye,rt,Mt,fe,ve,xe,ot,Le,dt):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ie,Ye,rt,fe,ve,ot,Le,dt.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ie,Ye,rt,dt.width,dt.height,ot,dt.data):P.texSubImage2D(P.TEXTURE_2D,ie,Ye,rt,fe,ve,ot,Le,dt);P.pixelStorei(P.UNPACK_ROW_LENGTH,je),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,hn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,xs),P.pixelStorei(P.UNPACK_SKIP_ROWS,un),P.pixelStorei(P.UNPACK_SKIP_IMAGES,lr),ie===0&&F.generateMipmaps&&P.generateMipmap(vt),Te.unbindTexture()},this.copyTextureToTexture3D=function(S,F,W=null,q=null,O=0){return Zi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,W,q,O)},this.initRenderTarget=function(S){K.get(S).__webglFramebuffer===void 0&&me.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?me.setTextureCube(S,0):S.isData3DTexture?me.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?me.setTexture2DArray(S,0):me.setTexture2D(S,0),Te.unbindTexture()},this.resetState=function(){C=0,T=0,A=null,Te.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var et=Object.freeze({halfWidth:22,height:78,glass:-5.5,rear:11.2,sofa:9.45,planterX:19.65,planterZ:9.87}),Yr={y:1.15,z:et.sofa-.484},Li={x:0,y:1.64,z:(et.glass+et.rear)/2},id=Math.atan2(Yr.y,Yr.z-et.glass),kc=Math.PI/180,rl=60*kc,Vx=.7*Math.PI/2;function Vc(i){let e=Math.max(48,Math.min(83,56-(i-1.6)*15+Math.max(0,1-i)*12)),t=e*kc/2,n=Math.tan(t),s=52.6*kc-t;return{fov:e,pitch:Math.min(Math.atan(.54*n)-id,s),down:Math.atan(.27*n)-id,up:Vx}}function sd(i,e){if(e.z>=0)return!1;let t=(et.glass-i.z)/e.z,n=i.x+t*e.x,s=i.y+t*e.y;return t>=0&&Math.abs(n)<et.halfWidth&&s>=0&&s<=et.height}function rd(i,e){return Math.abs(i)>et.halfWidth-.43||e>et.rear-.45||e<et.glass+.45||Math.abs(i)<2.31&&Math.abs(e-et.sofa)<.865||Math.hypot(Math.abs(i)-2.55,e-et.sofa-.04)<.694?!1:Math.hypot(Math.abs(i)-et.planterX,e-et.planterZ)>=.946}var wt=Math.PI*2,xt=144,Bt=3.18,Y=(i=0,e=0,t=0)=>new D(i,e,t),He=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),nn=(i,e=xt)=>(i%e+e)%e;function on(i=217){return(e=0,t=1)=>(i=Math.imul(1664525,i)+1013904223>>>0,e+(t-e)*i/4294967296)}var ln=i=>i*wt/xt-.197*Math.sin(i*wt/48),al=i=>wt/xt-.197*wt/48*Math.cos(i*wt/48),Hc=[Y()];for(let i=1;i<=xt*20;i++){let e=ln((i-.5)/20);Hc.push(Hc[i-1].clone().add(Y(Math.sin(e)/20,0,-Math.cos(e)/20)))}function Lt(i,e=0,t=0){let n=ln(i),s=nn(i)*20|0,r=Hc[s];return Y(r.x+e*Math.cos(n)+(nn(i)*20-s)*Math.sin(n)/20,t,r.z+e*Math.sin(n)-(nn(i)*20-s)*Math.cos(n)/20)}function $t(i,e=1){return Array.isArray(i)?i.map(t=>t*e):[(i>>16)*e/255,(i>>8&255)*e/255,(i&255)*e/255]}var at=class{constructor(){this.p=[],this.c=[],this.uv=[],this.i=[],this.kind=[]}point(e,t=16777215,n=0,s=0,r=0){let a=this.p.length/3;return this.p.push(e.x,e.y,e.z),this.c.push(...typeof t=="number"?$t(t):t),this.uv.push(n,s),this.kind.push(r),a}grid(e,t,n,s=!1,r=!1){let a=this.p.length/3,o=e+1-(s?1:0),c=t+1-(r?1:0);for(let l=0;l<c;l++)for(let h=0;h<o;h++)n(h/e,l/t,h,l);for(let l=0;l<t;l++)for(let h=0;h<e;h++){let u=a+l*o+h,d=a+l*o+(h+1)%o,p=a+(l+1)%c*o+h,g=a+(l+1)%c*o+(h+1)%o;this.i.push(u,d,p,d,g,p)}return this}tube(e,t,n,s=8,r=0){let a;return this.grid(s,e.length-1,(o,c,l,h)=>{if(!l){let d=e[Math.min(h+1,e.length-1)].clone().sub(e[Math.max(h-1,0)]).normalize(),p=a?.a||(Math.abs(d.x)<.9?Y(1):Y(0,0,1)),g=d.clone().cross(p).normalize();a={a:g.clone().cross(d),b:g}}let u=typeof t=="number"?t:t[h];this.point(e[h].clone().addScaledVector(a.a,u*Math.cos(wt*o)).addScaledVector(a.b,u*Math.sin(wt*o)),typeof n=="function"?n(c,h):n,o,c,r)},!0)}oval(e,t,n,s,r,a=12,o=7,c=0){this.grid(a,o,(l,h)=>{let u=Math.sin(h*Math.PI);this.point(Y(e.x+t*u*Math.cos(l*wt),e.y-n*Math.cos(h*Math.PI),e.z+s*u*Math.sin(l*wt)),r,l,h,c)},!0)}geometry(){let e=new It;for(let[t,n,s]of[["position",this.p,3],["color",this.c,3],["uv",this.uv,2],["kind",this.kind,1]])e.setAttribute(t,new lt(n,s));return e.setIndex(this.i),e.computeVertexNormals(),e}mesh(e,t){let n=new pt(this.geometry(),e);return t&&t.add(n),n}};function Pt(i,e,t,n={}){return new pn({uniforms:i,vertexShader:e,fragmentShader:t,side:Sn,...n})}var ht={time:{value:0},wave:{value:null},lightmap:{value:null},stone:{value:null},sand:{value:null},tiles:{value:null},kelp:{value:0},deep:{value:0},preview:{value:0},gallery:{value:0}};async function ad(){let i=new Nr;await Promise.all(Object.entries({wave:"water.png",lightmap:"light.png",stone:"reef.jpg",sand:"sand.jpg",tiles:"floor.jpg"}).map(async([e,t])=>{let n=await i.loadAsync(window.pelagiaFiles?.[t]||t);n.wrapS=n.wrapT=Us,n.anisotropy=1,ht[e].value=n}))}var Zn=`
varying vec3 pos,nrm,tint;
varying vec2 st;
varying float id;
uniform float time,kelp,deep,gallery;
`,ls=Zn+`
attribute float kind;
attribute vec3 color;
void main(){
 pos=position;
 nrm=normal;
 tint=color;
 st=uv;
 id=kind;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,Jt=Zn+`
uniform sampler2D wave,lightmap;
float sat(float a){return clamp(a,0.,1.);}
float noise3(vec2 a){return texture2D(wave,a).b;}
float caustic(vec3 p){
 vec2 uv=(p.xz+p.y*vec2(.27,-.25))*.105;
 float t=time*.016;
 vec2 displace=texture2D(wave,uv*.48+t*.22).rg-.5;
 float a=texture2D(lightmap,uv+displace*.023+vec2(t,t*.13)).r;
 float b=texture2D(lightmap,uv.yx*1.17+vec2(-t*.32,t*.52)-.016*displace).r;
 return a*b*1.6+.22*(a+b);
}
vec3 hue(vec3 rgb){
 return mix(mix(rgb,rgb*vec3(.63,.78,1.05),deep),rgb*vec3(.85,1.,.72)+vec3(.012,.053,.015),kelp);
}
// Distant water is a volume of blue haze. There is no surface plane.
vec3 haze(vec3 d){
 float up=smoothstep(-.34,.64,d.y);
 vec3 col=mix(vec3(.001,.038,.111),vec3(.002,.23,.445),up);
 float pool=pow(sat(dot(d,normalize(vec3(-.42,.8,-1.)))),6.);
 col+=vec3(.002,.182,.197)*pool;
 col+=vec3(.002,.06,.086)*smoothstep(-.23,.24,d.y);
 col*=1.-.41*smoothstep(.67,1.,d.y);
 col*=mix(vec3(1.),vec3(.82,.81,.92),gallery);
 return hue(col);
}
vec3 beams(vec3 d,float depth){
 // Slow shafts from the exhibit lights disperse into the water above.
 float f=.88+max(-.3,d.y);
 vec2 w=(d.xz+vec2(.23,-.28)*d.y)/f;
 w+=.029*sin(.22*time+cameraPosition.xz*.16);
 vec2 stripe=vec2(w.x*.46+.05*w.y,w.y*.017-.0015*time);
 float ray=pow(noise3(stripe)*.81+noise3(stripe*2.42+.0015*time)*.43,3.);
 float ray2=pow(noise3(vec2(w.y*.55,w.x*.045+time*.0016)),2.);
 float fade=smoothstep(-.41,.5,d.y)*(1.-smoothstep(.68,1.,d.y));
 return vec3(.19,.79,1.)*(.255*ray+.080*ray2)*fade*sat(depth*.10);
}
// Lift the three tunnel zones, rolling off highlights before they clip.
vec3 exhibitLight(vec3 col){
 if(gallery>.5)return col;
 vec3 raised=col*1.4;
 vec3 excess=max(raised-.82,0.);
 return min(raised,vec3(.82))+excess/(1.+excess/.18);
}
vec3 underwater(vec3 col,vec3 p,float dist){
 vec3 dir=normalize(p-cameraPosition);
 // Only the portion of the sight line beyond the glass absorbs light.
 float through=max(0.,dist-3.45);
 if(gallery>.5){
   through=min(32.,max(0.,${et.glass.toFixed(3)}-p.z)/max(.001,-dir.z));
 }
 vec3 absorb=vec3(.108,.070,.060)+deep*.014;
 vec3 trans=exp(-absorb*through);
 vec3 fog=haze(dir)*(.63+.37*smoothstep(2.,22.,through));
 vec3 tint=mix(vec3(.89,.955,1.),vec3(1.),gallery);
 return exhibitLight(mix(fog,col*tint,trans)+beams(dir,through));
}
`;function ol(i,e=!1){let t=new pt(new Dr(110,40,24),Pt(ht,ls,Jt+`
 void main(){
   vec3 dir=normalize(pos-cameraPosition);
   vec3 col=haze(dir)+beams(dir,40.);
   float mottling=noise3(dir.xz*.134+dir.y*.107+.00085*time)-.5;
   col*=1.+.077*mottling;
   // Light dissipates toward the dark upper reaches of the lounge tank.
   if(gallery>.5){
      float rise = (cameraPosition.z-(${et.glass.toFixed(3)}))*dir.y/max(.001,-dir.z);
      float fade = smoothstep(39.,${et.height.toFixed(3)},rise+cameraPosition.y);
      col*=1.-.65*smoothstep(.88,.998,dir.y);
      col=mix(col,vec3(.006,.008,.012),fade);
   }
   gl_FragColor=vec4(exhibitLight(col),1.);
 }`,{depthWrite:!1,side:Ut}));t.renderOrder=5,t.frustumCulled=!1,i.add(t);let n=on(312),s=new Float32Array((e?1450:6e3)*3);for(let a=0;a<s.length;a+=3)(e?Y(n(-27,27),n(-1,19),n(-21,-5.9)):Lt(n(0,xt),n(-12,12),n(-1,12))).toArray(s,a);let r=new It;r.setAttribute("position",new Ct(s,3)),i.add(new ji(r,Pt(ht,`
 uniform float time,gallery;
 varying float amt;
 void main(){
  vec3 p=position;
  p.y=mod(p.y+1.+time*.078,13.+gallery*7.)-1.;
  p.x+=.21*sin(time*.45+p.z*2.);p.z+=.14*sin(time*.3+p.x*2.);
  vec4 viewPos=viewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*viewPos;
  float d=length(viewPos.xyz);
  amt=(.4+.35*sin(position.x*17.+.5*time))*smoothstep(3.35,5.,d)*(1.-smoothstep(8.,21.,d));
  gl_PointSize=clamp(18./d,1.,5.);
 }`,`
 varying float amt;
 void main(){gl_FragColor=vec4(.65,.97,1.,amt*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));}
 `,{transparent:!0,depthWrite:!1,blending:es})))}var Gc={name:"English",title:"Pelagia \u2022 Aquarium Walk",loading:"Entering the aquarium",error:"The aquarium needs WebGL 2. Try a browser with hardware acceleration enabled, then reload this page.",canvas:"Aquarium. Use WASD or arrow keys to walk. Drag to look around. Press H for help.",controls:"Aquarium controls",language:"Language",zone:"Zone",zones:["Coral Reef","Ray Lagoon","Kelp Forest","Ocean Lounge"],previous:"Previous zone",next:"Next zone",lounge:"Lounge",tunnel:"Tunnel",enter:"Enter Ocean Lounge",leave:"Return to the tunnel",sit:"Sit down",stand:"Stand up",sound:"Turn sound on",mute:"Mute sound",full:"Full screen",exit:"Exit full screen",help:"How to explore",guide:"Field guide",all:"All species",close:"Close",face:"Face forward",move:"Move",drag:"Drag to look",range:"Range",diet:"Diet",back:"Back to the aquarium",entrance:"Return to the entrance",download:"Save an offline copy",instructions:{intro:"The tunnel loops through three zones. Choose the sofa icon to visit Ocean Lounge, or use the arrows beside the zone name to visit any of the four zones.",walk:"Walk",arrows:"or arrow keys",look:"Look around",pan:"Drag the view",turn:"Turn left or right",faster:"Walk faster",hold:"Hold {key}",pause:"Pause or resume fish",space:"Space",passage:"Facing the tank in Ocean Lounge, turn left and approach the sliding door. It opens automatically. Walk straight up the 20 steps to Coral Reef. To return from the Zone 1 starting point, look behind you on the left for the Ocean Lounge sign.",touchWalk:"Start a drag in the lower-left corner. Hold your thumb in the direction you want to walk. Drag farther to walk faster.",touchLook:"Swipe anywhere else. Tap the target button to face forward.",lounge:"You enter facing the tank with the sofa behind you. Choose Sit down or press F. While seated, drag or use the arrow keys to look up and follow fish across a 120\xB0 view. The controls fade while you watch. Tap or move the pointer to bring them back. Choose Stand up or press F again to walk.",fish:"Select a fish to learn about it, or open the field guide to browse all seven species."},fish:[{name:"Whale shark",range:"Warm oceans worldwide",diet:"Plankton and small fish",fact:"Those pale spots form a unique pattern on each whale shark. Researchers can identify individuals by comparing the markings behind the gills."},{name:"Blacktip reef shark",range:"Indo-Pacific reefs",diet:"Fish and crustaceans",fact:"Look for the dark cap on the tall dorsal fin. Young blacktip reef sharks often spend their first months in very shallow water close to shore."},{name:"Reef manta ray",range:"Tropical Indo-Pacific",diet:"Zooplankton",fact:"The two fins beside the mouth unfurl during feeding. They guide water and tiny drifting animals into the manta\u2019s mouth."},{name:"Yellow tang",range:"Pacific coral reefs",diet:"Algae",fact:"A narrow snout helps this fish graze in crevices between corals. Its bright yellow color fades at night."},{name:"Moorish idol",range:"Indo-Pacific and eastern Pacific",diet:"Sponges and other reef life",fact:"The long white streamer trailing over its back is part of the dorsal fin. Its slender snout reaches into cracks to pick food off the reef."},{name:"Lyretail anthias",range:"Indo-Pacific reefs",diet:"Zooplankton",fact:"These orange fish gather above the reef where the current brings them food. A group\u2019s largest female can become male when the dominant male disappears."},{name:"Blue tang",range:"Indo-Pacific coral reefs",diet:"Algae and plankton",fact:"A bright yellow tail and dark markings help you spot this fish in a school. At night, blue tangs shelter in narrow gaps in the reef."}]};var od={name:"\u7E41\u9AD4\u4E2D\u6587",title:"Pelagia \u2022 \u6C34\u65CF\u9928\u6F2B\u904A",loading:"\u6B63\u5728\u9032\u5165\u6C34\u65CF\u9928",error:"\u6C34\u65CF\u9928\u9700\u8981 WebGL 2\u3002\u8ACB\u4F7F\u7528\u5DF2\u555F\u7528\u786C\u9AD4\u52A0\u901F\u7684\u700F\u89BD\u5668\uFF0C\u518D\u91CD\u65B0\u8F09\u5165\u6B64\u9801\u9762\u3002",canvas:"\u6C34\u65CF\u9928\u3002\u4F7F\u7528 WASD \u6216\u65B9\u5411\u9375\u884C\u8D70\uFF0C\u62D6\u66F3\u756B\u9762\u74B0\u9867\u56DB\u5468\uFF0C\u6309 H \u67E5\u770B\u64CD\u4F5C\u8AAA\u660E\u3002",controls:"\u6C34\u65CF\u9928\u64CD\u4F5C",language:"\u8A9E\u8A00",zone:"\u5C55\u5340",zones:["\u73CA\u745A\u7901","\u9B5F\u9B5A\u6F5F\u6E56","\u6D77\u5E36\u68EE\u6797","\u6D77\u6D0B\u4F11\u61A9\u5EF3"],previous:"\u4E0A\u4E00\u500B\u5C55\u5340",next:"\u4E0B\u4E00\u500B\u5C55\u5340",lounge:"\u4F11\u61A9\u5EF3",tunnel:"\u96A7\u9053",enter:"\u524D\u5F80\u6D77\u6D0B\u4F11\u61A9\u5EF3",leave:"\u8FD4\u56DE\u96A7\u9053",sit:"\u5750\u4E0B",stand:"\u8D77\u8EAB",sound:"\u958B\u555F\u97F3\u6548",mute:"\u975C\u97F3",full:"\u5168\u87A2\u5E55",exit:"\u9000\u51FA\u5168\u87A2\u5E55",help:"\u64CD\u4F5C\u8AAA\u660E",guide:"\u9B5A\u985E\u5716\u9451",all:"\u6240\u6709\u9B5A\u7A2E",close:"\u95DC\u9589",face:"\u9762\u5411\u524D\u65B9",move:"\u79FB\u52D5",drag:"\u62D6\u66F3\u74B0\u9867\u56DB\u5468",range:"\u5206\u5E03",diet:"\u98DF\u7269",back:"\u8FD4\u56DE\u6C34\u65CF\u9928",entrance:"\u56DE\u5230\u5165\u53E3",download:"\u5132\u5B58\u96E2\u7DDA\u7248\u672C",instructions:{intro:"\u74B0\u5F62\u96A7\u9053\u4E32\u9023\u4E09\u500B\u5C55\u5340\u3002\u9EDE\u9078\u6C99\u767C\u5716\u793A\u5373\u53EF\u524D\u5F80\u6D77\u6D0B\u4F11\u61A9\u5EF3\uFF0C\u6216\u7528\u5C55\u5340\u540D\u7A31\u65C1\u7684\u7BAD\u982D\u5728\u56DB\u500B\u5C55\u5340\u9593\u5207\u63DB\u3002",walk:"\u884C\u8D70",arrows:"\u6216\u65B9\u5411\u9375",look:"\u74B0\u9867\u56DB\u5468",pan:"\u62D6\u66F3\u756B\u9762",turn:"\u5411\u5DE6\u6216\u5411\u53F3\u8F49",faster:"\u52A0\u5FEB\u8173\u6B65",hold:"\u6309\u4F4F {key}",pause:"\u66AB\u505C\u6216\u7E7C\u7E8C\u6E38\u52D5",space:"\u7A7A\u767D\u9375",passage:"\u5728\u6D77\u6D0B\u4F11\u61A9\u5EF3\u9762\u5411\u6C34\u69FD\u6642\uFF0C\u5411\u5DE6\u8F49\u4E26\u8D70\u8FD1\u81EA\u52D5\u9580\u3002\u7A7F\u904E\u73BB\u7483\u901A\u9053\uFF0C\u6CBF\u8457 20 \u7D1A\u968E\u68AF\u5F80\u4E0A\u8D70\uFF0C\u5C31\u80FD\u62B5\u9054\u73CA\u745A\u7901\u3002\u5F9E\u5C55\u5340 01 \u7684\u8D77\u9EDE\u56DE\u7A0B\u6642\uFF0C\u8ACB\u627E\u5DE6\u5F8C\u65B9\u7684\u300C\u6D77\u6D0B\u4F11\u61A9\u5EF3\u300D\u6307\u793A\u724C\u3002",touchWalk:"\u5F9E\u756B\u9762\u5DE6\u4E0B\u89D2\u958B\u59CB\u62D6\u66F3\uFF0C\u62C7\u6307\u505C\u5728\u60F3\u524D\u9032\u7684\u65B9\u5411\u3002\u62D6\u5F97\u8D8A\u9060\uFF0C\u8D70\u5F97\u8D8A\u5FEB\u3002",touchLook:"\u5728\u5176\u4ED6\u4F4D\u7F6E\u6ED1\u52D5\u5373\u53EF\u8F49\u52D5\u8996\u89D2\u3002\u9EDE\u9078\u6E96\u661F\u6309\u9215\u5373\u53EF\u9762\u5411\u524D\u65B9\u3002",lounge:"\u9032\u5165\u6642\uFF0C\u6C34\u69FD\u5728\u4F60\u9762\u524D\uFF0C\u6C99\u767C\u5728\u4F60\u8EAB\u5F8C\u3002\u9EDE\u9078\u300C\u5750\u4E0B\u300D\u6216\u6309 F \u5C31\u80FD\u5165\u5EA7\u3002\u5750\u8457\u6642\u53EF\u62D6\u66F3\u756B\u9762\u6216\u4F7F\u7528\u65B9\u5411\u9375\u62AC\u982D\uFF0C\u5728\u5DE6\u53F3\u5171 120\xB0 \u7684\u8996\u91CE\u5167\u8FFD\u96A8\u9B5A\u7FA4\u3002\u89C0\u8CDE\u6642\u6309\u9215\u6703\u6DE1\u51FA\uFF0C\u8F15\u89F8\u756B\u9762\u6216\u79FB\u52D5\u6ED1\u9F20\u5373\u53EF\u518D\u6B21\u986F\u793A\u3002\u9EDE\u9078\u300C\u8D77\u8EAB\u300D\u6216\u518D\u6309\u4E00\u6B21 F \u5373\u53EF\u7E7C\u7E8C\u884C\u8D70\u3002",fish:"\u9EDE\u9078\u4E00\u689D\u9B5A\u4F86\u8A8D\u8B58\u7260\uFF0C\u6216\u6253\u958B\u9B5A\u985E\u5716\u9451\u700F\u89BD\u5168\u90E8\u4E03\u7A2E\u9B5A\u3002"},fish:[{name:"\u9BE8\u9BCA",range:"\u5168\u7403\u6EAB\u6696\u6D77\u57DF",diet:"\u6D6E\u6E38\u751F\u7269\u548C\u5C0F\u9B5A",fact:"\u6BCF\u96BB\u9BE8\u9BCA\u8EAB\u4E0A\u7684\u6DFA\u8272\u6591\u9EDE\u90FD\u6392\u5217\u6210\u7368\u4E00\u7121\u4E8C\u7684\u5716\u6848\u3002\u7814\u7A76\u4EBA\u54E1\u6BD4\u5C0D\u9C13\u5F8C\u65B9\u7684\u6591\u9EDE\uFF0C\u5C31\u80FD\u8A8D\u51FA\u4E0D\u540C\u7684\u500B\u9AD4\u3002"},{name:"\u9ED1\u908A\u9C2D\u771F\u9BCA",range:"\u5370\u5EA6\u6D0B\u8207\u592A\u5E73\u6D0B\u7684\u7901\u5340",diet:"\u9B5A\u985E\u548C\u7532\u6BBC\u985E",fact:"\u6CE8\u610F\u770B\u9AD8\u8073\u7684\u80CC\u9C2D\uFF0C\u5C16\u7AEF\u6709\u4E00\u584A\u9ED1\u6591\u3002\u525B\u51FA\u751F\u7684\u5E7C\u9BCA\u5E38\u5728\u5CB8\u908A\u6975\u6DFA\u7684\u6C34\u57DF\u5EA6\u904E\u6700\u521D\u5E7E\u500B\u6708\u3002"},{name:"\u73CA\u745A\u7901\u9B3C\u8760\u9B5F",range:"\u5370\u5EA6\u6D0B\u8207\u592A\u5E73\u6D0B\u7684\u71B1\u5E36\u6D77\u57DF",diet:"\u6D6E\u6E38\u52D5\u7269",fact:"\u9032\u98DF\u6642\uFF0C\u5634\u5DF4\u5169\u5074\u7684\u982D\u9C2D\u6703\u5C55\u958B\uFF0C\u628A\u6D77\u6C34\u548C\u6C34\u4E2D\u6F02\u6D6E\u7684\u5FAE\u5C0F\u52D5\u7269\u4E00\u8D77\u5C0E\u5165\u53E3\u4E2D\u3002"},{name:"\u9EC3\u4E09\u89D2\u5012\u540A",range:"\u592A\u5E73\u6D0B\u73CA\u745A\u7901",diet:"\u85FB\u985E",fact:"\u7D30\u9577\u7684\u543B\u90E8\u8B93\u7260\u80FD\u5403\u5230\u73CA\u745A\u7E2B\u9699\u88E1\u7684\u85FB\u985E\u3002\u5230\u4E86\u665A\u4E0A\uFF0C\u9BAE\u8C54\u7684\u9EC3\u8272\u6703\u8B8A\u6DE1\u3002"},{name:"\u89D2\u8776\u9B5A",range:"\u5370\u5EA6\u6D0B\u3001\u897F\u592A\u5E73\u6D0B\u8207\u6771\u592A\u5E73\u6D0B",diet:"\u6D77\u7DBF\u548C\u5176\u4ED6\u7901\u5340\u751F\u7269",fact:"\u80CC\u4E0A\u98C4\u52D5\u7684\u767D\u8272\u9577\u7D72\u5176\u5BE6\u662F\u80CC\u9C2D\u7684\u4E00\u90E8\u5206\u3002\u7260\u628A\u7D30\u9577\u7684\u543B\u90E8\u4F38\u9032\u7901\u77F3\u7E2B\u9699\u4E2D\u53D6\u98DF\u3002"},{name:"\u6D77\u91D1\u9B5A",range:"\u5370\u5EA6\u6D0B\u8207\u592A\u5E73\u6D0B\u7684\u7901\u5340",diet:"\u6D6E\u6E38\u52D5\u7269",fact:"\u9019\u4E9B\u6A58\u8272\u5C0F\u9B5A\u6210\u7FA4\u805A\u96C6\u5728\u7901\u77F3\u4E0A\u65B9\uFF0C\u7B49\u5F85\u6D77\u6D41\u5E36\u4F86\u98DF\u7269\u3002\u7576\u9818\u982D\u7684\u96C4\u9B5A\u6D88\u5931\u6642\uFF0C\u7FA4\u9AD4\u4E2D\u6700\u5927\u7684\u96CC\u9B5A\u53EF\u4EE5\u8F49\u8B8A\u70BA\u96C4\u9B5A\u3002"},{name:"\u85CD\u5012\u540A",range:"\u5370\u5EA6\u6D0B\u8207\u592A\u5E73\u6D0B\u7684\u73CA\u745A\u7901",diet:"\u85FB\u985E\u548C\u6D6E\u6E38\u751F\u7269",fact:"\u9BAE\u9EC3\u8272\u7684\u5C3E\u5DF4\u548C\u6DF1\u8272\u6591\u7D0B\u8B93\u7260\u5728\u9B5A\u7FA4\u4E2D\u7279\u5225\u986F\u773C\u3002\u591C\u665A\uFF0C\u85CD\u5012\u540A\u6703\u8EB2\u9032\u7901\u77F3\u9593\u72F9\u7A84\u7684\u7E2B\u9699\u88E1\u3002"}]};var ld={name:"\u7B80\u4F53\u4E2D\u6587",title:"Pelagia \u2022 \u6C34\u65CF\u9986\u6F2B\u6E38",loading:"\u6B63\u5728\u8FDB\u5165\u6C34\u65CF\u9986",error:"\u6C34\u65CF\u9986\u9700\u8981 WebGL 2\u3002\u8BF7\u4F7F\u7528\u5DF2\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u7684\u6D4F\u89C8\u5668\uFF0C\u7136\u540E\u91CD\u65B0\u52A0\u8F7D\u6B64\u9875\u9762\u3002",canvas:"\u6C34\u65CF\u9986\u3002\u4F7F\u7528 WASD \u6216\u65B9\u5411\u952E\u884C\u8D70\uFF0C\u62D6\u52A8\u753B\u9762\u73AF\u987E\u56DB\u5468\uFF0C\u6309 H \u67E5\u770B\u64CD\u4F5C\u8BF4\u660E\u3002",controls:"\u6C34\u65CF\u9986\u64CD\u4F5C",language:"\u8BED\u8A00",zone:"\u5C55\u533A",zones:["\u73CA\u745A\u7901","\u9CD0\u9C7C\u6F5F\u6E56","\u6D77\u5E26\u68EE\u6797","\u6D77\u6D0B\u4F11\u606F\u5385"],previous:"\u4E0A\u4E00\u4E2A\u5C55\u533A",next:"\u4E0B\u4E00\u4E2A\u5C55\u533A",lounge:"\u4F11\u606F\u5385",tunnel:"\u96A7\u9053",enter:"\u524D\u5F80\u6D77\u6D0B\u4F11\u606F\u5385",leave:"\u8FD4\u56DE\u96A7\u9053",sit:"\u5750\u4E0B",stand:"\u8D77\u8EAB",sound:"\u5F00\u542F\u97F3\u6548",mute:"\u9759\u97F3",full:"\u5168\u5C4F",exit:"\u9000\u51FA\u5168\u5C4F",help:"\u64CD\u4F5C\u8BF4\u660E",guide:"\u9C7C\u7C7B\u56FE\u9274",all:"\u6240\u6709\u9C7C\u79CD",close:"\u5173\u95ED",face:"\u9762\u5411\u524D\u65B9",move:"\u79FB\u52A8",drag:"\u62D6\u52A8\u73AF\u987E\u56DB\u5468",range:"\u5206\u5E03",diet:"\u98DF\u7269",back:"\u8FD4\u56DE\u6C34\u65CF\u9986",entrance:"\u8FD4\u56DE\u5165\u53E3",download:"\u4FDD\u5B58\u79BB\u7EBF\u7248\u672C",instructions:{intro:"\u73AF\u5F62\u96A7\u9053\u8FDE\u63A5\u4E09\u4E2A\u5C55\u533A\u3002\u70B9\u51FB\u6C99\u53D1\u56FE\u6807\u5373\u53EF\u524D\u5F80\u6D77\u6D0B\u4F11\u606F\u5385\uFF0C\u4E5F\u53EF\u4EE5\u7528\u5C55\u533A\u540D\u79F0\u65C1\u7684\u7BAD\u5934\u5728\u56DB\u4E2A\u5C55\u533A\u95F4\u5207\u6362\u3002",walk:"\u884C\u8D70",arrows:"\u6216\u65B9\u5411\u952E",look:"\u73AF\u987E\u56DB\u5468",pan:"\u62D6\u52A8\u753B\u9762",turn:"\u5DE6\u8F6C\u6216\u53F3\u8F6C",faster:"\u52A0\u5FEB\u811A\u6B65",hold:"\u6309\u4F4F {key}",pause:"\u6682\u505C\u6216\u7EE7\u7EED\u6E38\u52A8",space:"\u7A7A\u683C\u952E",passage:"\u5728\u6D77\u6D0B\u4F11\u606F\u5385\u9762\u5411\u6C34\u65CF\u7BB1\u65F6\uFF0C\u5411\u5DE6\u8F6C\u5E76\u8D70\u8FD1\u81EA\u52A8\u95E8\u3002\u7A7F\u8FC7\u73BB\u7483\u901A\u9053\uFF0C\u6CBF\u7740 20 \u7EA7\u53F0\u9636\u5411\u4E0A\u8D70\uFF0C\u5C31\u80FD\u5230\u8FBE\u73CA\u745A\u7901\u3002\u4ECE\u5C55\u533A 01 \u7684\u8D77\u70B9\u8FD4\u56DE\u65F6\uFF0C\u8BF7\u627E\u5DE6\u540E\u65B9\u7684\u201C\u6D77\u6D0B\u4F11\u606F\u5385\u201D\u6807\u724C\u3002",touchWalk:"\u4ECE\u5C4F\u5E55\u5DE6\u4E0B\u89D2\u5F00\u59CB\u62D6\u52A8\uFF0C\u62C7\u6307\u505C\u5728\u60F3\u8981\u524D\u8FDB\u7684\u65B9\u5411\u3002\u62D6\u5F97\u8D8A\u8FDC\uFF0C\u8D70\u5F97\u8D8A\u5FEB\u3002",touchLook:"\u5728\u5176\u4ED6\u4F4D\u7F6E\u6ED1\u52A8\u5373\u53EF\u8F6C\u52A8\u89C6\u89D2\u3002\u70B9\u51FB\u51C6\u661F\u6309\u94AE\u5373\u53EF\u9762\u5411\u524D\u65B9\u3002",lounge:"\u8FDB\u5165\u65F6\uFF0C\u6C34\u65CF\u7BB1\u5728\u4F60\u9762\u524D\uFF0C\u6C99\u53D1\u5728\u4F60\u8EAB\u540E\u3002\u70B9\u51FB\u201C\u5750\u4E0B\u201D\u6216\u6309 F \u5373\u53EF\u5165\u5EA7\u3002\u5750\u7740\u65F6\u53EF\u4EE5\u62D6\u52A8\u753B\u9762\u6216\u4F7F\u7528\u65B9\u5411\u952E\u62AC\u5934\uFF0C\u5728\u5DE6\u53F3\u5171 120\xB0 \u7684\u89C6\u91CE\u5185\u8FFD\u968F\u9C7C\u7FA4\u3002\u89C2\u8D4F\u65F6\u6309\u94AE\u4F1A\u6DE1\u51FA\uFF0C\u8F7B\u89E6\u5C4F\u5E55\u6216\u79FB\u52A8\u9F20\u6807\u5373\u53EF\u518D\u6B21\u663E\u793A\u3002\u70B9\u51FB\u201C\u8D77\u8EAB\u201D\u6216\u518D\u6309\u4E00\u6B21 F \u5373\u53EF\u7EE7\u7EED\u884C\u8D70\u3002",fish:"\u70B9\u51FB\u4E00\u6761\u9C7C\u6765\u4E86\u89E3\u5B83\uFF0C\u6216\u6253\u5F00\u9C7C\u7C7B\u56FE\u9274\u6D4F\u89C8\u5168\u90E8\u4E03\u79CD\u9C7C\u3002"},fish:[{name:"\u9CB8\u9CA8",range:"\u5168\u7403\u6E29\u6696\u6D77\u57DF",diet:"\u6D6E\u6E38\u751F\u7269\u548C\u5C0F\u9C7C",fact:"\u6BCF\u6761\u9CB8\u9CA8\u8EAB\u4E0A\u7684\u6D45\u8272\u6591\u70B9\u90FD\u6392\u5217\u6210\u72EC\u4E00\u65E0\u4E8C\u7684\u56FE\u6848\u3002\u7814\u7A76\u4EBA\u5458\u901A\u8FC7\u6BD4\u5BF9\u9CC3\u540E\u65B9\u7684\u6591\u70B9\uFF0C\u5C31\u80FD\u8BC6\u522B\u4E0D\u540C\u7684\u4E2A\u4F53\u3002"},{name:"\u4E4C\u7FC5\u771F\u9CA8",range:"\u5370\u5EA6\u6D0B\u548C\u592A\u5E73\u6D0B\u7684\u7901\u533A",diet:"\u9C7C\u7C7B\u548C\u7532\u58F3\u7C7B",fact:"\u4ED4\u7EC6\u770B\u9AD8\u8038\u7684\u80CC\u9CCD\uFF0C\u5C16\u7AEF\u6709\u4E00\u5757\u9ED1\u6591\u3002\u521A\u51FA\u751F\u7684\u5E7C\u9CA8\u5E38\u5728\u5CB8\u8FB9\u5F88\u6D45\u7684\u6C34\u57DF\u5EA6\u8FC7\u6700\u521D\u51E0\u4E2A\u6708\u3002"},{name:"\u73CA\u745A\u7901\u8760\u9CBC",range:"\u5370\u5EA6\u6D0B\u548C\u592A\u5E73\u6D0B\u7684\u70ED\u5E26\u6D77\u57DF",diet:"\u6D6E\u6E38\u52A8\u7269",fact:"\u8FDB\u98DF\u65F6\uFF0C\u5634\u5DF4\u4E24\u4FA7\u7684\u5934\u9CCD\u4F1A\u5C55\u5F00\uFF0C\u628A\u6D77\u6C34\u548C\u6C34\u4E2D\u6F02\u6D6E\u7684\u5FAE\u5C0F\u52A8\u7269\u4E00\u8D77\u5F15\u5165\u53E3\u4E2D\u3002"},{name:"\u9EC4\u9AD8\u9CCD\u523A\u5C3E\u9C7C",range:"\u592A\u5E73\u6D0B\u73CA\u745A\u7901",diet:"\u85FB\u7C7B",fact:"\u7EC6\u957F\u7684\u543B\u90E8\u8BA9\u5B83\u80FD\u5403\u5230\u73CA\u745A\u7F1D\u9699\u91CC\u7684\u85FB\u7C7B\u3002\u5230\u4E86\u665A\u4E0A\uFF0C\u5B83\u9C9C\u8273\u7684\u9EC4\u8272\u4F1A\u53D8\u6DE1\u3002"},{name:"\u9570\u9C7C",range:"\u5370\u5EA6\u6D0B\u3001\u897F\u592A\u5E73\u6D0B\u548C\u4E1C\u592A\u5E73\u6D0B",diet:"\u6D77\u7EF5\u548C\u5176\u4ED6\u7901\u533A\u751F\u7269",fact:"\u80CC\u4E0A\u98D8\u52A8\u7684\u767D\u8272\u957F\u4E1D\u5176\u5B9E\u662F\u80CC\u9CCD\u7684\u4E00\u90E8\u5206\u3002\u5B83\u628A\u7EC6\u957F\u7684\u543B\u90E8\u4F38\u8FDB\u7901\u77F3\u7F1D\u9699\u4E2D\u53D6\u98DF\u3002"},{name:"\u6D77\u91D1\u9C7C",range:"\u5370\u5EA6\u6D0B\u548C\u592A\u5E73\u6D0B\u7684\u7901\u533A",diet:"\u6D6E\u6E38\u52A8\u7269",fact:"\u8FD9\u4E9B\u6A59\u8272\u5C0F\u9C7C\u6210\u7FA4\u805A\u96C6\u5728\u7901\u77F3\u4E0A\u65B9\uFF0C\u7B49\u5F85\u6D77\u6D41\u5E26\u6765\u98DF\u7269\u3002\u5F53\u9886\u5934\u7684\u96C4\u9C7C\u6D88\u5931\u65F6\uFF0C\u7FA4\u4F53\u4E2D\u6700\u5927\u7684\u96CC\u9C7C\u53EF\u4EE5\u53D8\u6210\u96C4\u9C7C\u3002"},{name:"\u84DD\u523A\u5C3E\u9C7C",range:"\u5370\u5EA6\u6D0B\u548C\u592A\u5E73\u6D0B\u7684\u73CA\u745A\u7901",diet:"\u85FB\u7C7B\u548C\u6D6E\u6E38\u751F\u7269",fact:"\u9C9C\u9EC4\u8272\u7684\u5C3E\u5DF4\u548C\u6DF1\u8272\u6591\u7EB9\u8BA9\u5B83\u5728\u9C7C\u7FA4\u4E2D\u683C\u5916\u663E\u773C\u3002\u591C\u91CC\uFF0C\u84DD\u523A\u5C3E\u9C7C\u4F1A\u8EB2\u8FDB\u7901\u77F3\u95F4\u72ED\u7A84\u7684\u7F1D\u9699\u91CC\u3002"}]};var cd={name:"\u65E5\u672C\u8A9E",title:"Pelagia \u2022 \u6C34\u65CF\u9928\u3055\u3093\u307D",loading:"\u6C34\u65CF\u9928\u306B\u5165\u3063\u3066\u3044\u307E\u3059",error:"\u3053\u306E\u6C34\u65CF\u9928\u306B\u306F WebGL 2 \u304C\u5FC5\u8981\u3067\u3059\u3002\u30D6\u30E9\u30A6\u30B6\u306E\u30CF\u30FC\u30C9\u30A6\u30A7\u30A2 \u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u3092\u6709\u52B9\u306B\u3057\u3066\u3001\u30DA\u30FC\u30B8\u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u304F\u3060\u3055\u3044\u3002",canvas:"\u6C34\u65CF\u9928\u3002WASD \u30AD\u30FC\u304B\u77E2\u5370\u30AD\u30FC\u3067\u6B69\u304D\u3001\u30C9\u30E9\u30C3\u30B0\u3067\u5468\u56F2\u3092\u898B\u6E21\u305B\u307E\u3059\u3002H \u30AD\u30FC\u3067\u64CD\u4F5C\u65B9\u6CD5\u3092\u8868\u793A\u3057\u307E\u3059\u3002",controls:"\u6C34\u65CF\u9928\u306E\u64CD\u4F5C",language:"\u8A00\u8A9E",zone:"\u30A8\u30EA\u30A2",zones:["\u30B5\u30F3\u30B4\u7901","\u30A8\u30A4\u306E\u30E9\u30B0\u30FC\u30F3","\u6D77\u85FB\u306E\u68EE","\u30AA\u30FC\u30B7\u30E3\u30F3\u30E9\u30A6\u30F3\u30B8"],previous:"\u524D\u306E\u30A8\u30EA\u30A2",next:"\u6B21\u306E\u30A8\u30EA\u30A2",lounge:"\u30E9\u30A6\u30F3\u30B8",tunnel:"\u30C8\u30F3\u30CD\u30EB",enter:"\u30AA\u30FC\u30B7\u30E3\u30F3\u30E9\u30A6\u30F3\u30B8\u3078",leave:"\u30C8\u30F3\u30CD\u30EB\u306B\u623B\u308B",sit:"\u5EA7\u308B",stand:"\u7ACB\u3061\u4E0A\u304C\u308B",sound:"\u97F3\u3092\u30AA\u30F3\u306B\u3059\u308B",mute:"\u97F3\u3092\u30AA\u30D5\u306B\u3059\u308B",full:"\u5168\u753B\u9762\u8868\u793A",exit:"\u5168\u753B\u9762\u8868\u793A\u3092\u7D42\u4E86",help:"\u64CD\u4F5C\u65B9\u6CD5",guide:"\u304A\u9B5A\u56F3\u9451",all:"\u9B5A\u306E\u4E00\u89A7",close:"\u9589\u3058\u308B",face:"\u6B63\u9762\u3092\u5411\u304F",move:"\u79FB\u52D5",drag:"\u30C9\u30E9\u30C3\u30B0\u3067\u898B\u6E21\u3059",range:"\u5206\u5E03",diet:"\u98DF\u3079\u7269",back:"\u6C34\u65CF\u9928\u306B\u623B\u308B",entrance:"\u5165\u53E3\u306B\u623B\u308B",download:"\u30AA\u30D5\u30E9\u30A4\u30F3\u7248\u3092\u4FDD\u5B58",instructions:{intro:"\u30C8\u30F3\u30CD\u30EB\u3092\u4E00\u5468\u3059\u308B\u3068\u30013\u3064\u306E\u30A8\u30EA\u30A2\u3092\u5DE1\u308C\u307E\u3059\u3002\u30BD\u30D5\u30A1\u306E\u30A2\u30A4\u30B3\u30F3\u3092\u9078\u3076\u3068\u30AA\u30FC\u30B7\u30E3\u30F3\u30E9\u30A6\u30F3\u30B8\u3078\u79FB\u52D5\u3057\u307E\u3059\u3002\u30A8\u30EA\u30A2\u540D\u306E\u6A2A\u306E\u77E2\u5370\u3067\u30014\u3064\u306E\u30A8\u30EA\u30A2\u3092\u884C\u304D\u6765\u3067\u304D\u307E\u3059\u3002",walk:"\u6B69\u304F",arrows:"\u307E\u305F\u306F\u77E2\u5370\u30AD\u30FC",look:"\u5468\u56F2\u3092\u898B\u6E21\u3059",pan:"\u753B\u9762\u3092\u30C9\u30E9\u30C3\u30B0",turn:"\u5DE6\u53F3\u3092\u5411\u304F",faster:"\u901F\u304F\u6B69\u304F",hold:"{key} \u3092\u9577\u62BC\u3057",pause:"\u9B5A\u306E\u52D5\u304D\u3092\u505C\u6B62\u30FB\u518D\u958B",space:"\u30B9\u30DA\u30FC\u30B9",passage:"\u30AA\u30FC\u30B7\u30E3\u30F3\u30E9\u30A6\u30F3\u30B8\u3067\u6C34\u69FD\u306B\u5411\u304B\u3063\u3066\u5DE6\u306B\u9032\u3080\u3068\u3001\u81EA\u52D5\u30C9\u30A2\u304C\u958B\u304D\u307E\u3059\u3002\u30AC\u30E9\u30B9\u306E\u901A\u8DEF\u3092\u9032\u307F\u300120\u6BB5\u306E\u968E\u6BB5\u3092\u4E0A\u308B\u3068\u30B5\u30F3\u30B4\u7901\u306B\u5230\u7740\u3057\u307E\u3059\u3002\u623B\u308B\u3068\u304D\u306F\u30A8\u30EA\u30A201\u306E\u30B9\u30BF\u30FC\u30C8\u5730\u70B9\u304B\u3089\u5DE6\u5F8C\u308D\u306B\u3042\u308B\u300C\u30AA\u30FC\u30B7\u30E3\u30F3\u30E9\u30A6\u30F3\u30B8\u300D\u306E\u770B\u677F\u3092\u63A2\u3057\u3066\u304F\u3060\u3055\u3044\u3002",touchWalk:"\u753B\u9762\u5DE6\u4E0B\u304B\u3089\u6307\u3092\u6ED1\u3089\u305B\u3001\u9032\u307F\u305F\u3044\u65B9\u5411\u3067\u6307\u3092\u6B62\u3081\u307E\u3059\u3002\u6307\u3092\u96E2\u3059\u307E\u3067\u6B69\u304D\u7D9A\u3051\u3001\u9060\u304F\u307E\u3067\u6ED1\u3089\u305B\u308B\u307B\u3069\u901F\u304F\u6B69\u3051\u307E\u3059\u3002",touchLook:"\u5DE6\u4E0B\u4EE5\u5916\u3092\u30B9\u30EF\u30A4\u30D7\u3057\u3066\u8996\u70B9\u3092\u5909\u3048\u307E\u3059\u3002\u7167\u6E96\u30DC\u30BF\u30F3\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u6B63\u9762\u3092\u5411\u304D\u307E\u3059\u3002",lounge:"\u5165\u308B\u3068\u6B63\u9762\u306B\u6C34\u69FD\u3001\u5F8C\u308D\u306B\u30BD\u30D5\u30A1\u304C\u3042\u308A\u307E\u3059\u3002\u300C\u5EA7\u308B\u300D\u3092\u9078\u3076\u304B F \u30AD\u30FC\u3092\u62BC\u3057\u307E\u3059\u3002\u5EA7\u3063\u305F\u307E\u307E\u30C9\u30E9\u30C3\u30B0\u3084\u77E2\u5370\u30AD\u30FC\u3067\u4E0A\u3092\u898B\u305F\u308A\u3001\u5DE6\u53F3\u5408\u308F\u305B\u3066120\xB0\u306E\u7BC4\u56F2\u3067\u9B5A\u3092\u8FFD\u3063\u305F\u308A\u3067\u304D\u307E\u3059\u3002\u30DC\u30BF\u30F3\u304C\u6D88\u3048\u305F\u3089\u3001\u753B\u9762\u3092\u30BF\u30C3\u30D7\u3059\u308B\u304B\u30DE\u30A6\u30B9\u3092\u52D5\u304B\u3059\u3068\u518D\u3073\u8868\u793A\u3055\u308C\u307E\u3059\u3002\u300C\u7ACB\u3061\u4E0A\u304C\u308B\u300D\u3092\u9078\u3076\u304B\u3001\u3082\u3046\u4E00\u5EA6 F \u30AD\u30FC\u3092\u62BC\u3059\u3068\u6B69\u3051\u307E\u3059\u3002",fish:"\u9B5A\u3092\u9078\u3076\u3068\u8A73\u3057\u3044\u89E3\u8AAC\u3092\u8AAD\u3081\u307E\u3059\u3002\u304A\u9B5A\u56F3\u9451\u306B\u306F\u51687\u7A2E\u304C\u8F09\u3063\u3066\u3044\u307E\u3059\u3002"},fish:[{name:"\u30B8\u30F3\u30D9\u30A8\u30B6\u30E1",range:"\u4E16\u754C\u306E\u6696\u304B\u3044\u6D77",diet:"\u30D7\u30E9\u30F3\u30AF\u30C8\u30F3\u3084\u5C0F\u9B5A",fact:"\u4F53\u306B\u4E26\u3093\u3060\u767D\u3044\u6591\u70B9\u306E\u6A21\u69D8\u306F\u30011\u5339\u305A\u3064\u7570\u306A\u308A\u307E\u3059\u3002\u7814\u7A76\u8005\u306F\u3048\u3089\u306E\u5F8C\u308D\u306E\u6A21\u69D8\u3092\u898B\u6BD4\u3079\u3066\u3001\u500B\u4F53\u3092\u898B\u5206\u3051\u307E\u3059\u3002"},{name:"\u30C4\u30DE\u30B0\u30ED",range:"\u30A4\u30F3\u30C9\u592A\u5E73\u6D0B\u306E\u30B5\u30F3\u30B4\u7901",diet:"\u9B5A\u3084\u7532\u6BBB\u985E",fact:"\u9AD8\u3044\u80CC\u3073\u308C\u306E\u5148\u306B\u3042\u308B\u9ED2\u3044\u6A21\u69D8\u304C\u76EE\u5370\u3067\u3059\u3002\u751F\u307E\u308C\u3066\u6570\u304B\u6708\u306E\u9593\u306F\u3001\u5CB8\u306B\u8FD1\u3044\u3054\u304F\u6D45\u3044\u6D77\u3067\u904E\u3054\u3059\u3053\u3068\u304C\u3088\u304F\u3042\u308A\u307E\u3059\u3002"},{name:"\u30CA\u30F3\u30E8\u30A6\u30DE\u30F3\u30BF",range:"\u30A4\u30F3\u30C9\u592A\u5E73\u6D0B\u306E\u71B1\u5E2F\u57DF",diet:"\u52D5\u7269\u30D7\u30E9\u30F3\u30AF\u30C8\u30F3",fact:"\u98DF\u4E8B\u306E\u3068\u304D\u306F\u53E3\u306E\u4E21\u5074\u306B\u3042\u308B\u982D\u3073\u308C\u3092\u5E83\u3052\u307E\u3059\u3002\u3053\u306E\u3072\u308C\u3067\u3001\u6D77\u6C34\u3068\u4E00\u7DD2\u306B\u6F02\u3046\u5C0F\u3055\u306A\u52D5\u7269\u3092\u53E3\u306E\u4E2D\u306B\u5C0E\u304D\u307E\u3059\u3002"},{name:"\u30AD\u30A4\u30ED\u30CF\u30AE",range:"\u592A\u5E73\u6D0B\u306E\u30B5\u30F3\u30B4\u7901",diet:"\u85FB\u985E",fact:"\u7D30\u304F\u7A81\u304D\u51FA\u3057\u305F\u53E3\u3067\u3001\u30B5\u30F3\u30B4\u306E\u3059\u304D\u9593\u306B\u751F\u3048\u305F\u85FB\u3092\u98DF\u3079\u307E\u3059\u3002\u591C\u306B\u306A\u308B\u3068\u9BAE\u3084\u304B\u306A\u9EC4\u8272\u304C\u8584\u304F\u306A\u308A\u307E\u3059\u3002"},{name:"\u30C4\u30CE\u30C0\u30B7",range:"\u30A4\u30F3\u30C9\u592A\u5E73\u6D0B\u3068\u6771\u592A\u5E73\u6D0B",diet:"\u6D77\u7DBF\u306A\u3069\u306E\u30B5\u30F3\u30B4\u7901\u306E\u751F\u304D\u7269",fact:"\u80CC\u4E2D\u3067\u3072\u3089\u3072\u3089\u3068\u63FA\u308C\u308B\u767D\u304F\u9577\u3044\u5E2F\u306F\u3001\u80CC\u3073\u308C\u306E\u4E00\u90E8\u3067\u3059\u3002\u7D30\u9577\u3044\u53E3\u3092\u5CA9\u306E\u3059\u304D\u9593\u306B\u5DEE\u3057\u8FBC\u3093\u3067\u990C\u3092\u3064\u3044\u3070\u307F\u307E\u3059\u3002"},{name:"\u30AD\u30F3\u30AE\u30E7\u30CF\u30CA\u30C0\u30A4",range:"\u30A4\u30F3\u30C9\u592A\u5E73\u6D0B\u306E\u30B5\u30F3\u30B4\u7901",diet:"\u52D5\u7269\u30D7\u30E9\u30F3\u30AF\u30C8\u30F3",fact:"\u30AA\u30EC\u30F3\u30B8\u8272\u306E\u9B5A\u305F\u3061\u306F\u3001\u990C\u304C\u6D41\u308C\u3066\u304F\u308B\u30B5\u30F3\u30B4\u7901\u306E\u4E0A\u306B\u96C6\u307E\u308A\u307E\u3059\u3002\u7FA4\u308C\u3092\u7387\u3044\u308B\u30AA\u30B9\u304C\u3044\u306A\u304F\u306A\u308B\u3068\u3001\u4E00\u756A\u5927\u304D\u306A\u30E1\u30B9\u304C\u30AA\u30B9\u306B\u5909\u308F\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002"},{name:"\u30CA\u30F3\u30E8\u30A6\u30CF\u30AE",range:"\u30A4\u30F3\u30C9\u592A\u5E73\u6D0B\u306E\u30B5\u30F3\u30B4\u7901",diet:"\u85FB\u985E\u3084\u30D7\u30E9\u30F3\u30AF\u30C8\u30F3",fact:"\u9BAE\u3084\u304B\u306A\u9EC4\u8272\u306E\u5C3E\u3073\u308C\u3068\u9ED2\u3044\u6A21\u69D8\u304C\u3001\u7FA4\u308C\u306E\u4E2D\u3067\u3082\u3088\u304F\u76EE\u7ACB\u3061\u307E\u3059\u3002\u591C\u306F\u30B5\u30F3\u30B4\u7901\u306E\u72ED\u3044\u3059\u304D\u9593\u306B\u8EAB\u3092\u96A0\u3057\u307E\u3059\u3002"}]};var hd={name:"\uD55C\uAD6D\uC5B4",title:"Pelagia \u2022 \uC218\uC871\uAD00 \uC0B0\uCC45",loading:"\uC218\uC871\uAD00\uC5D0 \uC785\uC7A5\uD558\uB294 \uC911",error:"\uC774 \uC218\uC871\uAD00\uC744 \uBCF4\uB824\uBA74 WebGL 2\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4. \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uD558\uB4DC\uC6E8\uC5B4 \uAC00\uC18D\uC744 \uCF20 \uD6C4 \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C\uACE0\uCE68\uD558\uC138\uC694.",canvas:"\uC218\uC871\uAD00\uC785\uB2C8\uB2E4. WASD \uD0A4\uB098 \uBC29\uD5A5\uD0A4\uB85C \uAC77\uACE0 \uD654\uBA74\uC744 \uB4DC\uB798\uADF8\uD574 \uC8FC\uC704\uB97C \uB458\uB7EC\uBCF4\uC138\uC694. H \uD0A4\uB97C \uB204\uB974\uBA74 \uB3C4\uC6C0\uB9D0\uC774 \uC5F4\uB9BD\uB2C8\uB2E4.",controls:"\uC218\uC871\uAD00 \uC870\uC791",language:"\uC5B8\uC5B4",zone:"\uAD6C\uC5ED",zones:["\uC0B0\uD638\uCD08","\uAC00\uC624\uB9AC \uC11D\uD638","\uB2E4\uC2DC\uB9C8 \uC232","\uC624\uC158 \uB77C\uC6B4\uC9C0"],previous:"\uC774\uC804 \uAD6C\uC5ED",next:"\uB2E4\uC74C \uAD6C\uC5ED",lounge:"\uB77C\uC6B4\uC9C0",tunnel:"\uD130\uB110",enter:"\uC624\uC158 \uB77C\uC6B4\uC9C0\uB85C \uC774\uB3D9",leave:"\uD130\uB110\uB85C \uB3CC\uC544\uAC00\uAE30",sit:"\uC549\uAE30",stand:"\uC77C\uC5B4\uC11C\uAE30",sound:"\uC18C\uB9AC \uCF1C\uAE30",mute:"\uC18C\uB9AC \uB044\uAE30",full:"\uC804\uCCB4 \uD654\uBA74",exit:"\uC804\uCCB4 \uD654\uBA74 \uC885\uB8CC",help:"\uC774\uC6A9 \uBC29\uBC95",guide:"\uBB3C\uACE0\uAE30 \uB3C4\uAC10",all:"\uBAA8\uB4E0 \uBB3C\uACE0\uAE30",close:"\uB2EB\uAE30",face:"\uC815\uBA74 \uBCF4\uAE30",move:"\uC774\uB3D9",drag:"\uB4DC\uB798\uADF8\uB85C \uB458\uB7EC\uBCF4\uAE30",range:"\uBD84\uD3EC",diet:"\uBA39\uC774",back:"\uC218\uC871\uAD00\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30",entrance:"\uC785\uAD6C\uB85C \uB3CC\uC544\uAC00\uAE30",download:"\uC624\uD504\uB77C\uC778 \uBC84\uC804 \uC800\uC7A5",instructions:{intro:"\uD130\uB110\uC744 \uD55C \uBC14\uD034 \uB3CC\uBA74 \uC138 \uAD6C\uC5ED\uC744 \uC9C0\uB098\uAC8C \uB429\uB2C8\uB2E4. \uC18C\uD30C \uC544\uC774\uCF58\uC744 \uB204\uB974\uBA74 \uC624\uC158 \uB77C\uC6B4\uC9C0\uB85C \uC774\uB3D9\uD569\uB2C8\uB2E4. \uAD6C\uC5ED \uC774\uB984 \uC606\uC758 \uD654\uC0B4\uD45C\uB85C \uB124 \uAD6C\uC5ED\uC744 \uBAA8\uB450 \uB458\uB7EC\uBCFC \uC218 \uC788\uC5B4\uC694.",walk:"\uAC77\uAE30",arrows:"\uB610\uB294 \uBC29\uD5A5\uD0A4",look:"\uB458\uB7EC\uBCF4\uAE30",pan:"\uD654\uBA74 \uB4DC\uB798\uADF8",turn:"\uC88C\uC6B0\uB85C \uB3CC\uAE30",faster:"\uBE68\uB9AC \uAC77\uAE30",hold:"{key} \uAE38\uAC8C \uB204\uB974\uAE30",pause:"\uBB3C\uACE0\uAE30 \uC6C0\uC9C1\uC784 \uC815\uC9C0 \uBC0F \uC7AC\uAC1C",space:"\uC2A4\uD398\uC774\uC2A4\uBC14",passage:"\uC624\uC158 \uB77C\uC6B4\uC9C0\uC5D0\uC11C \uC218\uC870\uB97C \uBC14\uB77C\uBCF8 \uCC44 \uC67C\uCABD\uC73C\uB85C \uB3CC\uC544 \uC790\uB3D9\uBB38\uC5D0 \uB2E4\uAC00\uAC00\uC138\uC694. \uC720\uB9AC \uD1B5\uB85C\uB97C \uB530\uB77C 20\uAC1C \uACC4\uB2E8\uC744 \uC62C\uB77C\uAC00\uBA74 \uC0B0\uD638\uCD08\uC5D0 \uB3C4\uCC29\uD569\uB2C8\uB2E4. \uB3CC\uC544\uC62C \uB54C\uB294 \uAD6C\uC5ED 01 \uCD9C\uBC1C\uC810\uC5D0\uC11C \uC67C\uCABD \uB4A4\uC5D0 \uC788\uB294 \uC624\uC158 \uB77C\uC6B4\uC9C0 \uD45C\uC9C0\uD310\uC744 \uCC3E\uC73C\uC138\uC694.",touchWalk:"\uD654\uBA74 \uC67C\uCABD \uC544\uB798\uC5D0\uC11C \uAC00\uACE0 \uC2F6\uC740 \uBC29\uD5A5\uC73C\uB85C \uC190\uAC00\uB77D\uC744 \uB04C\uC5B4 \uADF8 \uC790\uB9AC\uC5D0 \uB300\uACE0 \uC788\uC73C\uC138\uC694. \uBA40\uB9AC \uB04C\uC218\uB85D \uB354 \uBE68\uB9AC \uAC78\uC744 \uC218 \uC788\uC5B4\uC694.",touchLook:"\uB2E4\uB978 \uACF3\uC5D0\uC11C \uD654\uBA74\uC744 \uC4F8\uC5B4 \uB118\uACA8 \uC8FC\uC704\uB97C \uB458\uB7EC\uBCF4\uC138\uC694. \uC870\uC900\uC810 \uBC84\uD2BC\uC744 \uB204\uB974\uBA74 \uB2E4\uC2DC \uC815\uBA74\uC744 \uBD05\uB2C8\uB2E4.",lounge:"\uC785\uC7A5\uD558\uBA74 \uC815\uBA74\uC5D0 \uC218\uC870\uAC00 \uC788\uACE0 \uB4A4\uC5D0\uB294 \uC18C\uD30C\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \u2018\uC549\uAE30\u2019\uB97C \uC120\uD0DD\uD558\uAC70\uB098 F \uD0A4\uB97C \uB204\uB974\uC138\uC694. \uC549\uC740 \uC0C1\uD0DC\uC5D0\uC11C \uB4DC\uB798\uADF8\uD558\uAC70\uB098 \uBC29\uD5A5\uD0A4\uB97C \uB20C\uB7EC \uC704\uB97C \uBCF4\uAC70\uB098 \uC88C\uC6B0\uB85C \uCD1D 120\xB0 \uBC94\uC704\uC5D0\uC11C \uBB3C\uACE0\uAE30\uB97C \uB530\uB77C\uAC08 \uC218 \uC788\uC5B4\uC694. \uBC84\uD2BC\uC774 \uC0AC\uB77C\uC9C0\uBA74 \uD654\uBA74\uC744 \uD0ED\uD558\uAC70\uB098 \uB9C8\uC6B0\uC2A4\uB97C \uC6C0\uC9C1\uC5EC \uB2E4\uC2DC \uD45C\uC2DC\uD558\uC138\uC694. \u2018\uC77C\uC5B4\uC11C\uAE30\u2019\uB97C \uC120\uD0DD\uD558\uAC70\uB098 F \uD0A4\uB97C \uB2E4\uC2DC \uB204\uB974\uBA74 \uAC78\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",fish:"\uBB3C\uACE0\uAE30\uB97C \uC120\uD0DD\uD574 \uC790\uC138\uD788 \uC54C\uC544\uBCF4\uAC70\uB098 \uB3C4\uAC10\uC5D0\uC11C \uC77C\uACF1 \uC885\uC744 \uBAA8\uB450 \uB9CC\uB098 \uBCF4\uC138\uC694."},fish:[{name:"\uACE0\uB798\uC0C1\uC5B4",range:"\uC804 \uC138\uACC4\uC758 \uB530\uB73B\uD55C \uBC14\uB2E4",diet:"\uD50C\uB791\uD06C\uD1A4\uACFC \uC791\uC740 \uBB3C\uACE0\uAE30",fact:"\uACE0\uB798\uC0C1\uC5B4\uC758 \uBAB8\uC5D0 \uC788\uB294 \uD558\uC580 \uC810\uC740 \uAC1C\uCCB4\uB9C8\uB2E4 \uBC30\uC5F4\uC774 \uB2EC\uB77C\uC694. \uC5F0\uAD6C\uC790\uB4E4\uC740 \uC544\uAC00\uBBF8 \uB4A4\uCABD\uC758 \uBB34\uB2AC\uB97C \uBE44\uAD50\uD574 \uAC1C\uCCB4\uB97C \uAD6C\uBCC4\uD569\uB2C8\uB2E4."},{name:"\uD751\uAE30\uD749\uC0C1\uC5B4",range:"\uC778\uB3C4\uC591\uACFC \uD0DC\uD3C9\uC591\uC758 \uC0B0\uD638\uCD08",diet:"\uBB3C\uACE0\uAE30\uC640 \uAC11\uAC01\uB958",fact:"\uB192\uAC8C \uC19F\uC740 \uB4F1\uC9C0\uB290\uB7EC\uBBF8\uC758 \uAC80\uC740 \uB05D\uBD80\uBD84\uC744 \uCC3E\uC544\uBCF4\uC138\uC694. \uC5B4\uB9B0 \uC0C1\uC5B4\uB294 \uD0DC\uC5B4\uB09C \uB4A4 \uBA87 \uB2EC \uB3D9\uC548 \uD574\uC548\uAC00\uC758 \uC544\uC8FC \uC595\uC740 \uBB3C\uC5D0\uC11C \uC9C0\uB0B4\uACE4 \uD569\uB2C8\uB2E4."},{name:"\uC0B0\uD638\uCD08\uC950\uAC00\uC624\uB9AC",range:"\uC778\uB3C4\uC591\uACFC \uD0DC\uD3C9\uC591\uC758 \uC5F4\uB300 \uD574\uC5ED",diet:"\uB3D9\uBB3C\uC131 \uD50C\uB791\uD06C\uD1A4",fact:"\uBA39\uC774\uB97C \uBA39\uC744 \uB54C \uC785 \uC591\uC606\uC758 \uBA38\uB9AC\uC9C0\uB290\uB7EC\uBBF8\uB97C \uD3BC\uCE69\uB2C8\uB2E4. \uC774 \uC9C0\uB290\uB7EC\uBBF8\uB85C \uBC14\uB2F7\uBB3C\uACFC \uADF8 \uC548\uC5D0 \uB5A0\uB2E4\uB2C8\uB294 \uC791\uC740 \uB3D9\uBB3C\uC744 \uC785 \uC548\uC73C\uB85C \uBAA8\uC74D\uB2C8\uB2E4."},{name:"\uC610\uB85C\uD0F1",range:"\uD0DC\uD3C9\uC591\uC758 \uC0B0\uD638\uCD08",diet:"\uC870\uB958",fact:"\uAC00\uB298\uACE0 \uAE34 \uC8FC\uB465\uC774\uB85C \uC0B0\uD638 \uD2C8\uC0C8\uC5D0 \uC790\uB780 \uC870\uB958\uB97C \uB72F\uC5B4 \uBA39\uC2B5\uB2C8\uB2E4. \uBC24\uC774 \uB418\uBA74 \uC120\uBA85\uD55C \uB178\uB780\uC0C9\uC774 \uC605\uC5B4\uC838\uC694."},{name:"\uAE43\uB300\uB3D4",range:"\uC778\uB3C4\uC591\uACFC \uD0DC\uD3C9\uC591 \uB3D9\uC11C\uBD80",diet:"\uD574\uBA74\uB3D9\uBB3C\uACFC \uC0B0\uD638\uCD08\uC5D0 \uC0AC\uB294 \uC0DD\uBB3C",fact:"\uB4F1 \uC704\uB85C \uAE38\uAC8C \uB098\uD480\uAC70\uB9AC\uB294 \uD770 \uB760\uB294 \uB4F1\uC9C0\uB290\uB7EC\uBBF8\uC758 \uC77C\uBD80\uC785\uB2C8\uB2E4. \uAC00\uB290\uB2E4\uB780 \uC8FC\uB465\uC774\uB97C \uBC14\uC704\uD2C8\uC5D0 \uB123\uC5B4 \uBA39\uC774\uB97C \uCABC\uC544 \uBA39\uC2B5\uB2C8\uB2E4."},{name:"\uAE08\uAC15\uBC14\uB9AC",range:"\uC778\uB3C4\uC591\uACFC \uD0DC\uD3C9\uC591\uC758 \uC0B0\uD638\uCD08",diet:"\uB3D9\uBB3C\uC131 \uD50C\uB791\uD06C\uD1A4",fact:"\uC8FC\uD669\uC0C9 \uBB3C\uACE0\uAE30\uB4E4\uC774 \uBB3C\uC0B4\uC5D0 \uC2E4\uB824 \uC624\uB294 \uBA39\uC774\uB97C \uCC3E\uC544 \uC0B0\uD638\uCD08 \uC704\uC5D0 \uBAA8\uC785\uB2C8\uB2E4. \uBB34\uB9AC\uB97C \uC774\uB044\uB294 \uC218\uCEF7\uC774 \uC0AC\uB77C\uC9C0\uBA74 \uAC00\uC7A5 \uD070 \uC554\uCEF7\uC774 \uC218\uCEF7\uC73C\uB85C \uBC14\uB014 \uC218 \uC788\uC2B5\uB2C8\uB2E4."},{name:"\uBE14\uB8E8\uD0F1",range:"\uC778\uB3C4\uC591\uACFC \uD0DC\uD3C9\uC591\uC758 \uC0B0\uD638\uCD08",diet:"\uC870\uB958\uC640 \uD50C\uB791\uD06C\uD1A4",fact:"\uC120\uBA85\uD55C \uB178\uB780 \uAF2C\uB9AC\uC640 \uC9D9\uC740 \uBB34\uB2AC \uB355\uBD84\uC5D0 \uBB34\uB9AC \uC18D\uC5D0\uC11C\uB3C4 \uC27D\uAC8C \uC54C\uC544\uBCFC \uC218 \uC788\uC5B4\uC694. \uBC24\uC5D0\uB294 \uC0B0\uD638\uCD08\uC758 \uC881\uC740 \uD2C8\uC5D0 \uBAB8\uC744 \uC228\uAE41\uB2C8\uB2E4."}]};var ud={name:"Espa\xF1ol",title:"Pelagia \u2022 Paseo por el acuario",loading:"Entrando al acuario",error:"El acuario necesita WebGL 2. Activa la aceleraci\xF3n por hardware en tu navegador y vuelve a cargar la p\xE1gina.",canvas:"Acuario. Camina con WASD o las flechas. Arrastra para mirar a tu alrededor. Pulsa H para ver la ayuda.",controls:"Controles del acuario",language:"Idioma",zone:"Zona",zones:["Arrecife de coral","Laguna de rayas","Bosque de algas","Sal\xF3n oce\xE1nico"],previous:"Zona anterior",next:"Zona siguiente",lounge:"Sal\xF3n",tunnel:"T\xFAnel",enter:"Ir al sal\xF3n oce\xE1nico",leave:"Volver al t\xFAnel",sit:"Sentarse",stand:"Levantarse",sound:"Activar sonido",mute:"Silenciar",full:"Pantalla completa",exit:"Salir de pantalla completa",help:"C\xF3mo explorar",guide:"Gu\xEDa de peces",all:"Todas las especies",close:"Cerrar",face:"Mirar al frente",move:"Moverse",drag:"Arrastra para mirar",range:"Distribuci\xF3n",diet:"Alimentaci\xF3n",back:"Volver al acuario",entrance:"Volver a la entrada",download:"Guardar una copia sin conexi\xF3n",instructions:{intro:"El t\xFAnel recorre tres zonas en un circuito cerrado. Selecciona el sof\xE1 para ir al sal\xF3n oce\xE1nico o usa las flechas junto al nombre de la zona para visitar cualquiera de las cuatro zonas.",walk:"Caminar",arrows:"o las flechas",look:"Mirar alrededor",pan:"Arrastra la vista",turn:"Girar a izquierda o derecha",faster:"Caminar m\xE1s r\xE1pido",hold:"Mant\xE9n pulsada {key}",pause:"Pausar o reanudar el movimiento de los peces",space:"Espacio",passage:"De frente al acuario del sal\xF3n oce\xE1nico, gira a la izquierda y ac\xE9rcate a la puerta autom\xE1tica. Sigue el pasillo de cristal y sube los 20 escalones hasta el arrecife de coral. Para volver desde el inicio de la zona 01, mira hacia atr\xE1s a la izquierda y busca el cartel del sal\xF3n oce\xE1nico.",touchWalk:"Desliza el pulgar desde la esquina inferior izquierda y mantenlo en la direcci\xF3n en la que quieras caminar. Cuanto m\xE1s lo deslices, m\xE1s r\xE1pido ir\xE1s.",touchLook:"Desliza el dedo por el resto de la pantalla. Toca la mira para volver a mirar al frente.",lounge:"Al entrar, la pecera est\xE1 delante de ti y el sof\xE1 queda a tu espalda. Elige \xABSentarse\xBB o pulsa F. Desde el sof\xE1, arrastra la vista o usa las flechas para mirar hacia arriba y seguir a los peces en un arco de 120\xB0. Los controles se ocultan al cabo de unos segundos. Toca la pantalla o mueve el puntero para verlos otra vez. Elige \xABLevantarse\xBB o vuelve a pulsar F para caminar.",fish:"Selecciona un pez para conocerlo mejor o abre la gu\xEDa para descubrir las siete especies."},fish:[{name:"Tibur\xF3n ballena",range:"Aguas c\xE1lidas de todo el mundo",diet:"Plancton y peces peque\xF1os",fact:"Las manchas claras forman un dibujo \xFAnico en cada tibur\xF3n ballena. Los investigadores comparan las marcas detr\xE1s de las branquias para reconocer a cada individuo."},{name:"Tibur\xF3n de arrecife de puntas negras",range:"Arrecifes del Indopac\xEDfico",diet:"Peces y crust\xE1ceos",fact:"F\xEDjate en la punta negra de su alta aleta dorsal. Las cr\xEDas suelen pasar sus primeros meses en aguas muy poco profundas cerca de la costa."},{name:"Mantarraya de arrecife",range:"Indopac\xEDfico tropical",diet:"Zooplancton",fact:"Al alimentarse, despliega las dos aletas que tiene a los lados de la boca. Con ellas dirige el agua y los diminutos animales que flotan en ella hacia la boca."},{name:"Pez cirujano amarillo",range:"Arrecifes de coral del Pac\xEDfico",diet:"Algas",fact:"Su hocico estrecho le permite comer las algas que crecen en las grietas entre los corales. Por la noche, su amarillo intenso se aten\xFAa."},{name:"\xCDdolo moro",range:"Indopac\xEDfico y Pac\xEDfico oriental",diet:"Esponjas y otros organismos del arrecife",fact:"La larga cinta blanca que ondea sobre su lomo forma parte de la aleta dorsal. Introduce el hocico fino en las grietas del arrecife para recoger alimento."},{name:"Antias cola de lira",range:"Arrecifes del Indopac\xEDfico",diet:"Zooplancton",fact:"Estos peces anaranjados se re\xFAnen sobre el arrecife, donde la corriente les trae alimento. Cuando desaparece el macho dominante, la hembra m\xE1s grande del grupo puede convertirse en macho."},{name:"Pez cirujano azul",range:"Arrecifes de coral del Indopac\xEDfico",diet:"Algas y plancton",fact:"Su cola de color amarillo vivo y sus marcas oscuras ayudan a distinguirlo en el banco de peces. Por la noche se refugia en grietas estrechas del arrecife."}]};var dd={name:"Fran\xE7ais",title:"Pelagia \u2022 Balade \xE0 l\u2019aquarium",loading:"Entr\xE9e dans l\u2019aquarium",error:"L\u2019aquarium n\xE9cessite WebGL 2. Activez l\u2019acc\xE9l\xE9ration mat\xE9rielle de votre navigateur, puis rechargez la page.",canvas:"Aquarium. Utilisez WASD ou les fl\xE8ches pour marcher. Faites glisser la vue pour regarder autour de vous. Appuyez sur H pour afficher l\u2019aide.",controls:"Commandes de l\u2019aquarium",language:"Langue",zone:"Zone",zones:["R\xE9cif corallien","Lagon des raies","For\xEAt de laminaires","Salon oc\xE9anique"],previous:"Zone pr\xE9c\xE9dente",next:"Zone suivante",lounge:"Salon",tunnel:"Tunnel",enter:"Acc\xE9der au salon oc\xE9anique",leave:"Retourner au tunnel",sit:"S\u2019asseoir",stand:"Se lever",sound:"Activer le son",mute:"Couper le son",full:"Plein \xE9cran",exit:"Quitter le plein \xE9cran",help:"Comment explorer",guide:"Guide des poissons",all:"Toutes les esp\xE8ces",close:"Fermer",face:"Regarder devant soi",move:"Se d\xE9placer",drag:"Glisser pour regarder",range:"R\xE9partition",diet:"Alimentation",back:"Retour \xE0 l\u2019aquarium",entrance:"Retour \xE0 l\u2019entr\xE9e",download:"Enregistrer une copie hors ligne",instructions:{intro:"Le tunnel forme une boucle qui traverse trois zones. S\xE9lectionnez le canap\xE9 pour rejoindre le salon oc\xE9anique ou utilisez les fl\xE8ches \xE0 c\xF4t\xE9 du nom de la zone pour parcourir les quatre espaces.",walk:"Marcher",arrows:"ou fl\xE8ches",look:"Regarder autour de soi",pan:"Faire glisser la vue",turn:"Tourner \xE0 gauche ou \xE0 droite",faster:"Marcher plus vite",hold:"Maintenir {key}",pause:"Suspendre ou reprendre le mouvement des poissons",space:"Espace",passage:"Face au bassin du salon oc\xE9anique, tournez \xE0 gauche et approchez de la porte automatique. Suivez la galerie vitr\xE9e et montez les 20 marches pour rejoindre le r\xE9cif corallien. Pour revenir, cherchez le panneau \xAB Salon oc\xE9anique \xBB derri\xE8re vous \xE0 gauche au d\xE9part de la zone 01.",touchWalk:"Faites glisser le pouce depuis le coin inf\xE9rieur gauche et maintenez-le dans la direction souhait\xE9e. Plus vous l\u2019\xE9loignez du point de d\xE9part, plus vous avancez vite.",touchLook:"Faites glisser le doigt ailleurs sur l\u2019\xE9cran. Touchez la cible pour regarder \xE0 nouveau devant vous.",lounge:"En entrant, vous faites face au bassin, le canap\xE9 derri\xE8re vous. S\xE9lectionnez \xAB S\u2019asseoir \xBB ou appuyez sur F. Depuis le canap\xE9, faites glisser la vue ou utilisez les fl\xE8ches pour lever les yeux et suivre les poissons sur un angle de 120\xB0. Les commandes s\u2019effacent au bout de quelques secondes. Touchez l\u2019\xE9cran ou bougez le pointeur pour les faire r\xE9appara\xEEtre. S\xE9lectionnez \xAB Se lever \xBB ou appuyez de nouveau sur F pour marcher.",fish:"S\xE9lectionnez un poisson pour en savoir plus ou ouvrez le guide pour d\xE9couvrir les sept esp\xE8ces."},fish:[{name:"Requin-baleine",range:"Mers chaudes du monde entier",diet:"Plancton et petits poissons",fact:"Les taches claires dessinent un motif unique sur chaque requin-baleine. Les scientifiques comparent les marques derri\xE8re les branchies pour reconna\xEEtre chaque individu."},{name:"Requin \xE0 pointes noires",range:"R\xE9cifs de l\u2019Indo-Pacifique",diet:"Poissons et crustac\xE9s",fact:"Rep\xE9rez la pointe noire de sa grande nageoire dorsale. Les jeunes passent souvent leurs premiers mois dans des eaux tr\xE8s peu profondes, pr\xE8s du rivage."},{name:"Raie manta de r\xE9cif",range:"Indo-Pacifique tropical",diet:"Zooplancton",fact:"Pour se nourrir, la raie d\xE9ploie les deux nageoires situ\xE9es de chaque c\xF4t\xE9 de sa bouche. Elles y dirigent l\u2019eau et les minuscules animaux qui y flottent."},{name:"Chirurgien jaune",range:"R\xE9cifs coralliens du Pacifique",diet:"Algues",fact:"Son museau \xE9troit lui permet de brouter les algues qui poussent dans les interstices des coraux. La nuit, son jaune vif p\xE2lit."},{name:"Zancle cornu",range:"Indo-Pacifique et Pacifique oriental",diet:"\xC9ponges et autres organismes du r\xE9cif",fact:"Le long ruban blanc qui flotte au-dessus de son dos fait partie de sa nageoire dorsale. Son museau fin se glisse dans les fissures du r\xE9cif pour y pr\xE9lever de la nourriture."},{name:"Barbier \xE0 queue de lyre",range:"R\xE9cifs de l\u2019Indo-Pacifique",diet:"Zooplancton",fact:"Ces poissons orange se rassemblent au-dessus du r\xE9cif, l\xE0 o\xF9 le courant leur apporte de la nourriture. Si le m\xE2le dominant dispara\xEEt, la plus grande femelle du groupe peut devenir m\xE2le."},{name:"Chirurgien bleu",range:"R\xE9cifs coralliens de l\u2019Indo-Pacifique",diet:"Algues et plancton",fact:"Sa queue jaune vif et ses marques sombres permettent de le rep\xE9rer dans un banc. La nuit, il s\u2019abrite dans les fentes \xE9troites du r\xE9cif."}]};var Di=new Map([["en",Gc],["zh-Hant",od],["zh-Hans",ld],["ja",cd],["ko",hd],["es",ud],["fr",dd]]),fd=["Rhincodon typus","Carcharhinus melanopterus","Mobula alfredi","Zebrasoma flavescens","Zanclus cornutus","Pseudanthias squamipinnis","Paracanthurus hepatus"],pd="pelagia.language";function $x(i){for(let e of i){let t=e.toLowerCase().split("-");if(t[0]==="zh")return t.includes("hant")||!t.includes("hans")&&t.some(s=>["tw","hk","mo"].includes(s))?"zh-Hant":"zh-Hans";if(Di.has(t[0]))return t[0]}return"en"}function Jx(){try{let i=localStorage.getItem(pd);if(Di.has(i))return i}catch{}return $x(navigator.languages?.length?navigator.languages:[navigator.language||"en"])}var Me=Gc;function Zr(i){let e=i??Jx();if(Di.has(e)&&(Me=Di.get(e),document.documentElement.lang=e,document.title=Me.title,document.querySelector("#loading small").textContent=Me.loading,i))try{localStorage.setItem(pd,e)}catch{}}var fi=141,Qs=ln(fi),hs=.335,$r=.16,Jr=20,$n=2.1,er=$n+Jr*hs,Kt=Jr*$r,us=er+3.5+2.7,Xc=us-2.31,pi=1.55,qc=1.12,Tn=Li.z,di=Lt(fi,-us,-Kt),cs=Y(Math.cos(Qs),0,Math.sin(Qs)),Wc=Y(-cs.z,0,cs.x),mi=i=>(i.x-di.x)*cs.x+(i.z-di.z)*cs.z,gi=i=>(i.x-di.x)*Wc.x+(i.z-di.z)*Wc.z;function ll(i,e=0,t=0){let n=di.clone().addScaledVector(cs,i).addScaledVector(Wc,e);return n.y+=t,n}function md(i){let e=fi;for(let t=0;t<3;t++){let n=i.clone().sub(Lt(e)),s=ln(e),r=n.x*Math.cos(s)+n.z*Math.sin(s);if(t===2)return{s:e,x:r};e+=(n.x*Math.sin(s)-n.z*Math.cos(s))/(1-r*al(e))}}var tr=i=>-et.halfWidth-i.x;function Kr(i){let e=He((i-$n)/hs,0,Jr),t=e-Math.floor(e);return $r*(e-.035*Math.sin(t*2*Math.PI))}var cn=1.32;function gd(i,e,t){return i<-.43?!0:Math.abs(e)>qc?!1:Math.abs(i-.1)>.32||Math.abs(e)+.19<t*(cn+.04)}function xd(i,e,t,n){let s=Math.abs(i-.1)<(t>0?3.65:3.15)&&Math.abs(e)<(t>0?2.75:2.15);return He(t+n*(s?2.25:-1.45))}var Yc=`
 vec2 delta=pos.xz-vec2(${di.x},${di.z});
 vec2 direction=vec2(${cs.x},${cs.z});
 if(abs(dot(delta,vec2(-direction.y,direction.x)))<${pi} &&
    abs(dot(delta,direction)-${us-2.7})<.85 && pos.y<2.68) discard;
`;var bd=ls.replace("pos=position;","pos=(modelMatrix*vec4(position,1.)).xyz;").replace("nrm=normal;","nrm=mat3(modelMatrix)*normal;"),Zc=Pt(ht,bd,Jt+`
uniform sampler2D tiles;
void main(){
 vec3 view=normalize(cameraPosition-pos);
 vec3 n=faceforward(normalize(nrm),-view,normalize(nrm));
 float glitter=pow(sat(reflect(-view,n).y),12.);
 float rim=pow(1.-abs(dot(n,view)),3.);
 float light=caustic(pos);
 float grain=texture2D(tiles,(pos.xz+pos.y)*.57).r;
 vec3 c=tint*(.54+.32*n.y+.48*light+.28*grain);
 c+=vec3(.13,.36,.47)*(glitter+rim*.45);
 if(id>1.5)c=tint;
 else if(id>.5)c=tint*(.62+.6*grain+.25*n.y+light*.62)+vec3(.02,.048,.075)*rim;
 gl_FragColor=vec4(c,1.);
}`),Kx=Pt(ht,bd,Jt+`
void main(){
 vec3 v=normalize(pos-cameraPosition);
 float f=1.-abs(dot(normalize(nrm),v));
 float band=abs(reflect(v,normalize(nrm)).y-.38);
 gl_FragColor=vec4(.43,.87,.99,.042+.17*pow(f,4.)+.088*exp(-band*46.));
}`,{transparent:!0,depthWrite:!1}),Ui=6329256,ds=1123897,fs=8841452,_d=16240016;function $c(i,e,t,n,s,r,a=0){i.grid(1,1,(o,c)=>i.point(c?o?s:n:o?t:e,r,o,c,a))}function Tt(i,e,t,n,s,r,a,o,c=0){let l=Array.from({length:8},(h,u)=>Y(e+(u&1?s:-s)/2,t+(u&2?r:-r)/2,n+(u&4?a:-a)/2));for(let[h,u,d,p]of[[0,1,2,3],[4,5,6,7],[0,4,1,5],[2,6,3,7],[0,4,2,6],[1,5,3,7]])$c(i,l[h],l[u],l[d],l[p],o,c)}function jx(i){let e=new at,t=new at,n=us-2.7,s=us-2.25,r=(o,c,l)=>{Tt(e,(o+c)/2,l-.125,0,c-o,.25,2*pi,2113108,1);for(let h=o+.86;h<c;h+=.86)Tt(e,h,l+.001,0,.012,.004,2*pi,ds)};r(.64,$n,0),r(er,s,Kt+.005);for(let o=0;o<Jr;o++){let c=$n+o*hs,l=(o+1)*$r;Tt(e,c+hs/2,l-.165,0,hs,.33,2*pi,2442845,1),Tt(e,c+.018,l-.009,0,.05,.023,2*pi,Ui),Tt(e,c-.004,l-.035,0,.008,.014,2*pi-.13,o%5===0?_d:8569804,2),Tt(e,c+.043,l+.002,0,.013,.004,2*pi-.13,9617355)}let a=[[.64,0],[$n,0],[er,Kt],[n,Kt]];for(let o of[-1,1]){let c=o*pi;for(let l=1;l<a.length;l++){let[h,u]=a[l-1],[d,p]=a[l],g=(x,m=c)=>[Y(h,u+x,m),Y(d,p+x,m)];$c(t,...g(0),...g(3.07),16777215),o===1&&$c(t,...g(3.07,-c),...g(3.07,c),16777215);for(let[x,m,f,w]of[[.102,.093,ds,.06],[.19,.019,_d,.11],[1.04,.042,12047318,.15],[.56,.013,Ui,.15],[3.06,.064,Ui,0]])e.tube(g(x,c-o*w),m,f,10,x===.19?2:0)}for(let[l,h]of[[.68,0],[$n,0],...[1,2,3,4].map(u=>[$n+u*hs*5,$r*u*5]),[n-.08,Kt]]){let u=[Y(l,h,c),Y(l,h+2.78,c),Y(l,h+2.96,c*.966),Y(l,h+3.06,c*.84),Y(l,h+3.06,0)];e.tube(u,.061,Ui,10),e.tube(u.map(d=>Y(d.x+.044,d.y-.023,d.z*.982)),.013,fs,6,2),e.tube([Y(l,h+.13,c-o*.06),Y(l,h+1.04,c-o*.15)],.031,Ui,9)}Tt(e,n,Kt+1.42,c,.93,2.84,.15,ds),Tt(e,n+.47,Kt+1.4,c,.034,2.8,.052,fs,2)}Tt(e,n,Kt+2.92,0,1.05,.52,3.28,ds),Tt(e,n+.53,Kt+2.68,0,.03,.02,3.05,fs,2),e.mesh(Zc,i).name="Twenty steps",t.mesh(Kx,i).renderOrder=4}function vd(i,e,t,n,s){let r=document.createElement("canvas");if(!r.getContext?.("2d"))return()=>{};r.width=1024,r.height=160;let a=r.getContext("2d"),o=new Cr(r);o.colorSpace=tn;let c=new pt(new Ai(2.59,.405),new $i({map:o}));c.position.set(e,t,0),c.rotation.y=n*Math.PI/2,i.add(c);let l;return()=>{l!==Me&&(l=Me,a.fillStyle="#0b2130",a.fillRect(0,0,1024,160),a.fillStyle="#8aeade",a.font="bold 82px system-ui",a.textBaseline="middle",a.fillText("0"+(s+1),44,80),a.fillRect(186,35,3,90),a.fillStyle="#f3faff",a.font="600 64px system-ui",a.fillText(Me.zones[s],226,80,760),o.needsUpdate=!0)}}function yd(i,e){let t=new at;for(let r of[-1,1])Tt(t,.325,1.44,r*(cn+.18),.65,2.88,.36,ds),Tt(t,-.05,1.45,r*(cn+.085),.12,2.9,.17,Ui),Tt(t,-.118,1.36,r*(cn+.04),.017,2.72,.023,fs,2),Tt(t,.659,1.36,r*(cn+.04),.025,2.72,.027,fs,2);Tt(t,.325,2.93,0,.65,.42,3.35,ds),Tt(t,-.056,2.975,0,.14,.51,2.98,ds),Tt(t,.325,-.064,0,.65,.13,2.7,Ui),t.mesh(Zc,i);let n=[-1,1].map(r=>{let a=new at;Tt(a,.103,1.36,r*cn/2,.074,2.72,cn,1454920,1);for(let c of[.062,.144]){Tt(a,c,1.36,r*.026,.009,2.7,.036,Ui),Tt(a,c,1.36,r*.062,.012,2.7,.009,fs,2);for(let l of[.28,.315,2.405,2.44])Tt(a,c,l,r*.68,.011,.009,1.24,5539989);for(let l of[.27,.4])a.tube([Y(c,1.19,r*l),Y(c,1.34,r*(l+.13)),Y(c,1.49,r*l)],.019,fs,8,2)}let o=a.mesh(Zc,i);return o.name="Automatic sliding door",{leaf:o,sign:r}}),s=e?vd(i,-.13,2.975,-1,0):vd(i,us-2.16,Kt+2.925,1,3);return r=>{s();for(let{leaf:a,sign:o}of n)a.position.z=o*r*(cn+.04)}}function Md(i){let e=new vn;return e.rotation.y=i?Math.PI:-Qs,i?e.position.set(-et.halfWidth,0,Tn):e.position.copy(di),e}function Sd(i,e){let t=Md(!1),n=Md(!0);i.add(t),e.add(n),jx(t);let s=[yd(t,!1),yd(n,!0)],r=new yn(1,1),a=Pt({doorView:{value:r.texture}},`varying vec4 clipPos;
 void main(){clipPos=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=clipPos;}`,`uniform sampler2D doorView;varying vec4 clipPos;
 void main(){gl_FragColor=texture2D(doorView,clipPos.xy/clipPos.w*.5+.5);}`),o=[n,t].map((l,h)=>{let u=new pt(new Ai(cn*2,2.72),a);return u.rotation.y=Math.PI/2,u.position.set(h?0:.64,1.36,0),u.visible=!1,l.add(u),u}),c=new De;return{update(l,h){t.visible=h,s.forEach(u=>u(l))},draw(l,h,u,d,p){l.getDrawingBufferSize(c),r.setSize(c.x,c.y);let g=o[h?0:1];l.setRenderTarget(r),d(u),l.setRenderTarget(null),g.visible=!0,p(),g.visible=!1}}}var Qx=on(72531),e_=Float32Array.from({length:65536},()=>Qx(-1,1));function En(i,e){let t=Math.floor(i),n=Math.floor(e),s=(a,o)=>e_[(a&255)+((o&255)<<8)],r=(a,o,c)=>a+(o-a)*c;return r(r(s(t,n),s(t+1,n),i-t),r(s(t,n+1),s(t+1,n+1),i-t),e-n)}function wd(i){let e=(t,n)=>Math.exp(-(((i-t)/n)**2));return .6*Math.max(3.65,10.6+4.8*e(-13,6)+6.3*e(11,7)-6.7*e(-2.3,6.6)-4.4*e(29,6.3)+2.3*Math.sin(i*.23)+3.4*En(i*.27,3)+1.22*En(i*.76,87)+.44*En(i*2.5,18))}function Td(i,e,t){let n=Math.sign(i),s=Math.max(0,Math.abs(i)-26),r=Math.min(Math.PI/2,s/12),a=Math.min(26,Math.abs(i))+12*Math.sin(r),o=Math.abs(i+1.22)+.26*En(i*.72,e*.49),c=He((o-7.36-.72*He(6-e))/2.85),l=27*(1-c*c*(3-2*c)),h=He((Math.abs(i)-7.5)/3)*He((23-Math.abs(i))/6),u=-14-12*Math.cos(r)+Math.max(0,s-6*Math.PI)-l+6.75*h,d=i+.16*e+.52*En(i*.86,e*.32),p=e+i*.075+.27*Math.sin(i*.67)+.22*En(i*.51,e*.79),g=En(d*.14,p*1.36),x=Math.pow(1-Math.abs(En(d*.43,e*.07)),6),m=Math.tanh(g*5),f=En(d*.26,e*.11),w=En(d*.76,p*.57),b=En(d*2.1,p*2.42),_=He((e-t+.55)/.55),E=.42+1.83*f+.57*w+.53*m-1.12*x+.26*b+.86*En(d*.082,p*.37)-2.4*_*_,C=He(.81+.31*f+.16*w+.15*b-.41*x+.18*m,.17,1.35);return{pt:Y(n*(a-E*Math.sin(r)),e+.115*b,u+E*Math.cos(r)),k:C}}function Ed(i,e,t){let n=new at,s=on(689),r=156;n.grid(720,64,(o,c)=>{let l=(o-.5)*r,h=wd(l),u=(h+1.8)*c-1.8,{pt:d,k:p}=Td(l,u,h);n.point(d,[p,p,p],l,c,-1)});let a=n.mesh(e,i);a.name="Reef escarpment";for(let o=0;o<50;o++){let c=s(-73,73),l=wd(c),h=s(1.5,l-.6),{pt:u}=Td(c,h,l),d=Math.min(Math.PI/2,Math.max(0,Math.abs(c)-26)/12);u.x-=.33*Math.sign(c)*Math.sin(d),u.z+=.33*Math.cos(d),t(o%3===0?7:6,u.x,u.y,u.z,s(1.15,2.45),s(0,6.28))}}var Jc=1.78,cl=new nt().makeRotationFromEuler(new Mn(.082,-Math.PI/2,.135,"XZY")).premultiply(new nt().makeRotationY(Math.PI/18)).scale(Y(Jc,Jc,Jc)).setPosition(-.12,.7,-31.7);function hl(i){return .75+1.37*Math.min(i,3.55)+.83*Math.max(0,i-3.55)}var t_=Zn+`
attribute float kind;
attribute vec3 color;
void main(){
 pos=position;
 nrm=normal;
 tint=color;
 st=uv;
 id=kind;
 if(id>2.5){
    float flutter=sin(1.17*time+position.x*3.4+position.y*.93);
    pos.z+=.085*uv.y*flutter;
    pos.x+=.027*uv.y*uv.y*sin(time*.93+position.z*4.);
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,n_=Jt+`
uniform sampler2D stone;
void main(){
 vec3 d=normalize(pos-cameraPosition);
 vec3 n=normalize(nrm);
 n=faceforward(n,d,n);
 vec3 sun=normalize(vec3(-.37,.83,.42));
 float lit=sat(dot(n,sun));
 float light=caustic(pos);
 vec2 q=pos.xy+pos.z*vec2(.38,.23);
 float stain=texture2D(stone,q*.32).r;
 float fleck=texture2D(stone,q*1.36).g;
 vec3 c=tint;
 if(id<.5){
    // Horizontal grain follows the sweep of each strake of the hull.
    vec2 g=st*vec2(.14,1.04);
    g.y+=.18*noise3(g*.48)+.07*sin(g.x*12.);
    float grain=noise3(g*vec2(1.,2.))+.52*noise3(g*vec2(2.3,6.1));
    c*=.57+.61*grain+.52*stain;
    c*=.42+.58*smoothstep(.0,.13,min(st.y,1.-st.y));
 }else if(id>2.5){
    // Tanned canvas, darkened seams and water stains along the tears.
    float seam=abs(fract(st.x*10.+.5)-.5);
    c*=.56+.35*stain+.44*fleck+.1*cos(st.x*62.8);
    c*=1.+.82*smoothstep(9.,16.,pos.y);
    c*=.75+.25*smoothstep(.01,.065,seam);
    c*=1.-.34*smoothstep(.58,1.,st.y+.18*stain);
    lit=.46+.55*abs(dot(n,sun));
 }else{
    c*=.72+.86*fleck;
 }
 c*=vec3(1.57,.87,.86);
 c*=.59+.7*lit+.44*light+.08*n.y;
 c*=.5+.5*smoothstep(-.4,2.2,pos.y);
 // Preserve a little directional light on distant canvas and timbers.
 vec3 submerged=underwater(c,pos,distance(pos,cameraPosition));
 float recovery=.092*smoothstep(12.,26.,-pos.z);
 gl_FragColor=vec4(mix(submerged,c*vec3(.39,.64,.75),recovery),1.);
}`,Ht=9721399,An=3875610,Kc=3680031,kn=-8.4,zn=6.8,i_=i=>2.72+1.26*(Math.max(0,-i)/-kn)**3+.83*(Math.max(0,i)/zn)**4;function zt(i,e,t){let n=(i-kn)/(zn-kn),s=3.32*(1-.32*(1-n)**6-.983*n**7.3);return Y(i+(1-e)**2*(1.37-3.68*n),-1.55+(i_(i)+1.55)*e,t*s*Math.sqrt(Math.sin(2.05*e)))}function s_(i,e){let n=[[-.22,1.62],[-.78,1.96],[-1.17,2.51],[-.88,2.19],[-1.39,2.64],[-1.18,2.22],[-.74,1.98],[-.16,1.62],[.14,1.06],[.39,1.28]];for(let r of[-1,1]){for(let a=0;a<18;a++){let o=n[a-8],c=o?[[kn,o[0]],[o[1],zn]]:[[kn,zn]];if(r<0&&a>=7&&a<=12){let[l,h]=[[5.45,5.84],[4.97,6.12],[4.56,6.32],[4.88,6.14],[5.14,6.38],[5.66,5.96]][a-7],[u]=c.pop();c.push([u,l],[h,zn])}for(let[l,h]of c){let u=$t(a===13||a===16?An:Ht,e(.79,1.22)),d=e(-.35,.35);i.grid(Math.ceil((h-l)*2.8),1,(p,g)=>{let x=(l===kn?0:1-p)+(h===zn?0:p),m=l+(h-l)*p+x*(g-.5)*d;i.point(zt(m,(a+g)/18,r),u,m+a*2.7,g)})}}for(let[a,o,c]of[[.71,.078,An],[1,.104,An]]){let[l,h]=n[Math.min(9,Math.floor(a*18)-8)];for(let[u,d]of[[kn,l],[h,zn]])i.tube(Array.from({length:23},(p,g)=>zt(u+(d-u)*g/22,a,r)),o,c,7,1)}for(let[a,o,c]of[[-5.38,-2.32,7],[-2.18,-1.37,2],[2.65,5.38,6],[5.88,zn,3]]){let l=[];for(let h=0;h<=c;h++){let u=a+(o-a)*h/c,d=zt(u,1,r),p=d.clone().add(Y(0,.45,0));l.push(p),i.tube([d,p],[.066,.044],Ht,6,1)}i.tube(l,.061,Ht,6,1)}for(let a of[-1.44,2.69,4.55,5.24,6.38]){let o=Array.from({length:12},(c,l)=>zt(a,.29+l*.065,r*(a>4?.91:.966)));i.tube(o,.125,An,7,1)}}for(let[r,a]of[[kn,-.35],[1.59,zn]])i.grid(28,8,(o,c)=>i.point(zt(r+o*(a-r),.97,2*c-1),An,o,c,1));for(let r of[kn,zn])i.grid(8,18,(a,o)=>i.point(zt(r,o,2*a-1),Ht,4*a,0,1)),i.tube([zt(r,1,-1),zt(r,1,1)],.096,An,8,1);i.tube([Y(5.75,2.98),Y(9.23,4.68)],[.17,.065],Ht,10,1);for(let r of[-.34,.2,.55,1.44,1.85]){let a=zt(r,.44,1);i.tube([a,a.clone().add(Y(e(-.44,.41),e(.26,.72),e(-.25,.22)))],[.09,.016],Ht,5,1)}let s=Array.from({length:18},(r,a)=>zt(zn,.31+a*.042,0).add(Y(.054)));i.tube(s,.119,An,9,1)}function r_(i){let e=(t,n,s)=>zt(kn+t*2.85,1,s*.926).add(Y(0,n,0));for(let t of[-1,1]){for(let s=0;s<5;s++)i.grid(14,1,(r,a)=>i.point(e(r,.213*(a+s),t),Ht,2.85*r,a));let n=s=>Array.from({length:16},(r,a)=>e(a/15,s,t*1.04));i.tube(n(1.09),.11,An,8,1),i.tube(n(1.52),.05,Ht,6,1);for(let s=0;s<=10;s++)i.tube([e(s/10,1.1,t*1.04),e(s/10,1.52,t*1.04)],.038,Ht,6,1)}for(let t of[0,1]){i.grid(10,1,(n,s)=>i.point(e(t,1.09*s,2*n-1),An,0,0,1));for(let n of[1.09,1.52])i.tube([e(t,n,-1.04),e(t,n,1.04)],.054,An,6,1)}i.grid(16,8,(t,n)=>i.point(e(t,1.09,2*n-1),Ht,t,n,1))}function a_(i,e){function t(d,p,g=.24,x=.024){i.tube(Array.from({length:11},(m,f)=>{let w=f/10;return d.clone().lerp(p,w).add(Y(0,-4*g*w*(1-w)))}),x,Kc,5,1)}function n(d,p,g,x){let m=f=>Y(d+(f-3)*g,f);i.tube([m(2.47),m(x),m(p)],[.187,.14,.08],Ht,12,1);for(let f=3.62;f<p;f+=1.47){let w=.213-.103*(f-3)/(p-3);i.tube([m(f),m(f+.117)],w,An,10,1)}i.tube([m(x-.43),m(x-.08),m(x),m(x+.36),m(x+.36)],[.22,.55,.59,.65,.5],f=>f===1?2563097:Ht,16,1);for(let f of[x-.05,x+.34])i.tube([m(f-.032),m(f+.034)],f>x?.68:.62,An,16,1);for(let f of[-1,1]){let w=m(x-.24),b=_=>zt(d-1.35+1.8*_,1,f);for(let _=0;_<=4;_++)i.tube([b(_/4),w],.023,Kc,5,1);for(let _=.066;_<.81;_+=.066)i.tube([b(0).lerp(w,_),b(1).lerp(w,_)],.013,Kc,4,1)}return i.oval(m(p),.112,.13,.112,Ht,8,6,1),m}function s(d,p,g,x,m,f,w,b,_,E){let C=d.clone().add(Y(.16,0,0)),T=Y(Math.sin(m),f,-Math.cos(m)),A=Y(Math.cos(m),0,Math.sin(m)),v=U=>C.clone().addScaledVector(T,g*(U-.5));i.tube([v(-.075),C,v(1.075)],[.062,.118,.058],Ht,9,1);for(let U of[-.055,1.055])t(p,v(U),.12);for(let U of[-1,1]){let N=v(.5-.565*U);E?t(N,E(.5-U*.43),.46,.021):d.y<7?(t(N,zt(4.72,1,U),.7,.033),t(N,zt(3.04,.99,U),1.23,.022)):t(N,zt(-2.38,1,U),.88,.029)}let M=68,I=32,z=Array.from({length:M+1},(U,N)=>{let G=N/M,H=Math.max(...b.map(([Z,V,Q])=>Q*(1-Math.abs(G-Z)/V)),0);return .97+.07*Math.cos(G*wt)+e(-.065,.053)-H});for(let U=0;U<=I;U++)for(let N=0;N<=M;N++){let G=(N+(N>0&&N<M?e(-.27,.27):0))/M,H=(U+(U>0&&U<I?e(-.28,.28):0))/I,Z=H*z[N]/(1+(.58*z[N]-.58)*(1-H)),V=Math.sin(Z*Math.PI*.89),Q=.085*Math.sin(G*44+Z*3)+.06*Math.cos(G*27-Z*4),ee=v(G).addScaledVector(T,(G-.5)*(.26*Z-.58*V));ee.z+=(f<0?.26:-.16)*V+.2*Z*Z+.055*Z*Math.sin(G*39+Z*11),ee.y-=x*Z+.081*Math.sin(G*Math.PI),ee.addScaledVector(A,Z*.32+V*(.77+.21*Math.sin(G*Math.PI)+Q)+Q*Z+.08);let ge=i.point(ee,w,G,Z,3);if(!U||!N||_.some(([Ze,Be,X,ce])=>((G-Ze)/X)**2+((Z-Be)/ce)**2<e(.69,1.35)))continue;let Pe=ge-M-2;i.i.push(Pe,Pe+1,ge-1,Pe+1,ge,ge-1)}return v}let r=n(-1.94,12.74,-.098,9.72),a=n(3.59,7.61,.058,6.86),o=s(r(9.27),r(10.39),8.45,3.17,.095,.035,12954750,[[.06,.056,.26],[.31,.107,.46],[.364,.066,.34],[.56,.045,.28],[.77,.058,.39],[.88,.086,.44]],[[.2,.24,.058,.041],[.465,.42,.065,.12],[.52,.31,.037,.046],[.81,.21,.043,.065]]);s(r(12.05),r(12.74),5.88,2.13,.18,-.068,14271379,[[.03,.1,.28],[.42,.061,.33],[.76,.12,.38],[.93,.103,.47]],[[.28,.33,.075,.09],[.56,.54,.041,.16]],o),s(a(6.23),a(7.61),7.13,2.24,-.22,-.31,14795669,[[.076,.106,.47],[.21,.048,.51],[.48,.065,.53],[.76,.095,.55],[.91,.109,.56]],[[.29,.47,.077,.096],[.36,.37,.033,.073],[.72,.2,.033,.075]]);let c=Y(9.2,4.67),l=Y(-6.94,6.69,-.38);t(r(12.69),a(7.61),.54),t(r(9.75),a(6.84),.68),t(r(10.86),l,.39),t(r(9.74),zt(kn,1,1),.53),t(a(7.61),c,.4,.034),t(a(6.84),c,.37);for(let d of[-1,1])t(c,zt(5.49,.73,d),.36,.037);let h=Array.from({length:39},(d,p)=>{let g=p/38;return Math.max(0,2.72*(1-g)-.54*Math.exp(-(((g-.36)*18)**2))+e(-.16,.1))});i.grid(38,12,(d,p,g)=>{let x=.31+.65*d,m=a(7.61).lerp(c,x);m.y-=4*.4*x*(1-x)+h[g]*p,m.z+=.02+.54*Math.sin(p*2.65)*(1-d),m.x+=p*(1-d)*(.34+.09*Math.cos(11*p))+.16*Math.sin(p*4),i.point(m,11244398,d,p,3)}),i.tube([Y(-6.44,4.16),l],[.192,.152],Ht,9,1);for(let d=0;d<7;d++){let p=l.clone().add(Y(e(-.12,.12),-.17,e(-.09,.09)));i.tube([p,p.clone().add(Y(-.18,e(.26,.84),-.11))],[.075,.006],Ht,5,1)}let u=Y(-8.35,5.88,.33);i.tube([u,l,Y(-5.34,7.56,-1.2)],[.072,.11,.027],Ht,8,1),t(u,r(8.38),.81),t(l,zt(-5.34,1,1),.26)}function o_(i,e){let t=[],n=[];for(let[a,o,c,l]of[[-.71,1.29,2.29,38],[5.74,3.22,1.01,28],[4.85,2.89,-1.87,22]])for(let h=0;h<l;h++){let u=Y(a+e(-.067,.067),hl(o),c).applyMatrix4(cl);t.push(...u.toArray()),n.push(e(),e(.56,.97),e(.33,1.16))}let s=new It;s.setAttribute("position",new lt(t,3)),s.setAttribute("seed",new lt(n,3));let r=new ji(s,Pt(ht,`
    attribute vec3 seed;
    uniform float time;
    varying float visibility;
    void main(){
      float u=fract(seed.x+time*seed.y*.13);
      vec3 p=position;
      p.y+=u*7.6;
      p.x+=.055*sin(seed.x*43.+time*2.85)+u*(.4*sin(seed.z*34.+time*.8)+.5);
      p.z+=.13*u*sin(6.*u+seed.y*14.);
      vec4 v=viewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*v;
      gl_PointSize=clamp((48.+34.*u)*seed.z/(-v.z),1.3,10.);
      visibility=.61*smoothstep(.0,.04,u)*(1.-smoothstep(.49,1.,u));
    }`,`
    varying float visibility;
    void main(){
      vec2 p=gl_PointCoord*2.-1.;
      float r=length(p);
      float outline=smoothstep(.41,.79,r)*(1.-smoothstep(.77,1.,r));
      float glint=1.-smoothstep(.08,.54,length(p+vec2(.35,.42)));
      gl_FragColor=vec4(.57,.9,1.,visibility*(glint+.71*outline));
    }`,{transparent:!0,depthWrite:!1,blending:es}));r.name="Air escaping from wreck",r.frustumCulled=!1,i.add(r)}function Ad(i){let e=new at,t=on(1654);s_(e,t),r_(e),a_(e,t);for(let s=1;s<e.p.length;s+=3)e.p[s]=hl(e.p[s]);let n=e.mesh(Pt(ht,t_,n_),i);return n.name="Sunken galleon",n.geometry.applyMatrix4(cl),o_(i,t),n}var he=on(589),Jn=i=>i[Math.floor(he()*i.length)];var Cd=Zn+`
attribute float kind;
attribute vec3 color;
varying vec3 detail;
void main(){
 vec3 p=position,n=normal;
 detail=p;
 #ifdef USE_INSTANCING
 p=(instanceMatrix*vec4(position,1.)).xyz;
 n=mat3(instanceMatrix)*normal;
 #endif
 pos=p;
 nrm=n;
 st=uv;
 id=kind;
 tint=color;
 if(kind>3.5){
    pos.x+=sin(p.y*.75+time*.75+p.z)*uv.y*.048;
    pos.z+=cos(p.y*.63+time*.84+p.x)*uv.y*.053;
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,Rd=Jt+`
uniform sampler2D stone,sand;
varying vec3 detail;
void main(){
 float dist=distance(pos,cameraPosition);
 vec3 dir=normalize(pos-cameraPosition);
 vec3 n=normalize(nrm);
 n=faceforward(n,dir,n);
 vec3 c=tint;
 float sun=sat(dot(n,normalize(vec3(-.41,.82,.35))));
 float light=texture2D(lightmap,(pos.xz+pos.y*.31)*.112+time*.012).r*.82;
 float amb=max(0.,.5+n.y*.5);
 if(id<-.5){
    // Veins of sediment and patches of blue-green growth on the escarpment.
    vec2 q=vec2(st.x + min(0.,pos.z+29.)*sign(st.x), pos.y)*.149;
    vec3 stoneColor=texture2D(stone,q+pos.zx*.024).rgb;
    float grit=texture2D(stone,q*3.6+pos.zy*.04).g;
    float growth=noise3(q*.66);
    float layer=sin((pos.y+.15*sin(st.x*.68)+.073*st.x)*13.+2.9*growth);
    float trace=smoothstep(.7,.99,layer)*.12;
    vec3 facet=normalize(cross(dFdx(pos),dFdy(pos)));
    n=normalize(mix(n,facet,.28));
    float downLight=sat(dot(n,normalize(vec3(-.34,.92,.27))));
    c*=vec3(.32,.52,.64)*(.16+stoneColor*1.47+grit*.48+trace);
    c*=.57+.58*smoothstep(.14,.61,stoneColor.g+.32*grit);
    c*=mix(vec3(1.),vec3(.51,1.14,.73),smoothstep(.3,.74,growth)*amb);
    c*=.21+downLight*(.92+.41*light)+.22*amb+.14*sun;
    c*=.56+.44*smoothstep(.3,7.,pos.y);
 }else if(id<.5){
    
    vec3 p=pos*.38;
    vec3 tex=texture2D(stone,p.xz+vec2(.42,.95)*p.y).rgb;
    float pat=.5+sin(2.*pos.x+pos.y)*sin(pos.z*2.)*.18;
    c*=tex*vec3(.88,1.21,1.38)*(.55+pat*.59);
    c=mix(c,c*vec3(.59,1.15,1.01),smoothstep(.38,.73,pat)*amb);
    c*=vec3(.26,.393,.56)*(.23+sun*.53+amb*.49+light*sun);
 }else if(id<1.5){
    float tex=texture2D(sand,pos.xz*.26).r;
    float r=sin(39.*pos.x+3.5*sin(2.2*pos.z)+4.*noise3(pos.xz*.07));
    c*=vec3(.64,.88,.97)*tex*(.73+light*.75+.086*r);
 }else{
    float tex=texture2D(stone,(pos.xz+pos.y*.75)*1.67).g;
    float rim=pow(sat(1.+dot(dir,n)),2.5);
    c*=.68+.83*tex;
    c*=vec3(.493,.37,.42)+(.34*amb+.24*sun)+light*(sun*.76+.15);
    c+=rim*vec3(.059,.081,.088);
    c*=.65+.35*smoothstep(-.75,.57,pos.y);
 }
 gl_FragColor=vec4(underwater(c,pos,dist),1.);
}`;function Dt(i,e,t,n,s,r=12){let a=he()*175,o=Jn([7830924,11445686,9601163,11706790,13025979]);i.grid(r,Math.ceil(r*.67),(c,l)=>{let h=c*wt,u=l*Math.PI,d=Math.sin(u),p=d*Math.cos(h),g=d*Math.sin(h),x=-Math.cos(u),m=Math.sin(p*8+a)*Math.cos(g*5.7-a)*.125+Math.cos(g*11+x*13)*.048+Math.sin(x*7+a)*.092+he(-.055,.055),f=1+m*(1-Math.pow(x,6));i.point(Y(e.x+p*t*f,e.y+(Math.sign(x)*Math.pow(Math.abs(x),.78)+.41*m*d)*n,e.z+g*s*f),$t(o,(.52+.48*l)*(1.05+m*1.36)),c,l)},!0)}function nr(i,e){let t=new at,n=e?3:4;function s(r,a,o,c,l){let h=r.clone().add(a),u=c===0?1.65:1,d=r.clone().lerp(h,.53).add(Y(he(-.04,.04),he(-.023,.023),he(-.027,.027)));if(t.tube(c<3?[r,h]:[r,d,h],c<3?[o,o*.69]:[o,o*.86,o*.69],p=>$t(i,(.68+.53*h.y)*(1+(u-1)*p)),n,2),!!c)for(let p of[-1,1]){let g;if(e){let x=(l+p*he(.27,.77))*.89;g=Y(Math.sin(x),Math.cos(x),he(-.16,.16)).multiplyScalar(a.length()*he(.68,.86)),s(h.clone().lerp(d,.136),g,o*.72,c-1,x)}else{let x=l+p*he(.55,2.25);g=Y(Math.sin(x)*.88+a.x,.94+he(-.47,.31),Math.cos(x)*.88+a.z).normalize().multiplyScalar(a.length()*he(.57,.93)),s(h.clone().lerp(d,.24),g,o*.67,c-1,x)}}}if(e)for(let r=-1;r<=1;r++)s(Y(),Y(r*.172,.219-Math.abs(r)*.11,0),.034,6,r*1.22);else for(let r=0;r<7;r++){let a=r*2.426;s(Y(),Y(Math.sin(a)*.201,he(.11,.32),Math.cos(a)*.201),.063,3,a)}return t.geometry()}function Id(i){let e=new at;for(let t=0;t<9;t++){let n=t*2.39,s=(1-t/16)*he(.34,.59),r=t*.051,a=Y(Math.sin(n)*s*.73,r,Math.cos(n)*s*.73);e.grid(17,3,(o,c)=>{let l=o*wt,h=c*s*(1+.076*Math.sin(5*l+t)+.066*Math.sin(7*l+t*4)),u=.18*h+.052*Math.sin(l*3+t)*c+.028*Math.cos(l*6-t)*c;e.point(a.clone().add(Y(Math.cos(l)*h,u,Math.sin(l)*h)),$t(c===1?16768941:i,c===1?.84:.39+c*.67+r*.43),o,c,2)},!0)}return e.geometry()}function Pd(i){let e=new at;for(let t=0;t<10;t++){let n=t*2.4,s=he(.057,.13),r=(1-t*.053)*he(.45,1.13),a=Y(t*.041*Math.sin(n),0,t*.041*Math.cos(n)),o=[.63,.88,1,.98,.71,.5],c=[0,.55,.92,1,1,.58],l=[.42,.77,.96,1.3,.94,.15];e.grid(8,5,(h,u,d,p)=>{let g=o[p]*s*(1+.078*Math.sin(h*wt*3+t)),x=c[p];e.point(Y(a.x*(.45+x)+g*Math.sin(h*wt),r*x+g*.24*Math.sin(h*wt),a.z*(.45+x)+g*Math.cos(h*wt)),$t(i,l[p]),h,u,2)},!0)}return e.geometry()}function Ld(i){let e=new at;if(i)for(let t=0;t<3;t++){let n=he(-.19,.19),s=he(-.22,.22),r=he(.65,1.05),a=o=>Y(n+.08*Math.sin(o*5+t),r*o,s+.065*Math.sin(o*4.7+t));e.tube(Array.from({length:12},(o,c)=>a(c/11)),.004,8814643,4,4);for(let o=0;o<19;o++){let c=o/22,l=o*2.47,h=a(c),u=Jn([6713902,7311668,10003265,4356167]);e.grid(1,8,(d,p)=>{let g=(d-.5)*(.016+.023*Math.sin(p*7))+.014*Math.sin(10*p),x=.107*Math.sin(p*2);e.point(h.clone().add(Y(x*Math.sin(l)-g*Math.cos(l),.195*p,x*Math.cos(l)+g*Math.sin(l))),$t(u,.51+p*.69),d,c+p*.195,4)})}}else for(let t=0;t<27;t++){let n=t*2.41,s=he(.23,.93),r=Jn([5547623,4100713,5801026,10330703]);e.grid(1,5,(a,o)=>{let c=(a-.5)*.062*(1-o*o),l=.4*o*o+s*.12;e.point(Y(Math.sin(n)*l+Math.cos(n)*c,o*s,Math.cos(n)*l-Math.sin(n)*c),$t(r,.22+o*.86),a,o,4)})}return e.geometry()}function Dd(i){let e=Pt(ht,Cd,Rd),t=Pt(ht,Cd,Rd,{side:Ut}),n=[nr(16720916,!0),nr(16398631,!0),nr(16748316,!1),nr(11829503,!1),nr(16728118,!1),nr(16082982,!1),Id(14907436),Id(13848621),Pd(11361252),Pd(16091959),Ld(!1),Ld(!0)],s=n.map(()=>[]),r=new Rt,a=[];function o(g){let x=mi(g);if(x<-6||x>12)return g;let m=1-He((Math.abs(gi(g))-3.9)/3.7);return g.y-=m*(Kt-Kr(x)+3.8*He((12-x)/4)),g}function c(g,x,m,f,w,b){r.position.copy(o(Lt(x,m,f))),r.rotation.set(he(-.18,.18),b??he(0,6.28),he(-.19,.19)),r.scale.set(w*he(.86,1.2),w*he(.83,1.17),w),r.updateMatrix(),s[g].push({s:x,m:r.matrix.clone()})}for(let g=0;g<xt;g+=6)for(let x of[-1,1]){let m=new at,f=(_,E,C)=>o(Lt(g+_,E*x,C));m.grid(8,5,(_,E)=>{let C=f((x>0?_:1-_)*6,3+E*14,-.58);m.point(C,$t(14277070,.45+.53*Math.sin(E*Math.PI)),_,E,1)});for(let _=0;_<4;_++){let E=_*1.5,C=2.5+1.94*Math.sin(.39*(g+E))**2+he(0,2.2);Dt(m,f(E,he(14.1,16.6),C*.21-1),3.4,C,3.12,12),Dt(m,f(E,he(10.4,12.3),.33),2.05,C*.35,2.21,10)}for(let _=0;_<6;_++){let E=_+he(-.28,.28),C=E+g,T=.38+.92*Math.pow(Math.sin(C*.48+x*.82),2),A=he(6.9,8.1);if(Dt(m,f(E,A,-.27),1.52,T,1.42),c(Jn([0,1,2,3,4,5,6,7,8]),C,A*x,T-.43,he(.76,1.68),-ln(C)+x*he(.15,1.45)),_%2===0){let v=he(.34,.92),M=he(4.32,5.19);Dt(m,f(E,M,-.42),.81,v,.96,10),c(Jn([6,7,8,9,10,10,3,4]),C,M*x,v-.51,he(.65,1.08))}if(_%2===0&&c(10,C,x*he(5.33,6.27),-.39,he(.73,1.43)),_%2===1){let v=he(9.24,10.67),M=he(1.4,2.71);Dt(m,f(E,v,.097),1.13,M,1.33),c(Jn([0,1,5,7,3,4]),C,v*x,M-.21,he(1.26,2.32),-ln(C)+x*he(.18,1.25))}g>=78&&g<126&&(c(11,C,x*he(7.85,10.8),-.51,he(4,9.4)),c(10,C,x*he(4.71,6.65),-.41,he(.75,2.36)))}for(let _=0;_<25;_++){let E=he(.03,.33);Dt(m,f(he(0,6),he(3.58,6.2),-.55),E,E*he(.5,1),E*.92,5)}let w=Y();for(let _=0;_<m.p.length;_+=3){w.fromArray(m.p,_);let E=mi(w),C=Math.abs(gi(w));if(E<-7||E>11||C>=5)continue;let T=Kr(E)-Kt-.42;m.p[_+1]-=Math.max(0,w.y-T)*He((5-C)/2.25)}let b=m.mesh(t,i);a.push({mesh:b,s:g+3})}for(let[g,x,m,f,w]of[[0,7.6,8.9,.76,2.53],[8,6.68,7.64,.34,1.39],[9,6.42,-7.69,.45,1.55],[4,8.53,9.56,.53,1.21],[1,7.85,-7.64,.44,1.96],[2,9.42,-7.67,.66,1.42]])c(g,x,m,f,w,m>0?.56:-.98);let l=s.map((g,x)=>{let m=new On(n[x],e,g.length);return m.frustumCulled=!1,i.add(m),{list:g,mesh:m,i:x}}),h=new Ki,u=new nt,d=new Nn;function p(g,x){x.updateMatrixWorld(),h.setFromProjectionMatrix(u.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse));for(let m of a)m.mesh.visible=Math.abs(nn(m.s-g+xt/2)-xt/2)<27;for(let{list:m,mesh:f,i:w}of l){let b=0;for(let _ of m){if(Math.abs(nn(_.s-g+xt/2)-xt/2)>(w===11?24:15))continue;let E=_.m.elements;d.center.set(E[12],E[13],E[14]),d.radius=w===11?10:1.84,h.intersectsSphere(d)&&f.setMatrixAt(b++,_.m)}f.count=b,f.instanceMatrix.needsUpdate=!0}}return{cull:p,templates:n,mats:e,solid:t}}function Ud(i,{templates:e,mats:t,solid:n}){let s=new at;function r(u,d){let p=Math.exp(-(((u+.31*Math.sin(d*1.55))/3.83)**2+((d+20.3)/3.34)**2)),g=-.32+1.28*p+.095*Math.sin(u*.79+d*.43)+.07*Math.cos(d*1.35);return{bank:p,y:g}}s.grid(112,72,(u,d)=>{let p=(u-.5)*106,g=et.glass-.01-d*50,{bank:x,y:m}=r(p,g);s.point(Y(p,m,g),$t(13752782,.68+.14*Math.cos(p+g)+1.1*x),u,d,1)}),s.mesh(t,i).name="Lounge sand";let a=new at,o=new Rt,c=e.map(()=>[]);function l(u,d,p,g,x,m=he(-.75,.75)){o.position.set(d,p,g),o.rotation.set(he(-.12,.12),m,he(-.16,.16)),o.scale.set(x*he(.85,1.16),x*he(.92,1.22),x),o.updateMatrix(),c[u].push(o.matrix.clone())}for(let u=-22;u<=22;u+=1.8){let d=2.1+1.17*Math.sin(.41*u)+he(.75,2.2),p=He((Math.abs(u)-3.5)/4.7);Dt(a,Y(u,-.62,he(-25,-22)),3.5,.43+p*d,3.5),Dt(a,Y(u,0,he(-21,-18.7)),2.4,he(.54,1.55)*(.09+.91*p),2.1)}for(let u=-13;u<=13;u++){let d=u*1.05+he(-.34,.34),p=.21+Math.min(2.9,Math.max(0,(Math.abs(d)-4.3)*.47))*(.71+he(0,.35)),g=-14.5+Math.min(5,Math.abs(d)*.53)+he(-.25,.25);Dt(a,Y(d,-.48,g),1.43,p+.39,1.36),l(Jn([0,1,5,2,6,7,8,3,10]),d,p-.27,g,he(.96,1.81)*(Math.abs(d)<5?.58:1)),Dt(a,Y(d-.31,-.26,g+1.14),1.1,p*.59,1.24),l(Jn([9,6,4,8,10,7,5]),d-.28,p*.59-.38,g+1.12,he(.64,1.17))}for(let u=0;u<80;u++){let d=he(-12,12),p=he(-10.4,-6.38),g=he(.05,.36);Dt(a,Y(d,-.35,p),g,g*.72,g*.82,6),u%4===0&&l(u%3===0?7:10,d,-.31,p,he(.5,1.18))}for(let u of[-1,1]){for(let d=0;d<6;d++){let p=u*(5.2+d*.89),g=.24+d*.19;Dt(a,Y(p,-.22,-7.21),1.04,g,.84,10),l([10,3,9,0,4,8][d],p,g-.37,-7.12,he(1,1.62))}for(let d=0;d<4;d++)l(11,u*(10+d*.9),-.3,-12-d*.25,he(5.3,8.3))}for(let u of[-1,1])for(let d=0;d<13;d++){let p=u*(14.3+d*1.67),g=.76+1.42*Math.cos(d*.56)**2;if(Dt(a,Y(p,-.25,-12.18),1.97,g,1.72,10),Dt(a,Y(p,0,-19),3.7,he(1.84,3.51),3.59,9),l(Jn([0,1,3,5,6,7,8,10]),p,g-.43,-12.07,he(.94,1.64)),d<7){let x=he(.35,1.22);Dt(a,Y(p,-.25,-7.22),1.26,x,1.23,9),l(Jn([2,4,6,9,10]),p,x-.36,-7.09,.94)}}Ed(i,t,l);let h=Ad(i);Dt(a,Y(-7.14,-.17,-25.86),3.31,5.91,2.41,18),Dt(a,Y(-6.53,-.32,-22.38),2.08,3.87,2.31,15),Dt(a,Y(8.41,-.12,-24.4),2.53,4.71,2.33,16),Dt(a,Y(7.75,-.3,-22.38),1.92,2.94,2.11,14),l(7,-6.71,3.37,-21.63,1.4),l(6,-6.49,2.62,-21.13,1.35),l(0,-5.7,2.94,-21.74,1.49),l(10,6.76,1.73,-21.47,1.68),l(7,7.72,2.42,-21.54,1.3);for(let u=0;u<42;u++){let d=(u%2?1:-1)*he(1.46,4.44),p=he(-20.74,-17.6),g=he(.08,.39),{y:x}=r(d,p);Dt(a,Y(d,x-.035,p),g,g*.61,g*.82,7),u%9===0&&l(10,d,x-.08,p,he(.58,.96))}return a.mesh(n,i).name="Lounge rocks",c.forEach((u,d)=>{if(!u.length)return;let p=new On(e[d],t,u.length);u.forEach((g,x)=>p.setMatrixAt(x,g)),i.add(p)}),h}var jr=new D;function Cn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;jr.copy(e),jr[n]=0,jr.normalize();let l=.5*a/(a+o),h=1-jr.angleTo(i)/c;return Math.sign(jr[t])===1?h*l:o/(a+o)+l+l*(1-h)}var Qr=class i extends Wn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new D,l=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,x=new D,m=.5/a;for(let f=0,w=0;f<u.length;f+=3,w+=2)switch(c.fromArray(u,f),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[f+0]=h.x*Math.sign(c.x)+l.x*r,u[f+1]=h.y*Math.sign(c.y)+l.y*r,u[f+2]=h.z*Math.sign(c.z)+l.z*r,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/g)){case 0:x.set(1,0,0),p[w+0]=Cn(x,l,"z","y",r,n),p[w+1]=1-Cn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),p[w+0]=1-Cn(x,l,"z","y",r,n),p[w+1]=1-Cn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),p[w+0]=1-Cn(x,l,"x","z",r,e),p[w+1]=Cn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),p[w+0]=1-Cn(x,l,"x","z",r,e),p[w+1]=1-Cn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),p[w+0]=1-Cn(x,l,"x","y",r,e),p[w+1]=1-Cn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),p[w+0]=Cn(x,l,"x","y",r,e),p[w+1]=1-Cn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var l_=Zn+`
attribute vec3 color;
attribute float kind;
void main(){
 vec4 world = modelMatrix * vec4(position,1.);
 pos=world.xyz; nrm=mat3(modelMatrix)*normal;
 st=uv; tint=color; id=kind;
 gl_Position=projectionMatrix*viewMatrix*world;
}`,c_=Jt+`
uniform sampler2D tiles;
uniform vec4 bounds;
uniform vec3 furnishings;
float rect(vec2 p,vec2 size){
  vec2 d=abs(p)-size;
  return min(max(d.x,d.y),0.)+length(max(d,0.));
}
float grain(vec2 p){
 return fract(52.982*fract(dot(p,vec2(.06711,.00583))));
}
void main(){
  vec3 p=pos;
  vec3 n=normalize(nrm);
  vec3 view=normalize(cameraPosition-p);
  n=faceforward(n,-view,n);
  vec3 c=tint;
  vec3 amber=vec3(1.,.555,.255);
  vec3 blue=vec3(.042,.38,.70);
  float side=bounds.x-abs(p.x);
  float back=bounds.y-p.z;
  float windowDist=max(0.,p.z-bounds.z);
  float fromSofa=p.z-furnishings.x;
  float rim=pow(1.-sat(dot(view,n)),3.);
  float facing=sat(n.y*.69-n.z*.84);
  float grainAmt=grain(gl_FragCoord.xy)-.5;
  float ripple=caustic(p)*exp(-.24*windowDist);
  float surface=texture2D(tiles,(p.xz+vec2(.41,1.1)*p.y)*.27).r;
  if(id<.5){
    // Only dim, diffuse aquarium reflections fall across the viewing floor.
    vec2 f=abs(fract(p.xz/vec2(1.52,1.24)+.5)-.5);
    vec2 aa=fwidth(p.xz)*.49;
    vec2 seams=1.-smoothstep(.001-aa,.004+aa,f);
    float pattern=(.62+.63*surface)*(1.-.52*max(seams.x,seams.y));
    float edge=exp(-windowDist*.63);
    float reflected=pow(max(0.,view.z),.55)*smoothstep(.05,.64,windowDist);
    float waviness=noise3(vec2(.036*p.x,.115*p.z)+.0015*time);
    c=c*pattern*.54+blue*(.009+.177*edge+.132*ripple)*pattern;
    c+=vec3(.006,.065,.115)*reflected*exp(-.15*windowDist)*(.38+waviness)*pattern;
    c+=amber*.095*exp(-4.*back);
    c*=.56+.44*smoothstep(0.,.46,min(side,back));
    float plant=distance(vec2(abs(p.x),p.z),furnishings.yz);
    c*=.3+.7*smoothstep(.33,1.34,plant);
  }else if(id<1.5){
    float along=abs(n.x)>.5?p.z:p.x;
    vec2 uv=vec2(along*1.61,p.y*.066);
    float grainWood=noise3(uv)*.31+noise3(uv*vec2(2.52,1.23))*.33;
    float line=fract(along*6.8);
    float slat=smoothstep(.1,.17,line)*(1.-smoothstep(.94,1.,line));
    float relief=mix(.28,.84+.20*line,slat)+.52*exp(-100.*abs(line-.18));
    c*=vec3(.095,.118,.185)*(.66+grainWood);
    c+=blue*(.009+.049*exp(-.52*windowDist)+.041*ripple);
    if(back<.01){
      float delta=abs(p.x)-5.7;
      float sconces=exp(-delta*delta*1.44-.37*(p.y-2.11)*(p.y-2.11));
      float wash=.53*exp(-2.4*abs(p.y-.21))+.36*exp(-1.65*abs(p.y-bounds.w+.15));
      float art=exp(-.037*p.x*p.x-.72*(p.y-2.77)*(p.y-2.77));
      c+=amber*(wash*.56+sconces*.97+art*.195)*(.65+grainWood);
    }
    c*=relief*(1.-.93*smoothstep(20.,64.,p.y));
  }else if(id<2.5){
    c*=.095+.03*surface;
  }else if(id<3.5){
    float wood=.48+noise3(vec2(p.x*.18+p.z*.46,p.y*2.+p.z*.17))*.56;
    c*=wood*(.14+.19*facing);
    c+=blue*(.014+.053*rim+.018*ripple);
  }else if(id<4.5){
    vec3 r=reflect(-view,n);
    c*=.08+.10*facing+.13*rim;
    c+=blue*sat(-r.z)*.146;
    c+=amber*.31*exp(-3.*back);
  }else if(id<5.5){
    // A cool silhouette against the tank, with contact shadows at the seams.
    float fabric=1.+.151*grainAmt+.10*(surface-.5);
    vec3 mood=vec3(.098,.113,.157)+vec3(.122,.265,.391)*facing;
    float occlusion=.56+.44*smoothstep(.13,.58,p.y);
    float seatTop=1.-smoothstep(.541,.59,p.y);
    float join=abs(abs(p.x)-.584);
    float contact=exp(-35.*join)+seatTop*(exp(-13.*abs(fromSofa-.108))+exp(-17.*abs(abs(p.x)-1.74)));
    occlusion*=1.-.36*sat(contact)*smoothstep(.37,.54,p.y);
    c*=mood*fabric*occlusion;
    c+=blue*facing*(.039+.07*ripple)+vec3(.049,.151,.202)*rim;
  }else if(id<6.5){
    float d=rect(vec2(p.x,fromSofa),vec2(1.98,.56));
    float table=length(vec2(abs(p.x)-2.55,fromSofa-.04));
    float ao=.18+.82*smoothstep(-.1,.55,min(d,table-.26));
    float border=min(3.12-abs(p.x),.86-abs(fromSofa-.19));
    float braid=sin(fromSofa*282.)*.06+sin(p.x*373.)*.051;
    c*=vec3(.18,.22,.27)*(.92+grainAmt*.29+braid+.11*surface);
    c+=vec3(.02,.026,.039)*float(abs(border-.117)<.012||abs(border-.16)<.007);
    c*=ao;
  }else if(id<9.5){
    c*=.12+.20*facing+.11*rim;
    c+=blue*.035*rim;
  }
  // The upper wall and distant rear trim recede into the unlit ceiling.
  c=mix(c,vec3(.006,.008,.012),smoothstep(42.,bounds.w-.3,p.y));
  gl_FragColor=vec4(c,1.);
}
`,h_=0,jc=1,u_=2,ea=3,ir=4,sr=5,d_=6,Fd=7,Nd=9,ul=10,ta=11567184,dl=6766378,Od=1384492,Qc=15848625;function Bd(i){let{halfWidth:e,rear:t,glass:n,height:s,sofa:r,planterX:a,planterZ:o}=et,c=on(991),l=Pt({...ht,bounds:{value:new gt(e,t,n,s)},furnishings:{value:Y(r,a,o)}},l_,c_),h=new vn,u=new vn;i.add(u,h);let d=u;function p(T,A,v,M,I,z){let U=$t(I),N=T.getAttribute("position").count,G=new Ct(new Float32Array(3*N),3);for(let Z=0;Z<N;Z++)G.setXYZ(Z,...U);T.setAttribute("color",G),T.setAttribute("kind",new Ct(new Float32Array(N).fill(z),1));let H=new pt(T,l);return H.position.set(A,v,M),d.add(H),H}function g(T,A,v,M,I,z,U,N=ea,G=0){return p(G?new Qr(M,I,z,2,G):new Wn(M,I,z),T,A,v,U,N)}function x(T,A,v,M,I,z,U,N=ir,G=32){return p(new Ir(M,I,z,G),T,A,v,U,N)}function m(T,A,v,M){let I=new Hs(T);return p(new Ur(I,T.length*2,A,6,!1),0,0,0,v,M)}let f=t-n,w=(n+t)*.5;g(0,-.085,w,e*2+.4,.17,f+.01,1120293,h_),g(0,s+.08,w,e*2+.4,.16,f+.01,1053210,u_),g(0,s*.5,t+.1,e*2+.4,s,.2,dl,jc),g(0,.125,t-.07,e*2,.25,.14,Od),g(0,.264,t-.07,e*2,.024,.14,13604442,ul),g(0,s-.14,t-.045,e*2,.024,.09,12553304,ul);for(let T of[-1,1]){let A=T<0?[[n,Tn-cn],[Tn+cn,t]]:[[n,t]];for(let[I,z]of A)g(T*(e+.1),s/2,(I+z)/2,.2,s,z-I,dl,jc),g(T*(e-.07),.12,(I+z)/2,.14,.24,z-I,Od);T<0&&g(-e-.1,(s+2.72)/2,Tn,.2,s-2.72,2*cn,dl,jc);let v=T*5.7,M=t-.08;g(v,2.14,M,.21,2.21,.134,5059104,ir),x(v,2.14,M,.093,.093,1.86,16764561,ul,14);for(let I of[1.22,3.06])x(v,I,M,.104,.104,.092,ta,ir)}g(0,.017,r+.19,6.24,.034,1.72,4802649,d_,.015),d=h,h.position.z=r,g(0,.118,.028,3.72,.176,.927,3285014,ea,.04),g(0,.194,.028,3.81,.035,.98,ta,ir,.014),g(0,.284,.018,4.08,.194,1.17,13412998,sr,.068),g(0,.527,.438,3.96,.51,.29,14926751,sr,.083).rotation.x=.064;function b(T,A,v,M,I,z,U,N=0,G=0){let H=new Qr(M,I,z,4,Math.min(.105,M*.34,I*.34,z*.34)),Z=H.attributes.position;for(let Q=0;Q<Z.count;Q++){let ee=Z.getX(Q),ge=Z.getY(Q),Pe=Z.getZ(Q),Ze=1-(2*ee/M)**2,Be=1-(2*ge/I)**2,X=1-(2*Pe/z)**2;Z.setXYZ(Q,ee*(1+.05*Be*X),ge*(1+.089*Ze*X),Pe*(1+.25*Be*Ze))}H.computeVertexNormals();let V=p(H,T,A,v,U,sr);return V.rotation.set(G,0,N),V}for(let T=-1;T<=1;T++){b(T*1.169,.443,-.096,1.167,.197,.936,Qc),b(T*1.171,.777,.296,1.175,.687,.32,Qc,.013*T,.196);let A=T*1.171;m([Y(A-.508,1.059,.306),Y(A-.476,1.102,.343),Y(A,1.136,.359),Y(A+.476,1.102,.343),Y(A+.508,1.059,.306)],.007,14993322,sr)}for(let T of[-1,1])g(1.902*T,.522,.018,.316,.399,1.178,Qc,sr,.106),b(1.444*T,.795,.01,.54,.555,.216,T===1?2783618:13007170,-.19*T,.19).rotation.y=.32*T,b(1.18*T,.689,-.174,.464,.32,.184,15912864,-.17*T,.15).rotation.y=.26*T;d=u;for(let T of[-1,1]){let A=T*2.55,v=r+.04;x(A,.077,v,.307,.32,.074,3681313),x(A,.289,v,.274,.3,.355,dl,ea),x(A,.483,v,.383,.383,.051,ta,ir),x(A,.528,v,.403,.403,.062,7422768,ea);let M=g(A-T*.18,.58,v-.162,.168,.038,.237,4223610,Fd,.004);M.rotation.y=T*.23,g(A-T*.18,.58,v-.164,.169,.021,.235,15457210,sr).rotation.y=T*.23,_(T*a,o)}function _(T,A){x(T,.067,A,.474,.464,.102,ta),x(T,.564,A,.619,.456,.934,6706508,Fd),x(T,1.025,A,.622,.622,.034,ta),x(T,1.044,A,.593,.593,.012,2168854,ea);for(let v=0;v<22;v++){let M=v*2.399,I=c(1.45,2.93),z=c(.41,1.26),U=[3768435,2581073,6465657,4221520][v%4],N=Y(Math.cos(M),0,Math.sin(M)),G=Y(-N.z,0,N.x),H=ee=>Y(T,1.026+I*(ee-.47*ee*ee*ee),A).addScaledVector(N,.095+z*ee*ee);m([H(0),H(.2),H(.4)],.014,U,Nd);let Z=[],V=[];for(let ee=0;ee<=12;ee++){let ge=ee/12,Pe=H(.29+ge*.71),Ze=.19*Math.sin(ge*Math.PI)**.74;for(let Be=-1;Be<=1;Be++){let X=Pe.clone().addScaledVector(G,Be*Ze);X.y+=Math.abs(Be)*Ze*(.46+.17*Math.sin(ee*2)),Z.push(X.x,X.y,X.z)}if(ee)for(let Be=0;Be<2;Be++){let X=ee*3+Be;V.push(X-3,X,X+1,X-3,X+1,X-2)}}let Q=new It;Q.setIndex(V),Q.setAttribute("position",new lt(Z,3)),Q.computeVertexNormals(),Q.setAttribute("uv",new Ct(new Float32Array(78),2)),p(Q,0,0,0,U,Nd)}}for(let T=0;T<10;T++){let A=[];for(let v=0;v<=30;v++){let M=(v/30-.5)*(8-.14*Math.abs(4-T)),I=2.77+(T-5)*.159+.42*Math.sin(M*1.38+T*.21)+.21*Math.sin(1.78*M-T*.23);A.push(Y(M,I,t-.066-.044*Math.cos(v*.32)))}m(A,.015,T%3===0?16303241:10258799,T%3===0?ul:ir)}function E(T){let A={position:[],normal:[],uv:[],kind:[],color:[]},v=[];for(let z of T.children){z.updateMatrix();let U=z.geometry;U.applyMatrix4(z.matrix);let N=A.position.length/3;for(let G in A)A[G].push(...U.attributes[G].array);if(U.index)for(let G of U.index.array)v.push(N+G);else for(let G=0;G<U.attributes.position.count;G++)v.push(N+G);U.dispose()}T.clear();let M=new It;for(let z in A)M.setAttribute(z,new lt(A[z],z==="kind"?1:z==="uv"?2:3));M.setIndex(v);let I=new pt(M,l);return I.renderOrder=-4,T.add(I),I}let C=E(h);return E(u),{sofa:C}}function f_(i,{geometries:e,materials:t}){let n=on(7193),s=[],r=[],a=new Rt;function o(h,u,d,p,g,x,m,f,w,b,_=0,E=null){let C=new On(e[h],t[h],d);C.userData.species=h,i.add(C),h<7&&r.push(C);let T=Array.from({length:d},(A,v)=>({offset:_*n(-1,1),level:_*n(-.36,.36),lag:_*n(-.29,.29),scale:v?u*n(.72,1.12):u,wave:n(0,6.28)}));return h===8&&T.forEach((A,v)=>{A.offset=(v-(d-1)/2)*1.25,A.level=(v%2?.52:-.52)+.19*A.offset,A.lag=A.offset*-.45}),s.push({kind:h,mesh:C,members:T,x:p,y:g,z:x,w:m,depth:f,speed:w,phase:b,frame:E}),C}o(0,7.8,1,.35,7.8,-10.8,11.7,1.33,.06,-.96),o(2,4.45,1,1.35,4.84,-10.34,7.32,1.69,-.104,1.15),o(1,3.62,1,-1.7,3.42,-9.84,6.91,1.45,-.143,-.72),o(1,3.74,1,.9,9.45,-13.7,11.73,.76,-.088,-1.58),o(2,4.5,1,-4,5.87,-10.53,10.14,.91,.082,-.53),o(3,.49,11,-1.95,2.35,-7.57,3.08,.86,.19,-1.63,1.45),o(4,.57,5,1.04,1.95,-7.65,3.39,.82,-.235,1.32,.98),o(6,.54,9,1.44,2.57,-9.55,4.23,1.04,.232,1.17,1.29),o(5,.31,18,-4.29,2.71,-7.17,2.43,.42,-.263,-.95,1.35),o(5,.3,17,3.7,2.14,-7.27,2.17,.46,.21,.94,1.55),o(7,.41,65,-5,4.48,-11.56,6.74,.98,.129,-.68,2.36),o(7,.42,62,6.5,5.3,-12.37,5.59,1.18,-.163,1.5,2.76),o(3,.56,9,5.92,3.89,-10.66,2.35,.85,.188,1.47,1.23),o(6,.48,7,-4.73,3.41,-9.18,2.49,.83,-.187,-.91,1.22),o(2,5.1,1,-2,10.6,-10.01,12,1.31,-.075,.99),o(7,.42,38,-.2,7.38,-12.5,9,1.11,.115,.3,2.29),o(1,4.75,1,1.3,13.33,-12.42,12,1.86,.078,-.62),o(7,.52,48,.8,12.67,-10.53,8.32,.92,.124,.68,2.43);for(let h of[-1,1])o(2,5.6,1,16.4*h,6.4,-12,5.48,2.16,.092*h,h*.75),o(1,3.11,1,14.2*h,4.2,-8.6,4.85,1.36,-.118*h,h*.23),o(3,.56,9,15.56*h,2.58,-7.72,3.58,.78,.16*h,-.5,1.73),o(5,.32,12,19.16*h,2.87,-8.01,3.09,.87,-.193*h,.56,1.96),o(6,.61,8,19.35*h,3.65,-9.21,2.27,.84,.21*h,-.54,1.37),o(7,.45,33,15.47*h,8.41,-10.16,7.51,1.1,-.12*h,.67,2.53);o(2,6.3,1,1,19.8,-11.8,14,2.65,.077,-.69),o(7,.55,44,1.6,18.45,-9.6,11.6,1.3,-.109,.55,3.2),o(1,5.1,1,1.85,24.75,-10.4,12.8,1.9,-.088,.5),o(7,.64,53,-2.3,27.4,-11.4,13.6,1.63,.089,-.39,3.58),o(2,7.2,1,-1.7,34.5,-12.1,16.2,2.7,-.068,.3),o(7,.72,39,0,36.7,-10.75,14.3,1.4,.104,.82,3.74),o(1,5.35,1,-3.25,44.5,-12.25,14.62,2.42,.069,-.61),o(7,.83,45,.2,49.3,-10.35,15.6,1.42,-.095,.24,4.16);let c=o(3,.28,8,.56,hl(1.36),.03,.74,3.83,.19,.46,.19,cl);c.name="Wreck swimmers",o(7,.64,40,-12.6,13.9,-16.6,4.7,1.12,.155,-.34,2.65),o(7,.62,40,12.2,14.7,-15.95,4.5,1.06,-.143,.62,2.45),o(2,5.35,1,-12,15.55,-14.45,6.1,1.08,.111,.25),o(2,5.1,1,12.65,16.8,-16.45,6.2,1.17,-.105,-.3),o(8,2.28,4,-12.25,16.5,-19.8,7.55,1.2,.18,-.97,2.18),o(8,2.4,3,11.75,15.1,-19.65,7.65,1.15,-.191,.56,2.2);function l(h){for(let{kind:u,mesh:d,members:p,x:g,y:x,z:m,w:f,depth:w,speed:b,phase:_,frame:E}of s){let C=u<=2||u===8,T=.21+Math.max(0,x-15)*(C?.045:.118);for(let A=0;A<p.length;A++){let v=p[A],M=_+b*h+v.offset*.253+(E?Math.PI*2*A/p.length:0),I=C?.24:.86,z=h*I+v.wave,U=g+f*Math.sin(M)+v.offset*.69,N=x+v.level+T*Math.sin(2*M)+.136*Math.cos(z),G=m+w*Math.cos(M)+v.lag,H=f*b*Math.cos(M),Z=-w*b*Math.sin(M),V=2*T*b*Math.cos(2*M)-.136*I*Math.sin(z);a.position.set(U,N,G),a.rotation.set(.057*Math.sin(z),Math.atan2(Z,-H),-Math.atan2(V,Math.hypot(H,Z)+.18),"YZX"),a.scale.setScalar(v.scale),a.updateMatrix(),E&&a.matrix.premultiply(E),d.setMatrixAt(A,a.matrix)}d.instanceMatrix.needsUpdate=!0,d.boundingSphere=null}}return{all:r,update:l}}function zd(i,e){let t=new Ji;ol(t,!0);let n=Ud(t,e),s=f_(t,i),r=Bd(t);return{scene:t,fish:s,room:r,wreck:n}}var fl=9152956,pl=4809846,kd=2703444,rr=12307676;var Vd=(i,e,t=Bt)=>Lt(i,t*Math.cos(e),.66+t*Math.sin(e));function Hd(i){let e=Pt(ht,ls,Jt+`
 void main(){
   ${Yc}
   float d=distance(pos,cameraPosition);
   vec3 dir=normalize(pos-cameraPosition);
   vec3 n=faceforward(normalize(nrm),dir,normalize(nrm));
   float f=1.+dot(n,dir);
   vec3 spec=reflect(dir,n);
   float l=spec.y;
   float side=.5+.5*abs(sin(pos.x*.9+pos.z*1.2));
   float shine=.45*pow(1.-abs(l-.28)*.56,18.)+1.65*pow(sat(1.-abs(l-.78)),15.)+.6*pow(sat(1.-abs(l+.47)),34.);
   vec3 c=tint*mix(vec3(.065,.116,.17),vec3(.52,.82,1.),smoothstep(.07,.8,l));
   c+=tint*shine*vec3(.63,.86,1.)*(.5+.46*side);
   c+=tint*(.12+.53*pow(f,4.))*vec3(.5,.78,.94);
   c+=tint*vec3(.66,.86,1.)*caustic(pos)*.35;
   c+=tint*vec3(.36,.24,.16)*pow(sat(1.-abs(l+.21)),18.);
   if(id>1.5)c=tint;
   c=mix(c,hue(vec3(.045,.31,.48)),smoothstep(4.,38.,d)*.86);
   gl_FragColor=vec4(exhibitLight(c),1.);
 }`),t=Pt(ht,ls,Jt+`
 uniform sampler2D tiles;
 void main(){
   float d=distance(pos,cameraPosition);
   float x=abs(st.x);
   vec2 uv=st*vec2(1./.88,1./1.2);
   vec2 g=abs(fract(uv+vec2(.5,0.))-.5);
   vec2 aa=fwidth(uv)*.55;
   vec2 seams=1.-smoothstep(vec2(.002)-aa,vec2(.004)+aa,g);
   float seam=max(seams.x,seams.y);
   float detail=texture2D(tiles,st*.24).r;
   vec3 col=vec3(.068,.144,.218)*(.61+.9*detail);
   float a=caustic(pos)*.73;
   float shadow=smoothstep(.0,.65,abs(fract((st.y-5.45)/6.+.5)-.5)*6.);
   col+=vec3(.175,.36,.47)*(.17+a)*(.18+.82*shadow);
   col+=vec3(.03,.14,.18)*smoothstep(5.,22.,d);
   col*=1.-.53*seam;
   col+=vec3(.14,.29,.31)*exp(-abs(x-2.13)*6.5)*gl_FragCoord.w*1.4*detail;
   col+=vec3(.056,.14,.175)*pow(sat(1.-x*.48),.65)*smoothstep(3.,6.,d)*detail;
   float glimmer=.86+detail*.5;
   float side=sat(1.-(2.72-x)*.95);
   col*=1.-side*.65;
   col+=glimmer*vec3(1.,.68,.4)*(.98*pow(side,6.)+.115*side);
   col+=vec3(.23,.41,.47)*pow(sat(1.-abs(2.1-x)*2.),4.)*glimmer*.25;
   col=mix(col,vec3(.015,.118,.17),smoothstep(2.54,2.58,x)*.7);
   col=mix(col,vec3(.07,.35,.49),smoothstep(9.,36.,d)*.8);
   gl_FragColor=vec4(exhibitLight(hue(col)),1.);
 }`),n=Pt(ht,ls,Jt+`
 void main(){
   ${Yc}
   vec3 dir=normalize(pos-cameraPosition);
   float f=1.-abs(dot(dir,normalize(nrm)));
   float d=length(pos-cameraPosition);
   vec3 r=reflect(dir,normalize(nrm));
   
   float distFromArch=abs(fract((st.x-5.45)/6.+.5)-.5)*6.;
   float shine=.24*pow(sat(1.-abs(r.y+.75)*3.5),24.)*f;
   vec3 col=vec3(.36,.79,.9);
   float line=pow(sat(1.-abs(r.y+.55)*5.),21.)*.052+pow(sat(1.-abs(r.y+.565)*25.),12.)*.037;
   float strip=abs(r.y+.33+.14*dir.y);
   line+=.054*exp(-strip*91.)+.055*exp(-strip*18.);
   float ring=abs(fract((st.x-2.45)/6.+.5)-.5)*6.;
   float opacity=.01+.086*pow(f,4.)+.24*exp(-22.*distFromArch)+shine*.6+line+.095*exp(-ring*86.);
   gl_FragColor=vec4(exhibitLight(col),opacity);
 }`,{transparent:!0,depthWrite:!1,side:Un}),s=[];for(let r=0;r<xt;r+=6){let u=function(g,x,m,f,w,b=0){a.grid(1,12,(_,E)=>a.point(Lt(r+E*6,_?m:g,_?f:x),w,_,E,b))},d=function(g,x,m,f,w,b=0){a.grid(72,1,(_,E)=>a.point(Vd(r+5.45+(E?m:g),_*(Math.PI+.21)-.105,E?f:x),w,_,E,b))},a=new at,o=new at,c=new at;c.grid(1,24,(g,x)=>{let m=(g-.5)*5.92;c.point(Lt(r+x*6,m,0),16777215,m,r+x*6)});let l=c.mesh(t,i);l.renderOrder=-5,o.grid(60,12,(g,x)=>o.point(Vd(r+x*6,g*(Math.PI+.3)-.15),16777215,r+x*6,g));let h=o.mesh(n,i);h.renderOrder=3;for(let g of[-1,1]){let x=(f,w,b,_,E)=>{u(f*g,b,w*g,b,E),u(f*g,b,f*g,_,E),u(f*g,_,w*g,_,E),u(w*g,_,w*g,b,E)};x(2.72,3.23,-.44,.31,kd),x(2.68,3.22,.275,.375,pl),x(2.71,3.23,.357,.386,rr),x(3.12,3.23,.38,.68,pl),u(2.717*g,.145,2.717*g,.192,16769197,2),u(2.717*g,.192,2.717*g,.233,9532247,2),u(2.717*g,.118,2.717*g,.145,8808275,2),u(2.593*g,.004,2.635*g,.004,rr),u(2.628*g,.005,2.639*g,.005,12447743,2);let m=(f,w)=>Array.from({length:13},(b,_)=>Lt(r+_*.5,f*g,w));a.tube(m(2.57,1.04),.049,rr,14),a.tube(m(2.58,.52),.017,fl,6);for(let f=0;f<3;f++){let w=r+f*2+1.45,b=(_,E)=>Lt(w,_*g,E);a.tube([b(2.816,.375),b(2.81,.49),b(2.692,.877),b(2.62,.971),b(2.57,1.04)],[.054,.052,.043,.04,.035],fl,8),a.tube([b(2.81,.375),b(2.81,.408)],[.091,.063],rr,10),a.tube([b(2.81,.52),b(2.58,.52)],.017,fl,6)}}d(-.12,Bt+.12,-.12,Bt-.08,pl),d(-.12,Bt-.08,-.094,Bt-.12,rr),d(-.094,Bt-.12,.094,Bt-.12,kd),d(.094,Bt-.12,.12,Bt-.08,rr),d(.12,Bt-.08,.12,Bt+.12,pl),d(-.122,Bt-.047,-.122,Bt-.026,8045263,2),d(.122,Bt-.047,.122,Bt-.026,8045263,2);for(let g of[-1,1])d(.052*g,Bt-.122,.067*g,Bt-.122,fl);let p=a.mesh(e,i);p.renderOrder=-4,s.push({s:r+3,screen:h,metalMesh:p,floorMesh:l})}return r=>{for(let a of s){let o=Math.abs((a.s-r+xt*1.5)%xt-xt/2);a.metalMesh.visible=a.floorMesh.visible=o<32,a.screen.visible=o<21}}}function ml(i,e,t,n=28,s=3,r=0){let a=e;function o(c,l){let h=Math.min(a.length-2,c|0),u=c-h,d=a[h][l],p=a[h+1][l],g=(p-a[Math.max(0,h-1)][l])*.5,x=(a[Math.min(h+2,a.length-1)][l]-d)*.5;return d+(g+(3*(p-d)-2*g-x+(2*(d-p)+g+x)*u)*u)*u}i.grid(n,s*(a.length-1),(c,l)=>{let h=l*(a.length-1),u=o(h,0),d=o(h,1),p=o(h,2),g=o(h,3);i.point(Y(u,d+p*Math.cos(c*wt),g*Math.sin(c*wt)),t,l,c,r)},!0)}function Gt(i,e,t,n=1,s=5){i.grid(s,e.length-1,(r,a,o,c)=>{let[l,h,u,d,p,g]=e[c],x=Y(l+(d-l)*r,h+(p-h)*r,u+(g-u)*r);Math.abs(u)+Math.abs(g)<.005?x.z+=.005*Math.sin(r*Math.PI)*(1-a):x.y+=.009*Math.sin(r*Math.PI)*(1-a),i.point(x,typeof t=="function"?t(r,a,c):t,r,a,n)})}function gl(i,e,t,n,s,r=1,a=!0){let o=c=>Y(e,t,(n+c*s)*r);a&&i.oval(o(-.18),s*1.27,s*1.18,s*.62,1386291,a?10:5,a?5:3,2),i.oval(o(.12),s*.96,s*.91,s*.55,12493410,a?10:5,a?5:3,2),i.oval(o(.39),s*.685,s*.66,s*.48,132370,a?10:5,a?5:3,2),a&&i.oval(Y(e-s*.23,t+s*.28,(n+.82*s)*r),s*.18,s*.16,s*.11,16120831,7,4,3)}function Gd(i=!0){let e=new at,t=i?4682896:6720413;ml(e,i?[[-.5,-.002,.001,.014],[-.499,0,.023,.061],[-.485,.002,.044,.096],[-.446,.004,.066,.119],[-.38,.004,.079,.126],[-.3,.005,.091,.123],[-.206,.006,.094,.106],[-.07,.007,.09,.085],[.04,.007,.079,.066],[.14,.004,.063,.05],[.265,.003,.036,.024],[.338,.006,.024,.016],[.376,.011,.021,.014],[.405,.022,.005,.003]]:[[-.5,.002,.002,.002],[-.485,.003,.018,.024],[-.445,.004,.034,.042],[-.39,.005,.053,.056],[-.32,.004,.063,.062],[-.235,.004,.069,.064],[-.13,.002,.071,.06],[.05,0,.058,.044],[.18,.003,.041,.029],[.27,.007,.024,.014],[.323,.013,.014,.01],[.361,.021,.002,.001]],t,28,3);let n=i?.03:-.095;function s(o,c,l,h){Gt(e,[[o,c,0,o+l,c-.016,0],[o+.18*l,c+.4*h,0,o+.78*l,c+.22*h,0],[o+.51*l,c+.83*h,0,o+.75*l,c+.6*h,0],[o+.67*l,c+h,0,o+.735*l,c+.98*h,0]],t)}s(n-.064,i?.08:.058,.147,i?.103:.121),s(.235,.03,.074,.043),Gt(e,[[.213,-.029,0,.295,-.015,0],[.261,-.06,0,.284,-.047,0]],t);let r=i?.36:.32,a=i?.183:.19;Gt(e,[[r-.028,.003,0,r+.04,.006,0],[r-.002,.049,0,r+.04,.047,0],[r+.036,.108,0,r+.067,.085,0],[.46,a-.015,0,.469,a-.037,0],[.5,a,0,.491,a-.013,0]],t),Gt(e,[[r-.034,.012,0,r+.049,.01,0],[r-.012,-.025,0,r+.033,-.02,0],[r+.041,-.1,0,r+.058,-.084,0],[r+.089,-.139,0,r+.082,-.122,0]],t);for(let o of[-1,1]){let c=o*(i?.092:.053);Gt(e,[[-.263,-.024,c*.78,-.099,-.032,c*.64],[-.228,-.053,c*1.43,-.123,-.058,c*1.45],[-.16,-.108,c+o*.12,-.077,-.114,c+o*.118],[-.091,-.168,c+o*.19,-.041,-.155,c+o*.174],[-.015,-.19,c+o*.209,-.025,-.187,c+o*.201]],t),Gt(e,[[.078,-.022,.032*o,.182,-.018,.035*o],[.135,-.055,.081*o,.177,-.05,.074*o],[.195,-.074,.098*o,.184,-.066,.093*o]],t),gl(e,i?-.443:-.428,i?.004:.005,i?.118:.048,i?.009:.01,o);for(let l=0;l<5;l++){let h=i?-.334+l*.019:-.303+l*.013,u=i?.126-(h+.35)*.083:.065,d=i?.045:.029;e.tube([Y(h+.008,d+.01,(u-.016)*o),Y(h+.001,d*.62,(u-.003)*o),Y(h,0,u*o),Y(h+.007,-d*.72,(u-.009)*o),Y(h+.013,-d,(u-.017)*o)],[.001,.0024,.0026,.002,8e-4],1256769,5,2)}i||e.tube([Y(-.484,-.012,.014*o),Y(-.455,-.016,.035*o),Y(-.428,-.017,.041*o),Y(-.4,-.011,.054*o)],[5e-4,.0026,.002,4e-4],1320505,5,2)}if(i){let o=Array.from({length:25},(c,l)=>{let h=(l/24-.5)*2;return Y(-.502+.064*Math.pow(h,4),-.004-.014*h*h,h*.115)});e.tube(o,.0045,465190,8,2),e.tube(o.map(c=>c.clone().add(Y(.001,-.005,0))),.0024,10137256,6,2)}return e.geometry()}function p_(){let i=new at,e=2440272;ml(i,[[-.177,.003,.002,.03],[-.14,0,.039,.077],[-.076,0,.052,.112],[.02,0,.046,.12],[.122,.004,.024,.056],[.19,.006,.008,.016],[.23,.008,.003,.003]],e);for(let t of[-1,1]){let n=[[-.148,0,.063*t,.205,.01,.016*t],[-.112,.007,.156*t,.14,.003,.151*t],[-.06,.013,.256*t,.104,.013,.242*t],[.02,.018,.366*t,.088,.022,.367*t],[.096,.014,.474*t,.119,.015,.469*t],[.134,.003,.507*t,.136,.004,.506*t]];Gt(i,n,e,1,16),i.tube([Y(-.122,.005,.087*t),Y(-.164,-.012,.082*t),Y(-.206,-.03,.067*t),Y(-.249,-.041,.05*t)],[.027,.023,.016,.002],e,10,1),gl(i,-.137,.004,.106,.009,t);for(let s=0;s<5;s++){let r=-.107+.023*s;i.tube([Y(r,-.043,t*.023),Y(r+.012,-.039,t*.077),Y(r+.011,-.019,t*.11)],[.001,.003,1e-4],3294805,5,2)}}return i.tube([Y(.161,.003,0),Y(.272,.007,0),Y(.424,0,.015),Y(.59,-.012,.016)],[.008,.004,.002,5e-4],e,6,1),Gt(i,[[.101,.02,0,.178,.011,0],[.142,.063,0,.157,.04,0]],e),i.tube([Y(-.16,-.003,-.07),Y(-.174,-.003,0),Y(-.16,-.003,.07)],.007,923682,8,2),i.geometry()}function m_(){let i=new at,e=2708087,t=16764240;ml(i,[[-.5,0,.003,.004],[-.437,.005,.053,.042],[-.32,.006,.098,.072],[-.16,.003,.121,.091],[0,0,.098,.068],[.18,0,.046,.033],[.31,0,.018,.015],[.38,0,.012,.009]],14740982,22),Gt(i,[[-.22,.11,0,-.15,.114,0],[-.16,.19,0,-.04,.1,0]],e);for(let n of[-1,1]){gl(i,-.399,.013,.055,.016,n),Gt(i,[[-.296,.002,.073*n,-.24,-.03,.08*n],[-.168,-.008,.127*n,-.139,-.05,.131*n],[.033,-.048,.194*n,.033,-.049,.194*n]],e),Gt(i,[[.01,.092*n,0,.133,.057*n,0],[.175,.149*n,0,.175,.149*n,0]],t);for(let s=0;s<6;s++){let r=.155+.03*s,a=n*(.051-.007*s);Gt(i,[[r,a,0,r+.027,a-.007*n,0],[r+.027,a+.018*n,0,r+.027,a+.018*n,0]],t,1,2)}Gt(i,[[.34,0,0,.418,0,0],[.372,.057*n,0,.422,.057*n,0],[.426,.114*n,0,.454,.114*n,0],[.5,.171*n,0,.5,.171*n,0]],e)}return i.geometry()}function g_(i){let e=new at,t=i===4,n=i===5,s=i===6,r=[0,0,0,16765975,16774869,16741677,2253292,9485004][i],a=t?.334:n?.144:s?.222:i===7?.105:.275,o=n?.061:.09;ml(e,[[-.5,-a*.23,.015,.015],[-.421,-a*.075,a*.34,o*.52],[-.344,.002,a*.65,o*.74],[-.22,.015,a*.94,o*.97],[-.081,.016,a,o],[.08,0,a*.94,o*.84],[.19,0,a*.65,o*.68],[.263,.008,a*.28,o*.4],[.314,.008,a*.17,o*.187]],r,10,1);let c=s?16768531:r,l=16737082;for(let h of[-1,1]){let u=n?.177:.197;Gt(e,[[.283,0,0,.422,0,0],[.282,h*.032,0,.433,h*u*.46,0],[.463,h*u*.917,0,.468,h*u*.8,0],[.5,h*u,0,.496,h*u,0]],c,1,4),i!==7&&Gt(e,[[-.304,a*.59*h,0,.119,a*.41*h,0],[-.16,a*1.08*h,0,.29,a*.5*h,0],[-.045,a*1.29*h,0,.242,a*.785*h,0],[.066,a*1.25*h,0,.176,a*1.01*h,0]],n?l:r,1,4),i!==7&&Gt(e,[[-.202,-.014,o*.94*h,-.182,-a*.29,o*.92*h],[-.072,-.048,o*1.46*h,.03,-a*.56,o*1.29*h],[.041,-.064,o*1.63*h,.05,-.092,o*1.6*h]],s?1586317:$t(r,.83),2,3),i!==7&&gl(e,-.338,a*.226,o*.727,n?.027:.034,h,!1)}return t&&Gt(e,[[-.164,.274,0,.071,.39,0],[-.09,.441,0,.011,.482,0],[.076,.581,0,.115,.58,0],[.267,.608,0,.279,.601,0],[.536,.551,0,.537,.55,0]],16775659,2),e.geometry()}var x_=Zn+`
attribute vec3 color;
attribute float kind;
uniform float species,phase;
varying vec3 local;
void main(){
 vec3 p=position,n=normal;
 local=p;tint=color;id=kind;st=uv;
 float speed=species<2.?(species==0.?1.23:2.19):4.7;
 float amt=species<2.?.158:.203;
 if(species==8.){speed=3.3;amt=.112;}
 float ph=phase+time*speed-5.2*p.x;
 if(species==2.){
   float a=time*1.45+phase-abs(p.z)*3.6-1.6*p.x;
   p.y+=sin(a)*.216*pow(2.*abs(p.z),1.77);
   p.z*=1.-.17*abs(sin(a))*abs(p.z)*2.;
   p.z+=pow(max(0.,p.x-.17),2.)*.27*sin(time*1.73-4.*p.x);
 }else{
   float flex=pow(max(0.,p.x+.5),2.48);
   p.z+=sin(ph)*amt*flex+.012*sin(ph+2.)*(.5-p.x);
   n.x-=(2.48*pow(max(0.,p.x+.5),1.48)*sin(ph)-flex*5.2*cos(ph))*amt*n.z;
 }
 #ifdef USE_INSTANCING
 vec4 world=modelMatrix*instanceMatrix*vec4(p,1.);
 nrm=mat3(modelMatrix*instanceMatrix)*n;
 #else
 vec4 world=modelMatrix*vec4(p,1.);
 nrm=mat3(modelMatrix)*n;
 #endif
 pos=world.xyz;
 gl_Position=projectionMatrix*viewMatrix*world;
}`,__=Jt+`
uniform float species,preview;
varying vec3 local;
float spots(vec2 uv){
 vec2 c=floor(uv);
 vec2 off=fract(vec2(.895,.785)*dot(c,vec2(.721,1.73)));
 float d=length(fract(uv)-.5+.52*(off-.5));
 return 1.-smoothstep(.129,.211,d);
}
void main(){
 vec3 dir=normalize(pos-cameraPosition), n=normalize(nrm);
 n=faceforward(n,dir,n);
 float dist=distance(pos,cameraPosition);
 vec3 c=tint;
 vec3 p=local;
 float x=p.x,y=p.y,z=abs(p.z);
 if(id<1.9){
   if(species<2.){
     float salt=noise3(vec2(x+y*.6,z+y)*3.4);
     float h=y+.006*sin(32.*x)+.012*(salt-.5);
     float belly=1.-smoothstep(-.045,-.029,h);
     if(id>.5)belly=step(n.y,-.35)*.82;
     c*=.72+salt*.45;
     if(species==0.){
       float a=abs(atan(y,z));
       vec2 uv=vec2((x+.006*sin(a*6.+x*3.))*36.,a*3.45);
       if(id>.5)uv=vec2(x,y+z)*33.;
       float marks=spots(uv+vec2(.18*sin(44.*x),.17*sin(84.*z)));
       float bands=pow(abs(sin(x*57.+.53*sin(8.*a))),22.)*.17;
       c=mix(c,vec3(.88,.93,.895),marks*.91+bands);
       c*=.835+.148*smoothstep(-.28,.12,x);
     }else{
       c*=.85+.23*(1.-smoothstep(-.002,.055,y));
       if(id>.5&&(y>.13||y<-.106||z>.20))c*=.26;
     }
     c=mix(c,vec3(.71,.79,.8),belly);
     if(species==0.&&id>.5)c*=.84;
   }else if(species==2.){
     if(n.y<-.02&&x<.205){
       c=mix(vec3(.889,.95,.96),c,smoothstep(.32,.5,z)*.9);
       c*=1.-.51*spots(vec2(x,z)*39.)*(1.-smoothstep(.06,.154,z))*smoothstep(-.02,.04,x);
     }else c*=1.+(1.-smoothstep(.04,.18,z))*.28;
   }else{
     if(species==8.&&id<.5){
       float line=y-.012*cos(6.*x);
       c=mix(c,vec3(.05,.18,.35),smoothstep(-.011,.054,line));
       c=mix(c,vec3(.98,.79,.38),.7*(1.-smoothstep(.001,.006,abs(line)))*smoothstep(-.36,-.25,x));
     }
     if(species==4.){
       float f=x+.24*y*y-.24*y;
       if(abs(f+.295)<.072||abs(f-.002)<.096||x>.301)c=vec3(.044,.066,.104);
       else if(f>.075||f<-.433)c=vec3(1.,.74,.045);
     }
     if(species==6.&&x<.28){
       float f=length((vec2(x,y)-vec2(.03,.018))*vec2(1.,2.04));
       if((y>.115&&y<.18)||abs(f-.191)<.044||(x>.12&&y>-.1&&y<.09))c=vec3(.026,.061,.143);
     }
     if(species==3.)c*=vec3(1.12,1.03+.23*y,.72+abs(y));
     if(species==5.)c=mix(c,vec3(1.,.69,.396),(1.-smoothstep(-.14,.0,y)));
     if(id>.5)c*=.95+.07*sin(st.x*57.);
   }
 }
 float ndot=sat(dot(n,normalize(vec3(-.45,.76,.33))));
 float rim=pow(sat(1.-abs(dot(dir,n))),3.6);
 float ca=caustic(pos);
 vec3 lit=(vec3(.365,.48,.565)+max(.0,n.y)*vec3(.32,.31,.29)+ndot*.24);
 lit+=max(0.,-n.y)*vec3(.085,.128,.177);
 lit+=ca*(.13+.61*ndot);
 if(species>=3.)lit+=.295;
 if(preview>.5)lit+=.18;
 vec3 col=c*lit+rim*vec3(.18,.28,.29);
 col+=vec3(.75,.9,1.)*pow(sat(dot(reflect(dir,n),normalize(vec3(-.2,1.,-.3)))),34.)*.36;
 if(id>2.9)col=c;
 if(preview<.5)col=underwater(col,pos,dist);
 gl_FragColor=vec4(col,1.);
}`;function Wd(i){let e=on(1492),t=[Gd(),Gd(!1),p_(),...Array.from({length:5},(x,m)=>g_(m+3)),m_()],n=t.map((x,m)=>Pt({...ht,species:{value:m},phase:{value:m===8?2.4:e()*6}},x_,__)),s=[],r=[],a=[],o=new Rt,c=(x,m,f,w)=>{let b=new pt(t[x],n[x]);i.add(b),b.scale.setScalar(m),b.userData={species:x,base:w},s.push(b),r.push({path:f,mesh:b,base:w})};function l(x,m,f,w,b,_,E,C){c(x,m,T=>{let A=b+T*_;return Lt(f+C*(1-Math.cos(A))+(x===0?3.4*Math.sin(A):0),E*Math.sin(A),w+.29*Math.sin(A*2.5))},f)}function h(x,m,f,w,b,_,E,C,T){c(x,m,A=>{let v=A*T+_;return Lt(f+E*Math.sin(v),w+C*Math.cos(v),b+.38*Math.sin(1.7*v))},f)}l(0,8.8,7.56,5.99,.014,-.049,10.1,6.2),l(2,5.7,15.1,5.32,-.78,.097,8.7,9),h(1,3.25,7.2,-6.42,3.34,-.15,8,1.8,-.144),h(2,3.83,10.85,6.84,4.16,-.86,6,2.15,.14);for(let x=24;x<144;x+=24){let m=x===48;l(m?2:1,m?7.4:4.5,x+7.8,m?5.87:5.4,.07,-.083,9.4,6.4),l(x===96?2:1,4.8,x+11.4,6.15,1.87,.098,9,5.6),h(1,3.32,x+6,-6.56,3.32,e(-2,2),9,2,-.145),h(2,4.31,x+7,7.2,4.02,e(1,5),7,1.55,.103)}function u(x,m,f,w,b,_,E,C=e(-2,2),T=e(.15,.25)){let A=new On(t[x],n[x],m);i.add(A),A.frustumCulled=!0,A.userData={species:x,base:f};let v=Array.from({length:m},()=>({offset:e(-_,_),level:e(-1,1)*_*.58,scale:E*e(.74,1.21),alpha:e(0,6),distance:e(-.72,.72)}));a.push({batch:A,members:v,s:f,x:w,h:b,phase:C,rate:T,kind:x})}for(let x=0;x<xt;x+=12){let m=x/12%2?1:-1;u(3,7,x+6.27,m*5.16,2.08,1.34,.535,0,-.22),u(4,4,x+6.42,-m*4.7,2.26,1.28,.651,.18,.18),u(6,5,x+7.89,-m*5.09,1.69,1.5,.58),u(5,17,x+7.82,m*5.27,2.35,2.27,.299),u(5,11,x+5.8,-m*5.13,2.55,1.13,.29,0,-.24),u(7,32,x+10,m*9.35,5.7,2.29,.381,0,.16)}let d=[-1,1].map((x,m)=>{let f=m?6:3,w=new On(t[f],n[f],12);return w.userData={species:f,base:141},i.add(w),s.push(w),{sign:x,mesh:w}}),p=s.concat(a.filter(x=>x.kind<7).map(x=>x.batch));function g(x,m){for(let{mesh:f,sign:w}of d)if(f.visible=Math.abs(nn(141-m+xt/2)-xt/2)<19,!!f.visible){for(let b=0;b<f.count;b++){let _=x*.32+b*1.73+w,E=T=>ll(5.3+2.6*Math.sin(T)+.48*Math.sin(b*43),w*(3.1+.59*Math.cos(T)+.32*Math.sin(b)),3.08+1.06*Math.sin(T)+.45*Math.cos(b*3)+.22*Math.sin(3*T));o.position.copy(E(_));let C=E(_+.01).sub(o.position).normalize();o.rotation.set(0,Math.atan2(C.z,-C.x),-Math.asin(C.y),"YZX"),o.scale.setScalar(.38+.08*Math.sin(b*43)),o.updateMatrix(),f.setMatrixAt(b,o.matrix)}f.instanceMatrix.needsUpdate=!0,f.boundingSphere=null}for(let{mesh:f,path:w,base:b}of r){if(f.visible=Math.abs(nn(b-m+xt/2)-xt/2)<32,!f.visible)continue;let _=w(x),E=w(x+.02).sub(_).normalize(),C=He((5.4-Math.abs(gi(_)))/2.1)*He((mi(_)-.5)/2.5)*He((14-mi(_))/2);_.y+=C*Math.max(0,4.6-_.y),f.position.copy(_),f.rotation.set(.08*Math.sin(x*.81+b),Math.atan2(E.z,-E.x),-Math.asin(E.y),"YZX")}for(let{batch:f,members:w,s:b,x:_,h:E,phase:C,rate:T}of a){if(f.visible=Math.abs(nn(b-m+xt/2)-xt/2)<19,!f.visible)continue;let A=C+x*T;for(let v=0;v<w.length;v++){let{offset:M,level:I,scale:z,alpha:U,distance:N}=w[v],G=A+M*.19,H=b+Math.sin(G)*3.46+M+.14*Math.cos(x+U),Z=_+Math.sign(_)*(.79*(1-Math.cos(G))+N+.16*Math.sin(x+U));o.position.copy(Lt(H,Z,Math.max(1.14,E+I+.155*Math.sin(1.1*x+U)+.28*Math.cos(A*3))));let V=mi(o.position);if(V>2&&V<13.4){let ee=He((4.5-Math.abs(gi(o.position)))/2.15)*He((V-2)/2)*He((13.4-V)/1.5);o.position.y+=ee*Math.max(0,3.94-o.position.y)}let Q=Math.atan2(-3.46*Math.cos(G),-Math.sign(_)*.79*Math.sin(G));o.rotation.set(.06*Math.cos(U+x*3),-ln(H)+Q+(T<0?Math.PI:0)+.22*Math.sin(x+U),.18*Math.sin(U+x*1.28),"YZX"),o.scale.setScalar(z),o.updateMatrix(),f.setMatrixAt(v,o.matrix)}f.instanceMatrix.needsUpdate=!0,f.boundingSphere=null}}return{update:g,all:p,materials:n,geometries:t}}function Xd(i,e){let t,n,s=!1;function r(){t=new AudioContext,n=t.createGain(),n.gain.value=0,n.connect(t.destination);let o=t.createBuffer(2,t.sampleRate*7,t.sampleRate);for(let c=0;c<2;c++){let l=o.getChannelData(c);for(let h=0;h<l.length;h++)l[h]=Math.random()*2-1}for(let[c,l,h,u]of[[175,.68,.1,46],[560,.086,.064,215],[1180,.035,.124,160]]){let d=t.createBufferSource(),p=t.createBiquadFilter(),g=t.createGain();d.buffer=o,d.loop=!0,p.type="lowpass",p.frequency.value=c,p.Q.value=.5;let x=t.createOscillator(),m=t.createGain();x.frequency.value=h,m.gain.value=u,x.connect(m).connect(p.frequency),x.start(),g.gain.value=l,d.connect(p).connect(g).connect(n),d.start(0,Math.random()*6)}}async function a(){t||r(),s=!s,await t.resume(),n.gain.setTargetAtTime(s?.78:0,t.currentTime,.14),i.setAttribute("aria-pressed",s),i.querySelector("use").setAttribute("href",s?"#sound":"#mute"),e()}return i.onclick=a,document.addEventListener("visibilitychange",()=>{t&&(document.hidden?t.suspend():s&&t.resume())}),a}var Ke=i=>document.querySelector(i);function qd(i,e,t,n){let s=Ke("#panel"),r=Ke("#panelTitle"),a=Ke("#content"),o=Ke(".back"),c=Ke("#shortcut"),l=Ke("#sit"),h=Ke("#label"),u=Ke("#veil"),d=new Set,p=new Map,g=null,x=0,m,f=null,w=0,b=0,_=-1,E=null,C,T=0,A={forward:0,right:0,angle:0,up:0,boost:!1,paused:!1,open:!1};function v(B,K,me=K){B.setAttribute("aria-label",K),B.title=me}let M=Ke("#audio");function I(){v(M,M.getAttribute("aria-pressed")==="true"?Me.mute:Me.sound)}let z=Xd(M,I);function U(){if(_<0)return;let B=_===3;c.querySelector("span").textContent=B?Me.tunnel:Me.lounge,v(c,B?Me.leave:Me.enter),v(Ke("#prev"),Me.previous,Me.zones[(_+3)%4]),v(Ke("#next"),Me.next,Me.zones[(_+1)%4]),Ke("#number").textContent=Me.zone+" 0"+(_+1),Ke("#place").textContent=Me.zones[_]}function N(B,K=!1){let me=B===null?3:Math.floor(nn(B+24)/48);if(me===_&&A.passage===K)return;A.passage=K,_=me;let We=_===3;We||(x=_),document.body.classList.toggle("in-lounge",We),c.querySelector("use").setAttribute("href",We?"#arch":"#sofa"),l.hidden=!We||K,Ze(!1),U()}let G=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","KeyQ","KeyE"];function H(){let B=(K,me)=>Number(d.has(K)||d.has(me)||p.has(K)||p.has(me));A.forward=B("KeyW","ArrowUp")-B("KeyS","ArrowDown")+b,A.right=B("KeyD","ArrowRight")-B("KeyA","ArrowLeft")+w,A.boost=B("ShiftLeft","ShiftRight"),A.turn=B("KeyE")-B("KeyQ");for(let[K,me]of[...document.querySelectorAll(".hints kbd")].entries())me.classList.toggle("on",!!B("Key"+me.textContent,["ArrowUp","ArrowLeft","ArrowDown","ArrowRight"][K]))}function Z(){g=null,w=b=0,H()}function V(){p.clear(),d.clear(),f=null,E=null,h.hidden=!0,Z()}function Q(){A.angle=0,A.up=0,e(null),V()}function ee(B){clearTimeout(C),V(),u.classList.add("cover"),C=setTimeout(()=>{s.open&&s.close(),A.angle=0,A.up=0,e(B),_=-1,N(B===3?null:B*48),requestAnimationFrame(()=>requestAnimationFrame(()=>u.classList.remove("cover")))},190)}Ke("#prev").onclick=()=>ee((_+3)%4),Ke("#next").onclick=()=>ee((_+1)%4),Ke("#center").onclick=Q,c.onclick=()=>ee(_===3?A.passage?0:x:3);function ge(){clearTimeout(m),document.body.classList.remove("quiet"),A.seated&&(m=setTimeout(()=>{A.seated&&!s.open&&!f&&(document.body.classList.add("quiet"),h.hidden=!0,E=null)},4500))}function Pe(){let B=A.seated?Me.stand:Me.sit;l.querySelector("span").textContent=B,v(l,B,B+" (F)")}function Ze(B){A.seated=B,Pe(),l.querySelector("use").setAttribute("href",B?"#arise":"#sofa"),document.body.classList.toggle("seated",B),ge()}function Be(){_!==3||A.passage||s.open||(V(),A.up=A.angle=0,Ze(n()),i.focus({preventScroll:!0}))}l.onclick=Be;for(let B of["pointerdown","pointermove","pointerup","keydown","focusin"])document.addEventListener(B,()=>{A.seated&&ge()},{passive:!0});let X=Ke("#full");document.fullscreenEnabled||(X.hidden=!0),X.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{X.hidden=!0}};function ce(){X.querySelector("use").setAttribute("href",document.fullscreenElement?"#min":"#max"),v(X,document.fullscreenElement?Me.exit:Me.full)}document.addEventListener("fullscreenchange",ce);function ae(){i.setAttribute("aria-label",Me.canvas),Ke("nav").setAttribute("aria-label",Me.controls),v(Ke("#language"),Me.language,Me.language+" \xB7 "+Me.name),v(Ke("#help"),Me.help,Me.help+" (H)"),v(Ke("#center"),Me.face,Me.face+" (R)"),v(Ke("#guide"),Me.guide,Me.guide+" (G)"),v(o,Me.all),v(Ke(".close"),Me.close),Ke("#guide span").textContent=Me.guide,Ke("#move").textContent=Me.move,Ke("#drag").textContent=Me.drag,I(),ce(),Pe(),U()}ae();let Re=B=>window.pelagiaFiles?.[B+".webp"]||B+".webp",Ie=B=>'<svg><use href="#'+B+'"/></svg>';function Fe(B,K,me=!1){V(),r.textContent=B,a.innerHTML=K,o.hidden=!me,s.open||s.showModal(),A.open=!0,s.scrollTop=0,Ke(".close").focus({preventScroll:!0})}s.addEventListener("close",()=>{A.open=!1,V(),i.focus({preventScroll:!0})}),s.addEventListener("click",B=>{if(B.target!==s)return;let K=s.getBoundingClientRect();(B.clientX<K.left||B.clientX>K.right||B.clientY<K.top||B.clientY>K.bottom)&&s.close()}),Ke(".close").onclick=()=>s.close(),Ke("#language").onclick=()=>{let B=document.documentElement.lang;Fe(Me.language,'<div class="languages">'+Array.from(Di,([K,me])=>`<button type="button" class="choice" lang="${K}" aria-pressed="${K===B}">${me.name}${K===B?Ie("check"):""}</button>`).join("")+"</div>"),a.querySelectorAll(".choice").forEach(K=>{K.onclick=()=>{Zr(K.lang),ae(),s.close()}}),a.querySelector('[aria-pressed="true"]').focus()};function mt(B){let{name:K,range:me,diet:We,fact:ut}=Me.fish[B];Fe(Me.guide,`<div class="detail">
      <img src="${Re(B)}" alt="">
      <h3>${K}</h3><em lang="la">${fd[B]}</em>
      <p>${ut}</p>
      <dl>
        <div><dt>${Me.range}</dt><dd>${me}</dd></div>
        <div><dt>${Me.diet}</dt><dd>${We}</dd></div>
      </dl>
    </div><button class="primary">${Me.back}</button>`,!0),Ke(".primary").onclick=()=>s.close()}function qe(){Fe(Me.guide,Me.fish.map(({name:B},K)=>`<button class="row"><img src="${Re(K)}" alt=""><span>${B}</span>${Ie("right")}</button>`).join("")),a.querySelectorAll(".row").forEach((B,K)=>B.onclick=()=>mt(K))}function P(){let B=Me.instructions;Fe(Me.help,`<div class="how">
      <p>${B.intro}</p>
      <div class="desk"><b>${B.walk}</b><span class="keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> ${B.arrows}</span></div>
      <div class="desk"><b>${B.look}</b><span>${B.pan}</span></div>
      <div class="desk"><b>${B.turn}</b><span class="keys"><kbd>Q</kbd><kbd>E</kbd></span></div>
      <div class="desk"><b>${Me.face}</b><kbd>R</kbd></div>
      <div class="desk"><b>${B.faster}</b><span>${B.hold.replace("{key}","<kbd>Shift</kbd>")}</span></div>
      <div class="desk"><b>${B.pause}</b><kbd>${B.space}</kbd></div>
      <div class="touch"><b>${B.walk}</b><br>${B.touchWalk}</div>
      <div class="touch"><b>${B.look}</b><br>${B.touchLook}</div>
      <div class="plain"><b>${Me.zones[3]}</b><br>${B.lounge}</div>
      <div class="plain">${B.passage}</div>
      <div class="plain">${B.fish}</div>
    </div><button class="primary">${Me.entrance}</button>`+(window.pelagiaFiles?"":`<a href="Pelagia.html" download="Pelagia.html">${Me.download}</a>`)),Ke(".primary").onclick=()=>ee(0)}Ke("#guide").onclick=qe,o.onclick=qe,Ke("#help").onclick=P,addEventListener("keydown",B=>{if(!(B.altKey||B.metaKey||B.ctrlKey)){if(s.open){!B.repeat&&(B.code==="KeyG"||B.code==="KeyH")&&s.close();return}G.includes(B.code)?(B.preventDefault(),d.has(B.code)||(d.add(B.code),B.code.startsWith("Shift")||p.set(B.code,.12),H())):B.repeat||(B.code==="KeyF"&&Be(),B.code==="KeyG"&&qe(),B.code==="KeyH"&&P(),B.code==="KeyM"&&z(),B.code==="KeyR"&&Q(),B.code==="Space"&&!B.target.closest("button")&&(B.preventDefault(),A.paused=!A.paused))}}),addEventListener("keyup",B=>{d.delete(B.code)&&H()}),addEventListener("blur",V),document.addEventListener("visibilitychange",V);function st(B){let K=B.clientX-g.x,me=B.clientY-g.y,We=Math.hypot(K,me),ut=He(Math.min(innerWidth,innerHeight)*.12,38,66),R=He((We-5)/(ut-5))/Math.max(We,1);w=K*R,b=-me*R,g.moved||(g.moved=We>6),H()}function Ae(B){let K=t(B.clientX,B.clientY);K==="sofa"?Be():K>=0&&mt(K)}i.onpointerdown=B=>{if(B.button!==0)return;if(B.pointerType==="touch"&&!A.seated&&B.clientX<Math.min(innerWidth*.49,295)&&B.clientY>innerHeight*.54&&!g){g={id:B.pointerId,x:B.clientX,y:B.clientY,moved:!1},i.setPointerCapture(B.pointerId);return}f||(i.focus({preventScroll:!0}),i.setPointerCapture(B.pointerId),f={x:B.clientX,y:B.clientY,id:B.pointerId,length:0},h.hidden=!0,E=null)},i.onpointermove=B=>{if(g?.id===B.pointerId)return st(B);if(!f){B.pointerType==="mouse"&&!s.open&&(E=[B.clientX,B.clientY]);return}if(f.id!==B.pointerId)return;let K=B.clientX-f.x,me=B.clientY-f.y;f.length+=Math.abs(K)+Math.abs(me),f.x=B.clientX,f.y=B.clientY;let We=2.36/Math.max(440,Math.min(innerHeight,innerWidth));A.angle-=K*We,A.up+=me*We*(A.seated?.7:1)},i.onpointerup=B=>{if(g?.id===B.pointerId){let K=!g.moved;Z(),K&&Ae(B);return}!f||f.id!==B.pointerId||(f.length<7&&Ae(B),f=null)},i.onpointercancel=i.onlostpointercapture=B=>{g?.id===B.pointerId&&Z(),f?.id===B.pointerId&&(f=null)},i.onpointerleave=()=>{h.hidden=!0,E=null};function $e(B){if(!E||s.open||B<T)return;T=B+145;let[K,me]=E,We=t(K,me);h.hidden=We<0,i.style.cursor=We<0?"grab":"pointer",(We==="sofa"||We>=0)&&(h.textContent=We==="sofa"?Me.sit:Me.fish[We].name,h.style.left=He(K+13,8,innerWidth-h.offsetWidth-9)+"px",h.style.top=He(me+20,9,innerHeight-h.offsetHeight-10)+"px")}function Te(B){for(let[K,me]of p)me>B?p.set(K,me-B):(p.delete(K),H())}return{state:A,hover:$e,updateZone:N,processTaps:Te}}var Yd=document.querySelector("canvas"),gs=new Ji,Et=new Vt(68,1,.045,175),Jd=matchMedia("(prefers-reduced-motion: reduce)").matches,ps=new Or;ps.far=65;Et.rotation.order="YXZ";var _l,vl,or,Fi,Kd,Ni,kt=!1,jt=!1,bt=null,St=Y(),Rn=Vc(1),sh,Oi=0,na=new Vt,sa=()=>kt&&tr(St)>=.32,yl=Qs+Math.PI,jd=i=>ll(tr(i),Tn-i.z,i.y);function v_(i){St.set(-et.halfWidth-mi(i),Li.y,Tn-gi(i))}var Wt=0,ar=0,_t=0,sn=.168,ia=0,nh=0,Kn=0,jn=0,ms=1;function y_(){return innerWidth/innerHeight<.78?-1.95:0}function Qd(i){i!==null&&(Oi=0,kt=i===3,bt=null,jt=!1,kt?St.copy(Li):(Wt=nn(i*48+y_()),ar=0),nh=0,ia=0,ht.gallery.value=kt?1:0),Kn=jn=_t=0,bl(),sn=kt?Rn.pitch:.168,sa()&&(_t=-Math.PI/2,sn=0)}function M_(){Qd(3),St.set(-et.halfWidth-$n+.06,Li.y,Tn+.68),_t=Math.PI/2-.5,sn=.065,bl()}function b_(){if(!kt||bt||tr(St)>-.43)return jt;Kn=jn=0,jt=!jt;let i=Math.atan2(Math.sin(_t),Math.cos(_t)),e=Math.abs(i)<=rl;return bt={from:St.clone(),to:jt?Y(0,Yr.y,Yr.z):Y(0,Li.y,et.sofa-1.17),angle:i,keepView:e,pitch:sn,age:0,duration:Jd?0:jt?.84+.36*Math.abs(Math.sin(_t*.5)):.59},jt}function bl(){let i=Et.aspect;Rn=Vc(i);let e=He(71-(i-1.6)*12+Math.max(0,.95-i)*26,68,99);Et.fov=kt?Xr.lerp(Rn.fov,e,He(tr(St)/er)):e,Et.updateProjectionMatrix()}function Ml(){Et.aspect=innerWidth/innerHeight,bl(),jt&&!bt&&(sn=He(sn,Rn.down,Rn.up)),or.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(221e4/(innerWidth*innerHeight)))*ms),or.setSize(innerWidth,innerHeight,!1)}function S_(i,e){ps.setFromCamera({x:i/innerWidth*2-1,y:1-e/innerHeight*2},Et);let t=kt&&!sa();if(t&&!jt&&!bt&&ps.intersectObject(Ni.room.sofa,!1).length)return"sofa";let n=ps.intersectObjects((t?Ni.fish:vl).all.filter(s=>s.visible),!1);return!n.length||t&&!sd(ps.ray.origin,ps.ray.direction)||t&&ps.intersectObject(Ni.wreck,!1)[0]?.distance<n[0].distance?-1:n[0].object.userData.species}function Zd(i,e){let t=-et.halfWidth-i;return t<-.43?rd(i,e):gd(t,e-Tn,Oi)}function $d(i,e,t,n){if(bt){let o=bt.duration?He((bt.age+=i)/bt.duration):1,c=u=>u*u*(3-2*u),l=c(o);St.lerpVectors(bt.from,bt.to,l),St.y=Xr.lerp(bt.from.y,bt.to.y,c(He(jt?(o-.39)/.61:o/.64))),_t=bt.keepView?bt.angle:bt.angle*(1-l);let h=bt.keepView?He(bt.pitch,Rn.down,Rn.up):Rn.pitch;sn=Xr.lerp(bt.pitch,h,l),o===1&&(bt=null)}else if(!jt){let o=Math.max(1,Math.ceil(i*Math.hypot(e,t)/.09));for(let c=0;c<o;c++){let l=St.x+t*i/o,h=St.z-e*i/o;Zd(l,St.z)&&(St.x=l),Zd(St.x,h)&&(St.z=h)}}jt&&!bt&&(sn=He(sn,Rn.down,Rn.up),_t=He(_t,-rl,rl)),(jt||bt)&&(Kn=jn=0,n=0);let s=tr(St);Oi=xd(s,St.z-Tn,Oi,i);let r=s>-.43;Fi.updateZone(null,r),(r||Et.fov!==Rn.fov)&&bl();let a=He(s/Xc);if(r&&(St.y=Li.y+Kr(s)-.04*a),sa()){Et.position.copy(jd(St)),Et.rotation.set(sn,-(_t+yl),0);let o=s>Xc-.1?md(Et.position):null;o&&o.x>=-2.31&&(Wt=o.s,ar=o.x,_t+=yl-ln(Wt),kt=!1,Fi.updateZone(Wt))}else Et.position.copy(St),Et.rotation.set(sn,-_t,0);Et.position.y+=n,Et.updateMatrixWorld()}function ef(i){w_(i);let e=kt&&!sa(),t=kt||Math.abs(Wt-fi)<24||Wt<21;if(sh.update(Oi,t),kt&&(e||Oi>0)&&Ni.fish.update(ia),!e||Oi>0){let n=kt?fi:Wt;vl.update(ia,n),Kd(n),e||_l.cull(n,Et)}ih(e)}function ih(i){let e=kt?fi:Wt;ht.gallery.value=i?1:0,ht.deep.value=i?.08:(1+Math.cos((e-48)*Math.PI/72))**5/32,ht.kelp.value=i?0:(1+Math.cos((e-96)*Math.PI/72))**5/32}function tf(){let i=kt&&!sa(),e=()=>{ih(i),or.render(i?Ni.scene:gs,Et)};if(Oi<=0){e();return}na.copy(Et),i?na.position.copy(jd(Et.position)):na.position.set(St.x,Et.position.y+Kt,St.z),na.rotation.set(sn,-(_t+(i?yl:0)),0,"YXZ"),sh.draw(or,i,na,t=>{ih(!i),i&&_l.cull(fi,t),or.render(i?gs:Ni.scene,t)},e)}function w_(i){let e=Fi.state;e.paused||(ia+=i),ht.time.value=ia;let t=(e.turn||0)+(jt?e.right:0);_t+=e.angle+He(t,-1,1)*i*(jt?.94:1.32);let n=e.up+(jt?e.forward*i*.7:0);sn=He(sn+n,-1.31,kt?Rn.up:1.545),e.up=e.angle=0;let s=1-Math.exp(-19*i),r=(e.boost?4.55:2.58)/Math.max(1,Math.hypot(e.forward,e.right));Kn+=(e.forward*r-Kn)*s,jn+=(e.right*r-jn)*s;let a=Kn*Math.cos(_t)-jn*Math.sin(_t),o=jn*Math.cos(_t)+Kn*Math.sin(_t),c=Math.hypot(Kn,jn);nh+=i*c*4.1;let l=1.6+(Jd?0:.018*He(c*.5)*Math.sin(nh));if(Fi.processTaps(i),kt){$d(i,a,o,l-1.6);return}let h=Math.max(1,Math.ceil(c*i/.09));for(let u=0;u<h;u++){Wt=nn(Wt+i*a/h/(1-ar*al(Wt)));let d=ar+i*o/h;if(d<-2.31&&Math.abs(Wt-fi)<1.5){let p=Lt(Wt,d,l);if(Math.abs(gi(p))<=qc){v_(p),_t+=ln(Wt)-yl,kt=!0,$d((h-u-1)*i/h,Kn*Math.cos(_t)-jn*Math.sin(_t),jn*Math.cos(_t)+Kn*Math.sin(_t),l-1.6);return}}ar=He(d,-2.31,2.31)}Fi.updateZone(Wt),Et.position.copy(Lt(Wt,ar,l)),Et.rotation.set(sn,-(ln(Wt)+_t),0)}var xl=0,eh=0,th=0;document.addEventListener("visibilitychange",()=>{xl=0});function nf(i){let e=xl?(i-xl)/1e3:0;if(xl=i,!document.hidden&&!Fi.state.open&&(ef(Math.min(.17,e)),tf(),Fi.hover(i),e>0&&th++>5&&(eh+=e,th>25))){let t=eh/20;t>.043&&ms>.65&&(ms=Math.max(.65,ms-(t>.095?.35:.12)),Ml()),t<.019&&ms<1&&(ms=Math.min(1,ms+.06),Ml()),eh=th=0}requestAnimationFrame(nf)}async function T_(){Zr(),or=new il({canvas:Yd,antialias:!0,alpha:!1,powerPreference:"high-performance"}),Ml(),addEventListener("resize",Ml),await ad(),ol(gs),Kd=Hd(gs),_l=Dd(gs),vl=Wd(gs),Ni=zd(vl,_l),sh=Sd(gs,Ni.scene),Fi=qd(Yd,Qd,S_,b_),M_(),ef(0),tf(),document.body.classList.add("ready"),requestAnimationFrame(nf)}T_().catch(i=>{console.error(i),document.querySelector(".load").style.display="none",document.querySelector("main").inert=!0;let e=document.createElement("select");for(let[n,s]of Di){let r=new Option(s.name,n);r.lang=n,e.add(r)}e.value=document.documentElement.lang;function t(){document.querySelector("#loading small").textContent=Me.error,e.setAttribute("aria-label",Me.language)}e.onchange=()=>{Zr(e.value),t()},t(),document.querySelector("#loading").append(e)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
