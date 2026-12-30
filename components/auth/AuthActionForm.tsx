'use client';

import { Button } from '@/components/shadcn/button';
import { Card } from '@/components/shadcn/card';
import { Field, Input, Label } from '@/components/shadcn/field';

import {useEffect,useState, type FormEvent} from 'react';
import {useRouter} from 'next/navigation';
import Link from 'next/link';

type Props={mode:'verify'|'forgot'|'reset';token?:string};
export function AuthActionForm({mode,token=''}:Props){
 const router=useRouter();
 useEffect(()=>{if(token)window.history.replaceState(null,'',window.location.pathname);},[token]);
 const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [busy,setBusy]=useState(false);const [error,setError]=useState('');const [notice,setNotice]=useState('');
 async function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();setBusy(true);setError('');setNotice('');
  try{
   if(mode==='verify'){
    const r=await fetch('/api/verify-email',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token}),credentials:'same-origin'});const p=await r.json().catch(()=>null);if(!r.ok)throw new Error(p?.error?.message||'This verification link is invalid or expired.');router.replace('/workspace/overview');router.refresh();return;
   }
   const endpoint=mode==='forgot'?'/api/password-reset/request':'/api/password-reset/complete';
   const body=mode==='forgot'?{email}:{token,newPassword:password};
   const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),credentials:'same-origin'});const p=await r.json().catch(()=>null);if(!r.ok)throw new Error(p?.error?.message||'Unable to complete this request.');
   setNotice(mode==='forgot'?'If an eligible account exists, password reset instructions have been sent.':'Your password has been reset. You can now sign in.');setPassword('');
  }catch(e){setError(e instanceof Error?e.message:'Something went wrong.');}finally{setBusy(false);}
 }
 const title=mode==='verify'?'Verify your email':mode==='forgot'?'Reset your password':'Choose a new password';
 return <main className="grid min-h-screen place-items-center bg-background p-6">
  <Card className="w-full max-w-[440px]">
   <span className="text-[11px] font-bold tracking-[0.1em] text-muted-foreground">SUPPLY / PRODUCT</span><h1 className="mt-4 mb-2 text-[26px] font-bold leading-tight">{title}</h1>
   <p className="mt-0 mb-6 text-sm text-muted-foreground">{mode==='verify'?'Confirm your email address to activate your account.':mode==='forgot'?'Enter your account email. If it is eligible, we will send a one-time reset link.':'Your reset link is single-use and expires after 30 minutes.'}</p>
   <form onSubmit={submit} className="grid gap-4">
    {mode==='forgot'&&<Field><Label htmlFor="email">Work email</Label><Input id="email" type="email" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)}/></Field>}
    {mode==='reset'&&<Field><Label htmlFor="newPassword">New password</Label><Input id="newPassword" type="password" required minLength={12} maxLength={128} autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)}/></Field>}
    {error&&<p role="alert" className="m-0 text-[13px] text-destructive">{error}</p>}
    {notice&&<p role="status" className="m-0 rounded-lg bg-secondary p-3 text-[13px]">{notice}</p>}
    <Button size="full" disabled={busy||(mode==='verify'&&!token)}>{busy?'Please wait…':mode==='verify'?'Verify email':mode==='forgot'?'Send reset link':'Reset password'}</Button>
   </form>
   <p className="mt-5 mb-0 text-[13px]"><Link href="/sign-in" className="font-bold text-primary">Back to sign in</Link></p>
  </Card>
 </main>;
}
