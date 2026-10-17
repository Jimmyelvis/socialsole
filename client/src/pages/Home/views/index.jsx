import React, { useEffect, useState } from "react";
import { useModal } from "context/modalContext";
import Search from "components/ui/Search";
import { connect } from "react-redux";
import { Link } from "react-router-dom";
import { FeaturedArticles } from "../components/FeaturedArticles";
import { CommHighlights } from "../components/CommHighlights";
import FeaturedCollections from "../components/FeaturedCollections";
import { Latestnews } from "../components/Latestnews";
import { LatestReleases } from "../components/LatestReleases";
import JoinSocialsole from "../components/Join_socialsole";
import { getArticles } from "actions/articleActions";
import { getPosts } from "actions/postActions";
import { getFeaturedProfiles } from "actions/profileActions";
import { getResults } from "actions/searchActions";
import { RenderResults } from "components/ui/Search/components/RenderResults";
import { useDocumentTitle } from "hooks/useDocumentTitle";
import searchIcon from "assets/img/icons/home-search-white70.svg";
import usersIcon from "assets/img/icons/icon-users.svg";
import articleIcon from "assets/img/icons/icon-article.svg";
import Modal from "components/ui/Modal";

const searchCategories = ["All", "Jordan", "Nike", "Adidas", "Yeezy", "Sneaker Care", "Releases", "Community"];

const HomeSearch = connect((state) => ({ search: state.search, profile: state.profile.profile }), { getResults })(({ search, profile, getResults }) => {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const { isModalOpen, openModal, openOverlay, isOverlayOpen, closeModal } = useModal();
  const [modalTarget, setModalTarget] = useState("");
  const [incomingterm, setIncomingTerm] = useState("");

  const compOrigin = "home_search";

  const searchFor = (value) => {
    setQuery(value === "All" ? "" : value);
    setSubmittedQuery(value === "All" ? "" : value);
    setActiveCategory(value);
    if (value !== "All") {
      openModal(compOrigin);
      setModalTarget("search_overlay");
      setIncomingTerm(value);

    }
  };

  const submitSearch = (event) => {
    event.preventDefault();
    const value = query.trim();
    openModal(compOrigin);
    setModalTarget("search_overlay");
    setIncomingTerm(value);
  };

  const clearSearch = () => {
    setQuery("");
    setSubmittedQuery("");
    setActiveCategory("All");
  };

  return (
    <div className="hero-search">
      <form className="hero-search__form" onSubmit={submitSearch} role="search">
        <img src={searchIcon} alt="" />
        <label className="visually-hidden" htmlFor="home-search">
          Search sneakers, brands, articles, or users
        </label>
        <input id="home-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search sneakers, brands, articles, or users..." />
        <button type="submit">Search</button>
      </form>

      <div className="hero-search__filters" aria-label="Popular search categories">
        {searchCategories.map((category) => (
          <button type="button" key={category} className={activeCategory === category ? "is-active" : ""} aria-pressed={activeCategory === category} onClick={() => searchFor(category)}>
            {category}
          </button>
        ))}
      </div>

      <Modal
        selector={"#modal"}
        overlayColor={`
          ${modalTarget === "search_overlay" ? "rgba(255, 255, 255, 0.95)" : "rgba(0,0,0,0.7)"}`}
        modalTarget={modalTarget}
        modalOrigin={compOrigin}
        classes={"reset-grid-props"}
      >
        <Search incomingterm={incomingterm} />
      </Modal>
    </div>
  );
});

const Home_page = ({ getArticles, getPosts, getFeaturedProfiles, article: { articles }, post: { posts }, profile: { featuredProfiles }, auth }) => {
  useDocumentTitle("Welcome To Social Sole");

  useEffect(() => {
    getArticles();
    getPosts();
    getFeaturedProfiles();
  }, [getArticles, getPosts, getFeaturedProfiles]);

  return (
    <div className="home-page">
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
        <HomeSearch />
      </section>

      <main className="home-main container">
        <div className="home-main__content">
          <FeaturedArticles articles={articles || []} />
          <div className="home-main__paired home-main__paired--community">
            <CommHighlights posts={posts || []} />
            <FeaturedCollections profiles={featuredProfiles || []} />
          </div>
          <div className="home-main__paired home-main__paired--trends">
            <Latestnews articles={articles || []} />
            <LatestReleases articles={articles || []} />
          </div>

          {auth.isAuthenticated ? null : <JoinSocialsole />}
        </div>
      </main>
    </div>
  );
};

const mapStateToProps = (state) => ({
  article: state.article,
  post: state.post,
  profile: state.profile,
  auth: state.auth,
});

export const Home = connect(mapStateToProps, { getArticles, getPosts, getFeaturedProfiles })(Home_page);
