import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { X, Check, RefreshCw, ChevronLeft, ChevronRight, Wifi, BatteryFull, Signal, Smartphone, CircleCheck, Eye, Maximize2, Minimize2 } from 'lucide-react';
const Lottie = lazy(() => import('lottie-react'));
import { fontCSS, marginCSS, radiusCSS, surfaceCSS, buttonCSS, safeUrl } from '../config';

const alignFlex = align => align==='left' ? 'flex-start' : align==='right' ? 'flex-end' : 'center';
function PreviewButton({ style, children, onClick, disabled }) {
  return <div style={{display:'flex',justifyContent:alignFlex(style.align)}}><button type="button" className="survey-cta" style={buttonCSS(style)} disabled={disabled} onClick={onClick}>{children}</button></div>;
}
function Cross({style,onClick}) {
  if(!style.enabled) return null;
  return <div className="cross-wrap"><button type="button" title="Close survey" aria-label="Close survey" className="survey-cross" onClick={onClick} style={{...marginCSS(style),height:style.size,width:style.size,color:style.color,background:style.style==='filled'||style.style==='square'?style.fill:'transparent',border:style.style==='outline'||style.style==='square'?`1px solid ${style.stroke}`:'none',borderRadius:style.style==='square'?6:'50%'}}>{style.icon ? <img src={style.icon.data} alt=""/> : <X size={Math.max(10,style.size*.68)}/>}</button></div>;
}
function Title({style,children,subtitle=false}) {
  const Tag=subtitle?'p':'h2';
  return <Tag className="survey-text" style={{...fontCSS(style),...marginCSS(style)}}>{children}</Tag>;
}
function Media({media,style}) {
  if(!media) return <div className="media-align"><CircleCheck className="default-success" style={{width:style.width,height:style.height,...marginCSS(style)}} strokeWidth={1.3}/></div>;
  return <div className="media-align"><div className="thanks-media" style={{width:style.width,height:style.height,maxWidth:'100%',...marginCSS(style)}}>{media.type==='lottie'?<Suspense fallback={<span>Loading animation…</span>}><Lottie animationData={media.data} loop style={{width:'100%',height:'100%'}}/></Suspense>:<img src={media.data} alt="Thank you media"/>}</div></div>;
}
export default function MobilePreview({config,page,setPage,previewRequest}) {
  const {questions,thanks,styles}=config;
  const [answers,setAnswers]=useState({});
  const [comments,setComments]=useState({});
  const [closed,setClosed]=useState(false);
  const [waiting,setWaiting]=useState(false);
  const timer=useRef(null);
  const stageRef=useRef(null);
  const [scale,setScale]=useState(1);
  const [actualSize,setActualSize]=useState(false);
  useLayoutEffect(()=>{
    const stage=stageRef.current;
    if(!stage) return;
    const fit=()=>{
      const box=stage.getBoundingClientRect();
      if(box.width<10||box.height<10) return;
      setScale(actualSize?1:Math.min(1,Math.max(.35,Math.min((box.width-28)/320,(box.height-18)/570))));
    };
    fit();
    const observer=new ResizeObserver(fit);
    observer.observe(stage);
    return ()=>observer.disconnect();
  },[actualSize]);
  useEffect(()=>{clearTimeout(timer.current);setClosed(false);setWaiting(false);},[previewRequest]);
  const q=typeof page==='number'?questions[Math.min(page,questions.length-1)]:null;
  const multi=styles.options.layout==='checkbox';
  const validSelection=q?(answers[q.id]||[]).filter(id=>q.options.some(o=>o.id===id)):[];
  const selected=multi?validSelection:validSelection.slice(0,1);
  const finish=()=>{setPage(thanks.enabled?'thanks':'complete');};
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  function selectPage(next) { clearTimeout(timer.current);setWaiting(false);setClosed(false);setPage(next); }
  useEffect(()=>{setClosed(false);},[page]);
  function restart(testDelay=false) {
    clearTimeout(timer.current);setAnswers({});setComments({});setPage(0);setClosed(false);setWaiting(false);
    if(testDelay && styles.appearance.delay>0) {
      setWaiting(true);
      timer.current=setTimeout(()=>setWaiting(false),styles.appearance.delay*1000);
    }
  }
  function choose(id) { setAnswers(prev=>({...prev,[q.id]:multi?(selected.includes(id)?selected.filter(v=>v!==id):[...selected,id]):[id]})); }
  function submit() {
    const condition=q.conditions.find(c=>selected.includes(c.optionId));
    if(condition?.target==='finish') return finish();
    const target=questions.findIndex(item=>item.id===condition?.target);
    if(target>page) return setPage(target);
    return page+1<questions.length?setPage(page+1):finish();
  }
  function done() {
    const url=thanks.redirect==='url'&&safeUrl(thanks.url);
    if(url) window.open(url,'_blank','noopener,noreferrer');
    setPage('complete');
  }
  const a=styles.appearance,o=styles.options;
  const navNext=()=>selectPage(q?(page+1<questions.length?page+1:thanks.enabled?'thanks':'complete'):'complete');
  const navPrev=()=>selectPage(q?Math.max(0,page-1):questions.length-1);
  return <aside className="preview-pane">
    <div className="preview-header"><div><span className="eyebrow"><Smartphone size={14}/> MOBILE PREVIEW</span><h2>Live preview</h2><p>Changes appear here instantly.</p></div><div className="live-pill"><span/> Live</div></div>
    <div className={`device-stage ${actualSize?'actual-size':''}`} ref={stageRef}>
      <div className="device-scale" style={{width:320*scale,height:570*scale}}>
      <div className="phone" style={{transform:`scale(${scale})`}}>
        <div className="phone-screen">
          <div className="phone-status"><strong>9:41</strong><span><Signal size={12}/><Wifi size={13}/><BatteryFull size={17}/></span></div>
          <div className="notch"/>
          <div className="screen-ambient"><span/><span/><span/><span/></div>
          <div className="screen-backdrop" style={{background:a.backdrop,opacity:a.opacity/100}}/>
          {closed || waiting || page==='complete' ? <div className="preview-placeholder"><Eye size={27}/><strong>{waiting?'Waiting for display delay…':closed?'Survey dismissed':'Survey complete'}</strong><button type="button" onClick={()=>restart()}>Restart survey</button></div>:
          <div className="survey-card" style={{backgroundColor:a.background,...radiusCSS(a)}}>
            <Cross style={styles.cross} onClick={()=>setClosed(true)}/>
            {q ? <>
              <div className="survey-progress"><span style={{width:`${(page+1)/questions.length*100}%`}}/></div>
              <Title style={styles.title}>{q.title}</Title>
              <Title style={styles.subtitle} subtitle>{q.subtitle}</Title>
              <div className={`survey-options layout-${o.layout}`} style={{gap:o.spacing}} role="group" aria-label="Survey options">
                {q.options.map(item=> {
                  const isSelected=selected.includes(item.id);
                  return <button type="button" key={item.id} aria-pressed={isSelected} className="survey-option" onClick={()=>choose(item.id)} style={{...surfaceCSS(isSelected?styles.selected:styles.unselected),...radiusCSS(o),minHeight:o.height,gap:o.bulletSpacing,justifyContent:alignFlex((isSelected?styles.selected:styles.unselected).align)}}>
                    {(o.layout==='radio'||multi)&&<span className={`bullet ${multi?'checkbox-bullet':''} ${isSelected?'chosen':''}`}>{isSelected&&(multi?<Check size={10}/>:<span/>)}</span>}
                    <span className="option-copy">{item.text||'Untitled option'}</span>
                  </button>;
                })}
              </div>
              {q.comments&&<textarea className="survey-comment" placeholder="Additional comments…" aria-label="Additional comments" value={comments[q.id]||''} onChange={e=>setComments(prev=>({...prev,[q.id]:e.target.value}))} style={{...surfaceCSS(styles.comment),borderRadius:8}}/>}
              <PreviewButton style={styles.cta} disabled={!selected.length} onClick={submit}>{q.buttonText||'Next'}</PreviewButton>
            </> : <>
              <Media media={thanks.media} style={styles.image}/>
              <Title style={styles.thanksTitle}>{thanks.title}</Title>
              <Title style={styles.thanksSubtitle} subtitle>{thanks.subtitle}</Title>
              <PreviewButton style={styles.thanksButton} onClick={done}>{thanks.buttonText||'Done'}</PreviewButton>
            </>}
          </div>}
          <div className="home-indicator"/>
        </div>
      </div>
    </div>
    </div>
    <div className="preview-navigation"><button type="button" className="icon-btn" aria-label="Previous preview page" disabled={page===0} onClick={navPrev}><ChevronLeft size={20}/></button><select className="preview-page-select" aria-label="Jump to preview page" value={typeof page==='number'?String(page):page} onChange={e=>selectPage(/^\d+$/.test(e.target.value)?Number(e.target.value):e.target.value)}>
      {questions.map((item,i)=><option key={item.id} value={String(i)}>{`Question ${i+1} of ${questions.length}`}</option>)}
      {thanks.enabled&&<option value="thanks">Thank you page</option>}
      <option value="complete">Survey complete</option>
    </select><button type="button" className="icon-btn" aria-label="Next preview page" disabled={page==='complete'||page==='thanks'} onClick={navNext}><ChevronRight size={20}/></button></div>
    <div className="preview-actions"><button type="button" className="secondary-btn zoom-btn" onClick={()=>setActualSize(v=>!v)}>{actualSize?<Minimize2 size={15}/>:<Maximize2 size={15}/>} {actualSize?'Fit screen':'Actual size'}</button><button type="button" className="secondary-btn" onClick={()=>restart()}><RefreshCw size={15}/> Restart</button>{a.delay>0&&<button type="button" className="secondary-btn" onClick={()=>restart(true)}>Test {a.delay}s delay</button>}</div>
  </aside>;
}
