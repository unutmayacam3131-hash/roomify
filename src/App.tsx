import { useEffect, useMemo, useRef, useState } from 'react'
import { Box, Camera, Plus, Search, Share2, Trash2, Upload, X, ChevronRight, Sparkles, House, Layers3, CircleHelp, Menu } from 'lucide-react'

type RoomModel = { id:string; name:string; category:string; createdAt:number; imageUrl:string; modelUrl?:string; usdzUrl?:string; source:'upload'|'demo'; }
const KEY='roomify-models-v1'
const DEMOS: RoomModel[] = [
  {id:'demo-chair',name:'Nordik sandalye',category:'Sandalye',createdAt:0,imageUrl:'',modelUrl:'https://modelviewer.dev/shared-assets/models/Chair.glb',source:'demo'},
  {id:'demo-helmet',name:'Minimal obje',category:'Dekorasyon',createdAt:0,imageUrl:'',modelUrl:'https://modelviewer.dev/shared-assets/models/Astronaut.glb',source:'demo'}
]
const categories=['Koltuk','Sandalye','Masa','Dolap','Yatak','Sehpa','Dekorasyon','Diğer']
function readModels():RoomModel[]{ try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return[]} }

export default function App(){
  const [models,setModels]=useState<RoomModel[]>(readModels)
  const [tab,setTab]=useState<'home'|'library'>('home')
  const [modal,setModal]=useState(false)
  const [selected,setSelected]=useState<RoomModel|null>(null)
  const [name,setName]=useState('')
  const [category,setCategory]=useState('Sandalye')
  const [file,setFile]=useState<File|null>(null)
  const [preview,setPreview]=useState('')
  const [search,setSearch]=useState('')
  const [notice,setNotice]=useState('')
  const inputRef=useRef<HTMLInputElement>(null)
  useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(models))},[models])
  useEffect(()=>{if(!file){setPreview('');return} const url=URL.createObjectURL(file);setPreview(url);return()=>URL.revokeObjectURL(url)},[file])
  const all=useMemo(()=>[...models,...DEMOS], [models])
  const visible=all.filter(m=>m.name.toLocaleLowerCase('tr').includes(search.toLocaleLowerCase('tr')))
  const openCreate=()=>{setName('');setCategory('Sandalye');setFile(null);setModal(true)}
  const save=()=>{
    if(!file){setNotice('Devam etmek için bir fotoğraf seç.');return}
    if(file.size>12*1024*1024){setNotice('Fotoğraf en fazla 12 MB olabilir.');return}
    if(!file.type.startsWith('image/')){setNotice('Lütfen bir görsel dosyası seç.');return}
    const item:RoomModel={id:crypto.randomUUID(),name:name.trim()||file.name.replace(/\.[^.]+$/,''),category,createdAt:Date.now(),imageUrl:URL.createObjectURL(file),source:'upload'}
    setModels(v=>[item,...v]);setModal(false);setNotice('Fotoğrafın kaydedildi. Bu henüz 3D model üretimi değil.')
  }
  const remove=(id:string)=>{setModels(v=>v.filter(m=>m.id!==id));setSelected(null)}
  const share=async(m:RoomModel)=>{const url=location.origin+location.pathname+'?model='+encodeURIComponent(m.id);try{if(navigator.share)await navigator.share({title:m.name,url});else{await navigator.clipboard.writeText(url);setNotice('Bağlantı kopyalandı.')} }catch{}}
  const activateAR=(m:RoomModel)=>{
    if(!m.usdzUrl){setNotice('Bu model için USDZ dosyası eklenmemiş. iPhone AR Quick Look için USDZ gerekir.');return}
    const a=document.createElement('a');a.rel='ar';a.href=m.usdzUrl;a.appendChild(document.createElement('img'));document.body.appendChild(a);a.click();a.remove()
  }
  return <div className="app-shell">
    <header className="topbar"><button className="brand" onClick={()=>{setTab('home');setSelected(null)}}><span className="brand-mark"><Box size={20}/></span><span>roomify</span></button><div className="top-actions"><span className="free-pill">FREE DEMO</span><button className="avatar" aria-label="Profil">U</button></div></header>
    <main>
      {selected ? <section className="detail-view">
        <button className="back" onClick={()=>setSelected(null)}>← Kütüphaneye dön</button>
        <div className="detail-heading"><div><p className="eyebrow">{selected.category}</p><h1>{selected.name}</h1></div><button className="icon-button" onClick={()=>share(selected)} aria-label="Paylaş"><Share2 size={18}/></button></div>
        {selected.modelUrl ? <div className="viewer-wrap"><model-viewer src={selected.modelUrl} camera-controls auto-rotate shadow-intensity="1" exposure="1" ar ar-modes="quick-look scene-viewer webxr" alt={selected.name}></model-viewer></div> : <div className="photo-preview">{selected.imageUrl?<img src={selected.imageUrl} alt={selected.name}/>:<div className="empty-object"><Box size={54}/><span>3D önizleme</span></div>}</div>}
        <div className="info-card"><div><strong>{selected.source==='demo'?'Örnek 3D model':'Fotoğraf kaydı'}</strong><p>{selected.source==='demo'?'Bu örnek model gerçek bir 3D dosyasıdır.':'Yüklediğin fotoğraf cihazında saklanır. Henüz 3D geometriye dönüştürülmedi.'}</p></div></div>
        <div className="detail-actions"><button className="primary" onClick={()=>activateAR(selected)}>Odamda Gör <ChevronRight size={17}/></button><button className="secondary" onClick={()=>share(selected)}><Share2 size={17}/> Paylaş</button></div>
        {selected.source==='upload'&&<button className="delete-link" onClick={()=>remove(selected.id)}><Trash2 size={15}/> Model kaydını sil</button>}
      </section> : tab==='home' ? <><section className="hero">
        <div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> MEKÂNINI YENİDEN KEŞFET</div><h1>Eşyalarını evinde görmeden <em>satın alma.</em></h1><p>Bir fotoğraf yükle, 3D deneyimine hazırlan ve eşyalarının yaşam alanındaki yerini keşfet.</p><button className="primary hero-button" onClick={openCreate}>Eşyamı ekle <Plus size={18}/></button><div className="trust"><span className="dot"/> Ücretsiz demo · iPhone uyumlu</div></div>
        <div className="hero-art"><div className="art-glow"/><div className="art-card"><div className="art-top"><span>ROOM PREVIEW</span><span>01 / 03</span></div><div className="room-scene"><div className="wall"/><div className="floor"/><div className="window"><i/><i/></div><div className="plant"><b/><b/><b/><b/></div><div className="chair"><div className="chair-back"/><div className="chair-seat"/><div className="leg l1"/><div className="leg l2"/><div className="leg l3"/><div className="leg l4"/></div><div className="shadow"/></div><div className="art-caption"><span className="tiny-swatch"/> Minimal living · 3D concept</div></div><div className="floating-tag"><Sparkles size={14}/> 3D SPACE</div></div>
      </section>
      <section className="steps"><div className="section-title"><div><p className="eyebrow">NASIL ÇALIŞIR?</p><h2>Üç adımda keşfet.</h2></div><span className="muted">Basit. Hızlı. Senin alanın.</span></div><div className="step-grid"><article><span className="step-num">01</span><Camera/><h3>Fotoğrafını yükle</h3><p>Eşyanın fotoğrafını kamerandan veya galerinden seç.</p></article><article><span className="step-num">02</span><Box/><h3>3D deneyimini aç</h3><p>Hazır 3D dosyalarını görüntüle veya kendi modelini ekle.</p></article><article><span className="step-num">03</span><House/><h3>Alanında keşfet</h3><p>USDZ destekli modelleri iPhone ile AR ortamında incele.</p></article></div></section>
      <section className="library-section"><div className="section-title"><div><p className="eyebrow">İLHAM AL</p><h2>Örnek 3D modeller</h2></div><button className="text-button" onClick={()=>setTab('library')}>Tümünü gör <ChevronRight size={16}/></button></div><div className="model-grid">{DEMOS.map(m=><ModelCard key={m.id} model={m} onClick={()=>setSelected(m)}/>)}</div></section>
      </> : <section className="library-page"><div className="section-title"><div><p className="eyebrow">KOLEKSİYONUN</p><h1>Modellerim</h1><p className="muted">Fotoğrafların ve 3D modellerin tek yerde.</p></div><button className="primary compact" onClick={openCreate}><Plus size={17}/> Ekle</button></div><div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Modellerinde ara..."/></div><div className="model-grid">{visible.map(m=><ModelCard key={m.id} model={m} onClick={()=>setSelected(m)}/>)}</div>{visible.length===0&&<div className="empty-state"><Layers3 size={32}/><h3>Henüz kayıt yok</h3><p>İlk eşyanın fotoğrafını ekleyerek başla.</p><button className="primary" onClick={openCreate}>Fotoğraf ekle</button></div>}</section>}
    </main>
    {!selected&&<nav className="bottom-nav"><button className={tab==='home'?'active':''} onClick={()=>setTab('home')}><House size={19}/><span>Ana sayfa</span></button><button className={tab==='library'?'active':''} onClick={()=>setTab('library')}><Layers3 size={19}/><span>Modellerim</span></button><button onClick={()=>setNotice('Yardım: Fotoğraf yükleyebilir, örnek GLB modellerini inceleyebilirsin. AI üretimi henüz yapılandırılmadı.')}><CircleHelp size={19}/><span>Yardım</span></button></nav>}
    {modal&&<div className="modal-backdrop" onClick={()=>setModal(false)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">YENİ KOLEKSİYON</p><h2>Eşyanı ekle</h2></div><button className="icon-button" onClick={()=>setModal(false)}><X/></button></div><label className="field-label">Fotoğraf</label><button className="upload-zone" onClick={()=>inputRef.current?.click()}>{preview?<img src={preview} alt="Seçilen fotoğraf"/>:<><span className="upload-icon"><Upload/></span><strong>Fotoğraf seç veya çek</strong><small>JPG, PNG, HEIC · En fazla 12 MB</small></>}<input ref={inputRef} type="file" accept="image/*" capture="environment" onChange={e=>setFile(e.target.files?.[0]||null)} hidden/></button><label className="field-label" htmlFor="model-name">Eşya adı</label><input id="model-name" className="text-input" value={name} onChange={e=>setName(e.target.value)} placeholder="Örn. Salon koltuğu"/><label className="field-label" htmlFor="category">Kategori</label><select id="category" className="text-input" value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select><div className="notice"><Sparkles size={16}/><span>Bu demo fotoğrafı cihazında saklar. Gerçek fotoğraftan AI ile 3D üretim henüz bağlı değil.</span></div><button className="primary full" onClick={save}>Fotoğrafı kaydet <ChevronRight size={17}/></button></div></div>}
    {notice&&<div className="toast" role="status">{notice}<button onClick={()=>setNotice('')}><X size={15}/></button></div>}
    <footer><span>© 2026 ROOMIFY</span><span>Made for your space.</span></footer>
  </div>
}
function ModelCard({model,onClick}:{model:RoomModel;onClick:()=>void}){
 return <button className="model-card" onClick={onClick}><div className={'model-thumb '+(model.source==='demo'?'demo-thumb':'')}><span className="category-chip">{model.category}</span>{model.imageUrl?<img src={model.imageUrl} alt=""/>:model.source==='demo'?<div className="mini-chair"><div/><i/><i/></div>:<Box size={35}/>}<span className="open-arrow"><ChevronRight size={17}/></span></div><div className="model-meta"><strong>{model.name}</strong><span>{model.source==='demo'?'Örnek 3D model':'Fotoğraf kaydı'}</span></div></button>
}