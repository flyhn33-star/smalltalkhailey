/* 매일 짧게 하는 연습 3개의 공통 코드: my-mistakes.html · role-play.html · my-words.html
   진행 기록은 이 기기에만 저장되고, 마지막에 "Hailey에게 보내기"를 누르면 제출돼요. 유료 API는 쓰지 않아요. */
(function(){
var app=document.getElementById('app'),SR=window.SpeechRecognition||window.webkitSpeechRecognition,rec=null,stopT=null;
function $(i){return document.getElementById(i)}
function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function get(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return {}}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function day(n){var d=new Date();d.setDate(d.getDate()+(n||0));return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function say(t,r){if(window.FMV)FMV.say(t,null,r)}
function html(h){hush();app.innerHTML=h;scrollTo(0,0)}
function on(id,f){var e=$(id);if(e)e.onclick=f}
function burst(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;var c=['#1d7580','#f0a92e','#7cc9cf','#1f7f55','#ef7d5b'];for(var i=0;i<44;i++){var d=document.createElement('i');d.className='cf';d.style.cssText='left:'+Math.random()*100+'vw;background:'+c[i%5]+';animation-delay:'+Math.random()*.4+'s';document.body.appendChild(d);setTimeout(d.remove.bind(d),2400)}}
function shake(e){e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');e.focus()}
function prog(n,i){var h='<div class="prog" role="img" aria-label="'+n+'개 중 '+(i+1)+'번째">';for(var k=0;k<n;k++)h+='<i class="'+(k<i?'d':k===i?'n':'')+'"></i>';return h+'</div>'}
var CX={"i've":'i have',"i'm":'i am',"i'll":'i will',"it's":'it is',"can't":'can not','cannot':'can not',"don't":'do not',"won't":'will not',"that's":'that is',"i'd":'i would',"didn't":'did not',"wasn't":'was not',"couldn't":'could not',"haven't":'have not',"what's":'what is',"here's":'here is',"doesn't":'does not'};
var NUM={'three':'3','two':'2','one':'1','3d':'3d'};
function norm(t){return String(t).toLowerCase().replace(/[’‘]/g,"'").replace(/\b(3|three)[ -]?d\b/g,'3d').replace(/[^a-z0-9' ]+/g,' ').split(/\s+/).filter(Boolean).map(function(w){return CX[w]||NUM[w]||w}).join(' ')}
function diff(t,h){var a=norm(t).split(' '),b=norm(h).split(' ').filter(Boolean),n=a.length,m=b.length,L=[],i,j;for(i=0;i<=n;i++)L.push(new Array(m+1).fill(0));for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)L[i][j]=a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);var hit={},x=0,y=0;while(x<n&&y<m){if(a[x]===b[y]){hit[x]=1;x++;y++}else if(L[x+1][y]>=L[x][y+1])x++;else y++}return {w:a,hit:hit,p:Math.round(L[0][0]/n*100)}}
function cmp(t,h){var d=diff(t,h);return '<div class="cmp en" aria-label="초록은 들린 단어, 빨강은 빠진 단어">'+d.w.map(function(w,i){return '<span class="'+(d.hit[i]?'y':'n')+'" style="animation-delay:'+i*.05+'s">'+esc(w)+'</span>'}).join('')+'</div>'}
function hush(){clearTimeout(stopT);if(rec){var r=rec;rec=null;try{r.onend=null;r.abort()}catch(e){}}if(window.FMV)FMV.stop()}
/* 말하기 칸: 받아 적기가 되면 그 글을, 안 되면 직접 적은 글을 넘겨요 */
function micBox(){return '<div class="mic" id="mw" aria-hidden="true">'+'<i></i>'.repeat(9)+'</div><div class="kr" id="mm" role="status" style="text-align:center">'+(SR?'버튼을 누르고 영어로 말해요':'이 브라우저는 받아 적기가 안 돼요. 소리 내어 말한 뒤 아래에 적어 주세요')+'</div>'+(SR?'<button type="button" class="btn full" id="mb">🎙 말하기</button>':'')+'<div id="mt"'+(SR?' hidden':'')+'><textarea id="mx" aria-label="말한 문장" placeholder="말한 문장을 적어요" autocapitalize="sentences"></textarea><button type="button" class="btn full" id="mo">말했어요 ✓</button></div>'+(SR?'<button type="button" class="btn g full" id="mk">마이크 대신 적기</button>':'')}
function micBind(done){
 function typed(m){$('mt').hidden=false;if($('mk'))$('mk').hidden=true;if(m)$('mm').textContent=m}
 on('mo',function(){var v=$('mx').value.trim();if(v.split(/\s+/).filter(Boolean).length<2){shake($('mx'));return}done(v,false)});
 on('mk',function(){typed()});
 on('mb',function(){var b=$('mb');if(rec){try{rec.stop()}catch(e){}return}if(window.FMV)FMV.stop();var txt='',err='';try{rec=new SR()}catch(e){typed('마이크를 쓸 수 없어요. 말한 문장을 적어 주세요');return}var me=rec;me.lang='en-US';me.interimResults=true;me.continuous=true;
  me.onresult=function(e){txt='';for(var i=0;i<e.results.length;i++)txt+=e.results[i][0].transcript+' ';if($('mm'))$('mm').textContent='“'+txt.trim()+'”'};
  me.onerror=function(e){err=e.error};
  me.onend=function(){clearTimeout(stopT);if(rec!==me)return;rec=null;if(!$('mb'))return;$('mw').classList.remove('on');b.textContent='🎙 다시 말하기';if(txt.trim())done(txt.trim(),true);else if(/not-allowed|service|audio-capture|network/.test(err))typed('마이크를 쓸 수 없어요. 말한 문장을 적어 주세요');else $('mm').textContent='잘 안 들렸어요. 조금 더 크게 말해 볼까요?'};
  try{me.start();$('mw').classList.add('on');b.textContent='⏹ 다 말했어요';$('mm').textContent='듣고 있어요…';stopT=setTimeout(function(){try{me.stop()}catch(e){}},20000)}catch(e){rec=null;typed('마이크를 쓸 수 없어요. 말한 문장을 적어 주세요')}})}
function endCard(big,sub,lines,again){return '<div class="card" style="text-align:center"><div class="big">'+big+'</div><h2>'+sub+'</h2></div><div class="card"><button type="button" class="btn full" style="margin-top:0" id="send">Hailey에게 보내기</button><div class="msg" id="sm" role="status"></div><div class="msg" id="so" style="display:none"></div></div><div class="card">'+lines+'</div><div class="row"><button type="button" class="btn g" id="ag">'+again+'</button><a class="btn g" style="flex:1 1 130px;text-align:center;text-decoration:none" href="../index.html">대시보드로</a></div>'}
function send(f){if(window.FM)FM.bind($('send'),$('sm'),$('so'),f);else on('send',function(){$('sm').textContent='제출 기능을 불러오지 못했어요. 새로고침한 뒤 다시 눌러 주세요.'})}
window.DL={$:$,esc:esc,get:get,put:put,day:day,say:say,html:html,on:on,burst:burst,shake:shake,prog:prog,norm:norm,diff:diff,cmp:cmp,micBox:micBox,micBind:micBind,endCard:endCard,send:send};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-say]');if(b)say(b.dataset.say,+b.dataset.r||undefined)});
window.addEventListener('pagehide',hush);
})();
