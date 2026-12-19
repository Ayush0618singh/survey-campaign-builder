import { useState } from 'react';
import { ChevronDown, Upload, X, Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import { fonts, readMedia } from '../config';

export function Section({ title, icon: Icon, children, defaultOpen = false, badge, onOpen, active = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return <section className={active ? "section section-active" : "section"}>
    <button type="button" className="section-heading" onClick={() => { if (!open) onOpen?.(); setOpen(v => !v); }} aria-expanded={open}>
      {Icon && <span className="section-icon"><Icon size={17}/></span>}
      <span>{title}</span>{badge && <span className="section-badge">{badge}</span>}
      <ChevronDown size={17} className={open ? 'chevron expanded' : 'chevron'}/>
    </button>
    {open && <div className="section-body">{children}</div>}
  </section>;
}
export function Field({ label, children, hint }) {
  return <label className="field"><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>;
}
export function TextField({ label, value, onChange, multiline = false, placeholder = '', hint }) {
  const props = { value, onChange: e => onChange(e.target.value), placeholder };
  return <Field label={label} hint={hint}>{multiline ? <textarea {...props} rows={3}/> : <input {...props}/>}</Field>;
}
export function NumberField({ label, value, onChange, min = 0, max = 500, unit = 'px' }) {
  return <Field label={label}><div className="input-unit"><input aria-label={label} type="number" min={min} max={max} value={value} onChange={e => onChange(Math.min(max, Math.max(min, Number(e.target.value) || 0)))}/>{unit && <span>{unit}</span>}</div></Field>;
}
export function SelectField({ label, value, options, onChange }) {
  return <Field label={label}><select value={value} onChange={e => onChange(e.target.value)}>{options.map(o => typeof o === 'string' ? <option key={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>)}</select></Field>;
}
export function Toggle({ label, checked, onChange }) {
  return <label className="toggle-row"><span>{label}</span><input type="checkbox" className="switch-input" checked={checked} onChange={e => onChange(e.target.checked)}/><span className="switch-track" aria-hidden="true"/></label>;
}
export function ColorField({ label, value, onChange }) {
  return <Field label={label}><div className="color-field"><input type="color" aria-label={label} value={value} onChange={e => onChange(e.target.value)}/><span>{value.toUpperCase()}</span></div></Field>;
}
export function MediaField({ label, media, onChange, allowLottie = true }) {
  const [error, setError] = useState('');
  async function upload(e) {
    const file = e.target.files?.[0]; e.target.value = '';
    if (!file) return;
    try { onChange(await readMedia(file, allowLottie)); setError(''); } catch (err) { setError(err.message); }
  }
  return <div className="media-field"><span className="field-label">{label}</span>
    {media ? <div className="uploaded"><span>{media.name}</span><button type="button" className="icon-btn" title="Remove media" aria-label="Remove media" onClick={() => onChange(null)}><X size={16}/></button></div> : <label className="upload-zone"><Upload size={20}/><strong>Click to upload</strong><small>{allowLottie ? 'PNG, JPG, JPEG, GIF, Lottie JSON' : 'PNG, JPG, SVG, GIF'}</small><input type="file" accept={allowLottie ? '.png,.jpg,.jpeg,.gif,.json' : 'image/*'} onChange={upload}/></label>}
    {error && <p className="error">{error}</p>}
  </div>;
}
export function FourFields({ label, keys, values, update }) {
  return <div className="subgroup"><span className="field-label">{label}</span><div className="grid-four">{keys.map(([key,label]) => <NumberField key={key} label={label} value={values[key]} onChange={v => update(key,v)}/>)}</div></div>;
}
export const radiusKeys = [['topLeft','TL'],['topRight','TR'],['bottomLeft','BL'],['bottomRight','BR']];
export const marginKeys = [['marginTop','Top'],['marginRight','Right'],['marginBottom','Bottom'],['marginLeft','Left']];
export function Typography({ s, update, color = true }) {
  return <>
    {color && <ColorField label="Text color" value={s.color} onChange={v => update('color',v)}/>}
    <div className="grid-two"><SelectField label="Font family" value={s.fontFamily} options={fonts} onChange={v => update('fontFamily',v)}/><NumberField label="Font size" min={8} max={72} value={s.fontSize} onChange={v => update('fontSize',v)}/></div>
    <div className="grid-two"><SelectField label="Font weight" options={[{value:'300',label:'Light'},{value:'400',label:'Regular'},{value:'500',label:'Medium'},{value:'600',label:'Semibold'},{value:'700',label:'Bold'},{value:'900',label:'Black'}]} value={s.fontWeight} onChange={v => update('fontWeight',v)}/>
    <div className="field"><span>Font style</span><div className="segmented">{[['bold',Bold],['italic',Italic],['underline',Underline]].map(([key,Icon]) => <button type="button" key={key} aria-label={key} aria-pressed={s[key]} title={key} className={s[key] ? 'active' : ''} onClick={() => update(key,!s[key])}><Icon size={16}/></button>)}</div></div></div>
    <div className="field"><span>Alignment</span><div className="segmented">{[['left',AlignLeft],['center',AlignCenter],['right',AlignRight]].map(([key,Icon]) => <button type="button" key={key} aria-label={key} title={key} aria-pressed={s.align===key} className={s.align===key?'active':''} onClick={() => update('align',key)}><Icon size={16}/></button>)}</div></div>
  </>;
}
