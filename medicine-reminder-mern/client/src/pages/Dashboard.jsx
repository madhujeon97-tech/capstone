import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Check, Clock3, Edit2, Plus, Trash2, Pill, AlertCircle } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

function getReminderState(medicine, now) {
  if (medicine.status === 'Taken') return 'Taken';
  const due = new Date(`${medicine.date}T${medicine.time}:00`);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dueDay = new Date(due.getFullYear(), due.getMonth(), due.getDate());
  if (dueDay < today) return 'Missed';
  if (dueDay > today || due > now) return 'Upcoming';
  return 'Due Now';
}
function formatDate(value) { return new Date(`${value}T00:00:00`).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}); }
function formatTime(value) { const [h,m]=value.split(':').map(Number); return new Date(2000,0,1,h,m).toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'}); }
export default function Dashboard() {
 const {user}=useAuth(); const [medicines,setMedicines]=useState([]); const [error,setError]=useState(''); const [loading,setLoading]=useState(true); const [now,setNow]=useState(new Date());
 const load=useCallback(async()=>{try{const {data}=await api.get('/medicines');setMedicines(data.medicines);setError('');}catch(err){setError(err.response?.data?.message||'Could not load medicines.');}finally{setLoading(false);}},[]);
 useEffect(()=>{load();const timer=setInterval(()=>setNow(new Date()),30000);return()=>clearInterval(timer);},[load]);
 const items=useMemo(()=>medicines.map(m=>({...m,reminderState:getReminderState(m,now)})),[medicines,now]);
 const counts={due:items.filter(x=>x.reminderState==='Due Now').length,upcoming:items.filter(x=>x.reminderState==='Upcoming').length,missed:items.filter(x=>x.reminderState==='Missed').length,taken:items.filter(x=>x.reminderState==='Taken').length};
 async function markTaken(id){try{await api.patch(`/medicines/${id}/taken`);await load();}catch(err){setError(err.response?.data?.message||'Could not update medicine.');}}
 async function remove(id){if(!window.confirm('Delete this medicine reminder?'))return;try{await api.delete(`/medicines/${id}`);await load();}catch(err){setError(err.response?.data?.message||'Could not delete medicine.');}}
 return <><div className="page-heading"><div><div className="eyebrow">YOUR DAILY OVERVIEW</div><h1>Hello, {user?.name?.split(' ')[0]} <span className="wave">✦</span></h1><p className="muted">Here’s your medicine schedule at a glance.</p></div><Link className="primary-button heading-button" to="/medicines/new"><Plus size={18}/> Add medicine</Link></div>
 <div className="date-banner"><CalendarDays size={19}/><span>{now.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric'})}</span><span className="live-dot"/> <small>Updated automatically</small></div>
 <section className="stats-grid"><Stat icon={<Clock3/>} label="Due now" value={counts.due} tone="orange"/><Stat icon={<CalendarDays/>} label="Upcoming" value={counts.upcoming} tone="blue"/><Stat icon={<AlertCircle/>} label="Missed" value={counts.missed} tone="red"/><Stat icon={<Check/>} label="Taken" value={counts.taken} tone="green"/></section>
 <section className="section-card"><div className="section-title"><div><h2>Today's medicines</h2><p className="muted">Your reminders, arranged by date and time.</p></div><span className="count-pill">{items.length} total</span></div>
 {error&&<div className="alert error">{error}</div>}{loading?<div className="empty-state">Loading your reminders…</div>:items.length===0?<div className="empty-state"><span className="empty-icon"><Pill size={25}/></span><h3>No medicines added yet</h3><p>Start by adding a medicine and its reminder time.</p><Link to="/medicines/new" className="text-link">Add your first medicine <Plus size={15}/></Link></div>:<div className="medicine-list">{items.map(m=><article className="medicine-row" key={m._id}><div className="pill-icon"><Pill size={21}/></div><div className="medicine-info"><h3>{m.medicineName}</h3><p>{m.dosage}{m.notes?` · ${m.notes}`:''}</p><div className="medicine-meta"><span><CalendarDays size={14}/>{formatDate(m.date)}</span><span><Clock3 size={14}/>{formatTime(m.time)}</span></div></div><div className="row-actions"><span className={`status status-${m.reminderState.toLowerCase().replace(' ','-')}`}>{m.reminderState}</span>{m.status!=='Taken'&&<button className="taken-button" onClick={()=>markTaken(m._id)}><Check size={15}/> Taken</button>}<Link className="small-icon" to={`/medicines/${m._id}/edit`} title="Edit"><Edit2 size={16}/></Link><button className="small-icon danger-icon" onClick={()=>remove(m._id)} title="Delete"><Trash2 size={16}/></button></div></article>)}</div>}</section>
 <p className="disclaimer">Reminder labels are shown inside this application only. This learning project does not send email, SMS or push notifications and is not a medical product.</p></>;
}
function Stat({icon,label,value,tone}){return <div className="stat-card"><span className={`stat-icon ${tone}`}>{icon}</span><div><div className="stat-value">{value}</div><div className="stat-label">{label}</div></div></div>;}
