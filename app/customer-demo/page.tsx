"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowDownRight, ArrowUpRight, Check, CheckCircle2, ChevronDown, CircleHelp,
  ClipboardList, Download, ExternalLink, FileCheck2, FileText,
  Layers3, Link2, Package, Plus, QrCode, Search, ShieldAlert, ShieldCheck,
  Sparkles, Truck, UploadCloud, Users, X,
} from '@/components/ui/icons';

type Section = "overview" | "product" | "supply-chain" | "evidence" | "requests" | "passport";

const suppliers = [
  { name: "Kaveri Spinning Mills", role: "Yarn supplier", location: "Coimbatore, India", material: "Organic cotton yarn", tier: "Tier 2", status: "Responded" },
  { name: "Indigo Weaves Pvt Ltd", role: "Fabric mill", location: "Tiruppur, India", material: "Woven cotton fabric", tier: "Tier 1", status: "In review" },
  { name: "Aarav Textiles Export", role: "Garment manufacturer", location: "Bengaluru, India", material: "Cut & sew", tier: "Manufacturer", status: "Complete" },
];

const initialEvidence = [
  { name: "Product specification sheet", owner: "Aarav Textiles Export", date: "18 Nov 2026", status: "Reviewed", note: "Product details recorded" },
  { name: "Yarn composition declaration", owner: "Kaveri Spinning Mills", date: "20 Nov 2026", status: "Received", note: "Supplier-reported composition" },
  { name: "Fabric process information", owner: "Indigo Weaves Pvt Ltd", date: "—", status: "Requested", note: "Awaiting supplier response" },
  { name: "Organic cotton supporting document", owner: "Kaveri Spinning Mills", date: "20 Nov 2026", status: "Received", note: "Document received; authenticity not independently verified" },
];

const navItems: { id: Section; label: string; icon: typeof Package }[] = [
  { id: "overview", label: "Overview", icon: Layers3 },
  { id: "product", label: "Product record", icon: Package },
  { id: "supply-chain", label: "Supply chain", icon: Truck },
  { id: "evidence", label: "Documents & evidence", icon: FileCheck2 },
  { id: "requests", label: "Supplier requests", icon: ClipboardList },
  { id: "passport", label: "Passport preview", icon: QrCode },
];

const statusClass = (status: string) => status.toLowerCase().replaceAll(" ", "-");

export default function CustomerDemoPage() {
  const [active, setActive] = useState<Section>("overview");
  const [evidence, setEvidence] = useState(initialEvidence);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  const [passportPublished, setPassportPublished] = useState(false);

  const filteredEvidence = useMemo(
    () => evidence.filter((item) => `${item.name} ${item.owner} ${item.status}`.toLowerCase().includes(search.toLowerCase())),
    [evidence, search],
  );

  const reviewedCount = evidence.filter((item) => item.status === "Reviewed").length;
  const receivedCount = evidence.filter((item) => item.status === "Received" || item.status === "Reviewed").length;

  function markReviewed(index: number) {
    setEvidence((current) => current.map((item, i) => i === index ? { ...item, status: "Reviewed" } : item));
    setNotice("Evidence status updated in this demo session.");
  }

  function renderContent() {
    if (active === "product") return <ProductSection />;
    if (active === "supply-chain") return <SupplyChainSection />;
    if (active === "evidence") return <EvidenceSection evidence={filteredEvidence} search={search} setSearch={setSearch} onNotice={setNotice} onReview={(name) => {
      const index = evidence.findIndex((item) => item.name === name);
      if (index >= 0) markReviewed(index);
    }} />;
    if (active === "requests") return <RequestsSection onNotice={setNotice} />;
    if (active === "passport") return <PassportSection published={passportPublished} onPublish={() => { setPassportPublished(true); setNotice("Sample passport published in this demo session only."); }} />;
    return <OverviewSection receivedCount={receivedCount} reviewedCount={reviewedCount} evidence={evidence} onOpen={setActive} published={passportPublished} />;
  }

  return (
    <main className="demo-shell">
      <style jsx global>{`
        
        .demo-shell{min-height:100vh;background:var(--c-paper);color:var(--c-900);font-family:var(--font-sans,var(--ft-font-body));font-size:14px}
        .demo-shell *{box-sizing:border-box}.demo-top{height:64px;background:#fff;border-bottom:1px solid var(--c-100);display:flex;align-items:center;justify-content:space-between;padding:0 28px;position:sticky;top:0;z-index:5}
        .demo-brand{display:flex;align-items:center;gap:11px;font-family:var(--ft-font-body);font-weight:700;font-size:16px;letter-spacing:-.4px}.demo-mark{width:30px;height:30px;border-radius:8px;display:block;flex:none}.demo-brand small{display:block;font-size:11px;letter-spacing:.1em;color:var(--c-faint);font-weight:700}
        .demo-top-right{display:flex;align-items:center;gap:18px;color:var(--c-subtle);font-size:12px}.demo-avatar{width:30px;height:30px;border-radius:50%;background:var(--c-100);color:var(--c-700);display:grid;place-items:center;font-weight:700}
        .demo-layout{display:grid;grid-template-columns:235px minmax(0,1fr);max-width:1440px;margin:auto;min-height:calc(100vh - 64px)}
        .demo-sidebar{padding:25px 15px;border-right:1px solid var(--c-100);background:var(--c-paper)}.demo-workspace{padding:10px 12px 17px;margin:0 4px 24px;border:1px solid var(--c-100);border-radius:9px;background:white}.demo-workspace small{display:block;color:var(--c-faint);font-size:11.5px;text-transform:uppercase;letter-spacing:.1em;margin-bottom:5px}.demo-workspace strong{font-size:12px}.demo-nav-label{padding:0 12px;color:var(--c-400);text-transform:uppercase;letter-spacing:.1em;font-size:11.5px;font-weight:700;margin:20px 0 8px}
        .demo-nav{width:100%;display:flex;align-items:center;gap:11px;border:0;background:transparent;color:var(--c-subtle);padding:10px 12px;border-radius:7px;text-align:left;font:600 12px var(--ft-font-body);cursor:pointer;margin:2px 0}.demo-nav.active{background:var(--c-50);color:var(--c-700)}.demo-nav:hover{background:var(--c-50)}.demo-sidebar-note{margin:30px 4px 0;padding:13px;border-radius:8px;background:var(--c-50);color:var(--c-muted);font-size:12px;line-height:1.55}
        .demo-main{padding:34px clamp(18px,4vw,54px) 70px;min-width:0}.demo-breadcrumb{font-size:12px;color:var(--c-faint);margin-bottom:18px}.demo-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:18px;margin-bottom:25px}.demo-heading h1{font:700 clamp(23px,3vw,30px) var(--ft-font-body);letter-spacing:-1px;margin:0 0 7px}.demo-heading p{color:var(--c-subtle);margin:0;font-size:13px;max-width:650px;line-height:1.6}
        .demo-btn{border:1px solid var(--c-150);background:#fff;color:var(--c-700);border-radius:6px;padding:9px 13px;font:700 12px var(--ft-font-body);display:inline-flex;align-items:center;gap:7px;cursor:pointer}.demo-btn.primary{background:var(--c-700);color:white;border-color:var(--c-700)}.demo-btn:disabled{opacity:.5;cursor:not-allowed}
        .demo-banner{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border:1px solid var(--c-warn-line);background:var(--c-warn-bg);color:var(--c-warn);border-radius:7px;font-size:12px;line-height:1.5;margin-bottom:20px}
        .demo-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px;margin-bottom:20px}.demo-stat{background:#fff;border:1px solid var(--c-100);border-radius:8px;padding:16px}.demo-stat-label{color:var(--c-faint);font-size:11.5px;margin-bottom:9px}.demo-stat-value{font:700 24px var(--ft-font-body);letter-spacing:-1px}.demo-stat-foot{font-size:11.5px;color:var(--c-faint);margin-top:5px}
        .demo-panel{background:white;border:1px solid var(--c-100);border-radius:9px;margin-bottom:17px;overflow:hidden}.demo-panel-head{padding:17px 19px;border-bottom:1px solid var(--c-50);display:flex;justify-content:space-between;align-items:center;gap:12px}.demo-panel-head h2{font:700 13px var(--ft-font-body);margin:0}.demo-panel-head p{font-size:11.5px;color:var(--c-faint);margin:4px 0 0}.demo-panel-body{padding:18px 19px}
        .demo-product{display:grid;grid-template-columns:1.15fr 1fr;gap:20px}.demo-product-visual{min-height:225px;border-radius:8px;background:linear-gradient(145deg,var(--c-100),var(--c-150));display:grid;place-items:center;position:relative;overflow:hidden}.demo-shirt{width:130px;height:155px;position:relative;background:var(--c-warn-mid);clip-path:polygon(25% 0,40% 0,50% 8%,60% 0,75% 0,100% 24%,85% 43%,75% 34%,75% 100%,25% 100%,25% 34%,15% 43%,0 24%);filter:drop-shadow(0 12px 12px rgba(102,119,122,0.33))}.demo-shirt:after{content:'';position:absolute;left:48%;top:9%;height:90%;width:2px;background:rgba(122,92,30,0.53)}.demo-product-visual span{position:absolute;bottom:13px;left:15px;color:var(--c-subtle);font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
        .demo-fields{display:grid;grid-template-columns:1fr 1fr;gap:16px}.demo-field label{display:block;color:var(--c-faint);font-size:11.5px;margin-bottom:5px}.demo-field strong{font-size:12px;font-weight:600}.demo-divider{height:1px;background:var(--c-50);margin:16px 0}
        .demo-table{width:100%;border-collapse:collapse;font-size:12px}.demo-table th{text-align:left;color:var(--c-faint);font-size:11px;text-transform:uppercase;letter-spacing:.06em;font-weight:700;padding:10px 12px;background:var(--c-paper)}.demo-table td{padding:13px 12px;border-top:1px solid var(--c-50);color:var(--c-muted);vertical-align:middle}.demo-table td strong{color:var(--c-800);font-size:12px}.demo-status{display:inline-flex;padding:4px 8px;border-radius:20px;background:var(--c-50);color:var(--c-subtle);font-size:11px;font-weight:700;white-space:nowrap}.demo-status.reviewed,.demo-status.complete,.demo-status.responded{background:var(--c-50);color:var(--c-600)}.demo-status.received,.demo-status.in-review{background:var(--c-50);color:var(--c-500)}.demo-status.requested{background:var(--c-warn-bg);color:var(--c-warn)}
        .demo-row{display:flex;align-items:center;justify-content:space-between;gap:12px}.demo-muted{color:var(--c-faint);font-size:11.5px}.demo-progress{height:6px;background:var(--c-50);border-radius:8px;overflow:hidden;margin:10px 0 6px}.demo-progress span{display:block;height:100%;background:var(--c-faint);border-radius:8px}
        .demo-link{border:0;background:none;color:var(--c-600);font:700 11.5px var(--ft-font-body);cursor:pointer;padding:5px}.demo-search{border:1px solid var(--c-100);border-radius:6px;padding:8px 10px;font:11px var(--ft-font-body);min-width:190px;outline-color:var(--c-400)}
        .demo-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.demo-step{border:1px solid var(--c-100);border-radius:7px;padding:14px}.demo-step b{display:block;font-size:12px;margin:8px 0 4px}.demo-step p{font-size:11.5px;color:var(--c-faint);margin:0;line-height:1.5}
        .demo-passport{display:grid;grid-template-columns:minmax(0,1fr) 240px;gap:20px}.demo-passport-card{border:1px solid var(--c-100);border-radius:8px;overflow:hidden}.demo-passport-top{background:var(--c-800);color:white;padding:20px}.demo-passport-top small{color:var(--c-200);font-size:11px;text-transform:uppercase;letter-spacing:.12em}.demo-passport-top h2{font:600 22px var(--ft-font-body);margin:8px 0}.demo-passport-content{padding:18px}.demo-qr{width:128px;height:128px;padding:8px;border:1px solid var(--c-150);border-radius:6px;display:grid;grid-template-columns:repeat(9,1fr);gap:2px;margin:auto;background:white}.demo-qr i{background:var(--c-800)}.demo-qr i:nth-child(3n),.demo-qr i:nth-child(7n){background:transparent}.demo-callout{padding:13px;border:1px solid var(--c-100);border-radius:7px;color:var(--c-subtle);font-size:11.5px;line-height:1.55}
        .demo-toast{position:fixed;bottom:20px;right:20px;background:var(--c-800);color:white;padding:12px 16px;border-radius:7px;box-shadow:0 8px 30px rgba(47,62,70,0.19);font-size:12px;z-index:10;display:flex;gap:8px;align-items:center}
        .demo-footer{font-size:11.5px;color:var(--c-400);margin-top:25px;text-align:center}
        @media(max-width:900px){.demo-layout{grid-template-columns:190px minmax(0,1fr)}.demo-grid{grid-template-columns:repeat(2,1fr)}.demo-product{grid-template-columns:1fr}.demo-passport{grid-template-columns:1fr 200px}}
        @media(max-width:650px){.demo-top{padding:0 15px}.demo-top-right span{display:none}.demo-layout{display:block}.demo-sidebar{border-right:0;border-bottom:1px solid var(--c-100);padding:10px 12px;display:flex;overflow-x:auto;gap:4px}.demo-workspace,.demo-nav-label,.demo-sidebar-note{display:none}.demo-nav{white-space:nowrap;width:auto;padding:9px 11px;margin:0}.demo-nav svg{display:none}.demo-main{padding:25px 14px 55px}.demo-heading{display:block}.demo-heading-actions{display:flex;flex-wrap:wrap;gap:8px}.demo-heading-actions>.demo-btn{margin-top:0}.demo-grid{gap:8px}.demo-stat{padding:12px}.demo-stat-value{font-size:21px}.demo-panel-head,.demo-panel-body{padding:14px}.demo-table{min-width:600px}.demo-table-wrap{overflow-x:auto}.demo-fields{gap:12px}.demo-steps{grid-template-columns:1fr}.demo-passport{grid-template-columns:1fr}.demo-passport-aside{order:-1}.demo-search{min-width:0;width:130px}}

        /* Product demo visual system aligned with FibraTrace brand */
        .demo-shell{background:var(--c-paper);color:var(--c-900)}
        .demo-top{border-color:var(--c-150);background:rgba(255,255,255,.96)}
        .demo-brand{color:var(--c-900)}
        .demo-brand small{color:var(--c-faint)}
        .demo-avatar{background:var(--c-50);color:var(--c-700)}
        .demo-sidebar{background:var(--c-paper);border-color:var(--c-150)}
        .demo-workspace{border-color:var(--c-100);box-shadow:0 8px 24px -22px rgba(31,43,48,.3)}
        .demo-workspace small,.demo-nav-label{color:var(--c-faint)}
        .demo-nav{color:var(--c-muted)}
        .demo-nav.active{background:var(--c-50);color:var(--c-700)}
        .demo-nav:hover{background:var(--c-50)}
        .demo-sidebar-note{background:var(--c-50);color:var(--c-muted)}
        .demo-heading p{color:var(--c-subtle)}
        .demo-btn{border-color:var(--c-150);color:var(--c-700);border-radius:8px}
        .demo-btn.primary{background:var(--c-600);border-color:var(--c-600);color:#fff}
        .demo-banner{border-color:var(--c-danger-bg);background:var(--c-danger-bg);color:var(--c-danger)}
        .demo-stat,.demo-panel{border-color:var(--c-100);box-shadow:0 10px 28px -25px rgba(31,43,48,.32)}
        .demo-stat-label,.demo-stat-foot,.demo-muted{color:var(--c-faint)}
        .demo-panel-head{border-color:var(--c-100)}
        .demo-status{border-radius:5px}
        .demo-status.reviewed,.demo-status.complete,.demo-status.responded{background:var(--c-paper);color:var(--c-600)}
        .demo-status.requested,.demo-status.in-review{background:var(--c-warn-bg);color:var(--c-warn)}
        .demo-callout{border-color:var(--c-100);background:var(--c-paper);color:var(--c-subtle)}
        .demo-toast{background:var(--c-800);box-shadow:0 12px 32px rgba(47,62,70,.24)}
        .demo-table th{color:var(--c-subtle)}
        .demo-table td{color:var(--c-700)}
        .demo-link{color:var(--c-700)}
        .demo-search{border-color:var(--c-150);border-radius:7px}
        .demo-search:focus,.demo-btn:focus-visible,.demo-nav:focus-visible{outline:3px solid rgba(69,104,95,.25);outline-offset:2px}
        .demo-table-wrap{max-width:100%;overflow-x:auto}
        .demo-main,.demo-panel,.demo-panel-body,.demo-panel-head{min-width:0}
        @media(max-width:650px){
          .demo-top{height:58px}
          .demo-layout{min-height:calc(100vh - 58px)}
          .demo-sidebar{position:sticky;top:58px;z-index:4;background:rgba(247,246,242,.97);scrollbar-width:thin}
          .demo-nav{flex:0 0 auto}
          .demo-main{padding:22px 14px 48px}
          .demo-toast{right:12px;bottom:12px;left:12px;justify-content:space-between}
        }
        @media(prefers-reduced-motion:reduce){.demo-nav,.demo-btn{transition:none!important}}
        .demo-brand{color:var(--c-900);text-decoration:none}
        .demo-top-cta{display:inline-flex;align-items:center;gap:6px;padding:9px 12px;border-radius:7px;background:var(--c-600);color:#fff;text-decoration:none;font-size:11.5px;font-weight:700;white-space:nowrap}
        .demo-top-cta:hover{background:var(--c-800)}
        @media(max-width:650px){.demo-top-right{gap:8px}.demo-top-cta{padding:8px 9px;font-size:11px}.demo-avatar{width:27px;height:27px}}
        @media(max-width:380px){.demo-top{padding:0 9px}.demo-brand{gap:6px;font-size:13px}.demo-mark{width:26px;height:26px}.demo-brand small{font-size:6px}.demo-top-right{gap:5px}.demo-top-cta{padding:7px 7px;font-size:11px}.demo-avatar{display:none}}
        .demo-journey{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:-8px 0 18px}
        .demo-journey-step{display:flex;align-items:center;gap:9px;min-width:0;padding:10px 11px;border:1px solid var(--c-150);border-radius:8px;background:#fff;color:var(--c-subtle);font-size:11.5px;font-weight:600}
        .demo-journey-step b{display:grid;place-items:center;width:23px;height:23px;flex:none;border-radius:6px;background:var(--c-50);color:var(--c-700);font-size:11px}
        .demo-journey-step span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .demo-banner{border-radius:9px}
        .demo-panel,.demo-stat{border-radius:11px}
        .demo-panel-head h2{font-family:var(--ft-font-body);font-size:15px}
        .demo-heading h1{font-family:var(--ft-font-body)}
        .demo-stat-value{font-family:var(--ft-font-body)}
        .demo-btn,.demo-top-cta{transition:background .16s,border-color .16s,transform .16s}
        .demo-btn:hover{transform:translateY(-1px)}
        .demo-table th{white-space:nowrap}
        @media(max-width:900px){.demo-journey{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:650px){.demo-journey{grid-template-columns:repeat(4,minmax(145px,1fr));overflow-x:auto;padding-bottom:4px;margin-top:0}.demo-journey-step{padding:8px;font-size:11px}.demo-banner{font-size:11.5px}.demo-panel-head h2{font-size:14px}}
        @media(prefers-reduced-motion:reduce){.demo-btn,.demo-nav,.demo-top-cta{transition:none!important}}
              `}</style>

      <header className="demo-top">
        <Link href="/" className="demo-brand" aria-label="Return to FibraTrace website"><img className="demo-mark" src="/brand-mark.svg" alt="" width="30" height="30"/> <span>FibraTrace<small>PRODUCT IDENTITY WORKSPACE</small></span></Link>
        <div className="demo-top-right"><span>Customer demo environment</span><span>Help <CircleHelp size={13} style={{ verticalAlign: "middle" }} /></span><Link href="/contact" className="demo-top-cta">Discuss a pilot <ArrowUpRight size={13}/></Link><div className="demo-avatar">AT</div></div>
      </header>
      <div className="demo-layout">
        <aside className="demo-sidebar">
          <div className="demo-workspace"><small>Workspace</small><strong>Aarav Textiles Export <ChevronDown size={13} style={{ float: "right" }} /></strong></div>
          <div className="demo-nav-label">Product workspace</div>
          {navItems.map(({ id, label, icon: Icon }) => <button key={id} type="button" className={`demo-nav ${active === id ? "active" : ""}`} aria-current={active === id ? "page" : undefined} onClick={() => { setActive(id); setNotice(""); }}><Icon size={15} aria-hidden="true" />{label}</button>)}
          <div className="demo-sidebar-note"><Sparkles size={14} style={{ marginBottom: 7 }} /><br /><strong>Illustrative customer journey</strong><br />Explore how product data, supplier input and supporting evidence can come together.</div>
        </aside>

        <section className="demo-main">
          <div className="demo-breadcrumb">Workspaces&nbsp; / &nbsp;Aarav Textiles Export&nbsp; / &nbsp;AT-2048</div>
          <div className="demo-heading">
            <div><h1>{active === "overview" ? "Product overview" : navItems.find((item) => item.id === active)?.label}</h1><p>Field Overshirt · Style AT-2048 · An example product record for a buyer-ready information workflow.</p></div>
            <div className="demo-heading-actions"><Link className="demo-btn" href="/passport-demo"><ExternalLink size={13}/> Public passport preview</Link><button className="demo-btn" onClick={() => setNotice("This sample workspace is illustrative; no export file was generated.")}><Download size={14} /> Export summary</button></div>
          </div>
          <div className="demo-banner"><ShieldAlert size={16} /><div><strong>Demo data only.</strong> All organisations, supplier details and product information shown here are fictional. Document receipt or review does not establish authenticity, certification or regulatory compliance.</div></div>
          {renderContent()}
          <div className="demo-footer">Illustrative prototype · Not a certification, audit opinion or compliance guarantee</div>
        </section>
      </div>
      {notice && <div className="demo-toast" role="status" aria-live="polite"><CheckCircle2 size={15} />{notice}<button aria-label="Dismiss notification" onClick={() => setNotice("")} style={{ border: 0, background: "none", color: "white", cursor: "pointer" }}><X size={13} /></button></div>}
    </main>
  );
}

function OverviewSection({ receivedCount, reviewedCount, evidence, onOpen, published }: { receivedCount: number; reviewedCount: number; evidence: typeof initialEvidence; onOpen: (section: Section) => void; published: boolean }) {
  return <>
    <div className="demo-grid">
      <Stat label="Product styles" value="01" foot="1 active sample record" />
      <Stat label="Supply chain partners" value="03" foot="Across 3 supply-chain stages" />
      <Stat label="Evidence received" value={`${receivedCount}/4`} foot="Received or reviewed" />
      <Stat label="Passport status" value={published ? "Live*" : "Draft"} foot={published ? "Demo session only" : "Not yet published"} />
    </div>
    <div className="demo-panel"><div className="demo-panel-head"><div><h2>Product record</h2><p>Core product information and traceability readiness</p></div><button className="demo-link" onClick={() => onOpen("product")}>View product <ArrowUpRight size={12} /></button></div><div className="demo-panel-body demo-product"><div className="demo-product-visual"><div className="demo-shirt" /><span>Illustrative product visual</span></div><div><div className="demo-row"><span className="demo-status reviewed">Active record</span><span className="demo-muted">Updated 20 Nov 2026</span></div><h2 style={{ font: "700 19px var(--ft-font-body)", margin: "13px 0 5px" }}>Field Overshirt</h2><p className="demo-muted" style={{ margin: "0 0 18px" }}>Style AT-2048 · Apparel · Unisex</p><div className="demo-fields"><Field label="Manufacturer" value="Aarav Textiles Export" /><Field label="Product category" value="Woven outerwear" /><Field label="Main material" value="Organic cotton (supplier-reported)" /><Field label="Declared composition" value="100% cotton" /></div><div className="demo-divider" /><div className="demo-row"><span className="demo-muted">Evidence review progress</span><strong style={{ fontSize: 11 }}>{reviewedCount}/4 reviewed</strong></div><div className="demo-progress"><span style={{ width: `${reviewedCount / 4 * 100}%` }} /></div><button className="demo-link" onClick={() => onOpen("evidence")}>Review supporting information <ArrowUpRight size={12} /></button></div></div></div>
    <div className="demo-grid" style={{ gridTemplateColumns: "repeat(2,minmax(0,1fr))" }}>
      <div className="demo-panel"><div className="demo-panel-head"><div><h2>Supply chain snapshot</h2><p>Known partners connected to this style</p></div><button className="demo-link" onClick={() => onOpen("supply-chain")}>View all</button></div><div className="demo-panel-body">{suppliers.map((s) => <div key={s.name} className="demo-row" style={{ padding: "7px 0" }}><div><strong style={{ fontSize: 11 }}>{s.name}</strong><div className="demo-muted">{s.role}</div></div><span className={`demo-status ${statusClass(s.status)}`}>{s.status}</span></div>)}</div></div>
      <div className="demo-panel"><div className="demo-panel-head"><div><h2>Recent evidence</h2><p>Latest records in the workspace</p></div><button className="demo-link" onClick={() => onOpen("evidence")}>Open register</button></div><div className="demo-panel-body">{evidence.slice(0, 3).map((item) => <div key={item.name} className="demo-row" style={{ padding: "7px 0" }}><div style={{ minWidth: 0 }}><strong style={{ fontSize: 11 }}>{item.name}</strong><div className="demo-muted">{item.owner}</div></div><span className={`demo-status ${statusClass(item.status)}`}>{item.status}</span></div>)}</div></div>
    </div>
  </>;
}

function ProductSection() {
  return <div className="demo-panel"><div className="demo-panel-head"><div><h2>Product specifications</h2><p>Structured information for the selected product style</p></div><span className="demo-status reviewed">Example record</span></div><div className="demo-panel-body demo-product"><div className="demo-product-visual"><div className="demo-shirt" /><span>Illustrative product visual</span></div><div className="demo-fields"><Field label="Product name" value="Field Overshirt" /><Field label="Style / SKU" value="AT-2048" /><Field label="Manufacturer" value="Aarav Textiles Export" /><Field label="Product category" value="Apparel · Woven outerwear" /><Field label="Declared composition" value="100% cotton" /><Field label="Material claim" value="Organic cotton — supplier-reported" /><Field label="Target market" value="European retail buyer (illustrative)" /><Field label="Record owner" value="Aarav Textiles Export" /><Field label="Season" value="Spring / Summer 2027" /><Field label="Record status" value="Draft for information review" /></div></div></div>;
}

function SupplyChainSection() {
  return <div className="demo-panel"><div className="demo-panel-head"><div><h2>Supply chain relationships</h2><p>Example chain for style AT-2048 · Partner details are fictional</p></div><span className="demo-status">3 partners</span></div><div className="demo-panel-body"><div className="demo-steps">{suppliers.slice().reverse().map((s, i) => <div className="demo-step" key={s.name}><span className="demo-muted">{s.tier}</span><b>{s.name}</b><p>{s.role} · {s.location}</p><div className="demo-divider" /><span className={`demo-status ${statusClass(s.status)}`}>{s.status}</span></div>)}</div><div className="demo-callout" style={{ marginTop: 15 }}><Link2 size={14} style={{ verticalAlign: "middle", marginRight: 6 }} />Relationships are recorded as supplied for this sample. They have not been independently validated or audited.</div></div></div>;
}

function EvidenceSection({ evidence, search, setSearch, onNotice, onReview }: { evidence: typeof initialEvidence; search: string; setSearch: (value: string) => void; onNotice: (value: string) => void; onReview: (name: string) => void }) {
  return <div className="demo-panel"><div className="demo-panel-head"><div><h2>Documents & evidence register</h2><p>Track received information and its review state</p></div><button className="demo-btn" type="button" onClick={() => onNotice("File upload is not connected in this illustrative demo. No document was uploaded.")}><UploadCloud size={14} /> Add document</button></div><div className="demo-panel-body"><div className="demo-row" style={{ marginBottom: 12 }}><span className="demo-muted">Evidence items · {evidence.length} shown</span><input className="demo-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search evidence…" /></div><div className="demo-table-wrap"><table className="demo-table"><thead><tr><th>Document / information</th><th>Submitted by</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>{evidence.map((item) => <tr key={item.name}><td><strong>{item.name}</strong><div className="demo-muted">{item.note}</div></td><td>{item.owner}</td><td>{item.date}</td><td><span className={`demo-status ${statusClass(item.status)}`}>{item.status}</span></td><td>{item.status === "Received" ? <button className="demo-link" onClick={() => onReview(item.name)}>Mark reviewed</button> : <span className="demo-muted">—</span>}</td></tr>)}</tbody></table></div><div className="demo-callout" style={{ marginTop: 14 }}><ShieldAlert size={14} style={{ verticalAlign: "middle", marginRight: 6 }} />“Reviewed” means checked for completeness in this demo workflow only. It does not mean the source document is authentic, current or independently verified.</div></div></div>;
}

function RequestsSection({ onNotice }: { onNotice: (value: string) => void }) {
  const [sent, setSent] = useState(false);
  return <div className="demo-panel"><div className="demo-panel-head"><div><h2>Supplier data requests</h2><p>Illustrative collection and follow-up tracker</p></div><button className="demo-btn primary" type="button" onClick={() => { setSent(true); onNotice("Sample request created in this demo session only. No supplier email was sent."); }}><Plus size={14} /> Create sample request</button></div><div className="demo-panel-body"><div className="demo-table-wrap"><table className="demo-table"><thead><tr><th>Request</th><th>Supplier</th><th>Requested information</th><th>Due date</th><th>Status</th></tr></thead><tbody><tr><td><strong>REQ-104</strong></td><td>Kaveri Spinning Mills</td><td>Yarn composition declaration</td><td>24 Nov 2026</td><td><span className="demo-status responded">Responded</span></td></tr><tr><td><strong>REQ-105</strong></td><td>Indigo Weaves Pvt Ltd</td><td>Fabric process information</td><td>26 Nov 2026</td><td><span className="demo-status requested">Awaiting response</span></td></tr><tr><td><strong>REQ-106</strong></td><td>Indigo Weaves Pvt Ltd</td><td>Supporting process document</td><td>28 Nov 2026</td><td><span className={`demo-status ${sent ? "responded" : "requested"}`}>{sent ? "Created (demo)" : "Draft"}</span></td></tr></tbody></table></div><div className="demo-callout" style={{ marginTop: 15 }}>Creating a request here changes only the sample interface. Supplier emails, reminders and external data collection are not connected.</div></div></div>;
}

function PassportSection({ published, onPublish }: { published: boolean; onPublish: () => void }) {
  return <div className="demo-panel"><div className="demo-panel-head"><div><h2>Digital product passport preview</h2><p>Example customer-facing view for product AT-2048</p></div><div className="demo-row"><span className={`demo-status ${published ? "complete" : "requested"}`}>{published ? "Published (demo)" : "Draft preview"}</span><Link className="demo-btn" href="/passport-demo" target="_blank" rel="noopener noreferrer"><ExternalLink size={13}/> Open full passport</Link></div></div><div className="demo-panel-body demo-passport"><div className="demo-passport-card"><div className="demo-passport-top"><small>Product information · Sample passport</small><h2>Field Overshirt</h2><div style={{ color: "var(--c-150)", fontSize: 11 }}>Style AT-2048 · Aarav Textiles Export</div></div><div className="demo-passport-content"><div className="demo-fields"><Field label="Product category" value="Woven apparel" /><Field label="Declared material" value="100% cotton" /><Field label="Manufacturing country" value="India (sample)" /><Field label="Data status" value="Supplier-reported / under review" /></div><div className="demo-divider" /><strong style={{ fontSize: 11 }}>Supply chain information</strong><p className="demo-muted">Example supplier relationships are listed for demonstration. Supporting records are not independently verified.</p><div className="demo-divider" /><strong style={{ fontSize: 11 }}>Information limitations</strong><p className="demo-muted">This sample is not a regulatory passport and makes no claim of compliance with any law, standard or certification scheme.</p></div></div><aside className="demo-passport-aside"><div className="demo-qr" aria-label="Illustrative QR code placeholder">{Array.from({ length: 81 }, (_, i) => <i key={i} />)}</div><p className="demo-muted" style={{ textAlign: "center", margin: "10px 0 15px" }}>Illustrative QR placeholder — not scannable</p><div className="demo-callout">A QR code is an access method. It does not prove a product claim or certify compliance.</div><button className="demo-btn primary" type="button" style={{ width: "100%", justifyContent: "center", marginTop: 14 }} onClick={onPublish}><ExternalLink size={13} /> {published ? "Published in demo" : "Publish sample view"}</button></aside></div></div>;
}

function Stat({ label, value, foot }: { label: string; value: string; foot: string }) { return <div className="demo-stat"><div className="demo-stat-label">{label}</div><div className="demo-stat-value">{value}</div><div className="demo-stat-foot">{foot}</div></div>; }
function Field({ label, value }: { label: string; value: string }) { return <div className="demo-field"><label>{label}</label><strong>{value}</strong></div>; }
