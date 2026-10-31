import React, { useEffect, useState } from "react";
import { CardPost } from "components/ui/cards/CardPost";
import Spinner from "components/common/Spinner";
import { IoOptionsOutline, IoSearchOutline } from "react-icons/io5";

const categories = [
  "All",
  "Jordan",
  "Nike",
  "Adidas",
  "Yeezy",
  "New Balance",
  "On Feet",
  "Collection",
  "Discussion",
  "Pickup",
];

const normalize = (value) => value.toLowerCase().replace(/[-_]/g, " ").trim();

const postLikes = (post) => post.likes?.length || 0;
const postComments = (post) => post.comments?.length || 0;

export const All = ({ post: { posts, loading }, profile }) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [filtersVisible, setFiltersVisible] = useState(true);
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    setVisibleCount(6);
  }, [search, category, sortBy]);

  const availablePosts = Array.isArray(posts) ? posts : [];
  const filteredPosts = availablePosts
    .filter((item) => {
      const tags = Array.isArray(item.tags) ? item.tags : [];
      const matchesCategory =
        category === "All" || tags.some((tag) => normalize(tag).includes(normalize(category)));
      const author = typeof item.user === "object" ? item.user?.name || "" : "";
      const searchableText = [item.headline, item.text, author, ...tags]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesCategory && searchableText.includes(search.toLowerCase().trim());
    })
    .sort((left, right) => {
      if (sortBy === "likes") return postLikes(right) - postLikes(left);
      if (sortBy === "comments") return postComments(right) - postComments(left);
      return new Date(right.date || 0) - new Date(left.date || 0);
    });

  const visiblePosts = filteredPosts.slice(0, visibleCount);

  return (
    <section className="all-posts" aria-label="All community posts">
      <div className="post-toolbar">
        <label className="post-search">
          <span className="visually-hidden">Search community posts</span>
          <IoSearchOutline className="search-icon" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search posts, users, sneakers or topics..."
          />
        </label>
        <div className="post-toolbar-actions">
          <label className="post-sort">
            <span>Sort by:</span>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              <option value="newest">Newest</option>
              <option value="likes">Most Likes</option>
              <option value="comments">Most Comments</option>
            </select>
          </label>
          <button
            className="post-filter-toggle"
            type="button"
            aria-label={filtersVisible ? "Hide category filters" : "Show category filters"}
            aria-controls="post-category-filters"
            aria-expanded={filtersVisible}
            onClick={() => setFiltersVisible((visible) => !visible)}
          >
            <IoOptionsOutline aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        id="post-category-filters"
        className="category-filters"
        role="group"
        aria-label="Filter posts by category"
        hidden={!filtersVisible}
      >
        {categories.map((item) => (
          <button
            className={`category-chip${category === item ? " is-active" : ""}`}
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="posts-state"><Spinner /></div>
      ) : posts === null ? (
        <p className="posts-state">Community posts are unavailable right now. Please try again later.</p>
      ) : availablePosts.length === 0 ? (
        <p className="posts-state">No community posts have been shared yet.</p>
      ) : filteredPosts.length === 0 ? (
        <p className="posts-state">No posts match these filters. Try another search or category.</p>
      ) : (
        <div className="posts">
          {visiblePosts.map((item) => (
            <CardPost
              key={item._id}
              id={item._id}
              contentId={item._id}
              author={item.user}
              date={item.date}
              headline={item.headline}
              excerpt={item.text}
              likesNumber={postLikes(item)}
              commentsNumber={postComments(item)}
              postImage={item.headerimage}
              useSavesList={profile && profile.lists}
              variant="community"
            />
          ))}
        </div>
      )}

      {!loading && visiblePosts.length < filteredPosts.length && (
        <button
          className="load-more-posts"
          type="button"
          onClick={() => setVisibleCount((count) => count + 6)}
        >
          Load More Posts
        </button>
      )}
    </section>
  );
};

