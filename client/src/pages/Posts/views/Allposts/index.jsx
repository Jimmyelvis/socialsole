import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { getPosts } from "actions/postActions";
import { All } from "./views/All";
import { Trending } from "./views/Trending";
import { useDocumentTitle } from "hooks/useDocumentTitle";
import { FullImageHeader } from "components/ui/headers/fullImageHeader";

const Posts = ({ post, getPosts, profile: { profile } }) => {
  const [view, setView] = useState("All");

  // const handleTabKeyDown = (event) => {
  //   if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

  //   event.preventDefault();
  //   const tabs = Array.from(event.currentTarget.parentElement.querySelectorAll('[role="tab"]'));
  //   const currentIndex = tabs.indexOf(event.currentTarget);
  //   const direction = event.key === "ArrowRight" ? 1 : -1;
  //   const nextIndex = (currentIndex + direction + tabs.length) % tabs.length;
  //   const nextTab = tabs[nextIndex];

  //   nextTab.focus();
  //   setView(nextTab.dataset.view);
  // };

  useEffect(() => {
    getPosts();
  }, [getPosts]);

  useDocumentTitle("Posts On Social Sole");

  const imgs = [
    `https://res.cloudinary.com/dwgjvssdt/image/upload/v1793660533/enhanced-v1-highmagnific_create-a-cinematic-ultrar_N23YMfj6D9_b6km5o.jpg`,
    "https://res.cloudinary.com/dwgjvssdt/image/upload/v1792864237/magnific_a-group-of-2-men-and-3-wo_9ROwKGLNYZ_cflmkp.jpg",
    "https://res.cloudinary.com/dwgjvssdt/image/upload/v1792864235/magnific_a-collage-of-photorealist_brQC0zZ5Y2_1_uulzql.jpg",
  ];

  return (
    <main className="communityposts">
        <FullImageHeader
          image={`https://res.cloudinary.com/dwgjvssdt/image/upload/v1792864236/magnific_a-realistic-image-of-rese_SOLraQIUb8_hixb7j.jpg`} 
        imgs={imgs} 
        randomBg
        >
          <p className="community-eyebrow">Community</p>
          <h1 className="heading-1 full-img-heading">
            Posts <span className="highlight">From The Community</span>
          </h1>
          <p className="community-hero__intro">See what sneaker fans are sharing, collecting, wearing, and talking about.</p>
        </FullImageHeader>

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
            // onKeyDown={handleTabKeyDown}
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
            // onKeyDown={handleTabKeyDown}
            onClick={() => setView("Trending")}
          >
            Trending
          </button>
        </div>

        <div id="community-posts-panel" className="posts-panel" role="tabpanel" aria-labelledby={view === "All" ? "all-posts-tab" : "trending-posts-tab"} tabIndex="0">
          {view === "All" ? <All post={post} profile={profile} /> : <Trending post={post} profile={profile} />}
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
