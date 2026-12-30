import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pages } from '@/lib/pages';
import { seoPages } from '@/lib/seo';
import { ChainVisual, EvidenceVisual, RequestsVisual } from '@/components/marketing/Visuals';
import { Columns, Cta, Head, Hero, Rows, Screen, Section, Split, unsplash } from '@/components/marketing/ui';
export function generateStaticParams(){return Object.keys(pages).filter(slug=>slug !== 'industries').map(slug=>({slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const{slug}=await params;const p=pages[slug];const seo=seoPages[slug];const legal=['privacy','terms','cookies'].includes(slug);return p?{title:seo?.title??p.title,description:seo?.description??p.description,alternates:process.env.NEXT_PUBLIC_SITE_URL?{canonical:`/${slug}`}:undefined,openGraph:{images:['/opengraph-image'],title:seo?.title??p.title,description:seo?.description??p.description},robots:legal?{index:false,follow:false}:{index:true,follow:true},twitter:{card:'summary_large_image',title:seo?.title??p.title,description:seo?.description??p.description}}:{}}
const serviceNotes=[
  {problem:'Product passport requirements and available information can feel unclear.',how:'Assess selected products, map information gaps, then configure and review a scoped pilot.',outcome:'A defined first passport scope and a practical view of the information behind it.'},
  {problem:'Product and material details are difficult to find, compare or reuse.',how:'Agree the fields, structure selected records and define how updates are managed.',outcome:'A more consistent set of product and material records for ongoing use.'},
  {problem:'Supplier requests are inconsistent and follow-up is hard to coordinate.',how:'Identify suppliers in scope, issue clear requests and track responses for review.',outcome:'A repeatable collection process and clearer visibility of responses.'},
  {problem:'Supporting files are scattered and their relationship to products is unclear.',how:'Set up a document structure, organise scoped files and link them to relevant records.',outcome:'Documents that are easier to locate and understand in product context.'},
  {problem:'Teams cannot easily connect products to the materials and suppliers behind them.',how:'Identify useful relationships, connect relevant records and review the traceability view.',outcome:'A structured view of selected product, material and supplier relationships.'},
  {problem:'Product information is not easy to present consistently to customers or partners.',how:'Select audience-appropriate details, create a product page and generate a linked QR code.',outcome:'A shareable product identity page linked to the selected information.'},
  {problem:'Product and supplier information needs updates after an initial implementation.',how:'Agree an update cadence and responsibilities, then maintain the records in scope.',outcome:'Ongoing support for agreed supply-chain information workflows.'},
];

const engagement=[
  {number:'01',title:'Discover & scope',text:'Choose a product group, understand buyer requests and review the information already available. Output: scope note, product list and information checklist.'},
  {number:'02',title:'Prepare & collect',text:'Set up records and requests, coordinate supplier inputs and organise supporting files. Output: structured submissions and a document set.'},
  {number:'03',title:'Review & connect',text:'Check information with your team, identify gaps and connect product, material and supplier records. Output: reviewed records and an open-item list.'},
  {number:'04',title:'Deliver & maintain',text:'Prepare the agreed passport experience and define who updates it. Output: a shareable product page and maintenance plan.'},
];
const stages=[
  {title:'Scope the work',steps:[0,1],output:'A defined pilot scope, product group and information checklist.'},
  {title:'Set up the people',steps:[2,3],output:'Named contacts, supplier list and clear information responsibilities.'},
  {title:'Collect and organise',steps:[4,5],output:'Structured product and material information with supporting files.'},
  {title:'Connect and present',steps:[6,7,8],output:'Reviewed product relationships and a QR-linked product page for agreed information.'},
  {title:'Keep information current',steps:[9],output:'Agreed owners and an update cadence for the records in scope.'},
];
const chain=[
  {number:'01',title:'Product records',text:'Styles, SKUs, specifications and the product attributes your team maintains.'},
  {number:'02',title:'Materials & components',text:'Fibre, yarn, fabric, trims and component information relevant to each product.'},
  {number:'03',title:'Supplier contributions',text:'Company details and information submitted by the suppliers in scope.'},
  {number:'04',title:'Supporting documents',text:'Files and references connected to what they describe.'},
];
const prices=['₹15,000–₹25,000','₹30,000–₹60,000+','₹12,000–₹25,000 / month','Tailored scope'];
const legalSlugs=['privacy','terms','cookies'];

export default async function InfoPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const p=pages[slug];
  if(!p) notFound();
  const crumb=p.tag.split(' · ')[0].toLowerCase().replace(/^./,c=>c.toUpperCase());

  if(legalSlugs.includes(slug)) return (
    <main className="m-main">
      <Hero crumb={p.title} title={p.title} lead={p.description}/>
      <Section>
        <div style={{maxWidth:760}}>
          <div className="m-panel m-paper" style={{marginBottom:40}}><b>Draft template.</b> Requires professional review and completion before publication.</div>
          <p className="m-copy" style={{marginBottom:40}}>{p.intro}</p>
          {p.sections.map(s=><section key={s.title} style={{marginBottom:32}}><h2 className="m-h3">{s.title}</h2><p className="m-copy" style={{marginTop:8}}>{s.copy}</p></section>)}
          <p className="m-note">Last updated: [date to be added]</p>
        </div>
      </Section>
    </main>
  );

  const platform=slug==='platform', services=slug==='services', how=slug==='how-it-works', about=slug==='about', pricing=slug==='pricing';
  const photo={services:'1753162657263-cc50d923409e','how-it-works':'1761069183521-fc1a0d8be3dd',about:'1753162661865-27093f29dacc',pricing:'1681726267019-ce6433fd7b49'}[slug];

  return (
    <main className="m-main">
      <Hero crumb={crumb} title={p.title} lead={p.description} image={photo&&unsplash(photo,2000)}
        primary={{label:pricing?'Request a quote':'Discuss your requirements',href:'/contact'}}
        secondary={{label:'View live demo',href:'/customer-demo'}}
        visual={platform?<Screen name="overview" eager/>:undefined}/>

      <Section tight tone="paper"><p className="m-center" style={{maxWidth:820,fontSize:20}}>{p.intro}</p></Section>

      {platform&&<>
        <Section>
          {[
            {s:p.sections[1],media:<img className="m-photo" src={unsplash('1753162657263-cc50d923409e',1000)} alt="" loading="lazy"/>},
            {s:p.sections[4],media:<RequestsVisual/>},
            {s:p.sections[3],media:<EvidenceVisual/>},
            {s:p.sections[5],media:<ChainVisual/>},
          ].map(({s,media},i)=><Split key={s.title} flip={i%2===1} title={s.title} copy={<p>{s.copy}</p>} checks={s.bullets} media={media}/>)}
        </Section>
        <Section tone="tint">
          <Head title="The rest of the platform"/>
          <Columns items={[p.sections[0],p.sections[2],p.sections[6],p.sections[7]].map(s=>({title:s.title,text:s.copy}))}/>
        </Section>
        <Section tone="dark">
          <Head title="From separate files to connected product information." copy={<p>A product record is more useful when the details around it can be found, reviewed and understood together.</p>}/>
          <Columns items={chain}/>
          <p className="m-note" style={{marginTop:40,maxWidth:760}}><b>Information stays accountable.</b> Supplier submissions and documents need review by the responsible business. A connected record does not independently verify a claim or certify regulatory compliance.</p>
        </Section>
      </>}

      {services&&<>
        <Section>
          <Head title="A defined scope, with useful outcomes" copy={<p>Each engagement begins with agreed products, suppliers, deliverables and responsibilities.</p>}/>
          <div>{p.sections.map((s,i)=>(
            <article key={s.title} className="m-split m-even" style={{alignItems:'start',borderTop:'1px solid var(--c-200)',padding:'40px 0',marginTop:0}}>
              <div><span className="m-num">{String(i+1).padStart(2,'0')}</span><h3 className="m-h2" style={{fontSize:26,marginTop:8}}>{s.title}</h3><p className="m-copy" style={{marginTop:14}}>{s.copy}</p></div>
              <div>
                <b>Customer problem</b><p className="m-copy">{serviceNotes[i].problem}</p>
                <b style={{display:'block',marginTop:18}}>How it works</b><p className="m-copy">{serviceNotes[i].how}</p>
                <b style={{display:'block',marginTop:18}}>Expected outcome</b><p className="m-copy">{serviceNotes[i].outcome}</p>
              </div>
            </article>))}
          </div>
        </Section>
        <Section tone="dark">
          <Head title="A defined piece of work, with clear responsibilities." copy={<p>We agree the scope before collection begins. Deliverables depend on product count, supplier participation and information quality.</p>}/>
          <Columns items={engagement}/>
          <p className="m-note" style={{marginTop:40,maxWidth:760}}><b>What we need from your team:</b> a business contact who can coordinate product information, access to the relevant records, and supplier contacts where supplier input is required.</p>
        </Section>
      </>}

      {how&&<Section>
        <Head title="A clear route from first product to a maintained passport" copy={<p>Each stage has a practical output, so you can see what is being organised and what happens next.</p>}/>
        {stages.map((stage,i)=>(
          <div key={stage.title} className="m-split m-even" style={{alignItems:'start',borderTop:'1px solid var(--c-200)',padding:'40px 0',marginTop:0}}>
            <div><span className="m-num">STAGE {i+1}</span><h3 className="m-h2" style={{fontSize:26,marginTop:8}}>{stage.title}</h3><p className="m-copy" style={{marginTop:14}}><b>Output:</b> {stage.output}</p></div>
            <Rows items={stage.steps.map(n=>({title:p.sections[n].title.replace(/^\d+\. /,''),text:p.sections[n].copy}))}/>
          </div>))}
      </Section>}

      {about&&<>
        <Section>
          <Split even title="Built around the people behind every textile product" copy={<p>We are building practical tools and implementation support for the teams who create, source and move textile products. FibraTrace is founder-led, so you work directly with the people building it.</p>}
            media={<img className="m-photo" src={unsplash('1753162657263-cc50d923409e')} alt="Two designers reviewing patterns with a tablet" loading="lazy"/>}/>
        </Section>
        <Section tone="tint"><Head title="What guides us"/><Columns cols={3} items={p.sections.map(s=>({title:s.title,text:s.copy}))}/></Section>
      </>}

      {pricing&&<Section>
        <Head title="Clear starting ranges" copy={<p>Starting ranges to help you plan. Your written proposal confirms the exact scope and price.</p>}/>
        <div className="m-grid" style={{'--cols':4} as React.CSSProperties}>
          {p.sections.map((s,i)=>(
            <article key={s.title} className="m-panel" style={{display:'flex',flexDirection:'column',borderTop:'4px solid var(--c-500)'}}>
              <h3 className="m-h3">{s.title}</h3>
              <p style={{margin:'14px 0',fontSize:22,fontWeight:700}}>{prices[i]}</p>
              <p className="m-note">{s.copy}</p>
              {s.bullets&&<ul className="m-checks" style={{marginBottom:28}}>{s.bullets.map(x=><li key={x} style={{fontSize:14.5}}>{x}</li>)}</ul>}
              <Link href="/contact" className="m-btn m-btn-outline" style={{marginTop:'auto'}}>Request a quote</Link>
            </article>))}
        </div>
        <div style={{marginTop:64}}>
          <Head title="Compare workspace plans" copy={<p>One FibraTrace platform, with workspace modules enabled according to your plan. Your team’s role controls what each person can do inside the modules included.</p>}/>
          <div className="m-table-wrap" style={{overflowX:'auto',border:'1px solid var(--c-200)',borderRadius:12,background:'var(--c-paper)'}}>
            <table style={{width:'100%',minWidth:720,borderCollapse:'collapse',textAlign:'left'}}>
              <thead><tr style={{background:'var(--c-tint)'}}>
                <th scope="col" style={{padding:'16px 20px',width:'40%'}}>Workspace module</th>
                <th scope="col" style={{padding:'16px 12px',textAlign:'center'}}>Foundation</th>
                <th scope="col" style={{padding:'16px 12px',textAlign:'center'}}>Operations</th>
                <th scope="col" style={{padding:'16px 12px',textAlign:'center'}}>Enterprise</th>
              </tr></thead>
              <tbody>
                {[
                  ['Overview',true,true,true],
                  ['Products',true,true,true],
                  ['Suppliers',true,true,true],
                  ['Materials',true,true,true],
                  ['Documents & evidence',true,true,true],
                  ['Supplier requests',false,true,true],
                  ['Traceability',false,true,true],
                  ['Reports',false,true,true],
                  ['Product passports',false,false,true],
                  ['Integrations',false,false,true],
                  ['Workspace settings',true,true,true],
                  ['Account security',true,true,true],
                ].map(([label,...access],index)=>(
                  <tr key={String(label)} style={{borderTop:'1px solid var(--c-200)',background:index%2?'var(--c-paper)':'transparent'}}>
                    <th scope="row" style={{padding:'13px 20px',fontWeight:600}}>{label}</th>
                    {access.map((enabled,i)=><td key={i} style={{padding:'13px 12px',textAlign:'center',fontWeight:600,color:enabled?'var(--c-700)':'var(--c-400)'}}>{enabled?'Included':'—'}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="m-note" style={{marginTop:16}}>All plans include the core product, supplier, material and evidence workspace. Higher plans add collaboration, traceability, reporting, passports and integrations. Custom module combinations can be discussed for specific operating requirements.</p>
        </div>
      </Section>}

      <Cta title={pricing?'Let’s define a scope together.':about?'Have a product information challenge?':'See how this could work for your products.'} label={pricing?'Request a quote':'Talk with our team'}/>
    </main>
  );
}
