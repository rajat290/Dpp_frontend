import { NextResponse } from 'next/server';
export async function POST(req:Request){
  let data:Record<string,unknown>;try{const body:unknown=await req.json();if(!body||typeof body!=='object'||Array.isArray(body))return NextResponse.json({error:'Please submit a valid form.'},{status:400});data=body as Record<string,unknown>}catch{return NextResponse.json({error:'Please submit a valid form.'},{status:400})}
  const name=typeof data.name==='string'?data.name.trim():'';const email=typeof data.email==='string'?data.email.trim():'';const company=typeof data.company==='string'?data.company.trim():'';const message=typeof data.message==='string'?data.message.trim():'';
  if(data.website)return NextResponse.json({ok:true});
  if(name.length<2||name.length>100||company.length<2||company.length>120||!/^\S+@\S+\.\S+$/.test(email)||email.length>254||message.length>2000)return NextResponse.json({error:'Please check the required fields and try again.'},{status:400});
  const endpoint=process.env.CONTACT_WEBHOOK_URL;if(!endpoint)return NextResponse.json({error:'We cannot take enquiries online right now, so nothing was sent. Please try again later.'},{status:503});
  try{if(new URL(endpoint).protocol!=='https:')throw new Error('Webhook must use HTTPS')}catch{return NextResponse.json({error:'We cannot take enquiries online right now, so nothing was sent. Please try again later.'},{status:503})}
  try{const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,company,customerType:data.customerType,industry:data.industry,message,submittedAt:new Date().toISOString()}),signal:AbortSignal.timeout(8000)});if(!response.ok)throw new Error('Webhook failed');return NextResponse.json({ok:true})}catch{return NextResponse.json({error:'We could not send your enquiry just now. Please try again later.'},{status:502})}
}
