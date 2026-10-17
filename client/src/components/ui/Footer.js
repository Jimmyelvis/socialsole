import React from 'react'
import { Link, useLocation } from 'react-router-dom';
import homeMark from 'assets/img/home-mark.svg';
import facebookIcon from 'assets/img/icon-facebook-white.png';
import instagramIcon from 'assets/img/icon-instagram-white.png';
import twitterIcon from 'assets/img/icon-twitter.png';

export default function Footer() {
  const location = useLocation();

  if (location.pathname === '/') {
    return (
      <footer className="footer home-footer">
        <div className="home-footer__content">
          <section className="home-footer__brand" aria-label="About Social Sole">
            <Link to="/" className="home-footer__logo"><img src={homeMark} alt="" /><span>Social Sole</span></Link>
            <p>The ultimate community for sneakerheads. Read, share, collect, and connect.</p>
            <div className="home-footer__socials" aria-label="Social media">
              <img src={facebookIcon} alt="Facebook" />
              <img src={instagramIcon} alt="Instagram" />
              <img src={twitterIcon} alt="Twitter" />
            </div>
          </section>
          <nav className="home-footer__nav" aria-label="Explore">
            <h2>Explore</h2>
            <Link to="/articles">Articles</Link>
            <Link to="/articles">Releases</Link>
            <Link to="/allposts">Community</Link>
            <Link to="/profiles">Collections</Link>
          </nav>
          <nav className="home-footer__nav" aria-label="Support">
            <h2>Support</h2>
            <span>About Us</span>
            <span>Contact</span>
            <span>Help Center</span>
            <span>Terms of Service</span>
          </nav>
          <form className="home-footer__newsletter" onSubmit={(event) => event.preventDefault()}>
            <h2>Newsletter</h2>
            <p>Get the latest sneaker news and releases in your inbox.</p>
            <label className="visually-hidden" htmlFor="footer-email">Your email address</label>
            <div>
              <input id="footer-email" type="email" placeholder="Enter your email" disabled />
              <button type="submit" disabled title="Newsletter signup is not available yet">Subscribe</button>
            </div>
          </form>
        </div>
        <div className="home-footer__legal">
          <span>© {new Date().getFullYear()} Social Sole. All rights reserved.</span>
          <div><span>Privacy</span><span>Accessibility</span><span>Cookies</span></div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="footer">
        
        <h3 className="heading-3"> Copyright &copy; {new Date().getFullYear()} SOCIALSOLE </h3> 

    </footer>
  )
}
