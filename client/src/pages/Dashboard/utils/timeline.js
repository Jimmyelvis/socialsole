import dayjs from "dayjs";

/*
  Pure helpers used by the dashboard home page. They hold the filtering,
  counting and "derived data" logic so the components stay presentational and
  the rules are documented in one place.
*/

/** Initial values for the timeline controls: search text, content-type chip and sort order. */
export const DEFAULT_TIMELINE_FILTERS = { query: "", type: "all", sort: "newest" };

/**
 * Normalizes a Mongo reference to a string id. The API returns either a
 * populated object ({ _id, name, avatar }) or a bare id, depending on the
 * route, so every comparison goes through this helper.
 *
 * @param {object|string} ref populated document or raw id
 * @returns {string} the id, or "" when the reference is missing
 */
export const getId = (ref) => String((ref && ref._id) || ref || "");

/** Removes HTML tags so rich-text post bodies can be searched as plain text. */
const stripHtml = (html) => String(html || "").replace(/<[^>]*>/g, " ");

/**
 * Applies the dashboard timeline controls to the raw timeline.
 *
 * - type: "all" | "post" | "sneaker" | "article" (matches the item's `type`)
 * - query: case-insensitive match against headline, sneaker model/colorway,
 *   author name and the post text
 * - sort: "newest" (default) or "oldest", by the item's date
 *
 * @param {object[]} items timeline entries (posts and sneakers, each with a `type`)
 * @param {{query: string, type: string, sort: string}} filters
 * @returns {object[]} a new, filtered and sorted array (the input is not mutated)
 */
export const filterTimeline = (items, { query, type, sort }) => {
  const needle = query.trim().toLowerCase();

  const matches = items.filter((item) => {
    if (type !== "all" && item.type !== type) return false;
    if (!needle) return true;

    const haystack = [item.headline, item.model, item.colorway, item.user && item.user.name, stripHtml(item.text)]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return haystack.includes(needle);
  });

  const direction = sort === "oldest" ? 1 : -1;
  return matches.sort((first, second) => direction * (new Date(first.date) - new Date(second.date)));
};

/**
 * Counts for the profile summary panel.
 *
 * Sneaker and post totals are the current user's own entries found in the
 * timeline (the timeline also contains friends' entries, so it is filtered by
 * author). The backend only has mutual friendships, so "followers" and
 * "following" are both the size of the friends list.
 *
 * @param {{timeline: object[], profile: object}} source
 * @returns {{sneakers: number, posts: number, followers: number, following: number}}
 */
export const getProfileStats = ({ timeline, profile }) => {
  const myId = getId(profile && profile.user);
  const mine = timeline.filter((item) => getId(item.user) === myId);
  const connections = (profile && profile.friends && profile.friends.length) || 0;

  return {
    sneakers: mine.filter((item) => item.type === "sneaker").length,
    posts: mine.filter((item) => item.type === "post").length,
    followers: connections,
    following: connections,
  };
};

/** Compact number format used in the stats, e.g. 1200 -> "1.2K". */
export const formatCount = (value) => new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(value);

/**
 * Short relative time for the activity list ("now", "5m", "3h", "2d", "4w", "7mo", "6y").
 * Returns "" when there is no date (e.g. connection requests carry no timestamp).
 */
export const formatShortTime = (date) => {
  if (!date) return "";

  const minutes = dayjs().diff(dayjs(date), "minute");
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes}m`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d`;
  if (days < 30) return `${Math.floor(days / 7)}w`;
  if (days < 365) return `${Math.floor(days / 30)}mo`;

  return `${Math.floor(days / 365)}y`;
};

/**
 * Picks profiles to suggest in "Who to follow".
 *
 * Excludes the user's own profile, existing friends and anyone who already has
 * a pending request from the user, then favors the most connected members.
 *
 * @param {{profiles: object[], profile: object, limit?: number}} source `profiles` is the list from /api/profile/all
 * @returns {object[]} at most `limit` profiles
 */
export const getSuggestedProfiles = ({ profiles, profile, limit = 3 }) => {
  const myId = getId(profile);
  const friends = (profile && profile.friends) || [];
  const friendUserIds = new Set(friends.map((friend) => getId(friend.user)));
  const friendHandles = new Set(friends.map((friend) => friend.handle));

  return profiles
    .filter((candidate) => {
      if (getId(candidate) === myId) return false;
      if (friendUserIds.has(getId(candidate.user)) || friendHandles.has(candidate.handle)) return false;
      return !(candidate.friendRequests || []).some((request) => getId(request) === myId);
    })
    .sort((first, second) => ((second.friends && second.friends.length) || 0) - ((first.friends && first.friends.length) || 0))
    .slice(0, limit);
};

/**
 * Builds the "Recent Activity" list from data the API already provides:
 * pending connection requests sent to the user, followed by the newest posts
 * and sneakers shared by other members. The backend has no like/comment
 * activity feed, so those events are not represented.
 *
 * @param {{timeline: object[], profile: object, limit?: number}} source
 * @returns {{id: string, name: string, avatar: string, action: string, detail?: string, link: string, date: string|null}[]}
 */
export const buildRecentActivity = ({ timeline, profile, limit = 4 }) => {
  const myId = getId(profile && profile.user);

  const requests = ((profile && profile.friendRequests) || []).map((request) => ({
    id: `request-${request._id}`,
    name: request.name,
    avatar: request.avatar,
    action: "sent you a connection request",
    link: `/profile/${request.handle}`,
    date: null,
  }));

  const shared = timeline
    .filter((item) => getId(item.user) !== myId)
    .map((item) => ({
      id: `${item.type}-${item._id}`,
      name: item.user && item.user.name,
      avatar: item.user && item.user.avatar,
      action: item.type === "sneaker" ? "shared a sneaker" : "shared a post",
      detail: item.type === "sneaker" ? item.model : item.headline,
      link: `/${item.type}/${item._id}`,
      date: item.date,
    }));

  return [...requests, ...shared].slice(0, limit);
};
