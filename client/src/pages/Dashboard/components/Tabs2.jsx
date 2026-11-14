import React from "react";
import { Button } from "components/ui/buttons";
import createEditIcon from "assets/img/icons/icon-create-edit.svg";
import sneakerIcon from "assets/img/icons/icon-sneaker.svg";
import createListIcon from "assets/img/icons/icon=create-list.svg";
import userIcon from "assets/img/icons/icon-user.svg";
import articleIcon from "assets/img/icons/icon-article.svg";

/** Icon + label used inside every quick-action button. The icon is decorative, the label names the action. */
const ActionContent = ({ icon, label }) => (
  <>
    <img
      src={icon}
      alt=""
      aria-hidden="true"
    />
    {label}
  </>
);

/**
 * Quick-action row under the profile summary.
 *
 * Buttons that go to another page use Button's `to` prop (rendered as a router
 * link); the others switch the dashboard tab through `setCurrentView`.
 *
 * @param {object} user logged-in user; used for the author/admin-only "Create Article" action
 * @param {(view: string) => void} setCurrentView switches the dashboard view (keys are defined in DashBoardView)
 */
export const Dashboardtabs = ({ user, onShowView, setCurrentView }) => {
  // Same rule as AuthorRoute, which guards /createarticle: only authors and admins can write articles.
  const canCreateArticle = Boolean(user && (user.role === "author" || user.role === "admin"));

  return (
    <div
      className="dashboard-actions"
      role="group"
      aria-label="Quick actions"
    >
      <Button
        primary
        rounded
        // to="/createpost"
        onClick={() => setCurrentView("create-post")}
      >
        <ActionContent
          icon={createEditIcon}
          label="Create Post"
        />
      </Button>

      <Button
        primary
        rounded
        // to="/addsneaker"
        onClick={() => setCurrentView("create-sneaker")}
      >
        <ActionContent
          icon={sneakerIcon}
          label="Add Sneaker"
        />
      </Button>

      {/* Lists are created from the Saved Lists tab, which already has the create-list form. */}
      <Button
        primary
        rounded
        type="button"
        onClick={() => setCurrentView("create-list")}
      >
        <ActionContent
          icon={createListIcon}
          label="Create List"
        />
      </Button>

      {canCreateArticle && (
        <Button
          primary
          rounded
          // to="/createarticle"
          onClick={() => setCurrentView("create-article")}
        >
          <ActionContent
            icon={articleIcon}
            label="Create Article"
          />
        </Button>
      )}

      <Button
        primaryDarker
        rounded
        to="/edit-profile"
      >
        <ActionContent
          icon={userIcon}
          label="Edit Profile"
        />
      </Button>

      <Button
        primaryDarker
        rounded
        type="button"
        onClick={() => setCurrentView("notifications")}
      >
        <ActionContent
          icon={createEditIcon}
          label="View Notifications"
        />
      </Button>
    </div>
  );
};
