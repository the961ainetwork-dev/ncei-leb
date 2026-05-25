import { useAuth } from '../AuthContext';
import { C, F, row, col, card } from '../tokens';
import { TrendingUp, Users, Award, BookOpen, AlertCircle, CheckCircle, Clock, ArrowRight } from 'lucide-react';
import { COHORT_PROGRAMS } from '../data';
import { useNavigate } from 'react-router-dom';

function Metric({ label, value, sub, icon:Icon, color }) {
  return (
    <div style={{ ...card({ padding:'20px 22px' }) }}>
      <div style={{ ...row(0,'space-between'), marginBottom:14 }}>
        <span style={{ fontSize:11, fontWeight:700, color:C.textMuted, textTransform:'uppercase', letterSpacing:0.8 }}>{label}</span>
        <div style={{ width:34, height:34, borderRadius:9, background:color+'18', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <Icon size={16} color={color}/>
        </div>
      </div>
      <div style={{ fontFamily:F.display, fontSize:30, fontWeight:900, color:C.navy, letterSpacing:-1 }}>{value}</div>
      {sub && <div style={{ fontSize:12, color:C.textMuted, marginTop:4 }}>{sub}</div>}
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const today = new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});

  const actions = [
    { label:'Complete your incubator application', priority:'high', path:'/incubator', icon:'📋' },
    { label:'Review 20% Training Mandate policy (ToR)', priority:'high', path:'/tor', icon:'📜' },
    { label:'Explore Yellow Pages service providers', priority:'medium', path:'/services', icon:'🗂️' },
    { label:'Find your nearest Ground Network hub', priority:'medium', path:'/network', icon:'📍' },
    { label:'Browse the community & connect with mentors', priority:'low', path:'/community', icon:'👥' },
  ];

  return (
    <div style={{ maxWidth:1050 }}>
      {/* Header */}
      <div style={{ marginBottom:28 }}>
        <p style={{ fontSize:11, color:C.textMuted, fontFamily:F.mono, letterSpacing:1.5, textTransform:'uppercase', marginBottom:6 }}>{today}</p>
        <h1 style={{ fontFamily:F.display, fontSize:28, fontWeight:900, color:C.navy, letterSpacing:-0.8, marginBottom:6 }}>
          Welcome, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p style={{ fontSize:14, color:C.textSec }}>
          Your NCEI portal — manage your incubation journey, access services and connect with Lebanon's innovation ecosystem.
        </p>
      </div>

      {/* Metrics */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:24 }}>
        <Metric label="Active Cohorts" value="3" sub="1 open for applications" icon={BookOpen} color={C.gold}/>
        <Metric label="Service Providers" value="25" sub="Verified in Yellow Pages" icon={Award} color={C.success}/>
        <Metric label="Network Hubs" value="8" sub="6 active across Lebanon" icon={Users} color={C.info}/>
        <Metric label="Training Hours" value="0%" sub="20% target · Not started" icon={TrendingUp} color={C.danger}/>
      </div>

      {/* 3-column grid */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 320px', gap:16 }}>
        {/* Actions */}
        <div style={{ ...card({ padding:'22px 24px' }) }}>
          <h3 style={{ fontSize:11, fontWeight:700, color:C.textMuted, textTransform:'uppercase', letterSpacing:0.8, marginBottom:16 }}>Your Next Steps</h3>
          {actions.map((a,i) => (
            <div key={i} onClick={()=>navigate(a.path)} style={{
              ...row(14), padding:'13px 0', borderBottom: i<actions.length-1?`1px solid ${C.border}`:'', cursor:'pointer',
            }}>
              <span style={{ fontSize:20, flexShrink:0 }}>{a.icon}</span>
              <div style={{ flex:1 }}>
                <p style={{ fontSize:13, fontWeight:600, color:C.navy, marginBottom:2 }}>{a.label}</p>
              </div>
              <span style={{ fontSize:11, fontWeight:700, padding:'3px 9px', borderRadius:20, flexShrink:0,
                background: a.priority==='high'?C.dangerBg:a.priority==='medium'?C.warningBg:C.successBg,
                color: a.priority==='high'?C.danger:a.priority==='medium'?C.warning:C.success,
              }}>{a.priority}</span>
              <ArrowRight size={14} color={C.textMuted}/>
            </div>
          ))}
        </div>

        {/* Cohorts sidebar */}
        <div style={{ ...col(12) }}>
          <div style={{ ...card({ padding:'20px 22px' }) }}>
            <h3 style={{ fontSize:11, fontWeight:700, color:C.textMuted, textTransform:'uppercase', letterSpacing:0.8, marginBottom:16 }}>Active Programmes</h3>
            {COHORT_PROGRAMS.map(p => (
              <div key={p.id} style={{ padding:'12px 0', borderBottom:`1px solid ${C.border}` }}>
                <div style={{ ...row(0,'space-between'), marginBottom:5 }}>
                  <span style={{ fontSize:13, fontWeight:700, color:C.navy }}>{p.title}</span>
                  <span style={{ fontSize:11, fontWeight:700, padding:'2px 8px', borderRadius:10,
                    background: p.status==='open'?C.successBg:p.status==='full'?C.dangerBg:C.warningBg,
                    color: p.status==='open'?C.success:p.status==='full'?C.danger:C.warning,
                  }}>{p.status}</span>
                </div>
                <p style={{ fontSize:11, color:C.textSec, marginBottom:8 }}>{p.focus}</p>
                <div style={{ height:4, background:C.creamDark, borderRadius:2 }}>
                  <div style={{ height:4, borderRadius:2, background:p.status==='full'?C.danger:C.gold, width:`${(p.filled/p.seats)*100}%`, transition:'width .5s' }}/>
                </div>
                <p style={{ fontSize:10, color:C.textMuted, marginTop:4 }}>{p.filled}/{p.seats} seats · Deadline: {p.deadline}</p>
              </div>
            ))}
            <button onClick={()=>navigate('/incubator')} style={{
              width:'100%', marginTop:14, padding:'10px 0', borderRadius:8, border:`1.5px solid ${C.navy}`,
              background:'transparent', color:C.navy, fontSize:13, fontWeight:700, cursor:'pointer',
              ...row(8,'center'),
            }}>
              Apply Now <ArrowRight size={14}/>
            </button>
          </div>

          {/* 20% tracking */}
          <div style={{ ...card({ padding:'20px 22px', background:`${C.gold}10`, border:`1.5px solid ${C.gold}44` }) }}>
            <div style={{ ...row(10), marginBottom:10 }}>
              <span style={{ fontSize:20 }}>🎓</span>
              <h3 style={{ fontSize:13, fontWeight:700, color:C.navy }}>20% Training Tracker</h3>
            </div>
            <div style={{ height:6, background:C.creamDark, borderRadius:3, marginBottom:8 }}>
              <div style={{ height:6, width:'0%', background:C.gold, borderRadius:3 }}/>
            </div>
            <p style={{ fontSize:12, color:C.textSec, lineHeight:1.6 }}>
              You haven't started any training sessions yet. As an NCEI incubatee, 20% of your time must be in structured workshops.
            </p>
            <button onClick={()=>navigate('/incubator')} style={{ marginTop:12, padding:'7px 14px', borderRadius:7, border:`1px solid ${C.gold}`, background:'transparent', color:C.warning, fontSize:12, fontWeight:700, cursor:'pointer' }}>
              View training schedule →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
