import React from "react";
import { Panel } from "components/ui/Panel";
import { Button } from "components/ui/buttons";
import listsIcon from "assets/img/icons/icon-lists.svg";

/** How many lists the sidebar widget shows; the full set lives on the Saved Lists tab. */
const MAX_LISTS = 4;

/**
 * Sidebar widget with a short preview of the user's saved lists.
 *
 * Lists come from `profile.lists` ({ _id, name, items[] }). Items only store an
 * id and type (no image), so every list uses the same list icon instead of a
 * photo thumbnail.
 *
 * @param {object[]} lists the user's saved lists (may be undefined for old profiles)
 * @param {() => void} onViewAll opens the Saved Lists tab
 * @param {() => void} onCreate opens the Saved Lists tab, which has the create-list form
 */
export const Saved_lists_widget = ({ lists, onViewAll, onCreate }) => {
  const previewLists = Array.isArray(lists) ? lists.slice(0, MAX_LISTS) : [];

  return (
    <Panel className="dashboard-widget">
      <div className="dashboard-widget__header">
        <h2 className="heading-2 dashboard-widget__title">Saved Lists</h2>

        <Button
          type="button"
          className="dashboard-widget__link"
          onClick={onViewAll}
        >
          View all
        </Button>
      </div>

      {previewLists.length > 0 ? (
        <ul className="dashboard-widget__list">
          {previewLists.map((list) => {
            const itemCount = (list.items && list.items.length) || 0;

            return (
              <li
                className="dashboard-widget__item"
                key={list._id}
              >
                <span className="dashboard-widget__thumb">
                  <img
                    src={listsIcon}
                    alt=""
                    aria-hidden="true"
                  />
                </span>

                <div className="dashboard-widget__details">
                  <p className="dashboard-widget__name">{list.name}</p>
                  <p className="dashboard-widget__meta">
                    {itemCount} item{itemCount === 1 ? "" : "s"}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="dashboard-widget__empty">You haven't created any lists yet.</p>
      )}

      <Button
        primary
        rounded
        type="button"
        className="dashboard-widget__cta"
        onClick={onCreate}
      >
        + Create New List
      </Button>
    </Panel>
  );
};
