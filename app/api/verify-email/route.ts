import { NextRequest, NextResponse } from 'next/server';
export const runtime = 'nodejs';
function apiUrl(){const configured=process.env.DPP_API_URL||process.env.API_INTERNAL_URL;if(!configured&&process.env.NODE_ENV==='production')throw new Error('DPP_API_URL or API_INTERNAL_URL must be configured in production.');const value=configured||'http://127.0.0.1:4000/api/v1';const url=new URL(value);if(!['http:','https:'].includes(url.protocol))throw new Error('Invalid API URL.');return url.toString().replace(/\/$/,'');}
function sameOrigin(r:NextRequest){const origin=r.headers.get('origin');return Boolean(origin&&origin===r.nextUrl.origin);}
export async function POST(request:NextRequest){
 if(!sameOrigin(request))return NextResponse.json({error:{message:'Invalid request origin.'}},{status:403});
 const body=await request.json().catch(()=>null) as {token?:unknown}|null;
 if(!body||typeof body.token!=='string'||body.token.length<40||body.token.length>64)return NextResponse.json({error:{message:'Invalid verification link.'}},{status:400});
 let upstream:Response;try{upstream=await fetch(`${apiUrl()}/auth/verify-email`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store',redirect:'error'});}catch{return NextResponse.json({error:{message:'Authentication service unavailable.'}},{status:503});}
 const payload=await upstream.json().catch(()=>null) as {accessToken?:unknown;expiresAt?:unknown;user?:unknown;error?:unknown}|null;
 if(!upstream.ok)return NextResponse.json(payload?.error?{error:payload.error}:{error:{message:'Verification failed.'}},{status:upstream.status>=500?503:upstream.status});
 if(!payload||typeof payload.accessToken!=='string'||typeof payload.expiresAt!=='string')return NextResponse.json({error:{message:'Invalid authentication response.'}},{status:502});
 const maxAge=Math.floor((new Date(payload.expiresAt).getTime()-Date.now())/1000);if(maxAge<30)return NextResponse.json({error:{message:'Session expired.'}},{status:502});
 const response=NextResponse.json({verified:true,user:payload.user});
 response.cookies.set('dpp_session',payload.accessToken,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge});
 return response;
}
