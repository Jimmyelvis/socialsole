import React from 'react'
import { Link } from "react-router-dom";
import { getFormattedDate } from "utils/formatDate";
import articleImageFallback from "assets/img/pages/articles/articles-header.jpg";

export const NewReleases = ({
  articles = [], sortBy = "newest"
}) => {
  const newReleases = articles
    .filter((article) => article.newstype === "release")
    .sort((first, second) => {
      const firstDate = Date.parse(first.releaseDate || first.date || "") || 0;
      const secondDate = Date.parse(second.releaseDate || second.date || "") || 0;
      return sortBy === "oldest" ? firstDate - secondDate : secondDate - firstDate;
    })
    .slice(0, 6);

  return (
    <div className="article-release-grid">
      {newReleases.map((article) => (
        <article className="article-release-card" key={article._id}>
          <Link className="article-release-card__image" to={`/article/${article._id}`} aria-label={article.headline}>
            <img
              src={article.fullheaderimage || articleImageFallback}
              alt=""
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = articleImageFallback;
              }}
            />
          </Link>
          <div className="article-release-card__details">
            <h3 className="heading-3 details-heading"><Link to={`/article/${article._id}`}>{article.headline}</Link></h3>
            <p className="article-release-card__date">
              {getFormattedDate(article.releaseDate || article.date)}
              {article.price != null && <span>${article.price}</span>}
            </p>
            {article.sizeRun?.length > 0 && <p><strong>Size Run:</strong> {article.sizeRun.join(", ")}</p>}
            {article.color?.length > 0 && <p><strong>Colorway:</strong> {article.color.slice(0, 3).join(" / ")}</p>}
          </div>
        </article>
      ))}
      {!newReleases.length && <p className="articles-empty">No release articles match these filters.</p>}
    </div>
  )
}
