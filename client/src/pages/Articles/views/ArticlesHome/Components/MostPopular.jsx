import React from 'react'
import { Link } from 'react-router-dom';
import { getFormattedDate } from "utils/formatDate";
import articleImageFallback from "assets/img/pages/articles/articles-header.jpg";

export const MostPopular = ({
  articles = []
}) => {
  const mostPopular = [...articles]
    .sort((first, second) => {
      const firstPopularity = (first.likes?.length || 0) + (first.comments?.length || 0);
      const secondPopularity = (second.likes?.length || 0) + (second.comments?.length || 0);
      return secondPopularity - firstPopularity;
    })
    .slice(0, 5);

  return (
    <div className="article-popular-list">
      {mostPopular.map((article, index) => (
        <article className="article-popular-list__item" key={article._id}>
          <span className="article-popular-list__rank">{index + 1}</span>
          <Link className="article-popular-list__image" to={`/article/${article._id}`} aria-label={article.headline}>
            <img
              src={article.fullheaderimage || articleImageFallback}
              alt=""
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = articleImageFallback;
              }}
            />
          </Link>
          <div className="article-popular-list__copy">
            <h3 className="heading-3 popular-heading"><Link to={`/article/${article._id}`}>{article.headline}</Link></h3>
            <p>{getFormattedDate(article.date)} <span aria-hidden="true">•</span> {Math.max(1, Math.ceil(String(article.text || "").replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length / 200))} min read</p>
          </div>
        </article>
      ))}
      {!mostPopular.length && <p className="articles-empty">Stories will appear here as readers engage.</p>}
    </div>
  )
}
