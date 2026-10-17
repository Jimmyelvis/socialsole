import { Link } from "react-router-dom";
import { Sectionheading } from "components/ui/headers/Sectionheading";

export const Latestnews = ({ articles }) => {
  const trendingArticles = Array.isArray(articles)
    ? articles
        .filter((article) => article.newstype === 'news')
        .sort((first, second) => (second.likes?.length || 0) - (first.likes?.length || 0))
        .slice(0, 5)
    : [];

  return (
    <section className="trending-news home-section" aria-label="Trending News">
      <div className="home-section__heading">
        <Sectionheading heading="Trending News" />
        <Link className="home-section__link" to="/allarticles/">View all trends <span aria-hidden="true">→</span></Link>
      </div>
      {trendingArticles.length ? (
        <ol className="trending-news__list">
          {trendingArticles.map((article, index) => (
            <li className="trending-row" key={article._id}>
              <span className="trending-row__rank">{index + 1}</span>
              <Link to={`/article/${article._id}`}>{article.headline}</Link>
              <span className="trending-row__likes" aria-label={`${article.likes?.length || 0} likes`}>
                {article.likes?.length || 0} <span aria-hidden="true">♥</span>
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="home-empty-state">Trending stories will appear here.</p>
      )}
    </section>
  );
};
