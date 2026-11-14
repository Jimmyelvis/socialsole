import React, { useState } from "react";
import { Panel } from "components/ui/Panel";
import { Avatar } from "components/ui/avatar";
import { Button } from "components/ui/buttons";
import Spinner from "components/common/Spinner";
import { Link } from "react-router-dom";
import Modal from "components/ui/Modal";
import { useModal } from "context/modalContext";
import { FollowersModal } from "./FollowersModal";
import { formatCount } from "../utils/timeline";
import sneakersIcon from "assets/img/icons/icon-stat-sneakers.svg";
import postsIcon from "assets/img/icons/icon-stat-posts.svg";
import followersIcon from "assets/img/icons/icon-stat-followers.svg";
import followingIcon from "assets/img/icons/icon-stat-following.svg";

/** How many follower avatars are stacked before the "& N more followers" summary takes over. */
const MAX_FOLLOWER_AVATARS = 5;

/**
 * Profile summary panel at the top of the dashboard (it overlaps the banner).
 *
 * @param {object|null} profile current user's profile; null while loading, {} when none exists yet
 * @param {object} user logged-in user from the auth state (name, avatar)
 * @param {object[]} friends the user's friends, each with a populated `user` (name, avatar)
 * @param {{sneakers: number, posts: number, followers: number, following: number}} stats totals shown in the stats row
 * @param {boolean} statsReady false until the timeline has loaded; sneaker/post totals are derived from it
 */
export const DashboardHeader = ({ profile, user, friends, stats, statsReady }) => {
  const { openModal } = useModal();

  /**
   * Piece of state that will be used to determine, what component
   * that wil be rendered in the modal
   */
  const [modalTarget, setModalTarget] = useState(null);

  const compOrigin = "dashboard-header";

  // The friends request can fail and leave a non-array in the store, so never assume a list.
  const followers = Array.isArray(friends) ? friends : [];
  const shownFollowers = followers.slice(0, MAX_FOLLOWER_AVATARS);
  const remainingFollowers = followers.length - shownFollowers.length;

  /** Text next to the avatar stack, e.g. "& 69 more followers" or "3 followers". */
  const followersSummary =
    remainingFollowers > 0
      ? `& ${remainingFollowers} more follower${remainingFollowers === 1 ? "" : "s"}`
      : `${followers.length} follower${followers.length === 1 ? "" : "s"}`;

  /** Opens the shared modal and tells it to render the full followers list. */
  const openFollowersModal = () => {
    openModal(compOrigin);
    setModalTarget("followers_overlay");
  };

  /**
   * Check what is the target state, then determine
   * what component should be rendered in the modal.
   */
  const checkTarget = () => {
    if (modalTarget === "followers_overlay") {
      return <FollowersModal followers={followers} />;
    }
  };

  /** The four totals. Sneaker/post counts come from the timeline, so they show a dash until it has loaded. */
  const statItems = [
    { key: "sneakers", label: "Sneakers", icon: sneakersIcon, value: stats.sneakers, needsTimeline: true },
    { key: "posts", label: "Posts", icon: postsIcon, value: stats.posts, needsTimeline: true },
    { key: "followers", label: "Followers", icon: followersIcon, value: stats.followers },
    { key: "following", label: "Following", icon: followingIcon, value: stats.following },
  ];

  let dashboardHeader;

  // Only the first load shows a spinner; later profile requests must not blank this panel.
  if (profile === null) {
    dashboardHeader = <Spinner />;
  } else {
    // Check if logged in user has profile data
    if (Object.keys(profile).length > 0) {
      const firstName = ((user && user.name) || "").split(" ")[0];

      dashboardHeader = (
        <React.Fragment>
          <div className="dashboard-header__avatar">
            <Avatar avatar={user && user.avatar} />
          </div>

          <div className="dashboard-header__info">
            <h1 className="heading-1 dashboard-header__title">
              Welcome Back,{" "}
              <Link
                to={`/profile/${profile.handle}`}
                className="profilename"
              >
                {firstName}
              </Link>
            </h1>

            <div className="dashboard-header__followers">
              <div className="dashboard-header__avatars">
                {shownFollowers.map((follower) => (
                  <Avatar
                    key={follower._id}
                    avatar={follower.user && follower.user.avatar}
                  />
                ))}
              </div>

              {/* Opens the full followers list in the modal; with no followers there is nothing to open. */}
              {followers.length > 0 ? (
                <Button
                  type="button"
                  className="dashboard-header__summary"
                  onClick={openFollowersModal}
                >
                  {followersSummary}
                </Button>
              ) : (
                <p className="dashboard-header__summary">No followers yet</p>
              )}
            </div>

            <ul
              className="dashboard-header__stats"
              aria-label="Your totals"
            >
              {statItems.map((item) => (
                <li
                  className="dashboard-header__stat"
                  key={item.key}
                >
                  <img
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                  />
                  <strong>{item.needsTimeline && !statsReady ? "—" : formatCount(item.value)}</strong>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </React.Fragment>
      );
    } else {
      // User is logged in but has no profile
      dashboardHeader = (
        <React.Fragment>
          <div className="dashboard-header__avatar">
            <Avatar avatar={user && user.avatar} />
          </div>

          <div className="dashboard-header__info">
            <h1 className="heading-1 dashboard-header__title">Welcome {user && user.name}</h1>

            <p className="dashboard-header__summary">You have not yet setup a profile, why not set one up?</p>
            <Button
              primary
              rounded
              to="/create-profile"
            >
              Create Profile
            </Button>
          </div>
        </React.Fragment>
      );
    }
  }

  return (
    <>
      <Panel
        frosted
        className="dashboard-header"
      >
        {dashboardHeader}
      </Panel>

      <Modal
        selector={"#modal"}
        modalTarget={modalTarget}
        modalOrigin={compOrigin}
      >
        {checkTarget()}
      </Modal>
    </>
  );
};
