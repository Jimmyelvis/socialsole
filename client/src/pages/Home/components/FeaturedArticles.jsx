import React, { useRef } from 'react'
import { Link } from "react-router-dom";
import { Sectionheading } from 'components/ui/headers/Sectionheading';
import arrowLeft from 'assets/img/icons/icon-scrollarrow-left.svg';
import arrowRight from 'assets/img/icons/icon-scrollarrow-right.svg';


export const FeaturedArticles = ({ articles }) => {
  const trackRef = useRef(null);
  const featuredArticles = Array.isArray(articles)
    ? [...articles]
        .filter((article) => article.featured > 0)
        .sort((first, second) => first.featured - second.featured)
    : [];

  const scrollArticles = (direction) => {
    trackRef.current?.scrollBy({
      left: direction * trackRef.current.clientWidth,
      behavior: 'smooth',
    });
  };


 return (
   <React.Fragment>
    <section className="featured-articles home-section" aria-label="Featured Articles">
      <div className="home-section__heading">
        <Sectionheading heading="Featured Articles" />
        <Link className="home-section__link" to="/allarticles/">
          View all articles <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="featured-articles__track" ref={trackRef}>
        {featuredArticles.length ? featuredArticles.map((article) => {
          const articleText = (article.text || '').replace(/<[^>]*>/g, ' ');
          const readingMinutes = Math.max(1, Math.ceil(articleText.trim().split(/\s+/).filter(Boolean).length / 200));

          return (
            <article className="featured-article" key={article._id}>
              <Link className="featured-article__link" to={`/article/${article._id}`}>
                <img
                  className="featured-article__image"
                  src={article.articleheaderimage || article.fullheaderimage}
                  alt={article.headline ? `Cover image for ${article.headline}` : 'Sneaker article cover'}
                />
                <span className="featured-article__shade" aria-hidden="true" />
                <div className="featured-article__content">
                  <span className={`featured-article__badge${article.newstype === 'release' ? ' featured-article__badge--gold' : ''}`}>
                    {article.tags?.[0] || (article.newstype === 'release' ? 'Release News' : 'Sneaker News')}
                  </span>
                  <h3>{article.headline}</h3>
                  <p>{article.date ? new Date(article.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recently published'} <span aria-hidden="true">·</span> {readingMinutes} min read</p>
                </div>
              </Link>
            </article>
          );
        }) : (
          <p className="home-empty-state" aria-live="polite">Featured articles will appear here.</p>
        )}
      </div>

      {featuredArticles.length > 0 && (
        <div className="featured-articles__controls" aria-label="Featured article controls">
          <button type="button" aria-label="Previous featured articles" disabled={featuredArticles.length <= 3} onClick={() => scrollArticles(-1)}>
            <img src={arrowLeft} alt="" />
          </button>
          <button type="button" aria-label="Next featured articles" disabled={featuredArticles.length <= 3} onClick={() => scrollArticles(1)}>
            <img src={arrowRight} alt="" />
          </button>
        </div>
      )}
     </section>
   </React.Fragment>
 );

 
}

export default FeaturedArticles
