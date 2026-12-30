import { AdminPageContent } from '@/components/admin/AdminPageContent';
export default async function AdminSectionPage({params}:{params:Promise<{section:string}>}){const {section}=await params;return <AdminPageContent section={section}/>;}
