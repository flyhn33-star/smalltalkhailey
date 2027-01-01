/* The Fluent Me: wrong-answer notebook. Wrong patterns collect here and come back as NEW sentences until he gets each pattern right 3 times in a row.
   REVIEW.mount({el, key, pats:[{n:name, r:rule, q:[[pieces, oddIndex, [right, wrong, wrong]], ...]}], an, boom, see, calm, send}) -> {miss(i), text()} */
(function(){
var GOAL=3,ROUND=6;
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function two(n){return ('0'+n).slice(-2)}
function day(){var d=new Date();return d.getFullYear()+'-'+two(d.getMonth()+1)+'-'+two(d.getDate())}
function stamp(){var d=new Date();return (d.getMonth()+1)+'/'+d.getDate()+' '+two(d.getHours())+':'+two(d.getMinutes())}
var CSS='.rv-st{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px}.rv-st div{background:rgba(255,255,255,.08);border-radius:14px;padding:10px 4px;text-align:center;font-size:13px;color:var(--mute)}.rv-st b{display:block;font-size:25px;color:var(--amber);line-height:1.2}'
+'.rv-c{background:var(--card);color:var(--dark);border-radius:16px;padding:13px 14px;margin-top:10px}.rv-c .h{display:flex;justify-content:space-between;gap:8px;font-weight:800;font-size:18px}.rv-c .r{font-size:16px;margin-top:3px}.rv-c .m{font-size:14px;color:#6a6a62;margin-top:5px}.rv-c.ok{opacity:.72}.rv-s{white-space:nowrap;letter-spacing:1px}.rv-s i{font-style:normal;display:inline-block;width:15px;height:15px;border-radius:50%;background:#ddd3bb;margin-left:4px;vertical-align:-1px}.rv-s i.on{background:#2fa58f}'
+'.rv-h{font-weight:800;font-size:18px;margin:20px 0 4px}.rv-l{display:flex;justify-content:space-between;gap:8px;padding:9px 2px;border-bottom:1px solid rgba(255,255,255,.14);font-size:16px}.rv-days{display:flex;gap:6px;margin-top:8px}.rv-days span{flex:1;text-align:center;font-size:12.5px;color:var(--mute)}.rv-days i{font-style:normal;display:flex;align-items:center;justify-content:center;height:36px;border-radius:10px;background:rgba(255,255,255,.08);color:var(--ink);font-weight:800;font-size:15px;margin-bottom:3px}.rv-days i.on{background:var(--teal);color:#12312b}'
+'.rv-bar{height:12px;border-radius:6px;background:rgba(255,255,255,.14);overflow:hidden;margin:6px 0 10px}.rv-bar i{display:block;height:100%;width:100%;background:var(--amber);transform-origin:0 50%}.rv-q{min-height:150px;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-content:center;background:rgba(255,255,255,.07);border-radius:20px;padding:20px 10px}'
+'.rv-w{border:0;background:var(--card);color:var(--dark);border-radius:13px;padding:11px 14px;font-size:21px;font-weight:800;min-height:48px;box-shadow:0 5px 0 #d8cdb4;font-family:inherit}.rv-w.hole{background:none;color:var(--amber);border:3px dashed var(--amber);box-shadow:none;min-width:70px}.rv-w.fix{background:var(--teal);color:#12312b;box-shadow:none}.rv-t{min-height:52px;margin-top:10px;text-align:center;font-weight:700;font-size:17px}.rv-t.bad{color:#ffd0bd}.rv-t.ok{color:var(--teal)}.rv-o{display:grid;gap:9px}.rv-o .btn{width:100%;font-size:20px}';
function mount(o){
 var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 var K='fm_review_'+o.key,P=o.pats,D={p:{},n:0,ok:0,days:{},log:[],seen:0};try{D=Object.assign(D,JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){}
 function save(){try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}}
 function rec(i){return D.p[i]||(D.p[i]={w:0,s:0,k:0,in:0})}
 function open(){return P.map(function(_,i){return i}).filter(function(i){var r=D.p[i];return r&&r.in&&r.s<GOAL})}
 function done(){return P.map(function(_,i){return i}).filter(function(i){var r=D.p[i];return r&&r.in&&r.s>=GOAL})}
 function miss(i){var r=rec(i);r.in=1;r.w++;r.s=0;save();if(!R)home()}
 function dots(r){var h='';for(var i=0;i<GOAL;i++)h+='<i class="'+(i<r.s?'on':'')+'"></i>';return '<span class="rv-s">'+h+'</span>'}
 function count(){return Object.keys(D.days).length}
 var R=null;
 function home(){R=null;var op=open().sort(function(a,b){return D.p[b].w-D.p[a].w}),dn=done(),wk='',d=new Date(),i;
  for(i=6;i>=0;i--){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate()-i),k=x.getFullYear()+'-'+two(x.getMonth()+1)+'-'+two(x.getDate()),c=D.days[k]||0;wk+='<span><i class="'+(c?'on':'')+'">'+(c||'·')+'</i>'+(i?(x.getMonth()+1)+'/'+x.getDate():'오늘')+'</span>'}
  o.el.innerHTML='<div class="rv-st"><div><b>'+op.length+'</b>남은 오답</div><div><b>'+dn.length+'</b>졸업</div><div><b>'+D.n+'</b>누적 문제</div><div><b>'+count()+'</b>연습한 날</div></div>'
  +(op.length?'<button class="btn" data-a="wrong" style="width:100%">🔁 오답 반복 연습 시작</button>':'<div class="rv-t '+(dn.length?'ok':'')+'">'+(dn.length?'오답을 모두 졸업했어요! 전체 복습으로 다져 보세요.':'아직 오답이 없어요. 앞에서 틀린 유형이 여기에 자동으로 모여요.')+'</div>')
  +'<button class="btn sec" data-a="all" style="width:100%;margin-top:9px">전체 유형 복습</button>'
  +(op.length?'<div class="rv-h">내 오답 노트</div>':'')+op.map(card).join('')+(dn.length?'<div class="rv-h">졸업한 유형 🎓</div>'+dn.map(card).join(''):'')
  +'<div class="rv-h">누적 반복 기록</div><div class="rv-days">'+wk+'</div><div style="margin-top:10px">'+(D.log.length?D.log.slice().reverse().slice(0,10).map(function(l){return '<div class="rv-l"><span>'+l.c+'회차 · '+esc(l.at)+'</span><b>한 번에 '+l.ok+' / '+l.n+'</b></div>'}).join(''):'<div class="rv-l"><span>첫 연습을 하면 여기에 기록이 쌓여요.</span></div>')+'</div>'
  +(o.send&&D.log.length?'<button class="btn sec" data-a="send" style="width:100%;margin-top:14px">선생님께 기록 보내러 가기 →</button>':'');
  [].forEach.call(o.el.querySelectorAll('[data-a]'),function(b){b.onclick=function(){var a=b.dataset.a;a==='send'?o.send():start(a==='wrong'?open():P.map(function(_,i){return i}))}})}
 function card(i){var r=D.p[i],p=P[i],q=p.q[0],ex=q[0].slice();ex[q[1]]=q[2][0];return '<div class="rv-c'+(r.s>=GOAL?' ok':'')+'"><div class="h"><span>'+esc(p.n)+'</span>'+dots(r)+'</div><div class="r">'+esc(p.r)+'</div><div class="r"><b>'+esc(ex.join(' '))+'</b></div><div class="m">틀린 횟수 '+r.w+' · 연속 정답 '+Math.min(r.s,GOAL)+' / '+GOAL+'</div></div>'}
 function start(L){L=L.slice();for(var i=L.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=L[i];L[i]=L[j];L[j]=t}var Q=[];while(Q.length<Math.max(ROUND,Math.min(L.length,8)))Q=Q.concat(L);Q=Q.slice(0,Math.max(ROUND,Math.min(L.length,8)));R={q:Q,i:0,base:Q.length,first:0,fix:0};show()}
 function show(){if(R.i>=R.q.length)return end();
  var pi=R.q[R.i],p=P[pi],r=rec(pi),again=R.i>=R.base,q=p.q[r.k%p.q.length],bad=false;r.k++;save();
  o.el.innerHTML='<div style="display:flex;justify-content:space-between;font-weight:800"><span>'+(again?'다시 도전':(R.i+1)+' / '+R.base)+'</span><span style="color:var(--amber)">'+esc(p.n)+'</span></div><div class="rv-bar"><i></i></div><div class="rv-q">'+q[0].map(function(w,k){return '<button class="rv-w" data-k="'+k+'">'+esc(w)+'</button>'}).join('')+'</div><div class="rv-t" role="status">어색한 곳을 눌러요</div><div class="rv-o"></div><button class="btn sec" data-x style="width:100%;margin-top:14px;font-size:16px">그만하고 노트로</button>';
  var bar=o.el.querySelector('.rv-bar i'),a=R.i/R.q.length,tp=o.el.querySelector('.rv-t'),op=o.el.querySelector('.rv-o'),ws=[].slice.call(o.el.querySelectorAll('.rv-w'));bar.style.transform='scaleX('+a+')';
  o.el.querySelector('[data-x]').onclick=home;
  function say(c,t){tp.className='rv-t '+c;tp.textContent=t}
  function wrong(t,el){bad=true;say('bad',t);o.an(el,[0,-10,10,-6,6,0].map(function(x){return {transform:'translateX('+x+'px)'}}),{duration:320,easing:'linear',fill:'none'})}
  ws.forEach(function(w,k){o.an(w,[{opacity:0,transform:'translateY(-120px) rotate('+(k%2?24:-24)+'deg)'},{opacity:1,transform:'translateY(8px) rotate(0)',offset:.75},{opacity:1,transform:'none'}],{delay:k*100,duration:480,easing:'ease-out',fill:'backwards'});
   w.onclick=function(){if(k!==q[1]){if(!bad){r.last={s:q[0].join(' '),t:'틀린 곳을 "'+q[0][k]+'"로 잘못 찾음',a:q[2][0]};save()}return wrong('여기는 괜찮아요 · 힌트: '+p.r,w);}
    ws.forEach(function(x){x.onclick=null});o.boom(w,44,8);w.className='rv-w hole';w.textContent='?';say('','찾았어요! 맞는 말을 골라요.');
    var z=[0,1,2];for(var i=2;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=z[i];z[i]=z[j];z[j]=t}
    op.innerHTML=z.map(function(n){return '<button class="btn sec" data-z="'+n+'">'+esc(q[2][n])+'</button>'}).join('');o.see(op);
    [].forEach.call(op.children,function(b,n){o.an(b,[{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{delay:n*80,duration:320,fill:'backwards'});b.onclick=function(){if(+b.dataset.z){if(!bad){r.last={s:q[0].join(' '),t:'"'+q[2][+b.dataset.z]+'"를 고름',a:q[2][0]};save()}b.disabled=true;return wrong('아쉬워요 · '+p.r,b)}
     w.className='rv-w fix';w.textContent=q[2][0];o.boom(w,44,8);ws.forEach(function(x,m){o.an(x,[{transform:'none'},{transform:'translateY(-16px)'},{transform:'none'}],{delay:m*70,duration:320,fill:'none'})});
     var d=day();D.n++;D.days[d]=(D.days[d]||0)+1;if(bad){r.in=1;r.w++;r.s=0;R.q.push(pi)}else{D.ok++;r.s++;if(!again)R.first++;else R.fix++}save();
     var grad=!bad&&r.in&&r.s===GOAL;say('ok',grad?'🎓 이 유형 졸업! 세 번 연속 맞혔어요.':(bad?'좋아요. 이 유형은 끝에 한 번 더 나와요.':'맞아요! '+p.r));if(grad)o.boom(tp,90,11);
     bar.style.transform='scaleX('+(R.i+1)/R.q.length+')';o.an(bar,[{transform:'scaleX('+a+')'},{transform:'scaleX('+(R.i+1)/R.q.length+')'}],{duration:500,fill:'none',easing:'ease-out'});
     op.innerHTML='<button class="btn">다음 →</button>';op.firstChild.onclick=function(){R.i++;show();if(o.el.getBoundingClientRect().top<0)scrollTo({top:0,behavior:'auto'})};o.see(op)}})}})}
 function end(){var c=(D.seen=(D.seen||0)+1),e={c:c,at:stamp(),ok:R.first,n:R.base};D.log.push(e);D.log=D.log.slice(-30);save();var op=open().length;
  o.el.innerHTML='<div class="box"><div class="score">'+R.first+' / '+R.base+'</div><p style="text-align:center">'+c+'회차 끝! 한 번에 맞힌 수예요.<br>누적 '+D.n+'문제 · 남은 오답 '+op+'개</p></div><button class="btn" data-a="1" style="width:100%">'+(op?'🔁 오답 한 번 더':'전체 한 번 더')+'</button><button class="btn sec" data-a="0" style="width:100%;margin-top:9px">노트와 기록 보기</button>';
  o.boom(o.el.querySelector('.score'),90,11);o.el.querySelector('[data-a="1"]').onclick=function(){start(op?open():P.map(function(_,i){return i}))};o.el.querySelector('[data-a="0"]').onclick=home;R=null}
 function text(){if(!D.n&&!open().length)return '';return '오답 반복: '+(D.seen||0)+'회차 · 누적 '+D.n+'문제 (한 번에 '+D.ok+') · '+count()+'일\n   남은 오답: '+(open().map(function(i){return P[i].n+' (틀림 '+D.p[i].w+')'}).join(', ')||'없음')+open().filter(function(i){return D.p[i].last}).map(function(i){var l=D.p[i].last;return '\n      · ['+P[i].n+'] "'+l.s+'" → '+l.t+' (정답: '+l.a+') · 규칙: '+P[i].r}).join('')+'\n   졸업: '+(done().map(function(i){return P[i].n}).join(', ')||'-')}
 home();
 return {miss:miss,text:text,home:home,fresh:function(){return !Object.keys(D.p).length}}}
window.REVIEW={mount:mount};
})();
