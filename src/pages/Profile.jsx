import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import { useStudent } from '../context/StudentContext.jsx'

export default function Profile() {
  const { student, isRegistered, resetStudent } = useStudent()
  const initials = student.fullName.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()
  return (
    <div className="inner-page">
      <PageHeading eyebrow="STUDENT SERVICES / MY PROFILE" title="Your corner of campus." description="The details that make this community feel a little more like yours." >
        <Link to="/register" className="button button-dark profile-edit-button">Edit profile <span aria-hidden="true">↗</span></Link>
      </PageHeading>
      {!isRegistered && <div className="sample-notice"><span>✳</span> You’re viewing a sample student profile. Add your details to make it yours.</div>}
      <section className="profile-hero-card">
        <div className="profile-hero-main"><div className="profile-avatar">{initials}<span className="avatar-spark">✳</span></div><div className="profile-name-group"><span className="eyebrow">{isRegistered ? 'REGISTERED STUDENT' : 'SAMPLE STUDENT PROFILE'}</span><h2>{student.fullName}</h2><p>{student.course} <span>·</span> {student.semester}</p></div></div>
        <div className="profile-roll"><span>ROLL NUMBER / USN</span><strong>{student.rollNumber || 'Not added yet'}</strong></div>
        <span className="profile-watermark">BV</span>
      </section>
      <div className="profile-content-grid">
        <section className="profile-panel">
          <div className="panel-heading"><div><span className="eyebrow">THE IMPORTANT DETAILS</span><h2>About you</h2></div><span className="panel-mark">01</span></div>
          <div className="profile-details">
            <ProfileDetail label="Email address" value={student.email} />
            <ProfileDetail label="Mobile number" value={student.phone ? `+91 ${student.phone}` : 'Not added yet'} />
            <ProfileDetail label="Course / branch" value={student.course} />
            <ProfileDetail label="Current semester" value={student.semester} />
            <ProfileDetail label="ABC ID" value={student.abcId || 'Not added'} />
            <ProfileDetail label="Mailing address" value={`${student.address}, ${student.city}, ${student.state} ${student.pincode}`} />
          </div>
          {isRegistered && <div className="profile-reset-row"><button type="button" className="text-button reset-button" onClick={() => { if (window.confirm('Reset your saved profile and return to the sample student?')) resetStudent() }}>Reset to sample profile</button><span>Details saved on this device</span></div>}
        </section>
        <aside className="profile-side">
          <div className="semester-card"><span className="eyebrow">CURRENTLY IN</span><span className="semester-big">{student.semester?.replace('Semester ', '0') || '—'}<span>SEM</span></span><strong>{student.course}</strong><p>One class, one idea, one day at a time.</p><Link to="/courses">Find your courses <span>↗</span></Link></div>
          <div className="support-card"><span className="support-asterisk">✳</span><span className="eyebrow">WE’RE HERE FOR YOU</span><h3>Need a hand<br />with something?</h3><p>Your campus support team is just a message away.</p><Link to="/contact">Contact student support <span>↗</span></Link></div>
        </aside>
      </div>
    </div>
  )
}

function ProfileDetail({ label, value }) {
  return <div className="profile-detail"><span>{label}</span><strong>{value || 'Not added yet'}</strong></div>
}
