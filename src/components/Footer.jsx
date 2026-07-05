import { useState } from 'react'
import './Footer.css'

export default function Footer() {
  const [email, setEmail] = useState('')

  const handleSubscribe = () => {
    if (!email.trim()) return
    // TODO: wire to your list provider (Resend / Klaviyo / Cloudflare Worker).
    console.log('Subscribe:', email)
    setEmail('')
  }

  return (
    <footer className="foot">
      <div className="news">
        <h2 className="serif">Join the house of Milani.</h2>
        <div>
          <p className="news-sub">Private previews, new arrivals, and seasonal editorials.</p>
          <div className="field">
            <input
              type="email"
              placeholder="Email address"
              aria-label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubscribe()}
            />
            <button type="button" onClick={handleSubscribe}>Subscribe</button>
          </div>
        </div>
      </div>

      <div className="foot-cols">
        <div><a href="#" className="brandmark">MILANI</a></div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li><a href="#">Women</a></li>
            <li><a href="#">Men</a></li>
            <li><a href="#">Accessories</a></li>
            <li><a href="#">Collections</a></li>
          </ul>
        </div>
        <div>
          <h4>House</h4>
          <ul>
            <li><a href="#">Our story</a></li>
            <li><a href="#">Craftsmanship</a></li>
            <li><a href="#">Stores</a></li>
            <li><a href="#">Journal</a></li>
          </ul>
        </div>
        <div>
          <h4>Client care</h4>
          <ul>
            <li><a href="#">Shipping</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>
      </div>

      <div className="copyright">
        <span>&copy; 2026 Milani. All rights reserved.</span>
        <span>Milano &middot; Copenhagen &middot; San Francisco</span>
      </div>
    </footer>
  )
}
