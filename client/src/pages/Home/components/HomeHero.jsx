import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import usersIcon from 'assets/img/icons/icon-users.svg';
import articleIcon from 'assets/img/icons/icon-article.svg';

const HomeHero = ({ children }) => {

  const [bgImg, setBgImg] = useState("")

  useEffect(() => {
    setBgImg(randomImg);
  }, []);

  const imgs = [
    `https://res.cloudinary.com/dwgjvssdt/image/upload/v1791759265/magnific_a-touching-and-intimate-m_wPgbM2I7EI_binn8f.jpg`,
    'https://res.cloudinary.com/dwgjvssdt/image/upload/v1791759312/magnific_replace-with-this-sneaker_huCftCzvqL_qkdzql.jpg',
    'https://res.cloudinary.com/dwgjvssdt/image/upload/v1791759248/magnific_a-highly-detailed-hyperre_rlkXyunxtc_rlhvzg.jpg',
    'https://res.cloudinary.com/dwgjvssdt/image/upload/v1791759222/magnific_do-not-change-the-backgro_EbFUiZcuuO_ybdqbn.png'
  ];

  const randomImg = imgs[Math.floor(Math.random() * imgs.length)];


  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero__inner">
        <div className="home-hero__copy">
          <p className="home-hero__eyebrow">
            <span /> Built for sneakerheads
          </p>
          <h1 id="home-hero-title">
            The Home for
            <br />
            Sneaker <span>Culture.</span>
          </h1>
          <p className="home-hero__intro">Discover sneaker news, share your collection, follow upcoming releases, and connect with other sneaker fans.</p>
          <div className="home-hero__actions">
            <Link className="home-button home-button--blue" to="/profiles">
              <img src={usersIcon} alt="" /> Join the Community
            </Link>
            <Link className="home-button home-button--glass" to="/articles">
              <img src={articleIcon} alt="" /> Read Latest Articles
            </Link>
          </div>
        </div>
      </div>
      {children}
      <img src={bgImg} alt="Home Hero" className="home-hero__image" />
    </section>
  );
};

export default HomeHero;