import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import { getArticles } from "actions/articleActions";
import { Featured } from "./Components/Featured";
import { NewReleases } from "./Components/NewReleases";
import { Editorials } from "./Components/Editorials";
import { MostPopular } from "./Components/MostPopular";
import { useDocumentTitle } from "hooks/useDocumentTitle";
import searchIcon from "assets/img/icons/home-search-white70.svg";
import filterIcon from "assets/img/icons/icon-search-settings.svg";
import { Sectionheading } from 'components/ui/headers/Sectionheading';
import { ConnectedCommunity } from "components/ui/Community";
import { Newsletter } from "components/ui/Newsletter";

const articleCategories = ["All", "Release News", "Sneaker Care", "Editorials", "Nike", "Jordan", "Community"];

const getArticleSearchText = (article) => [
  article.headline,
  article.subheadline,
  article.text,
  article.newstype,
  article.user?.name,
  ...(Array.isArray(article.tags) ? article.tags : []),
].filter(Boolean).join(" ").toLowerCase();

const getArticleTime = (article) => Date.parse(article.releaseDate || article.date || "") || 0;

const getArticlePopularity = (article) => (article.likes?.length || 0) + (article.comments?.length || 0);

const Articles_Home = ({ getArticles, 
    article: { articles },
  }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");


  useDocumentTitle("Articles On Social Sole");

  useEffect(() => {
    getArticles();
  }, [getArticles]);

  const filteredArticles = (articles || [])
    .filter((article) => {
      const text = getArticleSearchText(article);
      const queryMatches = text.includes(searchQuery.trim().toLowerCase());
      let categoryMatches = true;

      if (activeCategory === "Release News") {
        categoryMatches = article.newstype === "release";
      } else if (activeCategory === "Sneaker Care") {
        categoryMatches = /clean|care|restor|maintenan/.test(text);
      } else if (activeCategory === "Editorials") {
        categoryMatches = article.newstype === "editorial";
      } else if (["Nike", "Jordan", "Community"].includes(activeCategory)) {
        categoryMatches = text.includes(activeCategory.toLowerCase());
      }

      return queryMatches && categoryMatches;
    })
    .sort((first, second) => {
      if (sortBy === "popular") return getArticlePopularity(second) - getArticlePopularity(first);
      if (sortBy === "oldest") return getArticleTime(first) - getArticleTime(second);
      return getArticleTime(second) - getArticleTime(first);
    });

  

  const clearFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setSortBy("newest");
  };



  return (
    <div className="articles">
      <section className="articles-hero" aria-labelledby="articles-hero-title">
        <div className="articles-hero__inner">
          <div className="articles-hero__copy">
            <p className="articles-hero__eyebrow">ARTICLES</p>
            <h1 className="articles-hero__title heading-1">
              Stories that
              <br />
              move <span>sneaker culture</span>
              <br />
              forward.
            </h1>
            <p className="articles-hero__intro">Stay updated with the latest sneaker news, release dates, in-depth editorials, and stories from our community.</p>
          </div>
        </div>
      </section>

      <section className="articles-toolbar" aria-label="Search and filter articles">
        <label className="articles-toolbar__search">
          <img src={searchIcon} alt="" />
          <span className="visually-hidden">Search articles</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search articles..."
          />
        </label>
        <div className="articles-toolbar__controls">
          <div className="articles-toolbar__categories" aria-label="Article categories">
            {articleCategories.map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? "is-active" : ""}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="articles-toolbar__sort">
            <label htmlFor="articles-sort">Sort by:</label>
            <select id="articles-sort" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              <option value="newest">Newest</option>
              <option value="popular">Most popular</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
          <button className="articles-toolbar__clear" type="button" onClick={clearFilters} aria-label="Reset article filters" title="Reset article filters">
            <img src={filterIcon} alt="" />
          </button>
        </div>
      </section>

      <section className="articles-section articles-section--featured" aria-labelledby="featured-stories-title">
        <Sectionheading heading="Featured Stories" />
        <Featured articles={filteredArticles} />
      </section>

      <section className="articles-section articles-section--releases" aria-labelledby="new-releases-title">
        <Sectionheading heading="New Releases" />
        <NewReleases articles={filteredArticles} sortBy={sortBy} />
      </section>

      <div className="articles-paired">
        <section className="articles-subsection" aria-labelledby="most-popular-title">
          <Sectionheading heading="Most Popular" />
          <MostPopular articles={filteredArticles} sortBy={sortBy} />
        </section>
        <section className="articles-subsection" aria-labelledby="editorials-title">
          <Sectionheading heading="Editorials" link="/allarticles/" linkText="View all" />
          <Editorials articles={filteredArticles} sortBy={sortBy} />
        </section>
      </div>

      <aside className="articles-promo" aria-label="Social Sole community and newsletter">
        <ConnectedCommunity />

       <Newsletter />
      </aside>
    </div>
  );
};

const mapStateToProps = (state) => ({
  article: state.article,
});

export const ArticlesHome = connect(mapStateToProps, { getArticles })(Articles_Home);