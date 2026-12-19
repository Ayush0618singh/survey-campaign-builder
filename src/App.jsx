import { useState } from 'react';
import { LayoutPanelTop, SlidersHorizontal, ClipboardList, RotateCcw, Eye, PencilLine } from 'lucide-react';
import ContentEditor from './components/ContentEditor';
import StyleEditor from './components/StyleEditor';
import MobilePreview from './components/MobilePreview';
import { initialState } from './config';

export default function App() {
  const [config,setConfig]=useState(initialState);
  const [tab,setTab]=useState('content');
  const [page,setPage]=useState(0);
  const [revision,setRevision]=useState(0);
  const [previewRequest,setPreviewRequest]=useState(0);
  const [mobileView,setMobileView]=useState('editor');
  const [name,setName]=useState('Customer Feedback Survey');
  function showPage(next) { setPage(next); setPreviewRequest(v=>v+1); }
  function reset() {
    if(window.confirm('Reset all content and styling to defaults?')) {
      setConfig(initialState());setPage(0);setRevision(v=>v+1);setName('Customer Feedback Survey');
    }
  }
  return <div className="app">
    <header className="app-header">
      <div className="brand"><span className="brand-icon"><LayoutPanelTop size={20}/></span><strong>survey<span>studio</span></strong></div>
      <div className="header-divider"/><div className="campaign-name"><span>Campaign builder</span></div>
      <div className="header-actions">
        <button className="secondary-btn mobile-view-btn" type="button" onClick={()=>setMobileView(v=>v==='editor'?'preview':'editor')}>{mobileView==='editor'?<><Eye size={15}/> Preview</>:<><PencilLine size={15}/> Edit</>}</button>
        <button className="secondary-btn reset-btn" type="button" onClick={reset}><RotateCcw size={15}/> Reset<span className="desktop-reset-text"> campaign</span></button>
      </div>
    </header>
    <main className={`workspace mobile-view-${mobileView}`}>
      <section className="editor-pane">
        <div className="editor-intro"><div className="breadcrumb">Campaigns / Survey builder</div><input className="campaign-title" aria-label="Campaign name" value={name} onChange={e=>setName(e.target.value)}/><p>Build your survey and customize how it appears.</p></div>
        <nav className="tabs" aria-label="Campaign configuration">
          <button type="button" className={tab==='content'?'active':''} aria-pressed={tab==='content'} onClick={()=>setTab('content')}><ClipboardList size={17}/> Content</button>
          <button type="button" className={tab==='styling'?'active':''} aria-pressed={tab==='styling'} onClick={()=>setTab('styling')}><SlidersHorizontal size={17}/> Styling</button>
        </nav>
        <div className="editor-scroll" key={tab}>
          <div className="editor-label"><h2>{tab==='content'?'Survey content':'Survey appearance'}</h2><span>{tab==='content'?`${config.questions.length} questions`:'All changes are live'}</span></div>
          {tab==='content'?<ContentEditor key={revision} config={config} setConfig={setConfig} page={page} setPage={setPage} showPage={showPage}/>:<StyleEditor config={config} setConfig={setConfig} page={page} showPage={showPage}/>}
        </div>
      </section>
      <MobilePreview key={revision} config={config} page={page} setPage={setPage} previewRequest={previewRequest}/>
    </main>
  </div>;
}
