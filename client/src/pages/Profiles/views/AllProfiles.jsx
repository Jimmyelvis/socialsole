import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import Spinner from "components/common/Spinner";
import { Button } from "components/ui/buttons";
import { Avatar } from "components/ui/avatar";
import { getProfiles, getFeaturedProfiles, sendFriendRequest } from "actions/profileActions";
import { getPosts } from "actions/postActions";
import { ProfileCard } from "components/ui/cards/ProfileCard";
import { useDocumentTitle } from "hooks/useDocumentTitle";
import profilesHero from "assets/img/pages/profiles-hero-background.png";
import profilesHeroOverlay from "assets/img/pages/profiles-hero-overlay.svg";
import profilesSearch from "assets/img/pages/profiles-search.svg";
import profilesStar from "assets/img/pages/profiles-star.svg";
import { FeaturedCollectorCard } from "../components/cards/Featured_Collector";

const PAGE_SIZE = 9;
const WEEK_IN_MILLISECONDS = 7 * 24 * 60 * 60 * 1000;

const getPostCount = (posts, profile) => {
  if (!Array.isArray(posts)) return "—";
  const userId = String(profile.user?._id || profile.user || "");
  return posts.filter((post) => String(post.user?._id || post.user || "") === userId).length;
};



/*
  View for displaying all the user profiles from the site. each post is
  displayed in a card format, using an instance of a reusable card component
*/

const Profiles = ({ getProfiles, getFeaturedProfiles, getPosts, sendFriendRequest, profile, auth, postState }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [memberFilter, setMemberFilter] = useState("all");
  const [sortBy, setSortBy] = useState("connections");
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [requestedIds, setRequestedIds] = useState([]);
  const [requestingIds, setRequestingIds] = useState([]);

  useDocumentTitle("Profiles From The Community");

  useEffect(() => {
    getProfiles();
    getFeaturedProfiles();
    getPosts(false);
  }, [getProfiles, getFeaturedProfiles, getPosts]);

  const profiles = Array.isArray(profile.profiles) ? profile.profiles : [];
  const featuredProfiles = Array.isArray(profile.featuredProfiles) ? profile.featuredProfiles.slice(0, 3) : [];
  const posts = postState.posts;
  const currentProfile = profile.profile;
  const joinedThisWeek = profiles.filter((item) => {
    const joinedDate = new Date(item.date).getTime();
    return Number.isFinite(joinedDate) && joinedDate >= Date.now() - WEEK_IN_MILLISECONDS;
  }).length;

  const sneakerTotal = profiles.reduce((total, item) => {
    return total + (Array.isArray(item.mycollection) ? item.mycollection.length : 0);
  }, 0);
  const brandFilters = Array.from(new Set(profiles.flatMap((item) => (Array.isArray(item.mycollection) ? item.mycollection.map((sneaker) => sneaker.brand).filter(Boolean) : [])))).sort(
    (first, second) => first.localeCompare(second),
  );

  const isConnected = (item) => currentProfile?.friends?.some((friend) => friend.handle === item.handle || String(friend.user || "") === String(item.user?._id || "")) || false;

  const matchesBrand = (item) => {
    if (selectedBrand === "all") return true;
    const brand = selectedBrand.toLowerCase();
    const collection = Array.isArray(item.mycollection) ? item.mycollection : [];
    return (
      collection.some((sneaker) => String(sneaker.brand || "").toLowerCase() === brand) ||
      String(item.favsneaker || "")
        .toLowerCase()
        .includes(brand)
    );
  };

  const filteredProfiles = profiles.filter((item) => {
    const searchText = search.trim().toLowerCase();
    const searchable = [item.user?.name, item.handle, item.location, item.favsneaker].filter(Boolean).join(" ").toLowerCase();
    const matchesSearch = !searchText || searchable.includes(searchText);
    const matchesMemberFilter =
      memberFilter === "all" || (memberFilter === "connected" && isConnected(item)) || (memberFilter === "new" && new Date(item.date).getTime() >= Date.now() - WEEK_IN_MILLISECONDS);
    return matchesSearch && matchesBrand(item) && matchesMemberFilter;
  });

  filteredProfiles.sort((first, second) => {
    if (sortBy === "newest") return new Date(second.date) - new Date(first.date);
    if (sortBy === "name") return (first.user?.name || "").localeCompare(second.user?.name || "");
    return (second.friends?.length || 0) - (first.friends?.length || 0);
  });

  const totalPages = Math.max(1, Math.ceil(filteredProfiles.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const visibleProfiles = filteredProfiles.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const firstResult = filteredProfiles.length ? (safePage - 1) * PAGE_SIZE + 1 : 0;
  const lastResult = Math.min(safePage * PAGE_SIZE, filteredProfiles.length);
  const hasFilters = Boolean(search.trim()) || selectedBrand !== "all" || memberFilter !== "all";
  const sortLabel = sortBy === "newest" ? "Newest Members" : sortBy === "name" ? "Name" : "Most Connections";

  const clearFilters = () => {
    setSearch("");
    setSelectedBrand("all");
    setMemberFilter("all");
    setCurrentPage(1);
  };

  const handleFollow = async (targetProfileId) => {
    if (!auth.isAuthenticated) return;
    if (!currentProfile?._id) {
      navigate("/create-profile");
      return;
    }

    setRequestingIds((ids) => [...ids, targetProfileId]);
    const sent = await sendFriendRequest(targetProfileId, currentProfile._id);
    if (sent) setRequestedIds((ids) => [...new Set([...ids, targetProfileId])]);
    setRequestingIds((ids) => ids.filter((id) => id !== targetProfileId));
  };

  const pageNumbers =
    totalPages <= 5
      ? Array.from({ length: totalPages }, (_, index) => index + 1)
      : safePage <= 3
        ? [1, 2, 3, "ellipsis", totalPages]
        : safePage >= totalPages - 2
          ? [1, "ellipsis", totalPages - 2, totalPages - 1, totalPages]
          : [1, "ellipsis-start", safePage - 1, safePage, safePage + 1, "ellipsis-end", totalPages];

  return (
    <main className="profiles">
      <section
        className="profiles__hero"
        style={{ backgroundImage: `url(${profilesHero})` }}
        aria-labelledby="profiles-title"
      >
        <img
          className="profiles__hero-overlay"
          src={profilesHeroOverlay}
          alt=""
          aria-hidden="true"
        />
        <div className="profiles__hero-content">
          <p className="profiles__eyebrow">Profiles</p>
          <h1
            className="heading-1 profiles__hero-content__hero-heading"
            id="profiles-title"
          >
            Find the people behind
            <br />
            the <span>Collections.</span>
          </h1>
          <p className="profiles__intro">Browse collectors, follow the ones whose taste you trust, and see what's in their rotation.</p>
          <ul className="profiles__stats">
            <li className="profiles__stat">
              <dd>{profiles.length.toLocaleString()}</dd>
              <dt>Members</dt>
            </li>
            <li className="profiles__stat">
              <dd>{sneakerTotal.toLocaleString()}</dd>
              <dt>Sneakers Owned</dt>
            </li>
            <li className="profiles__stat">
              <dd>{joinedThisWeek.toLocaleString()}</dd>
              <dt>Joined This Week</dt>
            </li>
          </ul>
        </div>
      </section>

      <div className="profiles__content">
        {featuredProfiles.length > 0 && (
          <section
            className="profiles__featured"
            aria-labelledby="featured-collectors-title"
          >
            <div className="profiles__section-heading">
              <h2
                className="heading-2 featured-collectors-title"
                id="featured-collectors-title"
              >
                <img
                  src={profilesStar}
                  alt=""
                  aria-hidden="true"
                />
                Featured Collectors
              </h2>
              <p>Selected members of the community</p>
            </div>
            <div className="profiles__featured-grid">
              {featuredProfiles.map((item) => (
                <FeaturedCollectorCard
                  key={item._id}
                  profile={item}
                />
              ))}
            </div>
          </section>
        )}

        <section
          className="profiles__directory"
          aria-label="Browse community profiles"
        >
          <div className="profiles__toolbar">
            <label
              className="profiles__search"
              htmlFor="profile-search"
            >
              <img
                src={profilesSearch}
                alt=""
                aria-hidden="true"
              />
              <input
                id="profile-search"
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search members by name, sneaker, or city..."
              />
            </label>
            <label className="profiles__sort">
              <span>Sort by</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="connections">Most Connections</option>
                <option value="newest">Newest Members</option>
                <option value="name">Name</option>
              </select>
            </label>
            <div
              className="profiles__view-toggle"
              role="group"
              aria-label="Profile layout"
            >
              <button
                type="button"
                aria-pressed={viewMode === "grid"}
                onClick={() => setViewMode("grid")}
              >
                Grid
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "list"}
                onClick={() => setViewMode("list")}
              >
                List
              </button>
            </div>
          </div>

          <div className="profiles__filter-bar">
         
            <div
              className="profiles__member-filters"
              role="group"
              aria-label="Filter members"
            >
              <Button
                type="button"
                className={`${memberFilter === "all" ? "is-active" : ""}`}
                aria-pressed={memberFilter === "all"}
                onClick={() => {
                  setMemberFilter("all");
                  setCurrentPage(1);
                }}
              >
                All Members
              </Button>
              <Button
                type="button"
                className={memberFilter === "connected" ? "is-active" : ""}
                aria-pressed={memberFilter === "connected"}
                onClick={() => {
                  setMemberFilter("connected");
                  setCurrentPage(1);
                }}
              >
                Connected
              </Button>
              <Button
                type="button"
                className={memberFilter === "new" ? "is-active" : ""}
                aria-pressed={memberFilter === "new"}
                onClick={() => {
                  setMemberFilter("new");
                  setCurrentPage(1);
                }}
              >
                New Members
              </Button>
            </div>
          </div>

          <div className="profiles__results-bar">
            <p aria-live="polite">
              Showing {firstResult}-{lastResult} of {filteredProfiles.length.toLocaleString()} members
            </p>
            <div className="profiles__sort">
              <span>Sorted: {sortLabel}</span>
              <button
                type="button"
                onClick={clearFilters}
                disabled={!hasFilters}
              >
                Clear all
              </button>
            </div>
          </div>

          {profile.loading ? (
            <Spinner />
          ) : profile.profiles === null ? (
            <div className="profiles__empty-state">
              <h2 className="heading-2">Profiles are unavailable right now</h2>
              <p>We couldn't load the community directory. Please try again later.</p>
              <Button
                primary
                rounded
                onClick={getProfiles}
              >
                Retry
              </Button>
            </div>
          ) : visibleProfiles.length > 0 ? (
            <div className={`profiles__members profiles__members--${viewMode}`}>
              {visibleProfiles.map((item) => {
                const isSelf = String(currentProfile?._id || "") === String(item._id);
                const isFollowing = isConnected(item);
                const hasRequest = item.friendRequests?.some((request) => String(request._id || "") === String(currentProfile?._id || "") || request.handle === currentProfile?.handle);
                // Checked in priority order; the first match decides the card's button state and label.
                const connectionState = isSelf
                  ? "self"
                  : isFollowing
                    ? "following"
                    : requestingIds.includes(item._id)
                      ? "requesting"
                      : requestedIds.includes(item._id) || hasRequest
                        ? "requested"
                        : auth.isAuthenticated && !currentProfile
                          ? "create"
                          : "follow";

                return (
                  <ProfileCard
                    key={item._id}
                    id={item._id}
                    variant="directory"
                    viewMode={viewMode}
                    name={item.user?.name || item.handle}
                    avatar={item.user?.avatar || item.avatar}
                    favSneaker={item.favsneaker}
                    location={item.location}
                    handle={item.handle}
                    sneakerCount={Array.isArray(item.mycollection) ? item.mycollection.length : 0}
                    postCount={getPostCount(posts, item)}
                    connectionCount={Array.isArray(item.friends) ? item.friends.length : 0}
                    connectionState={connectionState}
                    canFollow={auth.isAuthenticated && !isSelf}
                    onFollow={handleFollow}
                  />
                );
              })}
            </div>
          ) : (
            <div className="profiles__empty-state">
              <span className="profiles__empty-icon">
                <img
                  src={profilesSearch}
                  alt=""
                  aria-hidden="true"
                />
              </span>
              <h2 className="heading-2">No members match those filters</h2>
              <p>Try a different search or clear the selected filters to see more members.</p>
              <Button
                primary
                rounded
                onClick={clearFilters}
              >
                Clear filters
              </Button>
            </div>
          )}

          {filteredProfiles.length > PAGE_SIZE && (
            <nav
              className="profiles__pagination"
              aria-label="Profile pages"
            >
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setCurrentPage(safePage - 1)}
                aria-label="Previous page"
              >
                Previous
              </button>
              {pageNumbers.map((pageNumber) =>
                typeof pageNumber === "number" ? (
                  <button
                    type="button"
                    key={pageNumber}
                    className={safePage === pageNumber ? "is-active" : ""}
                    aria-current={safePage === pageNumber ? "page" : undefined}
                    onClick={() => setCurrentPage(pageNumber)}
                  >
                    {pageNumber}
                  </button>
                ) : (
                  <span
                    key={pageNumber}
                    aria-hidden="true"
                  >
                    ...
                  </span>
                ),
              )}
              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => setCurrentPage(safePage + 1)}
                aria-label="Next page"
              >
                Next
              </button>
            </nav>
          )}
        </section>
      </div>
    </main>
  );
};

const mapStateToProps = (state) => ({
  profile: state.profile,
  auth: state.auth,
  postState: state.post,
});

export const AllProfiles = connect(mapStateToProps, {
  getProfiles,
  getFeaturedProfiles,
  getPosts,
  sendFriendRequest,
})(Profiles);
