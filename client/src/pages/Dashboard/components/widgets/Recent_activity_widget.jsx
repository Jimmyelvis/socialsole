import React from "react";
import { Link } from "react-router-dom";
import { Panel } from "components/ui/Panel";
import { Avatar } from "components/ui/avatar";
import { Button } from "components/ui/buttons";
import { formatShortTime } from "../../utils/timeline";

/**
 * Sidebar widget listing recent activity.
 *
 * The items are built by buildRecentActivity (utils/timeline.js) from existing
 * data: pending connection requests and the newest posts/sneakers from other
 * members. There is no like/comment activity feed in the backend, so those
 * events do not appear here.
 *
 * @param {{id: string, name: string, avatar: string, action: string, detail?: string, link: string, date: string|null}[]} activity
 * @param {boolean} loading true while the timeline the list is derived from is still loading
 * @param {() => void} onViewAll shows the full, unfiltered timeline
 */
export const Recent_activity_widget = ({ activity, loading, onViewAll }) => {
  let content;

  if (activity.length > 0) {
    content = (
      <ul className="dashboard-widget__list">
        {activity.map((item) => (
          <li
            className="dashboard-widget__item"
            key={item.id}
          >
            <Avatar avatar={item.avatar} />

            <p className="dashboard-widget__activity">
              <Link
                to={item.link}
                className="dashboard-widget__name"
              >
                {item.name}
              </Link>{" "}
              {item.action}
              {item.detail && <span className="dashboard-widget__detail"> “{item.detail}”</span>}
            </p>

            {/* Connection requests carry no timestamp, so only dated items show a time. */}
            {item.date && <time dateTime={item.date}>{formatShortTime(item.date)}</time>}
          </li>
        ))}
      </ul>
    );
  } else {
    content = <p className="dashboard-widget__empty">{loading ? "Loading activity…" : "No recent activity yet."}</p>;
  }

  return (
    <Panel className="dashboard-widget">
      <div className="dashboard-widget__header">
        <h2 className="heading-2 dashboard-widget__title">Recent Activity</h2>
      </div>

      {content}

      <Button
        primary
        rounded
        type="button"
        className="dashboard-widget__cta"
        onClick={onViewAll}
      >
        View all activity
      </Button>
    </Panel>
  );
};
