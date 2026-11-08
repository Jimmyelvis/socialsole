import { Avatar } from "components/ui/avatar";
import { Button } from "components/ui/buttons";
import { Panel } from "components/ui/Panel";
import isEmpty from "utils/is-empty";
import { BsFacebook, BsInstagram, BsTwitter, BsYoutube } from "react-icons/bs";
import { TiSocialYoutubeCircular } from "react-icons/ti";
import { AiFillTwitterCircle } from "react-icons/ai";
import { AiFillInstagram } from "react-icons/ai";
import parse from "html-react-parser";
import { Link } from "react-router-dom";
import Icon from "components/icons/Icon";
import profilesArrow from "assets/img/pages/profiles-arrow.svg";
import profilesLocation from "assets/img/pages/profiles-location.svg";

export const ProfileCard = ({
  id,
  name,
  avatar,
  favSneaker,
  location,
  bio,
  socials,
  handle,
  // "default" is the original large card; "directory" is the compact /profiles card.
  variant = "default",
  // Props below are only used by the directory variant.
  sneakerCount = 0,
  postCount = 0,
  connectionCount = 0,
  connectionState = "follow",
  canFollow = false,
  onFollow,
  viewMode = "grid",
}) => {
  // Early return keeps the original card markup below untouched for existing callers.
  if (variant === "directory") {
    // Keys must match the connectionState values set in AllProfiles; unknown states fall back to "Follow".
    const connectionLabel =
      {
        follow: "Follow",
        requesting: "Sending...",
        requested: "Requested",
        following: "Connected",
        self: "Your profile",
        create: "Create profile",
      }[connectionState] || "Follow";

    return (
      <Panel className={`profileCard profileCard--directory profileCard--${viewMode}`}>
        <div className="profileCard__identity">
          <Link
            to={`/profile/${handle}`}
            className="profileCard__avatar"
            aria-label={`View ${name}'s profile`}
          >
            <Avatar avatar={avatar} />
          </Link>
          <Link to={`/profile/${handle}`}>
            <h2 className="heading-2 name">{name}</h2>
          </Link>
          {location && (
            <p className="profileCard__location">
              <img
                src={profilesLocation}
                alt=""
              />
              {location}
            </p>
          )}
          <span className={`profileCard__favorite${favSneaker ? "" : " profileCard__favorite--empty"}`}>
            <span
              className="profileCard__favorite-icon"
              aria-hidden="true"
            >
              <Icon
                icon="price-tag"
                size={13}
                color="#FFC266"
              />
            </span>
            {favSneaker || "No favorite yet"}
          </span>
        </div>

        <ul className="profileCard__stats">
          <li className="profileCard__stat">
            <dd>{sneakerCount}</dd>
            <dt>Sneakers</dt>
          </li>
          <li className="profileCard__stat">
            <dd>{postCount}</dd>
            <dt>Posts</dt>
          </li>
          <li className="profileCard__stat">
            <dd>{connectionCount}</dd>
            <dt>Connections</dt>
          </li>
        </ul>

        <div className="profileCard__actions">
          <Button
            type="button"
            className={ 
              `${connectionState === "follow" || connectionState === "connect" ? 'btn-overRide' : ''}`
            }
            primary={connectionState === "follow" || connectionState === "create"}
            rounded
            disabled={
              !canFollow || !["follow", "create"].includes(connectionState)
            }
            onClick={() => onFollow && onFollow(id)}
            aria-label={`${connectionLabel} ${name}`}
            title={
              !canFollow && connectionState === "follow" 
              ? "Sign in and create a profile to connect" 
              : undefined
            }
          >
            {connectionLabel}
          </Button>
          <Link
            to={`/profile/${handle}`}
            className="profileCard__view"
            aria-label={`Open ${name}'s profile`}
          >
            <img
              src={profilesArrow}
              alt=""
            />
          </Link>
        </div>
      </Panel>
    );
  }

  return (
    <Panel className="profileCard">
      <div className="left">
        <Avatar avatar={avatar} />

        <ul className="socials">
          {isEmpty(socials && socials.youtube) ? null : (
            <li>
              <a
                href={socials.youtube}
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  width="0"
                  height="0"
                >
                  <linearGradient
                    id={`blue-gradient-${id}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop
                      stopColor="#9ED7FF"
                      offset="0%"
                    />
                    <stop
                      stopColor="#3592D4"
                      offset="100%"
                    />
                  </linearGradient>
                </svg>

                <BsYoutube
                  className="icon icon-youtube"
                  style={{ fill: `url(#blue-gradient-${id})` }}
                />
              </a>
            </li>
          )}

          {isEmpty(socials && socials.facebook) ? null : (
            <li>
              <a
                href={socials.facebook}
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  width="0"
                  height="0"
                >
                  <linearGradient
                    id={`blue-gradient-${id}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop
                      stopColor="#9ED7FF"
                      offset="0%"
                    />
                    <stop
                      stopColor="#3592D4"
                      offset="100%"
                    />
                  </linearGradient>
                </svg>

                <BsFacebook
                  className="icon icon-facebook"
                  style={{ fill: `url(#blue-gradient-${id})` }}
                />
              </a>
            </li>
          )}

          {isEmpty(socials && socials.twitter) ? null : (
            <li>
              <a
                href={socials.twitter}
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  width="0"
                  height="0"
                >
                  <linearGradient
                    id={`blue-gradient-${id}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop
                      stopColor="#9ED7FF"
                      offset="0%"
                    />
                    <stop
                      stopColor="#3592D4"
                      offset="100%"
                    />
                  </linearGradient>
                </svg>

                <AiFillTwitterCircle
                  className="icon icon-twitter"
                  style={{ fill: `url(#blue-gradient-${id})` }}
                />
              </a>
            </li>
          )}

          {isEmpty(socials && socials.instagram) ? null : (
            <li>
              <a
                href={socials.instagram}
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  width="0"
                  height="0"
                >
                  <linearGradient
                    id={`blue-gradient-${id}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop
                      stopColor="#9ED7FF"
                      offset="0%"
                    />
                    <stop
                      stopColor="#3592D4"
                      offset="100%"
                    />
                  </linearGradient>
                </svg>

                <AiFillInstagram
                  className="icon icon-instagram"
                  style={{ fill: `url(#blue-gradient-${id})` }}
                />
              </a>
            </li>
          )}
        </ul>
      </div>

      <div className="right">
        <h2 className="heading-2 name">{"default view"}</h2>
        <h3 className="heading-3 fav-sneaker">
          Favorite Sneaker:
          <span className="sneaker">{favSneaker}</span>
        </h3>
        <h3 className="heading-3 location">{location}</h3>
        <div className="bio">{bio && parse(bio)}</div>
      </div>

      <Link
        to={`/profile/${handle}`}
        className="view-profile"
      >
        <Button
          primary
          rounded
        >
          View Profile
        </Button>
      </Link>
    </Panel>
  );
};
