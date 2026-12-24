export function grade(marks) {
  if(!Array.isArray(marks)||!marks.length||marks.some(v=>![true,false,null].includes(v))) throw Error('Use true, false or null for every mark')
  const count=marks.length, correct=marks.filter(v=>v===true).length
  return {correct,count,required:Math.ceil(4*count/5),status:marks.includes(null)?'REVIEW':correct*5>=count*4?'PASS':'FAIL'}
}
export function gates(course) {
  const list=[]
  for(const b of course.books) {
    let previous=null
    const add=(id,type,semester,items,chapter=null)=>{
      list.push({id,type,semester,book:b.id,chapter,items,requires:previous?[previous]:[]});previous=id
    }
    for (const c of b.chapters){
      add(c.id+'-quiz','quiz',c.semester,c.quiz,c.id)
      const type=c.number%4===2?'midterm':c.number%4===0?'final':null
      if(type) add(b.id+'-s'+c.semester+'-'+type,type,c.semester,b.exams.find(x=>x.type===type&&x.semester===c.semester).items)
    }
  }
  list.push({id:'cumulative',type:'cumulative',items:course.cumulative.flatMap(x=>x.items.map(q=>({...q,book:x.book}))),requires:course.books.map(b=>b.id+'-s4-final')})
  return list
}
export function compareOutput(input,expected) {
  const normalize=s=>String(s).replace(/\r\n?/g,'\n').trim().split('\n').map(v=>v.trimEnd()).join('\n')
  return normalize(input)===normalize(expected)
}
