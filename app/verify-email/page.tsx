import type {Metadata} from 'next';
import {AuthActionForm} from '@/components/auth/AuthActionForm';
export const metadata:Metadata={title:'Verify email',robots:{index:false,follow:false},referrer:'no-referrer'};
export default async function VerifyEmailPage({searchParams}:{searchParams:Promise<{token?:string}>}){const params=await searchParams;return <AuthActionForm mode="verify" token={params.token??''}/>;}
