import { Link } from 'react-router-dom'
import { useStudent } from '../context/StudentContext.jsx'
import { courses } from '../data/courses.js'

const features = [
  { icon: '01', title: 'Your journey, in one place', text: 'Keep your student details up to date and find the services you need without the campus runaround.', link: '/profile', label: 'View your profile' },
  { icon: '02', title: 'A semester that makes sense', text: 'Explore your subjects, credit hours and faculty — everything you need to plan your week.', link: '/courses', label: 'Explore courses' },
  { icon: '03', title: 'Real people, ready to help', text: 'From academic guidance to scholarship questions, our campus team is here for you.', link: '/contact', label: 'Talk to our team' },
]

export default function Home() {
  const { student, isRegistered } = useStudent()
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <div className="hero-kicker"><span className="kicker-line" /> YOUR CAMPUS, CONNECTED</div>
          <h1>A brighter future<br />starts <span>right here.</span></h1>
          <p className="hero-description">Welcome to your student portal — the little things, the big milestones, and everything in between, all in one place.</p>
          <div className="hero-actions">
            <Link to={isRegistered ? '/profile' : '/register'} className="button button-primary">{isRegistered ? 'Go to my profile' : 'Complete your registration'} <span aria-hidden="true">↗</span></Link>
            <Link to="/courses" className="text-link">Explore courses <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-note"><span className="note-avatar">BV</span><span>A community of curious minds<br /><strong>Since 1998 · Bengaluru, India</strong></span></div>
        </div>
        <div className="hero-art" aria-label="Illustration of the campus">
          <div className="art-sun" />
          <div className="art-ring art-ring-one" />
          <div className="art-ring art-ring-two" />
          <div className="art-label"><span>✳</span> LEARN WITH PURPOSE</div>
          <div className="art-card">
            <div className="art-building">
              <div className="building-roof" />
              <div className="building-top"><span /><span /><span /></div>
              <div className="building-columns"><i /><i /><i /><i /><i /></div>
              <div className="building-base" />
            </div>
            <div className="art-ground"><span /><span /><span /><span /><span /><span /></div>
            <div className="art-card-caption"><span className="caption-dot" /> A place to find your way</div>
          </div>
          <div className="art-side-note"><span>12°58' N</span><span>77°35' E</span><span className="side-note-rule" /> BENGALURU</div>
          <span className="art-star star-one">✳</span><span className="art-star star-two">✳</span>
        </div>
      </section>

      <section className="welcome-strip">
        <div className="welcome-message">
          <span className="welcome-icon">✦</span>
          <div><strong>{isRegistered ? `Namaste, ${student.fullName.split(' ')[0]}!` : `Namaste, ${student.fullName.split(' ')[0]}!`}</strong><span>Your next chapter is looking good. Let’s make this semester count.</span></div>
        </div>
        <div className="welcome-meta"><span className="semester-dot" /> {student.semester} <span className="meta-divider">/</span> {student.course}</div>
      </section>

      <section className="home-section">
        <div className="section-topline"><span className="eyebrow">THE STUDENT DESK</span><span className="section-index">01 — 03</span></div>
        <div className="section-heading-row"><h2>Everything you need<br />for the <em>journey ahead.</em></h2><p>Less time finding things.<br />More time finding your thing.</p></div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-number">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <Link to={feature.link} className="feature-link">{feature.label} <span aria-hidden="true">↗</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="home-bottom">
        <div className="bottom-copy"><span className="eyebrow">A LITTLE HEAD START</span><h2>Good things are<br />happening <em>on campus.</em></h2><p>New semester, new ideas. Take a peek at the classes shaping what comes next.</p><Link to="/courses" className="button button-dark">See your courses <span aria-hidden="true">↗</span></Link></div>
        <div className="bottom-course-list"><div className="course-list-head"><span>IN THE CLASSROOM</span><span>THIS SEMESTER</span></div>
          {courses.slice(0, 3).map((course, index) => (
            <div className="home-course-row" key={course.code}><span className="home-course-index">0{index + 1}</span><div><strong>{course.title}</strong><small>{course.code} <span>·</span> {course.faculty}</small></div><span className="home-course-arrow">↗</span></div>
          ))}
        </div>
      </section>
    </>
  )
}
