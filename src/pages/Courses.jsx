import { useMemo, useState } from 'react'
import PageHeading from '../components/PageHeading.jsx'
import { courses } from '../data/courses.js'

export default function Courses() {
  const [query, setQuery] = useState('')
  const [semester, setSemester] = useState('All semesters')
  const [branch, setBranch] = useState('All branches')
  const semesters = ['All semesters', ...new Set(courses.map((course) => course.semester))]
  const branches = ['All branches', ...new Set(courses.map((course) => course.branch))]
  const filteredCourses = useMemo(() => {
    const term = query.trim().toLowerCase()
    return courses.filter((course) => {
      const matchesTerm = !term || [course.title, course.code, course.faculty, course.branch].some((value) => value.toLowerCase().includes(term))
      const matchesSemester = semester === 'All semesters' || course.semester === semester
      const matchesBranch = branch === 'All branches' || course.branch === branch || course.branch === 'All branches'
      return matchesTerm && matchesSemester && matchesBranch
    })
  }, [query, semester, branch])

  return (
    <div className="inner-page">
      <PageHeading eyebrow="ACADEMICS / COURSE CATALOGUE" title={<>Curiosity looks<br />good on <em>you.</em></>} description="A peek at the people, ideas and subjects making up your semester." />
      <div className="catalogue-bar">
        <label className="search-field"><span aria-hidden="true">⌕</span><input aria-label="Search courses" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a course, code or faculty..." /></label>
        <label className="filter-field"><span className="filter-label">SEMESTER</span><select aria-label="Filter by semester" value={semester} onChange={(event) => setSemester(event.target.value)}>{semesters.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="filter-field branch-filter"><span className="filter-label">BRANCH</span><select aria-label="Filter by branch" value={branch} onChange={(event) => setBranch(event.target.value)}>{branches.map((item) => <option key={item}>{item}</option>)}</select></label>
      </div>
      <div className="catalogue-summary"><span><strong>{filteredCourses.length.toString().padStart(2, '0')}</strong> COURSES TO EXPLORE</span><span>ACADEMIC YEAR 2025–26 <span className="summary-dot">✳</span></span></div>
      {filteredCourses.length ? (
        <div className="course-grid">
          {filteredCourses.map((course, index) => (
            <article className={`course-card course-${course.accent}`} key={course.code}>
              <div className="course-card-top"><span className="course-code">{course.code}</span><span className="course-index">0{index + 1}</span></div>
              <span className="course-orbit" aria-hidden="true">✳</span>
              <span className="course-branch">{course.branch}</span>
              <h2>{course.title}</h2>
              <div className="course-meta"><span>{course.semester}</span><span>{course.credits} credits</span></div>
              <div className="course-card-bottom"><div className="faculty-avatar">{course.faculty.split(' ').filter((word) => /^[A-Z]/.test(word) && !['Dr.', 'Prof.'].includes(word)).map((word) => word[0]).slice(0, 2).join('')}</div><div className="faculty-info"><span>YOUR FACULTY</span><strong>{course.faculty}</strong></div><span className="schedule-icon">◷</span></div>
              <div className="course-schedule">{course.schedule}</div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state"><span>⌕</span><h2>No courses found just yet.</h2><p>Try a different search or open up your filters to see more.</p><button className="text-button" onClick={() => { setQuery(''); setSemester('All semesters'); setBranch('All branches') }}>Clear all filters <span>↗</span></button></div>
      )}
      <div className="course-footnote"><span>✳</span><p>Course schedules are subject to change. For the latest timetable, visit the Academic Cell or get in touch with your faculty coordinator.</p></div>
    </div>
  )
}
