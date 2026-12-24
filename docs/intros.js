/* Concept intros: a drawing that moves in time with one narration file.
   Every frame is worked out from the time, so pause, replay and the slider always match the voice. */
(function(){
var C=function(x,a,b){return Math.max(a,Math.min(b,x))},
E=function(x){x=C(x,0,1);return x*x*(3-2*x)},
P=function(t,a,d){return E((t-a)/(d||.6))},            // 0 to 1, starting at a
W=function(t,a,b,f){f=f||.4;return Math.min(P(t,a,f),1-P(t,b-f,f))}, // on between a and b
L=function(a,b,k){return a+(b-a)*k};
var BLUE='#2E75B6',ORG='#C55A11',GRN='#3F6B2A',NAVY='#1F3864',INK='#1B2530',GOLD='#D9A400';
function T(x,y,s,z,o){o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+z+'" font-weight="'+(o.w||700)+'" text-anchor="'+(o.a||'middle')+'" fill="'+(o.f||NAVY)+'"'+(o.id?' id="'+o.id+'"':'')+'>'+s+'</text>'}
function R(x,y,w,h,r,f,x2){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" '+(x2||'')+'/>'}
/* camera: list of [time, center x, center y, zoom] */
function cam(t,K,dur){var a=K[0];for(var i=1;i<K.length;i++){if(t<K[i][0])break;a=K[i]}var j=K.indexOf(a),p=j?K[j-1]:a,k=P(t,a[0],dur||1.3);
 var x=L(p[1],a[1],k),y=L(p[2],a[2],k),z=L(p[3],a[3],k);return 'translate(640 300) scale('+z+') translate('+(-x)+' '+(-y)+')'}
/* three labels along the bottom, used by every intro about input, processor, output */
function pills(names){return names.map(function(n,i){var x=110+i*370;return '<g data-id="pill'+i+'"><rect x="'+x+'" y="628" width="300" height="68" rx="34" fill="#fff" stroke="#CFE0F2" stroke-width="3"/>'+T(x+150,673,n[0],32,{f:'#5B6470'})+'</g>'+(i<names.length-1?'<path d="M'+(x+312)+' 662h38m-14 -12l14 12l-14 12" fill="none" stroke="#8A94A3" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>':'')}).join('')}
function pill(g,on,seen,col){var r=g.firstChild,x=g.lastChild;r.setAttribute('fill',on>.5?col:'#fff');r.setAttribute('stroke',seen?col:'#CFE0F2');x.setAttribute('fill',on>.5?'#fff':seen?col:'#5B6470');
 var b=r.getBBox?0:0;g.setAttribute('transform',on?'translate('+(-(+r.getAttribute('x')+150)*.05*on)+' '+(-662*.05*on)+') scale('+(1+.05*on)+')':'')}
var FILM={};

FILM['a1-1']=function(){
 var HEART=['01010','11111','11111','01110','00100'],s='',i,j,A={x:395,y:300},CH={x:640,y:470};
 /* scene 1: the board, seen from the inside */
 s+='<g data-id="board">'+R(290,40,700,540,46,INK)+R(290,500,700,80,30,GOLD)+R(290,500,700,28,0,INK);
 [345,490,640,790,935].forEach(function(x){s+='<circle cx="'+x+'" cy="545" r="17" fill="#fff"/><circle cx="'+x+'" cy="545" r="17" fill="none" stroke="#8A6A00" stroke-width="4"/>'});
 s+='<g data-id="wires" fill="none" stroke="#5E7FA8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path data-id="wireIn" d="M395 300V470H575"/><path d="M885 300V470H705"/><path data-id="wireOut" d="M640 420V350"/></g>';
 [[395,'A'],[885,'B']].forEach(function(b){s+=R(b[0]-46,254,92,92,14,'#C9D2DC')+'<circle data-id="btn'+b[1]+'" cx="'+b[0]+'" cy="300" r="32" fill="#3A4654"/>'+T(b[0],234,b[1],34,{f:'#fff'})});
 s+=R(505,90,270,260,18,'#0E151C','data-id="lcd" stroke="#33424F" stroke-width="3"');
 for(j=0;j<5;j++)for(i=0;i<5;i++)s+='<rect data-id="led'+j+i+'" x="'+(531+i*49)+'" y="'+(108+j*47)+'" width="22" height="34" rx="6" fill="#33262A"/>';
 s+='<g data-id="chip">'+[0,1,2,3].map(function(k){return R(590+k*28,412,12,116,3,'#AEB8C4')}).join('')+R(575,424,130,92,10,'#2B3947','data-id="chipBody" stroke="#8FA3BA" stroke-width="4"')+T(640,479,'processor',22,{f:'#fff'})+'</g>';
 s+='</g>';
 s+='<g data-id="code">'+R(745,388,330,176,18,'#fff','stroke="'+ORG+'" stroke-width="4"')+T(765,418,'The program',20,{a:'start',f:'#A3460B'})+
  '<g data-id="c1">'+R(765,432,290,50,10,'#B4009E')+T(783,465,'when button A pressed',22,{a:'start',f:'#fff'})+'</g><g data-id="c2">'+R(785,490,220,50,10,'#1E90FF')+T(803,523,'show a heart',22,{a:'start',f:'#fff'})+'</g></g>';
 s+='<g data-id="says">'+R(80,372,250,92,20,'#fff','stroke="'+BLUE+'" stroke-width="4"')+'<path d="M322 392L364 352L326 430Z" fill="#fff" stroke="'+BLUE+'" stroke-width="4"/>'+R(318,394,8,34,0,'#fff')+T(205,428,'I was pressed!',29,{f:'#1F4D78'})+'</g>';
 /* other outputs */
 s+='<g data-id="snd">'+T(130,440,'Sound',38,{f:GRN})+'<path d="M80 290h34l44 -38v136l-44 -38h-34z" fill="'+GRN+'"/><path data-id="wave1" d="M182 292q22 28 0 56" fill="none" stroke="'+GRN+'" stroke-width="9" stroke-linecap="round"/><path data-id="wave2" d="M206 268q40 52 0 104" fill="none" stroke="'+GRN+'" stroke-width="9" stroke-linecap="round"/></g>';
 s+='<g data-id="mov">'+T(1150,440,'Movement',38,{f:GRN})+R(1100,300,100,90,12,'#2E75B6')+'<g data-id="arm">'+R(1138,230,24,110,12,'#fff','stroke="'+NAVY+'" stroke-width="5"')+'</g><circle cx="1150" cy="330" r="13" fill="'+NAVY+'"/></g>';
 s+='<g data-id="finger"><path d="M-30 210V22a30 30 0 0 1 60 0V210Z" fill="#C98A62" stroke="#8D5A3B" stroke-width="4"/><path d="M-17 36v-10a17 17 0 0 1 34 0v10q-17 9 -34 0z" fill="#F0C9AE"/></g>';
 /* scene 2: a store door */
 s+='<g data-id="store" transform="translate(1500 0)">'+R(-60,-80,1400,760,0,'#DCE7F2')+R(-60,560,1400,140,0,'#C3CCD6')+R(370,30,820,530,10,'#B9C9DA')+R(370,30,820,86,10,NAVY)+T(780,88,'STORE',44,{f:'#fff'})+
  R(500,190,280,370,0,'#FFF6DD')+R(545,430,60,130,6,'#E3A66F')+R(620,380,60,180,6,'#7FB08A')+R(695,450,50,110,6,'#C98A9A')+
  '<g data-id="dl">'+R(500,190,140,370,0,'#A9D3EA','stroke="#5E7FA8" stroke-width="8" fill-opacity=".78"')+R(612,350,10,70,5,'#5E7FA8')+'</g><g data-id="dr">'+R(640,190,140,370,0,'#A9D3EA','stroke="#5E7FA8" stroke-width="8" fill-opacity=".78"')+R(658,350,10,70,5,'#5E7FA8')+'</g>'+
  R(370,170,130,390,0,'#B9C9DA')+R(780,170,160,390,0,'#B9C9DA')+
  '<g data-id="man">'+'<g data-id="leg1">'+R(-26,120,24,110,12,'#2B3947')+'</g><g data-id="leg2">'+R(4,120,24,110,12,'#3A4A5C')+'</g>'+R(-38,0,78,146,34,ORG)+'<circle cx="0" cy="-44" r="38" fill="#8D5A3B"/><path d="M-38 -50a38 38 0 0 1 76 0q-36 -22 -76 0z" fill="#2B1B12"/></g>'+
  '<path data-id="beam" d="M640 170L230 560H520Z" fill="'+BLUE+'" opacity=".25"/>'+R(596,140,88,34,10,INK)+'<circle data-id="eye" cx="640" cy="157" r="10" fill="#7FB9EA"/>'+
  '<path d="M684 157H880" stroke="#5E7FA8" stroke-width="7"/><path d="M970 200V240H840" fill="none" stroke="#5E7FA8" stroke-width="7"/>'+R(880,128,180,72,12,'#2B3947','data-id="chip2" stroke="#8FA3BA" stroke-width="4"')+T(970,173,'processor',26,{f:'#fff'})+R(790,222,56,36,8,'#5B6470')+
  '<g data-id="ask">'+R(830,290,330,150,18,'#fff','stroke="'+ORG+'" stroke-width="4"')+T(995,346,'Is someone there?',30)+T(995,408,'Yes!',44,{f:'#A3460B',id:'x-yes'})+'</g><circle data-id="dot2" r="15" fill="#FFB347" stroke="#fff" stroke-width="4"/></g>';
 /* scene 3: a microwave */
 s+='<g data-id="micro" transform="translate(3100 0)">'+R(-60,-80,1400,760,0,'#F2F7FC')+R(-60,540,1400,160,0,'#D9C3A5')+R(250,130,780,410,26,'#3A4654')+R(290,170,500,330,18,'#141C24')+'<g data-id="glow">'+R(290,170,500,330,18,'#FFD36B')+'</g>'+
  '<ellipse cx="540" cy="450" rx="180" ry="24" fill="#8A94A3"/><g data-id="bowl"><path d="M440 380h200q-8 66 -60 66h-80q-52 0 -60 -66z" fill="#2E75B6"/><ellipse cx="540" cy="380" rx="100" ry="17" fill="#F0B27A"/></g>'+
  '<g data-id="steam" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"><path d="M490 345q-16 -24 0 -48t0 -48"/><path d="M540 345q-16 -24 0 -48t0 -48"/><path d="M590 345q-16 -24 0 -48t0 -48"/></g>'+
  R(815,175,185,70,10,'#0E151C')+T(907,224,'2:00',44,{f:'#7CE0A0',id:'x-clock'})+[0,1,2,3,4,5].map(function(k){return R(822+(k%3)*60,264+Math.floor(k/3)*54,50,42,8,'#C9D2DC')}).join('')+'<g data-id="start">'+R(822,390,170,82,14,GRN)+T(907,442,'Start',34,{f:'#fff'})+'</g>'+
  '<g data-id="beep">'+T(1150,300,'Beep!',46,{f:GRN})+'</g><g data-id="tagIn">'+R(1062,392,180,76,38,BLUE)+T(1152,443,'Input',36,{f:'#fff'})+'<path d="M1060 430h-52" stroke="'+BLUE+'" stroke-width="8"/></g><g data-id="tagOut">'+R(36,250,190,76,38,GRN)+T(131,301,'Outputs',36,{f:'#fff'})+'<path d="M228 288h84" stroke="'+GRN+'" stroke-width="8"/></g>'+
  '<g data-id="think"><circle cx="640" cy="62" r="46" fill="#fff" stroke="#CFE0F2" stroke-width="10"/><circle data-id="ring" cx="640" cy="62" r="46" fill="none" stroke="'+ORG+'" stroke-width="10" stroke-dasharray="289" transform="rotate(-90 640 62)"/>'+T(640,76,'?',44)+'</g></g>';
 s+='<circle data-id="dot" r="17" fill="#FFB347" stroke="#fff" stroke-width="5"/>';
 return {svg:s,hud:pills([['Input'],['Processor'],['Output']]),alt:'A signal goes from a button, to the processor, to the lights on a small computer board',
 draw:function(t,q,$){
  var c=function(k){return q[k][0]},e=function(k){return q[k][1]},op=function(id,v){$(id).setAttribute('opacity',v);$(id).style.display=v<=0?'none':''};
  $('world').setAttribute('transform',cam(t,[[-9,640,305,.98],[c('in1')-.3,500,310,1.5],[c('pr1')-.5,760,455,1.6],[c('out1')-.2,640,300,1.12],[c('out2')-.2,640,320,.98],[c('door1')-.7,2140,300,1],[c('q1')-.7,3740,305,.98],[c('end')-.6,640,305,.98]]));
  /* finger and button */
  var pr=function(a){return W(t,a,a+.9,.3)},d=Math.max(pr(c('hook')+.7),W(t,c('in2')+.2,c('in2')+1.6,.35),pr(c('end')+1.5)),fin=Math.max(W(t,-1,c('hook2')+.4),W(t,c('in1')+3.2,c('pr1')-.2),W(t,c('end')+.4,c('end')+3.4));
  op('finger',fin);$('finger').setAttribute('transform','translate('+L(300,396,d)+' 300) rotate(90)');$('btnA').setAttribute('r',L(32,25,d));$('btnA').setAttribute('fill',d>.5?BLUE:'#3A4654');
  /* see inside */
  var ins=P(t,c('slow')+1.2,1);op('wires',ins);op('chip',ins);
  /* heart */
  var h1=W(t,c('hook')+2.0,c('slow')+1.4,.25),h2=t>c('out1')+1?1:0;
  for(var j=0;j<5;j++)for(var i=0;i<5;i++){var on=HEART[j][i]=='1'?Math.max(h1,h2*P(t,c('out1')+1.2+(4-j)*.28,.3)):0;$('led'+j+i).setAttribute('fill',on>.5?'#FF4B3A':'#33262A')}
  /* the signal */
  var k,x=0,y=0,v=0;if(t>c('in2')+.8&&t<c('pr1')){k=E((t-c('in2')-.8)/3.4);var len=350*k;x=len<170?395:395+(len-170);y=len<170?300+len:470;v=W(t,c('in2')+.8,c('pr1'),.3)}
  else if(t>e('pr2')-.1&&t<c('out1')+1.6){k=E((t-e('pr2')+.1)/1.5);x=640;y=L(420,335,k);v=W(t,e('pr2')-.1,c('out1')+1.6,.3)}
  $('dot').setAttribute('cx',x);$('dot').setAttribute('cy',y);op('dot',v);op('says',W(t,c('in2')+2.9,c('pr1')-.1));
  /* processor */
  var pc=W(t,c('pr1')+1.2,c('out1')-.1);op('code',pc);$('chipBody').setAttribute('fill',t>c('pr1')-.2&&t<c('out1')?ORG:'#2B3947');
  var l1=t>c('pr2')+.9&&t<c('pr2')+2.5,l2=t>=c('pr2')+2.5;$('c1').setAttribute('opacity',t<c('pr2')+.9||l1?1:.35);$('c2').setAttribute('opacity',t<c('pr2')+.9||l2?1:.35);
  /* other outputs */
  var o2=W(t,c('out2')+1.6,c('door1')-.6),o3=W(t,c('out2')+2.9,c('door1')-.6),w=(t*2.2)%1;op('snd',o2);op('mov',o3);$('wave1').setAttribute('opacity',.35+.65*(w<.5));$('wave2').setAttribute('opacity',.35+.65*(w>=.5));$('arm').setAttribute('transform','rotate('+(55*Math.sin(t*2.4))+' 1150 330)');
  /* store */
  var on2=t>c('door1')-1&&t<c('q1')+.8;$('store').style.display=on2?'':'none';if(on2){
   var wk=E((t-c('door1')-.4)/3.2),go=E((t-c('door3')-1.5)/2.2),mx=L(40,330,wk)+L(0,310,go),mv=(wk>.02&&wk<.98)||(go>.02&&go<.98),sw=mv?26*Math.sin(t*7):0;
   $('man').setAttribute('transform','translate('+mx+' '+(330-go*14)+') scale('+L(1,.92,go)+')');$('leg1').setAttribute('transform','rotate('+sw+' -14 124)');$('leg2').setAttribute('transform','rotate('+(-sw)+' 16 124)');
   var see=W(t,c('door1')+2.9,c('door2')+.2);op('beam',.38*see);$('eye').setAttribute('fill',see>.5?'#FFB347':'#7FB9EA');
   var op3=P(t,c('door3')+.2,1.2);$('dl').setAttribute('transform','translate('+(-128*op3)+' 0)');$('dr').setAttribute('transform','translate('+(128*op3)+' 0)');
   $('chip2').setAttribute('fill',t>c('door2')-.2&&t<c('door3')?ORG:'#2B3947');op('ask',W(t,c('door2')+.8,c('door3')+.3));$('x-yes').setAttribute('opacity',P(t,e('door2')-.7,.2));
   var a=E((t-c('door1')-4.4)/1.8),b=E((t-e('door2'))/.8),X,Y;if(t<c('door2')+1){X=L(660,890,a);Y=157;v=W(t,c('door1')+4.4,c('door2')+.5,.3)}else{var m=170*b;X=m<40?970:970-(m-40);Y=m<40?200+m:240;v=W(t,e('door2')-.1,e('door2')+1.1,.25)}$('dot2').setAttribute('cx',X);$('dot2').setAttribute('cy',Y);op('dot2',v)}
  /* microwave */
  var on3=t>c('q1')-1&&t<c('end')+.9;$('micro').style.display=on3?'':'none';if(on3){
   var pz=W(t,c('q1')+1.6,c('q1')+2.5,.25),run=P(t,c('q1')+2.4,.5);$('start').setAttribute('transform','translate('+(907*.08*pz)+' '+(431*.08*pz)+') scale('+(1-.08*pz)+')');$('glow').setAttribute('opacity',.75*run);
   op('steam',run*(.55+.35*Math.sin(t*2)));$('bowl').setAttribute('transform','translate('+(run*10*Math.sin(t*1.3))+' 0)');var left=120-Math.max(0,Math.floor(t-c('q1')-2.4));$('x-clock').textContent=Math.floor(left/60)+':'+('0'+left%60).slice(-2);
   op('think',W(t,e('q1')-.1,c('q2')+.1));$('ring').setAttribute('stroke-dashoffset',289*C((t-e('q1'))/6,0,1));
   op('tagIn',P(t,c('q2')+.7,.4));op('tagOut',P(t,c('q2')+2.3,.4));op('beep',W(t,e('q2')-.7,c('end')))}
  /* labels */
  var Q=[c('in1'),c('pr1'),c('out1')],F=[c('pr1'),c('out1'),c('rec')-.1],r=c('rec'),D=[[c('door1')+2,c('door2')],[c('door2'),c('door3')],[c('door3'),c('q1')-.6]],col=[BLUE,ORG,GRN];
  for(i=0;i<3;i++){var u=Math.max(W(t,Q[i],F[i],.3),W(t,r+i*1.05,r+i*1.05+1.1,.3),W(t,D[i][0],D[i][1],.3));if(i!=1&&t>c('q2'))u=Math.max(u,W(t,c('q2')+(i?2.3:.4),i?c('end'):c('q2')+2.3,.3));if(t>c('end'))u=Math.max(u,W(t,c('end')+.7+i*.75,c('end')+.7+i*.75+.8,.25));pill($('pill'+i),u,t>Q[i]&&!(t>c('q1')-.3&&t<c('q2')),col[i])}
 }}};

/* the player */
function fmt(s){s=Math.floor(s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
document.querySelectorAll('[data-intro]').forEach(function(h){
 var n=h.dataset.intro,D=JSON.parse(h.querySelector('script').textContent),f=FILM[n](),st=h.querySelector('.intro__stage'),q={},ids={},last=-1;
 D.cues.forEach(function(c){q[c[0]]=[c[1],c[2]]});
 st.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 1280 720" role="img" aria-label="'+f.alt+'"><defs><clipPath id="cl-'+n+'"><rect width="1280" height="606"/></clipPath></defs><rect width="1280" height="720" fill="#EAF2FA"/><g clip-path="url(#cl-'+n+')"><g data-id="world">'+f.svg+'</g></g><rect y="606" width="1280" height="114" fill="#fff"/>'+f.hud+'</svg>');
 st.querySelectorAll('[data-id],[id^=x-]').forEach(function(x){ids[x.dataset.id||x.id]=x});
 var $=function(k){return ids[k]},au=new Audio(),pb=h.querySelector('.intro__play'),big=h.querySelector('.intro__big'),r=h.querySelector('input'),tm=h.querySelector('.intro__time'),cp=h.querySelector('.intro__cap'),on=false,t=0;
 au.preload='none';au.src=D.src;
 function draw(){f.draw(t,q,$);if(Math.abs(t-last)>.2||!on){last=t;r.value=t;r.setAttribute('aria-valuetext',fmt(t)+' of '+fmt(D.dur));tm.textContent=fmt(t)+' / '+fmt(Math.round(D.dur))}
  var w='';D.cues.forEach(function(c){if(t>=c[1]-.1&&t<c[2]+.45)w=c[3]});if(cp.textContent!==w)cp.textContent=w}
 function ui(){pb.querySelector('.l').textContent=on?'Pause':t>=D.dur-.3?'Watch again':t>.1?'Play':'Play';pb.classList.toggle('on',on);big.hidden=on||t>.1}
 function loop(){if(!on)return;t=Math.min(D.dur,au.currentTime);draw();requestAnimationFrame(loop)}
 function play(){if(t>=D.dur-.3)t=0;document.dispatchEvent(new CustomEvent('im-play',{detail:h}));var go=function(){try{if(Math.abs(au.currentTime-t)>.3)au.currentTime=t}catch(e){}};var R=1;try{R=+localStorage.getItem('im-rate')||1}catch(e){}au.preservesPitch=true;au.playbackRate=R;au.defaultPlaybackRate=R;go();au.play().then(function(){go();on=true;ui();loop()}).catch(function(){cp.textContent='The sound did not load. Check your connection, and tap Play again.'})}
 function stop(){au.pause();on=false;ui()}
 au.onended=function(){t=D.dur;on=false;draw();ui()};au.onpause=function(){if(on&&!au.ended){on=false;ui()}};
 pb.onclick=big.onclick=function(){on?stop():play()};st.addEventListener('click',function(ev){if(!ev.target.closest('button'))on?stop():play()});
 r.max=D.dur;r.oninput=function(){t=+r.value;try{au.currentTime=t}catch(e){}draw();ui()};
 document.addEventListener('im-play',function(ev){if(ev.detail!==h&&on)stop()});
 var sp=document.getElementById('speed');if(sp)sp.addEventListener('click',function(){setTimeout(function(){try{au.playbackRate=+localStorage.getItem('im-rate')||1}catch(e){}},0)});
 h.seek=function(x){t=x;draw();ui()};draw();ui()});
})();
