'use client';
import {useState,type FormEvent} from 'react';
import {ArrowUpRight,CheckCircle2} from 'lucide-react';
export default function SubscriptionForm(){
 const [email,setEmail]=useState('');const [status,setStatus]=useState<'idle'|'success'>('idle');
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(!email.trim())return;setStatus('success');}
 return <section className="newsletter" id="newsletter"><div className="newsletter-art" aria-hidden="true"><span>✳</span><span>↗</span></div><div className="newsletter-content"><p className="eyebrow dark">THE GOOD STUFF / NO NOISE</p><h2>Be where the<br/><em>city happens.</em></h2><p>One place for the next thing worth going to. Subscribe to a fictional demo digest.</p></div><form className="newsletter-form" onSubmit={submit}><label htmlFor="subscriber-email">Your email</label><div className="newsletter-input flex items-center"><input id="subscriber-email" type="email" placeholder="you@example.com" value={email} onChange={e=>{setEmail(e.target.value);setStatus('idle');}} required autoComplete="email"/><button type="submit" aria-label="Try demo subscription"><ArrowUpRight size={22} aria-hidden="true"/></button></div><p className="form-hint" aria-live="polite">{status==='success'?<><CheckCircle2 size={15} aria-hidden="true"/> Demo confirmed — no email was stored or sent.</>:'Demonstration form only. No messages will be sent.'}</p></form></section>;
}
