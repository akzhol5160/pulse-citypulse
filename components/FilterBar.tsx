import { Search, X, SlidersHorizontal } from 'lucide-react';
import { categories,type Category } from '@/data/events';
export type Period='all'|'december'|'january';
interface FilterProps {query:string;onQuery:(s:string)=>void;category:Category;onCategory:(s:Category)=>void;period:Period;onPeriod:(s:Period)=>void;count:number;}
export default function FilterBar({query,onQuery,category,onCategory,period,onPeriod,count}:FilterProps){
return <div className="filters" aria-label="Search and filter events">
  <div className="filters-primary"><div className="search-control flex items-center gap-3"><Search aria-hidden="true" size={20}/><label className="sr-only" htmlFor="event-search">Search events by title or venue</label><input id="event-search" value={query} onChange={e=>onQuery(e.target.value)} placeholder="Search by event, venue, vibe..." type="search"/>{query&&<button type="button" className="clear-search" aria-label="Clear search" onClick={()=>onQuery('')}><X size={17} aria-hidden="true"/></button>}</div>
  <div className="period-control flex items-center gap-3"><SlidersHorizontal size={17} aria-hidden="true"/><label htmlFor="event-period">Dates</label><select id="event-period" value={period} onChange={e=>onPeriod(e.target.value as Period)}><option value="all">All dates</option><option value="december">December 2026</option><option value="january">January 2027</option></select></div></div>
  <div className="filter-bottom"><div className="filter-pills" role="group" aria-label="Event categories">{categories.map(c=><button key={c} type="button" className={`filter-pill transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-aqua ${category===c?'active':''}`} aria-pressed={category===c} onClick={()=>onCategory(c)}>{c}</button>)}</div><span className="result-count" aria-live="polite">{String(count).padStart(2,'0')} EVENTS</span></div>
</div>;
}
