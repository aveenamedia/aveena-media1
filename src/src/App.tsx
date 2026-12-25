
import { useState } from 'react'

type Member = {
  id: number
  name: string
  username: string
  role: string
  status: 'Online' | 'Offline'
  points: number
}

type Job = {
  id: number
  title: string
  category: string
  member: string
  status: string
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [members, setMembers] = useState<Member[]>([])
  const [jobs, setJobs] = useState<Job[]>([])
  const [name, setName] = useState('')
  const [role, setRole] = useState('Dubbing')
  const [jobTitle, setJobTitle] = useState('')
  const [selectedMember, setSelectedMember] = useState('')

  const addMember = () => {
    if (!name.trim()) return
    setMembers([...members, {
      id: Date.now(),
      name,
      username: name.toLowerCase().replaceAll(' ', ''),
      role,
      status: 'Offline',
      points: 0
    }])
    setName('')
  }

  const addJob = () => {
    if (!jobTitle.trim() || !selectedMember) return
    setJobs([...jobs, {
      id: Date.now(),
      title: jobTitle,
      category: role,
      member: selectedMember,
      status: 'La diray'
    }])
    setJobTitle('')
  }

  if (!loggedIn) {
    return (
      <main className="login-page">
        <div className="login-card">
          <h1>AVEENA <span>MEDIA</span></h1>
          <p>OFFICIAL TEAM PORTAL</p>
          <h2>Ku soo dhowow</h2>
          <input
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <button onClick={() => alert('Login-ka dhabta ah wuxuu u baahan yahay Supabase.')}>
            Soo gal
          </button>
          <small>© AVEENA MEDIA</small>
        </div>
      </main>
    )
  }

  return (
    <main className="dashboard">
      <header>
        <h1>AVEENA <span>MEDIA</span></h1>
        <button onClick={() => setLoggedIn(false)}>Ka bax</button>
      </header>

      <section className="welcome">
        <p>OFFICIAL TEAM MANAGEMENT</p>
        <h2>Maamulka kooxda</h2>
        <p>Maamul xubnaha, shaqooyinka iyo dhibcaha.</p>
      </section>

      <section className="stats">
        <div><h2>{members.length}</h2><p>Xubnaha</p></div>
        <div><h2>{members.filter(m => m.status === 'Online').length}</h2><p>Online</p></div>
        <div><h2>{jobs.length}</h2><p>Shaqooyinka</p></div>
      </section>

      <section className="panel">
        <h2>Ku dar xubin cusub</h2>
        <input
          placeholder="Magaca xubinta"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <select value={role} onChange={e => setRole(e.target.value)}>
          <option>Dubbing</option>
          <option>Editing</option>
          <option>Voice Actor</option>
          <option>Manager</option>
        </select>
        <button onClick={addMember}>Ku dar xubin</button>
      </section>

      <section className="panel">
        <h2>U dir shaqo</h2>
        <input
          placeholder="Magaca shaqada"
          value={jobTitle}
          onChange={e => setJobTitle(e.target.value)}
        />
        <select
          value={selectedMember}
          onChange={e => setSelectedMember(e.target.value)}
        >
          <option value="">Dooro xubin</option>
          {members.map(member => (
            <option key={member.id} value={member.name}>
              {member.name}
            </option>
          ))}
        </select>
        <button onClick={addJob}>Dir shaqada</button>
      </section>

      <section className="panel">
        <h2>Xubnaha kooxda</h2>
        {members.length === 0 && <p>Weli xubin lama darin.</p>}
        {members.map(member => (
          <article className="member" key={member.id}>
            <div>
              <strong>{member.name}</strong>
              <p>{member.role} · {member.username}</p>
              <small>{member.status}</small>
            </div>
            <strong>{member.points} dhibcood</strong>
          </article>
        ))}
      </section>

      <section className="panel">
        <h2>Shaqooyinka</h2>
        {jobs.length === 0 && <p>Weli shaqo lama dirin.</p>}
        {jobs.map(job => (
          <article className="member" key={job.id}>
            <div>
              <strong>{job.title}</strong>
              <p>{job.category} · {job.member}</p>
            </div>
            <small>{job.status}</small>
          </article>
        ))}
      </section>

      <footer>AVEENA MEDIA © 2026</footer>
    </main>
  )
}
