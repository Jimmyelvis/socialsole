import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import { Link } from "react-router-dom";
import { Avatar } from "components/ui/avatar";
import communityIcon from "assets/img/icons/icon-community.svg";
import { getAllUsers } from "actions/authActions";
import { map } from "jquery";

const Community = ({
  auth: { users },
  getAllUsers,
}) => {

  const communityProfiles = (users || []).filter((user) => user.avatar).slice(0, 3);

  useEffect(() => {
    getAllUsers();
  }, []); 

return (
  <section className="articles-promo__community">
    <img className="articles-promo__community-icon" src={communityIcon} alt="" />
    <div className="articles-promo__community-content">
      <h2 className="heading-2 articles-community-title">Join the conversation in the community</h2>
      <p>Share your thoughts, ask questions, and connect with sneaker lovers around the world.</p>
      <div className="articles-promo__members">
        <div className="articles-promo__avatars" aria-label="Social Sole community members">
          {communityProfiles.map((user) => (
            <Avatar key={user._id} avatar={user.avatar} alt="" />
          ))}
        </div>
        <span>2.4K+ members</span>
        <Link to="/profiles">Join the Community</Link>
      </div>
    </div>
  </section>
);

};

const mapStateToProps = (state) => ({
  auth: state.auth,
});

export const ConnectedCommunity = connect(mapStateToProps, { getAllUsers })(Community);
