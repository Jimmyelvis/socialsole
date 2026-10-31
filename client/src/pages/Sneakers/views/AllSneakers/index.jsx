import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { FullImageHeader } from "components/ui/headers/fullImageHeader";
import { getSneakers } from "actions/sneakerActions";
import { CardPicOverlay } from "components/ui/cards/CardPicOverlay";
import { Label } from "components/ui/cards/components/Label";
import { AuthorHeader } from "components/ui/headers/authorHeader";
import { All } from "./views/All";
import { Trending } from "./views/Trending";
import { Link } from "react-router-dom";
import { useDocumentTitle } from "hooks/useDocumentTitle";
import searchIcon from "assets/img/icons/home-search-white70.svg";
import filterIcon from "assets/img/icons/icon-search-settings.svg";

const sneakerCategories = ["All", "Jordan", "Nike", "Adidas", "Yeezy", "New Balance", "On Feet", "Collection", "Discussion", "Pickup"];

const getSneakerSearchText = (sneaker) =>
  [sneaker.model, sneaker.colorway, sneaker.text, sneaker.user?.name, ...(Array.isArray(sneaker.tags) ? sneaker.tags : [])].filter(Boolean).join(" ").toLowerCase();

const Sneakers = ({ sneaker, getSneakers, profile: { profile } }) => {
  const [view, setView] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [bgImg, setBgImg] = useState("");

  useEffect(() => {
    setBgImg(randomImg);
  }, []);

  useEffect(() => {
    getSneakers();
  }, [getSneakers]);

  useDocumentTitle("Sneakers From the Community");

  const filteredSneakers = [...(sneaker.sneakers || [])]
    .filter((item) => {
      const searchText = getSneakerSearchText(item);
      const queryMatches = searchText.includes(searchQuery.trim().toLowerCase());
      const categoryMatches = activeCategory === "All" || searchText.includes(activeCategory.toLowerCase());
      return queryMatches && categoryMatches;
    })
    .sort((first, second) => {
      if (sortBy === "popular") {
        const firstEngagement = (first.likes?.length || 0) + (first.comments?.length || 0);
        const secondEngagement = (second.likes?.length || 0) + (second.comments?.length || 0);
        return secondEngagement - firstEngagement;
      }
      if (sortBy === "oldest") return (Date.parse(first.date || "") || 0) - (Date.parse(second.date || "") || 0);
      return (Date.parse(second.date || "") || 0) - (Date.parse(first.date || "") || 0);
    });

  const featuredSneakers = filteredSneakers
    .filter((item) => item.featured > 0)
    .sort((first, second) => first.featured - second.featured)
    .slice(0, 3);

  const clearFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setSortBy("newest");
  };

  const featuredContent = featuredSneakers.map((item, index) => (
    <CardPicOverlay key={item._id} imgBg={item.mainimage} contentId={item._id} index={index}>
      <Link to={`/sneaker/${item._id}`} className="card-link">
        <Label label="Featured" />
        <AuthorHeader author={item.user} date={item.date} />
        <h3 className="heading-3 model">{item.model}</h3>
        <h4 className="heading-4 colorway">{item.colorway}</h4>
        <h5 className="heading-4 year">{item.year}</h5>
      </Link>
    </CardPicOverlay>
  ));

  const imgs = [
    `https://res.cloudinary.com/dwgjvssdt/image/upload/v1792864236/magnific_a-realistic-image-of-rese_SOLraQIUb8_hixb7j.jpg`,
    "https://res.cloudinary.com/dwgjvssdt/image/upload/v1792864236/magnific_website-hero-image-with-p_J9SsWs8Oq4.jpeg",
    "https://res.cloudinary.com/dwgjvssdt/image/upload/v1791759248/magnific_a-highly-detailed-hyperre_rlkXyunxtc_rlhvzg.jpg",
    "https://res.cloudinary.com/dwgjvssdt/image/upload/v1791759222/magnific_do-not-change-the-backgro_EbFUiZcuuO_ybdqbn.png",
  ];

  const randomImg = imgs[Math.floor(Math.random() * imgs.length)];

  return (
    <div className="all-sneakers">
      <FullImageHeader image={bgImg}>
        <div className="header-info">
          <p className="community-eyebrow">Community</p>
          <h1 className="heading-1 full-img-heading">
            Sneakers <span className="highlight">From The Community</span>
          </h1>
          <p className="community-hero__intro">See what sneaker fans are sharing, collecting, wearing, and talking about.</p>
        </div>
      </FullImageHeader>

      <main className="community-content">
        <div className="community-tabs" 
        role="tablist" aria-label="Community sneaker views">

          <button type="button" role="tab" aria-selected={view === "All"} className={`btn ${view === "All" ? "btn-lightblue" : "btn-darkblue"}`} onClick={() => setView("All")}>
            All Sneakers
          </button>

          <button type="button" role="tab" aria-selected={view === "Trending"} className={`btn ${view === "Trending" ? "btn-lightblue" : "btn-darkblue"}`} onClick={() => setView("Trending")}>
            Trending
          </button>
          
        </div>

        <section className="community-toolbar" aria-label="Search and sort community sneakers">
          <label className="community-search">
            <img src={searchIcon} alt="" />
            <span className="visually-hidden">Search community sneakers</span>
            <input type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search posts, users, sneakers or topics..." />
          </label>
          <div className="community-toolbar__actions">
            <label className="community-sort">
              <span>Sort by:</span>
              <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} aria-label="Sort community sneakers">
                <option value="newest">Newest</option>
                <option value="popular">Most liked</option>
                <option value="oldest">Oldest</option>
              </select>
            </label>
            <button className="community-reset" type="button" onClick={clearFilters} aria-label="Reset sneaker filters" title="Reset sneaker filters">
              <img src={filterIcon} alt="" />
            </button>
          </div>
        </section>

        <nav className="community-categories" aria-label="Filter community sneakers by category">
          {sneakerCategories.map((category) => (
            <button type="button" key={category} className={activeCategory === category ? "is-active" : ""} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>
              {category}
            </button>
          ))}
        </nav>

        {view === "All" && <div className="featured-sneakers">{featuredContent}</div>}

        {view === "All" ? <All sneakers={filteredSneakers} loading={sneaker.loading} profile={profile} /> : <Trending sneaker={{ ...sneaker, sneakers: filteredSneakers }} profile={profile} />}
      </main>
    </div>
  );
};

const mapStateToProps = (state) => ({
  sneaker: state.sneaker,
  profile: state.profile,
});

export const AllSneakers = connect(mapStateToProps, { getSneakers })(Sneakers);
