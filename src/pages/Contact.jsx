import { useState } from 'react'
import PageHeading from '../components/PageHeading.jsx'

const faqs = [
  { question: 'How do I update my student details?', answer: 'Head to My profile and choose “Edit profile”. Your changes are saved on this device as soon as you submit.' },
  { question: 'Who can help with scholarships and fees?', answer: 'Our Student Welfare & Scholarship Desk can walk you through eligibility, documents and fee-support options in INR.' },
  { question: 'When is the Academic Cell open?', answer: 'The Academic Cell welcomes students Monday to Saturday, 9:00 AM–5:00 PM IST. We’re closed on campus holidays.' },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const [form, setForm] = useState({ name: '', email: '', topic: '', message: '' })
  const [error, setError] = useState('')
  function submitInquiry(event) {
    event.preventDefault()
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) || !form.topic || form.message.trim().length < 10) {
      setError('Please complete each field. Your message should be at least 10 characters.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <div className="inner-page">
      <PageHeading eyebrow="STUDENT SERVICES / HELP & CONTACT" title={<>A real person.<br /><em>Always.</em></>} description="A question, a worry, a little guidance — we’re glad you reached out." />
      <div className="contact-grid">
        <section className="contact-left">
          <div className="contact-card">
            <div className="contact-card-heading"><span className="eyebrow">SEND A NOTE</span><h2>What’s on your mind?</h2><p>Our campus team usually replies within one working day.</p></div>
            {submitted ? (
              <div className="inquiry-success" role="status"><span>✓</span><h3>Thanks for reaching out, {form.name.split(' ')[0]}.</h3><p>Your note is with our student support team. We’ll be in touch at {form.email} within one working day.</p><button className="text-button" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', topic: '', message: '' }) }}>Send another message <span>↗</span></button></div>
            ) : (
              <form className="contact-form" onSubmit={submitInquiry} noValidate>
                <label className="form-field"><span>Your name</span><input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g. Priya Patel" autoComplete="name" /></label>
                <label className="form-field"><span>Email address</span><input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" autoComplete="email" /></label>
                <label className="form-field"><span>What can we help with?</span><select value={form.topic} onChange={(event) => setForm({ ...form, topic: event.target.value })}><option value="">Choose a topic</option><option>Academic guidance</option><option>Fees & scholarships</option><option>Hostel & campus life</option><option>Technical support</option><option>Something else</option></select></label>
                <label className="form-field"><span>Your message</span><textarea rows="4" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Tell us a little more so we can point you in the right direction..." /></label>
                {error && <p className="form-alert" role="alert">{error}</p>}
                <button className="button button-dark" type="submit">Send your message <span aria-hidden="true">↗</span></button>
                <span className="privacy-note">Just between us. Your details stay with our student support team.</span>
              </form>
            )}
          </div>
        </section>
        <aside className="contact-right">
          <div className="helpdesk-card"><span className="eyebrow">THE ACADEMIC CELL</span><h3>Come say<br /><em>hello.</em></h3><p>Whether you need help with academics, hostel life or scholarship paperwork, there’s a desk — and a real person — for that.</p><div className="helpdesk-hours"><span className="hours-dot" /><div><strong>Monday – Saturday</strong><span>9:00 AM – 5:00 PM IST</span></div></div><a className="helpdesk-email" href="mailto:academic@bharatvidya.edu.in">academic@bharatvidya.edu.in <span>↗</span></a><a className="helpdesk-phone" href="tel:+918041234567">+91 80 4123 4567</a><div className="helpdesk-desk"><span>ALSO HERE FOR YOU</span><strong>Hostel & Scholarship Helpdesk</strong><small>Student Welfare Block · Ground floor</small></div></div>
          <div className="faq-card"><span className="eyebrow">QUICK ANSWERS</span><h3>A few things<br />you might be wondering.</h3><div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${openFaq === index ? 'faq-open' : ''}`} key={faq.question}><button aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{faq.question}</span><span className="faq-toggle">{openFaq === index ? '−' : '+'}</span></button>{openFaq === index && <p>{faq.answer}</p>}</div>)}</div></div>
        </aside>
      </div>
      <div className="contact-bottom-note"><span>✳</span><span>Not sure where to start? Pick “Something else” — we’ll help you find the right person.</span></div>
    </div>
  )
}
