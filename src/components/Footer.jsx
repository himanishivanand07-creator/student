import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <span className="brand-mark footer-mark"><span>BV</span></span>
          <div><strong>Bharat Vidya Institute</strong><p>Learning today. Leading tomorrow.</p></div>
        </div>
        <div className="footer-contact"><span>ACADEMIC CELL</span><a href="mailto:academic@bharatvidya.edu.in">academic@bharatvidya.edu.in</a><a href="tel:+918041234567">+91 80 4123 4567</a></div>
        <div className="footer-address"><span>FIND US</span><p>Knowledge Park, Yelahanka<br />Bengaluru, Karnataka 560064</p></div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 Bharat Vidya Institute of Technology & Sciences</span>
        <div><Link to="/contact">Student support</Link><span>Made for your next chapter <span className="footer-spark">✳</span></span></div>
      </div>
    </footer>
  )
}
