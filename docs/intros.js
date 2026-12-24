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
