/* The Fluent Me: turns a student's four-sentence film into a real video file (canvas + MediaRecorder). Nothing is uploaded: the video stays on this device. */
(function(){
var N=720,U=N/100,SH=68.75,g=null;
function cl(x){return x<0?0:x>1?1:x}
function k(t,a,d){return cl((t-a)/d)}
function out(x){return 1-Math.pow(1-x,3)}
function inn(x){return x*x*x}
function io(x){return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2}
function back(x){var c=1.7;return x<=0?0:1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
function mix(a,b,p){return a+(b-a)*p}
function at(x,y,rot,sc,al,fn){if(al<=0||sc<=0)return;g.save();g.globalAlpha*=cl(al);g.translate(x,y);g.rotate((rot||0)*Math.PI/180);g.scale(sc,sc);fn();g.restore()}
function rr(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fill()}
function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,6.2832);g.fill()}
function emo(e,s){g.font=s+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#000';g.fillText(e,0,s*.06)}
function tile(e,s){rr(-s/2,-s/2+.8,s,s,s*.18,'rgba(0,0,0,.16)');rr(-s/2,-s/2,s,s,s*.18,'#fff');emo(e,s*.62)}
function ring(x,y,p){if(p<=0||p>=1)return;g.save();g.globalAlpha=1-p;g.strokeStyle='#fff';g.lineWidth=2*(1+p*3);g.beginPath();g.arc(x,y,10+50*out(p),0,6.2832);g.stroke();g.restore()}
var CO=['#ffb739','#3fd0bd','#ff7d66','#fffaf0','#8fb8ff'],CF=[];for(var i=0;i<90;i++){var q=i*2.399,v=8+(i*53%71);CF.push([Math.cos(q)*v,Math.sin(q)*v-34,i*47%360,CO[i%5],1.2+(i%4)*.35])}
function confetti(x,y,t){if(t<=0||t>2.6)return;CF.forEach(function(c){at(x+c[0]*t,y+c[1]*t+34*t*t,c[2]+t*300,1,2.6-t,function(){g.fillStyle=c[3];g.fillRect(-c[4]/2,-c[4]/3,c[4],c[4]*.6)})})}

/* words pop in one by one; *word* is highlighted */
function caption(l,t,big){var ws=[],key=false;l[0].split(/(\*)/).forEach(function(s){if(s==='*'){key=!key;return}s.trim().split(/\s+/).filter(Boolean).forEach(function(w){ws.push([w,key])})});ws[ws.length-1][0]+=l[1]||'';
 var fs=big||6.4,F='800 '+fs+'px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',rows=[[]],w=0;g.font=F;ws.forEach(function(x){var m=g.measureText(x[0]).width;if(w&&w+m>90){rows.push([]);w=0}rows[rows.length-1].push([x[0],x[1],m]);w+=m+fs*.3});
 var y=SH+(rows.length>1?8:11),n=0;rows.forEach(function(r){var tw=r.reduce(function(a,b){return a+b[2]+fs*.3},-fs*.3),x=50-tw/2;r.forEach(function(b){var p=k(t,.1+n*.13,.4),cx=x+b[2]/2;n++;at(cx,y+(1-out(p))*5,(1-out(p))*-6,.6+.4*back(p),p*2,function(){g.font=F;g.textAlign='center';g.textBaseline='middle';g.fillStyle=b[1]?'#ffc94d':'#f7f2e6';g.fillText(b[0],0,0)});x+=b[2]+fs*.3});y+=fs*1.3});
 at(50,y+1.4,0,1,k(t,.6,.5),function(){g.font='600 4.3px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#b9cbd2';g.fillText(l[2],0,0)})}

function bot(x,y,o){o=o||{};at(x,y,0,o.s||1,o.a===undefined?1:o.a,function(){g.translate(-13,-17);
 rr(8,27.5,3.4,6,1,'#2f6496');rr(14.6,27.5,3.4,6,1,'#2f6496');
 [[3.7,o.l||0],[22.3,o.r||0]].forEach(function(m){at(m[0],19,m[1],1,1,function(){rr(-1.7,-1.5,3.4,9.5,1.7,'#4f8fc9')})});
 rr(6,16.5,14,11,2.4,'#3b78b0');rr(8,20.1,10,3.6,1.2,'#12324a');if(o.p)rr(8,20.1,10*o.p,3.6,1.2,'#7ee0a8');
 at(13,10-(o.h||0),o.t||0,1,1,function(){rr(-.8,-10,1.6,4,0,'#2f6496');dot(0,-10.4,1.6,'#ff8a5c');rr(-9,-7,18,13,3.4,'#4f8fc9');rr(-7,-4.6,14,8,2,'#12324a');[-3,3].forEach(function(e){rr(e-1.4,-2.4,2.8,3.4,1.4,'#8ff0ff')})})})}
function room(){var G=g.createLinearGradient(0,0,0,SH);G.addColorStop(0,'#ffe9c2');G.addColorStop(1,'#f7cf94');g.fillStyle=G;g.fillRect(0,0,100,SH);g.fillStyle='#b9814a';g.fillRect(0,SH*.76,100,SH);g.fillStyle='#8d5d30';g.fillRect(0,SH*.76,100,1.4)}
var BY=SH*.87-17;
function fan(i){var a=(-78+i*17.3)*Math.PI/180;return [50+Math.sin(a)*41,SH*.46+11-Math.cos(a)*29,a*28]}
var ROBOT=[function(s,t){room();var y=BY+40*(1-back(k(t,0,.6))),b=t>.6&&t<2.4?Math.abs(Math.sin((t-.6)*12))*1.4:0,a=out(k(t,.5,.4))*150;bot(50,y-b,{l:a,r:-a});
  for(var i=0;i<10;i++){var p=k(t,.7+i*.13,.65),f=fan(i);if(p>0)at(mix(50,f[0],out(p)),mix(SH*.46+10,f[1],out(p)),f[2]*p,.1+.9*back(p),p*4,function(){tile(s.e,12)})}},
 function(s,t){room();var a=mix(150,20,out(k(t,0,.4))),w=k(t,.9,1);bot(50,BY,{l:a,r:-a,t:Math.sin(w*Math.PI*4)*12*(1-w)});
  for(var i=0;i<10;i++){var p=inn(k(t,i*.045,.8)),f=fan(i);at(f[0]+(i*9-41-(f[0]-50))*p,f[1]+62*p,f[2]+200*p*(i%2?1:-1),1,1-p,function(){tile(s.e,12)})}
  at(72,16,0,back(k(t,.75,.5)),1,function(){dot(0,0,10,'#fff');emo(s.w,11)});var n=k(t,1.5,.3);at(81,23,40*(1-n),mix(3.2,1,n),n,function(){emo('❌',9)})},
 function(s,t){room();var m=io(k(t,0,.6)),pg=k(t,1.9,.9);at(72,16,0,1-m,1-m,function(){dot(0,0,10,'#fff');emo(s.w,11)});bot(50+22*m,BY,{l:20,r:-20,p:pg,h:pg>0&&pg<1?Math.abs(Math.sin(t*14))*1.6:0});
  var h=out(k(t,.15,.7));at(22-40*(1-h),SH*.85-12,0,1,h,function(){emo('🧑‍🎨',23)});var c=k(t,.85,1.1);if(c>0&&c<1)at(mix(28,72,io(c)),SH*.6-Math.sin(c*Math.PI)*28,c*-400,1-.5*inn(c),1,function(){tile(s.e,12)})},
 function(s,t){room();var m=inn(k(t,0,.6));bot(72+22*m,BY,{l:20,r:-20,p:1,s:1-.4*m,a:1-m});at(22,SH*.85-12-(t>.4&&t<1.5?Math.abs(Math.sin((t-.4)*9))*5:0),0,1,1,function(){emo('🧑‍🎨',23)});
  ring(62,SH*.42,k(t,1.15,.8));at(62,SH*.42,-40*(1-k(t,1.15,.5)),back(k(t,1.15,.7)),1,function(){emo(s.u,29)});
  var p=k(t,1.95,.26);at(62,SH*.71,mix(20,-9,p),mix(4,1,inn(p)),p,function(){rr(-19,-4.6,38,9.2,2,'rgba(255,250,240,.92)');g.strokeStyle='#c8432a';g.lineWidth=.9;g.strokeRect(-18,-3.7,36,7.4);g.font='800 5.4px -apple-system,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#c8432a';g.fillText('HANDMADE',0,.3)});confetti(60,SH*.5,t-2.2)}];

function sky(nt){var G=g.createLinearGradient(0,0,0,SH);G.addColorStop(0,'#8fd3ef');G.addColorStop(1,'#fbe3b0');g.fillStyle=G;g.fillRect(0,0,100,SH);if(nt){g.save();g.globalAlpha=nt;G=g.createLinearGradient(0,0,0,SH);G.addColorStop(0,'#14213a');G.addColorStop(1,'#4a3f75');g.fillStyle=G;g.fillRect(0,0,100,SH);g.restore()}}
function hill(){g.fillStyle='#2c8c7f';g.beginPath();g.ellipse(50,SH*1.08,62,SH*.28,0,0,6.2832);g.fill()}
function orb(r){[['☀️',0],['🌙',180]].forEach(function(o){var a=(o[1]+r-90)*Math.PI/180;at(50+Math.cos(a)*40,SH*.78+Math.sin(a)*40,0,1,1,function(){emo(o[0],11)})})}
var FX=50,FY=SH*.85;
function fback(){rr(FX-18,FY-28,15,8,2,'#d98a12');rr(FX-18,FY-25,36,25,2,'#d98a12')}
function ffront(op){at(FX,FY,0,1,1,function(){g.transform(1+op*.1,0,0,1-op*.4,0,0);rr(-18,-20,36,20,2,'#ffb739');g.font='800 3.6px -apple-system,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#7a4a00';g.fillText('SAVED',0,-10)})}
function sx(s,i){return s.n===1?0:(i-1)*22}
var SAVED=[function(s,t){sky(0);orb(0);hill();fback();for(var i=0;i<s.n;i++){var p=k(t,i*.26,1.7);if(p<=0)continue;var a=io(k(p,0,.5)),b=inn(k(p,.62,.38));at(mix(mix(120,50+sx(s,i),a),50+sx(s,i)*.35,b),mix(mix(-6,SH/2-18,a),SH/2+11,b),mix(50,-4,a),1-.25*b,p>=1?0:1,function(){tile(s.e,16)})}ffront(0)},
 function(s,t){sky(0);orb(0);hill();fback();ffront(0);var p=back(k(t,0,.6)),b=1+.07*Math.sin(Math.max(0,t-.7)*8);at(50,SH*.09+11,0,p*b,1,function(){dot(0,0,11,'#fff');dot(2,13.5,2,'#fff');emo(s.w,13)})},
 function(s,t){var r=k(t,0,2.3),nt=r<1?Math.pow(Math.sin(r*Math.PI*2),2):0;sky(nt);orb(720*io(r));hill();fback();var o=out(k(t,2.15,.5));for(var i=0;i<s.n;i++){var p=back(k(t,2.35+i*.14,.7));if(t>2.35+i*.14)at(50+mix(sx(s,i)*.35,sx(s,i)*1.15,p),SH/2+mix(11,-17,p)+(t>3.2?Math.sin(t*4+i)*1:0),(i-1)*9*p,mix(.75,1.05,p),1,function(){tile(s.e,16)})}ffront(o)},
 function(s,t){sky(0);orb(0);hill();fback();ffront(1);for(var i=0;i<s.n;i++){var p=k(t,0,1.3),e=inn(p);at(50+mix(sx(s,i)*1.15,0,e),SH/2+mix(-17,-4,e),540*e,mix(1.05,.1,e),p<1?1:0,function(){tile(s.e,16)})}ring(50,SH*.44,k(t,1.25,.8));at(50,SH*.44,-40*(1-k(t,1.25,.5)),back(k(t,1.25,.75)),1,function(){emo(s.u,29)});confetti(50,SH*.45,t-1.3)}];

var D=[0,2,6.2,10.4,15.2,20.6];
function frame(s,t){g.setTransform(U,0,0,U,0,0);g.globalAlpha=1;g.fillStyle=s.bg||'#14213a';g.fillRect(0,0,100,100);
 if(t<D[1]){var p=back(k(t,.1,.6));at(50,36,0,p,1,function(){emo(s.icon,26)});at(50,60,0,1,k(t,.4,.5),function(){g.font='800 7px -apple-system,"Apple SD Gothic Neo",sans-serif';g.textAlign='center';g.fillStyle='#ffc94d';g.fillText(s.title,0,0)});at(50,70,0,1,k(t,.7,.5),function(){g.font='600 4px -apple-system,sans-serif';g.textAlign='center';g.fillStyle='#f7f2e6';g.fillText('A film by Brian',0,0)});return}
 var i=1;while(i<4&&t>=D[i+1])i++;var lt=t-D[i];g.save();g.beginPath();g.rect(0,0,100,SH);g.clip();(s.kind==='robot'?ROBOT:SAVED)[i-1](s,lt);g.restore();caption(s.L[i-1],lt)}

/* keep the last video on this device so it is still there next time */
function db(fn){return new Promise(function(ok){try{var r=indexedDB.open('fm_films',1);r.onupgradeneeded=function(){r.result.createObjectStore('v')};r.onerror=function(){ok(null)};r.onsuccess=function(){try{var t=r.result.transaction('v','readwrite'),q=fn(t.objectStore('v'));q.onsuccess=function(){ok(q.result||null)};q.onerror=function(){ok(null)}}catch(e){ok(null)}}}catch(e){ok(null)}})}
function mime(){var L=['video/mp4;codecs=avc1.42E01F','video/mp4','video/webm;codecs=vp9','video/webm'];return L.filter(function(m){try{return MediaRecorder.isTypeSupported(m)}catch(e){return false}})[0]||''}
var busy=false;
function record(cv,s,prog){return new Promise(function(ok,no){g=cv.getContext('2d');frame(s,0);var st=cv.captureStream(30),m=mime(),rec=new MediaRecorder(st,m?{mimeType:m,videoBitsPerSecond:2500000}:{}),B=[],t0,iv,end=D[5];
 rec.ondataavailable=function(e){if(e.data&&e.data.size)B.push(e.data)};rec.onerror=function(e){clearInterval(iv);no(e)};rec.onstop=function(){st.getTracks().forEach(function(x){x.stop()});var b=new Blob(B,{type:(rec.mimeType||m||'video/mp4').split(';')[0]});b.size>1000?ok(b):no(new Error('empty'))};
 rec.start(500);t0=performance.now();var hid=0,h0=0;iv=setInterval(function(){if(document.hidden){if(!h0){h0=performance.now();try{rec.pause()}catch(e){}}return}if(h0){hid+=performance.now()-h0;h0=0;try{rec.resume()}catch(e){}}var t=(performance.now()-t0-hid)/1000;frame(s,Math.min(t,end-.01));prog(t/end);if(t>=end){clearInterval(iv);rec.stop()}},33)})}

function mount(box,key,get){var el=document.createElement('div');el.className='vsave';el.style.cssText='margin-top:14px';
 el.innerHTML='<button type="button" class="btn" style="width:100%">💾 영상으로 저장</button><div class="vst" role="status" style="text-align:center;min-height:26px;margin-top:8px;font-weight:700"></div><canvas width="'+N+'" height="'+N+'" style="display:none;width:100%;border-radius:18px"></canvas><div class="vout" style="display:none"><video controls playsinline preload="metadata" style="width:100%;border-radius:18px;background:#000;display:block"></video><div class="row" style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn vsh" style="flex:1">📤 카톡으로 보내기</button><a class="btn sec vdl" style="flex:1;text-align:center;text-decoration:none;display:flex;align-items:center;justify-content:center">파일로 저장</a></div></div>';
 box.appendChild(el);var b=el.querySelector('button'),ms=el.querySelector('.vst'),cv=el.querySelector('canvas'),vo=el.querySelector('.vout'),vd=el.querySelector('video'),sh=el.querySelector('.vsh'),dl=el.querySelector('.vdl'),url=null;
 function show(bl){if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(bl);vd.src=url;var nm='Brian-'+key+(/mp4/.test(bl.type)?'.mp4':'.webm'),f=null;dl.href=url;dl.download=nm;try{f=new File([bl],nm,{type:bl.type})}catch(e){}
  var can=false;try{can=!!(f&&navigator.canShare&&navigator.canShare({files:[f]}))}catch(e){}sh.style.display=can?'':'none';sh.onclick=function(){navigator.share({files:[f]}).catch(function(){})};vo.style.display='block';b.textContent='💾 새 영상으로 다시 저장'}
 db(function(o){return o.get(key)}).then(function(v){if(v&&v.size&&!busy){show(v);ms.textContent='지난번에 만든 영상이에요'}});
 if(!window.MediaRecorder||!cv.captureStream){b.style.display='none';ms.textContent='이 브라우저에서는 영상 저장이 안 돼요. 크롬이나 사파리에서 열어 주세요.';return}
 b.onclick=function(){if(busy)return;busy=true;b.disabled=true;vd.pause();vo.style.display='none';cv.style.display='block';if(cv.scrollIntoView)cv.scrollIntoView({block:'center'});
  record(cv,get(),function(p){ms.textContent='영상을 만드는 중… '+Math.min(99,Math.round(p*100))+'% · 화면을 켜 두세요'}).then(function(bl){show(bl);ms.textContent='영상이 완성됐어요 🎉 재생 버튼을 눌러 보세요';db(function(o){return o.put(bl,key)});vo.scrollIntoView({block:'center'})},function(){ms.textContent='영상을 만들지 못했어요. 다시 한 번 눌러 주세요.'}).then(function(){busy=false;b.disabled=false;cv.style.display='none'})}}
window.FILM={mount:mount,_frame:function(cv,s,t){g=cv.getContext('2d');frame(s,t)}};
})();
