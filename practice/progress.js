/* How far Brian got on a practice page before submitting. Practice pages load it through submit.js, index.html loads it too.
   Saved in hwSubmissions/fm2_prg_brian (json): only counts, position, time and device; answers stay on the device until he submits. */
(function(){
var DOC='fm2_prg_brian',SIG='fm2_prgsig';
var KEYS={'december-final':'brian-decfinal-v1','year-end':'brian-yearend-v1','december-final-talk':'brian-decfinaltalk-v2','december-review':'brian-decreview-v1','ai-can-but':'brian-aican-v1','robot-team':'brian-robotteam-v1','story-movie':'brian-storymovie-v1','havent-yet':'brian-haventyet-v1','it-depends-on':'brian-depends-v1','try-ing':'brian-trying-v1','worth-it':'brian-worth-v1'};
function lget(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function lset(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function z(x){return ('0'+x).slice(-2)}
function now(){var n=new Date();return n.getFullYear()+'-'+z(n.getMonth()+1)+'-'+z(n.getDate())+' '+z(n.getHours())+':'+z(n.getMinutes())}
function dev(){var u=navigator.userAgent||'',tc=navigator.maxTouchPoints||0;return /iPad/.test(u)||(/Macintosh/.test(u)&&tc>1)?'iPad':/iPhone|iPod/.test(u)?'iPhone':/Android/.test(u)?(/SamsungBrowser|SM-/.test(u)?'갤럭시':'안드로이드'):/Windows/.test(u)?'Windows':/Macintosh/.test(u)?'Mac':'PC'}
/* a teacher's own device never counts as Brian's */
function skip(){try{return localStorage.getItem('fm2_last')==='hailey'||localStorage.getItem('fm2_tdev')==='1'||Date.now()-(+localStorage.getItem('fm2_hdev')||0)<14*864e5}catch(e){return false}}
function cnt(o){return Object.keys(o||{}).filter(function(k){var v=o[k];return Array.isArray(v)?v.length:typeof v==='string'?v.trim():v!==null&&v!==undefined&&v!==false}).length}
/* n answered, of total, p = where he stopped, e = finished but not sent */
function calc(name){var S=lget(KEYS[name]||'',null);if(!S)return {n:0};
 if(name==='december-final'){var P=[['단어',10],['과거동사',10],['구문',10],['어순',5],['문장 고치기',5],['영작',4]],i=S.i||0,t=0,lab='';for(var k=0;k<P.length;k++){if(i<t+P[k][1]){lab='PART '+(k+1)+' '+P[k][0]+' '+(i-t+1)+'/'+P[k][1];break}t+=P[k][1]}return {n:cnt(S.a),of:44,p:S.on?(lab||'마지막 확인 화면'):'',e:S.done?1:0}}
 if(name==='year-end'){var a=cnt(S.a);return {n:a,of:3,p:a?'이야기 '+a+'개 씀':'',e:a>=3&&S.seen?1:0}}
 if(name==='december-final-talk')return {n:cnt(S.qa)+cnt(S.sp),of:16,p:'빈칸 '+cnt(S.qa)+'/10 · 말하기 '+cnt(S.sp)+'/6'};
 return {n:cnt(S.qa)+cnt(S.ba)+cnt(S.sa)+cnt(S.fa)+cnt(S.w)}}
async function write(db,fs,L){var ref=fs.doc(db,'hwSubmissions',DOC),s=await fs.getDoc(ref),o={};try{o=JSON.parse(s.data().json)||{}}catch(e){}
 L.forEach(function(x){var c=o[x.k]||{o:0,f:x.t},r=Object.assign(c,x.v);if(x.open)r.o=(c.o||0)+1;r.f=r.f||x.t;r.z=x.t;r.d=dev();o[x.k]=r});
 await fs.setDoc(ref,{json:JSON.stringify(o),student:'brian',updatedAt:Date.now()})}
/* dashboard: send what was already half done on this device before this feature existed */
async function scan(db,fs){if(skip())return;var g=lget(SIG,{}),L=[];Object.keys(KEYS).forEach(function(n){var v=calc(n),k='practice/'+n+'.html',s=JSON.stringify(v);if(!v.n||g[k]===s||g[k])return;g[k]=s;L.push({k:k,v:v,t:now()})});if(L.length){await write(db,fs,L);lset(SIG,g)}}
var api=window.FMPRG={calc:calc,scan:scan,DOC:DOC};
if(!/\/practice\/[^/]+\.html$/.test(location.pathname)||skip())return;
var name=location.pathname.split('/').pop().replace('.html',''),key='practice/'+name+'.html',lastS='',opened=false,busy=false,FB='https://www.gstatic.com/firebasejs/10.12.0/';
async function save(){if(busy)return;var sec=Math.round(+((lget('fm2_prtime',{})||{})[key])||0),v=calc(name);v.sec=sec;var s=JSON.stringify([v.n,v.p,v.e,Math.floor(sec/30)]);if(opened&&s===lastS)return;busy=true;
 try{var a=await import(FB+'firebase-app.js'),fs=await import(FB+'firebase-firestore.js'),app;try{app=a.getApp('fm2')}catch(e){app=a.initializeApp(window.FM.cfg,'fm2')}
  if(window.FM.auth)await window.FM.auth(app);await write(fs.getFirestore(app),fs,[{k:key,v:v,t:now(),open:!opened}]);opened=true;lastS=s;var g=lget(SIG,{});g[key]=JSON.stringify(calc(name));lset(SIG,g)}catch(e){}busy=false}
api.save=save;setTimeout(save,2500);setInterval(function(){if(!document.hidden)save()},20000);document.addEventListener('visibilitychange',function(){if(document.hidden)save()});
var f=document.createElement('div');f.textContent=document.querySelector('link[href^="daily.css"]')?'마지막에 보내기를 누르면 Hailey가 볼 수 있어요':'푼 만큼 저장돼요 · Hailey도 어디까지 했는지 볼 수 있어요';f.setAttribute('style','text-align:center;font-size:13px;opacity:.75;padding:14px 16px 26px;position:relative;z-index:1');document.body.appendChild(f);
})();
