import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import { useStudent } from '../context/StudentContext.jsx'
import { branches, semesters, statesAndCities } from '../data/student.js'

const emptyForm = {
  fullName: '', email: '', phone: '', rollNumber: '', course: '',
  semester: '', city: '', state: '', pincode: '', address: '', abcId: '',
}

export default function Registration() {
  const { student, isRegistered, saveStudent } = useStudent()
  const [form, setForm] = useState(isRegistered ? student : emptyForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const cities = form.state ? statesAndCities[form.state] || [] : []

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value, ...(name === 'state' ? { city: '' } : {}) }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSubmitted(false)
  }

  function validate() {
    const nextErrors = {}
    if (form.fullName.trim().length < 2) nextErrors.fullName = 'Please enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.'
    if (!form.rollNumber.trim()) nextErrors.rollNumber = 'Your roll number or USN is required.'
    if (!form.course) nextErrors.course = 'Please choose your course.'
    if (!form.semester) nextErrors.semester = 'Please choose your current semester.'
    if (!form.address.trim()) nextErrors.address = 'Please enter your street address.'
    if (!form.state) nextErrors.state = 'Please choose your state or region.'
    if (!form.city) nextErrors.city = 'Please choose your city.'
    if (!/^\d{6}$/.test(form.pincode)) nextErrors.pincode = 'Enter a valid 6-digit PIN code.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!validate()) {
      setSubmitted(false)
      document.querySelector('.field-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    saveStudent({ ...form, phone: form.phone.replace(/\s/g, '') })
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="inner-page">
      <PageHeading eyebrow="STUDENT SERVICES / REGISTRATION" title="Your story starts here." description="A few details, and we’ll make sure your campus experience feels like yours." />
      {submitted && (
        <section className="confirmation-card" role="status">
          <span className="confirmation-icon">✓</span>
          <div><span className="eyebrow">YOU’RE ALL SET</span><h2>Welcome to the community, {student.fullName.split(' ')[0]}.</h2><p>Your details have been saved on this device. Your student profile is ready whenever you are.</p></div>
          <Link className="button button-dark" to="/profile">View my profile <span aria-hidden="true">↗</span></Link>
        </section>
      )}
      <div className="form-page-grid">
        <form className="portal-form" onSubmit={handleSubmit} noValidate>
          <div className="form-section">
            <div className="form-section-title"><span>01</span><div><h2>The essentials</h2><p>How should we know you?</p></div></div>
            <div className="form-fields">
              <label className="form-field"><span>Full name <b>*</b></span><input name="fullName" value={form.fullName} onChange={updateField} placeholder="e.g. Ananya Nair" autoComplete="name" />{errors.fullName && <small className="field-error">{errors.fullName}</small>}</label>
              <label className="form-field"><span>Email address <b>*</b></span><input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" autoComplete="email" />{errors.email && <small className="field-error">{errors.email}</small>}</label>
              <label className="form-field"><span>Mobile number <b>*</b></span><div className="phone-input"><span>+91</span><input name="phone" type="tel" inputMode="numeric" value={form.phone} onChange={updateField} placeholder="98765 43210" autoComplete="tel-national" /></div>{errors.phone && <small className="field-error">{errors.phone}</small>}</label>
              <label className="form-field"><span>Roll number / USN <b>*</b></span><input name="rollNumber" value={form.rollNumber} onChange={updateField} placeholder="e.g. 1MV23CS042" />{errors.rollNumber && <small className="field-error">{errors.rollNumber}</small>}</label>
            </div>
          </div>
          <div className="form-section">
            <div className="form-section-title"><span>02</span><div><h2>Campus & course</h2><p>Tell us what you’re studying.</p></div></div>
            <div className="form-fields">
              <label className="form-field"><span>Course / branch <b>*</b></span><select name="course" value={form.course} onChange={updateField}><option value="">Select your course</option>{branches.map((branch) => <option key={branch}>{branch}</option>)}</select>{errors.course && <small className="field-error">{errors.course}</small>}</label>
              <label className="form-field"><span>Current semester <b>*</b></span><select name="semester" value={form.semester} onChange={updateField}><option value="">Select semester</option>{semesters.map((semester) => <option key={semester}>{semester}</option>)}</select>{errors.semester && <small className="field-error">{errors.semester}</small>}</label>
              <label className="form-field form-field-wide"><span>ABC ID <small className="optional-label">OPTIONAL · ACADEMIC BANK OF CREDITS</small></span><input name="abcId" value={form.abcId} onChange={updateField} placeholder="Your 12-digit ABC ID, if available" inputMode="numeric" /></label>
            </div>
          </div>
          <div className="form-section">
            <div className="form-section-title"><span>03</span><div><h2>Where to find you</h2><p>Your current address in India.</p></div></div>
            <div className="form-fields">
              <label className="form-field form-field-wide"><span>Street address <b>*</b></span><input name="address" value={form.address} onChange={updateField} placeholder="House number, street, locality" autoComplete="street-address" />{errors.address && <small className="field-error">{errors.address}</small>}</label>
              <label className="form-field"><span>State / region <b>*</b></span><select name="state" value={form.state} onChange={updateField}><option value="">Select state</option>{Object.keys(statesAndCities).map((state) => <option key={state}>{state}</option>)}</select>{errors.state && <small className="field-error">{errors.state}</small>}</label>
              <label className="form-field"><span>City <b>*</b></span><select name="city" value={form.city} onChange={updateField} disabled={!form.state}><option value="">Select city</option>{cities.map((city) => <option key={city}>{city}</option>)}</select>{errors.city && <small className="field-error">{errors.city}</small>}</label>
              <label className="form-field"><span>PIN code <b>*</b></span><input name="pincode" value={form.pincode} onChange={updateField} placeholder="6-digit PIN code" inputMode="numeric" autoComplete="postal-code" />{errors.pincode && <small className="field-error">{errors.pincode}</small>}</label>
            </div>
          </div>
          <div className="form-actions"><span><b>*</b> Required fields · Your details stay on this device.</span><button className="button button-dark" type="submit">{isRegistered ? 'Save changes' : 'Save my details'} <span aria-hidden="true">↗</span></button></div>
        </form>
        <aside className="form-aside">
          <div className="aside-note"><span className="aside-stamp">BV<span>✳</span></span><span className="eyebrow">A NOTE FROM THE ACADEMIC CELL</span><h3>One step closer to making this place <em>your own.</em></h3><p>Your information helps us connect you with the right courses, campus updates and student support.</p><div className="aside-divider" /><span className="aside-contact-label">NEED A HAND?</span><a href="mailto:academic@bharatvidya.edu.in">academic@bharatvidya.edu.in <span>↗</span></a><span className="aside-hours">Mon–Sat, 9:00 AM–5:00 PM IST</span></div>
          <div className="aside-mini"><span className="mini-icon">◈</span><div><strong>Good to know</strong><p>You can update your details anytime from your student profile.</p></div></div>
        </aside>
      </div>
    </div>
  )
}
