'use client';
import {useEffect,useRef} from 'react';
import {X,Clock3,MapPin,CalendarDays,Bookmark,BookmarkCheck} from 'lucide-react';
import {formatEventDate,type CityEvent} from '@/data/events';
import EventPoster from './EventPoster';
interface Props {event:CityEvent|null;onClose:()=>void;saved:boolean;onSave:(id:string)=>void;}
export default function EventDetailsDialog({event,onClose,saved,onSave}:Props){
  const ref=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const dialog=ref.current;
    if(!dialog)return;
    if(event&&!dialog.open)dialog.showModal();
    else if(!event&&dialog.open)dialog.close();
  },[event]);
  useEffect(()=>{
    const dialog=ref.current;
    if(!dialog||typeof HTMLDialogElement==='undefined'||'closedBy' in HTMLDialogElement.prototype)return;
    const isOutside=(e:PointerEvent)=>{
      const r=dialog.getBoundingClientRect();
      return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom;
    };
    let pressedOutside=false;
    const onDown=(e:PointerEvent)=>{pressedOutside=isOutside(e);};
    const onUp=(e:PointerEvent)=>{if(pressedOutside&&isOutside(e))dialog.close();};
    dialog.addEventListener('pointerdown',onDown);
    dialog.addEventListener('pointerup',onUp);
    return ()=>{
      dialog.removeEventListener('pointerdown',onDown);
      dialog.removeEventListener('pointerup',onUp);
    };
  },[]);
  return <dialog ref={ref} {...({closedby:'any'} as Record<string,string>)} className="event-dialog" aria-labelledby={event?'event-dialog-title':undefined} aria-label={event?undefined:'Event details'} onClose={onClose}>
    {event&&<div className="dialog-grid"><div className="dialog-poster"><EventPoster event={event} large/></div><div className="dialog-body"><button className="dialog-close" type="button" onClick={()=>ref.current?.close()} aria-label="Close event details"><X size={20} aria-hidden="true"/></button><p className="dialog-kicker">{event.category.toUpperCase()} / CITYPULSE SELECT</p><h2 id="event-dialog-title">{event.title}</h2><p className="dialog-description">{event.longDescription}</p><div className="dialog-facts"><div><CalendarDays size={18} aria-hidden="true"/><span>{formatEventDate(event.date)}, {event.date.slice(0,4)}</span></div><div><Clock3 size={18} aria-hidden="true"/><span>{event.time} (demo schedule)</span></div><div><MapPin size={18} aria-hidden="true"/><span>{event.venue} · {event.neighborhood}</span></div></div><span className="demo-note">Fictional student-project event · No booking required</span><button className="dialog-primary inline-flex items-center justify-center gap-3 transition-colors duration-200 focus-visible:ring-4 focus-visible:ring-tangerine" type="button" aria-pressed={saved} onClick={()=>onSave(event.id)}>{saved?<BookmarkCheck size={19} aria-hidden="true"/>:<Bookmark size={19} aria-hidden="true"/>} {saved?'Saved to my list':'Save this event'}</button></div></div>}
  </dialog>;
}
