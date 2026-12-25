(()=>{var Fh=0,ec=1,Nh=2;var tc=1,Oh=2,Wn=3,Ln=0,Dt=1,bn=2,ai=0,Xi=1,es=2,nc=3,ic=4,Bh=5,Ti=100,zh=101,kh=102,Vh=103,Hh=104,Gh=200,Wh=201,Xh=202,qh=203,Da=204,Ua=205,Yh=206,Zh=207,$h=208,Jh=209,Kh=210,jh=211,Qh=212,eu=213,tu=214,ho=0,uo=1,fo=2,qi=3,po=4,mo=5,go=6,xo=7,sc=0,nu=1,iu=2,oi=0,su=1,ru=2,au=3,ou=4,lu=5,cu=6,hu=7;var rc=300,ts=301,ns=302,_o=303,vo=304,zr=306,Fs=1e3,wi=1001,Fa=1002,sn=1003,uu=1004;var kr=1005;var Dn=1006,yo=1007;var Ii=1008;var Xn=1009,ac=1010,oc=1011,Xs=1012,Mo=1013,Pi=1014,Nn=1015,qs=1016,bo=1017,So=1018,Ys=1020,lc=35902,cc=1021,hc=1022,Sn=1023,Ns=1026,Zs=1027,wo=1028,To=1029,uc=1030,Eo=1031;var Ao=1033,Vr=33776,Hr=33777,Gr=33778,Wr=33779,Co=35840,Ro=35841,Io=35842,Po=35843,Lo=36196,Do=37492,Uo=37496,Fo=37808,No=37809,Oo=37810,Bo=37811,zo=37812,ko=37813,Vo=37814,Ho=37815,Go=37816,Wo=37817,Xo=37818,qo=37819,Yo=37820,Zo=37821,Xr=36492,$o=36494,Jo=36495,dc=36283,Ko=36284,jo=36285,Qo=36286;var yr=2300,Na=2301,Pa=2302,ql=2400,Yl=2401,Zl=2402;var du=3200,fu=3201;var pu=0,mu=1,li="",Qt="srgb",Yi="srgb-linear",Mr="linear",nt="srgb";var Wi=7680;var $l=519,gu=512,xu=513,_u=514,fc=515,vu=516,yu=517,Mu=518,bu=519,Jl=35044;var pc="300 es",Pn=2e3,br=2001;var si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hh=1234567,gr=Math.PI/180,Os=180/Math.PI;function $s(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function mc(i,e){return(i%e+e)%e}function cf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function hf(i,e,t){return i!==e?(t-i)/(e-i):0}function xr(i,e,t){return(1-t)*i+t*e}function uf(i,e,t,n){return xr(i,e,1-Math.exp(-t*n))}function df(i,e=1){return e-Math.abs(mc(i,e*2)-e)}function ff(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gf(i,e){return i+Math.random()*(e-i)}function xf(i){return i*(.5-Math.random())}function _f(i){i!==void 0&&(hh=i);let e=hh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vf(i){return i*gr}function yf(i){return i*Os}function Mf(i){return(i&i-1)===0&&i!==0}function bf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wf(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ds(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qr={DEG2RAD:gr,RAD2DEG:Os,generateUUID:$s,clamp:We,euclideanModulo:mc,mapLinear:cf,inverseLerp:hf,lerp:xr,damp:uf,pingpong:df,smoothstep:ff,smootherstep:pf,randInt:mf,randFloat:gf,randFloatSpread:xf,seededRandom:_f,degToRad:vf,radToDeg:yf,isPowerOfTwo:Mf,ceilPowerOfTwo:bf,floorPowerOfTwo:Sf,setQuaternionFromProperEuler:wf,normalize:jt,denormalize:Ds},Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ri=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==p||h!==g){let m=1-a,f=c*d+l*p+h*g+u*x,w=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let E=Math.sqrt(b),R=Math.atan2(E,f*w);m=Math.sin(m*R)/E,a=Math.sin(a*R)/E}let _=a*w;if(c=c*m+d*_,l=l*m+p*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*p-l*d,e[t+1]=c*g+h*d+l*u-a*p,e[t+2]=l*g+h*p+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bl.copy(this).projectOnVector(e),this.sub(bl)}reflect(e){return this.sub(bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new D,uh=new ri,ke=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],w=s[1],b=s[4],_=s[7],E=s[2],R=s[5],T=s[8];return r[0]=o*x+a*w+c*E,r[3]=o*m+a*b+c*R,r[6]=o*f+a*_+c*T,r[1]=l*x+h*w+u*E,r[4]=l*m+h*b+u*R,r[7]=l*f+h*_+u*T,r[2]=d*x+p*w+g*E,r[5]=d*m+p*b+g*R,r[8]=d*f+p*_+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sl.makeScale(e,t)),this}rotate(e){return this.premultiply(Sl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sl=new ke;function gc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Su(){let i=Bs("canvas");return i.style.display="block",i}var dh={};function Zi(i){i in dh||(dh[i]=!0,console.warn(i))}function wu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var fh=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tf(){let i={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===nt&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===nt&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Mr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yi]:{primaries:e,whitePoint:n,transfer:Mr,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),i}var Je=Tf();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,Oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=Bs("canvas")),vs.width=e.width,vs.height=e.height;let s=vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ef=0,zs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=$s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wl(s[o].image)):r.push(wl(s[o]))}else r=wl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Af=0,Tl=new D,qt=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=Dn,o=Ii,a=Sn,c=Xn,l=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=$s(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fs:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fs:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=rc;qt.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(p+1)/2,E=(f+1)/2,R=(h+d)/4,T=(u+x)/4,A=(g+m)/4;return b>_&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=T/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=A/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new qt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sr=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),ha.subVectors(this.max,hr),ys.subVectors(e.a,hr),Ms.subVectors(e.b,hr),bs.subVectors(e.c,hr),xi.subVectors(Ms,ys),_i.subVectors(bs,Ms),ki.subVectors(ys,bs);let t=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-ki.z,ki.y,xi.z,0,-xi.x,_i.z,0,-_i.x,ki.z,0,-ki.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-ki.y,ki.x,0];return!El(t,ys,Ms,bs,ha)||(t=[1,0,0,0,1,0,0,0,1],!El(t,ys,Ms,bs,ha))?!1:(ua.crossVectors(xi,_i),t=[ua.x,ua.y,ua.z],El(t,ys,Ms,bs,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new D,new D,new D,new D,new D,new D,new D,new D],Cn=new D,ca=new Hn,ys=new D,Ms=new D,bs=new D,xi=new D,_i=new D,ki=new D,hr=new D,ha=new D,ua=new D,Vi=new D;function El(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vi.fromArray(i,r);let a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),c=e.dot(Vi),l=t.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Cf=new Hn,ur=new D,Al=new D,Un=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(Al)),this.expandByPoint(ur.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qn=new D,Cl=new D,da=new D,vi=new D,Rl=new D,fa=new D,Il=new D,ks=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cl.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(Cl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(da),a=vi.dot(this.direction),c=-vi.dot(da),l=vi.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cl).addScaledVector(da,d),p}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,s,r){Rl.subVectors(t,e),fa.subVectors(n,e),Il.crossVectors(Rl,fa);let o=this.direction.dot(Il),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,e);let c=a*this.direction.dot(fa.crossVectors(vi,fa));if(c<0)return null;let l=a*this.direction.dot(Rl.cross(vi));if(l<0||c+l>o)return null;let h=-a*vi.dot(Il);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,p,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),o=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rf,e,If)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),yi.crossVectors(n,un),yi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),yi.crossVectors(n,un)),yi.normalize(),pa.crossVectors(un,yi),s[0]=yi.x,s[4]=pa.x,s[8]=un.x,s[1]=yi.y,s[5]=pa.y,s[9]=un.y,s[2]=yi.z,s[6]=pa.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],w=n[3],b=n[7],_=n[11],E=n[15],R=s[0],T=s[4],A=s[8],v=s[12],M=s[1],C=s[5],F=s[9],N=s[13],z=s[2],G=s[6],H=s[10],K=s[14],V=s[3],Q=s[7],te=s[11],xe=s[15];return r[0]=o*R+a*M+c*z+l*V,r[4]=o*T+a*C+c*G+l*Q,r[8]=o*A+a*F+c*H+l*te,r[12]=o*v+a*N+c*K+l*xe,r[1]=h*R+u*M+d*z+p*V,r[5]=h*T+u*C+d*G+p*Q,r[9]=h*A+u*F+d*H+p*te,r[13]=h*v+u*N+d*K+p*xe,r[2]=g*R+x*M+m*z+f*V,r[6]=g*T+x*C+m*G+f*Q,r[10]=g*A+x*F+m*H+f*te,r[14]=g*v+x*N+m*K+f*xe,r[3]=w*R+b*M+_*z+E*V,r[7]=w*T+b*C+_*G+E*Q,r[11]=w*A+b*F+_*H+E*te,r[15]=w*v+b*N+_*K+E*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+x*(+t*c*p-t*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],w=u*m*l-x*d*l+x*c*p-a*m*p-u*c*f+a*d*f,b=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,_=h*x*l-g*u*l+g*a*p-o*x*p-h*a*f+o*u*f,E=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,R=t*w+n*b+s*_+r*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/R;return e[0]=w*T,e[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*T,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*f+n*c*f)*T,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*T,e[4]=b*T,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*T,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*f-t*c*f)*T,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*p+t*c*p)*T,e[8]=_*T,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*f-t*u*f)*T,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*f+t*a*f)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*T,e[12]=E*T,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*T,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,w=c*l,b=c*h,_=c*u,E=n.x,R=n.y,T=n.z;return s[0]=(1-(x+f))*E,s[1]=(p+_)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(p-_)*R,s[5]=(1-(d+f))*R,s[6]=(m+w)*R,s[7]=0,s[8]=(g+b)*T,s[9]=(m-w)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ss.set(s[0],s[1],s[2]).length(),o=Ss.set(s[4],s[5],s[6]).length(),a=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Rn.copy(this);let l=1/r,h=1/o,u=1/a;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Pn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Pn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===br)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Pn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Pn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===br)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ss=new D,Rn=new it,Rf=new D(0,0,0),If=new D(1,1,1),yi=new D,pa=new D,un=new D,mh=new it,gh=new ri,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gh.setFromEuler(this),this.setFromQuaternion(gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pf=0,xh=new D,ws=new ri,ei=new it,ma=new D,dr=new D,Lf=new D,Df=new ri,_h=new D(1,0,0),vh=new D(0,1,0),yh=new D(0,0,1),Mh={type:"added"},Uf={type:"removed"},Ts={type:"childadded",child:null},Pl={type:"childremoved",child:null},Rt=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new yn,n=new ri,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new ke}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(_h,e)}rotateY(e){return this.rotateOnAxis(vh,e)}rotateZ(e){return this.rotateOnAxis(yh,e)}translateOnAxis(e,t){return xh.copy(e).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_h,e)}translateY(e){return this.translateOnAxis(vh,e)}translateZ(e){return this.translateOnAxis(yh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(dr,ma,this.up):ei.lookAt(ma,dr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(ei),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mh),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uf),Pl.child=e,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mh),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,Lf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Df,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Rt.DEFAULT_UP=new D(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new D,ti=new D,Ll=new D,ni=new D,Es=new D,As=new D,bh=new D,Dl=new D,Ul=new D,Fl=new D,Nl=new gt,Ol=new gt,Bl=new gt,Si=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),ti.subVectors(n,t),Ll.subVectors(e,t);let o=In.dot(In),a=In.dot(ti),c=In.dot(Ll),l=ti.dot(ti),h=ti.dot(Ll),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(o,ni.y),c.addScaledVector(a,ni.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Nl.setScalar(0),Ol.setScalar(0),Bl.setScalar(0),Nl.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Nl,r.x),o.addScaledVector(Ol,r.y),o.addScaledVector(Bl,r.z),o}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),ti.subVectors(e,t),In.cross(ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),In.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,n),As.subVectors(r,n),Dl.subVectors(e,n);let c=Es.dot(Dl),l=As.dot(Dl);if(c<=0&&l<=0)return t.copy(n);Ul.subVectors(e,s);let h=Es.dot(Ul),u=As.dot(Ul);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Es,o);Fl.subVectors(e,r);let p=Es.dot(Fl),g=As.dot(Fl);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(As,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return bh.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(bh,a);let f=1/(m+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(Es,o).addScaledVector(As,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},ga={h:0,s:0,l:0};function zl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Je.workingColorSpace){if(e=mc(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=zl(o,r,e+1/3),this.g=zl(o,r,e),this.b=zl(o,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=Tu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return Je.workingToColorSpace(Xt.copy(this),e),Math.round(We(Xt.r*255,0,255))*65536+Math.round(We(Xt.g*255,0,255))*256+Math.round(We(Xt.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Qt){Je.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(ga);let n=xr(Mi.h,ga.h,t),s=xr(Mi.s,ga.s,t),r=xr(Mi.l,ga.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Qe;Qe.NAMES=Tu;var Ff=0,Ei=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Xi,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Ua,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==Ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$i=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new D,xa=new Le,Nf=0,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jl,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ds(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ds(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ds(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ds(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ds(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),s=jt(s,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jl&&(e.usage=this.usage),e}};var wr=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Of=0,xn=new it,kl=new Rt,Cs=new D,dn=new Hn,fr=new Hn,Nt=new D,It=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gc(e)?Tr:wr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return kl.lookAt(e),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(dn.min,fr.min),dn.expandByPoint(Nt),Nt.addVectors(dn.max,fr.max),dn.expandByPoint(Nt)):(dn.expandByPoint(fr.min),dn.expandByPoint(fr.max))}dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Nt.fromBufferAttribute(a,l),c&&(Cs.fromBufferAttribute(e,l),Nt.add(Cs)),s=Math.max(s,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new D,c[A]=new D;let l=new D,h=new D,u=new D,d=new Le,p=new Le,g=new Le,x=new D,m=new D;function f(A,v,M){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,v),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[A].add(x),a[v].add(x),a[M].add(x),c[A].add(m),c[v].add(m),c[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let A=0,v=w.length;A<v;++A){let M=w[A],C=M.start,F=M.count;for(let N=C,z=C+F;N<z;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new D,_=new D,E=new D,R=new D;function T(A){E.fromBufferAttribute(s,A),R.copy(E);let v=a[A];b.copy(v),b.sub(E.multiplyScalar(E.dot(v))).normalize(),_.crossVectors(R,v);let C=_.dot(c[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,C)}for(let A=0,v=w.length;A<v;++A){let M=w[A],C=M.start,F=M.count;for(let N=C,z=C+F;N<z;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new Ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sh=new it,Hi=new ks,_a=new Un,wh=new D,va=new D,ya=new D,Ma=new D,Vl=new D,ba=new D,Th=new D,Sa=new D,pt=class extends Rt{constructor(e=new It,t=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ba.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Vl.fromBufferAttribute(u,e),o?ba.addScaledVector(Vl,h):ba.addScaledVector(Vl.sub(t),h))}t.add(ba)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(_a.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(_a,wh)===null||Hi.origin.distanceToSquared(wh)>(e.far-e.near)**2))&&(Sh.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,E=b;_<E;_+=3){let R=a.getX(_),T=a.getX(_+1),A=a.getX(_+2);s=wa(this,f,e,n,l,h,u,R,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=wa(this,o,e,n,l,h,u,w,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,E=b;_<E;_+=3){let R=_,T=_+1,A=_+2;s=wa(this,f,e,n,l,h,u,R,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=m,b=m+1,_=m+2;s=wa(this,o,e,n,l,h,u,w,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Bf(i,e,t,n,s,r,o,a){let c;if(e.side===Dt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ln,a),c===null)return null;Sa.copy(a),Sa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Sa);return l<t.near||l>t.far?null:{distance:l,point:Sa.clone(),object:i}}function wa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,va),i.getVertexPosition(c,ya),i.getVertexPosition(l,Ma);let h=Bf(i,e,t,n,va,ya,Ma,Th);if(h){let u=new D;Si.getBarycoord(Th,va,ya,Ma,u),s&&(h.uv=Si.getInterpolatedAttribute(s,a,c,l,u,new Le)),r&&(h.uv1=Si.getInterpolatedAttribute(r,a,c,l,u,new Le)),o&&(h.normal=Si.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new D,materialIndex:0};Si.getNormal(va,ya,Ma,d.normal),h.face=d,h.barycoord=u}return h}var Gn=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function g(x,m,f,w,b,_,E,R,T,A,v){let M=_/T,C=E/A,F=_/2,N=E/2,z=R/2,G=T+1,H=A+1,K=0,V=0,Q=new D;for(let te=0;te<H;te++){let xe=te*C-N;for(let De=0;De<G;De++){let Ze=De*M-F;Q[x]=Ze*w,Q[m]=xe*b,Q[f]=z,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[f]=R>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(De/T),u.push(1-te/A),K+=1}}for(let te=0;te<A;te++)for(let xe=0;xe<T;xe++){let De=d+xe+G*te,Ze=d+xe+G*(te+1),Be=d+(xe+1)+G*(te+1),q=d+(xe+1)+G*te;c.push(De,Ze,q),c.push(Ze,Be,q),V+=6}a.addGroup(p,V,v),p+=V,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=is(i[t]);for(let s in n)e[s]=n[s]}return e}function zf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Eu={clone:is,merge:Yt},kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kf,this.fragmentShader=Vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=zf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Er=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new D,Eh=new Le,Ah=new Le,kt=class extends Er{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Eh,Ah),t.subVectors(Ah,Eh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rs=-90,Is=1,ka=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(Rs,Is,e,t);s.layers=this.layers,this.add(s);let r=new kt(Rs,Is,e,t);r.layers=this.layers,this.add(r);let o=new kt(Rs,Is,e,t);o.layers=this.layers,this.add(o);let a=new kt(Rs,Is,e,t);a.layers=this.layers,this.add(a);let c=new kt(Rs,Is,e,t);c.layers=this.layers,this.add(c);let l=new kt(Rs,Is,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ar=class extends qt{constructor(e=[],t=ts,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Va=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ar(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dt,blending:ai});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Dn),new ka(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},_n=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hf={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ji=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ha=class extends qt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=sn,h=sn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ps=new it,Ch=new it,Ta=[],Rh=new Hn,Gf=new it,pr=new pt,mr=new Un,Fn=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Rh.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Rh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),mr.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),e.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),Ch.multiplyMatrices(n,Ps),pr.matrixWorld=Ch,pr.raycast(e,Ta);for(let o=0,a=Ta.length;o<a;o++){let c=Ta[o];c.instanceId=r,c.object=this,t.push(c)}Ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(s*this.count),s,this.count,wo,Nn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hl=new D,Wf=new D,Xf=new ke,Vn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hl.subVectors(n,t).cross(Wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xf.getNormalMatrix(e),s=this.coplanarPoint(Hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new Un,qf=new Le(.5,.5),Ea=new D,Ki=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],w=r[12],b=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-o,p-h,f-g,E-w).normalize(),s[1].setComponents(l+o,p+h,f+g,E+w).normalize(),s[2].setComponents(l+a,p+u,f+x,E+b).normalize(),s[3].setComponents(l-a,p-u,f-x,E-b).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,p-d,f-m,E-_).normalize();else if(s[4].setComponents(l-c,p-d,f-m,E-_).normalize(),t===Pn)s[5].setComponents(l+c,p+d,f+m,E+_).normalize();else if(t===br)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=qf.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ea.x=s.normal.x>0?e.max.x:e.min.x,Ea.y=s.normal.y>0?e.max.y:e.min.y,Ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ga=class extends Ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ih=new it,Kl=new ks,Aa=new Un,Ca=new D,ji=class extends Rt{constructor(e=new It,t=new Ga){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,e.ray.intersectsSphere(Aa)===!1)return;Ih.copy(s).invert(),Kl.copy(e.ray).applyMatrix4(Ih);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,x=p;g<x;g++){let m=l.getX(g);Ca.fromBufferAttribute(u,m),Ph(Ca,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++)Ca.fromBufferAttribute(u,g),Ph(Ca,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ph(i,e,t,n,s,r,o){let a=Kl.distanceSqToPoint(i);if(a<t){let c=new D;Kl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Rr=class extends qt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ir=class extends qt{constructor(e,t,n=Pi,s,r,o,a=sn,c=sn,l,h=Ns,u=1){if(h!==Ns&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Pr=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],m=n/2,f=0;w(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(p,2));function w(){let _=new D,E=new D,R=0,T=(t-e)/n;for(let A=0;A<=r;A++){let v=[],M=A/r,C=M*(t-e)+e;for(let F=0;F<=s;F++){let N=F/s,z=N*c+a,G=Math.sin(z),H=Math.cos(z);E.x=C*G,E.y=-M*n+m,E.z=C*H,u.push(E.x,E.y,E.z),_.set(G,T,H).normalize(),d.push(_.x,_.y,_.z),p.push(N,1-M),v.push(g++)}x.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){let M=x[v][A],C=x[v+1][A],F=x[v+1][A+1],N=x[v][A+1];(e>0||v!==0)&&(h.push(M,C,N),R+=3),(t>0||v!==r-1)&&(h.push(C,F,N),R+=3)}l.addGroup(f,R,0),f+=R}function b(_){let E=g,R=new Le,T=new D,A=0,v=_===!0?e:t,M=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let C=g;for(let F=0;F<=s;F++){let z=F/s*c+a,G=Math.cos(z),H=Math.sin(z);T.x=v*H,T.y=m*M,T.z=v*G,u.push(T.x,T.y,T.z),d.push(0,M,0),R.x=G*.5+.5,R.y=H*.5*M+.5,p.push(R.x,R.y),g++}for(let F=0;F<s;F++){let N=E+F,z=C+F;_===!0?h.push(z,z+1,N):h.push(z+1,z,N),A+=3}l.addGroup(f,A,_===!0?1:2),f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Le:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,c=new it;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(We(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(We(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Lr=class extends Mn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wa=class extends Lr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _c(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ra=new D,Gl=new _c,Wl=new _c,Xl=new _c,Gs=class extends Mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ra.subVectors(s[0],s[1]).add(s[0]),l=Ra);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Gl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),Wl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),Xl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Wl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Xl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Gl.calc(c),Wl.calc(c),Xl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Yf(i,e){let t=1-i;return t*t*e}function Zf(i,e){return 2*(1-i)*i*e}function $f(i,e){return i*i*e}function _r(i,e,t,n){return Yf(i,e)+Zf(i,t)+$f(i,n)}function Jf(i,e){let t=1-i;return t*t*t*e}function Kf(i,e){let t=1-i;return 3*t*t*i*e}function jf(i,e){return 3*(1-i)*i*i*e}function Qf(i,e){return i*i*i*e}function vr(i,e,t,n,s){return Jf(i,e)+Kf(i,t)+jf(i,n)+Qf(i,s)}var Xa=class extends Mn{constructor(e=new Le,t=new Le,n=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(e,s.x,r.x,o.x,a.x),vr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qa=class extends Mn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(e,s.x,r.x,o.x,a.x),vr(e,s.y,r.y,o.y,a.y),vr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ya=class extends Mn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends Mn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Mn{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_r(e,s.x,r.x,o.x),_r(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dr=class extends Mn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_r(e,s.x,r.x,o.x),_r(e,s.y,r.y,o.y),_r(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Lh(a,c.x,l.x,h.x,u.x),Lh(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},ep=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:Gs,CubicBezierCurve:Xa,CubicBezierCurve3:qa,EllipseCurve:Lr,LineCurve:Ya,LineCurve3:Za,QuadraticBezierCurve:$a,QuadraticBezierCurve3:Dr,SplineCurve:Ja});var Ai=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let w=f*d-o;for(let b=0;b<l;b++){let _=b*u-r;g.push(_,-w,0),x.push(0,0,1),m.push(b/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let b=w+l*f,_=w+l*(f+1),E=w+1+l*(f+1),R=w+1+l*f;p.push(b,_,R),p.push(_,E,R)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ur=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,d=new D,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let w=[],b=f/n,_=0;f===0&&o===0?_=.5/t:f===n&&c===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let R=E/t;u.x=-e*Math.cos(s+R*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+R*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(R+_,1-b),w.push(l++)}h.push(w)}for(let f=0;f<n;f++)for(let w=0;w<t;w++){let b=h[f][w+1],_=h[f][w],E=h[f+1][w],R=h[f+1][w+1];(f!==0||o>0)&&p.push(b,_,R),(f!==n-1||c<Math.PI)&&p.push(_,E,R)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fr=class i extends It{constructor(e=new Dr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new Le,h=new D,u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(p,2));function x(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),w(),f()}function m(b){h=e.getPointAt(b/t,h);let _=o.normals[b],E=o.binormals[b];for(let R=0;R<=s;R++){let T=R/s*Math.PI*2,A=Math.sin(T),v=-Math.cos(T);c.x=v*_.x+A*E.x,c.y=v*_.y+A*E.y,c.z=v*_.z+A*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let b=1;b<=t;b++)for(let _=1;_<=s;_++){let E=(s+1)*(b-1)+(_-1),R=(s+1)*b+(_-1),T=(s+1)*b+_,A=(s+1)*(b-1)+_;g.push(E,R,A),g.push(R,T,A)}}function w(){for(let b=0;b<=t;b++)for(let _=0;_<=s;_++)l.x=b/t,l.y=_/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ep[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ka=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ja=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ia(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qa=class extends Qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ql,endingEnd:ql}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yl:r=e,a=2*t-n;break;case Zl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yl:o=e,c=2*n-t;break;case Zl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let E=0;E!==a;++E)r[E]=f*o[h+E]+w*o[l+E]+b*o[c+E]+_*o[u+E];return r}},eo=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},to=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ia(t,this.TimeBufferType),this.values=Ia(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ia(e.times,Array),values:Ia(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case Na:t=this.InterpolantFactoryMethodLinear;break;case Pa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Pa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&tp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Na;var Ci=class extends pn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=yr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};no.prototype.ValueTypeName="color";var io=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};io.prototype.ValueTypeName="number";var so=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)ri.slerpFlat(r,0,o,l-a,o,l,c);return r}},Nr=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new so(this.times,this.values,this.getValueSize(),e)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends pn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=yr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};ro.prototype.ValueTypeName="vector";var La={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ao=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Au=new ao,Ws=class{constructor(e){this.manager=e!==void 0?e:Au,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ls=new WeakMap,oo=class extends Ws{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=La.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ls.get(o);u===void 0&&(u=[],Ls.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Bs("img");function c(){h(),t&&t(this);let u=Ls.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Ls.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),La.remove(`image:${e}`);let d=Ls.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(u)}Ls.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),La.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Or=class extends Ws{constructor(e){super(e)}load(e,t,n,s){let r=new qt,o=new oo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var lo=class extends Er{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var co=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var vc="\\[\\]\\.:\\/",np=new RegExp("["+vc+"]","g"),yc="[^"+vc+"]",ip="[^"+vc.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",yc),rp=/(WCOD+)?/.source.replace("WCOD",ip),ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),lp=new RegExp("^"+sp+rp+ap+op+"$"),cp=["material","materials","bones","map"],jl=class{constructor(e,t,n){let s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(np,"")}static parseTrackName(e){let t=lp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=jl;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S_=new Float32Array(1);var Dh=new it,Br=class{constructor(e,t,n=0,s=1/0){this.ray=new ks(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dh),this}intersectObject(e,t=!0,n=[]){return Ql(e,this,n,t),n.sort(Uh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ql(e[s],this,n,t);return n.sort(Uh),n}};function Uh(i,e){return i.distance-e.distance}function Ql(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ql(r[o],e,t,!0)}}function Mc(i,e,t,n){let s=hp(n);switch(t){case cc:return i*e;case wo:return i*e/s.components*s.byteLength;case To:return i*e/s.components*s.byteLength;case uc:return i*e*2/s.components*s.byteLength;case Eo:return i*e*2/s.components*s.byteLength;case hc:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case Ao:return i*e*4/s.components*s.byteLength;case Vr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:case Po:return Math.max(i,16)*Math.max(e,8)/4;case Co:case Io:return Math.max(i,8)*Math.max(e,8)/2;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xr:case $o:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dc:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jo:case Qo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hp(i){switch(i){case Xn:case ac:return{byteLength:1,components:1};case Xs:case oc:case qs:return{byteLength:2,components:1};case bo:case So:return{byteLength:2,components:4};case Pi:case Mo:case Nn:return{byteLength:4,components:1};case lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");function Ku(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dp(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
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
#endif`,yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mp=`#ifdef USE_BATCHING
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
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Np=`#define PI 3.141592653589793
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
} // validated`,Op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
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
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,um=`struct PhysicalMaterial {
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
}`,dm=`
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
#endif`,fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`#ifdef USE_MORPHTARGETS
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
#endif`,Rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Km=`float getShadowMask() {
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
}`,jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,n0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f0=`uniform sampler2D t2D;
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
}`,y0=`#define DISTANCE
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
}`,M0=`#define DISTANCE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,T0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,A0=`uniform vec3 diffuse;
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
}`,C0=`#define LAMBERT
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
}`,R0=`#define LAMBERT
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
}`,I0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,L0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,U0=`#define PHONG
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
}`,F0=`#define PHONG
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
}`,N0=`#define STANDARD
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
}`,O0=`#define STANDARD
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
}`,B0=`#define TOON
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
}`,z0=`#define TOON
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
}`,k0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,G0=`uniform vec3 color;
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
}`,W0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:fp,alphahash_pars_fragment:pp,alphamap_fragment:mp,alphamap_pars_fragment:gp,alphatest_fragment:xp,alphatest_pars_fragment:_p,aomap_fragment:vp,aomap_pars_fragment:yp,batching_pars_vertex:Mp,batching_vertex:bp,begin_vertex:Sp,beginnormal_vertex:wp,bsdfs:Tp,iridescence_fragment:Ep,bumpmap_pars_fragment:Ap,clipping_planes_fragment:Cp,clipping_planes_pars_fragment:Rp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Pp,color_fragment:Lp,color_pars_fragment:Dp,color_pars_vertex:Up,color_vertex:Fp,common:Np,cube_uv_reflection_fragment:Op,defaultnormal_vertex:Bp,displacementmap_pars_vertex:zp,displacementmap_vertex:kp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Hp,colorspace_fragment:Gp,colorspace_pars_fragment:Wp,envmap_fragment:Xp,envmap_common_pars_fragment:qp,envmap_pars_fragment:Yp,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:rm,envmap_vertex:$p,fog_vertex:Jp,fog_pars_vertex:Kp,fog_fragment:jp,fog_pars_fragment:Qp,gradientmap_pars_fragment:em,lightmap_pars_fragment:tm,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:am,lights_toon_pars_fragment:om,lights_phong_fragment:lm,lights_phong_pars_fragment:cm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:dm,lights_fragment_maps:fm,lights_fragment_end:pm,logdepthbuf_fragment:mm,logdepthbuf_pars_fragment:gm,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:_m,map_fragment:vm,map_pars_fragment:ym,map_particle_fragment:Mm,map_particle_pars_fragment:bm,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Tm,morphcolor_vertex:Em,morphnormal_vertex:Am,morphtarget_pars_vertex:Cm,morphtarget_vertex:Rm,normal_fragment_begin:Im,normal_fragment_maps:Pm,normal_pars_fragment:Lm,normal_pars_vertex:Dm,normal_vertex:Um,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Nm,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:zm,opaque_fragment:km,packing:Vm,premultiplied_alpha_fragment:Hm,project_vertex:Gm,dithering_fragment:Wm,dithering_pars_fragment:Xm,roughnessmap_fragment:qm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:$m,shadowmap_vertex:Jm,shadowmask_pars_fragment:Km,skinbase_vertex:jm,skinning_pars_vertex:Qm,skinning_vertex:e0,skinnormal_vertex:t0,specularmap_fragment:n0,specularmap_pars_fragment:i0,tonemapping_fragment:s0,tonemapping_pars_fragment:r0,transmission_fragment:a0,transmission_pars_fragment:o0,uv_pars_fragment:l0,uv_pars_vertex:c0,uv_vertex:h0,worldpos_vertex:u0,background_vert:d0,background_frag:f0,backgroundCube_vert:p0,backgroundCube_frag:m0,cube_vert:g0,cube_frag:x0,depth_vert:_0,depth_frag:v0,distanceRGBA_vert:y0,distanceRGBA_frag:M0,equirect_vert:b0,equirect_frag:S0,linedashed_vert:w0,linedashed_frag:T0,meshbasic_vert:E0,meshbasic_frag:A0,meshlambert_vert:C0,meshlambert_frag:R0,meshmatcap_vert:I0,meshmatcap_frag:P0,meshnormal_vert:L0,meshnormal_frag:D0,meshphong_vert:U0,meshphong_frag:F0,meshphysical_vert:N0,meshphysical_frag:O0,meshtoon_vert:B0,meshtoon_frag:z0,points_vert:k0,points_frag:V0,shadow_vert:H0,shadow_frag:G0,sprite_vert:W0,sprite_frag:X0},he={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},qn={basic:{uniforms:Yt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Yt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Qe(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Yt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Yt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Yt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Qe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Yt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Yt([he.points,he.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Yt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Yt([he.common,he.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Yt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Yt([he.sprite,he.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Yt([he.common,he.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Yt([he.lights,he.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};qn.physical={uniforms:Yt([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var el={r:0,b:0,g:0},ss=new yn,q0=new it;function Y0(i,e,t,n,s,r,o){let a=new Qe(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function x(b){let _=!1,E=g(b);E===null?f(a,c):E&&E.isColor&&(f(E,1),_=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===zr)?(h===void 0&&(h=new pt(new Gn(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:is(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ss.copy(_.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(ss)),h.material.toneMapped=Je.getTransfer(E.colorSpace)!==nt,(u!==E||d!==E.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new pt(new Ai(2,2),new fn({name:"BackgroundMaterial",uniforms:is(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Je.getTransfer(E.colorSpace)!==nt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,_){b.getRGB(el,xc(i)),n.buffers.color.setClear(el.r,el.g,el.b,_,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(a,c)},render:x,addToRenderList:m,dispose:w}}function Z0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,C,F,N,z){let G=!1,H=u(N,F,C);r!==H&&(r=H,l(r.object)),G=p(M,N,F,z),G&&g(M,N,F,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(M,C,F,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,F){let N=F.wireframe===!0,z=n[M.id];z===void 0&&(z={},n[M.id]=z);let G=z[C.id];G===void 0&&(G={},z[C.id]=G);let H=G[N];return H===void 0&&(H=d(c()),G[N]=H),H}function d(M){let C=[],F=[],N=[];for(let z=0;z<t;z++)C[z]=0,F[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:N,object:M,attributes:{},index:null}}function p(M,C,F,N){let z=r.attributes,G=C.attributes,H=0,K=F.getAttributes();for(let V in K)if(K[V].location>=0){let te=z[V],xe=G[V];if(xe===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(xe=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(xe=M.instanceColor)),te===void 0||te.attribute!==xe||xe&&te.data!==xe.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function g(M,C,F,N){let z={},G=C.attributes,H=0,K=F.getAttributes();for(let V in K)if(K[V].location>=0){let te=G[V];te===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(te=M.instanceColor));let xe={};xe.attribute=te,te&&te.data&&(xe.data=te.data),z[V]=xe,H++}r.attributes=z,r.attributesNum=H,r.index=N}function x(){let M=r.newAttributes;for(let C=0,F=M.length;C<F;C++)M[C]=0}function m(M){f(M,0)}function f(M,C){let F=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;F[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),z[M]!==C&&(i.vertexAttribDivisor(M,C),z[M]=C)}function w(){let M=r.newAttributes,C=r.enabledAttributes;for(let F=0,N=C.length;F<N;F++)C[F]!==M[F]&&(i.disableVertexAttribArray(F),C[F]=0)}function b(M,C,F,N,z,G,H){H===!0?i.vertexAttribIPointer(M,C,F,z,G):i.vertexAttribPointer(M,C,F,N,z,G)}function _(M,C,F,N){x();let z=N.attributes,G=F.getAttributes(),H=C.defaultAttributeValues;for(let K in G){let V=G[K];if(V.location>=0){let Q=z[K];if(Q===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){let te=Q.normalized,xe=Q.itemSize,De=e.get(Q);if(De===void 0)continue;let Ze=De.buffer,Be=De.type,q=De.bytesPerElement,ce=Be===i.INT||Be===i.UNSIGNED_INT||Q.gpuType===Mo;if(Q.isInterleavedBufferAttribute){let ae=Q.data,Re=ae.stride,Ie=Q.offset;if(ae.isInstancedInterleavedBuffer){for(let Fe=0;Fe<V.locationSize;Fe++)f(V.location+Fe,ae.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Fe=0;Fe<V.locationSize;Fe++)m(V.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let Fe=0;Fe<V.locationSize;Fe++)b(V.location+Fe,xe/V.locationSize,Be,te,Re*q,(Ie+xe/V.locationSize*Fe)*q,ce)}else{if(Q.isInstancedBufferAttribute){for(let ae=0;ae<V.locationSize;ae++)f(V.location+ae,Q.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ae=0;ae<V.locationSize;ae++)m(V.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let ae=0;ae<V.locationSize;ae++)b(V.location+ae,xe/V.locationSize,Be,te,xe*q,xe/V.locationSize*ae*q,ce)}}else if(H!==void 0){let te=H[K];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(V.location,te);break;case 3:i.vertexAttrib3fv(V.location,te);break;case 4:i.vertexAttrib4fv(V.location,te);break;default:i.vertexAttrib1fv(V.location,te)}}}}w()}function E(){A();for(let M in n){let C=n[M];for(let F in C){let N=C[F];for(let z in N)h(N[z].object),delete N[z];delete C[F]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let F in C){let N=C[F];for(let z in N)h(N[z].object),delete N[z];delete C[F]}delete n[M.id]}function T(M){for(let C in n){let F=n[C];if(F[M.id]===void 0)continue;let N=F[M.id];for(let z in N)h(N[z].object),delete N[z];delete F[M.id]}}function A(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function $0(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function J0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Sn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===qs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Xn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Nn&&!A)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:E,maxSamples:R}}function K0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Vn,a=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let w=r?0:n,b=w*4,_=f.clippingState||null;c.value=_,_=h(g,d,b,p);for(let E=0;E!==b;++E)_[E]=t[E];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,_=p;b!==x;++b,_+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function j0(i){let e=new WeakMap;function t(o,a){return a===_o?o.mapping=ts:a===vo&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_o||a===vo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Va(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ks=4,Cu=[.125,.215,.35,.446,.526,.582],os=20,bc=new lo,Ru=new Qe,Sc=null,wc=0,Tc=0,Ec=!1,as=(1+Math.sqrt(5))/2,Js=1/as,Iu=[new D(-as,Js,0),new D(as,Js,0),new D(-Js,0,as),new D(Js,0,as),new D(0,as,-Js),new D(0,as,Js),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Q0=new D,il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Q0}=r;Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Tc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sc,wc,Tc),this._renderer.xr.enabled=Ec,e.scissorTest=!1,tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Tc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:qs,format:Sn,colorSpace:Yi,depthBuffer:!1},s=Pu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(r)),this._blurMaterial=tg(r,e,t)}return s}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,bc)}_sceneToCubeUV(e,t,n,s,r){let c=new kt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Ru),u.toneMapping=oi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new $i({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),m=new pt(new Gn,x),f=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,f=!0):(x.color.copy(Ru),f=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let E=this._cubeSize;tl(s,_*E,b>2?E:0,E,E),u.setRenderTarget(s),f&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ts||e.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Du()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;tl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,bc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Iu[(s-r-1)%Iu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new pt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*os-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);let f=[],w=0;for(let T=0;T<os;++T){let A=T/x,v=Math.exp(-A*A/2);f.push(v),T===0?w+=v:T<m&&(w+=2*v)}for(let T=0;T<f.length;T++)f[T]=f[T]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let _=this._sizeLods[s],E=3*_*(s>b-Ks?s-b+Ks:0),R=4*(this._cubeSize-_);tl(t,E,R,3*_,2*_),c.setRenderTarget(t),c.render(u,bc)}};function eg(i){let e=[],t=[],n=[],s=i,r=i-Ks+1+Cu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ks?c=Cu[o-i+Ks-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,w=new Float32Array(x*g*p),b=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let R=0;R<p;R++){let T=R%3*2/3-1,A=R>2?0:-1,v=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];w.set(v,x*g*R),b.set(d,m*g*R);let M=[R,R,R,R,R,R];_.set(M,f*g*R)}let E=new It;E.setAttribute("position",new Ct(w,x)),E.setAttribute("uv",new Ct(b,m)),E.setAttribute("faceIndex",new Ct(_,f)),e.push(E),s>Ks&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pu(i,e,t){let n=new vn(i,e,t);return n.texture.mapping=zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function tg(i,e,t){let n=new Float32Array(os),s=new D(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Lu(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Du(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Nc(){return`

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
	`}function ng(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===_o||c===vo,h=c===ts||c===ns;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new il(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new il(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ig(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function sg(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let b=0,_=w.length;b<_;b+=3){let E=w[b+0],R=w[b+1],T=w[b+2];d.push(E,R,R,T,T,E)}}else if(g!==void 0){let w=g.array;x=g.version;for(let b=0,_=w.length/3-1;b<_;b+=3){let E=b+0,R=b+1,T=b+2;d.push(E,R,R,T,T,E)}}else return;let m=new(gc(d)?Tr:wr)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function rg(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*x[w];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ag(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function og(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let v=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let R=new Float32Array(_*E*4*u),T=new Sr(R,_,E,u);T.type=Nn,T.needsUpdate=!0;let A=b*4;for(let M=0;M<u;M++){let C=m[M],F=f[M],N=w[M],z=_*E*4*M;for(let G=0;G<C.count;G++){let H=G*A;p===!0&&(s.fromBufferAttribute(C,G),R[z+H+0]=s.x,R[z+H+1]=s.y,R[z+H+2]=s.z,R[z+H+3]=0),g===!0&&(s.fromBufferAttribute(F,G),R[z+H+4]=s.x,R[z+H+5]=s.y,R[z+H+6]=s.z,R[z+H+7]=0),x===!0&&(s.fromBufferAttribute(N,G),R[z+H+8]=s.x,R[z+H+9]=s.y,R[z+H+10]=s.z,R[z+H+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new Le(_,E)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function lg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ju=new qt,Uu=new Ir(1,1),Qu=new Sr,ed=new za,td=new Ar,Fu=[],Nu=[],Ou=new Float32Array(16),Bu=new Float32Array(9),zu=new Float32Array(4);function Qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Fu[s];if(r===void 0&&(r=new Float32Array(s),Fu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function al(i,e){let t=Nu[e];t===void 0&&(t=new Int32Array(e),Nu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;zu.set(n),i.uniformMatrix2fv(this.addr,!1,zu),Ft(t,n)}}function pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Bu.set(n),i.uniformMatrix3fv(this.addr,!1,Bu),Ft(t,n)}}function mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Ou.set(n),i.uniformMatrix4fv(this.addr,!1,Ou),Ft(t,n)}}function gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uu.compareFunction=fc,r=Uu):r=ju,t.setTexture2D(e||r,s)}function Tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ed,s)}function Eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||td,s)}function Ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qu,s)}function Cg(i){switch(i){case 5126:return cg;case 35664:return hg;case 35665:return ug;case 35666:return dg;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return xg;case 35668:case 35672:return _g;case 35669:case 35673:return vg;case 5125:return yg;case 36294:return Mg;case 36295:return bg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Rg(i,e){i.uniform1fv(this.addr,e)}function Ig(i,e){let t=Qs(e,this.size,2);i.uniform2fv(this.addr,t)}function Pg(i,e){let t=Qs(e,this.size,3);i.uniform3fv(this.addr,t)}function Lg(i,e){let t=Qs(e,this.size,4);i.uniform4fv(this.addr,t)}function Dg(i,e){let t=Qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ug(i,e){let t=Qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fg(i,e){let t=Qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ng(i,e){i.uniform1iv(this.addr,e)}function Og(i,e){i.uniform2iv(this.addr,e)}function Bg(i,e){i.uniform3iv(this.addr,e)}function zg(i,e){i.uniform4iv(this.addr,e)}function kg(i,e){i.uniform1uiv(this.addr,e)}function Vg(i,e){i.uniform2uiv(this.addr,e)}function Hg(i,e){i.uniform3uiv(this.addr,e)}function Gg(i,e){i.uniform4uiv(this.addr,e)}function Wg(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ju,r[o])}function Xg(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ed,r[o])}function qg(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||td,r[o])}function Yg(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qu,r[o])}function Zg(i){switch(i){case 5126:return Rg;case 35664:return Ig;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Ng;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return kg;case 36294:return Vg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}var Cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cg(t.type)}},Rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zg(t.type)}},Ic=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ac=/(\w+)(\])?(\[|\.)?/g;function ku(i,e){i.seq.push(e),i.map[e.id]=e}function $g(i,e,t){let n=i.name,s=n.length;for(Ac.lastIndex=0;;){let r=Ac.exec(n),o=Ac.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ku(t,l===void 0?new Cc(a,i,e):new Rc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Ic(a),ku(t,u)),t=u}}}var js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);$g(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Vu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Jg=37297,Kg=0;function jg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Hu=new ke;function Qg(i){Je._getMatrix(Hu,Je.workingColorSpace,i);let e=`mat3( ${Hu.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case Mr:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+jg(i.getShaderSource(e),a)}else return r}function ex(i,e){let t=Qg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tx(i,e){let t;switch(e){case su:t="Linear";break;case ru:t="Reinhard";break;case au:t="Cineon";break;case ou:t="ACESFilmic";break;case cu:t="AgX";break;case hu:t="Neutral";break;case lu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new D;function nx(){Je.getLuminanceCoefficients(nl);let i=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function sx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Yr(i){return i!==""}function Wu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pc(i){return i.replace(ax,lx)}var ox=new Map;function lx(i,e){let t=He[e];if(t===void 0){let n=ox.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pc(t)}var cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qu(i){return i.replace(cx,hx)}function hx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ux(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Oh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(e="SHADOWMAP_TYPE_VSM"),e}function dx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ts:case ns:e="ENVMAP_TYPE_CUBE";break;case zr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ns&&(e="ENVMAP_MODE_REFRACTION"),e}function px(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sc:e="ENVMAP_BLENDING_MULTIPLY";break;case nu:e="ENVMAP_BLENDING_MIX";break;case iu:e="ENVMAP_BLENDING_ADD";break}return e}function mx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ux(t),l=dx(t),h=fx(t),u=px(t),d=mx(t),p=ix(t),g=sx(r),x=s.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yr).join(`
`),f.length>0&&(f+=`
`)):(m=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),f=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?He.tonemapping_pars_fragment:"",t.toneMapping!==oi?tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,ex("linearToOutputTexel",t.outputColorSpace),nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yr).join(`
`)),o=Pc(o),o=Wu(o,t),o=Xu(o,t),a=Pc(a),a=Wu(a,t),a=Xu(a,t),o=qu(o),a=qu(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=w+m+o,_=w+f+a,E=Vu(s,s.VERTEX_SHADER,b),R=Vu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(E)||"",z=s.getShaderInfoLog(R)||"",G=F.trim(),H=N.trim(),K=z.trim(),V=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,R);else{let te=Gu(s,E,"vertex"),xe=Gu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+te+`
`+xe)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||K==="")&&(Q=!1);Q&&(C.diagnostics={runnable:V,programLog:G,vertexShader:{log:H,prefix:m},fragmentShader:{log:K,prefix:f}})}s.deleteShader(E),s.deleteShader(R),A=new js(s,x),v=rx(s,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Jg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=R,this}var xx=0,Lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dc(e),t.set(e,n)),n}},Dc=class{constructor(e){this.id=xx++,this.code=e,this.usedTimes=0}};function _x(i,e,t,n,s,r,o){let a=new Vs,c=new Lc,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,M,C,F,N){let z=F.fog,G=N.geometry,H=v.isMeshStandardMaterial?F.environment:null,K=(v.isMeshStandardMaterial?t:e).get(v.envMap||H),V=K&&K.mapping===zr?K.image.height:null,Q=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let te=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xe=te!==void 0?te.length:0,De=0;G.morphAttributes.position!==void 0&&(De=1),G.morphAttributes.normal!==void 0&&(De=2),G.morphAttributes.color!==void 0&&(De=3);let Ze,Be,q,ce;if(Q){let et=qn[Q];Ze=et.vertexShader,Be=et.fragmentShader}else Ze=v.vertexShader,Be=v.fragmentShader,c.update(v),q=c.getVertexShaderID(v),ce=c.getFragmentShaderID(v);let ae=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),Ie=N.isInstancedMesh===!0,Fe=N.isBatchedMesh===!0,mt=!!v.map,Xe=!!v.matcap,P=!!K,st=!!v.aoMap,Ae=!!v.lightMap,$e=!!v.bumpMap,Te=!!v.normalMap,B=!!v.displacementMap,J=!!v.emissiveMap,me=!!v.metalnessMap,Ge=!!v.roughnessMap,ut=v.anisotropy>0,I=v.clearcoat>0,y=v.dispersion>0,k=v.iridescence>0,$=v.sheen>0,ee=v.transmission>0,Y=ut&&!!v.anisotropyMap,Ee=I&&!!v.clearcoatMap,oe=I&&!!v.clearcoatNormalMap,be=I&&!!v.clearcoatRoughnessMap,Se=k&&!!v.iridescenceMap,se=k&&!!v.iridescenceThicknessMap,pe=$&&!!v.sheenColorMap,Ne=$&&!!v.sheenRoughnessMap,we=!!v.specularMap,ue=!!v.specularColorMap,Ve=!!v.specularIntensityMap,L=ee&&!!v.transmissionMap,re=ee&&!!v.thicknessMap,le=!!v.gradientMap,_e=!!v.alphaMap,ne=v.alphaTest>0,j=!!v.alphaHash,ye=!!v.extensions,ze=oi;v.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(ze=i.toneMapping);let ct={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:Ze,fragmentShader:Be,defines:v.defines,customVertexShaderID:q,customFragmentShaderID:ce,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:Fe,batchingColor:Fe&&N._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&N.instanceColor!==null,instancingMorph:Ie&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Yi,alphaToCoverage:!!v.alphaToCoverage,map:mt,matcap:Xe,envMap:P,envMapMode:P&&K.mapping,envMapCubeUVHeight:V,aoMap:st,lightMap:Ae,bumpMap:$e,normalMap:Te,displacementMap:d&&B,emissiveMap:J,normalMapObjectSpace:Te&&v.normalMapType===mu,normalMapTangentSpace:Te&&v.normalMapType===pu,metalnessMap:me,roughnessMap:Ge,anisotropy:ut,anisotropyMap:Y,clearcoat:I,clearcoatMap:Ee,clearcoatNormalMap:oe,clearcoatRoughnessMap:be,dispersion:y,iridescence:k,iridescenceMap:Se,iridescenceThicknessMap:se,sheen:$,sheenColorMap:pe,sheenRoughnessMap:Ne,specularMap:we,specularColorMap:ue,specularIntensityMap:Ve,transmission:ee,transmissionMap:L,thicknessMap:re,gradientMap:le,opaque:v.transparent===!1&&v.blending===Xi&&v.alphaToCoverage===!1,alphaMap:_e,alphaTest:ne,alphaHash:j,combine:v.combine,mapUv:mt&&x(v.map.channel),aoMapUv:st&&x(v.aoMap.channel),lightMapUv:Ae&&x(v.lightMap.channel),bumpMapUv:$e&&x(v.bumpMap.channel),normalMapUv:Te&&x(v.normalMap.channel),displacementMapUv:B&&x(v.displacementMap.channel),emissiveMapUv:J&&x(v.emissiveMap.channel),metalnessMapUv:me&&x(v.metalnessMap.channel),roughnessMapUv:Ge&&x(v.roughnessMap.channel),anisotropyMapUv:Y&&x(v.anisotropyMap.channel),clearcoatMapUv:Ee&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:se&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&x(v.sheenRoughnessMap.channel),specularMapUv:we&&x(v.specularMap.channel),specularColorMapUv:ue&&x(v.specularColorMap.channel),specularIntensityMapUv:Ve&&x(v.specularIntensityMap.channel),transmissionMapUv:L&&x(v.transmissionMap.channel),thicknessMapUv:re&&x(v.thicknessMap.channel),alphaMapUv:_e&&x(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Te||ut),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(mt||_e),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Re,skinning:N.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:De,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:mt&&v.map.isVideoTexture===!0&&Je.getTransfer(v.map.colorSpace)===nt,decodeVideoTextureEmissive:J&&v.emissiveMap.isVideoTexture===!0&&Je.getTransfer(v.emissiveMap.colorSpace)===nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===bn,flipSided:v.side===Dt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ye&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&v.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function f(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)M.push(C),M.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(w(M,v),b(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function w(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function b(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let M=g[v.type],C;if(M){let F=qn[M];C=Eu.clone(F.uniforms)}else C=v.uniforms;return C}function E(v,M){let C;for(let F=0,N=h.length;F<N;F++){let z=h[F];if(z.cacheKey===M){C=z,++C.usedTimes;break}}return C===void 0&&(C=new gx(i,M,v,r),h.push(C)),C}function R(v){if(--v.usedTimes===0){let M=h.indexOf(v);h[M]=h[h.length-1],h.pop(),v.destroy()}}function T(v){c.remove(v)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:E,releaseProgram:R,releaseShaderCache:T,programs:h,dispose:A}}function vx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Zu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $u(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,p,g,x,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||yx),n.length>1&&n.sort(d||Zu),s.length>1&&s.sort(d||Zu)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Mx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new $u,i.set(n,[o])):s>=r.length?(o=new $u,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function bx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Qe};break;case"SpotLight":t={position:new D,direction:new D,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Sx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var wx=0;function Tx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ex(i){let e=new bx,t=Sx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new it,o=new it;function a(l){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,w=0,b=0,_=0,E=0,R=0,T=0;l.sort(Tx);for(let v=0,M=l.length;v<M;v++){let C=l[v],F=C.color,N=C.intensity,z=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=F.r*N,u+=F.g*N,d+=F.b*N;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],N);T++}else if(C.isDirectionalLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,V=t.get(C);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=C.shadow.matrix,w++}n.directional[p]=H,p++}else if(C.isSpotLight){let H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(F).multiplyScalar(N),H.distance=z,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[x]=H;let K=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,K.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[x]=K.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=G,_++}x++}else if(C.isRectAreaLight){let H=e.get(C);H.color.copy(F).multiplyScalar(N),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=H,m++}else if(C.isPointLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let K=C.shadow,V=t.get(C);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=H,g++}else if(C.isHemisphereLight){let H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(N),H.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[f]=H,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==_||A.numSpotMaps!==E||A.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+E-R,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,A.directionalLength=p,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=_,A.numSpotMaps=E,A.numLightProbes=T,n.version=wx++)}function c(l,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let b=l[f];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(b.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Ju(i){let e=new Ex(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ax(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ju(i),e.set(s,[a])):r>=o.length?(a=new Ju(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rx=`uniform sampler2D shadow_pass;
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
}`;function Ix(i,e,t){let n=new Ki,s=new Le,r=new Le,o=new gt,a=new Ka({depthPacking:fu}),c=new ja,l={},h=t.maxTextureSize,u={[Ln]:Dt,[Dt]:Ln,[bn]:bn},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Cx,fragmentShader:Rx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new It;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tc;let f=this.type;this.render=function(R,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let v=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ai),F.buffers.depth.getReversed()?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=f!==Wn&&this.type===Wn,z=f===Wn&&this.type!==Wn;for(let G=0,H=R.length;G<H;G++){let K=R[G],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();if(s.multiply(Q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y)),V.map===null||N===!0||z===!0){let xe=this.type!==Wn?{minFilter:sn,magFilter:sn}:{};V.map!==null&&V.map.dispose(),V.map=new vn(s.x,s.y,xe),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let te=V.getViewportCount();for(let xe=0;xe<te;xe++){let De=V.getViewport(xe);o.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),F.viewport(o),V.updateMatrices(K,xe),n=V.getFrustum(),_(T,A,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===Wn&&w(V,A),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(v,M,C)};function w(R,T){let A=e.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new vn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(T,null,A,d,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(T,null,A,p,x,null)}function b(R,T,A,v){let M=null,C=A.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let F=M.uuid,N=T.uuid,z=l[F];z===void 0&&(z={},l[F]=z);let G=z[N];G===void 0&&(G=M.clone(),z[N]=G,T.addEventListener("dispose",E)),M=G}if(M.visible=T.visible,M.wireframe=T.wireframe,v===Wn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=A}return M}function _(R,T,A,v,M){if(R.visible===!1)return;if(R.layers.test(T.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Wn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,R.matrixWorld);let N=e.update(R),z=R.material;if(Array.isArray(z)){let G=N.groups;for(let H=0,K=G.length;H<K;H++){let V=G[H],Q=z[V.materialIndex];if(Q&&Q.visible){let te=b(R,Q,v,M);R.onBeforeShadow(i,R,T,A,N,te,V),i.renderBufferDirect(A,null,N,te,R,V),R.onAfterShadow(i,R,T,A,N,te,V)}}}else if(z.visible){let G=b(R,z,v,M);R.onBeforeShadow(i,R,T,A,N,G,null),i.renderBufferDirect(A,null,N,G,R,null),R.onAfterShadow(i,R,T,A,N,G,null)}}let F=R.children;for(let N=0,z=F.length;N<z;N++)_(F[N],T,A,v,M)}function E(R){R.target.removeEventListener("dispose",E);for(let A in l){let v=l[A],M=R.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}var Px={[ho]:uo,[fo]:go,[po]:xo,[qi]:mo,[uo]:ho,[go]:fo,[xo]:po,[mo]:qi};function Lx(i,e){function t(){let L=!1,re=new gt,le=null,_e=new gt(0,0,0,0);return{setMask:function(ne){le!==ne&&!L&&(i.colorMask(ne,ne,ne,ne),le=ne)},setLocked:function(ne){L=ne},setClear:function(ne,j,ye,ze,ct){ct===!0&&(ne*=ze,j*=ze,ye*=ze),re.set(ne,j,ye,ze),_e.equals(re)===!1&&(i.clearColor(ne,j,ye,ze),_e.copy(re))},reset:function(){L=!1,le=null,_e.set(-1,0,0,0)}}}function n(){let L=!1,re=!1,le=null,_e=null,ne=null;return{setReversed:function(j){if(re!==j){let ye=e.get("EXT_clip_control");j?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),re=j;let ze=ne;ne=null,this.setClear(ze)}},getReversed:function(){return re},setTest:function(j){j?ae(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(j){le!==j&&!L&&(i.depthMask(j),le=j)},setFunc:function(j){if(re&&(j=Px[j]),_e!==j){switch(j){case ho:i.depthFunc(i.NEVER);break;case uo:i.depthFunc(i.ALWAYS);break;case fo:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case po:i.depthFunc(i.EQUAL);break;case mo:i.depthFunc(i.GEQUAL);break;case go:i.depthFunc(i.GREATER);break;case xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=j}},setLocked:function(j){L=j},setClear:function(j){ne!==j&&(re&&(j=1-j),i.clearDepth(j),ne=j)},reset:function(){L=!1,le=null,_e=null,ne=null,re=!1}}}function s(){let L=!1,re=null,le=null,_e=null,ne=null,j=null,ye=null,ze=null,ct=null;return{setTest:function(et){L||(et?ae(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(et){re!==et&&!L&&(i.stencilMask(et),re=et)},setFunc:function(et,Kn,kn){(le!==et||_e!==Kn||ne!==kn)&&(i.stencilFunc(et,Kn,kn),le=et,_e=Kn,ne=kn)},setOp:function(et,Kn,kn){(j!==et||ye!==Kn||ze!==kn)&&(i.stencilOp(et,Kn,kn),j=et,ye=Kn,ze=kn)},setLocked:function(et){L=et},setClear:function(et){ct!==et&&(i.clearStencil(et),ct=et)},reset:function(){L=!1,re=null,le=null,_e=null,ne=null,j=null,ye=null,ze=null,ct=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,b=null,_=null,E=null,R=null,T=new Qe(0,0,0),A=0,v=!1,M=null,C=null,F=null,N=null,z=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=K>=2);let Q=null,te={},xe=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),Ze=new gt().fromArray(xe),Be=new gt().fromArray(De);function q(L,re,le,_e){let ne=new Uint8Array(4),j=i.createTexture();i.bindTexture(L,j),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<le;ye++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(re+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return j}let ce={};ce[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(qi),$e(!1),Te(ec),ae(i.CULL_FACE),st(ai);function ae(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Re(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ie(L,re){return u[L]!==re?(i.bindFramebuffer(L,re),u[L]=re,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function Fe(L,re){let le=p,_e=!1;if(L){le=d.get(re),le===void 0&&(le=[],d.set(re,le));let ne=L.textures;if(le.length!==ne.length||le[0]!==i.COLOR_ATTACHMENT0){for(let j=0,ye=ne.length;j<ye;j++)le[j]=i.COLOR_ATTACHMENT0+j;le.length=ne.length,_e=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,_e=!0);_e&&i.drawBuffers(le)}function mt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Xe={[Ti]:i.FUNC_ADD,[zh]:i.FUNC_SUBTRACT,[kh]:i.FUNC_REVERSE_SUBTRACT};Xe[Vh]=i.MIN,Xe[Hh]=i.MAX;let P={[Gh]:i.ZERO,[Wh]:i.ONE,[Xh]:i.SRC_COLOR,[Da]:i.SRC_ALPHA,[Kh]:i.SRC_ALPHA_SATURATE,[$h]:i.DST_COLOR,[Yh]:i.DST_ALPHA,[qh]:i.ONE_MINUS_SRC_COLOR,[Ua]:i.ONE_MINUS_SRC_ALPHA,[Jh]:i.ONE_MINUS_DST_COLOR,[Zh]:i.ONE_MINUS_DST_ALPHA,[jh]:i.CONSTANT_COLOR,[Qh]:i.ONE_MINUS_CONSTANT_COLOR,[eu]:i.CONSTANT_ALPHA,[tu]:i.ONE_MINUS_CONSTANT_ALPHA};function st(L,re,le,_e,ne,j,ye,ze,ct,et){if(L===ai){x===!0&&(Re(i.BLEND),x=!1);return}if(x===!1&&(ae(i.BLEND),x=!0),L!==Bh){if(L!==m||et!==v){if((f!==Ti||_!==Ti)&&(i.blendEquation(i.FUNC_ADD),f=Ti,_=Ti),et)switch(L){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,b=null,E=null,R=null,T.set(0,0,0),A=0,m=L,v=et}return}ne=ne||re,j=j||le,ye=ye||_e,(re!==f||ne!==_)&&(i.blendEquationSeparate(Xe[re],Xe[ne]),f=re,_=ne),(le!==w||_e!==b||j!==E||ye!==R)&&(i.blendFuncSeparate(P[le],P[_e],P[j],P[ye]),w=le,b=_e,E=j,R=ye),(ze.equals(T)===!1||ct!==A)&&(i.blendColor(ze.r,ze.g,ze.b,ct),T.copy(ze),A=ct),m=L,v=!1}function Ae(L,re){L.side===bn?Re(i.CULL_FACE):ae(i.CULL_FACE);let le=L.side===Dt;re&&(le=!le),$e(le),L.blending===Xi&&L.transparent===!1?st(ai):st(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let _e=L.stencilWrite;a.setTest(_e),_e&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),J(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function $e(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function Te(L){L!==Fh?(ae(i.CULL_FACE),L!==C&&(L===ec?i.cullFace(i.BACK):L===Nh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),C=L}function B(L){L!==F&&(H&&i.lineWidth(L),F=L)}function J(L,re,le){L?(ae(i.POLYGON_OFFSET_FILL),(N!==re||z!==le)&&(i.polygonOffset(re,le),N=re,z=le)):Re(i.POLYGON_OFFSET_FILL)}function me(L){L?ae(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function Ge(L){L===void 0&&(L=i.TEXTURE0+G-1),Q!==L&&(i.activeTexture(L),Q=L)}function ut(L,re,le){le===void 0&&(Q===null?le=i.TEXTURE0+G-1:le=Q);let _e=te[le];_e===void 0&&(_e={type:void 0,texture:void 0},te[le]=_e),(_e.type!==L||_e.texture!==re)&&(Q!==le&&(i.activeTexture(le),Q=le),i.bindTexture(L,re||ce[L]),_e.type=L,_e.texture=re)}function I(){let L=te[Q];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(L){Ze.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ze.copy(L))}function Ne(L){Be.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Be.copy(L))}function we(L,re){let le=l.get(re);le===void 0&&(le=new WeakMap,l.set(re,le));let _e=le.get(L);_e===void 0&&(_e=i.getUniformBlockIndex(re,L.name),le.set(L,_e))}function ue(L,re){let _e=l.get(re).get(L);c.get(re)!==_e&&(i.uniformBlockBinding(re,_e,L.__bindingPointIndex),c.set(re,_e))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,te={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,b=null,_=null,E=null,R=null,T=new Qe(0,0,0),A=0,v=!1,M=null,C=null,F=null,N=null,z=null,Ze.set(0,0,i.canvas.width,i.canvas.height),Be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Re,bindFramebuffer:Ie,drawBuffers:Fe,useProgram:mt,setBlending:st,setMaterial:Ae,setFlipSided:$e,setCullFace:Te,setLineWidth:B,setPolygonOffset:J,setScissorTest:me,activeTexture:Ge,bindTexture:ut,unbindTexture:I,compressedTexImage2D:y,compressedTexImage3D:k,texImage2D:Se,texImage3D:se,updateUBOMapping:we,uniformBlockBinding:ue,texStorage2D:oe,texStorage3D:be,texSubImage2D:$,texSubImage3D:ee,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ee,scissor:pe,viewport:Ne,reset:Ve}}function Dx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,y){return p?new OffscreenCanvas(I,y):Bs("canvas")}function x(I,y,k){let $=1,ee=ut(I);if((ee.width>k||ee.height>k)&&($=k/Math.max(ee.width,ee.height)),$<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Y=Math.floor($*ee.width),Ee=Math.floor($*ee.height);u===void 0&&(u=g(Y,Ee));let oe=y?g(Y,Ee):u;return oe.width=Y,oe.height=Ee,oe.getContext("2d").drawImage(I,0,0,Y,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+Ee+")."),oe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function m(I){return I.generateMipmaps}function f(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,y,k,$,ee=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Y=y;if(y===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8)),y===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),y===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8)),y===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),y===i.RGBA){let Ee=ee?Mr:Je.getTransfer($);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=Ee===nt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(I,y){let k;return I?y===null||y===Pi||y===Ys?k=i.DEPTH24_STENCIL8:y===Nn?k=i.DEPTH32F_STENCIL8:y===Xs&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Pi||y===Ys?k=i.DEPTH_COMPONENT24:y===Nn?k=i.DEPTH_COMPONENT32F:y===Xs&&(k=i.DEPTH_COMPONENT16),k}function E(I,y){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==sn&&I.minFilter!==Dn?Math.log2(Math.max(y.width,y.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?y.mipmaps.length:1}function R(I){let y=I.target;y.removeEventListener("dispose",R),A(y),y.isVideoTexture&&h.delete(y)}function T(I){let y=I.target;y.removeEventListener("dispose",T),M(y)}function A(I){let y=n.get(I);if(y.__webglInit===void 0)return;let k=I.source,$=d.get(k);if($){let ee=$[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&v(I),Object.keys($).length===0&&d.delete(k)}n.remove(I)}function v(I){let y=n.get(I);i.deleteTexture(y.__webglTexture);let k=I.source,$=d.get(k);delete $[y.__cacheKey],o.memory.textures--}function M(I){let y=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let ee=0;ee<y.__webglFramebuffer[$].length;ee++)i.deleteFramebuffer(y.__webglFramebuffer[$][ee]);else i.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)i.deleteFramebuffer(y.__webglFramebuffer[$]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let k=I.textures;for(let $=0,ee=k.length;$<ee;$++){let Y=n.get(k[$]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(k[$])}n.remove(I)}let C=0;function F(){C=0}function N(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function z(I){let y=[];return y.push(I.wrapS),y.push(I.wrapT),y.push(I.wrapR||0),y.push(I.magFilter),y.push(I.minFilter),y.push(I.anisotropy),y.push(I.internalFormat),y.push(I.format),y.push(I.type),y.push(I.generateMipmaps),y.push(I.premultiplyAlpha),y.push(I.flipY),y.push(I.unpackAlignment),y.push(I.colorSpace),y.join()}function G(I,y){let k=n.get(I);if(I.isVideoTexture&&me(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let $=I.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(k,I,y);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+y)}function H(I,y){let k=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ce(k,I,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+y)}function K(I,y){let k=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ce(k,I,y);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+y)}function V(I,y){let k=n.get(I);if(I.version>0&&k.__version!==I.version){ae(k,I,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+y)}let Q={[Fs]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Fa]:i.MIRRORED_REPEAT},te={[sn]:i.NEAREST,[uu]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[yo]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},xe={[gu]:i.NEVER,[bu]:i.ALWAYS,[xu]:i.LESS,[fc]:i.LEQUAL,[_u]:i.EQUAL,[Mu]:i.GEQUAL,[vu]:i.GREATER,[yu]:i.NOTEQUAL};function De(I,y){if(y.type===Nn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Dn||y.magFilter===yo||y.magFilter===kr||y.magFilter===Ii||y.minFilter===Dn||y.minFilter===yo||y.minFilter===kr||y.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Q[y.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Q[y.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Q[y.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,te[y.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,te[y.minFilter]),y.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,xe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===sn||y.minFilter!==kr&&y.minFilter!==Ii||y.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ze(I,y){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,y.addEventListener("dispose",R));let $=y.source,ee=d.get($);ee===void 0&&(ee={},d.set($,ee));let Y=z(y);if(Y!==I.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ee[Y].usedTimes++;let Ee=ee[I.__cacheKey];Ee!==void 0&&(ee[I.__cacheKey].usedTimes--,Ee.usedTimes===0&&v(y)),I.__cacheKey=Y,I.__webglTexture=ee[Y].texture}return k}function Be(I,y,k){return Math.floor(Math.floor(I/k)/y)}function q(I,y,k,$){let Y=I.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,k,$,y.data);else{Y.sort((se,pe)=>se.start-pe.start);let Ee=0;for(let se=1;se<Y.length;se++){let pe=Y[Ee],Ne=Y[se],we=pe.start+pe.count,ue=Be(Ne.start,y.width,4),Ve=Be(pe.start,y.width,4);Ne.start<=we+1&&ue===Ve&&Be(Ne.start+Ne.count-1,y.width,4)===ue?pe.count=Math.max(pe.count,Ne.start+Ne.count-pe.start):(++Ee,Y[Ee]=Ne)}Y.length=Ee+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let se=0,pe=Y.length;se<pe;se++){let Ne=Y[se],we=Math.floor(Ne.start/4),ue=Math.ceil(Ne.count/4),Ve=we%y.width,L=Math.floor(we/y.width),re=ue,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Ve,L,re,le,k,$,y.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function ce(I,y,k){let $=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=i.TEXTURE_3D);let ee=Ze(I,y),Y=y.source;t.bindTexture($,I.__webglTexture,i.TEXTURE0+k);let Ee=n.get(Y);if(Y.version!==Ee.__version||ee===!0){t.activeTexture(i.TEXTURE0+k);let oe=Je.getPrimaries(Je.workingColorSpace),be=y.colorSpace===li?null:Je.getPrimaries(y.colorSpace),Se=y.colorSpace===li||oe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let se=x(y.image,!1,s.maxTextureSize);se=Ge(y,se);let pe=r.convert(y.format,y.colorSpace),Ne=r.convert(y.type),we=b(y.internalFormat,pe,Ne,y.colorSpace,y.isVideoTexture);De($,y);let ue,Ve=y.mipmaps,L=y.isVideoTexture!==!0,re=Ee.__version===void 0||ee===!0,le=Y.dataReady,_e=E(y,se);if(y.isDepthTexture)we=_(y.format===Zs,y.type),re&&(L?t.texStorage2D(i.TEXTURE_2D,1,we,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,we,se.width,se.height,0,pe,Ne,null));else if(y.isDataTexture)if(Ve.length>0){L&&re&&t.texStorage2D(i.TEXTURE_2D,_e,we,Ve[0].width,Ve[0].height);for(let ne=0,j=Ve.length;ne<j;ne++)ue=Ve[ne],L?le&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ue.width,ue.height,pe,Ne,ue.data):t.texImage2D(i.TEXTURE_2D,ne,we,ue.width,ue.height,0,pe,Ne,ue.data);y.generateMipmaps=!1}else L?(re&&t.texStorage2D(i.TEXTURE_2D,_e,we,se.width,se.height),le&&q(y,se,pe,Ne)):t.texImage2D(i.TEXTURE_2D,0,we,se.width,se.height,0,pe,Ne,se.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){L&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,we,Ve[0].width,Ve[0].height,se.depth);for(let ne=0,j=Ve.length;ne<j;ne++)if(ue=Ve[ne],y.format!==Sn)if(pe!==null)if(L){if(le)if(y.layerUpdates.size>0){let ye=Mc(ue.width,ue.height,y.format,y.type);for(let ze of y.layerUpdates){let ct=ue.data.subarray(ze*ye/ue.data.BYTES_PER_ELEMENT,(ze+1)*ye/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,ze,ue.width,ue.height,1,pe,ct)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ue.width,ue.height,se.depth,pe,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,we,ue.width,ue.height,se.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ue.width,ue.height,se.depth,pe,Ne,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,we,ue.width,ue.height,se.depth,0,pe,Ne,ue.data)}else{L&&re&&t.texStorage2D(i.TEXTURE_2D,_e,we,Ve[0].width,Ve[0].height);for(let ne=0,j=Ve.length;ne<j;ne++)ue=Ve[ne],y.format!==Sn?pe!==null?L?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,ue.width,ue.height,pe,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,we,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?le&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ue.width,ue.height,pe,Ne,ue.data):t.texImage2D(i.TEXTURE_2D,ne,we,ue.width,ue.height,0,pe,Ne,ue.data)}else if(y.isDataArrayTexture)if(L){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,we,se.width,se.height,se.depth),le)if(y.layerUpdates.size>0){let ne=Mc(se.width,se.height,y.format,y.type);for(let j of y.layerUpdates){let ye=se.data.subarray(j*ne/se.data.BYTES_PER_ELEMENT,(j+1)*ne/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,se.width,se.height,1,pe,Ne,ye)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,pe,Ne,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,se.width,se.height,se.depth,0,pe,Ne,se.data);else if(y.isData3DTexture)L?(re&&t.texStorage3D(i.TEXTURE_3D,_e,we,se.width,se.height,se.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,pe,Ne,se.data)):t.texImage3D(i.TEXTURE_3D,0,we,se.width,se.height,se.depth,0,pe,Ne,se.data);else if(y.isFramebufferTexture){if(re)if(L)t.texStorage2D(i.TEXTURE_2D,_e,we,se.width,se.height);else{let ne=se.width,j=se.height;for(let ye=0;ye<_e;ye++)t.texImage2D(i.TEXTURE_2D,ye,we,ne,j,0,pe,Ne,null),ne>>=1,j>>=1}}else if(Ve.length>0){if(L&&re){let ne=ut(Ve[0]);t.texStorage2D(i.TEXTURE_2D,_e,we,ne.width,ne.height)}for(let ne=0,j=Ve.length;ne<j;ne++)ue=Ve[ne],L?le&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,pe,Ne,ue):t.texImage2D(i.TEXTURE_2D,ne,we,pe,Ne,ue);y.generateMipmaps=!1}else if(L){if(re){let ne=ut(se);t.texStorage2D(i.TEXTURE_2D,_e,we,ne.width,ne.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ne,se)}else t.texImage2D(i.TEXTURE_2D,0,we,pe,Ne,se);m(y)&&f($),Ee.__version=Y.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function ae(I,y,k){if(y.image.length!==6)return;let $=Ze(I,y),ee=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+k);let Y=n.get(ee);if(ee.version!==Y.__version||$===!0){t.activeTexture(i.TEXTURE0+k);let Ee=Je.getPrimaries(Je.workingColorSpace),oe=y.colorSpace===li?null:Je.getPrimaries(y.colorSpace),be=y.colorSpace===li||Ee===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Se=y.isCompressedTexture||y.image[0].isCompressedTexture,se=y.image[0]&&y.image[0].isDataTexture,pe=[];for(let j=0;j<6;j++)!Se&&!se?pe[j]=x(y.image[j],!0,s.maxCubemapSize):pe[j]=se?y.image[j].image:y.image[j],pe[j]=Ge(y,pe[j]);let Ne=pe[0],we=r.convert(y.format,y.colorSpace),ue=r.convert(y.type),Ve=b(y.internalFormat,we,ue,y.colorSpace),L=y.isVideoTexture!==!0,re=Y.__version===void 0||$===!0,le=ee.dataReady,_e=E(y,Ne);De(i.TEXTURE_CUBE_MAP,y);let ne;if(Se){L&&re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ve,Ne.width,Ne.height);for(let j=0;j<6;j++){ne=pe[j].mipmaps;for(let ye=0;ye<ne.length;ye++){let ze=ne[ye];y.format!==Sn?we!==null?L?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,0,0,ze.width,ze.height,we,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,Ve,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,0,0,ze.width,ze.height,we,ue,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,Ve,ze.width,ze.height,0,we,ue,ze.data)}}}else{if(ne=y.mipmaps,L&&re){ne.length>0&&_e++;let j=ut(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ve,j.width,j.height)}for(let j=0;j<6;j++)if(se){L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,pe[j].width,pe[j].height,we,ue,pe[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ve,pe[j].width,pe[j].height,0,we,ue,pe[j].data);for(let ye=0;ye<ne.length;ye++){let ct=ne[ye].image[j].image;L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,0,0,ct.width,ct.height,we,ue,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,Ve,ct.width,ct.height,0,we,ue,ct.data)}}else{L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,we,ue,pe[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ve,we,ue,pe[j]);for(let ye=0;ye<ne.length;ye++){let ze=ne[ye];L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,0,0,we,ue,ze.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,Ve,we,ue,ze.image[j])}}}m(y)&&f(i.TEXTURE_CUBE_MAP),Y.__version=ee.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function Re(I,y,k,$,ee,Y){let Ee=r.convert(k.format,k.colorSpace),oe=r.convert(k.type),be=b(k.internalFormat,Ee,oe,k.colorSpace),Se=n.get(y),se=n.get(k);if(se.__renderTarget=y,!Se.__hasExternalTextures){let pe=Math.max(1,y.width>>Y),Ne=Math.max(1,y.height>>Y);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,be,pe,Ne,y.depth,0,Ee,oe,null):t.texImage2D(ee,Y,be,pe,Ne,0,Ee,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),J(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,ee,se.__webglTexture,0,B(y)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,ee,se.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(I,y,k){if(i.bindRenderbuffer(i.RENDERBUFFER,I),y.depthBuffer){let $=y.depthTexture,ee=$&&$.isDepthTexture?$.type:null,Y=_(y.stencilBuffer,ee),Ee=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=B(y);J(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Y,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Y,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Y,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,I)}else{let $=y.textures;for(let ee=0;ee<$.length;ee++){let Y=$[ee],Ee=r.convert(Y.format,Y.colorSpace),oe=r.convert(Y.type),be=b(Y.internalFormat,Ee,oe,Y.colorSpace),Se=B(y);k&&J(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,be,y.width,y.height):J(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,be,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,be,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(I,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(y.depthTexture);$.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),G(y.depthTexture,0);let ee=$.__webglTexture,Y=B(y);if(y.depthTexture.format===Ns)J(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(y.depthTexture.format===Zs)J(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function mt(I){let y=n.get(I),k=I.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==I.depthTexture){let $=I.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){let ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",ee)};$.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=$}if(I.depthTexture&&!y.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let $=I.texture.mipmaps;$&&$.length>0?Fe(y.__webglFramebuffer[0],I):Fe(y.__webglFramebuffer,I)}else if(k){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=i.createRenderbuffer(),Ie(y.__webglDepthbuffer[$],I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Y)}}else{let $=I.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ie(y.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(I,y,k){let $=n.get(I);y!==void 0&&Re($.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&mt(I)}function P(I){let y=I.texture,k=n.get(I),$=n.get(y);I.addEventListener("dispose",T);let ee=I.textures,Y=I.isWebGLCubeRenderTarget===!0,Ee=ee.length>1;if(Ee||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=y.version,o.memory.textures++),Y){k.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[oe]=[];for(let be=0;be<y.mipmaps.length;be++)k.__webglFramebuffer[oe][be]=i.createFramebuffer()}else k.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let oe=0;oe<y.mipmaps.length;oe++)k.__webglFramebuffer[oe]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let oe=0,be=ee.length;oe<be;oe++){let Se=n.get(ee[oe]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&J(I)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let oe=0;oe<ee.length;oe++){let be=ee[oe];k.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[oe]);let Se=r.convert(be.format,be.colorSpace),se=r.convert(be.type),pe=b(be.internalFormat,Se,se,be.colorSpace,I.isXRRenderTarget===!0),Ne=B(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,pe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,k.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(k.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),De(i.TEXTURE_CUBE_MAP,y);for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Re(k.__webglFramebuffer[oe][be],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be);else Re(k.__webglFramebuffer[oe],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(y)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let oe=0,be=ee.length;oe<be;oe++){let Se=ee[oe],se=n.get(Se),pe=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,se.__webglTexture),De(pe,Se),Re(k.__webglFramebuffer,I,Se,i.COLOR_ATTACHMENT0+oe,pe,0),m(Se)&&f(pe)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(oe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,$.__webglTexture),De(oe,y),y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Re(k.__webglFramebuffer[be],I,y,i.COLOR_ATTACHMENT0,oe,be);else Re(k.__webglFramebuffer,I,y,i.COLOR_ATTACHMENT0,oe,0);m(y)&&f(oe),t.unbindTexture()}I.depthBuffer&&mt(I)}function st(I){let y=I.textures;for(let k=0,$=y.length;k<$;k++){let ee=y[k];if(m(ee)){let Y=w(I),Ee=n.get(ee).__webglTexture;t.bindTexture(Y,Ee),f(Y),t.unbindTexture()}}}let Ae=[],$e=[];function Te(I){if(I.samples>0){if(J(I)===!1){let y=I.textures,k=I.width,$=I.height,ee=i.COLOR_BUFFER_BIT,Y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(I),oe=y.length>1;if(oe)for(let Se=0;Se<y.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let be=I.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Se=0;Se<y.length;Se++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Se]);let se=n.get(y[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,k,$,0,0,k,$,ee,i.NEAREST),c===!0&&(Ae.length=0,$e.length=0,Ae.push(i.COLOR_ATTACHMENT0+Se),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ae.push(Y),$e.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$e)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Se=0;Se<y.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Se]);let se=n.get(y[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function B(I){return Math.min(s.maxSamples,I.samples)}function J(I){let y=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function me(I){let y=o.render.frame;h.get(I)!==y&&(h.set(I,y),I.update())}function Ge(I,y){let k=I.colorSpace,$=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==Yi&&k!==li&&(Je.getTransfer(k)===nt?($!==Sn||ee!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),y}function ut(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=Xe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=J}function Ux(i,e){function t(n,s=li){let r,o=Je.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===So)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ac)return i.BYTE;if(n===oc)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===Mo)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===qs)return i.HALF_FLOAT;if(n===cc)return i.ALPHA;if(n===hc)return i.RGB;if(n===Sn)return i.RGBA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===Zs)return i.DEPTH_STENCIL;if(n===wo)return i.RED;if(n===To)return i.RED_INTEGER;if(n===uc)return i.RG;if(n===Eo)return i.RG_INTEGER;if(n===Ao)return i.RGBA_INTEGER;if(n===Vr||n===Hr||n===Gr||n===Wr)if(o===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Ro||n===Io||n===Po)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lo||n===Do||n===Uo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lo||n===Do)return o===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fo||n===No||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===No)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ho)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xr||n===$o||n===Jo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xr)return o===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===Ko||n===jo||n===Qo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sl=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},Fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nx=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:Fx,fragmentShader:Nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends si{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,x=new Uc,m={},f=t.getContextAttributes(),w=null,b=null,_=[],E=[],R=new Le,T=null,A=new kt;A.viewport=new gt;let v=new kt;v.viewport=new gt;let M=[A,v],C=new co,F=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ce=_[q];return ce===void 0&&(ce=new Hs,_[q]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(q){let ce=_[q];return ce===void 0&&(ce=new Hs,_[q]=ce),ce.getGripSpace()},this.getHand=function(q){let ce=_[q];return ce===void 0&&(ce=new Hs,_[q]=ce),ce.getHandSpace()};function z(q){let ce=E.indexOf(q.inputSource);if(ce===-1)return;let ae=_[ce];ae!==void 0&&(ae.update(q.inputSource,q.frame,l||o),ae.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",H);for(let q=0;q<_.length;q++){let ce=E[q];ce!==null&&(E[q]=null,_[q].disconnect(ce))}F=null,N=null,x.reset();for(let q in m)delete m[q];e.setRenderTarget(w),p=null,d=null,u=null,s=null,b=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",H),f.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(s,t)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Re=null,Ie=null;f.depth&&(Ie=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=f.stencil?Zs:Ns,Re=f.stencil?Ys:Pi);let Fe={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};d=u.createProjectionLayer(Fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new vn(d.textureWidth,d.textureHeight,{format:Sn,type:Xn,depthTexture:new Ir(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new vn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(q){for(let ce=0;ce<q.removed.length;ce++){let ae=q.removed[ce],Re=E.indexOf(ae);Re>=0&&(E[Re]=null,_[Re].disconnect(ae))}for(let ce=0;ce<q.added.length;ce++){let ae=q.added[ce],Re=E.indexOf(ae);if(Re===-1){for(let Fe=0;Fe<_.length;Fe++)if(Fe>=E.length){E.push(ae),Re=Fe;break}else if(E[Fe]===null){E[Fe]=ae,Re=Fe;break}if(Re===-1)break}let Ie=_[Re];Ie&&Ie.connect(ae)}}let K=new D,V=new D;function Q(q,ce,ae){K.setFromMatrixPosition(ce.matrixWorld),V.setFromMatrixPosition(ae.matrixWorld);let Re=K.distanceTo(V),Ie=ce.projectionMatrix.elements,Fe=ae.projectionMatrix.elements,mt=Ie[14]/(Ie[10]-1),Xe=Ie[14]/(Ie[10]+1),P=(Ie[9]+1)/Ie[5],st=(Ie[9]-1)/Ie[5],Ae=(Ie[8]-1)/Ie[0],$e=(Fe[8]+1)/Fe[0],Te=mt*Ae,B=mt*$e,J=Re/(-Ae+$e),me=J*-Ae;if(ce.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(me),q.translateZ(J),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ie[10]===-1)q.projectionMatrix.copy(ce.projectionMatrix),q.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let Ge=mt+J,ut=Xe+J,I=Te-me,y=B+(Re-me),k=P*Xe/ut*Ge,$=st*Xe/ut*Ge;q.projectionMatrix.makePerspective(I,y,k,$,Ge,ut),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function te(q,ce){ce===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ce.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ce=q.near,ae=q.far;x.texture!==null&&(x.depthNear>0&&(ce=x.depthNear),x.depthFar>0&&(ae=x.depthFar)),C.near=v.near=A.near=ce,C.far=v.far=A.far=ae,(F!==C.near||N!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),F=C.near,N=C.far),C.layers.mask=q.layers.mask|6,A.layers.mask=C.layers.mask&3,v.layers.mask=C.layers.mask&5;let Re=q.parent,Ie=C.cameras;te(C,Re);for(let Fe=0;Fe<Ie.length;Fe++)te(Ie[Fe],Re);Ie.length===2?Q(C,A,v):C.projectionMatrix.copy(A.projectionMatrix),xe(q,C,Re)};function xe(q,ce,ae){ae===null?q.matrix.copy(ce.matrixWorld):(q.matrix.copy(ae.matrixWorld),q.matrix.invert(),q.matrix.multiply(ce.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ce.projectionMatrix),q.projectionMatrixInverse.copy(ce.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Os*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(q){return m[q]};let De=null;function Ze(q,ce){if(h=ce.getViewerPose(l||o),g=ce,h!==null){let ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Re=!1;ae.length!==C.cameras.length&&(C.cameras.length=0,Re=!0);for(let Xe=0;Xe<ae.length;Xe++){let P=ae[Xe],st=null;if(p!==null)st=p.getViewport(P);else{let $e=u.getViewSubImage(d,P);st=$e.viewport,Xe===0&&(e.setRenderTargetTextures(b,$e.colorTexture,$e.depthStencilTexture),e.setRenderTarget(b))}let Ae=M[Xe];Ae===void 0&&(Ae=new kt,Ae.layers.enable(Xe),Ae.viewport=new gt,M[Xe]=Ae),Ae.matrix.fromArray(P.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(P.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(st.x,st.y,st.width,st.height),Xe===0&&(C.matrix.copy(Ae.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Re===!0&&C.cameras.push(Ae)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let Xe=u.getDepthInformation(ae[0]);Xe&&Xe.isValid&&Xe.texture&&x.init(Xe,s.renderState)}if(Ie&&Ie.includes("camera-access")&&(e.state.unbindTexture(),u))for(let Xe=0;Xe<ae.length;Xe++){let P=ae[Xe].camera;if(P){let st=m[P];st||(st=new sl,m[P]=st);let Ae=u.getCameraImage(P);st.sourceTexture=Ae}}}for(let ae=0;ae<_.length;ae++){let Re=E[ae],Ie=_[ae];Re!==null&&Ie!==void 0&&Ie.update(Re,ce,l||o)}De&&De(q,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let Be=new Ku;Be.setAnimationLoop(Ze),this.setAnimationLoop=function(q){De=q},this.dispose=function(){}}},rs=new yn,Ox=new it;function Bx(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,xc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,b,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,w,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Dt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Dt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),b=w.envMap,_=w.envMapRotation;b&&(m.envMap.value=b,rs.copy(_),rs.x*=-1,rs.y*=-1,rs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.envMapRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(rs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Dt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,b){let _=b.program;n.uniformBlockBinding(w,_)}function l(w,b){let _=s[w.id];_===void 0&&(g(w),_=h(w),s[w.id]=_,w.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(w,E);let R=e.render.frame;r[w.id]!==R&&(d(w),r[w.id]=R)}function h(w){let b=u();w.__bindingPointIndex=b;let _=i.createBuffer(),E=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let b=s[w.id],_=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,T=_.length;R<T;R++){let A=Array.isArray(_[R])?_[R]:[_[R]];for(let v=0,M=A.length;v<M;v++){let C=A[v];if(p(C,R,v,E)===!0){let F=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],z=0;for(let G=0;G<N.length;G++){let H=N[G],K=x(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,F+z,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,z),z+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,b,_,E){let R=w.value,T=b+"_"+_;if(E[T]===void 0)return typeof R=="number"||typeof R=="boolean"?E[T]=R:E[T]=R.clone(),!0;{let A=E[T];if(typeof R=="number"||typeof R=="boolean"){if(A!==R)return E[T]=R,!0}else if(A.equals(R)===!1)return A.copy(R),!0}return!1}function g(w){let b=w.uniforms,_=0,E=16;for(let T=0,A=b.length;T<A;T++){let v=Array.isArray(b[T])?b[T]:[b[T]];for(let M=0,C=v.length;M<C;M++){let F=v[M],N=Array.isArray(F.value)?F.value:[F.value];for(let z=0,G=N.length;z<G;z++){let H=N[z],K=x(H),V=_%E,Q=V%K.boundary,te=V+Q;_+=Q,te!==0&&E-te<K.storage&&(_+=E-te),F.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=K.storage}}}let R=_%E;return R>0&&(_+=E-R),w.__size=_,w.__cache={},this}function x(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var rl=class{constructor(e={}){let{canvas:t=Su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Qt;let R=0,T=0,A=null,v=-1,M=null,C=new gt,F=new gt,N=null,z=new Qe(0),G=0,H=t.width,K=t.height,V=1,Q=null,te=null,xe=new gt(0,0,H,K),De=new gt(0,0,H,K),Ze=!1,Be=new Ki,q=!1,ce=!1,ae=new it,Re=new D,Ie=new gt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Xe(){return A===null?V:1}let P=n;function st(S,U){return t.getContext(S,U)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ne,!1),P===null){let U="webgl2";if(P=st(U,S),P===null)throw st(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ae,$e,Te,B,J,me,Ge,ut,I,y,k,$,ee,Y,Ee,oe,be,Se,se,pe,Ne,we,ue,Ve;function L(){Ae=new ig(P),Ae.init(),we=new Ux(P,Ae),$e=new J0(P,Ae,e,we),Te=new Lx(P,Ae),$e.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),B=new ag(P),J=new vx,me=new Dx(P,Ae,Te,J,$e,we,B),Ge=new j0(_),ut=new ng(_),I=new dp(P),ue=new Z0(P,I),y=new sg(P,I,B,ue),k=new lg(P,y,I,B),se=new og(P,$e,me),oe=new K0(J),$=new _x(_,Ge,ut,Ae,$e,ue,oe),ee=new Bx(_,J),Y=new Mx,Ee=new Ax(Ae),Se=new Y0(_,Ge,ut,Te,k,p,c),be=new Ix(_,k,$e),Ve=new zx(P,B,$e,Te),pe=new $0(P,Ae,B),Ne=new rg(P,Ae,B),B.programs=$.programs,_.capabilities=$e,_.extensions=Ae,_.properties=J,_.renderLists=Y,_.shadowMap=be,_.state=Te,_.info=B}L();let re=new Fc(_,P);this.xr=re,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=Ae.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ae.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(H,K,!1))},this.getSize=function(S){return S.set(H,K)},this.setSize=function(S,U,W=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,K=U,t.width=Math.floor(S*V),t.height=Math.floor(U*V),W===!0&&(t.style.width=S+"px",t.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(H*V,K*V).floor()},this.setDrawingBufferSize=function(S,U,W){H=S,K=U,V=W,t.width=Math.floor(S*W),t.height=Math.floor(U*W),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(xe)},this.setViewport=function(S,U,W,X){S.isVector4?xe.set(S.x,S.y,S.z,S.w):xe.set(S,U,W,X),Te.viewport(C.copy(xe).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(De)},this.setScissor=function(S,U,W,X){S.isVector4?De.set(S.x,S.y,S.z,S.w):De.set(S,U,W,X),Te.scissor(F.copy(De).multiplyScalar(V).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(S){Te.setScissorTest(Ze=S)},this.setOpaqueSort=function(S){Q=S},this.setTransparentSort=function(S){te=S},this.getClearColor=function(S){return S.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,W=!0){let X=0;if(S){let O=!1;if(A!==null){let ie=A.texture.format;O=ie===Ao||ie===Eo||ie===To}if(O){let ie=A.texture.type,de=ie===Xn||ie===Pi||ie===Xs||ie===Ys||ie===bo||ie===So,ve=Se.getClearColor(),ge=Se.getClearAlpha(),Ue=ve.r,Oe=ve.g,Ce=ve.b;de?(g[0]=Ue,g[1]=Oe,g[2]=Ce,g[3]=ge,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Ue,x[1]=Oe,x[2]=Ce,x[3]=ge,P.clearBufferiv(P.COLOR,0,x))}else X|=P.COLOR_BUFFER_BIT}U&&(X|=P.DEPTH_BUFFER_BIT),W&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Se.dispose(),Y.dispose(),Ee.dispose(),J.dispose(),Ge.dispose(),ut.dispose(),k.dispose(),ue.dispose(),Ve.dispose(),$.dispose(),re.dispose(),re.removeEventListener("sessionstart",kn),re.removeEventListener("sessionend",sh),Bi.stop()};function le(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let S=B.autoReset,U=be.enabled,W=be.autoUpdate,X=be.needsUpdate,O=be.type;L(),B.autoReset=S,be.enabled=U,be.autoUpdate=W,be.needsUpdate=X,be.type=O}function ne(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function j(S){let U=S.target;U.removeEventListener("dispose",j),ye(U)}function ye(S){ze(S),J.remove(S)}function ze(S){let U=J.get(S).programs;U!==void 0&&(U.forEach(function(W){$.releaseProgram(W)}),S.isShaderMaterial&&$.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,W,X,O,ie){U===null&&(U=Fe);let de=O.isMesh&&O.matrixWorld.determinant()<0,ve=nf(S,U,W,X,O);Te.setMaterial(X,de);let ge=W.index,Ue=1;if(X.wireframe===!0){if(ge=y.getWireframeAttribute(W),ge===void 0)return;Ue=2}let Oe=W.drawRange,Ce=W.attributes.position,qe=Oe.start*Ue,rt=(Oe.start+Oe.count)*Ue;ie!==null&&(qe=Math.max(qe,ie.start*Ue),rt=Math.min(rt,(ie.start+ie.count)*Ue)),ge!==null?(qe=Math.max(qe,0),rt=Math.min(rt,ge.count)):Ce!=null&&(qe=Math.max(qe,0),rt=Math.min(rt,Ce.count));let Mt=rt-qe;if(Mt<0||Mt===1/0)return;ue.setup(O,X,ve,W,ge);let dt,at=pe;if(ge!==null&&(dt=I.get(ge),at=Ne,at.setIndex(dt)),O.isMesh)X.wireframe===!0?(Te.setLineWidth(X.wireframeLinewidth*Xe()),at.setMode(P.LINES)):at.setMode(P.TRIANGLES);else if(O.isLine){let Pe=X.linewidth;Pe===void 0&&(Pe=1),Te.setLineWidth(Pe*Xe()),O.isLineSegments?at.setMode(P.LINES):O.isLineLoop?at.setMode(P.LINE_LOOP):at.setMode(P.LINE_STRIP)}else O.isPoints?at.setMode(P.POINTS):O.isSprite&&at.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Zi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))at.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Pe=O._multiDrawStarts,_t=O._multiDrawCounts,je=O._multiDrawCount,cn=ge?I.get(ge).bytesPerElement:1,_s=J.get(X).currentProgram.getUniforms();for(let hn=0;hn<je;hn++)_s.setValue(P,"_gl_DrawID",hn),at.render(Pe[hn]/cn,_t[hn])}else if(O.isInstancedMesh)at.renderInstances(qe,Mt,O.count);else if(W.isInstancedBufferGeometry){let Pe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,_t=Math.min(W.instanceCount,Pe);at.renderInstances(qe,Mt,_t)}else at.render(qe,Mt)};function ct(S,U,W){S.transparent===!0&&S.side===bn&&S.forceSinglePass===!1?(S.side=Dt,S.needsUpdate=!0,la(S,U,W),S.side=Ln,S.needsUpdate=!0,la(S,U,W),S.side=bn):la(S,U,W)}this.compile=function(S,U,W=null){W===null&&(W=S),f=Ee.get(W),f.init(U),b.push(f),W.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),S!==W&&S.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let X=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ie=O.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){let ve=ie[de];ct(ve,W,O),X.add(ve)}else ct(ie,W,O),X.add(ie)}),f=b.pop(),X},this.compileAsync=function(S,U,W=null){let X=this.compile(S,U,W);return new Promise(O=>{function ie(){if(X.forEach(function(de){J.get(de).currentProgram.isReady()&&X.delete(de)}),X.size===0){O(S);return}setTimeout(ie,10)}Ae.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let et=null;function Kn(S){et&&et(S)}function kn(){Bi.stop()}function sh(){Bi.start()}let Bi=new Ku;Bi.setAnimationLoop(Kn),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(S){et=S,re.setAnimationLoop(S),S===null?Bi.stop():Bi.start()},re.addEventListener("sessionstart",kn),re.addEventListener("sessionend",sh),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,U,A),f=Ee.get(S,b.length),f.init(U),b.push(f),ae.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Be.setFromProjectionMatrix(ae,Pn,U.reversedDepth),ce=this.localClippingEnabled,q=oe.init(this.clippingPlanes,ce),m=Y.get(S,w.length),m.init(),w.push(m),re.enabled===!0&&re.isPresenting===!0){let ie=_.xr.getDepthSensingMesh();ie!==null&&yl(ie,U,-1/0,_.sortObjects)}yl(S,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Q,te),mt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,mt&&Se.addToRenderList(m,S),this.info.render.frame++,q===!0&&oe.beginShadows();let W=f.state.shadowsArray;be.render(W,S,U),q===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,O=m.transmissive;if(f.setupLights(),U.isArrayCamera){let ie=U.cameras;if(O.length>0)for(let de=0,ve=ie.length;de<ve;de++){let ge=ie[de];ah(X,O,S,ge)}mt&&Se.render(S);for(let de=0,ve=ie.length;de<ve;de++){let ge=ie[de];rh(m,S,ge,ge.viewport)}}else O.length>0&&ah(X,O,S,U),mt&&Se.render(S),rh(m,S,U);A!==null&&T===0&&(me.updateMultisampleRenderTarget(A),me.updateRenderTargetMipmap(A)),S.isScene===!0&&S.onAfterRender(_,S,U),ue.resetDefaultState(),v=-1,M=null,b.pop(),b.length>0?(f=b[b.length-1],q===!0&&oe.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function yl(S,U,W,X){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Be.intersectsSprite(S)){X&&Ie.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ae);let de=k.update(S),ve=S.material;ve.visible&&m.push(S,de,ve,W,Ie.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Be.intersectsObject(S))){let de=k.update(S),ve=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ie.copy(S.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ie.copy(de.boundingSphere.center)),Ie.applyMatrix4(S.matrixWorld).applyMatrix4(ae)),Array.isArray(ve)){let ge=de.groups;for(let Ue=0,Oe=ge.length;Ue<Oe;Ue++){let Ce=ge[Ue],qe=ve[Ce.materialIndex];qe&&qe.visible&&m.push(S,de,qe,W,Ie.z,Ce)}}else ve.visible&&m.push(S,de,ve,W,Ie.z,null)}}let ie=S.children;for(let de=0,ve=ie.length;de<ve;de++)yl(ie[de],U,W,X)}function rh(S,U,W,X){let O=S.opaque,ie=S.transmissive,de=S.transparent;f.setupLightsView(W),q===!0&&oe.setGlobalState(_.clippingPlanes,W),X&&Te.viewport(C.copy(X)),O.length>0&&oa(O,U,W),ie.length>0&&oa(ie,U,W),de.length>0&&oa(de,U,W),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function ah(S,U,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new vn(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?qs:Xn,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let ie=f.state.transmissionRenderTarget[X.id],de=X.viewport||C;ie.setSize(de.z*_.transmissionResolutionScale,de.w*_.transmissionResolutionScale);let ve=_.getRenderTarget(),ge=_.getActiveCubeFace(),Ue=_.getActiveMipmapLevel();_.setRenderTarget(ie),_.getClearColor(z),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),mt&&Se.render(W);let Oe=_.toneMapping;_.toneMapping=oi;let Ce=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),q===!0&&oe.setGlobalState(_.clippingPlanes,X),oa(S,W,X),me.updateMultisampleRenderTarget(ie),me.updateRenderTargetMipmap(ie),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let rt=0,Mt=U.length;rt<Mt;rt++){let dt=U[rt],at=dt.object,Pe=dt.geometry,_t=dt.material,je=dt.group;if(_t.side===bn&&at.layers.test(X.layers)){let cn=_t.side;_t.side=Dt,_t.needsUpdate=!0,oh(at,W,X,Pe,_t,je),_t.side=cn,_t.needsUpdate=!0,qe=!0}}qe===!0&&(me.updateMultisampleRenderTarget(ie),me.updateRenderTargetMipmap(ie))}_.setRenderTarget(ve,ge,Ue),_.setClearColor(z,G),Ce!==void 0&&(X.viewport=Ce),_.toneMapping=Oe}function oa(S,U,W){let X=U.isScene===!0?U.overrideMaterial:null;for(let O=0,ie=S.length;O<ie;O++){let de=S[O],ve=de.object,ge=de.geometry,Ue=de.group,Oe=de.material;Oe.allowOverride===!0&&X!==null&&(Oe=X),ve.layers.test(W.layers)&&oh(ve,U,W,ge,Oe,Ue)}}function oh(S,U,W,X,O,ie){S.onBeforeRender(_,U,W,X,O,ie),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(_,U,W,X,S,ie),O.transparent===!0&&O.side===bn&&O.forceSinglePass===!1?(O.side=Dt,O.needsUpdate=!0,_.renderBufferDirect(W,U,X,O,S,ie),O.side=Ln,O.needsUpdate=!0,_.renderBufferDirect(W,U,X,O,S,ie),O.side=bn):_.renderBufferDirect(W,U,X,O,S,ie),S.onAfterRender(_,U,W,X,O,ie)}function la(S,U,W){U.isScene!==!0&&(U=Fe);let X=J.get(S),O=f.state.lights,ie=f.state.shadowsArray,de=O.state.version,ve=$.getParameters(S,O.state,ie,U,W),ge=$.getProgramCacheKey(ve),Ue=X.programs;X.environment=S.isMeshStandardMaterial?U.environment:null,X.fog=U.fog,X.envMap=(S.isMeshStandardMaterial?ut:Ge).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ue===void 0&&(S.addEventListener("dispose",j),Ue=new Map,X.programs=Ue);let Oe=Ue.get(ge);if(Oe!==void 0){if(X.currentProgram===Oe&&X.lightsStateVersion===de)return ch(S,ve),Oe}else ve.uniforms=$.getUniforms(S),S.onBeforeCompile(ve,_),Oe=$.acquireProgram(ve,ge),Ue.set(ge,Oe),X.uniforms=ve.uniforms;let Ce=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ce.clippingPlanes=oe.uniform),ch(S,ve),X.needsLights=rf(S),X.lightsStateVersion=de,X.needsLights&&(Ce.ambientLightColor.value=O.state.ambient,Ce.lightProbe.value=O.state.probe,Ce.directionalLights.value=O.state.directional,Ce.directionalLightShadows.value=O.state.directionalShadow,Ce.spotLights.value=O.state.spot,Ce.spotLightShadows.value=O.state.spotShadow,Ce.rectAreaLights.value=O.state.rectArea,Ce.ltc_1.value=O.state.rectAreaLTC1,Ce.ltc_2.value=O.state.rectAreaLTC2,Ce.pointLights.value=O.state.point,Ce.pointLightShadows.value=O.state.pointShadow,Ce.hemisphereLights.value=O.state.hemi,Ce.directionalShadowMap.value=O.state.directionalShadowMap,Ce.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ce.spotShadowMap.value=O.state.spotShadowMap,Ce.spotLightMatrix.value=O.state.spotLightMatrix,Ce.spotLightMap.value=O.state.spotLightMap,Ce.pointShadowMap.value=O.state.pointShadowMap,Ce.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Oe,X.uniformsList=null,Oe}function lh(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=js.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function ch(S,U){let W=J.get(S);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function nf(S,U,W,X,O){U.isScene!==!0&&(U=Fe),me.resetTextureUnits();let ie=U.fog,de=X.isMeshStandardMaterial?U.environment:null,ve=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Yi,ge=(X.isMeshStandardMaterial?ut:Ge).get(X.envMap||de),Ue=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Oe=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ce=!!W.morphAttributes.position,qe=!!W.morphAttributes.normal,rt=!!W.morphAttributes.color,Mt=oi;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Mt=_.toneMapping);let dt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,at=dt!==void 0?dt.length:0,Pe=J.get(X),_t=f.state.lights;if(q===!0&&(ce===!0||S!==M)){let Kt=S===M&&X.id===v;oe.setState(X,S,Kt)}let je=!1;X.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==_t.state.version||Pe.outputColorSpace!==ve||O.isBatchedMesh&&Pe.batching===!1||!O.isBatchedMesh&&Pe.batching===!0||O.isBatchedMesh&&Pe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Pe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Pe.instancing===!1||!O.isInstancedMesh&&Pe.instancing===!0||O.isSkinnedMesh&&Pe.skinning===!1||!O.isSkinnedMesh&&Pe.skinning===!0||O.isInstancedMesh&&Pe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Pe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Pe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Pe.instancingMorph===!1&&O.morphTexture!==null||Pe.envMap!==ge||X.fog===!0&&Pe.fog!==ie||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==oe.numPlanes||Pe.numIntersection!==oe.numIntersection)||Pe.vertexAlphas!==Ue||Pe.vertexTangents!==Oe||Pe.morphTargets!==Ce||Pe.morphNormals!==qe||Pe.morphColors!==rt||Pe.toneMapping!==Mt||Pe.morphTargetsCount!==at)&&(je=!0):(je=!0,Pe.__version=X.version);let cn=Pe.currentProgram;je===!0&&(cn=la(X,U,O));let _s=!1,hn=!1,cr=!1,vt=cn.getUniforms(),mn=Pe.uniforms;if(Te.useProgram(cn.program)&&(_s=!0,hn=!0,cr=!0),X.id!==v&&(v=X.id,hn=!0),_s||M!==S){Te.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),vt.setValue(P,"projectionMatrix",S.projectionMatrix),vt.setValue(P,"viewMatrix",S.matrixWorldInverse);let nn=vt.map.cameraPosition;nn!==void 0&&nn.setValue(P,Re.setFromMatrixPosition(S.matrixWorld)),$e.logarithmicDepthBuffer&&vt.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&vt.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,hn=!0,cr=!0)}if(O.isSkinnedMesh){vt.setOptional(P,O,"bindMatrix"),vt.setOptional(P,O,"bindMatrixInverse");let Kt=O.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),vt.setValue(P,"boneTexture",Kt.boneTexture,me))}O.isBatchedMesh&&(vt.setOptional(P,O,"batchingTexture"),vt.setValue(P,"batchingTexture",O._matricesTexture,me),vt.setOptional(P,O,"batchingIdTexture"),vt.setValue(P,"batchingIdTexture",O._indirectTexture,me),vt.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&vt.setValue(P,"batchingColorTexture",O._colorsTexture,me));let gn=W.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&se.update(O,W,cn),(hn||Pe.receiveShadow!==O.receiveShadow)&&(Pe.receiveShadow=O.receiveShadow,vt.setValue(P,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(mn.envMap.value=ge,mn.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&U.environment!==null&&(mn.envMapIntensity.value=U.environmentIntensity),hn&&(vt.setValue(P,"toneMappingExposure",_.toneMappingExposure),Pe.needsLights&&sf(mn,cr),ie&&X.fog===!0&&ee.refreshFogUniforms(mn,ie),ee.refreshMaterialUniforms(mn,X,V,K,f.state.transmissionRenderTarget[S.id]),js.upload(P,lh(Pe),mn,me)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(js.upload(P,lh(Pe),mn,me),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&vt.setValue(P,"center",O.center),vt.setValue(P,"modelViewMatrix",O.modelViewMatrix),vt.setValue(P,"normalMatrix",O.normalMatrix),vt.setValue(P,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Kt=X.uniformsGroups;for(let nn=0,Ml=Kt.length;nn<Ml;nn++){let zi=Kt[nn];Ve.update(zi,cn),Ve.bind(zi,cn)}}return cn}function sf(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function rf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(S,U,W){let X=J.get(S);X.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),J.get(S.texture).__webglTexture=U,J.get(S.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let W=J.get(S);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0};let af=P.createFramebuffer();this.setRenderTarget=function(S,U=0,W=0){A=S,R=U,T=W;let X=!0,O=null,ie=!1,de=!1;if(S){let ge=J.get(S);if(ge.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(ge.__webglFramebuffer===void 0)me.setupRenderTarget(S);else if(ge.__hasExternalTextures)me.rebindTextures(S,J.get(S.texture).__webglTexture,J.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ce=S.depthTexture;if(ge.__boundDepthTexture!==Ce){if(Ce!==null&&J.has(Ce)&&(S.width!==Ce.image.width||S.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(S)}}let Ue=S.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(de=!0);let Oe=J.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Oe[U])?O=Oe[U][W]:O=Oe[U],ie=!0):S.samples>0&&me.useMultisampledRTT(S)===!1?O=J.get(S).__webglMultisampledFramebuffer:Array.isArray(Oe)?O=Oe[W]:O=Oe,C.copy(S.viewport),F.copy(S.scissor),N=S.scissorTest}else C.copy(xe).multiplyScalar(V).floor(),F.copy(De).multiplyScalar(V).floor(),N=Ze;if(W!==0&&(O=af),Te.bindFramebuffer(P.FRAMEBUFFER,O)&&X&&Te.drawBuffers(S,O),Te.viewport(C),Te.scissor(F),Te.setScissorTest(N),ie){let ge=J.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,ge.__webglTexture,W)}else if(de){let ge=U;for(let Ue=0;Ue<S.textures.length;Ue++){let Oe=J.get(S.textures[Ue]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ue,Oe.__webglTexture,W,ge)}}else if(S!==null&&W!==0){let ge=J.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ge.__webglTexture,W)}v=-1},this.readRenderTargetPixels=function(S,U,W,X,O,ie,de,ve=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=J.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&de!==void 0&&(ge=ge[de]),ge){Te.bindFramebuffer(P.FRAMEBUFFER,ge);try{let Ue=S.textures[ve],Oe=Ue.format,Ce=Ue.type;if(!$e.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$e.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-X&&W>=0&&W<=S.height-O&&(S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ve),P.readPixels(U,W,X,O,we.convert(Oe),we.convert(Ce),ie))}finally{let Ue=A!==null?J.get(A).__webglFramebuffer:null;Te.bindFramebuffer(P.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(S,U,W,X,O,ie,de,ve=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=J.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&de!==void 0&&(ge=ge[de]),ge)if(U>=0&&U<=S.width-X&&W>=0&&W<=S.height-O){Te.bindFramebuffer(P.FRAMEBUFFER,ge);let Ue=S.textures[ve],Oe=Ue.format,Ce=Ue.type;if(!$e.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$e.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,qe),P.bufferData(P.PIXEL_PACK_BUFFER,ie.byteLength,P.STREAM_READ),S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ve),P.readPixels(U,W,X,O,we.convert(Oe),we.convert(Ce),0);let rt=A!==null?J.get(A).__webglFramebuffer:null;Te.bindFramebuffer(P.FRAMEBUFFER,rt);let Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await wu(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,qe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ie),P.deleteBuffer(qe),P.deleteSync(Mt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,W=0){let X=Math.pow(2,-W),O=Math.floor(S.image.width*X),ie=Math.floor(S.image.height*X),de=U!==null?U.x:0,ve=U!==null?U.y:0;me.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,de,ve,O,ie),Te.unbindTexture()};let of=P.createFramebuffer(),lf=P.createFramebuffer();this.copyTextureToTexture=function(S,U,W=null,X=null,O=0,ie=null){ie===null&&(O!==0?(Zi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=O,O=0):ie=0);let de,ve,ge,Ue,Oe,Ce,qe,rt,Mt,dt=S.isCompressedTexture?S.mipmaps[ie]:S.image;if(W!==null)de=W.max.x-W.min.x,ve=W.max.y-W.min.y,ge=W.isBox3?W.max.z-W.min.z:1,Ue=W.min.x,Oe=W.min.y,Ce=W.isBox3?W.min.z:0;else{let gn=Math.pow(2,-O);de=Math.floor(dt.width*gn),ve=Math.floor(dt.height*gn),S.isDataArrayTexture?ge=dt.depth:S.isData3DTexture?ge=Math.floor(dt.depth*gn):ge=1,Ue=0,Oe=0,Ce=0}X!==null?(qe=X.x,rt=X.y,Mt=X.z):(qe=0,rt=0,Mt=0);let at=we.convert(U.format),Pe=we.convert(U.type),_t;U.isData3DTexture?(me.setTexture3D(U,0),_t=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(me.setTexture2DArray(U,0),_t=P.TEXTURE_2D_ARRAY):(me.setTexture2D(U,0),_t=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let je=P.getParameter(P.UNPACK_ROW_LENGTH),cn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),_s=P.getParameter(P.UNPACK_SKIP_PIXELS),hn=P.getParameter(P.UNPACK_SKIP_ROWS),cr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,dt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ue),P.pixelStorei(P.UNPACK_SKIP_ROWS,Oe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ce);let vt=S.isDataArrayTexture||S.isData3DTexture,mn=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let gn=J.get(S),Kt=J.get(U),nn=J.get(gn.__renderTarget),Ml=J.get(Kt.__renderTarget);Te.bindFramebuffer(P.READ_FRAMEBUFFER,nn.__webglFramebuffer),Te.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let zi=0;zi<ge;zi++)vt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,J.get(S).__webglTexture,O,Ce+zi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,J.get(U).__webglTexture,ie,Mt+zi)),P.blitFramebuffer(Ue,Oe,de,ve,qe,rt,de,ve,P.DEPTH_BUFFER_BIT,P.NEAREST);Te.bindFramebuffer(P.READ_FRAMEBUFFER,null),Te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||J.has(S)){let gn=J.get(S),Kt=J.get(U);Te.bindFramebuffer(P.READ_FRAMEBUFFER,of),Te.bindFramebuffer(P.DRAW_FRAMEBUFFER,lf);for(let nn=0;nn<ge;nn++)vt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gn.__webglTexture,O,Ce+nn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,gn.__webglTexture,O),mn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Kt.__webglTexture,ie,Mt+nn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Kt.__webglTexture,ie),O!==0?P.blitFramebuffer(Ue,Oe,de,ve,qe,rt,de,ve,P.COLOR_BUFFER_BIT,P.NEAREST):mn?P.copyTexSubImage3D(_t,ie,qe,rt,Mt+nn,Ue,Oe,de,ve):P.copyTexSubImage2D(_t,ie,qe,rt,Ue,Oe,de,ve);Te.bindFramebuffer(P.READ_FRAMEBUFFER,null),Te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else mn?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(_t,ie,qe,rt,Mt,de,ve,ge,at,Pe,dt.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(_t,ie,qe,rt,Mt,de,ve,ge,at,dt.data):P.texSubImage3D(_t,ie,qe,rt,Mt,de,ve,ge,at,Pe,dt):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ie,qe,rt,de,ve,at,Pe,dt.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ie,qe,rt,dt.width,dt.height,at,dt.data):P.texSubImage2D(P.TEXTURE_2D,ie,qe,rt,de,ve,at,Pe,dt);P.pixelStorei(P.UNPACK_ROW_LENGTH,je),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,cn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,_s),P.pixelStorei(P.UNPACK_SKIP_ROWS,hn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,cr),ie===0&&U.generateMipmaps&&P.generateMipmap(_t),Te.unbindTexture()},this.copyTextureToTexture3D=function(S,U,W=null,X=null,O=0){return Zi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,W,X,O)},this.initRenderTarget=function(S){J.get(S).__webglFramebuffer===void 0&&me.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?me.setTextureCube(S,0):S.isData3DTexture?me.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?me.setTexture2DArray(S,0):me.setTexture2D(S,0),Te.unbindTexture()},this.resetState=function(){R=0,T=0,A=null,Te.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var tt=Object.freeze({halfWidth:22,height:78,glass:-5.5,rear:11.2,sofa:9.45,planterX:19.65,planterZ:9.87}),Zr={y:1.15,z:tt.sofa-.484},ls={x:0,y:1.64,z:(tt.glass+tt.rear)/2},nd=Math.atan2(Zr.y,Zr.z-tt.glass),Oc=Math.PI/180,ol=60*Oc,kx=.7*Math.PI/2;function Bc(i){let e=Math.max(48,Math.min(83,56-(i-1.6)*15+Math.max(0,1-i)*12)),t=e*Oc/2,n=Math.tan(t),s=52.6*Oc-t;return{fov:e,pitch:Math.min(Math.atan(.54*n)-nd,s),down:Math.atan(.27*n)-nd,up:kx}}function id(i,e){if(e.z>=0)return!1;let t=(tt.glass-i.z)/e.z,n=i.x+t*e.x,s=i.y+t*e.y;return t>=0&&Math.abs(n)<tt.halfWidth&&s>=0&&s<=tt.height}function sd(i,e){return Math.abs(i)>tt.halfWidth-.43||e>tt.rear-.45||e<tt.glass+.45||Math.abs(i)<2.31&&Math.abs(e-tt.sofa)<.865||Math.hypot(Math.abs(i)-2.55,e-tt.sofa-.04)<.694?!1:Math.hypot(Math.abs(i)-tt.planterX,e-tt.planterZ)>=.946}var bt=Math.PI*2,xt=144,Ot=3.18,Z=(i=0,e=0,t=0)=>new D(i,e,t),Ye=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),en=(i,e=xt)=>(i%e+e)%e;function rn(i=217){return(e=0,t=1)=>(i=Math.imul(1664525,i)+1013904223>>>0,e+(t-e)*i/4294967296)}var an=i=>i*bt/xt-.197*Math.sin(i*bt/48),ll=i=>bt/xt-.197*bt/48*Math.cos(i*bt/48),zc=[Z()];for(let i=1;i<=xt*20;i++){let e=an((i-.5)/20);zc.push(zc[i-1].clone().add(Z(Math.sin(e)/20,0,-Math.cos(e)/20)))}function Lt(i,e=0,t=0){let n=an(i),s=en(i)*20|0,r=zc[s];return Z(r.x+e*Math.cos(n)+(en(i)*20-s)*Math.sin(n)/20,t,r.z+e*Math.sin(n)-(en(i)*20-s)*Math.cos(n)/20)}function Vt(i,e=1){return Array.isArray(i)?i.map(t=>t*e):[(i>>16)*e/255,(i>>8&255)*e/255,(i&255)*e/255]}var lt=class{constructor(){this.p=[],this.c=[],this.uv=[],this.i=[],this.kind=[]}point(e,t=16777215,n=0,s=0,r=0){let o=this.p.length/3;return this.p.push(e.x,e.y,e.z),this.c.push(...typeof t=="number"?Vt(t):t),this.uv.push(n,s),this.kind.push(r),o}grid(e,t,n,s=!1,r=!1){let o=this.p.length/3,a=e+1-(s?1:0),c=t+1-(r?1:0);for(let l=0;l<c;l++)for(let h=0;h<a;h++)n(h/e,l/t,h,l);for(let l=0;l<t;l++)for(let h=0;h<e;h++){let u=o+l*a+h,d=o+l*a+(h+1)%a,p=o+(l+1)%c*a+h,g=o+(l+1)%c*a+(h+1)%a;this.i.push(u,d,p,d,g,p)}return this}tube(e,t,n,s=8,r=0){let o;return this.grid(s,e.length-1,(a,c,l,h)=>{if(!l){let d=e[Math.min(h+1,e.length-1)].clone().sub(e[Math.max(h-1,0)]).normalize(),p=o?.a||(Math.abs(d.x)<.9?Z(1):Z(0,0,1)),g=d.clone().cross(p).normalize();o={a:g.clone().cross(d),b:g}}let u=typeof t=="number"?t:t[h];this.point(e[h].clone().addScaledVector(o.a,u*Math.cos(bt*a)).addScaledVector(o.b,u*Math.sin(bt*a)),typeof n=="function"?n(c,h):n,a,c,r)},!0)}oval(e,t,n,s,r,o=12,a=7,c=0){this.grid(o,a,(l,h)=>{let u=Math.sin(h*Math.PI);this.point(Z(e.x+t*u*Math.cos(l*bt),e.y-n*Math.cos(h*Math.PI),e.z+s*u*Math.sin(l*bt)),r,l,h,c)},!0)}geometry(){let e=new It;for(let[t,n,s]of[["position",this.p,3],["color",this.c,3],["uv",this.uv,2],["kind",this.kind,1]])e.setAttribute(t,new ot(n,s));return e.setIndex(this.i),e.computeVertexNormals(),e}mesh(e,t){let n=new pt(this.geometry(),e);return t&&t.add(n),n}};function Pt(i,e,t,n={}){return new fn({uniforms:i,vertexShader:e,fragmentShader:t,side:bn,...n})}var ht={time:{value:0},wave:{value:null},lightmap:{value:null},stone:{value:null},sand:{value:null},tiles:{value:null},kelp:{value:0},deep:{value:0},preview:{value:0},gallery:{value:0}};async function rd(){let i=new Or;await Promise.all(Object.entries({wave:"water.png",lightmap:"light.png",stone:"reef.jpg",sand:"sand.jpg",tiles:"floor.jpg"}).map(async([e,t])=>{let n=await i.loadAsync(window.pelagiaFiles?.[t]||t);n.wrapS=n.wrapT=Fs,n.anisotropy=1,ht[e].value=n}))}var Yn=`
varying vec3 pos,nrm,tint;
varying vec2 st;
varying float id;
uniform float time,kelp,deep,gallery;
`,cs=Yn+`
attribute float kind;
attribute vec3 color;
void main(){
 pos=position;
 nrm=normal;
 tint=color;
 st=uv;
 id=kind;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,Zt=Yn+`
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
vec3 underwater(vec3 col,vec3 p,float dist){
 vec3 dir=normalize(p-cameraPosition);
 // Only the portion of the sight line beyond the glass absorbs light.
 float through=max(0.,dist-3.45);
 if(gallery>.5){
   through=min(32.,max(0.,${tt.glass.toFixed(3)}-p.z)/max(.001,-dir.z));
 }
 vec3 absorb=vec3(.108,.070,.060)+deep*.014;
 vec3 trans=exp(-absorb*through);
 vec3 fog=haze(dir)*(.63+.37*smoothstep(2.,22.,through));
 vec3 tint=mix(vec3(.89,.955,1.),vec3(1.),gallery);
 return mix(fog,col*tint,trans)+beams(dir,through);
}
`;function cl(i,e=!1){let t=new pt(new Ur(110,40,24),Pt(ht,cs,Zt+`
 void main(){
   vec3 dir=normalize(pos-cameraPosition);
   vec3 col=haze(dir)+beams(dir,40.);
   float mottling=noise3(dir.xz*.134+dir.y*.107+.00085*time)-.5;
   col*=1.+.077*mottling;
   // Light dissipates toward the dark upper reaches of the lounge tank.
   if(gallery>.5){
      float rise = (cameraPosition.z-(${tt.glass.toFixed(3)}))*dir.y/max(.001,-dir.z);
      float fade = smoothstep(39.,${tt.height.toFixed(3)},rise+cameraPosition.y);
      col*=1.-.65*smoothstep(.88,.998,dir.y);
      col=mix(col,vec3(.006,.008,.012),fade);
   }
   gl_FragColor=vec4(col,1.);
 }`,{depthWrite:!1,side:Dt}));t.renderOrder=5,t.frustumCulled=!1,i.add(t);let n=rn(312),s=new Float32Array((e?1450:6e3)*3);for(let o=0;o<s.length;o+=3)(e?Z(n(-27,27),n(-1,19),n(-21,-5.9)):Lt(n(0,xt),n(-12,12),n(-1,12))).toArray(s,o);let r=new It;r.setAttribute("position",new Ct(s,3)),i.add(new ji(r,Pt(ht,`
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
 `,{transparent:!0,depthWrite:!1,blending:es})))}var kc={name:"English",title:"Pelagia \u2022 Aquarium Walk",loading:"Entering the aquarium",error:"The aquarium needs WebGL 2. Try a browser with hardware acceleration enabled, then reload this page.",canvas:"Aquarium. Use WASD or arrow keys to walk. Drag to look around. Press H for help.",controls:"Aquarium controls",language:"Language",zone:"Zone",zones:["Coral Reef","Ray Lagoon","Kelp Forest","Ocean Lounge"],previous:"Previous zone",next:"Next zone",lounge:"Lounge",tunnel:"Tunnel",enter:"Enter Ocean Lounge",leave:"Return to the tunnel",sit:"Sit down",stand:"Stand up",sound:"Turn sound on",mute:"Mute sound",full:"Full screen",exit:"Exit full screen",help:"How to explore",guide:"Field guide",all:"All species",close:"Close",face:"Face forward",move:"Move",drag:"Drag to look",range:"Range",diet:"Diet",back:"Back to the aquarium",entrance:"Return to the entrance",download:"Save an offline copy",instructions:{intro:"The tunnel loops through three zones. Choose the sofa icon to visit Ocean Lounge, or use the arrows beside the zone name to visit any of the four zones.",walk:"Walk",arrows:"or arrow keys",look:"Look around",pan:"Drag the view",turn:"Turn left or right",faster:"Walk faster",hold:"Hold {key}",pause:"Pause or resume fish",space:"Space",passage:"Facing the tank in Ocean Lounge, turn left and approach the sliding door. It opens automatically. Walk straight up the 20 steps to Coral Reef. To return from the Zone 1 starting point, look behind you on the left for the Ocean Lounge sign.",touchWalk:"Start a drag in the lower-left corner. Hold your thumb in the direction you want to walk. Drag farther to walk faster.",touchLook:"Swipe anywhere else. Tap the target button to face forward.",lounge:"You enter facing the tank with the sofa behind you. Choose Sit down or press F. While seated, drag or use the arrow keys to look up and follow fish across a 120\xB0 view. The controls fade while you watch. Tap or move the pointer to bring them back. Choose Stand up or press F again to walk.",fish:"Select a fish to learn about it, or open the field guide to browse all seven species."},fish:[{name:"Whale shark",range:"Warm oceans worldwide",diet:"Plankton and small fish",fact:"Those pale spots form a unique pattern on each whale shark. Researchers can identify individuals by comparing the markings behind the gills."},{name:"Blacktip reef shark",range:"Indo-Pacific reefs",diet:"Fish and crustaceans",fact:"Look for the dark cap on the tall dorsal fin. Young blacktip reef sharks often spend their first months in very shallow water close to shore."},{name:"Reef manta ray",range:"Tropical Indo-Pacific",diet:"Zooplankton",fact:"The two fins beside the mouth unfurl during feeding. They guide water and tiny drifting animals into the manta\u2019s mouth."},{name:"Yellow tang",range:"Pacific coral reefs",diet:"Algae",fact:"A narrow snout helps this fish graze in crevices between corals. Its bright yellow color fades at night."},{name:"Moorish idol",range:"Indo-Pacific and eastern Pacific",diet:"Sponges and other reef life",fact:"The long white streamer trailing over its back is part of the dorsal fin. Its slender snout reaches into cracks to pick food off the reef."},{name:"Lyretail anthias",range:"Indo-Pacific reefs",diet:"Zooplankton",fact:"These orange fish gather above the reef where the current brings them food. A group\u2019s largest female can become male when the dominant male disappears."},{name:"Blue tang",range:"Indo-Pacific coral reefs",diet:"Algae and plankton",fact:"A bright yellow tail and dark markings help you spot this fish in a school. At night, blue tangs shelter in narrow gaps in the reef."}]};var ad={name:"\u7E41\u9AD4\u4E2D\u6587",title:"Pelagia \u2022 \u6C34\u65CF\u9928\u6F2B\u904A",loading:"\u6B63\u5728\u9032\u5165\u6C34\u65CF\u9928",error:"\u6C34\u65CF\u9928\u9700\u8981 WebGL 2\u3002\u8ACB\u4F7F\u7528\u5DF2\u555F\u7528\u786C\u9AD4\u52A0\u901F\u7684\u700F\u89BD\u5668\uFF0C\u518D\u91CD\u65B0\u8F09\u5165\u6B64\u9801\u9762\u3002",canvas:"\u6C34\u65CF\u9928\u3002\u4F7F\u7528 WASD \u6216\u65B9\u5411\u9375\u884C\u8D70\uFF0C\u62D6\u66F3\u756B\u9762\u74B0\u9867\u56DB\u5468\uFF0C\u6309 H \u67E5\u770B\u64CD\u4F5C\u8AAA\u660E\u3002",controls:"\u6C34\u65CF\u9928\u64CD\u4F5C",language:"\u8A9E\u8A00",zone:"\u5C55\u5340",zones:["\u73CA\u745A\u7901","\u9B5F\u9B5A\u6F5F\u6E56","\u6D77\u5E36\u68EE\u6797","\u6D77\u6D0B\u4F11\u61A9\u5EF3"],previous:"\u4E0A\u4E00\u500B\u5C55\u5340",next:"\u4E0B\u4E00\u500B\u5C55\u5340",lounge:"\u4F11\u61A9\u5EF3",tunnel:"\u96A7\u9053",enter:"\u524D\u5F80\u6D77\u6D0B\u4F11\u61A9\u5EF3",leave:"\u8FD4\u56DE\u96A7\u9053",sit:"\u5750\u4E0B",stand:"\u8D77\u8EAB",sound:"\u958B\u555F\u97F3\u6548",mute:"\u975C\u97F3",full:"\u5168\u87A2\u5E55",exit:"\u9000\u51FA\u5168\u87A2\u5E55",help:"\u64CD\u4F5C\u8AAA\u660E",guide:"\u9B5A\u985E\u5716\u9451",all:"\u6240\u6709\u9B5A\u7A2E",close:"\u95DC\u9589",face:"\u9762\u5411\u524D\u65B9",move:"\u79FB\u52D5",drag:"\u62D6\u66F3\u74B0\u9867\u56DB\u5468",range:"\u5206\u5E03",diet:"\u98DF\u7269",back:"\u8FD4\u56DE\u6C34\u65CF\u9928",entrance:"\u56DE\u5230\u5165\u53E3",download:"\u5132\u5B58\u96E2\u7DDA\u7248\u672C",instructions:{intro:"\u74B0\u5F62\u96A7\u9053\u4E32\u9023\u4E09\u500B\u5C55\u5340\u3002\u9EDE\u9078\u6C99\u767C\u5716\u793A\u5373\u53EF\u524D\u5F80\u6D77\u6D0B\u4F11\u61A9\u5EF3\uFF0C\u6216\u7528\u5C55\u5340\u540D\u7A31\u65C1\u7684\u7BAD\u982D\u5728\u56DB\u500B\u5C55\u5340\u9593\u5207\u63DB\u3002",walk:"\u884C\u8D70",arrows:"\u6216\u65B9\u5411\u9375",look:"\u74B0\u9867\u56DB\u5468",pan:"\u62D6\u66F3\u756B\u9762",turn:"\u5411\u5DE6\u6216\u5411\u53F3\u8F49",faster:"\u52A0\u5FEB\u8173\u6B65",hold:"\u6309\u4F4F {key}",pause:"\u66AB\u505C\u6216\u7E7C\u7E8C\u6E38\u52D5",space:"\u7A7A\u767D\u9375",passage:"\u5728\u6D77\u6D0B\u4F11\u61A9\u5EF3\u9762\u5411\u6C34\u69FD\u6642\uFF0C\u5411\u5DE6\u8F49\u4E26\u8D70\u8FD1\u81EA\u52D5\u9580\u3002\u7A7F\u904E\u73BB\u7483\u901A\u9053\uFF0C\u6CBF\u8457 20 \u7D1A\u968E\u68AF\u5F80\u4E0A\u8D70\uFF0C\u5C31\u80FD\u62B5\u9054\u73CA\u745A\u7901\u3002\u5F9E\u5C55\u5340 01 \u7684\u8D77\u9EDE\u56DE\u7A0B\u6642\uFF0C\u8ACB\u627E\u5DE6\u5F8C\u65B9\u7684\u300C\u6D77\u6D0B\u4F11\u61A9\u5EF3\u300D\u6307\u793A\u724C\u3002",touchWalk:"\u5F9E\u756B\u9762\u5DE6\u4E0B\u89D2\u958B\u59CB\u62D6\u66F3\uFF0C\u62C7\u6307\u505C\u5728\u60F3\u524D\u9032\u7684\u65B9\u5411\u3002\u62D6\u5F97\u8D8A\u9060\uFF0C\u8D70\u5F97\u8D8A\u5FEB\u3002",touchLook:"\u5728\u5176\u4ED6\u4F4D\u7F6E\u6ED1\u52D5\u5373\u53EF\u8F49\u52D5\u8996\u89D2\u3002\u9EDE\u9078\u6E96\u661F\u6309\u9215\u5373\u53EF\u9762\u5411\u524D\u65B9\u3002",lounge:"\u9032\u5165\u6642\uFF0C\u6C34\u69FD\u5728\u4F60\u9762\u524D\uFF0C\u6C99\u767C\u5728\u4F60\u8EAB\u5F8C\u3002\u9EDE\u9078\u300C\u5750\u4E0B\u300D\u6216\u6309 F \u5C31\u80FD\u5165\u5EA7\u3002\u5750\u8457\u6642\u53EF\u62D6\u66F3\u756B\u9762\u6216\u4F7F\u7528\u65B9\u5411\u9375\u62AC\u982D\uFF0C\u5728\u5DE6\u53F3\u5171 120\xB0 \u7684\u8996\u91CE\u5167\u8FFD\u96A8\u9B5A\u7FA4\u3002\u89C0\u8CDE\u6642\u6309\u9215\u6703\u6DE1\u51FA\uFF0C\u8F15\u89F8\u756B\u9762\u6216\u79FB\u52D5\u6ED1\u9F20\u5373\u53EF\u518D\u6B21\u986F\u793A\u3002\u9EDE\u9078\u300C\u8D77\u8EAB\u300D\u6216\u518D\u6309\u4E00\u6B21 F \u5373\u53EF\u7E7C\u7E8C\u884C\u8D70\u3002",fish:"\u9EDE\u9078\u4E00\u689D\u9B5A\u4F86\u8A8D\u8B58\u7260\uFF0C\u6216\u6253\u958B\u9B5A\u985E\u5716\u9451\u700F\u89BD\u5168\u90E8\u4E03\u7A2E\u9B5A\u3002"},fish:[{name:"\u9BE8\u9BCA",range:"\u5168\u7403\u6EAB\u6696\u6D77\u57DF",diet:"\u6D6E\u6E38\u751F\u7269\u548C\u5C0F\u9B5A",fact:"\u6BCF\u96BB\u9BE8\u9BCA\u8EAB\u4E0A\u7684\u6DFA\u8272\u6591\u9EDE\u90FD\u6392\u5217\u6210\u7368\u4E00\u7121\u4E8C\u7684\u5716\u6848\u3002\u7814\u7A76\u4EBA\u54E1\u6BD4\u5C0D\u9C13\u5F8C\u65B9\u7684\u6591\u9EDE\uFF0C\u5C31\u80FD\u8A8D\u51FA\u4E0D\u540C\u7684\u500B\u9AD4\u3002"},{name:"\u9ED1\u908A\u9C2D\u771F\u9BCA",range:"\u5370\u5EA6\u6D0B\u8207\u592A\u5E73\u6D0B\u7684\u7901\u5340",diet:"\u9B5A\u985E\u548C\u7532\u6BBC\u985E",fact:"\u6CE8\u610F\u770B\u9AD8\u8073\u7684\u80CC\u9C2D\uFF0C\u5C16\u7AEF\u6709\u4E00\u584A\u9ED1\u6591\u3002\u525B\u51FA\u751F\u7684\u5E7C\u9BCA\u5E38\u5728\u5CB8\u908A\u6975\u6DFA\u7684\u6C34\u57DF\u5EA6\u904E\u6700\u521D\u5E7E\u500B\u6708\u3002"},{name:"\u73CA\u745A\u7901\u9B3C\u8760\u9B5F",range:"\u5370\u5EA6\u6D0B\u8207\u592A\u5E73\u6D0B\u7684\u71B1\u5E36\u6D77\u57DF",diet:"\u6D6E\u6E38\u52D5\u7269",fact:"\u9032\u98DF\u6642\uFF0C\u5634\u5DF4\u5169\u5074\u7684\u982D\u9C2D\u6703\u5C55\u958B\uFF0C\u628A\u6D77\u6C34\u548C\u6C34\u4E2D\u6F02\u6D6E\u7684\u5FAE\u5C0F\u52D5\u7269\u4E00\u8D77\u5C0E\u5165\u53E3\u4E2D\u3002"},{name:"\u9EC3\u4E09\u89D2\u5012\u540A",range:"\u592A\u5E73\u6D0B\u73CA\u745A\u7901",diet:"\u85FB\u985E",fact:"\u7D30\u9577\u7684\u543B\u90E8\u8B93\u7260\u80FD\u5403\u5230\u73CA\u745A\u7E2B\u9699\u88E1\u7684\u85FB\u985E\u3002\u5230\u4E86\u665A\u4E0A\uFF0C\u9BAE\u8C54\u7684\u9EC3\u8272\u6703\u8B8A\u6DE1\u3002"},{name:"\u89D2\u8776\u9B5A",range:"\u5370\u5EA6\u6D0B\u3001\u897F\u592A\u5E73\u6D0B\u8207\u6771\u592A\u5E73\u6D0B",diet:"\u6D77\u7DBF\u548C\u5176\u4ED6\u7901\u5340\u751F\u7269",fact:"\u80CC\u4E0A\u98C4\u52D5\u7684\u767D\u8272\u9577\u7D72\u5176\u5BE6\u662F\u80CC\u9C2D\u7684\u4E00\u90E8\u5206\u3002\u7260\u628A\u7D30\u9577\u7684\u543B\u90E8\u4F38\u9032\u7901\u77F3\u7E2B\u9699\u4E2D\u53D6\u98DF\u3002"},{name:"\u6D77\u91D1\u9B5A",range:"\u5370\u5EA6\u6D0B\u8207\u592A\u5E73\u6D0B\u7684\u7901\u5340",diet:"\u6D6E\u6E38\u52D5\u7269",fact:"\u9019\u4E9B\u6A58\u8272\u5C0F\u9B5A\u6210\u7FA4\u805A\u96C6\u5728\u7901\u77F3\u4E0A\u65B9\uFF0C\u7B49\u5F85\u6D77\u6D41\u5E36\u4F86\u98DF\u7269\u3002\u7576\u9818\u982D\u7684\u96C4\u9B5A\u6D88\u5931\u6642\uFF0C\u7FA4\u9AD4\u4E2D\u6700\u5927\u7684\u96CC\u9B5A\u53EF\u4EE5\u8F49\u8B8A\u70BA\u96C4\u9B5A\u3002"},{name:"\u85CD\u5012\u540A",range:"\u5370\u5EA6\u6D0B\u8207\u592A\u5E73\u6D0B\u7684\u73CA\u745A\u7901",diet:"\u85FB\u985E\u548C\u6D6E\u6E38\u751F\u7269",fact:"\u9BAE\u9EC3\u8272\u7684\u5C3E\u5DF4\u548C\u6DF1\u8272\u6591\u7D0B\u8B93\u7260\u5728\u9B5A\u7FA4\u4E2D\u7279\u5225\u986F\u773C\u3002\u591C\u665A\uFF0C\u85CD\u5012\u540A\u6703\u8EB2\u9032\u7901\u77F3\u9593\u72F9\u7A84\u7684\u7E2B\u9699\u88E1\u3002"}]};var od={name:"\u7B80\u4F53\u4E2D\u6587",title:"Pelagia \u2022 \u6C34\u65CF\u9986\u6F2B\u6E38",loading:"\u6B63\u5728\u8FDB\u5165\u6C34\u65CF\u9986",error:"\u6C34\u65CF\u9986\u9700\u8981 WebGL 2\u3002\u8BF7\u4F7F\u7528\u5DF2\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u7684\u6D4F\u89C8\u5668\uFF0C\u7136\u540E\u91CD\u65B0\u52A0\u8F7D\u6B64\u9875\u9762\u3002",canvas:"\u6C34\u65CF\u9986\u3002\u4F7F\u7528 WASD \u6216\u65B9\u5411\u952E\u884C\u8D70\uFF0C\u62D6\u52A8\u753B\u9762\u73AF\u987E\u56DB\u5468\uFF0C\u6309 H \u67E5\u770B\u64CD\u4F5C\u8BF4\u660E\u3002",controls:"\u6C34\u65CF\u9986\u64CD\u4F5C",language:"\u8BED\u8A00",zone:"\u5C55\u533A",zones:["\u73CA\u745A\u7901","\u9CD0\u9C7C\u6F5F\u6E56","\u6D77\u5E26\u68EE\u6797","\u6D77\u6D0B\u4F11\u606F\u5385"],previous:"\u4E0A\u4E00\u4E2A\u5C55\u533A",next:"\u4E0B\u4E00\u4E2A\u5C55\u533A",lounge:"\u4F11\u606F\u5385",tunnel:"\u96A7\u9053",enter:"\u524D\u5F80\u6D77\u6D0B\u4F11\u606F\u5385",leave:"\u8FD4\u56DE\u96A7\u9053",sit:"\u5750\u4E0B",stand:"\u8D77\u8EAB",sound:"\u5F00\u542F\u97F3\u6548",mute:"\u9759\u97F3",full:"\u5168\u5C4F",exit:"\u9000\u51FA\u5168\u5C4F",help:"\u64CD\u4F5C\u8BF4\u660E",guide:"\u9C7C\u7C7B\u56FE\u9274",all:"\u6240\u6709\u9C7C\u79CD",close:"\u5173\u95ED",face:"\u9762\u5411\u524D\u65B9",move:"\u79FB\u52A8",drag:"\u62D6\u52A8\u73AF\u987E\u56DB\u5468",range:"\u5206\u5E03",diet:"\u98DF\u7269",back:"\u8FD4\u56DE\u6C34\u65CF\u9986",entrance:"\u8FD4\u56DE\u5165\u53E3",download:"\u4FDD\u5B58\u79BB\u7EBF\u7248\u672C",instructions:{intro:"\u73AF\u5F62\u96A7\u9053\u8FDE\u63A5\u4E09\u4E2A\u5C55\u533A\u3002\u70B9\u51FB\u6C99\u53D1\u56FE\u6807\u5373\u53EF\u524D\u5F80\u6D77\u6D0B\u4F11\u606F\u5385\uFF0C\u4E5F\u53EF\u4EE5\u7528\u5C55\u533A\u540D\u79F0\u65C1\u7684\u7BAD\u5934\u5728\u56DB\u4E2A\u5C55\u533A\u95F4\u5207\u6362\u3002",walk:"\u884C\u8D70",arrows:"\u6216\u65B9\u5411\u952E",look:"\u73AF\u987E\u56DB\u5468",pan:"\u62D6\u52A8\u753B\u9762",turn:"\u5DE6\u8F6C\u6216\u53F3\u8F6C",faster:"\u52A0\u5FEB\u811A\u6B65",hold:"\u6309\u4F4F {key}",pause:"\u6682\u505C\u6216\u7EE7\u7EED\u6E38\u52A8",space:"\u7A7A\u683C\u952E",passage:"\u5728\u6D77\u6D0B\u4F11\u606F\u5385\u9762\u5411\u6C34\u65CF\u7BB1\u65F6\uFF0C\u5411\u5DE6\u8F6C\u5E76\u8D70\u8FD1\u81EA\u52A8\u95E8\u3002\u7A7F\u8FC7\u73BB\u7483\u901A\u9053\uFF0C\u6CBF\u7740 20 \u7EA7\u53F0\u9636\u5411\u4E0A\u8D70\uFF0C\u5C31\u80FD\u5230\u8FBE\u73CA\u745A\u7901\u3002\u4ECE\u5C55\u533A 01 \u7684\u8D77\u70B9\u8FD4\u56DE\u65F6\uFF0C\u8BF7\u627E\u5DE6\u540E\u65B9\u7684\u201C\u6D77\u6D0B\u4F11\u606F\u5385\u201D\u6807\u724C\u3002",touchWalk:"\u4ECE\u5C4F\u5E55\u5DE6\u4E0B\u89D2\u5F00\u59CB\u62D6\u52A8\uFF0C\u62C7\u6307\u505C\u5728\u60F3\u8981\u524D\u8FDB\u7684\u65B9\u5411\u3002\u62D6\u5F97\u8D8A\u8FDC\uFF0C\u8D70\u5F97\u8D8A\u5FEB\u3002",touchLook:"\u5728\u5176\u4ED6\u4F4D\u7F6E\u6ED1\u52A8\u5373\u53EF\u8F6C\u52A8\u89C6\u89D2\u3002\u70B9\u51FB\u51C6\u661F\u6309\u94AE\u5373\u53EF\u9762\u5411\u524D\u65B9\u3002",lounge:"\u8FDB\u5165\u65F6\uFF0C\u6C34\u65CF\u7BB1\u5728\u4F60\u9762\u524D\uFF0C\u6C99\u53D1\u5728\u4F60\u8EAB\u540E\u3002\u70B9\u51FB\u201C\u5750\u4E0B\u201D\u6216\u6309 F \u5373\u53EF\u5165\u5EA7\u3002\u5750\u7740\u65F6\u53EF\u4EE5\u62D6\u52A8\u753B\u9762\u6216\u4F7F\u7528\u65B9\u5411\u952E\u62AC\u5934\uFF0C\u5728\u5DE6\u53F3\u5171 120\xB0 \u7684\u89C6\u91CE\u5185\u8FFD\u968F\u9C7C\u7FA4\u3002\u89C2\u8D4F\u65F6\u6309\u94AE\u4F1A\u6DE1\u51FA\uFF0C\u8F7B\u89E6\u5C4F\u5E55\u6216\u79FB\u52A8\u9F20\u6807\u5373\u53EF\u518D\u6B21\u663E\u793A\u3002\u70B9\u51FB\u201C\u8D77\u8EAB\u201D\u6216\u518D\u6309\u4E00\u6B21 F \u5373\u53EF\u7EE7\u7EED\u884C\u8D70\u3002",fish:"\u70B9\u51FB\u4E00\u6761\u9C7C\u6765\u4E86\u89E3\u5B83\uFF0C\u6216\u6253\u5F00\u9C7C\u7C7B\u56FE\u9274\u6D4F\u89C8\u5168\u90E8\u4E03\u79CD\u9C7C\u3002"},fish:[{name:"\u9CB8\u9CA8",range:"\u5168\u7403\u6E29\u6696\u6D77\u57DF",diet:"\u6D6E\u6E38\u751F\u7269\u548C\u5C0F\u9C7C",fact:"\u6BCF\u6761\u9CB8\u9CA8\u8EAB\u4E0A\u7684\u6D45\u8272\u6591\u70B9\u90FD\u6392\u5217\u6210\u72EC\u4E00\u65E0\u4E8C\u7684\u56FE\u6848\u3002\u7814\u7A76\u4EBA\u5458\u901A\u8FC7\u6BD4\u5BF9\u9CC3\u540E\u65B9\u7684\u6591\u70B9\uFF0C\u5C31\u80FD\u8BC6\u522B\u4E0D\u540C\u7684\u4E2A\u4F53\u3002"},{name:"\u4E4C\u7FC5\u771F\u9CA8",range:"\u5370\u5EA6\u6D0B\u548C\u592A\u5E73\u6D0B\u7684\u7901\u533A",diet:"\u9C7C\u7C7B\u548C\u7532\u58F3\u7C7B",fact:"\u4ED4\u7EC6\u770B\u9AD8\u8038\u7684\u80CC\u9CCD\uFF0C\u5C16\u7AEF\u6709\u4E00\u5757\u9ED1\u6591\u3002\u521A\u51FA\u751F\u7684\u5E7C\u9CA8\u5E38\u5728\u5CB8\u8FB9\u5F88\u6D45\u7684\u6C34\u57DF\u5EA6\u8FC7\u6700\u521D\u51E0\u4E2A\u6708\u3002"},{name:"\u73CA\u745A\u7901\u8760\u9CBC",range:"\u5370\u5EA6\u6D0B\u548C\u592A\u5E73\u6D0B\u7684\u70ED\u5E26\u6D77\u57DF",diet:"\u6D6E\u6E38\u52A8\u7269",fact:"\u8FDB\u98DF\u65F6\uFF0C\u5634\u5DF4\u4E24\u4FA7\u7684\u5934\u9CCD\u4F1A\u5C55\u5F00\uFF0C\u628A\u6D77\u6C34\u548C\u6C34\u4E2D\u6F02\u6D6E\u7684\u5FAE\u5C0F\u52A8\u7269\u4E00\u8D77\u5F15\u5165\u53E3\u4E2D\u3002"},{name:"\u9EC4\u9AD8\u9CCD\u523A\u5C3E\u9C7C",range:"\u592A\u5E73\u6D0B\u73CA\u745A\u7901",diet:"\u85FB\u7C7B",fact:"\u7EC6\u957F\u7684\u543B\u90E8\u8BA9\u5B83\u80FD\u5403\u5230\u73CA\u745A\u7F1D\u9699\u91CC\u7684\u85FB\u7C7B\u3002\u5230\u4E86\u665A\u4E0A\uFF0C\u5B83\u9C9C\u8273\u7684\u9EC4\u8272\u4F1A\u53D8\u6DE1\u3002"},{name:"\u9570\u9C7C",range:"\u5370\u5EA6\u6D0B\u3001\u897F\u592A\u5E73\u6D0B\u548C\u4E1C\u592A\u5E73\u6D0B",diet:"\u6D77\u7EF5\u548C\u5176\u4ED6\u7901\u533A\u751F\u7269",fact:"\u80CC\u4E0A\u98D8\u52A8\u7684\u767D\u8272\u957F\u4E1D\u5176\u5B9E\u662F\u80CC\u9CCD\u7684\u4E00\u90E8\u5206\u3002\u5B83\u628A\u7EC6\u957F\u7684\u543B\u90E8\u4F38\u8FDB\u7901\u77F3\u7F1D\u9699\u4E2D\u53D6\u98DF\u3002"},{name:"\u6D77\u91D1\u9C7C",range:"\u5370\u5EA6\u6D0B\u548C\u592A\u5E73\u6D0B\u7684\u7901\u533A",diet:"\u6D6E\u6E38\u52A8\u7269",fact:"\u8FD9\u4E9B\u6A59\u8272\u5C0F\u9C7C\u6210\u7FA4\u805A\u96C6\u5728\u7901\u77F3\u4E0A\u65B9\uFF0C\u7B49\u5F85\u6D77\u6D41\u5E26\u6765\u98DF\u7269\u3002\u5F53\u9886\u5934\u7684\u96C4\u9C7C\u6D88\u5931\u65F6\uFF0C\u7FA4\u4F53\u4E2D\u6700\u5927\u7684\u96CC\u9C7C\u53EF\u4EE5\u53D8\u6210\u96C4\u9C7C\u3002"},{name:"\u84DD\u523A\u5C3E\u9C7C",range:"\u5370\u5EA6\u6D0B\u548C\u592A\u5E73\u6D0B\u7684\u73CA\u745A\u7901",diet:"\u85FB\u7C7B\u548C\u6D6E\u6E38\u751F\u7269",fact:"\u9C9C\u9EC4\u8272\u7684\u5C3E\u5DF4\u548C\u6DF1\u8272\u6591\u7EB9\u8BA9\u5B83\u5728\u9C7C\u7FA4\u4E2D\u683C\u5916\u663E\u773C\u3002\u591C\u91CC\uFF0C\u84DD\u523A\u5C3E\u9C7C\u4F1A\u8EB2\u8FDB\u7901\u77F3\u95F4\u72ED\u7A84\u7684\u7F1D\u9699\u91CC\u3002"}]};var ld={name:"\u65E5\u672C\u8A9E",title:"Pelagia \u2022 \u6C34\u65CF\u9928\u3055\u3093\u307D",loading:"\u6C34\u65CF\u9928\u306B\u5165\u3063\u3066\u3044\u307E\u3059",error:"\u3053\u306E\u6C34\u65CF\u9928\u306B\u306F WebGL 2 \u304C\u5FC5\u8981\u3067\u3059\u3002\u30D6\u30E9\u30A6\u30B6\u306E\u30CF\u30FC\u30C9\u30A6\u30A7\u30A2 \u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u3092\u6709\u52B9\u306B\u3057\u3066\u3001\u30DA\u30FC\u30B8\u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u304F\u3060\u3055\u3044\u3002",canvas:"\u6C34\u65CF\u9928\u3002WASD \u30AD\u30FC\u304B\u77E2\u5370\u30AD\u30FC\u3067\u6B69\u304D\u3001\u30C9\u30E9\u30C3\u30B0\u3067\u5468\u56F2\u3092\u898B\u6E21\u305B\u307E\u3059\u3002H \u30AD\u30FC\u3067\u64CD\u4F5C\u65B9\u6CD5\u3092\u8868\u793A\u3057\u307E\u3059\u3002",controls:"\u6C34\u65CF\u9928\u306E\u64CD\u4F5C",language:"\u8A00\u8A9E",zone:"\u30A8\u30EA\u30A2",zones:["\u30B5\u30F3\u30B4\u7901","\u30A8\u30A4\u306E\u30E9\u30B0\u30FC\u30F3","\u6D77\u85FB\u306E\u68EE","\u30AA\u30FC\u30B7\u30E3\u30F3\u30E9\u30A6\u30F3\u30B8"],previous:"\u524D\u306E\u30A8\u30EA\u30A2",next:"\u6B21\u306E\u30A8\u30EA\u30A2",lounge:"\u30E9\u30A6\u30F3\u30B8",tunnel:"\u30C8\u30F3\u30CD\u30EB",enter:"\u30AA\u30FC\u30B7\u30E3\u30F3\u30E9\u30A6\u30F3\u30B8\u3078",leave:"\u30C8\u30F3\u30CD\u30EB\u306B\u623B\u308B",sit:"\u5EA7\u308B",stand:"\u7ACB\u3061\u4E0A\u304C\u308B",sound:"\u97F3\u3092\u30AA\u30F3\u306B\u3059\u308B",mute:"\u97F3\u3092\u30AA\u30D5\u306B\u3059\u308B",full:"\u5168\u753B\u9762\u8868\u793A",exit:"\u5168\u753B\u9762\u8868\u793A\u3092\u7D42\u4E86",help:"\u64CD\u4F5C\u65B9\u6CD5",guide:"\u304A\u9B5A\u56F3\u9451",all:"\u9B5A\u306E\u4E00\u89A7",close:"\u9589\u3058\u308B",face:"\u6B63\u9762\u3092\u5411\u304F",move:"\u79FB\u52D5",drag:"\u30C9\u30E9\u30C3\u30B0\u3067\u898B\u6E21\u3059",range:"\u5206\u5E03",diet:"\u98DF\u3079\u7269",back:"\u6C34\u65CF\u9928\u306B\u623B\u308B",entrance:"\u5165\u53E3\u306B\u623B\u308B",download:"\u30AA\u30D5\u30E9\u30A4\u30F3\u7248\u3092\u4FDD\u5B58",instructions:{intro:"\u30C8\u30F3\u30CD\u30EB\u3092\u4E00\u5468\u3059\u308B\u3068\u30013\u3064\u306E\u30A8\u30EA\u30A2\u3092\u5DE1\u308C\u307E\u3059\u3002\u30BD\u30D5\u30A1\u306E\u30A2\u30A4\u30B3\u30F3\u3092\u9078\u3076\u3068\u30AA\u30FC\u30B7\u30E3\u30F3\u30E9\u30A6\u30F3\u30B8\u3078\u79FB\u52D5\u3057\u307E\u3059\u3002\u30A8\u30EA\u30A2\u540D\u306E\u6A2A\u306E\u77E2\u5370\u3067\u30014\u3064\u306E\u30A8\u30EA\u30A2\u3092\u884C\u304D\u6765\u3067\u304D\u307E\u3059\u3002",walk:"\u6B69\u304F",arrows:"\u307E\u305F\u306F\u77E2\u5370\u30AD\u30FC",look:"\u5468\u56F2\u3092\u898B\u6E21\u3059",pan:"\u753B\u9762\u3092\u30C9\u30E9\u30C3\u30B0",turn:"\u5DE6\u53F3\u3092\u5411\u304F",faster:"\u901F\u304F\u6B69\u304F",hold:"{key} \u3092\u9577\u62BC\u3057",pause:"\u9B5A\u306E\u52D5\u304D\u3092\u505C\u6B62\u30FB\u518D\u958B",space:"\u30B9\u30DA\u30FC\u30B9",passage:"\u30AA\u30FC\u30B7\u30E3\u30F3\u30E9\u30A6\u30F3\u30B8\u3067\u6C34\u69FD\u306B\u5411\u304B\u3063\u3066\u5DE6\u306B\u9032\u3080\u3068\u3001\u81EA\u52D5\u30C9\u30A2\u304C\u958B\u304D\u307E\u3059\u3002\u30AC\u30E9\u30B9\u306E\u901A\u8DEF\u3092\u9032\u307F\u300120\u6BB5\u306E\u968E\u6BB5\u3092\u4E0A\u308B\u3068\u30B5\u30F3\u30B4\u7901\u306B\u5230\u7740\u3057\u307E\u3059\u3002\u623B\u308B\u3068\u304D\u306F\u30A8\u30EA\u30A201\u306E\u30B9\u30BF\u30FC\u30C8\u5730\u70B9\u304B\u3089\u5DE6\u5F8C\u308D\u306B\u3042\u308B\u300C\u30AA\u30FC\u30B7\u30E3\u30F3\u30E9\u30A6\u30F3\u30B8\u300D\u306E\u770B\u677F\u3092\u63A2\u3057\u3066\u304F\u3060\u3055\u3044\u3002",touchWalk:"\u753B\u9762\u5DE6\u4E0B\u304B\u3089\u6307\u3092\u6ED1\u3089\u305B\u3001\u9032\u307F\u305F\u3044\u65B9\u5411\u3067\u6307\u3092\u6B62\u3081\u307E\u3059\u3002\u6307\u3092\u96E2\u3059\u307E\u3067\u6B69\u304D\u7D9A\u3051\u3001\u9060\u304F\u307E\u3067\u6ED1\u3089\u305B\u308B\u307B\u3069\u901F\u304F\u6B69\u3051\u307E\u3059\u3002",touchLook:"\u5DE6\u4E0B\u4EE5\u5916\u3092\u30B9\u30EF\u30A4\u30D7\u3057\u3066\u8996\u70B9\u3092\u5909\u3048\u307E\u3059\u3002\u7167\u6E96\u30DC\u30BF\u30F3\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u6B63\u9762\u3092\u5411\u304D\u307E\u3059\u3002",lounge:"\u5165\u308B\u3068\u6B63\u9762\u306B\u6C34\u69FD\u3001\u5F8C\u308D\u306B\u30BD\u30D5\u30A1\u304C\u3042\u308A\u307E\u3059\u3002\u300C\u5EA7\u308B\u300D\u3092\u9078\u3076\u304B F \u30AD\u30FC\u3092\u62BC\u3057\u307E\u3059\u3002\u5EA7\u3063\u305F\u307E\u307E\u30C9\u30E9\u30C3\u30B0\u3084\u77E2\u5370\u30AD\u30FC\u3067\u4E0A\u3092\u898B\u305F\u308A\u3001\u5DE6\u53F3\u5408\u308F\u305B\u3066120\xB0\u306E\u7BC4\u56F2\u3067\u9B5A\u3092\u8FFD\u3063\u305F\u308A\u3067\u304D\u307E\u3059\u3002\u30DC\u30BF\u30F3\u304C\u6D88\u3048\u305F\u3089\u3001\u753B\u9762\u3092\u30BF\u30C3\u30D7\u3059\u308B\u304B\u30DE\u30A6\u30B9\u3092\u52D5\u304B\u3059\u3068\u518D\u3073\u8868\u793A\u3055\u308C\u307E\u3059\u3002\u300C\u7ACB\u3061\u4E0A\u304C\u308B\u300D\u3092\u9078\u3076\u304B\u3001\u3082\u3046\u4E00\u5EA6 F \u30AD\u30FC\u3092\u62BC\u3059\u3068\u6B69\u3051\u307E\u3059\u3002",fish:"\u9B5A\u3092\u9078\u3076\u3068\u8A73\u3057\u3044\u89E3\u8AAC\u3092\u8AAD\u3081\u307E\u3059\u3002\u304A\u9B5A\u56F3\u9451\u306B\u306F\u51687\u7A2E\u304C\u8F09\u3063\u3066\u3044\u307E\u3059\u3002"},fish:[{name:"\u30B8\u30F3\u30D9\u30A8\u30B6\u30E1",range:"\u4E16\u754C\u306E\u6696\u304B\u3044\u6D77",diet:"\u30D7\u30E9\u30F3\u30AF\u30C8\u30F3\u3084\u5C0F\u9B5A",fact:"\u4F53\u306B\u4E26\u3093\u3060\u767D\u3044\u6591\u70B9\u306E\u6A21\u69D8\u306F\u30011\u5339\u305A\u3064\u7570\u306A\u308A\u307E\u3059\u3002\u7814\u7A76\u8005\u306F\u3048\u3089\u306E\u5F8C\u308D\u306E\u6A21\u69D8\u3092\u898B\u6BD4\u3079\u3066\u3001\u500B\u4F53\u3092\u898B\u5206\u3051\u307E\u3059\u3002"},{name:"\u30C4\u30DE\u30B0\u30ED",range:"\u30A4\u30F3\u30C9\u592A\u5E73\u6D0B\u306E\u30B5\u30F3\u30B4\u7901",diet:"\u9B5A\u3084\u7532\u6BBB\u985E",fact:"\u9AD8\u3044\u80CC\u3073\u308C\u306E\u5148\u306B\u3042\u308B\u9ED2\u3044\u6A21\u69D8\u304C\u76EE\u5370\u3067\u3059\u3002\u751F\u307E\u308C\u3066\u6570\u304B\u6708\u306E\u9593\u306F\u3001\u5CB8\u306B\u8FD1\u3044\u3054\u304F\u6D45\u3044\u6D77\u3067\u904E\u3054\u3059\u3053\u3068\u304C\u3088\u304F\u3042\u308A\u307E\u3059\u3002"},{name:"\u30CA\u30F3\u30E8\u30A6\u30DE\u30F3\u30BF",range:"\u30A4\u30F3\u30C9\u592A\u5E73\u6D0B\u306E\u71B1\u5E2F\u57DF",diet:"\u52D5\u7269\u30D7\u30E9\u30F3\u30AF\u30C8\u30F3",fact:"\u98DF\u4E8B\u306E\u3068\u304D\u306F\u53E3\u306E\u4E21\u5074\u306B\u3042\u308B\u982D\u3073\u308C\u3092\u5E83\u3052\u307E\u3059\u3002\u3053\u306E\u3072\u308C\u3067\u3001\u6D77\u6C34\u3068\u4E00\u7DD2\u306B\u6F02\u3046\u5C0F\u3055\u306A\u52D5\u7269\u3092\u53E3\u306E\u4E2D\u306B\u5C0E\u304D\u307E\u3059\u3002"},{name:"\u30AD\u30A4\u30ED\u30CF\u30AE",range:"\u592A\u5E73\u6D0B\u306E\u30B5\u30F3\u30B4\u7901",diet:"\u85FB\u985E",fact:"\u7D30\u304F\u7A81\u304D\u51FA\u3057\u305F\u53E3\u3067\u3001\u30B5\u30F3\u30B4\u306E\u3059\u304D\u9593\u306B\u751F\u3048\u305F\u85FB\u3092\u98DF\u3079\u307E\u3059\u3002\u591C\u306B\u306A\u308B\u3068\u9BAE\u3084\u304B\u306A\u9EC4\u8272\u304C\u8584\u304F\u306A\u308A\u307E\u3059\u3002"},{name:"\u30C4\u30CE\u30C0\u30B7",range:"\u30A4\u30F3\u30C9\u592A\u5E73\u6D0B\u3068\u6771\u592A\u5E73\u6D0B",diet:"\u6D77\u7DBF\u306A\u3069\u306E\u30B5\u30F3\u30B4\u7901\u306E\u751F\u304D\u7269",fact:"\u80CC\u4E2D\u3067\u3072\u3089\u3072\u3089\u3068\u63FA\u308C\u308B\u767D\u304F\u9577\u3044\u5E2F\u306F\u3001\u80CC\u3073\u308C\u306E\u4E00\u90E8\u3067\u3059\u3002\u7D30\u9577\u3044\u53E3\u3092\u5CA9\u306E\u3059\u304D\u9593\u306B\u5DEE\u3057\u8FBC\u3093\u3067\u990C\u3092\u3064\u3044\u3070\u307F\u307E\u3059\u3002"},{name:"\u30AD\u30F3\u30AE\u30E7\u30CF\u30CA\u30C0\u30A4",range:"\u30A4\u30F3\u30C9\u592A\u5E73\u6D0B\u306E\u30B5\u30F3\u30B4\u7901",diet:"\u52D5\u7269\u30D7\u30E9\u30F3\u30AF\u30C8\u30F3",fact:"\u30AA\u30EC\u30F3\u30B8\u8272\u306E\u9B5A\u305F\u3061\u306F\u3001\u990C\u304C\u6D41\u308C\u3066\u304F\u308B\u30B5\u30F3\u30B4\u7901\u306E\u4E0A\u306B\u96C6\u307E\u308A\u307E\u3059\u3002\u7FA4\u308C\u3092\u7387\u3044\u308B\u30AA\u30B9\u304C\u3044\u306A\u304F\u306A\u308B\u3068\u3001\u4E00\u756A\u5927\u304D\u306A\u30E1\u30B9\u304C\u30AA\u30B9\u306B\u5909\u308F\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002"},{name:"\u30CA\u30F3\u30E8\u30A6\u30CF\u30AE",range:"\u30A4\u30F3\u30C9\u592A\u5E73\u6D0B\u306E\u30B5\u30F3\u30B4\u7901",diet:"\u85FB\u985E\u3084\u30D7\u30E9\u30F3\u30AF\u30C8\u30F3",fact:"\u9BAE\u3084\u304B\u306A\u9EC4\u8272\u306E\u5C3E\u3073\u308C\u3068\u9ED2\u3044\u6A21\u69D8\u304C\u3001\u7FA4\u308C\u306E\u4E2D\u3067\u3082\u3088\u304F\u76EE\u7ACB\u3061\u307E\u3059\u3002\u591C\u306F\u30B5\u30F3\u30B4\u7901\u306E\u72ED\u3044\u3059\u304D\u9593\u306B\u8EAB\u3092\u96A0\u3057\u307E\u3059\u3002"}]};var cd={name:"\uD55C\uAD6D\uC5B4",title:"Pelagia \u2022 \uC218\uC871\uAD00 \uC0B0\uCC45",loading:"\uC218\uC871\uAD00\uC5D0 \uC785\uC7A5\uD558\uB294 \uC911",error:"\uC774 \uC218\uC871\uAD00\uC744 \uBCF4\uB824\uBA74 WebGL 2\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4. \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uD558\uB4DC\uC6E8\uC5B4 \uAC00\uC18D\uC744 \uCF20 \uD6C4 \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C\uACE0\uCE68\uD558\uC138\uC694.",canvas:"\uC218\uC871\uAD00\uC785\uB2C8\uB2E4. WASD \uD0A4\uB098 \uBC29\uD5A5\uD0A4\uB85C \uAC77\uACE0 \uD654\uBA74\uC744 \uB4DC\uB798\uADF8\uD574 \uC8FC\uC704\uB97C \uB458\uB7EC\uBCF4\uC138\uC694. H \uD0A4\uB97C \uB204\uB974\uBA74 \uB3C4\uC6C0\uB9D0\uC774 \uC5F4\uB9BD\uB2C8\uB2E4.",controls:"\uC218\uC871\uAD00 \uC870\uC791",language:"\uC5B8\uC5B4",zone:"\uAD6C\uC5ED",zones:["\uC0B0\uD638\uCD08","\uAC00\uC624\uB9AC \uC11D\uD638","\uB2E4\uC2DC\uB9C8 \uC232","\uC624\uC158 \uB77C\uC6B4\uC9C0"],previous:"\uC774\uC804 \uAD6C\uC5ED",next:"\uB2E4\uC74C \uAD6C\uC5ED",lounge:"\uB77C\uC6B4\uC9C0",tunnel:"\uD130\uB110",enter:"\uC624\uC158 \uB77C\uC6B4\uC9C0\uB85C \uC774\uB3D9",leave:"\uD130\uB110\uB85C \uB3CC\uC544\uAC00\uAE30",sit:"\uC549\uAE30",stand:"\uC77C\uC5B4\uC11C\uAE30",sound:"\uC18C\uB9AC \uCF1C\uAE30",mute:"\uC18C\uB9AC \uB044\uAE30",full:"\uC804\uCCB4 \uD654\uBA74",exit:"\uC804\uCCB4 \uD654\uBA74 \uC885\uB8CC",help:"\uC774\uC6A9 \uBC29\uBC95",guide:"\uBB3C\uACE0\uAE30 \uB3C4\uAC10",all:"\uBAA8\uB4E0 \uBB3C\uACE0\uAE30",close:"\uB2EB\uAE30",face:"\uC815\uBA74 \uBCF4\uAE30",move:"\uC774\uB3D9",drag:"\uB4DC\uB798\uADF8\uB85C \uB458\uB7EC\uBCF4\uAE30",range:"\uBD84\uD3EC",diet:"\uBA39\uC774",back:"\uC218\uC871\uAD00\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30",entrance:"\uC785\uAD6C\uB85C \uB3CC\uC544\uAC00\uAE30",download:"\uC624\uD504\uB77C\uC778 \uBC84\uC804 \uC800\uC7A5",instructions:{intro:"\uD130\uB110\uC744 \uD55C \uBC14\uD034 \uB3CC\uBA74 \uC138 \uAD6C\uC5ED\uC744 \uC9C0\uB098\uAC8C \uB429\uB2C8\uB2E4. \uC18C\uD30C \uC544\uC774\uCF58\uC744 \uB204\uB974\uBA74 \uC624\uC158 \uB77C\uC6B4\uC9C0\uB85C \uC774\uB3D9\uD569\uB2C8\uB2E4. \uAD6C\uC5ED \uC774\uB984 \uC606\uC758 \uD654\uC0B4\uD45C\uB85C \uB124 \uAD6C\uC5ED\uC744 \uBAA8\uB450 \uB458\uB7EC\uBCFC \uC218 \uC788\uC5B4\uC694.",walk:"\uAC77\uAE30",arrows:"\uB610\uB294 \uBC29\uD5A5\uD0A4",look:"\uB458\uB7EC\uBCF4\uAE30",pan:"\uD654\uBA74 \uB4DC\uB798\uADF8",turn:"\uC88C\uC6B0\uB85C \uB3CC\uAE30",faster:"\uBE68\uB9AC \uAC77\uAE30",hold:"{key} \uAE38\uAC8C \uB204\uB974\uAE30",pause:"\uBB3C\uACE0\uAE30 \uC6C0\uC9C1\uC784 \uC815\uC9C0 \uBC0F \uC7AC\uAC1C",space:"\uC2A4\uD398\uC774\uC2A4\uBC14",passage:"\uC624\uC158 \uB77C\uC6B4\uC9C0\uC5D0\uC11C \uC218\uC870\uB97C \uBC14\uB77C\uBCF8 \uCC44 \uC67C\uCABD\uC73C\uB85C \uB3CC\uC544 \uC790\uB3D9\uBB38\uC5D0 \uB2E4\uAC00\uAC00\uC138\uC694. \uC720\uB9AC \uD1B5\uB85C\uB97C \uB530\uB77C 20\uAC1C \uACC4\uB2E8\uC744 \uC62C\uB77C\uAC00\uBA74 \uC0B0\uD638\uCD08\uC5D0 \uB3C4\uCC29\uD569\uB2C8\uB2E4. \uB3CC\uC544\uC62C \uB54C\uB294 \uAD6C\uC5ED 01 \uCD9C\uBC1C\uC810\uC5D0\uC11C \uC67C\uCABD \uB4A4\uC5D0 \uC788\uB294 \uC624\uC158 \uB77C\uC6B4\uC9C0 \uD45C\uC9C0\uD310\uC744 \uCC3E\uC73C\uC138\uC694.",touchWalk:"\uD654\uBA74 \uC67C\uCABD \uC544\uB798\uC5D0\uC11C \uAC00\uACE0 \uC2F6\uC740 \uBC29\uD5A5\uC73C\uB85C \uC190\uAC00\uB77D\uC744 \uB04C\uC5B4 \uADF8 \uC790\uB9AC\uC5D0 \uB300\uACE0 \uC788\uC73C\uC138\uC694. \uBA40\uB9AC \uB04C\uC218\uB85D \uB354 \uBE68\uB9AC \uAC78\uC744 \uC218 \uC788\uC5B4\uC694.",touchLook:"\uB2E4\uB978 \uACF3\uC5D0\uC11C \uD654\uBA74\uC744 \uC4F8\uC5B4 \uB118\uACA8 \uC8FC\uC704\uB97C \uB458\uB7EC\uBCF4\uC138\uC694. \uC870\uC900\uC810 \uBC84\uD2BC\uC744 \uB204\uB974\uBA74 \uB2E4\uC2DC \uC815\uBA74\uC744 \uBD05\uB2C8\uB2E4.",lounge:"\uC785\uC7A5\uD558\uBA74 \uC815\uBA74\uC5D0 \uC218\uC870\uAC00 \uC788\uACE0 \uB4A4\uC5D0\uB294 \uC18C\uD30C\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \u2018\uC549\uAE30\u2019\uB97C \uC120\uD0DD\uD558\uAC70\uB098 F \uD0A4\uB97C \uB204\uB974\uC138\uC694. \uC549\uC740 \uC0C1\uD0DC\uC5D0\uC11C \uB4DC\uB798\uADF8\uD558\uAC70\uB098 \uBC29\uD5A5\uD0A4\uB97C \uB20C\uB7EC \uC704\uB97C \uBCF4\uAC70\uB098 \uC88C\uC6B0\uB85C \uCD1D 120\xB0 \uBC94\uC704\uC5D0\uC11C \uBB3C\uACE0\uAE30\uB97C \uB530\uB77C\uAC08 \uC218 \uC788\uC5B4\uC694. \uBC84\uD2BC\uC774 \uC0AC\uB77C\uC9C0\uBA74 \uD654\uBA74\uC744 \uD0ED\uD558\uAC70\uB098 \uB9C8\uC6B0\uC2A4\uB97C \uC6C0\uC9C1\uC5EC \uB2E4\uC2DC \uD45C\uC2DC\uD558\uC138\uC694. \u2018\uC77C\uC5B4\uC11C\uAE30\u2019\uB97C \uC120\uD0DD\uD558\uAC70\uB098 F \uD0A4\uB97C \uB2E4\uC2DC \uB204\uB974\uBA74 \uAC78\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",fish:"\uBB3C\uACE0\uAE30\uB97C \uC120\uD0DD\uD574 \uC790\uC138\uD788 \uC54C\uC544\uBCF4\uAC70\uB098 \uB3C4\uAC10\uC5D0\uC11C \uC77C\uACF1 \uC885\uC744 \uBAA8\uB450 \uB9CC\uB098 \uBCF4\uC138\uC694."},fish:[{name:"\uACE0\uB798\uC0C1\uC5B4",range:"\uC804 \uC138\uACC4\uC758 \uB530\uB73B\uD55C \uBC14\uB2E4",diet:"\uD50C\uB791\uD06C\uD1A4\uACFC \uC791\uC740 \uBB3C\uACE0\uAE30",fact:"\uACE0\uB798\uC0C1\uC5B4\uC758 \uBAB8\uC5D0 \uC788\uB294 \uD558\uC580 \uC810\uC740 \uAC1C\uCCB4\uB9C8\uB2E4 \uBC30\uC5F4\uC774 \uB2EC\uB77C\uC694. \uC5F0\uAD6C\uC790\uB4E4\uC740 \uC544\uAC00\uBBF8 \uB4A4\uCABD\uC758 \uBB34\uB2AC\uB97C \uBE44\uAD50\uD574 \uAC1C\uCCB4\uB97C \uAD6C\uBCC4\uD569\uB2C8\uB2E4."},{name:"\uD751\uAE30\uD749\uC0C1\uC5B4",range:"\uC778\uB3C4\uC591\uACFC \uD0DC\uD3C9\uC591\uC758 \uC0B0\uD638\uCD08",diet:"\uBB3C\uACE0\uAE30\uC640 \uAC11\uAC01\uB958",fact:"\uB192\uAC8C \uC19F\uC740 \uB4F1\uC9C0\uB290\uB7EC\uBBF8\uC758 \uAC80\uC740 \uB05D\uBD80\uBD84\uC744 \uCC3E\uC544\uBCF4\uC138\uC694. \uC5B4\uB9B0 \uC0C1\uC5B4\uB294 \uD0DC\uC5B4\uB09C \uB4A4 \uBA87 \uB2EC \uB3D9\uC548 \uD574\uC548\uAC00\uC758 \uC544\uC8FC \uC595\uC740 \uBB3C\uC5D0\uC11C \uC9C0\uB0B4\uACE4 \uD569\uB2C8\uB2E4."},{name:"\uC0B0\uD638\uCD08\uC950\uAC00\uC624\uB9AC",range:"\uC778\uB3C4\uC591\uACFC \uD0DC\uD3C9\uC591\uC758 \uC5F4\uB300 \uD574\uC5ED",diet:"\uB3D9\uBB3C\uC131 \uD50C\uB791\uD06C\uD1A4",fact:"\uBA39\uC774\uB97C \uBA39\uC744 \uB54C \uC785 \uC591\uC606\uC758 \uBA38\uB9AC\uC9C0\uB290\uB7EC\uBBF8\uB97C \uD3BC\uCE69\uB2C8\uB2E4. \uC774 \uC9C0\uB290\uB7EC\uBBF8\uB85C \uBC14\uB2F7\uBB3C\uACFC \uADF8 \uC548\uC5D0 \uB5A0\uB2E4\uB2C8\uB294 \uC791\uC740 \uB3D9\uBB3C\uC744 \uC785 \uC548\uC73C\uB85C \uBAA8\uC74D\uB2C8\uB2E4."},{name:"\uC610\uB85C\uD0F1",range:"\uD0DC\uD3C9\uC591\uC758 \uC0B0\uD638\uCD08",diet:"\uC870\uB958",fact:"\uAC00\uB298\uACE0 \uAE34 \uC8FC\uB465\uC774\uB85C \uC0B0\uD638 \uD2C8\uC0C8\uC5D0 \uC790\uB780 \uC870\uB958\uB97C \uB72F\uC5B4 \uBA39\uC2B5\uB2C8\uB2E4. \uBC24\uC774 \uB418\uBA74 \uC120\uBA85\uD55C \uB178\uB780\uC0C9\uC774 \uC605\uC5B4\uC838\uC694."},{name:"\uAE43\uB300\uB3D4",range:"\uC778\uB3C4\uC591\uACFC \uD0DC\uD3C9\uC591 \uB3D9\uC11C\uBD80",diet:"\uD574\uBA74\uB3D9\uBB3C\uACFC \uC0B0\uD638\uCD08\uC5D0 \uC0AC\uB294 \uC0DD\uBB3C",fact:"\uB4F1 \uC704\uB85C \uAE38\uAC8C \uB098\uD480\uAC70\uB9AC\uB294 \uD770 \uB760\uB294 \uB4F1\uC9C0\uB290\uB7EC\uBBF8\uC758 \uC77C\uBD80\uC785\uB2C8\uB2E4. \uAC00\uB290\uB2E4\uB780 \uC8FC\uB465\uC774\uB97C \uBC14\uC704\uD2C8\uC5D0 \uB123\uC5B4 \uBA39\uC774\uB97C \uCABC\uC544 \uBA39\uC2B5\uB2C8\uB2E4."},{name:"\uAE08\uAC15\uBC14\uB9AC",range:"\uC778\uB3C4\uC591\uACFC \uD0DC\uD3C9\uC591\uC758 \uC0B0\uD638\uCD08",diet:"\uB3D9\uBB3C\uC131 \uD50C\uB791\uD06C\uD1A4",fact:"\uC8FC\uD669\uC0C9 \uBB3C\uACE0\uAE30\uB4E4\uC774 \uBB3C\uC0B4\uC5D0 \uC2E4\uB824 \uC624\uB294 \uBA39\uC774\uB97C \uCC3E\uC544 \uC0B0\uD638\uCD08 \uC704\uC5D0 \uBAA8\uC785\uB2C8\uB2E4. \uBB34\uB9AC\uB97C \uC774\uB044\uB294 \uC218\uCEF7\uC774 \uC0AC\uB77C\uC9C0\uBA74 \uAC00\uC7A5 \uD070 \uC554\uCEF7\uC774 \uC218\uCEF7\uC73C\uB85C \uBC14\uB014 \uC218 \uC788\uC2B5\uB2C8\uB2E4."},{name:"\uBE14\uB8E8\uD0F1",range:"\uC778\uB3C4\uC591\uACFC \uD0DC\uD3C9\uC591\uC758 \uC0B0\uD638\uCD08",diet:"\uC870\uB958\uC640 \uD50C\uB791\uD06C\uD1A4",fact:"\uC120\uBA85\uD55C \uB178\uB780 \uAF2C\uB9AC\uC640 \uC9D9\uC740 \uBB34\uB2AC \uB355\uBD84\uC5D0 \uBB34\uB9AC \uC18D\uC5D0\uC11C\uB3C4 \uC27D\uAC8C \uC54C\uC544\uBCFC \uC218 \uC788\uC5B4\uC694. \uBC24\uC5D0\uB294 \uC0B0\uD638\uCD08\uC758 \uC881\uC740 \uD2C8\uC5D0 \uBAB8\uC744 \uC228\uAE41\uB2C8\uB2E4."}]};var hd={name:"Espa\xF1ol",title:"Pelagia \u2022 Paseo por el acuario",loading:"Entrando al acuario",error:"El acuario necesita WebGL 2. Activa la aceleraci\xF3n por hardware en tu navegador y vuelve a cargar la p\xE1gina.",canvas:"Acuario. Camina con WASD o las flechas. Arrastra para mirar a tu alrededor. Pulsa H para ver la ayuda.",controls:"Controles del acuario",language:"Idioma",zone:"Zona",zones:["Arrecife de coral","Laguna de rayas","Bosque de algas","Sal\xF3n oce\xE1nico"],previous:"Zona anterior",next:"Zona siguiente",lounge:"Sal\xF3n",tunnel:"T\xFAnel",enter:"Ir al sal\xF3n oce\xE1nico",leave:"Volver al t\xFAnel",sit:"Sentarse",stand:"Levantarse",sound:"Activar sonido",mute:"Silenciar",full:"Pantalla completa",exit:"Salir de pantalla completa",help:"C\xF3mo explorar",guide:"Gu\xEDa de peces",all:"Todas las especies",close:"Cerrar",face:"Mirar al frente",move:"Moverse",drag:"Arrastra para mirar",range:"Distribuci\xF3n",diet:"Alimentaci\xF3n",back:"Volver al acuario",entrance:"Volver a la entrada",download:"Guardar una copia sin conexi\xF3n",instructions:{intro:"El t\xFAnel recorre tres zonas en un circuito cerrado. Selecciona el sof\xE1 para ir al sal\xF3n oce\xE1nico o usa las flechas junto al nombre de la zona para visitar cualquiera de las cuatro zonas.",walk:"Caminar",arrows:"o las flechas",look:"Mirar alrededor",pan:"Arrastra la vista",turn:"Girar a izquierda o derecha",faster:"Caminar m\xE1s r\xE1pido",hold:"Mant\xE9n pulsada {key}",pause:"Pausar o reanudar el movimiento de los peces",space:"Espacio",passage:"De frente al acuario del sal\xF3n oce\xE1nico, gira a la izquierda y ac\xE9rcate a la puerta autom\xE1tica. Sigue el pasillo de cristal y sube los 20 escalones hasta el arrecife de coral. Para volver desde el inicio de la zona 01, mira hacia atr\xE1s a la izquierda y busca el cartel del sal\xF3n oce\xE1nico.",touchWalk:"Desliza el pulgar desde la esquina inferior izquierda y mantenlo en la direcci\xF3n en la que quieras caminar. Cuanto m\xE1s lo deslices, m\xE1s r\xE1pido ir\xE1s.",touchLook:"Desliza el dedo por el resto de la pantalla. Toca la mira para volver a mirar al frente.",lounge:"Al entrar, la pecera est\xE1 delante de ti y el sof\xE1 queda a tu espalda. Elige \xABSentarse\xBB o pulsa F. Desde el sof\xE1, arrastra la vista o usa las flechas para mirar hacia arriba y seguir a los peces en un arco de 120\xB0. Los controles se ocultan al cabo de unos segundos. Toca la pantalla o mueve el puntero para verlos otra vez. Elige \xABLevantarse\xBB o vuelve a pulsar F para caminar.",fish:"Selecciona un pez para conocerlo mejor o abre la gu\xEDa para descubrir las siete especies."},fish:[{name:"Tibur\xF3n ballena",range:"Aguas c\xE1lidas de todo el mundo",diet:"Plancton y peces peque\xF1os",fact:"Las manchas claras forman un dibujo \xFAnico en cada tibur\xF3n ballena. Los investigadores comparan las marcas detr\xE1s de las branquias para reconocer a cada individuo."},{name:"Tibur\xF3n de arrecife de puntas negras",range:"Arrecifes del Indopac\xEDfico",diet:"Peces y crust\xE1ceos",fact:"F\xEDjate en la punta negra de su alta aleta dorsal. Las cr\xEDas suelen pasar sus primeros meses en aguas muy poco profundas cerca de la costa."},{name:"Mantarraya de arrecife",range:"Indopac\xEDfico tropical",diet:"Zooplancton",fact:"Al alimentarse, despliega las dos aletas que tiene a los lados de la boca. Con ellas dirige el agua y los diminutos animales que flotan en ella hacia la boca."},{name:"Pez cirujano amarillo",range:"Arrecifes de coral del Pac\xEDfico",diet:"Algas",fact:"Su hocico estrecho le permite comer las algas que crecen en las grietas entre los corales. Por la noche, su amarillo intenso se aten\xFAa."},{name:"\xCDdolo moro",range:"Indopac\xEDfico y Pac\xEDfico oriental",diet:"Esponjas y otros organismos del arrecife",fact:"La larga cinta blanca que ondea sobre su lomo forma parte de la aleta dorsal. Introduce el hocico fino en las grietas del arrecife para recoger alimento."},{name:"Antias cola de lira",range:"Arrecifes del Indopac\xEDfico",diet:"Zooplancton",fact:"Estos peces anaranjados se re\xFAnen sobre el arrecife, donde la corriente les trae alimento. Cuando desaparece el macho dominante, la hembra m\xE1s grande del grupo puede convertirse en macho."},{name:"Pez cirujano azul",range:"Arrecifes de coral del Indopac\xEDfico",diet:"Algas y plancton",fact:"Su cola de color amarillo vivo y sus marcas oscuras ayudan a distinguirlo en el banco de peces. Por la noche se refugia en grietas estrechas del arrecife."}]};var ud={name:"Fran\xE7ais",title:"Pelagia \u2022 Balade \xE0 l\u2019aquarium",loading:"Entr\xE9e dans l\u2019aquarium",error:"L\u2019aquarium n\xE9cessite WebGL 2. Activez l\u2019acc\xE9l\xE9ration mat\xE9rielle de votre navigateur, puis rechargez la page.",canvas:"Aquarium. Utilisez WASD ou les fl\xE8ches pour marcher. Faites glisser la vue pour regarder autour de vous. Appuyez sur H pour afficher l\u2019aide.",controls:"Commandes de l\u2019aquarium",language:"Langue",zone:"Zone",zones:["R\xE9cif corallien","Lagon des raies","For\xEAt de laminaires","Salon oc\xE9anique"],previous:"Zone pr\xE9c\xE9dente",next:"Zone suivante",lounge:"Salon",tunnel:"Tunnel",enter:"Acc\xE9der au salon oc\xE9anique",leave:"Retourner au tunnel",sit:"S\u2019asseoir",stand:"Se lever",sound:"Activer le son",mute:"Couper le son",full:"Plein \xE9cran",exit:"Quitter le plein \xE9cran",help:"Comment explorer",guide:"Guide des poissons",all:"Toutes les esp\xE8ces",close:"Fermer",face:"Regarder devant soi",move:"Se d\xE9placer",drag:"Glisser pour regarder",range:"R\xE9partition",diet:"Alimentation",back:"Retour \xE0 l\u2019aquarium",entrance:"Retour \xE0 l\u2019entr\xE9e",download:"Enregistrer une copie hors ligne",instructions:{intro:"Le tunnel forme une boucle qui traverse trois zones. S\xE9lectionnez le canap\xE9 pour rejoindre le salon oc\xE9anique ou utilisez les fl\xE8ches \xE0 c\xF4t\xE9 du nom de la zone pour parcourir les quatre espaces.",walk:"Marcher",arrows:"ou fl\xE8ches",look:"Regarder autour de soi",pan:"Faire glisser la vue",turn:"Tourner \xE0 gauche ou \xE0 droite",faster:"Marcher plus vite",hold:"Maintenir {key}",pause:"Suspendre ou reprendre le mouvement des poissons",space:"Espace",passage:"Face au bassin du salon oc\xE9anique, tournez \xE0 gauche et approchez de la porte automatique. Suivez la galerie vitr\xE9e et montez les 20 marches pour rejoindre le r\xE9cif corallien. Pour revenir, cherchez le panneau \xAB Salon oc\xE9anique \xBB derri\xE8re vous \xE0 gauche au d\xE9part de la zone 01.",touchWalk:"Faites glisser le pouce depuis le coin inf\xE9rieur gauche et maintenez-le dans la direction souhait\xE9e. Plus vous l\u2019\xE9loignez du point de d\xE9part, plus vous avancez vite.",touchLook:"Faites glisser le doigt ailleurs sur l\u2019\xE9cran. Touchez la cible pour regarder \xE0 nouveau devant vous.",lounge:"En entrant, vous faites face au bassin, le canap\xE9 derri\xE8re vous. S\xE9lectionnez \xAB S\u2019asseoir \xBB ou appuyez sur F. Depuis le canap\xE9, faites glisser la vue ou utilisez les fl\xE8ches pour lever les yeux et suivre les poissons sur un angle de 120\xB0. Les commandes s\u2019effacent au bout de quelques secondes. Touchez l\u2019\xE9cran ou bougez le pointeur pour les faire r\xE9appara\xEEtre. S\xE9lectionnez \xAB Se lever \xBB ou appuyez de nouveau sur F pour marcher.",fish:"S\xE9lectionnez un poisson pour en savoir plus ou ouvrez le guide pour d\xE9couvrir les sept esp\xE8ces."},fish:[{name:"Requin-baleine",range:"Mers chaudes du monde entier",diet:"Plancton et petits poissons",fact:"Les taches claires dessinent un motif unique sur chaque requin-baleine. Les scientifiques comparent les marques derri\xE8re les branchies pour reconna\xEEtre chaque individu."},{name:"Requin \xE0 pointes noires",range:"R\xE9cifs de l\u2019Indo-Pacifique",diet:"Poissons et crustac\xE9s",fact:"Rep\xE9rez la pointe noire de sa grande nageoire dorsale. Les jeunes passent souvent leurs premiers mois dans des eaux tr\xE8s peu profondes, pr\xE8s du rivage."},{name:"Raie manta de r\xE9cif",range:"Indo-Pacifique tropical",diet:"Zooplancton",fact:"Pour se nourrir, la raie d\xE9ploie les deux nageoires situ\xE9es de chaque c\xF4t\xE9 de sa bouche. Elles y dirigent l\u2019eau et les minuscules animaux qui y flottent."},{name:"Chirurgien jaune",range:"R\xE9cifs coralliens du Pacifique",diet:"Algues",fact:"Son museau \xE9troit lui permet de brouter les algues qui poussent dans les interstices des coraux. La nuit, son jaune vif p\xE2lit."},{name:"Zancle cornu",range:"Indo-Pacifique et Pacifique oriental",diet:"\xC9ponges et autres organismes du r\xE9cif",fact:"Le long ruban blanc qui flotte au-dessus de son dos fait partie de sa nageoire dorsale. Son museau fin se glisse dans les fissures du r\xE9cif pour y pr\xE9lever de la nourriture."},{name:"Barbier \xE0 queue de lyre",range:"R\xE9cifs de l\u2019Indo-Pacifique",diet:"Zooplancton",fact:"Ces poissons orange se rassemblent au-dessus du r\xE9cif, l\xE0 o\xF9 le courant leur apporte de la nourriture. Si le m\xE2le dominant dispara\xEEt, la plus grande femelle du groupe peut devenir m\xE2le."},{name:"Chirurgien bleu",range:"R\xE9cifs coralliens de l\u2019Indo-Pacifique",diet:"Algues et plancton",fact:"Sa queue jaune vif et ses marques sombres permettent de le rep\xE9rer dans un banc. La nuit, il s\u2019abrite dans les fentes \xE9troites du r\xE9cif."}]};var Li=new Map([["en",kc],["zh-Hant",ad],["zh-Hans",od],["ja",ld],["ko",cd],["es",hd],["fr",ud]]),dd=["Rhincodon typus","Carcharhinus melanopterus","Mobula alfredi","Zebrasoma flavescens","Zanclus cornutus","Pseudanthias squamipinnis","Paracanthurus hepatus"],fd="pelagia.language";function Zx(i){for(let e of i){let t=e.toLowerCase().split("-");if(t[0]==="zh")return t.includes("hant")||!t.includes("hans")&&t.some(s=>["tw","hk","mo"].includes(s))?"zh-Hant":"zh-Hans";if(Li.has(t[0]))return t[0]}return"en"}function $x(){try{let i=localStorage.getItem(fd);if(Li.has(i))return i}catch{}return Zx(navigator.languages?.length?navigator.languages:[navigator.language||"en"])}var Me=kc;function $r(i){let e=i??$x();if(Li.has(e)&&(Me=Li.get(e),document.documentElement.lang=e,document.title=Me.title,document.querySelector("#loading small").textContent=Me.loading,i))try{localStorage.setItem(fd,e)}catch{}}var ui=141,er=an(ui),us=.335,Jr=.16,Kr=20,Di=2.1,tr=Di+Kr*us,$t=Kr*Jr,ds=tr+3.5+2.7,Hc=ds-2.31,di=1.55,Gc=1.12,On=ls.z,hi=Lt(ui,-ds,-$t),hs=Z(Math.cos(er),0,Math.sin(er)),Vc=Z(-hs.z,0,hs.x),fi=i=>(i.x-hi.x)*hs.x+(i.z-hi.z)*hs.z,pi=i=>(i.x-hi.x)*Vc.x+(i.z-hi.z)*Vc.z;function hl(i,e=0,t=0){let n=hi.clone().addScaledVector(hs,i).addScaledVector(Vc,e);return n.y+=t,n}function pd(i){let e=ui;for(let t=0;t<3;t++){let n=i.clone().sub(Lt(e)),s=an(e),r=n.x*Math.cos(s)+n.z*Math.sin(s);if(t===2)return{s:e,x:r};e+=(n.x*Math.sin(s)-n.z*Math.cos(s))/(1-r*ll(e))}}var nr=i=>-tt.halfWidth-i.x;function jr(i){let e=Ye((i-Di)/us,0,Kr),t=e-Math.floor(e);return Jr*(e-.035*Math.sin(t*2*Math.PI))}var on=1.32;function md(i,e,t){return i<-.43?!0:Math.abs(e)>Gc?!1:Math.abs(i-.1)>.32||Math.abs(e)+.19<t*(on+.04)}function gd(i,e,t,n){let s=Math.abs(i-.1)<(t>0?3.65:3.15)&&Math.abs(e)<(t>0?2.75:2.15);return Ye(t+n*(s?2.25:-1.45))}var Wc=`
 vec2 delta=pos.xz-vec2(${hi.x},${hi.z});
 vec2 direction=vec2(${hs.x},${hs.z});
 if(abs(dot(delta,vec2(-direction.y,direction.x)))<${di} &&
    abs(dot(delta,direction)-${ds-2.7})<.85 && pos.y<2.68) discard;
`;var Md=cs.replace("pos=position;","pos=(modelMatrix*vec4(position,1.)).xyz;").replace("nrm=normal;","nrm=mat3(modelMatrix)*normal;"),Xc=Pt(ht,Md,Zt+`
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
}`),Jx=Pt(ht,Md,Zt+`
void main(){
 vec3 v=normalize(pos-cameraPosition);
 float f=1.-abs(dot(normalize(nrm),v));
 float band=abs(reflect(v,normalize(nrm)).y-.38);
 gl_FragColor=vec4(.43,.87,.99,.042+.17*pow(f,4.)+.088*exp(-band*46.));
}`,{transparent:!0,depthWrite:!1}),Ui=6329256,fs=1123897,ps=8841452,xd=16240016;function qc(i,e,t,n,s,r,o=0){i.grid(1,1,(a,c)=>i.point(c?a?s:n:a?t:e,r,a,c,o))}function wt(i,e,t,n,s,r,o,a,c=0){let l=Array.from({length:8},(h,u)=>Z(e+(u&1?s:-s)/2,t+(u&2?r:-r)/2,n+(u&4?o:-o)/2));for(let[h,u,d,p]of[[0,1,2,3],[4,5,6,7],[0,4,1,5],[2,6,3,7],[0,4,2,6],[1,5,3,7]])qc(i,l[h],l[u],l[d],l[p],a,c)}function Kx(i){let e=new lt,t=new lt,n=ds-2.7,s=ds-2.25,r=(a,c,l)=>{wt(e,(a+c)/2,l-.125,0,c-a,.25,2*di,2113108,1);for(let h=a+.86;h<c;h+=.86)wt(e,h,l+.001,0,.012,.004,2*di,fs)};r(.64,Di,0),r(tr,s,$t+.005);for(let a=0;a<Kr;a++){let c=Di+a*us,l=(a+1)*Jr;wt(e,c+us/2,l-.165,0,us,.33,2*di,2442845,1),wt(e,c+.018,l-.009,0,.05,.023,2*di,Ui),wt(e,c-.004,l-.035,0,.008,.014,2*di-.13,a%5===0?xd:8569804,2),wt(e,c+.043,l+.002,0,.013,.004,2*di-.13,9617355)}let o=[[.64,0],[Di,0],[tr,$t],[n,$t]];for(let a of[-1,1]){let c=a*di;for(let l=1;l<o.length;l++){let[h,u]=o[l-1],[d,p]=o[l],g=(x,m=c)=>[Z(h,u+x,m),Z(d,p+x,m)];qc(t,...g(0),...g(3.07),16777215),a===1&&qc(t,...g(3.07,-c),...g(3.07,c),16777215);for(let[x,m,f,w]of[[.102,.093,fs,.06],[.19,.019,xd,.11],[1.04,.042,12047318,.15],[.56,.013,Ui,.15],[3.06,.064,Ui,0]])e.tube(g(x,c-a*w),m,f,10,x===.19?2:0)}for(let[l,h]of[[.68,0],[Di,0],...[1,2,3,4].map(u=>[Di+u*us*5,Jr*u*5]),[n-.08,$t]]){let u=[Z(l,h,c),Z(l,h+2.78,c),Z(l,h+2.96,c*.966),Z(l,h+3.06,c*.84),Z(l,h+3.06,0)];e.tube(u,.061,Ui,10),e.tube(u.map(d=>Z(d.x+.044,d.y-.023,d.z*.982)),.013,ps,6,2),e.tube([Z(l,h+.13,c-a*.06),Z(l,h+1.04,c-a*.15)],.031,Ui,9)}wt(e,n,$t+1.42,c,.93,2.84,.15,fs),wt(e,n+.47,$t+1.4,c,.034,2.8,.052,ps,2)}wt(e,n,$t+2.92,0,1.05,.52,3.28,fs),wt(e,n+.53,$t+2.68,0,.03,.02,3.05,ps,2),e.mesh(Xc,i).name="Twenty steps",t.mesh(Jx,i).renderOrder=4}function _d(i,e,t,n,s){let r=document.createElement("canvas");if(!r.getContext?.("2d"))return()=>{};r.width=1024,r.height=160;let o=r.getContext("2d"),a=new Rr(r);a.colorSpace=Qt;let c=new pt(new Ai(2.59,.405),new $i({map:a}));c.position.set(e,t,0),c.rotation.y=n*Math.PI/2,i.add(c);let l;return()=>{l!==Me&&(l=Me,o.fillStyle="#0b2130",o.fillRect(0,0,1024,160),o.fillStyle="#8aeade",o.font="bold 82px system-ui",o.textBaseline="middle",o.fillText("0"+(s+1),44,80),o.fillRect(186,35,3,90),o.fillStyle="#f3faff",o.font="600 64px system-ui",o.fillText(Me.zones[s],226,80,760),a.needsUpdate=!0)}}function vd(i,e){let t=new lt;for(let r of[-1,1])wt(t,.325,1.44,r*(on+.18),.65,2.88,.36,fs),wt(t,-.05,1.45,r*(on+.085),.12,2.9,.17,Ui),wt(t,-.118,1.36,r*(on+.04),.017,2.72,.023,ps,2),wt(t,.659,1.36,r*(on+.04),.025,2.72,.027,ps,2);wt(t,.325,2.93,0,.65,.42,3.35,fs),wt(t,-.056,2.975,0,.14,.51,2.98,fs),wt(t,.325,-.064,0,.65,.13,2.7,Ui),t.mesh(Xc,i);let n=[-1,1].map(r=>{let o=new lt;wt(o,.103,1.36,r*on/2,.074,2.72,on,1454920,1);for(let c of[.062,.144]){wt(o,c,1.36,r*.026,.009,2.7,.036,Ui),wt(o,c,1.36,r*.062,.012,2.7,.009,ps,2);for(let l of[.28,.315,2.405,2.44])wt(o,c,l,r*.68,.011,.009,1.24,5539989);for(let l of[.27,.4])o.tube([Z(c,1.19,r*l),Z(c,1.34,r*(l+.13)),Z(c,1.49,r*l)],.019,ps,8,2)}let a=o.mesh(Xc,i);return a.name="Automatic sliding door",{leaf:a,sign:r}}),s=e?_d(i,-.13,2.975,-1,0):_d(i,ds-2.16,$t+2.925,1,3);return r=>{s();for(let{leaf:o,sign:a}of n)o.position.z=a*r*(on+.04)}}function yd(i){let e=new _n;return e.rotation.y=i?Math.PI:-er,i?e.position.set(-tt.halfWidth,0,On):e.position.copy(hi),e}function bd(i,e){let t=yd(!1),n=yd(!0);i.add(t),e.add(n),Kx(t);let s=[vd(t,!1),vd(n,!0)],r=new vn(1,1),o=Pt({doorView:{value:r.texture}},`varying vec4 clipPos;
 void main(){clipPos=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=clipPos;}`,`uniform sampler2D doorView;varying vec4 clipPos;
 void main(){gl_FragColor=texture2D(doorView,clipPos.xy/clipPos.w*.5+.5);}`),a=[n,t].map((l,h)=>{let u=new pt(new Ai(on*2,2.72),o);return u.rotation.y=Math.PI/2,u.position.set(h?0:.64,1.36,0),u.visible=!1,l.add(u),u}),c=new Le;return{update(l,h){t.visible=h,s.forEach(u=>u(l))},draw(l,h,u,d,p){l.getDrawingBufferSize(c),r.setSize(c.x,c.y);let g=a[h?0:1];l.setRenderTarget(r),d(u),l.setRenderTarget(null),g.visible=!0,p(),g.visible=!1}}}var jx=rn(72531),Qx=Float32Array.from({length:65536},()=>jx(-1,1));function Bn(i,e){let t=Math.floor(i),n=Math.floor(e),s=(o,a)=>Qx[(o&255)+((a&255)<<8)],r=(o,a,c)=>o+(a-o)*c;return r(r(s(t,n),s(t+1,n),i-t),r(s(t,n+1),s(t+1,n+1),i-t),e-n)}function Sd(i){let e=(t,n)=>Math.exp(-(((i-t)/n)**2));return Math.max(3.65,10.6+4.8*e(-13,6)+6.3*e(11,7)-6.7*e(-2.3,6.6)-4.4*e(29,6.3)+2.3*Math.sin(i*.23)+3.4*Bn(i*.27,3)+1.22*Bn(i*.76,87)+.44*Bn(i*2.5,18))}function wd(i,e,t){let n=Math.sign(i),s=Math.max(0,Math.abs(i)-26),r=Math.min(Math.PI/2,s/12),o=Math.min(26,Math.abs(i))+12*Math.sin(r),a=-14-12*Math.cos(r)+Math.max(0,s-6*Math.PI),c=i+.16*e+.52*Bn(i*.86,e*.32),l=e+i*.075+.27*Math.sin(i*.67)+.22*Bn(i*.51,e*.79),h=Bn(c*.14,l*1.36),u=Math.pow(1-Math.abs(Bn(c*.43,e*.07)),6),d=Math.tanh(h*5),p=Bn(c*.26,e*.11),g=Bn(c*.76,l*.57),x=Bn(c*2.1,l*2.42),m=Ye((e-t+.55)/.55),f=.42+1.83*p+.57*g+.53*d-1.12*u+.26*x+.86*Bn(c*.082,l*.37)-2.4*m*m,w=Ye(.81+.31*p+.16*g+.15*x-.41*u+.18*d,.17,1.35);return{pt:Z(n*(o-f*Math.sin(r)),e+.115*x,a+f*Math.cos(r)),k:w}}function Td(i,e,t){let n=new lt,s=rn(689),r=156;n.grid(720,64,(a,c)=>{let l=(a-.5)*r,h=Sd(l),u=(h+1.8)*c-1.8,{pt:d,k:p}=wd(l,u,h);n.point(d,[p,p,p],l,c,-1)});let o=n.mesh(e,i);o.name="Reef escarpment";for(let a=0;a<50;a++){let c=s(-73,73),l=Sd(c),h=s(2.5,l-.9),{pt:u}=wd(c,h,l),d=Math.min(Math.PI/2,Math.max(0,Math.abs(c)-26)/12);u.x-=.33*Math.sign(c)*Math.sin(d),u.z+=.33*Math.cos(d),t(a%3===0?7:6,u.x,u.y,u.z,s(1.15,2.45),s(0,6.28))}}var Qr=new it().makeRotationFromEuler(new yn(-.145,.16,-.064,"YXZ")).setPosition(-.3,0,-16.6),e_=Yn+`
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
}`,t_=Zt+`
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
    c*=.67+.42*stain+.47*fleck+.1*cos(st.x*62.8);
    c*=.75+.25*smoothstep(.01,.065,seam);
    c*=1.-.34*smoothstep(.58,1.,st.y+.18*stain);
    lit=.46+.55*abs(dot(n,sun));
 }else if(id>1.5){
    c*=.6+.77*stain+.36*fleck;
    c+=vec3(.83,.73,.45)*pow(sat(dot(reflect(d,n),sun)),9.);
 }else{
    c*=.72+.86*fleck;
 }
 float algae=smoothstep(.66,.93,stain+.34*fleck+.1*n.y);
 c=mix(c,c*vec3(.49,.82,.64)+vec3(.0,.03,.022),algae*.8);
 c*=vec3(1.57,.87,.86);
 c*=.59+.7*lit+.44*light+.08*n.y;
 c*=.5+.5*smoothstep(-.4,2.2,pos.y);
 gl_FragColor=vec4(underwater(c,pos,distance(pos,cameraPosition)),1.);
}`,Ht=9917240,gi=3875610,wn=15775835,Yc=3680031,zn=-8.4,mi=6.8,n_=i=>2.72+1.26*(Math.max(0,-i)/-zn)**3+.83*(Math.max(0,i)/mi)**4;function Bt(i,e,t){let n=(i-zn)/(mi-zn),s=2.18*(1-.32*(1-n)**6-.983*n**5);return Z(i+(1-e)**2*(1.37-3.68*n),-1.55+(n_(i)+1.55)*e,t*s*Math.sqrt(Math.sin(2.05*e)))}function i_(i,e,t){let s=[[-.22,1.62],[-.78,1.96],[-1.17,2.51],[-.88,2.19],[-1.39,2.64],[-1.18,2.22],[-.74,1.98],[-.16,1.62],[.14,1.06],[.39,1.28]];for(let r of[-1,1]){for(let o=0;o<18;o++){let a=s[o-8],c=a?[[zn,a[0]],[a[1],mi]]:[[zn,mi]];for(let[l,h]of c){let u=Vt(o===13||o===16?gi:Ht,e(.79,1.22)),d=e(-.35,.35);i.grid(Math.ceil((h-l)*2.8),1,(p,g)=>{let x=(l===zn?0:1-p)+(h===mi?0:p),m=l+(h-l)*p+x*(g-.5)*d;i.point(Bt(m,(o+g)/18,r),u,m+o*2.7,g)})}}for(let[o,a,c]of[[.48,.087,gi],[.71,.09,gi],[.73,.04,wn],[.917,.065,wn],[1,.104,gi],[1.019,.052,wn]]){let[l,h]=s[Math.min(9,Math.floor(o*18)-8)];for(let[u,d]of[[zn,l],[h,mi]])i.tube(Array.from({length:23},(p,g)=>Bt(u+(d-u)*g/22,o,r)),a,c,7,c===wn?2:1)}for(let o of[-7.66,-6.62,-5.56,-4.5,-3.44,-2.38,3.1,4.13,5.14,6.05]){let a=Bt(o,.825,r),c=Bt(o+.01,.825,r).sub(a).normalize(),l=c.clone().cross(Z(0,1)).multiplyScalar(r);a.addScaledVector(l,.045);let h=Array.from({length:17},(u,d)=>{let p=d*bt/16;return a.clone().addScaledVector(c,.206*Math.cos(p)).add(Z(0,.206*Math.sin(p)))});i.grid(16,1,(u,d,p)=>i.point(a.clone().lerp(h[p],d),593683,0,0,1)),i.tube(h,.042,wn,6,2)}for(let[o,a,c]of[[-5.38,-2.32,7],[-2.18,-1.37,2],[2.65,5.38,6],[5.88,mi,3]]){let l=[];for(let h=0;h<=c;h++){let u=o+(a-o)*h/c,d=Bt(u,1,r),p=d.clone().add(Z(0,.45,0));l.push(p),i.tube([d,p],[.066,.044],Ht,6,1),(h===0||h===c)&&i.oval(p,.084,.098,.084,wn,8,4,2)}i.tube(l,.061,Ht,6,1)}for(let o of[-1.44,2.69]){let a=Array.from({length:12},(c,l)=>Bt(o,.29+l*.065,r*.966));i.tube(a,.125,gi,7,1)}}for(let[r,o]of[[zn,-.35],[1.59,mi]])i.grid(28,8,(a,c)=>i.point(Bt(r+a*(o-r),.97,2*c-1),gi,a,c,1));for(let r of[zn,mi])i.grid(8,18,(o,a)=>i.point(Bt(r,a,2*o-1),Ht,4*o,0,1)),i.tube([Bt(r,1,-1),Bt(r,1,1)],.096,wn,8,2);i.tube([Z(5.75,2.98),Z(9.23,4.68)],[.17,.065],Ht,10,1);for(let r of[-.34,.2,.55,1.44,1.85]){let o=Bt(r,.44,1);i.tube([o,o.clone().add(Z(e(-.44,.41),e(.26,.72),e(-.25,.22)))],[.09,.016],Ht,5,1)}for(let r of[-7.61,-5.41,-4.33,-2.18,-1.61,2.88,4.57,5.66]){let o=e(.57,.75);for(let a=0;a<22;a++){let c=Bt(r+e(-.38,.37),o+e(-.078,.084),1),l=e(.023,.076);i.tube([c,c.clone().add(Z(0,l*.48,l)),c.clone().add(Z(0,l*.28,l*.75))],[l,l*.72,l*.31],h=>Vt(14602925,h===1?.17:1),6,1)}}for(let[r,o,a,c]of[[-7.8,.71,7,.76],[-6.19,.57,6,.86],[-5.55,.94,0,1.48],[-4.94,.98,10,.93],[-3.3,.64,7,1.02],[-2.54,.96,5,1.04],[-1.27,.95,11,.92],[.35,.45,7,1.04],[1.45,.435,10,.66],[2.22,.89,2,1.31],[2.85,.61,6,1.1],[3.25,.95,10,1.46],[4.7,.72,7,.88],[5.67,1,0,1.64],[6.13,.99,11,1.32]])t(a,Bt(r,o,1.018),c)}function s_(i,e){let t=(n,s,r)=>Bt(zn+n*2.85,1,r*.926).add(Z(0,s,0));for(let n of[-1,1]){for(let r=0;r<5;r++)i.grid(14,1,(o,a)=>i.point(t(o,.213*(a+r),n),Ht,2.85*o,a));let s=r=>Array.from({length:16},(o,a)=>t(a/15,r,n*1.04));i.tube(s(1.09),.11,gi,8,1),i.tube(s(1.17),.043,wn,6,2),i.tube(s(1.52),.05,Ht,6,1);for(let r=0;r<=10;r++)i.tube([t(r/10,1.1,n*1.04),t(r/10,1.52,n*1.04)],.038,Ht,6,1);for(let r=0;r<5;r++){let o=(c,l)=>t((r+.5+.371*c)/5,.14+l*(.67+.15*Math.sqrt(Math.max(0,1-c*c))),1.025*n);i.grid(10,1,(c,l)=>i.point(o(2*c-1,l),1056546,0,0,1));let a=Array.from({length:11},(c,l)=>o(l*.2-1,1));i.tube([o(-1,0),...a,o(1,0),o(-1,0)],.039,wn,6,2);for(let[c,l]of[[o(-1,.5),o(1,.5)],[o(0,0),o(0,1)]])i.tube([c,l],.021,Ht,5,1)}}for(let n of[0,1]){i.grid(10,1,(s,r)=>i.point(t(n,1.09*r,2*s-1),gi,0,0,1));for(let s of[1.09,1.52])i.tube([t(n,s,-1.04),t(n,s,1.04)],.054,wn,6,2)}i.grid(16,8,(n,s)=>i.point(t(n,1.09,2*s-1),Ht,n,s,1)),e(0,t(.04,1.08,.95),1.19),e(7,t(.15,1.08,.99),.65),e(10,t(.86,1.08,.99),1.35)}function r_(i,e,t){function n(d,p,g=.24,x=.024){i.tube(Array.from({length:11},(m,f)=>{let w=f/10;return d.clone().lerp(p,w).add(Z(0,-4*g*w*(1-w)))}),x,Yc,5,1)}function s(d,p,g,x){let m=f=>Z(d+(f-3)*g,f);i.tube([m(2.47),m(x),m(p)],[.187,.14,.08],Ht,12,1);for(let f=3.62;f<p;f+=1.47){let w=.213-.103*(f-3)/(p-3);i.tube([m(f),m(f+.117)],w,gi,10,1)}i.tube([m(x-.43),m(x-.08),m(x),m(x+.36),m(x+.36)],[.22,.55,.59,.65,.5],f=>f===1?2563097:Ht,16,1);for(let f of[x-.05,x+.34])i.tube([m(f-.032),m(f+.034)],f>x?.68:.62,wn,16,2);for(let f of[-1,1]){let w=m(x-.24),b=_=>Bt(d-1.35+1.8*_,1,f);for(let _=0;_<=4;_++)i.tube([b(_/4),w],.023,Yc,5,1);for(let _=.066;_<.81;_+=.066)i.tube([b(0).lerp(w,_),b(1).lerp(w,_)],.013,Yc,4,1)}return i.oval(m(p),.112,.13,.112,wn,8,6,2),m}function r(d,p,g,x,m,f,w,b,_){let E=d.clone().add(Z(.07,0,.15)),R=Z(Math.cos(m),f,Math.sin(m)),T=C=>E.clone().addScaledVector(R,g*(C-.5));i.tube([T(-.075),E,T(1.075)],[.062,.118,.058],Ht,9,1);for(let C of[-.055,1.055])n(p,T(C),.12);let A=68,v=32,M=Array.from({length:A+1},(C,F)=>{let N=F/A,z=Math.max(...b.map(([G,H,K])=>K*(1-Math.abs(N-G)/H)),0);return .97+.07*Math.cos(N*bt)+e(-.065,.053)-z});for(let C=0;C<=v;C++)for(let F=0;F<=A;F++){let N=(F+(F>0&&F<A?e(-.27,.27):0))/A,z=(C+(C>0&&C<v?e(-.28,.28):0))/v,G=z*M[F]/(1+(.58*M[F]-.58)*(1-z)),H=Math.sin(G*Math.PI*.89),K=.085*Math.sin(N*44+G*3)+.06*Math.cos(N*27-G*4),V=T(N).addScaledVector(R,(N-.5)*(.26*G-.58*H));V.x+=(f<0?.26:-.16)*H+.2*G*G+.055*G*Math.sin(N*39+G*11),V.y-=x*G+.081*Math.sin(N*Math.PI),V.z+=G*.32+H*(.77+.21*Math.sin(N*Math.PI)+K)+K*G+.08;let Q=i.point(V,w,N,G,3);if(!C||!F||_.some(([xe,De,Ze,Be])=>((N-xe)/Ze)**2+((G-De)/Be)**2<e(.69,1.35)))continue;let te=Q-A-2;i.i.push(te,te+1,Q-1,te+1,Q,Q-1)}}let o=s(-1.94,11.48,-.138,8.49),a=s(3.59,9.03,.087,6.46);r(o(7.92),o(9.47),5.25,3.76,.37,.093,12954750,[[.06,.056,.26],[.31,.107,.46],[.364,.066,.34],[.56,.045,.28],[.77,.058,.39],[.88,.086,.44]],[[.2,.24,.058,.041],[.465,.42,.065,.12],[.52,.31,.037,.046],[.81,.21,.043,.065]]),r(o(10.76),o(11.46),3.81,1.99,.4,.051,14271379,[[.03,.1,.28],[.42,.061,.33],[.76,.12,.38],[.93,.103,.47]],[[.28,.33,.075,.09],[.56,.54,.041,.16]]),r(a(8.06),a(9),4.05,3.92,-.34,-.176,14795669,[[.076,.106,.47],[.21,.073,.29],[.48,.065,.53],[.76,.04,.28],[.94,.051,.32]],[[.29,.47,.077,.096],[.36,.37,.033,.073],[.72,.2,.033,.075]]);let c=Z(9.2,4.67),l=Z(-6.94,6.69,-.38);n(o(11.38),a(9),.54),n(o(8.43),a(6.44),.68),n(o(10.86),l,.39),n(o(8.46),Bt(zn,1,1),.53),n(a(8.98),c,.4,.034),n(a(6.43),c,.37);for(let d of[-1,1])n(c,Bt(5.49,.73,d),.36,.037);let h=Array.from({length:39},(d,p)=>{let g=p/38;return Math.max(0,2.72*(1-g)-.54*Math.exp(-(((g-.36)*18)**2))+e(-.16,.1))});i.grid(38,12,(d,p,g)=>{let x=.31+.65*d,m=a(8.98).lerp(c,x);m.y-=4*.4*x*(1-x)+h[g]*p,m.z+=.02+.54*Math.sin(p*2.65)*(1-d),m.x+=p*(1-d)*(.34+.09*Math.cos(11*p))+.16*Math.sin(p*4),i.point(m,11244398,d,p,3)}),i.tube([Z(-6.44,4.16),l],[.192,.152],Ht,9,1);for(let d=0;d<7;d++){let p=l.clone().add(Z(e(-.12,.12),-.17,e(-.09,.09)));i.tube([p,p.clone().add(Z(-.18,e(.26,.84),-.11))],[.075,.006],Ht,5,1)}let u=Z(-8.35,5.88,.33);i.tube([u,l,Z(-5.34,7.56,-1.2)],[.072,.11,.027],Ht,8,1),n(u,o(8.38),.81),n(l,Bt(-5.34,1,1),.26),t(10,o(8.73),.81),t(11,a(6.69),.95)}function a_(i,e){let t=[],n=[];for(let[o,a,c,l]of[[-.71,1.29,2.29,38],[4.67,2.95,1.38,24],[-6.23,4.48,1.77,17]])for(let h=0;h<l;h++){let u=Z(o+e(-.067,.067),a,c).applyMatrix4(Qr);t.push(...u.toArray()),n.push(e(),e(.56,.97),e(.33,1.16))}let s=new It;s.setAttribute("position",new ot(t,3)),s.setAttribute("seed",new ot(n,3));let r=new ji(s,Pt(ht,`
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
    }`,{transparent:!0,depthWrite:!1,blending:es}));r.name="Air escaping from wreck",r.frustumCulled=!1,i.add(r)}function Ed(i,e){let t=new lt,n=rn(1654);function s(o,a,c){let l=a.applyMatrix4(Qr);e(o,l.x,l.y,l.z,c)}i_(t,n,s),s_(t,s),r_(t,n,s);let r=t.mesh(Pt(ht,e_,t_),i);return r.name="Sunken galleon",r.geometry.applyMatrix4(Qr),a_(i,n),r}var fe=rn(589),Zn=i=>i[Math.floor(fe()*i.length)];var Ad=Yn+`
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
}`,Cd=Zt+`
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
    vec2 q=vec2(st.x, pos.y)*.149;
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
}`;function tn(i,e,t,n,s,r=12){let o=fe()*175,a=Zn([7830924,11445686,9601163,11706790,13025979]);i.grid(r,Math.ceil(r*.67),(c,l)=>{let h=c*bt,u=l*Math.PI,d=Math.sin(u),p=d*Math.cos(h),g=d*Math.sin(h),x=-Math.cos(u),m=Math.sin(p*8+o)*Math.cos(g*5.7-o)*.125+Math.cos(g*11+x*13)*.048+Math.sin(x*7+o)*.092+fe(-.055,.055),f=1+m*(1-Math.pow(x,6));i.point(Z(e.x+p*t*f,e.y+(Math.sign(x)*Math.pow(Math.abs(x),.78)+.41*m*d)*n,e.z+g*s*f),Vt(a,(.52+.48*l)*(1.05+m*1.36)),c,l)},!0)}function ir(i,e){let t=new lt,n=e?3:4;function s(r,o,a,c,l){let h=r.clone().add(o),u=c===0?1.65:1,d=r.clone().lerp(h,.53).add(Z(fe(-.04,.04),fe(-.023,.023),fe(-.027,.027)));if(t.tube(c<3?[r,h]:[r,d,h],c<3?[a,a*.69]:[a,a*.86,a*.69],p=>Vt(i,(.68+.53*h.y)*(1+(u-1)*p)),n,2),!!c)for(let p of[-1,1]){let g;if(e){let x=(l+p*fe(.27,.77))*.89;g=Z(Math.sin(x),Math.cos(x),fe(-.16,.16)).multiplyScalar(o.length()*fe(.68,.86)),s(h.clone().lerp(d,.136),g,a*.72,c-1,x)}else{let x=l+p*fe(.55,2.25);g=Z(Math.sin(x)*.88+o.x,.94+fe(-.47,.31),Math.cos(x)*.88+o.z).normalize().multiplyScalar(o.length()*fe(.57,.93)),s(h.clone().lerp(d,.24),g,a*.67,c-1,x)}}}if(e)for(let r=-1;r<=1;r++)s(Z(),Z(r*.172,.219-Math.abs(r)*.11,0),.034,6,r*1.22);else for(let r=0;r<7;r++){let o=r*2.426;s(Z(),Z(Math.sin(o)*.201,fe(.11,.32),Math.cos(o)*.201),.063,3,o)}return t.geometry()}function Rd(i){let e=new lt;for(let t=0;t<9;t++){let n=t*2.39,s=(1-t/16)*fe(.34,.59),r=t*.051,o=Z(Math.sin(n)*s*.73,r,Math.cos(n)*s*.73);e.grid(17,3,(a,c)=>{let l=a*bt,h=c*s*(1+.076*Math.sin(5*l+t)+.066*Math.sin(7*l+t*4)),u=.18*h+.052*Math.sin(l*3+t)*c+.028*Math.cos(l*6-t)*c;e.point(o.clone().add(Z(Math.cos(l)*h,u,Math.sin(l)*h)),Vt(c===1?16768941:i,c===1?.84:.39+c*.67+r*.43),a,c,2)},!0)}return e.geometry()}function Id(i){let e=new lt;for(let t=0;t<10;t++){let n=t*2.4,s=fe(.057,.13),r=(1-t*.053)*fe(.45,1.13),o=Z(t*.041*Math.sin(n),0,t*.041*Math.cos(n)),a=[.63,.88,1,.98,.71,.5],c=[0,.55,.92,1,1,.58],l=[.42,.77,.96,1.3,.94,.15];e.grid(8,5,(h,u,d,p)=>{let g=a[p]*s*(1+.078*Math.sin(h*bt*3+t)),x=c[p];e.point(Z(o.x*(.45+x)+g*Math.sin(h*bt),r*x+g*.24*Math.sin(h*bt),o.z*(.45+x)+g*Math.cos(h*bt)),Vt(i,l[p]),h,u,2)},!0)}return e.geometry()}function Pd(i){let e=new lt;if(i)for(let t=0;t<3;t++){let n=fe(-.19,.19),s=fe(-.22,.22),r=fe(.65,1.05),o=a=>Z(n+.08*Math.sin(a*5+t),r*a,s+.065*Math.sin(a*4.7+t));e.tube(Array.from({length:12},(a,c)=>o(c/11)),.004,8814643,4,4);for(let a=0;a<19;a++){let c=a/22,l=a*2.47,h=o(c),u=Zn([6713902,7311668,10003265,4356167]);e.grid(1,8,(d,p)=>{let g=(d-.5)*(.016+.023*Math.sin(p*7))+.014*Math.sin(10*p),x=.107*Math.sin(p*2);e.point(h.clone().add(Z(x*Math.sin(l)-g*Math.cos(l),.195*p,x*Math.cos(l)+g*Math.sin(l))),Vt(u,.51+p*.69),d,c+p*.195,4)})}}else for(let t=0;t<27;t++){let n=t*2.41,s=fe(.23,.93),r=Zn([5547623,4100713,5801026,10330703]);e.grid(1,5,(o,a)=>{let c=(o-.5)*.062*(1-a*a),l=.4*a*a+s*.12;e.point(Z(Math.sin(n)*l+Math.cos(n)*c,a*s,Math.cos(n)*l-Math.sin(n)*c),Vt(r,.22+a*.86),o,a,4)})}return e.geometry()}function Ld(i){let e=Pt(ht,Ad,Cd),t=Pt(ht,Ad,Cd,{side:Dt}),n=[ir(16720916,!0),ir(16398631,!0),ir(16748316,!1),ir(11829503,!1),ir(16728118,!1),ir(16082982,!1),Rd(14907436),Rd(13848621),Id(11361252),Id(16091959),Pd(!1),Pd(!0)],s=n.map(()=>[]),r=new Rt,o=[];function a(g){let x=fi(g);if(x<-6||x>12)return g;let m=1-Ye((Math.abs(pi(g))-3.9)/3.7);return g.y-=m*($t-jr(x)+3.8*Ye((12-x)/4)),g}function c(g,x,m,f,w,b){r.position.copy(a(Lt(x,m,f))),r.rotation.set(fe(-.18,.18),b??fe(0,6.28),fe(-.19,.19)),r.scale.set(w*fe(.86,1.2),w*fe(.83,1.17),w),r.updateMatrix(),s[g].push({s:x,m:r.matrix.clone()})}for(let g=0;g<xt;g+=6)for(let x of[-1,1]){let m=new lt,f=(_,E,R)=>a(Lt(g+_,E*x,R));m.grid(8,5,(_,E)=>{let R=f((x>0?_:1-_)*6,3+E*14,-.58);m.point(R,Vt(14277070,.45+.53*Math.sin(E*Math.PI)),_,E,1)});for(let _=0;_<4;_++){let E=_*1.5,R=2.5+1.94*Math.sin(.39*(g+E))**2+fe(0,2.2);tn(m,f(E,fe(14.1,16.6),R*.21-1),3.4,R,3.12,12),tn(m,f(E,fe(10.4,12.3),.33),2.05,R*.35,2.21,10)}for(let _=0;_<6;_++){let E=_+fe(-.28,.28),R=E+g,T=.38+.92*Math.pow(Math.sin(R*.48+x*.82),2),A=fe(6.9,8.1);if(tn(m,f(E,A,-.27),1.52,T,1.42),c(Zn([0,1,2,3,4,5,6,7,8]),R,A*x,T-.43,fe(.76,1.68),-an(R)+x*fe(.15,1.45)),_%2===0){let v=fe(.34,.92),M=fe(4.32,5.19);tn(m,f(E,M,-.42),.81,v,.96,10),c(Zn([6,7,8,9,10,10,3,4]),R,M*x,v-.51,fe(.65,1.08))}if(_%2===0&&c(10,R,x*fe(5.33,6.27),-.39,fe(.73,1.43)),_%2===1){let v=fe(9.24,10.67),M=fe(1.4,2.71);tn(m,f(E,v,.097),1.13,M,1.33),c(Zn([0,1,5,7,3,4]),R,v*x,M-.21,fe(1.26,2.32),-an(R)+x*fe(.18,1.25))}g>=78&&g<126&&(c(11,R,x*fe(7.85,10.8),-.51,fe(4,9.4)),c(10,R,x*fe(4.71,6.65),-.41,fe(.75,2.36)))}for(let _=0;_<25;_++){let E=fe(.03,.33);tn(m,f(fe(0,6),fe(3.58,6.2),-.55),E,E*fe(.5,1),E*.92,5)}let w=Z();for(let _=0;_<m.p.length;_+=3){w.fromArray(m.p,_);let E=fi(w),R=Math.abs(pi(w));if(E<-7||E>11||R>=5)continue;let T=jr(E)-$t-.42;m.p[_+1]-=Math.max(0,w.y-T)*Ye((5-R)/2.25)}let b=m.mesh(t,i);o.push({mesh:b,s:g+3})}for(let[g,x,m,f,w]of[[0,7.6,8.9,.76,2.53],[8,6.68,7.64,.34,1.39],[9,6.42,-7.69,.45,1.55],[4,8.53,9.56,.53,1.21],[1,7.85,-7.64,.44,1.96],[2,9.42,-7.67,.66,1.42]])c(g,x,m,f,w,m>0?.56:-.98);let l=s.map((g,x)=>{let m=new Fn(n[x],e,g.length);return m.frustumCulled=!1,i.add(m),{list:g,mesh:m,i:x}}),h=new Ki,u=new it,d=new Un;function p(g,x){x.updateMatrixWorld(),h.setFromProjectionMatrix(u.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse));for(let m of o)m.mesh.visible=Math.abs(en(m.s-g+xt/2)-xt/2)<27;for(let{list:m,mesh:f,i:w}of l){let b=0;for(let _ of m){if(Math.abs(en(_.s-g+xt/2)-xt/2)>(w===11?24:15))continue;let E=_.m.elements;d.center.set(E[12],E[13],E[14]),d.radius=w===11?10:1.84,h.intersectsSphere(d)&&f.setMatrixAt(b++,_.m)}f.count=b,f.instanceMatrix.needsUpdate=!0}}return{cull:p,templates:n,mats:e,solid:t}}function Dd(i,{templates:e,mats:t,solid:n}){let s=new lt;s.grid(48,24,(h,u)=>{let d=(h-.5)*106,p=tt.glass-.01-u*32;s.point(Z(d,-.32+.095*Math.sin(d*.79+p*.43)+.07*Math.cos(p*1.35),p),Vt(13752782,.68+.14*Math.cos(d+p)),h,u,1)}),s.mesh(t,i);let r=new lt,o=new Rt,a=e.map(()=>[]);function c(h,u,d,p,g,x=fe(-.75,.75)){o.position.set(u,d,p),o.rotation.set(fe(-.12,.12),x,fe(-.16,.16)),o.scale.set(g*fe(.85,1.16),g*fe(.92,1.22),g),o.updateMatrix(),a[h].push(o.matrix.clone())}for(let h=-22;h<=22;h+=1.8){let u=2.1+1.17*Math.sin(.41*h)+fe(.75,2.2);tn(r,Z(h,-.45,fe(-25,-22)),3.5,u,3.5),tn(r,Z(h,0,fe(-21,-18.7)),2.4,fe(.54,1.55)*(Math.abs(h)<4?.36:1),2.1)}for(let h=-13;h<=13;h++){let u=h*1.05+fe(-.34,.34),d=.21+Math.min(2.9,Math.max(0,(Math.abs(u)-4.3)*.47))*(.71+fe(0,.35)),p=-14.5+Math.min(5,Math.abs(u)*.53)+fe(-.25,.25);tn(r,Z(u,-.48,p),1.43,d+.39,1.36),c(Zn([0,1,5,2,6,7,8,3,10]),u,d-.27,p,fe(.96,1.81)*(Math.abs(u)<5?.58:1)),tn(r,Z(u-.31,-.26,p+1.14),1.1,d*.59,1.24),c(Zn([9,6,4,8,10,7,5]),u-.28,d*.59-.38,p+1.12,fe(.64,1.17))}for(let h=0;h<80;h++){let u=fe(-12,12),d=fe(-10.4,-6.38),p=fe(.05,.36);tn(r,Z(u,-.35,d),p,p*.72,p*.82,6),h%4===0&&c(h%3===0?7:10,u,-.31,d,fe(.5,1.18))}for(let h of[-1,1]){for(let u=0;u<6;u++){let d=h*(5.2+u*.89),p=.24+u*.19;tn(r,Z(d,-.22,-7.21),1.04,p,.84,10),c([10,3,9,0,4,8][u],d,p-.37,-7.12,fe(1,1.62))}for(let u=0;u<4;u++)c(11,h*(10+u*.9),-.3,-12-u*.25,fe(5.3,8.3))}for(let h of[-1,1])for(let u=0;u<13;u++){let d=h*(14.3+u*1.67),p=.76+1.42*Math.cos(u*.56)**2;if(tn(r,Z(d,-.25,-12.18),1.97,p,1.72,10),tn(r,Z(d,0,-19),3.7,fe(1.84,3.51),3.59,9),c(Zn([0,1,3,5,6,7,8,10]),d,p-.43,-12.07,fe(.94,1.64)),u<7){let g=fe(.35,1.22);tn(r,Z(d,-.25,-7.22),1.26,g,1.23,9),c(Zn([2,4,6,9,10]),d,g-.36,-7.09,.94)}}Td(i,t,c);let l=Ed(i,c);return r.mesh(n,i),a.forEach((h,u)=>{if(!h.length)return;let d=new Fn(e[u],t,h.length);h.forEach((p,g)=>d.setMatrixAt(g,p)),i.add(d)}),l}var ea=new D;function Tn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ea.copy(e),ea[n]=0,ea.normalize();let l=.5*o/(o+a),h=1-ea.angleTo(i)/c;return Math.sign(ea[t])===1?h*l:a/(o+a)+l+l*(1-h)}var ta=class i extends Gn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,x=new D,m=.5/o;for(let f=0,w=0;f<u.length;f+=3,w+=2)switch(c.fromArray(u,f),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[f+0]=h.x*Math.sign(c.x)+l.x*r,u[f+1]=h.y*Math.sign(c.y)+l.y*r,u[f+2]=h.z*Math.sign(c.z)+l.z*r,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/g)){case 0:x.set(1,0,0),p[w+0]=Tn(x,l,"z","y",r,n),p[w+1]=1-Tn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),p[w+0]=1-Tn(x,l,"z","y",r,n),p[w+1]=1-Tn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),p[w+0]=1-Tn(x,l,"x","z",r,e),p[w+1]=Tn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),p[w+0]=1-Tn(x,l,"x","z",r,e),p[w+1]=1-Tn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),p[w+0]=1-Tn(x,l,"x","y",r,e),p[w+1]=1-Tn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),p[w+0]=Tn(x,l,"x","y",r,e),p[w+1]=1-Tn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var o_=Yn+`
attribute vec3 color;
attribute float kind;
void main(){
 vec4 world = modelMatrix * vec4(position,1.);
 pos=world.xyz; nrm=mat3(modelMatrix)*normal;
 st=uv; tint=color; id=kind;
 gl_Position=projectionMatrix*viewMatrix*world;
}`,l_=Zt+`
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
`,c_=0,Zc=1,h_=2,na=3,sr=4,rr=5,u_=6,Ud=7,Fd=9,ul=10,ia=11567184,dl=6766378,Nd=1384492,$c=15848625;function Od(i){let{halfWidth:e,rear:t,glass:n,height:s,sofa:r,planterX:o,planterZ:a}=tt,c=rn(991),l=Pt({...ht,bounds:{value:new gt(e,t,n,s)},furnishings:{value:Z(r,o,a)}},o_,l_),h=new _n,u=new _n;i.add(u,h);let d=u;function p(T,A,v,M,C,F){let N=Vt(C),z=T.getAttribute("position").count,G=new Ct(new Float32Array(3*z),3);for(let K=0;K<z;K++)G.setXYZ(K,...N);T.setAttribute("color",G),T.setAttribute("kind",new Ct(new Float32Array(z).fill(F),1));let H=new pt(T,l);return H.position.set(A,v,M),d.add(H),H}function g(T,A,v,M,C,F,N,z=na,G=0){return p(G?new ta(M,C,F,2,G):new Gn(M,C,F),T,A,v,N,z)}function x(T,A,v,M,C,F,N,z=sr,G=32){return p(new Pr(M,C,F,G),T,A,v,N,z)}function m(T,A,v,M){let C=new Gs(T);return p(new Fr(C,T.length*2,A,6,!1),0,0,0,v,M)}let f=t-n,w=(n+t)*.5;g(0,-.085,w,e*2+.4,.17,f+.01,1120293,c_),g(0,s+.08,w,e*2+.4,.16,f+.01,1053210,h_),g(0,s*.5,t+.1,e*2+.4,s,.2,dl,Zc),g(0,.125,t-.07,e*2,.25,.14,Nd),g(0,.264,t-.07,e*2,.024,.14,13604442,ul),g(0,s-.14,t-.045,e*2,.024,.09,12553304,ul);for(let T of[-1,1]){let A=T<0?[[n,On-on],[On+on,t]]:[[n,t]];for(let[C,F]of A)g(T*(e+.1),s/2,(C+F)/2,.2,s,F-C,dl,Zc),g(T*(e-.07),.12,(C+F)/2,.14,.24,F-C,Nd);T<0&&g(-e-.1,(s+2.72)/2,On,.2,s-2.72,2*on,dl,Zc);let v=T*5.7,M=t-.08;g(v,2.14,M,.21,2.21,.134,5059104,sr),x(v,2.14,M,.093,.093,1.86,16764561,ul,14);for(let C of[1.22,3.06])x(v,C,M,.104,.104,.092,ia,sr)}g(0,.017,r+.19,6.24,.034,1.72,4802649,u_,.015),d=h,h.position.z=r,g(0,.118,.028,3.72,.176,.927,3285014,na,.04),g(0,.194,.028,3.81,.035,.98,ia,sr,.014),g(0,.284,.018,4.08,.194,1.17,13412998,rr,.068),g(0,.527,.438,3.96,.51,.29,14926751,rr,.083).rotation.x=.064;function b(T,A,v,M,C,F,N,z=0,G=0){let H=new ta(M,C,F,4,Math.min(.105,M*.34,C*.34,F*.34)),K=H.attributes.position;for(let Q=0;Q<K.count;Q++){let te=K.getX(Q),xe=K.getY(Q),De=K.getZ(Q),Ze=1-(2*te/M)**2,Be=1-(2*xe/C)**2,q=1-(2*De/F)**2;K.setXYZ(Q,te*(1+.05*Be*q),xe*(1+.089*Ze*q),De*(1+.25*Be*Ze))}H.computeVertexNormals();let V=p(H,T,A,v,N,rr);return V.rotation.set(G,0,z),V}for(let T=-1;T<=1;T++){b(T*1.169,.443,-.096,1.167,.197,.936,$c),b(T*1.171,.777,.296,1.175,.687,.32,$c,.013*T,.196);let A=T*1.171;m([Z(A-.508,1.059,.306),Z(A-.476,1.102,.343),Z(A,1.136,.359),Z(A+.476,1.102,.343),Z(A+.508,1.059,.306)],.007,14993322,rr)}for(let T of[-1,1])g(1.902*T,.522,.018,.316,.399,1.178,$c,rr,.106),b(1.444*T,.795,.01,.54,.555,.216,T===1?2783618:13007170,-.19*T,.19).rotation.y=.32*T,b(1.18*T,.689,-.174,.464,.32,.184,15912864,-.17*T,.15).rotation.y=.26*T;d=u;for(let T of[-1,1]){let A=T*2.55,v=r+.04;x(A,.077,v,.307,.32,.074,3681313),x(A,.289,v,.274,.3,.355,dl,na),x(A,.483,v,.383,.383,.051,ia,sr),x(A,.528,v,.403,.403,.062,7422768,na);let M=g(A-T*.18,.58,v-.162,.168,.038,.237,4223610,Ud,.004);M.rotation.y=T*.23,g(A-T*.18,.58,v-.164,.169,.021,.235,15457210,rr).rotation.y=T*.23,_(T*o,a)}function _(T,A){x(T,.067,A,.474,.464,.102,ia),x(T,.564,A,.619,.456,.934,6706508,Ud),x(T,1.025,A,.622,.622,.034,ia),x(T,1.044,A,.593,.593,.012,2168854,na);for(let v=0;v<22;v++){let M=v*2.399,C=c(1.45,2.93),F=c(.41,1.26),N=[3768435,2581073,6465657,4221520][v%4],z=Z(Math.cos(M),0,Math.sin(M)),G=Z(-z.z,0,z.x),H=te=>Z(T,1.026+C*(te-.47*te*te*te),A).addScaledVector(z,.095+F*te*te);m([H(0),H(.2),H(.4)],.014,N,Fd);let K=[],V=[];for(let te=0;te<=12;te++){let xe=te/12,De=H(.29+xe*.71),Ze=.19*Math.sin(xe*Math.PI)**.74;for(let Be=-1;Be<=1;Be++){let q=De.clone().addScaledVector(G,Be*Ze);q.y+=Math.abs(Be)*Ze*(.46+.17*Math.sin(te*2)),K.push(q.x,q.y,q.z)}if(te)for(let Be=0;Be<2;Be++){let q=te*3+Be;V.push(q-3,q,q+1,q-3,q+1,q-2)}}let Q=new It;Q.setIndex(V),Q.setAttribute("position",new ot(K,3)),Q.computeVertexNormals(),Q.setAttribute("uv",new Ct(new Float32Array(78),2)),p(Q,0,0,0,N,Fd)}}for(let T=0;T<10;T++){let A=[];for(let v=0;v<=30;v++){let M=(v/30-.5)*(8-.14*Math.abs(4-T)),C=2.77+(T-5)*.159+.42*Math.sin(M*1.38+T*.21)+.21*Math.sin(1.78*M-T*.23);A.push(Z(M,C,t-.066-.044*Math.cos(v*.32)))}m(A,.015,T%3===0?16303241:10258799,T%3===0?ul:sr)}function E(T){let A={position:[],normal:[],uv:[],kind:[],color:[]},v=[];for(let F of T.children){F.updateMatrix();let N=F.geometry;N.applyMatrix4(F.matrix);let z=A.position.length/3;for(let G in A)A[G].push(...N.attributes[G].array);if(N.index)for(let G of N.index.array)v.push(z+G);else for(let G=0;G<N.attributes.position.count;G++)v.push(z+G);N.dispose()}T.clear();let M=new It;for(let F in A)M.setAttribute(F,new ot(A[F],F==="kind"?1:F==="uv"?2:3));M.setIndex(v);let C=new pt(M,l);return C.renderOrder=-4,T.add(C),C}let R=E(h);return E(u),{sofa:R}}function d_(i,{geometries:e,materials:t}){let n=rn(7193),s=[],r=[],o=new Rt;function a(h,u,d,p,g,x,m,f,w,b,_=0,E=null){let R=new Fn(e[h],t[h],d);R.userData.species=h,i.add(R),h<7&&r.push(R);let T=Array.from({length:d},(A,v)=>({offset:_*n(-1,1),level:_*n(-.36,.36),lag:_*n(-.29,.29),scale:v?u*n(.72,1.12):u,wave:n(0,6.28)}));return s.push({kind:h,mesh:R,members:T,x:p,y:g,z:x,w:m,depth:f,speed:w,phase:b,frame:E}),R}a(0,7.8,1,.35,7.8,-10.8,11.7,1.33,.06,-.96),a(2,4.45,1,1.35,4.84,-10.34,7.32,1.69,-.104,1.15),a(1,3.62,1,-1.7,3.42,-9.84,6.91,1.45,-.143,-.72),a(1,3.74,1,.9,9.45,-20.38,11.73,.76,-.088,-1.58),a(2,4.5,1,-4,5.87,-10.53,10.14,.91,.082,-.53),a(3,.49,11,-1.95,2.35,-7.57,3.08,.86,.19,-1.63,1.45),a(4,.57,5,1.04,1.95,-7.65,3.39,.82,-.235,1.32,.98),a(6,.54,9,1.44,2.57,-9.55,4.23,1.04,.232,1.17,1.29),a(5,.31,18,-4.29,2.71,-7.17,2.43,.42,-.263,-.95,1.35),a(5,.3,17,3.7,2.14,-7.27,2.17,.46,.21,.94,1.55),a(7,.41,65,-5,4.48,-11.56,6.74,.98,.129,-.68,2.36),a(7,.42,62,6.5,5.3,-12.37,5.59,1.18,-.163,1.5,2.76),a(3,.56,9,5.92,3.89,-10.66,2.35,.85,.188,1.47,1.23),a(6,.48,7,-4.73,3.41,-9.18,2.49,.83,-.187,-.91,1.22),a(2,5.1,1,-2,10.6,-11.12,12,2.11,-.075,.99),a(7,.42,38,-.2,7.38,-12.5,9,1.11,.115,.3,2.29),a(1,4.75,1,1.3,13.33,-14,12,3.4,.078,-.62),a(7,.52,48,.8,12.67,-10.53,8.32,.92,.124,.68,2.43);for(let h of[-1,1])a(2,5.6,1,16.4*h,6.4,-12,5.48,2.16,.092*h,h*.75),a(1,3.11,1,14.2*h,4.2,-8.6,4.85,1.36,-.118*h,h*.23),a(3,.56,9,15.56*h,2.58,-7.72,3.58,.78,.16*h,-.5,1.73),a(5,.32,12,19.16*h,2.87,-8.01,3.09,.87,-.193*h,.56,1.96),a(6,.61,8,19.35*h,3.65,-9.21,2.27,.84,.21*h,-.54,1.37),a(7,.45,33,15.47*h,8.41,-10.16,7.51,1.1,-.12*h,.67,2.53);a(2,6.3,1,1,19.8,-11.8,14,2.65,.077,-.69),a(7,.55,44,1.6,18.45,-9.6,11.6,1.3,-.109,.55,3.2),a(1,5.1,1,1.85,24.75,-10.4,12.8,1.9,-.088,.5),a(7,.64,53,-2.3,27.4,-11.4,13.6,1.63,.089,-.39,3.58),a(2,7.2,1,-1.7,34.5,-12.1,16.2,2.7,-.068,.3),a(7,.72,39,0,36.7,-10.75,14.3,1.4,.104,.82,3.74),a(1,5.35,1,-3.25,44.5,-12.25,14.62,2.42,.069,-.61),a(7,.83,45,.2,49.3,-10.35,15.6,1.42,-.095,.24,4.16);let c=a(3,.42,8,.56,1.36,.28,.74,3.63,.31,.46,.19,Qr);c.name="Wreck swimmers";function l(h){for(let{kind:u,mesh:d,members:p,x:g,y:x,z:m,w:f,depth:w,speed:b,phase:_,frame:E}of s){let R=u<=2,T=.21+Math.max(0,x-15)*(R?.045:.118);for(let A=0;A<p.length;A++){let v=p[A],M=_+b*h+v.offset*.253+(E?Math.PI*2*A/p.length:0),C=R?.24:.86,F=h*C+v.wave,N=g+f*Math.sin(M)+v.offset*.69,z=x+v.level+T*Math.sin(2*M)+.136*Math.cos(F),G=m+w*Math.cos(M)+v.lag,H=f*b*Math.cos(M),K=-w*b*Math.sin(M),V=2*T*b*Math.cos(2*M)-.136*C*Math.sin(F);o.position.set(N,z,G),o.rotation.set(.057*Math.sin(F),Math.atan2(K,-H),-Math.atan2(V,Math.hypot(H,K)+.18),"YZX"),o.scale.setScalar(v.scale),o.updateMatrix(),E&&o.matrix.premultiply(E),d.setMatrixAt(A,o.matrix)}d.instanceMatrix.needsUpdate=!0,d.boundingSphere=null}}return{all:r,update:l}}function Bd(i,e){let t=new Ji;cl(t,!0);let n=Dd(t,e),s=d_(t,i),r=Od(t);return{scene:t,fish:s,room:r,wreck:n}}var fl=9152956,pl=4809846,zd=2703444,ar=12307676;var kd=(i,e,t=Ot)=>Lt(i,t*Math.cos(e),.66+t*Math.sin(e));function Vd(i){let e=Pt(ht,cs,Zt+`
 void main(){
   ${Wc}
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
   gl_FragColor=vec4(c,1.);
 }`),t=Pt(ht,cs,Zt+`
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
   gl_FragColor=vec4(hue(col),1.);
 }`),n=Pt(ht,cs,Zt+`
 void main(){
   ${Wc}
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
   gl_FragColor=vec4(col,opacity);
 }`,{transparent:!0,depthWrite:!1,side:Ln}),s=[];for(let r=0;r<xt;r+=6){let u=function(g,x,m,f,w,b=0){o.grid(1,12,(_,E)=>o.point(Lt(r+E*6,_?m:g,_?f:x),w,_,E,b))},d=function(g,x,m,f,w,b=0){o.grid(72,1,(_,E)=>o.point(kd(r+5.45+(E?m:g),_*(Math.PI+.21)-.105,E?f:x),w,_,E,b))},o=new lt,a=new lt,c=new lt;c.grid(1,24,(g,x)=>{let m=(g-.5)*5.92;c.point(Lt(r+x*6,m,0),16777215,m,r+x*6)});let l=c.mesh(t,i);l.renderOrder=-5,a.grid(60,12,(g,x)=>a.point(kd(r+x*6,g*(Math.PI+.3)-.15),16777215,r+x*6,g));let h=a.mesh(n,i);h.renderOrder=3;for(let g of[-1,1]){let x=(f,w,b,_,E)=>{u(f*g,b,w*g,b,E),u(f*g,b,f*g,_,E),u(f*g,_,w*g,_,E),u(w*g,_,w*g,b,E)};x(2.72,3.23,-.44,.31,zd),x(2.68,3.22,.275,.375,pl),x(2.71,3.23,.357,.386,ar),x(3.12,3.23,.38,.68,pl),u(2.717*g,.145,2.717*g,.192,16769197,2),u(2.717*g,.192,2.717*g,.233,9532247,2),u(2.717*g,.118,2.717*g,.145,8808275,2),u(2.593*g,.004,2.635*g,.004,ar),u(2.628*g,.005,2.639*g,.005,12447743,2);let m=(f,w)=>Array.from({length:13},(b,_)=>Lt(r+_*.5,f*g,w));o.tube(m(2.57,1.04),.049,ar,14),o.tube(m(2.58,.52),.017,fl,6);for(let f=0;f<3;f++){let w=r+f*2+1.45,b=(_,E)=>Lt(w,_*g,E);o.tube([b(2.816,.375),b(2.81,.49),b(2.692,.877),b(2.62,.971),b(2.57,1.04)],[.054,.052,.043,.04,.035],fl,8),o.tube([b(2.81,.375),b(2.81,.408)],[.091,.063],ar,10),o.tube([b(2.81,.52),b(2.58,.52)],.017,fl,6)}}d(-.12,Ot+.12,-.12,Ot-.08,pl),d(-.12,Ot-.08,-.094,Ot-.12,ar),d(-.094,Ot-.12,.094,Ot-.12,zd),d(.094,Ot-.12,.12,Ot-.08,ar),d(.12,Ot-.08,.12,Ot+.12,pl),d(-.122,Ot-.047,-.122,Ot-.026,8045263,2),d(.122,Ot-.047,.122,Ot-.026,8045263,2);for(let g of[-1,1])d(.052*g,Ot-.122,.067*g,Ot-.122,fl);let p=o.mesh(e,i);p.renderOrder=-4,s.push({s:r+3,screen:h,metalMesh:p,floorMesh:l})}return r=>{for(let o of s){let a=Math.abs((o.s-r+xt*1.5)%xt-xt/2);o.metalMesh.visible=o.floorMesh.visible=a<32,o.screen.visible=a<21}}}function Jc(i,e,t,n=28,s=3,r=0){let o=e;function a(c,l){let h=Math.min(o.length-2,c|0),u=c-h,d=o[h][l],p=o[h+1][l],g=(p-o[Math.max(0,h-1)][l])*.5,x=(o[Math.min(h+2,o.length-1)][l]-d)*.5;return d+(g+(3*(p-d)-2*g-x+(2*(d-p)+g+x)*u)*u)*u}i.grid(n,s*(o.length-1),(c,l)=>{let h=l*(o.length-1),u=a(h,0),d=a(h,1),p=a(h,2),g=a(h,3);i.point(Z(u,d+p*Math.cos(c*bt),g*Math.sin(c*bt)),t,l,c,r)},!0)}function En(i,e,t,n=1,s=5){i.grid(s,e.length-1,(r,o,a,c)=>{let[l,h,u,d,p,g]=e[c],x=Z(l+(d-l)*r,h+(p-h)*r,u+(g-u)*r);Math.abs(u)+Math.abs(g)<.005?x.z+=.005*Math.sin(r*Math.PI)*(1-o):x.y+=.009*Math.sin(r*Math.PI)*(1-o),i.point(x,typeof t=="function"?t(r,o,c):t,r,o,n)})}function Kc(i,e,t,n,s,r=1,o=!0){let a=c=>Z(e,t,(n+c*s)*r);o&&i.oval(a(-.18),s*1.27,s*1.18,s*.62,1386291,o?10:5,o?5:3,2),i.oval(a(.12),s*.96,s*.91,s*.55,12493410,o?10:5,o?5:3,2),i.oval(a(.39),s*.685,s*.66,s*.48,132370,o?10:5,o?5:3,2),o&&i.oval(Z(e-s*.23,t+s*.28,(n+.82*s)*r),s*.18,s*.16,s*.11,16120831,7,4,3)}function Hd(i=!0){let e=new lt,t=i?4682896:6720413;Jc(e,i?[[-.5,-.002,.001,.014],[-.499,0,.023,.061],[-.485,.002,.044,.096],[-.446,.004,.066,.119],[-.38,.004,.079,.126],[-.3,.005,.091,.123],[-.206,.006,.094,.106],[-.07,.007,.09,.085],[.04,.007,.079,.066],[.14,.004,.063,.05],[.265,.003,.036,.024],[.338,.006,.024,.016],[.376,.011,.021,.014],[.405,.022,.005,.003]]:[[-.5,.002,.002,.002],[-.485,.003,.018,.024],[-.445,.004,.034,.042],[-.39,.005,.053,.056],[-.32,.004,.063,.062],[-.235,.004,.069,.064],[-.13,.002,.071,.06],[.05,0,.058,.044],[.18,.003,.041,.029],[.27,.007,.024,.014],[.323,.013,.014,.01],[.361,.021,.002,.001]],t,28,3);let n=i?.03:-.095;function s(a,c,l,h){En(e,[[a,c,0,a+l,c-.016,0],[a+.18*l,c+.4*h,0,a+.78*l,c+.22*h,0],[a+.51*l,c+.83*h,0,a+.75*l,c+.6*h,0],[a+.67*l,c+h,0,a+.735*l,c+.98*h,0]],t)}s(n-.064,i?.08:.058,.147,i?.103:.121),s(.235,.03,.074,.043),En(e,[[.213,-.029,0,.295,-.015,0],[.261,-.06,0,.284,-.047,0]],t);let r=i?.36:.32,o=i?.183:.19;En(e,[[r-.028,.003,0,r+.04,.006,0],[r-.002,.049,0,r+.04,.047,0],[r+.036,.108,0,r+.067,.085,0],[.46,o-.015,0,.469,o-.037,0],[.5,o,0,.491,o-.013,0]],t),En(e,[[r-.034,.012,0,r+.049,.01,0],[r-.012,-.025,0,r+.033,-.02,0],[r+.041,-.1,0,r+.058,-.084,0],[r+.089,-.139,0,r+.082,-.122,0]],t);for(let a of[-1,1]){let c=a*(i?.092:.053);En(e,[[-.263,-.024,c*.78,-.099,-.032,c*.64],[-.228,-.053,c*1.43,-.123,-.058,c*1.45],[-.16,-.108,c+a*.12,-.077,-.114,c+a*.118],[-.091,-.168,c+a*.19,-.041,-.155,c+a*.174],[-.015,-.19,c+a*.209,-.025,-.187,c+a*.201]],t),En(e,[[.078,-.022,.032*a,.182,-.018,.035*a],[.135,-.055,.081*a,.177,-.05,.074*a],[.195,-.074,.098*a,.184,-.066,.093*a]],t),Kc(e,i?-.443:-.428,i?.004:.005,i?.118:.048,i?.009:.01,a);for(let l=0;l<5;l++){let h=i?-.334+l*.019:-.303+l*.013,u=i?.126-(h+.35)*.083:.065,d=i?.045:.029;e.tube([Z(h+.008,d+.01,(u-.016)*a),Z(h+.001,d*.62,(u-.003)*a),Z(h,0,u*a),Z(h+.007,-d*.72,(u-.009)*a),Z(h+.013,-d,(u-.017)*a)],[.001,.0024,.0026,.002,8e-4],1256769,5,2)}i||e.tube([Z(-.484,-.012,.014*a),Z(-.455,-.016,.035*a),Z(-.428,-.017,.041*a),Z(-.4,-.011,.054*a)],[5e-4,.0026,.002,4e-4],1320505,5,2)}if(i){let a=Array.from({length:25},(c,l)=>{let h=(l/24-.5)*2;return Z(-.502+.064*Math.pow(h,4),-.004-.014*h*h,h*.115)});e.tube(a,.0045,465190,8,2),e.tube(a.map(c=>c.clone().add(Z(.001,-.005,0))),.0024,10137256,6,2)}return e.geometry()}function f_(){let i=new lt,e=2440272;Jc(i,[[-.177,.003,.002,.03],[-.14,0,.039,.077],[-.076,0,.052,.112],[.02,0,.046,.12],[.122,.004,.024,.056],[.19,.006,.008,.016],[.23,.008,.003,.003]],e);for(let t of[-1,1]){let n=[[-.148,0,.063*t,.205,.01,.016*t],[-.112,.007,.156*t,.14,.003,.151*t],[-.06,.013,.256*t,.104,.013,.242*t],[.02,.018,.366*t,.088,.022,.367*t],[.096,.014,.474*t,.119,.015,.469*t],[.134,.003,.507*t,.136,.004,.506*t]];En(i,n,e,1,16),i.tube([Z(-.122,.005,.087*t),Z(-.164,-.012,.082*t),Z(-.206,-.03,.067*t),Z(-.249,-.041,.05*t)],[.027,.023,.016,.002],e,10,1),Kc(i,-.137,.004,.106,.009,t);for(let s=0;s<5;s++){let r=-.107+.023*s;i.tube([Z(r,-.043,t*.023),Z(r+.012,-.039,t*.077),Z(r+.011,-.019,t*.11)],[.001,.003,1e-4],3294805,5,2)}}return i.tube([Z(.161,.003,0),Z(.272,.007,0),Z(.424,0,.015),Z(.59,-.012,.016)],[.008,.004,.002,5e-4],e,6,1),En(i,[[.101,.02,0,.178,.011,0],[.142,.063,0,.157,.04,0]],e),i.tube([Z(-.16,-.003,-.07),Z(-.174,-.003,0),Z(-.16,-.003,.07)],.007,923682,8,2),i.geometry()}function p_(i){let e=new lt,t=i===4,n=i===5,s=i===6,r=[0,0,0,16765975,16774869,16741677,2253292,9485004][i],o=t?.334:n?.144:s?.222:i===7?.105:.275,a=n?.061:.09;Jc(e,[[-.5,-o*.23,.015,.015],[-.421,-o*.075,o*.34,a*.52],[-.344,.002,o*.65,a*.74],[-.22,.015,o*.94,a*.97],[-.081,.016,o,a],[.08,0,o*.94,a*.84],[.19,0,o*.65,a*.68],[.263,.008,o*.28,a*.4],[.314,.008,o*.17,a*.187]],r,10,1);let c=s?16768531:r,l=16737082;for(let h of[-1,1]){let u=n?.177:.197;En(e,[[.283,0,0,.422,0,0],[.282,h*.032,0,.433,h*u*.46,0],[.463,h*u*.917,0,.468,h*u*.8,0],[.5,h*u,0,.496,h*u,0]],c,1,4),i!==7&&En(e,[[-.304,o*.59*h,0,.119,o*.41*h,0],[-.16,o*1.08*h,0,.29,o*.5*h,0],[-.045,o*1.29*h,0,.242,o*.785*h,0],[.066,o*1.25*h,0,.176,o*1.01*h,0]],n?l:r,1,4),i!==7&&En(e,[[-.202,-.014,a*.94*h,-.182,-o*.29,a*.92*h],[-.072,-.048,a*1.46*h,.03,-o*.56,a*1.29*h],[.041,-.064,a*1.63*h,.05,-.092,a*1.6*h]],s?1586317:Vt(r,.83),2,3),i!==7&&Kc(e,-.338,o*.226,a*.727,n?.027:.034,h,!1)}return t&&En(e,[[-.164,.274,0,.071,.39,0],[-.09,.441,0,.011,.482,0],[.076,.581,0,.115,.58,0],[.267,.608,0,.279,.601,0],[.536,.551,0,.537,.55,0]],16775659,2),e.geometry()}var m_=Yn+`
attribute vec3 color;
attribute float kind;
uniform float species,phase;
varying vec3 local;
void main(){
 vec3 p=position,n=normal;
 local=p;tint=color;id=kind;st=uv;
 float speed=species<2.?(species==0.?1.23:2.19):4.7;
 float amt=species<2.?.158:.203;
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
}`,g_=Zt+`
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
}`;function Gd(i){let e=rn(1492),t=[Hd(),Hd(!1),f_(),...Array.from({length:5},(x,m)=>p_(m+3))],n=t.map((x,m)=>Pt({...ht,species:{value:m},phase:{value:e()*6}},m_,g_)),s=[],r=[],o=[],a=new Rt,c=(x,m,f,w)=>{let b=new pt(t[x],n[x]);i.add(b),b.scale.setScalar(m),b.userData={species:x,base:w},s.push(b),r.push({path:f,mesh:b,base:w})};function l(x,m,f,w,b,_,E,R){c(x,m,T=>{let A=b+T*_;return Lt(f+R*(1-Math.cos(A))+(x===0?3.4*Math.sin(A):0),E*Math.sin(A),w+.29*Math.sin(A*2.5))},f)}function h(x,m,f,w,b,_,E,R,T){c(x,m,A=>{let v=A*T+_;return Lt(f+E*Math.sin(v),w+R*Math.cos(v),b+.38*Math.sin(1.7*v))},f)}l(0,8.8,7.56,5.99,.014,-.049,10.1,6.2),l(2,5.7,15.1,5.32,-.78,.097,8.7,9),h(1,3.25,7.2,-6.42,3.34,-.15,8,1.8,-.144),h(2,3.83,10.85,6.84,4.16,-.86,6,2.15,.14);for(let x=24;x<144;x+=24){let m=x===48;l(m?2:1,m?7.4:4.5,x+7.8,m?5.87:5.4,.07,-.083,9.4,6.4),l(x===96?2:1,4.8,x+11.4,6.15,1.87,.098,9,5.6),h(1,3.32,x+6,-6.56,3.32,e(-2,2),9,2,-.145),h(2,4.31,x+7,7.2,4.02,e(1,5),7,1.55,.103)}function u(x,m,f,w,b,_,E,R=e(-2,2),T=e(.15,.25)){let A=new Fn(t[x],n[x],m);i.add(A),A.frustumCulled=!0,A.userData={species:x,base:f};let v=Array.from({length:m},()=>({offset:e(-_,_),level:e(-1,1)*_*.58,scale:E*e(.74,1.21),alpha:e(0,6),distance:e(-.72,.72)}));o.push({batch:A,members:v,s:f,x:w,h:b,phase:R,rate:T,kind:x})}for(let x=0;x<xt;x+=12){let m=x/12%2?1:-1;u(3,7,x+6.27,m*5.16,2.08,1.34,.535,0,-.22),u(4,4,x+6.42,-m*4.7,2.26,1.28,.651,.18,.18),u(6,5,x+7.89,-m*5.09,1.69,1.5,.58),u(5,17,x+7.82,m*5.27,2.35,2.27,.299),u(5,11,x+5.8,-m*5.13,2.55,1.13,.29,0,-.24),u(7,32,x+10,m*9.35,5.7,2.29,.381,0,.16)}let d=[-1,1].map((x,m)=>{let f=m?6:3,w=new Fn(t[f],n[f],12);return w.userData={species:f,base:141},i.add(w),s.push(w),{sign:x,mesh:w}}),p=s.concat(o.filter(x=>x.kind<7).map(x=>x.batch));function g(x,m){for(let{mesh:f,sign:w}of d)if(f.visible=Math.abs(en(141-m+xt/2)-xt/2)<19,!!f.visible){for(let b=0;b<f.count;b++){let _=x*.32+b*1.73+w,E=T=>hl(5.3+2.6*Math.sin(T)+.48*Math.sin(b*43),w*(3.1+.59*Math.cos(T)+.32*Math.sin(b)),3.08+1.06*Math.sin(T)+.45*Math.cos(b*3)+.22*Math.sin(3*T));a.position.copy(E(_));let R=E(_+.01).sub(a.position).normalize();a.rotation.set(0,Math.atan2(R.z,-R.x),-Math.asin(R.y),"YZX"),a.scale.setScalar(.38+.08*Math.sin(b*43)),a.updateMatrix(),f.setMatrixAt(b,a.matrix)}f.instanceMatrix.needsUpdate=!0,f.boundingSphere=null}for(let{mesh:f,path:w,base:b}of r){if(f.visible=Math.abs(en(b-m+xt/2)-xt/2)<32,!f.visible)continue;let _=w(x),E=w(x+.02).sub(_).normalize(),R=Ye((5.4-Math.abs(pi(_)))/2.1)*Ye((fi(_)-.5)/2.5)*Ye((14-fi(_))/2);_.y+=R*Math.max(0,4.6-_.y),f.position.copy(_),f.rotation.set(.08*Math.sin(x*.81+b),Math.atan2(E.z,-E.x),-Math.asin(E.y),"YZX")}for(let{batch:f,members:w,s:b,x:_,h:E,phase:R,rate:T}of o){if(f.visible=Math.abs(en(b-m+xt/2)-xt/2)<19,!f.visible)continue;let A=R+x*T;for(let v=0;v<w.length;v++){let{offset:M,level:C,scale:F,alpha:N,distance:z}=w[v],G=A+M*.19,H=b+Math.sin(G)*3.46+M+.14*Math.cos(x+N),K=_+Math.sign(_)*(.79*(1-Math.cos(G))+z+.16*Math.sin(x+N));a.position.copy(Lt(H,K,Math.max(1.14,E+C+.155*Math.sin(1.1*x+N)+.28*Math.cos(A*3))));let V=fi(a.position);if(V>2&&V<13.4){let te=Ye((4.5-Math.abs(pi(a.position)))/2.15)*Ye((V-2)/2)*Ye((13.4-V)/1.5);a.position.y+=te*Math.max(0,3.94-a.position.y)}let Q=Math.atan2(-3.46*Math.cos(G),-Math.sign(_)*.79*Math.sin(G));a.rotation.set(.06*Math.cos(N+x*3),-an(H)+Q+(T<0?Math.PI:0)+.22*Math.sin(x+N),.18*Math.sin(N+x*1.28),"YZX"),a.scale.setScalar(F),a.updateMatrix(),f.setMatrixAt(v,a.matrix)}f.instanceMatrix.needsUpdate=!0,f.boundingSphere=null}}return{update:g,all:p,materials:n,geometries:t}}function Wd(i,e){let t,n,s=!1;function r(){t=new AudioContext,n=t.createGain(),n.gain.value=0,n.connect(t.destination);let a=t.createBuffer(2,t.sampleRate*7,t.sampleRate);for(let c=0;c<2;c++){let l=a.getChannelData(c);for(let h=0;h<l.length;h++)l[h]=Math.random()*2-1}for(let[c,l,h,u]of[[175,.68,.1,46],[560,.086,.064,215],[1180,.035,.124,160]]){let d=t.createBufferSource(),p=t.createBiquadFilter(),g=t.createGain();d.buffer=a,d.loop=!0,p.type="lowpass",p.frequency.value=c,p.Q.value=.5;let x=t.createOscillator(),m=t.createGain();x.frequency.value=h,m.gain.value=u,x.connect(m).connect(p.frequency),x.start(),g.gain.value=l,d.connect(p).connect(g).connect(n),d.start(0,Math.random()*6)}}async function o(){t||r(),s=!s,await t.resume(),n.gain.setTargetAtTime(s?.78:0,t.currentTime,.14),i.setAttribute("aria-pressed",s),i.querySelector("use").setAttribute("href",s?"#sound":"#mute"),e()}return i.onclick=o,document.addEventListener("visibilitychange",()=>{t&&(document.hidden?t.suspend():s&&t.resume())}),o}var Ke=i=>document.querySelector(i);function Xd(i,e,t,n){let s=Ke("#panel"),r=Ke("#panelTitle"),o=Ke("#content"),a=Ke(".back"),c=Ke("#shortcut"),l=Ke("#sit"),h=Ke("#label"),u=Ke("#veil"),d=new Set,p=new Map,g=null,x=0,m,f=null,w=0,b=0,_=-1,E=null,R,T=0,A={forward:0,right:0,angle:0,up:0,boost:!1,paused:!1,open:!1};function v(B,J,me=J){B.setAttribute("aria-label",J),B.title=me}let M=Ke("#audio");function C(){v(M,M.getAttribute("aria-pressed")==="true"?Me.mute:Me.sound)}let F=Wd(M,C);function N(){if(_<0)return;let B=_===3;c.querySelector("span").textContent=B?Me.tunnel:Me.lounge,v(c,B?Me.leave:Me.enter),v(Ke("#prev"),Me.previous,Me.zones[(_+3)%4]),v(Ke("#next"),Me.next,Me.zones[(_+1)%4]),Ke("#number").textContent=Me.zone+" 0"+(_+1),Ke("#place").textContent=Me.zones[_]}function z(B,J=!1){let me=B===null?3:Math.floor(en(B+24)/48);if(me===_&&A.passage===J)return;A.passage=J,_=me;let Ge=_===3;Ge||(x=_),document.body.classList.toggle("in-lounge",Ge),c.querySelector("use").setAttribute("href",Ge?"#arch":"#sofa"),l.hidden=!Ge||J,Ze(!1),N()}let G=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","KeyQ","KeyE"];function H(){let B=(J,me)=>Number(d.has(J)||d.has(me)||p.has(J)||p.has(me));A.forward=B("KeyW","ArrowUp")-B("KeyS","ArrowDown")+b,A.right=B("KeyD","ArrowRight")-B("KeyA","ArrowLeft")+w,A.boost=B("ShiftLeft","ShiftRight"),A.turn=B("KeyE")-B("KeyQ");for(let[J,me]of[...document.querySelectorAll(".hints kbd")].entries())me.classList.toggle("on",!!B("Key"+me.textContent,["ArrowUp","ArrowLeft","ArrowDown","ArrowRight"][J]))}function K(){g=null,w=b=0,H()}function V(){p.clear(),d.clear(),f=null,E=null,h.hidden=!0,K()}function Q(){A.angle=0,A.up=0,e(null),V()}function te(B){clearTimeout(R),V(),u.classList.add("cover"),R=setTimeout(()=>{s.open&&s.close(),A.angle=0,A.up=0,e(B),_=-1,z(B===3?null:B*48),requestAnimationFrame(()=>requestAnimationFrame(()=>u.classList.remove("cover")))},190)}Ke("#prev").onclick=()=>te((_+3)%4),Ke("#next").onclick=()=>te((_+1)%4),Ke("#center").onclick=Q,c.onclick=()=>te(_===3?A.passage?0:x:3);function xe(){clearTimeout(m),document.body.classList.remove("quiet"),A.seated&&(m=setTimeout(()=>{A.seated&&!s.open&&!f&&(document.body.classList.add("quiet"),h.hidden=!0,E=null)},4500))}function De(){let B=A.seated?Me.stand:Me.sit;l.querySelector("span").textContent=B,v(l,B,B+" (F)")}function Ze(B){A.seated=B,De(),l.querySelector("use").setAttribute("href",B?"#arise":"#sofa"),document.body.classList.toggle("seated",B),xe()}function Be(){_!==3||A.passage||s.open||(V(),A.up=A.angle=0,Ze(n()),i.focus({preventScroll:!0}))}l.onclick=Be;for(let B of["pointerdown","pointermove","pointerup","keydown","focusin"])document.addEventListener(B,()=>{A.seated&&xe()},{passive:!0});let q=Ke("#full");document.fullscreenEnabled||(q.hidden=!0),q.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{q.hidden=!0}};function ce(){q.querySelector("use").setAttribute("href",document.fullscreenElement?"#min":"#max"),v(q,document.fullscreenElement?Me.exit:Me.full)}document.addEventListener("fullscreenchange",ce);function ae(){i.setAttribute("aria-label",Me.canvas),Ke("nav").setAttribute("aria-label",Me.controls),v(Ke("#language"),Me.language,Me.language+" \xB7 "+Me.name),v(Ke("#help"),Me.help,Me.help+" (H)"),v(Ke("#center"),Me.face,Me.face+" (R)"),v(Ke("#guide"),Me.guide,Me.guide+" (G)"),v(a,Me.all),v(Ke(".close"),Me.close),Ke("#guide span").textContent=Me.guide,Ke("#move").textContent=Me.move,Ke("#drag").textContent=Me.drag,C(),ce(),De(),N()}ae();let Re=B=>window.pelagiaFiles?.[B+".webp"]||B+".webp",Ie=B=>'<svg><use href="#'+B+'"/></svg>';function Fe(B,J,me=!1){V(),r.textContent=B,o.innerHTML=J,a.hidden=!me,s.open||s.showModal(),A.open=!0,s.scrollTop=0,Ke(".close").focus({preventScroll:!0})}s.addEventListener("close",()=>{A.open=!1,V(),i.focus({preventScroll:!0})}),s.addEventListener("click",B=>{if(B.target!==s)return;let J=s.getBoundingClientRect();(B.clientX<J.left||B.clientX>J.right||B.clientY<J.top||B.clientY>J.bottom)&&s.close()}),Ke(".close").onclick=()=>s.close(),Ke("#language").onclick=()=>{let B=document.documentElement.lang;Fe(Me.language,'<div class="languages">'+Array.from(Li,([J,me])=>`<button type="button" class="choice" lang="${J}" aria-pressed="${J===B}">${me.name}${J===B?Ie("check"):""}</button>`).join("")+"</div>"),o.querySelectorAll(".choice").forEach(J=>{J.onclick=()=>{$r(J.lang),ae(),s.close()}}),o.querySelector('[aria-pressed="true"]').focus()};function mt(B){let{name:J,range:me,diet:Ge,fact:ut}=Me.fish[B];Fe(Me.guide,`<div class="detail">
      <img src="${Re(B)}" alt="">
      <h3>${J}</h3><em lang="la">${dd[B]}</em>
      <p>${ut}</p>
      <dl>
        <div><dt>${Me.range}</dt><dd>${me}</dd></div>
        <div><dt>${Me.diet}</dt><dd>${Ge}</dd></div>
      </dl>
    </div><button class="primary">${Me.back}</button>`,!0),Ke(".primary").onclick=()=>s.close()}function Xe(){Fe(Me.guide,Me.fish.map(({name:B},J)=>`<button class="row"><img src="${Re(J)}" alt=""><span>${B}</span>${Ie("right")}</button>`).join("")),o.querySelectorAll(".row").forEach((B,J)=>B.onclick=()=>mt(J))}function P(){let B=Me.instructions;Fe(Me.help,`<div class="how">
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
    </div><button class="primary">${Me.entrance}</button>`+(window.pelagiaFiles?"":`<a href="Pelagia.html" download="Pelagia.html">${Me.download}</a>`)),Ke(".primary").onclick=()=>te(0)}Ke("#guide").onclick=Xe,a.onclick=Xe,Ke("#help").onclick=P,addEventListener("keydown",B=>{if(!(B.altKey||B.metaKey||B.ctrlKey)){if(s.open){!B.repeat&&(B.code==="KeyG"||B.code==="KeyH")&&s.close();return}G.includes(B.code)?(B.preventDefault(),d.has(B.code)||(d.add(B.code),B.code.startsWith("Shift")||p.set(B.code,.12),H())):B.repeat||(B.code==="KeyF"&&Be(),B.code==="KeyG"&&Xe(),B.code==="KeyH"&&P(),B.code==="KeyM"&&F(),B.code==="KeyR"&&Q(),B.code==="Space"&&!B.target.closest("button")&&(B.preventDefault(),A.paused=!A.paused))}}),addEventListener("keyup",B=>{d.delete(B.code)&&H()}),addEventListener("blur",V),document.addEventListener("visibilitychange",V);function st(B){let J=B.clientX-g.x,me=B.clientY-g.y,Ge=Math.hypot(J,me),ut=Ye(Math.min(innerWidth,innerHeight)*.12,38,66),I=Ye((Ge-5)/(ut-5))/Math.max(Ge,1);w=J*I,b=-me*I,g.moved||(g.moved=Ge>6),H()}function Ae(B){let J=t(B.clientX,B.clientY);J==="sofa"?Be():J>=0&&mt(J)}i.onpointerdown=B=>{if(B.button!==0)return;if(B.pointerType==="touch"&&!A.seated&&B.clientX<Math.min(innerWidth*.49,295)&&B.clientY>innerHeight*.54&&!g){g={id:B.pointerId,x:B.clientX,y:B.clientY,moved:!1},i.setPointerCapture(B.pointerId);return}f||(i.focus({preventScroll:!0}),i.setPointerCapture(B.pointerId),f={x:B.clientX,y:B.clientY,id:B.pointerId,length:0},h.hidden=!0,E=null)},i.onpointermove=B=>{if(g?.id===B.pointerId)return st(B);if(!f){B.pointerType==="mouse"&&!s.open&&(E=[B.clientX,B.clientY]);return}if(f.id!==B.pointerId)return;let J=B.clientX-f.x,me=B.clientY-f.y;f.length+=Math.abs(J)+Math.abs(me),f.x=B.clientX,f.y=B.clientY;let Ge=2.36/Math.max(440,Math.min(innerHeight,innerWidth));A.angle-=J*Ge,A.up+=me*Ge*(A.seated?.7:1)},i.onpointerup=B=>{if(g?.id===B.pointerId){let J=!g.moved;K(),J&&Ae(B);return}!f||f.id!==B.pointerId||(f.length<7&&Ae(B),f=null)},i.onpointercancel=i.onlostpointercapture=B=>{g?.id===B.pointerId&&K(),f?.id===B.pointerId&&(f=null)},i.onpointerleave=()=>{h.hidden=!0,E=null};function $e(B){if(!E||s.open||B<T)return;T=B+145;let[J,me]=E,Ge=t(J,me);h.hidden=Ge<0,i.style.cursor=Ge<0?"grab":"pointer",(Ge==="sofa"||Ge>=0)&&(h.textContent=Ge==="sofa"?Me.sit:Me.fish[Ge].name,h.style.left=Ye(J+13,8,innerWidth-h.offsetWidth-9)+"px",h.style.top=Ye(me+20,9,innerHeight-h.offsetHeight-10)+"px")}function Te(B){for(let[J,me]of p)me>B?p.set(J,me-B):(p.delete(J),H())}return{state:A,hover:$e,updateZone:z,processTaps:Te}}var qd=document.querySelector("canvas"),xs=new Ji,Et=new kt(68,1,.045,175),Jd=matchMedia("(prefers-reduced-motion: reduce)").matches,ms=new Br;ms.far=65;Et.rotation.order="YXZ";var gl,xl,lr,Fi,Kd,Ni,zt=!1,Jt=!1,St=null,Tt=Z(),An=Bc(1),nh,Oi=0,sa=new kt,aa=()=>zt&&nr(Tt)>=.32,_l=er+Math.PI,jd=i=>hl(nr(i),On-i.z,i.y);function x_(i){Tt.set(-tt.halfWidth-fi(i),ls.y,On-pi(i))}var Gt=0,or=0,yt=0,ln=.168,ra=0,eh=0,$n=0,Jn=0,gs=1;function __(){return innerWidth/innerHeight<.78?-1.95:0}function Yd(i){i!==null&&(Oi=0,zt=i===3,St=null,Jt=!1,zt?Tt.copy(ls):(Gt=en(i*48+__()),or=0),eh=0,ra=0,ht.gallery.value=zt?1:0),$n=Jn=yt=0,ih(),ln=zt?An.pitch:.168,aa()&&(yt=-Math.PI/2,ln=0)}function v_(){if(!zt||St||nr(Tt)>-.43)return Jt;$n=Jn=0,Jt=!Jt;let i=Math.atan2(Math.sin(yt),Math.cos(yt)),e=Math.abs(i)<=ol;return St={from:Tt.clone(),to:Jt?Z(0,Zr.y,Zr.z):Z(0,ls.y,tt.sofa-1.17),angle:i,keepView:e,pitch:ln,age:0,duration:Jd?0:Jt?.84+.36*Math.abs(Math.sin(yt*.5)):.59},Jt}function ih(){let i=Et.aspect;An=Bc(i);let e=Ye(71-(i-1.6)*12+Math.max(0,.95-i)*26,68,99);Et.fov=zt?qr.lerp(An.fov,e,Ye(nr(Tt)/tr)):e,Et.updateProjectionMatrix()}function vl(){Et.aspect=innerWidth/innerHeight,ih(),Jt&&!St&&(ln=Ye(ln,An.down,An.up)),lr.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(221e4/(innerWidth*innerHeight)))*gs),lr.setSize(innerWidth,innerHeight,!1)}function y_(i,e){ms.setFromCamera({x:i/innerWidth*2-1,y:1-e/innerHeight*2},Et);let t=zt&&!aa();if(t&&!Jt&&!St&&ms.intersectObject(Ni.room.sofa,!1).length)return"sofa";let n=ms.intersectObjects((t?Ni.fish:xl).all.filter(s=>s.visible),!1);return!n.length||t&&!id(ms.ray.origin,ms.ray.direction)||t&&ms.intersectObject(Ni.wreck,!1)[0]?.distance<n[0].distance?-1:n[0].object.userData.species}function Zd(i,e){let t=-tt.halfWidth-i;return t<-.43?sd(i,e):md(t,e-On,Oi)}function $d(i,e,t,n){if(St){let a=St.duration?Ye((St.age+=i)/St.duration):1,c=u=>u*u*(3-2*u),l=c(a);Tt.lerpVectors(St.from,St.to,l),Tt.y=qr.lerp(St.from.y,St.to.y,c(Ye(Jt?(a-.39)/.61:a/.64))),yt=St.keepView?St.angle:St.angle*(1-l);let h=St.keepView?Ye(St.pitch,An.down,An.up):An.pitch;ln=qr.lerp(St.pitch,h,l),a===1&&(St=null)}else if(!Jt){let a=Math.max(1,Math.ceil(i*Math.hypot(e,t)/.09));for(let c=0;c<a;c++){let l=Tt.x+t*i/a,h=Tt.z-e*i/a;Zd(l,Tt.z)&&(Tt.x=l),Zd(Tt.x,h)&&(Tt.z=h)}}Jt&&!St&&(ln=Ye(ln,An.down,An.up),yt=Ye(yt,-ol,ol)),(Jt||St)&&($n=Jn=0,n=0);let s=nr(Tt);Oi=gd(s,Tt.z-On,Oi,i);let r=s>-.43;Fi.updateZone(null,r),(r||Et.fov!==An.fov)&&ih();let o=Ye(s/Hc);if(r&&(Tt.y=ls.y+jr(s)-.04*o),aa()){Et.position.copy(jd(Tt)),Et.rotation.set(ln,-(yt+_l),0);let a=s>Hc-.1?pd(Et.position):null;a&&a.x>=-2.31&&(Gt=a.s,or=a.x,yt+=_l-an(Gt),zt=!1,Fi.updateZone(Gt))}else Et.position.copy(Tt),Et.rotation.set(ln,-yt,0);Et.position.y+=n,Et.updateMatrixWorld()}function Qd(i){M_(i);let e=zt&&!aa(),t=zt||Math.abs(Gt-ui)<24||Gt<21;if(nh.update(Oi,t),zt&&(e||Oi>0)&&Ni.fish.update(ra),!e||Oi>0){let n=zt?ui:Gt;xl.update(ra,n),Kd(n),e||gl.cull(n,Et)}th(e)}function th(i){let e=zt?ui:Gt;ht.gallery.value=i?1:0,ht.deep.value=i?.08:(1+Math.cos((e-48)*Math.PI/72))**5/32,ht.kelp.value=i?0:(1+Math.cos((e-96)*Math.PI/72))**5/32}function ef(){let i=zt&&!aa(),e=()=>{th(i),lr.render(i?Ni.scene:xs,Et)};if(Oi<=0){e();return}sa.copy(Et),i?sa.position.copy(jd(Et.position)):sa.position.set(Tt.x,Et.position.y+$t,Tt.z),sa.rotation.set(ln,-(yt+(i?_l:0)),0,"YXZ"),nh.draw(lr,i,sa,t=>{th(!i),i&&gl.cull(ui,t),lr.render(i?xs:Ni.scene,t)},e)}function M_(i){let e=Fi.state;e.paused||(ra+=i),ht.time.value=ra;let t=(e.turn||0)+(Jt?e.right:0);yt+=e.angle+Ye(t,-1,1)*i*(Jt?.94:1.32);let n=e.up+(Jt?e.forward*i*.7:0);ln=Ye(ln+n,-1.31,zt?An.up:1.545),e.up=e.angle=0;let s=1-Math.exp(-19*i),r=(e.boost?4.55:2.58)/Math.max(1,Math.hypot(e.forward,e.right));$n+=(e.forward*r-$n)*s,Jn+=(e.right*r-Jn)*s;let o=$n*Math.cos(yt)-Jn*Math.sin(yt),a=Jn*Math.cos(yt)+$n*Math.sin(yt),c=Math.hypot($n,Jn);eh+=i*c*4.1;let l=1.6+(Jd?0:.018*Ye(c*.5)*Math.sin(eh));if(Fi.processTaps(i),zt){$d(i,o,a,l-1.6);return}let h=Math.max(1,Math.ceil(c*i/.09));for(let u=0;u<h;u++){Gt=en(Gt+i*o/h/(1-or*ll(Gt)));let d=or+i*a/h;if(d<-2.31&&Math.abs(Gt-ui)<1.5){let p=Lt(Gt,d,l);if(Math.abs(pi(p))<=Gc){x_(p),yt+=an(Gt)-_l,zt=!0,$d((h-u-1)*i/h,$n*Math.cos(yt)-Jn*Math.sin(yt),Jn*Math.cos(yt)+$n*Math.sin(yt),l-1.6);return}}or=Ye(d,-2.31,2.31)}Fi.updateZone(Gt),Et.position.copy(Lt(Gt,or,l)),Et.rotation.set(ln,-(an(Gt)+yt),0)}var ml=0,jc=0,Qc=0;document.addEventListener("visibilitychange",()=>{ml=0});function tf(i){let e=ml?(i-ml)/1e3:0;if(ml=i,!document.hidden&&!Fi.state.open&&(Qd(Math.min(.17,e)),ef(),Fi.hover(i),e>0&&Qc++>5&&(jc+=e,Qc>25))){let t=jc/20;t>.043&&gs>.65&&(gs=Math.max(.65,gs-(t>.095?.35:.12)),vl()),t<.019&&gs<1&&(gs=Math.min(1,gs+.06),vl()),jc=Qc=0}requestAnimationFrame(tf)}async function b_(){$r(),lr=new rl({canvas:qd,antialias:!0,alpha:!1,powerPreference:"high-performance"}),vl(),addEventListener("resize",vl),await rd(),cl(xs),Kd=Vd(xs),gl=Ld(xs),xl=Gd(xs),Ni=Bd(xl,gl),nh=bd(xs,Ni.scene),Fi=Xd(qd,Yd,y_,v_),Yd(0),Qd(0),ef(),document.body.classList.add("ready"),requestAnimationFrame(tf)}b_().catch(i=>{console.error(i),document.querySelector(".load").style.display="none",document.querySelector("main").inert=!0;let e=document.createElement("select");for(let[n,s]of Li){let r=new Option(s.name,n);r.lang=n,e.add(r)}e.value=document.documentElement.lang;function t(){document.querySelector("#loading small").textContent=Me.error,e.setAttribute("aria-label",Me.language)}e.onchange=()=>{$r(e.value),t()},t(),document.querySelector("#loading").append(e)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
