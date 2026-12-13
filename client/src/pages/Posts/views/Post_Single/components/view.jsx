import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import dayjs from "dayjs";
import { Link } from "react-router-dom";
import Icon from "components/icons/Icon";
import { deletePost, addLike, removeLike, deleteComment, addComment, getRelatedPosts } from "actions/postActions";
import { getRelatedSneakers } from "actions/sneakerActions";
import { getProfileByUserId } from "actions/profileActions";
import { PostInfo } from "components/features/postInfo";
import { Tags } from "components/features/tags";
import { Panel } from "components/ui/Panel";
import { Avatar } from "components/ui/avatar";
import { getTimefromNow } from "utils/formatDate";
import parse from "html-react-parser";
import { CommentButton } from "components/ui/buttons/CommentButton";
import { useModal } from "context/modalContext";
import Modal from "components/ui/Modal";
import CommentPanel from "components/ui/Comments/CommentPanel";
import { useDocumentTitle } from "hooks/useDocumentTitle";
import { Button } from "components/ui/buttons/Button";

export const PostItem = ({
  post,
  showActions,
  auth,
  deletePost,
  addLike,
  removeLike,
  deleteComment,
  addComment,
  profile: { profile, displayedProfile },
  postsState: { posts: relatedCandidates },
  sneakersState: { sneakers: relatedSneakers },
  getRelatedPosts,
  getRelatedSneakers,
  getProfileByUserId,
}) => {
  /* Variables */
  const { isAuthenticated, user } = auth;

  /* Hooks */
  useDocumentTitle(post?.headline);

  /* Local state */
  const [relatedSneakerTags, setRelatedSneakerTags] = useState([]);

  const { isModalOpen, openModal, openOverlay, isOverlayOpen, closeModal } = useModal();
  const tagsKey = Array.isArray(post?.tags) ? post.tags.join(",") : "";

  useEffect(() => {
    if (post?.user?._id) getProfileByUserId(post.user._id);
  }, [getProfileByUserId, post?._id, post?.user?._id]);

  useEffect(() => {
    if (tagsKey) getRelatedPosts(tagsKey);
  }, [getRelatedPosts, post?._id, tagsKey]);

  useEffect(() => {
    if (tagsKey) getRelatedSneakers(tagsKey);
    setRelatedSneakerTags(relatedSneakers[0]?.tags || []);
  }, [getRelatedSneakers, post?._id, tagsKey]);

  const authorProfile = String(displayedProfile?.user?._id) === String(post?.user?._id) ? displayedProfile : null;
  const relatedPosts = (Array.isArray(relatedCandidates) ? relatedCandidates : []).filter((item) => item._id !== post?._id);
  const relatedSneaker = Array.isArray(relatedSneakers) ? relatedSneakers[0] : null;

  const editbtn = (
    <Link
      to={`/editpost/${post._id}`}
      className="post-edit-button"
      aria-label="Edit post"
    >
      <Icon
        color="#AADDFF"
        icon="pencil1"
      />
    </Link>
  );

  /*
    This will be used to determine what component called the modal
    this will be passed as a prop to the modal component, and the 
    modal context 
  */
  const compOrigin = "CommentButton";

  /**
   * Piece of state that will be used to determine, what component
   * that wil be rendered in the modal
   */
  const [modalTarget, setModalTarget] = useState(null);

  /**
   * Check what is the target state, then determine
   * what component should be rendered in the modal.
   */

  const checkTarget = () => {
    if (modalTarget === "comments modal") {
      return (
        <CommentPanel
          comments={post.comments}
          elementId={post._id}
          deleteComment={deleteComment}
          post={post}
          addComment={addComment}
        />
      );
    }
  };

  const openCommentModal = () => {
    setModalTarget("comments modal");
    openModal(compOrigin);
  };

  const checkMatchingTags = () => {


  };

  // console.log({
  //   "tags key": tagsKey,
  //   "related sneaker tags": relatedSneakerTags
  // });

  return (
    <React.Fragment>
      <Panel className="card-detail-view">
        <article className="post-article">
          <header className="post-detail-heading">
            {/* <span className="post-detail-heading__eyebrow">Post</span> */}
            <h1>{post.headline}</h1>
          </header>

          <div className="post-author-row">
            <Avatar
              avatar={post.user?.avatar}
              alt=""
            />
            <div className="post-author-row__details">
              <h2 className="heading-2 post-author-row__name">{post.user?.name}</h2>
              <p>
                {dayjs(post.date).format("MMM D, YYYY")} · {getTimefromNow(post.date)}
              </p>
            </div>
            <div className="post-author-row__actions">
              {authorProfile?.handle && (
                <Button
                  primary
                  className="view-profile-button"
                >
                  <Link to={`/profile/${authorProfile.handle}`}>View Profile</Link>
                </Button>
              )}
              {isAuthenticated && user?._id === post.user?._id && editbtn}
            </div>
          </div>

          {post.headerimage && (
            <img
              className="post-detail-image"
              src={post.headerimage}
              alt={post.headline || "Post"}
            />
          )}

          <div className="text post-detail-copy">{parse(post.text || "")}</div>
          {relatedSneaker && (
            <Link
              className="post-sneaker-preview"
              to={`/sneaker/${relatedSneaker._id}`}
            >
              <div className="post-sneaker-preview__image">
                {relatedSneaker.mainimage && (
                  <img
                    src={relatedSneaker.mainimage}
                    alt={relatedSneaker.model || "Sneaker"}
                  />
                )}
              </div>
              <div className="post-sneaker-preview__details">
                <span>Sneaker in this post</span>
                <h3 className="heading-3 post-sneaker-preview__details-heading">
                  {relatedSneaker.model} {relatedSneaker.colorway}
                </h3>
                {relatedSneaker.year && (
                  <p>
                    Release year <strong>{relatedSneaker.year}</strong>
                  </p>
                )}
              </div>
              <Button
                primaryDarker
                className="post-sneaker-preview__link"
              >
                View Sneaker
              </Button>
            </Link>
          )}
          <div className="post-detail-tags">
            <Tags element={post} />
          </div>
          <div className="post-detail-actions">
            <PostInfo
              element={post}
              showActions={showActions}
              auth={auth}
              addLike={addLike}
              removeLike={removeLike}
              profile={profile}
              type="post"
            />
          </div>
        </article>
      </Panel>

      <aside
        className="post-detail-sidebar"
        aria-label="Author and related posts"
      >
        <section className="author-summary">
          <div className="author-summary__avatar">
            <Avatar
              avatar={post.user?.avatar}
              alt=""
            />
          </div>
          <h2 className="heading-2 author-summary__name">{post.user?.name}</h2>
          <div className="author-summary__bio">{parse(authorProfile?.bio || "Community member")}</div>
          {authorProfile && (
            <dl className="author-summary__stats">
              {Array.isArray(authorProfile.mycollection) && (
                <div className="stats_entry">
                  <dd>{authorProfile.mycollection.length}</dd>
                  <dt>Sneakers</dt>
                </div>
              )}
              {Array.isArray(authorProfile.friends) && (
                <div className="stats_entry">
                  <dd>{authorProfile.friends.length}</dd>
                  <dt>Connections</dt>
                </div>
              )}
            </dl>
          )}
          {/* {authorProfile?.handle && (
            <Link
              className="author-summary__link"
              to={`/profile/${authorProfile.handle}`}
            >
              View Profile
            </Link>
          )} */}
        </section>

        <section className="more-in-tag">
          <h3 className="heading-3 more-in-tag__heading">More in this tag</h3>
          {post.tags?.[0] && (
            <p>
              Tagged <strong>{post.tags[0]}</strong>
            </p>
          )}
          <div className="more-in-tag__list">
            {relatedPosts.slice(0, 2).map((item) => (
              <Link
                className="more-in-tag__item"
                key={item._id}
                to={`/post/${item._id}`}
              >
                {item.headerimage && (
                  <img
                    src={item.headerimage}
                    alt=""
                  />
                )}
                <span>
                  <h4 className="heading-4 more-in-tag__item-heading">{item.headline}</h4>
                  <small>
                    {item.user?.name || "Community member"} · {item.likes?.length || 0} likes
                  </small>
                </span>
              </Link>
            ))}
            {relatedPosts.length === 0 && <p className="more-in-tag__empty">No other posts with this tag yet.</p>}
          </div>
        </section>
      </aside>

      {relatedPosts.length > 0 && (
        <section
          className="related-posts-section"
          aria-labelledby="related-posts-title"
        >
          <div className="related-posts-section__heading">
            <h3
              className="heading-3 related-posts-section__title"
              id="related-posts-title"
            >
              Related Posts
            </h3>
            {/* {post.tags?.length > 0 && (
              <p>
                More from <strong>{post.tags.slice(0, 2).join(" and ")}</strong>
              </p>
            )} */}
          </div>
          <div className="related-posts-grid">
            {relatedPosts.slice(0, 3).map((item) => (
              <Link
                className="related-post-card"
                key={item._id}
                to={`/post/${item._id}`}
              >
                <div className="related-post-card__image">
                  {item.headerimage && (
                    <img
                      src={item.headerimage}
                      alt={item.headline || "Related post"}
                    />
                  )}
                </div>
                <div className="related-post-card__body">
                  <h4 className="heading-4 related-post-card__title">{item.headline}</h4>
                  <div className="related-post-card__meta">
                    {item.user?.avatar && (
                      <Avatar
                        avatar={item.user.avatar}
                        alt=""
                      />
                    )}
                    <h4 className="related-post-card__user">{item.user?.name || "Community member"}</h4>
                    <span className="related-post-card__stats">
                      {item.likes?.length || 0} likes · {item.comments?.length || 0} comments
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <CommentButton
        elementId={post._id}
        likes={post && post.likes && post.likes.length}
        comments={post && post.comments && post.comments.length}
        openComments={() => openCommentModal()}
        likeElement={addLike}
        unlikeElement={removeLike}
        likesArray={post.likes}
        user={user}
        isAuthenticated={auth.isAuthenticated}
      />

      <Modal
        selector={"#modal"}
        overlayColor={`
        ${modalTarget === "search_overlay" ? "rgba(255, 255, 255, 0.95)" : "rgba(0,0,0,0.7)"}`}
        modalTarget={modalTarget}
        modalOrigin={compOrigin}
        delay={2000}
        noCloseBtn={true}
      >
        {checkTarget()}
      </Modal>
    </React.Fragment>
  );
};

PostItem.defaultProps = {
  showActions: true,
};

const mapStateToProps = (state) => ({
  profile: state.profile,
  auth: state.auth,
  postsState: state.post,
  sneakersState: state.sneaker,
});

export const View = connect(mapStateToProps, {
  deletePost,
  addLike,
  removeLike,
  deleteComment,
  addComment,
  getRelatedPosts,
  getRelatedSneakers,
  getProfileByUserId,
})(PostItem);
