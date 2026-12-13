'use client';
import {useCallback,useEffect,useMemo,useRef,useState} from 'react';
import {ArrowDown,ArrowRight,ArrowUpRight,Bookmark,Heart,Menu,X} from 'lucide-react';
import EventCard from './EventCard';
import EventDetailsDialog from './EventDetailsDialog';
import FilterBar,{type Period} from './FilterBar';
import SubscriptionForm from './SubscriptionForm';
import {events,type Category,type CityEvent} from '@/data/events';
const STORAGE_KEY='citypulse-favorites-v1';
const VALID_IDS = new Set(events.map(e=>e.id));
export default function CityPulseApp(){
 const [search,setSearch]=useState('');
 const [category,setCategory]=useState<Category>('All');
 const [period,setPeriod]=useState<Period>('all');
 const [savedIds,setSavedIds]=useState<string[]>([]);
 const [loaded,setLoaded]=useState(false);
 const [savedOnly,setSavedOnly]=useState(false);
 const [selected,setSelected]=useState<CityEvent|null>(null);
 const [mobileMenu,setMobileMenu]=useState(false);
 const triggeringElement=useRef<HTMLElement|null>(null);
 useEffect(()=>{
  try { const raw=localStorage.getItem(STORAGE_KEY);if(raw){const parsed:unknown=JSON.parse(raw);if(Array.isArray(parsed)){setSavedIds(Array.from(new Set(parsed.filter((v):v is string=>typeof v==='string'&&VALID_IDS.has(v)))));}} }catch{ /* gracefully ignore unsupported/corrupt storage */ }
  setLoaded(true);
 },[]);
 useEffect(()=>{if(!loaded)return;try{localStorage.setItem(STORAGE_KEY,JSON.stringify(savedIds));}catch{ /* blocked storage */ }},[savedIds,loaded]);
 const toggleSave=useCallback((id:string)=>{if(!VALID_IDS.has(id))return;setSavedIds(old=>old.includes(id)?old.filter(v=>v!==id):[...old,id]);},[]);
 const filtered=useMemo(()=>events.filter(event=>{
  const term=search.trim().toLocaleLowerCase();
  const matchSearch=!term||[event.title,event.eyebrow,event.category,event.venue,event.neighborhood,event.description].some(x=>x.toLocaleLowerCase().includes(term));
  const matchCategory=category==='All'||event.category===category;
  const matchPeriod=period==='all'||(period==='december'?event.date.startsWith('2026-12'):event.date.startsWith('2027-01'));
  const matchSaved=!savedOnly||savedIds.includes(event.id);
  return matchSearch&&matchCategory&&matchPeriod&&matchSaved;
 }).sort((a,b)=>a.date.localeCompare(b.date)),[search,category,period,savedOnly,savedIds]);
 const resetFilters=()=>{setSearch('');setCategory('All');setPeriod('all');setSavedOnly(false);};
 const openDetails=(event:CityEvent)=>{triggeringElement.current=document.activeElement instanceof HTMLElement?document.activeElement:null;setSelected(event);};
 const closeDetails=()=>{setSelected(null);const origin=triggeringElement.current;if(origin){window.requestAnimationFrame(()=>{if(document.activeElement!==origin)origin.focus();});}};
 useEffect(()=>{if(!mobileMenu)return;const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')setMobileMenu(false);};window.addEventListener('keydown',onKey);return ()=>window.removeEventListener('keydown',onKey);},[mobileMenu]);
 return <>
  <a className="skip-link" href="#main-content">Skip to main content</a>
  <div className="ticker"><div className="ticker-inner"><span><span className="ticker-star">✦</span> THE CITY IS YOUR STAGE</span><span className="ticker-center">YOUR NEXT GREAT MEMORY STARTS HERE</span><span>WINTER EDITION <strong>2026/27</strong> <span className="ticker-star">✦</span></span></div></div>
  <header className="site-header"><div className="header-inner flex items-center justify-between"><a href="#home" className="logo" aria-label="PULSE — home" onClick={()=>{setSavedOnly(false);setMobileMenu(false);}}><span className="logo-mark" aria-hidden="true"><span className="mark-pulse">⌁</span></span><span>PULSE<span className="logo-dot">.</span></span></a>
  <nav className={`main-nav ${mobileMenu?'nav-open':''}`} aria-label="Primary"><a href="#events" onClick={()=>setMobileMenu(false)}>Explore events</a><a href="#venues" onClick={()=>setMobileMenu(false)}>The spots</a><a href="#newsletter" onClick={()=>setMobileMenu(false)}>Stay in the loop</a></nav>
  <div className="header-actions"><button className={`saved-toggle ${savedOnly?'selected':''}`} type="button" aria-pressed={savedOnly} onClick={()=>{setSavedOnly(x=>!x);setMobileMenu(false);document.getElementById('events')?.scrollIntoView({behavior:'smooth'});}}><Bookmark size={18} aria-hidden="true"/><span>My list</span><span className="saved-count" aria-live="polite">{savedIds.length}</span></button><button type="button" className="menu-button" onClick={()=>setMobileMenu(x=>!x)} aria-expanded={mobileMenu} aria-label={mobileMenu?'Close menu':'Open menu'}>{mobileMenu?<X size={23} aria-hidden="true"/>:<Menu size={23} aria-hidden="true"/>}</button></div></div></header>
  <main id="main-content" tabIndex={-1}>
  <section className="hero-section" id="home" aria-labelledby="hero-title"><div className="hero-inner grid gap-6"><div className="hero-copy flex flex-col items-start"><div className="hero-badge"><span className="live-dot"/> THE CULTURE GUIDE / WINTER '26</div><h1 id="hero-title">THE CITY<br/>NEVER <span className="hero-outline">SITS</span><br/><em>STILL.</em></h1><p>Good things happen when you show up. Find your people, follow your curiosity, and make the most of what&apos;s happening around you.</p><div className="hero-actions"><a className="hero-cta inline-flex items-center justify-center gap-3 transition-all duration-200 hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-aqua" href="#events">Find your next thing <ArrowUpRight size={19} aria-hidden="true"/></a><span className="hero-caption"><span className="hero-arrow" aria-hidden="true">↘</span> 12 ideas. Infinite good stories.</span></div></div>
  <div className="hero-art" aria-label="Abstract colorful editorial event artwork" role="img"><div className="hero-art-grid" aria-hidden="true"/><div className="hero-ring ring-one" aria-hidden="true"/><div className="hero-ring ring-two" aria-hidden="true"/><span className="hero-art-label top">DIAL UP<br/>YOUR DAYS</span><span className="hero-center-word">GO<br/><em>OUT</em><b>↗</b></span><span className="hero-side-label">GOOD NIGHTS / BETTER STORIES</span><span className="hero-art-label bottom">LIVE MORE. SCROLL LESS.</span><div className="hero-sticker">2026<br/>↗<br/>27</div></div></div>
  <div className="hero-bottom"><div><span className="sparkle" aria-hidden="true">✳</span> CURATED FOR THE CURIOUS</div><div className="hero-bottom-right"><span>FIND IT. SAVE IT. SHOW UP.</span><a href="#events" aria-label="Go to events"><ArrowDown size={19} aria-hidden="true"/></a></div></div></section>
  <section className="events-section" id="events" aria-labelledby="events-title"><div className="section-heading flex justify-between"><div><p className="eyebrow"><span className="small-orange-square"/> DISCOVER WHAT'S ON</p><h2 id="events-title">Your city.<br/><em>Your kind of thing.</em></h2></div><p className="section-aside">From late-night sounds to thoughtful afternoons. Pick a mood; we&apos;ll bring the options.</p></div>
  <FilterBar query={search} onQuery={setSearch} category={category} onCategory={setCategory} period={period} onPeriod={setPeriod} count={filtered.length}/>
  {savedOnly&&<div className="saved-banner"><Heart size={17} aria-hidden="true"/><span>Showing your saved events</span><button type="button" onClick={()=>setSavedOnly(false)}>View all events <ArrowRight size={16} aria-hidden="true"/></button></div>}
  {filtered.length>0?<div className="events-grid grid grid-cols-2 gap-4 lg:grid-cols-3">{filtered.map(event=><EventCard key={event.id} event={event} saved={savedIds.includes(event.id)} onSave={toggleSave} onOpen={openDetails}/>)}</div>:<div className="empty-state"><span className="empty-icon" aria-hidden="true">✳</span><h3>{savedOnly&&savedIds.length===0?'Your list is waiting.':'No events in this mix.'}</h3><p>{savedOnly&&savedIds.length===0?'Tap the bookmark on an event to keep it close.':'Try another search, category, or date to find your next good thing.'}</p><button type="button" onClick={resetFilters}>Show all events <ArrowUpRight size={18} aria-hidden="true"/></button></div>}
  <div className="events-bottom-note"><span>✳</span> THIS IS A STUDENT PROJECT — ALL EVENTS AND VENUES ARE FICTIONAL DEMONSTRATIONS. <span>✳</span></div></section>
  <section className="venues-section" id="venues" aria-labelledby="venues-title"><div className="venues-top"><div><p className="eyebrow light">THE PLACES MAKE THE PEOPLE</p><h2 id="venues-title">Meet your<br/><em>next favorite spot.</em></h2></div><p>Every great memory needs a backdrop. Here are three imagined spaces that make creative life feel closer.</p></div><div className="venue-grid grid gap-5 md:grid-cols-3"><article className="venue-card"><span className="venue-index">01 / THE STAGE</span><div className="venue-art venue-art-one" aria-hidden="true"><span>〰</span></div><h3>North Hall</h3><p>For music that moves you.</p></article><article className="venue-card"><span className="venue-index">02 / THE GALLERY</span><div className="venue-art venue-art-two" aria-hidden="true"><span>✳</span></div><h3>Frame Gallery</h3><p>For seeing things differently.</p></article><article className="venue-card"><span className="venue-index">03 / THE MEETING POINT</span><div className="venue-art venue-art-three" aria-hidden="true"><span>◈</span></div><h3>Union Commons</h3><p>For the good kind of collision.</p></article></div></section>
  <SubscriptionForm/>
  </main>
  <footer className="site-footer"><div className="footer-upper"><span className="footer-logo">PULSE<span>.</span></span><p>Go find something<br/>worth talking about.</p><a href="#home" className="back-top">Back to top <ArrowUpRight size={17} aria-hidden="true"/></a></div><div className="footer-lower"><span>© 2026 PULSE · CITYPULSE</span><span>STUDENT PROJECT · АЯЛА БАҚЫТБЕК · ИСУ-25-1-1</span><a href="https://github.com/akzhol5160/pulse-citypulse" target="_blank" rel="noopener noreferrer">SOURCE ON GITHUB ↗</a></div></footer>
  <EventDetailsDialog event={selected} onClose={closeDetails} saved={selected?savedIds.includes(selected.id):false} onSave={toggleSave}/>
 </>;
}
