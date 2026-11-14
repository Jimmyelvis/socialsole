import React, { useMemo } from "react";
import { connect } from "react-redux";
import Spinner from "components/common/Spinner";
import { Button } from "components/ui/buttons";
import { TimelineCard } from "./components/TimelineCard";
import { filterTimeline, DEFAULT_TIMELINE_FILTERS } from "../../../utils/timeline";

/**
 * Timeline feed: the user's own posts and sneakers plus those of their friends,
 * newest first.
 *
 * The timeline itself is requested by Dashboard_Home (the stats panel and the
 * activity widget share that data), so this view only reads it from the store
 * and applies the search / type / sort controls.
 *
 * @param {object} profile the profile slice of the store; `timeline` holds the entries
 * @param {{query: string, type: string, sort: string}} filters controls from the toolbar
 * @param {"loading"|"ready"} status whether the timeline request has finished
 * @param {() => void} onResetFilters restores the default controls
 *
 * The defaults keep the view working when it is rendered without controls
 * (DashboardView's fallback case).
 */
const Time_Line = ({ profile: { timeline }, filters = DEFAULT_TIMELINE_FILTERS, status = "ready", onResetFilters }) => {
  const allEntries = timeline || [];

  // Re-run the filter only when the data or a control changes.
  const entries = useMemo(() => filterTimeline(allEntries, filters), [allEntries, filters]);

  let content;

  if (status !== "ready" && allEntries.length === 0) {
    // First load: nothing to show yet.
    content = <Spinner />;
  } else if (allEntries.length === 0) {
    // The request finished but there is nothing to display.
    content = (
      <div className="timeline-empty">
        <h3 className="heading-3">Your timeline is empty</h3>
        <p>Posts and sneakers from you and the people you follow will show up here.</p>
        <Button
          primary
          rounded
          to="/createpost"
        >
          Create a post
        </Button>
      </div>
    );
  } else if (entries.length === 0) {
    // There is a timeline, but the search / type controls exclude every entry.
    content = (
      <div className="timeline-empty">
        <h3 className="heading-3">No entries match your filters</h3>
        <p>Try a different search or content type.</p>
        <Button
          primary
          rounded
          type="button"
          onClick={onResetFilters}
        >
          Reset filters
        </Button>
      </div>
    );
  } else {
    // Entries are posts or sneakers; TimelineCard picks the layout from each entry's `type`.
    content = entries.map((entry) => (
      <TimelineCard
        key={`${entry.type}-${entry._id}`}
        {...entry}
      />
    ));
  }

  return (
    <div className="timeline-entries">
      <h2 className="heading-2 visually-hidden">Timeline</h2>
      {content}
    </div>
  );
};

const mapStateToProps = (state) => ({
  profile: state.profile,
});

export const TimeLine = connect(mapStateToProps)(Time_Line);
