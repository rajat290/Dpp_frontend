'use client';
import { Button } from '@/components/shadcn/button';
import { Card } from '@/components/shadcn/card';
import { Field, Input, Label, Select, Textarea } from '@/components/shadcn/field';
import { buttonVariants } from '@/components/shadcn/button';
import { useState, type FormEvent } from 'react';
export function ContactForm(){const[status,setStatus]=useState('');const[busy,setBusy]=useState(false);async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setStatus('');const form=e.currentTarget;const data=Object.fromEntries(new FormData(form).entries());try{const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const out=await res.json();if(!res.ok)throw new Error(out.error||'We could not send your enquiry. Please try again.');setStatus('Thanks — your enquiry has been received. We’ll be in touch.');form.reset()}catch(err){setStatus(err instanceof Error?err.message:'Something went wrong. Please try again.')}finally{setBusy(false)}}return <Card><form onSubmit={submit}>
  <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
    <Field><Label htmlFor="name">Your name *</Label><Input id="name" name="name" required maxLength={100} autoComplete="name"/></Field>
    <Field><Label htmlFor="email">Work email *</Label><Input id="email" name="email" type="email" required maxLength={254} autoComplete="email"/></Field>
    <Field><Label htmlFor="company">Company *</Label><Input id="company" name="company" required maxLength={120} autoComplete="organization"/></Field>
    <Field><Label htmlFor="role">I’m a…</Label><Select id="role" name="customerType" defaultValue=""><option value="" disabled>Select customer type</option><option>Manufacturer / exporter</option><option>Buying house / sourcing team</option><option>Brand / retailer</option><option>Other</option></Select></Field>
    <Field className="col-span-full"><Label htmlFor="industry">Product or industry focus</Label><Select id="industry" name="industry" defaultValue="Textile & apparel (current focus)"><option>Textile & apparel (current focus)</option><option>Other manufacturing (discovery only)</option><option>Other</option></Select></Field>
    <Field className="col-span-full"><Label htmlFor="message">What would you like to explore?</Label><Textarea id="message" name="message" maxLength={2000} placeholder="A few details about your products, suppliers or goals…"/></Field>
    <div className="absolute -left-[10000px]" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off"/></div>
  </div>
  <Button type="submit" size="lg" className="mt-5" disabled={busy}>{busy?'Sending…':'Send enquiry'}</Button>
  <p className="mt-3 mb-0 text-xs leading-relaxed text-muted-foreground">By submitting, you ask FibraTrace to use these details to respond to your enquiry. Read our <a href="/privacy" className="text-primary underline underline-offset-2">Privacy Policy</a>.</p>
  {status&&<p role="status" className="mt-4 mb-0 rounded-lg border border-border bg-secondary px-3.5 py-3 text-[13px] font-bold">{status}</p>}
</form></Card>}
