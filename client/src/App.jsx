
import { useEffect, useMemo, useState } from 'react'
import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesCombined,
  Search,
  Plus,
  Bell,
  MapPin,
  ExternalLink,
  Pencil,
  Trash2,
  X,
  GraduationCap,
  Clock3,
  CheckCircle2,
  Menu,
} from 'lucide-react'
import './App.css'

const initialApplications = [
  {
    id: 1,
    company: 'Google',
    role: 'Software Engineering Intern',
    location: 'Bangalore',
    status: 'Applied',
    date: '2026-12-15',
    deadline: '2027-01-10',
    type: 'Internship',
    link: '',
    notes: '',
  },
  {
    id: 2,
    company: 'Microsoft',
    role: 'Frontend Developer Intern',
    location: 'Hyderabad',
    status: 'Interview',
    date: '2026-12-12',
    deadline: '2026-12-28',
    type: 'Internship',
    link: '',
    notes: '',
  },
  {
    id: 3,
    company: 'Amazon',
    role: 'Graduate Software Engineer',
    location: 'Chennai',
    status: 'Assessment',
    date: '2026-12-10',
    deadline: '2027-01-05',
    type: 'Graduate role',
    link: '',
    notes: '',
  },
  {
    id: 4,
    company: 'Adobe',
    role: 'Product Engineering Intern',
    location: 'Noida',
    status: 'Wishlist',
    date: '2026-12-18',
    deadline: '',
    type: 'Internship',
    link: '',
    notes: '',
  },
]

const statuses = [
  'Wishlist',
  'Applied',
  'Assessment',
  'Interview',
  'Offer',
  'Rejected',
]

const emptyForm = {
  company: '',
  role: '',
  location: '',
  status: 'Wishlist',
  date: new Date().toISOString().slice(0, 10),
  deadline: '',
  type: 'Internship',
  link: '',
  notes: '',
}

function App() {
  const [applications, setApplications] = useState(() => {
    try {
      const saved = localStorage.getItem('applytrack-applications')
      return saved ? JSON.parse(saved) : initialApplications
    } catch {
      return initialApplications
    }
  })

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [mobileMenu, setMobileMenu] = useState(false)

  useEffect(() => {
    localStorage.setItem(
      'applytrack-applications',
      JSON.stringify(applications),
    )
  }, [applications])

  const stats = useMemo(() => ({
    total: applications.length,
    applied: applications.filter(a => a.status === 'Applied').length,
    interviews: applications.filter(a => a.status === 'Interview').length,
    offers: applications.filter(a => a.status === 'Offer').length,
  }), [applications])

  const filteredApplications = applications.filter(app => {
    const matchesSearch =
      `${app.company} ${app.role} ${app.location}`
        .toLowerCase()
        .includes(search.toLowerCase())

    const matchesStatus = filter === 'All' || app.status === filter
    return matchesSearch && matchesStatus
  })

  function openAddModal() {
    setEditingId(null)
    setForm(emptyForm)
    setShowModal(true)
  }

  function openEditModal(app) {
    setEditingId(app.id)
    setForm({ ...emptyForm, ...app })
    setShowModal(true)
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!form.company.trim() || !form.role.trim()) return

    if (editingId !== null) {
      setApplications(current =>
        current.map(app =>
          app.id === editingId ? { ...form, id: editingId } : app,
        ),
      )
    } else {
      setApplications(current => [
        { ...form, id: Date.now() },
        ...current,
      ])
    }

    setShowModal(false)
    setForm(emptyForm)
    setEditingId(null)
  }

  function deleteApplication(id) {
    if (window.confirm('Delete this application?')) {
      setApplications(current => current.filter(app => app.id !== id))
    }
  }

  const statusClass = status =>
    status.toLowerCase().replaceAll(' ', '-')

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon"><BriefcaseBusiness size={21} /></div>
          <span>apply<span className="brand-highlight">track</span></span>
        </div>

        <div className="sidebar-label">MENU</div>
        <nav className="side-nav">
          <a className="nav-item active" href="#dashboard">
            <LayoutDashboard size={19} /> Dashboard
          </a>
          <a className="nav-item" href="#applications">
            <BriefcaseBusiness size={19} /> My Applications
            <span className="nav-count">{stats.total}</span>
          </a>
          <a className="nav-item" href="#applications">
            <CalendarDays size={19} /> Deadlines
          </a>
          <a className="nav-item" href="#overview">
            <ChartNoAxesCombined size={19} /> Insights
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="tip-card">
            <div className="tip-icon"><GraduationCap size={22} /></div>
            <h4>Small steps, big dreams!</h4>
            <p>Keep applying. Your next opportunity could be just around the corner.</p>
          </div>
          <div className="profile">
            <div className="avatar">D</div>
            <div>
              <strong>My workspace</strong>
              <span>Career journey</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileMenu(!mobileMenu)}>
            <Menu size={22} />
          </button>
          <div>
            <span className="breadcrumb">Workspace / Dashboard</span>
          </div>
          <div className="topbar-right">
            <span className="today-date">
              <CalendarDays size={15} />
              {new Date().toLocaleDateString('en-IN', {
                day: 'numeric', month: 'short', year: 'numeric',
              })}
            </span>
            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
            </button>
            <div className="avatar top-avatar">D</div>
          </div>
        </header>

        <section className="page-content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow">YOUR CAREER JOURNEY ✨</div>
              <h1>Hey there, future achiever!</h1>
              <p className="subtitle">Here's what's happening with your applications.</p>
            </div>
            <button className="primary-button" onClick={openAddModal}>
              <Plus size={18} /> Add application
            </button>
          </div>

          <section className="stats-grid" id="overview">
            <StatCard icon={<BriefcaseBusiness />} label="Total applications" value={stats.total} note="Your opportunities" color="pink" />
            <StatCard icon={<Clock3 />} label="Applications sent" value={stats.applied} note="Waiting for updates" color="peach" />
            <StatCard icon={<CalendarDays />} label="Interviews" value={stats.interviews} note="Keep preparing!" color="purple" />
            <StatCard icon={<CheckCircle2 />} label="Offers received" value={stats.offers} note="Your hard work pays off" color="green" />
          </section>

          <section className="applications-panel" id="applications">
            <div className="panel-heading">
              <div>
                <h2>My applications</h2>
                <p>Keep all your opportunities in one place.</p>
              </div>
              <span className="application-total">{stats.total} tracked</span>
            </div>

            <div className="toolbar">
              <div className="search-box">
                <Search size={18} />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search company or role..."
                />
              </div>
              <select value={filter} onChange={e => setFilter(e.target.value)}>
                <option value="All">All statuses</option>
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            <div className="table-wrap">
              <table className="application-table">
                <thead>
                  <tr>
                    <th>COMPANY & ROLE</th>
                    <th>LOCATION</th>
                    <th>DATE APPLIED</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApplications.map(app => (
                    <tr key={app.id}>
                      <td>
                        <div className="company-cell">
                          <div className="company-logo">
                            {app.company.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <strong>{app.company}</strong>
                            <span>{app.role}</span>
                          </div>
                        </div>
                      </td>
                      <td><span className="location-cell"><MapPin size={14} /> {app.location || 'Not specified'}</span></td>
                      <td>{app.date || '—'}</td>
                      <td>
                        <span className={`status-badge ${statusClass(app.status)}`}>
                          {app.status}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          {app.link && (
                            <a className="table-action" href={app.link} target="_blank" rel="noreferrer" aria-label="Open job link">
                              <ExternalLink size={16} />
                            </a>
                          )}
                          <button className="table-action" onClick={() => openEditModal(app)} aria-label="Edit application">
                            <Pencil size={16} />
                          </button>
                          <button className="table-action delete-action" onClick={() => deleteApplication(app.id)} aria-label="Delete application">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredApplications.length === 0 && (
                    <tr>
                      <td colSpan="5" className="empty-state">
                        <BriefcaseBusiness size={30} />
                        <strong>No applications found</strong>
                        <span>Try another search or add a new application.</span>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="panel-footer">
              Showing {filteredApplications.length} of {stats.total} applications
            </div>
          </section>

          <footer className="footer-note">
            Made with care for your career journey <span>♥</span>
          </footer>
        </section>
      </main>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="application-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <span className="eyebrow">YOUR NEXT OPPORTUNITY</span>
                <h2>{editingId !== null ? 'Edit application' : 'Add application'}</h2>
              </div>
              <button className="icon-button" onClick={() => setShowModal(false)} aria-label="Close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Company name *
                <input required value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="e.g. Google" />
              </label>
              <label>Job role *
                <input required value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder="e.g. Software Developer Intern" />
              </label>
              <label>Location
                <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="e.g. Bangalore / Remote" />
              </label>
              <div className="form-row">
                <label>Status
                  <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                    {statuses.map(status => <option key={status}>{status}</option>)}
                  </select>
                </label>
                <label>Application type
                  <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                    <option>Internship</option>
                    <option>Graduate role</option>
                    <option>Full-time</option>
                    <option>Part-time</option>
                  </select>
                </label>
              </div>
              <div className="form-row">
                <label>Date applied
                  <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                </label>
                <label>Deadline
                  <input type="date" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })} />
                </label>
              </div>
              <label>Job posting link
                <input type="url" value={form.link} onChange={e => setForm({ ...form, link: e.target.value })} placeholder="https://..." />
              </label>
              <label>Notes
                <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Add interview details, reminders or notes..." rows="3" />
              </label>
              <div className="modal-actions">
                <button type="button" className="secondary-button" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="primary-button">
                  <Plus size={17} /> {editingId !== null ? 'Save changes' : 'Save application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

function StatCard({ icon, label, value, note, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      <span className="stat-note">{note}</span>
    </div>
  )
}

export default App
