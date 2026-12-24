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
function pills(names){var n=names.length,w=n>3?256:300,st=n>3?306:370,x0=n>3?53:110;return names.map(function(m,i){var x=x0+i*st;return '<g data-id="pill'+i+'" data-cx="'+(x+w/2)+'"><rect x="'+x+'" y="628" width="'+w+'" height="68" rx="34" fill="#fff" stroke="#CFE0F2" stroke-width="3"/>'+T(x+w/2,673,m[0],32,{f:'#5B6470'})+'</g>'+(i<n-1?'<path d="M'+(x+w+(n>3?8:12))+' 662h'+(n>3?30:38)+'m-14 -12l14 12l-14 12" fill="none" stroke="#8A94A3" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>':'')}).join('')}
function pill(g,on,seen,col){var r=g.firstChild,x=g.lastChild;r.setAttribute('fill',on>.5?col:'#fff');r.setAttribute('stroke',seen?col:'#CFE0F2');x.setAttribute('fill',on>.5?'#fff':seen?col:'#5B6470');
g.setAttribute('transform',on?'translate('+(-g.dataset.cx*.05*on)+' '+(-662*.05*on)+') scale('+(1+.05*on)+')':'')}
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

/* ---- helpers for the intros below ---- */
function use(t,q,$){var u={t:t,c:function(k){return q[k][0]},e:function(k){return q[k][1]},
 op:function(id,v){var g=$(id);g.setAttribute('opacity',v);g.style.display=v<=0?'none':''},tr:function(id,s){$(id).setAttribute('transform',s)},at:function(id,k,v){$(id).setAttribute(k,v)},tx:function(id,s){if($(id).textContent!==s)$(id).textContent=s}};
 u.f=function(k,d){return u.c(k)+(u.e(k)-u.c(k))*d};                 // part of the way through a line
 u.sh=function(id,a,b,f){u.op(id,W(t,a,b,f))};return u}
function g(id,s,tr){return '<g data-id="'+id+'"'+(tr?' transform="'+tr+'"':'')+'>'+s+'</g>'}
function lines(d,c,w,x){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+(x||'')+'/>'}
function ring(x,y){return g('think','<circle cx="'+x+'" cy="'+y+'" r="46" fill="#fff" stroke="#CFE0F2" stroke-width="10"/><circle data-id="ring" cx="'+x+'" cy="'+y+'" r="46" fill="none" stroke="'+ORG+'" stroke-width="10" stroke-dasharray="289" transform="rotate(-90 '+x+' '+y+')"/>'+T(x,y+15,'?',44))}
function ringAt(u,s){u.sh('think',u.e('q1')-.1,u.c('q2')+.1);u.at('ring','stroke-dashoffset',289*C((u.t-u.e('q1'))/s,0,1))}
function hud(u,$,col,win,from){col.forEach(function(k,i){var m=0,s=1e9;win[i].forEach(function(w){m=Math.max(m,W(u.t,w[0],w[1],.3));s=Math.min(s,w[0])});pill($('pill'+i),m,u.t>s,k)})}
function person(id,shirt,skin,hair,tr){return g(id,R(-28,120,25,112,12,'#2B3947')+R(3,120,25,112,12,'#3A4A5C')+R(-40,0,80,146,34,shirt)+'<circle cy="-44" r="38" fill="'+skin+'"/><path d="M-38 -48a38 38 0 0 1 76 0q-36 -24 -76 0z" fill="'+hair+'"/><circle cx="-13" cy="-40" r="4" fill="#1A1A1A"/><circle cx="13" cy="-40" r="4" fill="#1A1A1A"/>'+lines('M-12 -24q12 10 24 0','#1A1A1A',4),tr)}
/* small micro:bit, 300 wide, drawn around its center */
function mb(p){var s=R(-150,-125,300,250,26,INK)+R(-150,82,300,43,18,GOLD)+R(-150,82,300,14,0,INK),i,j;[-120,-62,0,62,120].forEach(function(x){s+='<circle cx="'+x+'" cy="106" r="9" fill="#fff"/>'});
 s+=R(-128,-24,40,40,7,'#C9D2DC')+'<circle cx="-108" cy="-4" r="13" fill="#3A4654"/>'+R(88,-24,40,40,7,'#C9D2DC')+'<circle cx="108" cy="-4" r="13" fill="#3A4654"/>'+R(-68,-96,136,138,10,'#0E151C');
 for(j=0;j<5;j++)for(i=0;i<5;i++)s+='<rect data-id="'+p+j+i+'" x="'+(-57+i*25)+'" y="'+(-86+j*25)+'" width="13" height="19" rx="4" fill="#33262A"/>';return s}
var PIC={heart:['01010','11111','11111','01110','00100'],five:['11111','10000','11110','00001','11110'],check:['00000','00001','00010','10100','01000'],none:['00000','00000','00000','00000','00000'],x:['10001','01010','00100','01010','10001']};
function leds(u,p,pic,on){for(var j=0;j<5;j++)for(var i=0;i<5;i++)u.at(p+j+i,'fill',on&&PIC[pic][j][i]=='1'?'#FF4B3A':'#33262A')}
function along(P,k){var L=[],n=0,i;for(i=1;i<P.length;i++){L.push(Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));n+=L[i-1]}var d=C(k,0,1)*n;for(i=0;i<L.length;i++){if(d<=L[i]||i==L.length-1){var m=L[i]?C(d/L[i],0,1):0;return[P[i][0]+(P[i+1][0]-P[i][0])*m,P[i][1]+(P[i+1][1]-P[i][1])*m]}d-=L[i]}}
function blk(id,x,y,w,s,f,h){return g(id,R(x,y,w,h||62,12,f)+T(x+22,y+(h||62)/2+10,s,29,{a:'start',f:'#fff',id:id&&'x-'+id}))}
function arrow(d,c,id){return '<path '+(id?'data-id="'+id+'" ':'')+'d="'+d+'" fill="none" stroke="'+(c||'#5B6470')+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#ah)"/>'}
var AH='<defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto"><path d="M0 0L10 5L0 10z" fill="#5B6470"/></marker></defs>';

/* ================= A1.2 ================= */
FILM['a1-2']=function(){
 var s=AH,ST=['Bread in the toaster','Push the lever down','Wait','Toast on the plate'];
 s+=g('kit',R(-40,-40,1360,700,0,'#FFF8EC')+R(-40,500,1360,160,0,'#D9C3A5')+
  g('robot',R(-75,20,150,150,24,'#8FA3BA')+R(-95,40,24,96,12,'#5E7FA8')+g('arm2',R(71,40,24,96,12,'#5E7FA8'))+R(-60,170,40,44,8,'#5E7FA8')+R(20,170,40,44,8,'#5E7FA8')+R(-62,-100,124,104,22,'#C9D2DC')+R(-44,-78,88,56,14,INK)+'<circle data-id="ey1" cx="-20" cy="-50" r="9" fill="#7CE0A0"/><circle data-id="ey2" cx="20" cy="-50" r="9" fill="#7CE0A0"/>'+lines('M0 -100V-128','#5E7FA8',7)+'<circle cy="-136" r="11" fill="'+ORG+'"/>','translate(170 290)')+
  g('cmd',R(280,60,300,78,20,'#fff','stroke="'+NAVY+'" stroke-width="4"')+'<path d="M282 118L236 170L330 136z" fill="#fff" stroke="'+NAVY+'" stroke-width="4"/>'+R(286,104,70,31,0,'#fff')+T(430,112,'Make some toast!',32))+
  g('huh',T(170,120,'?',70,{f:ORG}))+
  g('card','<g transform="translate(-42 0)">'+R(330,44,420,400,20,'#fff','stroke="#CFE0F2" stroke-width="4"')+T(362,100,'Algorithm',36,{a:'start',f:'#1F4D78'})+ST.map(function(x,i){return g('st'+i,R(352,126+i*76,376,62,12,'#F2F7FC','data-id="sb'+i+'"')+'<circle cx="386" cy="'+(157+i*76)+'" r="19" fill="'+BLUE+'"/>'+T(386,167+i*76,i+1,26,{f:'#fff'})+T(418,167+i*76,x,28,{a:'start'}))}).join('')+'</g>')+
  g('bread','<path d="M-52 46V-14q-14 -44 52 -44t52 44V46q0 8 -8 8h-88q-8 0 -8 -8z" data-id="brd" fill="#F3DDB3" stroke="#B87333" stroke-width="8"/>')+
  R(820,330,240,176,34,'#C0392B')+R(850,330,180,14,7,'#5B1A12')+R(1060,372,14,96,6,'#5B1A12')+g('lever',R(1050,370,52,24,10,'#2B3947'))+
  '<ellipse cx="1175" cy="502" rx="88" ry="15" fill="#fff" stroke="#8A94A3" stroke-width="4"/>'+g('bad',T(940,280,'No bread!',42,{f:'#B3261E'})))
 /* the flowchart */
 s+=g('flow',R(-40,-40,1360,700,0,'#F2F7FC')+
  g('n1','<ellipse cx="96" cy="190" rx="78" ry="46" fill="#E2EFDA" stroke="'+GRN+'" stroke-width="5"/>'+T(96,201,'Start',32)+'<ellipse cx="1184" cy="190" rx="74" ry="46" fill="#E2EFDA" stroke="'+GRN+'" stroke-width="5"/>'+T(1184,201,'End',32))+
  g('n2',R(224,140,200,100,8,'#E3EEF9','stroke="'+BLUE+'" stroke-width="5"')+T(324,182,'Bread in,',28)+T(324,218,'lever down',28)+R(850,140,210,100,8,'#E3EEF9','stroke="'+BLUE+'" stroke-width="5"')+T(955,182,'Toast on',28)+T(955,218,'the plate',28)+R(560,410,160,86,8,'#E3EEF9','stroke="'+BLUE+'" stroke-width="5"')+T(640,464,'Wait',32))+
  g('n3','<path d="M640 68L786 190L640 312L494 190z" fill="#FBEFD6" stroke="'+ORG+'" stroke-width="5"/>'+T(640,186,'Is the toast',27)+T(640,220,'ready?',27))+
  g('n4',arrow('M178 190H212')+arrow('M428 190H480')+arrow('M790 190H838')+arrow('M1064 190H1100')+arrow('M640 316V398')+arrow('M556 453H458V206')+T(812,160,'Yes',28,{f:GRN})+T(684,366,'No',28,{f:'#A3460B'}))+
  T(640,566,'The same steps, as a picture',34,{f:'#5B6470'})+'<circle data-id="tok" r="17" fill="#FFB347" stroke="#fff" stroke-width="5"/>');
 /* the question */
 s+=g('bell',R(-40,-40,1360,700,0,'#F2F7FC')+R(120,70,300,470,10,'#B9C9DA')+R(170,120,200,420,8,ORG)+'<circle cx="345" cy="340" r="12" fill="'+GOLD+'"/>'+R(382,300,24,44,6,'#fff')+'<circle cx="394" cy="322" r="8" fill="'+GOLD+'"/>'+g('ding',T(480,310,'Ding dong!',34,{a:'start',f:'#A3460B'}))+T(850,110,'Is anyone home?',50)+
  g('o0','<ellipse cx="620" cy="440" rx="86" ry="54" fill="#E2EFDA" stroke="'+GRN+'" stroke-width="6"/>')+g('o1',R(766,386,170,108,8,'#E3EEF9','stroke="'+BLUE+'" stroke-width="6"'))+g('o2','<path d="M1090 346L1196 440L1090 534L984 440z" fill="#FBEFD6" stroke="'+ORG+'" stroke-width="6"/>')+g('yn',T(1236,436,'Yes',30,{f:GRN})+T(1130,585,'No',30,{f:'#A3460B'}))+ring(1200,75));
 return {svg:s,hud:pills([['Steps'],['Order'],['Shapes']]),alt:'A robot follows steps to make toast. The steps become a flowchart',draw:function(t,q,$){var u=use(t,q,$),c=u.c,e=u.e;
  $('world').setAttribute('transform','translate(0 0)');var F0=c('fc')-.4,Q0=c('q1')-.5;u.op('kit',t<F0+.6?1:0);u.op('flow',Math.min(P(t,F0,.6),t<Q0+.6?1:0));u.op('bell',P(t,Q0,.6));
  u.op('cmd',W(t,c('hook')+.8,c('alg')-.2));u.op('huh',W(t,c('hook')+3.2,c('alg')-.2));var bl=(t%3.1)>2.95?1:9;u.at('ey1','r',bl);u.at('ey2','r',bl);
  u.op('card',P(t,c('alg'),.5));['s1','s2','s3','s4'].forEach(function(k,i){u.op('st'+i,P(t,c(k)-.1,.35));u.at('sb'+i,'fill',t>c(k)-.1&&t<(['s2','s3','s4','order'].map(c)[i])-.1?'#FFE3C2':'#F2F7FC')});
  var o=c('order'),bx=800,by=446,y=0,k1=P(t,c('s1')+.3,1),k2=P(t,c('s2')+.4,.5),k4=P(t,c('s4')+.3,1.1),done=t>c('s4')-.3;
  if(t<o){var p=along([[770,446],[770,250],[940,250],[940,350]],k1),z=along([[940,300],[940,220],[1175,220],[1175,444]],k4);if(done){bx=z[0];by=t<c('s4')+.3?L(380,300,P(t,c('s4')-.3,.25)):z[1]}else{bx=p[0];by=p[1]+50*k2}}else{bx=770;by=446}
  u.tr('bread','translate('+bx+' '+by+') scale(.92)');u.at('brd','fill',done&&t<o?'#C98A4B':'#F3DDB3');
  var lv=t<o?k2*(1-P(t,c('s4')-.35,.15)):P(t,o+2.4,.4);u.tr('lever','translate(0 '+(74*lv)+')');u.op('bad',t<o?0:P(t,o+3.4,.3));u.tr('arm2','rotate('+(-60*Math.max(W(t,c('s1')+.2,c('s2')+1.4),W(t,c('s4'),e('s4')+.5),W(t,o+1.8,o+4)))+' 83 50)');
  u.op('n1',Math.max(.16*P(t,c('fc')+.4,.6),P(t,c('sh1')+.2,.5)));u.op('n2',Math.max(.16*P(t,c('fc')+.4,.6),P(t,c('sh2')+.2,.5)));u.op('n3',Math.max(.16*P(t,c('fc')+.4,.6),P(t,c('sh3')+.2,.5)));u.op('n4',Math.max(.16*P(t,c('fc')+.4,.6),P(t,c('sh4')+.2,.5)));
  var a=c('ask'),pt=along([[96,250],[324,268],[470,190],[494,190]],P(t,a-.3,1.2));if(t>a+1.6)pt=along([[640,320],[640,453]],P(t,a+1.7,.7));if(t>a+3)pt=along([[560,453],[458,453],[458,190],[494,190]],P(t,a+3,1.2));if(t>c('ask2')+.4)pt=along([[786,190],[955,262]],P(t,c('ask2')+.4,.7));if(t>c('ask2')+1.6)pt=along([[955,262],[1184,262]],P(t,c('ask2')+1.6,.8));u.at('tok','cx',pt[0]);u.at('tok','cy',pt[1]);u.op('tok',P(t,a-.3,.3));
  u.op('ding',W(t,c('q1')+.8,e('q1')+1));ringAt(u,5);var r=P(t,c('q2')+.1,.4);u.op('o0',1-.8*r);u.op('o1',1-.8*r);u.op('yn',r);
  hud(u,$,[BLUE,ORG,GRN],[[[c('alg'),o-.1]],[[o,F0]],[[c('fc'),Q0],[c('q2'),c('end')]]])}}};

/* ================= A1.4 ================= */
FILM['a1-4']=function(){
 var s='',i,X=690,Y=70,Z=92;s+=R(X,Y,Z*6,Z*5,10,'#fff','stroke="#CFE0F2" stroke-width="4"');for(i=1;i<6;i++)s+=lines('M'+(X+i*Z)+' '+Y+'v'+Z*5,'#CFE0F2',3);for(i=1;i<5;i++)s+=lines('M'+X+' '+(Y+i*Z)+'h'+Z*6,'#CFE0F2',3);
 s+=lines('M0 0','#FFB347',12,'data-id="trail" stroke-dasharray="4 20"');
 s+='<path transform="translate('+(X+5.5*Z)+' '+(Y+2.5*Z)+')" d="M0 -36l11 23l25 4l-18 18l4 25l-22 -12l-22 12l4 -25l-18 -18l25 -4z" fill="'+GOLD+'"/>';
 s+=g('car',R(-31,-31,62,62,14,BLUE)+R(-38,-24,10,20,4,INK)+R(28,-24,10,20,4,INK)+R(-38,6,10,20,4,INK)+R(28,6,10,20,4,INK)+'<path d="M0 -24l16 24h-32z" fill="#fff"/>');
 s+=T(92,74,'The program',30,{a:'start',f:'#1F4D78'})+R(86,96,400,360,20,'#E9EEF5');
 [['b0','when it starts','#5B6470'],['b1','forward 2',BLUE],['b2','turn left','#7A4FB5'],['b3','forward 3',BLUE]].forEach(function(b,i){s+=blk(b[0],110,116+i*82,i?300:330,b[1],b[2],66)});
 s+='<rect data-id="hi" x="102" width="316" height="82" rx="16" fill="none" stroke="'+ORG+'" stroke-width="7"/>'+g('ok1',lines('M438 230l14 16l28 -36',GRN,11))+g('no2',lines('M440 292l36 36M476 292l-36 36','#B3261E',11))+
  g('bugt',R(86,478,540,96,18,'#FBE0DD')+T(112,518,'Bug: a mistake in the code',29,{a:'start',f:'#8C1D18'})+T(112,556,'Debug: find it and fix it',29,{a:'start',f:'#8C1D18'}))+
  g('note',R(86,478,460,90,14,'#FFF3CC','stroke="'+GOLD+'" stroke-width="4"')+T(110,534,'Drive to the star, then stop.',30,{a:'start',f:'#5C4300'}))+g('bang',T(0,0,'!',70,{f:'#B3261E'}))+g('yay',T(966,50,'It works!',44,{f:GRN}));
 return {svg:s,hud:pills([['Trace'],['Fix'],['Test']]),alt:'A robot on a grid misses a star. Tracing the code finds the wrong turn',draw:function(t,q,$){var u=use(t,q,$),c=u.c,e=u.e;$('world').setAttribute('transform','');
  var pr=0,dir=-1,h=c('hook'),a;
  if(t<c('tr')-.2){a=t-h-2.6;pr=a<1.3?C(a/1.3,0,1):a<2?1+(a-1.3)/.7:2+C((a-2)/1.6,0,1)}
  else if(t<c('test')-.1){pr=P(t,c('t1')+.2,1.6)+P(t,c('t2')+.2,.8);if(t>c('fix')+1.9){dir=1;pr=1+P(t,c('fix')+2.3,.8)}}
  else{dir=1;a=t-c('test')-1.6;pr=a<1.3?C(a/1.3,0,1):a<2?1+(a-1.3)/.7:2+C((a-2)/1.6,0,1)}
  var fw=C(pr,0,1),tn=C(pr-1,0,1),gx=C(pr-2,0,1)*(dir<0?2.65:3),x0=X+2.5*Z,y0=Y+4.5*Z,x=x0+dir*gx*Z,y=y0-2*Z*fw;
  u.tr('car','translate('+x+' '+y+') rotate('+(90*dir*tn)+')');u.at('trail','d','M'+x0+' '+y0+'V'+y+'H'+x);
  var mis=t>h+2&&t<c('tr')-.2&&pr>=2.98;u.op('bang',mis?1:0);u.tr('bang','translate('+(x+6)+' '+(y-50)+')');
  u.tx('x-b2',t>c('fix')+1.9?'turn right':'turn left');
  var hi=-1;if(t<c('miss')&&t>h+2.6)hi=pr<1?1:pr<2?2:3;if(t>c('t1')&&t<c('t2'))hi=1;if(t>=c('t2')&&t<c('test'))hi=2;if(t>c('test')+1.6&&pr<3)hi=pr<1?1:pr<2?2:3;u.op('hi',hi<0?0:1);if(hi>=0)u.at('hi','y',108+hi*82);
  u.op('ok1',W(t,e('t1')-1,c('test')));u.op('no2',W(t,c('t2')+1.4,c('fix')+1.9));u.sh('bugt',c('bug')+.2,c('tr')+.2);u.op('note',P(t,c('com')+.6,.5));u.op('yay',P(t,c('yes'),.3));
  hud(u,$,[BLUE,ORG,GRN],[[[c('tr'),c('fix')],[c('end'),1e9]],[[c('fix'),c('test')]],[[c('test'),c('com')]]])}}};

/* ================= A2.1 ================= */
FILM['a2-1']=function(){
 var s='',X=function(v){return 150+v*980/1023};
 s+=g('room',R(-40,-40,1360,700,0,'#FFF8EC','data-id="air"')+R(-40,390,1360,300,0,'#E9DCC8')+
  g('sun','<circle cx="150" cy="120" r="62" fill="#FFB347"/>'+[0,45,90,135,180,225,270,315].map(function(a){return '<path d="M150 38V14" transform="rotate('+a+' 150 120)" stroke="#FFB347" stroke-width="12" stroke-linecap="round"/>'}).join(''))+
  g('sensor',R(410,180,130,130,16,INK)+'<circle cx="475" cy="245" r="38" fill="#C0392B" stroke="#fff" stroke-width="5"/>'+T(475,352,'heat sensor',30))+
  lines('M540 245H640','#5E7FA8',8)+R(640,190,150,110,12,'#2B3947','data-id="cpu" stroke="#8FA3BA" stroke-width="4"')+T(715,254,'code',32,{f:'#fff'})+lines('M790 245H930','#5E7FA8',8)+
  R(1022,250,18,140,6,'#5B6470')+R(960,380,142,16,8,'#5B6470')+'<circle cx="1031" cy="205" r="122" fill="#fff" stroke="#8A94A3" stroke-width="9"/>'+g('blades',[0,120,240].map(function(a){return '<path d="M0 0C-52 -36 -44 -104 0 -106C36 -98 28 -34 0 0z" transform="rotate('+a+')" fill="'+BLUE+'"/>'}).join('')+'<circle r="19" fill="'+NAVY+'"/>','translate(1031 205)')+
  '<circle data-id="sig" r="16" fill="#FFB347" stroke="#fff" stroke-width="5"/>'+g('fan',T(1190,120,'ON',46,{f:GRN,id:'x-fan'})));
 s+=g('scale',R(60,420,1160,170,20,'#fff','stroke="#CFE0F2" stroke-width="4"')+R(150,500,980,26,13,'#E9EEF5')+'<rect data-id="bar" x="150" y="500" height="26" rx="13" fill="'+ORG+'"/>'+T(150,566,'0',28)+T(1130,566,'1023',28)+
  g('thr',lines('M'+X(600)+' 470V545',NAVY,8)+R(X(600)-96,432,192,44,10,NAVY)+T(X(600),464,'threshold 600',25,{f:'#fff'}))+g('need','<circle cy="513" r="24" fill="'+ORG+'" stroke="#fff" stroke-width="5"/>'+T(0,582,'450',34,{f:'#A3460B',id:'x-val'})));
 s+=g('two',R(-40,-40,1360,700,0,'#F2F7FC')+g('dg',R(80,50,520,490,24,'#fff','stroke="'+BLUE+'" stroke-width="5"')+T(340,118,'Digital',46,{f:'#1F4D78'})+R(280,170,120,210,20,'#C9D2DC')+g('tog',R(296,190,88,84,14,'#fff'))+T(340,470,'1  on',56,{id:'x-dig'}))+
  g('an',R(680,50,520,490,24,'#fff','stroke="'+ORG+'" stroke-width="5"')+T(940,118,'Analog',46,{f:'#A3460B'})+'<circle cx="940" cy="275" r="102" fill="#C9D2DC"/>'+g('knob',R(932,185,16,56,8,ORG))+T(940,470,'512',56,{id:'x-ana'})))+ring(1200,350);
 return {svg:s,hud:pills([['Sensor'],['Number'],['Threshold']]),alt:'A heat sensor sends a number to code, and the code turns a fan on or off',draw:function(t,q,$){var u=use(t,q,$),c=u.c,e=u.e;$('world').setAttribute('transform','');
  u.sh('two',c('dig')-.4,c('num')-.2,.5);u.op('dg',P(t,c('dig')-.2,.4));u.op('an',P(t,c('ana')-.1,.5));
  var on=Math.floor(t/1.4)%2==0;u.tr('tog','translate(0 '+(on?0:86)+')');u.tx('x-dig',on?'1  on':'0  off');var kn=Math.round(512+511*Math.sin((t-c('ana'))*.9));u.tr('knob','rotate('+((kn-512)/512*130)+' 940 275)');u.tx('x-ana',''+kn);
  var v=300;if(t<c('sen'))v=L(300,820,P(t,.8,2.6));else if(t<c('num'))v=820;else if(t<c('thr'))v=L(250,820,P(t,c('num')+4,3.4));else if(t<c('use'))v=820;else if(t<c('use2'))v=L(820,350,P(t,c('use')+1.8,1.4));else if(t<c('q1'))v=L(350,800,P(t,c('use2')-.1,1.3));else v=L(800,450,P(t,c('q1')+1,1));v=Math.round(v);
  var hide=t>c('q1')+.8&&t<c('q2'),f=v>600&&!hide;u.op('sun',.25+.75*v/1023);u.at('air','fill',v>600?'#FFEBD2':'#F4F8FC');
  /* the fan angle is added up, so it speeds up and slows down smoothly */
  var ang=0;[[c('hook')+2.4,c('num')],[c('num')+5.96,c('use')+2.5],[c('use2')+.8,c('q1')+1.4]].forEach(function(r){ang+=Math.max(0,Math.min(t,r[1])-r[0])*430});u.tr('blades','translate(1031 205) rotate('+ang+')');
  u.tx('x-fan',f?'ON':'OFF');u.at('x-fan','fill',f?GRN:'#8C1D18');u.op('fan',hide?0:P(t,c('hook')+2.2,.3));
  u.op('scale',P(t,c('num')-.1,.5));u.at('bar','width',X(v)-150);u.tr('need','translate('+X(v)+' 0)');u.tx('x-val',''+v);u.op('thr',P(t,c('thr')+3,.4));u.at('cpu','fill',t>c('thr')&&t<c('q1')?ORG:'#2B3947');
  var sg=((t*.55)%1);u.op('sig',t>c('sen')+.4&&t<c('dig')||t>c('num')&&!hide?1:0);var sp=along([[545,245],[635,245]],sg);u.at('sig','cx',sp[0]);u.at('sig','cy',245);u.at('sensor','transform','');ringAt(u,5);
  hud(u,$,[BLUE,ORG,GRN],[[[c('sen'),c('dig')-.3]],[[c('num'),c('thr')-.1]],[[c('thr'),c('end')]]])}}};

/* ================= A2.2 ================= */
FILM['a2-2']=function(){
 var s='';
 s+=g('alarm',R(-40,-40,1360,700,0,'#F2F7FC')+R(-40,-40,1360,80,0,'#C3CCD6')+R(480,40,320,86,30,'#fff','stroke="#8A94A3" stroke-width="5"')+'<circle data-id="red" cx="640" cy="96" r="17" fill="#E53935"/>'+g('bw',lines('M440 70q-34 36 -14 84M400 50q-54 60 -22 128M840 70q34 36 14 84M880 50q54 60 22 128',ORG,9))+
  g('smoke',[[560,470,60],[640,430,76],[720,480,58],[640,350,54],[590,290,38],[690,300,42]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+p[2]+'" fill="#AEB8C4" opacity=".55"/>'}).join(''))+'<path d="M640 480q62 56 24 110q-12 14 -48 0q-44 -48 24 -110z" fill="#F28C28"/>');
 s+=g('trio',R(-40,-40,1360,700,0,'#F2F7FC')+[['light',220],['sound',640],['movement',1060]].map(function(a,i){return g('k'+i,R(a[1]-170,110,340,380,24,'#fff','stroke="'+[BLUE,ORG,GRN][i]+'" stroke-width="5"')+T(a[1],440,a[0],42,{f:[BLUE,'#A3460B',GRN][i]}))}).join('')+g('i0','<path d="M182 300v-60a38 38 0 0 1 76 0v60z" fill="#FF5A4A"/>'+lines('M204 300v56M236 300v40','#8A94A3',8)+lines('M220 176v-24M160 200l-18 -18M280 200l18 -18','#FF5A4A',9))+g('i1','<circle cx="640" cy="260" r="62" fill="'+INK+'"/><circle cx="640" cy="260" r="16" fill="#8A94A3"/>'+lines('M724 224q22 36 0 72M752 204q38 56 0 112',ORG,9))+g('i2',R(1000,250,120,90,12,BLUE)+g('ia',R(1048,172,24,118,12,'#fff','stroke="'+NAVY+'" stroke-width="5"'))+'<circle cx="1060" cy="278" r="12" fill="'+NAVY+'"/>'));
 s+=g('lab',R(-40,-40,1360,700,0,'#F2F7FC')+g('m',mb('m'),'translate(270 230) scale(1.15)')+g('msg',R(120,430,300,84,16,'#fff','stroke="'+ORG+'" stroke-width="4"')+T(270,484,'send 1',38,{f:'#A3460B',id:'x-msg'}))+
  g('L',lines('M443 230H690V352H772V284','#C0392B',8)+lines('M443 330H650V400H828V284','#333C48',8)+'<circle data-id="halo" cx="800" cy="160" r="120" fill="#FF5A4A" opacity=".25"/>'+g('bulb','<path data-id="cap" d="M746 210v-54a54 54 0 0 1 108 0v54z" fill="#FF5A4A"/>'+R(738,206,124,20,6,'#B3261E')+lines('M772 226V330M828 226V286','#8A94A3',9),'')+T(950,170,'LED',50,{a:'start'})+g('bk',T(950,232,'Backwards: no light',29,{a:'start',f:'#8C1D18'}))+g('lg',T(950,232,'long leg, short leg',29,{a:'start',f:'#5B6470'})))+
  g('B',lines('M443 230H700','#C0392B',8)+'<circle cx="790" cy="230" r="92" fill="'+INK+'"/><circle cx="790" cy="230" r="22" fill="#8A94A3"/>'+g('w1',lines('M906 180q30 50 0 100M944 150q50 80 0 160',ORG,10))+T(1030,244,'Buzzer',50,{a:'start'})+g('notes',[0,1,2,3,4].map(function(i){return '<rect data-id="nt'+i+'" x="'+(640+i*110)+'" y="'+[460,430,400,430,370][i]+'" width="'+[90,90,90,50,96][i]+'" height="30" rx="10" fill="#C9D2DC"/>'}).join('')))+
  g('S',lines('M443 230H700','#C0392B',8)+R(700,190,190,150,18,BLUE)+g('hn',R(779,64,32,200,16,'#fff','stroke="'+NAVY+'" stroke-width="6"'))+'<circle cx="795" cy="250" r="20" fill="'+NAVY+'"/>'+lines('M655 250A140 140 0 0 1 935 250','#CFE0F2',6,'data-id="arc"')+g('deg',T(560,262,'0°',32)+T(795,46,'90°',32)+T(1035,262,'180°',32))+T(795,430,'Servo',50,{id:'x-sv'})+T(795,484,'',34,{f:'#5B6470',id:'x-sn'})));
 s+=g('gate',R(-40,-40,1360,700,0,'#DCE7F2')+R(-40,500,1360,160,0,'#8A94A3')+R(300,330,70,180,8,'#5B6470')+R(280,280,110,90,14,BLUE)+g('bar2',R(335,308,440,34,12,'#fff','stroke="#C0392B" stroke-width="6"')+[0,1,2].map(function(i){return R(430+i*120,311,56,28,0,'#C0392B')}).join(''))+g('auto',R(820,400,190,80,24,ORG)+R(860,352,110,60,18,'#A9D3EA')+'<circle cx="865" cy="488" r="26" fill="'+INK+'"/><circle cx="965" cy="488" r="26" fill="'+INK+'"/>')+g('pick',T(850,110,'Standard servo',48,{f:GRN})))+ring(1190,90);
 return {svg:s,hud:pills([['Light'],['Sound'],['Movement']]),alt:'A small computer board controls a light, a buzzer, and motors',draw:function(t,q,$){var u=use(t,q,$),c=u.c,e=u.e;$('world').setAttribute('transform','');
  var A=c('out')-.4,B=c('led')-.4,G=c('q1')-.4,slow=(t%1.2)<.6;u.op('alarm',t<A+.5?1:0);u.op('trio',Math.min(P(t,A,.5),t<B+.5?1:0));u.op('lab',Math.min(P(t,B,.5),t<G+.5?1:0));u.op('gate',P(t,G,.5));
  u.at('red','fill',slow?'#E53935':'#7A2A27');u.at('bw','opacity',slow?1:.3);u.tr('smoke','translate('+(8*Math.sin(t))+' '+(-14*((t*.4)%1))+')');
  [.62,.76,.88].forEach(function(f,i){u.op('k'+i,Math.max(.3*P(t,A+.2,.4),P(t,u.f('out',f),.3)));u.op('i'+i,P(t,u.f('out',f),.3))});u.tr('ia','rotate('+(50*Math.sin(t*2))+' 1060 278)');
  var bz=c('buz')-.3,sv=c('ser')-.3;u.op('L',t<bz?1:0);u.op('B',t>=bz&&t<sv?1:0);u.op('S',t>=sv?1:0);
  var w=c('way'),back=t>w+3.4,k=P(t,w+2.6,.8),lit=!back&&t<w+2.6?(t<u.f('led',.85)||t>w?t>u.f('led',.35):false):false;u.tr('bulb','translate(800 0) scale('+(1-2*k)+' 1) translate(-800 0)');u.at('cap','fill',lit?'#FF5A4A':'#7A3A36');u.op('halo',lit?.25:0);u.op('bk',back?1:0);u.op('lg',t>w&&t<w+2.6?1:0);
  u.tx('x-msg',t<bz?(t>u.f('led',.8)&&t<w?'send 0':'send 1'):t<sv?'play a tone':t<c('std')?'move!':t<c('con')?'angle':'keep spinning');u.at('msg','opacity',1);
  var n=Math.floor((t-bz-.8)/.75)%5;for(var i=0;i<5;i++)u.at('nt'+i,'fill',i==n?ORG:'#C9D2DC');u.at('w1','opacity',.35+.65*((t*2)%1<.5));
  var an=0,sd=c('std');if(t>sd)an=-90;if(t>sd+1)an=L(-90,0,P(t,sd+1,.8));if(t>sd+2.8)an=L(0,90,P(t,sd+2.8,.8));if(t<sd)an=30*Math.sin((t-sv)*2.2)*P(t,sv,.5)-90*P(t,sd-.8,.8);var co=t>c('con')-.1;if(co)an=90+(t-c('con'))*200;u.tr('hn','rotate('+an+' 795 250)');u.op('deg',t>sd-.3&&!co?1:0);u.op('arc',t>sd-.3&&!co?1:0);u.tx('x-sv',co?'Continuous servo':t>sd-.2?'Standard servo':'Servo');u.tx('x-sn',co?'keeps spinning':t>sd+3.4?'holds still':'');
  leds(u,'m','heart',false);
  var up=P(t,c('q2')+.2,1.2);u.tr('bar2','rotate('+(-52*up)+' 335 325)');u.tr('auto','translate('+(-760*P(t,c('q2')+1.8,2.6))+' 0)');u.op('pick',up);ringAt(u,5);
  hud(u,$,[BLUE,ORG,GRN],[[[u.f('out',.62),u.f('out',.76)],[c('led'),bz]],[[u.f('out',.76),u.f('out',.88)],[c('buz'),sv]],[[u.f('out',.88),B],[c('ser'),G],[c('q2'),c('end')]]])}}};

/* ================= A2.3 ================= */
FILM['a2-3']=function(){
 var s=R(-40,-40,1360,700,0,'#F2F7FC');
 s+=g('others',[[470,470],[640,470],[810,470]].map(function(p,i){return g('ot'+i,mb('z'+i),'translate('+p[0]+' '+p[1]+') scale(.42)')+R(p[0]-62,p[1]+58,124,36,18,'#fff','stroke="#8A94A3" stroke-width="3"')+T(p[0],p[1]+85,'group '+[3,9,4][i],24,{f:'#5B6470'})}).join(''));
 s+=g('waves',[0,1,2].map(function(i){return '<circle data-id="wv'+i+'" cx="250" cy="230" fill="none" stroke="'+BLUE+'" stroke-width="7"/>'}).join(''));
 s+=g('A',mb('a'),'translate(230 240) scale(1.1)')+g('B',mb('b'),'translate(1050 240) scale(1.1)')+
  g('role',T(230,70,'Sender',38,{f:'#1F4D78'})+T(1050,70,'Receiver',38,{f:GRN}))+
  g('ga',R(140,396,180,54,27,BLUE)+T(230,434,'group 7',32,{f:'#fff'}))+g('gb',R(960,396,180,54,27,BLUE,'data-id="gbr"')+T(1050,434,'group 7',32,{f:'#fff',id:'x-gb'}))+
  g('ball','<circle r="36" fill="#FFB347" stroke="#fff" stroke-width="6"/>'+T(0,14,'5',42))+
  g('box',R(-150,0,300,170,16,'#fff','stroke="'+ORG+'" stroke-width="6"')+R(-150,0,300,54,16,ORG)+T(0,40,'score',36,{f:'#fff'})+g('val',T(0,140,'5',76,{id:'x-v'})),'translate(640 400)')+g('plus',T(868,510,'+ 1',58,{f:'#A3460B'}))+g('stop',lines('M610 200l60 60M670 200l-60 60','#B3261E',14))+ring(640,90);
 return {svg:s,hud:pills([['Radio'],['Group'],['Variable']]),alt:'One small computer board sends a number by radio to another',draw:function(t,q,$){var u=use(t,q,$),c=u.c,e=u.e;$('world').setAttribute('transform','');
  u.op('role',P(t,c('rad')+1,.4));var qq=t>c('q1')-.2;u.op('others',W(t,c('grp')+.3,c('var')-.1));u.op('ga',P(t,c('grp')+3.4,.4));u.op('gb',P(t,c('grp')+3.4,.4));u.tx('x-gb',qq?'group 8':'group 7');u.at('gbr','fill',qq?ORG:BLUE);
  var S=[[u.f('rad',.35),0],[c('only')+.4,0],[c('var')+.2,0],[c('q2')+.1,1]],bv=0,bx=0,wv=0,got=false;S.forEach(function(z){var k=(t-z[0])/2;if(k>0&&k<1){bx=z[1]?L(400,590,E(k)):L(400,880,E(k));bv=z[1]?1-P(t,z[0]+1.4,.5):1;}if(t>z[0]&&t<z[0]+2.6)wv=t-z[0];if(!z[1]&&t>z[0]+1.9)got=true});
  u.op('ball',bv);u.tr('ball','translate('+bx+' 230)');u.op('waves',wv?1:0);for(var i=0;i<3;i++){var r=Math.max(0,wv-i*.45)*400;u.at('wv'+i,'r',r);u.at('wv'+i,'opacity',r?C(1-r/900,0,.6):0)}
  leds(u,'a','five',t>u.f('rad',.3));leds(u,'b','five',got&&t<c('q1')-.2||t>c('end')+.8);
  u.op('box',W(t,c('var')+2,c('q1')-.2));var six=t>u.f('chg2',.55);u.tx('x-v',six?'6':t>c('var')+4.4?'5':'');u.op('plus',W(t,c('chg2'),c('q1')-.3));var pu=W(t,u.f('chg2',.55),u.f('chg2',.55)+.5,.2);u.tr('val','translate(0 '+(-12*pu)+')');
  u.op('stop',W(t,c('q2')+1.3,c('end')-.1));ringAt(u,5);if(t>c('end')+.2){u.tx('x-gb','group 7');u.at('gbr','fill',BLUE)}
  hud(u,$,[BLUE,ORG,GRN],[[[c('rad'),c('grp')]],[[c('grp'),c('var')],[c('q2'),c('end')]],[[c('var'),c('q1')-.2]]])}}};

/* ================= Hummingbird ================= */
FILM['hb-outputs']=function(){
 var s=R(-40,-40,1360,700,0,'#F2F7FC');
 function port(id,x,y,n){return g(id,R(x-26,y-22,52,44,8,'#fff','data-id="'+id+'r" stroke="#8A94A3" stroke-width="4"')+T(x,y+11,n,30))}
 s+=g('wl',lines('M250 210H330V250H414','#C0392B',9,'data-id="wireL"')+g('ledp','<circle data-id="hl" cx="190" cy="180" r="84" fill="#FF5A4A" opacity=".25"/><path data-id="lc" d="M152 214v-38a38 38 0 0 1 76 0v38z" fill="#FF5A4A"/>'+R(146,210,88,16,5,'#B3261E')+T(190,274,'LED',32)))+
  g('wt',lines('M250 430H414','#7A4FB5',9)+'<path data-id="tc" d="M150 450v-46a44 44 0 0 1 88 0v46z" fill="#fff" stroke="#5B6470" stroke-width="4"/>'+[['#E53935',140],['#43A047',194],['#1E88E5',248]].map(function(k){return '<circle cx="'+k[1]+'" cy="486" r="14" fill="'+k[0]+'"/>'}).join('')+T(194,546,'tri-color LED',30))+
  g('wp',lines('M866 180H1010','#D9A400',9)+R(1010,140,110,86,12,BLUE)+g('ph',R(1053,60,24,120,12,'#fff','stroke="'+NAVY+'" stroke-width="5"'))+'<circle cx="1065" cy="170" r="13" fill="'+NAVY+'"/>'+T(1065,268,'position servo',30))+
  g('wr',lines('M866 420H1010','#D9A400',9)+R(1010,380,110,86,12,BLUE)+g('rh','<circle cx="1065" cy="410" r="54" fill="'+INK+'"/><path d="M1065 362v96M1017 410h96" stroke="#8A94A3" stroke-width="10"/><circle cx="1065" cy="410" r="12" fill="#fff"/>')+T(1065,522,'rotation servo',30));
 s+=R(396,120,488,420,30,'#1F6B4F')+T(640,520,'Hummingbird board',28,{f:'#fff'})+T(470,172,'LED',26,{f:'#fff'})+port('L1',440,206,1)+port('L2',440,262,2)+port('L3',440,318,3)+T(486,392,'Tri-color',26,{f:'#fff'})+port('T1',440,430,1)+port('T2',440,482,2)+T(808,156,'Servos',26,{f:'#fff'})+[0,1,2,3].map(function(i){return port('S'+i,840,196+i*76,i+1)}).join('')+T(640,436,'Sensors',26,{f:'#fff'})+port('N1',580,470,1)+port('N2',640,470,2)+port('N3',700,470,3)+R(540,140,200,22,8,INK);
 s+=g('mbit',mb('h'),'translate(640 270) scale(.78)')+g('bat',R(520,560,240,46,10,'#5B6470')+T(640,592,'battery pack',26,{f:'#fff'})+lines('M640 560V542','#333C48',9));
 s+=g('code2',R(510,30,260,74,14,'#fff','stroke="'+ORG+'" stroke-width="5"')+T(640,78,'LED port 2',36,{f:'#A3460B'}))+
  g('sens',R(-40,-40,1360,700,0,'#F2F7FC','opacity=".9"')+T(640,206,'Sensors',46)+R(300,232,680,170,22,'#fff','stroke="'+BLUE+'" stroke-width="5"')+['light','distance','sound','dial'].map(function(n,i){return T(385+i*170,376,n,30)}).join('')+'<circle cx="385" cy="300" r="26" fill="#FFB347"/>'+lines('M385 258v-12M385 354v-12M343 300h-12M439 300h-12','#FFB347',8)+R(515,280,80,44,8,INK)+'<circle cx="537" cy="302" r="13" fill="#8FA3BA"/><circle cx="573" cy="302" r="13" fill="#8FA3BA"/>'+lines('M700 300v0M715 280q14 20 0 40M735 264q28 36 0 72',BLUE,9)+'<circle cx="890" cy="300" r="36" fill="#C9D2DC"/>'+R(886,268,8,28,4,ORG))+g('empty',T(640,70,'',10)+T(250,80,'No light!',40,{f:'#8C1D18'}))+T(1240,596,'Drawing only. Your board may look different.',20,{a:'end',f:'#5B6470',w:600})+ring(1216,310);
 return {svg:s,hud:pills([['Board'],['Ports'],['Parts']]),alt:'A micro:bit slides into a larger board. Lights and motors plug into numbered ports',draw:function(t,q,$){var u=use(t,q,$),c=u.c,e=u.e;$('world').setAttribute('transform','');
  var dn=P(t,c('slide')+.3,1.4);u.tr('mbit','translate(640 '+L(80,270,dn)+') scale('+L(.6,.78,dn)+')');leds(u,'h','heart',t>u.f('slide',.85)&&t<c('port'));u.op('bat',P(t,u.f('slide',.55),.5));
  var Q=t>c('q1')-.2,m=c('match'),all=W(t,c('port')+1,m-.1);['L1','L2','L3','T1','T2','S0','S1','S2','S3','N1','N2','N3'].forEach(function(k){u.at(k+'r','fill',all>.5?'#FFE3C2':'#fff')});if(t>=m&&t<c('led')||Q)u.at('L2r','fill','#FFB347');
  var l1=P(t,m+1.6,.5),w=Math.max(l1,0);u.op('wl',w);u.at('wireL','d',Q?'M250 210H414':'M250 210H330V262H414');var ld=c('led'),br=t>m+4&&t<ld?1:t>=ld&&t<c('tri')?.55+.45*Math.sin((t-ld)*2):t>=c('tri')&&!Q?1:0;if(Q)br=0;u.at('hl','opacity',.3*br);u.at('lc','fill',br>.05?'rgb('+Math.round(L(120,255,br))+','+Math.round(L(50,90,br))+','+Math.round(L(46,74,br))+')':'#7A3A36');
  u.op('code2',Math.max(W(t,m+3,ld),W(t,c('q1')+3,c('end')-.1)));u.op('wt',W(t,c('tri')-.1,1e9));u.at('tc','fill',['#E53935','#43A047','#1E88E5'][Math.floor(t/.9)%3]);u.op('wp',P(t,c('ps')-.1,.4));u.op('wr',P(t,c('rs')-.1,.4));
  u.tr('ph','rotate('+(-60+120*P(t,c('ps')+1,.8))+' 1065 170)');u.tr('rh','rotate('+((t-c('rs'))*170)+' 1065 410)');u.sh('sens',c('sen'),c('q1')-.3);u.op('empty',W(t,c('q2')+.3,c('end')-.1));ringAt(u,5);
  hud(u,$,[BLUE,ORG,GRN],[[[c('hook')+2.4,c('port')]],[[c('port'),c('led')],[c('q2'),c('end')]],[[c('led'),c('q1')-.3]]])}}};

/* ================= Box Rover ================= */
FILM['box-rover']=function(){
 var s='';
 s+=g('house',R(-40,-40,1360,700,0,'#FFF8EC')+R(-40,420,900,260,0,'#C98A4B')+R(-40,420,900,16,0,'#8A5400')+R(860,490,150,200,0,'#C98A4B')+R(860,490,150,14,0,'#8A5400')+R(1010,560,310,140,0,'#C98A4B')+R(1010,560,310,14,0,'#8A5400')+R(36,150,170,150,10,'#A9D3EA','stroke="#fff" stroke-width="14"')+
  g('vac',g('beam','<path d="M74 0L52 78H112L96 0z" fill="'+BLUE+'" opacity=".5"/>')+R(-110,-46,220,46,20,INK)+R(-86,-62,172,24,12,'#3A4654')+'<circle data-id="lamp" cx="60" cy="-50" r="8" fill="#7CE0A0"/><circle cx="-64" cy="-4" r="14" fill="#5B6470"/><circle cx="40" cy="-4" r="14" fill="#5B6470"/>')+
  g('th',R(-170,-250,340,130,24,'#fff','stroke="'+ORG+'" stroke-width="5"')+'<circle cx="10" cy="-100" r="11" fill="#fff" stroke="'+ORG+'" stroke-width="4"/><circle cx="22" cy="-78" r="7" fill="#fff" stroke="'+ORG+'" stroke-width="4"/>'+T(0,-198,'Floor ahead?',36)+T(0,-146,'Yes',44,{f:GRN,id:'x-a'})));
 s+=g('cyc','<g transform="translate(0 -44)">'+R(330,70,620,300,26,'#fff','stroke="#CFE0F2" stroke-width="5"')+AH+[['Sense',460,BLUE],['Think',640,ORG],['Act',820,GRN]].map(function(k,i){return '<circle data-id="cy'+i+'" cx="'+k[1]+'" cy="180" r="66" fill="'+k[2]+'"/>'+T(k[1],191,k[0],32,{f:'#fff'})}).join('')+arrow('M530 180H560')+arrow('M710 180H740')+arrow('M820 252V310H460V262')+'</g>');
 s+=g('field',R(-40,-40,1360,700,0,'#EAF2FA')+R(-40,470,1360,200,0,'#C3CCD6')+
  g('rv',R(420,230,430,180,14,'#D9A66B','stroke="#8A5400" stroke-width="6"')+lines('M420 320H850','#8A5400',3)+R(560,190,150,60,10,INK)+'<circle cx="510" cy="420" r="58" fill="'+INK+'"/><circle cx="510" cy="420" r="18" fill="#C9D2DC"/><circle cx="760" cy="420" r="58" fill="'+INK+'"/><circle cx="760" cy="420" r="18" fill="#C9D2DC"/>'+lines('M510 380v80M470 420h80','#8A94A3',7,'data-id="sp1"')+lines('M760 380v80M720 420h80','#8A94A3',7,'data-id="sp2"')+R(846,280,40,64,8,BLUE)+'<circle data-id="l1" cx="450" cy="262" r="17" fill="#7A6A3A"/><circle data-id="l2" cx="820" cy="258" r="17" fill="#7A6A3A"/>')+
  g('t0',T(1040,250,'sensor',40,{f:'#1F4D78'})+lines('M960 262L896 292',BLUE,6)+T(1040,204,'Sense',30,{f:BLUE}))+g('t1',T(635,96,'code',40,{f:'#A3460B'})+lines('M635 112V178',ORG,6)+T(635,50,'Think',30,{f:'#A3460B'}))+g('t2',T(210,410,'wheels, lights',40,{f:GRN})+lines('M348 398H440',GRN,6)+T(210,364,'Act',30,{f:GRN}))+
  g('loud',lines('M1040 200q40 60 0 120M1090 170q64 90 0 180M1140 140q90 120 0 240',BLUE,11)+T(1120,110,'LOUD!',50,{f:'#1F4D78'}))+g('an',R(80,70,250,70,35,BLUE)+T(205,117,'Senses sound',32,{f:'#fff'}))+g('an2',R(80,160,250,70,35,GRN)+T(205,207,'Flashes lights',32,{f:'#fff'})))+ring(640,90);
 return {svg:s,hud:pills([['Sense'],['Think'],['Act']]),alt:'A robot vacuum checks for the floor, decides, and turns around at the stairs',draw:function(t,q,$){var u=use(t,q,$),c=u.c,e=u.e;$('world').setAttribute('transform','');
  var F=c('rov')-.4;u.op('house',t<F+.6?1:0);u.op('field',P(t,F,.6));
  var x=L(150,430,P(t,0,c('sense')-.3>0?c('sense')-.3:1));x=L(x,790,P(t,u.f('act',.55),2.4));var tn=P(t,c('edge2')+1,.9),fl=tn>.5?-1:1;x=L(x,330,P(t,c('edge2')+2,3.2));u.tr('vac','translate('+x+' 416) scale('+(fl*Math.max(.12,Math.abs(1-2*tn)))+' 1)');
  var be=Math.max(W(t,c('sense')+.8,c('act')),W(t,c('edge')-.1,c('edge2')),t>c('loop')?.8:0);u.op('beam',be);var no=t>c('edge')-.1;u.op('th',Math.max(W(t,c('think')+.6,u.f('act',.85)),W(t,u.f('edge',.3),c('edge2')+1.4)));u.tr('th','translate('+Math.min(x,740)+' 330)');u.tx('x-a',no?'No!':t>c('act')+.8?'Yes':'?');u.at('x-a','fill',no?'#B3261E':GRN);u.at('lamp','fill',no&&t<c('loop')?'#FF5A4A':'#7CE0A0');
  u.sh('cyc',c('loop')+.2,F);var cy=Math.floor((t-u.f('loop',.5))/.62)%3;for(var i=0;i<3;i++)u.at('cy'+i,'opacity',t<u.f('loop',.5)||cy==i?1:.35);
  u.op('t0',W(t,u.f('rov',.36),c('q1')-.3));u.op('t1',W(t,u.f('rov',.58),c('q1')-.3));u.op('t2',W(t,u.f('rov',.75),c('q1')-.3));var ld=t>c('q1')+1,bl=ld&&t>c('q1')+1.6&&(t%1)<.5;u.op('loud',ld&&t<c('end')?1:0);u.at('loud','opacity',.6+.4*Math.sin(t*4));u.at('l1','fill',bl?'#FFE066':'#7A6A3A');u.at('l2','fill',bl?'#FFE066':'#7A6A3A');
  var go=t>u.f('rov',.75)&&t<c('q1')||t>c('end')+.3?t*120:0;u.tr('sp1','rotate('+go+' 510 420)');u.tr('sp2','rotate('+go+' 760 420)');u.op('an',W(t,c('q2'),1e9));u.op('an2',P(t,u.f('q2',.5),.3));if(t>c('end')){u.op('an',0);u.op('an2',0)}ringAt(u,5);
  var lp=u.f('loop',.5);hud(u,$,[BLUE,ORG,GRN],[[[c('sense'),c('think')],[c('edge'),u.f('edge',.3)],[lp,lp+.62],[u.f('rov',.36),u.f('rov',.58)],[c('q2'),u.f('q2',.5)],[c('end')+.8,c('end')+1.9]],[[c('think'),c('act')],[u.f('edge',.3),c('edge2')],[lp+.62,lp+1.24],[u.f('rov',.58),u.f('rov',.75)],[c('end')+1.7,c('end')+2.5]],[[c('act'),c('edge')],[c('edge2'),c('loop')-.1],[lp+1.24,lp+1.9],[u.f('rov',.75),c('q1')-.3],[u.f('q2',.5),c('end')],[c('end')+2.3,c('end')+3.4]]])}}};

/* ================= A3.1 ================= */
FILM['a3-1']=function(){
 var s=R(-40,-40,1360,700,0,'#F2F7FC'),i;s+=g('stage',R(560,60,320,470,24,'#fff','stroke="#CFE0F2" stroke-width="4"','')+'');
 function hand(id,fl){return g(id,'<g transform="scale('+fl+' 1)"><path d="M0 -92q26 0 26 28V40q0 44 -42 44t-42 -44V-6q0 -20 14 -20t14 20V-64q0 -28 30 -28z" fill="#C98A62" stroke="#8D5A3B" stroke-width="5"/></g>')}
 s+=g('hands',hand('h1',1)+hand('h2',-1)+g('pop',lines('M0 -130v-32M-50 -116l-20 -26M50 -116l20 -26',ORG,10)))+T(1010,500,'0 claps',50,{id:'x-n'});
 for(i=0;i<6;i++)s+=blk('k'+i,100,70+i*80,i%2?230:300,i%2?'wait':'clap',i%2?BLUE:'#7A4FB5',66);
 s+=g('br',[0,1,2].map(function(i){return lines('M430 '+(78+i*160)+'h22v128h-22',ORG,8)}).join('')+T(470,300,'same',38,{a:'start',f:'#A3460B'}));
 s+=g('many',[0,1,2,3].map(function(c){return [0,1,2,3,4,5,6,7,8,9].map(function(r){return R(90+c*112,64+r*48,r%2?70:96,36,7,r%2?BLUE:'#7A4FB5')}).join('')}).join('')+T(300,582,'40 blocks',40,{f:'#8C1D18'}));
 s+=g('rep','<path d="M84 150h400a14 14 0 0 1 14 14v52a14 14 0 0 1 -14 14h-346v176h346a14 14 0 0 1 14 14v34a14 14 0 0 1 -14 14h-400a14 14 0 0 1 -14 -14v-290a14 14 0 0 1 14 -14z" fill="'+GRN+'"/>'+T(100,202,'repeat',34,{a:'start',f:'#fff'})+R(226,164,84,52,26,'#fff')+T(268,202,'3',36,{id:'x-r'})+T(330,202,'times',34,{a:'start',f:'#fff'}));
 s+=g('def',R(80,60,440,270,18,'#E9EEF5')+R(80,60,440,66,18,ORG)+T(106,106,'applause means:',32,{a:'start',f:'#fff'})+blk('d1',116,142,300,'repeat 3 times',GRN,56)+blk('d2',146,204,220,'clap','#7A4FB5',52)+blk('d3',146,262,220,'wait',BLUE,52))+blk('one',80,390,440,'applause',ORG,80);
 s+=g('dance',R(-40,-40,1360,700,0,'#F2F7FC')+['step','step','turn','step','step','turn'].map(function(n,i){return g('w'+i,R(92+i*186,150,164,96,16,n=='turn'?ORG:BLUE)+T(174+i*186,212,n,40,{f:'#fff'}))}).join('')+g('grp',R(78,136,564,124,22,'none','stroke="'+GRN+'" stroke-width="8"')+R(636,136,564,124,22,'none','stroke="'+GRN+'" stroke-width="8"')+R(330,350,620,190,20,GRN)+T(364,410,'repeat 2 times',38,{a:'start',f:'#fff'})+['step','step','turn'].map(function(n,i){return R(364+i*186,434,170,78,14,n=='turn'?ORG:BLUE)+T(449+i*186,486,n,36,{f:'#fff'})}).join('')))+ring(1190,75);
 return {svg:s,hud:pills([['Repeats'],['Loop'],['One block']]),alt:'Six repeating blocks become one loop, and then one named block',draw:function(t,q,$){var u=use(t,q,$),c=u.c,e=u.e;$('world').setAttribute('transform','');u.op('stage',0);
  var a=c('long')-.2,b=c('loop')-.2,d=c('abs')-.2,Q=c('q1')-.4;
  /* clap times: three in the opening, then three each time the new code runs */
  var cl=[],h=u.f('hook',.46);[0,1,2].forEach(function(i){cl.push(h+i*(e('hook')-h)/3+.1)});[u.f('same',.05),u.f('abs',.42)].forEach(function(z){[0,1,2].forEach(function(i){cl.push(z+i*1.1)})});
  var near=0,n=0,run=0;cl.forEach(function(z,i){var g=1-Math.abs(t-z)/.32;near=Math.max(near,g);if(t>z){n=i%3+1;run=z}});if(t>b&&t<cl[3])n=0;if(t>d&&t<cl[6])n=0;near=E(near);u.tr('h1','translate('+(-L(66,8,near))+' 0) rotate('+L(-8,0,near)+')');u.tr('h2','translate('+L(66,8,near)+' 0) rotate('+L(8,0,near)+')');u.tr('hands','translate(1010 290) scale(1.15)');u.op('pop',near>.7?1:0);u.tx('x-n',n+(n==1?' clap':' claps'));
  var lp=P(t,b+1.4,1.2);for(var i=0;i<6;i++){var y=70+i*80,o=t<a?1:t<b?0:1;if(t>b){o=i<2?1:1-lp;u.tr('k'+i,'translate('+L(0,i<2?56:0,lp)+' '+L(0,i<2?[182,176][i]:-(i-1)*40,lp)+')')}else u.tr('k'+i,'');if(t>d)o=1-P(t,d,.4);u.op('k'+i,o);
   var act=t<c('works')&&t>h-.1&&Math.floor((t-h)/((e('hook')-h)/6))==i;$('k'+i).firstChild.setAttribute('stroke',act?'#FFB347':'none');$('k'+i).firstChild.setAttribute('stroke-width',act?9:0)}
  u.op('br',W(t,u.f('works',.45),a));u.op('many',W(t,a+1.6,b+.1));u.op('rep',Math.min(P(t,b+1.8,.6),1-P(t,d,.4)));u.op('def',W(t,d+.3,Q));u.op('one',W(t,u.f('abs',.3),Q));['d1','d2','d3'].forEach(function(k,i){u.op(k,1)});
  u.op('dance',P(t,Q,.5));for(i=0;i<6;i++)u.op('w'+i,P(t,u.f('q1',[.33,.39,.45,.54,.6,.66][i]),.2));u.op('grp',P(t,c('q2')+.1,.4));ringAt(u,5);
  hud(u,$,[BLUE,ORG,GRN],[[[c('works'),b]],[[c('loop'),d],[c('q2'),c('end')]],[[c('abs'),Q]]])}}};

/* ================= P3.2 ================= */
FILM['p3-2']=function(){
 var s=R(-40,-40,1360,700,0,'#FFF8EC')+R(-40,500,1360,200,0,'#E9DCC8');
 s+=g('door',R(1030,120,190,380,8,'#B9C9DA')+'<circle cx="1056" cy="320" r="11" fill="'+GOLD+'"/>')+R(150,440,330,22,8,'#8A5400')+R(180,462,20,60,0,'#8A5400')+R(430,462,20,60,0,'#8A5400');
 function leaf(a,l){return '<path d="M0 0C-34 -'+l*.4+' -26 -'+l+' 0 -'+l+'C26 -'+l+' 34 -'+l*.4+' 0 0z" transform="rotate('+a+')"/>'}
 s+=g('leaves',g('l0',leaf(-58,120))+g('l1',leaf(-22,150))+g('l2',leaf(20,150))+g('l3',leaf(56,120)),'translate(240 372)')+'<path d="M190 366h100l-14 74h-72z" fill="'+ORG+'"/>';
 s+=g('dev',R(350,356,110,84,8,'#D9A66B','stroke="#8A5400" stroke-width="5"')+lines('M350 398H290','#333C48',7)+'<circle data-id="glo" cx="405" cy="390" r="60" fill="#FF5A4A" opacity=".3"/><circle data-id="lite" cx="405" cy="390" r="7" fill="#FF5A4A"/>'+R(362,414,86,12,2,'#F6E27A'));
 s+=person('p1',BLUE,'#E3A66F','#5A2E1A','translate(700 268)')+g('say',R(-190,-196,380,92,22,'#fff','stroke="'+NAVY+'" stroke-width="4"')+T(0,-138,'I forget to water it.',35,{id:'x-say'}),'translate(700 268)');
 s+=g('ide',[['a note',520],['an alarm',710],['a light',900]].map(function(k,i){return g('id'+i,R(k[1]-84,150,168,150,18,'#fff','data-id="idr'+i+'" stroke="#CFE0F2" stroke-width="6"')+T(k[1],276,k[0],32)+(i==0?R(k[1]-34,172,68,66,4,'#F6E27A')+lines('M'+(k[1]-20)+' 192h40M'+(k[1]-20)+' 212h30','#8A5400',5):i==1?'<circle cx="'+k[1]+'" cy="206" r="32" fill="#C9D2DC"/>'+lines('M'+k[1]+' 206v-20M'+k[1]+' 206h14',INK,6):'<circle cx="'+k[1]+'" cy="206" r="26" fill="#FF5A4A"/>'))}).join(''));
 s+=g('beep',T(560,372,'Beep!',40,{f:'#A3460B'}))+g('can',R(-46,-30,92,70,12,'#5E7FA8')+lines('M-46 0l-46 -38M46 -14q34 0 26 40','#5E7FA8',11)+lines('M-96 -30l-8 34M-84 -24l-4 40M-106 -36l-14 26','#7FB9EA',6),'translate(330 268)');
 var N=[['User',640,96,BLUE],['Prototype',830,286,ORG],['Test',640,476,GRN],['Improve',450,286,'#7A4FB5']];
 s+=g('cir',R(-40,-40,1360,700,0,'#F2F7FC')+'<circle cx="640" cy="286" r="190" fill="none" stroke="#CFE0F2" stroke-width="16"/>'+'<circle data-id="orb" r="20" fill="#FFB347" stroke="#fff" stroke-width="6"/>'+N.map(function(n){return '<circle cx="'+n[1]+'" cy="'+n[2]+'" r="84" fill="'+n[3]+'"/>'+T(n[1],n[2]+11,n[0],32,{f:'#fff'})}).join(''));
 s+=g('btn',R(-40,-40,1360,700,0,'#F2F7FC')+R(330,170,620,300,24,'#D9A66B','stroke="#8A5400" stroke-width="7"')+[480,800].map(function(x,i){return '<circle data-id="bt'+i+'" cx="'+x+'" cy="310" r="76" fill="#8A94A3" stroke="#fff" stroke-width="9"/>'+T(x,325,'',42,{f:'#fff',id:'x-b'+i})}).join('')+g('fg','<path d="M-34 260V26a34 34 0 0 1 68 0V260z" fill="#C98A62" stroke="#8D5A3B" stroke-width="5"/><path d="M-19 40v-10a19 19 0 0 1 38 0v10q-19 10 -38 0z" fill="#F0C9AE"/>')+g('oops',T(800,140,'Oops!',52,{f:'#8C1D18'}))+g('good',T(480,140,'That’s clear!',46,{f:GRN})))+ring(1190,90);
 return {svg:s,hud:pills([['User'],['Prototype'],['Test'],['Improve']]),alt:'A designer builds a cardboard device that reminds a student to water a plant',draw:function(t,q,$){var u=use(t,q,$),c=u.c,e=u.e;$('world').setAttribute('transform','');
  var B=c('better'),wet=P(t,B+2,1.6),dr=1-wet,col=wet>.5?'#4C9A4A':'#A8953F';u.at('leaves','fill',col);[-1,-1,1,1].forEach(function(sg,i){u.tr('l'+i,'rotate('+(sg*dr*[52,60,60,52][i])+')')});
  u.op('p1',P(t,c('user'),.5));var far=P(t,c('test')+.2,1.6),near=P(t,B+.6,1.4),x=L(L(700,950,far),560,near);u.tr('p1','translate('+x+' 268)');u.tr('say','translate('+Math.min(x,1050)+' 268)');
  u.op('say',Math.max(W(t,u.f('user',.55),c('ideas')-.1),W(t,c('find')-.1,c('iter')-.1)));u.tx('x-say',t>c('test')?'I can’t see the light!':'I forget to water it.');
  u.op('ide',W(t,c('ideas'),c('proto')-.1));for(var i=0;i<3;i++){u.op('id'+i,P(t,c('ideas')+.2+i*.45,.3));u.at('idr'+i,'stroke',i==2&&t>u.f('ideas',.75)?GRN:'#CFE0F2')}if(t>c('ideas')&&t<c('proto')){u.op('p1',0)}
  u.op('dev',P(t,c('proto')+.3,.6));var big=P(t,u.f('iter',.2),.7);u.at('lite','r',L(7,26,big));u.at('glo','r',L(20,86,big));var on=t>c('test')&&t<B+3.4;u.at('lite','fill',on?'#FF5A4A':'#7A3A36');u.op('glo',on?.3:0);u.op('beep',0);
  u.op('can',W(t,B+1.6,c('loop')-.3));var L0=c('loop')-.4,Q=c('q1')-.4;u.op('cir',Math.min(P(t,L0,.5),t<Q+.5?1:0));var an=(t-c('loop'))*1.5-Math.PI/2;u.at('orb','cx',640+190*Math.cos(an));u.at('orb','cy',286+190*Math.sin(an));
  u.op('btn',P(t,Q,.5));var fix=t>c('q2')+1.2;u.at('bt0','fill',fix?GRN:'#8A94A3');u.at('bt1','fill',fix?'#B3261E':'#8A94A3');u.tx('x-b0',fix?'ON':'');u.tx('x-b1',fix?'OFF':'');var pr=W(t,c('q1')+1.6,c('q1')+2.6,.3),pg=W(t,c('q2')+3,c('q2')+4,.3),fx=L(800,480,P(t,c('q2')+1.8,.9));u.tr('fg','translate('+fx+' '+(370-40*Math.max(pr,pg))+')');u.op('oops',W(t,c('q1')+1.9,c('q2')));u.op('good',P(t,c('q2')+3.2,.3));ringAt(u,5);
  hud(u,$,[BLUE,ORG,GRN,'#7A4FB5'],[[[c('user'),c('ideas')]],[[c('proto'),c('test')]],[[c('test'),c('iter')]],[[c('iter'),L0],[c('q2'),c('end')]]])}}};

/* ================= How-to animations: shared parts ================= */
var RED='#B3261E',CB='#E3C08A',CBL='#8A5A20',SKIN='#C98A62',SKL='#8D5A3B',BG='#DDE7F0',MET='#C9D2DC',DRK='#333C48';
/* K: values that glide to each new pose when its time comes */
function K(t,A,d){var i=0;while(i<A.length-1&&t>=A[i+1][0])i++;var a=A[i];if(!i)return a.slice(1);var p=A[i-1],k=P(t,a[0],d||.8);return a.slice(1).map(function(v,j){return L(p[j+1],v,k)})}
function bg(f){return R(-40,-40,1360,700,0,f||BG)}
function tag(id,x,y,s,c,z){z=z||34;var w=s.length*z*.56+48;return g(id,R(x-w/2,y-z*.85,w,z*1.7,z*.85,c||NAVY)+T(x,y+z*.35,s,z,{f:'#fff'}))}
function ban(id,x,y,r){return g(id,'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+RED+'" stroke-width="'+r*.17+'"/>'+lines('M'+(x-r*.7)+' '+(y-r*.7)+'L'+(x+r*.7)+' '+(y+r*.7),RED,r*.17))}
function tick(id,x,y,r){return g(id,'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+GRN+'"/>'+lines('M'+(x-r*.45)+' '+y+'l'+r*.32+' '+r*.36+'l'+r*.6+' '+(-r*.7),'#fff',r*.2))}
/* open hand seen from above, fingers up, centered on the palm */
function hand(id,glove,tr){var f=glove?'#9FB2C6':SKIN,l=glove?'#4F6075':SKL,o='stroke="'+l+'" stroke-width="4"';
 return g(id,R(-38,44,78,520,16,ORG)+'<g transform="rotate(-42 -40 0)">'+R(-62,-58,26,86,13,f,o)+'</g>'+R(-46,-118,24,100,12,f,o)+R(-21,-132,24,110,12,f,o)+R(4,-126,24,110,12,f,o)+R(29,-104,22,90,11,f,o)+'<path d="M-46 -36V30q0 30 30 30h36q30 0 30 -30V-36z" fill="'+f+'"/>'+lines('M-46 -34V30q0 30 30 30h36q30 0 30 -30V-34',l,4)+(glove?R(-46,40,96,20,8,'#4F6075'):''),tr)}
/* closed hand around a handle */
function grip(id,tr,glove){var f=glove?'#9FB2C6':SKIN,l=glove?'#4F6075':SKL;return g(id,R(-36,30,72,640,16,ORG)+R(-50,-46,100,94,34,f,'stroke="'+l+'" stroke-width="4"')+lines('M-24 -44v34M0 -46v36M24 -44v34',l,4),tr)}
function goggles(x,y,z){return '<g transform="translate('+x+' '+y+') scale('+z+')">'+lines('M-120 -6h-50M120 -6h50',DRK,16)+R(-124,-50,248,100,40,'#BFE0F2','stroke="'+DRK+'" stroke-width="12"')+lines('M0 -44v84',DRK,10)+lines('M-92 -20l26 -14M32 -20l26 -14','#fff',9)+'</g>'}
function badge(k){return g('badge',R(30,26,k==2?342:k?300:236,56,28,[GRN,'#8A5400',RED][k])+T(k==2?201:k?180:148,65,['Green tool','Yellow tool: station','Red tool: teacher here'][k],k==2?29:28,{f:'#fff'}))}
/* a student and a teacher behind a table, for the red tools */
function pair2(tool){return g('duo',bg('#EAF2FA')+person('stu',BLUE,'#8D5A3B','#2B1B12','translate(500 250) scale(1.35)')+person('tea',GRN,'#E0A878','#5B4030','translate(760 218) scale(1.55)')+R(180,420,920,190,12,'#B98B55')+R(180,420,920,22,8,'#8A5A20')+T(500,540,'You',36,{f:'#fff'})+T(760,540,'Your teacher',36,{f:'#fff'})+tool)}
function card(x,y,w,h,z){return R(x,y,w,h,4,CB,'stroke="'+CBL+'" stroke-width="4" '+(z||''))}
function dash(d,c,w,x){return lines(d,c||INK,w||5,'stroke-dasharray="16 14" '+(x||''))}
function pct(k){return 'pathLength="1" stroke-dasharray="1 1" data-id="'+k+'" stroke-dashoffset="1"'}  // a line that can be drawn bit by bit
function win(c,names,last){return names.map(function(n,i){return [[c(n),i+1<names.length?c(names[i+1]):last]]})}
var MAY=T(1240,592,'Drawing only. Your parts may look different.',20,{a:'end',f:'#4A5260',w:600});

/* ================= Plug in a servo ================= */
FILM['how-servo']=function(){
 var W3=['#E8B800','#C0392B','#6B4226'],N=['S','+','–'],s=bg('#EAF2FA');
 s+=g('sv',R(70,190,210,180,14,BLUE,'stroke="#1F4D78" stroke-width="5"')+R(50,240,20,80,4,'#1F4D78')+R(280,240,20,80,4,'#1F4D78')+T(175,345,'servo',32,{f:'#fff'})+'<circle cx="175" cy="240" r="34" fill="#fff"/>'+g('horn',R(163,120,24,132,12,'#fff','stroke="'+NAVY+'" stroke-width="5"')+'<circle cx="175" cy="240" r="12" fill="'+NAVY+'"/>'));
 s+=R(770,40,470,530,26,'#1F6B4F')+T(1005,92,'Hummingbird board',28,{f:'#fff'})+T(850,146,'Servos',30,{f:'#fff',a:'start'})+[1,2,3,4].map(function(n,i){return g('no'+n,R(960+i*66,112,54,48,8,'#fff','data-id="nr'+n+'"')+T(987+i*66,147,n,32))}).join('');
 s+=R(800,190,130,330,12,'#0E2A20','stroke="#fff" stroke-width="5"')+T(1120,540,'port 1',32,{f:'#fff'});
 [0,1,2].forEach(function(i){var y=250+i*105;s+=R(812,y-7,96,14,4,GOLD)+'<circle data-id="pc'+i+'" cx="1000" cy="'+y+'" r="44" fill="#fff"/>'+T(1000,y+18,N[i],52)+lines('M936 '+y+'h14','#fff',5)});
 s+=[0,1,2].map(function(i){return lines('M0 0','#FFB347',34,'data-id="gl'+i+'"')+lines('M0 0',W3[i],15,'data-id="w'+i+'"')}).join('')+g('plug',R(-126,-158,126,316,12,DRK,'stroke="#8A94A3" stroke-width="4"')+[-105,0,105].map(function(y,i){return R(-104,y-24,84,48,6,'#1B2530')+R(-126,y-9,30,18,4,W3[i])}).join(''));
 s+=g('bat',R(60,470,300,96,14,'#5B6470')+T(150,530,'Power',32,{f:'#fff'})+R(220,492,120,52,26,'#fff')+'<circle data-id="kn" r="22" cy="518"/>'+T(0,528,'off',28,{id:'x-pw',f:INK}));
 s+=g('cc',R(330,40,410,100,16,'#fff','stroke="'+ORG+'" stroke-width="5"')+T(535,76,'Your code',26,{f:'#A3460B'})+T(535,120,'servo 1',40))+tick('ok',560,100,50)+tag('nm',560,556,'',NAVY)+g('nmg',T(560,440,'',40,{id:'x-n'}));
 return {svg:s+MAY,hud:pills([['Power off'],['Match'],['Push'],['Test']]),alt:'The three wires of a servo plug line up with S, plus and minus on a port',draw:function(t,q,$){var u=use(t,q,$),c=u.c,e=u.e;$('world').setAttribute('transform','');u.op('nm',0);
  var on=t>c('chk')+2.6&&t<c('fix')+1.8||t>c('fix')+6.2,px=K(t,[[0,600],[c('m1'),690],[c('push')+1.4,928],[c('fix')+2.2,690],[c('fix')+5,928]],1)[0];if(t<c('off')+3&&t>=0&&t<c('off')+1)on=true;
  u.tr('plug','translate('+px+' 355)');[0,1,2].forEach(function(i){var y=250+i*105,x=px-126,d='M300 '+(262+i*18)+'C'+(300+(x-300)*.5)+' '+(262+i*18)+' '+(x-(x-300)*.45)+' '+y+' '+x+' '+y;u.at('w'+i,'d',d);u.at('gl'+i,'d',d);var m=c('m'+(i+1)),n=i<2?c('m'+(i+2)):c('push')-.2,h=Math.max(W(t,m,n,.25),W(t,c('fix')+2.4+i*.8,c('fix')+3.3+i*.8,.25));u.op('gl'+i,h);u.at('pc'+i,'fill',h>.5||t>c('pins')+1.8+i*.9&&t<c('pins')+2.7+i*.9?'#FFB347':'#fff')});
  var p1=t>c('port')+3.6&&t<c('pins')||t>c('code')-.1&&t<c('move');for(var i=1;i<5;i++)u.at('nr'+i,'fill',i==1&&p1?'#FFB347':'#fff');
  u.at('kn','cx',on?316:244);u.at('kn','fill',on?GRN:RED);u.at('x-pw','x',on?266:296);u.tx('x-pw',on?'on':'off');u.at('bat','transform','');
  var go=t>c('move')&&t<c('fix')||t>c('fix')+6.4;u.tr('horn','rotate('+(go?70*Math.sin((t-c('move'))*2.6):0)+' 175 240)');
  u.sh('cc',c('code'),c('fix')-.1);u.op('ok',W(t,c('chk')+1.6,c('code')-.1));var nm='';['m1','m2','m3'].forEach(function(m,k){if(t>=c(m)&&t<(k<2?c('m'+(k+2)):c('push')))nm=['white or yellow','red','black or brown'][k]});u.tx('x-n',nm);u.at('x-n','x',566);u.at('x-n','y',566);
  hud(u,$,[RED,BLUE,ORG,GRN],[[[c('off'),c('port')]],[[c('pins'),c('push')]],[[c('push'),c('chk')]],[[c('chk'),c('fix')]]])}}};

/* ================= Pair an iPad ================= */
FILM['how-pair']=function(){
 var s=bg('#EAF2FA');PIC.all=['11111','11111','11111','11111','11111'];PIC.blue=['00110','10101','01110','10101','00110'];
 s+=R(40,50,600,460,34,INK)+'<circle cx="60" cy="280" r="7" fill="#5B6470"/><g>'+R(76,76,528,408,12,'#fff')+'</g>';
 s+=g('s0',R(76,76,528,408,12,'#CFE0F2')+T(340,300,'iPad',64))+
  g('s1',T(110,140,'Settings',40,{a:'start'})+[['Wi-Fi',190],['Bluetooth',290],['Display',390]].map(function(r){return R(100,r[1],480,78,12,'#F2F4F7')+T(126,r[1]+51,r[0],34,{a:'start',w:600})}).join('')+R(476,304,86,50,25,'#8A94A3','data-id="tg"')+'<circle data-id="tk" cx="502" cy="329" r="20" fill="#fff"/>')+
  g('s2',R(76,76,528,70,12,NAVY)+T(340,124,'micro:bit app',34,{f:'#fff'})+R(190,320,300,86,43,ORG,'data-id="pbt"')+T(340,376,'Pair',42,{f:'#fff',id:'x-pb'})+T(340,240,'Pair your micro:bit',38,{id:'x-pt'}))+
  g('s3',R(76,76,528,408,12,'#E9EEF5')+blk(0,300,130,240,'on start','#1E90FF')+blk(0,326,200,240,'show icon','#1E90FF')+R(100,404,230,62,10,'#8A4FBF','data-id="dl"')+T(215,446,'Download',34,{f:'#fff'})+R(350,418,230,34,17,'#fff','stroke="#8A94A3" stroke-width="3"')+R(350,418,1,34,17,GRN,'data-id="pb"'));
 s+=g('air',[0,1,2,3].map(function(i){return '<circle data-id="a'+i+'" r="13" fill="'+ORG+'"/>'}).join(''));
 s+=g('batp',lines('M1204 470V140H1130',INK,8)+R(1140,462,110,76,10,'#5B6470')+T(1195,510,'3V',34,{f:'#fff'}))+g('mbg',g('front',mb('p')+T(-108,-44,'A',26,{f:'#fff'})+T(108,-44,'B',26,{f:'#fff'}))+
  g('back',R(-150,-125,300,250,26,INK)+R(-150,82,300,43,18,GOLD)+R(-150,82,300,14,0,INK)+[-120,-62,0,62,120].map(function(x){return '<circle cx="'+x+'" cy="106" r="9" fill="#fff"/>'}).join('')+R(-32,-134,64,40,5,MET)+R(82,-134,54,40,5,'#fff')+R(-60,-40,60,60,6,DRK)+g('rs',R(42,-122,30,30,5,MET)+'<circle data-id="rb" cx="57" cy="-107" r="10" fill="'+ORG+'"/>')));
 s+=g('rl',T(1088,42,'reset',36,{f:'#A3460B'})+lines('M1080 56L1040 108',ORG,7))+g('num',T(700,112,'',96,{f:'#A3460B',id:'x-ct'}));
 s+=g('ab','<circle cx="805" cy="292" r="40" fill="none" stroke="'+ORG+'" stroke-width="10"/><circle cx="1103" cy="292" r="40" fill="none" stroke="'+ORG+'" stroke-width="10"/>'+T(954,560,'hold A and B',38,{f:'#A3460B'}))+g('rs1',T(954,46,'press reset once',36,{f:'#A3460B'})+lines('M954 62V94',ORG,8))+tick('ok',1190,110,46)+tag('nr',885,528,'Stay close',NAVY);
 return {svg:s+MAY,hud:pills([['Bluetooth on'],['Reset ×3'],['Pair'],['Download']]),alt:'An iPad pairs with a micro:bit after the reset button is pressed three times',draw:function(t,q,$){var u=use(t,q,$),c=u.c,e=u.e;$('world').setAttribute('transform','');
  var S=t<c('bt')?0:t<c('app')?1:t<c('send')-.3?2:3;for(var i=0;i<4;i++)u.op('s'+i,S==i?1:0);
  var b=P(t,c('bt')+2.6,.4),A2=c('alt2');u.at('tg','fill',b>.5?GRN:'#8A94A3');u.at('tk','cx',L(502,536,b));var tp=t>c('app')+2.2;u.op('pbt',tp?0:1);u.tx('x-pb',tp?'':'Pair');u.tx('x-pt',t>c('fill')+3.4&&t<c('alt')-.1||t>A2+3?'Paired!':tp?'Follow the steps':'Pair your micro:bit');
  var fl=P(t,c('flip')+.2,.9)-P(t,c('fill')-.5,.7),bk=fl>.5,near=P(t,c('near'),1)-0,x=L(954,885,near);u.tr('mbg','translate('+x+' 298) scale('+1.38*Math.max(.06,Math.abs(1-2*fl))+' 1.38)');u.op('front',bk?0:1);u.op('back',bk?1:0);
  var n=0;[.15,.75,1.35].forEach(function(d,i){if(t>c('cnt')+d*((e('cnt')-c('cnt'))/2))n=i+1});var pr=t>c('cnt')&&t<c('fill')?W(t,c('cnt')+.05,c('cnt')+.45,.12)+W(t,c('cnt')+.75,c('cnt')+1.15,.12)+W(t,c('cnt')+1.4,c('cnt')+1.8,.12):0;u.at('rb','r',L(10,6,Math.min(1,pr)));
  u.op('rl',bk&&fl>.95?1:0);u.sh('num',c('cnt'),c('fill')-.4);u.tx('x-ct',n||'');u.op('batp',P(t,c('pow')+.4,.5));u.tr('batp','translate('+(x-954)+' 0)');
  var F=c('fill'),A=c('alt2');if(t<c('pow')+1||bk||t>=c('alt')&&t<A+.4||t>=c('send')&&t<c('end'))leds(u,'p','none',0);else if(t>=c('end'))leds(u,'p','heart',1);else if(t<F)leds(u,'p','none',0);
  else{var k=t>=A?(t-A-.4)/1.4:(t-F-.3)/1.4;if(k>1.2)leds(u,'p','blue',1);else for(var j=0;j<25;j++)u.at('p'+Math.floor(j/5)+j%5,'fill',j/25<k?'#FF4B3A':'#33262A')}
  u.sh('ab',c('alt')+.8,A+2.2);u.sh('rs1',c('alt')+3.4,A-.1);u.op('ok',Math.max(W(t,F+3,c('alt')-.1),P(t,c('end'),.4)));
  u.sh('nr',c('near'),c('end')-.1);var d=t>u.f('send',.8);u.at('dl','fill',d?'#5E2F8A':'#8A4FBF');var up=C((t-e('send'))/(e('near')-e('send')),0,1);u.at('pb','width',Math.max(1,230*up));var sg=d&&t<c('end');u.op('air',sg?1:0);if(sg)for(i=0;i<4;i++){var z=((t*.6)+i*.25)%1;u.at('a'+i,'cx',L(645,x-215,z));u.at('a'+i,'cy',290-46*Math.sin(z*Math.PI));u.at('a'+i,'opacity',Math.sin(z*Math.PI))}
  if(t>c('again')&&t<c('near'))u.op('num',1),u.tx('x-ct','×3');
  hud(u,$,[BLUE,ORG,GRN,'#7A4FB5'],[[[c('bt'),c('app')]],[[c('flip'),c('fill')],[c('again'),c('near')]],[[c('fill'),c('send')]],[[c('send'),c('again')],[c('near'),1e9]]])}}};

/* ================= Scissors ================= */
function sciss(id){return g(id,'<g data-id="'+id+'a"><path d="M-6 -12L236 -7L228 5L-6 14Z" fill="'+MET+'" stroke="#5B6773" stroke-width="4"/>'+lines('M-6 0L-86 38','#1F4D78',18)+'<ellipse cx="-128" cy="60" rx="52" ry="32" transform="rotate(-24 -128 60)" fill="none" stroke="'+BLUE+'" stroke-width="17"/></g><g data-id="'+id+'b"><path d="M-6 12L236 7L228 -5L-6 -14Z" fill="#DCE3EA" stroke="#5B6773" stroke-width="4"/>'+lines('M-6 0L-86 -38','#1F4D78',18)+'<ellipse cx="-128" cy="-60" rx="52" ry="32" transform="rotate(24 -128 -60)" fill="none" stroke="'+BLUE+'" stroke-width="17"/></g><circle r="11" fill="'+DRK+'"/>')}
FILM['t-scissors']=function(){
 var s=bg();
 s+=g('one',card(400,80,760,440)+dash('M400 300H1160',INK,5,pct('ln').replace('stroke-dasharray="1 1"',''))+g('pen',R(-7,-120,14,110,4,GOLD)+'<path d="M-7 -12L0 6L7 -12z" fill="'+INK+'"/>')+lines('M400 300H401','#5A3A10',9,'data-id="slit"')+g('zone',R(420,250,700,100,12,'#FBE0DD','stroke="'+RED+'" stroke-width="5" stroke-dasharray="14 12" fill-opacity=".6"')+T(960,312,'no hand here',34,{f:RED}))+hand('h1',0));
 s+=g('two',bg()+g('sh',card(490,60,460,460)+dash('M720 440A150 150 0 0 0 720 140A150 150 0 0 0 720 440')+lines('M490 440H720','#5A3A10',9)+lines('M720 440A150 150 0 0 0 720 140A150 150 0 0 0 720 440','#5A3A10',9,pct('arc')))+lines('M1010 200A300 300 0 0 1 1010 400',GRN,12)+'<path d="M984 392L1008 432L1034 394z" fill="'+GRN+'"/>'+T(1164,300,'Turn the',34,{f:GRN})+T(1164,344,'cardboard',34,{f:GRN}));
 s+=g('three',bg()+[0,1,2,3].map(function(i){return card(470,220+i*42,560,42)}).join('')+tag('askt',750,480,'Ask about another tool',NAVY))+sciss('sc')+grip('gr')+g('give',hand('h2',0,'translate(1010 300) rotate(-90)'));
 return {svg:s+badge(0),hud:pills([['Draw'],['Cut'],['Turn'],['Put away']]),alt:'Scissors cut along a line, then cut a curve while the cardboard turns',draw:function(t,q,$){var u=use(t,q,$),c=u.c,e=u.e;$('world').setAttribute('transform','');
  var l=P(t,c('line')+.2,1.6);u.at('ln','stroke-dasharray','16 14');u.at('ln','pathLength','760');u.at('ln','d','M400 300H'+(400+760*l));u.at('ln','stroke-dashoffset',0);u.op('pen',W(t,c('line'),c('open'),.3));u.tr('pen','translate('+(400+760*l)+' 294)');
  u.op('one',t<c('curve')-.1?1:0);u.op('two',t>=c('curve')-.1&&t<c('thick')-.1?1:0);u.op('three',t>=c('thick')-.1&&t<c('pass')?1:0);
  var x=K(t,[[0,150],[c('open')+.6,330]],1)[0],a=12,cl=C((t-c('cut')-.6)/(c('hand')-c('cut')-.4),0,1);if(t>=c('open')){a=L(2,17,P(t,c('open')+1,.6))}if(t>c('cut')){x=330+400*cl;a=cl<1?2+15*Math.abs(Math.cos(t*2.6)):16}
  if(t>=c('hand')){a=14}var y=300;if(t>=c('curve')-.1&&t<c('thick')-.1){var th=300*E((t-c('curve')-.3)/(c('thick')-c('curve')-.7));u.tr('sh','rotate('+th+' 720 290)');u.at('arc','stroke-dashoffset',1-th/360);x=650;y=440;a=2+14*Math.abs(Math.cos(t*2.8))}
  if(t>=c('thick')-.1&&t<c('pass')){x=330;y=304;a=15}var ro=0;if(t>=c('pass')){a=L(12,1,P(t,c('pass')+.3,.6));x=L(560,640,P(t,c('pass')+2.6,1));y=300;ro=180}
  u.tr('sc','translate('+x+' '+y+') rotate('+ro+')');u.tr('sca','rotate('+a+')');u.tr('scb','rotate('+-a+')');
  if(ro)u.tr('gr','translate('+(x-100)+' 300) rotate(90)');else u.tr('gr','translate('+(x-150)+' '+y+') rotate(90) scale(.92)');u.op('gr',1);
  var s2=Math.max(400,x+120);u.at('slit','d','M400 300H'+(t>c('cut')?s2:401));var hy=K(t,[[0,980,900],[c('open'),980,500],[c('hand')+1.4,1040,540]],.9);u.tr('h1','translate('+hy[0]+' '+hy[1]+')');u.sh('zone',c('hand'),c('curve')-.3);u.op('give',P(t,c('pass')+2,.6));
  hud(u,$,[BLUE,ORG,GRN,NAVY],[[[c('line'),c('open')]],[[c('open'),c('curve')]],[[c('curve'),c('thick')]],[[c('pass'),1e9]]])}}};

/* ================= Tape ================= */
FILM['t-tape']=function(){
 var TP='#F5E3A0',TL='#B89B2E',tp=function(x,y,w,h,z){return R(x,y,w,h,3,TP,'stroke="'+TL+'" stroke-width="3" '+(z||''))},s=bg();
 s+=g('a',card(560,110,560,390)+R(730,220,220,150,12,BLUE,'stroke="#1F4D78" stroke-width="5"')+T(840,310,'part',38,{f:'#fff'})+g('roll','<circle cx="240" cy="300" r="130" fill="'+TP+'" stroke="'+TL+'" stroke-width="5"/><circle cx="240" cy="300" r="70" fill="'+BG+'" stroke="'+TL+'" stroke-width="5"/>')+g('pc',tp(-85,-28,170,56))+hand('fh',0));
 s+=g('b',bg()+g('hg',g('lf',card(330,130,300,340))+g('rt',card(650,130,300,340))+g('t1',tp(585,120,110,360)))+g('gp',T(640,560,'tiny gap',38,{f:'#A3460B'})+lines('M640 524V488',ORG,8))+tag('sd',640,70,'Side 1',NAVY)+g('sd2',tag('sdx',640,70,'Side 2',NAVY)));
 s+=g('c',bg()+card(300,70,700,470)+T(400,120,'box wall',30,{a:'middle',f:'#5A3A10'})+lines('M300 420C460 260 600 460 760 330S920 220 1000 260','#C0392B',16)+g('t2',tp(596,300,200,110))+T(696,368,'Light 1',44,{f:INK,id:'x-l1'}));
 s+=g('d',bg()+[['sensor',250],['spinning part',640],['battery',1030]].map(function(k,i){return R(k[1]-165,130,330,330,20,'#fff')+T(k[1],430,k[0],36)+(i==0?R(170,220,160,90,12,BLUE)+'<circle cx="215" cy="265" r="24" fill="#fff"/><circle cx="285" cy="265" r="24" fill="#fff"/>':i==1?'<g data-id="whl"><circle cx="640" cy="265" r="76" fill="'+INK+'"/>'+lines('M640 200v130M575 265h130','#8A94A3',12)+'</g>':R(950,215,150,100,10,'#5B6470')+R(1100,245,16,40,3,'#5B6470')+T(1025,280,'+ –',44,{f:'#fff'}))+ban('bn'+i,k[1],265,112)}).join(''));
 s+=g('e',bg()+lines('M180 240H620','#C0392B',30)+lines('M620 240H760','#D98A3A',18)+lines('M180 380H620','#1B2530',30)+lines('M620 380H760','#D98A3A',18)+tp(610,190,140,240,'opacity=".85"')+T(1000,200,'bare wires',38)+ban('bnb',690,310,150));
 s+=g('f',bg()+card(300,70,700,470)+lines('M300 330H1000','#C0392B',16)+g('pl','<path data-id="plp" fill="'+TP+'" stroke="'+TL+'" stroke-width="4"/>')+hand('ph',0)+tag('sl',640,120,'Slowly',GRN));
 return {svg:s+badge(0),hud:pills([['Test'],['Hinge'],['Label'],['Peel']]),alt:'Masking tape holds a part, makes a hinge, and labels a wire',draw:function(t,q,$){var u=use(t,q,$),c=u.c;$('world').setAttribute('transform','');
  var S=[0,c('gap')-.2,c('wire')-.2,c('no')-.1,c('bare')-.1,c('peel')-.2,1e9];'abcdef'.split('').forEach(function(k,i){u.op(k,t>=S[i]&&t<S[i+1]?1:0)});
  var p=K(t,[[0,370,300],[c('tear')+.2,480,160],[c('tear')+1.4,1000,295]],1);u.tr('pc','translate('+p[0]+' '+p[1]+')');var pr=t>c('tear')+2.4,h=K(t,[[0,950,760],[c('tear')+2.4,1000,450],[c('tear')+3.2,975,450],[c('tear')+4,1035,450]],.7);u.tr('fh','translate('+h[0]+' '+h[1]+')');
  u.op('t1',P(t,c('h1')+.3,.5));u.sh('gp',c('gap')+3.6,c('h1')+.2);var fp=P(t,c('h1')+2,1);u.op('sd',t>c('h1')&&t<c('h1')+2.4?1:0);u.op('sd2',t>=c('h1')+2.6&&t<c('fold')?1:0);u.tr('hg','translate('+640+' 0) scale('+(Math.cos(fp*Math.PI)||.01)+' 1) translate(-640 0)');
  var f=t>c('fold')?.5-.5*Math.cos((t-c('fold'))*2):0;u.tr('rt','translate(640 0) scale('+(1-.55*f)+' 1) skewY('+(-9*f)+') translate(-640 0)');
  u.op('t2',P(t,c('wire')+1.2,.5));u.op('x-l1',P(t,c('wire')+4.2,.5));u.tr('whl','rotate('+t*160+' 640 265)');[0,1,2].forEach(function(i){u.op('bn'+i,P(t,c('no')+.9+i*1.1,.3))});u.op('bnb',P(t,c('bare')+1.6,.3));
  var k=C((t-c('peel')-.6)/5,0,1),X=L(860,500,k);u.at('plp','d','M440 290H'+X+'V370H440Z M'+X+' 290L'+Math.min(980,X+(860-X)*.7+30)+' '+(290-90*Math.min(1,k*3))+'v80L'+X+' 370Z');u.tr('ph','translate('+(Math.min(980,X+(860-X)*.7+30)+20)+' '+(420-90*Math.min(1,k*3))+')');
  hud(u,$,[BLUE,ORG,GRN,NAVY],[[[c('hook'),c('gap')]],[[c('gap'),c('wire')]],[[c('wire'),c('no')]],[[c('peel'),1e9]]])}}};

/* ================= Screwdriver ================= */
FILM['t-screw']=function(){
 var s=bg();
 function top(x,k,id){return '<g data-id="'+id+'"><circle cx="'+x+'" cy="230" r="96" fill="'+MET+'" stroke="#5B6773" stroke-width="7"/>'+R(x-66,217,132,26,4,DRK)+(k?R(x-13,164,26,132,4,DRK):'')+'</g>'}
 s+=g('a',R(120,170,300,220,18,BLUE,'stroke="#1F4D78" stroke-width="5"')+T(270,300,'servo',44,{f:'#fff'})+lines('M420 280H760','#C0392B',14)+R(760,190,320,180,18,'#5B6470')+T(920,250,'Power',38,{f:'#fff'})+R(840,276,160,66,33,'#fff')+'<circle data-id="kn" cy="309" r="27"/>'+T(0,321,'',34,{id:'x-pw',f:INK}));
 s+=g('b',bg()+R(200,100,380,400,24,'#fff')+R(700,100,380,400,24,'#fff')+top(390,1,'m0')+top(890,0,'m1')+T(390,400,'plus shape',34)+T(390,452,'Phillips tip',38,{f:'#1F4D78',id:'x-ph'})+T(890,400,'straight line',34)+T(890,452,'flat tip',38,{f:'#1F4D78',id:'x-fl'}));
 s+=g('c',bg()+R(-40,440,1360,200,0,'#B98B55')+R(-40,440,1360,16,0,CBL)+card(330,350,620,90)+g('scr',R(618,-26,44,20,6,'#8A94A3')+R(630,-8,20,66,3,'#8A94A3')+lines('M628 8h24M628 24h24M628 40h24','#5B6773',5))+R(330,372,620,68,0,CB,'opacity=".55"')+
  g('dr',R(633,-190,14,170,3,MET,'stroke="#5B6773" stroke-width="3"')+R(606,-350,68,170,20,'#C0392B')+lines('M624 -330v130M640 -330v130M656 -330v130','#7E1F18',5))+hand('fl',0)+
  g('tv',R(960,40,270,270,24,'#fff','stroke="#CFE0F2" stroke-width="5"')+T(1095,292,'from above',26)+'<g data-id="tr"><circle cx="1095" cy="160" r="66" fill="'+MET+'" stroke="#5B6773" stroke-width="5"/>'+R(1050,151,90,18,3,DRK)+R(1086,115,18,90,3,DRK)+'</g>')+
  tag('tR',250,180,'Right: tighter',GRN)+tag('tL',250,180,'Left: looser',ORG)+tag('st',250,180,'Snug? Stop!',RED)+g('dn',lines('M760 60V210',ORG,14)+'<path d="M730 200L760 250L790 200z" fill="'+ORG+'"/>'+T(826,150,'push',38,{f:'#A3460B'}))+g('hh',hand('hhh',0,'translate(170 300) scale(.7)')+card(115,170,110,44))+ban('bh',170,240,100));
 s+=g('d',bg()+[['pry',250],['poke',640],['make holes',1030]].map(function(k,i){return R(k[1]-165,110,330,380,20,'#fff')+T(k[1],460,k[0],38)+'<g transform="translate('+k[1]+' 260) rotate('+[60,150,180][i]+') scale(.62)">'+R(-7,0,14,170,3,MET,'stroke="#5B6773" stroke-width="3"').replace('y="0"','y="-170"')+R(-34,0,68,150,20,'#C0392B')+'</g>'+ban('n'+i,k[1],265,118)}).join(''));
 return {svg:s+badge(0),hud:pills([['Power off'],['Match'],['Push and turn'],['Stop']].map(function(x){return x})),alt:'A screwdriver tip matches a screw, then pushes down and turns it',draw:function(t,q,$){var u=use(t,q,$),c=u.c;$('world').setAttribute('transform','');
  var S=[0,c('match')-.2,c('flat')-.2,c('no')-.1,1e9];'abcd'.split('').forEach(function(k,i){u.op(k,t>=S[i]&&t<S[i+1]?1:0)});var on=t<c('off')+3.2;u.at('kn','cx',on?966:874);u.at('kn','fill',on?GRN:RED);u.tx('x-pw',on?'on':'off');u.at('x-pw','x',on?900:940);
  var f1=u.f('match',.32),f2=u.f('match',.68);u.op('m0',1);u.at('m0','opacity',t<f1||t<f2?1:.45);u.at('m1','opacity',t>=f2||t<f1?1:.45);u.op('x-ph',P(t,u.f('match',.5),.3));u.op('x-fl',P(t,u.f('match',.84),.3));
  var w=t-c('right'),dp=0,an=0;if(t>c('push')+1.6)dp=10*P(t,c('push')+1.6,1);if(t>c('right')){dp=10+60*C((t-c('right')-.3)/2.2,0,1);an=360*C((t-c('right')-.3)/2.2,0,1)}if(t>c('left')){dp=70-50*C((t-c('left')-.3)/2.2,0,1);an=360-360*C((t-c('left')-.3)/2.2,0,1)}if(t>c('snug')){dp=20+76*C((t-c('snug')+.2)/1.8,0,1);an=360*C((t-c('snug')+.2)/1.8,0,1)}
  u.tr('scr','translate(0 '+(280+dp)+')');var d0=K(t,[[0,-260],[c('push')+.2,0]],1)[0];u.tr('dr','translate(0 '+(276+dp+d0)+')');u.tr('tr','rotate('+an+' 1095 160)');u.op('tv',P(t,c('push')+.8,.4));
  u.sh('tR',c('right'),c('left')-.05);u.sh('tL',c('left'),c('snug')-.05);u.op('st',P(t,c('snug'),.3));u.sh('dn',c('push')+1.4,c('right'));u.op('fl',W(t,c('flat'),c('push')+1e6));u.tr('fl','translate(400 '+K(t,[[0,700],[c('flat')+.6,470]],.8)[0]+')');u.sh('hh',c('flat')+1.8,c('push')-.1);u.sh('bh',c('flat')+2.4,c('push')-.1);[0,1,2].forEach(function(i){u.op('n'+i,P(t,c('no')+1.9+i*.7,.3))});
  hud(u,$,[RED,BLUE,GRN,ORG],[[[c('off'),c('match')]],[[c('match'),c('flat')]],[[c('push'),c('snug')]],[[c('snug'),c('no')]]])}}};
/* ================= Hot glue gun ================= */
FILM['t-glue']=function(){
 var GB='#6A4FA3',s=bg();
 function gun(id){return g(id,'<path d="M-150 -70H70L100 -46V-14L70 6H-40L-66 150H-140L-124 6H-150Z" fill="'+GB+'" stroke="#43306E" stroke-width="5" stroke-linejoin="round"/><path d="M100 -44L150 -32V-26L100 -16Z" fill="'+GOLD+'" stroke="#8A6A00" stroke-width="4"/><path d="M-36 14q26 24 2 62" fill="none" stroke="#E9E2F7" stroke-width="13" stroke-linecap="round"/>'+R(-240,-48,96,24,8,'#F4EFD8','stroke="#B9AF85" stroke-width="3"'))}
 s+=g('sg',bg('#EAF2FA')+person('st',BLUE,'#8D5A3B','#2B1B12','translate(330 330) scale(1.9)')+'<g transform="translate(330 246) scale(.42)">'+goggles(0,0,1).replace(/fill="#BFE0F2"/,'fill="#BFE0F2" fill-opacity=".75"')+'</g><circle cx="394" cy="196" r="22" fill="#2B1B12"/>'+goggles(830,200,1)+T(830,310,'safety glasses',38)+T(830,410,'hair tied back',38)+tick('k1',640,298,28)+tick('k2',640,398,28));
 s+=g('sb',bg()+R(-40,470,1360,170,0,'#B98B55')+R(-40,470,1360,16,0,CBL)+
  g('cord',lines('M0 0',DRK,9,'data-id="cd"'))+g('plugw',R(40,190,90,130,12,'#fff','stroke="#8A94A3" stroke-width="5"')+R(66,226,10,26,2,DRK)+R(94,226,10,26,2,DRK)+g('pg',R(56,214,58,52,8,DRK)))+
  g('stnd',lines('M330 470L380 330H470M470 470L440 330','#8A94A3',13)+'<ellipse cx="560" cy="470" rx="70" ry="12" fill="'+MET+'"/>')+
  g('bar',R(420,70,300,44,22,'#fff','stroke="#8A94A3" stroke-width="4"')+R(424,74,1,36,18,RED,'data-id="hb"')+T(570,54,'heating up',30))+
  g('work',card(800,440,360,30)+g('up',card(965,250,30,190))+g('tp1',R(930,410,34,50,3,'#F5E3A0','stroke="#B89B2E" stroke-width="3"')+R(996,410,34,50,3,'#F5E3A0','stroke="#B89B2E" stroke-width="3"'))+[0,1,2,3].map(function(i){return '<ellipse data-id="d'+i+'" cx="'+(965+i*10)+'" cy="440" rx="1" ry="1" fill="#FFF7DC" stroke="#C9B871" stroke-width="3"/>'}).join('')+g('dz',[0,1,2,3].map(function(i){return '<ellipse data-id="z'+i+'" cx="'+(953+i*18)+'" cy="437" rx="8" ry="8" fill="#FFF7DC" stroke="#C9B871" stroke-width="3"/>'}).join('')))+gun('gun')+
  g('hp',hand('hpl',0,'translate(980 150) rotate(180) scale(.62)'))+g('cnt','<circle cx="1160" cy="190" r="76" fill="#fff" stroke="#CFE0F2" stroke-width="12"/><circle data-id="cr" cx="1160" cy="190" r="76" fill="none" stroke="'+GRN+'" stroke-width="12" stroke-dasharray="478" transform="rotate(-90 1160 190)"/>'+T(1160,212,'20',62,{id:'x-c'})+T(1160,310,'seconds',32)));
 s+=g('sh',lines('M600 290q-14 -20 0 -40t0 -40M640 290q-14 -20 0 -40t0 -40',RED,9)+T(620,180,'HOT!',52,{f:RED})+'<circle data-id="hr" cx="596" cy="366" r="62" fill="none" stroke="'+RED+'" stroke-width="10"/>'+T(1110,404,'still hot',34,{f:RED,id:'x-sh'}));
 s+=g('sj',hand('hj',0,'translate(150 400) rotate(35) scale(.6)')+ban('bj',284,236,80)+tag('tj',850,170,'Tell your teacher',NAVY));
 s+=g('sw',bg('#EAF2FA')+lines('M520 90H700V170',MET,46)+R(470,60,60,70,10,'#8A94A3')+R(300,470,700,140,30,'#fff','stroke="#8A94A3" stroke-width="6"')+g('wat',R(682,192,36,290,14,'#7FB9EA'))+hand('hw',0,'translate(610 350) rotate(90)')+T(1000,240,'cool water',46,{f:'#1F4D78'}));
 return {svg:s+badge(1),hud:pills([['Get ready'],['Small dots'],['Hold'],['Stand']]),alt:'A glue gun heats on a stand, puts small dots of glue on cardboard, and goes back on the stand',draw:function(t,q,$){var u=use(t,q,$),c=u.c;$('world').setAttribute('transform','');
  u.op('sg',t<c('heat')-.1?1:0);u.op('sb',t<c('heat')-.1?0:1);u.op('k1',P(t,c('hook')+3,.4));u.op('k2',P(t,c('hook')+4.6,.4));u.op('sw',t>=c('burn')-.1&&t<c('end')-.1?1:0);u.at('wat','opacity',.75+.15*Math.sin(t*9));
  var p=K(t,[[0,450,340,22],[c('dot')-.1,829,330,34],[c('dot')+2.6,883,330,34],[c('hold')-.2,450,340,22]],.9);if(t>c('dot')+.8&&t<c('dot')+2.7){var z=C((t-c('dot')-.8)/1.9,0,1);p=[L(829,883,z),344,34]}u.tr('gun','translate('+p[0]+' '+p[1]+') rotate('+p[2]+')');
  var ed=c('end'),off=P(t,ed+.6,.8),px=L(0,120,off);u.tr('pg','translate('+px+' 0)');var gx=p[0]-100,gy=Math.min(462,p[1]+105);u.at('cd','d','M'+(114+px)+' 240C'+(200+px)+' 240 '+(180+px)+' 430 '+L(gx,gx,1)+' '+gy);
  u.sh('bar',c('heat')+1.4,c('dot'));u.at('hb','width',Math.max(1,292*C((t-c('heat')-1.6)/(c('dot')-c('heat')-2.4),0,1)));
  u.op('up',1);var lift=t>c('dot')-.2&&t<c('hold')+.2?1:0,uy=K(t,[[0,0],[c('dot')-.5,-175],[c('hold')+.2,0]],.6)[0];u.tr('up','translate('+(-uy*0)+' '+uy+')');u.op('tp1',W(t,c('fit')+.3,c('dot')-.4));
  for(var i=0;i<4;i++){var a=c('dot')+1+i*.5;u.op('d'+i,0);u.op('z'+i,t>a?1:0);if(t>c('hold')+.4)u.op('z'+i,1)}
  u.sh('hp',c('hold')+.3,c('stand')-.1);u.sh('cnt',c('hold')+1.6,c('stand')-.1);var k=C((t-c('hold')-1.8)/(c('stand')-c('hold')-2.4),0,1);u.at('cr','stroke-dashoffset',478*k);u.tx('x-c',''+Math.round(20*(1-k)));
  u.sh('sh',c('hot'),c('jam')-.1);u.at('hr','opacity',.5+.5*Math.sin(t*5));u.op('x-sh',P(t,u.f('hot',.45),.3));u.sh('sj',c('jam')+.2,c('burn')-.1);u.op('bj',P(t,u.f('jam',.7),.3));u.op('tj',P(t,u.f('jam',.35),.3));
  hud(u,$,[BLUE,ORG,GRN,RED],[[[c('hook'),c('dot')]],[[c('dot'),c('hold')]],[[c('hold'),c('stand')]],[[c('stand'),c('burn')],[ed,1e9]]])}}};

/* ================= Wire strippers ================= */
FILM['t-strip']=function(){
 var CU='#D98A3A',RW='#C0392B',s=bg('#EAF2FA');
 function strands(id,x,y,n,sp){var o='';for(var i=0;i<n;i++)o+='<path data-id="'+id+i+'" d="M'+x+' '+(y+(i-(n-1)/2)*sp)+'h240" stroke="'+CU+'" stroke-width="'+(sp*.78)+'" stroke-linecap="round"/>';return o}
 s+=g('a',strands('q',640,300,5,17)+lines('M760 300H870',CU,2,'opacity="0"')+R(-60,240,700,120,20,RW)+R(-60,256,700,20,10,'#E0695D')+g('ta',T(300,200,'plastic outside',40,{f:'#7E1F18'}))+g('tb',T(790,200,'metal inside',40,{f:'#A3460B'})));
 s+=g('b',bg('#EAF2FA')+R(860,150,300,320,22,'#1F6B4F')+T(1010,320,'board',44,{f:'#fff'})+R(840,290,50,50,6,INK)+g('wu',lines('M160 315H700',RW,30)+R(690,285,90,60,8,DRK)+lines('M780 315H832',MET,14))+tick('kb',560,180,52)+g('tk',T(430,470,'not connected',44,{f:GRN})));
 s+=g('c',bg('#EAF2FA')+goggles(640,280,2)+T(640,480,'safety glasses on',46));
 s+=g('d',bg('#EAF2FA')+g('jaw1','<path d="M380 60H980Q1010 60 1010 90V300H350V90Q350 60 380 60z" fill="#8A94A3" stroke="#5B6773" stroke-width="5"/>'+R(980,110,300,90,30,'#C0392B'))+g('jaw2','<path d="M350 300H1010V510Q1010 540 980 540H380Q350 540 350 510z" fill="#7B8696" stroke="#5B6773" stroke-width="5"/>'+R(980,400,300,90,30,'#C0392B'))+
  g('holes',[[440,18],[560,28],[690,40],[850,54]].map(function(h,i){return '<circle data-id="ho'+i+'" cx="'+h[0]+'" cy="300" r="'+h[1]+'" fill="#EAF2FA" stroke="#3A4654" stroke-width="6"/>'}).join(''))+g('wh','<circle cx="690" cy="300" r="38" fill="'+RW+'" stroke="#7E1F18" stroke-width="4"/>'+[[0,0],[13,0],[-13,0],[7,11],[-7,11],[7,-11],[-7,-11]].map(function(p){return '<circle cx="'+(690+p[0])+'" cy="'+(300+p[1])+'" r="6" fill="'+CU+'"/>'}).join(''))+g('mt',T(690,440,'just right',42,{f:'#fff'}))+g('bn1',T(560,180,'too small cuts the metal',38,{f:'#fff'})));
 s+=g('e',bg('#EAF2FA')+strands('v',560,300,5,17)+R(-60,240,640,120,16,RW)+R(-60,256,640,20,10,'#E0695D')+g('slug',R(580,240,220,120,16,RW)+R(580,256,220,20,10,'#E0695D'))+g('hf',lines('M582 400v36M800 400v36M582 418H800',NAVY,6)+T(800,484,'about half an inch',38))+
  g('tl','<path d="M-34 -250H34V-58L0 -46L-34 -58z" fill="#8A94A3" stroke="#5B6773" stroke-width="5" data-id="ju"/><path d="M-34 250H34V58L0 46L-34 58z" fill="#7B8696" stroke="#5B6773" stroke-width="5" data-id="jl"/>')+g('ar',lines('M900 170H1080',ORG,15)+'<path d="M1066 138L1118 170L1066 202z" fill="'+ORG+'"/>'+T(990,130,'pull',42,{f:'#A3460B'})));
 s+=g('f',bg('#EAF2FA')+strands('w',560,300,5,24)+R(-60,226,640,148,16,RW)+R(-60,246,640,22,10,'#E0695D')+tick('kf',980,300,60)+g('xf',T(980,220,'Cut strands!',42,{f:RED}))+tag('bg',640,500,'Use a bigger hole',ORG,38));
 s+=g('h',bg('#EAF2FA')+g('wa',lines('M60 250H470',RW,50)+lines('M470 250H650',CU,30))+g('wb',lines('M1220 250H810',INK,50)+lines('M810 250H630',CU,30))+g('zap','<path d="M640 130l22 62l58 -20l-34 52l60 26l-62 18l26 60l-54 -36l-28 60l-16 -64l-62 18l38 -52l-56 -30l66 -12z" fill="#FFD36B" stroke="'+RED+'" stroke-width="6"/>')+ban('bz',640,250,130)+T(640,480,'Keep bare wires apart',44));
 s+=g('i',bg('#EAF2FA')+'<path d="M480 250H800L760 560H520z" fill="#8A94A3" stroke="#5B6773" stroke-width="6"/>'+R(460,226,360,36,12,'#5B6773')+T(640,430,'Trash',56,{f:'#fff'})+[0,1,2].map(function(i){return g('s'+i,R(-34,-15,68,30,8,RW))}).join(''));
 return {svg:s+badge(1),hud:pills([['Check'],['Match'],['Pull'],['Look']]),alt:'A tool cuts only the plastic around a wire, and pulls it off to show the metal strands',draw:function(t,q,$){var u=use(t,q,$),c=u.c;$('world').setAttribute('transform','');
  var S=[0,c('ask')-.2,c('eye')-.1,c('hole')-.2,c('half')-.2,c('look')-.1,c('bare')-.1,c('trash')-.1,1e9];'abcdefhi'.split('').forEach(function(k,i){u.op(k,t>=S[i]&&t<S[i+1]?1:0)});
  if(t>=c('bad')+2.4&&t<c('bad')+4.6){u.op('f',0);u.op('d',1)}
  u.op('ta',P(t,u.f('hook',.38),.3));u.op('tb',P(t,u.f('hook',.12),.3));u.tr('wu','translate('+L(60,-90,P(t,c('ask')+3.2,.8))+' 0)');u.op('kb',P(t,c('ask')+4.2,.4));u.op('tk',P(t,c('ask')+4.2,.4));
  var bd=t>c('look'),op=Math.max(0,1-P(t,c('hole')+4,.8))*(bd?0:1);u.tr('jaw1','translate(0 0)');u.tr('jaw2','translate(0 0)');[0,1,2,3].forEach(function(i){u.at('ho'+i,'stroke',(bd?i==3:i==2)&&t>c('hole')+2?ORG:'#3A4654');u.at('ho'+i,'stroke-width',(bd?i==3:i==2)&&t>c('hole')+2?12:6)});
  u.op('wh',bd?0:P(t,c('hole')+2.6,.4));u.op('mt',bd?0:P(t,c('hole')+3,.4));u.op('bn1',0);if(bd){u.op('wh',1);u.tr('wh','translate('+L(0,160,P(t,c('bad')+2.8,.9))+' 0)')}
  var cl=P(t,c('pull')+.2,.8),pl=P(t,c('pull')+1.6,1.6);u.tr('tl','translate('+(580+560*pl)+' 300)');u.tr('ju','translate(0 '+L(-90,0,cl)+')');u.tr('jl','translate(0 '+L(90,0,cl)+')');u.tr('slug','translate('+560*pl+' 0)');u.sh('hf',c('half')+.4,c('pull')+.2);u.sh('ar',c('pull')+1.2,c('look'));
  var b=t>c('bad')-.1&&t<c('bad')+4.6;[0,1,2,3,4].forEach(function(i){u.at('w'+i,'d','M560 '+(300+(i-2)*24)+'h'+(b&&(i==0||i==1||i==4)?[70,96,0,0,60][i]:260))});u.op('kf',b?0:P(t,u.f('look',.6),.3));u.op('xf',b?1:0);u.op('bg',P(t,c('bad')+4.8,.3));
  var sp=K(t,[[0,0],[c('bare')+1.8,70]],.8)[0];u.tr('wa','translate('+-sp+' 0)');u.tr('wb','translate('+sp+' 0)');u.op('zap',t<c('bare')+1.8?1:0);u.op('bz',W(t,c('bare')+.7,c('bare')+1.9,.2));
  [0,1,2].forEach(function(i){var k=C((t-c('trash')-.4-i*.45)/1.1,0,1);u.tr('s'+i,'translate('+(560+i*80)+' '+L(40,270,k*k)+') rotate('+k*200+')');u.op('s'+i,k<1?1:0)});
  hud(u,$,[BLUE,ORG,GRN,NAVY],[[[c('ask'),c('hole')]],[[c('hole'),c('half')],[c('bad')+2.4,c('bare')]],[[c('half'),c('look')]],[[c('look'),c('bad')+2.4]]])}}};

/* ================= Power cutter ================= */
FILM['t-power']=function(){
 function cutter(id){return g(id,'<ellipse data-id="'+id+'s" cx="14" cy="20" rx="100" ry="66" fill="#000" opacity=".18"/><g data-id="'+id+'g">'+R(-250,-34,200,68,34,'#4A5A2E')+R(-90,-56,150,112,40,'#6E8B3D','stroke="#3E4F22" stroke-width="5"')+R(44,-34,58,68,14,DRK)+'<g data-id="'+id+'d"><circle cx="86" cy="0" r="27" fill="'+MET+'" stroke="#5B6773" stroke-width="4"/>'+lines('M86 -20V20M66 0H106','#5B6773',4)+'</g><circle data-id="'+id+'l" cx="-30" cy="0" r="17" fill="#FFB347" stroke="#fff" stroke-width="4"/>'+R(-150,-52,60,20,8,'#222B18')+'</g>')}
 var s=pair2(R(560,372,230,50,24,'#6E8B3D','stroke="#3E4F22" stroke-width="5"')+R(770,380,40,34,8,DRK));
 s+=g('b',bg()+[['thin',220,40],['thick',760,150]].map(function(k,i){return card(k[1],330-k[2]/2,300,k[2])+lines('M'+k[1]+' 330'+[1,2,3,4,5,6,7,8,9,10].map(function(j){return 'l15 '+(j%2?-k[2]*.34:k[2]*.34)+'l15 '+(j%2?k[2]*.34:-k[2]*.34)}).join(''),CBL,4)}).join('')+T(370,460,'¼ inch or less',40)+tick('kt',370,200,46)+ban('bt',910,330,120)+T(910,510,'too thick',40));
 s+=g('c',bg('#EAF2FA')+goggles(640,190,1.7)+T(640,340,'glasses with side shields',42)+T(640,430,'sleeves up',42)+T(640,510,'no jewelry',42));
 s+=g('d',bg()+R(60,60,1160,500,20,'#B98B55')+g('und',hand('uh',0,'translate(590 340) scale(.8)')+lines('M300 120C400 300 760 200 800 540',INK,18)+ban('bu1',590,330,90)+ban('bu2',400,200,70))+g('sheet',card(360,110,700,400)+dash('M360 220H1060',INK,6,'data-id="ln"')+lines('M360 220H361','#5A3A10',10,'data-id="slit"'))+hand('hh',0)+g('far',lines('M790 232V380M774 252l16 -20l16 20M774 360l16 20l16 -20',GRN,8)+T(680,318,'keep far',36,{f:GRN}))+cutter('ct')+grip('cg'));
 s+=tag('t1',560,540,'Lock button + trigger',NAVY)+tag('t2',560,540,'Full speed? Now cut.',GRN)+tag('t3',560,540,'Slow and steady',GRN)+tag('t4',560,540,'Lift, then let go',ORG)+tag('t5',560,540,'Let go. Step back.',RED)+tag('t6',640,540,'Look under it',NAVY);
 return {svg:s+badge(2),hud:pills([['Get ready'],['Check under'],['Cut'],['Lift']]),alt:'A power cutter moves slowly along a line on cardboard with a teacher beside the student',draw:function(t,q,$){var u=use(t,q,$),c=u.c;$('world').setAttribute('transform','');
  u.op('duo',t<c('thick')-.1?1:0);u.op('b',t>=c('thick')-.1&&t<c('eye')-.1?1:0);u.op('c',t>=c('eye')-.1&&t<c('line')-.1?1:0);u.op('d',t>=c('line')-.1?1:0);u.op('kt',P(t,c('thick')+2.4,.3));u.op('bt',P(t,c('thick')+3.4,.3));
  var lk=W(t,u.f('line',.22),c('hand')-.2,.6);u.at('sheet','opacity',1-.72*lk);u.op('und',lk>.02?1:0);u.at('und','opacity',W(t,u.f('line',.22),u.f('line',.98),.5));u.op('ln',P(t,c('line')+.2,.6));
  var h=K(t,[[0,900,800],[c('hand')+.2,900,520]],.9);u.tr('hh','translate('+h[0]+' '+h[1]+')');u.sh('far',c('hand')+1.6,c('on')+.2);
  var end=c('lift'),k=C((t-c('cut')-.3)/(end-c('cut')-.1),0,1),x=K(t,[[0,-200],[c('on')-.9,262]],.9)[0];if(t>c('cut'))x=L(262,974,k);var up=P(t,c('lift')+.5,.7);if(t>c('jam')-.05){x=620;up=0;k=.5}
  var run=t>c('on')+1.8&&t<c('lift')+3||t>c('jam')-.05&&t<c('jam')+.9;var jx=t>c('jam')-.05&&t<c('jam')+.9?3*Math.sin(t*50):0;u.tr('ct','translate('+(x+jx)+' 220)');u.tr('ctg','translate('+-14*up+' '+-40*up+') scale('+(1+.16*up)+')');u.op('cts',1);u.at('cts','opacity',.18-.06*up);u.tr('ctd','rotate('+(run?t*900:0)+' 86 0)');u.at('ctl','fill',run?'#7CE04A':'#FFB347');
  var rel=t>c('jam')+1.6;u.tr('cg','translate('+(x-185-14*up-(rel?150*P(t,c('jam')+1.6,.6):0))+' '+(220-40*up)+') rotate(90) scale('+(1+.1*up)+')');u.op('cg',t>c('on')-1?1:0);
  u.at('slit','d','M360 220H'+(t>c('cut')?Math.max(361,Math.min(1060,x+86)):361));
  u.sh('t6',u.f('line',.22),c('hand')-.1);u.sh('t1',c('on'),c('on')+2.6);u.sh('t2',c('on')+2.7,c('cut')-.05);u.sh('t3',c('cut'),c('lift')-.05);u.sh('t4',c('lift'),c('jam')-.05);u.op('t5',P(t,c('jam')+1,.3));
  hud(u,$,[BLUE,ORG,GRN,NAVY],[[[c('thick'),c('line')]],[[c('line'),c('on')]],[[c('on'),c('lift')]],[[c('lift'),c('jam')]]])}}};

/* ================= Box cutter and craft knife ================= */
function matt(){var o=R(150,60,980,500,18,'#4E9A78','stroke="#2F6B50" stroke-width="6"'),i;for(i=1;i<14;i++)o+=lines('M'+(150+i*70)+' 66V554','#6FB394',2);for(i=1;i<7;i++)o+=lines('M156 '+(60+i*70)+'H1124','#6FB394',2);return o}
function rul(x,y,h){var o=R(x,y,74,h,5,MET,'stroke="#5B6773" stroke-width="4"');for(var i=1;i<h/22;i++)o+=lines('M'+(x+70)+' '+(y+i*22)+'h-'+(i%2?14:26),'#5B6773',3);return o}
FILM['t-box']=function(){
 function bc(id){return g(id,g(id+'b','<path d="M-15 -8V-86L15 -62V-8z" fill="#EDF1F5" stroke="#5B6773" stroke-width="4"/>')+R(-24,-14,48,220,16,GOLD,'stroke="#8A6A00" stroke-width="5"')+g(id+'k',R(-10,30,20,38,7,DRK)))}
 var s=pair2('<g transform="translate(640 398) rotate(90) scale(.8)">'+R(-24,-100,48,210,16,GOLD,'stroke="#8A6A00" stroke-width="5"')+'</g>');
 s+=g('m',bg()+matt()+g('l',card(330,110,310,400))+g('r',card(640,110,310,400))+g('dl',dash('M640 110V510',INK,6))+lines('M640 110V111','#5A3A10',6,'data-id="slit"')+g('ru',rul(562,84,450))+g('zn',R(664,120,150,380,12,'#FBE0DD','stroke="'+RED+'" stroke-width="5" stroke-dasharray="14 12" fill-opacity=".7"')+T(739,300,'blade',32,{f:RED})+T(739,340,'path',32,{f:RED}))+hand('hb',0)+hand('hg',1)+bc('k')+grip('kg'));
 s+=g('o',bg()+'<g transform="translate(720 290) rotate(90) scale(2.1)">'+g('ob','<path d="M-15 -8V-86L15 -62V-8z" fill="#EDF1F5" stroke="#5B6773" stroke-width="4"/>')+R(-24,-14,48,220,16,GOLD,'stroke="#8A6A00" stroke-width="5"')+g('okk',R(-10,30,20,38,7,DRK))+'</g>'+T(640,500,'only a little',46));
 s+=g('n',R(1010,90,230,120,20,'#fff','stroke="'+ORG+'" stroke-width="5"')+T(1125,168,'',46,{f:'#A3460B',id:'x-n'}))+tag('cl',640,540,'Close it every time',RED)+tag('du',640,540,'Hard to cut? Tell your teacher.',RED,32)+tag('gv',300,540,'Glove on',NAVY);
 return {svg:s+badge(2),hud:pills([['Set up'],['Hand safe'],['Light cuts'],['Close']]),alt:'A box cutter makes several light cuts along a metal ruler, with the other hand away from the blade',draw:function(t,q,$){var u=use(t,q,$),c=u.c;$('world').setAttribute('transform','');
  u.op('duo',t<c('mat')-.1?1:0);var o=t>=c('out')-.1&&t<c('cut')-.3;u.op('o',o?1:0);u.op('m',t>=c('mat')-.1&&!o?1:0);
  var sl=P(t,c('out')+.8,1.2);u.tr('ob','translate(0 '+L(76,36,sl)+')');u.tr('okk','translate(0 '+L(40,0,sl)+')');u.op('dl',t<c('cut')?1:.0);u.op('ru',P(t,c('mat')+1.8,.6));u.tr('ru','translate('+L(-300,0,P(t,c('mat')+1.8,.8))+' 0)');
  var g1=t>c('glove')+1,hy=K(t,[[0,470,900],[c('glove')+.2,430,470],[c('hand')+.3,494,350]],.9),lf=t>c('close')+1?90:0;u.tr('hb','translate('+hy[0]+' '+hy[1]+')');u.tr('hg','translate('+(hy[0]-lf*P(t,c('close')+1,.7))+' '+hy[1]+')');u.op('hb',g1?0:1);u.op('hg',g1?1:0);u.sh('gv',c('glove')+.8,c('hand')-.1);u.sh('zn',c('hand')+.6,c('out')-.1);
  /* passes */
  var A=[[c('cut')+.2,2.2],[c('again')+.3,1.5],[c('again')+2.3,1.4],[c('again')+4.1,1.3]],y=118,x=640,n=0,dn=0;A.forEach(function(a,i){if(t>=a[0]){n=i+1;dn=C((t-a[0])/a[1],0,1);y=L(118,506,E(dn))}});if(t<A[0][0])y=K(t,[[0,118]],1)[0];
  for(var i=1;i<4;i++){var b=A[i][0]-.45;if(t>b&&t<A[i][0])y=L(506,118,E((t-b)/.45))}
  var op=t>c('cut')-.3&&t<c('close')+.4||t>c('dull')?1:0;var pk=P(t,c('close')-.1,.7);if(t>c('close')-.1&&t<c('dull')-.1){x=L(640,1050,pk);y=L(506,300,pk)}var wrk=t>=c('cut')-.3&&t<c('dull')-.1;if(t>=c('dull')-.1){wrk=true;x=640;y=300}
  u.op('k',wrk?1:0);u.op('kg',wrk&&t<c('close')+1.5||t>=c('dull')-.1?1:0);u.tr('k','translate('+x+' '+(y+62)+')');u.tr('kb','translate(0 '+(op?28:80)+')');u.tr('kk','translate(0 '+(op?0:40)+')');u.tr('kg','translate('+(x+6)+' '+(y+190)+') rotate(-14)');
  u.at('slit','stroke-width',[6,5,8,11,14][n]);u.at('slit','d','M640 110V'+(n>1?510:n==1?Math.max(111,y+4):111));var ap=P(t,c('close')-.2,.7);if(t>=c('dull')-.1){ap=0;u.at('slit','d','M640 110V'+300);u.at('slit','stroke-width',5)}u.tr('l','translate('+-26*ap+' 0)');u.tr('r','translate('+26*ap+' 0)');u.op('slit',ap>.3?0:1);if(ap>0)u.op('ru',1-ap);
  u.op('n',n&&t<c('close')-.2?1:0);u.tx('x-n','Cut '+n);u.sh('cl',c('close')+.6,c('dull')-.1);u.op('du',P(t,c('dull')+.3,.3));
  hud(u,$,[BLUE,ORG,GRN,RED],[[[c('mat'),c('hand')]],[[c('hand'),c('out')]],[[c('out'),c('close')]],[[c('close'),c('dull')]]])}}};
FILM['t-knife']=function(){
 function kn(id){return g(id,'<path d="M0 0L-13 -46L13 -52z" fill="#EDF1F5" stroke="#5B6773" stroke-width="3" stroke-linejoin="round"/>'+R(-15,-100,30,52,5,'#8A94A3')+R(-12,-270,24,172,10,BLUE,'stroke="#1F4D78" stroke-width="4"')+g(id+'c','<path d="M-20 -104V-14q0 -16 20 -20q20 4 20 20V-104z" transform="translate(0 12)" fill="#C0392B" stroke="#7E1F18" stroke-width="4"/>'))}
 var s=pair2('<g transform="translate(720 398) rotate(-90) scale(.8)">'+R(-12,-270,24,172,10,BLUE)+R(-20,-104,40,90,8,'#C0392B')+'</g>');
 s+=g('m',bg()+matt()+g('sh',card(400,90,480,440)+g('wd',R(540,210,200,200,0,BG))+dash('M540 210H740V410H540z',INK,5)+['M740 210V410','M740 410H540','M540 410V210','M540 210H740'].map(function(d,i){return lines(d,'#5A3A10',8,pct('e'+i))}).join(''))+g('ru',rul(656,130,360))+hand('hb',0)+hand('hg',1)+kn('k')+grip('kg'));
 s+=g('p',bg()+'<g transform="translate(560 470) rotate(38) scale(1.25)">'+'<path d="M0 0L-13 -46L13 -52z" fill="#EDF1F5" stroke="#5B6773" stroke-width="3"/>'+R(-15,-100,30,52,5,'#8A94A3')+R(-12,-270,24,172,10,BLUE,'stroke="#1F4D78" stroke-width="4"')+R(-66,-150,62,30,15,SKIN,'stroke="'+SKL+'" stroke-width="4"')+R(-62,-112,58,30,15,SKIN,'stroke="'+SKL+'" stroke-width="4"')+R(4,-140,64,32,16,SKIN,'stroke="'+SKL+'" stroke-width="4"')+'</g>'+card(300,470,680,34)+T(400,240,'like a pencil',46));
 s+=g('f',bg('#EAF2FA')+R(-40,540,1360,90,0,'#C3CCD6')+R(60,230,520,34,6,'#B98B55')+R(120,264,30,280,0,CBL)+R(500,264,30,280,0,CBL)+g('ft',person('pp',BLUE,'#8D5A3B','#2B1B12','translate(0 0) scale(1.25)'))+g('fk','<g transform="scale(.62)">'+'<path d="M0 0L-13 -46L13 -52z" fill="#EDF1F5" stroke="#5B6773" stroke-width="3"/>'+R(-15,-100,30,52,5,'#8A94A3')+R(-12,-270,24,172,10,BLUE)+'</g>')+tag('sb',1000,120,'Step back',RED,42));
 s+=g('z',bg()+R(700,170,300,340,24,'#D9A400','stroke="#8A6A00" stroke-width="6"')+R(780,196,140,22,8,INK)+T(850,340,'used',46,{f:INK})+T(850,396,'blades',46,{f:INK})+g('tr2','<path d="M250 280H470L444 510H276z" fill="#8A94A3" stroke="#5B6773" stroke-width="6"/>'+T(360,420,'Trash',44,{f:'#fff'}))+ban('bt',360,390,130)+g('bl','<path d="M0 34L-12 -34L12 -26z" fill="#EDF1F5" stroke="#5B6773" stroke-width="4"/>'));
 s+=tag('cp',800,540,'Cap on',GRN)+tag('gv',300,540,'Glove on',NAVY)+tag('tu',200,300,'turn it',GRN,30);
 return {svg:s+badge(2),hud:pills([['Set up'],['Light cuts'],['Turn'],['Cap on']]),alt:'A craft knife cuts a small window in cardboard with light cuts, turning the cardboard for each side',draw:function(t,q,$){var u=use(t,q,$),c=u.c;$('world').setAttribute('transform','');
  u.op('duo',t<c('small')-.1?1:0);var pp=t>=c('pencil')-.1&&t<u.f('pencil',.5),ff=t>=c('fall')-.1&&t<c('cap')-.1,zz=t>=c('old')-.1;u.op('p',pp?1:0);u.op('f',ff?1:0);u.op('z',zz?1:0);u.op('m',t>=c('small')-.1&&!pp&&!ff&&!zz?1:0);
  var full=t<c('set')-.1;for(var i=0;i<4;i++)u.at('e'+i,'stroke-dashoffset',full?0:1);u.op('wd',full||t>=c('cap')-.1?1:0);
  var hx=K(t,[[0,456,900],[c('set')+1,456,470]],.9),gl=t>c('set')+2.4;u.tr('hb','translate('+hx[0]+' '+hx[1]+')');u.tr('hg','translate('+hx[0]+' '+hx[1]+')');u.op('hb',gl?0:1);u.op('hg',gl?1:0);u.sh('gv',c('set')+2.3,c('pencil')-.1);
  u.op('ru',t>c('pencil')&&t<c('turn')-.1?P(t,u.f('pencil',.6),.5):0);
  /* three light passes on side 1, then turn */
  var y=210,L0=c('light')+.2,n=0;for(i=0;i<3;i++){var a=L0+i*1.55;if(t>=a){n=i+1;y=L(210,410,E((t-a)/1.05));if(t>a+1.1&&i<2)y=L(410,210,E((t-a-1.1)/.4))}}
  var rot=0;if(t>=c('light'))u.at('e0','stroke-dashoffset',n>1?0:1-(y-210)/200);u.at('e0','stroke-width',t<c('light')||t>=c('cap')-.1?8:4+2*n);
  if(t>=c('turn')-.1){n=3;var T0=c('turn')+1.5,k=P(t,T0,1);rot=90*k;u.at('e0','stroke-dashoffset',0);y=210;if(t>T0+1.3){y=L(210,410,E((t-T0-1.3)/1.1));u.at('e1','stroke-dashoffset',1-(y-210)/200)}}
  if(t>=c('cap')-.1){rot=0;for(i=0;i<4;i++)u.at('e'+i,'stroke-dashoffset',0)}u.tr('sh','rotate('+-rot+' 640 310)');
  var rest=t>=c('cap')-.1,kp=t<c('pencil')?[1010,470]:rest?[1010,470]:[740,y],lf=t>=c('turn')+1&&t<c('turn')+2.7;if(lf)kp=[850,160];u.tr('k','translate('+kp[0]+' '+kp[1]+') rotate('+(rest||t<c('pencil')?0:24)+')');u.op('kc',t<c('pencil')||t>c('cap')+.9?1:0);u.op('kg',!rest&&t>c('pencil')?1:0);u.tr('kg','translate('+(kp[0]+88)+' '+(kp[1]-120)+') rotate(-62) scale(.8)');u.op('k',t<c('set')-.1?0:1);
  u.sh('tu',c('turn')+1.2,c('fall')-.2);u.sh('cp',c('cap')+.9,c('old')-.1);
  var fk=C((t-c('fall')-.5)/1,0,1),bk=P(t,c('fall')+1,.7);u.tr('fk','translate('+L(560,640,Math.min(1,fk*2))+' '+L(228,540,fk*fk)+') rotate('+L(-90,84,Math.min(1,fk*1.3))+')');u.tr('ft','translate('+L(720,980,bk)+' 262)');u.op('sb',P(t,c('fall')+1.2,.3));
  var bk2=K(t,[[0,620,110],[c('old')+.8,850,120],[c('old')+1.7,850,215]],.8);u.tr('bl','translate('+bk2[0]+' '+bk2[1]+')');u.op('bl',t>c('old')+2.3?0:1);u.op('bt',P(t,u.f('old',.45),.3));
  hud(u,$,[BLUE,ORG,GRN,RED],[[[c('small'),c('light')]],[[c('light'),c('turn')]],[[c('turn'),c('fall')]],[[c('cap'),c('old')]]])}}};

/* ================= Box Rover, the whole build ================= */
FILM['how-rover']=function(){
 var s=bg('#EAF2FA')+R(-40,500,1360,140,0,'#C3CCD6');
 function wheel(id,x,y,r){return g(id,'<circle r="'+r+'" fill="'+INK+'"/><circle r="'+r*.62+'" fill="'+MET+'"/>'+lines('M0 '+-r*.55+'V'+r*.55+'M'+-r*.55+' 0H'+r*.55,'#5B6773',9)+'<circle r="9" fill="'+DRK+'"/>','translate('+x+' '+y+')')}
 var tp=function(x,y,w,h){return R(x,y,w,h,3,'#F5E3A0','stroke="#B89B2E" stroke-width="3"')};
 s+=g('rv',
  g('drv',R(420,60,120,190,20,ORG)+'<circle cx="480" cy="26" r="52" fill="'+CB+'" stroke="'+CBL+'" stroke-width="5"/><circle cx="496" cy="16" r="6" fill="#1A1A1A"/><circle cx="462" cy="16" r="6" fill="#1A1A1A"/>'+lines('M464 42q16 14 32 0','#1A1A1A',5)+lines('M530 110L640 130',ORG,24))+
  g('str','<g transform="translate(690 178) rotate(-24)">'+R(-10,8,20,60,5,'#8A94A3')+'<ellipse data-id="sw" rx="74" ry="24" fill="'+CB+'" stroke="'+CBL+'" stroke-width="7"/><path data-id="sm" d="M-60 0H60" stroke="'+CBL+'" stroke-width="6"/></g>'+R(660,226,64,40,6,BLUE))+
  g('flp','<path d="M330 200L300 120H420L440 200M560 200L590 120H820L850 200" fill="'+CB+'" stroke="'+CBL+'" stroke-width="5"/>')+
  g('box',card(330,200,520,200)+lines('M590 204V396',CBL,3))+g('btp',tp(520,384,140,34))+
  g('wl2',wheel('wA',776,440,60))+
  g('bt',R(370,402,170,54,8,'#5B6470')+T(455,439,'battery',28,{f:'#fff'})+'<circle cx="430" cy="478" r="22" fill="#fff" stroke="#8A94A3" stroke-width="5"/>')+
  g('sv',R(680,402,100,50,6,BLUE,'stroke="#1F4D78" stroke-width="4"')+lines('M680 426H640V352','#C0392B',7,'data-id="svw"'))+g('stp',tp(700,386,30,56)+tp(746,386,30,56))+g('wl',wheel('wB',730,432,68))+
  g('ho','<circle cx="640" cy="350" r="15" fill="#3A2A10"/><circle cx="560" cy="350" r="15" fill="#3A2A10"/>')+g('hox',lines('M628 338l24 24M652 338l-24 24M548 338l24 24M572 338l-24 24',RED,7))+
  g('led',[250,320].map(function(y){return R(840,y-12,18,24,3,DRK)+'<path d="M858 '+(y-15)+'h16a15 15 0 0 1 0 30h-16z" data-id="ld'+y+'" fill="#FFE066" stroke="#8A6A00" stroke-width="3"/>'}).join(''))+
  g('sen',card(800,166,14,40)+card(828,166,14,40)+R(784,128,76,48,8,BLUE,'stroke="#1F4D78" stroke-width="4"')+'<circle cx="862" cy="152" r="13" fill="#fff" stroke="#1F4D78" stroke-width="4"/>')+
  g('eye','<path d="M880 152L1180 60V244z" fill="'+BLUE+'" opacity=".25"/>'));
 s+=g('zoom','<g transform="translate(380 40)">'+R(60,70,400,300,24,'#fff','stroke="#CFE0F2" stroke-width="6"')+R(90,180,90,90,8,BLUE)+g('zh',R(180,212,40,26,4,'#fff','stroke="'+NAVY+'" stroke-width="4"'))+g('zw',R(236,110,44,230,16,INK)+R(230,206,56,38,4,MET))+g('zs',R(330,216,54,18,4,DRK)+R(384,204,14,42,4,DRK))+T(260,410,'small screw, no glue',34)+'</g>');
 s+=g('good',tick('g1',1050,420,34)+T(1100,431,'touches',34,{a:'start'})+tick('g2',1050,330,34)+T(1100,341,'spins',34,{a:'start'}));
 s+=g('bd',bg('#EAF2FA')+R(440,10,400,562,24,'#1F6B4F')+[['Servos 1','Left wheel',BLUE],['Servos 2','Right wheel',BLUE],['Servos 3','Steering',BLUE],['Tri-color 1','Light',GRN],['Tri-color 2','Light',GRN],['Sensors 1','Distance sensor',ORG]].map(function(p,i){var y=34+i*88,lft=i%2==0,x=lft?50:900;return R(480,y,320,66,10,'#fff','data-id="pr'+i+'"')+T(640,y+45,p[0],34)+g('pp'+i,lines(lft?'M380 '+(y+33)+'H480':'M900 '+(y+33)+'H800',p[2],11)+R(x,y,330,66,12,p[2])+T(x+165,y+45,p[1],34,{f:'#fff'}))}).join(''));
 s+=tag('po',215,548,'Power off',RED)+tag('tc',1050,60,'Teacher helps you cut',RED,28)+tag('ck',1060,90,'Teacher check',NAVY)+tag('ph',1060,170,'Then take a photo',GRN)+tag('go',1090,110,'Ready for code!',GRN);
 return {svg:s+MAY,hud:pills([['Box'],['Lights'],['Connect'],['Driver']].map(function(x){return x})),alt:'A cardboard box gets wheels, a battery, lights, a steering wheel, a sensor, and a driver',draw:function(t,q,$){var u=use(t,q,$),c=u.c;$('world').setAttribute('transform','');
  var in1=function(id,a,dx,dy){var hk=t<c('box')-.3,k=hk?1:P(t,a,.8);u.op(id,Math.min(1,k*3));u.tr(id,'translate('+(dx||0)*(1-k)+' '+(dy||0)*(1-k)+')')};
  in1('box',c('box'),0,-60);in1('btp',c('box')+1,0,80);u.op('flp',t>=c('box')-.3?W(t,c('box')+.1,c('box')+3.4,.5):0);
  in1('wl',c('test')-.1,0,160);in1('wl2',c('test')-.1,0,160);in1('sv',c('test')-.4,0,160);u.sh('stp',c('test')+.4,c('glue')+1);in1('bt',c('bat')+.2,-300,0);
  u.op('zoom',W(t,c('wheel'),c('test')-.4));var a=P(t,c('wheel')+1,.8),b=P(t,c('wheel')+2.6,.8);u.tr('zw','translate('+L(90,0,a)+' 0)');u.tr('zs','translate('+L(60,-54,b)+' 0)');u.op('zs',P(t,c('wheel')+2.2,.3));
  u.op('good',W(t,c('test')+2.6,c('glue')-.1));u.op('g1',P(t,c('test')+2.8,.3));u.op('g2',P(t,c('test')+4.8,.3));
  var hk=t<c('box')-.3;in1('ho',c('hole')+3.2,0,0);u.op('hox',W(t,c('hole')+1.2,c('hole')+3.3));u.sh('tc',c('hole')+1.8,c('head'));u.at('svw','opacity',hk||t>c('hole')+3.4?1:t>c('test')?.0:0);in1('led',c('head')+1,240,0);var on=hk||t>c('end');u.at('ld250','fill',on?'#FFE066':'#F4EFD8');u.at('ld320','fill',on?'#FFE066':'#F4EFD8');
  in1('str',c('steer')+.4,0,-220);u.tr('sm','rotate('+(t>c('steer')+2.4&&t<c('sens')||t>c('end')?30*Math.sin(t*2.6):0)+')');in1('sen',c('sens')+.4,0,-180);u.op('eye',Math.max(W(t,u.f('sens',.7),c('off')-.1),0));in1('drv',c('drive')+.4,-260,-120);
  u.sh('po',c('off')+.2,c('chk')-.1);var B=t>=c('off')+1.6&&t<c('chk')-.1;u.op('bd',B?1:0);if(B){var st=[c('p1'),u.f('p1',.36),u.f('p1',.68),c('p2'),c('p2')+.9,u.f('p2',.55)];st.forEach(function(z,i){u.op('pp'+i,P(t,z+.3,.4));u.at('pr'+i,'fill',t>z&&t<(st[i+1]||c('chk'))?'#FFD79A':'#fff')})}
  u.op('ck',W(t,c('chk')+.2,c('drive')-.1));u.op('ph',W(t,u.f('chk',.45),c('drive')-.1));u.op('go',P(t,c('end')+.2,.4));
  var mv=hk?t:t>c('end')?t-c('end'):0,mx=hk?0:mv>1.2?60*E((mv-1.2)/1.6):0,ro=hk?t*90:t>c('test')+4.2&&t<c('glue')?(t-c('test'))*160:mx*2;u.tr('rv','translate('+(mx+95)+' 75) scale(.85)');u.op('rv',1-W(t,c('wheel'),c('test')-.4));u.tr('wA','translate(776 440) rotate('+ro+')');u.tr('wB','translate(730 432) rotate('+ro+')');
  hud(u,$,[BLUE,ORG,GRN,NAVY],[[[c('box'),c('hole')]],[[c('hole'),c('off')]],[[c('off'),c('drive')]],[[c('drive'),1e9]]])}}};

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
