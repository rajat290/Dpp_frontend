import type {Metadata} from 'next';
import {AuthActionForm} from '@/components/auth/AuthActionForm';
export const metadata:Metadata={title:'Reset password',robots:{index:false,follow:false},referrer:'no-referrer'};
export default async function ResetPasswordPage({searchParams}:{searchParams:Promise<{token?:string}>}){const params=await searchParams;return <AuthActionForm mode="reset" token={params.token??''}/>;}
