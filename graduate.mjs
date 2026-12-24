export const pilots=['math-02','eng-05','pred-10','ctrl-06']
const roles=['core','advanced','research','sub','text','definition','theorem','proof','example','math','refresh','table','figure','code','link','exercise','sheet','lab']
export function parse(source){
 const seen=new Set()
 return source.trim().split(/\r?\n/).filter(Boolean).map(line=>{
 const [role,id,...parts]=line.split(/(?<!\\)\|/)
 if(!['link','exercise','refresh','table','figure'].includes(role))parts.splice(0,parts.length,parts.join('|'))
 if(!roles.includes(role)||!/^[a-z0-9-]+$/.test(id)||seen.has(id)||!parts[0])throw Error('Invalid block '+id)
 seen.add(id)
 if(['link','refresh','exercise','figure'].includes(role)&&!parts[1])throw Error('Missing detail '+id)
 if(role==='link'&&!/^(https:\/\/|#chapter\/)/.test(parts[1]))throw Error('Invalid reference')
 return {role,id,parts}
 })
}
export async function graduate(article,id,paint,notes,save){
 const response=await fetch(new URL('./content/'+id+'.txt',import.meta.url))
 if(!response.ok)throw Error('Chapter unavailable')
 const blocks=parse(await response.text())
 if(!article.isConnected)return
 const make=(tag,text='')=>{const node=document.createElement(tag);node.textContent=text;return node}
 const formula=(src,displayMode=false)=>{
 const node=make(displayMode?'div':'span')
 node.className=displayMode?'formula':'inline-math'
 katex.render(src,node,{displayMode,output:'html',strict:'error'})
 return node
 }
 const inline=(node,text)=>text.split('$').forEach((piece,i)=>node.append(i%2?formula(piece):piece))
 const root=make('div')
 root.className='graduate'
 root.append(make('p','Graduate edition · Editorial draft',''))
 const contents=make('details')
 contents.append(make('summary','In this chapter'))
 root.append(contents)
 let section=root,parent=root
 for(const {role,id:key,parts} of blocks){
 const [value,detail]=parts
 const anchor='sec-'+id+'-grad-'+key
 if(['core','advanced','research'].includes(role)){
 section=parent=make('section');section.id=anchor;section.className='section'
 section.append(make('small',role.toUpperCase()),make('h2',value));root.append(section)
 const jump=make('button',value);jump.onclick=()=>section.ownerDocument.getElementById(anchor)?.scrollIntoView()
 contents.append(jump);continue
 }
 if(role==='sub'){parent=make('section');parent.id=anchor;parent.append(make('h3',value));section.append(parent);continue}
 let box=make('div');box.id=anchor;box.className=role
 if(role==='math')box.append(formula(value,true))
 else if(role==='link'){const a=make('a',value);a.href=detail;box.append(a)}
 else if(role==='lab'){
 box.append(experiment(id,make))
 for(const kind of ['exercises','solutions']){
 const a=make('a',kind==='solutions'?'Solution notebook':'Student notebook')
 a.href='./notebooks/'+kind+'/'+id+'.ipynb';a.download='';box.append(a,'  ')
 }
 box.append(make('pre',value.replaceAll('~','\n')))
 }
 else if(role==='figure'){
 const fig=make('figure')
 value.split('>').forEach((label,i)=>{if(i)fig.append(' → ');fig.append(make('strong',label))})
 fig.append(make('figcaption',detail));box.append(fig)
 }
 else if(role==='table'){
 const table=make('table')
 parts.forEach((row,i)=>{const tr=make('tr');for(const item of row.split(';'))tr.append(make(i?'td':'th',item));table.append(tr)})
 box.append(table)
 }
 else if(role==='code')box.append(make('pre',value.replaceAll('~','\n')))
 else if(role==='refresh'||role==='exercise'){
 const d=make('details'),summary=make('summary'),body=make('p')
 inline(summary,value);inline(body,detail);d.append(summary,body);box.append(d)
 }else{
 if(role!=='text')box.append(make('strong',role==='sheet'?'Reference sheet':role[0].toUpperCase()+role.slice(1)))
 const p=make('p');p.dataset.content=anchor+'-0'
 let clean=''
 const pieces=value.split('$').map((piece,i)=>i%2?formula(piece):document.createTextNode(piece))
 for(const piece of pieces)clean+=piece.textContent
 paint(p,clean)
 const spans=[];let start=0
 for(const piece of pieces){
 const end=start+piece.textContent.length
 if(piece.nodeType===1)spans.push({start,end,piece})
 start=end
 }
 for(const span of spans.reverse()){
 const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT)
 let offset=0,range=document.createRange()
 while(walker.nextNode()){
 const node=walker.currentNode,next=offset+node.length
 if(span.start>=offset&&span.start<next)range.setStart(node,span.start-offset)
 if(span.end>offset&&span.end<=next){range.setEnd(node,span.end-offset);break}
 offset=next
 }
 range.deleteContents();range.insertNode(span.piece)
 }
 box.append(p)
 }
 parent.append(box)
 }
 article.replaceChildren(root)
 for(const note of notes.filter(n=>n.chapter===id&&n.segments?.length)){
 note.orphan=note.segments.some(seg=>!Array.from(root.querySelectorAll('[data-content]')).some(p=>p.dataset.content===seg.contentId&&p.textContent.slice(seg.start,seg.end)===seg.quote))
 }
 save()
}


function experiment(id,make){
 const controls={
 'math-02':['Sampling interval',.05,2,.05,.5,h=>'Velocity variance with independent unit noise = '+(2/(h*h)).toFixed(3)],
 'eng-05':['Input x',-3,3,.1,2,x=>'For u = x² and L = u² + u, the derivative is '+(4*x**3+2*x).toFixed(3)],
 'pred-10':['Teacher updates',0,100,1,10,t=>'Unobserved velocity coefficient = '+(.5*.9**t).toPrecision(4)+' · irreducible MSE = '+(.25*.9**(2*t)).toPrecision(4)],
 'ctrl-06':['Success probability',0,1,.01,.4,p=>'Risky value = '+(9*p).toFixed(2)+' · safe value = 4.50 · '+(p===.5?'tie':p>.5?'choose risky':'choose safe')]
 }
 const [label,min,max,step,value,compute]=controls[id]
 const figure=make('figure'),caption=make('label'),slider=make('input'),output=make('output')
 Object.assign(slider,{type:'range',min,max,step,value})
 const readout=make('span')
 slider.oninput=()=>{readout.textContent=label+' = '+slider.value;output.textContent=compute(Number(slider.value))}
 slider.oninput()
 caption.append(readout,slider)
 figure.append(caption,output)
 return figure
}

