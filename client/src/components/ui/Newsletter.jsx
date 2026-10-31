import React, { useState } from "react";

export const Newsletter = () => {
  
  const [newsletterStatus, setNewsletterStatus] = useState("");

  const submitNewsletter = (event) => {
    event.preventDefault();
    setNewsletterStatus("Newsletter signup is not connected yet.");
  };
  return (
    <section className="articles-promo__newsletter" aria-labelledby="articles-newsletter-title">
      <h2 className="articles-newsletter-title">Get weekly sneaker news and release updates</h2>
      <p>Subscribe to our newsletter and never miss a drop.</p>
      <form onSubmit={submitNewsletter}>
        <label className="visually-hidden" htmlFor="articles-newsletter-email">
          Email address
        </label>
        <input id="articles-newsletter-email" type="email" placeholder="Enter your email" required />
        <button type="submit">Subscribe</button>
      </form>
      {newsletterStatus && (
        <p className="articles-promo__status" role="status">
          {newsletterStatus}
        </p>
      )}
    </section>
  );
};
