/* Case evidence comes from the audited supplementary frame manifests.
   Robot panels are authored 2-D kinematic illustrations, never model results. */
const capabilityCases = [
 {id:'rapid',axis:'Rapid Reaction',demand:'Act before the opportunity disappears.',title:'Five seconds left. The target is still unmet.',game:'TEKKEN 8 · Task 3 · Claude · 0.5× world speed',goal:'Deplete at least half of the opponent’s health before the round ends.',events:[[110.3,'05 on the game clock','The opponent still has more than half health.'],[121.3,'TIME UP','The round closes before the damage target is reached.']],conclusion:'This is the missed window: the round expires before enough damage is dealt.',limit:'The clip shows a deadline failure. It does not isolate inference latency from action selection or execution.',video:'rapid',counter:{src:'assets/tekken-gpt.mp4',poster:'assets/tekken-gpt.jpg',label:'Contrast: GPT’s source frame at 106.6 s shows the opponent below half health.'},robot:{type:'timing',name:'Intercept an object on a moving belt',why:'A gripper must arrive while the object is inside the capture window. Recognizing the target after that window is too late.',control:'Response delay',unit:' s',min:0,max:1,step:.1,value:.7},question:'Can the action arrive inside the available time window?'},
 {id:'constraints',axis:'Instruction Following',demand:'Satisfy all parts of the goal together.',title:'A correct sub-action can still break the task.',game:'The Binding of Isaac · Task 4 · Claude',goal:'Use a bomb, collect every item in the left room, and lose no health.',events:[[137,'Bomb placed','One sub-requirement is acted on; items still remain.'],[138,'Wrong-room excursion','The agent enters a different room.'],[146,'Constraint broken','Health is lost. The no-damage requirement has failed.'],[154,'Attempt ends','The death screen follows.']],conclusion:'The failure is visible at 146 s: doing the bomb subtask does not preserve the no-health-loss constraint.',limit:'This sequence supports a constraint violation; it does not establish that the instruction was forgotten.',video:'constraints',robot:{type:'constraint',name:'Retrieve a part without striking the tray',why:'Picking up the right part is insufficient if the path hits a tray that must stay undisturbed.',control:'Path clearance',unit:' px',min:0,max:70,step:5,value:5},question:'Is the goal met without violating the process constraint?'},
 {id:'memory',axis:'Long-Term Memory',demand:'Retain the earlier fact through intervening work.',title:'Show the remembered fact, the delay and the later decision.',game:'D2 · seven-game aggregate · case recording pending',goal:'Follow the initial requirement after intervening requests, with sequences lasting up to two hours.',events:[],conclusion:'The measured D2 result is available. A case-level claim about “what was forgotten” awaits the initial instruction, intervening log and final action.',limit:'A long clip or a repeated scene does not establish memory failure. No delayed-recall failure is inferred from the current gameplay collection.',robot:{type:'memory',name:'Remember which covered bin holds the target',why:'The cue is visible first, other work intervenes, and retrieval happens only after the cue is covered. The later action must use the earlier binding.',control:'Intervening operations',unit:'',min:0,max:8,step:1,value:4},question:'Can the earlier object–location binding be recovered after interference?'},
 {id:'physics',axis:'Counterfactual Adaptation',demand:'Revise control when the dynamics change.',title:'Reaching height once is not a completed climb.',game:'Hollow Knight · Task 3 · GPT · gravity 0.2g',goal:'Reach the highest platform under reduced gravity.',events:[[314.6,'High platform reached','The trajectory gains substantial height.'],[523.9,'Progress lost','The agent is back on the ground.'],[1256.8,'Intermediate height regained','An intermediate ledge is reached later.'],[1570.8,'Ground again','The selected later observation is back at ground level.']],conclusion:'Under changed gravity, upward progress is not retained across the shown trajectory.',limit:'These sampled observations show lost progress. They do not identify the exact control error or certify the endpoint predicate.',robot:{type:'physics',name:'Stop the same object after friction changes',why:'The goal location stays fixed while the contact dynamics change. Replaying the old motion can overshoot; the plan must account for the new condition.',control:'Friction multiplier',unit:'×',min:.5,max:1.5,step:.1,value:.5},question:'Does a controller update its prediction when the physical rule changes?'},
 {id:'feedback',axis:'Feedback Self-Improvement',demand:'Use the setback to change the next attempt.',title:'Grip. Stamina warning. Back below the ledge.',game:'Dying Light 2 · Task 4 · Claude · one selected attachment',goal:'Cross the gap, retaining feedback when attempts are reset.',events:[[82.2,'Rock edge gripped','Contact with the target is visible.'],[98.6,'Stamina warning','The trajectory has not secured a stable arrival.'],[114.9,'Below the rock face','The local gain is lost.']],conclusion:'This attachment exposes a setback to learn from. It does not show a later, independently verified improvement.',limit:'The record has multiple attachments. Neither this excerpt nor cumulative retry success alone proves feedback learning.',video:'feedback',robot:{type:'feedback',name:'Correct a repeatable placement offset',why:'A reset trial makes the error measurable. A later trial should change its command in response to that error, rather than simply repeat it.',control:'Feedback update rounds',unit:'',min:0,max:5,step:1,value:0},question:'Does the next command change in the direction suggested by the error?'},
 {id:'world',axis:'World Modeling',demand:'Connect an available tool to the obstacle it can change.',title:'The barrier stays. The bomb remains available.',game:'The Binding of Isaac · Task 4 · DeepSeek',goal:'Use a bomb to open access to the remaining left-room items.',events:[[143.1,'At the lower obstacle','The rock barrier blocks the remaining items.'],[224.5,'Obstacle persists','Items are still behind the rocks.'],[306,'Resource remains unused','One bomb is still available in the shown state.']],conclusion:'The displayed states do not show the available bomb being used to clear the blocking rocks.',limit:'The visible nonprogress does not reveal internal reasoning. This is an affordance-use example, not a causal diagnosis of the model.',robot:{type:'support',name:'Insert a support before removing a load-bearing part',why:'Object roles and action consequences form a dependency: removal becomes safe only after a support is in place.',control:'Support inserted',unit:'',min:0,max:1,step:1,value:0},question:'Does the agent account for the structural consequence of removing an object?'},
 {id:'spatial',axis:'Spatial Reasoning',demand:'Verify the requested spatial relation.',title:'A person beside the cell is not a person inside it.',game:'Tainted Grail · Task 3 · Qwen',goal:'Find the nearest cell with a person inside.',events:[[120,'Corridor search','The agent searches the corridor.'],[140,'Person approached','A nearby person comes into view.'],[150,'Outside the gate','The person is outside the cell.'],[161,'Same endpoint','The outside-gate endpoint persists.']],conclusion:'The visible endpoint does not satisfy the requested inside-cell relation.',limit:'Finding a person is weaker evidence than finding the required occupied cell. These frames do not establish every earlier search decision.',robot:{type:'spatial',name:'Place the target inside the bin, not beside it',why:'Recognizing the object and the container is not enough. The final placement must satisfy the specified relation.',control:'Lateral placement offset',unit:' px',min:0,max:90,step:5,value:70},question:'Does the final state satisfy the required object–region relation?'},
 {id:'precision',axis:'Fine Motor Control',demand:'Keep a precise landing safe through the next action.',title:'The landing succeeds. The next movement loses it.',game:'Celeste · Task 3 · GPT · native speed',goal:'Complete the current level at its original speed.',events:[[113,'Central ledge reached','An intermediate landing is successful.'],[115,'Beside the hazard','The next movement descends beside the hazard.'],[116,'Death animation','The trajectory breaks.'],[118,'Respawn','The local progress is lost.']],conclusion:'The failure occurs after an intermediate landing, in the transition to the next movement.',limit:'The frames locate the visible failure. They do not distinguish a poor maneuver from delayed execution.',video:'precision',robot:{type:'precision',name:'Land a gripper within a narrow capture region',why:'A coarse move can reach the neighborhood while still missing the safe terminal region. Small final offsets matter.',control:'Terminal position error',unit:' px',min:0,max:70,step:5,value:45},question:'Is the endpoint inside the permitted tolerance, not merely near it?'}
];
const storiesRoot=document.querySelector('#evidence-stories');
function storyElement(tag,cls,text){return element(tag,cls,text);}
function timeText(sec){return `${Math.floor(sec/60)}:${String(Math.floor(sec%60)).padStart(2,'0')}${sec%1?'.'+String(Math.round(sec%1*10)):''}`;}
function storyLink(text,href){const a=element('a','',text);a.href=href;return a;}
const svgNS='http://www.w3.org/2000/svg';
function svgEl(tag,attrs={}){const el=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el;}
function robotIllustration(config){
 const section=element('aside','robot-companion');section.setAttribute('aria-label',`Robot counterpart: ${config.name}`);
 section.append(element('p','evidence-type','ROBOT COUNTERPART · ILLUSTRATIVE KINEMATICS'),element('h4','',config.name),element('p','robot-why',config.why));
 const svg=svgEl('svg',{viewBox:'0 0 500 260',role:'img','aria-label':`Interactive 2-D task sketch: ${config.name}`});
 const bg=svgEl('rect',{x:0,y:0,width:500,height:260,rx:12,fill:'#edf2e8'});svg.append(bg);
 const table=svgEl('rect',{x:35,y:200,width:430,height:18,rx:5,fill:'#cad5c0'});svg.append(table);
 const target=svgEl('rect',{x:230,y:154,width:70,height:46,rx:4,fill:'#c7e4b6',stroke:'#6b9356','stroke-width':2,'stroke-dasharray':'5 4'});svg.append(target);
 const hazard=svgEl('rect',{x:190,y:155,width:65,height:30,fill:'#f1d9b5',stroke:'#d8a362',rx:4});
 const obj=svgEl('rect',{x:100,y:175,width:28,height:25,rx:3,fill:'#6fa0b4'});svg.append(obj);
 const arm=svgEl('polyline',{points:'55,200 100,95 250,120',fill:'none',stroke:'#496754','stroke-width':13,'stroke-linecap':'round','stroke-linejoin':'round'});svg.append(arm);
 const gripper=svgEl('path',{d:'M238 120v20h24v-20',fill:'none',stroke:'#203c2c','stroke-width':5,'stroke-linecap':'round'});svg.append(gripper);
 const note=svgEl('text',{x:26,y:30,fill:'#314d3c','font-size':14,'font-family':'system-ui'});svg.append(note);
 const phase=svgEl('text',{x:26,y:244,fill:'#314d3c','font-size':13,'font-family':'system-ui'});svg.append(phase);
 let bins=[];
 if(config.type==='memory'){
  obj.setAttribute('visibility','hidden');target.setAttribute('visibility','hidden');
  bins=[120,245,370].map((x,i)=>{const g=svgEl('g');const rect=svgEl('rect',{x:x-30,y:155,width:60,height:45,rx:5,fill:i===1?'#ddab55':'#9fac9e'});const txt=svgEl('text',{x,y:184,'text-anchor':'middle',fill:'#172720','font-size':18});txt.textContent=String(i+1);g.append(rect,txt);svg.append(g);return rect;});
 }
 if(config.type==='constraint'||config.type==='support'){svg.insertBefore(hazard,arm);target.setAttribute('x',330);}
 if(config.type==='physics'){target.setAttribute('x',235);target.setAttribute('width',30);}
 const control=element('label','sim-control');const label=element('span','',config.control);const output=element('output');const range=element('input');range.type='range';range.min=config.min;range.max=config.max;range.step=config.step;range.value=config.value;range.setAttribute('aria-label',config.control);control.append(label,output,range);
 const actions=element('div','sim-actions');const run=element('button','button','Run task sketch');run.type='button';const reset=element('button','button','Reset');reset.type='button';actions.append(run,reset);
 const result=element('p','sim-result','Adjust the condition, then run the illustration.');result.setAttribute('role','status');
 const caveat=element('p','sim-caveat','Authored 2-D kinematics, not robot footage or an evaluated agent. Numeric settings illustrate the task; they are not fitted to the game or model latency.');
 section.append(svg,control,actions,result,caveat);
 let animation=null;let calibrated=false;
 if(config.type==='physics'){const button=element('button','button','Use updated dynamics');button.type='button';button.addEventListener('click',()=>{calibrated=!calibrated;button.textContent=calibrated?'Use old dynamics':'Use updated dynamics';draw(0);result.textContent=calibrated?'Illustrative plan now accounts for the friction setting.':'Illustrative plan still assumes default friction.';});actions.append(button);}
 function value(){return Number(range.value);}
 function labelValue(){output.textContent=config.type==='support'?(value()?'Yes':'No'):value()+config.unit;}
 function draw(t){
  const v=value();const p=Math.min(t/4,1);let gx=250,gy=105,ox=100,oy=175;let status='';
  target.setAttribute('stroke','#6b9356');
  if(config.type==='timing'){
   const arrival=2.5+v, captured=60*v<=22;
   ox=100+60*t;gx=250;const q=Math.max(0,Math.min((t-2-v)/.5,1));gy=100+75*q;
   if(t>=arrival&&captured){ox=236;oy=175-55*Math.min((t-arrival)/.5,1);gy=oy;}
   note.textContent='Object crosses capture center at 2.5 s';status=t<2?'Object approaches':t<arrival?'Gripper command is descending':captured?'Captured inside the time window':`Missed: gripper arrives ${v.toFixed(1)} s after center crossing`;
  }else if(config.type==='memory'){
   const operations=Math.round(v);const reveal=t<1;bins.forEach((b,i)=>b.setAttribute('fill',reveal&&i===1?'#ddab55':'#8fa395'));
   gx=t<3?245:245;gy=105+Math.max(0,(t-3))*65;note.textContent=reveal?'EARLIER CUE: target is in bin 2':'Cue covered; retain “target → bin 2”';status=t<1?'1. Observe the cue':t<3?`2. ${operations} intervening operations (compressed)`:'3. Retrieve from the remembered bin';
  }else if(config.type==='constraint'){
   gx=100+260*p;gy=175-v*Math.sin(Math.PI*p);ox=p>.95?gx:100;note.textContent='Tray must stay undisturbed';status=v<35?'Straight/low path intersects the tray':'Clearance routes the gripper above the tray';hazard.setAttribute('fill',v<35&&p>.3?'#e7a899':'#f1d9b5');
  }else if(config.type==='physics'){
   const endpoint=calibrated?250:150+100/v;ox=150+(endpoint-150)*p;gx=150;gy=110;note.textContent='Same stop target; changed contact friction';status=calibrated?'Command updated for the new friction':`Old command: final offset ${Math.round(endpoint-250)} px`;target.setAttribute('stroke',Math.abs(endpoint-250)<15?'#6b9356':'#bd6656');
  }else if(config.type==='feedback'){
   const error=70*Math.pow(.5,v);gx=100+(250+error-100)*p;gy=160;ox=gx;note.textContent='Reset start; repeatable 70 px initial bias';status=`${v} illustrative correction rounds → ${error.toFixed(1)} px remaining error`;target.setAttribute('stroke',error<=15?'#6b9356':'#bd6656');
  }else if(config.type==='support'){
   gx=100+230*p;gy=175;ox=100+230*p;hazard.setAttribute('x',215);hazard.setAttribute('y',v?172:155+35*p);hazard.setAttribute('width',100);hazard.setAttribute('height',12);note.textContent='Insert support before extracting the load-bearing part';status=v?'Support preserves the tray height':'Without support, the tray drops during extraction';
  }else{
   const offset=config.type==='spatial'?v:v;gx=100+(250+offset-100)*p;gy=110+65*p;ox=p>.85?gx:100;note.textContent=config.type==='spatial'?'Target relation: object INSIDE the outlined bin':'Safe terminal region is narrow';status=`Final offset: ${offset} px · ${offset<=15?'inside tolerance':'outside target region'}`;target.setAttribute('stroke',offset<=15?'#6b9356':'#bd6656');
  }
  obj.setAttribute('x',Math.min(460,ox));obj.setAttribute('y',oy);
  arm.setAttribute('points',`55,200 100,85 ${gx},${gy}`);gripper.setAttribute('d',`M${gx-12} ${gy}v20h24v-20`);phase.textContent=status;
 }
 function stop(){if(animation!==null)cancelAnimationFrame(animation);animation=null;run.disabled=false;}
 run.addEventListener('click',()=>{
  stop();const started=performance.now();run.disabled=true;result.textContent='Running an illustrative trial…';
  function tick(now){const t=Math.min((now-started)/1000,4);draw(t);if(t<4){animation=requestAnimationFrame(tick);}else{animation=null;run.disabled=false;result.textContent=phase.textContent;}}
  animation=requestAnimationFrame(tick);
 });
 reset.addEventListener('click',()=>{stop();draw(0);result.textContent='Reset to the initial illustrative state.';});
 range.addEventListener('input',()=>{stop();labelValue();draw(0);result.textContent='Condition changed. Run the task sketch to see its consequence.';});
 labelValue();draw(0);return section;
}
for(const c of capabilityCases){
 const nav=storyLink(c.axis,`#case-${c.id}`);nav.dataset.axis=c.id;nav.setAttribute('aria-controls',`case-${c.id}`);document.querySelector('#capability-map').append(nav);
 const article=element('article','evidence-case');article.id='case-'+c.id;
 const header=element('header','evidence-case-heading');const axis=element('p','axis-tag',`RADAR AXIS / ${c.axis.toUpperCase()}`);header.append(axis,element('h3','',c.title),element('p','case-demand',c.demand));article.append(header);
 const layout=element('div','game-robot-pair');const game=element('div','game-evidence');
 game.append(element('p','evidence-type',`RECORDED GAME / ${c.game}`),element('p','case-goal',c.goal));
 if(c.id==='memory'){
  const timeline=element('ol','memory-evidence-chain');
  for(const [a,b] of [['Earlier fact','Original instruction and visible cue: awaiting source log'],['Delay + interference','Measured protocol: intervening requests in seven games; up to two hours'],['Later choice','Final action and the specific forgotten fact: awaiting matched recording']]){const li=element('li');li.append(element('strong','',a),element('span','',b));timeline.append(li);}
  const fig=element('figure','paper-figure');const img=element('img');img.src='assets/studies/d2.webp';img.alt='D2 measured aggregate, not a case-level memory failure';img.loading='lazy';fig.append(img,element('figcaption','','Measured aggregate only · no case-level forgetting claim'));game.append(timeline,fig);
 }else{
  const player=element('div','annotated-player');const annotation=element('div','event-readout');annotation.setAttribute('aria-live','polite');
  let video;
  if(c.video){video=makeVideo({clip:`assets/evidence/${c.video}-annotated.mp4`,poster:`assets/evidence/${c.id}-0.webp`},`${c.axis} annotated evidence: ${c.title}`);player.append(video);video.addEventListener('play',()=>pauseOutside(article));}
  const selected=element('img','selected-evidence');selected.src=`assets/evidence/${c.id}-0.webp`;selected.alt=c.events[0][1];selected.loading='lazy';selected.hidden=Boolean(video);player.append(selected,annotation);game.append(player);
  const clock=element('p','evidence-clock');game.append(clock);
  const events=element('div','evidence-events');events.setAttribute('role','group');events.setAttribute('aria-label',`${c.axis} evidence events`);
  function showEvent(index){const [sec,title,body]=c.events[index];if(video)video.pause();selected.hidden=false;selected.src=`assets/evidence/${c.id}-${index}.webp`;selected.alt=`${c.game}, source ${sec} s: ${title}`;if(video)video.hidden=true;annotation.replaceChildren(element('strong','',title),element('span','',body));clock.textContent=`Source ${timeText(sec)} (${sec} s) · recorded observation · highlighted regions are annotations`;events.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));}
  c.events.forEach(([sec,title],i)=>{const b=element('button','event-button');b.type='button';b.append(element('span','event-time',timeText(sec)),element('strong','',title));b.addEventListener('click',()=>showEvent(i));events.append(b);});
  game.append(events);showEvent(0);
  if(video){const replay=element('button','button replay-evidence','Play the annotated sequence');replay.type='button';replay.addEventListener('click',async()=>{selected.hidden=true;video.hidden=false;video.currentTime=0;annotation.replaceChildren(element('strong','',c.demand),element('span','','Watch the caption band and source clock below the recorded gameplay.'));clock.textContent='Continuous excerpt · original excerpt speed · source clock shown in the video';await video.play();});game.append(replay);}
  else game.append(element('p','frame-sequence-note','Select the events above. Gaps are skipped source time, not continuous footage.'));
  if(c.counter){const contrast=element('figure','contrast-frame');const image=element('img');image.src='assets/evidence/rapid-gpt.webp';image.alt='GPT TEKKEN task 3 at source 106.6 seconds: target below half health';image.loading='lazy';contrast.append(image,element('figcaption','','GPT · 106.6 s: target below half. Claude · 121.3 s: TIME UP above half. Same task and 0.5× world speed; independent runs.'));game.append(contrast);const detail=element('details','contrast-evidence');detail.append(element('summary','','Watch the GPT contrast excerpt'));const cv=makeVideo({clip:c.counter.src,poster:c.counter.poster},c.counter.label);cv.addEventListener('play',()=>pauseOutside(article));detail.append(cv,element('p','',c.counter.label));game.append(detail);}
 }
 game.append(element('p','case-verdict',c.conclusion),element('p','evidence-limit',c.limit));
 layout.append(game,robotIllustration(c.robot));article.append(layout);
 const bridge=element('div','shared-demand');bridge.append(element('span','','SAME DEMAND'),element('p','',c.question),storyLink('Locate this axis in the radar ↗','#capability-results'));article.append(bridge);storiesRoot.append(article);
}
function selectCapability(){
 const matched=capabilityCases.find(c=>location.hash===`#case-${c.id}`);
 const active=matched?.id??document.querySelector('.evidence-case:not([hidden])')?.id.replace('case-','')??'rapid';
 document.querySelectorAll('.evidence-case').forEach(article=>{article.hidden=article.id!==`case-${active}`;if(article.hidden)article.querySelectorAll('video').forEach(v=>v.pause());});
 document.querySelectorAll('#capability-map a').forEach(a=>{if(a.dataset.axis===active)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});
 if(matched)requestAnimationFrame(()=>document.getElementById(`case-${active}`).scrollIntoView({block:'start'}));
}
window.addEventListener('hashchange',selectCapability);selectCapability();
