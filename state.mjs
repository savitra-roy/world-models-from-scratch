export function passed(attempts,id){return (attempts?.[id]||[]).some(a=>a.passed===true)}
export function unlocked(g,attempts){return g.requires.every(id=>passed(attempts,id))}
export function validateBackup(envelope) {
  const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  function requireValue(condition) { if (!condition) throw Error('Invalid or unsupported backup'); }
  requireValue(envelope?.format === 'wmfs-backup' && envelope.version === 1);
  const data = envelope.state;
  requireValue(record(data) && data.version === 1 && Array.isArray(data.notes));
  for (const key of ['attempts','progress','practice','settings','drafts']) requireValue(record(data[key]));
  for (const list of Object.values(data.attempts)) {
    requireValue(Array.isArray(list));
    for (const attempt of list) requireValue(record(attempt) && typeof attempt.passed === 'boolean' && Number.isInteger(attempt.correct) && Number.isInteger(attempt.count) && attempt.correct <= attempt.count && attempt.correct >= 0);
  }
  for (const draft of Object.values(data.drafts)) {
    requireValue(record(draft) && record(draft.answers) && record(draft.marks));
    requireValue(Object.values(draft.answers).every(value => typeof value === 'string'));
    requireValue(Object.values(draft.marks).every(value => [true,false,null].includes(value)));
  }
  for (const note of data.notes) {
    requireValue(record(note) && typeof note.chapter === 'string' && typeof note.text === 'string' && typeof note.quote === 'string');
    for (const segment of note.segments || []) requireValue(record(segment) && typeof segment.quote === 'string' && typeof segment.contentId === 'string' && Number.isInteger(segment.start) && segment.start >= 0 && Number.isInteger(segment.end) && segment.end >= segment.start);
  }
  return data;
}
export function objectiveAnswer(answer,question=''){const s=String(answer||'').trim();if(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?(?:\s*[a-zA-Z%°μ/]+)?$/i.test(s))return 'number';const clean=s.replace(/[.!?]$/,'').trim();return /^(Name the term for|Explain .+ in this context\.)/i.test(question)&&clean.split(/\s+/).length<=4&&clean.length<55&&!/[,:;=()[\]{}]/.test(clean)?'term':null}
export function correctObjective(input,answer,type){const a=String(input||'').trim(),b=String(answer||'').trim();if(!a)return false;if(type==='term')return a.toLocaleLowerCase().replace(/\s+/g,' ').replace(/[.!?]$/,'')===b.toLocaleLowerCase().replace(/\s+/g,' ').replace(/[.!?]$/,'');const re=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*([a-zA-Z%°μ/]*)$/i,ma=a.match(re),mb=b.match(re);if(!ma||!mb||ma[2].toLowerCase()!==mb[2].toLowerCase())return false;const x=Number(ma[1]),y=Number(mb[1]);return Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=1e-6*Math.max(1,Math.abs(y))}

