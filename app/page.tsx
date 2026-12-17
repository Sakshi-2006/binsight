'use client'

import { useMemo, useState } from 'react'
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Download,
  MapPin,
  Menu,
  MoreHorizontal,
  RefreshCw,
  Search,
  Settings2,
  Signal,
  Trash2,
  Truck,
  Wifi,
  X,
} from 'lucide-react'

type Bin = { id: string; place: string; zone: string; level: number; status: 'Critical' | 'Attention' | 'Healthy'; updated: string; battery: number }

const startingBins: Bin[] = [
  { id: 'BIN-204', place: 'North Library', zone: 'North Campus', level: 96, status: 'Critical', updated: '2 min ago', battery: 84 },
  { id: 'BIN-118', place: 'Student Union', zone: 'Central Campus', level: 88, status: 'Critical', updated: '4 min ago', battery: 71 },
  { id: 'BIN-309', place: 'Science Building', zone: 'East Campus', level: 76, status: 'Attention', updated: '5 min ago', battery: 92 },
  { id: 'BIN-087', place: 'West Parking', zone: 'West Campus', level: 64, status: 'Attention', updated: '8 min ago', battery: 63 },
  { id: 'BIN-156', place: 'Arts Quad', zone: 'Central Campus', level: 42, status: 'Healthy', updated: '11 min ago', battery: 88 },
  { id: 'BIN-271', place: 'Athletics Center', zone: 'South Campus', level: 31, status: 'Healthy', updated: '13 min ago', battery: 56 },
]

const activity = [38, 52, 41, 66, 58, 77, 68, 84, 72, 91, 64, 78, 53, 69, 48, 61, 42, 57, 35, 49, 30, 45, 34, 54]

function IconButton({ label, children, onClick }: { label: string; children: React.ReactNode; onClick?: () => void }) {
  return <button className="icon-button" aria-label={label} onClick={onClick}>{children}</button>
}

export default function Page() {
  const [bins, setBins] = useState(startingBins)
  const [filter, setFilter] = useState('All bins')
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState('')
  const [range, setRange] = useState('Today')
  const [mobileNav, setMobileNav] = useState(false)
  const filteredBins = useMemo(() => bins.filter((bin) => (filter === 'All bins' || bin.status === filter) && `${bin.id} ${bin.place} ${bin.zone}`.toLowerCase().includes(query.toLowerCase())), [bins, filter, query])
  const criticalCount = bins.filter((bin) => bin.status === 'Critical').length
  const average = Math.round(bins.reduce((sum, bin) => sum + bin.level, 0) / bins.length)

  function acknowledge(id: string) {
    const bin = bins.find((item) => item.id === id)
    setBins((current) => current.map((item) => item.id === id ? { ...item, status: 'Attention' } : item))
    setNotice(`${id} alert acknowledged${bin ? ` · ${bin.place}` : ''}`)
    window.setTimeout(() => setNotice(''), 3000)
  }

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <div className="brand"><div className="brand-mark"><Trash2 size={19} strokeWidth={2.2} /></div><div><strong>Groundwork</strong><span>WASTE OPERATIONS</span></div><IconButton label="Close navigation" onClick={() => setMobileNav(false)}><X size={18} /></IconButton></div>
        <div className="workspace-label">WORKSPACE</div>
        <button className="campus-select"><span className="campus-dot"/><span>Northfield University</span><ChevronDown size={15}/></button>
        <div className="nav-label">OVERVIEW</div>
        <nav className="nav-links" aria-label="Main navigation">
          <button className="nav-item active"><Activity size={17}/><span>Operations</span><span className="nav-count">{bins.length}</span></button>
          <button className="nav-item" onClick={() => { setFilter('Critical'); document.getElementById('bins')?.scrollIntoView({ behavior: 'smooth' }) }}><AlertTriangle size={17}/><span>Needs attention</span><span className="nav-count alert-count">{criticalCount}</span></button>
          <button className="nav-item" onClick={() => setNotice('Collection routes are up to date')}><Truck size={17}/><span>Collection routes</span></button>
          <button className="nav-item" onClick={() => setNotice('Reports are being prepared')}><Activity size={17}/><span>Analytics</span></button>
        </nav>
        <div className="nav-label devices-label">NETWORK</div>
        <div className="network-status"><span className="pulse-dot"/><span>Network operational</span><small>6 / 6 online</small></div>
        <div className="sidebar-bottom"><div className="support-card"><div className="support-icon"><CircleHelp size={16}/></div><div><b>Need a hand?</b><span>Visit the field guide</span></div><ChevronDown size={14}/></div><button className="profile"><span className="avatar">JM</span><span className="profile-copy"><b>Jordan Miller</b><small>Facilities manager</small></span><MoreHorizontal size={19}/></button></div>
      </aside>

      {mobileNav && <button className="nav-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}
      <section className="main-column">
        <header className="topbar"><div className="breadcrumb"><button className="mobile-menu" aria-label="Open navigation" onClick={() => setMobileNav(true)}><Menu size={20}/></button><span>Northfield University</span><span className="crumb-slash">/</span><b>Operations</b></div><div className="top-actions"><div className="live-indicator"><span className="pulse-dot"/>Live data</div><span className="top-divider"/><IconButton label="Search" onClick={() => document.getElementById('bin-search')?.focus()}><Search size={18}/></IconButton><IconButton label="Notifications" onClick={() => setNotice(`${criticalCount} bins need collection attention`)}><Bell size={18}/><i className="notification-dot"/></IconButton><span className="avatar top-avatar">JM</span></div></header>
        <div className="content">
          <div className="page-heading"><div><div className="eyebrow">MONDAY, OCTOBER 21, 2024 <span className="eyebrow-sep">/</span> SHIFT 01</div><h1>Operations overview</h1><p>A clear view of your campus waste network.</p></div><div className="heading-actions"><button className="outline-button" onClick={() => setNotice('Latest sensor readings received')}><RefreshCw size={15}/>Refresh</button><button className="primary-button" onClick={() => setNotice('Collection report exported')}><Download size={15}/>Export report</button></div></div>

          <div className="stats-grid">
            <article className="stat-card"><div className="stat-top"><span>Connected bins</span><span className="stat-icon"><Wifi size={16}/></span></div><div className="stat-value">{bins.length}<span className="stat-unit">/ 8</span></div><div className="stat-foot"><span className="status-good"><span className="tiny-dot"/>All sensors reporting</span></div><div className="mini-bars" aria-hidden="true">{[35,54,42,66,52,79,61,88,68,82,72,95].map((height, i) => <i key={i} style={{ height: `${height}%` }}/>)}</div></article>
            <article className="stat-card"><div className="stat-top"><span>Average fill level</span><span className="stat-icon"><Activity size={16}/></span></div><div className="stat-value">{average}<span className="stat-unit">%</span></div><div className="stat-foot"><span className="trend-down"><ArrowDownRight size={14}/> 8.2%</span><span className="muted-copy">vs. last week</span></div><div className="mini-bars" aria-hidden="true">{[76,68,82,56,72,48,62,42,57,38,52,35].map((height, i) => <i key={i} style={{ height: `${height}%` }}/>)}</div></article>
            <article className="stat-card attention-stat"><div className="stat-top"><span>Require collection</span><span className="stat-icon warning-icon"><AlertTriangle size={16}/></span></div><div className="stat-value">{criticalCount}<span className="stat-unit"> bins</span></div><div className="stat-foot"><span className="warning-copy"><span className="warning-dot"/>Threshold above 80%</span></div><div className="mini-bars warning-bars" aria-hidden="true">{[30,42,34,58,45,62,48,70,55,78,66,92].map((height, i) => <i key={i} style={{ height: `${height}%` }}/>)}</div></article>
            <article className="stat-card"><div className="stat-top"><span>Collections today</span><span className="stat-icon"><Truck size={16}/></span></div><div className="stat-value">14<span className="stat-unit">/ 18</span></div><div className="stat-foot"><span className="trend-up"><ArrowUpRight size={14}/> 3 completed</span><span className="muted-copy">since 8:00 AM</span></div><div className="collection-progress"><span/></div></article>
          </div>

          <div className="middle-grid">
            <section className="panel trend-panel"><div className="panel-heading"><div><h2>Fill activity</h2><p>Average bin capacity over time</p></div><label className="select-wrap"><span className="sr-only">Time range</span><select value={range} onChange={(event) => setRange(event.target.value)}><option>Today</option><option>7 days</option><option>30 days</option></select><ChevronDown size={14}/></label></div><div className="chart-legend"><span><i className="legend-green"/>Campus average</span><span className="chart-value">{average}% <small>current</small></span></div><div className="chart-area"><div className="chart-grid"><span>100%</span><span>75%</span><span>50%</span><span>25%</span></div><div className="bar-chart" role="img" aria-label={`Bin fill activity, ${range.toLowerCase()}; current average ${average} percent`}>{activity.map((height, i) => <span key={i} className={height >= 80 ? 'bar hot' : ''} style={{ height: `${height}%` }} title={`${height}%`} />)}</div></div><div className="chart-labels"><span>8 AM</span><span>10 AM</span><span>12 PM</span><span>2 PM</span><span>4 PM</span><span>6 PM</span></div></section>
            <section className="panel alert-panel"><div className="panel-heading"><div><h2>Priority alerts</h2><p>Bins approaching capacity</p></div><span className="alert-total">{criticalCount} active</span></div><div className="alert-list">{bins.filter((bin) => bin.status === 'Critical').slice(0, 3).map((bin) => <div className="alert-row" key={bin.id}><span className="alert-symbol"><AlertTriangle size={16}/></span><div className="alert-text"><b>{bin.place}</b><span>{bin.id} <i>·</i> {bin.level}% full</span></div><button className="ack-button" onClick={() => acknowledge(bin.id)} aria-label={`Acknowledge alert for ${bin.id}`}><Check size={15}/></button></div>)}{criticalCount === 0 && <div className="all-clear"><Check size={18}/>No urgent alerts</div>}</div><button className="text-link" onClick={() => { setFilter('Critical'); document.getElementById('bins')?.scrollIntoView({ behavior: 'smooth' }) }}>View all alerts <ArrowUpRight size={14}/></button></section>
          </div>

          <section className="panel bins-panel" id="bins"><div className="panel-heading bins-heading"><div><h2>Bin network</h2><p>Live status across campus locations</p></div><div className="table-actions"><label className="search-box"><Search size={15}/><input id="bin-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search bins" aria-label="Search bins"/></label><label className="select-wrap filter-select"><span className="sr-only">Filter bins by status</span><select value={filter} onChange={(event) => setFilter(event.target.value)}><option>All bins</option><option>Critical</option><option>Attention</option><option>Healthy</option></select><ChevronDown size={14}/></label><IconButton label="Table settings" onClick={() => setNotice('Showing all sensor data')}><Settings2 size={17}/></IconButton></div></div>
            <div className="table-scroll"><table><thead><tr><th>BIN / LOCATION</th><th>FILL LEVEL</th><th>STATUS</th><th>LAST UPDATE</th><th>BATTERY</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{filteredBins.map((bin) => <tr key={bin.id}><td><div className="bin-cell"><span className={`bin-marker ${bin.status.toLowerCase()}`}><MapPin size={15}/></span><span><b>{bin.place}</b><small>{bin.id} <i>·</i> {bin.zone}</small></span></div></td><td><div className="fill-cell"><div className="fill-track"><span className={bin.status.toLowerCase()} style={{ width: `${bin.level}%` }}/></div><b>{bin.level}%</b></div></td><td><span className={`status-pill ${bin.status.toLowerCase()}`}><i/>{bin.status}</span></td><td className="updated-cell"><Clock3 size={13}/>{bin.updated}</td><td><span className="battery-cell"><span className="battery-track"><i style={{ width: `${bin.battery}%` }}/></span>{bin.battery}%</span></td><td><button className="row-action" aria-label={`More actions for ${bin.id}`} onClick={() => setNotice(`${bin.id} · ${bin.place} · Sensor online`)}><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table>{filteredBins.length === 0 && <div className="empty-state">No bins match that search.</div>}</div><div className="table-footer"><span>Showing <b>{filteredBins.length}</b> of <b>{bins.length}</b> bins</span><span><Signal size={13}/>Updated just now</span></div>
          </section>
          <footer className="page-footer"><span><span className="pulse-dot"/>System operational</span><span>Sensor sync <b>every 5 min</b><i>·</i> Last synced 10:42 AM</span></footer>
        </div>
      </section>
      {notice && <div className="toast" role="status"><Check size={16}/>{notice}<button onClick={() => setNotice('')} aria-label="Dismiss notification"><X size={15}/></button></div>}
    </main>
  )
}
