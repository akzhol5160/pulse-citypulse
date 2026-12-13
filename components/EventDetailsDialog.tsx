'use client';
import {useEffect,useRef} from 'react';
import {X,Clock3,MapPin,CalendarDays,Bookmark,BookmarkCheck} from 'lucide-react';
import {formatEventDate,type CityEvent} from '@/data/events';
import EventPoster from './EventPoster';
interface Props {event:CityEvent|null;onClose:()=>void;saved:boolean;onSave:(id:string)=>void;}
export default function EventDetailsDialog({event,onClose,saved,onSave}:Props){
  const ref=useRef<HTMLDialogElement>(null);
  useEffect(()=>{const dialog=ref.current;if(!dialog)return;if(event&&!dialog.open)dialog.showModal();else if(!event&&dialog.open)dialog.close();},[event]);
  return <dialog ref={ref} className="event-dialog" aria-label={event?`Details for ${event.title}`:'Event details'} onClose={onClose} onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===ref.current)onClose();}}>
    {event&&<div className="dialog-grid"><div className="dialog-poster"><EventPoster event={event} large/></div><div className="dialog-body"><button className="dialog-close" type="button" onClick={onClose} aria-label="Close event details"><X size={20}/></button><p className="dialog-kicker">{event.category.toUpperCase()} / CITYPULSE SELECT</p><h2>{event.title}</h2><p className="dialog-description">{event.longDescription}</p><div className="dialog-facts"><div><CalendarDays size={18}/><span>{formatEventDate(event.date)}, {new Date(`${event.date}T12:00:00`).getFullYear()}</span></div><div><Clock3 size={18}/><span>{event.time} (demo schedule)</span></div><div><MapPin size={18}/><span>{event.venue} · {event.neighborhood}</span></div></div><span className="demo-note">Fictional student-project event · No booking required</span><button className="dialog-primary inline-flex items-center justify-center gap-3 transition-colors duration-200 focus-visible:ring-4 focus-visible:ring-tangerine" type="button" onClick={()=>onSave(event.id)}>{saved?<BookmarkCheck size={19}/>:<Bookmark size={19}/>} {saved?'Saved to my list':'Save this event'}</button></div></div>}
  </dialog>;
}
