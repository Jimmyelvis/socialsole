import React from "react";
import { Panel } from "components/ui/Panel";
import { Button } from "components/ui/buttons";
import TextFieldGroup from "components/ui/Forms/TextFieldGroup";
import SelectListGroup from "components/ui/Forms/SelectListGroup";
import searchIcon from "assets/img/pages/profiles-search.svg";
import filterIcon from "assets/img/icons/icon-search-settings.svg";
import { DEFAULT_TIMELINE_FILTERS } from "../utils/timeline";

/* Tab labels and the DashboardView keys they switch to */
const TABS = [
  { view: "timeline", label: "Timeline" },
  { view: "your-comments", label: "Comments" },
  { view: "liked-content", label: "Liked" },
  { view: "saved-content", label: "Saved Lists" },
];

/* Content-type chips; `type` matches the `type` field on timeline entries */
const TYPE_FILTERS = [
  { type: "all", label: "All" },
  { type: "post", label: "Posts" },
  { type: "sneaker", label: "Sneakers" },
  { type: "article", label: "Articles" },
];

const SORT_OPTIONS = [
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
];

/**
 * Panel with the dashboard tabs and, on the Timeline tab, the search / content
 * type / sort controls that filter the feed.
 *
 * The selected tab is not stored here: `currentView` lives in Dashboard_Home so
 * the quick-action buttons can switch tabs too. The filter values are lifted
 * for the same reason (the feed reads them).
 *
 * @param {string} currentView active dashboard view key
 * @param {(view: string) => void} setCurrentView switches the view
 * @param {{query: string, type: string, sort: string}} filters current timeline filters
 * @param {(changes: object) => void} onFiltersChange merges a partial change into the filters
 * @param {() => void} onResetFilters restores the default filters
 */
export const Filter_section = ({ currentView, setCurrentView, filters, onFiltersChange, onResetFilters }) => {
  // The "notifications" view is not a tab, so no tab is selected for it; keep the first one focusable.
  const selectedIndex = TABS.findIndex((tab) => tab.view === currentView);
  const focusableIndex = selectedIndex >= 0 ? selectedIndex : 0;

  const hasActiveFilters = Boolean(filters.query.trim()) || filters.type !== DEFAULT_TIMELINE_FILTERS.type || filters.sort !== DEFAULT_TIMELINE_FILTERS.sort;

  /** Left/Right arrows move between tabs, wrapping at the ends (standard tab-list keyboard behavior). */
  const handleTabKeyDown = (event, index) => {
    const offset = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!offset) return;

    event.preventDefault();
    const nextTab = TABS[(index + offset + TABS.length) % TABS.length];
    setCurrentView(nextTab.view);

    const nextElement = document.getElementById(`dashboard-tab-${nextTab.view}`);
    if (nextElement) nextElement.focus();
  };

  return (
    <Panel className="dashboard-toolbar">
      {/* Tabs. Each one controls the #dashboard-feed panel rendered by Dashboard_Home. */}
      <div
        className="dashboard-toolbar__tabs"
        role="tablist"
        aria-label="Dashboard sections"
      >
        {TABS.map((tab, index) => (
          <Button
            key={tab.view}
            type="button"
            role="tab"
            id={`dashboard-tab-${tab.view}`}
            aria-selected={currentView === tab.view}
            aria-controls="dashboard-feed"
            tabIndex={index === focusableIndex ? 0 : -1}
            className={`dashboard-toolbar__tab${currentView === tab.view ? " is-active" : ""}`}
            onClick={() => setCurrentView(tab.view)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
          >
            {tab.label}
          </Button>
        ))}
      </div>

      {/* The controls filter the timeline feed only, so the other tabs do not show them. */}
      {currentView === "timeline" && (
        <div className="dashboard-toolbar__controls">
          <div className="dashboard-toolbar__search">
            <TextFieldGroup
              name="timelineSearch"
              type="search"
              value={filters.query}
              onChange={(event) => onFiltersChange({ query: event.target.value })}
              placeholder="Search your timeline"
              ariaLabel="Search your timeline"
              icon={searchIcon}
            />
          </div>

          <div
            className="dashboard-toolbar__types"
            role="group"
            aria-label="Show only"
          >
            {TYPE_FILTERS.map((option) => (
              <Button
                key={option.type}
                type="button"
                aria-pressed={filters.type === option.type}
                className={`dashboard-toolbar__type${filters.type === option.type ? " is-active" : ""}`}
                onClick={() => onFiltersChange({ type: option.type })}
              >
                {option.label}
              </Button>
            ))}
          </div>

          <div className="dashboard-toolbar__sort">
            <span aria-hidden="true">Sort by:</span>
            <SelectListGroup
              name="timelineSort"
              value={filters.sort}
              onChange={(event) => onFiltersChange({ sort: event.target.value })}
              options={SORT_OPTIONS}
              ariaLabel="Sort timeline"
            />
          </div>

          <Button
            type="button"
            className="dashboard-toolbar__reset"
            onClick={onResetFilters}
            disabled={!hasActiveFilters}
            aria-label="Reset timeline filters"
            title="Reset timeline filters"
          >
            <img
              src={filterIcon}
              alt=""
              aria-hidden="true"
            />
          </Button>
        </div>
      )}
    </Panel>
  );
};
