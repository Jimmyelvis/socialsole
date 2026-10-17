import React from 'react'
import { Link } from "react-router-dom";
import { Sectionheading } from 'components/ui/headers/Sectionheading';
import bellIcon from 'assets/img/icons/icon-bell.svg';


export const LatestReleases = ({ articles = [] }) => {
  const upcoming = Array.isArray(articles)
    ? articles
        .filter((article) => article.releaseDate && new Date(article.releaseDate) >= new Date())
        .sort((first, second) => new Date(first.releaseDate) - new Date(second.releaseDate))
        .slice(0, 4)
    : [];

  return (
    <section className="upcoming-releases home-section" aria-label="Upcoming Releases">
      <div className="home-section__heading">
        <Sectionheading heading="Upcoming Releases" />
        <Link className="home-section__link" to="/articles">View all releases <span aria-hidden="true">→</span></Link>
      </div>
      {upcoming.length ? (
        <ul className="upcoming-releases__list">
          {upcoming.map((article) => (
            <li className="release-row" key={article._id}>
              <Link className="release-row__image" to={`/article/${article._id}`}>
                <img src={article.articleheaderimage || article.fullheaderimage} alt="" />
              </Link>
              <Link className="release-row__details" to={`/article/${article._id}`}>
                <strong>{article.headline}</strong>
                <span>{new Date(article.releaseDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}{article.sizeRun?.length ? ` · ${article.sizeRun.join(', ')}` : ''}</span>
              </Link>
              <button type="button" className="release-row__reminder" disabled title="Release reminders are not available yet">
                <img src={bellIcon} alt="" /> Remind me
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="home-empty-state">Upcoming release dates will appear here.</p>
      )}
    </section>
  );

}

