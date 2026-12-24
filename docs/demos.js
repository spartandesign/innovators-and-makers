/* Concept animations and Listen buttons for the course guides. */
(function(){
var NS='http://www.w3.org/2000/svg',calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var HEART=['.#.#.','#####','#####','.###.','..#..'],SMALL=['.....','.#.#.','.###.','..#..','.....'],OFF=['.....','.....','.....','.....','.....'];
function el(p,t,a,x){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;p.appendChild(e);return e}
function txt(p,x,y,s,o){o=o||{};return el(p,'text',{x:x,y:y,'font-size':o.z||18,'text-anchor':o.a||'middle','font-weight':o.w||600,fill:o.c||'#1A1A1A'},s)}
function svg(h,w,ht,label){var s=el(h,'svg',{viewBox:'0 0 '+w+' '+ht,role:'img','aria-label':label,'font-family':'system-ui,Arial,sans-serif'});return s}
function leds(p,x,y,s,g){var a=[];for(var r=0;r<5;r++)for(var c=0;c<5;c++)a.push(el(p,'rect',{x:x+c*g,y:y+r*g,width:s,height:s,rx:3,fill:'#3A4757'}));return function(m){a.forEach(function(e,i){e.setAttribute('fill',m[i/5|0][i%5]=='#'?'#FF5A3C':'#3A4757')})}}
function button(p,t,f){var b=document.createElement('button');b.type='button';b.className='demo__btn';b.textContent=t;b.onclick=f;p.appendChild(b);return b}
function range(p,label,v,f){var l=document.createElement('label');l.className='demo__range';var s=document.createElement('span');s.textContent=label;var i=document.createElement('input');i.type='range';i.min=0;i.max=1023;i.value=v;i.oninput=function(){f(+i.value)};l.appendChild(s);l.appendChild(i);p.appendChild(l);return i}
function say(p){var o=document.createElement('p');o.className='demo__say';o.setAttribute('aria-live','polite');p.appendChild(o);return function(t){if(o.textContent!=t)o.textContent=t}}
var D={};
/* 1. input -> code -> output */
D.flow=function(h){
 var s=svg(h,640,230,'A button press travels to the code, and the code turns on the lights');
 [[20,'Input'],[240,'Code'],[460,'Output']].forEach(function(b){el(s,'rect',{x:b[0],y:44,width:160,height:150,rx:16,fill:'#F2F7FC',stroke:'#2E75B6','stroke-width':3});txt(s,b[0]+80,30,b[1],{z:20,w:800,c:'#1F3864'})});
 [[184,236],[404,456]].forEach(function(a){el(s,'path',{d:'M'+a[0]+' 119H'+a[1],stroke:'#8A94A3','stroke-width':5,'stroke-linecap':'round','stroke-dasharray':'2 12'})});
 var g=el(s,'g',{style:'cursor:pointer'});el(g,'rect',{x:60,y:76,width:80,height:80,rx:12,fill:'#1B2530'});var k=el(g,'circle',{cx:100,cy:116,r:24,fill:'#5B6773',stroke:'#A8B3BF','stroke-width':4});txt(g,100,180,'button A',{z:16});
 var cb=[['on button A',86,'#B100B1'],['show heart',126,'#1777D1']].map(function(c){var r=el(s,'rect',{x:256,y:c[1],width:128,height:34,rx:6,fill:c[2],opacity:.45});txt(s,320,c[1]+23,c[0],{z:16,c:'#fff'});return r});
 el(s,'rect',{x:480,y:62,width:120,height:114,rx:12,fill:'#1B2530'});var L=leds(s,490,70,16,20.5),dot=el(s,'circle',{cx:100,cy:116,r:11,fill:'#C55A11',opacity:0}),busy=0,o;
 function mv(a,b,ms,done){if(calm){dot.setAttribute('cx',b);return setTimeout(done,250)}var t0=performance.now();(function f(t){var q=Math.min(1,(t-t0)/ms);dot.setAttribute('cx',a+(b-a)*q);q<1?requestAnimationFrame(f):done()})(t0)}
 function go(){if(busy)return;busy=1;L(OFF);k.setAttribute('r',18);k.setAttribute('fill','#C55A11');dot.setAttribute('opacity',1);o('You press the button. The micro:bit notices.');
  mv(100,250,900,function(){k.setAttribute('r',24);k.setAttribute('fill','#5B6773');cb.forEach(function(c){c.setAttribute('opacity',1)});o('The code runs, top to bottom.');setTimeout(function(){mv(390,475,700,function(){dot.setAttribute('opacity',0);cb.forEach(function(c){c.setAttribute('opacity',.45)});L(HEART);o('The lights show the picture.');setTimeout(function(){busy=0},300)})},1100)})}
 g.onclick=go;var c=document.createElement('div');c.className='demo__ctl';h.appendChild(c);button(c,'Press button A',go);o=say(h);o('Press the button to watch the signal move.')};
/* 2. two answers or many */
D.kinds=function(h){
 var s=svg(h,640,300,'A switch jumps between two levels. A slider can stop anywhere.'),on=0,v=300,A=[],B=[];
 [[20,'Switch'],[330,'Slider']].forEach(function(b){el(s,'rect',{x:b[0],y:40,width:290,height:240,rx:14,fill:'#fff',stroke:'#CFE0F2','stroke-width':3});txt(s,b[0]+145,28,b[1],{z:20,w:800,c:'#1F3864'})});
 var pa=el(s,'polyline',{fill:'none',stroke:'#C55A11','stroke-width':6,'stroke-linejoin':'round'}),pb=el(s,'polyline',{fill:'none',stroke:'#2E75B6','stroke-width':6,'stroke-linejoin':'round'});
 for(var i=0;i<56;i++){A.push(0);B.push(300)}
 function draw(){pa.setAttribute('points',A.map(function(q,i){return (32+i*4.8)+','+(q?80:240)}).join(' '));pb.setAttribute('points',B.map(function(q,i){return (342+i*4.8)+','+(255-q/1023*190)}).join(' '))}
 function tick(){A.push(on);A.shift();B.push(v);B.shift();draw()}
 draw();var c=document.createElement('div');c.className='demo__ctl';h.appendChild(c);
 var b=button(c,'Turn the switch on',function(){on=1-on;b.textContent=on?'Turn the switch off':'Turn the switch on';if(calm)for(var i=0;i<20;i++)tick()});range(c,'Move the slider',v,function(x){v=x;if(calm)tick()});
 var o=say(h);o('Watch each line. How many different heights can each one have? Which is digital, and which is analog?');
 if(!calm){var vis=0;new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(h);setInterval(function(){if(vis)tick()},70)}};
/* 3. threshold */
D.threshold=function(h){
 var s=svg(h,640,330,'A sensor bar rises past a threshold line and the picture changes'),v=250,t=500;
 txt(s,95,28,'Sensor',{z:20,w:800,c:'#1F3864'});el(s,'rect',{x:60,y:44,width:70,height:260,rx:10,fill:'#E9EEF5'});var bar=el(s,'rect',{x:60,width:70,rx:10}),num=txt(s,95,0,'',{z:19,w:800});
 var ln=el(s,'line',{x1:44,x2:190,stroke:'#C0392B','stroke-width':5,'stroke-dasharray':'10 6'}),lt=txt(s,196,0,'',{z:16,a:'start',c:'#C0392B',w:800});
 function row(y,w){var g=el(s,'g',{});return {r:el(g,'rect',{x:326,y:y,width:166,height:40,rx:8,fill:'#0B8A8C'}),t:txt(g,338,y+26,w,{z:17,a:'start',c:'#fff'})}}
 var q=row(60,''),a=row(116,'then: big heart'),e=row(172,'else: small heart');
 el(s,'rect',{x:508,y:76,width:122,height:122,rx:14,fill:'#1B2530'});var L=leds(s,519,87,16,21);
 var o;function draw(){var H=v/1023*260,y=304-t/1023*260;bar.setAttribute('height',H);bar.setAttribute('y',304-H);var hi=v>t;bar.setAttribute('fill',hi?'#C55A11':'#2E75B6');num.textContent=v;num.setAttribute('y',Math.max(64,Math.min(298,304-H-8)));ln.setAttribute('y1',y);ln.setAttribute('y2',y);lt.textContent='threshold '+t;lt.setAttribute('y',Math.max(56,y-8));q.t.textContent='if sensor > '+t;a.r.setAttribute('opacity',hi?1:.3);e.r.setAttribute('opacity',hi?.3:1);a.t.setAttribute('fill',hi?'#fff':'#1A1A1A');e.t.setAttribute('fill',hi?'#1A1A1A':'#fff');L(hi?HEART:SMALL);o&&o(hi?v+' is greater than '+t+', so the then picture shows.':v+' is not greater than '+t+', so the else picture shows.')}
 var c=document.createElement('div');c.className='demo__ctl';h.appendChild(c);range(c,'Move the sensor',v,function(x){v=x;draw()});range(c,'Move the threshold',t,function(x){t=x;draw()});o=say(h);draw()};
/* 4. copper tape */
D.tape=function(h){
 var s=svg(h,640,270,'Two copper strips. When they touch, the signal can flow from 3V to pin 1.'),on=0;
 el(s,'rect',{x:30,y:150,width:580,height:84,rx:14,fill:'#1B2530'});[[150,'P1'],[490,'3V']].forEach(function(p){el(s,'rect',{x:p[0]-32,y:196,width:64,height:38,rx:6,fill:'#C99A3C'});txt(s,p[0],221,p[1],{z:18})});
 var w=[el(s,'path',{d:'M150 196V80H262',fill:'none',stroke:'#D9A400','stroke-width':7}),el(s,'path',{d:'M490 196V80H378',fill:'none',stroke:'#C0392B','stroke-width':7})];
 el(s,'rect',{x:200,y:68,width:106,height:24,rx:4,fill:'#B87333'});var m=el(s,'rect',{x:334,y:68,width:106,height:24,rx:4,fill:'#B87333'});txt(s,320,34,'copper tape',{z:18,c:'#6B3E12'});var gap=txt(s,320,120,'gap',{z:17,c:'#C0392B',w:800});
 var P=[];for(var i=0;i<6;i++)P.push(el(s,'circle',{r:7,fill:'#FFE680',stroke:'#8A5400','stroke-width':2,opacity:0}));
 function pos(d){d%=572;return d<116?[490,196-d]:d<456?[490-(d-116),80]:[150,80+(d-456)]}
 var k=0,o,b;function draw(){m.setAttribute('x',on?290:334);gap.setAttribute('opacity',on?0:1);P.forEach(function(p,i){var q=pos(k+i*95);p.setAttribute('cx',q[0]);p.setAttribute('cy',q[1]);p.setAttribute('opacity',on?1:0)})}
 (function f(){if(on&&!calm){k+=2.2;draw()}requestAnimationFrame(f)})();
 var c=document.createElement('div');c.className='demo__ctl';h.appendChild(c);b=button(c,'Press the strips together',function(){on=1-on;b.textContent=on?'Let go':'Press the strips together';draw();o(on?'The strips touch. The path is complete, so the signal reaches pin 1.':'There is a gap. The signal cannot cross it.')});o=say(h);o('There is a gap. The signal cannot cross it.');draw()};
/*@2*/
function ctl(h){var c=document.createElement('div');c.className='demo__ctl';h.appendChild(c);return c}
function box(p,x,y,w,hh,t,o){o=o||{};var r=el(p,'rect',{x:x,y:y,width:w,height:hh,rx:o.r||12,fill:o.f||'#F2F7FC',stroke:o.s||'#2E75B6','stroke-width':o.sw||3}),L=String(t).split('|'),n=L.length,T=L.map(function(l,i){return txt(p,x+w/2,y+hh/2+6+(i-(n-1)/2)*21,l,{z:o.z||17,c:o.c,w:o.w})});return {r:r,t:T}}
function arrow(p,x1,y1,x2,y2,c){c=c||'#8A94A3';el(p,'path',{d:'M'+x1+' '+y1+'L'+x2+' '+y2,stroke:c,'stroke-width':4,'stroke-linecap':'round'});var a=Math.atan2(y2-y1,x2-x1),q=function(d){return (x2-13*Math.cos(a+d))+' '+(y2-13*Math.sin(a+d))};el(p,'path',{d:'M'+q(.5)+'L'+x2+' '+y2+'L'+q(-.5),fill:'none',stroke:c,'stroke-width':4,'stroke-linecap':'round'})}
/* step-through: Next / Start over */
function walk(h,caps,draw){var i=0,c=ctl(h),n=button(c,'Next step',function(){i=(i+1)%caps.length;up()}),o=say(h);function up(){draw(i);o(caps[i]);n.textContent=i==caps.length-1?'Start over':'Next step'}up()}
var ON='#FFE1C2',HI='#C55A11';
/* 1.1 message moving through a computer */
D.message=function(h){
 var s=svg(h,640,190,'A message moves from a person, to the keyboard, to the processor, to the screen'),N=['You','Keyboard','Processor','Screen'],B=N.map(function(t,i){return box(s,12+i*160,60,136,80,t)}),k;
 for(k=0;k<3;k++)arrow(s,152+k*160,100,168+k*160,100);var d=el(s,'circle',{cy:44,r:12,fill:HI}),m=txt(s,0,28,'',{z:16,c:HI,w:800});
 walk(h,['You want to type the letter H.','The keyboard is an input. It turns your key press into a signal.','The processor is the brain. It follows the program and decides what to do.','The screen is an output. It shows the letter H.'],function(i){B.forEach(function(b,j){b.r.setAttribute('fill',j==i?ON:'#F2F7FC');b.r.setAttribute('stroke',j==i?HI:'#2E75B6')});d.setAttribute('cx',80+i*160);m.setAttribute('x',80+i*160);m.textContent=['idea','signal','working','H'][i]})};
/* 1.2 yes / no choice */
D.decision=function(h){
 var s=svg(h,640,330,'A flowchart. Start, then a yes or no question, then two different paths, then end'),S=box(s,250,10,140,44,'Start',{r:22});arrow(s,320,56,320,82);
 var Q=el(s,'path',{d:'M320 86L440 146L320 206L200 146Z',fill:'#FFF8E5',stroke:'#D9A400','stroke-width':3});txt(s,320,142,'Is it',{z:17});txt(s,320,163,'raining?',{z:17});
 arrow(s,198,146,120,196);arrow(s,442,146,520,196);txt(s,140,150,'Yes',{z:18,w:800,c:'#2B6E45'});txt(s,500,150,'No',{z:18,w:800,c:'#A3282C'});
 var Y=box(s,30,200,180,54,'Take an umbrella'),N=box(s,430,200,180,54,'Wear sunglasses');arrow(s,120,256,244,298);arrow(s,520,256,396,298);var E=box(s,250,280,140,44,'End',{r:22}),o;
 function go(y){[[Y,y],[N,!y]].forEach(function(a){a[0].r.setAttribute('fill',a[1]?ON:'#F2F7FC');a[0].r.setAttribute('stroke',a[1]?HI:'#C5CEDA');a[0].t[0].setAttribute('fill',a[1]?'#1A1A1A':'#7B8592')});Q.setAttribute('fill',ON);o(y?'The answer is yes, so you follow the yes arrow. You skip the other path.':'The answer is no, so you follow the no arrow. You skip the other path.')}
 var c=ctl(h);button(c,'Yes, it is raining',function(){go(true)});button(c,'No, it is not',function(){go(false)});o=say(h);o('The diamond asks a question. Choose an answer.')};
/* 1.3 pause */
D.pause=function(h){
 var s=svg(h,640,200,'A light that blinks. The pause sets how long it stays on and off'),v=500,on=1,t0=0,H=[],i;
 el(s,'rect',{x:20,y:20,width:150,height:150,rx:16,fill:'#1B2530'});var L=leds(s,40,40,20,25);el(s,'rect',{x:200,y:20,width:420,height:150,rx:14,fill:'#fff',stroke:'#CFE0F2','stroke-width':3});txt(s,216,48,'on',{z:16,a:'start'});txt(s,216,156,'off',{z:16,a:'start'});var p=el(s,'polyline',{fill:'none',stroke:HI,'stroke-width':5});
 for(i=0;i<90;i++)H.push(0);function draw(){L(on?HEART:OFF);p.setAttribute('points',H.map(function(q,i){return (252+i*4)+','+(q?46:148)}).join(' '))}
 var o,c=ctl(h),r=range(c,'Change the pause',v,function(x){v=Math.max(100,Math.round(x/1023*1900/100)*100+100);cap()});r.value=220;function cap(){o('Pause '+v+' ms. That is '+(v/1000)+' second'+(v==1000?'':'s')+' on, then '+(v/1000)+' off.')}o=say(h);cap();draw();
 if(calm){button(c,'Blink once',function(){on=1-on;for(var i=0;i<8;i++){H.push(on);H.shift()}draw()});return}
 var vis=0,last=performance.now(),acc=0;new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(h);setInterval(function(){if(!vis)return;var n=performance.now();acc+=Math.min(120,n-last);last=n;if(acc>=v){acc=0;on=1-on}H.push(on);H.shift();draw()},50)};
/* 1.4 tracing */
D.trace=function(h){
 var s=svg(h,640,290,'A list of blocks is checked one at a time to find the bug'),C=['show number 3','pause 1 second','show number 2','show number 1','pause 1 second'],B=C.map(function(t,i){return box(s,20,16+i*53,250,42,t,{f:'#1777D1',s:'#0F5C9E',c:'#fff',r:8})}),k=txt(s,300,0,'▶',{z:24,c:HI});
 el(s,'rect',{x:370,y:40,width:200,height:170,rx:18,fill:'#1B2530'});var d=txt(s,470,162,'',{z:110,c:'#FF5A3C',w:800}),m=txt(s,470,250,'',{z:18,w:800});
 walk(h,['This code should count 3, 2, 1. Each number should stay for one second. Trace it to find the bug.','Show 3. The number 3 appears. Correct.','Pause. The 3 stays for one second. Correct.','Show 2. The number 2 appears. Correct so far.','Show 1. The 1 replaces the 2 right away. You never saw the 2! The bug is here.','The fix: add a pause after show number 2.'],function(i){B.forEach(function(b,j){b.r.setAttribute('opacity',i==0||j==i-1||i==5?1:.4);b.r.setAttribute('stroke',i>=4&&j==2?'#C0392B':'#0F5C9E');b.r.setAttribute('stroke-width',i>=4&&j==2?6:3)});k.setAttribute('y',i&&i<5?46+(i-1)*53:-50);k.setAttribute('x',290);d.textContent=['','3','3','2','1','2'][i];m.textContent=['','correct','correct','correct','too fast!','fixed'][i];m.setAttribute('fill',i==4?'#C0392B':'#2B6E45')})};
/* 1.5 frames */
D.frames=function(h){
 var F=[['..#..','.###.','#.#.#','..#..','..#..'],['.....','..#..','.###.','#.#.#','..#..'],['..#..','.....','..#..','.###.','#.#.#']],s=svg(h,640,230,'Three drawings play in order and look like a moving arrow'),G=[],i=0,t,v=600;
 F.forEach(function(f,k){var r=el(s,'rect',{x:14+k*118,y:50,width:106,height:106,rx:12,fill:'#1B2530',stroke:'#1B2530','stroke-width':5});leds(s,26+k*118,62,14,17)(f);txt(s,67+k*118,186,'frame '+(k+1),{z:16});G.push(r)});
 el(s,'rect',{x:430,y:20,width:190,height:190,rx:16,fill:'#1B2530'});var L=leds(s,450,40,27,31),o;function draw(){L(F[i]);G.forEach(function(g,k){g.setAttribute('stroke',k==i?'#FF8A00':'#1B2530')})}
 var c=ctl(h),p=button(c,'Play',function(){if(t){clearInterval(t);t=0;p.textContent='Play'}else{p.textContent='Stop';t=setInterval(nx,v)}});button(c,'Next frame',nx);function nx(){i=(i+1)%3;draw()}
 var r=range(c,'Speed',600,function(x){v=1150-x;if(t){clearInterval(t);t=setInterval(nx,v)}});o=say(h);o('Each frame is a still picture. Play them in order and your eyes see movement.');draw()};
/* 2.2 servos */
D.servo=function(h){
 var s=svg(h,640,270,'Two servos with the same number. The standard servo moves to an angle. The continuous servo spins.'),v=90,a=0;
 function mk(x,t){txt(s,x,26,t,{z:19,w:800,c:'#1F3864'});el(s,'rect',{x:x-70,y:60,width:140,height:130,rx:14,fill:'#2B4FA8'});var g=el(s,'g',{});el(g,'rect',{x:x-9,y:58,width:18,height:74,rx:9,fill:'#fff',stroke:'#152844','stroke-width':3});el(s,'circle',{cx:x,cy:125,r:10,fill:'#152844'});return g}
 var A=mk(160,'Standard servo'),B=mk(480,'Continuous servo'),ta=txt(s,160,226,'',{z:18}),tb=txt(s,480,226,'',{z:18}),o;
 function draw(){A.setAttribute('transform','rotate('+(90-v)+' 160 125)');ta.textContent='angle '+v+'°';var d=v-90,q=Math.abs(d);tb.textContent=q<4?'stopped':(d>0?'one way, ':'other way, ')+(q>55?'fast':'slow')}
 var c=ctl(h),r=range(c,'Change the number in the block',90,function(x){v=x;draw();o('Same number, '+v+'. The standard servo goes to that angle and holds. The continuous servo uses it for speed.')});r.max=180;r.value=90;o=say(h);o('Both servos get the same number. Move the slider and compare them.');draw();
 (function f(){var d=v-90;if(Math.abs(d)>=4&&!calm){a-=d*.09;B.setAttribute('transform','rotate('+a+' 480 125)')}requestAnimationFrame(f)})()};
/* 2.3 radio */
D.radio=function(h){
 var s=svg(h,640,230,'A sender and a receiver. The message arrives only when both use the same group'),g=7,b2=0,o;
 el(s,'rect',{x:30,y:50,width:150,height:130,rx:16,fill:'#1B2530'});el(s,'rect',{x:460,y:50,width:150,height:130,rx:16,fill:'#1B2530'});txt(s,105,32,'Sender',{z:19,w:800,c:'#1F3864'});txt(s,535,32,'Receiver',{z:19,w:800,c:'#1F3864'});var a=txt(s,105,130,'5',{z:44,c:'#fff',w:800}),b=txt(s,535,130,'–',{z:44,c:'#FF5A3C',w:800});txt(s,105,212,'group 7',{z:17});var gt=txt(s,535,212,'group 7',{z:17});
 var W=[0,1,2].map(function(){return el(s,'circle',{cx:180,cy:115,r:0,fill:'none',stroke:'#2E75B6','stroke-width':5,opacity:0})}),c=ctl(h);
 button(c,'Send the number 5',function(){if(b2)return;b2=1;b.textContent='–';o('The message goes out by radio.');var t0=performance.now();(function f(t){var q=Math.min(1,(t-t0)/1100);W.forEach(function(w,i){var z=Math.max(0,q*280-i*45);w.setAttribute('r',z);w.setAttribute('opacity',z&&q<1?.8-z/400:0)});if(q<1&&!calm)return requestAnimationFrame(f);W.forEach(function(w){w.setAttribute('opacity',0)});b2=0;if(g==7){b.textContent='5';o('Same group, so the receiver gets the number.')}else o('Different groups, so the receiver ignores the message.')})(t0)});
 var q=button(c,'Change the receiver’s group',function(){g=g==7?3:7;gt.textContent='group '+g;b.textContent='–';o('The receiver is in group '+g+'. Send again and see what happens.')});q.classList.add('alt');o=say(h);o('Send a message. Then change the group and try again.')};
/* 2.3 variable changing */
D.vars=function(h){
 var s=svg(h,640,250,'A variable named x holds a number, and each block changes it'),B=['set x to 2','set x to x + 3','set x to x × 2'].map(function(t,i){return box(s,20,26+i*70,250,48,t,{f:'#DC143C',s:'#A50F2D',c:'#fff',r:8})});
 el(s,'path',{d:'M390 90h180v120h-180z',fill:'#FFF8E5',stroke:'#D9A400','stroke-width':5});txt(s,480,72,'x',{z:28,w:800});var v=txt(s,480,172,'',{z:64,w:800,c:HI}),m=txt(s,480,240,'',{z:17});
 walk(h,['A variable is like a labeled box. This one is named x. It holds 0 now.','Set x to 2. The box now holds 2.','Set x to x plus 3. Take the old value, 2, and add 3. The box holds 5.','Set x to x times 2. Take the old value, 5, and double it. The box holds 10.'],function(i){B.forEach(function(b,j){b.r.setAttribute('opacity',j==i-1?1:.35)});v.textContent=[0,2,5,10][i];m.textContent=['','','2 + 3 = 5','5 × 2 = 10'][i]})};
/* 2.4 design process */
D.design=function(h){
 var N=['Define the|problem','Generate|concepts','Design a|solution','Build|and test','Evaluate','Present'],T=['What problem will you solve? Who is the user?','Sketch at least two ideas. Compare them, then choose.','Draw the wiring and make a flowchart before you build.','Build a little, test a little. Fix one thing at a time.','Let someone else try it. If it needs work, go back a step. That is normal!','Show how it works, what failed, and how you fixed it.'],s=svg(h,640,300,'The six steps of the design process, with an arrow back from evaluate to design'),P=[[20,30],[230,30],[440,30],[440,180],[230,180],[20,180]],B=N.map(function(t,i){return box(s,P[i][0],P[i][1],180,80,t)});
 arrow(s,202,70,226,70);arrow(s,412,70,436,70);arrow(s,530,112,530,176);arrow(s,436,220,414,220);arrow(s,226,220,204,220);el(s,'path',{d:'M320 176C330 140 400 140 440 118',fill:'none',stroke:HI,'stroke-width':4,'stroke-dasharray':'8 7'});txt(s,336,146,'go back',{z:15,c:HI});
 walk(h,T,function(i){B.forEach(function(b,j){b.r.setAttribute('fill',j==i?ON:'#F2F7FC');b.r.setAttribute('stroke',j==i?HI:'#2E75B6')})})};
/* 3.1 many blocks become one loop */
D.repeat=function(h){
 var s=svg(h,640,330,'Eight repeated blocks fold into one repeat block with two blocks inside'),A=el(s,'g',{}),Z=el(s,'g',{}),i,on=0,o;txt(A,320,24,'8 blocks',{z:18,w:800});for(i=0;i<8;i++)box(A,200,34+i*36,240,32,i%2?'pause':'show heart',{f:i%2?'#4F9BE0':'#1777D1',s:'#0F5C9E',c:'#fff',r:6,sw:2,z:16});
 txt(Z,320,84,'3 blocks',{z:18,w:800});el(Z,'path',{d:'M180 100h290v46h-264v84h264v34h-290z',fill:'#1F9A3C',stroke:'#147029','stroke-width':3});txt(Z,196,130,'repeat 4 times',{z:18,a:'start',c:'#fff'});box(Z,212,150,240,36,'show heart',{f:'#1777D1',s:'#0F5C9E',c:'#fff',r:6});box(Z,212,190,240,36,'pause',{f:'#4F9BE0',s:'#0F5C9E',c:'#fff',r:6});
 function dr(){A.setAttribute('opacity',on?0:1);Z.setAttribute('opacity',on?1:0);o(on?'The loop does the same job with fewer blocks. It is easier to read and to fix.':'Look for the pattern. The same two blocks happen four times.')}
 var c=ctl(h),b=button(c,'Clean it up',function(){on=1-on;b.textContent=on?'Show the long way':'Clean it up';dr()});o=say(h);dr()};
/* 3.2 match an input to an output */
D.match=function(h){
 var I=[['photocell','it gets dark'],['pressure sensor','someone steps on it'],['flex sensor','it bends'],['button','someone presses it'],['copper tape','two parts touch']],O=[['LED','a light turns on'],['buzzer','a sound plays'],['standard servo','an arm moves to an angle'],['continuous servo','a wheel turns']],i=0,k=0,s=svg(h,640,170,'An input leads to code, which leads to an output'),A=box(s,16,40,180,90,''),C=box(s,240,40,160,90,'your code',{f:'#FFF8E5',s:'#D9A400'}),B=box(s,444,40,180,90,'');arrow(s,200,85,234,85);arrow(s,404,85,438,85);txt(s,106,26,'Input',{z:18,w:800,c:'#1F3864'});txt(s,534,26,'Output',{z:18,w:800,c:'#1F3864'});var o;
 function dr(){A.t[0].textContent=I[i][0];B.t[0].textContent=O[k][0];o('When '+I[i][1]+', '+O[k][1]+'. Who could use that?')}
 var c=ctl(h);button(c,'Next input',function(){i=(i+1)%I.length;dr()});button(c,'Next output',function(){k=(k+1)%O.length;dr()});o=say(h);dr()};
/* Hummingbird rover */
D.rover=function(h){
 var s=svg(h,640,220,'A rover senses a wall. When the wall is closer than the stop distance, it stops'),d=80,q=30,o;el(s,'rect',{x:0,y:170,width:640,height:10,fill:'#C5CEDA'});el(s,'rect',{x:60,y:90,width:130,height:62,rx:10,fill:'#C98B4A',stroke:'#6B3E12','stroke-width':3});var w=[90,160].map(function(x){var g=el(s,'g',{});el(g,'circle',{cx:x,cy:155,r:20,fill:'#333C48'});el(g,'path',{d:'M'+(x-13)+' 155h26M'+x+' 142v26',stroke:'#A8B3BF','stroke-width':4});return g});var l=el(s,'circle',{cx:182,cy:106,r:8}),wa=el(s,'rect',{y:60,width:26,height:110,fill:'#8A5A44'}),be=el(s,'path',{stroke:'#2E75B6','stroke-width':4,'stroke-dasharray':'6 8'}),t=txt(s,0,118,'',{z:18,w:800,c:'#1F3864'}),a=0;
 function dr(){var x=200+d*4;wa.setAttribute('x',x);be.setAttribute('d','M192 128H'+x);t.setAttribute('x',(192+x)/2);t.textContent=d+' cm';var st=d<q;l.setAttribute('fill',st?'#C0392B':'#2E8B57');o(st?d+' is less than '+q+'. The rover stops.':d+' is not less than '+q+'. The rover keeps driving.')}
 var c=ctl(h),r=range(c,'Move the wall',80,function(x){d=x;dr()});r.min=5;r.max=100;r.value=80;var r2=range(c,'Change stopDistance',30,function(x){q=x;dr()});r2.min=5;r2.max=80;r2.value=30;o=say(h);dr();(function f(){if(d>=q&&!calm){a+=4;w.forEach(function(g,i){g.setAttribute('transform','rotate('+a+' '+[90,160][i]+' 155)')})}requestAnimationFrame(f)})()};
/*@2end*/
/*@3*/
/* a flowchart becomes code, one shape at a time */
D.fcode=function(h){
 var s=svg(h,640,400,'On the left, a flowchart for a blink. On the right, the matching blocks'),F=[],B=[];txt(s,140,26,'Your flowchart',{z:18,w:800,c:'#1F3864'});txt(s,470,26,'Your blocks',{z:18,w:800,c:'#1F3864'});
 F.push(box(s,80,42,120,40,'Start',{r:20}));['Heart on','Wait 1 second','Heart off','Wait 1 second'].forEach(function(t,i){arrow(s,140,82+i*66+(i?4:0),140,108+i*66);F.push(box(s,60,108+i*66+2,160,42,t,{r:4}))});
 el(s,'path',{d:'M140 350V376H28V96H132',fill:'none',stroke:'#8A94A3','stroke-width':4,'stroke-linejoin':'round'});el(s,'path',{d:'M122 88L134 96L122 104',fill:'none',stroke:'#8A94A3','stroke-width':4});
 el(s,'path',{d:'M330 48h200v44h-170v230h170v34h-200z',fill:'#1777D1'});txt(s,345,77,'forever',{a:'start',z:18,c:'#fff'});B.push(null);
 ['show leds (heart)','pause 1000','clear screen','pause 1000'].forEach(function(t,i){B.push(box(s,362,98+i*56,220,48,t,{r:6,f:'#CFE4F8',s:'#0F5CA6'}))});
 walk(h,['Read the flowchart from the top. The loop arrow means it repeats, so the code uses forever.','Heart on is an action. It becomes show leds.','Wait 1 second becomes pause 1000. One thousand milliseconds is one second.','Heart off becomes clear screen.','Wait again. Without this pause, the off part is too fast to see.'],function(i){F.forEach(function(b,j){b.r.setAttribute('fill',j==i?ON:'#F2F7FC');b.r.setAttribute('stroke',j==i?HI:'#2E75B6')});B.forEach(function(b,j){if(b){b.r.setAttribute('fill',j==i?ON:'#CFE4F8');b.r.setAttribute('stroke',j==i?HI:'#0F5CA6')}})})};
/* follow the wires in a diagram */
D.wire=function(h){
 var s=svg(h,640,330,'A sensor circuit. Red from 3V to the sensor, yellow from pin 0 to the middle, black from GND to the resistor'),W=[];
 el(s,'rect',{x:20,y:250,width:600,height:64,rx:12,fill:'#1B2530'});[[120,'0'],[330,'3V'],[540,'GND']].forEach(function(p){el(s,'rect',{x:p[0]-34,y:258,width:68,height:46,rx:6,fill:'#D9A400'});txt(s,p[0],288,p[1],{z:20,w:800})});
 [['M330 256V130H300','#C0392B'],['M120 256V130','#D9A400'],['M540 256V56H400','#333C48']].forEach(function(w){W.push(el(s,'path',{d:w[0],fill:'none',stroke:w[1],'stroke-width':8,'stroke-linecap':'round','stroke-linejoin':'round'}))});
 el(s,'path',{d:'M120 130H190M120 130V56H270',fill:'none',stroke:'#8A94A3','stroke-width':6,'stroke-linejoin':'round'});box(s,180,103,120,54,'Sensor',{f:'#E9EEF5',s:'#1F3864'});box(s,270,32,130,48,'Resistor',{f:'#F3DDB3',s:'#8A5400'});var d=el(s,'circle',{cx:120,cy:130,r:12,fill:'#D9A400',stroke:'#1A1A1A','stroke-width':2});
 walk(h,['Start by finding the parts. This circuit has a sensor, a resistor, and three pins. Then follow one wire at a time.','Red is power. It goes from 3V to one leg of the sensor.','Yellow is the signal. It goes from pin 0 to the other leg. The dot means three things are joined here: the yellow wire, the sensor, and the resistor.','Black is ground. It goes from GND to the other end of the resistor. Now the path is complete.'],function(i){W.forEach(function(w,j){w.setAttribute('opacity',i==0||i==j+1?1:.22)});d.setAttribute('r',i==2?17:12)})};
/* choose a tool */
D.tool=function(h){
 var Q=[['You need to cut a curve out of thin cardboard.',['Scissors','Screwdriver','Glue gun'],0,'Scissors are great for curves. Turn the cardboard, not your hand.'],['You want to check where a part fits before you make it permanent.',['Glue gun','Masking tape','Box cutter'],1,'Tape comes off, so you can move the part. Glue it only after you test.'],['You need a hole in the middle of a box wall.',['Pull hard with scissors','Do it alone with a craft knife','Mark it, then ask your teacher'],2,'Inside cuts need a blade. Draw the line, and cut only with your teacher beside you.'],['The glue gun is jammed.',['Pull the glue stick out the back','Set it on the stand and tell your teacher','Touch the tip to check it'],1,'The tip and the glue are hot. Put it on the stand and get help.'],['A craft knife rolls off the table.',['Catch it','Step back and let it fall','Stop it with your foot'],1,'Never catch a falling knife. Step back, then tell your teacher.'],['You need bare metal on the end of a wire.',['Your teeth','A craft knife','Wire strippers'],2,'Wire strippers cut only the plastic. Make sure the wire is not connected to power.']],i=0;
 var q=document.createElement('p');q.className='demo__q';h.appendChild(q);var c=ctl(h),o=say(h),n=ctl(h);
 function up(){q.textContent=(i+1)+' of '+Q.length+'. '+Q[i][0];c.innerHTML='';n.innerHTML='';o('What should you use or do?');Q[i][1].forEach(function(t,j){var b=button(c,t,function(){if(j==Q[i][2]){o('Yes. '+Q[i][3]);if(!n.firstChild)button(n,i==Q.length-1?'Start over':'Next question',function(){i=(i+1)%Q.length;up()})}else o('Not that one. Think about what is safest, and try again.')});b.className+=' alt'})}up()};
/*@3end*/
document.querySelectorAll('[data-demo]').forEach(function(h){D[h.dataset.demo](h)});

/* Listen buttons: one clip at a time, normal or slow */
var au=new Audio(),cur=null,rate=1;try{rate=+localStorage.getItem('im-rate')||1}catch(e){}
function set(b,on){if(!b)return;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);var l=b.querySelector('.l');if(l){b._t=b._t||l.textContent;l.textContent=on?'Pause':b._t}}
document.querySelectorAll('[data-audio]').forEach(function(b){b.addEventListener('click',function(){
 if(cur===b&&!au.paused){au.pause();set(b,false);return}
 document.querySelectorAll('video').forEach(function(v){v.pause()});document.dispatchEvent(new CustomEvent('im-play',{detail:b}));
 if(cur!==b){set(cur,false);au.src=b.dataset.audio;cur=b}au.playbackRate=rate;au.preservesPitch=true;au.play().then(function(){au.playbackRate=rate;set(b,true)}).catch(function(){set(b,false)})})});
au.onended=function(){set(cur,false);cur=null};
document.addEventListener('im-play',function(e){if(e.detail.dataset&&e.detail.dataset.intro){au.pause();set(cur,false);document.querySelectorAll('video').forEach(function(v){v.pause()})}});
var sp=document.getElementById('speed');function lab(){sp.textContent=rate<1?'Audio speed: slow':'Audio speed: normal';document.querySelectorAll('video').forEach(function(v){v.defaultPlaybackRate=v.playbackRate=rate})}
if(sp){sp.onclick=function(){rate=rate<1?1:.8;au.playbackRate=rate;try{localStorage.setItem('im-rate',rate)}catch(e){}lab()};lab()}
document.querySelectorAll('video').forEach(function(v){v.addEventListener('play',function(){document.dispatchEvent(new CustomEvent('im-play',{detail:v}));au.pause();set(cur,false);document.querySelectorAll('video').forEach(function(o){if(o!==v)o.pause()})})});
})();
