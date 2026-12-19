import { Palette, Type, ListChecks, TextCursorInput, MousePointerClick, X, Image, CheckCircle } from 'lucide-react';
import { Section, Typography, ColorField, NumberField, SelectField, Toggle, MediaField, FourFields, marginKeys, radiusKeys, Field } from './Controls';

function TextStyle({s,update}) { return <><Typography s={s} update={update}/><FourFields label="Margins" keys={marginKeys} values={s} update={update}/></>; }
function Surface({s,update}) { return <><div className="grid-two"><ColorField label="Border color" value={s.borderColor} onChange={v=>update('borderColor',v)}/><ColorField label="Background color" value={s.background} onChange={v=>update('background',v)}/></div><NumberField label="Border width" value={s.borderWidth} max={15} onChange={v=>update('borderWidth',v)}/><Typography s={s} update={update}/></>; }
function ButtonStyle({s,update}) { return <><Toggle label="Occupy full width" checked={s.fullWidth} onChange={v=>update('fullWidth',v)}/><Surface s={s} update={update}/><div className="grid-two"><NumberField label="Height" value={s.height} min={20} onChange={v=>update('height',v)}/><NumberField label="Width" value={s.width} min={30} onChange={v=>update('width',v)}/></div><FourFields label="Corner radius" keys={radiusKeys} values={s} update={update}/><FourFields label="Margins" keys={marginKeys} values={s} update={update}/></>; }

export default function StyleEditor({config,setConfig,page,showPage}) {
  const styles=config.styles;
  const showGroup = group => {
    if (['thanksTitle','thanksSubtitle','image','thanksButton'].includes(group)) {
      if(config.thanks.enabled) showPage('thanks');
    } else if (['title','subtitle','options','selected','unselected','comment','cta'].includes(group)) {
      showPage(typeof page==='number'?page:0);
    }
  };
  const update = group => (key,value) => {
    setConfig(prev=>({...prev,styles:{...prev.styles,[group]:{...prev.styles[group],[key]:value}}}));
    showGroup(group);
  };
  const a=styles.appearance, o=styles.options, c=styles.cross, image=styles.image;
  return <div className="editor-stack">
    <Section title="Appearance" icon={Palette} defaultOpen>
      <ColorField label="Background color" value={a.background} onChange={v=>update('appearance')('background',v)}/>
      <FourFields label="Corner radius" keys={radiusKeys} values={a} update={update('appearance')}/>
      <NumberField label="Display delay" value={a.delay} max={60} unit="sec" onChange={v=>update('appearance')('delay',v)}/>
      <ColorField label="Backdrop color" value={a.backdrop} onChange={v=>update('appearance')('backdrop',v)}/>
      <Field label={`Backdrop opacity · ${a.opacity}%`}><input type="range" min="0" max="100" value={a.opacity} onChange={e=>update('appearance')('opacity',Number(e.target.value))}/></Field>
    </Section>
    <Section title="Question title" icon={Type} onOpen={()=>showGroup('title')}><TextStyle s={styles.title} update={update('title')}/></Section>
    <Section title="Subtitle" icon={Type} onOpen={()=>showGroup('subtitle')}><TextStyle s={styles.subtitle} update={update('subtitle')}/></Section>
    <Section title="Option list style" icon={ListChecks} onOpen={()=>showGroup('options')}>
      <SelectField label="Option layout" value={o.layout} options={[{value:'radio',label:'Radio style'},{value:'checkbox',label:'Checkbox style'},{value:'filled',label:'Filled option'},{value:'alternative',label:'Alternative · two columns'}]} onChange={v=>update('options')('layout',v)}/>
      <NumberField label="Option height" value={o.height} min={18} onChange={v=>update('options')('height',v)}/>
      <div className="grid-two"><NumberField label="Bullet spacing" value={o.bulletSpacing} onChange={v=>update('options')('bulletSpacing',v)}/><NumberField label="Option spacing" value={o.spacing} onChange={v=>update('options')('spacing',v)}/></div>
      <FourFields label="Corner radius" keys={radiusKeys} values={o} update={update('options')}/>
    </Section>
    <Section title="Selected option" icon={CheckCircle} onOpen={()=>showGroup('selected')}><p className="control-hint">Select an answer in the preview to see this style.</p><Surface s={styles.selected} update={update('selected')}/></Section>
    <Section title="Unselected option" icon={ListChecks} onOpen={()=>showGroup('unselected')}><Surface s={styles.unselected} update={update('unselected')}/></Section>
    <Section title="Additional comment" icon={TextCursorInput} onOpen={()=>showGroup('comment')}><p className="control-hint">Enable additional comments for the question in Content to preview these settings.</p><Surface s={styles.comment} update={update('comment')}/></Section>
    <Section title="CTA button" icon={MousePointerClick} onOpen={()=>showGroup('cta')}><ButtonStyle s={styles.cta} update={update('cta')}/></Section>
    <Section title="Cross button" icon={X}>
      <Toggle label="Enable cross button" checked={c.enabled} onChange={v=>update('cross')('enabled',v)}/>
      <SelectField label="Cross button style" value={c.style} options={[{value:'plain',label:'Plain'},{value:'filled',label:'Filled circle'},{value:'outline',label:'Outlined circle'},{value:'square',label:'Rounded square'}]} onChange={v=>update('cross')('style',v)}/>
      <MediaField label="Upload custom cross icon" media={c.icon} allowLottie={false} onChange={v=>update('cross')('icon',v)}/>
      <div className="grid-two"><ColorField label="Cross color" value={c.color} onChange={v=>update('cross')('color',v)}/><ColorField label="Fill color" value={c.fill} onChange={v=>update('cross')('fill',v)}/></div>
      <ColorField label="Stroke color" value={c.stroke} onChange={v=>update('cross')('stroke',v)}/>
      <NumberField label="Size" value={c.size} min={10} max={90} onChange={v=>update('cross')('size',v)}/>
      <FourFields label="Margins" keys={marginKeys} values={c} update={update('cross')}/>
    </Section>
    <Section title="Thank you title" icon={Type} onOpen={()=>showGroup('thanksTitle')}><TextStyle s={styles.thanksTitle} update={update('thanksTitle')}/></Section>
    <Section title="Thank you subtitle" icon={Type} onOpen={()=>showGroup('thanksSubtitle')}><TextStyle s={styles.thanksSubtitle} update={update('thanksSubtitle')}/></Section>
    <Section title="Thank you image" icon={Image} onOpen={()=>showGroup('image')}>
      <div className="grid-two"><NumberField label="Width" value={image.width} onChange={v=>update('image')('width',v)}/><NumberField label="Height" value={image.height} onChange={v=>update('image')('height',v)}/></div>
      <FourFields label="Margins" keys={marginKeys} values={image} update={update('image')}/>
    </Section>
    <Section title="Thank you button" icon={MousePointerClick} onOpen={()=>showGroup('thanksButton')}><ButtonStyle s={styles.thanksButton} update={update('thanksButton')}/></Section>
  </div>;
}
