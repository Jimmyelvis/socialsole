import { AuthorHeader } from "components/ui/headers/authorHeader";
import { CardFooter } from "components/ui/cards/components/CardFooter";
import { IoEllipsisHorizontalSharp } from "react-icons/io5";
import { SaveOptions } from "../components/SaveOptions";
import { useRef } from "react";
import { useSaveOptions } from "context/saveOptions";
import parse from "html-react-parser";
import { Link } from "react-router-dom";
import card from "../Card";

export const CardPost = ({ id, author, date, headline, excerpt, likesNumber, commentsNumber, postImage, useSavesList, contentId, closeAndClear, variant }) => {
  const { openMenu } = useSaveOptions();
  const isCommunityCard = variant === "community";

  const parentRef = useRef();

  /**
   * We need to get most parent element of the card to send to the saveOptions context, via the openMenu function. This will alow us to determine which card the save menu is being opened from. We also need to make sure we get the contentID prop which should be the id of the post.
   */

  return (
    <div
      className="card-post"
      id={`${contentId} "parent"`}
      ref={parentRef}
    >
      {useSavesList && (
        <>
          <SaveOptions
            useSavesList={useSavesList}
            type="post"
            itemId={id}
            parentRef={parentRef}
          />
        </>
      )}

      <div className="top">
        <div className="card-header">
          <AuthorHeader
            author={author}
            date={date}
          />

          {useSavesList && !isCommunityCard && (
            <IoEllipsisHorizontalSharp
              className="icon icon-ellipsis close-menu"
              id={contentId}
              onClick={(e) => openMenu(e.currentTarget.parentElement.parentElement.parentElement.id)}
            />
          )}
        </div>

        {useSavesList && isCommunityCard && (
          <IoEllipsisHorizontalSharp
            className="icon icon-ellipsis close-menu"
            aria-label="Save post to a list"
            onClick={(event) => {
              const card = event.currentTarget.closest(".card-post");
              if (card) openMenu(card.id);
            }}
          />
        )}

        <div className="post-image">
          <img
            src={postImage}
            alt="post"
          />
        </div>
      </div>

      <div className="bottom">
        <Link to={`/post/${id}`}>
          <h3
            className="heading-3 card-title"
            onClick={closeAndClear}
          >
            {headline}
          </h3>
        </Link>

        <div className="excerpt">{excerpt && parse(excerpt)}</div>

        <CardFooter
          likesNumber={likesNumber}
          commentsNumber={commentsNumber}
        />
      </div>
    </div>
  );
};
