import React from 'react'
import { Link } from 'react-router-dom';
import { Sectionheading } from 'components/ui/headers/Sectionheading';
import heartIcon from 'assets/img/icons/icon-heart-baby-blue-grad.svg';

export const CommHighlights = ({ posts = [] }) => {
  const highlights = Array.isArray(posts) ? posts.slice(0, 4) : [];

  return (
    <section className="comm-highlights home-section" aria-label="Community Highlights">
      <div className="home-section__heading">
        <Sectionheading heading="Community Highlights" />
        <Link className="home-section__link" to="/allposts">View all posts <span aria-hidden="true">→</span></Link>
      </div>
      {highlights.length ? (
        <div className="comm-highlights__list">
          {highlights.map((post) => {
            const excerpt = (post.text || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
            return (
              <article className="highlight-row" key={post._id}>
                <span className="highlight-row__avatar">
                  <img src={post.user?.avatar || post.avatar} alt="" />
                </span>
                <div className="highlight-row__copy">
                  <Link to={`/post/${post._id}`}>
                    <strong>{post.user?.name || 'A community member'}</strong> {post.headline || excerpt || 'shared a sneaker update'}
                  </Link>
                  <time dateTime={post.date}>{post.date ? new Date(post.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'Recently'}</time>
                </div>
                <Link className="highlight-row__image" to={`/post/${post._id}`} aria-label={`Open post: ${post.headline || 'sneaker update'}`}>
                  <img src={post.headerimage || post.user?.avatar} alt="" />
                </Link>
                <span className="highlight-row__likes" aria-label={`${post.likes?.length || 0} likes`}>
                  <img src={heartIcon} alt="" />
                  {post.likes?.length || 0}
                </span>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="home-empty-state">Recent community posts will appear here.</p>
      )}
    </section>
  );
}

export default CommHighlights