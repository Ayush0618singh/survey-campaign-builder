import { useState } from 'react';
import { ClipboardList, MessageSquare, PartyPopper, Plus, Trash2, GitBranch } from 'lucide-react';
import { Section, TextField, Toggle, SelectField, MediaField, Field } from './Controls';
import { question, option, uid } from '../config';

export default function ContentEditor({ config, setConfig, setPage, page, showPage }) {
  const { questions, thanks } = config;
  const [countInput, setCountInput] = useState(null);
  function resize(n) {
    n = Math.min(100, Math.max(1, n));
    setConfig(prev => {
      const next = Array.from({ length:n }, (_,i) => prev.questions[i] || question(i));
      const ids = new Set(next.map(q => q.id));
      return { ...prev, questions: next.map(q => ({ ...q, conditions: q.conditions.map(c => c.target==='next'||c.target==='finish'||ids.has(c.target)?c:{ ...c, target:'next' }) })) };
    });
    setPage(p => typeof p==='number' ? Math.min(p,n-1) : p);
  }
  function changeQuestion(id, updater) {
    setConfig(prev => ({ ...prev, questions: prev.questions.map(q => q.id === id ? updater(q) : q) }));
    showPage(questions.findIndex(q => q.id === id));
  }
  function changeThanks(key, value) {
    setConfig(prev => ({ ...prev, thanks: { ...prev.thanks, [key]:value } }));
    if (key === 'enabled' && !value) showPage(0);
    else if (thanks.enabled || (key==='enabled'&&value)) showPage('thanks');
  }
  return <div className="editor-stack">
    <Section title="Introduction page" icon={ClipboardList} defaultOpen>
      <Field label="Number of survey pages" hint="Each survey page contains one question.">
        <input type="number" min="1" max="100" value={countInput ?? questions.length} onChange={e => { setCountInput(e.target.value); const n=Number(e.target.value); if(Number.isInteger(n)&&n>=1&&n<=100) resize(n); }} onBlur={() => setCountInput(null)}/>
      </Field>
    </Section>
    {questions.map((q,i) => {
      const update = (key,value) => changeQuestion(q.id, old => ({ ...old, [key]:value }));
      return <Section key={q.id} title={`Question ${i+1}`} icon={MessageSquare} badge={`${q.options.length} options`} defaultOpen={i===0} active={page===i} onOpen={()=>showPage(i)}>
        <button type="button" className="text-action preview-page" onClick={() => showPage(i)}>Show in preview</button>
        <TextField label="Question title" value={q.title} onChange={v => update('title',v)}/>
        <TextField label="Question description" value={q.subtitle} onChange={v => update('subtitle',v)} multiline/>
        <div className="subgroup"><span className="field-label">Options</span>
          {q.options.map((o,j) => <div className="option-editor" key={o.id}><span className="option-number">{j+1}</span><input aria-label={`Option ${j+1}`} value={o.text} onChange={e => update('options',q.options.map(x => x.id===o.id ? {...x,text:e.target.value}:x))} placeholder={`Option ${j+1}`}/><button type="button" className="icon-btn danger" title="Delete option" aria-label={`Delete option ${j+1}`} disabled={q.options.length<=2} onClick={() => changeQuestion(q.id, old => ({...old, options:old.options.filter(x=>x.id!==o.id),conditions:old.conditions.filter(c=>c.optionId!==o.id)}))}><Trash2 size={16}/></button></div>)}
          <button type="button" className="text-action" onClick={() => update('options',[...q.options,option(`Option ${q.options.length+1}`)])}><Plus size={16}/> Add option</button>
        </div>
        <Toggle label="Additional comments" checked={q.comments} onChange={v=>update('comments',v)}/>
        <div className="subgroup logic-group"><div className="subheading"><GitBranch size={16}/> Conditional logic</div>
          {q.conditions.map(c => <div className="condition" key={c.id}>
            <SelectField label="If selected option is" value={c.optionId} options={q.options.map(o=>({value:o.id,label:o.text||'Untitled option'}))} onChange={v=>update('conditions',q.conditions.map(x=>x.id===c.id?{...x,optionId:v}:x))}/>
            <SelectField label="Go to" value={c.target} options={[{value:'next',label:'Next question'},...questions.slice(i+1).map((item,j)=>({value:item.id,label:`Question ${i+j+2}`})),{value:'finish',label:'Finish survey'}]} onChange={v=>update('conditions',q.conditions.map(x=>x.id===c.id?{...x,target:v}:x))}/>
            <button type="button" className="icon-btn danger" aria-label="Delete condition" title="Delete condition" onClick={()=>update('conditions',q.conditions.filter(x=>x.id!==c.id))}><Trash2 size={16}/></button>
          </div>)}
          <button type="button" className="text-action" onClick={()=>update('conditions',[...q.conditions,{id:uid(),optionId:q.options[0].id,target:'next'}])}><Plus size={15}/> Add condition</button>
        </div>
        <TextField label="Submit button text" value={q.buttonText} onChange={v=>update('buttonText',v)}/>
      </Section>;
    })}
    <Section title="Thank you page" icon={PartyPopper} badge={thanks.enabled?'Enabled':'Disabled'} active={page==='thanks'} onOpen={()=>thanks.enabled&&showPage('thanks')}>
      <Toggle label="Enable thank you page" checked={thanks.enabled} onChange={v=>changeThanks('enabled',v)}/>
      {thanks.enabled && <>
        <button type="button" className="text-action" onClick={()=>showPage('thanks')}>Show in preview</button>
        <MediaField label="Upload media" media={thanks.media} onChange={v=>changeThanks('media',v)}/>
        <TextField label="Thank you title" value={thanks.title} onChange={v=>changeThanks('title',v)}/>
        <TextField label="Thank you description" value={thanks.subtitle} onChange={v=>changeThanks('subtitle',v)} multiline/>
        <TextField label="CTA button text" value={thanks.buttonText} onChange={v=>changeThanks('buttonText',v)}/>
        <SelectField label="Redirect" value={thanks.redirect} options={[{value:'none',label:'No redirect'},{value:'url',label:'URL'}]} onChange={v=>changeThanks('redirect',v)}/>
        {thanks.redirect==='url' && <TextField label="Redirect URL" value={thanks.url} onChange={v=>changeThanks('url',v)} placeholder="https://example.com"/>}
      </>}
    </Section>
  </div>;
}
