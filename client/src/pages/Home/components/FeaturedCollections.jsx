import React from 'react'
import { Link } from "react-router-dom";
import { Sectionheading } from 'components/ui/headers/Sectionheading';


export const FeaturedCollections = ({ profiles = [] }) => {
  const featuredProfiles = Array.isArray(profiles) ? profiles.slice(0, 3) : [];

 return (
   <section className="featured-collections home-section" aria-label="Featured Collections">
      <div className="home-section__heading">
        <Sectionheading heading="Featured Collections" />
        <Link className="home-section__link" to="/profiles">View all collections <span aria-hidden="true">→</span></Link>
      </div>
      {featuredProfiles.length ? (
        <div className="featured-collections__grid">
          {featuredProfiles.map((profile) => (
            <article className="collection-card" key={profile._id}>
              <Link to={`/profile/${profile.handle}`} aria-label={`View ${profile.handle}'s collection`}>
                <img
                  className="collection-card__banner"
                  src={profile.profilephoto || profile.user?.avatar || profile.avatar}
                  alt={`${profile.handle}'s sneaker collection`}
                />
                <span className="collection-card__avatar">
                  <img src={profile.avatar || profile.user?.avatar} alt="" />
                </span>
                <div className="collection-card__details">
                  <h3>{profile.user?.name || profile.handle}</h3>
                  <p>{profile.sneakerCount ?? profile.mycollection?.length ?? 0} sneakers</p>
                  {profile.favsneaker && <span>Favorite: {profile.favsneaker}</span>}
                </div>
              </Link>
              <Link className="collection-card__button" to={`/profile/${profile.handle}`}>View Collection</Link>
            </article>
          ))}
        </div>
      ) : (
        <p className="home-empty-state">Featured collections will appear here.</p>
      )}
   </section>
 );

 
}

export default FeaturedCollections
