import { useState } from 'react';
import { C, F, row, col, card } from '../tokens';
import { COHORT_PROGRAMS } from '../data';
import { CheckCircle, ArrowRight, AlertCircle } from 'lucide-react';

const STEPS = ['Programme', 'Startup Info', 'Team & Stage', 'Training Commitment', 'Review & Submit'];

export default function IncubatorPage() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    cohort:'', startupName:'', website:'', sector:'', stage:'', description:'', problem:'', traction:'',
    founderName:'', founderRole:'', teamSize:'1', linkedin:'',
    training20:false, trainingHours:'', workshopTypes:[], mentorMatch:false,
  });
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const toggleWorkshop = (w) => setForm(f=>({...f, workshopTypes: f.workshopTypes.includes(w)?f.workshopTypes.filter(x=>x!==w):[...f.workshopTypes,w]}));

  const inp = (extra={}) => ({
    width:'100%', padding:'11px 14px', border:`1.5px solid ${C.border}`, borderRadius:9,
    fontSize:13, color:C.navy, background:C.white, outline:'none', fontFamily:F.body, ...extra,
  });
  const label = (text) => <label style={{ fontSize:11, fontWeight:700, color:C.textSec, letterSpacing:0.5, display:'block', marginBottom:6 }}>{text}</label>;

  const workshops = ['Executive Leadership Coaching','Technical AI/ML Workshop','Legal & Compliance Workshop','Financial Modelling Bootcamp','Growth Marketing Masterclass','Product Management Sprint','Investor Pitching Clinic','Market Intelligence Seminar'];

  if (submitted) return (
    <div style={{ maxWidth:600, margin:'60px auto', textAlign:'center' }}>
      <div style={{ width:72, height:72, borderRadius:'50%', background:C.successBg, border:`2px solid ${C.success}`, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 24px' }}>
        <CheckCircle size={36} color={C.success}/>
      </div>
      <h1 style={{ fontFamily:F.display, fontSize:28, fontWeight:900, color:C.navy, marginBottom:12 }}>Application Submitted!</h1>
      <p style={{ fontSize:14, color:C.textSec, lineHeight:1.7, marginBottom:24 }}>
        Your incubator application for <strong>{COHORT_PROGRAMS.find(c=>c.id===form.cohort)?.title||'the programme'}</strong> has been received. The NCEI team will review your application and contact you within 10 business days.
      </p>
      <div style={{ ...card({ padding:'20px 24px', background:`${C.gold}10`, border:`1.5px solid ${C.gold}44` }), textAlign:'left', marginBottom:24 }}>
        <h3 style={{ fontSize:13, fontWeight:700, color:C.navy, marginBottom:8 }}>Your 20% Training Commitment</h3>
        <p style={{ fontSize:12, color:C.textSec, lineHeight:1.6 }}>
          You have acknowledged the 20% training mandate. Your training progress will be tracked in your dashboard once you are accepted into the programme.
        </p>
      </div>
      <button onClick={()=>{setSubmitted(false);setStep(0);setForm({cohort:'',startupName:'',website:'',sector:'',stage:'',description:'',problem:'',traction:'',founderName:'',founderRole:'',teamSize:'1',linkedin:'',training20:false,trainingHours:'',workshopTypes:[],mentorMatch:false});}}
        style={{ padding:'12px 28px', borderRadius:10, border:'none', background:C.navy, color:C.white, fontSize:14, fontWeight:700, cursor:'pointer' }}>
        Start New Application
      </button>
    </div>
  );

  return (
    <div style={{ maxWidth:760 }}>
      <div style={{ marginBottom:28 }}>
        <p style={{ fontFamily:F.mono, fontSize:11, color:C.gold, letterSpacing:2, textTransform:'uppercase', marginBottom:6 }}>NCEI Lebanon</p>
        <h1 style={{ fontFamily:F.display, fontSize:26, fontWeight:900, color:C.navy, marginBottom:6 }}>Incubator Application</h1>
        <p style={{ fontSize:14, color:C.textSec }}>Apply to join an NCEI innovation cohort. All fields are required unless marked optional.</p>
      </div>

      {/* Progress */}
      <div style={{ ...row(0), marginBottom:28 }}>
        {STEPS.map((s,i)=>(
          <div key={i} style={{ flex:1, ...col(6,'center') }}>
            <div style={{ ...row(0,'center') }}>
              <div style={{ width:28, height:28, borderRadius:'50%', border:`2px solid ${i<step?C.success:i===step?C.navy:C.border}`,
                background:i<step?C.success:i===step?C.navy:C.white,
                display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700,
                color:i<=step?C.white:C.textMuted, flexShrink:0 }}>
                {i<step?'✓':i+1}
              </div>
              {i<STEPS.length-1 && <div style={{ flex:1, height:2, background:i<step?C.success:C.border }}/>}
            </div>
            <span style={{ fontSize:10, color:i===step?C.navy:C.textMuted, fontWeight:i===step?700:400, textAlign:'center', marginTop:4 }}>{s}</span>
          </div>
        ))}
      </div>

      {/* Step content */}
      <div style={{ ...card({ padding:'28px 32px' }), marginBottom:20 }}>

        {/* Step 0 — Programme */}
        {step===0 && (
          <div style={{ ...col(20) }}>
            <h2 style={{ fontFamily:F.display, fontSize:20, fontWeight:900, color:C.navy }}>Select a Programme</h2>
            {COHORT_PROGRAMS.map(p=>(
              <div key={p.id} onClick={()=>p.status!=='full'&&set('cohort',p.id)}
                style={{ padding:'20px 22px', borderRadius:11, border:`2px solid ${form.cohort===p.id?C.gold:C.border}`,
                  background:form.cohort===p.id?`${C.gold}08`:C.white, cursor:p.status==='full'?'not-allowed':'pointer',
                  opacity:p.status==='full'?0.6:1, transition:'border-color .15s' }}>
                <div style={{ ...row(0,'space-between'), marginBottom:8 }}>
                  <h3 style={{ fontSize:15, fontWeight:700, color:C.navy }}>{p.title}</h3>
                  <span style={{ fontSize:11, fontWeight:700, padding:'3px 10px', borderRadius:20,
                    background:p.status==='open'?C.successBg:p.status==='full'?C.dangerBg:C.warningBg,
                    color:p.status==='open'?C.success:p.status==='full'?C.danger:C.warning }}>
                    {p.status==='open'?'Open':p.status==='full'?'Full':'Coming Soon'}
                  </span>
                </div>
                <p style={{ fontSize:12, color:C.textSec, marginBottom:12 }}>{p.focus}</p>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8 }}>
                  {[['Duration',p.duration],['Stipend',p.stipend],['Seats',`${p.seats-p.filled} left`]].map(([l,v])=>(
                    <div key={l} style={{ background:C.cream, borderRadius:7, padding:'8px 10px' }}>
                      <p style={{ fontSize:10, color:C.textMuted, fontWeight:700, letterSpacing:0.5 }}>{l}</p>
                      <p style={{ fontSize:12, fontWeight:700, color:C.navy }}>{v}</p>
                    </div>
                  ))}
                </div>
                {p.training20pct && (
                  <div style={{ marginTop:10, ...row(7), background:`${C.gold}10`, borderRadius:7, padding:'7px 10px' }}>
                    <span style={{ fontSize:12 }}>🎓</span>
                    <span style={{ fontSize:11, color:C.warning, fontWeight:600 }}>20% Training mandate applies to this programme</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Step 1 — Startup Info */}
        {step===1 && (
          <div style={{ ...col(18) }}>
            <h2 style={{ fontFamily:F.display, fontSize:20, fontWeight:900, color:C.navy }}>Startup Information</h2>
            <div style={{ ...col(6) }}>{label('STARTUP / PROJECT NAME')}<input style={inp()} value={form.startupName} onChange={e=>set('startupName',e.target.value)} placeholder="Your startup name"/></div>
            <div style={{ ...col(6) }}>{label('WEBSITE (optional)')}<input style={inp()} value={form.website} onChange={e=>set('website',e.target.value)} placeholder="https://yourstartup.com"/></div>
            <div style={{ ...col(6) }}>
              {label('PRIMARY SECTOR')}
              <select style={inp()} value={form.sector} onChange={e=>set('sector',e.target.value)}>
                <option value="">Select a sector…</option>
                {['Artificial Intelligence','Fintech','Healthtech','Edtech','E-commerce','SaaS / B2B Software','Logistics & Supply Chain','Media & Creative Tech','AgriTech','CleanTech','Other'].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
            <div style={{ ...col(6) }}>
              {label('STARTUP STAGE')}
              <select style={inp()} value={form.stage} onChange={e=>set('stage',e.target.value)}>
                <option value="">Select stage…</option>
                {['Idea / Pre-MVP','MVP Built','Early Revenue','Product-Market Fit','Scaling'].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
            <div style={{ ...col(6) }}>{label('DESCRIBE YOUR STARTUP (50–200 words)')}<textarea style={{ ...inp(), height:100, resize:'vertical' }} value={form.description} onChange={e=>set('description',e.target.value)} placeholder="What does your startup do?"/></div>
            <div style={{ ...col(6) }}>{label('PROBLEM YOU ARE SOLVING')}<textarea style={{ ...inp(), height:80, resize:'vertical' }} value={form.problem} onChange={e=>set('problem',e.target.value)} placeholder="What problem does your startup address?"/></div>
            <div style={{ ...col(6) }}>{label('TRACTION / ACHIEVEMENTS TO DATE')}<textarea style={{ ...inp(), height:80, resize:'vertical' }} value={form.traction} onChange={e=>set('traction',e.target.value)} placeholder="Key milestones, users, revenue, partnerships…"/></div>
          </div>
        )}

        {/* Step 2 — Team */}
        {step===2 && (
          <div style={{ ...col(18) }}>
            <h2 style={{ fontFamily:F.display, fontSize:20, fontWeight:900, color:C.navy }}>Team & Founder Details</h2>
            <div style={{ ...col(6) }}>{label('YOUR FULL NAME')}<input style={inp()} value={form.founderName} onChange={e=>set('founderName',e.target.value)} placeholder="Full name"/></div>
            <div style={{ ...col(6) }}>
              {label('YOUR ROLE IN THE STARTUP')}
              <select style={inp()} value={form.founderRole} onChange={e=>set('founderRole',e.target.value)}>
                <option value="">Select role…</option>
                {['CEO / Founder','CTO / Co-founder','COO / Co-founder','CMO / Co-founder','Solo Founder','Other'].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
            <div style={{ ...col(6) }}>
              {label('TEAM SIZE')}
              <select style={inp()} value={form.teamSize} onChange={e=>set('teamSize',e.target.value)}>
                {['1 (Solo)','2','3','4','5','6–10','11–20','20+'].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
            <div style={{ ...col(6) }}>{label('LINKEDIN PROFILE (optional)')}<input style={inp()} value={form.linkedin} onChange={e=>set('linkedin',e.target.value)} placeholder="https://linkedin.com/in/yourname"/></div>
          </div>
        )}

        {/* Step 3 — Training Commitment */}
        {step===3 && (
          <div style={{ ...col(20) }}>
            <h2 style={{ fontFamily:F.display, fontSize:20, fontWeight:900, color:C.navy }}>Training Commitment</h2>
            <div style={{ background:`${C.gold}10`, border:`2px solid ${C.gold}44`, borderRadius:12, padding:'20px 22px' }}>
              <div style={{ ...row(10), marginBottom:10 }}>
                <span style={{ fontSize:24 }}>🎓</span>
                <div>
                  <h3 style={{ fontSize:14, fontWeight:700, color:C.navy }}>20% Training Mandate — NCEI Policy</h3>
                  <p style={{ fontSize:12, color:C.textSec }}>As per NCEI's operational mandate (ToR v3.0)</p>
                </div>
              </div>
              <p style={{ fontSize:13, color:C.text, lineHeight:1.75 }}>
                All NCEI incubatees are required to dedicate a minimum of <strong>20% of their programme participation time</strong> to structured training and skill-development activities. This is a mandatory condition of participation and will be tracked throughout the programme.
              </p>
            </div>

            <div style={{ ...col(6) }}>
              {label('ESTIMATED WEEKLY HOURS AVAILABLE FOR TRAINING')}
              <select style={inp()} value={form.trainingHours} onChange={e=>set('trainingHours',e.target.value)}>
                <option value="">Select…</option>
                {['2–4 hours/week','4–6 hours/week','6–8 hours/week','8–10 hours/week','10+ hours/week'].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>

            <div style={{ ...col(10) }}>
              {label('WORKSHOP TYPES YOU ARE INTERESTED IN (select all that apply)')}
              <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:8 }}>
                {workshops.map(w=>(
                  <label key={w} style={{ ...row(10), padding:'10px 14px', border:`1.5px solid ${form.workshopTypes.includes(w)?C.navy:C.border}`, borderRadius:8, cursor:'pointer', background:form.workshopTypes.includes(w)?`${C.navy}08`:C.white }}>
                    <input type="checkbox" checked={form.workshopTypes.includes(w)} onChange={()=>toggleWorkshop(w)} style={{ accentColor:C.navy }}/>
                    <span style={{ fontSize:12, color:C.navy, fontWeight:form.workshopTypes.includes(w)?600:400 }}>{w}</span>
                  </label>
                ))}
              </div>
            </div>

            <label style={{ ...row(12), padding:'14px 16px', background:C.cream, borderRadius:10, cursor:'pointer', border:`1.5px solid ${C.border}` }}>
              <input type="checkbox" checked={form.mentorMatch} onChange={e=>set('mentorMatch',e.target.checked)} style={{ accentColor:C.navy, width:16, height:16 }}/>
              <span style={{ fontSize:13, color:C.navy, lineHeight:1.6 }}>
                I would like to be matched with a mentor from the NCEI Ground Network for additional guidance.
              </span>
            </label>

            {/* Acknowledgement */}
            <div style={{ background:C.dangerBg, border:`1.5px solid ${C.danger}44`, borderRadius:10, padding:'14px 16px' }}>
              <label style={{ ...row(12), cursor:'pointer' }}>
                <input type="checkbox" checked={form.training20} onChange={e=>set('training20',e.target.checked)} style={{ accentColor:C.danger, width:16, height:16, flexShrink:0 }}/>
                <span style={{ fontSize:12, color:C.text, lineHeight:1.65 }}>
                  <strong>I formally acknowledge and commit to the 20% Training Requirement.</strong> I understand my training progress will be monitored as a mandatory condition of my NCEI incubation participation, and failure to meet this requirement may affect my programme standing.
                </span>
              </label>
            </div>
          </div>
        )}

        {/* Step 4 — Review */}
        {step===4 && (
          <div style={{ ...col(18) }}>
            <h2 style={{ fontFamily:F.display, fontSize:20, fontWeight:900, color:C.navy }}>Review & Submit</h2>
            {[
              { title:'Programme', items:[['Selected Programme', COHORT_PROGRAMS.find(c=>c.id===form.cohort)?.title||'—']] },
              { title:'Startup', items:[['Name',form.startupName||'—'],['Sector',form.sector||'—'],['Stage',form.stage||'—']] },
              { title:'Team', items:[['Founder',form.founderName||'—'],['Role',form.founderRole||'—'],['Team size',form.teamSize]] },
              { title:'Training', items:[['Weekly hours',form.trainingHours||'—'],['Workshops selected',form.workshopTypes.length.toString()],['Mentor match',form.mentorMatch?'Yes':'No'],['20% Mandate acknowledged',form.training20?'✓ Yes':'✗ Not yet']] },
            ].map(section=>(
              <div key={section.title} style={{ ...card({ padding:'16px 18px', background:C.cream }) }}>
                <h4 style={{ fontSize:11, fontWeight:700, color:C.textMuted, textTransform:'uppercase', letterSpacing:0.8, marginBottom:12 }}>{section.title}</h4>
                {section.items.map(([k,v])=>(
                  <div key={k} style={{ ...row(0,'space-between'), padding:'5px 0', borderBottom:`1px solid ${C.border}` }}>
                    <span style={{ fontSize:12, color:C.textSec }}>{k}</span>
                    <span style={{ fontSize:12, fontWeight:600, color:v.startsWith('✗')?C.danger:C.navy }}>{v}</span>
                  </div>
                ))}
              </div>
            ))}
            {!form.training20 && (
              <div style={{ ...row(10), background:C.dangerBg, border:`1px solid ${C.danger}44`, borderRadius:9, padding:'12px 16px' }}>
                <AlertCircle size={16} color={C.danger}/>
                <span style={{ fontSize:12, color:C.danger, fontWeight:600 }}>You must acknowledge the 20% Training Requirement in Step 4 before submitting.</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div style={{ ...row(0,'space-between') }}>
        <button onClick={()=>setStep(s=>Math.max(0,s-1))} disabled={step===0} style={{
          padding:'11px 24px', borderRadius:9, border:`1.5px solid ${C.border}`, background:C.white,
          color:step===0?C.textMuted:C.navy, fontSize:13, fontWeight:700, cursor:step===0?'default':'pointer',
        }}>← Back</button>
        <button
          onClick={()=>{ if(step<STEPS.length-1) setStep(s=>s+1); else if(form.training20) setSubmitted(true); }}
          disabled={step===0&&!form.cohort}
          style={{ padding:'11px 28px', borderRadius:9, border:'none',
            background:step===0&&!form.cohort?C.textMuted:C.navy, color:C.white,
            fontSize:13, fontWeight:700, cursor:step===0&&!form.cohort?'default':'pointer',
            ...row(8,'flex-start'),
          }}>
          {step===STEPS.length-1?'Submit Application':'Continue'} <ArrowRight size={15}/>
        </button>
      </div>
    </div>
  );
}
