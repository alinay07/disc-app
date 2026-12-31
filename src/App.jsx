import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { students } from './students'
import './App.css'

const noFilters = { search: '', major: '', year: '', interests: '' }

function NavBar({page, setPage, likedCount}) {
  return(
    <header className="navbar">
      <span className="logo">Wildcat Connect</span>
      <nav className = "nav-links" aria-label="Main navigation">
        <button className={page === 'explore' ? 'active' : ''} onClick={() => setPage('explore')}>Explore</button>
        <button className={page === 'connections' ? 'active' : ''} onClick={() => setPage('connections')}>Matches ({likedCount})</button>
        <button className={page === 'profile' ? 'active' : ''} onClick={() => setPage('profile')}>Profile</button>
      </nav>
    </header>
  )
}

function FilterBar({filters, setFilters}) {
  return(
    <div className="filter-wrap">
      <div className="filter-bar">
        <input className="filter-field" type="search" placeholder="Search" aria-label="Search students" value={filters.search} onChange={(event) => setFilters({...filters, search: event.target.value})}/>
        <select className="filter-field" aria-label="Filter by major" value={filters.major} onChange={(event) => setFilters({...filters, major: event.target.value})}>
          <option value="">Major</option>
          <option value="CS">CS</option>
          <option value="Econ">Econ</option>
          <option value="Biology">Biology</option>
          <option value="Music">Music</option>
          <option value="Physics">Physics</option>
        </select>
        <select className="filter-field" aria-label="Filter by graduation year" value={filters.year} onChange={(event) => setFilters({...filters, year: event.target.value})}>
          <option value="">Graduation Year</option>
          <option value="2027">2027</option>
          <option value="2028">2028</option>
          <option value="2029">2029</option>
        </select>
        <select className="filter-field" aria-label="Filter by interests" value={filters.interests} onChange={(event) => setFilters({...filters, interests: event.target.value})}>
          <option value="">Interests</option>
          <option value="Coding">Coding</option>
          <option value="Coffee">Coffee</option>
          <option value="Basketball">Basketball</option>
          <option value="Food">Food</option>
          <option value="Study">Study</option>
          <option value="Cooking">Cooking</option>
          <option value="Music">Music</option>
          <option value="Concert">Concert</option>
          <option value="Board games">Board games</option>
        </select>
        <button className="btn-apply" onClick={() => setFilters(noFilters)}>Clear Filters</button>
      </div>
    </div>
  )
}

function ProfileCard({student, isLiked, onLike}) {
  return(
    <article className="profile-card">
      <div className="card-cover">
        <span className="match-badge">{student.match}% Match</span>
        <div className="card-avatar" aria-hidden="true"></div>
      </div>
      <div className="card-body">
        <h2 className="card-name">{student.name}</h2>
         <p className="card-meta">{student.major} · Class of {student.year}</p>
         <p className="card-bio">{student.bio}</p>
         <div className="tag-row">
          {student.interests.map((interest) => (
            <span className="tag" key={interest}>{interest}</span>
          ))}
        </div>
        <button className={isLiked ? 'btn-heart liked' : 'btn-heart'} onClick={onLike}>{isLiked ? '♥ Liked' : '♡ Like'}</button>
      </div>
    </article>
  )
}

function App() {
  const [page, setPage] = useState('explore')
  const [filters, setFilters] = useState(noFilters)
  const [likedIds, setLikedIds] = useState([])

  useEffect(() => {console.log('Liked student ids:', likedIds)}, [likedIds])
  function toggleLike(id) {if (likedIds.includes(id)) {setLikedIds(likedIds.filter((likedId) => likedId !== id))} else {setLikedIds([...likedIds, id])}}
  function matchesFilters(student) {
    return (
      student.name.toLowerCase().includes(filters.search.toLowerCase()) &&
      (filters.major === '' || student.major === filters.major) &&
      (filters.year === '' || student.year === filters.year) &&
      (filters.interests === '' || student.interests.includes(filters.interests))
    )
  }
  let shownStudents = []
  let title = 'Profile page coming soon'
  if (page === 'explore') {
    shownStudents = students.filter(matchesFilters)
    title = 'Students waiting to connect: ' + shownStudents.length
  }
  if (page === 'connections') {
    shownStudents = students.filter((student) => likedIds.includes(student.id))
    title = 'Students you liked: ' + shownStudents.length
  }
  return(
    <div>
      <NavBar page={page} setPage={setPage} likedCount={likedIds.length}/>
      {page === 'explore' && <FilterBar filters={filters} setFilters={setFilters}/>}
      <main className="explore">
        <h1 className="section-title">{title}</h1>
        <div className="profile-grid">
          {shownStudents.map((student) => (
            <ProfileCard key={student.id} student={student} isLiked={likedIds.includes(student.id)} onLike={() => toggleLike(student.id)}/>
          ))}
        </div>
      </main>
      <footer className="footer">
        <span className="logo">Wildcat Connect</span>
      </footer>
    </div>
  )
}

export default App
