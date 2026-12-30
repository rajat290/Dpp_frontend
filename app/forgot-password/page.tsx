import type {Metadata} from 'next';
import {AuthActionForm} from '@/components/auth/AuthActionForm';
export const metadata:Metadata={title:'Forgot password',robots:{index:false,follow:false}};
export default function ForgotPasswordPage(){return <AuthActionForm mode="forgot"/>;}
