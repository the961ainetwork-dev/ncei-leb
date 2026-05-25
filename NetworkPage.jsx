import { useState } from 'react';
import { C, F, row, col, card } from '../tokens';
import { SERVICES, PROVIDERS } from '../data';
import { Search, Star, CheckCircle, Phone, Mail, ArrowRight, X } from 'lucide-react';

function ProviderCard({ p }) {
  const [saved, setSaved] = useState(false);
  return (
    <div style={{ ...card({ padding:'18px 20px' }), transition:'box-shadow .15s', cursor:'pointer' }}
      onMouseEnter={e=>e.currentTarget.style.boxShadow='0 6px 24px rgba(0,0,0,.08)'}
      onMouseLeave={e=>e.currentTarget.style.boxShadow='none'}>
      <div style={{ ...row(0,'space-between'), marginBottom:10 }}>
        <div style={{ ...row(6) }}>
          {p.verified && <span style={{ fontSize:10, fontWeight:700, padding:'2px 8px', borderRadius:10, background:C.successBg, color:C.success }}>✓ Verified</span>}
        </div>
        <button onClick={()=>setSaved(s=>!s)} style={{ border:'none', background:'transparent', cursor:'pointer', fontSize:17, color:saved?C.gold:C.border, padding:0 }}>
          {saved?'★':'☆'}
        </button>
      </div>
      <h3 style={{ fontSize:14, fontWeight:700, color:C.navy, marginBottom:4 }}>{p.name}</h3>
      <p style={{ fontSize:11, color:C.textMuted, marginBottom:8 }}>📍 {p.area}</p>
      <p style={{ fontSize:12, color:C.textSec, lineHeight:1.6, marginBottom:14 }}>{p.desc}</p>
      <div style={{ ...col(6), borderTop:`1px solid ${C.border}`, paddingTop:12 }}>
        <div style={{ ...row(8) }}><Phone size={12} color={C.textMuted}/><span style={{ fontSize:12, color:C.textSec }}>{p.contact}</span></div>
        <div style={{ ...row(8) }}><Mail size={12} color={C.textMuted}/><span style={{ fontSize:12, color:C.textSec }}>{p.email}</span></div>
      </div>
      <div style={{ ...row(0,'space-between'), marginTop:12 }}>
        <div style={{ ...row(3) }}>
          {[1,2,3,4,5].map(n=><Star key={n} size={11} fill={n<=Math.round(p.rating)?C.gold:'none'} color={n<=Math.round(p.rating)?C.gold:C.border} strokeWidth={1.5}/>)}
          <span style={{ fontSize:11, color:C.textMuted, marginLeft:4 }}>{p.rating}</span>
        </div>
        <button style={{ ...row(5), padding:'6px 13px', borderRadius:7, border:`1px solid ${C.navy}`, background:'transparent', color:C.navy, fontSize:11, fontWeight:700, cursor:'pointer' }}>
          Contact <ArrowRight size={12}/>
        </button>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const [activeService, setActiveService] = useState(null);
  const [search, setSearch] = useState('');
  const [detailService, setDetailService] = useState(null);

  const shown = activeService
    ? PROVIDERS.filter(p => p.service === activeService)
    : PROVIDERS.filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ maxWidth:1050 }}>
      {/* Service detail modal */}
      {detailService && (
        <div style={{ position:'fixed', inset:0, background:'rgba(27,58,75,.55)', zIndex:9999, display:'flex', alignItems:'center', justifyContent:'center' }}
          onClick={()=>setDetailService(null)}>
          <div style={{ background:C.white, borderRadius:16, padding:'32px 36px', maxWidth:520, width:'90%', maxHeight:'85vh', overflowY:'auto', boxShadow:'0 24px 80px rgba(0,0,0,.25)' }}
            onClick={e=>e.stopPropagation()}>
            <div style={{ ...row(0,'space-between'), marginBottom:20 }}>
              <div style={{ ...row(14) }}>
                <div style={{ width:48, height:48, borderRadius:12, background:`${C.gold}15`, border:`1.5px solid ${C.gold}44`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:24 }}>{detailService.icon}</div>
                <div>
                  <h2 style={{ fontFamily:F.display, fontSize:18, fontWeight:900, color:C.navy, margin:0 }}>{detailService.title}</h2>
                  <p style={{ fontSize:12, color:C.gold, fontWeight:600, margin:'3px 0 0', fontStyle:'italic' }}>{detailService.tagline}</p>
                </div>
              </div>
              <button onClick={()=>setDetailService(null)} style={{ border:'none', background:C.cream, borderRadius:7, padding:'6px 10px', cursor:'pointer', color:C.textSec }}>✕</button>
            </div>
            <p style={{ fontSize:13, color:C.textSec, lineHeight:1.7, marginBottom:20 }}>{detailService.desc}</p>
            <h4 style={{ fontSize:11, fontWeight:700, color:C.textMuted, letterSpacing:0.8, textTransform:'uppercase', marginBottom:12 }}>Sub-Operations</h4>
            <div style={{ ...col(8), marginBottom:20 }}>
              {detailService.subOps.map((s,i)=>(
                <div key={i} style={{ ...row(10) }}>
                  <div style={{ width:20, height:20, borderRadius:5, background:C.successBg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <CheckCircle size={12} color={C.success}/>
                  </div>
                  <span style={{ fontSize:13, color:C.text, fontWeight:500 }}>{s}</span>
                </div>
              ))}
            </div>
            <div style={{ background:C.cream, borderRadius:10, padding:'14px 16px', ...row(0,'space-between') }}>
              <span style={{ fontSize:13, color:C.textSec }}><strong style={{ color:C.navy }}>{detailService.providers}</strong> verified providers in network</span>
              <button onClick={()=>{ setDetailService(null); setActiveService(detailService.id); }} style={{ padding:'8px 16px', borderRadius:8, border:'none', background:C.navy, color:C.white, fontSize:12, fontWeight:700, cursor:'pointer' }}>
                Browse Providers →
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={{ marginBottom:24 }}>
        <p style={{ fontFamily:F.mono, fontSize:11, color:C.gold, letterSpacing:2, textTransform:'uppercase', marginBottom:6 }}>NCEI Lebanon</p>
        <h1 style={{ fontFamily:F.display, fontSize:26, fontWeight:900, color:C.navy, marginBottom:6 }}>Entrepreneurial Yellow Pages</h1>
        <p style={{ fontSize:14, color:C.textSec }}>Vetted service providers, consultants and business mentors in the NCEI ecosystem.</p>
      </div>

      {/* Service categories */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(190px,1fr))', gap:10, marginBottom:24 }}>
        {SERVICES.map(s => (
          <div key={s.id}
            onClick={()=>{ setDetailService(s); }}
            style={{
              ...card({ padding:'16px 18px', cursor:'pointer',
                border:`1.5px solid ${activeService===s.id?C.gold:C.border}`,
                background: activeService===s.id?`${C.gold}10`:C.white,
              }),
              transition:'box-shadow .15s',
            }}
            onMouseEnter={e=>e.currentTarget.style.boxShadow='0 4px 16px rgba(0,0,0,.07)'}
            onMouseLeave={e=>e.currentTarget.style.boxShadow='none'}
          >
            <div style={{ ...row(0,'space-between'), marginBottom:8 }}>
              <span style={{ fontSize:22 }}>{s.icon}</span>
              {s.highlight && <span style={{ fontSize:10, fontWeight:700, padding:'2px 7px', borderRadius:10, background:`${C.gold}20`, color:C.warning }}>20% Mandate</span>}
            </div>
            <h3 style={{ fontSize:12, fontWeight:700, color:C.navy, marginBottom:3, lineHeight:1.4 }}>{s.title}</h3>
            <p style={{ fontSize:11, color:C.gold, fontStyle:'italic', marginBottom:6 }}>{s.tagline}</p>
            <p style={{ fontSize:10, color:C.textMuted }}>{s.providers} providers</p>
          </div>
        ))}
      </div>

      {/* Search + filter bar */}
      <div style={{ ...row(12), marginBottom:18 }}>
        <div style={{ ...row(8), background:C.white, border:`1.5px solid ${C.border}`, borderRadius:9, padding:'9px 14px', flex:1 }}>
          <Search size={14} color={C.textMuted}/>
          <input value={search} onChange={e=>{setSearch(e.target.value); setActiveService(null);}} placeholder="Search providers by name, area or keyword…"
            style={{ border:'none', background:'transparent', fontSize:13, color:C.navy, outline:'none', flex:1 }}/>
          {search && <button onClick={()=>setSearch('')} style={{ border:'none', background:'transparent', cursor:'pointer', color:C.textMuted, padding:0 }}><X size={14}/></button>}
        </div>
        {activeService && (
          <button onClick={()=>setActiveService(null)} style={{ padding:'9px 14px', borderRadius:9, border:`1px solid ${C.border}`, background:C.white, color:C.textSec, fontSize:12, fontWeight:600, cursor:'pointer', ...row(6) }}>
            <X size={13}/> Clear filter
          </button>
        )}
      </div>

      <div style={{ fontSize:12, color:C.textMuted, marginBottom:14 }}>
        {shown.length} provider{shown.length!==1?'s':''} {activeService?`in ${SERVICES.find(s=>s.id===activeService)?.title}`:'across all services'}
      </div>

      {/* Providers grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(290px,1fr))', gap:12 }}>
        {shown.map(p => <ProviderCard key={p.id} p={p}/>)}
      </div>
    </div>
  );
}
