import React, { useEffect } from "react";
import { CardPicOverlay } from "components/ui/cards/CardPicOverlay";
import Spinner from "components/common/Spinner";
import useFadeIn from "hooks/useFadin";
import { AuthorHeader } from "components/ui/headers/authorHeader";
import { Link } from "react-router-dom";
import { IoEllipsisHorizontalSharp } from "react-icons/io5"; 
import { useSaveOptions } from "context/saveOptions";
import { CardFooter } from "components/ui/cards/components/CardFooter";

export const All = ({ sneakers = [], loading, profile }) => {
  const [style, isVisible , setIsVisible] = useFadeIn(2000);
  const { openMenu } = useSaveOptions();

  useEffect(() => {
    setIsVisible(true);

  }, []);

  const sneakerContent = loading ? <Spinner /> : sneakers.length ? (
    sneakers.map((sneaker) => (
            <CardPicOverlay
              key={sneaker._id}
              imgBg={sneaker.mainimage}
              contentId={sneaker._id}
              profile={profile}
              sneaker={sneaker}
            >
              <AuthorHeader
                author={sneaker.user}
              />


              {profile && (Object.keys(profile).length !== 0) && (
                <IoEllipsisHorizontalSharp className="icon icon-ellipsis open-menu" id={sneaker._id} 
                onClick={(e) =>  {
                  openMenu(e.currentTarget.parentElement.parentElement.id)
                  }
                } 
                />
              )}

              <Link to={`/sneaker/${sneaker._id}`}>
                <h3 className="heading-3 model">{sneaker.model}</h3>
                <h4 className="heading-4 colorway">{sneaker.colorway}</h4>
                <h5 className="heading-4 year">{sneaker.year}</h5>
              </Link>
              <CardFooter
                likesNumber={sneaker.likes?.length || 0}
                commentsNumber={sneaker.comments?.length || 0}
                dark
              />
            </CardPicOverlay>
    ))
  ) : <p className="community-empty">No community sneakers match these filters.</p>;

   return (
     <div className="all" style={style}>
         <div className="sneakeritems">{sneakerContent}</div>
       
     </div>
   );
};


