import { ArrowUpRight, Bookmark, BookmarkCheck } from 'lucide-react';
import { dateParts, type CityEvent } from '@/data/events';
import EventPoster from './EventPoster';
interface EventCardProps {event:CityEvent;saved:boolean;onSave:(id:string)=>void;onOpen:(event:CityEvent)=>void;}
export default function EventCard({event,saved,onSave,onOpen}:EventCardProps){
  const d=dateParts(event.date);
  return <article className="event-card group min-w-0">
    <div className="poster-shell">
      <button className="poster-open" type="button" aria-label={`View details for ${event.title}`} onClick={()=>onOpen(event)}><EventPoster event={event}/></button>
      <div className="date-stamp"><span>{d.month}</span><strong>{d.day}</strong></div>
      <button className={`save-btn transition-colors duration-200 focus-visible:ring-4 focus-visible:ring-aqua ${saved?'is-saved':''}`} type="button" aria-label={`${saved?'Remove':'Save'} ${event.title} ${saved?'from':'to'} favorites`} aria-pressed={saved} onClick={()=>onSave(event.id)}>{saved?<BookmarkCheck size={19} aria-hidden="true"/>:<Bookmark size={19} aria-hidden="true"/>}</button>
    </div>
    <div className="event-meta"><span className="category-dot"/><span>{event.category}</span><span className="meta-separator">/</span><span>{d.weekday} {event.time}</span></div>
    <div className="event-title-row"><h3><button type="button" onClick={()=>onOpen(event)}>{event.title}</button></h3><button className="small-circle" type="button" onClick={()=>onOpen(event)} aria-label={`Read more about ${event.title}`}><ArrowUpRight size={19} aria-hidden="true"/></button></div>
    <p className="event-description">{event.description}</p>
    <p className="event-place">{event.venue} <span>·</span> {event.neighborhood}</p>
  </article>;
}
