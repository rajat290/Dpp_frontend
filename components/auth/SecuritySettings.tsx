'use client';
import {useEffect,useState,type FormEvent} from 'react';

type SessionItem={id:string;createdAt:string;expiresAt:string;lastSeenAt:string;current:boolean};
export function SecuritySettings(){
 const [items,setItems]=useState<SessionItem[]>([]);const [error,setError]=useState('');const [notice,setNotice]=useState('');const [busy,setBusy]=useState(false);const [currentPassword,setCurrentPassword]=useState('');const [newPassword,setNewPassword]=useState('');
 async function load(){setError('');try{const r=await fetch('/api/auth/sessions',{cache:'no-store'});const p=await r.json();if(!r.ok)throw new Error(p?.error?.message||'Could not load sessions.');setItems(p.items||[]);}catch(e){setError(e instanceof Error?e.message:'Could not load sessions.');}}
 useEffect(()=>{void load();},[]);
 async function revoke(id:string){setBusy(true);setError('');setNotice('');try{const r=await fetch(`/api/auth/sessions/${id}`,{method:'DELETE'});const p=await r.json();if(!r.ok)throw new Error(p?.error?.message||'Could not revoke session.');setNotice('Session revoked.');await load();}catch(e){setError(e instanceof Error?e.message:'Could not revoke session.');}finally{setBusy(false);}}
 async function changePassword(e:FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError('');setNotice('');try{const r=await fetch('/api/auth/password',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({currentPassword,newPassword})});const p=await r.json();if(!r.ok)throw new Error(p?.error?.message||'Could not change password.');setNotice('Password changed. All sessions have been revoked; please sign in again.');setCurrentPassword('');setNewPassword('');}catch(e){setError(e instanceof Error?e.message:'Could not change password.');}finally{setBusy(false);}}
 return <div style={{maxWidth:900,display:'grid',gap:24}}>
  <section style={card}><h2 style={heading}>Change password</h2><p style={muted}>Changing your password signs out all active sessions, including this device.</p><form onSubmit={changePassword} style={{display:'grid',gap:12,maxWidth:420}}><label style={label}>Current password<input required type="password" autoComplete="current-password" value={currentPassword} onChange={e=>setCurrentPassword(e.target.value)} style={field}/></label><label style={label}>New password<input required type="password" minLength={12} maxLength={128} autoComplete="new-password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} style={field}/></label><button disabled={busy} style={button}>Change password</button></form></section>
  <section style={card}><h2 style={heading}>Active sessions</h2><p style={muted}>Review signed-in sessions and revoke any device you no longer use.</p>{error&&<p role="alert" style={{color:'var(--c-danger)'}}>{error}</p>}{notice&&<p role="status" style={{color:'var(--c-700)'}}>{notice}</p>}{items.length===0?<p style={muted}>No active sessions found.</p>:items.map(item=><div key={item.id} style={{display:'flex',gap:16,alignItems:'center',justifyContent:'space-between',padding:'14px 0',borderTop:'1px solid var(--c-100)'}}><div><strong style={{fontSize:13}}>{item.current?'This device':'Other session'}</strong><p style={muted}>Last active {new Date(item.lastSeenAt).toLocaleString()} · Expires {new Date(item.expiresAt).toLocaleString()}</p></div>{item.current?<span style={{fontSize:12,color:'var(--c-subtle)'}}>Current</span>:<button disabled={busy} onClick={()=>void revoke(item.id)} style={secondary}>Revoke</button>}</div>)}</section>
 </div>;
}
const card={background:'#fff',border:'1px solid var(--c-100)',borderRadius:10,padding:22};
const heading={fontSize:18,margin:'0 0 8px',color:'var(--c-900)'};
const muted={fontSize:13,color:'var(--c-subtle)',lineHeight:1.6};
const label={display:'grid',gap:6,fontSize:13,fontWeight:600 as const};
const field={padding:'11px 12px',border:'1px solid var(--c-150)',borderRadius:6,fontSize:14};
const button={padding:'11px 14px',border:0,borderRadius:6,background:'var(--c-700)',color:'#fff',fontWeight:700 as const};
const secondary={padding:'8px 12px',border:'1px solid var(--c-150)',borderRadius:6,background:'#fff',color:'var(--c-danger)',fontWeight:600 as const};
