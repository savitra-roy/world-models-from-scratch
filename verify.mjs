import {readFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {grade,gates,compareOutput} from './core.mjs'
const course=JSON.parse(readFileSync(new URL('course.json',import.meta.url),'utf8'))
const gs=gates(course), ids=new Set()
assert.equal(gs.length,97)
for(const g of gs) {
 assert.ok(!ids.has(g.id)&&g.requires.every(x=>ids.has(x))); ids.add(g.id)
 const n={quiz:15,midterm:25,final:40,cumulative:100}[g.type]
 assert.equal(g.items.length,n)
 const marks=Array.from({length:n},(_,j)=>j<.8*n)
 assert.equal(grade(marks).status,'PASS')
 marks[0]=false;assert.equal(grade(marks).status,'FAIL')
 marks[0]=null;assert.equal(grade(marks).status,'REVIEW')
 assert.ok(g.items.every(q=>q.question.trim()&&q.answer.trim()))
}
assert.equal(course.books.length,4)
for(const b of course.books){
 assert.equal(b.chapters.length,16)
 for(const c of b.chapters){
  assert.equal(c.practice.length,25)
  assert.equal(new Set(c.practice.map(q=>q.number)).size,25)
  assert.ok(existsSync(new URL(c.notebook,import.meta.url)))
  assert.ok(c.program.output.trim() && compareOutput(c.program.output+'\r\n',c.program.output))
 }
}
console.log('PASS: 4 books, 64 chapters, 1600 exercises, 97 gates, notebook links and grading boundaries')
