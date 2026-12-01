import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="not-found-page">
      <span className="eyebrow">A LITTLE OFF THE MAP</span>
      <div className="not-found-number">4<span>✳</span>4</div>
      <h1>This page took<br /><em>a campus detour.</em></h1>
      <p>We couldn’t find what you were looking for. Let’s get you back to familiar ground.</p>
      <Link to="/" className="button button-dark">Back to home <span aria-hidden="true">↗</span></Link>
    </div>
  )
}
