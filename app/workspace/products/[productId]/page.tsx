import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSessionContext, apiRequest } from '@/lib/api/server';
import { ApiError } from '@/lib/api/errors';
import { ProductDetailWorkspace } from '@/components/workspace/ProductDetailWorkspace';
export const metadata = { title: 'Product detail', robots: { index: false, follow: false } };
export default async function ProductDetailPage({ params }: { params: Promise<{ productId: string }> }) {
 const { productId }=await params;
 const session=await getSessionContext();
 const workspaceId=session?.workspaces[0]?.id;
 if(!workspaceId) return <main className="workspace-section"><h1>Workspace unavailable</h1><p>Create or select a workspace before opening product records.</p><Link href="/workspace/products">Back to products</Link></main>;
 try {
  const [product,materialPage,supplierPage,linkPage,passportPage]=await Promise.all([
   apiRequest<Record<string,unknown>>('/workspaces/'+workspaceId+'/products/'+encodeURIComponent(productId)),
   apiRequest<{items:Record<string,unknown>[]} >('/workspaces/'+workspaceId+'/materials?limit=100&offset=0'),
   apiRequest<{items:Record<string,unknown>[]} >('/workspaces/'+workspaceId+'/suppliers?limit=100&offset=0'),
   apiRequest<{items:Record<string,unknown>[]} >('/workspaces/'+workspaceId+'/traceability-links'),
   apiRequest<{items:Record<string,unknown>[]} >('/workspaces/'+workspaceId+'/passports'),
  ]);
  return <ProductDetailWorkspace product={product} materials={materialPage.items} suppliers={supplierPage.items} links={linkPage.items} passports={passportPage.items}/>;
 } catch(error) {
  if(error instanceof ApiError && error.status===404) notFound();
  return <main className="workspace-section"><h1>Product detail could not be loaded</h1><p>{error instanceof Error?error.message:'Please retry from the product portfolio.'}</p><Link href="/workspace/products">Back to products</Link></main>;
 }
}