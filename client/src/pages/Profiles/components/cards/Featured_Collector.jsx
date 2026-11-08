import React from "react";
import { Link } from "react-router-dom";
import { Avatar } from "components/ui/avatar";

export const FeaturedCollectorCard = ({ key, profile }) => (
  <Link
    key={key}
    className="featured-collector"
    to={`/profile/${profile.handle}`}
  >
    <Avatar avatar={profile.user?.avatar || profile.avatar} />
    <div className="featured-collector__details">
      <p className="featured-collector__label">Featured collector</p>
      <h3 className="heading-3 featured-collector__name">{profile.user?.name || profile.handle}</h3>
      <small className="featured-collector__sneaker-count">{profile.sneakerCount ?? profile.mycollection?.length ?? 0} sneakers in collection</small>
    </div>
    <p
      className="featured-collector__action"
      aria-hidden="true"
    >
      View profile
    </p>
  </Link>
);
