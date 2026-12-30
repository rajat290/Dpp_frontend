'use client';

import { Button } from '@/components/shadcn/button';
import { Card } from '@/components/shadcn/card';
import { Field, Input, Label } from '@/components/shadcn/field';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type AuthFormProps = { mode: 'sign-in' | 'sign-up' };
export function AuthForm({ mode }: AuthFormProps) {
  const router=useRouter();
  const [displayName,setDisplayName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const [busy,setBusy]=useState(false);
  const isSignUp=mode==='sign-up';

  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();setError('');setNotice('');setBusy(true);
    try{
      const response=await fetch(isSignUp?'/api/register':'/api/session',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(isSignUp?{displayName,email,password}:{email,password}),credentials:'same-origin'});
      const payload=await response.json().catch(()=>null) as {error?:{message?:string};authenticated?:boolean;registered?:boolean;verificationRequired?:boolean}|null;
      if(!response.ok){setError(payload?.error?.message||(isSignUp?'Unable to create your account.':'Email or password is incorrect.'));return;}
      if(isSignUp&&payload?.verificationRequired){setNotice(`Account created. Check ${email} for your verification link before signing in.`);setPassword('');return;}
      if(!isSignUp&&payload?.authenticated){router.replace('/workspace/overview');router.refresh();return;}
      setError('The authentication service returned an unexpected response.');
    }catch{setError('The platform could not be reached. Please try again.');}
    finally{setBusy(false);}
  }

  async function resendVerification(){
    setError('');setNotice('');setBusy(true);
    try{const response=await fetch('/api/resend-verification',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email}),credentials:'same-origin'});if(!response.ok)throw new Error();setNotice('If this account needs verification, a new link has been sent.');}
    catch{setError('Unable to request a verification email right now.');}finally{setBusy(false);}
  }

  return <main className="grid min-h-screen place-items-center bg-background p-6">
    <Card className="w-full max-w-[440px]">
      <div className="flex items-center gap-2.5 text-sm font-bold"><img src="/brand-mark.svg" alt="" width="34" height="34"/> <span>FibraTrace<small className="mt-0.5 block text-[11px] tracking-[0.1em] text-muted-foreground">PRODUCT DATA WORKSPACE</small></span></div>
      <h1 className="mt-6 mb-2 text-[28px] font-bold leading-tight">{isSignUp?'Create your account':'Welcome back'}</h1>
      <p className="mt-0 mb-6 text-sm text-muted-foreground">{isSignUp?'Create an account to start setting up your supply-chain workspace.':'Sign in to continue to your supply-chain workspace.'}</p>
      <form onSubmit={submit} className="grid gap-4">
        {isSignUp&&<Field><Label htmlFor="displayName">Full name</Label><Input id="displayName" autoComplete="name" required minLength={2} maxLength={120} value={displayName} onChange={e=>setDisplayName(e.target.value)}/></Field>}
        <Field><Label htmlFor="email">Work email</Label><Input id="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)}/></Field>
        <Field><Label htmlFor="password">Password</Label><Input id="password" type="password" autoComplete={isSignUp?'new-password':'current-password'} required minLength={isSignUp?12:1} maxLength={128} value={password} onChange={e=>setPassword(e.target.value)}/>{isSignUp&&<span className="text-xs text-muted-foreground">Use at least 12 characters.</span>}</Field>
        {error&&<p role="alert" className="m-0 rounded-lg bg-destructive/10 p-3 text-[13px] text-destructive">{error}</p>}
        {notice&&<p role="status" className="m-0 rounded-lg bg-secondary p-3 text-[13px]">{notice}</p>}
        <Button type="submit" size="full" disabled={busy}>{busy?'Please wait…':isSignUp?'Create account':'Sign in'}</Button>
      </form>
      {!isSignUp&&<p className="mt-4 mb-0 text-[13px]"><Link href="/forgot-password" className="font-bold text-primary">Forgot your password?</Link></p>}
      <Button type="button" variant="link" className="mt-1 text-[13px]" disabled={busy||!email} onClick={resendVerification}>Resend verification email</Button>
      <p className="mt-4 mb-0 text-[13px] text-muted-foreground">{isSignUp?'Already have an account? ':'New to the platform? '}<Link href={isSignUp?'/sign-in':'/sign-up'} className="font-bold text-primary">{isSignUp?'Sign in':'Create an account'}</Link></p>
      <p className="mt-5 mb-0 text-xs text-muted-foreground">Passwords must be at least 12 characters. Email verification is required before the first sign-in.</p>
    </Card>
  </main>;
}
