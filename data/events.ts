export const categories = ['All', 'Music', 'Art', 'Talks', 'Sports', 'Campus'] as const;
export type Category = (typeof categories)[number];
export type EventCategory = Exclude<Category, 'All'>;
export type EventTone = 'coral' | 'lilac' | 'mint' | 'blue' | 'yellow' | 'pink';

export interface CityEvent {
  id: string;
  title: string;
  eyebrow: string;
  category: EventCategory;
  date: string;
  time: string;
  venue: string;
  neighborhood: string;
  description: string;
  longDescription: string;
  tone: EventTone;
  price: string;
  featured?: boolean;
}

// Fictional teaching dataset. None of these events or venues is asserted to be real.
export const events: CityEvent[] = [
  { id:'afterglow',title:'AFTERGLOW',eyebrow:'ELECTRONIC / LIVE',category:'Music',date:'2026-12-15',time:'19:30',venue:'North Hall',neighborhood:'Studio Quarter',description:'A night of electronic sounds, soft lights and big feelings.',longDescription:'An atmospheric electronic showcase by fictional local artists. Expect inventive live sets, immersive stage light, and a warm community vibe. A conceptual event created for this coursework.',tone:'coral',price:'Free',featured:true },
  { id:'colorform',title:'COLOR / FORM',eyebrow:'ART & DESIGN',category:'Art',date:'2026-12-17',time:'17:00',venue:'Frame Gallery',neighborhood:'Arts District',description:'A playful exhibition about the joy of making things.',longDescription:'Discover illustrative experiments, bold shapes, and the creative processes behind them in this fictional contemporary design exhibition.',tone:'lilac',price:'Free' },
  { id:'futurelab',title:'FUTURE LAB',eyebrow:'IDEAS THAT MATTER',category:'Talks',date:'2026-12-18',time:'18:00',venue:'Orbit Forum',neighborhood:'Campus District',description:'Fresh perspectives on creativity and emerging technology.',longDescription:'A short, friendly sequence of talks about digital creativity, humane design, and emerging technologies. This is sample educational content.',tone:'blue',price:'Free',featured:true },
  { id:'midnightrun',title:'NIGHT RUN',eyebrow:'MOVE TOGETHER',category:'Sports',date:'2026-12-19',time:'20:00',venue:'River Loop',neighborhood:'Riverside',description:'A gentle group run with music and glowing route markers.',longDescription:'A fictional evening community run for all paces. Participants follow a scenic loop and celebrate moving together, without any competitive pressure.',tone:'mint',price:'Free' },
  { id:'makers',title:'MAKER / MIX',eyebrow:'STUDENT CULTURE',category:'Campus',date:'2026-12-20',time:'13:00',venue:'Union Commons',neighborhood:'University',description:'Student-built ideas, mini showcases and good conversations.',longDescription:'A fictional student festival combining design, creative coding, craft displays, and short collaborative workshops.',tone:'yellow',price:'Free' },
  { id:'softfocus',title:'SOFT FOCUS',eyebrow:'PHOTO WALK',category:'Art',date:'2026-12-22',time:'16:00',venue:'Lightbox Studio',neighborhood:'Old Town',description:'A slow photo walk through unexpected details of the city.',longDescription:'Look at familiar streets in unfamiliar ways with a fictional guided urban photography session and a casual share-out.',tone:'pink',price:'Free' },
  { id:'soundwaves',title:'SOUND WAVES',eyebrow:'LIVE SESSION',category:'Music',date:'2026-12-24',time:'19:00',venue:'North Hall',neighborhood:'Studio Quarter',description:'An intimate mix of indie sets and experimental acoustics.',longDescription:'A low-key showcase with fictional independent acts exploring live textures, honest songs, and new soundscapes.',tone:'blue',price:'Free' },
  { id:'bigquestions',title:'BIG QUESTIONS',eyebrow:'OPEN CONVERSATION',category:'Talks',date:'2026-12-26',time:'15:30',venue:'Orbit Forum',neighborhood:'Campus District',description:'Short talks about the questions worth asking next.',longDescription:'A fictional discussion circle for curious students covering creative careers, community building, and the future of learning.',tone:'coral',price:'Free' },
  { id:'courtclub',title:'COURT CLUB',eyebrow:'FRIENDLY MATCH',category:'Sports',date:'2026-12-27',time:'12:00',venue:'Movement House',neighborhood:'Riverside',description:'An easygoing mixed-team mini tournament.',longDescription:'A casual fictional sports meetup focused on movement, teamwork, and friendly competition rather than ranking.',tone:'lilac',price:'Free' },
  { id:'pixelparty',title:'PIXEL PARTY',eyebrow:'GAME JAM',category:'Campus',date:'2026-12-29',time:'11:00',venue:'Union Commons',neighborhood:'University',description:'Build tiny games, meet makers, and share ideas.',longDescription:'A fictional one-day campus game jam where small teams prototype playful interactive ideas and show them to each other.',tone:'mint',price:'Free',featured:true },
  { id:'newvoices',title:'NEW VOICES',eyebrow:'OPEN MIC',category:'Music',date:'2027-01-05',time:'18:30',venue:'Lantern Room',neighborhood:'Old Town',description:'Poems, acoustic sets and unexpected first performances.',longDescription:'A warm fictional open mic that welcomes newcomers to read, sing, or simply listen in a supportive setting.',tone:'pink',price:'Free' },
  { id:'futureobjects',title:'FUTURE OBJECTS',eyebrow:'CREATIVE WORKSHOP',category:'Art',date:'2027-01-09',time:'14:00',venue:'Frame Gallery',neighborhood:'Arts District',description:'Imagine everyday objects from a kinder future.',longDescription:'A fictional hands-on design workshop exploring materials, function, and optimistic new ways to build everyday things.',tone:'yellow',price:'Free' }
];

export const categoryEmoji: Record<EventCategory,string> = { Music:'♫', Art:'✳', Talks:'◈', Sports:'↗', Campus:'✦' };
export function formatEventDate(date:string): string { return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'}); }
export function dateParts(date:string): {month:string;day:string;weekday:string} {
  const d=new Date(`${date}T12:00:00Z`); return {
    month:d.toLocaleDateString('en-GB',{month:'short',timeZone:'UTC'}).toUpperCase(),day:String(d.getUTCDate()).padStart(2,'0'),weekday:d.toLocaleDateString('en-GB',{weekday:'short',timeZone:'UTC'}).toUpperCase()
  };
}
