import React, { useEffect, useState } from "react";
import axios from "axios";
import { connect } from "react-redux";
import { Link } from "react-router-dom";
import { deleteSneaker, addLike, removeLike, addComment, deleteComment } from "actions/sneakerActions";
import { getCurrentProfile } from "actions/profileActions";
import { getRelatedPosts } from "actions/postActions";
import moment from "moment";
import { PostInfo } from "components/features/postInfo";
import { Tags } from "components/features/tags";
import { Panel } from "components/ui/Panel";
import { Avatar } from "components/ui/avatar";
import parse from "html-react-parser";
import { useDocumentTitle } from "hooks/useDocumentTitle";
import CommentItem from "components/features/comments/CommentItem";
import CommentForm from "components/features/comments/CommentForm";
import checkIcon from "assets/img/icons/icon-blue-check.svg";
import calendarIcon from "assets/img/icons/icon-calander.svg";
import expandIcon from "assets/img/icons/icon-expand.svg";
import tagsIcon from "assets/img/icons/icon-tags.svg";
import { CommentButton } from "components/ui/buttons/CommentButton";
import Modal from "components/ui/Modal";
import { useModal } from "context/modalContext";
import CommentPanel from "components/ui/Comments/CommentPanel";




/*
  Component for displaying the sneaker detail view. It's passed in props
  such as (sneaker) and (showactions). The showaction props is used to 
  determine whether the thumbs up and thumbs down icon will be displayed
  using a boolean variable. If true a logged in user will be able to like
  or dislike a post. If false, a user who is not logged in will not have
  this capability.

*/

const SneakerItem = ({ sneaker, showActions, auth, profile, posts, deleteSneaker, addLike, removeLike, getRelatedPosts, addComment, deleteComment }) => {
  useDocumentTitle(sneaker?.model + " " + sneaker?.colorway);
  const [activeImage, setActiveImage] = useState(sneaker.mainimage);
  const [ownerSneakers, setOwnerSneakers] = useState([]);
  const { isAuthenticated, user } = auth;
  const currentProfile = profile?.profile;
  const sneakerTags = sneaker.tags || [];
  const comments = sneaker.comments || [];
  const likes = sneaker.likes || [];
  const galleryImages = [sneaker.mainimage, sneaker.subimage_1, sneaker.subimage_2, sneaker.subimage_3, sneaker.subimage_4, ...(sneaker.extraimages || [])].filter(Boolean);

   const { isModalOpen, openModal, openOverlay, isOverlayOpen, closeModal } = useModal();

  const communityMembers = comments
    .reduce((members, comment) => {
      if (comment.avatar && !members.some((member) => member.user === comment.user)) {
        members.push(comment);
      }
      return members;
    }, [])
    .slice(0, 4);

  useEffect(() => {
    setActiveImage(sneaker.mainimage);
  }, [sneaker._id, sneaker.mainimage]);

  useEffect(() => {
    if (sneakerTags.length) {
      getRelatedPosts(sneakerTags.join(","));
    }
  }, [sneaker._id, sneaker.tags, getRelatedPosts]);

  useEffect(() => {
    const ownerId = sneaker.user?._id;
    if (!ownerId) return undefined;

    let cancelled = false;
    axios
      .get(`/api/sneakers/user/${ownerId}`)
      .then(({ data }) => {
        if (!cancelled) {
          setOwnerSneakers((data || []).filter((item) => item._id !== sneaker._id).slice(0, 4));
        }
      })
      .catch(() => {
        if (!cancelled) setOwnerSneakers([]);
      });

    return () => {
      cancelled = true;
    };
  }, [sneaker._id, sneaker.user?._id]);

  const relatedPosts = (posts || []).filter((post) => post.tags?.some((tag) => sneakerTags.includes(tag))).slice(0, 3);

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
            comments={sneaker.comments}
            elementId={sneaker._id}
            deleteComment={deleteComment}
            post={sneaker}
            addComment={addComment}
          />
        );
      }
    };
  
    const openCommentModal = () => {
      setModalTarget("comments modal");
      openModal(compOrigin);
    };

  return (
    <React.Fragment>
      <header className="sneaker-hero">
        <img
          src={activeImage || sneaker.mainimage}
          alt={`${sneaker.model} ${sneaker.colorway}`}
        />
        <div className="sneaker-hero__shade" />
      </header>

      <Panel
        className="sneaker-overview"
        frosted
      >
        <div className="sneaker-overview__details">
          <div className="sneaker-overview__title">
            <h1 className="heading-1 title">{sneaker.model}</h1>
            <p>{sneaker.colorway}</p>
          </div>
          <dl className="sneaker-specs">
            <div className="entry">
              <dt>
                <img
                  className="sneaker-spec-icon"
                  src={checkIcon}
                  alt=""
                />{" "}
                Year
              </dt>
              <dd>{sneaker.year || "Not listed"}</dd>
            </div>
            <div className="entry">
              <dt>
                <img
                  className="sneaker-spec-icon"
                  src={calendarIcon}
                  alt=""
                />{" "}
                Added
              </dt>
              <dd>{moment(sneaker.date).format("MMM YYYY")}</dd>
            </div>
            <div className="entry">
              <dt>
                <img
                  className="sneaker-spec-icon"
                  src={tagsIcon}
                  alt=""
                />{" "}
                Tags
              </dt>
              <dd>{sneakerTags.slice(0, 2).join(" · ") || "None"}</dd>
            </div>
          </dl>
        </div>
        <div className="sneaker-owner">
          <Avatar avatar={sneaker.user?.avatar} />
          <div className="sneaker-owner__details">
            <span>IN THE COLLECTION OF</span>
            <h2 className="heading-2">{sneaker.user?.name || "Community member"}</h2>
            <p>Added {moment(sneaker.date).fromNow()}</p>
            {isAuthenticated && (user?._id || user?.id) === sneaker.user?._id && (
              <Link
                to={`/editsneaker/${sneaker._id}`}
                className="btn btn-lightblue"
              >
                Edit pair
              </Link>
            )}
          </div>
        </div>
      </Panel>

      <Panel className="sneaker-community">
        <div className="sneaker-section-heading">
          <h2 className="heading-2">Community activity</h2>
          <span>
            {likes.length} likes · {comments.length} {comments.length === 1 ? "comment" : "comments"}
          </span>
        </div>
        <div className="sneaker-community__content">
          <div className="sneaker-community__members">
            <div className="sneaker-avatar-stack">
              {communityMembers.map((member) => (
                <Avatar
                  key={member._id || member.user}
                  avatar={member.avatar}
                />
              ))}
              {!communityMembers.length && <Avatar avatar={sneaker.user?.avatar} />}
            </div>
            <p>
              <strong>{communityMembers.length}</strong> members joined the conversation
              <br />
              <strong>{likes.length}</strong> likes on this pair
            </p>
          </div>
      
        </div>
      </Panel>

      <section
        className="sneaker-gallery"
        aria-label="Sneaker photos"
      >
        <div className="sneaker-gallery__main">
          <a
            data-fancybox="gallery"
            href={activeImage || sneaker.mainimage}
          >
            <img
              src={activeImage || sneaker.mainimage}
              alt={`${sneaker.model} ${sneaker.colorway}`}
            />
          </a>
          <span className="sneaker-gallery__count">
            {Math.max(1, galleryImages.indexOf(activeImage) + 1)} / {Math.max(1, galleryImages.length)}
          </span>
          <a
            className="sneaker-gallery__expand"
            data-fancybox="gallery"
            href={activeImage || sneaker.mainimage}
          >
            <img
              src={expandIcon}
              alt=""
            />{" "}
            Expand
          </a>
        </div>
        <div className="sneaker-gallery__thumbs">
          {galleryImages
            .filter((image) => image !== sneaker.mainimage)
            .slice(0, 4)
            .map((image, index) => (
              <li
                key={`${image}-${index}`}
                className={activeImage === image ? "is-active" : ""}
                onClick={() => setActiveImage(image)}
                aria-label={`View sneaker photo ${index + 2}`}
              >
                <img
                  src={image}
                  alt=""
                />
              </li>
            ))}
        </div>
      </section>

      <Panel className="sneaker-story">
        <div className="sneaker-story__heading">
          <h2 className="heading-2">Why I Picked These Up</h2>
          <p>{sneaker.user?.name ? `${sneaker.user.name}'s notes on this pair` : "Notes on this pair"}</p>
        </div>
        <div className="sneaker-story__text">{parse(sneaker.text || "")}</div>

        <div className="sneaker-detail-tags">
          <Tags element={sneaker} />
        </div>
        <div className="sneaker-story__actions">
          <PostInfo
            element={sneaker}
            showActions={showActions}
            auth={auth}
            profile={currentProfile}
            addLike={addLike}
            removeLike={removeLike}
            type="sneaker"
          />
        </div>
      </Panel>

      {/* <Panel
        className="sneaker-comments"
        id="sneaker-comments"
      >
        <h2 className="heading-2">
          {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
        </h2>
        {isAuthenticated && currentProfile && (
          <CommentForm
            elementId={sneaker._id}
            addComment={addComment}
          />
        )}
        <div className="sneaker-comments__list">
          {comments.length ? (
            comments.map((comment) => (
              <CommentItem
                key={comment._id}
                comment={comment}
                elementId={sneaker._id}
                deleteComment={deleteComment}
              />
            ))
          ) : (
            <p className="sneaker-comments__empty">No comments yet.</p>
          )}
        </div>
      </Panel> */}

      {relatedPosts.length > 0 && (
        <section className="sneaker-related-posts">
          <div className="sneaker-section-heading">
            <h2 className="heading-2">Posts tagged {sneaker.model}</h2>
            <span>Based on shared tags</span>
          </div>
          <div className="sneaker-post-grid">
            {relatedPosts.map((post) => (
              <Link
                to={`/post/${post._id}`}
                className="sneaker-post-card"
                key={post._id}
              >
                <img
                  src={post.headerimage || sneaker.mainimage}
                  alt=""
                />
                <h3 className="heading-3">{post.headline}</h3>
                <p>
                  {post.user?.name || "Community member"}
                  <span>{post.likes?.length || 0} likes</span>
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {ownerSneakers.length > 0 && (
        <section className="sneaker-owner-collection">
          <div className="sneaker-section-heading">
            <h2 className="heading-2">More from {sneaker.user?.name}'s collection</h2>
            <span>{ownerSneakers.length} pairs</span>
          </div>
          <div className="sneaker-collection-grid">
            {ownerSneakers.map((item) => (
              <Link
                to={`/sneaker/${item._id}`}
                className="sneaker-collection-card"
                key={item._id}
              >
                <img
                  src={item.mainimage}
                  alt={`${item.model} ${item.colorway}`}
                />
                <h3 className="heading-3">{item.model}</h3>
                <p>{item.colorway}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <CommentButton
        elementId={sneaker._id}
        likes={sneaker && sneaker.likes && sneaker.likes.length}
        comments={sneaker && sneaker.comments && sneaker.comments.length}
        openComments={() => openCommentModal()}
        likeElement={addLike}
        unlikeElement={removeLike}
        likesArray={sneaker.likes}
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

SneakerItem.defaultProps = {
  showActions: true,
};

const mapStateToProps = (state) => ({
  profile: state.profile,
  auth: state.auth,
  posts: state.post.posts,
});

export const View = connect(mapStateToProps, { deleteSneaker, addLike, removeLike, addComment, deleteComment, getCurrentProfile, getRelatedPosts })(SneakerItem);
