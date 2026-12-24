import {pilots,graduate} from './graduate.mjs';
import {gates,grade,compareOutput} from './core.mjs';import {passed as hasPassed,unlocked as isUnlocked,validateBackup,objectiveAnswer,correctObjective} from './state.mjs';
const course=await (await fetch(new URL('./course.json',import.meta.url))).json(), bookMap=Object.fromEntries(course.books.map(b=>[b.id,b])), allGates=gates(course), app=document.querySelector('#app');
const equations={
  "math-01": " f(s)=f(t) \\implies s=t",
  "math-02": "s=\\alpha u+\\beta v",
  "math-03": "A^\\top(Aw-y)=0",
  "math-04": "A=U\\Sigma V^\\top",
  "math-05": "f(x+h)\\approx f(x)+f^{\\prime}(x)h",
  "math-06": "\\nabla_x L=W^\\top g\\qquad \\nabla_W L=gx^\\top",
  "math-07": "P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}",
  "math-08": "\\mathrm{SE}=\\frac{s}{\\sqrt n}",
  "math-09": "w_+=(1-\\eta c)w",
  "math-10": "I(X,Y)=H(X)-H(X\\mid Y)",
  "math-11": "x_+=x+hf(x)",
  "math-12": "K=\\frac{P}{P+R}\\qquad m_+=m+K(y-m)",
  "math-13": "\\lVert Ed\\rVert^2=d^\\top E^\\top Ed",
  "math-14": "Y_1=x+v+a\\qquad Y_2=x+2a",
  "math-15": "\\log p(x)=\\mathrm{ELBO}+D_{\\mathrm{KL}}(q(z)\\Vert p(z\\mid x))",
  "math-16": "e_+\\le Le+\\varepsilon",
  "eng-01": "\\operatorname{step}(x,v,a)\\mapsto(x+v+a,v+a)",
  "eng-02": "\\text{leaves}=b^H\\qquad\\text{independent steps}=H b^H",
  "eng-03": "(B,T,D)\\to(B\\times T,D)",
  "eng-04": "\\text{storage in bytes}=\\text{element count}\\times\\text{bytes per element}",
  "eng-05": "u=x^2\\quad L=u+3x\\quad\\frac{dL}{dx}=2x+3",
  "eng-06": "Y=XW+b",
  "eng-07": "\\text{effective batch}=\\text{microbatch}\\times\\text{accumulation steps}",
  "eng-08": "\\text{score dimensions}=(B,H,T,T)\\qquad\\text{head width}=\\frac{D}{H}",
  "eng-09": "\\texttt{inputs = tokens[:-1]}\\qquad\\texttt{targets = tokens[1:]}",
  "eng-10": "i=\\text{block index}\\times\\text{block size}+\\text{local thread index}",
  "eng-11": "S_{\\mathrm{new}}=S_{\\mathrm{old}}\\exp(m_{\\mathrm{old}}-m_{\\mathrm{new}})+S_{\\mathrm{tile}}",
  "eng-12": "g=\\frac{n_1g_1+n_2g_2}{n_1+n_2}",
  "eng-13": "\\text{transition}=(\\text{observation},\\text{action},\\text{reward},\\text{next observation},\\text{end flags})",
  "eng-14": "\\text{steady-state time per batch}\\approx\\max(\\text{load time},\\text{compute time})",
  "eng-15": "z_+=F(z,a)\\qquad h=\\text{number of imagined transitions}",
  "eng-16": "\\text{paired gain}=\\text{baseline cost}-\\text{candidate cost}",
  "pred-01": "z=E(o)\\qquad\\hat y=h(z)",
  "pred-02": "h=\\max(0,wx+b)\\qquad y=ch+d",
  "pred-03": "L=(wx-y)^2\\qquad\\frac{dL}{dw}=2(wx-y)x",
  "pred-04": "r_i=x_{i+1}-x_i",
  "pred-05": "A=\\operatorname{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt d}\\right)\\qquad O=AV",
  "pred-06": "p(a,b,c)=p(a)\\,p(b\\mid a)\\,p(c\\mid a,b)",
  "pred-07": "\\mathcal L=-\\ln p(\\text{positive}\\mid\\text{query})",
  "pred-08": "C=\\frac{B^\\top B}{n}",
  "pred-09": "p(y\\mid x)=\\frac{\\exp(-E(x,y))}{Z(x)}",
  "pred-10": "p=G(E(c),m)\\qquad t=T(o)\\big|_m",
  "pred-11": "\\hat z_+=F(z,a)",
  "pred-12": "X=S_1+S_2+S_3",
  "pred-13": "R=Z-CC^+Z",
  "pred-14": "d=x_2-x_1\\qquad\\text{energy}=d^2",
  "pred-15": "h_+=\\rho h+u",
  "pred-16": "\\text{regret}=\\text{actual cost of chosen action}-\\text{minimum actual cost}",
  "ctrl-01": "s_+=f(s,a)\\qquad o=h(s)",
  "ctrl-02": "v_+=v+ah\\qquad x_+=x+vh+\\frac{ah^2}{2}",
  "ctrl-03": "s_+=As+Bu\\qquad y=Cs",
  "ctrl-04": "\\text{reachability columns}=[AB,B]\\qquad\\text{measurement rows}=\\begin{bmatrix}C\\\\CA\\end{bmatrix}",
  "ctrl-05": "b_+(s)=\\frac{\\text{likelihood}(s)\\,\\text{predicted belief}(s)}{\\text{evidence}}",
  "ctrl-06": "Q(s,a)=r(s,a)+\\gamma\\sum_t p(t\\mid s,a)V(t)",
  "ctrl-07": "Q_+=Q+\\alpha(r+\\gamma\\max Q_{\\mathrm{next}}-Q)",
  "ctrl-08": "J(u)=(x+u)^2+\\lambda u^2",
  "ctrl-09": "\\text{predicted next state}=F(\\text{current state},\\text{action})",
  "ctrl-10": "h_+=f(h,z,a)\\qquad z_+\\sim p(z_+\\mid h_+)",
  "ctrl-11": "G=r_0+\\gamma r_1+\\gamma^2 V_2",
  "ctrl-12": "\\text{plan score}=\\text{discounted predicted rewards}+\\text{discounted terminal value}",
  "ctrl-13": "J(a)=\\lVert F(E(o),a)-E(g)\\rVert^2",
  "ctrl-14": "G=r_0+\\gamma r_1+\\cdots+\\gamma^k V",
  "ctrl-15": "\\text{value of information}=\\text{best blind cost}-\\text{expected cost after evidence}",
  "ctrl-16": "\\text{success fraction}=\\frac{\\text{successful trials}}{\\text{evaluated trials}}"
}
const titles={
 'math-01':'Logic, Functions, and Methods of Proof','math-08':'Statistical Estimation and Generalisation','math-16':'Error Propagation in Multistep Prediction',
 'eng-01':'Scientific Computing with Python','eng-04':'Computer Architecture, Memory, and Processes','eng-05':'Principles of Automatic Differentiation','eng-06':'Neural Network Framework Design','eng-08':'Transformer Implementation',
 'pred-01':'Representation Learning and Predictive Sufficiency','pred-16':'Experimental Design for World Models',
 'ctrl-02':'Discrete-Time Mechanics','ctrl-05':'Markov Decision Processes and Partial Observability','ctrl-11':'Policy Learning in Imagined Trajectories','ctrl-12':'Comparative Analysis of World Models','ctrl-14':'Temporal Abstraction and Hierarchical Control','ctrl-16':'Agent Design and Experimental Evaluation'
}
for(const book of course.books)for(const ch of book.chapters){
 const old=ch.title
 ch.title=titles[ch.id]||old.replace(/\b[a-z]+\b/g,(word,i)=>i&&['and','for','in','of','the','a','to','from','with'].includes(word)?word:word[0].toUpperCase()+word.slice(1))
 course.curriculum=course.curriculum.map(page=>page.replaceAll(old,ch.title))
 for(const gate of allGates.filter(g=>g.book===book.id))for(const item of gate.items)item.group=item.group.replace(old,ch.title)
}

const blank=()=>({version:1,progress:{},practice:{},attempts:{},drafts:{},notes:[],settings:{theme:'light',size:'normal',focus:false}});let state=load();let route=()=>location.hash.slice(1).split('/').filter(Boolean);let selected=null;
function load(){try{const x=JSON.parse(localStorage.getItem('wmfs-state')||'null');return x&&x.version===1?{...blank(),...x}:blank()}catch{return blank()}}
function save(){try{localStorage.setItem('wmfs-state',JSON.stringify(state));document.querySelector('#save-state').textContent='Saved in this browser'}catch(e){document.querySelector('#save-state').textContent='Save failed: '+e.message}}
function esc(s){return String(s??'')}function el(tag,text='',cls=''){const x=document.createElement(tag);if(text)x.textContent=text;if(cls)x.className=cls;return x}function link(label,href,cls=''){const a=el('a',label,cls);a.href='#'+href;return a}function pathChapter(c){return `chapter/${c.id}`}
function button(label,fn){let b=el('button',label);b.type='button';b.onclick=fn;return b}
function gate(id){return state.attempts[id]?.findLast?.(a=>a.passed)??(state.attempts[id]||[]).at(-1)}function passed(id){return hasPassed(state.attempts,id)}function unlocked(g){return isUnlocked(g,state.attempts)}function blockFor(g){return allGates.find(x=>g.requires.includes(x.id)&&!passed(x.id))}
function status(id){if(passed(id))return 'PASS';let a=gate(id);if(a)return 'FAIL';return state.drafts[id]?.submitted?'REVIEW':state.drafts[id]?'IN PROGRESS':'NEW'}
function chapterUnlocked(){return true}
function setRoute(parts){location.hash=parts.join('/')}
function render(){window.scrollTo(0,0);document.body.classList.toggle('dark',state.settings.theme==='dark');document.body.classList.toggle('smalltype',state.settings.size==='small');document.body.classList.toggle('focus',state.settings.focus);const r=route();if(!r.length||r[0]==='home')home();else if(r[0]==='curriculum')curriculum();else if(r[0]==='chapter')chapter(r[1]);else if(r[0]==='practice')practice(r[1]);else if(r[0]==='assessment')assessment(r[1]);else if(r[0]==='notes')notes();else if(r[0]==='search')search();else if(r[0]==='settings')settings();else if(r[0]==='book')bookPage(r[1]);else if(r[0]==='notebooks')notebooks();else empty('That page is not in the library.');typeset();}
function home(){
 app.replaceChildren(el('h1','World Models from Scratch'))
 const tools=el('div','','actions')
 const last=findChapter(state.settings.lastChapter)
 if(last)tools.append(link('Continue reading · '+last.title,pathChapter(last)))
 tools.append(link('Study Guide','curriculum'),link('Programming Projects','notebooks'),link('Cumulative Examination','assessment/cumulative'))
 const m=state.settings.bookmark
 if(m){const a=link('Bookmark','chapter/'+m.chapter);a.onclick=()=>state.settings.jumpTo=m.section;tools.append(a)}
 app.append(tools,el('h2','Table of Contents'))
 const index=el('div','','index')
 course.books.forEach((book,k)=>{
 const volume=el('section','','volume')
 const heading=el('h2');heading.append(link(['I','II','III','IV'][k]+'. '+book.title,'book/'+book.id));volume.append(heading)
 for(const ch of book.chapters){
 const a=link('','chapter/'+ch.id,'entry')
 a.append(el('span',String(ch.number).padStart(2,'0')),el('span',ch.title))
 volume.append(a)
 }
 const exams=el('details');exams.append(el('summary','Assessments · '+book.chapters.filter(c=>passed(c.id+'-quiz')).length+' of 16 quizzes passed'))
 for(const gate of allGates.filter(g=>g.book===book.id)){
 exams.append(link((gate.chapter?'Chapter '+findChapter(gate.chapter).number:'Semester '+gate.semester)+' '+gate.type+' · '+status(gate.id),'assessment/'+gate.id),el('br'))
 }
 volume.append(exams);index.append(volume)
 })
 app.append(index)
}

function findChapter(id){for(let b of course.books){let c=b.chapters.find(x=>x.id===id);if(c)return c}return null}
function bookPage(id){const b=bookMap[id];if(!b)return empty('Volume not found.');app.replaceChildren(el('div',b.id.toUpperCase(),'eyebrow'),el('h1',b.title));for(const c of b.chapters)app.append(link(c.number+'. '+c.title,pathChapter(c),'entry'));}
function chapterNav(b){let lay=el('div','','layout'),side=el('aside','','sidebar'),main=el('main');for(let sem=1;sem<=4;sem++){let d=el('details');d.open=true;d.append(el('summary',`Semester ${sem}`));b.chapters.filter(c=>c.semester===sem).forEach(c=>{let a=link(`${String(c.number).padStart(2,'0')} · ${c.title}`,pathChapter(c));if(!chapterUnlocked(c)){a.classList.add('locked');a.textContent+=' · locked'}d.append(a)});side.append(d)}lay.append(side,main);app.append(lay)}
function addText(parent,text,cls=''){let p=el('p',text,cls);parent.append(p);return p}
function chapter(id){const c=findChapter(id);if(!c)return empty('Chapter not found. Return to the library to continue.');let b=course.books.find(x=>x.chapters.includes(c));let g=allGates.find(x=>x.id===id+'-quiz');if(!chapterUnlocked(c)){const req=blockFor(g);app.replaceChildren(el('div','Prerequisite','eyebrow'),el('h1','This chapter is locked'));app.append(el('p',`Pass ${req?.type||'the preceding assessment'} to unlock it.`));if(req)app.append(link('Open blocking assessment',`assessment/${req.id}`));app.append(link('Return to volume','book/'+b.id));return}
state.progress[c.id]=true;state.settings.lastChapter=c.id;save();app.replaceChildren();let lay=el('div','','layout'),side=el('aside','','sidebar'),main=el('main','','reader');side.append(link("← Table of Contents","home"),el("strong",b.title));for(let sem=1;sem<=4;sem++){let d=el('details');d.open=true;d.append(el('summary',`Semester ${sem}`));b.chapters.filter(x=>x.semester===sem).forEach(x=>d.append(link(`${String(x.number).padStart(2,'0')} · ${x.title}`,pathChapter(x))));side.append(d)}let crumb=el('div','','eyebrow');crumb.append(link(b.title,'book/'+b.id),document.createTextNode(' / Semester '+c.semester));main.append(crumb,el('h1',c.number+'. '+c.title));let article=el('article');section(article,'Introduction',c.intro,`sec-${c.id}-intro`);if(c.equation)section(article,'Equation',c.equation,`sec-${c.id}-equation`);if(c.worked)section(article,'Worked example',c.worked,`sec-${c.id}-worked`);if(c.terms?.length){let s=el('section','','section');s.id=`sec-${c.id}-terms`;s.append(el('h2','Key terms'));for(const [term,def] of c.terms){let p=el('p');p.append(el('strong',term+' — '),document.createTextNode(def));s.append(p)}article.append(s)}if(c.secondExample){section(article,'Supplementary Example',c.secondExample.question,`sec-${c.id}-second`);section(article,'Solution',c.secondExample.answer,`sec-${c.id}-answer`)}const reading=section(article,'Recommended Reading',b.title+' · Chapter '+c.number+', p. '+c.page+(c.reading==='-'?'':'\nSupplementary reader · pp. '+c.reading.replaceAll('-', '–').replaceAll(',', ', ')),'sec-'+c.id+'-reading')
if(c.reading==='-'){
 const source=el('a','Supplementary text · MIT Mathematics for Computer Science, Part I, Proofs')
 source.href='https://courses.csail.mit.edu/6.042/spring18/mcs.pdf'
 reading.append(source)
}
if(c.case){
 const model=c.case
 const comparison=model.workedText.replace(/^[\s\S]*?(?=WORKED COMPARISON)/,'')
 const text=[model.description,'Y = '+model.reference,'P = '+model.proxy,'Objective · '+model.objective,comparison].join('\n\n')
 section(article,model.title,text,'sec-'+c.id+'-case')
}

if(c.extras?.length){let s=el('section','','section');s.id=`sec-${c.id}-extras`;s.append(el('h2','Applications and Figures'));for(const x of c.extras){s.append(el('h3',`Page ${x.page||''}`));const page=el('div');page.id=s.id+'-'+x.page;blocks(page,x.blocks.filter(t=>!t.startsWith("http")));s.append(page);for(const block of x.blocks)for(const match of String(block).matchAll(/https?:\/\/[^\s<>]+/g)){const a=el('a','Original paper');a.href=match[0];a.rel='noopener noreferrer';s.append(a)}}article.append(s)}if(c.program){let s=el('section','','section');s.id=`sec-${c.id}-program`;s.append(el('h2',c.program.title||'Program'),el('pre',c.program.code,'code'),el('p',c.program.explanation||''));let label=el('label','Predict output (the browser does not run this code)');let ta=el('textarea');ta.placeholder='Enter the printed output';ta.value=state.practice[c.id+'-output']||'';ta.addEventListener('input',()=>{state.practice[c.id+'-output']=ta.value;save()});let check=el('button','Compare output');check.onclick=()=>{const expected=String(c.program.output).replace(/\r\n?/g,'\n').trimEnd().split('\n'),entered=String(ta.value).replace(/\r\n?/g,'\n').trimEnd().split('\n');let line=0;while(line<expected.length&&line<entered.length&&expected[line]===entered[line])line++;const ok=compareOutput(ta.value,c.program.output);out.textContent=ok?'Matches the stored reference output.':'First difference at line '+(line+1)+(line>=expected.length?' (extra entered line)':line>=entered.length?' (missing entered line)':'');out.className=ok?'pass':'fail';diff.replaceChildren();const cols=el('div','','cols');const left=el('section');left.append(el('strong','Expected'));left.append(el('pre',expected.join('\n'),'code'));const right=el('section');right.append(el('strong','Entered'));right.append(el('pre',entered.join('\n'),'code'));cols.append(left,right);diff.append(cols)};let out=el('p'),diff=el('div');s.append(label,ta,check,out,diff,el('strong','Stored reference output'),el('pre',c.program.output,'code'));let nb=el('a','Download notebook');nb.href=new URL('./'+c.notebook,import.meta.url);nb.download='';s.append(nb);if(location.hostname.endsWith('.github.io')){const owner=location.hostname.split('.')[0],repo=location.pathname.split('/').filter(Boolean)[0]||'world-models-from-scratch',online=el('a','View solution on GitHub');online.href=`https://github.com/${owner}/${repo}/blob/main/${c.notebook}`;online.target='_blank';online.rel='noopener noreferrer';s.append(document.createTextNode(' · '),online)}article.append(s)}main.append(article);const toc=el('details');toc.append(el('summary','In this chapter'));for(const sec of article.querySelectorAll('.section')){const a=el('a',sec.querySelector('h2')?.textContent||'Section');a.href='#chapter/'+c.id;a.onclick=e=>{e.preventDefault();sec.scrollIntoView()};a.style.display='block';toc.append(a)}main.insertBefore(toc,article);let nav=el('div','','actions');let idx=b.chapters.indexOf(c);if(idx>0)nav.append(link('← Previous',pathChapter(b.chapters[idx-1])));nav.append(link('Practice',`practice/${c.id}`),link(`Quiz · ${status(g.id)}`,`assessment/${g.id}`));if(idx<b.chapters.length-1)nav.append(link('Next →',pathChapter(b.chapters[idx+1])));nav.append(button('Add note',()=>notePrompt(c.id,'',`sec-${c.id}-intro`)),button('Bookmark location',()=>{const sec=[...article.querySelectorAll('.section')].filter(x=>x.getBoundingClientRect().top<180).at(-1);state.settings.bookmark={chapter:c.id,section:sec?.id||`sec-${c.id}-intro`};save()}));main.append(nav);lay.append(side,main);app.append(lay);if(pilots.includes(id)){toc.remove();const target=state.settings.jumpTo;delete state.settings.jumpTo;graduate(article,id,paint,state.notes,save).then(()=>{if(!article.isConnected)return;if(target&&document.getElementById(target))document.getElementById(target).scrollIntoView();else restoreScroll(id)}).catch(error=>{console.error(error);article.prepend(el('p','Graduate chapter unavailable. Showing the earlier edition.','fail'))});return}if(state.settings.jumpTo){document.getElementById(state.settings.jumpTo)?.scrollIntoView();delete state.settings.jumpTo}else restoreScroll(c.id);}
function section(parent,title,content,id){let s=el('section','','section');s.id=id;s.append(el('h2',title));blocks(s,content);parent.append(s);return s}function blocks(parent,content){let val=Array.isArray(content)?content:[content];let i=0;for(let item of val){let txt=typeof item==='string'?item:JSON.stringify(item);txt.split(/\n\s*\n/).filter(Boolean).forEach(t=>{let p=el('p');p.dataset.content=`${parent.id}-${i++}`;paint(p,t);parent.append(p)})}}
function paint(p,text){p.replaceChildren();let spans=[];for(const note of state.notes)for(const seg of note.segments||[])if(seg.contentId===p.dataset.content&&seg.version===1){let start=seg.start,end=seg.end;if(text.slice(start,end)!==seg.quote){let found=text.indexOf(seg.quote);if(seg.quote&&found>=0&&text.indexOf(seg.quote,found+1)<0){start=found;end=found+seg.quote.length;seg.start=start;seg.end=end;note.orphan=false}else{note.orphan=true;continue}}spans.push({start,end,color:note.color||'yellow'})}spans.sort((a,b)=>a.start-b.start||a.end-b.end);let cursor=0;for(const s of spans){let a=Math.max(cursor,s.start),b=Math.min(text.length,s.end);if(a>cursor)p.append(document.createTextNode(text.slice(cursor,a)));if(b>a){let m=el('mark',text.slice(a,b),`hl-${s.color}`);p.append(m);cursor=b}}if(cursor<text.length)p.append(document.createTextNode(text.slice(cursor)))}
function restoreScroll(id){let x=state.progress['_scroll_'+id];if(x)requestAnimationFrame(()=>{document.getElementById(x.section)?.scrollIntoView();window.scrollBy(0,x.offset||0)})}window.addEventListener('scroll',()=>{let r=route();if(r[0]==='chapter'&&r[1]){let s=[...document.querySelectorAll('.section')].filter(x=>x.getBoundingClientRect().top<200).at(-1);state.progress['_scroll_'+r[1]]={section:s?.id,offset:s?window.scrollY-s.offsetTop:0};clearTimeout(window._scrollSave);window._scrollSave=setTimeout(save,400)}},{passive:true});
function practice(id){const c=findChapter(id);if(!c)return empty('Practice chapter not found.');if(!chapterUnlocked(c))return chapter(id);app.replaceChildren(el('div','Practice','eyebrow'),el('h1',c.title),link('Back to chapter',pathChapter(c)));let filter=el('select');['All','A   /   Foundation','B   /   Application','C   /   Analysis'].forEach(x=>{let o=el('option',x);o.value=x;filter.append(o)});app.append(filter);let box=el('div');app.append(box);function list(){box.replaceChildren();c.practice.forEach((q,i)=>{if(filter.value!=='All'&&!q.group.includes(filter.value[0]))return;let idq=`${c.id}-practice-${i}`,card=el('section','','item');card.append(el('span',`${q.number} · ${q.group}`,'eyebrow'),el('p',q.question));let ta=el('textarea');ta.placeholder='Work through your answer';ta.value=state.practice[idq]?.text||'';ta.addEventListener('input',()=>{state.practice[idq]={...(state.practice[idq]||{}),text:ta.value};save()});let scratch=el('details');scratch.append(el('summary','Scratch space'));let st=el('textarea');st.placeholder='Private working';st.value=state.practice[idq]?.scratch||'';st.oninput=()=>{state.practice[idq]={...(state.practice[idq]||{}),scratch:st.value};save()};scratch.append(st);let row=el('div','','actions'),check=el('button','Check'),show=el('button','Show solution'),rev=el('button','Mark for revision'),answer=el('p');check.onclick=()=>{const kind=objectiveAnswer(q.answer,q.question),ok=kind?correctObjective(ta.value,q.answer,kind):null;state.practice[idq]={...state.practice[idq],checked:true,correct:ok};answer.textContent=kind?(ok?'Correct by '+kind+' check.':'Not an exact match. Review the supplied solution.'):'Self-check: compare your reasoning with the reference answer; no automatic semantic mark is made.';answer.className=ok===true?'pass':ok===false?'fail':'muted';save()};show.onclick=()=>{state.practice[idq]??={};let ref=el('details');ref.open=true;ref.append(el('summary','Reference answer'),el('p',q.answer));card.append(ref);if(!objectiveAnswer(q.answer,q.question))for(const decision of ['Correct','Incorrect'])ref.append(button(decision,()=>{state.practice[idq].selfMark=decision;answer.textContent='Self-check · '+decision;save()}))};rev.onclick=()=>{state.practice[idq]={...state.practice[idq],revision:!state.practice[idq]?.revision};rev.textContent=state.practice[idq].revision?'Marked for revision':'Mark for revision';save()};row.append(check,show,rev,button('Try again',()=>{state.practice[idq]={...state.practice[idq],text:''};save();list()}));card.append(ta,scratch,row,answer);box.append(card)})}filter.onchange=list;list()}
function assessment(id){
 const g=allGates.find(x=>x.id===id);if(!g)return empty('Assessment not found.');

 const prior=(state.attempts[id]||[]).findLast(a=>a.passed);if(prior){app.replaceChildren(el('div','Passed','eyebrow'),el('h1',`${g.type} complete`),el('p',`${prior.correct}/${prior.count} points · required ${prior.required}`));if(prior.subscores)for(const [book,score] of Object.entries(prior.subscores))app.append(el('p',`${bookMap[book]?.title||book}: ${score.correct}/${score.count}`));app.append(link('Return home','home'));return}
 const draft=state.drafts[id]||{answers:{},marks:{},submitted:false};app.replaceChildren(el('div',g.type.toUpperCase(),'eyebrow'),el('h1',g.book?`${bookMap[g.book]?.title} · ${g.type}`:'Cumulative assessment'));
 const panel=el('details','','panel ref');panel.append(el('summary','Permitted reference'));panel.append(el('p',course.instructions));if(g.type==='cumulative')for(const system of course.systems)panel.append(el('h3',system.title),el('p',[system.description,system.reference,system.proxy,system.objective].join(' · ')));panel.append(el('p','Use chapter definitions, case inputs and formulas, source code, and the system descriptions. Code output and solutions are hidden until submission.'));if(g.type==='cumulative')for(const system of course.systems)panel.append(el('h3',system.title),el('p',[system.description,system.reference,system.proxy,system.objective].join(' · ')));app.append(panel);
 const count=el('p',`${g.items.length} questions · ${Object.keys(draft.answers).filter(k=>draft.answers[k]?.trim()).length} answered`);app.append(count);const form=el('div');let openMarks=[];
 g.items.forEach((q,i)=>{const qid=`${id}::${i}`,card=el('section','','item');card.append(el('span',`${i+1}. ${q.group}`,'eyebrow'));
  const groupChapter=q.group.match(/Chapter\s+(\d+)/i),bk=q.book||g.book,relChapter=groupChapter&&bk?bookMap[bk]?.chapters.find(c=>c.number===Number(groupChapter[1])):g.chapter?findChapter(g.chapter):null;
  const ref=el('details');ref.append(el('summary','Chapter reference'));if(relChapter){if(relChapter.case){ref.append(el('p',[relChapter.case.description,relChapter.case.reference,relChapter.case.proxy,relChapter.case.objective,relChapter.case.notes].filter(Boolean).join('\n')))}if(relChapter.equation)ref.append(el('p',relChapter.equation));if(relChapter.program)ref.append(el('pre',relChapter.program.code,'code'))}card.append(ref);card.append(el('p',q.question));
  if(!draft.submitted){const ta=el('textarea');ta.placeholder='Your answer';ta.value=draft.answers[qid]||'';ta.oninput=()=>{draft.answers[qid]=ta.value;state.drafts[id]=draft;count.textContent=`${g.items.length} questions · ${Object.keys(draft.answers).filter(k=>draft.answers[k]?.trim()).length} answered`;save()};card.append(ta)}
  else {const cols=el('div','','cols');cols.append(el('div','Your response: '+(draft.answers[qid]||'(blank)')),el('div','Reference: '+q.answer));card.append(cols);const kind=objectiveAnswer(q.answer,q.question);if(kind||!draft.answers[qid]?.trim()){card.append(el('p',`Automatically checked: ${draft.marks[qid]?'correct':'incorrect'} (exact ${kind==='term'?'term':'number and unit'})`,'muted'))}else{const mark=el('select');['Pending','Correct','Incorrect'].forEach((v,j)=>{const o=el('option',v);o.value=['','true','false'][j];mark.append(o)});mark.value=draft.marks[qid]===true?'true':draft.marks[qid]===false?'false':'';mark.onchange=()=>{draft.marks[qid]=mark.value===''?null:mark.value==='true';state.drafts[id]=draft;finishIfMarked(g,id,draft);save();render()};mark.setAttribute('aria-label','Self-assess this written response');card.append(el('label','Self-assess this written response: '),mark);openMarks.push(qid)}}
  form.append(card)
 });app.append(form);
 if(!draft.submitted){const submit=el('button','Submit for marking');submit.onclick=()=>{if(!confirm('Submit now? Responses will be frozen and cannot be edited.'))return;draft.submitted=true;draft.marks=Object.fromEntries(g.items.map((q,i)=>{const qid=`${id}::${i}`,kind=objectiveAnswer(q.answer,q.question);return[qid,!draft.answers[qid]?.trim()?false:kind?correctObjective(draft.answers[qid],q.answer,kind):null]}));state.drafts[id]=draft;finishIfMarked(g,id,draft);save();render()};app.append(submit)}else app.append(el('p',`Self assessed ${g.items.length-openMarks.filter(k=>draft.marks[k]===null).length}/${g.items.length}. Pending marks cannot unlock this gate.`));
 const cards=[...form.children],control=el('div','','actions'),selector=el('select');let page=draft.page||0;selector.setAttribute('aria-label','Question navigator');cards.forEach((_,i)=>selector.append(new Option('Question '+(i+1),i)));const flag=button('Flag for review',()=>{draft.flags??={};draft.flags[page]=!draft.flags[page];move(page)});function move(i){page=Math.max(0,Math.min(i,cards.length-1));cards.forEach((c,j)=>c.hidden=j!==page);selector.value=page;flag.textContent=draft.flags?.[page]?'Remove flag':'Flag for review';draft.page=page;state.drafts[id]=draft;save()}selector.onchange=()=>move(Number(selector.value));control.append(button('Previous question',()=>move(page-1)),selector,button('Next question',()=>move(page+1)),flag);app.insertBefore(control,form);move(page);
 const history=el('section','','panel');history.append(el('h2','Attempt history'));(state.attempts[id]||[]).forEach((a,i)=>{history.append(el('p',`Attempt ${i+1}: ${a.correct}/${a.count} · required ${a.required} · ${a.passed?'PASS':'FAIL'}`,a.passed?'pass':'fail'));if(a.subscores)for(const [book,score] of Object.entries(a.subscores))history.append(el('p',`${bookMap[book]?.title||book}: ${score.correct}/${score.count}`));if(a.missed?.length)history.append(el('p','Review: '+[...new Set(a.missed)].join('; ')))});app.append(history)
}
function finishIfMarked(g,id,d){const values=Object.values(d.marks);if(values.some(v=>v===null))return;const r=grade(values),subscores={};if(g.type==='cumulative')for(const b of course.books){const pairs=g.items.map((q,i)=>({q,m:values[i]})).filter(x=>x.q.book===b.id);subscores[b.id]={correct:pairs.filter(x=>x.m===true).length,count:pairs.length}}const missed=g.items.filter((q,i)=>values[i]===false).map(q=>q.group);state.attempts[id]??=[];state.attempts[id].push({...r,passed:r.status==='PASS',pending:false,answers:{...d.answers},marks:{...d.marks},subscores,missed,selfAssessed:g.items.filter(q=>!objectiveAnswer(q.answer,q.question)).length});delete state.drafts[id]}
function curriculum(){app.replaceChildren(el('div','Study plan','eyebrow'),el('h1','Curriculum'));let c=course.curriculum;if(Array.isArray(c))c.forEach((x,i)=>{let sec=el('section','','item');sec.append(el('h2',x.title||x.name||`Guide ${i+1}`));if(typeof x==='string')sec.append(el('p',x));else Object.entries(x).forEach(([k,v])=>{if(typeof v==='string')sec.append(el('p',v));else if(Array.isArray(v))v.forEach(z=>sec.append(el('p',typeof z==='string'?z:JSON.stringify(z))))});app.append(sec)});else Object.entries(c).forEach(([k,v])=>app.append(el('pre',`${k}\n${JSON.stringify(v,null,2)}`)));app.append(el('p','Six weeks per semester plus two review weeks · 364 hours total · 30 minutes per subject in each two-hour session.','muted'));}
function notes(){app.replaceChildren(el('div','Your browser only','eyebrow'),el('h1','Notes & highlights'));if(!state.notes.length){app.append(el('p','No notes yet. Add one while reading a chapter.'));app.append(link('Browse chapters','home'));return}state.notes.forEach((n,i)=>{const card=el('section','','note'),jump=link(n.quote||'Standalone note','chapter/'+n.chapter);jump.onclick=()=>{state.settings.jumpTo=n.section||n.segments?.[0]?.contentId.replace(/-\d+$/,'')};card.append(jump);if(n.orphan)card.append(el('span','Passage moved; highlight needs review.','fail'));card.append(el('p',n.text||''));const edit=button('Edit',()=>{const t=prompt('Edit note',n.text||'');if(t!==null){n.text=t;save();render()}}),del=button('Delete',()=>{state.notes.splice(i,1);save();render()});card.append(edit);if(n.segments?.length)for(const color of ['yellow','green','blue'])card.append(button('Color '+color,()=>{n.color=color;save();render()}));card.append(del);app.append(card)})}
function notePrompt(chapter,quote,section){const text=prompt('Add a note for this passage',quote||'');if(text===null)return;state.notes.push({id:crypto.randomUUID(),chapter,quote,text,section,version:1});save()}function settings(){app.replaceChildren(el('div','Local data','eyebrow'),el('h1','Settings'));let dark=el('button',state.settings.theme==='dark'?'Use light theme':'Use dark theme');dark.onclick=()=>{state.settings.theme=state.settings.theme==='dark'?'light':'dark';save();render()};let size=el('button',state.settings.size==='small'?'Use regular type':'Use smaller type');size.onclick=()=>{state.settings.size=state.settings.size==='small'?'normal':'small';save();render()};let focus=el('button',state.settings.focus?'Exit distraction-free reader':'Distraction-free reader');focus.onclick=()=>{state.settings.focus=!state.settings.focus;save();render()};app.append(dark,size,focus);let info=el('p','Learning progress, drafts, grades and notes are stored in local browser storage for this site. Export a backup before clearing browser data.','muted');app.append(info);let exp=el('button','Export backup');exp.onclick=()=>{let blob=new Blob([JSON.stringify({format:'wmfs-backup',version:1,state},null,2)],{type:'application/json'}),a=el('a');a.href=URL.createObjectURL(blob);a.download='world-models-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};let inp=document.createElement('input');inp.type='file';inp.accept='application/json';inp.onchange=async()=>{try{let x=JSON.parse(await inp.files[0].text()),restored=validateBackup(x);if(!confirm('Restore '+restored.notes.length+' notes and '+Object.keys(restored.attempts).length+' assessment histories? Your current backup will download before replacement.'))return;exp.click();state={...blank(),...restored};save();render()}catch(e){alert('Could not restore backup: '+e.message)}};let restore=el('button','Restore backup');restore.onclick=()=>inp.click();let reset=el('button','Reset all local data');reset.onclick=()=>{if(confirm('Delete all local progress, notes and attempts?')){state=blank();save();render()}};app.append(exp,restore,reset,inp)}
function notebooks(){app.replaceChildren(el('h1','Project notebooks'));for(const p of ['joint','vision','capstone']){let a=el('a',`Download ${p} notebook`);a.href=new URL(`./notebooks/projects/${p}.ipynb`,import.meta.url);a.download='';app.append(a,el('br'))}}
function empty(msg){app.replaceChildren(el('h1','Nothing here yet'),el('p',msg),link('Return home','home'))}
document.addEventListener('pointerup',event=>{if(event.target.closest('.toolbar'))return;const sel=getSelection();if(!sel||!sel.toString().trim()||route()[0]!=='chapter')return;const range=sel.getRangeAt(0),segments=[];for(const p of document.querySelectorAll('.reader p[data-content]')){if(!range.intersectsNode(p))continue;const txt=p.textContent,inside=n=>n===p||p.contains(n);let start=0,end=txt.length;if(inside(range.startContainer)){const r=range.cloneRange();r.selectNodeContents(p);r.setEnd(range.startContainer,range.startOffset);start=r.toString().length}if(inside(range.endContainer)){const r=range.cloneRange();r.selectNodeContents(p);r.setEnd(range.endContainer,range.endOffset);end=r.toString().length}if(end>start)segments.push({contentId:p.dataset.content,start,end,version:1,before:txt.slice(Math.max(0,start-32),start),after:txt.slice(end,end+32),quote:txt.slice(start,end)})}selected={quote:sel.toString().trim(),chapter:route()[1],segments};document.querySelector('.toolbar')?.remove();const bar=el('div','','toolbar');bar.onpointerdown=e=>e.preventDefault();bar.append(el('span',selected.quote.slice(0,45)));for(const color of ['yellow','green','blue'])bar.append(button(color,()=>{state.notes.push({id:crypto.randomUUID(),chapter:selected.chapter,quote:selected.quote,text:'',segments:selected.segments,section:selected.segments[0]?.contentId.replace(/-\\d+$/,''),color,version:1});save();bar.remove();render()}));bar.append(button('Add note',()=>{let text=prompt('Add a note for this passage','');if(text!==null)state.notes.push({id:crypto.randomUUID(),chapter:selected.chapter,quote:selected.quote,text,segments:selected.segments,version:1});save();bar.remove();render()}));document.body.append(bar)});
let graduateIndex;
function search(){
 graduateIndex??=fetch('./graduate-search.json').then(r=>r.json()).catch(()=>({}));
 app.replaceChildren(el('h1','Search the library'));
 const input=el('input'), results=el('div'); input.type='search';input.placeholder='Search chapters, terms and notes';input.setAttribute('aria-label',input.placeholder);app.append(input,results);
 input.oninput=async()=>{const index=await graduateIndex;results.replaceChildren();const query=input.value.trim().toLowerCase();if(!query)return;
 for(const book of course.books)for(const ch of book.chapters){if(!chapterUnlocked(ch))continue;
 for(const [section,txt] of (index[ch.id]?[['grad-intro',ch.title],...index[ch.id]]:[['intro',ch.title+' '+ch.intro],['terms',ch.terms.flat().join(' ')]])){
 const at=txt.toLowerCase().indexOf(query);if(at<0)continue;
 const a=link(ch.title+' · '+txt.slice(Math.max(0,at-25),at+85),pathChapter(ch));a.onclick=()=>state.settings.jumpTo='sec-'+ch.id+'-'+section;results.append(a,el('br'));}}
 for(const n of state.notes)if((n.quote+' '+n.text).toLowerCase().includes(query))results.append(link(n.text||n.quote,'chapter/'+n.chapter),el('br'));
 if(!results.childNodes.length)results.textContent='No matching passages.'};input.focus()
}
window.addEventListener('hashchange',render);
document.querySelector('#theme').onclick=()=>{state.settings.theme=state.settings.theme==='dark'?'light':'dark';save();render()};
render();

function typeset(){
 const symbols={'⇒':'\\Rightarrow ','α':'\\alpha ','β':'\\beta ','ᵀ':'^{\\mathsf T}','−':'-','Σ':'\\Sigma ','≈':'\\approx ','′':"'",'∇':'\\nabla ','√':'\\sqrt ','₊':'_{+}','η':'\\eta ','‖':'\\Vert ','²':'^2','₁':'_1','₂':'_2','₃':'_3','₀':'_0','≤':'\\le ','ε':'\\epsilon ','→':'\\to ','ᴴ':'^H','×':'\\times ','ŷ':'\\hat y ','ẑ':'\\hat z ','ᵢ₊₁':'_{i+1}','ᵢ':'_i','⁺':'^+','ρ':'\\rho ','γ':'\\gamma ','λ':'\\lambda ','ᵏ':'^k','…':'\\ldots '}
 const latex=text=>text.replace(/\s{3,}/g,'\\qquad ').replace(/ᵢ₊₁|[⇒αβᵀ−Σ≈′∇√₊η‖²₁₂₃₀≤ε→ᴴ×ŷẑᵢ⁺ργλᵏ…]/gu,x=>symbols[x]).replaceAll('**2','^2').replaceAll('*','\\cdot ').replaceAll(' given ',' \\mid ').replaceAll(' and ',' \\cap ')
 const equation=app.querySelector('[id$="-equation"] p')
 if(equation){
 const original=equation.textContent
 const tex=equations[route()[1]]||latex(original)
 equation.className='formula'
 equation.setAttribute('aria-label',original)
 katex.render(tex,equation,{displayMode:true,throwOnError:false,strict:'ignore'})
 }
 for(const p of app.querySelectorAll('article p:not(.formula),.item p,.ref p,.cols div')){
 const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),nodes=[]
 while(walker.nextNode())nodes.push(walker.currentNode)
 for(const node of nodes){
 if(node.parentElement.closest('pre,code,button,textarea,a,.katex'))continue
 const fragment=document.createDocumentFragment();let cursor=0
 for(const match of node.data.matchAll(/(?<![\p{L}\d_])[a-zA-Zα-ωΑ-Ω][ᵀ²′₊₀-₉ᵢ]*(?![\p{L}\d_])/gu)){
 const token=match[0],at=match.index
 if(/^[aAI]$/.test(token)&&!/[=+−×(),]/.test(node.data.slice(Math.max(0,at-1),at+2))&&!/action $|command $/i.test(node.data.slice(0,at)))continue
 const v=el('var');v.title=token
 katex.render(latex(token),v,{output:'html',throwOnError:false})
 fragment.append(node.data.slice(cursor,at),v);cursor=at+token.length
 }
 if(cursor){fragment.append(node.data.slice(cursor));node.replaceWith(fragment)}
 }
 }
}
