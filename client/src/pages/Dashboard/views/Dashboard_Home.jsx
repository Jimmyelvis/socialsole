import React, { useState, useEffect, useMemo, useRef } from "react";
import { connect } from "react-redux";
import { getCurrentProfile, deleteAccount, getFriends, getTimeline } from "actions/profileActions";
import { Dashboardtabs } from "../components/Tabs2";
import { DashboardHeader } from "../components/DashboardHeader";
import { DashboardView } from "../components/DashBoardView";
import Spinner from "components/common/Spinner";
import { useDocumentTitle } from "hooks/useDocumentTitle";
import { FullImageHeader } from "components/ui/headers/fullImageHeader";
import { Saved_lists_widget } from "../components/widgets/Saved_lists_widget";
import { Who_to_follow_widget } from "../components/widgets/Who_to_follow_widget";
import { Recent_activity_widget } from "../components/widgets/Recent_activity_widget";
import { Filter_section } from "../components/Filter_section";
import { DEFAULT_TIMELINE_FILTERS, getProfileStats, buildRecentActivity } from "../utils/timeline";
import bannerFallback from "assets/img/dash-bg.jpg";

/**
 * Dashboard home (route: /dashboard, wrapped in PrivateRoute).
 *
 * Layout, top to bottom: full-width banner, overlapping profile summary,
 * quick-action buttons, the tabs + timeline controls panel, then the content
 * area (feed on the left, widgets on the right while the timeline is shown).
 *
 * This component owns the state shared by those pieces:
 *  - currentView: which dashboard tab is shown (see DashboardView for the keys)
 *  - timelineFilters: search text / content type / sort used by the timeline feed
 *  - timelineStatus: whether the timeline request has finished, so stats and the
 *    feed can show a loading state instead of briefly claiming "0" or "empty"
 */
const Dashboard = ({ getCurrentProfile, deleteAccount, getFriends, getTimeline, auth, profile: { profile, loading, friends, timeline } }) => {
  /* State Variables */
  const [currentView, setCurrentView] = useState("timeline");
  const [timelineFilters, setTimelineFilters] = useState(DEFAULT_TIMELINE_FILTERS);
  const [timelineStatus, setTimelineStatus] = useState("loading");
  const { user } = auth;

  // Used by "View all activity" to bring the feed back into view.
  const feedRef = useRef(null);

  useDocumentTitle("Your Dashboard");

  // A logged-in user may not have created a profile yet; the profile state is then an empty object.
  const hasProfile = Boolean(profile && profile._id);

  useEffect(() => {
    getCurrentProfile();
  }, []);

  useEffect(() => {
    if (profile) {
      getFriends();
    }
  }, [profile]);

  /**
   * The people whose posts/sneakers make up the timeline: the user's friends
   * plus the user. Memoized so the timeline request only re-runs when the
   * profile itself changes.
   */
  const timelinePeople = useMemo(() => (hasProfile ? [...(profile.friends || []), profile] : null), [hasProfile, profile]);

  /**
   * Fetches the timeline once per profile change. It lives here (not in the
   * timeline view) because the stats panel and the activity widget read the
   * same data, and switching tabs would otherwise refetch it. The `cancelled`
   * flag stops a late response from updating state after the profile changed.
   */
  useEffect(() => {
    if (!timelinePeople) return undefined;

    let cancelled = false;
    setTimelineStatus("loading");

    Promise.resolve(getTimeline(timelinePeople)).then(() => {
      if (!cancelled) setTimelineStatus("ready");
    });

    return () => {
      cancelled = true;
    };
  }, [getTimeline, timelinePeople]);

  const stats = useMemo(() => getProfileStats({ timeline, profile }), [timeline, profile]);
  const activity = useMemo(() => buildRecentActivity({ timeline, profile }), [timeline, profile]);

  /** Merges a partial change (e.g. { type: "post" }) into the timeline filters. */
  const updateTimelineFilters = (changes) => setTimelineFilters((current) => ({ ...current, ...changes }));

  /** Puts the timeline controls back to their defaults. */
  const resetTimelineFilters = () => setTimelineFilters(DEFAULT_TIMELINE_FILTERS);

  /** "View all activity": the activity list is built from the timeline, so show the unfiltered feed. */
  const showAllActivity = () => {
    setCurrentView("timeline");
    resetTimelineFilters();
    if (feedRef.current) feedRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Widgets sit beside the feed only on the timeline tab; the other tabs use the full width.
  const showSidebar = hasProfile && currentView === "timeline";
  const isDashboardTab = ["timeline", "your-comments", "liked-content", "saved-content"].includes(currentView);

  /* The banner photo is the profile's own photo; the bundled gradient is used until one is uploaded. */
  const bannerImage = (profile && profile.profilephoto) || bannerFallback;

  return (
    <main className="dashboard">
      {loading && profile === null ? (
        <Spinner />
      ) : (
        <React.Fragment>
          {/* Full-width banner. The key remounts it when the photo changes because FullImageHeader reads `image` once on mount. */}
          <FullImageHeader
            key={bannerImage}
            image={bannerImage}
            variant="dashboard"
            overlay={false}
            className="dashboard-banner"
          />

          {/* Profile summary panel that overlaps the bottom of the banner */}
          <DashboardHeader
            profile={profile}
            loading={loading}
            user={user}
            friends={friends}
            stats={stats}
            statsReady={timelineStatus === "ready"}
          />

          {hasProfile && (
            <React.Fragment>
              {/* Quick actions */}
              <Dashboardtabs
                user={user}
                onShowView={setCurrentView}
                currentView={currentView}
                setCurrentView={setCurrentView}
              />

              {/* Tabs plus the search / type / sort controls (the controls only apply to the timeline tab) */}
              <Filter_section
                currentView={currentView}
                setCurrentView={setCurrentView}
                filters={timelineFilters}
                onFiltersChange={updateTimelineFilters}
                onResetFilters={resetTimelineFilters}
              />

              {/* Content area: feed (named grid column) and widget sidebar */}
              <div className={`dashboard-body${showSidebar ? " dashboard-body--with-sidebar" : ""}`}>
                <section
                  className="dashboard-feed"
                  id="dashboard-feed"
                  role={isDashboardTab ? "tabpanel" : "region"}
                  // Creation and notifications views do not have corresponding dashboard tabs.
                  aria-labelledby={isDashboardTab ? `dashboard-tab-${currentView}` : undefined}
                  aria-label={isDashboardTab ? undefined : currentView.replace(/-/g, " ")}
                  ref={feedRef}
                >
                  <DashboardView
                    currentView={currentView}
                    onShowView={setCurrentView}
                    profile={profile}
                    loading={loading}
                    user={user}
                    filters={timelineFilters}
                    timelineStatus={timelineStatus}
                    onResetFilters={resetTimelineFilters}
                  />
                </section>

                {showSidebar && (
                  <aside
                    className="dashboard-sidebar"
                    aria-label="Saved lists, suggestions and recent activity"
                  >
                    <Saved_lists_widget
                      lists={profile.lists}
                      onViewAll={() => setCurrentView("saved-content")}
                      onCreate={() => setCurrentView("saved-content")}
                    />
                    <Who_to_follow_widget />
                    <Recent_activity_widget
                      activity={activity}
                      loading={timelineStatus !== "ready"}
                      onViewAll={showAllActivity}
                    />
                  </aside>
                )}
              </div>
            </React.Fragment>
          )}
        </React.Fragment>
      )}
    </main>
  );
};

const mapStateToProps = (state) => ({
  profile: state.profile,
  auth: state.auth,
});

export const Dashboard_Home = connect(mapStateToProps, { getCurrentProfile, deleteAccount, getFriends, getTimeline })(Dashboard);
