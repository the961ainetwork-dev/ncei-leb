import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { C, F, row, col } from '../tokens';
import {
  LayoutDashboard, Layers, BookOpen, MapPin, FileText,
  Users, Info, LogOut, Bell, ChevronRight, Menu, X, Network
} from 'lucide-react';

const NAV = [
  { to:'/dashboard',   icon:LayoutDashboard, label:'Dashboard' },
  { to:'/services',    icon:Layers,           label:'Yellow Pages' },
  { to:'/incubator',   icon:BookOpen,         label:'Incubator Apply' },
  { to:'/network',     icon:MapPin,           label:'Ground Network' },
  { to:'/tor',         icon:FileText,         label:'ToR Hub' },
  { to:'/community',   icon:Users,            label:'Community' },
  { to:'/about',       icon:Info,             label:'About NCEI' },
];

export default function Layout({ children }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const W = collapsed ? 64 : 230;

  const handleSignOut = () => { signOut(); navigate('/'); };

  return (
    <div style={{ display:'flex', height:'100vh', background:C.cream, overflow:'hidden' }}>
      {/* Sidebar */}
      <aside style={{
        width: W, flexShrink:0, background:C.navy,
        display:'flex', flexDirection:'column',
        transition:'width .22s cubic-bezier(.22,1,.36,1)', overflow:'hidden',
      }}>
        {/* Logo */}
        <div style={{ padding: collapsed?'20px 14px':'22px 20px', borderBottom:`1px solid ${C.white}12`, ...row(10), flexShrink:0 }}>
          <div style={{ width:34, height:34, borderRadius:8, background:C.gold, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
            <span style={{ fontFamily:F.display, fontSize:18, fontWeight:900, color:C.navy }}>N</span>
          </div>
          {!collapsed && (
            <div style={{ overflow:'hidden' }}>
              <div style={{ fontFamily:F.body, fontSize:13, fontWeight:700, color:C.white, whiteSpace:'nowrap' }}>NCEI Lebanon</div>
              <div style={{ fontFamily:F.mono, fontSize:9, color:`${C.gold}99`, letterSpacing:1.5, whiteSpace:'nowrap' }}>REG. 2220</div>
            </div>
          )}
          <button onClick={()=>setCollapsed(c=>!c)} style={{ marginLeft:'auto', border:'none', background:'transparent', color:`${C.white}66`, cursor:'pointer', padding:0, flexShrink:0, display:'flex' }}>
            {collapsed ? <Menu size={16}/> : <X size={16}/>}
          </button>
        </div>

        {/* Nav */}
        <nav style={{ flex:1, padding:'12px 8px', overflowY:'auto' }}>
          {!collapsed && <p style={{ fontSize:9, fontWeight:700, color:`${C.white}44`, letterSpacing:2, padding:'6px 12px 8px', textTransform:'uppercase' }}>Navigation</p>}
          {NAV.map(n => (
            <NavLink key={n.to} to={n.to} style={({ isActive }) => ({
              display:'flex', alignItems:'center', gap:10, padding: collapsed?'10px 15px':'10px 14px',
              borderRadius:8, marginBottom:2, textDecoration:'none',
              background: isActive ? `${C.gold}22` : 'transparent',
              color: isActive ? C.gold : `${C.white}BB`,
              fontWeight: isActive ? 700 : 400, fontSize:13,
              transition:'background .15s, color .15s', whiteSpace:'nowrap', overflow:'hidden',
            })}>
              <n.icon size={16} style={{ flexShrink:0 }}/>
              {!collapsed && <span>{n.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding: collapsed?'14px 10px':'14px 16px', borderTop:`1px solid ${C.white}12`, flexShrink:0 }}>
          {!collapsed && (
            <div style={{ marginBottom:10 }}>
              <div style={{ fontSize:12, fontWeight:700, color:C.white, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{user?.name}</div>
              <div style={{ fontSize:10, color:`${C.white}66`, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{user?.role} · {user?.org || 'NCEI Member'}</div>
            </div>
          )}
          <button onClick={handleSignOut} style={{
            ...row(8), width:'100%', padding: collapsed?'8px 0':'8px 10px', justifyContent:'center',
            border:`1px solid ${C.white}22`, borderRadius:7, background:'transparent',
            color:`${C.white}77`, fontSize:12, cursor:'pointer',
          }}>
            <LogOut size={14}/> {!collapsed && 'Sign Out'}
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
        {/* Topbar */}
        <header style={{ height:54, background:C.white, borderBottom:`1px solid ${C.border}`, ...row(0,'space-between'), padding:'0 28px', flexShrink:0 }}>
          <div style={{ ...row(6) }}>
            <span style={{ fontSize:12, color:C.textMuted }}>NCEI Portal</span>
            <ChevronRight size={13} color={C.textMuted}/>
          </div>
          <div style={{ ...row(14) }}>
            <div style={{ fontSize:12, color:C.textSec }}>
              <span style={{ fontWeight:700, color:C.navy }}>{user?.name}</span> · {user?.role}
            </div>
            <div style={{ width:32, height:32, borderRadius:8, background:C.navy, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <span style={{ fontSize:12, fontWeight:800, color:C.gold }}>{(user?.name||'U')[0].toUpperCase()}</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex:1, overflowY:'auto', padding:'28px 32px' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
