import type { CityEvent } from '@/data/events';
export default function EventPoster({ event, large=false }: {event:CityEvent;large?:boolean}) {
  return <div className={`event-poster tone-${event.tone} ${large?'poster-large':''}`} role="img" aria-label={`Graphic poster for ${event.title}`}>
    <span className="poster-orbit orbit-one" aria-hidden="true"/>
    <span className="poster-orbit orbit-two" aria-hidden="true"/>
    <span className="poster-micro" aria-hidden="true">CITYPULSE / 26</span>
    <span className="poster-emblem" aria-hidden="true">{event.category==='Music'?'〰':event.category==='Sports'?'↗':event.category==='Art'?'✳':event.category==='Talks'?'◉':'✦'}</span>
    <span className="poster-bottom"><span className="poster-eyebrow">{event.eyebrow}</span><strong>{event.title}</strong></span>
    <span className="poster-corner" aria-hidden="true">P/26</span>
  </div>;
}
