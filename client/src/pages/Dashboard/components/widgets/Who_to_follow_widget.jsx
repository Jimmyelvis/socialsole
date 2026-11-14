import React, { useEffect, useMemo, useRef, useState } from "react";
import { connect } from "react-redux";
import { Link } from "react-router-dom";
import { Panel } from "components/ui/Panel";
import { Avatar } from "components/ui/avatar";
import { Button } from "components/ui/buttons";
import { getProfiles, sendFriendRequest } from "actions/profileActions";
import { getSuggestedProfiles } from "../../utils/timeline";

/**
 * Sidebar widget suggesting members to connect with.
 *
 * Data: the full profile list (/api/profile/all, requested on mount) filtered
 * by getSuggestedProfiles. The Follow button uses the same friend-request
 * action as the Profiles page. The backend only has mutual connections, so a
 * click sends a request ("Requested") rather than following instantly.
 *
 * @param {object} profile the profile slice: `profile` (current user), `profiles` (everyone), `loading`
 */
const Who_to_follow = ({ profile: { profile, profiles, loading }, getProfiles, sendFriendRequest }) => {
  // Ids with a request in flight / already sent during this visit
  const [requestingIds, setRequestingIds] = useState([]);
  const [requestedIds, setRequestedIds] = useState([]);

  // Prevents state updates if the user leaves the page while a request is pending.
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    getProfiles();
  }, [getProfiles]);

  // `profiles` is null when the request failed.
  const loadFailed = profiles === null;
  const suggestions = useMemo(() => getSuggestedProfiles({ profiles: Array.isArray(profiles) ? profiles : [], profile }), [profiles, profile]);

  /** Sends a connection request to `target` and records the outcome for its button. */
  const handleFollow = async (target) => {
    setRequestingIds((ids) => [...ids, target._id]);
    const sent = await sendFriendRequest(target._id, profile._id);

    if (!mounted.current) return;
    if (sent) setRequestedIds((ids) => [...ids, target._id]);
    setRequestingIds((ids) => ids.filter((id) => id !== target._id));
  };

  let content;

  if (loadFailed) {
    content = <p className="dashboard-widget__empty">Suggestions are unavailable right now.</p>;
  } else if (suggestions.length === 0) {
    content = <p className="dashboard-widget__empty">{loading ? "Loading suggestions…" : "No suggestions right now."}</p>;
  } else {
    content = (
      <ul className="dashboard-widget__list">
        {suggestions.map((suggestion) => {
          const name = (suggestion.user && suggestion.user.name) || suggestion.handle;
          const label = requestingIds.includes(suggestion._id) ? "Sending..." : requestedIds.includes(suggestion._id) ? "Requested" : "Follow";

          return (
            <li
              className="dashboard-widget__item"
              key={suggestion._id}
            >
              <Avatar avatar={suggestion.user && suggestion.user.avatar} />

              <div className="dashboard-widget__details">
                <Link
                  to={`/profile/${suggestion.handle}`}
                  className="dashboard-widget__name"
                >
                  {name}
                </Link>
                <p className="dashboard-widget__meta">@{suggestion.handle}</p>
              </div>

              <Button
                primary
                rounded
                type="button"
                className="dashboard-widget__follow"
                disabled={label !== "Follow"}
                onClick={() => handleFollow(suggestion)}
                aria-label={`${label} ${name}`}
              >
                {label}
              </Button>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <Panel className="dashboard-widget">
      <div className="dashboard-widget__header">
        <h2 className="heading-2 dashboard-widget__title">Who to follow</h2>

        {/* Plain navigation, so a link rather than a button */}
        <Link
          to="/profiles"
          className="dashboard-widget__link"
        >
          View all
        </Link>
      </div>

      {content}
    </Panel>
  );
};

const mapStateToProps = (state) => ({
  profile: state.profile,
});

export const Who_to_follow_widget = connect(mapStateToProps, { getProfiles, sendFriendRequest })(Who_to_follow);
