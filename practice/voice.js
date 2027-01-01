/* 소리 재생: 녹음해 둔 음성 파일(audio/)을 먼저 쓰고, 없으면 기기 음성으로 읽어요. 소리가 안 나면 화면에 이유를 알려 줘요. */
(function(){
var BASE=(document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,'')+'audio/';
var au=null,cur=0,keep=null,tm=null;
function key(t){var h=5381;t=String(t).trim();for(var i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))>>>0;return h.toString(36)}
function touched(){var a=navigator.userActivation;return a?a.hasBeenActive:true}
function hint(m){var o=document.getElementById('fmvh');if(!o){o=document.createElement('div');o.id='fmvh';o.setAttribute('role','status');o.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:10050;width:max-content;max-width:calc(100vw - 32px);background:#17393f;color:#fff;font-size:15px;line-height:1.55;padding:12px 16px;border-radius:16px;box-shadow:0 8px 24px rgba(0,0,0,.3);word-break:keep-all';o.onclick=function(){o.remove()};document.body.appendChild(o)}o.textContent=m;clearTimeout(o._t);o._t=setTimeout(function(){o.remove()},7000)}
var NOVOICE='🔇 이 화면에서는 소리를 낼 수 없어요. 카카오톡에서 열었다면 메뉴에서 "다른 브라우저로 열기"를 눌러 주세요.';
var QUIET='🔇 소리가 안 나면 폰의 무음 모드와 미디어 볼륨을 확인해 주세요. 카카오톡에서 열었다면 "다른 브라우저로 열기"를 눌러 주세요.';
function stop(){cur++;clearTimeout(tm);try{if(au)au.pause()}catch(e){}try{var s=window.speechSynthesis;if(s&&(s.speaking||s.pending))s.cancel()}catch(e){}}
function pick(){try{var L=speechSynthesis.getVoices().filter(function(v){return /^en[-_](US|GB)/i.test(v.lang)}),P=[/ava/i,/samantha/i,/allison/i,/zoe/i,/aria|jenny/i,/zira/i,/google us/i,/en[-_]US/i];for(var i=0;i<P.length;i++){var f=L.filter(function(v){return P[i].test(v.name+' '+v.lang)})[0];if(f)return f}return L[0]||null}catch(e){return null}}
/* 기기 음성: 1.8초 안에 시작하지 않으면 기본 목소리로 한 번 더 해 보고, 그래도 안 되면 알려 줘요 */
function tts(t,rate,id,end){
 var s=window.speechSynthesis;
 if(!s||!window.SpeechSynthesisUtterance){hint(NOVOICE);end();return}
 function go(plain){if(id!==cur)return;var u=new SpeechSynthesisUtterance(t),on=false,v=plain?null:pick();keep=u;u.lang='en-US';u.rate=rate;if(v){u.voice=v;u.lang=v.lang.replace('_','-')}
  function bad(){if(id!==cur||on)return;on=true;clearTimeout(tm);if(!plain){try{s.cancel()}catch(e){}setTimeout(function(){go(true)},120)}else{hint(QUIET);end()}}
  u.onstart=function(){on=true;clearTimeout(tm);if(id===cur)tm=setTimeout(function(){if(id===cur)end()},Math.max(5000,t.length*130/rate))};
  u.onend=function(){if(id===cur){clearTimeout(tm);on=true;end()}};
  u.onerror=function(){if(on){if(id===cur)end()}else bad()};
  try{s.resume();s.speak(u)}catch(e){bad();return}
  clearTimeout(tm);tm=setTimeout(bad,1800)}
 go(false)}
function say(t,cb,rate){
 t=String(t);rate=rate||.9;stop();var id=cur,done=false;
 function end(){if(done)return;done=true;clearTimeout(tm);if(id===cur&&cb)cb()}
 if(!touched()){tm=setTimeout(end,Math.max(1500,t.length*70));return} /* 화면을 한 번도 안 눌렀으면 브라우저가 소리를 막아요 */
 var f=(window.FMV_AUDIO||{})[key(t)];
 if(!f){tts(t,rate,id,end);return}
 if(!au){au=new Audio();au.preload='auto'}
 var fell=false;function fall(){if(fell||id!==cur)return;fell=true;tts(t,rate,id,end)}
 au.onended=function(){if(id===cur)end()};au.onerror=fall;au.src=BASE+key(t)+'.mp3';au.defaultPlaybackRate=au.playbackRate=rate<=.75?.75:1;
 var p=au.play();if(p&&p.catch)p.catch(function(){fall()});
 tm=setTimeout(function(){if(id===cur&&!fell&&au.readyState<2)fall()},4000)}
try{if(window.speechSynthesis)speechSynthesis.getVoices()}catch(e){}
window.FMV={say:say,stop:stop,key:key};
})();
