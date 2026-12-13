'use client';
import {useState,type FormEvent,type InvalidEvent} from 'react';
import {AlertCircle,ArrowUpRight,CheckCircle2} from 'lucide-react';
export default function SubscriptionForm(){
 const [email,setEmail]=useState('');
 const [status,setStatus]=useState<'idle'|'invalid'|'success'>('idle');
 const [errorText,setErrorText]=useState('');
 function handleInvalid(e:InvalidEvent<HTMLInputElement>){
  const input=e.currentTarget;
  setStatus('invalid');
  setErrorText(input.validity.valueMissing?'Please enter an email address to try the demo.':'Please enter a valid email address (for example, you@example.com).');
 }
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  if(!e.currentTarget.checkValidity()){return;}
  setErrorText('');
  setStatus('success');
 }
 const isInvalid=status==='invalid';
 return <section className="newsletter" id="newsletter" aria-labelledby="newsletter-title"><div className="newsletter-art" aria-hidden="true"><span>✳</span><span>↗</span></div><div className="newsletter-content"><p className="eyebrow dark">THE GOOD STUFF / NO NOISE</p><h2 id="newsletter-title">Be where the<br/><em>city happens.</em></h2><p>One place for the next thing worth going to. Subscribe to a fictional demo digest.</p></div><form className="newsletter-form" onSubmit={submit}><label htmlFor="subscriber-email">Your email</label><div className={`newsletter-input flex items-center ${isInvalid?'is-invalid':''}`}><input id="subscriber-email" type="email" placeholder="you@example.com" value={email} aria-invalid={isInvalid?'true':'false'} aria-describedby={isInvalid?'subscriber-email-error':'subscriber-email-hint'} onInvalid={handleInvalid} onChange={e=>{const next=e.target.value;setEmail(next);if(status==='success'){setStatus('idle');}else if(status==='invalid'&&e.target.validity.valid){setStatus('idle');setErrorText('');}}} onBlur={e=>{if(e.target.value&&!e.target.validity.valid){setStatus('invalid');setErrorText('Please enter a valid email address (for example, you@example.com).');}}} required autoComplete="email"/><button type="submit" aria-label="Try demo subscription"><ArrowUpRight size={22} aria-hidden="true"/></button></div><p id={isInvalid?'subscriber-email-error':'subscriber-email-hint'} className={`form-hint ${isInvalid?'is-error':''}`} aria-live="polite">{status==='success'?<><CheckCircle2 size={15} aria-hidden="true"/> Demo confirmed — no email was stored or sent.</>:isInvalid?<><AlertCircle size={15} aria-hidden="true"/> {errorText}</>:'Demonstration form only. No messages will be sent.'}</p></form></section>;
}
