import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { getPosts } from "actions/postActions";
import { All } from "./views/All";
import { Trending } from "./views/Trending";
import { useDocumentTitle } from "hooks/useDocumentTitle";

const Posts = ({ post, getPosts, profile: { profile } }) => {
  const [view, setView] = useState("All");

  const handleTabKeyDown = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();
    const tabs = Array.from(event.currentTarget.parentElement.querySelectorAll('[role="tab"]'));
    const currentIndex = tabs.indexOf(event.currentTarget);
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (currentIndex + direction + tabs.length) % tabs.length;
    const nextTab = tabs[nextIndex];

    nextTab.focus();
    setView(nextTab.dataset.view);
  };

  useEffect(() => {
    getPosts();
  }, [getPosts]);

  useDocumentTitle("Posts On Social Sole");

  return (
    <main className="communityposts">
      <section className="community-hero" aria-labelledby="community-posts-title">
        <div className="hero-content">
          <p className="eyebrow">Community</p>
          <h1 id="community-posts-title">
            Posts <span>From The Community</span>
          </h1>
          <p className="hero-subtitle">
            See what sneaker fans are sharing, collecting, wearing, and talking about.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="tabs" role="tablist" aria-label="Community post views">
          <button
            className="tab"
            id="all-posts-tab"
            type="button"
            role="tab"
            aria-selected={view === "All"}
            aria-controls="community-posts-panel"
            tabIndex={view === "All" ? 0 : -1}
            data-view="All"
            onKeyDown={handleTabKeyDown}
            onClick={() => setView("All")}
          >
            All Posts
          </button>
          <button
            className="tab"
            id="trending-posts-tab"
            type="button"
            role="tab"
            aria-selected={view === "Trending"}
            aria-controls="community-posts-panel"
            tabIndex={view === "Trending" ? 0 : -1}
            data-view="Trending"
            onKeyDown={handleTabKeyDown}
            onClick={() => setView("Trending")}
          >
            Trending
          </button>
        </div>

        <div
          id="community-posts-panel"
          className="posts-panel"
          role="tabpanel"
          aria-labelledby={view === "All" ? "all-posts-tab" : "trending-posts-tab"}
          tabIndex="0"
        >
          {view === "All" ? (
            <All post={post} profile={profile} />
          ) : (
            <Trending post={post} profile={profile} />
          )}
        </div>
      </div>
    </main>
  );
};

const mapStateToProps = (state) => ({
  post: state.post,
  profile: state.profile,
});

export const Allposts = connect(mapStateToProps, { getPosts })(Posts);
